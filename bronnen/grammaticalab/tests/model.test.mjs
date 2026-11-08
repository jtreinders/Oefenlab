import test from "node:test";
import assert from "node:assert/strict";
import {
  generate,
  series,
  topics,
  patterns,
  answer,
  check,
  words,
  fingerprint,
} from "../../../site/nederlands/grammaticalab/engine.mjs";
import {
  lexicon,
  validateLexicon,
} from "../../../site/nederlands/grammaticalab/lexicon/index.mjs";
import {
  finite,
  adjectiveForm,
} from "../../../site/nederlands/grammaticalab/rules.mjs";
import {
  adapt,
  load,
  save,
} from "../../../site/nederlands/grammaticalab/session.mjs";
import { references, lexemes } from "./reference-cases.mjs";
import { irregular, regular, nounReference } from "./lexical-reference.mjs";
function decode(markup) {
  const tokens = [],
    clauses = {};
  for (const m of markup.matchAll(
    /([bt]?[SPWL MBC])\{([^}]+)\}|([^\s{}]+\/\w+)/g,
  )) {
    const tag = m[1],
      clause = tag?.startsWith("b")
        ? "bijzin"
        : tag?.startsWith("t")
          ? "tweede-hoofdzin"
          : tag
            ? "hoofdzin"
            : null;
    const role = {
      S: "subject",
      P: "pv",
      W: "wg",
      L: "lv",
      M: "mv",
      B: "bwb",
      C: "connector",
    }[tag?.at(-1)];
    const ids = [];
    for (const item of (m[2] || m[3]).split(" ")) {
      const [text, pos] = item.split("/");
      ids.push(tokens.length);
      tokens.push({ text, pos, clause });
    }
    if (clause) {
      const c = (clauses[clause] ||= {
        subject: [],
        pv: [],
        wg: [],
        lv: [],
        mv: [],
      });
      if (c[role]) c[role].push(...ids);
      if (role === "pv") c.wg.push(...ids);
    }
  }
  tokens[0].text = tokens[0].text[0].toUpperCase() + tokens[0].text.slice(1);
  return { tokens, clauses };
}
for (const [patternId, markup] of references)
  test("Onafhankelijke constructieanalyse " + patternId, () => {
    const frame = patterns.find((p) => p.id === patternId).frame;
    const s = generate({
      seed: 1,
      patternId,
      lexemes: {
        ...lexemes,
        dependentVerb: ["p40", "p44", "p48", "p52", "p56", "p60"].includes(
          patternId,
        )
          ? "werken"
          : "lachen",
        frontAdverb: markup.match(/B\{([^/]+)/)?.[1].toLowerCase(),
        verb:
          frame === "transitive"
            ? "lezen"
            : frame === "ditransitive"
              ? "geven"
              : "lachen",
      },
    });
    const expected = decode(markup);
    assert.deepEqual(
      s.tokens.map(({ text, pos, clause }) => ({ text, pos, clause })),
      expected.tokens,
    );
    const indices = (ids) =>
      ids.map((id) => s.tokens.findIndex((t) => t.id === id));
    for (const c of s.clauses)
      for (const k of ["subject", "pv", "wg", "lv", "mv"])
        assert.deepEqual(
          indices(c[k]),
          expected.clauses[c.id][k],
          c.id + ":" + k,
        );
    for (const topic of topics) {
      const ex =
        topic.kind === "woordsoort"
          ? {
              woorden: expected.tokens.flatMap((t, i) =>
                t.pos === topic.id ? [i] : [],
              ),
            }
          : topic.id === "og"
            ? {
                onderwerp: expected.clauses.hoofdzin.subject,
                gezegde: expected.clauses.hoofdzin.wg,
              }
            : { woorden: expected.clauses.hoofdzin[topic.id] };
      assert.deepEqual(
        Object.fromEntries(
          Object.entries(answer(s, topic.id)).map(([k, v]) => [k, indices(v)]),
        ),
        ex,
      );
    }
  });
const npCases = [
  [
    "p1",
    { object: "boek", determiner: "een", adjectives: ["nieuw"] },
    "De leerling leest een nieuw boek.",
  ],
  [
    "p1",
    { object: "boek", determiner: "het", adjectives: ["nieuw"] },
    "De leerling leest het nieuwe boek.",
  ],
  [
    "p1",
    { object: "brief", determiner: "een", adjectives: ["kort"] },
    "De leerling leest een korte brief.",
  ],
  [
    "p1",
    { object: "boek", determiner: "mijn", adjectives: ["nieuw"] },
    "De leerling leest mijn nieuwe boek.",
  ],
  [
    "p1",
    { object: "boek", determiner: "ons", adjectives: ["nieuw"] },
    "De leerling leest ons nieuwe boek.",
  ],
  [
    "p1",
    { object: "brief", determiner: "ons", adjectives: ["kort"] },
    "De leerling leest onze korte brief.",
  ],
  ["p1", { pronoun: "ik" }, "Ik lees het boek."],
  ["p1", { pronoun: "jij" }, "Jij leest het boek."],
  ["p8", { pronoun: "jij" }, "Lees jij het boek?"],
  ["p1", { pronoun: "wij", number: "pl" }, "Wij lezen het boek."],
  ["p3", { recipientPronoun: "hun" }, "De leerling geeft hun het boek."],
  ["p2", { number: "pl" }, "De leerlingen lazen het boek."],
  ["p11", { number: "pl" }, "De leerlingen hebben het boek gelezen."],
  [
    "p1",
    { object: "boek", determiner: "een", adjectives: ["mooi", "dik"] },
    "De leerling leest een mooi dik boek.",
  ],
];
for (const [p, options, text] of npCases)
  test("Referentie naamwoordgroep/congruentie: " + text, () => {
    const s = generate({
      seed: 1,
      patternId: p,
      lexemes: { ...lexemes, verb: p === "p3" ? "geven" : "lezen", ...options },
    });
    assert.equal(s.text, text);
  });
test("Lexicon: schema en onafhankelijke onregelmatige en regelmatige vervoeging", () => {
  assert(validateLexicon());
  const tested = new Set();
  for (const [lemma, expected] of Object.entries(irregular)) {
    const v = lexicon.verbs.find((v) => v.lemma === lemma);
    assert(v, lemma);
    tested.add(lemma);
    assert.equal(
      v.stem,
      { eten: "eet", verstaan: "versta" }[lemma] || expected[0].slice(0, -1),
    );
    assert.deepEqual(
      [v.present.sg, v.past.sg, v.past.pl, v.participle],
      expected,
      lemma,
    );
  }
  for (const [lemma, stem, suffix, prefix] of regular) {
    const v = lexicon.verbs.find((v) => v.lemma === lemma);
    assert(v, lemma);
    tested.add(lemma);
    assert.equal(v.stem, stem);
    assert.equal(v.present.sg, stem.endsWith("t") ? stem : stem + "t");
    assert.equal(v.past.sg, stem + suffix + "e");
    assert.equal(v.past.pl, stem + suffix + "en");
    assert.equal(v.auxiliary, lemma === "groeien" ? "zijn" : "hebben");
    assert.equal(
      v.participle,
      (prefix === "-" ? "" : prefix) +
        stem +
        (stem.endsWith(suffix) ? "" : suffix),
    );
  }
  assert.equal(tested.size, lexicon.verbs.length);
  for (const [lemma, forms] of Object.entries(nounReference)) {
    const n = lexicon.nouns.find((n) => n.lemma === lemma);
    assert(n, lemma);
    assert.deepEqual([n.article, n.plural], forms, lemma);
  }
});
test("Ongeldige data en onverenigbare lexemen falen expliciet", () => {
  for (const mutate of [
    (b) => (b.nouns[0].article = "een"),
    (b) => b.nouns.push(b.nouns[0]),
    (b) => (b.verbs[0].frames = ["fantasie"]),
    (b) => (b.verbs[0].subjects = ["onbekend"]),
    (b) => delete b.verbs[0].participle,
    (b) => (b.verbs[0].present.pl = "fout"),
    (b) => (b.pronouns[0].function = "alles"),
  ]) {
    const b = structuredClone(lexicon);
    mutate(b);
    assert.throws(() => validateLexicon(b));
  }
  assert.throws(() =>
    generate({ patternId: "p1", lexemes: { verb: "lezen", subject: "stoel" } }),
  );
  assert.throws(() =>
    generate({ patternId: "p1", lexemes: { verb: "lezen", object: "appel" } }),
  );
  assert.throws(() =>
    generate({ patternId: "p3", lexemes: { recipientPronoun: "hen" } }),
  );
  assert.throws(() =>
    generate({ patternId: "p1", lexemes: { verb: "slapen" } }),
  );
});
test("Exacte tokencontrole, twee vakken, ontbrekende en extra woorden", () => {
  const s = generate({ patternId: "p21" }),
    ex = answer(s, "wg");
  assert.equal(check(ex, ex).correct, true);
  assert.equal(check(ex, { woorden: ex.woorden.slice(1) }).correct, false);
  assert.equal(
    check(ex, { woorden: [...ex.woorden, s.tokens[0].id] }).correct,
    false,
  );
  assert.equal(check(ex, { woorden: ["onbekend"] }).correct, false);
  assert.equal(check(ex, { woorden: [...ex.woorden].reverse() }).correct, true);
  assert.equal(check(ex, { ...ex, onbekend: ["iets"] }).correct, false);
  assert.equal(
    check(answer(s, "og"), { onderwerp: ex.woorden, gezegde: ex.woorden })
      .correct,
    false,
  );
  assert.equal(check({ woorden: [] }, { woorden: [] }).correct, true);
  const sub = generate({ patternId: "p37" });
  assert.equal(
    check(answer(sub, "wg"), {
      woorden: [
        ...answer(sub, "wg").woorden,
        ...answer(sub, "wg", "bijzin").woorden,
      ],
    }).correct,
    false,
  );
});
test("Reproduceerbare gevarieerde reeksen voor alle 27 combinaties", () => {
  const signatures = new Set(patterns.map((p) => p.signature));
  assert.equal(signatures.size, patterns.length);
  for (const level of ["1F", "2F", "3F"])
    for (const t of topics)
      for (const seed of [1, 42, 54321]) {
        const stats = {};
        const ss = series({
          seed,
          level,
          topic: t.id,
          count: 30,
          statistics: stats,
        });
        assert.deepEqual(ss, series({ seed, level, topic: t.id, count: 30 }));
        assert.equal(new Set(ss.map((s) => s.text)).size, 30);
        assert.equal(new Set(ss.map(fingerprint)).size, 30);
        assert(stats.attempts >= 30);
        assert(
          new Set(
            ss.map((s) => s.clauses.find((c) => c.id === "hoofdzin").verb),
          ).size >= 5,
        );
        if (t.id === "mv" && level === "1F")
          assert(ss.every((s) => s.answers.mv.woorden.length));
      }
});
test("Niveaus hebben aantoonbaar verschillende complexiteit", () => {
  const averages = ["1F", "2F", "3F"].map((level) => {
    const ss = Array.from({ length: 300 }, (_, seed) =>
      generate({ seed, level }),
    );
    return ss.reduce((n, s) => n + s.difficulty.score, 0) / ss.length;
  });
  assert(averages[0] < averages[1] && averages[1] < averages[2]);
});
test("Adaptieve hulp en opslagfouten blijven werken", () => {
  const r = { support: 0, streak: 0 };
  adapt(r, true);
  adapt(r, true);
  assert.equal(r.support, 1);
  adapt(r, true);
  adapt(r, true);
  adapt(r, true);
  assert.equal(r.support, 2);
  adapt(r, false);
  assert.equal(r.support, 1);
  const fallback = { version: 1 },
    bad = {
      getItem() {
        throw Error();
      },
      setItem() {
        throw Error();
      },
    };
  assert.equal(load(bad, fallback), fallback);
  assert.equal(load(null, fallback), fallback);
  assert.doesNotThrow(() => save(bad, fallback));
  assert.equal(load({ getItem: () => "{kapot" }, fallback), fallback);
});

test("Onafhankelijke functies van persoonlijke voornaamwoorden en plaatsbepalingen", () => {
  const cases = [
    [
      "p5",
      { verb: "groeien", subject: "boom" },
      "De boom groeit.",
      { subject: "De boom", lv: "niet aanwezig", mv: "niet aanwezig" },
    ],
    [
      "p31",
      { verb: "groeien", subject: "boom" },
      "De boom is gegroeid.",
      { subject: "De boom", lv: "niet aanwezig", mv: "niet aanwezig" },
    ],
    [
      "p1",
      { verb: "helpen", subject: "docent", objectPronoun: "hem" },
      "De docent helpt hem.",
      { subject: "De docent", lv: "hem", mv: "niet aanwezig" },
    ],
    [
      "p5",
      { verb: "rennen", subject: "hond", place: "tuin" },
      "De hond rent in de tuin.",
      { subject: "De hond", lv: "niet aanwezig", mv: "niet aanwezig" },
    ],
    [
      "p31",
      { verb: "slapen", subject: "kat", place: "park" },
      "De kat heeft in het park geslapen.",
      { subject: "De kat", lv: "niet aanwezig", mv: "niet aanwezig" },
    ],
  ];
  for (const [patternId, options, text, expected] of cases) {
    const s = generate({
      seed: 1,
      patternId,
      lexemes: { ...lexemes, ...options },
    });
    assert.equal(s.text, text);
    const c = s.clauses[0];
    for (const [k, v] of Object.entries(expected))
      assert.equal(words(s, c[k]), v);
    assert.equal(
      s.tokens.filter((t) => t.pos === "vz").length,
      options.place ? 1 : 0,
    );
  }
  assert.throws(() =>
    generate({
      patternId: "p1",
      lexemes: { verb: "lezen", objectPronoun: "hem" },
    }),
  );
  assert.throws(() =>
    generate({
      patternId: "p1",
      lexemes: { verb: "lezen", object: "boek", adjectives: ["dik", "dun"] },
    }),
  );
  const personal = lexicon.adjectives.find((a) => a.lemma === "enthousiast");
  assert.deepEqual(personal.categories, ["person"]);
  assert.throws(() =>
    generate({
      patternId: "p1",
      lexemes: { verb: "lezen", object: "boek", adjectives: ["enthousiast"] },
    }),
  );
  assert.throws(() =>
    generate({ patternId: "p5", lexemes: { verb: "rennen", subject: "bij" } }),
  );
  assert.throws(() =>
    generate({ patternId: "p5", lexemes: { verb: "groeien", pronoun: "hij" } }),
  );
});
