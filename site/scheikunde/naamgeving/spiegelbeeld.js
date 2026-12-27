/* Het spiegelbeeld past nooit — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   Links een C-atoom met vier groepen (de voorbeelden uit de hulptekst), rechts zijn spiegelbeeld. Het spiegelbeeld draait rond:
   bij vier verschillende groepen komen er nooit vier tegelijk op hun plek. Zijn twee groepen gelijk, dan past het meteen.

   Gebruik, in uitleghulp.js van dit lab:
     import { spiegelAnimatie } from './spiegelbeeld.js';
     spiegelAnimatie('spiegelbeeld');
   De bouw is een echte tetraëder (hoeken van 109,5°), schuin van voren getekend. Of iets past wordt nergens ingevuld:
   `standen()` probeert alle twaalf draaiingen van een tetraëder en telt per stand hoeveel groepen op hun plek liggen.
   Geen DOM. Getest met: node --test bronnen/tests/naamgeving-animaties.test.mjs */
const INKT = '#16233b', GOED = '#17703f', FOUT = '#b3261e';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));

/** De twee voorbeelden: de vier groepen aan het C-atoom, in de volgorde boven, voor, links, rechts. */
export const MOLECULEN = [
  { naam: 'octaan-3-ol', c: 'C3', groepen: ['OH', 'H', 'C₂H₅', 'C₅H₁₁'] },
  { naam: 'heptaan-4-ol', c: 'C4', groepen: ['OH', 'H', 'C₃H₇', 'C₃H₇'] }
];
const W = Math.sqrt(8) / 3;
/** De vier hoekpunten van een tetraëder, [x, y, z]: boven, voor, linksachter, rechtsachter. y is omhoog, z wijst naar de kijker. */
export const HOEKPUNTEN = [[0, 1, 0], [0, -1 / 3, W], [-W * Math.sqrt(3) / 2, -1 / 3, -W / 2], [W * Math.sqrt(3) / 2, -1 / 3, -W / 2]];
/** Spiegelen in het vlak van de spiegel (links ↔ rechts): x wordt −x. */
export const gespiegeld = ([x, y, z]) => [-x, y, z];
/** Een punt draaien om een as door het midden (as = eenheidsvector, hoek in radialen). */
export function draaiOm(p, as, hoek) {
  const c = Math.cos(hoek), s = Math.sin(hoek), d = as[0] * p[0] + as[1] * p[1] + as[2] * p[2], kr = [as[1] * p[2] - as[2] * p[1], as[2] * p[0] - as[0] * p[2], as[0] * p[1] - as[1] * p[0]];
  return p.map((x, i) => x * c + kr[i] * s + as[i] * d * (1 - c));
}
const zelfde = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1e-6;
/** Op welk hoekpunt ligt een punt? −1 als het op geen enkel hoekpunt ligt. */
export const hoekpuntVan = p => HOEKPUNTEN.findIndex(h => zelfde(h, p));
/** Het spiegelbeeld als lijst groepen per hoekpunt: elke groep gaat naar het gespiegelde punt. */
export function spiegel(groepen) { const uit = []; groepen.forEach((g, i) => { uit[hoekpuntVan(gespiegeld(HOEKPUNTEN[i]))] = g; }); return uit; }
/** Draait een molecuul; geeft de groepen per hoekpunt, of null als de hoekpunten niet op hoekpunten terechtkomen. */
export function gedraaid(groepen, as, hoek) { const uit = []; for (let i = 0; i < 4; i++) { const j = hoekpuntVan(draaiOm(HOEKPUNTEN[i], as, hoek)); if (j < 0) return null; uit[j] = groepen[i]; } return uit; }
/** De twaalf draaiingen die een tetraëder op zichzelf leggen: niets doen, 120° en 240° om elke binding, 180° om elke as door twee ribben. */
export function draaiingen() {
  const D = [{ as: [0, 1, 0], hoek: 0 }], norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
  for (const h of HOEKPUNTEN) for (const k of [1, 2]) D.push({ as: h, hoek: k * 2 * Math.PI / 3 });
  for (const [i, j] of [[0, 1], [0, 2], [0, 3]]) D.push({ as: norm(HOEKPUNTEN[i].map((x, n) => x + HOEKPUNTEN[j][n])), hoek: Math.PI });
  return D;
}
/** Hoeveel groepen liggen op dezelfde plek als in het molecuul zelf? */
export const opHunPlek = (groepen, ander) => groepen.filter((g, i) => g === ander[i]).length;
/** Voor elke draaiing van het spiegelbeeld: hoeveel groepen er passen. */
export function standen(groepen) { const s = spiegel(groepen); return draaiingen().map(d => opHunPlek(groepen, gedraaid(s, d.as, d.hoek))); }
/** Past het spiegelbeeld op het molecuul zelf? Zo nee, dan zijn het twee verschillende moleculen (spiegelbeeldisomeren). */
export const past = groepen => standen(groepen).some(n => n === 4);
/** De drie standen die de animatie laat zien: het spiegelbeeld 0°, 120° en 240° gedraaid om de as naar boven. */
export function getoond(groepen) { const s = spiegel(groepen); return [0, 1, 2].map(k => { const g = gedraaid(s, HOEKPUNTEN[0], k * 2 * Math.PI / 3); return { groepen: g, past: opHunPlek(groepen, g) }; }); }

/** Wat er op tijdstip t te zien is. hoek: stand van het spiegelbeeld (graden) · stand: 0, 1, 2 als het stilstaat op een stand, anders −1 · gelijk: 0 = eerste molecuul, 1 = tweede. */
export function toestand(t) {
  const u = naar(t, 2), stukken = [[0, .22, 0, 120], [.22, .4, 120, 120], [.4, .62, 120, 240], [.62, .8, 240, 240], [.8, 1, 240, 360]];
  let hoek = 0; for (const [a, b, van, tot] of stukken) if (u >= a) hoek = van + (tot - van) * glad(deel(u, a, b));
  const fase = faseVan(t), opStand = Math.abs(hoek / 120 - Math.round(hoek / 120)) < 1e-9, gezien = fase < 2 ? 0 : u >= 1 ? 3 : u >= .62 ? 3 : u >= .22 ? 2 : 1;
  return { fase, vergelijk: naar(t, 1), hoek, stand: opStand ? Math.round(hoek / 120) % 3 : -1, gezien, gelijk: naar(t, 3) };
}
/** De vier vaste zinnen, één per fase. De aantallen komen uit het model. */
export function teksten() {
  const [a, b] = MOLECULEN, G = getoond(a.groepen), max = Math.max(...standen(a.groepen));
  if (past(a.groepen) || !past(b.groepen) || getoond(b.groepen)[0].past !== 4) throw new Error('spiegelbeeld: de zinnen passen niet bij deze moleculen');
  return [
    `Links ${a.naam}, het C-atoom ${a.c}, met vier verschillende groepen: ${a.groepen.slice(0, 3).join(', ')} en ${a.groepen[3]}. Rechts staat het spiegelbeeld.`,
    `Leg ze in gedachten op elkaar. ${a.groepen[0]} en ${a.groepen[1]} liggen goed, maar ${a.groepen[2]} en ${a.groepen[3]} zijn verwisseld: ${G[0].past} van de 4 passen.`,
    `Draai het spiegelbeeld rond. In elke stand passen er hoogstens ${max} van de 4. Hoe je ook draait, het past nooit. Het zijn twee verschillende moleculen.`,
    `Nu ${b.naam}, het C-atoom ${b.c}: twee groepen zijn gelijk. Het spiegelbeeld past meteen. Het is hetzelfde molecuul: dit C-atoom is niet asymmetrisch.`
  ];
}

const KANTEL = 20 * Math.PI / 180, B = 58, CY = 122, CX = [88, 272];
/** Schuin van voren: 20° gekanteld, daarna z weglaten. Geeft [x, y (omlaag), diepte]. */
export function plat([x, y, z]) { return [x, -(y * Math.cos(KANTEL) - z * Math.sin(KANTEL)), y * Math.sin(KANTEL) + z * Math.cos(KANTEL)]; }
const UITERLIJK = { 'OH': ['#ef6a6a', INKT, 18], 'H': ['#f4f4f0', INKT, 14], 'C₂H₅': ['#d6d9df', INKT, 20], 'C₅H₁₁': ['#4a4a4a', '#fff', 24], 'C₃H₇': ['#9fa5b0', INKT, 21] };
function model(cx, punten, groepen, merk) {
  const P = punten.map(plat), volgorde = [0, 1, 2, 3].sort((a, b) => P[a][2] - P[b][2]);
  let achter = '', voor = '';
  for (const i of volgorde) {
    const [x, y, z] = P[i], ax = cx + B * x, ay = CY + B * y, [vul, letter, r] = UITERLIJK[groepen[i]];
    const d = Math.hypot(x, y) || 1;
    let stuk = `<line x1="${f1(cx + 11 * x / d)}" y1="${f1(CY + 11 * y / d)}" x2="${f1(ax)}" y2="${f1(ay)}" stroke="${INKT}" stroke-width="${z > .2 ? 6 : 3.5}" stroke-linecap="round"${z < -.2 ? ' stroke-dasharray="5 5"' : ''}/>`;
    stuk += `<g data-groep="${groepen[i]}"><circle cx="${f1(ax)}" cy="${f1(ay)}" r="${r}" fill="${vul}" stroke="${INKT}" stroke-width="1.5"/><text x="${f1(ax)}" y="${f1(ay + 5)}" font-size="14" font-weight="700" text-anchor="middle" fill="${letter}">${groepen[i]}</text></g>`;
    if (merk) { const goed = merk[i], bx = ax + (r + 5) * .71, by = ay - (r + 5) * .71; stuk += `<g data-merk="${goed ? 'past' : 'past-niet'}"><circle cx="${f1(bx)}" cy="${f1(by)}" r="10" fill="#fff" stroke="${goed ? GOED : FOUT}" stroke-width="2"/><text x="${f1(bx)}" y="${f1(by + 5)}" font-size="14" font-weight="700" text-anchor="middle" fill="${goed ? GOED : FOUT}">${goed ? '✓' : '✗'}</text></g>`; }
    if (z < 0) achter += stuk; else voor += stuk;
  }
  return `${achter}<circle cx="${cx}" cy="${CY}" r="11" fill="#4a4a4a" stroke="${INKT}" stroke-width="1.5"/><text x="${cx}" y="${CY + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">C</text>${voor}`;
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), tweede = S.gelijk >= .5, mol = MOLECULEN[tweede ? 1 : 0], zicht = tweede ? deel(S.gelijk, .5, 1) : 1 - deel(S.gelijk, 0, .5);
  const sp = spiegel(mol.groepen), hoek = tweede ? 0 : S.hoek * Math.PI / 180, punten = HOEKPUNTEN.map(p => draaiOm(p, HOEKPUNTEN[0], hoek));
  /* per groep van het spiegelbeeld: ligt hij op de plek waar het molecuul links dezelfde groep heeft? Alleen als het spiegelbeeld op een stand stilstaat. */
  let merk = null, telling = null;
  if (S.fase >= 1 && S.stand >= 0 && (S.vergelijk >= 1 || tweede) && (!tweede || S.gelijk >= 1)) {
    const nu = getoond(mol.groepen)[tweede ? 0 : S.stand];
    merk = sp.map((g, i) => { const j = hoekpuntVan(punten[i]); return mol.groepen[j] === g; }); telling = nu.past;
  }
  let s = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="${CX[0]}" y="24" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${mol.naam}</text><text x="${CX[1]}" y="24" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">spiegelbeeld</text>`;
  s += `<line x1="180" y1="36" x2="180" y2="200" stroke="${INKT}" stroke-width="2" stroke-dasharray="6 5"/><text x="180" y="216" font-size="14" text-anchor="middle" fill="${INKT}">spiegel</text>`;
  s += `<g opacity="${f1(zicht)}">${model(CX[0], HOEKPUNTEN, mol.groepen, null)}${model(CX[1], punten, sp, merk)}</g>`;
  if (!tweede && S.fase === 2 && S.stand < 0) s += `<path d="M${CX[1] - 30} 46a30 9 0 1 0 60 0" fill="none" stroke="${INKT}" stroke-width="2"/><path d="M${CX[1] + 24} 40l6 6l6 -7" fill="none" stroke="${INKT}" stroke-width="2"/>`;
  /* de telling onderaan */
  if (S.fase === 2 && !tweede) {
    const G = getoond(mol.groepen).slice(0, S.gezien);
    s += `<text data-standen x="180" y="240" font-size="15" text-anchor="middle" fill="${INKT}">${G.map((g, i) => `stand ${i + 1}: <tspan font-weight="700">${g.past}</tspan>`).join(' · ')}${S.gezien >= 3 && S.hoek >= 360 ? ' → past nooit' : ''}</text>`;
  } else if (telling !== null) s += `<text data-telling="${telling}" x="180" y="240" font-size="16" text-anchor="middle" fill="${INKT}">op hun plek: <tspan font-weight="700">${telling} van de 4</tspan>${telling === 4 ? ' → past' : ''}</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function spiegelAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 30000, fasen: FASEN, naam: 'Een C-atoom met vier groepen en zijn spiegelbeeld. Het spiegelbeeld draait rond en past nooit, tot twee groepen gelijk zijn.', teken: t => beeld(t) };
}
