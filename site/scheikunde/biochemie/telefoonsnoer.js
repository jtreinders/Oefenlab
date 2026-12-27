/* Het telefoonsnoer — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Eén eiwitketen, getekend als een telefoonsnoer. Bij `vouwen`: losse draad → krul (secundair) → knoedel (tertiair).
   Bij `denatureren`: de knoedel gaat bij verwarmen weer los en raakt verward met andere ketens. De draad zelf breekt nooit.

   Gebruik, in uitleghulp.js van dit lab:
     import { snoerAnimatie } from './telefoonsnoer.js';
     snoerAnimatie('snoer-vouwen', { soort: 'vouwen' });   snoerAnimatie('snoer-los', { soort: 'denatureren' });
   Geen DOM. Getest met: node --test bronnen/tests/biochemie-animaties.test.mjs */
const INKT = '#16233b', DRAAD = '#6d28d9', ANDER = '#9aa5b8', H = '#1d4fd8', R1 = '#f2a65a', R2 = '#7cc4a4', WARM = '#c2410c';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = 480, WINDINGEN = 12, STRAAL = 14;
const maak = inst => { const soort = (inst && inst.soort) || 'vouwen'; if (soort !== 'vouwen' && soort !== 'denatureren') throw new Error('telefoonsnoer: soort is vouwen of denatureren'); return { soort }; };
/* Drie vormen. `los`: een draad die losjes heen en weer ligt. `krul`: een rechte spiraal. `knoedel`: diezelfde spiraal, opgevouwen. */
const VORM = {
  los: s => { const w = 2 * Math.PI * s; return [180 + 158 * Math.sin(w * 1.25 - .7) * (.86 + .14 * Math.cos(w * 2)), 36 + 128 * s + 9 * Math.sin(w * 3.2)]; },
  krul: s => [24 + 312 * s, 100 + 9 * Math.sin(2 * Math.PI * s)],
  knoedel: s => { const w = 2 * Math.PI * s; return [180 + 50 * Math.sin(w * 1.5 + .5) + 14 * Math.cos(w * 2.5), 100 + 40 * Math.sin(w * 2.1 + 2.2) + 10 * Math.cos(w)]; }
};
const as = (naam, s) => VORM[naam](s);
/** De punten van de draad bij een mengsel van twee vormen. `krul` (0 tot 1) is hoe strak de windingen zijn. */
export function draad(van, naar, u, krul) {
  const uit = []; for (let j = 0; j <= N; j++) { const s = j / N, a = as(van, s), b = as(naar, s), h = 2 * Math.PI * WINDINGEN * s; uit.push([a[0] + (b[0] - a[0]) * u + krul * STRAAL * Math.cos(h) * .9, a[1] + (b[1] - a[1]) * u + krul * STRAAL * Math.sin(h)]); }
  return uit;
}
/** De plaatsen van de zijgroepen langs de draad (altijd dezelfde aminozuren, in dezelfde volgorde). */
export const ZIJ = Array.from({ length: 12 }, (_, i) => Math.round(N * (i + .5) / 12));
/** De zijgroepen die elkaar in de knoedel vasthouden: ver uit elkaar in de keten (minstens drie verder), dicht bij elkaar in de knoedel. */
export const PAREN = (() => {
  const P = draad('krul', 'knoedel', 1, 1), alle = []; for (let a = 0; a < ZIJ.length; a++) for (let b = a + 3; b < ZIJ.length; b++) alle.push([Math.hypot(P[ZIJ[a]][0] - P[ZIJ[b]][0], P[ZIJ[a]][1] - P[ZIJ[b]][1]), a, b]);
  const bezet = new Set(), uit = []; for (const [d, a, b] of alle.sort((p, q) => p[0] - q[0])) if (uit.length < 4 && d > 16 && !bezet.has(a) && !bezet.has(b)) { uit.push([a, b]); bezet.add(a).add(b); }
  return uit;
})();
/** Wat er op tijdstip t te zien is. krul en knoedel: hoe ver de vouwing is (0 tot 1). verward: de andere ketens erdoorheen. */
export function toestand(t, inst) {
  const { soort } = maak(inst);
  if (soort === 'vouwen') { const krul = glad(deel(t, .1, .3)), knoedel = glad(deel(t, .4, .6)); return { fase: [.27, .56, .7].filter(g => t >= g).length, krul, knoedel, warm: 0, verward: 0, uitleg: deel(t, .74, .84) }; }
  const warm = glad(deel(t, .08, .28)), los = glad(deel(t, .36, .6)); return { fase: [.27, .58, .7].filter(g => t >= g).length, krul: 1 - glad(deel(t, .42, .6)), knoedel: 1 - los, warm: warm - glad(deel(t, .9, .97)), verward: glad(deel(t, .72, .88)), uitleg: 0, zwak: 1 - glad(deel(t, .24, .3)) };
}
export function teksten(inst) {
  return maak(inst).soort === 'vouwen' ? [
    'De draad is de keten van aminozuren. Hij ligt nog los. De bolletjes zijn de zijgroepen.',
    'De draad krult, als een telefoonsnoer. Dat is de secundaire structuur. De C=O en N–H uit de hoofdketen houden de krul vast.',
    'Het krullende snoer ligt nu in een knoedel. Dat is de tertiaire structuur.',
    'De knoedel wordt vastgehouden door zijgroepen die elkaar aantrekken. De krul wordt vastgehouden door de hoofdketen zelf.'
  ] : [
    'Een gevouwen eiwit: een krullende draad in een knoedel. Veel zwakke bindingen houden de vorm vast. Dan wordt het warm.',
    'De zwakke bindingen laten los. De knoedel en de krul gaan open.',
    'De draad zelf is nog heel: de atoombindingen in de keten zijn niet gebroken. Het zijn nog dezelfde aminozuren, in dezelfde volgorde.',
    'De losse draden raken verward met andere ketens. Koelt het af, dan komt de oude vorm niet vanzelf terug. Daarom blijft een gekookt ei vast.'
  ];
}
const pad = p => p.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const { soort } = maak(inst), S = toestand(t, inst), vouw = soort === 'vouwen';
  /* vouwen: los → krul → knoedel. Denatureren: knoedel → los, rechtstreeks. */
  const P = vouw ? (S.knoedel > 0 ? draad('krul', 'knoedel', S.knoedel, 1) : draad('los', 'krul', S.krul, S.krul)) : draad('los', 'knoedel', S.knoedel, S.krul);
  const tr = S.warm * 1.6; if (tr) P.forEach((p, j) => { p[0] += tr * Math.sin(t * 150 + j * .12); p[1] += tr * Math.cos(t * 130 + j * .15); });
  let s = `<svg viewBox="0 0 360 226" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  if (S.warm) s += `<rect x="4" y="4" width="352" height="184" rx="10" fill="${WARM}" fill-opacity="${(.12 * S.warm).toFixed(3)}"/>`;
  /* de andere ketens: ook losse draden, gespiegeld */
  if (S.verward) for (const f of [1, -1]) { const Q = draad('los', 'los', 0, 0).map(([x, y]) => f > 0 ? [180 + (y - 100) * 2.1, 100 + (x - 180) * .48] : [180 - (y - 92) * 1.7, 98 + (x - 180) * .42]); s += `<path data-ander d="${pad(Q)}" fill="none" stroke="${ANDER}" stroke-width="4" stroke-linecap="round" opacity="${f1(S.verward)}"/>`; }
  const strak = vouw ? S.krul : S.krul * (S.zwak ?? 1);
  s += `<path data-draad="heel" d="${pad(P)}" fill="none" stroke="${DRAAD}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* de waterstofbruggen in de krul: tussen opvolgende windingen */
  if (strak > .95) for (let w = 1; w < WINDINGEN - 1; w++) { const a = P[Math.round(N * (w + .25) / WINDINGEN)], b = P[Math.round(N * (w + 1.25) / WINDINGEN)]; s += `<line data-brug="hoofdketen" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${H}" stroke-width="2.4" stroke-dasharray="3 3"/>`; }
  /* de aantrekking tussen zijgroepen in de knoedel */
  const vast = S.knoedel >= 1 && (vouw || (S.zwak ?? 1) > .5);
  if (vast) for (const [a, b] of PAREN) { const p = P[ZIJ[a]], q = P[ZIJ[b]]; s += `<line data-brug="zijgroep" x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="${WARM}" stroke-width="${f1(3 + 2 * S.uitleg)}" stroke-dasharray="5 3"/>`; }
  ZIJ.forEach((j, i) => { s += `<circle data-zij="${i}" cx="${f1(P[j][0])}" cy="${f1(P[j][1])}" r="6.5" fill="${i % 2 ? R1 : R2}" stroke="${INKT}" stroke-width="1.4"/>`; });
  /* de legenda */
  s += `<circle cx="14" cy="208" r="6" fill="${R1}" stroke="${INKT}" stroke-width="1.3"/><text x="25" y="213" font-size="14" fill="${INKT}">zijgroep</text>`;
  if (strak > .95) s += `<line x1="96" y1="208" x2="120" y2="208" stroke="${H}" stroke-width="2.4" stroke-dasharray="3 3"/><text x="125" y="213" font-size="14" fill="${INKT}">hoofdketen</text>`;
  if (vast) s += `<line x1="216" y1="208" x2="240" y2="208" stroke="${WARM}" stroke-width="3" stroke-dasharray="5 3"/><text x="245" y="213" font-size="14" fill="${INKT}">tussen zijgroepen</text>`;
  if (!vouw && S.fase >= 1 && !vast) s += `<text x="352" y="213" font-size="14" text-anchor="end" fill="${INKT}">${S.warm > .5 ? 'warm' : 'weer koud'}</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function snoerAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const { soort } = maak(inst);
  window.UitlegHulp.animaties[naam] = { duur: 21000, fasen: FASEN, naam: soort === 'vouwen' ? 'Een losse draad krult als een telefoonsnoer en vouwt zich dan op tot een knoedel. Bolletjes zijn de zijgroepen.' : 'Een gevouwen eiwit gaat bij verwarmen open tot een losse draad. De draad breekt niet. Daarna raakt hij verward met andere ketens.', teken: t => beeld(t, inst) };
}
