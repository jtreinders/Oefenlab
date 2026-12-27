/* Rekken en loslaten — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Twee stukjes rubber worden uitgerekt en losgelaten. Boven zitten de ketens met een paar dwarsverbindingen aan elkaar vast:
   de kluwens strekken en krullen terug, het stuk krijgt zijn oude lengte. Onder liggen de ketens los: ze glijden langs
   elkaar en het stuk blijft langer.

   Gebruik, in uitleghulp.js van dit lab:
     import { rekAnimatie } from './rekken.js';
     rekAnimatie('rekken');
   Een variant is een instelling: rekAnimatie('verder', { rek: 2.5 });
   De lengtes worden nergens ingevuld: ze zijn gemeten aan de uiteinden van de getekende ketens. Elke keten houdt zijn eigen lengte.

   Geen DOM: `toestand`, `keten`, `lengte`, `ketenlengte`, `teksten` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/materialen-animaties.test.mjs */
const INKT = '#16233b', KETEN = ['#6d28d9', '#8a5a00', '#16233b'], BRUG = '#b91c1c';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
/* rust: lengte van het stuk in rust (cm). rek: zoveel keer zo lang wordt het. keten: lengte van één keten (cm), gestrekt.
   eigen: zoveel keer zo lang wordt een losse keten zelf; de rest van de rek komt dan uit glijden. */
export const STANDAARD = { rust: 10, rek: 2, keten: 20.8, eigen: 1.5, ketens: 3, golven: 5 };
export const FASEN = 4;
const maak = inst => ({ ...STANDAARD, ...inst });
export const DRAAIBOEK = { trek: [.1, .42], los: [.72, .86], zin: [.1, .44, .72] };

/** Wat er op tijdstip t te zien is. trek: hoe ver het stuk is uitgerekt (0 tot 1). los: hoe ver het is teruggeveerd (0 tot 1). */
export function toestand(t) {
  return { fase: DRAAIBOEK.zin.filter(g => t >= g).length, trek: glad(deel(t, ...DRAAIBOEK.trek)), los: glad(deel(t, ...DRAAIBOEK.los)) };
}
/** Begin en eind (in cm) van keten i in het stuk `vast` (met dwarsverbindingen) of los (zonder).
    Vast: alle ketens beginnen en eindigen samen, de bruggen laten niets anders toe. Bij loslaten gaat alles terug.
    Los: elke keten strekt zelf maar een beetje. De rest van de rek komt doordat de ketens langs elkaar glijden.
    Bij loslaten krult elke keten terug om zijn eigen midden; het glijden wordt niet teruggedraaid. */
export function keten(i, t, vast, inst) {
  const m = maak(inst), S = toestand(t), rek = 1 + (m.rek - 1) * S.trek;
  if (vast) { const nu = 1 + (rek - 1) * (1 - S.los); return [0, m.rust * nu]; }
  const eigen = 1 + (m.eigen - 1) * S.trek, schuif = (rek - eigen) * m.rust * i / (m.ketens - 1);
  const lang = m.rust * (1 + (eigen - 1) * (1 - S.los)), midden = schuif + m.rust * eigen / 2;
  return [midden - lang / 2, midden + lang / 2];
}
/** De lengte van het hele stuk (cm): van het eerste begin tot het laatste eind van de ketens. */
export function lengte(t, vast, inst) {
  const m = maak(inst), e = Array.from({ length: m.ketens }, (_, i) => keten(i, t, vast, inst));
  return Math.max(...e.map(x => x[1])) - Math.min(...e.map(x => x[0]));
}
/* Een keten is een golflijn. De hoogte van de golven volgt uit de afstand tussen de uiteinden: de lijn zelf blijft even lang. */
const booglengte = (afstand, hoogte, golven) => { let som = 0, vx = 0, vy = 0; const n = 240; for (let j = 1; j <= n; j++) { const x = afstand * j / n, y = hoogte * Math.sin(2 * Math.PI * golven * j / n); som += Math.hypot(x - vx, y - vy); vx = x; vy = y; } return som; };
/** De hoogte van de golven (cm) waarbij een keten met deze afstand tussen de uiteinden precies zijn eigen lengte heeft. */
export function golfhoogte(afstand, inst) {
  const m = maak(inst); let laag = 0, hoog = m.keten;
  for (let k = 0; k < 40; k++) { const mid = (laag + hoog) / 2; if (booglengte(afstand, mid, m.golven) < m.keten) laag = mid; else hoog = mid; }
  return (laag + hoog) / 2;
}
/** De lengte van keten i langs de lijn gemeten (cm), zoals ze getekend is. */
export function ketenlengte(i, t, vast, inst) { const m = maak(inst), [a, b] = keten(i, t, vast, inst); return booglengte(b - a, golfhoogte(b - a, inst), m.golven); }
const cm = x => `${String(+x.toFixed(1)).replace('.', ',')} cm`;
/** De vier vaste zinnen, één per fase. De lengtes zijn gemeten aan het model. */
export function teksten(inst) {
  const L = (t, vast) => cm(lengte(t, vast, inst));
  return [
    `Twee stukjes rubber van ${L(0, true)}. Boven zitten de ketens met een paar bruggetjes aan elkaar vast. Onder liggen ze los. De ketens liggen als kluwens.`,
    'Je trekt eraan. De kluwens worden uitgerekt: de ketens komen rechter te liggen. Onder glijden de ketens ook langs elkaar.',
    `Allebei zijn ze nu ${L(.6, true)} lang. Boven houden de bruggetjes de ketens bij elkaar. Onder zijn de ketens verschoven.`,
    `Je laat los. De ketens krullen terug tot kluwens. Boven trekken ze het stuk terug naar ${L(1, true)}. Onder is het glijden niet terug te draaien: dat stuk blijft ${L(1, false)}.`
  ];
}
/* De tekening: 13 pixels per centimeter, het stuk begint bij X0. */
export const X0 = 34, PX = 13, RIJ = [70, 196];
const BRUGGEN = [[0, .22], [1, .5], [0, .78], [1, .12], [1, .88]];
/** De punten van keten i in rij `vast`, in pixels. */
export function punten(i, t, vast, inst) {
  const m = maak(inst), [a, b] = keten(i, t, vast, inst), h = golfhoogte(b - a, inst), uit = [], n = 80, y0 = RIJ[vast ? 0 : 1] + (i - (m.ketens - 1) / 2) * 13;
  for (let j = 0; j <= n; j++) uit.push([X0 + PX * (a + (b - a) * j / n), y0 + PX * h * Math.sin(2 * Math.PI * m.golven * j / n + i * 2.1) * (i % 2 ? -1 : 1)]);
  return uit;
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t);
  let s = `<svg viewBox="0 0 360 274" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  [true, false].forEach(vast => {
    const y = RIJ[vast ? 0 : 1], lang = lengte(t, vast, inst), lijnen = Array.from({ length: m.ketens }, (_, i) => punten(i, t, vast, inst));
    const begin = Math.min(...lijnen.map(p => p[0][0])), eind = begin + lang * PX;
    s += `<text x="${X0}" y="${y - 50}" font-size="15" font-weight="700" fill="${INKT}">${vast ? 'met dwarsverbindingen' : 'zonder dwarsverbindingen'}</text>`;
    /* links zit het stuk vast; rechts trekt een hand, tot ze loslaat */
    s += `<path d="M${X0 - 6} ${y - 34}v68" stroke="${INKT}" stroke-width="4"/>`;
    if (S.fase >= 1 && S.los <= 0) s += `<path data-trek d="M${f1(eind + 4)} ${y}h16m-6 -6l6 6l-6 6" fill="none" stroke="${INKT}" stroke-width="2.6"/>`;
    lijnen.forEach((p, i) => { s += `<path data-keten="${vast ? 'vast' : 'los'}" d="${p.map(([x, yy], j) => `${j ? 'L' : 'M'}${f1(x)} ${f1(yy)}`).join('')}" fill="none" stroke="${KETEN[i % KETEN.length]}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`; });
    if (vast) for (const [i, f] of BRUGGEN) { const j = Math.round(f * 80), a = lijnen[i][j], b = lijnen[i + 1][j]; s += `<line data-brug x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${BRUG}" stroke-width="4" stroke-linecap="round"/>`; }
    /* de maatlijn onder het stuk */
    s += `<path d="M${f1(begin)} ${y + 40}H${f1(eind)}M${f1(begin)} ${y + 35}v10M${f1(eind)} ${y + 35}v10" stroke="${INKT}" stroke-width="1.6"/><text data-lengte="${vast ? 'vast' : 'los'}" x="${f1(Math.min(eind + 8, 300))}" y="${y + 45}" font-size="14" font-weight="700" fill="${INKT}">${cm(lang)}</text>`;
  });
  s += `<line x1="${X0}" y1="262" x2="${X0 + 16}" y2="262" stroke="${BRUG}" stroke-width="4" stroke-linecap="round"/><text x="${X0 + 22}" y="267" font-size="14" fill="${INKT}">dwarsverbinding (bruggetje)</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function rekAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const m = maak(inst);
  if (!(m.keten > m.rust * m.rek) || !(m.eigen < m.rek) || m.rust * m.rek * PX > 290) throw new Error('rekken: de keten moet langer zijn dan het uitgerekte stuk, en het stuk moet in de tekening passen');
  window.UitlegHulp.animaties[naam] = { duur: 18000, fasen: FASEN, naam: 'Twee stukjes rubber worden uitgerekt en losgelaten. Met dwarsverbindingen veert het terug. Zonder blijft het langer.', teken: t => beeld(t, inst) };
}
