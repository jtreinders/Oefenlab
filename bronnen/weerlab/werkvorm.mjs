// Weer en klimaat — één werkvorm (Oefenen · Vrij proberen · Uitleg) voor het hele lab.
// Geen DOM: de kop (lab.mjs) toont de tabs; berg, kringloop, wereldkaart en regio's luisteren hier.
// Volgorde bij het starten: werkvorm in de URL (?tab=… of #oefen), dan de laatst gekozen werkvorm, anders Vrij proberen.
export const WERKVORMEN = Object.freeze(['oefenen', 'vrij', 'uitleg']);
export const SLEUTEL = 'weerlab_werkvorm';
const ALIAS = {oefen: 'oefenen', oefenen: 'oefenen', vrij: 'vrij', uitleg: 'uitleg'};

export function beginWerkvorm(zoek = '', hash = '', opgeslagen = null) {
  const uitUrl = ALIAS[new URLSearchParams(zoek).get('tab')] || ALIAS[String(hash).replace(/^#/, '')];
  if (uitUrl) return uitUrl;
  return WERKVORMEN.includes(opgeslagen) ? opgeslagen : 'vrij';
}

let opgeslagen = null;
try { opgeslagen = globalThis.localStorage?.getItem(SLEUTEL) ?? null; } catch { /* geen opslag */ }
let huidig = beginWerkvorm(globalThis.location?.search || '', globalThis.location?.hash || '', opgeslagen);
const luisteraars = new Set();

export const huidigeWerkvorm = () => huidig;
export function opWerkvorm(f) { luisteraars.add(f); return () => luisteraars.delete(f); }
export function zetWerkvorm(tab) {
  if (!WERKVORMEN.includes(tab)) return;
  huidig = tab;
  try { globalThis.localStorage?.setItem(SLEUTEL, tab); } catch { /* geen opslag */ }
  for (const f of luisteraars) f(tab);
}
