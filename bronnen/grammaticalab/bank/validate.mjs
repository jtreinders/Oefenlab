// Gesloten-modelcontrole; geen algemene parser en geen bewijs van natuurlijkheid.
import {
  lexicon,
  accepts,
} from "../../../site/nederlands/grammaticalab/lexicon/index.mjs";
import {
  finite,
  adjectiveForm,
} from "../../../site/nederlands/grammaticalab/rules.mjs";
import { answer } from "../../../site/nederlands/grammaticalab/answers.mjs";
import { topics } from "../../../site/nederlands/grammaticalab/catalog.mjs";
import { patterns } from "../../../site/nederlands/grammaticalab/constructions.mjs";
export const VALIDATOR = "closed-model-1";
export function validate(s) {
  const errors = [],
    risks = [],
    supported = {};
  const fail = (code, category = "grammaticaal-onmogelijk") =>
    errors.push({ code, category });
  const risk = (code, category) => risks.push({ code, category });
  try {
    const ts = s.tokens,
      byId = new Map(ts.map((t) => [t.id, t]));
    const get = (ids) =>
      ids.map((id) => {
        if (!byId.has(id)) throw Error("tokenverwijzing");
        return byId.get(id);
      });
    const text = ts
      .map((t, i) => (i && t.pos !== "punct" ? " " : "") + t.text)
      .join("");
    if (
      !ts.length ||
      ts.length > 100 ||
      byId.size !== ts.length ||
      text !== s.text
    )
      fail("tokens-en-tekst", "technisch");
    if (
      !patterns.some(
        (p) =>
          p.id === s.pattern &&
          p.level === s.level &&
          JSON.stringify(p) === JSON.stringify(s.construction),
      )
    )
      fail("constructie", "onvoldoende-ondersteund");
    if (
      !s.clauses.some((c) => c.id === s.targetClause) ||
      new Set(s.clauses.map((c) => c.id)).size !== s.clauses.length
    )
      fail("deelzindoel", "technisch");
    for (const t of ts) {
      const lower = t.text.toLowerCase();
      const pool = {
        zn: lexicon.nouns,
        bn: lexicon.adjectives,
        lw: lexicon.determiners,
        vn: lexicon.pronouns,
        bw: lexicon.adverbs,
        vz: lexicon.prepositions,
      }[t.pos];
      if (
        pool &&
        !pool.some((e) =>
          t.pos === "zn"
            ? e.lemma === t.lemma && [e.lemma, e.plural].includes(lower)
            : t.pos === "bn"
              ? e.lemma === t.lemma && [e.base, e.inflected].includes(lower)
              : e.lemma === lower &&
                (t.pos !== "vn" ||
                  (e.function === t.function && e.subtype === t.subtype)),
        )
      )
        fail("woordsoort-of-vorm");
      if (
        !["zn", "bn", "lw", "vn", "bw", "vz", "ww", "vw", "punct"].includes(
          t.pos,
        )
      )
        fail("onbekende-woordsoort", "onvoldoende-ondersteund");
      if (t.pos === "vw" && !["nadat", "terwijl", "en"].includes(lower))
        fail("voegwoord", "onvoldoende-ondersteund");
      if (t.pos === "punct" && ![".", ",", "?"].includes(lower))
        fail("leesteken", "technisch");
    }
    for (const c of s.clauses) {
      const v = lexicon.verbs.find((v) => v.lemma === c.verb);
      if (!v || !v.frames.includes(c.frame)) {
        fail("valentie", "onvoldoende-ondersteund");
        continue;
      }
      for(const t of get(c.lv).filter(t=>t.subtype==='aanwijzend')) {
        const antecedent=byId.get(t.antecedent),entry=lexicon.nouns.find(n=>n.lemma===antecedent?.lemma);
        const prior=ts.slice(0,ts.indexOf(t)).filter(x=>x.clause!==c.id&&x.pos==='zn'&&!x.categories?.includes('person')&&x.number===t.number&&
          (t.number==='pl'||lexicon.nouns.find(n=>n.lemma===x.lemma)?.article===entry?.article));
        if(!antecedent||!prior.includes(antecedent)||new Set(prior.map(x=>x.lemma)).size!==1||
          !entry||!accepts(entry,v.objects)||entry.categories.includes('person')||
          t.text.toLowerCase()!==(t.number==='pl'||entry.article==='de'?'die':'dat'))fail('aanwijzende-verwijzing');
      }
      for (const role of ["subject", "pv", "wg", "lv", "mv"]) {
        const words = get(c[role]);
        if (words.some((t) => t.clause !== c.id || !t.roles.includes(role)))
          fail("rol-" + role);
      }
      if (c.pv.length !== 1 || !c.subject.length || !c.wg.includes(c.pv[0]))
        fail("pv-onderwerp-gezegde");
      const ids = [...c.subject, ...c.wg, ...c.lv, ...c.mv];
      if (new Set(ids).size !== ids.length) fail("overlappende-zinsdelen");
      if (
        Boolean(c.lv.length) !== (c.frame !== "intransitive") ||
        Boolean(c.mv.length) !== (c.frame === "ditransitive")
      )
        fail("voorwerpen");
      const own = ts.filter((t) => t.clause === c.id);
      // Onderschikkend voegwoord is deelzinmetadata, geen zinsdeelgroep.
      if (JSON.stringify(c.tokens) !== JSON.stringify(own.map((t) => t.id)))
        fail("deelzintokens", "technisch");
      if (
        JSON.stringify(
          own
            .filter((t) => t.pos === "ww")
            .map((t) => t.id)
            .sort(),
        ) !== JSON.stringify([...c.wg].sort())
      )
        fail("afbakening-gezegde");
      const subject = get(c.subject),
        noun = subject.find((t) => t.pos === "zn"),
        pron = subject.find((t) => t.pos === "vn" && t.function === "subject");
      if (noun && (noun.number !== c.number || c.person !== 3))
        fail("congruentie");
      if (pron && (pron.person !== c.person || pron.number !== c.number))
        fail("voornaamwoordcongruentie");
      if (!noun && !pron) fail("onderwerpsmodel", "onvoldoende-ondersteund");
      const pv = get(c.pv)[0]?.text.toLowerCase();
      let form;
      if (c.tense === "perfect")
        form =
          v.auxiliary === "zijn"
            ? c.number === "pl"
              ? "zijn"
              : c.person === 1 || (c.person === 2 && c.order !== "normal")
                ? "ben"
                : c.person === 2
                  ? "bent"
                  : "is"
            : c.number === "pl"
              ? "hebben"
              : c.person === 1 || (c.person === 2 && c.order !== "normal")
                ? "heb"
                : c.person === 2
                  ? "hebt"
                  : "heeft";
      else if (c.tense === "modal") form = c.number === "pl" ? "willen" : "wil";
      else if (["past", "present"].includes(c.tense))
        form = finite(v, {
          person: c.person,
          number: c.number,
          tense: c.tense,
          inversion: c.order !== "normal",
        });
      else fail("tijdmodel", "onvoldoende-ondersteund");
      if (pv !== form && !(c.tense === "modal" && c.person === 2 && c.number === "sg" && c.order === "normal" && pv === "wilt")) fail("werkwoordvervoeging");
      const tail = get(c.wg).filter((t) => !c.pv.includes(t.id));
      if (["perfect", "modal"].includes(c.tense)) {
        if (
          tail.length !== 1 ||
          tail[0]?.text.toLowerCase() !==
            (c.tense === "perfect" ? v.participle : v.lemma)
        )
          fail("werkwoordstaart");
      } else if (tail.length) fail("overbodig-werkwoord");
      const idx = (id) => ts.findIndex((t) => t.id === id);
      const lexical = own.filter((t) => t.pos !== "vw");
      const pi = lexical.findIndex((t) => t.id === c.pv[0]);
      if (c.type === "bijzin") {
        if (
          pi < lexical.length - c.wg.length ||
          idx(c.pv[0]) < idx(c.subject.at(-1))
        )
          fail("bijzinvolgorde");
      } else if (c.order === "normal") {
        if (pi !== c.subject.length) fail("persoonsvormplaats");
      } else if (
        pi !== (c.order === "inversion" ? 1 : 0) ||
        idx(c.pv[0]) > idx(c.subject[0])
      )
        fail("inversie");
      if (tail.length && tail[0].id !== lexical.at(-1)?.id)
        fail("werkwoordeinde");
      const groups = c.groups.flatMap((g) => g.ids);
      if (
        new Set(groups).size !== groups.length ||
        JSON.stringify([...groups].sort()) !==
          JSON.stringify(lexical.map((t) => t.id).sort())
      )
        fail("zinsdeelgroepen");
      for (const g of c.groups) {
        const ws = get(g.ids),
          n = ws.find((t) => t.pos === "zn");
        if (!n) continue;
        const entry = lexicon.nouns.find((e) => e.lemma === n.lemma),
          det = ws.find((t) => t.pos === "lw" || t.function === "determiner");
        if (!entry || !det) {
          fail("naamwoordgroep");
          continue;
        }
        const d = det.text.toLowerCase();
        if (
          n.text.toLowerCase() !==
          (n.number === "pl" ? entry.plural : entry.lemma)
        )
          fail("meervoudsvorm");
        if (
          det.pos === "lw" &&
          !(
            (d === "een" && n.number === "sg") ||
            d === (n.number === "pl" ? "de" : entry.article)
          )
        )
          fail("lidwoord");
        if (
          ["ons", "onze"].includes(d) &&
          d !== (n.number === "sg" && entry.article === "het" ? "ons" : "onze")
        )
          fail("bezitsverbuiging");
        if (
          JSON.stringify(n.categories) !== JSON.stringify(entry.categories) ||
          n.domain !== entry.domain
        )
          fail("semantische-metadata", "technisch");
        const dimensions = [];
        for (const t of ws.filter((t) => t.pos === "bn")) {
          const a = lexicon.adjectives.find((a) => a.lemma === t.lemma);
          if (!a) continue;
          if (t.text.toLowerCase() !== adjectiveForm(a, entry, d, n.number))
            fail("adjectiefverbuiging");
          if (!accepts(entry, a.categories))
            fail("adjectiefbetekenis", "semantisch-onlogisch");
          dimensions.push(a.dimension);
        }
        if (new Set(dimensions).size !== dimensions.length)
          risk("tegenstrijdige-kenmerken", "mogelijk-dubbelzinnig");
        const cats = { subject: v.subjects, lv: v.objects, mv: v.recipients }[
          g.role
        ];
        if (cats && !accepts(entry, cats))
          fail("betekenisrol-" + g.role, "semantisch-onlogisch");
        if (cats && !entry.roles.includes(g.role))
          fail("lexicale-rol", "onvoldoende-ondersteund");
      }
      if (pron && !v.subjects.includes("person"))
        fail("persoonlijk-onderwerp", "semantisch-onlogisch");
      if (
        c.lv.some((id) => byId.get(id).function === "lv" && byId.get(id).subtype==='persoonlijk') &&
        !v.objects.includes("person")
      )
        fail("persoonlijk-voorwerp", "semantisch-onlogisch");
      // Herhaald genoemde personen kunnen onbedoeld dezelfde referent hebben.
      const names = get([...c.subject, ...c.lv, ...c.mv])
        .filter((t) => t.pos === "zn")
        .map((t) => t.lemma);
      if (new Set(names).size !== names.length)
        risk("herhaalde-referent", "mogelijk-dubbelzinnig");
    }
    for (const t of topics) {
      const ex = answer(s, t.id),
        stored = s.answers[t.id];
      const equal = JSON.stringify(ex) === JSON.stringify(stored);
      const ids = Object.values(ex).flat();
      supported[t.id] =
        equal &&
        !(
          (["bn", "vn"].includes(t.id) ||
            (s.level === "1F" && ["lv", "mv"].includes(t.id))) &&
          !ids.length
        );
      if (!equal || ids.some((id) => !byId.has(id)))
        fail("antwoord-" + t.id, "antwoordmodel");
    }
    if (s.clauses.length > 1)
      risk(
        "temporeel-verband-en-context",
        "grammaticaal-correct-maar-mogelijk-onnatuurlijk",
      );
    if (ts.filter((t) => t.pos === "bn").length > 2)
      risk("veel-kenmerken", "grammaticaal-correct-maar-mogelijk-onnatuurlijk");
    risk("natuurlijkheid-niet-bewezen", "menselijke-beoordeling-nodig");
  } catch (e) {
    fail("ongeldig-model:" + e.message, "technisch");
  }
  return {
    validator: VALIDATOR,
    passed: errors.length === 0,
    errors,
    risks,
    supported,
  };
}
