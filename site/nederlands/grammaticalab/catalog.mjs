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
