/* Hulpteksten en korte animaties bij de compound-stoommachine (issue #2276). Getest in bronnen/techniek-c1/model.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, OLIE, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HOUT, op, schijn, draai, pad, stroom, golf, veer, strooi, water, vlam, vink, kruis } from '../mechanismenlab/animatiedelen.js';

export const animaties = {
  'cs-duwen': maak({
    duur: 14000, hoogte: 206, naam: 'Een kleine plaat met hoge druk en een grote plaat met lage druk krijgen even veel kracht.',
    teksten: ['Op een kleine plaat staat een hoge druk: 6 bar.', 'Een plaat die drie keer zo groot is, krijgt maar 2 bar.', 'Reken uit: 6 × 1 en 2 × 3. De kracht is op beide platen even groot.'],
    teken(p, k) {
      let s = vlak(120, 74, 14, 34, VAK); for (let i = 0; i < 3; i++) s += pijl(40, 80 + i * 11, 74, 0, HEET, 5);
      s += tekst(76, 62, '6 bar', { b: 1 }) + tekst(126, 128, 'klein', {});
      s += schijn(k(1), vlak(300, 40, 14, 102, VAK) + [0, 1, 2].map(i => pijl(226, 58 + i * 33, 68, 0, KOUD, 5)).join('') + tekst(256, 32, '2 bar', { b: 1 }) + tekst(306, 162, 'groot', {}));
      return s + schijn(k(2), pijl(138, 91, 60, 0, INKT, 7) + pijl(316, 91, 38, 0, INKT, 7) + tekst(180, 194, '6 × 1 = 6 en 2 × 3 = 6', { b: 1, k: DONKER }));
    }
  }),
  'cs-raam': maak({
    duur: 14000, hoogte: 200, naam: 'Warme damp slaat neer op een koude ruit. Op een warme ruit gebeurt dat niet.',
    teksten: ['Links een koude ruit, rechts een warme ruit. Er komt warme damp tegenaan.', 'Op de koude ruit wordt damp weer water. Er vormen zich druppels.', 'Op de warme ruit blijft de damp een gas. Zo gaat er niets verloren.'],
    teken(p, k) {
      let s = ''; const n = [[96, KOUD, 'koude wand'], [282, HEET, 'warme wand']];
      n.forEach(([x, kl, naam], j) => { s += vlak(x, 24, 16, 134, kl) + tekst(x, 180, naam, { b: 1 }); for (let i = 0; i < 9; i++) { const [a, b] = strooi(i), u = (a + p * .45) % 1; s += rond(x - 82 + u * 72, 32 + b * 116, 4, '#fff', VAK, 2); } });
      for (let i = 0; i < 6; i++) s += schijn(klem(k(1) * 1.6 - i * .1), rond(92, 40 + i * 20 + 6 * k(2), 3 + 3 * k(1) * ((i % 3) + 1) / 2, WATER, KOUD, 2));
      return s + schijn(k(1), kruis(134, 90)) + schijn(k(2), vink(320, 90));
    }
  })
};
registreer(animaties);

export const HULP = {
  'cs-weg': { geen: 'De pijlen in de tekening laten de weg van de stoom zien.' },
  'cs-schuif': { geen: 'Zet het beeld op Vertraag en volg de schuif. Dat is duidelijker dan een los plaatje.' },
  'cs-receiver': { geen: 'De druk in de receiver staat bij de meetwaarden en in de tekening.' },
  'cs-groot': { voorkennis: [{ naar: 'index.html', tekst: 'Stoom en warmte', waarom: 'Daar zie je eerst hoe een stoommachine met één cilinder werkt.' }], snap: `<p>Hoe kan stoom met lage druk nog flink duwen? Druk is kracht per stukje oppervlak. Heb je meer stukjes, dan heb je ook meer kracht.</p>
      <div data-uh-anim="cs-duwen"></div>
      <p>Daarom is de lagedrukcilinder altijd de grootste van de twee.</p>` },
  'cs-warmte': { snap: `<p>Waarom is een koude cilinderwand zo slecht? Denk aan een badkamer. De spiegel is koud en beslaat.</p>
      <div data-uh-anim="cs-raam"></div>
      <p>Water duwt geen zuiger weg. Stoom die op de wand neerslaat, heb je dus voor niets gemaakt.</p>` },
  'cs-krukken': { geen: 'Zet de animatie stil als één zuiger aan het eind van zijn slag is. De andere staat dan ongeveer in het midden.' },
  vervolg: [
    { naar: '../turbinelab/index.html', tekst: 'Turbines en centrales', waarom: 'Daar draait stoom een wiel rond, zonder zuigers.' }
  ]
};
