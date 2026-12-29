/* Hulpteksten en korte animaties bij warmte terugwinnen (issues #2276 en #2759). Getest in bronnen/tests/techniek-extra-proeven.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, komma, tekst, lijn, vlak, rond, pijl, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, HEET, KOUD, HOUT, op, schijn, pad, stroom, veer, strooi, water, vlam, vink, kruis, staaf, vat, assen } from '../mechanismenlab/animatiedelen.js';

const as = (x, b) => assen(x, 160, b, 130);
export const animaties = {
  'tw-beker': maak({
    duur: 14000, hoogte: 200, naam: 'Een warme beker staat in een bak koud water. De temperaturen komen naar elkaar toe.',
    teksten: ['In de beker zit thee van 80 °C. In de bak zit water van 20 °C.', 'Warmte gaat door de wand van de beker. De thee koelt af en het water wordt warmer.', 'Beide zijn nu 50 °C. De thee en het water zijn niet gemengd.'],
    teken(p, k) {
      const u = op([0, .6, 1], k), warm = 80 - 30 * u, koud = 20 + 30 * u, kleur = T => `rgb(${Math.round(120 + 1.6 * T)},${Math.round(205 - .9 * T)},${Math.round(235 - 1.9 * T)})`;
      let s = vat(70, 164, 220, 100, .86, kleur(koud)) + vlak(140, 62, 80, 88, kleur(warm), 6, INKT, 4) + tekst(180, 108, `${Math.round(warm)} °C`, { b: 1 }) + tekst(105, 148, `${Math.round(koud)} °C`, { b: 1 });
      const d = 26 * Math.sin(Math.PI * klem(u * .8 + .1)) * (u < .98 && p > .3 ? 1 : 0);
      return s + (d > 8 ? pijl(136, 104, -d - 8, 0, '#7b2cbf', 5) + pijl(224, 104, d + 8, 0, '#7b2cbf', 5) : '') + tekst(180, 190, u > .98 ? 'geen verschil meer' : `verschil ${Math.round(warm - koud)} °C`);
    }
  }),
  'tw-richting': maak({
    duur: 16000, hoogte: 206, naam: 'Twee grafieken: stromen dezelfde kant op en stromen tegen elkaar in.',
    teksten: ['Links gaan de stromen dezelfde kant op. Rechts gaan ze tegen elkaar in.', 'Dezelfde kant op: de lijnen komen bij elkaar. Verder dan 60 °C komt de koude stroom niet.', 'Tegen elkaar in: overal blijft verschil. De koude stroom kan warmer worden dan 60 °C.'],
    teken(p, k) {
      const y = T => 160 - 1.2 * T, n = 24, f = (x0, b, g) => Array.from({ length: n + 1 }, (_, i) => [x0 + b * i / n, y(g(i / n))]);
      let s = as(34, 130) + as(210, 130) + tekst(99, 182, 'zelfde kant op') + tekst(275, 182, 'tegen elkaar in') + tekst(30, 22, '°C', { a: 'start' });
      s += pad(f(34, 130, u => 60 + 40 * Math.exp(-3 * u)), HEET, 4) + pad(f(34, 130, u => 60 - 40 * Math.exp(-3 * u)), KOUD, 4) + pad(f(210, 130, u => 100 - 64 * u), HEET, 4) + pad(f(210, 130, u => 84 - 64 * u), KOUD, 4);
      s += schijn(k(1) * (1 - k(2)), rond(164, y(60), 9, 'none', INKT, 3) + tekst(150, y(60) - 16, '60 °C', { b: 1, a: 'end' }));
      return s + schijn(k(2), rond(210, y(84), 9, 'none', INKT, 3) + tekst(226, y(84) + 34, '84 °C', { b: 1, a: 'start' }));
    }
  }),
  'tw-groter': maak({
    duur: 14000, hoogte: 200, naam: 'Drie wisselaars. Elke vergroting levert minder extra warmte op.',
    teksten: ['Een wisselaar van NTU 1 draagt 40 kW over.', 'Twee keer zo groot geeft 53 kW. Dat is 13 kW erbij.', 'Drie keer zo groot geeft 60 kW. Dat is nog maar 7 kW erbij.'],
    teken(p, k) {
      return lijn(30, 160, 330, 160, INKT, 3) + staaf(80, 160, 46, 130, 40 / 80, HEET, 'NTU 1', '40 kW') + schijn(k(1), staaf(180, 160, 46, 130, 53.3 / 80 * k(1), HEET, 'NTU 2', '53 kW')) + schijn(k(2), staaf(280, 160, 46, 130, 60 / 80 * k(2), HEET, 'NTU 3', '60 kW'))
        + schijn(k(1), tekst(130, 60, '+13', { b: 1, k: GOED })) + schijn(k(2), tekst(230, 44, '+7', { b: 1, k: GOED }));
    }
  }),
  'tw-kwaliteit': maak({
    duur: 14000, hoogte: 200, naam: 'Een kan kokend water en een teil lauw water met evenveel warmte.',
    teksten: ['Een kan kokend water en een grote teil lauw water. In beide zit evenveel extra warmte.', 'Met kokend water kun je thee zetten. Met lauw water lukt dat niet.', 'Van kokend naar lauw gaat vanzelf. Terug gaat niet vanzelf.'],
    teken(p, k) {
      let s = vat(50, 150, 56, 70, .85, '#f0a37c') + tekst(78, 172, '100 °C', { b: 1 }) + tekst(78, 60, '1 liter') + vat(210, 150, 130, 56, .8, '#cfe0ea') + tekst(275, 172, '40 °C', { b: 1 }) + tekst(275, 60, '4 liter');
      s += schijn(k(1), vink(24, 116) + kruis(190, 116));
      return s + schijn(k(2), pijl(118, 30, 86, 0, GOED, 5) + tekst(161, 20, 'vanzelf', { k: GOED }));
    }
  })
};
registreer(animaties);

export const HULP = {
  'tw-twee': { geen: 'De tekening laat de koeler en de verwarmer zien. Bij deze stap gaat er nog geen warmte door de wand.' },
  'tw-wand': { voorkennis: [{ naar: '../../natuurkunde/warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar zie je hoe warmte door een wand heen gaat.' }], snap: `<p>Hoe kan iets warm worden zonder te mengen? Zet een beker thee in een bak koud water.</p>
      <div data-uh-anim="tw-beker"></div>
      <p>In de wisselaar stromen thee en water als het ware langs elkaar. Er komt steeds nieuwe warme en nieuwe koude vloeistof bij.</p>` },
  'tw-tegen': { snap: `<p>Maakt de richting echt uit? Vergelijk de twee manieren.</p>
      <div data-uh-anim="tw-richting"></div>
      <p>De onderste lijn is steeds de koude stroom. Hij mag nooit boven de warme lijn komen, want warmte gaat van warm naar koud.</p>` },
  'tw-pinch': { geen: 'De grafiek laat de afstand tussen de lijnen zien. Verander in Vrij proberen het kleinste toegestane verschil.' },
  'tw-groter': { snap: `<p>Een dubbel zo grote wisselaar geeft niet dubbel zoveel warmte. Kijk wat elke vergroting oplevert.</p>
      <div data-uh-anim="tw-groter"></div>
      <p>Een ontwerper zoekt daarom een grootte die genoeg oplevert voor wat hij kost.</p>`,
    meer: `<p>NTU is het warmtegeleidend vermogen van de hele wand (UA) gedeeld door de warmte die de stroom per graad meeneemt (C). Bij tegenstroom met twee gelijke stromen geldt:</p>
      <p class="uh-som">effectiviteit = NTU : (1 + NTU)</p>
      <p>Bij NTU 1 is dat 1 : 2 = 0,5. Bij NTU 3 is het 3 : 4 = 0,75.</p>` },
  'tw-exergie': { snap: `<p>Hoe kan energie gelijk blijven en toch minder waard worden? Vergelijk kokend water met lauw water.</p>
      <div data-uh-anim="tw-kwaliteit"></div>
      <p>Hoe verder de temperatuur boven die van de omgeving ligt, hoe meer je met de warmte kunt.</p>`,
    meer: `<p>Voor hbo: het exergieverlies volgt uit de entropie die in de wisselaar ontstaat. Reken met kelvin. T₀ is de omgeving, hier 293,15 K.</p>
      <p class="uh-som">verlies = T₀ × C × [ln(T warm uit : T warm in) + ln(T koud uit : T koud in)]</p>` },
  vervolg: [
    { naar: '../warmtepomplab/index.html', tekst: 'Warmtepomp en koelkast', waarom: 'Daar maak je van lauwe warmte weer bruikbare warmte.' }
  ]
};
