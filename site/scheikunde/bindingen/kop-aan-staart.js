/* Kop aan staart — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   Elke polaire binding is een pijl: iemand die aan een touw trekt. De pijlen worden kop aan staart gelegd. Bij CF₄ kom je terug
   bij het begin (geen dipool), bij CH₃F niet (wel een dipool).

   Gebruik, in uitleghulp.js van dit lab:
     import { pijlAnimatie } from './kop-aan-staart.js';
     pijlAnimatie('kop-aan-staart');
   De bouw is een echte tetraëder (hoeken van 109,5°), schuin van voren getekend. De som van de pijlen wordt nergens ingevuld:
   ze volgt uit de vier richtingen en uit ΔEN, met de getallen en de grens (0,4) van het lab.
   Geen DOM. Getest met: node --test bronnen/tests/bindingen-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', BRUIN = '#8a5a00';
const KLEUR = { C: '#4a4a4a', F: '#b6e88f', H: '#f4f4f0' };
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));

/** Elektronegativiteit en de grens voor een polaire binding, zoals in de stap Elektronegativiteit van het lab. */
export const EN = { H: 2.1, C: 2.5, F: 4.0 }, GRENS = 0.4;
/** De twee moleculen: het centrale atoom en de vier atomen eromheen (de eerste staat bovenaan). */
export const MOLECULEN = [{ naam: 'CF₄', midden: 'C', om: ['F', 'F', 'F', 'F'] }, { naam: 'CH₃F', midden: 'C', om: ['F', 'H', 'H', 'H'] }];
/** De vier richtingen van een tetraëder, als eenheidsvectoren [x, y, z]. y is omhoog, z wijst naar de kijker. */
export function richtingen() {
  const s = Math.sqrt(8) / 3, r = g => g * Math.PI / 180;
  return [[0, 1, 0], ...[195, 315, 75].map(g => [s * Math.cos(r(g)), -1 / 3, s * Math.sin(r(g))])];
}
/** Hoe hard een atoom aan het elektronenpaar trekt: ΔEN, of 0 als de binding niet polair is (ΔEN niet groter dan de grens). */
export function trek(midden, atoom) { const d = +(EN[atoom] - EN[midden]).toFixed(2); return Math.abs(d) > GRENS + 1e-9 ? d : 0; }
/** De pijlen van een molecuul in 3D: richting × trek. Een pijl wijst naar het atoom dat het hardst trekt. */
export function pijlen(mol) { const R = richtingen(); return mol.om.map((a, i) => R[i].map(c => c * trek(mol.midden, a))); }
/** Alle pijlen opgeteld. Is de som 0, dan is het molecuul geen dipool. */
export function som(mol) { return pijlen(mol).reduce((s, p) => s.map((c, i) => c + p[i]), [0, 0, 0]); }
export const lengte = v => Math.hypot(...v);
export const isDipool = mol => lengte(som(mol)) > 1e-9;
/** Schuin van voren: 20° om de horizontale as gekanteld, daarna z weglaten. Geeft [x, y] op het scherm (y omlaag) en de diepte. */
const KANTEL = 20 * Math.PI / 180;
export function plat([x, y, z]) { return [x, -(y * Math.cos(KANTEL) - z * Math.sin(KANTEL)), y * Math.sin(KANTEL) + z * Math.cos(KANTEL)]; }

/** Wat er op tijdstip t te zien is. leg: de pijlen van het eerste molecuul liggen kop aan staart · wissel: 0 = CF₄, 1 = CH₃F · leg2: idem voor het tweede. */
export function toestand(t) { return { fase: faseVan(t), leg: naar(t, 1), wissel: naar(t, 2), leg2: naar(t, 3) }; }
/** De vier vaste zinnen, één per fase. */
export function teksten() {
  const [a, b] = MOLECULEN, n = pijlen(a).filter(p => lengte(p) > 0).length, m = pijlen(b).filter(p => lengte(p) > 0).length;
  if (isDipool(a) || !isDipool(b) || n !== 4 || m !== 1) throw new Error('kop-aan-staart: de zinnen passen niet bij deze moleculen');
  return [
    `${a.naam}: vier gelijke C–F-bindingen, rondom verdeeld. Elke F trekt even hard aan de elektronen. Je kijkt schuin tegen het molecuul aan: daarom lijken de pijlen niet even lang.`,
    'Leg de vier pijlen achter elkaar: kop aan staart. Je komt terug bij het begin. Samen trekken ze nergens heen: geen dipool.',
    `Nu ${b.naam}. Alleen F trekt. De drie H-atomen trekken niet: een C–H-binding is niet polair.`,
    'Er is maar één pijl. Je komt niet terug bij het begin: wel een dipool. De kant van F is δ−, de kant van de H-atomen δ+.'
  ];
}

const MX = 108, MY = 126, B = 78, PX = 268, PY = 150, OPBINDING = 28, INKETEN = 40;
/* De volgorde waarin de pijlen worden neergelegd: boven, rechts, voor, links. Zo is de kring goed te zien; de som hangt er niet van af. */
const LEGVOLGORDE = [0, 2, 3, 1];
const pijl = (x1, y1, x2, y2, kleur, dik = 4) => { const h = Math.atan2(y2 - y1, x2 - x1), k = 9; return `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}M${f1(x2 - k * Math.cos(h - .5))} ${f1(y2 - k * Math.sin(h - .5))}L${f1(x2)} ${f1(y2)}L${f1(x2 - k * Math.cos(h + .5))} ${f1(y2 - k * Math.sin(h + .5))}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const bol = (x, y, r, sym, extra = '') => `<g ${extra}><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${KLEUR[sym]}" stroke="${INKT}" stroke-width="1.5"/><text x="${f1(x)}" y="${f1(y + 6)}" font-size="16" font-weight="700" text-anchor="middle" fill="${sym === 'C' ? '#fff' : INKT}">${sym}</text></g>`;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t), tweede = S.wissel >= .5, mol = MOLECULEN[tweede ? 1 : 0], R = richtingen().map(plat), P = pijlen(mol).map(plat);
  const leg = tweede ? S.leg2 : S.leg * (1 - deel(S.wissel, 0, .4)), zicht = tweede ? deel(S.wissel, .5, 1) : 1 - deel(S.wissel, 0, .5);
  let s = `<svg viewBox="0 0 360 256" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><text x="12" y="24" font-size="18" font-weight="700" fill="${INKT}">${mol.naam}</text>`;
  /* het molecuul: eerst de bindingen en atomen achter het midden, dan het midden, dan die ervoor */
  const volgorde = R.map((r, i) => i).sort((a, b) => R[a][2] - R[b][2]);
  let achter = '', voor = '';
  for (const i of volgorde) {
    const [x, y, z] = R[i], ax = MX + B * x, ay = MY + B * y;
    const d = Math.hypot(x, y), stuk = `<line x1="${f1(MX + 16 * x / d)}" y1="${f1(MY + 16 * y / d)}" x2="${f1(ax)}" y2="${f1(ay)}" stroke="${INKT}" stroke-width="${z > .2 ? 6 : 3}" stroke-linecap="round"${z < -.2 ? ' stroke-dasharray="5 5"' : ''}/>` + bol(ax, ay, mol.om[i] === 'H' ? 13 : 16, mol.om[i], `data-atoom="${mol.om[i]}"`);
    if (z < 0) achter += stuk; else voor += stuk;
  }
  s += `<g opacity="${f1(zicht)}">${achter}${bol(MX, MY, 16, 'C', 'data-atoom="C"')}${voor}</g>`;
  /* de pijlen: eerst langs de binding, daarna kop aan staart in het vak rechts */
  s += `<text x="${PX}" y="24" font-size="15" text-anchor="middle" fill="${INKT}" opacity="${f1(leg)}">kop aan staart</text>`;
  let kx = 0, ky = 0;
  const eind = P.reduce((e, p) => [e[0] + p[0], e[1] + p[1]], [0, 0]), start = [PX - (tweede ? 0 : 22), PY + (tweede ? 0 : 18)];
  const schaal = OPBINDING + (INKETEN - OPBINDING) * leg;
  let lagen = '';
  for (const i of LEGVOLGORDE) {
    const p = P[i]; if (!lengte(pijlen(mol)[i])) continue;
    const d = Math.hypot(R[i][0], R[i][1]), nx = -R[i][1] / d, ny = R[i][0] / d;                    // dwars op de getekende binding
    const vanX = MX + B * R[i][0] * .3 + 10 * nx, vanY = MY + B * R[i][1] * .3 + 10 * ny;           // naast de binding
    const naarX = start[0] + INKETEN * kx, naarY = start[1] + INKETEN * ky;                         // in de keten
    const x = vanX + (naarX - vanX) * leg, y = vanY + (naarY - vanY) * leg;
    lagen += `<g data-pijl opacity="${f1(zicht)}">${pijl(x, y, x + schaal * p[0], y + schaal * p[1], VAK)}</g>`;
    kx += p[0]; ky += p[1];
  }
  s += lagen;
  if (leg >= 1) {
    s += `<circle data-begin cx="${f1(start[0])}" cy="${f1(start[1])}" r="5" fill="${BRUIN}"/><text x="${f1(start[0] + 10)}" y="${f1(start[1] + 16)}" font-size="14" fill="${BRUIN}">begin</text>`;
    const terug = Math.hypot(eind[0], eind[1]) < 1e-9;
    s += `<text data-oordeel="${terug ? 'geen dipool' : 'dipool'}" x="352" y="238" font-size="16" font-weight="700" text-anchor="end" fill="${INKT}">${terug ? 'terug bij het begin' : 'niet terug bij het begin'}</text>`;
    if (!terug) s += `<text x="${MX}" y="${MY - B - 26}" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">δ−</text><text x="${MX}" y="${MY + B + 14}" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">δ+</text>`;
  }
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function pijlAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 26000, fasen: FASEN, naam: 'De pijlen van de polaire bindingen worden kop aan staart gelegd. Bij CF₄ kom je terug bij het begin, bij CH₃F niet.', teken: t => beeld(t) };
}
