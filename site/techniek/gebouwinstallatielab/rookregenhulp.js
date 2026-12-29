/* Hulpteksten en korte animaties bij rook en regenwater (issues #2276 en #2759). Getest in bronnen/tests/techniek-extra-proeven.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, komma, tekst, lijn, vlak, rond, pijl, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, HEET, KOUD, HOUT, op, schijn, pad, stroom, veer, strooi, water, vlam, vink, kruis, staaf, vat, assen } from '../mechanismenlab/animatiedelen.js';

export const animaties = {
  'rk-siroop': maak({
    duur: 15000, hoogte: 196, naam: 'Twee bakken water met een opening ertussen. De kleurstof verdeelt zich.',
    teksten: ['Links zit kleurstof in het water. Rechts nog niet.', 'De opening gaat open. Er gaat meer kleurstof naar rechts dan terug.', 'Links en rechts zit nu evenveel. Er verandert niets meer.'],
    teken(p, k) {
      const over = op([0, 6, 12], k), open = k(1); let s = vlak(50, 40, 260, 110, '#eef5fb', 0, INKT, 4) + lijn(180, 40, 180, 72, INKT, 5) + lijn(180, 118, 180, 150, INKT, 5);
      if (open < 1) s += lijn(180, 72, 180, 72 + 46 * (1 - open), HOUT, 6);
      for (let i = 0; i < 24; i++) { const [a, b] = strooi(i), u = klem(over - i), x = 62 + a * 104 + 130 * u; s += rond(x, 52 + b * 86 + (95 - 52 - b * 86) * Math.sin(Math.PI * u), 5, VAK, '#fff', 1); }
      return s + tekst(115, 178, `${24 - Math.round(over)}`, { b: 1 }) + tekst(245, 178, `${Math.round(over)}`, { b: 1 });
    }
  }),
  'rg-liter': maak({
    duur: 15000, hoogte: 200, naam: 'Een laagje van 1 mm op 1 vierkante meter vult precies een literfles.',
    teksten: ['Dit is een bak van 1 meter bij 1 meter.', 'Er valt 1 mm regen in. Dat is een heel dun laagje.', 'Giet het water in een fles. Het is precies 1 liter.'],
    teken(p, k) {
      const vol = k(1) * (1 - k(2)), fles = k(2);
      let s = pad([[30, 120], [90, 70], [230, 70], [170, 120]], INKT, 3, '#fff', true) + schijn(vol, pad([[30, 120], [90, 70], [230, 70], [170, 120]], KOUD, 3, WATER, true)) + pad([[30, 120], [30, 130], [170, 130], [170, 120]], INKT, 3) + pad([[170, 130], [230, 80], [230, 70]], INKT, 3) + tekst(100, 152, '1 m') + tekst(222, 116, '1 m');
      if (p > .4 && p < 1.3) for (let i = 0; i < 9; i++) { const [a, b] = strooi(i), y = 12 + ((b + p * 3) % 1) * 56; s += lijn(60 + a * 140, y, 60 + a * 140, y + 9, KOUD, 3); }
      s += vlak(286, 160 - 80 * fles, 44, 80 * fles, WATER, 0, WATER, 0) + pad([[300, 50], [300, 70], [284, 84], [284, 162], [332, 162], [332, 84], [316, 70], [316, 50]], INKT, 3);
      return s + schijn(vol, tekst(130, 100, '1 mm', { b: 1, k: INKT })) + tekst(308, 186, fles > .5 ? '1 liter' : 'leeg', { b: 1 });
    }
  }),
  'rg-grond': maak({
    duur: 14000, hoogte: 200, naam: 'Water zakt snel door zand en langzaam door klei.',
    teksten: ['Op beide bakken staat evenveel water. Links zand, rechts klei.', 'Tussen de zandkorrels zijn grote gaten. Het water zakt snel weg.', 'Op de klei staat nog bijna al het water. De gaatjes zijn heel klein.'],
    teken(p, k) {
      const zand = op([0, .7, 1], k), klei = op([0, .06, .14], k); let s = '';
      [[40, zand, '#ecd9a5', 'zand', 7], [210, klei, '#b98f6a', 'klei', 3]].forEach(([x, u, kl, naam, r]) => {
        s += vlak(x, 80, 110, 86, kl, 0, kl, 0) + (u ? vlak(x, 80, 110, 86 * u, '#8fb4c4', 0, '#8fb4c4', 0) : '');
        const kol = r > 5 ? 7 : 13, rij = r > 5 ? 5 : 10; for (let i = 0; i < kol * rij; i++) s += rond(x + (i % kol + .5) * 110 / kol, 80 + (Math.floor(i / kol) + .5) * 86 / rij, r, kl, '#8a6d4d', 1);
        s += vlak(x, 80 - 36 * (1 - u), 110, 36 * (1 - u), WATER, 0, WATER, 0) + pad([[x, 30], [x, 166], [x + 110, 166], [x + 110, 30]], INKT, 4) + tekst(x + 55, 190, naam, { b: 1 });
      });
      return s;
    }
  })
};
registreer(animaties);

export const HULP = {
  'rk-bron': { geen: 'De stippen in de tekening zijn de rook. Hoe meer stippen, hoe meer rook.' },
  'rk-dicht': { geen: 'Vergelijk in Vrij proberen de deuropening 0% met 100%.' },
  'rk-open': { voorkennis: [{ naar: 'index.html', tekst: 'Ventilatie, riool en isolatie', waarom: 'Daar zie je hoe lucht door een huis stroomt.' }], snap: `<p>Waarom gaat rook naar de andere kamer en niet terug? Rook beweegt alle kanten op. Maar waar veel is, vertrekt ook veel.</p>
      <div data-uh-anim="rk-siroop"></div>
      <p>Met rook in lucht gaat het net zo. Alleen beweegt lucht veel sneller dan stilstaand water.</p>` },
  'rk-kier': { geen: 'De grafiek laat het verschil tussen een kier en een open deur zien.' },
  'rk-na': { geen: 'De bakken met kleurstof bij de stap De deur is open laten hetzelfde zien.' },
  'rg-dak': { voorkennis: [{ naar: '../../rekenen/maten-omrekenen.html', tekst: 'Maten omrekenen', waarom: 'Daar oefen je met liters en kubieke meters.' }], snap: `<p>Een millimeter is een lengte en een liter is een inhoud. Hoe kan dat hetzelfde zijn? Kijk naar een bak van 1 m².</p>
      <div data-uh-anim="rg-liter"></div>
      <p>Heb je 100 van zulke bakken, dan heb je 100 liter.</p>`,
    meer: `<p>Reken het na in decimeter. 1 m² is 10 dm bij 10 dm. 1 mm is 0,01 dm.</p>
      <p class="uh-som">10 × 10 × 0,01 = 1 dm³ = 1 L</p>` },
  'rg-riool': { geen: 'Volg de pijlen in het schema. Bij een kleine bui stroomt er alleen water naar het riool.' },
  'rg-bodem': { snap: `<p>Niet elke bodem neemt even snel water op. Dat komt door de ruimte tussen de korrels.</p>
      <div data-uh-anim="rg-grond"></div>
      <p>Met de schuif De bodem neemt op kies je hoe goed de bodem water doorlaat.</p>` },
  'rg-buffer': { geen: 'De vlotter en het waterpeil in het schema laten zien hoe de buffer volloopt.' },
  'rg-over': { geen: 'De grafiek laat het moment van overlopen zien.' },
  'rg-balans': { geen: 'Tel de vier meetwaarden zelf op en vergelijk met Gevallen regen.' },
  vervolg: [
    { naar: 'beveiligingen.html', tekst: 'Beveiligingen', waarom: 'Daar zie je hoe zekeringen en aardlekschakelaars een huis beveiligen.' }
  ]
};
