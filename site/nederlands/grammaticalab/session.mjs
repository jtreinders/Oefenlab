export const supports = [
  "Volledige begeleiding",
  "Beperkte aanwijzingen",
  "Zelfstandig oplossen",
];
export function adapt(round, clean) {
  if (!clean) {
    round.streak = 0;
    round.support = Math.max(0, round.support - 1);
  } else {
    round.streak++;
    if (round.support < 2 && round.streak >= (round.support === 0 ? 2 : 3)) {
      round.support++;
      round.streak = 0;
    }
  }
}
export function load(storage, fallback) {
  try {
    const x = JSON.parse(storage.getItem("grammaticalab-sessie-v1"));
    return x?.version === 1 &&
      ["vrij", "oefen", "uitleg"].includes(x.tab) &&
      x.vrij?.settings &&
      x.oefen?.settings &&
      x.uitleg?.topic
      ? x
      : fallback;
  } catch {
    return fallback;
  }
}
export function save(storage, state) {
  try {
    storage.setItem("grammaticalab-sessie-v1", JSON.stringify(state));
  } catch {
    /* Werkt verder in geheugen. */
  }
}
