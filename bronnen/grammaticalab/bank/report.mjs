import { topics } from "../../../site/nederlands/grammaticalab/catalog.mjs";
import { fingerprint } from "../../../site/nederlands/grammaticalab/engine.mjs";
import { lexicon } from "../../../site/nederlands/grammaticalab/lexicon/index.mjs";
import { selectSentences } from "../../../site/nederlands/grammaticalab/bank-runtime.mjs";
import { statuses, levels, quality, exportProduction } from "./model.mjs";
export function report(bank) {
  const production = exportProduction(bank),
    counts = Object.fromEntries(statuses.map((s) => [s, 0])),
    coverage = [],
    constructions = {},
    verbs = {},
    nouns = {},
    domains = {},
    categories = {},
    near = new Set();
  let nearRepeats = 0;
  const lengths = {},
    families = {},
    used = {};
  for (const r of bank.records) {
    counts[r.status]++;
    constructions[r.constructionId] =
      (constructions[r.constructionId] || 0) + 1;
    const s = r.sentence,
      k = fingerprint(s);
    lengths[s.difficulty.length] = (lengths[s.difficulty.length] || 0) + 1;
    families[s.construction.family] =
      (families[s.construction.family] || 0) + 1;
    for (const t of s.tokens) {
      (used[t.pos] ||= new Set()).add(t.lemma || t.text.toLowerCase());
    }
    if (near.has(k)) nearRepeats++;
    near.add(k);
    const v = s.clauses.find((c) => c.id === s.targetClause).verb;
    verbs[v] = (verbs[v] || 0) + 1;
    for (const t of s.tokens.filter((t) => t.pos === "zn")) {
      nouns[t.lemma] = (nouns[t.lemma] || 0) + 1;
      domains[t.domain] = (domains[t.domain] || 0) + 1;
    }
    for (const e of [
      ...(r.checks?.errors || []),
      ...r.reports.map((m) => ({ category: "melding:" + m.type })),
    ])
      categories[e.category] = (categories[e.category] || 0) + 1;
  }
  for (const level of levels)
    for (const t of topics) {
      const suitable = bank.records.filter(
        (r) => r.sentence.level === level && r.checks?.supported[t.id],
      );
      coverage.push({
        topic: t.id,
        level,
        candidates: suitable.length,
        individual: suitable.filter((r) => quality(r, bank) === "individual")
          .length,
        construction: suitable.filter(
          (r) => quality(r, bank) === "construction",
        ).length,
        automatic: suitable.filter((r) => quality(r, bank) === "automatic")
          .length,
        production: production.sentences.filter(
          (s) => s.level === level && s.supportedTopics.includes(t.id),
        ).length,
        reviewGap: Math.max(
          0,
          10 - suitable.filter((r) => quality(r, bank) === "individual").length,
        ),
        series: Object.fromEntries(
          [5, 10, 15, 20, 30].map((count) => {
            try {
              selectSentences(production, { level, topic: t.id, count });
              return [count, true];
            } catch {
              return [count, false];
            }
          }),
        ),
      });
    }
  return {
    schemaVersion: 1,
    statuses: counts,
    total: bank.records.length,
    reportedSentences: bank.records.filter((r) => r.reports.length).length,
    individual: counts.approved,
    production: production.sentences.length,
    lexicon: Object.fromEntries(
      Object.entries(lexicon)
        .filter(([, v]) => Array.isArray(v))
        .map(([k, v]) => [
          k,
          {
            records: v.length,
            lemmas: new Set(v.map((e) => e.lemma)).size,
            review: "interne vorm-/schemacontrole; geen externe goedkeuring",
          },
        ]),
    ),
    coverage,
    constructions,
    verbs,
    nouns,
    domains,
    lengths,
    families,
    usedLexicon: Object.fromEntries(
      Object.entries(used).map(([k, v]) => [k, v.size]),
    ),
    errorCategories: categories,
    variation: {
      exactDuplicates:
        bank.records.length -
        new Set(bank.records.map((r) => r.sentence.text)).size,
      nearRepeats,
      fingerprintDefinition:
        "naamwoorden vervangen door categorieën, adjectieven door bn; geen parafrasemeting",
    },
    limits: [
      "Automatische controles bewijzen geen natuurlijkheid.",
      "Constructiebeoordeling is geen individuele zinsgoedkeuring.",
      "Reekscapaciteit gemeten met seed 1 en lege historie; lokale historie kan de ruimte verkleinen.",
    ],
  };
}
