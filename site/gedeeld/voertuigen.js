/* =====================================================================
   voertuigen.js – voertuigen en figuren van Oefenlab (akkoord JT, 5-11-2026)
   Eén set tekeningen voor de bewegings- en verkeerslabs: auto, scooter, fietser,
   hardloper, karretje op een luchtkussenbaan, bal, skateboarder, vrachtwagen,
   trekker en trein. Plus een paar dingen langs de weg (lantaarnpaal, boom, bord).

   Gebruik (ES-module):
     import {voertuigDefs, teken, wielHoek, omgeving} from '../gedeeld/voertuigen.js';

     svg.innerHTML = voertuigDefs() + teken('auto', {x:200, y:300, schaal:1, wiel:hoek});

   - (x, y) is het punt op de grond, midden onder het voertuig. Het voertuig rijdt naar rechts
     (richting:-1 spiegelt). schaal 1 = ongeveer 1 m per 45 px.
   - wiel: draaihoek van de wielen in radialen. Gebruik wielHoek(afstand_m, straal_m) zodat de
     wielen precies zo snel draaien als het voertuig rijdt. Spaken, velgen en profiel zijn zo
     getekend dat je het draaien goed ziet: zo zie je ook of een voertuig snel of langzaam rijdt.
   - fase: stand van benen en trappers (0 … 1, één pas of één omwenteling). Gebruik
     fase = afstand / paslengte.
   - remlicht:true laat de achterlichten oplichten; vaart:0…1 tekent fartlijnen achter het voertuig.
   - wielblur:0…1 maakt de spaken onscherp bij hoge snelheid (zo lijken snelle wielen niet stil te staan).
   - stroomlijn: fietser gebukt:true, auto dakkoffer:true, vrachtwagen spoiler:true.
   Alle tekeningen zijn gewone SVG-tekst: geen afbeeldingen van buiten, geen merknamen.
   ===================================================================== */

const INK = '#1d2433';
const f = n => (Math.round(n * 100) / 100).toString();
let BLUR = 0; // 0 … 1: bewegingsonscherpte van de wielen bij hoge snelheid (zie teken, optie wielblur)

/* ---------- verlopen: één keer per <svg> opnemen ---------- */
export function voertuigDefs() {
  return `<defs>
<linearGradient id="vt-lak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".45" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".22"/></linearGradient>
<linearGradient id="vt-glas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9f4fd"/><stop offset=".5" stop-color="#a9cbe8"/><stop offset="1" stop-color="#6f97bd"/></linearGradient>
<radialGradient id="vt-band" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#3a3f47"/><stop offset="1" stop-color="#16191e"/></radialGradient>
<radialGradient id="vt-velg" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#f4f7fb"/><stop offset="1" stop-color="#9aa6b6"/></radialGradient>
<radialGradient id="vt-bal" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".35" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".35"/></radialGradient>
<radialGradient id="vt-schaduw" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="vt-huid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8b48f"/><stop offset="1" stop-color="#c98d66"/></linearGradient>
<linearGradient id="vt-staal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f7"/><stop offset=".5" stop-color="#c3ccd8"/><stop offset="1" stop-color="#8d98a8"/></linearGradient>
</defs>`;
}

/* afstand in m → draaihoek (rad) van een wiel met straal r (m) */
export const wielHoek = (afstand, straal) => afstand / straal;

const schaduw = (b, h = 7) => `<ellipse cx="0" cy="1" rx="${f(b)}" ry="${h}" fill="url(#vt-schaduw)"/>`;

/* Een wiel dat je ziet draaien: band met profielblokjes, velg met spaken, een gekleurd ventieltje. */
function wiel(cx, cy, r, hoek, o = {}) {
  const sp = o.spaken || 5, band = o.band ?? Math.max(3, r * .28), velg = r - band;
  let s = `<g transform="translate(${f(cx)} ${f(cy)})">`;
  s += `<circle r="${f(r)}" fill="url(#vt-band)" stroke="${INK}" stroke-width="1.5"/>`;
  s += `<g transform="rotate(${f(hoek * 180 / Math.PI)})"${BLUR ? ` opacity="${f(1 - BLUR * .8)}"` : ''}>`;
  if (o.profiel !== false) { const n = Math.max(8, Math.round(r * .9)); for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n; s += `<line x1="${f(Math.cos(a) * (r - 1.5))}" y1="${f(Math.sin(a) * (r - 1.5))}" x2="${f(Math.cos(a) * (r - band * .55))}" y2="${f(Math.sin(a) * (r - band * .55))}" stroke="#5b616b" stroke-width="${f(Math.max(1, r * .06))}"/>`; } }
  if (o.dun) {
    s += `<circle r="${f(velg)}" fill="none" stroke="#c3ccd8" stroke-width="2"/>`;
    for (let k = 0; k < (o.spaken || 16); k++) { const a = k * 2 * Math.PI / (o.spaken || 16); s += `<line x1="0" y1="0" x2="${f(Math.cos(a) * velg)}" y2="${f(Math.sin(a) * velg)}" stroke="#9aa6b6" stroke-width=".8"/>`; }
    s += `<line x1="0" y1="0" x2="${f(velg)}" y2="0" stroke="#d1124e" stroke-width="2"/>`;
  } else {
    s += `<circle r="${f(velg)}" fill="url(#vt-velg)" stroke="${INK}" stroke-width="1"/>`;
    for (let k = 0; k < sp; k++) { const a = k * 2 * Math.PI / sp; s += `<path d="M${f(Math.cos(a - .18) * velg * .3)} ${f(Math.sin(a - .18) * velg * .3)} L${f(Math.cos(a - .1) * velg * .92)} ${f(Math.sin(a - .1) * velg * .92)} L${f(Math.cos(a + .1) * velg * .92)} ${f(Math.sin(a + .1) * velg * .92)} L${f(Math.cos(a + .18) * velg * .3)} ${f(Math.sin(a + .18) * velg * .3)} Z" fill="#7d8899"/>`; }
    s += `<circle cx="${f(velg * .72)}" cy="0" r="${f(Math.max(1.4, r * .07))}" fill="#d1124e"/>`;
  }
  s += `</g>`;
  if (BLUR) s += `<circle r="${f(r - band * .4)}" fill="none" stroke="#7d8899" stroke-width="${f(band * .8)}" opacity="${f(BLUR * .5)}"/><circle r="${f(velg * .85)}" fill="#c3ccd8" opacity="${f(BLUR * .55)}"/>`;
  s += `<circle r="${f(Math.max(2, r * .16))}" fill="#5b616b" stroke="${INK}" stroke-width="1"/></g>`;
  return s;
}

/* fartlijnen achter een voertuig (vaart 0…1) */
function fart(achter, hoogte, vaart) {
  if (!vaart) return '';
  let s = '';
  [[.25, 1], [.5, .7], [.75, .9]].forEach(([h, l], i) => {
    const y = -hoogte * h, len = 18 + 70 * vaart * l;
    s += `<line x1="${f(achter - 8)}" y1="${f(y)}" x2="${f(achter - 8 - len)}" y2="${f(y)}" stroke="#8aa0b8" stroke-width="${2.5 - i * .5}" stroke-linecap="round" opacity="${f(.25 + .5 * vaart)}"/>`;
  });
  return s;
}

/* ---------- de tekeningen ---------- */
const TEKEN = {
  auto(o) {
    const k = o.kleur || '#c2410c', w = o.wiel || 0;
    return schaduw(92) + fart(-92, 60, o.vaart) +
      `<path d="M-90 -22 Q-92 -40 -80 -44 L-58 -48 Q-40 -76 -8 -78 L30 -78 Q50 -76 66 -52 L84 -46 Q94 -42 92 -24 L90 -14 H-88 Z" fill="${k}" stroke="${INK}" stroke-width="2.2"/>` +
      `<path d="M-90 -22 Q-92 -40 -80 -44 L-58 -48 Q-40 -76 -8 -78 L30 -78 Q50 -76 66 -52 L84 -46 Q94 -42 92 -24 L90 -14 H-88 Z" fill="url(#vt-lak)"/>` +
      `<path d="M-50 -50 Q-36 -71 -10 -72 L-4 -72 L-4 -50 Z" fill="url(#vt-glas)" stroke="${INK}" stroke-width="1.6"/><path d="M2 -72 L28 -72 Q44 -70 56 -52 L2 -50 Z" fill="url(#vt-glas)" stroke="${INK}" stroke-width="1.6"/>` +
      `<path d="M-40 -56 L-24 -68" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>` +
      `<path d="M-2 -48 V-16 M-52 -46 Q-54 -30 -50 -16" stroke="${INK}" stroke-width="1.2" fill="none" opacity=".7"/><rect x="8" y="-42" width="12" height="3" rx="1.5" fill="${INK}" opacity=".6"/><rect x="-40" y="-42" width="12" height="3" rx="1.5" fill="${INK}" opacity=".6"/>` +
      `<path d="M80 -40 Q90 -38 91 -30 L82 -30 Z" fill="#fff6c8" stroke="${INK}" stroke-width="1.2"/>` +
      `<rect x="-92" y="-40" width="7" height="11" rx="2" fill="${o.remlicht ? '#ff2a1a' : '#9c1c18'}" stroke="${INK}" stroke-width="1"/>` + (o.remlicht ? `<circle cx="-96" cy="-34" r="11" fill="#ff3b2a" opacity=".35"/>` : '') +
      `<rect x="-92" y="-20" width="184" height="8" rx="3" fill="#3a3f47"/>` +
      wiel(-56, -15, 16, w) + wiel(58, -15, 16, w) +
      (o.dakkoffer ? `<path d="M-38 -79 L-34 -92 Q-30 -98 -18 -98 H24 Q34 -98 36 -88 L38 -79 Z" fill="#2b2e33" stroke="${INK}" stroke-width="1.8"/><path d="M-30 -92 H30" stroke="#5b616b" stroke-width="2"/>` : '');
  },
  vrachtwagen(o) {
    const k = o.kleur || '#1d4fd8', w = o.wiel || 0;
    return schaduw(150) + fart(-150, 110, o.vaart) +
      `<rect x="-150" y="-118" width="200" height="96" rx="4" fill="#eef1f5" stroke="${INK}" stroke-width="2.2"/><path d="M-150 -118 H50 V-110 H-150 Z" fill="${INK}" opacity=".08"/>` +
      `<path d="M-140 -40 H40" stroke="#c3ccd8" stroke-width="2"/><path d="M60 -22 V-96 Q60 -104 70 -104 L112 -104 Q130 -102 140 -70 L148 -54 Q152 -46 150 -22 Z" fill="${k}" stroke="${INK}" stroke-width="2.2"/><path d="M60 -22 V-96 Q60 -104 70 -104 L112 -104 Q130 -102 140 -70 L148 -54 Q152 -46 150 -22 Z" fill="url(#vt-lak)"/>` +
      `<path d="M96 -96 L114 -96 Q126 -94 134 -70 L96 -70 Z" fill="url(#vt-glas)" stroke="${INK}" stroke-width="1.6"/><rect x="142" y="-48" width="8" height="10" rx="2" fill="#fff6c8" stroke="${INK}"/>` +
      `<rect x="-152" y="-40" width="6" height="12" rx="2" fill="${o.remlicht ? '#ff2a1a' : '#9c1c18'}" stroke="${INK}"/>` +
      `<rect x="-150" y="-26" width="300" height="8" rx="3" fill="#3a3f47"/>` +
      wiel(-118, -16, 17, w) + wiel(-82, -16, 17, w) + wiel(110, -16, 17, w) +
      (o.spoiler ? `<path d="M100 -103 Q86 -124 52 -122 L52 -116 Q80 -116 92 -103 Z" fill="${k}" stroke="${INK}" stroke-width="1.8"/><path d="M100 -103 Q86 -124 52 -122 L52 -116 Q80 -116 92 -103 Z" fill="url(#vt-lak)"/>` : '');
  },
  trekker(o) {
    const w = o.wiel || 0;
    return schaduw(70) + fart(-70, 120, o.vaart) +
      `<path d="M-30 -60 H64 Q72 -60 72 -52 V-30 H-30 Z" fill="#3c8d40" stroke="${INK}" stroke-width="2.2"/><path d="M-30 -60 H64 Q72 -60 72 -52 V-30 H-30 Z" fill="url(#vt-lak)"/>` +
      `<path d="M-46 -60 V-126 H4 L8 -60" fill="url(#vt-glas)" stroke="${INK}" stroke-width="2"/><rect x="-50" y="-132" width="62" height="8" rx="3" fill="#2c6b30" stroke="${INK}"/><line x1="44" y1="-60" x2="44" y2="-92" stroke="#3a3f47" stroke-width="5"/>` +
      `<path d="M-74 -54 A50 50 0 0 1 4 -54" fill="none" stroke="#2c6b30" stroke-width="8"/>` +
      wiel(-34, -42, 42, w, {spaken: 6, band: 13}) + wiel(54, -22, 22, w, {spaken: 5, band: 7});
  },
  trein(o) {
    const k = o.kleur || '#1d4fd8', w = o.wiel || 0;
    let s = schaduw(200) + fart(-200, 120, o.vaart) +
      `<path d="M-200 -24 V-118 Q-200 -126 -192 -126 H150 Q196 -120 206 -60 L208 -24 Z" fill="#eef1f5" stroke="${INK}" stroke-width="2.2"/>` +
      `<path d="M-200 -60 H206" stroke="${k}" stroke-width="12"/><path d="M150 -126 Q196 -120 206 -60 L170 -60 Q164 -100 150 -112 Z" fill="url(#vt-glas)" stroke="${INK}" stroke-width="1.6"/>`;
    for (let x = -186; x < 130; x += 46) s += `<rect x="${x}" y="-110" width="34" height="34" rx="5" fill="url(#vt-glas)" stroke="${INK}" stroke-width="1.4"/>`;
    s += `<rect x="198" y="-48" width="8" height="10" rx="2" fill="#fff6c8" stroke="${INK}"/><rect x="-200" y="-30" width="408" height="8" fill="#3a3f47"/>`;
    [-160, -120, 110, 150].forEach(x => s += wiel(x, -13, 13, w, {spaken: 6, band: 3, profiel: false}));
    return s;
  },
  scooter(o) {
    const k = o.kleur || '#0f766e', w = o.wiel || 0;
    return schaduw(52) + fart(-52, 100, o.vaart) +
      `<path d="M-46 -26 Q-50 -48 -30 -52 L8 -52 L18 -30 L34 -30 L40 -84 L50 -86 L48 -26 Z" fill="${k}" stroke="${INK}" stroke-width="2"/><path d="M-46 -26 Q-50 -48 -30 -52 L8 -52 L18 -30 L34 -30 L40 -84 L50 -86 L48 -26 Z" fill="url(#vt-lak)"/>` +
      `<path d="M-34 -56 Q-14 -64 6 -56 L4 -52 H-32 Z" fill="#2b2e33" stroke="${INK}" stroke-width="1.5"/>` +
      `<line x1="44" y1="-86" x2="38" y2="-100" stroke="${INK}" stroke-width="3"/><path d="M30 -102 H46" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M48 -78 l6 4 v6 l-6 2 Z" fill="#fff6c8" stroke="${INK}"/>` +
      /* rijder: zit op het zadel, voeten op de treeplank, handen aan het stuur */
      `<path d="M-12 -60 L14 -62 L18 -34 L30 -32" stroke="#2f3a4f" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="32" cy="-32" rx="9" ry="4" fill="${INK}"/>` +
      `<path d="M-18 -58 Q-22 -88 -8 -102 L6 -98 Q8 -78 0 -58 Z" fill="#c2410c" stroke="${INK}" stroke-width="1.8"/>` +
      `<path d="M-2 -94 L22 -90 L36 -100" stroke="url(#vt-huid)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` +
      `<circle cx="-2" cy="-114" r="14" fill="#f2f5f9" stroke="${INK}" stroke-width="2"/><path d="M0 -118 Q12 -120 13 -110 L2 -108 Z" fill="#2b2e33"/>` +
      wiel(-34, -12, 12, w, {spaken: 5, band: 4}) + wiel(42, -12, 12, w, {spaken: 5, band: 4});
  },
  fietser(o) {
    const k = o.kleur || '#1d4fd8', w = o.wiel || 0, fase = o.fase || 0, r = 26;
    const A = {x: -38, y: -r}, B = {x: 40, y: -r}, T = {x: 0, y: -r}; // achteras, voor-as, trapas
    const zadel = {x: -10, y: -76}, stuur = {x: 30, y: -84}, heup = {x: -12, y: -84};
    const pa = fase * 2 * Math.PI, pl = 12;
    const ped = [0, Math.PI].map(d => ({x: T.x + Math.cos(pa + d) * pl, y: T.y + Math.sin(pa + d) * pl}));
    const been = (p, achter) => { // eenvoudige knie: heup → knie → voet, dij 34, onderbeen 34
      const dx = p.x - heup.x, dy = p.y - heup.y, d = Math.min(67, Math.hypot(dx, dy)), a = Math.atan2(dy, dx), h = Math.acos(d / 68);
      const kn = {x: heup.x + Math.cos(a - h) * 34, y: heup.y + Math.sin(a - h) * 34};
      const kl = achter ? '#22304a' : '#2f3a4f';
      return `<path d="M${f(heup.x)} ${f(heup.y)} L${f(kn.x)} ${f(kn.y)} L${f(p.x)} ${f(p.y)}" stroke="${kl}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="${f(p.x + 3)}" cy="${f(p.y)}" rx="7" ry="3.5" fill="${INK}"/>`;
    };
    let s = schaduw(70) + fart(-70, 120, o.vaart);
    s += been(ped[1], true);
    s += wiel(A.x, A.y, r, w, {dun: true, spaken: 16, band: 3.5}) + wiel(B.x, B.y, r, w, {dun: true, spaken: 16, band: 3.5});
    s += `<path d="M${A.x} ${A.y} L${T.x} ${T.y} L${zadel.x} ${zadel.y + 6} Z M${T.x} ${T.y} L${stuur.x - 4} ${stuur.y + 12} L${zadel.x} ${zadel.y + 6} M${stuur.x - 4} ${stuur.y + 12} L${B.x} ${B.y}" stroke="${k}" stroke-width="5" fill="none" stroke-linejoin="round"/>`;
    s += `<path d="M${zadel.x - 10} ${zadel.y + 2} H${zadel.x + 8}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${stuur.x - 4} ${stuur.y + 4} L${stuur.x + 6} ${stuur.y} Q${stuur.x + 14} ${stuur.y + 2} ${stuur.x + 10} ${stuur.y + 10}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    s += `<circle cx="${T.x}" cy="${T.y}" r="6" fill="#c3ccd8" stroke="${INK}" stroke-width="1.5"/>` + ped.map(p => `<line x1="${T.x}" y1="${T.y}" x2="${f(p.x)}" y2="${f(p.y)}" stroke="${INK}" stroke-width="3"/>`).join('');
    /* rechtop of gebukt (gestroomlijnd): de romp kantelt naar voren */
    const sch = o.gebukt ? {x: stuur.x + 2, y: stuur.y - 14} : {x: stuur.x - 8, y: stuur.y - 30}, ho = o.gebukt ? {x: stuur.x + 14, y: stuur.y - 24} : {x: stuur.x - 2, y: stuur.y - 44};
    s += `<path d="M${heup.x} ${heup.y} Q${heup.x + (o.gebukt ? 20 : 14)} ${heup.y - (o.gebukt ? 22 : 30)} ${sch.x} ${sch.y}" stroke="#d1124e" stroke-width="16" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M${sch.x - 4} ${sch.y} L${stuur.x + 6} ${stuur.y - 4}" stroke="url(#vt-huid)" stroke-width="6" stroke-linecap="round"/>`;
    s += `<circle cx="${ho.x}" cy="${ho.y}" r="10" fill="url(#vt-huid)" stroke="${INK}" stroke-width="1.5"/><path d="M${ho.x - 12} ${ho.y - 2} Q${ho.x - 2} ${ho.y - 18} ${ho.x + 12} ${ho.y - 4} Z" fill="#f2c230" stroke="${INK}" stroke-width="1.5"/>`;
    s += been(ped[0], false);
    return s;
  },
  hardloper(o) {
    const k = o.kleur || '#d1124e', st = Math.max(0, Math.min(1, o.start || 0));
    if (st >= .98) { // "klaar … af": in de startblokken, handen op de grond, heupen omhoog
      return schaduw(34, 5) +
        `<path d="M-34 0 L-22 -14 L-14 0 Z M-12 0 L-2 -12 L4 0 Z" fill="#7d8899" stroke="${INK}" stroke-width="1.2"/>` +
        `<path d="M-6 -44 L-22 -22 L-24 -10" stroke="#b88566" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-30 -9 l10 2" stroke="#3a3f47" stroke-width="6" stroke-linecap="round"/>` +
        `<path d="M24 -46 L28 -22 L30 0" stroke="#b88566" stroke-width="6" stroke-linecap="round" fill="none"/>` +
        `<path d="M-12 -40 L22 -50 L28 -40 L-6 -32 Z" fill="${k}" stroke="${INK}" stroke-width="1.6"/><path d="M-14 -46 h14 v12 h-14 Z" fill="#22304a"/>` +
        `<circle cx="38" cy="-52" r="10" fill="url(#vt-huid)" stroke="${INK}" stroke-width="1.5"/><path d="M30 -58 Q38 -66 47 -56" fill="#3a2a20"/>` +
        `<path d="M-6 -44 L4 -24 L-4 -12" stroke="url(#vt-huid)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-8 -11 l11 2" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
        `<path d="M24 -46 L32 -22 L34 0" stroke="url(#vt-huid)" stroke-width="6" stroke-linecap="round" fill="none"/>`;
    }
    return `<g transform="rotate(${f(st * 36)})">` + TEKEN.loper(o) + '</g>';
  },
  loper(o) {
    const fase = (o.fase || 0) * 2 * Math.PI, k = o.kleur || '#d1124e';
    const heup = {x: 0, y: -62 - Math.abs(Math.sin(fase)) * 4}, schouder = {x: 6, y: heup.y - 42};
    const been = (d, achter) => {
      const a = Math.sin(fase + d) * .75, kn = {x: heup.x + Math.sin(a) * 30, y: heup.y + Math.cos(a) * 30};
      const b = a - (Math.cos(fase + d) > 0 ? 1.3 : .25), vo = {x: kn.x + Math.sin(b) * 30, y: kn.y + Math.cos(b) * 30};
      return `<path d="M${f(heup.x)} ${f(heup.y)} L${f(kn.x)} ${f(kn.y)} L${f(vo.x)} ${f(vo.y)}" stroke="${achter ? '#b88566' : 'url(#vt-huid)'}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${f(vo.x - 4)} ${f(vo.y)} l14 1" stroke="${achter ? '#3a3f47' : INK}" stroke-width="6" stroke-linecap="round"/>`;
    };
    const arm = (d, achter) => {
      const a = -Math.sin(fase + d) * .9, el = {x: schouder.x + Math.sin(a) * 20, y: schouder.y + Math.cos(a) * 20}, ha = {x: el.x + Math.sin(a + 1.4) * 18, y: el.y + Math.cos(a + 1.4) * 18 * -.2 - 6};
      return `<path d="M${f(schouder.x)} ${f(schouder.y)} L${f(el.x)} ${f(el.y)} L${f(ha.x)} ${f(ha.y)}" stroke="${achter ? '#b88566' : 'url(#vt-huid)'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    };
    const gr = Math.max(0, heup.y + 62) ;
    return schaduw(26, 5) + fart(-26, 120, o.vaart) + been(Math.PI, true) + arm(0, true) +
      `<path d="M${f(heup.x - 8)} ${f(heup.y + 4)} L${f(schouder.x - 7)} ${f(schouder.y)} L${f(schouder.x + 9)} ${f(schouder.y)} L${f(heup.x + 9)} ${f(heup.y + 4)} Z" fill="${k}" stroke="${INK}" stroke-width="1.6"/>` +
      `<path d="M${f(heup.x - 9)} ${f(heup.y - 2)} h19 v10 h-19 Z" fill="#22304a"/>` +
      `<circle cx="${f(schouder.x + 6)}" cy="${f(schouder.y - 14)}" r="10" fill="url(#vt-huid)" stroke="${INK}" stroke-width="1.5"/><path d="M${f(schouder.x - 4)} ${f(schouder.y - 18)} Q${f(schouder.x + 4)} ${f(schouder.y - 30)} ${f(schouder.x + 16)} ${f(schouder.y - 18)}" fill="#3a2a20"/>` +
      been(0, false) + arm(Math.PI, false) + (gr ? '' : '');
  },
  karretje(o) {
    const k = o.kleur || '#c2410c';
    return `<path d="M-40 -2 L-30 -30 H30 L40 -2 Z" fill="${k}" stroke="${INK}" stroke-width="2"/><path d="M-40 -2 L-30 -30 H30 L40 -2 Z" fill="url(#vt-lak)"/>` +
      `<rect x="-34" y="-8" width="68" height="6" fill="#ffffff" opacity=".35"/><line x1="0" y1="-30" x2="0" y2="-62" stroke="${INK}" stroke-width="2"/><path d="M0 -62 L24 -56 L0 -50 Z" fill="#f2c230" stroke="${INK}" stroke-width="1.5"/>` +
      `<line x1="0" y1="-2" x2="0" y2="6" stroke="#d1124e" stroke-width="3"/>`;
  },
  bal(o) {
    const r = o.straal || 16, k = o.kleur || '#e8582a', a = (o.wiel || 0) * 180 / Math.PI;
    return `<g transform="translate(0 ${-r})"><circle r="${r}" fill="${k}" stroke="${INK}" stroke-width="2"/><g transform="rotate(${f(a)})"><path d="M${-r} 0 Q0 ${-r * .5} ${r} 0 M0 ${-r} Q${r * .5} 0 0 ${r}" stroke="${INK}" stroke-width="1.6" fill="none" opacity=".75"/></g><circle r="${r}" fill="url(#vt-bal)"/></g>`;
  },
  skateboarder(o) {
    /* door de knieën gezakt, armen uit voor evenwicht; plank met kicktails, trucks en wieltjes */
    const w = o.wiel || 0, k = o.kleur || '#6d28d9';
    let s = schaduw(36, 5) + fart(-40, 110, o.vaart);
    s += `<path d="M-22 -9 h10 l-3 -5 h-4 Z M12 -9 h10 l-3 -5 h-4 Z" fill="#9aa6b6" stroke="${INK}" stroke-width="1"/>`;
    s += wiel(-17, -6, 6, w, {spaken: 3, band: 2, profiel: false}) + wiel(17, -6, 6, w, {spaken: 3, band: 2, profiel: false});
    s += `<path d="M-46 -24 Q-44 -15 -34 -15 H34 Q44 -15 46 -24 Q42 -19 34 -19 H-34 Q-42 -19 -46 -24 Z" fill="#c6a06a" stroke="${INK}" stroke-width="1.8"/><path d="M-34 -18 H34" stroke="#1d2433" stroke-width="1.6" opacity=".55"/>`;
    const been = (hx, kx, ky, ax, achter) => `<path d="M${hx} -62 L${kx} ${ky} L${ax} -24" stroke="${achter ? '#22304a' : '#2f3a4f'}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    s += been(-2, -20, -42, -18, true) + `<path d="M-28 -21 Q-28 -27 -20 -27 H-10 Q-6 -27 -6 -21 Z" fill="#3a3f47" stroke="${INK}" stroke-width="1"/>`;
    s += `<path d="M2 -94 L-14 -82 L-30 -90" stroke="#b88566" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    s += `<path d="M-8 -60 Q-12 -82 -2 -100 Q8 -104 16 -98 Q20 -80 10 -60 Z" fill="${k}" stroke="${INK}" stroke-width="1.6"/><path d="M-8 -60 Q-12 -82 -2 -100 Q8 -104 16 -98 Q20 -80 10 -60 Z" fill="url(#vt-lak)" opacity=".6"/>`;
    s += been(4, 20, -44, 16, false) + `<path d="M8 -21 Q8 -27 16 -27 H26 Q30 -27 30 -21 Z" fill="#1d2433" stroke="${INK}" stroke-width="1"/>`;
    s += `<path d="M10 -94 L26 -84 L42 -92" stroke="url(#vt-huid)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    s += `<circle cx="10" cy="-114" r="11" fill="url(#vt-huid)" stroke="${INK}" stroke-width="1.5"/><path d="M-2 -114 Q-2 -130 11 -130 Q24 -130 23 -116 Q12 -120 -2 -114 Z" fill="#1d4fd8" stroke="${INK}" stroke-width="1.5"/><path d="M0 -114 L4 -104" stroke="${INK}" stroke-width="1.2"/><circle cx="16" cy="-112" r="1.6" fill="${INK}"/>`;
    return s;
  }
};

/* teken(naam, opties) → SVG-groep */
export function teken(naam, o = {}) {
  const fn = TEKEN[naam]; if (!fn) throw Error('Onbekend voertuig: ' + naam);
  const s = o.schaal ?? 1, r = o.richting ?? 1, rot = o.draai ? ` rotate(${f(o.draai)})` : '';
  BLUR = Math.max(0, Math.min(1, o.wielblur || 0));
  return `<g class="voertuig ${naam}" transform="translate(${f(o.x || 0)} ${f(o.y || 0)})${rot} scale(${f(s * r)} ${f(s)})">${fn(o)}</g>`;
}

/* straal van de wielen in meters (voor wielHoek), en ongeveer de lengte in meters bij schaal 1 */
export const MATEN = {
  auto: {wiel: .32, lengte: 4.1}, vrachtwagen: {wiel: .5, lengte: 12}, trekker: {wiel: .8, lengte: 4},
  trein: {wiel: .45, lengte: 25}, scooter: {wiel: .25, lengte: 1.8}, fietser: {wiel: .34, lengte: 1.8},
  hardloper: {pas: 2.2, lengte: .6}, karretje: {lengte: .25}, bal: {wiel: .11}, skateboarder: {wiel: .03, lengte: .8}
};

/* ---------- langs de weg: helpen om snelheid te zien ---------- */
export const omgeving = {
  lantaarnpaal: (x, y, h = 150) => `<g transform="translate(${f(x)} ${f(y)})"><rect x="-3" y="${-h}" width="6" height="${h}" fill="#7d8899" stroke="${INK}" stroke-width="1"/><path d="M0 ${-h} q0 -14 22 -14 h6" stroke="#7d8899" stroke-width="5" fill="none"/><path d="M22 ${-h - 18} h18 l-3 8 h-12 Z" fill="#f2f5f9" stroke="${INK}"/></g>`,
  boom: (x, y, h = 120) => `<g transform="translate(${f(x)} ${f(y)})"><rect x="-5" y="${-h * .45}" width="10" height="${h * .45}" fill="#7a5a3a"/><circle cx="0" cy="${-h * .62}" r="${h * .26}" fill="#3c8d40"/><circle cx="${-h * .16}" cy="${-h * .5}" r="${h * .2}" fill="#2f7a34"/><circle cx="${h * .16}" cy="${-h * .52}" r="${h * .19}" fill="#4a9e4e"/></g>`,
  paaltje: (x, y, nr) => `<g transform="translate(${f(x)} ${f(y)})"><rect x="-4" y="-34" width="8" height="34" fill="#f2f5f9" stroke="${INK}"/><rect x="-4" y="-30" width="8" height="5" fill="#d1124e"/>${nr != null ? `<text x="0" y="-40" text-anchor="middle" style="font-size:11px;font-weight:700;fill:${INK}">${nr}</text>` : ''}</g>`,
  bord: (x, y, tekst) => `<g transform="translate(${f(x)} ${f(y)})"><rect x="-2" y="-90" width="4" height="90" fill="#7d8899"/><circle cx="0" cy="-104" r="17" fill="#fff" stroke="#d1124e" stroke-width="5"/><text x="0" y="-99" text-anchor="middle" style="font-size:14px;font-weight:700;fill:${INK}">${tekst}</text></g>`
};
