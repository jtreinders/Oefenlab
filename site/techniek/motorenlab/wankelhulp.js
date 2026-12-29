/* Hulpteksten en korte animaties bij de Wankelmotor (issue #2276). Getest in bronnen/techniek-c1/model.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, OLIE, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HOUT, op, schijn, draai, pad, stroom, golf, veer, strooi, water, vlam, vink, kruis } from '../mechanismenlab/animatiedelen.js';

export const animaties = {
  'wa-spuit': maak({
    duur: 14000, hoogte: 196, naam: 'Een spuit zonder naald: trekken maakt de ruimte groter en zuigt lucht aan, duwen perst de lucht samen.',
    teksten: ['Een spuit is bijna leeg.', 'Trek de zuiger terug. De ruimte wordt groter en er stroomt lucht naar binnen.', 'Houd je duim op de opening en duw. De lucht krijgt minder ruimte en de druk stijgt.'],
    teken(p, k) {
      const x = op([96, 236, 150], k), dicht = k(2); let s = vlak(70, 70, 200, 60, '#eef5fb', 4, INKT, 3) + vlak(44, 92, 28, 16, '#eef5fb', 2, INKT, 3) + vlak(72, 72, x - 72, 56, `rgb(${f1(207 - 80 * dicht)},${f1(233 - 60 * dicht)},245)`, 0, WATER, 0);
      for (let i = 0; i < 16; i++) { const [a, b] = strooi(i); if (i < 16 * op([.15, 1, 1], k)) s += rond(76 + a * (x - 84), 78 + b * 44, 3.5, VAK, VAK, 0); }
      s += vlak(x, 72, 14, 56, VAK) + vlak(x + 14, 94, 90, 12, ZACHT) + vlak(x + 100, 78, 10, 44, VAK, 3);
      s += schijn(k(1) * (1 - dicht), pijl(6, 100, 34, 0, KOUD, 5) + pijl(250, 150, 60, 0, INKT, 5)) + schijn(dicht, vlak(28, 82, 18, 36, '#e0ac85', 8) + pijl(x + 150, 150, -44, 0, INKT, 5));
      return s + tekst(170, 180, ['kleine ruimte', 'ruimte groter: lucht erin', 'ruimte kleiner: druk omhoog'][Math.round(p)], { b: 1 });
    }
  }),
  'wa-wijzers': maak({
    duur: 16000, hoogte: 206, naam: 'Twee wijzers. De as draait drie rondjes in de tijd dat de rotor er één draait.',
    teksten: ['Links de rotor, rechts de as. Beide beginnen bovenaan.', 'De as is één keer rond. De rotor is op een derde.', 'De as is twee keer rond. De rotor is op twee derde.', 'De as is drie keer rond. De rotor is nu ook weer boven.'],
    teken(p) {
      const q = Array.from({ length: 3 }, (_, i) => { const a = (i * 120 - 90) * Math.PI / 180; return [100 + 50 * Math.cos(a), 92 + 50 * Math.sin(a)]; });
      return rond(100, 92, 64, '#fff') + draai(p * 120, 100, 92, pad(q, INKT, 3, ZACHT, true) + rond(q[0][0], q[0][1], 8, FOUT)) + rond(260, 92, 64, '#fff') + draai(p * 360, 260, 92, lijn(260, 92, 260, 40, INKT, 6) + rond(260, 40, 8, FOUT)) + rond(260, 92, 7, INKT)
        + tekst(100, 178, 'rotor', { b: 1 }) + tekst(260, 178, 'as', { b: 1 }) + tekst(100, 198, komma(p / 3, 2) + ' rondje') + tekst(260, 198, komma(p, 1) + ' rondjes');
    }
  })
};
registreer(animaties);

export const HULP = {
  'wa-kamers': { geen: 'De letters en kleuren in de tekening laten de drie kamers zien.' },
  'wa-inlaat': { voorkennis: [{ naar: 'index.html', tekst: 'Verbrandingsmotoren', waarom: 'Daar zie je eerst hoe een motor met een zuiger werkt.' }], snap: `<p>Er is geen pomp die het mengsel naar binnen duwt. Toch stroomt het de kamer in. Dat werkt net als bij een spuit.</p>
      <div data-uh-anim="wa-spuit"></div>
      <p>In de wankelmotor is de rotor de zuiger. Hij maakt de kamer eerst groter en daarna weer kleiner.</p>` },
  'wa-compressie': { geen: 'De spuit bij de vorige stap laat ook het samenpersen zien.' },
  'wa-arbeid': { geen: 'Volg kamer A in de tekening. Een extra beeld voegt niets toe.' },
  'wa-as': { snap: `<p>Drie keer zo snel, waar komt dat vandaan? Kijk naar twee wijzers die tegelijk starten.</p>
      <div data-uh-anim="wa-wijzers"></div>
      <p>Elke keer als de rotor een derde rondje verder is, heeft een nieuwe kamer verbrand mengsel. De as krijgt dus elke omwenteling één duw.</p>`,
    meer: `<p>De verhouding volgt uit de tanden. Het ringtandwiel in de rotor heeft 51 tanden en het vaste tandwiel 34. De rotor rolt om het vaste wiel heen. Per ronde van de as loopt hij (51 − 34) : 51 = <strong>1/3</strong> rondje vooruit.</p>
      <p class="uh-som">n(as) : n(rotor) = 51 : (51 − 34) = 3</p>` },
  'wa-veren': { geen: 'Zet de topveren op Versleten. Dan zie je het lek in de tekening en de daling in de meetwaarden.' },
  vervolg: [
    { naar: '../transmissielab/aandrijflijn.html', tekst: 'Aandrijflijn', waarom: 'Daar zie je hoe de draaiing van de motor bij de wielen komt.' }
  ]
};
