// Vervoeging en naamwoordgroepregels, onafhankelijk van oefenonderwerp en UI.
export function finite(
  verb,
  { person = 3, number = "sg", tense = "present", inversion = false } = {},
) {
  if (tense === "past") return verb.past[number];
  if (number === "pl") return verb.present.pl;
  if (person === 1 || (person === 2 && inversion)) return verb.stem;
  return verb.present.sg;
}
export function adjectiveForm(adjective, noun, determiner, number) {
  return number === "sg" && noun.article === "het" && determiner === "een"
    ? adjective.base
    : adjective.inflected;
}
export function difficulty(sentence) {
  const lexical = sentence.tokens.filter((t) => t.pos !== "punct");
  const verbs = lexical.filter((t) => t.pos === "ww").length;
  const constituents = sentence.clauses.reduce(
    (n, c) => n + c.groups.length,
    0,
  );
  const distance = Math.max(
    ...sentence.clauses.map((c) => {
      const indices = c.wg.map((id) =>
        sentence.tokens.findIndex((t) => t.id === id),
      );
      return Math.max(...indices) - Math.min(...indices);
    }),
  );
  const order = sentence.construction.order === "normal" ? 0 : 2;
  const score =
    lexical.length +
    constituents +
    verbs * 2 +
    (sentence.clauses.length - 1) * 8 +
    distance +
    order;
  return {
    score,
    length: lexical.length,
    constituents,
    verbs,
    clauses: sentence.clauses.length,
    distance,
    order,
    lexicalFrequency: null,
  }; // Geen betrouwbare frequentiebron: geen verzonnen frequentiescore.
}
