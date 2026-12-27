// Rekenmodel bij Gesteentekringloop. Eenvoudige verbanden voor de les; bronnen en grenzen staan bij Voor de docent.
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/* ---------- de kringloop: toestand = groep + plek (d = diep, b = boven) ---------- */
export const STAAT = {
  magma: { naam: 'magma', groep: 'magma', plek: [640, 318] },
  graniet_d: { naam: 'graniet, diep in de korst', groep: 'stolling', plek: [812, 330] }, graniet_b: { naam: 'graniet aan de oppervlakte', groep: 'stolling', plek: [830, 150] },
  basalt_d: { naam: 'basalt, weggezakt in de diepte', groep: 'stolling', plek: [330, 268] }, basalt_b: { naam: 'basalt op de helling', groep: 'stolling', plek: [708, 128] },
  los_b: { naam: 'los sediment op de zeebodem', groep: 'los', plek: [170, 214] },
  sed_d: { naam: 'sedimentgesteente, diep begraven', groep: 'sediment', plek: [110, 240] }, sed_b: { naam: 'sedimentgesteente aan de oppervlakte', groep: 'sediment', plek: [412, 150] },
  meta_d: { naam: 'metamorf gesteente, diep in de korst', groep: 'metamorf', plek: [478, 330] }, meta_b: { naam: 'metamorf gesteente aan de oppervlakte', groep: 'metamorf', plek: [512, 104] }
};
export const PROCES = {
  stollen: { naam: 'Diep stollen', kracht: 'endogeen', duur: 'tienduizenden tot miljoenen jaren', naar: { magma: 'graniet_d' }, t: 'Het magma koelt langzaam af in een intrusie. Er groeien grote kristallen.', nee: 'Alleen vloeibaar magma kan stollen. Dit is al vast.' },
  barst: { naam: 'Uitbarsten', kracht: 'endogeen', duur: 'dagen tot jaren', naar: { magma: 'basalt_b' }, t: 'Lava koelt snel af aan de lucht. De kristallen blijven piepklein.', nee: 'Voor een uitbarsting heb je magma nodig. Laat het gesteente eerst smelten.' },
  ophef: { naam: 'Opheffen', kracht: 'endogeen', duur: 'miljoenen jaren', naar: { graniet_d: 'graniet_b', basalt_d: 'basalt_b', sed_d: 'sed_b', meta_d: 'meta_b' }, t: 'De korst komt omhoog en wat erboven lag, slijt weg. Het gesteente komt aan de oppervlakte.', nee: 'Dit ligt al aan de oppervlakte, of het is nog vloeibaar.' },
  verweer: { naam: 'Verweren en vervoeren', kracht: 'exogeen', duur: 'duizenden tot miljoenen jaren', naar: { graniet_b: 'los_b', basalt_b: 'los_b', sed_b: 'los_b', meta_b: 'los_b' }, t: 'Regen, vorst en planten breken het gesteente af. Een rivier brengt de korrels naar zee.', nee: 'Verwering werkt aan de oppervlakte. Dit ligt te diep, of het is al los materiaal.' },
  begraaf: { naam: 'Begraven', kracht: 'exo- en endogeen', duur: 'miljoenen jaren', naar: { los_b: 'sed_d', graniet_b: 'graniet_d', basalt_b: 'basalt_d', sed_b: 'sed_d', meta_b: 'meta_d' }, t: 'De bodem daalt en er komen lagen bovenop. Los sediment wordt samengeperst en aan elkaar gekit.', nee: 'Dit ligt al in de diepte.' },
  vorm: { naam: 'Omvormen', kracht: 'endogeen', duur: 'miljoenen jaren', naar: { graniet_d: 'meta_d', basalt_d: 'meta_d', sed_d: 'meta_d', meta_d: 'meta_d' }, t: 'Door hoge druk en hitte groeien er nieuwe mineralen. Het gesteente blijft vast.', nee: 'Omvormen gebeurt diep in de korst met vast gesteente.' },
  smelt: { naam: 'Smelten', kracht: 'endogeen', duur: 'miljoenen jaren', naar: { graniet_d: 'magma', basalt_d: 'magma', sed_d: 'magma', meta_d: 'magma' }, t: 'Het wordt zo heet dat het gesteente smelt. Alle oude kenmerken verdwijnen.', nee: 'Aan de oppervlakte is het niet heet genoeg. Magma is al gesmolten.' }
};
export const stap = (staat, proces) => PROCES[proces].naar[staat] || null;
/** Kortste weg van een toestand naar een groep of toestand; geeft de lijst processen terug. */
export function route(van, doel) {
  const klaar = s => s === doel || STAAT[s].groep === doel, rij = [[van, []]], gezien = new Set([van]);
  while (rij.length) { const [s, weg] = rij.shift(); if (weg.length && klaar(s)) return weg; for (const p in PROCES) { const n = stap(s, p); if (n && (!gezien.has(n) || klaar(n))) { gezien.add(n); rij.push([n, [...weg, p]]); } } }
  return null;
}
export const OPDRACHT = [
  { id: 'a', van: 'graniet_d', doel: 'sediment', t: 'Maak van graniet diep in de korst een sedimentgesteente.' },
  { id: 'b', van: 'los_b', doel: 'metamorf', t: 'Maak van klei op de zeebodem een metamorf gesteente.' },
  { id: 'c', van: 'sed_d', doel: 'graniet_d', t: 'Maak van diep begraven sedimentgesteente graniet.' },
  { id: 'd', van: 'meta_d', doel: 'los_b', t: 'Laat een metamorf gesteente als los zand of klei in zee eindigen.' },
  { id: 'e', van: 'basalt_b', doel: 'graniet_d', t: 'Maak van basalt aan de oppervlakte graniet in de diepte.' }
];
/* ---------- stollen: aantal kristallen in het beeldje van 1 bij 1 cm ---------- */
export const KOEL = [
  { id: 0, tijd: 'minuten', waar: 'lava in water', n: 0, maat: 'geen kristallen', zuur: 'obsidiaan', basisch: 'basaltglas' },
  { id: 1, tijd: 'dagen tot maanden', waar: 'een dunne lavastroom', n: 420, maat: 'kleiner dan 0,5 mm', zuur: 'ryoliet', basisch: 'basalt' },
  { id: 2, tijd: 'tientallen tot honderden jaren', waar: 'een gang vlak onder de grond', n: 95, maat: 'ongeveer 1 mm', zuur: 'micrograniet', basisch: 'doleriet' },
  { id: 3, tijd: 'honderdduizenden jaren', waar: 'kilometers diep', n: 18, maat: 'enkele millimeters', zuur: 'graniet', basisch: 'gabbro' }
];
/* ---------- druk en temperatuur ---------- */
export const PLEK = { gewoon: { naam: 'Rustige korst', g: 25 }, subductie: { naam: 'Duikende plaat', g: 9 }, magma: { naam: 'Naast magma', g: 25 } };
export const tempOp = (plek, km) => plek === 'magma' ? Math.max(650, Math.round(15 + 25 * km)) : Math.round(15 + PLEK[plek].g * km); // aanname: 650 °C vlak naast een intrusie
export const drukOp = km => km * .27;                       // kilobar per km is ongeveer 0,27; in de tekst staat het aantal keer de luchtdruk
export function omvorm(soort, km, T) {
  if (km < .5 && T < 150) return { naam: { klei: 'losse klei', kalk: 'schelpen en kalkslib', zand: 'los zand' }[soort], groep: 'los', graad: 0 };
  if (soort === 'klei') return T < 200 ? { naam: 'schalie', groep: 'sediment', graad: 0 } : T < 350 ? { naam: 'leisteen', groep: 'metamorf', graad: 1 } : T < 550 ? { naam: 'schist', groep: 'metamorf', graad: 2 } : T < 700 ? { naam: 'gneis', groep: 'metamorf', graad: 3 } : { naam: 'magma', groep: 'magma', graad: 4 };
  if (soort === 'kalk') return T < 300 ? { naam: 'kalksteen', groep: 'sediment', graad: 0 } : T < 900 ? { naam: 'marmer', groep: 'metamorf', graad: T < 500 ? 2 : 3 } : { naam: 'magma', groep: 'magma', graad: 4 };
  return T < 300 ? { naam: 'zandsteen', groep: 'sediment', graad: 0 } : T < 850 ? { naam: 'kwartsiet', groep: 'metamorf', graad: T < 500 ? 2 : 3 } : { naam: 'magma', groep: 'magma', graad: 4 };
}
/* ---------- opveren van de korst (isostasie) ---------- */
export const RHO = { korst: 2.8, mantel: 3.3 }, BERG = 5;  // dichtheid in g/cm³; begin: gemiddeld 5 km hoog
export const daling = km => km * (1 - RHO.korst / RHO.mantel);        // zoveel km wordt de berg lager als er km gesteente af gaat
export const hoogteNa = km => Math.max(0, BERG - daling(km));
export const wortel = h => h * RHO.korst / (RHO.mantel - RHO.korst);  // extra dikte onder een berg van h km
export const mlnJaar = (km, mmPerJaar) => km / mmPerJaar;             // 1 mm per jaar is 1 km per miljoen jaar
