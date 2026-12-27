// Cijfers en rekenmodellen voor het lab Wereldsteden in de VS. Bronnen en vereenvoudigingen staan in het blok Voor de docent.
import { RIT, CEL } from './gegevens.js';
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const STEDEN = { ny: 'New York', la: 'Los Angeles', dc: 'Washington' };

/* 1. wie hoort in welke stad? [omschrijving, stad, uitleg] */
export const KAARTJE = [
  ['Een bank die aandelen verhandelt', 'ny', 'Aan Wall Street zitten de grootste beurzen van de wereld.'], ['Een lobbyist voor boeren', 'dc', 'Daar worden de wetten gemaakt.'], ['Een studio die series filmt', 'la', 'In en rond Hollywood zitten studio’s, acteurs en technici bij elkaar.'],
  ['Een importeur van speelgoed uit China', 'la', 'De havens van Los Angeles en Long Beach liggen aan de Grote Oceaan, tegenover Azië.'], ['Het hoofdkantoor van de Verenigde Naties', 'ny', 'De VN zitten sinds rond 1950 aan de East River.'], ['De Wereldbank', 'dc', 'De Wereldbank en het IMF zitten vlak bij het Witte Huis.'],
  ['Een modehuis dat dure kleding ontwerpt', 'ny', 'De naaiateliers zijn bijna weg, maar de ontwerpers, bladen en kopers zijn gebleven.'], ['Een ambassade', 'dc', 'Ambassades zitten in de hoofdstad van een land.'], ['Een maker van onderdelen voor raketten', 'la', 'Rond Los Angeles zitten al bijna honderd jaar vliegtuig- en ruimtevaartbedrijven.']];

/* 2. rit van centrum naar rand; tussenwaarden zijn geschat */
export const bij = (st, km) => { const R = RIT[st], u = klem(km / 3, 0, R.length - 1), i = Math.min(R.length - 2, Math.floor(u)), v = u - i; return R[i].map((x, j) => x + (R[i + 1][j] - x) * v); };
export const einde = st => RIT[st].at(-1)[0];
export const HALTE = { // [km, foto, tekst]
  ny: [[0, 'manhattan', 'Het CBD op de zuidpunt van Manhattan. Bijna niemand komt hier met de auto.'], [15, 'kew', 'Queens. De metro bracht hier honderd jaar geleden al woonwijken.'], [33, 'garden', 'Een groot winkelcentrum op een oud vliegveld, met kantoren eromheen: een edge city.'], [42, 'levittown', 'Levittown. Vanaf 1947 bouwde men hier duizenden dezelfde huizen in hoog tempo.']],
  la: [[0, 'dtla', 'Het CBD van Los Angeles: een klein eiland van hoogbouw.'], [21, 'norwalk', 'Norwalk. Losse huizen, brede straten en winkels met parkeerplaatsen.'], [57, 'irvine', 'Irvine. Kantoren naast de snelweg: een edge city op bijna 60 kilometer van het centrum.']],
  dc: [[0, 'wittehuis', 'Rond het Witte Huis zitten ministeries, banken en lobbykantoren. Hoogbouw mag hier niet.'], [9, 'langley', 'McLean: een van de rijkste buitenwijken van het land.'], [16, 'tysonslucht', 'Tysons. In 1950 was dit een kruispunt tussen boerderijen. Nu werken er meer dan 100 000 mensen.'], [30, 'reston', 'Reston. Vanaf 1964 gepland als nieuwe stad, nu vol technologiebedrijven.']] };

/* 3. zo ver kom je in 45 minuten: gemiddelde snelheid van deur tot deur in km per uur */
export const VERVOER = { lopen: ['Lopen', 1850, 4.5], tram: ['Paardentram', 1870, 7], trein: ['Elektrische tram en metro', 1905, 14], auto: ['Auto', 1930, 24], snelweg: ['Auto en snelweg', 1965, 42] };
export const straal = v => VERVOER[v][2] * .75; // km
export function stad(v, mln, fijn) { // fijn = hoeveel ruimte mensen kiezen (0 dicht, 1 ruim)
  const r = straal(v), op = Math.PI * r * r * .7, wens = [16000, 9000, 4000, 1500][fijn], nodig = mln * 1e6 / wens, past = nodig <= op, gebruikt = Math.min(op, nodig), rr = Math.sqrt(gebruikt / .7 / Math.PI);
  return { r, op, past, straal: rr, dicht: Math.round(mln * 1e6 / gebruikt), wens, reis: Math.round(rr / VERVOER[v][2] * 60) };
}

/* 4. edge city: plekken in km vanaf het centrum, met kenmerken */
export const PLEK = { cbd: ['In het centrum', 0, 0, 'duur en al vol'], wijk: ['Oude woonwijk', -9, 3, 'geen snelweg en al bebouwd'], kruis: ['Kruispunt van twee snelwegen', 17, -6, 'goed bereikbaar en nog leeg'], ring: ['Langs de ringweg', -13, 12, 'bereikbaar, maar aan één snelweg'], dorp: ['Dorp op het platteland', 26, 13, 'ver van elke snelweg'], veld: ['Knooppunt bij het vliegveld', 6, 17.5, 'goed bereikbaar en nog leeg'] };
export function edge({ plek, kantoor, winkel, woning }) { // kantoor en winkel x 1000 m², woning x 1000
  const banen = kantoor * 1000 / 25 + winkel * 1000 / 45, oud = ['cbd', 'wijk'].includes(plek), ov = ['kruis', 'veld'].includes(plek);
  return { banen: Math.round(banen), eis: [['Minstens 465 000 m² kantoor', kantoor >= 465], ['Minstens 56 000 m² winkels', winkel >= 56], ['Meer banen dan slaapplaatsen', banen > woning * 1000 * 2.5], ['Voelt als één plek met van alles', kantoor >= 200 && winkel >= 30 && woning >= 1], ['Veertig jaar geleden was hier nog bijna niets', !oud]], bereik: ov || plek === 'ring' && banen < 15000 || oud, plek };
}

/* 5. de hoogte in: kosten en opbrengst per m² vloer (dollar) */
export const GROND = { manhattan: ['Manhattan', 60000, 14000], queens: ['Queens', 6000, 7500], suburb: ['Buitenwijk', 400, 3600] }; // grondprijs per m², waarde van een m² kantoor
export function toren(waar, n) { const [, g, w] = GROND[waar], nut = .82 - .0035 * n, bouw = 2100 + 34 * n + .55 * n * n; const kosten = (g / n + bouw) / nut; return { grond: g / n / nut, bouw: bouw / nut, kosten, winst: (w - kosten) * n * nut }; } // winst per m² grond
export const best = waar => { let b = 1; for (let n = 1; n <= 100; n++) if (toren(waar, n).winst > toren(waar, b).winst) b = n; return b; };

/* 6. kaart met cijfers per zeshoek */
export const KAART = { dicht: ['Inwoners per km²', 2, [10, 25, 50, 100], 100], banen: ['Banen per km²', 3, [5, 15, 40, 120], 100], ink: ['Middeninkomen', 4, [60, 85, 115, 150], 1000], groep: ['Grootste groep', 0, null, 1] };
export const GROEP = [['wit', '#e8c66a'], ['zwart', '#3f6f9e'], ['latino', '#c4683f'], ['Aziatisch', '#5aa06a'], ['geen boven 50%', '#d9dce0']];
export const groep = c => { const i = [5, 6, 7, 8].findIndex(k => c[k] > 50); return i < 0 ? 4 : i; };
export const klasse = (k, c) => k === 'groep' ? groep(c) : KAART[k][2].filter(g => c[KAART[k][1]] >= g).length;
export const inw = c => c[2]; // gewicht: inwoners per zeshoek van gelijke grootte
export function verschil(st) { // % van alle inwoners in een zeshoek waar één groep meer dan de helft is
  const C = CEL[st], t = C.reduce((s, c) => s + c[2], 0); return Math.round(100 * C.filter(c => groep(c) < 4).reduce((s, c) => s + c[2], 0) / t); }

/* 7. buren: Schelling op een rooster van 26 x 13 met twee groepen */
export const BK = 26, BR = 13;
export const lot = z => { let s = z; return () => { s = Math.imul(s ^ (s >>> 15), 1 | s); s ^= s + Math.imul(s ^ (s >>> 7), 61 | s); return ((s ^ (s >>> 14)) >>> 0) / 4294967296; }; };
export function wijkbegin(regel, zaad = 7) { // regel: groep 2 mocht vroeger alleen in het linkerdeel wonen
  const r = lot(zaad), n = BK * BR, g = Array(n).fill(0), leeg = Math.round(n * .12), a = Math.round((n - leeg) * .65); let ids = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  if (regel) ids = [...ids.filter(i => i % BK < 9), ...ids.filter(i => i % BK >= 9)]; const twee = n - leeg - a; ids.slice(0, twee).forEach(i => { g[i] = 2; }); const rest = ids.slice(twee); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } rest.slice(0, a).forEach(i => { g[i] = 1; }); return g;
}
export const buren = (g, i, w = g[i]) => { const x = i % BK, y = Math.floor(i / BK); let z = 0, n = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const p = x + a, q = y + b; if ((a || b) && p >= 0 && p < BK && q >= 0 && q < BR) { const h = g[q * BK + p]; if (h && q * BK + p !== i) { n++; if (h === w) z++; } } } return n ? z / n : 1; };
export function stap(g, wens, r) { const o = [...g], weg = o.map((h, i) => h && buren(o, i) < wens ? i : -1).filter(i => i >= 0); let n = 0; for (const i of weg) { const leeg = o.map((h, j) => h ? -1 : j).filter(j => j >= 0); let best = -1; for (let k = 0; k < 14; k++) { const j = leeg[Math.floor(r() * leeg.length)]; if (buren(o, j, o[i]) >= wens) { best = j; break; } } if (best >= 0) { o[best] = o[i]; o[i] = 0; n++; } } return [o, n]; }
export const gelijk = g => { const L = g.map((h, i) => h ? buren(g, i) : null).filter(x => x !== null); return Math.round(100 * L.reduce((a, b) => a + b, 0) / L.length); };

/* 8. school en huizenprijs: twee wijken, begin 300 en 200 duizend dollar */
export function scholen(lokaal, jaren) { // lokaal = deel van het schoolgeld uit de eigen wijk (0 tot 1)
  let a = 300, b = 200; const L = [[a, b, 0, 0]]; for (let j = 1; j <= jaren; j++) { const m = (a + b) / 2, sa = lokaal * a / m + 1 - lokaal, sb = lokaal * b / m + 1 - lokaal; a *= 1 + .02 + .045 * (sa - 1); b *= 1 + .02 + .045 * (sb - 1); L.push([a, b, sa, sb]); } L[0][2] = lokaal * 300 / 250 + 1 - lokaal; L[0][3] = lokaal * 200 / 250 + 1 - lokaal; return L;
}
export const PERLEERLING = 16; // x 1000 dollar per leerling, gemiddeld (afgerond)

/* 9. een dag als lobbyist */
export const KANTOOR = { kstreet: ['K Street, bij het Witte Huis', 10, 9000], arlington: ['Arlington, over de rivier', 25, 5500], tysons: ['Tysons, edge city', 50, 4000], ny: ['New York', 210, 8500] }; // reistijd in minuten, huur per maand
export function dag(waar, video) { const reis = KANTOOR[waar][1], duur = 45; let t = 9 * 60, L = []; while (t + (video ? 0 : reis) + duur + (video ? 0 : reis) <= 18 * 60 && L.length < 12) { const heen = video ? 0 : reis; L.push([t, t + heen, t + heen + duur, t + heen * 2 + duur]); t += heen * 2 + duur + (video ? 15 : 10); } return { afspraken: L, n: L.length, invloed: Math.round(L.length * (video ? 3 : 10)) }; }

/* cijfers voor de uitleg: Census, ACS 2019-2023. [inwoners x mln, wit, zwart, latino, Aziatisch, in het buitenland geboren, met de auto, met het ov] */
export const CIJFER = { ny: [8.5, 31, 21, 28, 15, 36, 26, 46], la: [9.8, 25, 8, 48, 15, 33, 76, 4], dc: [.67, 37, 43, 12, 4, 13, 32, 22], vs: [332, 58, 12, 19, 6, 14, 79, 4] };
