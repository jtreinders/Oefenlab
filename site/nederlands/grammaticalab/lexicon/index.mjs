import nouns from "./nouns.mjs";
import verbs from "./verbs.mjs";
import adjectives from "./adjectives.mjs";
import pronouns from "./pronouns.mjs";
import adverbs from "./adverbs.mjs";
import prepositions from "./prepositions.mjs";
import determiners from "./determiners.mjs";
import semantics from "./semantics.mjs";
import valency from "./valency.mjs";
export {
  nouns,
  verbs,
  adjectives,
  pronouns,
  adverbs,
  prepositions,
  determiners,
  semantics,
  valency,
};
export const lexicon = {
  nouns,
  verbs,
  adjectives,
  pronouns,
  adverbs,
  prepositions,
  determiners,
  semantics,
  valency,
};
export function accepts(entry, categories) {
  return entry.categories.some((c) => categories.includes(c));
}
// Deze controle bewijst schema-/verwijzingsconsistentie, geen spellingcorrectheid.
export function validateLexicon(bank = lexicon) {
  const errors = [];
  for (const [key, pos] of Object.entries({
    nouns: "zn",
    verbs: "ww",
    adjectives: "bn",
    pronouns: "vn",
    adverbs: "bw",
    prepositions: "vz",
    determiners: "lw",
  })) {
    const seen = new Set();
    for (const e of bank[key]) {
      const id =
        key === "pronouns"
          ? `${e.lemma}:${e.function}:${e.number || ""}:${e.subtype}`
          : e.lemma;
      if (!e.lemma || e.pos !== pos || seen.has(id))
        errors.push(`${key}: ongeldige of dubbele invoer ${id}`);
      seen.add(id);
      for (const cat of [
        ...(e.categories || []),
        ...(e.subjects || []),
        ...(e.objects || []),
        ...(e.recipients || []),
      ])
        if (!bank.semantics[cat])
          errors.push(`${e.lemma}: onbekende categorie ${cat}`);
      if (e.roles?.some((role) => !["subject", "lv", "mv"].includes(role)))
        errors.push(`${e.lemma}: ongeldige rol`);
      if (e.level && !["1F", "2F", "3F"].includes(e.level))
        errors.push(`${e.lemma}: ongeldig niveau`);
      if (
        key === "nouns" &&
        (!["de", "het"].includes(e.article) ||
          !e.plural ||
          typeof e.pluralSpellingChange !== "boolean" ||
          !e.domain ||
          !e.roles?.length ||
          !e.categories?.length ||
          e.genus !== (e.article === "het" ? "onzijdig" : "gemeenschappelijk"))
      )
        errors.push(`${e.lemma}: onvolledig naamwoord`);
      if (
        key === "adjectives" &&
        (!e.base || !e.inflected || !e.categories?.length || !e.dimension)
      )
        errors.push(`${e.lemma}: onvolledige verbuiging`);
      if (key === "verbs") {
        if (
          !e.stem ||
          !e.present?.sg ||
          e.present?.pl !== e.lemma ||
          !e.past?.sg ||
          !e.past?.pl ||
          !e.participle ||
          !["hebben", "zijn"].includes(e.auxiliary) ||
          e.separable !== false ||
          !e.frames?.length ||
          !e.subjects?.length
        )
          errors.push(`${e.lemma}: onvolledig werkwoord`);
        for (const f of e.frames || []) {
          if (!bank.valency[f])
            errors.push(`${e.lemma}: onbekende valentie ${f}`);
          else if (
            bank.valency[f].lv !== e.transitive ||
            (bank.valency[f].lv && !e.objects.length) ||
            (bank.valency[f].mv && !e.recipients.length)
          )
            errors.push(`${e.lemma}: onverenigbare valentie`);
        }
        if (
          !bank.nouns.some(
            (n) => accepts(n, e.subjects) && n.roles.includes("subject"),
          )
        )
          errors.push(`${e.lemma}: geen onderwerp`);
        if (
          e.transitive &&
          !bank.nouns.some(
            (n) => accepts(n, e.objects) && n.roles.includes("lv"),
          )
        )
          errors.push(`${e.lemma}: geen voorwerp`);
      }
      if (
        key === "pronouns" &&
        ["persoonlijk", "aanwijzend"].includes(e.subtype) &&
        (![1, 2, 3].includes(e.person) || !["sg", "pl"].includes(e.number))
      )
        errors.push(`${e.lemma}: ongeldige congruentie`);
      if (
        key === "pronouns" &&
        (!["subject", "lv", "mv", "determiner"].includes(e.function) ||
          !["persoonlijk", "bezittelijk", "aanwijzend"].includes(e.subtype))
      )
        errors.push(`${e.lemma}: ongeldige voornaamwoordfunctie`);
    }
  }
  if (errors.length)
    throw new Error("Ongeldige woordenbank:\n" + errors.join("\n"));
  return true;
}
validateLexicon();
