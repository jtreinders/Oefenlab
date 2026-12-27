/* De omweg via zeeniveau — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   Twee dorpen op een verschillende hoogte. Eén pijl direct en twee pijlen via zeeniveau: je eindigt even hoog. Daarna worden de
   dorpen de stoffen en zeeniveau de elementen. De pijl "vormen" van de beginstoffen wijst omhoog; voor de route moet hij omlaag:
   hij klapt om, en het teken dus ook.

   Gebruik, in uitleghulp.js van dit lab:
     import { omwegAnimatie } from './omweg.js';
     omwegAnimatie('omweg');
   Een variant is een instelling: omwegAnimatie('andere-dorpen', { begin: 400, eind: 150 });
   De hoogteverschillen worden nergens ingevuld: ze volgen uit de twee hoogten.
   Geen DOM. Getest met: node --test bronnen/tests/energie-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', BRUIN = '#8a5a00', ZEE = '#8cc4ec';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 5;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));
/** De hoogte van de twee dorpen in meter. Zeeniveau is 0. */
export const STANDAARD = { begin: 300, eind: 100 };
const maak = inst => ({ ...STANDAARD, ...inst });
/** Het rekenmodel: de directe weg, en de omweg in twee stukken. Omlaag is negatief. */
export function routes(inst) {
  const m = maak(inst), omweg = [0 - m.begin, m.eind - 0];
  return { direct: m.eind - m.begin, omweg, viaZee: omweg[0] + omweg[1] };
}
/** Wat er op tijdstip t te zien is. */
export function toestand(t) {
  const u = naar(t, 2);
  return { fase: faseVan(t), direct: naar(t, 1), omlaag: glad(deel(u, 0, .4)), oversteek: glad(deel(u, .4, .6)), omhoog: glad(deel(u, .6, 1)), stoffen: naar(t, 3), klap: naar(t, 4) };
}
const m = x => `${Math.abs(x)} m`;
/** De vijf vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const h = maak(inst), R = routes(inst);
  if (!(h.begin > h.eind && h.eind > 0)) throw new Error('omweg: het eerste dorp ligt het hoogst en beide liggen boven zeeniveau');
  return [
    `Twee dorpen. Het ene ligt op ${m(h.begin)}, het andere op ${m(h.eind)}. Onderaan ligt zeeniveau.`,
    `Je loopt direct van het hoge dorp naar het lage. Je eindigt ${m(R.direct)} lager.`,
    `Nu de omweg via zeeniveau: eerst ${m(R.omweg[0])} omlaag, dan ${m(R.omweg[1])} omhoog. Samen is dat weer ${m(R.viaZee)} lager.`,
    'Bij een reactie zijn de elementen het zeeniveau. De vormingswarmte Ef is de weg van de elementen naar de stof: hier omhoog.',
    'De route gaat van de beginstoffen naar de elementen. Dat is vormen in de omgekeerde richting: de pijl klapt om en het teken ook. Dat geeft −Ef. Daarna +Ef van de producten.'
  ];
}

const Y0 = 214, YTOP = 62, XA = [26, 150], XB = [210, 334];
const pijl = (x1, y1, x2, y2, kleur, dik = 4, streep = '') => { const h = Math.atan2(y2 - y1, x2 - x1), k = 9; return Math.hypot(x2 - x1, y2 - y1) < 3 ? '' : `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"${streep} fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round"/><path d="M${f1(x2 - k * Math.cos(h - .5))} ${f1(y2 - k * Math.sin(h - .5))}L${f1(x2)} ${f1(y2)}L${f1(x2 - k * Math.cos(h + .5))} ${f1(y2 - k * Math.sin(h + .5))}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const huis = (x, y) => `<path d="M${x - 9} ${y}v-11l9 -8l9 8v11z" fill="#fff" stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round"/>`;
const wissel = (x, y, oud, nieuw, u, anker = 'middle') => (u < 1 ? `<text x="${x}" y="${y}" font-size="15" text-anchor="${anker}" fill="${INKT}" opacity="${f1(1 - u)}">${oud}</text>` : '') + (u > 0 ? `<text x="${x}" y="${y}" font-size="15" font-weight="700" text-anchor="${anker}" fill="${INKT}" opacity="${f1(u)}">${nieuw}</text>` : '');
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const h = maak(inst), R = routes(inst), S = toestand(t), y = hoogte => Y0 - (Y0 - YTOP) * hoogte / h.begin, ya = y(h.begin), yb = y(h.eind);
  let s = `<svg viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de drie niveaus */
  s += `<rect x="16" y="${Y0}" width="328" height="12" fill="${ZEE}"/><line x1="16" y1="${Y0}" x2="344" y2="${Y0}" stroke="${INKT}" stroke-width="2.5"/>`;
  s += `<line x1="${XA[0]}" y1="${f1(ya)}" x2="${XA[1]}" y2="${f1(ya)}" stroke="${INKT}" stroke-width="3.5"/><line x1="${XB[0]}" y1="${f1(yb)}" x2="${XB[1]}" y2="${f1(yb)}" stroke="${INKT}" stroke-width="3.5"/>`;
  if (S.stoffen < 1) s += `<g opacity="${f1(1 - S.stoffen)}">${huis(48, ya - 2)}${huis(72, ya - 2)}${huis(296, yb - 2)}${huis(320, yb - 2)}</g>`;
  s += wissel(88, f1(ya - 30), `dorp op ${m(h.begin)}`, 'beginstoffen', S.stoffen) + wissel(272, f1(yb - 30), `dorp op ${m(h.eind)}`, 'producten', S.stoffen) + wissel(180, Y0 + 30, 'zeeniveau: 0 m', 'elementen: Ef = 0', S.stoffen);
  /* de directe weg */
  if (S.direct > 0) {
    const x1 = XA[1] + 4, x2 = XB[0] - 4;
    s += `<g data-route="direct">${pijl(x1, ya, x1 + (x2 - x1) * S.direct, ya + (yb - ya) * S.direct, VAK, 4, ' stroke-dasharray="7 6"')}</g>`;
    if (S.direct >= 1) s += `<text data-getal="direct" x="${(x1 + x2) / 2 + 12}" y="${f1((ya + yb) / 2 - 12)}" font-size="16" font-weight="700" fill="${VAK}">${wissel0(S.stoffen, `−${Math.abs(R.direct)}`, 'ΔE')}</text>`;
  }
  /* de omweg: omlaag naar zeeniveau, oversteken, omhoog. De pijl omlaag is eerst de pijl "vormen" (omhoog) en klapt dan om. */
  const xo = 88, xh = 272;
  if (S.omlaag > 0) {
    const omhoog = S.stoffen >= 1 && S.klap < 1;      // in beeld 4 staat de pijl nog in de richting van vormen
    if (S.stoffen >= 1) {
      const hoek = Math.PI * S.klap, my = (ya + Y0) / 2, half = (Y0 - ya) / 2 - 3, dx = half * Math.sin(hoek) * .55, dy = half * Math.cos(hoek);
      s += `<g data-route="vormen" data-richting="${S.klap >= 1 ? 'omlaag' : 'omhoog'}">${pijl(xo - dx, my + dy, xo + dx, my - dy, BRUIN)}</g>`;
      s += `<text data-getal="begin" x="${xo + 12}" y="${f1(my + 5)}" font-size="16" font-weight="700" fill="${BRUIN}">${omhoog ? 'Ef' : '−Ef'}</text>`;
    } else {
      s += `<g data-route="omlaag">${pijl(xo, ya + 3, xo, ya + 3 + (Y0 - ya - 6) * S.omlaag, BRUIN)}</g>`;
      if (S.omlaag >= 1) s += `<text data-getal="omlaag" x="${xo + 12}" y="${f1((ya + Y0) / 2 + 5)}" font-size="16" font-weight="700" fill="${BRUIN}" opacity="${f1(1 - S.stoffen)}">−${Math.abs(R.omweg[0])}</text>`;
    }
  }
  if (S.oversteek > 0) s += `<line x1="${xo}" y1="${Y0 - 5}" x2="${f1(xo + (xh - xo) * S.oversteek)}" y2="${Y0 - 5}" stroke="${BRUIN}" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>`;
  if (S.omhoog > 0) {
    s += `<g data-route="omhoog">${pijl(xh, Y0 - 3, xh, Y0 - 3 - (Y0 - yb - 6) * S.omhoog, BRUIN)}</g>`;
    if (S.omhoog >= 1) s += `<text data-getal="omhoog" x="${xh + 12}" y="${f1((yb + Y0) / 2 + 5)}" font-size="16" font-weight="700" fill="${BRUIN}">${wissel0(S.stoffen, `+${R.omweg[1]}`, '+Ef')}</text>`;
  }
  /* de som onderaan */
  if (S.fase === 2 && S.omhoog >= 1) s += `<text data-som x="180" y="262" font-size="16" text-anchor="middle" fill="${INKT}">−${Math.abs(R.omweg[0])} + ${R.omweg[1]} = <tspan font-weight="700">−${Math.abs(R.viaZee)}</tspan></text>`;
  if (S.klap >= 1) s += `<text data-som x="180" y="262" font-size="16" text-anchor="middle" fill="${INKT}">ΔE = Ef producten − Ef beginstoffen</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/* een getal dat een symbool wordt zodra de dorpen stoffen zijn */
function wissel0(u, getal, symbool) { return u >= .5 ? symbool : getal; }
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function omwegAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 32000, fasen: FASEN, naam: 'Twee dorpen op verschillende hoogte. De directe weg en de omweg via zeeniveau geven hetzelfde hoogteverschil. Daarna worden de dorpen stoffen en zeeniveau de elementen.', teken: t => beeld(t, inst) };
}
