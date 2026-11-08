export const topics = [
  ["wg", "Werkwoordelijk gezegde", "zinsdeel"],
  ["zn", "Zelfstandig naamwoord", "woordsoort"],
  ["lw", "Lidwoord", "woordsoort"],
  ["bn", "Bijvoeglijk naamwoord", "woordsoort"],
  ["vn", "Voornaamwoord", "woordsoort"],
  ["og", "Onderwerp en gezegde", "zinsdeel"],
  ["pv", "Persoonsvorm", "zinsdeel"],
  ["lv", "Lijdend voorwerp", "zinsdeel"],
  ["mv", "Meewerkend voorwerp", "zinsdeel"],
].map(([id, name, kind]) => ({ id, name, kind }));
export function random(seed = 1) {
  let x = seed >>> 0;
  return () => {
    x += 0x6d2b79f5;
    let t = x;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
import {
  nouns,
  verbs,
  adjectives,
  pronouns,
  adverbs,
  prepositions,
  accepts,
} from "./lexicon/index.mjs";
import { patterns } from "./constructions.mjs";
import { finite, adjectiveForm, difficulty } from "./rules.mjs";
import { answer } from "./answers.mjs";
export { patterns, answer };
export { check, words } from "./answers.mjs";
const pick = (r, a) => {
  if (!a.length) throw Error("Geen passende taalgegevens");
  return a[Math.floor(r() * a.length)];
};
const w = (text, pos, extra = {}) => ({ text, pos, ...extra });
export function generate({
  seed = 1,
  level = "1F",
  patternId,
  lexemes = {},
} = {}) {
  if (!["1F", "2F", "3F"].includes(level)) throw Error("Onbekend niveau");
  if (lexemes.number && !["sg", "pl"].includes(lexemes.number))
    throw Error("Onjuist getal");
  const r = random(seed),
    p = patternId
      ? patterns.find((p) => p.id === patternId)
      : pick(
          r,
          patterns.filter((p) => p.level === level),
        );
  if (!p) throw Error("Onbekend patroon");
  const chooseNoun = (categories, role, lemma) => {
    const pool = nouns.filter(
      (n) =>
        accepts(n, categories) &&
        n.roles.includes(role) &&
        (p.level !== "1F" || n.level === "1F" || lemma),
    );
    const n = lemma ? pool.find((n) => n.lemma === lemma) : pick(r, pool);
    if (!n) throw Error("Onverenigbaar naamwoord: " + lemma);
    return n;
  };
  const verbPool = verbs.filter(
    (v) =>
      v.frames.includes(p.frame) &&
      (p.tense !== "modal" || v.subjects.includes("person")) &&
      (p.level !== "1F" || v.level === "1F" || lexemes.verb),
  );
  const verb = lexemes.verb
    ? verbPool.find((v) => v.lemma === lexemes.verb)
    : pick(r, verbPool);
  if (!verb) throw Error("Onverenigbaar werkwoord");
  const tokens = [],
    clauses = [];
  function nounGroup(
    n,
    role,
    { number = "sg", determiner, adjectiveCount = 0 } = {},
  ) {
    let det =
      determiner ||
      (role === "lv" && !lexemes.plain && r() < 0.2
        ? pick(
            r,
            pronouns.filter((x) => x.function === "determiner"),
          ).lemma
        : number === "pl"
          ? "de"
          : r() < 0.25
            ? "een"
            : n.article);
    if (number === "pl" && det === "een") throw Error("Een bij meervoud");
    if (det === "ons" && (number === "pl" || n.article === "de")) det = "onze";
    if (det === "onze" && number === "sg" && n.article === "het") det = "ons";
    const poss = pronouns.find(
      (x) => x.lemma === det && x.function === "determiner",
    );
    if (!poss && !["de", "het", "een"].includes(det))
      throw Error("Ongeldige determinator");
    if (!poss && det !== "een" && det !== (number === "pl" ? "de" : n.article))
      throw Error("Onjuist lidwoord");
    const options = adjectives.filter((a) => accepts(n, a.categories));
    let chosen = [];
    if (lexemes.adjectives && role === "lv") {
      chosen = lexemes.adjectives.map((lemma) =>
        options.find((a) => a.lemma === lemma),
      );
      if (chosen.some((a) => !a))
        throw Error("Onverenigbaar bijvoeglijk naamwoord");
      // Expliciete bijvoeglijke naamwoorden gelden alleen voor het lijdend voorwerp.
    } else {
      const available = [...options];
      for (let i = 0; i < adjectiveCount && available.length; i++) {
        const a = pick(r, available);
        chosen.push(a);
        for (let j = available.length - 1; j >= 0; j--)
          if (available[j].dimension === a.dimension) available.splice(j, 1);
      }
    }
    if (new Set(chosen.map((a) => a.dimension)).size !== chosen.length)
      throw Error("Onverenigbare adjectiefdimensies");
    return [
      w(
        det,
        poss ? "vn" : "lw",
        poss ? { subtype: "bezittelijk", function: "determiner" } : {},
      ),
      ...chosen.map((a) =>
        w(adjectiveForm(a, n, det, number), "bn", { lemma: a.lemma }),
      ),
      w(number === "pl" ? n.plural : n.lemma, "zn", {
        lemma: n.lemma,
        number,
        categories: n.categories,
        domain: n.domain,
      }),
    ];
  }
  function build(
    id,
    v,
    frame,
    { sub = false, order = "normal", tense = p.tense, forced = false } = {},
  ) {
    const c = {
      id,
      type: sub ? "bijzin" : "hoofdzin",
      subject: [],
      pv: [],
      wg: [],
      lv: [],
      mv: [],
      groups: [],
      verb: v.lemma,
      frame,
    };
    clauses.push(c);
    const put = (parts, role) => {
      const ids = parts.map((part) => {
        const id = `s${seed}-${tokens.length}`;
        tokens.push({
          ...part,
          id,
          clause: c.id,
          roles: role === "pv" ? ["pv", "wg"] : [role],
        });
        return id;
      });
      if (c[role]) c[role].push(...ids);
      if (role === "pv") c.wg.push(...ids);
      c.groups.push({ role, ids });
      return ids;
    };
    const n = chooseNoun(
      v.subjects,
      "subject",
      forced ? lexemes.subject : lexemes.dependentSubject,
    );
    let number =
      !forced && lexemes.dependentSubject
        ? "sg"
        : forced && lexemes.number
          ? lexemes.number
          : p.level !== "1F" && r() < 0.3
            ? "pl"
            : "sg";
    let person = 3;
    const subjectPronoun =
      forced && lexemes.pronoun
        ? pronouns.find(
            (x) =>
              x.lemma === lexemes.pronoun &&
              x.function === "subject" &&
              (!lexemes.number || x.number === number),
          )
        : v.subjects.includes("person") &&
            !Object.hasOwn(lexemes, "subject") &&
            r() < 0.25
          ? pick(
              r,
              pronouns.filter((x) => x.function === "subject"),
            )
          : null;
    if (
      forced &&
      lexemes.pronoun &&
      (!subjectPronoun || !v.subjects.includes("person"))
    )
      throw Error("Ongeldig onderwerpsvoornaamwoord");
    if (subjectPronoun) {
      number = subjectPronoun.number;
      person = subjectPronoun.person;
    }
    const subject = subjectPronoun
      ? [
          w(subjectPronoun.lemma, "vn", {
            subtype: "persoonlijk",
            person,
            number,
            function: "subject",
          }),
        ]
      : nounGroup(n, "subject", {
          number,
          determiner: forced
            ? lexemes.subjectDeterminer
            : lexemes.dependentSubject
              ? "de"
              : undefined,
          adjectiveCount: lexemes.plain ? 0 : r() < 0.25 ? 1 : 0,
        });
    const objectPronoun =
      forced && lexemes.objectPronoun
        ? pronouns.find(
            (x) => x.lemma === lexemes.objectPronoun && x.function === "lv",
          )
        : !lexemes.plain && v.objects.includes("person") && r() < 0.3
          ? pick(
              r,
              pronouns.filter((x) => x.function === "lv"),
            )
          : null;
    if (
      forced &&
      lexemes.objectPronoun &&
      (!objectPronoun || !v.objects.includes("person"))
    )
      throw Error("Onverenigbaar voorwerpsvoornaamwoord");
    const obj =
      frame === "intransitive"
        ? []
        : objectPronoun
          ? [
              w(objectPronoun.lemma, "vn", {
                subtype: "persoonlijk",
                function: "lv",
                person: objectPronoun.person,
                number: objectPronoun.number,
              }),
            ]
          : nounGroup(
              chooseNoun(v.objects, "lv", forced ? lexemes.object : undefined),
              "lv",
              {
                determiner: forced ? lexemes.determiner : undefined,
                adjectiveCount: lexemes.plain
                  ? 0
                  : p.level === "1F"
                    ? r() < 0.3
                      ? 1
                      : 0
                    : r() < 0.35
                      ? 2
                      : 1,
              },
            );
    let recipient = [];
    if (frame === "ditransitive") {
      const recPron =
        forced && lexemes.recipientPronoun
          ? pronouns.find(
              (x) =>
                x.lemma === lexemes.recipientPronoun && x.function === "mv",
            )
          : !lexemes.plain && r() < 0.25
            ? pick(
                r,
                pronouns.filter((x) => x.function === "mv"),
              )
            : null;
      if (forced && lexemes.recipientPronoun && !recPron)
        throw Error("Ongeldig ontvangersvoornaamwoord");
      recipient = recPron
        ? [
            w(recPron.lemma, "vn", {
              subtype: "persoonlijk",
              function: "mv",
              person: recPron.person,
              number: recPron.number,
            }),
          ]
        : nounGroup(
            chooseNoun(
              v.recipients,
              "mv",
              forced ? lexemes.recipient : undefined,
            ),
            "mv",
            { determiner: forced ? lexemes.recipientDeterminer : undefined },
          );
    }
    const inv = order !== "normal";
    let finiteText,
      tail = [];
    if (tense === "perfect") {
      finiteText =
        v.auxiliary === "zijn"
          ? number === "pl"
            ? "zijn"
            : person === 1
              ? "ben"
              : person === 2 && inv
                ? "ben"
                : person === 2
                  ? "bent"
                  : "is"
          : number === "pl"
            ? "hebben"
            : person === 1
              ? "heb"
              : person === 2 && inv
                ? "heb"
                : "heeft";
      if (v.auxiliary === "hebben" && person === 2 && !inv && number === "sg")
        finiteText = "hebt";
      tail = [
        w(v.participle, "ww", {
          subtype: "voltooid deelwoord",
          lemma: v.lemma,
        }),
      ];
    } else if (tense === "modal") {
      finiteText = number === "pl" ? "willen" : "wil";
      tail = [w(v.lemma, "ww", { subtype: "infinitief", lemma: v.lemma })];
    } else finiteText = finite(v, { person, number, tense, inversion: inv });
    c.person = person;
    c.number = number;
    c.tense = tense;
    c.order = order;
    const pv = () =>
      put(
        [
          w(finiteText, "ww", {
            subtype: "persoonsvorm",
            lemma: tail.length
              ? tense === "modal"
                ? "willen"
                : v.auxiliary
              : v.lemma,
          }),
        ],
        "pv",
      );
    if (order === "inversion") {
      const temporal =
        forced && lexemes.frontAdverb
          ? lexemes.frontAdverb
          : pick(
              r,
              adverbs.filter(
                (a) =>
                  a.kind === "frequency" ||
                  (tense === "past"
                    ? ["gisteren", "eergisteren", "vandaag"].includes(a.lemma)
                    : tense === "perfect"
                      ? [
                          "vandaag",
                          "gisteren",
                          "eergisteren",
                          "vanochtend",
                          "vanmiddag",
                        ].includes(a.lemma)
                      : !["gisteren", "eergisteren"].includes(a.lemma)),
              ),
            ).lemma;
      if (!adverbs.some((a) => a.lemma === temporal))
        throw Error("Onbekend bijwoord");
      put([w(temporal, "bw")], "bwb");
    }
    if (!inv || sub) put(subject, "subject");
    if (!sub) pv();
    if (inv && !sub) put(subject, "subject");
    if (recipient.length) put(recipient, "mv");
    if (obj.length) put(obj, "lv");
    if (
      frame === "intransitive" &&
      ((forced && lexemes.place) ||
        (!lexemes.plain && p.level !== "1F" && r() < 0.3))
    ) {
      const place = chooseNoun(
        ["place"],
        "lv",
        forced ? lexemes.place : undefined,
      );
      const prep = prepositions.find((p) => p.lemma === "in");
      put(
        [
          w(prep.lemma, prep.pos),
          ...nounGroup(place, "bwb", { determiner: place.article }),
        ],
        "bwb",
      );
    }
    if (sub) pv();
    if (tail.length) put(tail, "wg");
    return c;
  }
  const connector = (text) =>
    tokens.push(
      w(text, "vw", {
        id: `s${seed}-${tokens.length}`,
        clause: "bijzin",
        roles: [],
        subtype: "onderschikkend",
      }),
    );
  const punct = (text) =>
    tokens.push(
      w(text, "punct", {
        id: `s${seed}-${tokens.length}`,
        clause: null,
        roles: [],
      }),
    );
  const dependent = () => {
    connector(p.link.startsWith("nadat") ? "nadat" : "terwijl");
    const v = lexemes.dependentVerb
      ? verbs.find(
          (v) =>
            v.lemma === lexemes.dependentVerb &&
            v.frames.includes("intransitive"),
        )
      : pick(
          r,
          verbs.filter((v) => v.frames.includes("intransitive")),
        );
    if (!v) throw Error("Onverenigbaar bijzinwerkwoord");
    build("bijzin", v, "intransitive", {
      sub: true,
      tense: p.link.startsWith("nadat")
        ? "perfect"
        : p.tense === "modal"
          ? "present"
          : "past",
    });
  };
  if (p.link === "nadat-first") {
    dependent();
    punct(",");
  }
  build("hoofdzin", verb, p.frame, {
    order: p.link === "nadat-first" ? "question" : p.order,
    forced: true,
  });
  if (p.link === "nadat" || p.link === "terwijl") dependent();
  if (p.link === "coordination") {
    tokens.push(
      w("en", "vw", {
        id: `s${seed}-${tokens.length}`,
        clause: null,
        roles: [],
        subtype: "nevenschikkend",
      }),
    );
    const other = lexemes.dependentVerb
      ? verbs.find(
          (v) =>
            v.lemma === lexemes.dependentVerb &&
            v.frames.includes("intransitive"),
        )
      : pick(
          r,
          verbs.filter((v) => v.frames.includes("intransitive")),
        );
    if (!other) throw Error("Onverenigbaar tweede werkwoord");
    build("tweede-hoofdzin", other, "intransitive", { tense: "present" });
  }
  punct(p.order === "question" ? "?" : ".");
  tokens[0].text = tokens[0].text[0].toUpperCase() + tokens[0].text.slice(1);
  for (const c of clauses)
    c.tokens = tokens.filter((t) => t.clause === c.id).map((t) => t.id);
  const text = tokens
    .map((t, i) => (i && t.pos !== "punct" ? " " : "") + t.text)
    .join("");
  const result = {
    id: `s${seed}`,
    seed,
    level: p.level,
    pattern: p.id,
    construction: p,
    tokens,
    clauses,
    text,
    targetClause: "hoofdzin",
  };
  result.difficulty = difficulty(result);
  result.answers = Object.fromEntries(
    topics.map((t) => [t.id, answer(result, t.id)]),
  );
  return result;
}
// Vervang inhoudswoorden door categorieën om bijna-identieke oefeningen te herkennen.
export function fingerprint(s) {
  return s.tokens
    .map((t) =>
      t.pos === "zn"
        ? `zn:${t.categories.join("+")}`
        : t.pos === "bn"
          ? "bn"
          : t.text.toLowerCase(),
    )
    .join(" ");
}
export function series({
  seed = 1,
  level = "1F",
  topic = "wg",
  count = 10,
  statistics,
} = {}) {
  if (
    !topics.some((t) => t.id === topic) ||
    !["1F", "2F", "3F"].includes(level) ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > 1000
  )
    throw Error("Ongeldige reeks");
  const out = [],
    seen = new Set(),
    near = new Map(),
    usage = new Map();
  const report = {
    attempts: 0,
    rejected: { target: 0, duplicate: 0, near: 0, balance: 0 },
  };
  const candidates = patterns.filter((p) => p.level === level),
    r = random(seed);
  // Kies telkens uit de minst gebruikte geschikte constructies.
  while (out.length < count && report.attempts < count * 500) {
    const min = Math.min(...candidates.map((p) => usage.get(p.id) || 0));
    const pool = candidates.filter((p) => (usage.get(p.id) || 0) === min);
    const p = pick(r, pool);
    const s = generate({
      seed: (seed + report.attempts++) >>> 0,
      patternId: p.id,
      level,
    });
    if (
      (["bn", "vn"].includes(topic) ||
        (level === "1F" && ["lv", "mv"].includes(topic))) &&
      !s.answers[topic].woorden.length
    ) {
      report.rejected.target++;
      // Deze constructie kan het doel niet bevatten: verwijder haar uit de pool.
      if (
        level === "1F" &&
        ((topic === "mv" && p.frame !== "ditransitive") ||
          (topic === "lv" && p.frame === "intransitive"))
      )
        candidates.splice(candidates.indexOf(p), 1);
      continue;
    }
    if (seen.has(s.text)) {
      report.rejected.duplicate++;
      continue;
    }
    const key = fingerprint(s);
    if ((near.get(key) || 0) >= Math.max(1, Math.ceil(count / 30))) {
      report.rejected.near++;
      continue;
    }
    const previous = out.at(-1);
    if (
      previous &&
      previous.clauses.find((c) => c.id === "hoofdzin").verb ===
        s.clauses.find((c) => c.id === "hoofdzin").verb
    ) {
      report.rejected.balance++;
      continue;
    }
    seen.add(s.text);
    near.set(key, (near.get(key) || 0) + 1);
    out.push(s);
    usage.set(p.id, (usage.get(p.id) || 0) + 1);
  }
  if (statistics) Object.assign(statistics, report);
  if (out.length < count) throw Error("Onvoldoende unieke betrouwbare zinnen");
  return out;
}
