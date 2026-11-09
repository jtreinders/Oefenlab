import { semanticPlan, semanticQuality, adjectiveFits, usefulAdjective, objectAntecedent, SEMANTIC_VERSION, SOURCE_VERSION } from "./scenarios.mjs";
import { topics, random } from "./catalog.mjs";
export { topics, random } from "./catalog.mjs";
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
  profile = "classic",
} = {}) {
  if (!["classic","source-v1"].includes(profile)) throw Error("Onbekend schrijfprofiel");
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
  const plan = Object.keys(lexemes).length ? null : semanticPlan(p, r, verbs, {profile});
  if (plan) lexemes = {...plan, dependentSubject: plan.dependentSubject,
    subjectDeterminer: undefined, determiner: undefined, recipientDeterminer: undefined,
    pronoun: plan.agent.some(x => nouns.find(n => n.lemma === x)?.categories.includes("person")) && r()<(profile==="source-v1"&&p.link?0.6:0.3) ? pick(r,profile==="source-v1"&&p.order==="question"&&p.tense==="modal"?["jij"]:["ik","jij"]) : undefined};
  if (plan) plan.subjectNumber = p.level !== "1F" && p.frame === "intransitive" && !lexemes.pronoun && r() < 0.25 ? "pl" : "sg";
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
  const adjectiveCache = new Map();
  const tokens = [],
    clauses = [];
  function nounGroup(
    n,
    role,
    { number = "sg", determiner, adjectiveCount = 0 } = {},
  ) {
    let det =
      determiner ||
      (plan ? number === "pl" ? "de" : n.article : role === "lv" && !lexemes.plain && r() < 0.2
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
    const options = adjectives.filter((a) => adjectiveFits(a, n) && (!plan || usefulAdjective(a,n)));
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
    if (plan && profile==='source-v1' && r()>0.25) chosen=[];
    if (plan && profile==='source-v1' && n.lemma==='uitnodiging') chosen=[];
    if (plan && tokens.some(t=>t.pos==="zn" && t.lemma===n.lemma)) chosen=[];
    if (plan && chosen.length) {
      if (adjectiveCache.has(n.lemma)) chosen = adjectiveCache.get(n.lemma);
      else adjectiveCache.set(n.lemma, chosen);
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
    { sub = false, order = "normal", tense = p.tense, forced = false, frontAdverb } = {},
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
      plan
        ? forced || plan.subject === plan.dependentSubject ? plan.subjectNumber : "sg"
        : !forced && lexemes.dependentSubject
        ? "sg"
        : forced && lexemes.number
          ? lexemes.number
          : p.level !== "1F" && r() < 0.3
            ? "pl"
            : "sg";
    let person = 3;
    const mentioned = plan && tokens.some(t=>t.pos==="zn" && t.lemma===n.lemma && t.roles.includes("subject"));
    const priorHumans = new Set(tokens.filter(t=>t.pos==="zn" && t.categories?.includes("person")).map(t=>t.lemma));
    const referBack = mentioned && priorHumans.size===1 && n.article==="de" && (number==="sg" || profile==="source-v1"&&number==="pl") && !lexemes.pronoun;
    const thirdPerson = number==="pl" ? "zij" : ["moeder","buurvrouw","oma"].includes(n.lemma) ? "zij" : "hij";
    const subjectPronoun =
      referBack ? pronouns.find(x=>x.lemma===thirdPerson && x.function==="subject" && x.number===number) :
      !forced && plan && lexemes.pronoun && plan.subject === plan.dependentSubject
        ? pronouns.find(x=>x.lemma===lexemes.pronoun && x.function==="subject" && x.number==="sg")
        : forced && lexemes.pronoun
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
            ...(referBack && profile==="source-v1" ? {antecedent:tokens.find(t=>t.pos==="zn"&&t.lemma===n.lemma).id} : {}),
          }),
        ]
      : nounGroup(n, "subject", {
          number,
          determiner: forced
            ? lexemes.subjectDeterminer
            : lexemes.dependentSubject
              ? number === "pl" ? "de" : n.article
              : undefined,
          adjectiveCount: lexemes.plain || (plan && !forced) ? 0 : r() < 0.25 ? 1 : 0,
        });
    const objectLemma=forced?lexemes.object:lexemes.dependentObject;
    const objectNumber=forced?lexemes.objectNumber||"sg":plan?.subject===plan?.dependentObject?plan?.subjectNumber||"sg":"sg";
    const antecedent=plan?objectAntecedent(tokens,objectLemma,objectNumber):null;
    const demonstrative=antecedent?{lemma:objectNumber==='pl'||nouns.find(n=>n.lemma===objectLemma).article==='de'?'die':'dat',subtype:'aanwijzend',person:3,number:objectNumber,antecedent:antecedent.id}:null;
    const objectPronoun = demonstrative || (
      !forced && plan && lexemes.pronoun && plan.subject === plan.dependentObject
        ? pronouns.find(x=>x.lemma===(lexemes.pronoun==="ik"?"mij":"jou") && x.function==="lv")
        : forced && lexemes.objectPronoun
        ? pronouns.find(
            (x) => x.lemma === lexemes.objectPronoun && x.function === "lv",
          )
        : !plan && !lexemes.plain && v.objects.includes("person") && r() < 0.3
          ? pick(
              r,
              pronouns.filter((x) => x.function === "lv" && x.subtype === "persoonlijk"),
            )
          : null);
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
                subtype: objectPronoun.subtype || "persoonlijk",
                ...(objectPronoun.antecedent?{antecedent:objectPronoun.antecedent}:{}),
                function: "lv",
                person: objectPronoun.person,
                number: objectPronoun.number,
              }),
            ]
          : nounGroup(
              chooseNoun(v.objects, "lv", forced ? lexemes.object : lexemes.dependentObject),
              "lv",
              {
                number: forced ? lexemes.objectNumber || "sg" : plan?.subject === plan?.dependentObject ? plan?.subjectNumber || "sg" : "sg",
                determiner: forced ? lexemes.determiner : undefined,
                adjectiveCount: lexemes.plain
                  ? 0
                  : p.level === "1F"
                    ? r() < 0.3
                      ? 1
                      : 0
                    : r() < 0.35
                      ? plan ? 1 : 2
                      : 1,
              },
            );
    let recipient = [];
    if (frame === "ditransitive") {
      const recPron =
        !forced && plan && lexemes.pronoun && plan.subject === plan.dependentRecipient
          ? pronouns.find(x=>x.lemma===(lexemes.pronoun==="ik"?"mij":"jou") && x.function==="mv")
          : forced && lexemes.recipientPronoun
          ? pronouns.find(
              (x) =>
                x.lemma === lexemes.recipientPronoun && x.function === "mv",
            )
          : !plan && !lexemes.plain && r() < 0.25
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
              forced ? lexemes.recipient : lexemes.dependentRecipient,
            ),
            "mv",
            { determiner: forced ? lexemes.recipientDeterminer : undefined,
              number: !forced && plan?.subject === plan?.dependentRecipient ? plan?.subjectNumber || "sg" : "sg" },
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
      finiteText = number === "pl" ? "willen" : profile==="source-v1" && person===2 && !inv ? "wilt" : "wil";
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
        frontAdverb ? frontAdverb : forced && lexemes.frontAdverb
          ? lexemes.frontAdverb
          : pick(
              r,
              adverbs.filter(
                (a) => a.kind!=="sequence" && (profile!=="source-v1" || a.kind!=="frequency") && (
                  (!plan || !["geven","schenken","tonen","lenen"].includes(v.lemma)) && a.kind === "frequency" ||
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
                      : !["gisteren", "eergisteren"].includes(a.lemma))),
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
        (!plan && !lexemes.plain && p.level !== "1F" && r() < 0.3))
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
            v.frames.includes(plan?.dependentFrame || "intransitive"),
        )
      : pick(
          r,
          verbs.filter((v) => v.frames.includes("intransitive")),
        );
    if (!v) throw Error("Onverenigbaar bijzinwerkwoord");
    build("bijzin", v, plan?.dependentFrame || "intransitive", {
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
            v.frames.includes(plan?.dependentFrame || "intransitive"),
        )
      : pick(
          r,
          verbs.filter((v) => v.frames.includes("intransitive")),
        );
    if (!other) throw Error("Onverenigbaar tweede werkwoord");
    build("tweede-hoofdzin", other, plan?.dependentFrame || "intransitive", { tense: plan ? p.tense : "present",
      ...(plan?{order:'inversion',frontAdverb:'daarna'}:{}) });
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
  if(profile==="source-v1")result.release="candidate-only";
  if (plan) result.semanticPlan = {version: profile==="source-v1" ? SOURCE_VERSION : SEMANTIC_VERSION, event:plan.id,
    scenario:plan.scenario, relation:plan.relation || "single",
    causalClaim:false};
  result.semanticQuality = semanticQuality(result);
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
  const candidates = patterns.filter((p) => p.level === level && (topic!=="bn" || p.frame!=="intransitive")),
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
