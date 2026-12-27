/* Potloden in een doos — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Links rechte (verzadigde) staarten, rechts staarten met een knik (een cis-C=C). De rechte liggen als potloden in een doos en
   raken elkaar over hun hele lengte. Tussen de geknikte blijven gaten. Bij verwarmen laten die het eerst los.

   Gebruik, in uitleghulp.js van dit lab:
     import { potloodAnimatie } from './potloden.js';
     potloodAnimatie('potloden');
   Geen DOM. Getest met: node --test bronnen/tests/biochemie-animaties.test.mjs */
const INKT = '#16233b', HOUT = '#f2c14e', PUNT = '#f7e3c0', ZUUR = '#ef6a6a', DUBBEL = '#c2410c', WARM = '#c2410c';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4, AANTAL = 5, DIK = 13;
const LANG = 116, BODEM = 172, VAK = [[10, 'recht: verzadigd'], [190, 'met een knik']], B = 160;
/* de knik: een cis-binding buigt de staart. Hoek in graden, plek als deel van de lengte. */
const KNIK = { hoek: 30, plek: .5 };
const VENSTER = { val: [.03, .24], buig: [.36, .56], warm: [.7, .82] }, ZIN = [.27, .6, .7];
/** Wat er op tijdstip t te zien is: hoe ver de rechte en de geknikte staarten gevallen zijn, en de temperatuur. */
export function toestand(t) {
  const rij = ([a, b]) => Array.from({ length: AANTAL }, (_, i) => { const st = (b - a) / (AANTAL + 1); return glad(deel(t, a + i * st, a + (i + 2) * st)); });
  return { fase: ZIN.filter(g => t >= g).length, recht: rij(VENSTER.val), knik: rij(VENSTER.buig), warm: glad(deel(t, ...VENSTER.warm)), los: glad(deel(t, .78, .96)) };
}
export function teksten() {
  return [
    'De rode kop is de zuurgroep, het potlood is de staart. Rechte staarten vallen in de doos.',
    'Ze liggen netjes op elkaar, als potloden in een doos. Ze raken elkaar over hun hele lengte. Dan komen er staarten met een knik.',
    'De geknikte staarten passen niet goed op elkaar. Er blijven gaten. Ze raken elkaar op minder plekken.',
    'Nu wordt het iets warmer. De geknikte staarten laten het eerst los: dat vet is vloeibaar. De rechte blijven nog liggen: dat vet is vast.'
  ];
}
/* De ligplaatsen. Recht: evenwijdig, steeds één dikte hoger. Geknikt: om en om gedraaid, dus met gaten ertussen. */
const RECHT = Array.from({ length: AANTAL }, (_, i) => ({ x: B / 2 + (i % 2 ? 4 : -4), y: BODEM - DIK * (i + .5), h: 0 }));
const DIEP = LANG * KNIK.plek * Math.sin(KNIK.hoek / 2 * Math.PI / 180);   // hoe ver de knik uitsteekt
const GEKNIKT = Array.from({ length: AANTAL }, (_, i) => ({ x: B / 2 + (i % 2 ? 3 : -3), y: BODEM - 1 - (DIK + DIEP) / 2 - i * (DIK + DIEP), h: 0, op: i % 2 ? -1 : 1 }));
export const ligplaats = knik => knik ? GEKNIKT : RECHT;
/** De drie punten van een staart (kop, midden, punt), rond (x, y), gedraaid over h graden. op: de knik wijst omhoog (1) of omlaag (−1). */
export function punten({ x, y, h, op = 0 }) {
  const a = KNIK.hoek / 2 * Math.PI / 180 * op, half = LANG * KNIK.plek, r = h * Math.PI / 180, draai = ([p, q]) => [x + p * Math.cos(r) - q * Math.sin(r), y + p * Math.sin(r) + q * Math.cos(r)], hoogte = half * Math.sin(a);
  return [[-half * Math.cos(a), hoogte / 2], [0, -hoogte / 2], [half * Math.cos(a), hoogte / 2]].map(draai);
}
/** Hoeveel van de staart op de vorige ligt (0 tot 1): over welk deel van de lengte de afstand hooguit iets meer is dan één dikte. */
export function contact(knik, i) {
  const [A, C] = [ligplaats(knik)[i - 1], ligplaats(knik)[i]].map(punten), op = (P, s) => { const k = s < .5 ? 0 : 1, u = (s - k * .5) * 2; return [P[k][0] + (P[k + 1][0] - P[k][0]) * u, P[k][1] + (P[k + 1][1] - P[k][1]) * u]; };
  let n = 0; for (let j = 0; j <= 40; j++) { const p = op(C, j / 40); let m = 1e9; for (let l = 0; l <= 160; l++) { const q = op(A, l / 160); m = Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1])); } if (m <= DIK * 1.15) n++; }
  return n / 41;
}
function potlood(P, knik) {
  const [a, b, c] = P, d = `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}L${f1(c[0])} ${f1(c[1])}`, L = Math.hypot(c[0] - b[0], c[1] - b[1]), e = [(c[0] - b[0]) / L, (c[1] - b[1]) / L], n = [-e[1], e[0]], w = DIK / 2 - 1;
  let s = `<path d="${d}" fill="none" stroke="${INKT}" stroke-width="${DIK}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${HOUT}" stroke-width="${DIK - 3}" stroke-linejoin="round"/>`;
  s += `<path d="M${f1(c[0] + n[0] * w)} ${f1(c[1] + n[1] * w)}L${f1(c[0] + e[0] * 11)} ${f1(c[1] + e[1] * 11)}L${f1(c[0] - n[0] * w)} ${f1(c[1] - n[1] * w)}z" fill="${PUNT}" stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round"/>`;
  if (knik) s += `<circle cx="${f1(b[0])}" cy="${f1(b[1])}" r="4.6" fill="${DUBBEL}" stroke="${INKT}" stroke-width="1.2"/>`;
  return s + `<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="7" fill="${ZUUR}" stroke="${INKT}" stroke-width="1.5"/>`;
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t) {
  const S = toestand(t);
  let s = `<svg viewBox="0 0 360 226" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  VAK.forEach(([vx, naam], k) => {
    s += `<rect x="${vx}" y="30" width="${B}" height="${BODEM - 30}" fill="rgb(255,${Math.round(255 - 28 * S.warm)},${Math.round(255 - 58 * S.warm)})"/><text x="${vx + B / 2}" y="20" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${naam}</text>`;
    (k ? S.knik : S.recht).forEach((u, i) => {
      if (!u) return;
      const p = { ...ligplaats(k)[i] }, tr = S.warm * Math.sin(2 * Math.PI * (t * 24 + i * .37)); p.y -= 150 * (1 - u); p.x += vx + tr * (k ? 1.5 : 1); p.y += tr * .6;
      /* de geknikte staarten laten los: ze draaien een beetje en schuiven heen en weer langs elkaar */
      if (k) { const g = S.los; p.h += g * [0, -6, 7, -6, 5][i]; p.x += g * 9 * Math.sin(t * 45 + i * 2.4); }
      s += `<g data-staart="${k ? 'knik' : 'recht'}"${p.y < 30 ? ' opacity=".0"' : ''}>${potlood(punten(p), k)}</g>`;
    });
    s += `<path d="M${vx} 44V${BODEM}H${vx + B}V44" fill="none" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
  });
  s += `<text x="10" y="205" font-size="14" fill="${INKT}">temperatuur</text><rect x="102" y="193" width="120" height="14" rx="7" fill="#fff" stroke="${INKT}" stroke-width="1.6"/><rect data-temp="${f1(S.warm)}" x="104" y="195" width="${f1(30 + 60 * S.warm)}" height="10" rx="5" fill="${WARM}"/><circle cx="258" cy="200" r="4.6" fill="${DUBBEL}" stroke="${INKT}" stroke-width="1.2"/><text x="268" y="205" font-size="14" fill="${INKT}">C=C</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function potloodAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 20000, fasen: FASEN, naam: 'Rechte staarten liggen als potloden in een doos op elkaar. Staarten met een knik laten gaten over. Bij verwarmen laten de geknikte het eerst los.', teken: t => beeld(t) };
}
