/* Hulpteksten en korte animaties bij de scrollcompressor en het expansieventiel (issue #2276). Getest in bronnen/techniek-c1/model.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, OLIE, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HOUT, op, schijn, draai, pad, stroom, golf, veer, strooi, water, vlam, vink, kruis } from '../mechanismenlab/animatiedelen.js';

export const animaties = {
  'sc-tube': maak({
    duur: 14000, hoogte: 190, naam: 'Een tube met een dichte dop wordt van achteren opgerold. De lucht krijgt steeds minder ruimte.',
    teksten: ['In een dichte tube zit lucht.', 'Je rolt de tube van achteren op. De lucht schuift naar voren en krijgt minder ruimte.', 'Aan het eind is de ruimte klein en de druk hoog. Nu gaat de dop open.'],
    teken(p, k) {
      const x = op([40, 130, 206], k), u = (x - 40) / 166; let s = vlak(280, 74, 26, 32, op([1, 1, 0], k) > .5 ? VAK : '#fff', 3);
      s += pad([[x, 90 - 34 * (1 - u * .35)], [264, 56], [280, 76], [280, 104], [264, 124], [x, 90 + 34 * (1 - u * .35)]], INKT, 3, `rgb(${f1(214 + 20 * u)},${f1(236 - 60 * u)},${f1(247 - 120 * u)})`, true) + rond(x, 90, 14 + 14 * u, ZACHT, INKT, 3) + rond(x, 90, 6 + 8 * u, 'none', INKT, 2);
      for (let i = 0; i < 18; i++) { const [a, b] = strooi(i); s += rond(x + 26 + a * (246 - x), 70 + b * 40, 3.5, VAK, VAK, 0); }
      s += pijl(x - 34, 146, 48, 0, INKT, 5) + schijn(k(2), pijl(312, 90, 38, 0, HEET, 6));
      return s + tekst(180, 178, ['veel ruimte', 'minder ruimte', 'kleine ruimte, hoge druk'][Math.round(p)], { b: 1 });
    }
  }),
  'tx-pan': maak({
    duur: 16000, hoogte: 206, naam: 'Een pan met water op het vuur blijft 100 graden tot al het water weg is. Daarna stijgt de temperatuur.',
    teksten: ['Water kookt in een pan. De thermometer staat op 100 °C.', 'Er verdampt steeds meer water. Het blijft 100 °C.', 'Het laatste water is weg. Pas nu wordt het heter.'],
    teken(p, k) {
      const w = op([.8, .4, 0], k), T = klem((p - 1.6) / .4); let s = [0, 1, 2].map(i => vlam(96 + i * 34, 188, .9)).join('') + (w > .01 ? water(62, 146 - 76 * w, 136, 76 * w) : '') + pad([[58, 58], [58, 148], [202, 148], [202, 58]], INKT, 5);
      for (let i = 0; i < 7; i++) { const [a, b] = strooi(i), y = 60 - ((b + p * .9) % 1) * 44; s += w > .02 ? rond(70 + a * 120, y, 4, '#fff', VAK, 2) : ''; }
      return s + thermometer(272, 160, .45 + .4 * T, (100 + Math.round(30 * T)) + ' °C', 120);
    }
  }),
  'tx-wip': maak({
    duur: 16000, hoogte: 206, naam: 'Een weegschaal met links de voeler en rechts de verdamper en de veer. De zwaarste kant bepaalt de stand van de klep.',
    teksten: ['Links duwt de voeler, rechts duwen de verdamper en de veer. Ze zijn in evenwicht.', 'De leiding wordt warmer. De voeler duwt harder en de klep gaat verder open.', 'Er komt meer koudemiddel. De leiding koelt af en de voeler duwt weer minder hard.', 'Zo komt de klep vanzelf in een nieuwe stand tot rust.'],
    teken(p, k) {
      const h = op([0, -11, 8, 0], k), v = op([0, 9, 2, 3], k), a = h * Math.PI / 180, L = [180 - 110 * Math.cos(a), 104 - 110 * Math.sin(a)], R = [180 + 110 * Math.cos(a), 104 + 110 * Math.sin(a)];
      let s = pad([[180, 106], [158, 152], [202, 152]], INKT, 3, ZACHT, true) + lijn(...L, ...R, INKT, 7) + vlak(L[0] - 34, L[1] - 40 - v, 68, 36 + v, TWEE, 4) + tekst(L[0], L[1] - 16 - v / 2, 'voeler', { b: 1 });
      s += vlak(R[0] - 42, R[1] - 34, 84, 30, WATER, 4) + tekst(R[0], R[1] - 14, 'verdamper', { s: 14 }) + vlak(R[0] - 26, R[1] - 58, 52, 24, ZACHT, 4) + tekst(R[0], R[1] - 41, 'veer', { s: 14, b: 1 });
      return s + tekst(180, 188, ['in evenwicht', 'klep verder open', 'klep iets terug', 'weer in evenwicht'][Math.round(p)], { b: 1 });
    }
  })
};
registreer(animaties);

export const HULP = {
  'sc-spiralen': { geen: 'Het kleine rondje naast de tekening laat de beweging los van de spiraal zien.' },
  'sc-naar-binnen': { voorkennis: [{ naar: 'index.html', tekst: 'Warmtepomp en koelkast', waarom: 'Daar zie je eerst de hele kringloop van een warmtepomp.' }], snap: `<p>Hoe kan een ruimte opschuiven en tegelijk kleiner worden? Dat doe je zelf met een tube.</p>
      <div data-uh-anim="sc-tube"></div>
      <p>In de compressor duwt niemand op een tube. Daar schuift de plek waar de spiralen elkaar raken naar binnen.</p>` },
  'sc-midden': { geen: 'Volg één kamer in de tekening van buiten naar het midden.' },
  'sc-hele': { geen: 'De tekening benoemt alle onderdelen.' },
  'sc-verhouding': { meer: `<p>De spiralen maken het gas ongeveer 2 keer zo klein in volume. De druk stijgt daardoor ongeveer 2,2 keer. Dat komt doordat het gas ook warmer wordt.</p>
      <p class="uh-som">p(eind) = p(zuig) × 2,02<sup>1,13</sup> ≈ 2,2 × p(zuig)</p>
      <p>Een compressor voor lage buitentemperaturen krijgt langere spiralen. Dan is de ingebouwde verhouding groter.</p>` },
  'tx-smoren': { geen: 'Wat er bij het smoren gebeurt, staat uitgebreider bij Warmtepomp en koelkast.' },
  'tx-voeler': { snap: `<p>Waarom zegt de temperatuur iets over de hoeveelheid vloeistof? Kijk naar een pan met kokend water.</p>
      <div data-uh-anim="tx-pan"></div>
      <p>In de verdamper gaat het net zo, maar dan bij een veel lagere temperatuur. Zolang er vloeistof is, blijft de leiding koud.</p>` },
  'tx-membraan': { snap: `<p>Er duwen drie krachten op het membraan. Zie het als een weegschaal.</p>
      <div data-uh-anim="tx-wip"></div>
      <p>Draai je de veer strakker, dan wordt de rechterkant zwaarder. De voeler moet dan warmer worden voordat de klep opengaat.</p>` },
  'tx-regelen': { geen: 'De weegschaal bij de vorige stap laat ook het regelen zien.' },
  'tx-fout': { geen: 'Kies bij Toestand van de voeler beide fouten en vergelijk de tekeningen.' },
  vervolg: [
    { naar: '../installatietechnieklab/warmte-terugwinnen.html', tekst: 'Warmte terugwinnen', waarom: 'Daar hergebruik je warmte zonder compressor.' }
  ]
};
