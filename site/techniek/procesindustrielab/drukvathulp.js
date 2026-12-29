/* Hulpteksten en korte animaties bij het drukvat (issues #2276 en #2759). Getest in bronnen/tests/techniek-extra-proeven.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, komma, tekst, lijn, vlak, rond, pijl, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, HEET, KOUD, HOUT, op, schijn, pad, stroom, veer, strooi, water, vlam, vink, kruis, staaf, vat, assen } from '../mechanismenlab/animatiedelen.js';

export const animaties = {
  'dv-bad': maak({
    duur: 15000, hoogte: 200, naam: 'Een bad met een kraan en een afvoer. Het peil blijft gelijk, stijgt of daalt.',
    teksten: ['De kraan loopt en de afvoer staat half open. Er gaat evenveel uit als erin. Het peil blijft gelijk.', 'De afvoer gaat dicht. Het water kan niet weg. Het peil stijgt.', 'De afvoer gaat helemaal open. Er gaat meer uit dan erin. Het peil daalt.'],
    teken(p, k) {
      const u = op([.5, .85, .35], k), open = klem(op([1, 0, 2], k), 0, 2);
      let s = water(90, 160 - 100 * u, 180, 100 * u) + pad([[88, 50], [88, 160], [272, 160], [272, 50]], INKT, 5) + vlak(60, 28, 60, 12, VAK, 3) + vlak(108, 36, 12, 16, VAK, 2);
      s += lijn(114, 52, 114, 158 - 100 * u, KOUD, 6) + vlak(172, 158, 16, 14, '#fff', 0);
      s += open > .05 ? stroom([[180, 164], [180, 196]], 3, p * 1.5, KOUD, 3 + 1.5 * open) : kruis(180, 180, 8);
      return s + tekst(316, 64, 'peil', {}) + tekst(316, 84, ['gelijk', 'stijgt', 'daalt'][Math.round(p)], { b: 1 });
    }
  }),
  'dv-verwarming': maak({
    duur: 16000, hoogte: 200, naam: 'Een thermostaat meet, vergelijkt en stuurt bij.',
    teksten: ['Meten: het is 17 °C in de kamer.', 'Vergelijken: het doel is 20 °C. Het is te koud.', 'Bijsturen: de ketel gaat aan.', 'Opnieuw meten: het is 20 °C. De ketel gaat uit.'],
    teken(p, k) {
      const T = op([17, 17, 18.5, 20], k), aan = k(2) * (1 - k(3)), stap = Math.min(2, Math.round(p));
      let s = thermometer(60, 150, (T - 10) / 15, komma(T, 0) + ' °C') + vlak(146, 70, 66, 60, '#fff', 10, INKT, 3) + tekst(179, 92, 'doel') + tekst(179, 114, '20 °C', { b: 1 }) + vlak(270, 64, 56, 72, ZACHT, 6, INKT, 3) + tekst(298, 156, 'ketel');
      s += lijn(104, 128, 142, 110, VAK, 2.5, ' stroke-dasharray="5 5"') + lijn(214, 100, 266, 100, VAK, 2.5, ' stroke-dasharray="5 5"') + schijn(aan, vlam(298, 126, 1.3));
      return s + ['meten', 'vergelijken', 'bijsturen'].map((t, i) => tekst([60, 179, 298][i], 188, t, { b: stap === i || (i === 0 && p > 2.5) ? 1 : 0, k: stap === i ? DONKER : INKT })).join('');
    }
  }),
  'dv-hand': maak({
    duur: 15000, hoogte: 206, naam: 'Een veer drukt een schijf omlaag en gas duwt omhoog.',
    teksten: ['De veer duwt harder dan het gas. De schijf blijft dicht.', 'De druk stijgt. Het gas duwt nu even hard als de veer.', 'Het gas wint. De schijf komt omhoog en er ontsnapt gas.'],
    teken(p, k) {
      const lift = 24 * k(2), gas = op([34, 56, 74], k), y = 104 - lift, n = 8 + Math.round(op([0, 8, 6], k));
      let s = vlak(110, 112, 140, 74, '#e4f2f9', 0, INKT, 4) + vlak(158, 106, 44, 12, '#e4f2f9', 0, '#e4f2f9', 0) + lijn(158, 104, 158, 116, INKT, 4) + lijn(202, 104, 202, 116, INKT, 4) + vlak(140, 16, 80, 8, VAK) + veer(180, 24, y, 30, 6) + vlak(150, y, 60, 8, HEET, 2);
      for (let i = 0; i < n; i++) { const [a, b] = strooi(i); s += rond(118 + 124 * a, 122 + 56 * b, 4, VAK, '#fff', 1); }
      s += pijl(272, 40, 0, 56, INKT, 6) + tekst(284, 72, 'veer', { a: 'start' }) + pijl(88, 184, 0, -gas, HEET, 6) + tekst(76, 160, 'gas', { a: 'end' });
      return s + schijn(k(2), pijl(146, 98, -34, -14, KOUD, 4) + pijl(214, 98, 34, -14, KOUD, 4));
    }
  }),
  'dv-fout': maak({
    duur: 14000, hoogte: 200, naam: 'Een meter die te weinig aangeeft, laat de regelaar het verkeerde doen.',
    teksten: ['De echte druk is 5. De meter geeft 3 aan.', 'De regelaar ziet alleen de 3. Hij denkt: precies goed.', 'Er blijft te veel gas in het vat. Alleen de veer voelt de echte druk.'],
    teken(p, k) {
      let s = staaf(80, 156, 50, 130, 5 / 6, HEET, 'echt', '5') + staaf(170, 156, 50, 130, 3 / 6, TWEE, 'meter', '3') + lijn(40, 156 - 65, 330, 156 - 65, VAK, 2, ' stroke-dasharray="6 5"') + tekst(332, 84, 'doel 3', { a: 'end' });
      s += schijn(k(1) * (1 - k(2)), tekst(280, 124, 'regelaar') + vink(280, 146));
      return s + schijn(k(2), tekst(280, 124, 'echt') + kruis(280, 144));
    }
  })
};
registreer(animaties);

export const HULP = {
  'dv-balans': { snap: `<p>Hoe kan er steeds gas bij komen zonder dat de druk stijgt? Denk aan een bad met een open kraan.</p>
      <div data-uh-anim="dv-bad"></div>
      <p>Bij het vat is het net zo. Alleen gaat het om gas, en in plaats van het peil verandert de druk.</p>` },
  'dv-kring': { voorkennis: [{ naar: '../regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar zie je hoe een regelaar meet, vergelijkt en bijstuurt.' }], snap: `<p>Een regelaar doet steeds drie dingen. Een thermostaat in huis doet dat ook.</p>
      <div data-uh-anim="dv-verwarming"></div>
      <p>Bij het vat meet PT de druk. PC vergelijkt en stuurt de regelklep.</p>`,
    meer: `<p>De regelaar in dit model werkt met een eenvoudige regel. Is de gemeten druk gelijk aan het doel, dan staat de klep half open. Elke eenheid te veel opent hem 40% verder.</p>
      <p class="uh-som">opening = 0,5 + 0,4 × (gemeten druk − doel)</p>
      <p>Zo’n regelaar haalt niet elk doel precies. Bij doel 2 en bij doel 5 blijft er een klein verschil over.</p>` },
  'dv-veer': { voorkennis: [{ naar: '../../natuurkunde/druk.html', tekst: 'Druk', waarom: 'Daar leer je dat druk kracht per oppervlakte is.' }], snap: `<p>De klep krijgt geen signaal. Toch gaat hij op het goede moment open. Er duwen twee dingen tegen de schijf.</p>
      <div data-uh-anim="dv-hand"></div>
      <p>Hoe sterker de veer, hoe hoger de druk waarbij de klep opengaat.</p>` },
  'dv-dicht': { geen: 'De grafiek laat de stijging en de vlakke lijn zien. De veer staat bij de vorige stap.' },
  'dv-meter': { snap: `<p>De regelaar kan niet in het vat kijken. Hij gelooft wat de meter zegt.</p>
      <div data-uh-anim="dv-fout"></div>
      <p>Daarom krijgt een belangrijk vat vaak meer dan één meter, en altijd een beveiliging die los van de meter werkt.</p>` },
  'dv-lagen': { geen: 'De tekening laat de twee lagen zien: de regelklep rechts en de veiligheidsklep boven.' },
  vervolg: [
    { naar: '../industriele-meettechniek/index.html', tekst: 'Sensoren en meettechniek', waarom: 'Daar zie je hoe een sensor iets meet en waarom een meter kan afwijken.' },
    { naar: '../storingsdiagnoselab/index.html', tekst: 'Storingzoeken', waarom: 'Daar zoek je stap voor stap de fout in een installatie.' }
  ]
};
