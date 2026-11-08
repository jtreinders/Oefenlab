// Een constructie onderscheidt valentie, werkwoordsvorm, zinsvolgorde of deelzinverband.
// Adjectieven, getal en voornaamwoorden zijn varianten en tellen hier niet apart mee.
export const patterns = [];
function add(level, frame, tense, order = "normal", link = null) {
  patterns.push({
    id: `p${patterns.length + 1}`,
    level,
    frame,
    tense,
    order,
    link,
    family:
      link ||
      (order === "question"
        ? "vraag"
        : order === "inversion"
          ? "inversie"
          : "hoofdzin"),
    signature: [frame, tense, order, link || "single"].join(":"),
  });
}
for (const frame of ["transitive", "ditransitive", "intransitive"])
  for (const tense of ["present", "past"]) add("1F", frame, tense);
for (const frame of ["transitive", "ditransitive", "intransitive"]) {
  for (const tense of ["present", "past"])
    for (const order of ["inversion", "question"])
      add("2F", frame, tense, order);
  for (const tense of ["perfect", "modal"])
    for (const order of ["normal", "inversion", "question"])
      add("2F", frame, tense, order);
}
for (const frame of ["transitive", "ditransitive", "intransitive"])
  for (const link of ["nadat", "terwijl", "nadat-first", "coordination"])
    add("3F", frame, "perfect", "normal", link);
// Behoud ook de bestaande combinatie modaal gezegde + temporele bijzin.
for (const frame of ["transitive", "ditransitive", "intransitive"])
  for (const link of ["nadat", "terwijl", "nadat-first", "coordination"])
    add("3F", frame, "modal", "normal", link);
