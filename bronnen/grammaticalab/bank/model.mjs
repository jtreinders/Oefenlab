import {semanticQuality,SEMANTIC_VERSION} from "../../../site/nederlands/grammaticalab/scenarios.mjs";
import { topicState, sentenceReview } from "./annotation-review.mjs";
import { grammarTopics, effectiveAnswer, suitable, sentenceHash, inventory } from "../../../site/nederlands/grammaticalab/annotations.mjs";
import { reviewRisks } from "./review-risks.mjs";
import { inspectSafety } from "../../../site/nederlands/grammaticalab/safety.mjs";
import { payloadHash, freezeSentence } from "../../../site/nederlands/grammaticalab/quality.mjs";
import { createHash } from "node:crypto";
import {
  generate,
  fingerprint,
  patterns,
} from "../../../site/nederlands/grammaticalab/engine.mjs";
import { topics } from "../../../site/nederlands/grammaticalab/catalog.mjs";
import { lexicon } from "../../../site/nederlands/grammaticalab/lexicon/index.mjs";
import { validate } from "./validate.mjs";
export const SCHEMA = 1,
  GENERATOR = "grammaticalab-3.0";
export const hash = (x) =>
  createHash("sha256")
    .update(typeof x === "string" ? x : JSON.stringify(x))
    .digest("hex");
export const LEXICON = hash(lexicon).slice(0, 16);
const supportedLexicons = new Set([LEXICON, "6e8905d757c03a13"]); // Ongewijzigde historische banken.
export const levels = ["1F", "2F", "3F"];
export const statuses = [
  "candidate",
  "validated",
  "approved",
  "rejected",
  "flagged",
  "retired",
];
export const timestamp = "2026-11-08T00:00:00.000Z"; // CLI vereist expliciete batchdatum voor reproduceerbaarheid.
export const emptyBank = () => ({
  schemaVersion: SCHEMA,
  generatorVersion: GENERATOR,
  lexiconVersion: LEXICON,
  records: [],
  constructions: [],
});
export function makeRecord(sentence, at = timestamp) {
  const s = structuredClone(sentence);
  const generator = s.semanticPlan ? "grammaticalab-4.0-"+s.semanticPlan.version : GENERATOR;
  const id =
    "gl-" +
    hash([SCHEMA, generator, LEXICON, s.text.normalize("NFC")]).slice(0, 32);
  const mapping = new Map(s.tokens.map((t, i) => [t.id, `${id}:${i}`]));
  for (const t of s.tokens) {t.id = mapping.get(t.id);if(t.antecedent)t.antecedent=mapping.get(t.antecedent);}
  for (const c of s.clauses) {
    for (const k of ["subject", "pv", "wg", "lv", "mv", "tokens"])
      c[k] = c[k].map((id) => mapping.get(id));
    for (const g of c.groups) g.ids = g.ids.map((id) => mapping.get(id));
  }
  for (const a of Object.values(s.answers))
    for (const k of Object.keys(a)) a[k] = a[k].map((id) => mapping.get(id));
  s.id = id;
  return {
    id,
    schemaVersion: SCHEMA,
    generatorVersion: generator,
    lexiconVersion: LEXICON,
    constructionId: s.pattern,
    sentence: s,
    levels: [s.level],
    features: s.construction,
    categories: [...new Set(s.tokens.flatMap((t) => t.categories || []))],
    generatedAt: at,
    checks: null,
    annotations: inventory(s),
    status: "candidate",
    rejectionReason: null,
    reports: [],
    audit: [
      {
        from: null,
        to: "candidate",
        actor: "generator:" + generator,
        basis: "seed:" + s.seed,
        at,
      },
    ],
  };
}
export const contentHash = (r) =>
  hash({
    sentence: r.sentence,
    generatorVersion: r.generatorVersion,
    lexiconVersion: r.lexiconVersion,
    levels: r.levels,
  });
export function transition(r, to, { actor, basis, at, reviewedTopics } = {}) {
  if (
    !statuses.includes(to) ||
    !actor?.trim() ||
    !basis?.trim() ||
    !Number.isFinite(Date.parse(at))
  )
    throw Error("Statuswijziging vereist actor, grond en datum");
  const allowed = {
    candidate: ["validated", "rejected", "flagged", "retired"],
    validated: ["approved", "rejected", "flagged", "retired"],
    approved: ["rejected", "flagged", "retired"],
    flagged: ["approved", "rejected", "retired"],
    rejected: ["candidate", "retired"],
    retired: [],
  };
  if (!allowed[r.status]?.includes(to)) throw Error("Ongeldige statusovergang");
  if (
    to === "validated" &&
    (!r.checks?.passed || !actor.startsWith("validator:"))
  )
    throw Error("Validatie ontbreekt");
  if (to === "approved") {
    const checks = validate(r.sentence),
      expected = Object.keys(checks.supported)
        .filter((t) => checks.supported[t])
        .sort();
    if (
      !checks.passed ||
      actor.startsWith("validator:") ||
      !Array.isArray(reviewedTopics) ||
      JSON.stringify([...new Set(reviewedTopics)].sort()) !==
        JSON.stringify(expected)
    )
      throw Error(
        "Individuele beoordeling van alle ondersteunde antwoorden vereist",
      );
  }
  if (["approved", "rejected", "flagged"].includes(to) && !actor.startsWith("validator:") && actor !== "reports-import") {
    if (actor.startsWith("ai:") || actor.startsWith("agent:")) throw Error("AI-besluiten vereisen afzonderlijke AI-import");
    (r.teacherReviews ||= []).push({status:to,actor,basis,at,contentHash:contentHash(r),reviewedTopics:reviewedTopics || []});
  }
  r.audit.push({
    from: r.status,
    to,
    actor,
    basis,
    at,
    contentHash: contentHash(r),
    ...(to === "approved" ? { reviewedTopics } : {}),
  });
  r.status = to;
  r.rejectionReason = to === "rejected" ? basis : null;
}
export function runValidation(r, at = timestamp) {
  if (r.generatorVersion.startsWith("grammaticalab-4.") || r.sentence.semanticPlan) r.semanticChecks = semanticQuality(r.sentence);
  r.annotations = inventory(r.sentence);
  r.reviewRisks = reviewRisks(r.sentence);
  if (r.reviewRisks.length) r.needsReview = true;
  r.checks = { ...validate(r.sentence), at, contentHash: contentHash(r) };
  if (r.status === "candidate" && r.checks.passed)
    transition(r, "validated", {
      actor: "validator:" + r.checks.validator,
      basis: "gesloten-modelcontroles",
      at,
    });
  // Hercontrole wist nooit afkeuring, melding of individueel oordeel.
  if (r.status === "approved" && !r.checks.passed)
    transition(r, "flagged", {
      actor: "validator:" + r.checks.validator,
      basis: "hercontrole mislukt",
      at,
    });
  return r.checks;
}
export function assertBank(bank) {
  if (
    (bank?.annotationVersion && bank.annotationVersion !== "grammar-inventory-1") ||
    bank?.schemaVersion !== SCHEMA ||
    bank.generatorVersion !== GENERATOR ||
    !supportedLexicons.has(bank.lexiconVersion) ||
    !Array.isArray(bank.records) ||
    bank.records.length > 50000 ||
    !Array.isArray(bank.constructions)
  )
    throw Error("Onbekende bankversie of ongeldige bank");
  const seen = new Set(),
    texts = new Set();
  for (const r of bank.records) {
    if (
      !r ||
      r.schemaVersion !== SCHEMA ||
      ![GENERATOR, "grammaticalab-4.0-scenario-nl-1", "grammaticalab-4.0-scenario-nl-2", "grammaticalab-4.0-scenario-nl-3", "grammaticalab-4.0-scenario-nl-4"].includes(r.generatorVersion) ||
      !supportedLexicons.has(r.lexiconVersion) ||
      (bank.annotationVersion && r.annotations?.version !== bank.annotationVersion) ||
      !statuses.includes(r.status) ||
      r.id !== r.sentence?.id ||
      !Array.isArray(r.reports) ||
      !Array.isArray(r.audit) ||
      !r.audit.length ||
      r.audit.at(-1).to !== r.status
    )
      throw Error("Ongeldig zinsrecord");
    const expected =
      "gl-" +
      hash([
        SCHEMA,
        r.generatorVersion,
        r.lexiconVersion,
        r.sentence.text.normalize("NFC"),
      ]).slice(0, 32);
    if (r.id !== expected || seen.has(r.id) || texts.has(r.sentence.text))
      throw Error("Dubbel of gewijzigd zins-ID");
    if (
      r.constructionId !== r.sentence.pattern ||
      JSON.stringify(r.features) !== JSON.stringify(r.sentence.construction) ||
      JSON.stringify(r.levels) !== JSON.stringify([r.sentence.level])
    )
      throw Error("Gewijzigde metadata");
    if (r.sentence.tokens.some((t, i) => t.id !== `${r.id}:${i}`))
      throw Error("Instabiele token-ID");
    if (
      r.audit[0].to !== "candidate" ||
      r.audit[0].actor !== "generator:" + r.generatorVersion ||
      !Number.isFinite(Date.parse(r.generatedAt))
    )
      throw Error("Ontbrekende generatieherkomst");
    let previous = null;
    for (const e of r.audit) {
      if (
        e.from !== previous ||
        !statuses.includes(e.to) ||
        !e.actor ||
        !e.basis ||
        !Number.isFinite(Date.parse(e.at))
      )
        throw Error("Ongeldig beoordelingslogboek");
      if (
        previous &&
        !(
          {
            candidate: ["validated", "rejected", "flagged", "retired"],
            validated: ["approved", "rejected", "flagged", "retired"],
            approved: ["rejected", "flagged", "retired"],
            flagged: ["approved", "rejected", "retired"],
            rejected: ["candidate", "retired"],
            retired: [],
          }[previous] || []
        ).includes(e.to)
      )
        throw Error("Ongeldige historische statusovergang");
      previous = e.to;
    }
    seen.add(r.id);
    texts.add(r.sentence.text);
  }
  return bank;
}
export function individuallyApproved(r) {
  if (r.status !== "approved") return false;
  const e = r.audit.at(-1),
    checks = validate(r.sentence);
  return (
    r.status === "approved" &&
    e?.to === "approved" &&
    !e.actor.startsWith("validator:") &&
    e.contentHash === contentHash(r) &&
    checks.passed &&
    JSON.stringify([...(e.reviewedTopics || [])].sort()) ===
      JSON.stringify(
        Object.keys(checks.supported)
          .filter((t) => checks.supported[t])
          .sort(),
      )
  );
}
export function quality(r, bank) {
  if (individuallyApproved(r)) return "individual";
  if (
    r.status === "validated" &&
    bank.constructions.some(
      (c) =>
        c.id === r.constructionId &&
        c.status === "reviewed" &&
        c.generatorVersion === GENERATOR &&
        c.lexiconVersion === LEXICON &&
        c.actor &&
        c.basis,
    )
  )
    return "construction";
  return r.status === "validated" && validate(r.sentence).passed
    ? "automatic"
    : "unavailable";
}
export function currentAI(r) {
  return (r.aiReviews || []).filter(x => x.contentHash === contentHash(r)).at(-1);
}
export function admission(r) {
  const ai = currentAI(r), scan = inspectSafety(r.sentence.text);
  const latestAI = (r.aiReviews || []).at(-1);
  const aiSentence=sentenceReview(r,"ai"), teacherSentence=sentenceReview(r,"teacher");
  const assessed=(r.safetyAssessments||[]).filter(e=>e.hash===sentenceHash(r.sentence)).at(-1);
  const teacherApproved=individuallyApproved(r) || teacherSentence?.verdict === "approved";
  const teacherAt=teacherSentence?.at || (individuallyApproved(r)?r.audit.at(-1).at:null);
  const feedback=(r.teacherFeedback||[]).filter(d=>d.contentHash===contentHash(r)).at(-1);
  const blocked = (r.teacherFeedback||[]).some(d=>["blocked","risk"].includes(d.safety)) || (r.safetyReviews || []).some(x => ["blocked", "risk"].includes(x.status)) || latestAI?.safety === "blocked";
  return {
    semantic: r.generatorVersion.startsWith("grammaticalab-4.") || r.sentence.semanticPlan ? semanticQuality(r.sentence) : {status:"legacy-unreviewed"},
    technical: validate(r.sentence).passed,
    status: r.status,
    teacherApproved,
    teacherRejected: feedback?.provisionalTeacherVerdict === "rejected" || r.status === "rejected" || r.teacherReviews?.at(-1)?.status === "rejected" || ["rejected","doubtful"].includes(teacherSentence?.verdict),
    aiApproved: ai?.verdict === "approved" || aiSentence?.verdict === "approved",
    aiRejected: ["rejected", "doubtful"].includes(aiSentence ? aiSentence.verdict : latestAI?.verdict) && !(teacherApproved && Date.parse(teacherAt) >= Date.parse(aiSentence?.at || latestAI?.at)),
    topics: Object.fromEntries(grammarTopics.map(t=>{const a=topicState(r,t);return [t,{available:a.available,teacherApproved:a.teacherApproved,aiApproved:a.aiApproved,teacherRejected:a.teacherRejected,aiRejected:a.aiRejected}];})),
    safety: { ...scan, ...(ai ? { status: ai.safety, independent: true } : {}),
      ...(assessed?{status:assessed.status,independent:true}:{}), ...(blocked ? { status: "blocked" } : {}) },
  };
}
export function exportProduction(bank, { compact = true } = {}) {
  assertBank(bank);
  const quota = new Map(), eligibility = new Map(bank.records.map(r=>[r,admission(r)]));
  return {
    schemaVersion: 1,
    policy: "quality-safety-v1",
    sentences: bank.records
      .filter(r => { const a=eligibility.get(r); return r.sentence.release!=="candidate-only" && a.technical && a.semantic.status!=="rejected" && !a.aiRejected && !a.teacherRejected && !["flagged","retired"].includes(r.status) && a.safety.rulesPassed && !["blocked","risk"].includes(a.safety.status); })
      .sort((a, b) => a.id.localeCompare(b.id))
      .filter(r => {
        // Beperkte mobiele download: alle inhoudelijk goedgekeurde zinnen plus
        // maximaal 30 experimentele zinnen per constructie. Volledige bank blijft buiten site.
        if (!compact || eligibility.get(r).teacherApproved || eligibility.get(r).aiApproved) return true;
        const n=quota.get(r.constructionId)||0; quota.set(r.constructionId,n+1); return n<30;
      })
      .map((r) => { const supported = validate(r.sentence).supported; const s = {
        id: r.id,
        text: r.sentence.text,
        level: r.sentence.level,
        pattern: r.sentence.pattern,
        targetClause: r.sentence.targetClause,
        tokens: r.sentence.tokens.map(({ id, text, pos, subtype }) => ({
          id,
          text,
          pos,
          ...(subtype ? { subtype } : {}),
        })),
        clauses: r.sentence.clauses.map(
          ({ id, subject, pv, wg, lv, mv, tokens }) => ({
            id,
            subject,
            pv,
            wg,
            lv,
            mv,
            tokens,
          }),
        ),
        answers: Object.fromEntries(grammarTopics.map(t=>[t,effectiveAnswer(r,t)])),
        generatorVersion: r.generatorVersion,
        quality: eligibility.get(r).teacherApproved ? "individual" : eligibility.get(r).aiApproved ? "ai" : "experimental",
        supportedTopics: grammarTopics.filter(t=>suitable(r,t)),
        features: [...new Set(r.sentence.tokens.map(t=>t.pos))],
        fingerprint: fingerprint(r.sentence),
        mainVerb: r.sentence.clauses.find(
          (c) => c.id === r.sentence.targetClause,
        ).verb,
        domains: [
          ...new Set(r.sentence.tokens.map((t) => t.domain).filter(Boolean)),
        ],
      }; s.admission = { ...eligibility.get(r), payloadHash: payloadHash(s) };
      const uniform=s.supportedTopics.every(t=>{const p=s.admission.topics[t];return p.available && p.teacherApproved===s.admission.teacherApproved && p.aiApproved===s.admission.aiApproved;});
      if(uniform){delete s.admission.topics;s.admission.scopePolicy="uniform-supported-topics";}else s.admission.scopePolicy="per-topic";
      return freezeSentence(structuredClone(s)); }),
  };
}
export function produce({
  count = 10000,
  seed = 420,
  at = timestamp,
  existing = emptyBank(),
} = {}) {
  assertBank(existing);
  if (
    !Number.isInteger(count) ||
    count < 1 ||
    count > 20000 ||
    !Number.isInteger(seed) ||
    !Number.isFinite(Date.parse(at))
  )
    throw Error("Ongeldige productieparameters");
  const bank = structuredClone(existing),
    texts = new Set(bank.records.map((r) => r.sentence.text));
  const usage = {},
    verbs = {},
    nouns = {},
    adjectives = {},
    domains = {},
    near = new Map();
  const countUsage = (s) => {
    usage[s.pattern] = (usage[s.pattern] || 0) + 1;
    const v = s.clauses.find((c) => c.id === s.targetClause).verb;
    verbs[v] = (verbs[v] || 0) + 1;
    for (const t of s.tokens) {
      if (t.pos === "zn") {
        nouns[t.lemma] = (nouns[t.lemma] || 0) + 1;
        domains[t.domain] = (domains[t.domain] || 0) + 1;
      }
      if (t.pos === "bn") adjectives[t.lemma] = (adjectives[t.lemma] || 0) + 1;
    }
  };
  for (const r of bank.records) {
    near.set(
      fingerprint(r.sentence),
      (near.get(fingerprint(r.sentence)) || 0) + 1,
    );
    countUsage(r.sentence);
  }
  const report = {
    requested: count,
    attempts: 0,
    duplicates: 0,
    nearRejected: 0,
    balanceRejected: 0,
    invalid: 0,
    added: 0,
  };
  // Constructies krijgen beurtelings een quotum per niveau. Binnen ieder quotum
  // krijgt het voorstel met de laagste actuele lexicale belasting voorrang.
  const queues = levels.map((l) => patterns.filter((p) => p.level === l));
  while (report.added < count && report.attempts < count * 100) {
    const li = report.added % 3,
      ps = queues[li],
      min = Math.min(...ps.map((p) => usage[p.id] || 0));
    const p = ps.filter((p) => (usage[p.id] || 0) === min)[
      Math.floor(report.added / 3) %
        ps.filter((p) => (usage[p.id] || 0) === min).length
    ];
    let best = null,
      cost = Infinity;
    for (let j = 0; j < 8; j++) {
      const s = generate({
        seed: (seed + report.attempts++) >>> 0,
        patternId: p.id,
      });
      if (texts.has(s.text)) {
        report.duplicates++;
        continue;
      }
      const key = fingerprint(s);
      if ((near.get(key) || 0) >= Math.max(2, Math.ceil(count / 600))) {
        report.nearRejected++;
        continue;
      }
      const ns = s.tokens.filter((t) => t.pos === "zn"),
        v = s.clauses.find((c) => c.id === s.targetClause).verb;
      const score =
        s.tokens
          .filter((t) => t.pos === "bn")
          .reduce(
            (n, t) =>
              n + (adjectives[t.lemma] ? adjectives[t.lemma] / 5 : -1000),
            0,
          ) +
        (verbs[v] || 0) * 3 +
        ns.reduce((n, t) => n + (nouns[t.lemma] || 0), 0) +
        ns.reduce((n, t) => n + (domains[t.domain] || 0) / 20, 0);
      if (score < cost) {
        cost = score;
        best = s;
      }
    }
    if (!best) continue;
    const r = makeRecord(best, at);
    runValidation(r, at);
    if (!r.checks.passed) {
      report.invalid++;
      continue;
    }
    bank.records.push(r);
    texts.add(best.text);
    const key = fingerprint(best);
    near.set(key, (near.get(key) || 0) + 1);
    countUsage(best);
    report.added++;
  }
  report.balanceRejected =
    report.attempts -
    report.duplicates -
    report.nearRejected -
    report.added -
    report.invalid;
  if (report.added < count)
    throw Error("Productie uitgeput: " + JSON.stringify(report));
  return { bank, report };
}
export function reviewSet(bank, count = 270) {
  const selected = [],
    counts = Object.fromEntries(
      levels.flatMap((l) => topics.map((t) => [`${t.id}:${l}`, 0])),
    );
  const candidates = bank.records
    .filter((r) => r.checks?.passed)
    .sort(
      (a, b) =>
        a.checks.risks.length - b.checks.risks.length ||
        a.id.localeCompare(b.id),
    );
  for (const l of levels)
    for (const t of topics)
      for (const r of candidates) {
        if (counts[`${t.id}:${l}`] >= 10) break;
        if (
          r.sentence.level !== l ||
          !r.checks.supported[t.id] ||
          selected.includes(r)
        )
          continue;
        selected.push(r);
        for (const x of topics)
          if (r.checks.supported[x.id]) counts[`${x.id}:${l}`]++;
      }
  const keys = new Map(candidates.map((r) => [r.id, fingerprint(r.sentence)]));
  // Vul de eerste set evenredig per niveau; spreid daarna constructies.
  while (selected.length < Math.min(count, candidates.length)) {
    const levelUse = Object.fromEntries(
      levels.map((l) => [
        l,
        selected.filter((r) => r.sentence.level === l).length,
      ]),
    );
    const patternUse = {};
    for (const r of selected)
      patternUse[r.constructionId] = (patternUse[r.constructionId] || 0) + 1;
    const fingerprints = new Set(selected.map((r) => keys.get(r.id)));
    const remaining = candidates.filter((r) => !selected.includes(r));
    remaining.sort(
      (a, b) =>
        levelUse[a.sentence.level] - levelUse[b.sentence.level] ||
        Number(fingerprints.has(keys.get(a.id))) -
          Number(fingerprints.has(keys.get(b.id))) ||
        (patternUse[a.constructionId] || 0) -
          (patternUse[b.constructionId] || 0) ||
        a.checks.risks.length - b.checks.risks.length ||
        a.id.localeCompare(b.id),
    );
    selected.push(remaining[0]);
  }
  return { ...bank, records: selected };
}
