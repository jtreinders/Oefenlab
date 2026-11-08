export function answer(sentence, topic, clauseId = sentence.targetClause) {
  const c = sentence.clauses.find((x) => x.id === clauseId);
  if (!c) throw Error("Onbekende deelzin");
  if (["zn", "lw", "bn", "vn"].includes(topic))
    return {
      woorden: sentence.tokens.filter((t) => t.pos === topic).map((t) => t.id),
    };
  if (topic === "og") return { onderwerp: c.subject, gezegde: c.wg };
  if (!["pv", "wg", "lv", "mv"].includes(topic))
    throw Error("Onbekend onderwerp");
  return { woorden: c[topic] };
}
export function check(expected, selected) {
  const details = Object.fromEntries(
    Object.entries(expected).map(([key, ids]) => {
      const got = new Set(selected[key] || []),
        want = new Set(ids);
      const missing = [...want].filter((x) => !got.has(x)),
        extra = [...got].filter((x) => !want.has(x));
      return [
        key,
        { correct: !missing.length && !extra.length, missing, extra },
      ];
    }),
  );
  const unknown = Object.keys(selected).some(
    (k) => !Object.hasOwn(expected, k) && (selected[k] || []).length,
  );
  return {
    correct: !unknown && Object.values(details).every((x) => x.correct),
    details,
  };
}
export const words = (s, ids) =>
  s.tokens
    .filter((t) => ids.includes(t.id))
    .map((t) => t.text)
    .join(" ") || "niet aanwezig";
