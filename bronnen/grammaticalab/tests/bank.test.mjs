import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import {
  generate,
  fingerprint,
} from "../../../site/nederlands/grammaticalab/engine.mjs";
import { topics } from "../../../site/nederlands/grammaticalab/catalog.mjs";
import {
  makeRecord,
  emptyBank,
  runValidation,
  transition,
  assertBank,
  individuallyApproved,
  exportProduction,
  produce,
  reviewSet,
  timestamp,
  quality,
  GENERATOR,
  LEXICON,
} from "../bank/model.mjs";
import { validate } from "../bank/validate.mjs";
import { report } from "../bank/report.mjs";
import { processReports } from "../bank/reports.mjs";
import {
  assertProduction,
  selectSentences,
  reportStore,
  parseReports,
  replaceReported,
} from "../../../site/nederlands/grammaticalab/bank-runtime.mjs";
const record = (seed = 1, patternId = "p1") =>
  makeRecord(generate({ seed, patternId }));
function approve(r) {
  runValidation(r);
  transition(r, "approved", {
    actor: "testfixture-docent",
    basis: "UITSLUITEND synthetisch testbesluit",
    at: timestamp,
    reviewedTopics: Object.keys(r.checks.supported).filter(
      (t) => r.checks.supported[t],
    ),
  });
  return r;
}
const bankOf = (rs) => ({ ...emptyBank(), records: rs });
const message = (r, overrides = {}) => ({
  schemaVersion: 1,
  reports: [
    {
      id: "report-" + "a".repeat(32),
      installationId: "local-" + "a".repeat(32),
      sentenceId: r.id,
      generatorVersion: r.generatorVersion,
      type: "answer",
      note: "test",
      at: timestamp,
      ...overrides,
    },
  ],
});
test("Zins-ID en token-ID zijn stabiel, tekstafhankelijk en uniek", () => {
  const a = record(),
    b = record();
  assert.deepEqual(a, b);
  assert.equal(
    new Set(a.sentence.tokens.map((t) => t.id)).size,
    a.sentence.tokens.length,
  );
  assert.notEqual(record(2).id, a.id);
  assertBank(bankOf([a]));
  const s = generate({ seed: 999, patternId: "p1" });
  s.text = a.sentence.text;
  assert.equal(makeRecord(s).id, a.id);
});
test("Import weigert dubbele records, schema-/generator-/lexiconversies, gewijzigd ID en metadata", () => {
  const r = record();
  for (const mutate of [
    (b) => b.schemaVersion++,
    (b) => (b.generatorVersion = "future"),
    (b) => (b.lexiconVersion = "future"),
    (b) => b.records.push(r),
    (b) => (b.records[0].sentence.text += "!"),
    (b) => (b.records[0].levels = ["3F"]),
    (b) => (b.records[0].sentence.tokens[0].id = "bad"),
    (b) => (b.records[0].audit[0].from = "approved"),
  ]) {
    const b = bankOf([structuredClone(r)]);
    mutate(b);
    assert.throws(() => assertBank(b));
  }
});
test("Validatie keurt niet automatisch goed; afkeuring en intrekking blijven behouden", () => {
  const r = record();
  runValidation(r);
  assert.equal(r.status, "validated");
  assert(!individuallyApproved(r));
  assert.equal(exportProduction(bankOf([r])).sentences.length, 1);
  transition(r, "rejected", {
    actor: "docent",
    basis: "onnatuurlijk",
    at: timestamp,
  });
  runValidation(r);
  assert.equal(r.status, "rejected");
  assert.equal(r.rejectionReason, "onnatuurlijk");
  transition(r, "retired", {
    actor: "docent",
    basis: "vervallen",
    at: timestamp,
  });
  assert.throws(() =>
    transition(r, "approved", { actor: "docent", basis: "x", at: timestamp }),
  );
});
test("Goedkeuring vereist individuele antwoordbeoordeling, actor, grond en verse controle", () => {
  const r = record();
  runValidation(r);
  for (const options of [
    {},
    { actor: "validator:x", basis: "x", at: timestamp },
    { actor: "docent", basis: "x", at: timestamp, reviewedTopics: [] },
  ])
    assert.throws(() => transition(r, "approved", options));
  approve(r);
  assert(individuallyApproved(r));
  r.sentence.answers.pv.woorden = [];
  assert(!individuallyApproved(r));
  assert.equal(exportProduction(bankOf([r])).sentences.length, 0);
});
test("Kwaliteitslagen blijven apart en constructiebeoordeling geeft geen AI/docentgoedkeuring", () => {
  const r = record();
  runValidation(r);
  const b = bankOf([r]);
  assert.equal(quality(r, b), "automatic");
  b.constructions = [
    {
      id: r.constructionId,
      status: "reviewed",
      actor: "docent",
      basis: "constructiereview",
      generatorVersion: GENERATOR,
      lexiconVersion: LEXICON,
    },
  ];
  assert.equal(quality(r, b), "construction");
  assert.equal(exportProduction(b).sentences[0].admission.teacherApproved, false);
  approve(r);
  assert.equal(quality(r, b), "individual");
});
test("Afgekeurde, gemelde, ingetrokken en kandidaat-zinnen ontbreken in export", () => {
  for (const status of [
    "candidate",
    "validated",
    "rejected",
    "flagged",
    "retired",
  ]) {
    const r = record();
    if (status !== "candidate") {
      runValidation(r);
      if (status !== "validated")
        transition(r, status, {
          actor: "docent",
          basis: "test",
          at: timestamp,
        });
    }
    assert.equal(exportProduction(bankOf([r])).sentences.length, ["candidate","validated"].includes(status) ? 1 : 0);
  }
  const r = approve(record());
  const p = exportProduction(bankOf([r]));
  assertProduction(p);
  for (const change of [
    (x) => (x.sentences[0].domains = null),
    (x) => (x.sentences[0].fingerprint = null),
    (x) => (x.sentences[0].text += "!"),
    (x) => (x.sentences[0].clauses[0].pv = ["unknown"]),
  ]) {
    const bad = structuredClone(p);
    change(bad);
    assert.throws(() => assertProduction(bad));
  }
  assert.equal(p.sentences.length, 1);
  assert(!("audit" in p.sentences[0]));
  assert(!("seed" in p.sentences[0]));
  assert(!("checks" in p.sentences[0]));
  assert.deepEqual(p, exportProduction(bankOf([r])));
});
test("Validator detecteert vervoeging, lidwoord, annotatie, antwoord en ongeldige verwijzingen", () => {
  const original = generate({
    seed: 1,
    patternId: "p1",
    lexemes: {
      verb: "lezen",
      subject: "leerling",
      object: "boek",
      determiner: "het",
      subjectDeterminer: "de",
      adjectives: ["nieuw"],
    },
  });
  assert(validate(original).passed);
  for (const mutate of [
    (s) => (s.tokens.find((t) => t.pos === "ww").text = "lees"),
    (s) => (s.tokens.find((t) => t.text === "het").text = "de"),
    (s) => (s.tokens.find((t) => t.pos === "zn").number = "pl"),
    (s) => (s.tokens.find((t) => t.pos === "bn").text = "nieuw"),
    (s) => (s.tokens[0].pos = "bn"),
    (s) => s.answers.wg.woorden.push(s.tokens[0].id),
    (s) => s.clauses[0].wg.push("onbekend"),
  ]) {
    const s = structuredClone(original);
    mutate(s);
    s.text = s.tokens
      .map((t, i) => (i && t.pos !== "punct" ? " " : "") + t.text)
      .join("");
    assert(!validate(s).passed);
  }
});
test("Validator ondersteunt gescheiden gezegde, afwezig LV/MV en deelzindoel", () => {
  const s = generate({ seed: 4, patternId: "p37" });
  assert(validate(s).passed);
  const a = s.answers.wg.woorden;
  assert(
    s.tokens.findIndex((t) => t.id === a[1]) -
      s.tokens.findIndex((t) => t.id === a[0]) >
      1,
  );
  const no = validate(generate({ patternId: "p5" }));
  assert(no.passed);
  assert(!no.supported.lv);
  assert(!no.supported.mv);
  const advanced = validate(generate({ patternId: "p31" }));
  assert(advanced.supported.lv);
  assert(advanced.supported.mv);
  s.answers.pv.woorden = s.clauses.find((c) => c.id === "bijzin").pv;
  assert(!validate(s).passed);
});
test("Semantische controle onderscheidt fouten en contextsignalen zonder zekerheidsscore", () => {
  const s = generate({ patternId: "p37" }),
    v = validate(s);
  assert(v.risks.some((r) => r.category === "menselijke-beoordeling-nodig"));
  assert(v.risks.some((r) => r.code === "temporeel-verband-en-context"));
  assert(!("confidence" in v));
  s.clauses[0].verb = "eten";
  assert(validate(s).errors.some((e) => e.category === "semantisch-onlogisch"));
});
test("Reproduceerbare productie zonder onderwerpduplicatie en eerste beoordelingsset", () => {
  const a = produce({ count: 60 }),
    b = produce({ count: 60 });
  assert.deepEqual(a, b);
  assert.equal(a.bank.records.length, 60);
  assert.equal(new Set(a.bank.records.map((r) => r.id)).size, 60);
  assert(a.bank.records.every((r) => r.status === "validated"));
  assert(
    a.bank.records.some(
      (r) => Object.values(r.checks.supported).filter(Boolean).length > 5,
    ),
  );
  assert.equal(
    reviewSet(a.bank, 30).records.length,
    Math.max(30, reviewSet(a.bank, 1).records.length),
  );
});
const fixtures = produce({ count: 330 }).bank;
for (const r of fixtures.records) approve(r);
const production = exportProduction(fixtures);
test("Selectie is reproduceerbaar, geschikt, gevarieerd en zonder bijna-herhaling", () => {
  for (const level of ["1F", "2F", "3F"]) {
    const opts = { topic: "wg", level, count: 30, seed: 420 },
      ss = selectSentences(production, opts);
    assert.deepEqual(ss, selectSentences(production, opts));
    assert.equal(new Set(ss.map((s) => s.fingerprint)).size, 30);
    assert(new Set(ss.map((s) => s.pattern)).size > 1);
    assert(ss.every((s) => s.level === level));
  }
});
test("Lokale geschiedenis en gemelde ID’s voorkomen herhaling tussen reeksen", () => {
  const a = selectSentences(production, { topic: "wg", level: "2F", count: 5 }),
    b = selectSentences(production, {
      topic: "wg",
      level: "2F",
      count: 5,
      history: a,
    });
  assert(
    !b.some((s) =>
      a.some((x) => x.id === s.id || x.fingerprint === s.fingerprint),
    ),
  );
  const c = selectSentences(production, {
    topic: "wg",
    level: "2F",
    count: 5,
    exclude: a.map((s) => s.id),
  });
  assert(!c.some((s) => a.some((x) => x.id === s.id)));
});
test("Uitputting geeft duidelijke melding, geen generatorfallback of reset van historie", () => {
  assert.throws(
    () =>
      selectSentences(
        { sentences: [] },
        { topic: "wg", level: "1F", count: 5 },
      ),
    /onvoldoende toegelaten/,
  );
  assert.throws(
    () =>
      selectSentences(production, {
        topic: "wg",
        level: "1F",
        count: 5,
        history: production.sentences,
      }),
    /onvoldoende/,
  );
  assert.throws(() =>
    selectSentences(production, { topic: "wrong", level: "1F" }),
  );
});
test("Melding en vervanging veranderen score, hulp, beheersing en index niet", () => {
  const ss = selectSentences(production, {
      topic: "wg",
      level: "2F",
      count: 5,
    }),
    round = {
      topic: "wg",
      level: "2F",
      sentences: ss,
      index: 1,
      support: 2,
      streak: 2,
      results: [{ correct: true, clean: true }],
      question: { failed: true },
    },
    old = ss[1].id,
    before = structuredClone(round);
  const replacement = replaceReported(production, round, [old]);
  assert.notEqual(replacement.id, old);
  assert.equal(replacement.level, "2F");
  for (const k of [
    "topic",
    "level",
    "index",
    "support",
    "streak",
    "results",
    "question",
  ])
    assert.deepEqual(round[k], before[k]);
  round.replacements = 30;
  assert.throws(() => replaceReported(production, round, [old]), /30 zinnen/);
});
test("Vervanging bij uitputting bewaart alle bestaande voortgang", () => {
  const ss = selectSentences(production, {
      topic: "wg",
      level: "1F",
      count: 5,
    }),
    round = {
      topic: "wg",
      level: "1F",
      sentences: ss,
      index: 0,
      support: 1,
      results: [],
    },
    before = structuredClone(round);
  assert.throws(() => replaceReported({ sentences: ss }, round, [ss[0].id]));
  assert.deepEqual(round, before);
});
test("Meldopslag is lokaal, exporteerbaar, herlaadbaar en dedupliceert klikken", () => {
  const data = new Map(),
    storage = {
      getItem: (k) => data.get(k),
      setItem: (k, v) => data.set(k, v),
    },
    store = reportStore(storage),
    s = production.sentences[0];
  assert(store.add(s, "grammar", "test"));
  assert(!store.add(s, "logic"));
  assert(store.durable);
  assert.equal(parseReports(store.export()).reports.length, 1);
  assert.equal(reportStore(storage).reports[0].sentenceId, s.id);
  assert(!store.export().includes("userAgent"));
  assert(!store.export().includes("location"));
  store.clear();
  assert.equal(store.reports.length, 0);
});
test("Geblokkeerde of kapotte opslag behoudt meldingen in geheugen", () => {
  const store = reportStore({
    getItem() {
      throw Error();
    },
    setItem() {
      throw Error();
    },
  });
  store.add(production.sentences[0], "other");
  assert(!store.durable);
  assert.equal(parseReports(store.export()).reports.length, 1);
  assert.doesNotThrow(() => reportStore({ getItem: () => "{broken" }));
});
test("Gemanipuleerde meldbestanden en te lange opmerkingen worden geweigerd", () => {
  const r = record();
  for (const change of [
    { type: "__proto__" },
    { sentenceId: "../file" },
    { installationId: "name@example.com" },
    { id: "bad" },
    { note: "x".repeat(301) },
    { at: "geen datum" },
    { generatorVersion: null },
  ])
    assert.throws(() => parseReports(message(r, change)));
  assert.throws(() => parseReports("{"));
  assert.throws(() => parseReports({ schemaVersion: 2, reports: [] }));
  assert.throws(() => parseReports(" ".repeat(2000001)));
});
test("Import dedupliceert installaties, koppelt versies en hercontroleert ernstige meldingen", () => {
  const r = record();
  runValidation(r);
  const b = bankOf([r, record(3)]),
    a = processReports(b, message(r), { at: timestamp });
  assert.equal(a.imported, 1);
  assert.equal(r.status, "flagged");
  assert(r.needsReview);
  assert.equal(a.related[0].relatedCount, 1);
  assert.equal(
    processReports(b, message(r, { id: "report-" + "b".repeat(32) }))
      .duplicates,
    1,
  );
  assert.equal(
    processReports(b, message(r, { generatorVersion: "wrong" })).versionMismatch
      .length,
    1,
  );
});
test("Willekeurige meldingen leggen geen constructie of volledige productiebank stil", () => {
  const b = structuredClone(fixtures),
    ms = {
      schemaVersion: 1,
      reports: b.records.map(
        (r, i) =>
          message(r, { id: "report-" + i.toString(16).padStart(32, "0") })
            .reports[0],
      ),
    };
  const result = processReports(b, ms, { at: timestamp, maxHolds: 10 });
  assert.equal(result.held.length, 10);
  assert.equal(exportProduction(b).sentences.length, b.records.length - 10);
  assert(result.pending.length > 0);
  assert.equal(
    processReports(b, ms, { at: timestamp, maxHolds: 10 }).held.length,
    0,
  );
  assert.throws(() => processReports(b, ms, { maxHolds: Infinity }));
});
test("Veiligheidsbeleid kan hold uitschakelen en kleine bank blijft beschikbaar", () => {
  const r = approve(record()),
    b = bankOf([r]);
  processReports(b, message(r), { at: timestamp });
  assert.equal(r.status, "approved");
  assert(r.needsReview);
  assert.equal(exportProduction(b).sentences.length, 1);
  const other = record(2);
  runValidation(other);
  processReports(bankOf([other]), message(other), { holdSerious: false });
  assert.equal(other.status, "validated");
  assert(other.needsReview);
});
test("Rapport scheidt kandidaatdekking van werkelijke productie en reekscapaciteit", () => {
  const b = produce({ count: 30 }).bank,
    r = report(b);
  assert.equal(r.production, 30);
  assert.equal(r.dimensions.aiApproved, 0);
  assert.equal(r.statuses.validated, 30);
  assert(r.coverage.every((c) => c.individual === 0 && !c.series[5]));
  assert.equal(Object.keys(r.statuses).length, 6);
});
test("Opgeleverde kandidatenbank: 10.000 unieke records, nul goedkeuringen, 270 reviewkandidaten", () => {
  const bank = assertBank(
    JSON.parse(
      gunzipSync(
        readFileSync(new URL("../bank/kandidaten.json.gz", import.meta.url)),
      ),
    ),
  );
  assert.equal(bank.records.length, 10000);
  assert(
    bank.records.every((r) => r.status === "validated" && r.checks.passed),
  );
  assert(exportProduction(bank).sentences.length > 0);
  assert.equal(bank.records.filter(r=>individuallyApproved(r)).length,0);
  const subset = JSON.parse(
    readFileSync(new URL("../bank/beoordelingsset.json", import.meta.url)),
  );
  assert(subset.records.length >= 270);
  for (const l of ["1F", "2F", "3F"])
    for (const t of topics)
      assert(
        subset.records.filter(
          (r) => r.sentence.level === l && r.checks.supported[t.id],
        ).length >= 10,
        `${t.id}:${l}`,
      );
});

test("CLI importeert afzonderlijke besluiten atomair, weigert wijzigingen en exporteert opnieuw", async () => {
  const { mkdtempSync, writeFileSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const { spawnSync } = await import("node:child_process");
  const dir = mkdtempSync(join(tmpdir(), "gl-cli-")),
    path = join(dir, "bank.json.gz"),
    cli = new URL("../bank/cli.mjs", import.meta.url).pathname;
  const run = (...args) =>
    spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
  try {
    assert.equal(run("generate", "--count", "12", "--bank", path).status, 0);
    const b = JSON.parse(gunzipSync(readFileSync(path))),
      r = b.records[0];
    const decision = {
      id: r.id,
      contentHash: r.checks.contentHash,
      status: "approved",
      actor: "CLI-testfixture",
      note: "synthetisch testbesluit",
      at: timestamp,
      reviewedTopics: Object.keys(r.checks.supported).filter(
        (t) => r.checks.supported[t],
      ),
    };
    const input = join(dir, "decisions.json");
    writeFileSync(
      input,
      JSON.stringify({
        schemaVersion: 1,
        decisions: [decision, { ...decision, id: "unknown" }],
      }),
    );
    const original = readFileSync(path);
    assert.notEqual(
      run("review", "--bank", path, "--decisions", input).status,
      0,
    );
    assert.deepEqual(readFileSync(path), original);
    writeFileSync(
      input,
      JSON.stringify({ schemaVersion: 1, decisions: [decision] }),
    );
    assert.equal(run("review", "--bank", path, "--decisions", input).status, 0);
    const exported = join(dir, "production.mjs");
    assert.equal(run("export", "--bank", path, "--out", exported).status, 0);
    assert.equal(
      (await import("file://" + exported)).default.sentences.filter(s=>s.admission.teacherApproved).length,
      1,
    );
    assert.equal(
      run("report", "--bank", path, "--out", join(dir, "quality.json")).status,
      0,
    );
    const m = join(dir, "reports.json");
    writeFileSync(m, JSON.stringify(message(r)));
    assert.equal(
      run(
        "reports",
        "--bank",
        path,
        "--input",
        m,
        "--out",
        join(dir, "related.json"),
      ).status,
      0,
    );
    // Bevestigde veiligheid staat los van inhoudelijke status, ook bij een losse notitie.
    writeFileSync(input,JSON.stringify({schemaVersion:1,decisions:[{...decision,status:"note",safetyBlocked:true}]}));
    assert.equal(run("review","--bank",path,"--decisions",input).status,0);
    const after=JSON.parse(gunzipSync(readFileSync(path)));
    assert.equal(after.records[0].safetyReviews.at(-1).status,"blocked");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
