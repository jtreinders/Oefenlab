// Expliciet aangevraagde volledige controle; geen browser, geen dependencies.
// node bronnen/grammaticalab/tests/volume.mjs [rapport.json]
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import {
  series,
  topics,
  patterns,
  fingerprint,
  check,
} from "../../../site/nederlands/grammaticalab/engine.mjs";
import {
  lexicon,
  accepts,
} from "../../../site/nederlands/grammaticalab/lexicon/index.mjs";
import { irregular, regular } from "./lexical-reference.mjs";
const forms = new Map(Object.entries(irregular));
for (const [lemma, stem, suffix, prefix] of regular)
  forms.set(lemma, [
    stem.endsWith("t") ? stem : stem + "t",
    stem + suffix + "e",
    stem + suffix + "en",
    (prefix === "-" ? "" : prefix) +
      stem +
      (stem.endsWith(suffix) ? "" : suffix),
  ]);
const report = {
  cases: 0,
  series: 0,
  counts: Object.fromEntries(
    Object.entries(lexicon)
      .filter(([, v]) => Array.isArray(v))
      .map(([k, v]) => [k, v.length]),
  ),
  uniqueForms: {},
  used: {},
  unused: {},
  levels: {},
  patterns: {},
  verbs: {},
  mainVerbs: {},
  domains: {},
  pronounFunctions: {},
  rejected: {},
  attempts: 0,
  duplicateWithinSeries: 0,
  nearWithinSeries: 0,
  globalDuplicates: 0,
  globalNearDuplicates: 0,
};
const seen = new Set(),
  near = new Set(),
  used = Object.fromEntries(
    ["zn", "ww", "bn", "vn", "bw", "vz", "lw"].map((p) => [p, new Set()]),
  );
const inc = (o, k, n = 1) => (o[k] = (o[k] || 0) + n);
const word = (s, id) => s.tokens.find((t) => t.id === id);
function validate(s, topic) {
  assert.equal(new Set(s.tokens.map((t) => t.id)).size, s.tokens.length);
  const target = s.clauses.find((c) => c.id === s.targetClause);
  assert(target);
  for (const c of s.clauses) {
    assert.equal(c.pv.length, 1);
    assert(c.subject.length);
    assert(c.wg.includes(c.pv[0]));
    for (const role of ["subject", "pv", "wg", "lv", "mv"])
      for (const id of c[role]) assert.equal(word(s, id).clause, c.id);
    assert.equal(
      new Set([...c.subject, ...c.wg, ...c.lv, ...c.mv]).size,
      c.subject.length + c.wg.length + c.lv.length + c.mv.length,
    );
    const subject = c.subject.map((id) => word(s, id));
    const noun = subject.find((t) => t.pos === "zn");
    if (noun)
      assert.equal(
        c.number,
        lexicon.nouns.find((n) => n.lemma === noun.lemma).plural ===
          noun.text.toLowerCase()
          ? "pl"
          : "sg",
      );
    else {
      const pronoun = subject[0].text.toLowerCase();
      const expected = {
        ik: [1, "sg"],
        jij: [2, "sg"],
        hij: [3, "sg"],
        wij: [1, "pl"],
        jullie: [2, "pl"],
      };
      if (expected[pronoun])
        assert.deepEqual([c.person, c.number], expected[pronoun]);
      else {
        assert.equal(pronoun, "zij");
        assert.equal(c.person, 3);
      }
    }
    const v = lexicon.verbs.find((v) => v.lemma === c.verb),
      ref = forms.get(c.verb);
    assert(v && ref, c.verb);
    const pv = word(s, c.pv[0]).text.toLowerCase();
    if (c.tense === "perfect") {
      assert.equal(
        pv,
        c.verb === "groeien"
          ? c.number === "pl"
            ? "zijn"
            : "is"
          : c.number === "pl"
            ? "hebben"
            : c.person === 1 || (c.person === 2 && c.order !== "normal")
              ? "heb"
              : c.person === 2
                ? "hebt"
                : "heeft",
      );
      assert.equal(word(s, c.wg.at(-1)).text.toLowerCase(), ref[3]);
    } else if (c.tense === "modal") {
      assert.equal(pv, c.number === "pl" ? "willen" : "wil");
      assert.equal(word(s, c.wg.at(-1)).text.toLowerCase(), v.lemma);
    } else if (c.tense === "past")
      assert.equal(pv, ref[c.number === "pl" ? 2 : 1]);
    else
      assert.equal(
        pv,
        c.number === "pl"
          ? v.lemma
          : c.person === 1 || (c.person === 2 && c.order !== "normal")
            ? v.stem
            : ref[0],
      );
    const subjectCats = noun ? noun.categories : ["person"];
    assert(subjectCats.some((cat) => v.subjects.includes(cat)));
    const lvNoun = c.lv.map((id) => word(s, id)).find((t) => t.pos === "zn");
    if (lvNoun)
      assert(
        accepts(
          lexicon.nouns.find((n) => n.lemma === lvNoun.lemma),
          v.objects,
        ),
      );
    assert.equal(Boolean(c.lv.length), c.frame !== "intransitive");
    assert.equal(Boolean(c.mv.length), c.frame === "ditransitive");
    if (c.type === "bijzin")
      assert(
        s.tokens.indexOf(word(s, c.pv[0])) >
          s.tokens.indexOf(word(s, c.subject.at(-1))),
      );
    else if (c.order === "normal")
      assert(
        s.tokens.indexOf(word(s, c.pv[0])) >
          s.tokens.indexOf(word(s, c.subject.at(-1))),
      );
    else
      assert(
        s.tokens.indexOf(word(s, c.pv[0])) <
          s.tokens.indexOf(word(s, c.subject[0])),
      );
    const groupIds = c.groups.flatMap((g) => g.ids);
    assert.equal(groupIds.length, new Set(groupIds).size);
    for (const group of c.groups) {
      const ts = group.ids.map((id) => word(s, id)),
        n = ts.find((t) => t.pos === "zn");
      if (n) {
        const entry = lexicon.nouns.find((x) => x.lemma === n.lemma),
          determiner = ts.find((t) => ["lw", "vn"].includes(t.pos)),
          det = determiner.text.toLowerCase();
        if (determiner.pos === "lw")
          assert(
            (det === "een" && n.number === "sg") ||
              det === (n.number === "pl" ? "de" : entry.article),
          );
        for (const t of ts.filter((t) => t.pos === "bn")) {
          const a = lexicon.adjectives.find((a) => a.lemma === t.lemma);
          assert.equal(
            t.text,
            n.number === "sg" && entry.article === "het" && det === "een"
              ? a.base
              : a.inflected,
          );
          assert(accepts(entry, a.categories));
        }
        const dimensions = ts
          .filter((t) => t.pos === "bn")
          .map(
            (t) =>
              lexicon.adjectives.find((a) => a.lemma === t.lemma).dimension,
          );
        assert.equal(new Set(dimensions).size, dimensions.length);
      }
    }
  }
  const answer = s.answers[topic];
  assert(check(answer, answer).correct);
  const bad = structuredClone(answer);
  const key = Object.keys(bad)[0];
  bad[key].push("niet-bestaand");
  assert(!check(answer, bad).correct);
  if (["zn", "bn", "vn", "lw"].includes(topic))
    assert.deepEqual(
      answer.woorden,
      s.tokens.filter((t) => t.pos === topic).map((t) => t.id),
    );
  else if (topic === "og")
    assert.deepEqual(answer, { onderwerp: target.subject, gezegde: target.wg });
  else assert.deepEqual(answer.woorden, target[topic]);
}
for (const level of ["1F", "2F", "3F"]) {
  const summary = (report.levels[level] = {
    cases: 0,
    length: 0,
    score: 0,
    verbs: 0,
    clauses: 0,
  });
  for (const topic of topics)
    for (let round = 0; round < 125; round++) {
      const stats = {},
        ss = series({
          seed:
            round * 100003 +
            topics.indexOf(topic) * 1009 +
            ["1F", "2F", "3F"].indexOf(level) * 19000001,
          level,
          topic: topic.id,
          count: 30,
          statistics: stats,
        });
      report.series++;
      report.attempts += stats.attempts;
      for (const [k, n] of Object.entries(stats.rejected))
        inc(report.rejected, k, n);
      report.duplicateWithinSeries +=
        ss.length - new Set(ss.map((s) => s.text)).size;
      report.nearWithinSeries += ss.length - new Set(ss.map(fingerprint)).size;
      for (const s of ss) {
        validate(s, topic.id);
        report.cases++;
        summary.cases++;
        summary.length += s.difficulty.length;
        summary.score += s.difficulty.score;
        summary.verbs += s.difficulty.verbs;
        summary.clauses += s.difficulty.clauses;
        inc(report.patterns, s.pattern);
        inc(report.mainVerbs, s.clauses.find((c) => c.id === "hoofdzin").verb);
        for (const c of s.clauses) inc(report.verbs, c.verb);
        if (seen.has(s.text)) report.globalDuplicates++;
        seen.add(s.text);
        const key = fingerprint(s);
        if (near.has(key)) report.globalNearDuplicates++;
        near.add(key);
        for (const t of s.tokens) {
          used[t.pos]?.add(t.lemma || t.text.toLowerCase());
          if (t.pos === "vn")
            inc(
              report.pronounFunctions,
              `${t.text.toLowerCase()}:${t.function}:${t.number || ""}`,
            );
          if (t.domain) inc(report.domains, t.domain);
        }
      }
    }
  for (const k of ["length", "score", "verbs", "clauses"])
    summary[k] = Number((summary[k] / summary.cases).toFixed(3));
}
for (const [name, entries] of Object.entries(lexicon))
  if (Array.isArray(entries)) {
    report.uniqueForms[name] = new Set(entries.map((e) => e.lemma)).size;
    report.used[name] = entries.filter((e) =>
      name === "pronouns"
        ? report.pronounFunctions[`${e.lemma}:${e.function}:${e.number || ""}`]
        : used[e.pos].has(e.lemma),
    ).length;
    report.unused[name] = [
      ...new Set(
        entries.filter((e) => !used[e.pos].has(e.lemma)).map((e) => e.lemma),
      ),
    ];
  }
if (process.argv[2])
  writeFileSync(process.argv[2], JSON.stringify(report, null, 2) + "\n");
assert(report.cases >= 100000);
assert.equal(Object.keys(report.patterns).length, patterns.length);
assert.equal(report.duplicateWithinSeries, 0);
assert.equal(report.nearWithinSeries, 0);
for (const key of [
  "nouns",
  "verbs",
  "adjectives",
  "pronouns",
  "adverbs",
  "determiners",
])
  assert.equal(report.unused[key].length, 0, key + " onbereikbaar");

console.log(JSON.stringify(report, null, 2));
