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
} from "../../../site/nederlands/grammaticalab/engine.mjs";
import {
  adapt,
  load,
  save,
} from "../../../site/nederlands/grammaticalab/session.mjs";
// Onafhankelijk opgeschreven analyses. Indexen verwijzen naar zichtbare tokens,
// inclusief leestekens; geen afleiding uit generatorannotaties.
const gold = [
  {
    p: "p1",
    text: "De dochter bewaart het schrift.",
    subject: [0, 1],
    pv: [2],
    wg: [2],
    lv: [3, 4],
    mv: [],
    zn: [1, 4],
    lw: [0, 3],
    bn: [],
    vn: [],
  },
  {
    p: "p2",
    text: "De dochter bewaarde het schrift.",
    subject: [0, 1],
    pv: [2],
    wg: [2],
    lv: [3, 4],
    mv: [],
    zn: [1, 4],
    lw: [0, 3],
    bn: [],
    vn: [],
  },
  {
    p: "p3",
    text: "De aardige dochter bewaart het nieuwe schrift.",
    subject: [0, 1, 2],
    pv: [3],
    wg: [3],
    lv: [4, 5, 6],
    mv: [],
    zn: [2, 6],
    lw: [0, 4],
    bn: [1, 5],
    vn: [],
  },
  {
    p: "p4",
    text: "De vrienden bewaren het schrift.",
    subject: [0, 1],
    pv: [2],
    wg: [2],
    lv: [3, 4],
    mv: [],
    zn: [1, 4],
    lw: [0, 3],
    bn: [],
    vn: [],
  },
  {
    p: "p5",
    text: "Hij bekijkt de foto.",
    subject: [0],
    pv: [1],
    wg: [1],
    lv: [2, 3],
    mv: [],
    zn: [3],
    lw: [2],
    bn: [],
    vn: [0],
  },
  {
    p: "p6",
    text: "De dochter bewaart mijn schrift.",
    subject: [0, 1],
    pv: [2],
    wg: [2],
    lv: [3, 4],
    mv: [],
    zn: [1, 4],
    lw: [0],
    bn: [],
    vn: [3],
  },
  {
    p: "p7",
    text: "De dochter toont de vriendin het schrift.",
    subject: [0, 1],
    pv: [2],
    wg: [2],
    lv: [5, 6],
    mv: [3, 4],
    zn: [1, 4, 6],
    lw: [0, 3, 5],
    bn: [],
    vn: [],
  },
  {
    p: "p8",
    text: "De dochter lacht.",
    subject: [0, 1],
    pv: [2],
    wg: [2],
    lv: [],
    mv: [],
    zn: [1],
    lw: [0],
    bn: [],
    vn: [],
  },
  {
    p: "p15",
    text: "Vandaag heeft de dochter de vriendin het nieuwe schrift getoond.",
    subject: [2, 3],
    pv: [1],
    wg: [1, 9],
    lv: [6, 7, 8],
    mv: [4, 5],
    zn: [3, 5, 8],
    lw: [2, 4, 6],
    bn: [7],
    vn: [],
  },
  {
    p: "p19",
    text: "Vandaag wil de aardige dochter het nieuwe schrift bewaren nadat de bel heeft geklonken.",
    subject: [2, 3, 4],
    pv: [1],
    wg: [1, 8],
    lv: [5, 6, 7],
    mv: [],
    zn: [4, 7, 11],
    lw: [2, 5, 10],
    bn: [3, 6],
    vn: [],
    sub: { subject: [10, 11], pv: [12], wg: [12, 13], lv: [], mv: [] },
  },
  {
    p: "p22",
    text: "Nadat de bel heeft geklonken, wil de dochter mijn nieuwe schrift bewaren.",
    subject: [7, 8],
    pv: [6],
    wg: [6, 12],
    lv: [9, 10, 11],
    mv: [],
    zn: [2, 8, 11],
    lw: [1, 7],
    bn: [10],
    vn: [9],
    sub: { subject: [1, 2], pv: [3], wg: [3, 4], lv: [], mv: [] },
  },
];
for (const g of gold)
  test("Handmatig gecontroleerd " + g.p, () => {
    const s = generate({ seed: 17, patternId: g.p });
    assert.equal(s.text, g.text);
    const index = (ids) =>
      ids.map((id) => s.tokens.findIndex((t) => t.id === id));
    const c = s.clauses.find((x) => x.id === "hoofdzin");
    for (const k of ["subject", "pv", "wg", "lv", "mv"])
      assert.deepEqual(index(c[k]), g[k], k);
    for (const k of ["zn", "lw", "bn", "vn"])
      assert.deepEqual(
        s.tokens.flatMap((t, i) => (t.pos === k ? [i] : [])),
        g[k],
        k,
      );
    if (g.sub)
      for (const k of ["subject", "pv", "wg", "lv", "mv"])
        assert.deepEqual(
          index(s.clauses.find((x) => x.id === "bijzin")[k]),
          g.sub[k],
          k,
        );
    for (const t of topics) {
      const ex = answer(s, t.id);
      assert.equal(check(ex, ex).correct, true);
    }
  });
test("Exacte tokencontrole: ontbrekende, extra en onbekende woorden", () => {
  const s = generate({ seed: 17, patternId: "p15" }),
    ex = answer(s, "wg");
  assert.equal(words(s, ex.woorden), "heeft getoond");
  assert.equal(check(ex, { woorden: ex.woorden.slice(1) }).correct, false);
  assert.equal(
    check(ex, { woorden: [...ex.woorden, s.tokens[0].id] }).correct,
    false,
  );
  assert.equal(check(ex, { woorden: ["onbekend"] }).correct, false);
  assert.equal(check(ex, { woorden: [...ex.woorden].reverse() }).correct, true);
  assert.equal(
    check(answer(s, "og"), { onderwerp: ex.woorden, gezegde: ex.woorden })
      .correct,
    false,
  );
  assert.equal(check({ woorden: [] }, { woorden: [] }).correct, true);
});
test("Reproduceerbaar, unieke reeks en alle 24 bouwplannen", () => {
  assert.deepEqual(
    series({ seed: 42, count: 30, level: "3F" }),
    series({ seed: 42, count: 30, level: "3F" }),
  );
  assert.equal(patterns.length, 24);
  for (const level of ["1F", "2F", "3F"])
    for (const topic of topics) {
      const ss = series({ level, topic: topic.id, count: 30 });
      assert.equal(new Set(ss.map((s) => s.text)).size, 30);
    }
});
// 1002 per onderwerp, verdeeld over drie niveaus. Structurele volumetest:
// dit bewijst invariantbehoud; de goudvoorbeelden hierboven toetsen inhoud apart.
for (const topic of topics)
  test(`1002 gegenereerde gevallen: ${topic.name}`, () => {
    for (const level of ["1F", "2F", "3F"])
      for (let i = 0; i < 334; i++) {
        const s = series({
          seed: i * 31 + 200,
          level,
          topic: topic.id,
          count: 1,
        })[0];
        assert.equal(s.level, level);
        assert.equal(new Set(s.tokens.map((t) => t.id)).size, s.tokens.length);
        assert.equal(
          check(s.answers[topic.id], s.answers[topic.id]).correct,
          true,
        );
        for (const c of s.clauses) {
          assert.equal(c.pv.length, 1);
          assert(c.subject.length);
          assert(c.wg.includes(c.pv[0]));
          for (const id of [...c.subject, ...c.pv, ...c.wg, ...c.lv, ...c.mv])
            assert(s.tokens.some((t) => t.id === id && t.clause === c.id));
          for (const id of c.wg)
            assert.equal(s.tokens.find((t) => t.id === id).pos, "ww");
        }
        // Onafhankelijke lexicale uitsluitingen tegen bekende ontwerpfouten.
        assert(!/de meisje|het brief|de boek|hebben gelacht/i.test(s.text));
      }
  });
test("Adaptieve hulp, 2 dan 3 correcte vragen, herstel bij fout", () => {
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
  assert.equal(r.streak, 0);
});
test("Opslag geweigerd, beschadigd of afwezig: geheugen blijft bruikbaar", () => {
  const d = { version: 1 };
  const bad = {
    getItem() {
      throw Error();
    },
    setItem() {
      throw Error();
    },
  };
  assert.equal(load(bad, d), d);
  assert.equal(load(null, d), d);
  assert.doesNotThrow(() => save(bad, d));
  assert.equal(load({ getItem: () => "{kapot" }, d), d);
});
test("Onafhankelijke vervoegingscontrole en dekking van ieder bouwplan", () => {
  // Bewust apart van het generatorlexicon vastgelegd.
  const finiteForms = {
    bekijkt: ["bekijken", "bekeken", "bekeek"],
    maakt: ["maken", "gemaakt", "maakte"],
    bewaart: ["bewaren", "bewaard", "bewaarde"],
    zoekt: ["zoeken", "gezocht", "zocht"],
    geeft: ["geven", "gegeven", "gaf"],
    toont: ["tonen", "getoond", "toonde"],
    stuurt: ["sturen", "gestuurd", "stuurde"],
    lacht: ["lachen", "gelachen", "lachte"],
  };
  const pluralSubjects = [
    "leerlingen",
    "docenten",
    "buren",
    "trainers",
    "ouders",
    "vrienden",
    "kinderen",
    "studenten",
  ];
  const seen = new Set(),
    lexicalVerbs = new Set();
  for (let seed = 0; seed < 3000; seed++) {
    const s = generate({ seed, level: ["1F", "2F", "3F"][seed % 3] });
    seen.add(s.pattern);
    const c = s.clauses.find((x) => x.id === "hoofdzin");
    const text = (ids) =>
      s.tokens
        .filter((t) => ids.includes(t.id))
        .map((t) => t.text.toLowerCase());
    const subj = text(c.subject),
      finite = text(c.pv)[0],
      other = text(c.wg).filter((x) => x !== finite),
      plural = subj.some((x) => pluralSubjects.includes(x));
    if (s.level === "1F") {
      if (plural)
        assert(Object.values(finiteForms).some((a) => a[0] === finite));
      else
        assert(
          Object.entries(finiteForms).some(
            ([sg, a]) => sg === finite || a[2] === finite,
          ),
        );
    } else {
      assert(["heeft", "hebben", "wil", "willen"].includes(finite));
      assert.equal(plural, ["hebben", "willen"].includes(finite));
      assert.equal(other.length, 1);
      assert(
        Object.values(finiteForms).some(
          (a) =>
            a[finite === "wil" || finite === "willen" ? 0 : 1] === other[0],
        ),
      );
    }
    for (const [sg, a] of Object.entries(finiteForms))
      if ([sg, ...a].includes(finite) || other.some((v) => a.includes(v)))
        lexicalVerbs.add(sg);
  }
  assert.equal(seen.size, 24);
  assert.equal(lexicalVerbs.size, 8);
});
test("Alleen de expliciete hoofdzin bij ontleding; woordsoorten in beide deelzinnen", () => {
  const s = generate({ seed: 17, patternId: "p22" }),
    main = s.clauses.find((c) => c.id === "hoofdzin"),
    sub = s.clauses.find((c) => c.id === "bijzin");
  assert.equal(words(s, answer(s, "pv").woorden), "wil");
  assert.equal(words(s, answer(s, "pv", "bijzin").woorden), "heeft");
  assert.equal(words(s, answer(s, "wg", "bijzin").woorden), "heeft geklonken");
  assert.equal(
    check(answer(s, "wg"), { woorden: [...main.wg, ...sub.wg] }).correct,
    false,
  );
  assert.equal(words(s, answer(s, "zn").woorden), "bel dochter schrift");
});
