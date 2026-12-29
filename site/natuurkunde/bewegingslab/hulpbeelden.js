/* Animaties onder de hulpknoppen van Bewegingsdiagrammen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in hulpbouw.js. */
import { film, rij, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, f } from '../hulpbouw.js';
/* Assen met een lijn: x0,y0 is de oorsprong, b breed, h hoog. */
const as = (x, y, b, h, tx, ty) => ({ ax: P(x, y, b, 0, { k: INKT }), ay: P(x, y, 0, -h, { k: INKT }), tx: T(x + b, y + 20, tx, { a: 'end', m: 15 }), ty: T(x + 8, y - h + 8, ty, { a: 'start', m: 15 }) });
const blad = r => r.prop > .5 ? `<path d="M-14 -4L-6 -14L8 -12L15 -2L10 11L-4 14L-14 8z" fill="${WIT}" ${RAND}/><path d="M-8 -4l8 4l-4 8M2 -8l6 8" fill="none" ${RAND}/>` : `<path d="M-32 -4q16 -10 32 0t32 0l0 6q-16 10 -32 0t-32 0z" fill="${WIT}" ${RAND}/>`;
const steen = () => `<path d="M-20 -12H20V12H-20z" fill="#c4623a" ${RAND}/>`;
const S = { soorten: { blad, steen } };
const punten = [[0, 0], [60, 24], [120, 62], [180, 110]], weg = { w: L(60, 38, 280, 0, { d: 5, k: '#8d97a6' }) };
const foto = n => ({ ...weg, ...as(60, 190, 230, 128, 'tijd', 'afstand'), a: ['auto', 80 + punten[n - 1][1] * 2, 30, { g: .8 }], t: T(24, 44, n - 1 + ' s', { m: 17 }), ...rij(n, i => ['p' + i, ['bol', 60 + punten[i][0], 190 - punten[i][1], { r: 6, k: VAK }]]) });
film('be-punten', 'Een auto rijdt over een vlakke weg. Elke foto wordt een punt in de grafiek.', 218, {},
  ['Een auto staat bij de start. De foto op 0 s wordt het eerste punt.', foto(1)],
  ['Na 1 s een foto: 1 naar rechts, en zo ver omhoog als de auto van de start is.', foto(2)],
  ['Na 2 s weer een punt.', foto(3)],
  ['Na 3 s is hij nog verder. De lijn gaat omhoog, maar de weg is gewoon vlak!', { ...foto(4), l: ['pad', 60, 190, { d: 'M0 0L60 -24L120 -62L180 -110', b: 3 }] }], S);
const ga = as(60, 180, 260, 150, 'tijd', 'afstand'), pt = { p: ['bol', 110, 164, { r: 6, k: VAK }], q: ['bol', 260, 52, { r: 6, k: VAK }], l: L(110, 164, 150, -112) };
film('be-twee', 'Twee punten in een grafiek: 1 seconde en 3 meter, 4 seconden en 24 meter. Trek twee keer af.', 212, { ...ga, ...pt },
  ['Twee punten: op 1 s is de auto op 3 m, op 4 s op 24 m.', { a: T(126, 174, '1 s, 3 m', { a: 'start', m: 14 }), b: T(260, 36, '4 s, 24 m', { m: 15 }) }],
  ['Naar rechts: 4 − 1 = 3 s.', { h: P(110, 164, 146, 0), a: T(184, 156, '3 s', { m: 17 }) }],
  ['Omhoog: 24 − 3 = 21 m. De gemiddelde snelheid is 21 : 3 = 7 m/s.', { h: P(110, 164, 146, 0), v: P(260, 164, 0, -106), a: T(184, 156, '3 s', { m: 17 }), b: T(270, 116, '21 m', { a: 'start', m: 17 }) }], S);
film('be-vlak', 'Een vlakke lijn betekent dat iets gelijk blijft. Wat dat is, lees je op de verticale as.', 212, { l: L(60, 100, 230, 0, { d: 5, k: VAK }) },
  ['Een vlakke lijn. Op de as staat temperatuur. Het blijft dus even warm: niet 0 °C.', { ...as(60, 180, 260, 150, 'tijd', 'temperatuur'), t: ['thermo', 330, 150, { v: .55, h: 90 }] }],
  ['Staat er snelheid op de as? Dan blijft de snelheid gelijk. De auto rijdt door.', { ...as(60, 180, 260, 150, 'tijd', 'snelheid'), a: ['auto', 200, 70, { g: .8 }], p: P(240, 60, 50, 0) }],
  ['Staat er afstand op de as? Dan blijft de afstand gelijk. De auto staat stil.', { ...as(60, 180, 260, 150, 'tijd', 'afstand'), a: ['auto', 200, 70, { g: .8 }] }], S);
const meter = n => ({ v: ['meter', 180, 90, { g: 1.9, v: n * 6 / 24, t: '' }], w: T(180, 142, n * 6 + ' m/s', { m: 24 }), t: T(60, 60, n + ' s', { m: 22 }), ...(n ? { e: T(300, 60, '+6', { m: 24, k: '#c2410c' }) } : {}) });
film('be-erbij', 'Een snelheidsmeter. Elke seconde komt er 6 meter per seconde bij: 0, 6, 12, 18.', 190, {},
  ['Je staat stil. De versnelling is 6 m/s².', meter(0)], ['Na 1 seconde: 6 m/s erbij.', meter(1)], ['Na 2 seconden: weer 6 m/s erbij.', meter(2)], ['Na 3 seconden: 18 m/s. Elke seconde komt er evenveel bij.', meter(3)], S);
const vt = as(60, 180, 240, 160, 'tijd', 'snelheid');
film('be-midden', 'Een snelheid die van 1 naar 9 meter per seconde gaat. De middelste snelheid is 5. Het stuk boven het midden vult het gat eronder.', 212, vt,
  ['In 2 s gaat de snelheid van 1 naar 9 m/s. Welke snelheid gebruik je voor de afstand?', { v: ['pad', 60, 180, { d: 'M0 0V-14L200 -126V0z', k: BLAUW }], a: T(50, 170, '1', { a: 'end', m: 17 }), b: T(270, 60, '9', { a: 'start', m: 17 }) }],
  ['Neem de middelste: 5 m/s. Links ging je langzamer, rechts net zo veel sneller.', { v: ['pad', 60, 180, { d: 'M0 0V-14L200 -126V0z', k: BLAUW }], m: L(60, 110, 200, 0, { k: VAK, d: 4 }), a: T(50, 116, '5', { a: 'end', m: 17 }), o: ['pad', 60, 180, { d: 'M100 -70L200 -126V-70z', k: VAK }], h: ['pad', 60, 180, { d: 'M0 -14V-70H100z', k: WIT, streep: 1 }] }],
  ['Het bovenste stuk past precies in het gat. Je houdt een rechthoek over: 5 × 2 = 10 m.', { r: ['blok', 160, 145, { b: 200, h: 70, k: BLAUW, rond: 0 }], a: T(50, 116, '5', { a: 'end', m: 17 }), o: ['pad', 60, 180, { d: 'M0 -14V-70H100z', k: VAK }], t: T(190, 150, '10 m', { m: 19 }) }], S);
film('be-prop', 'Een blad papier dwarrelt en is later beneden dan een baksteen. Maak je er een prop van, dan valt hij veel sneller.', 220, { g: L(20, 200, 320, 0) },
  ['Links een baksteen, rechts een blad papier. Laat ze tegelijk los.', { a: ['steen', 100, 40, {}], b: ['blad', 260, 40, {}] }],
  ['De baksteen is al beneden. Het blad vangt veel lucht en dwarrelt nog.', { a: ['steen', 100, 188, {}], b: ['blad', 240, 100, {}], ...rij(3, i => ['p' + i, P(220 + i * 20, 150, 0, -30)]) }],
  ['Maak van het blad een prop. Hij weegt nog precies evenveel. Laat weer los.', { a: ['steen', 100, 40, {}], b: ['blad', 260, 40, { prop: 1 }] }],
  ['Nu is de prop bijna tegelijk beneden. Het lag dus aan de lucht, niet aan het gewicht.', { a: ['steen', 100, 188, {}], b: ['blad', 260, 176, { prop: 1 }] }], S);
/* havo/vwo: heen en terug over een rechte weg. 1 m = 2 px, de start ligt bij x = 40. */
const straat = { w: L(20, 110, 320, 0), s0: L(40, 104, 0, 12), n0: T(40, 134, 'start', { m: 15 }), bus: ['blok', 300, 95, { b: 16, h: 30, k: VAK, t: '' }], nb: T(300, 134, 'bus', { m: 15 }) };
film('be-heenterug', 'Je loopt 130 meter naar de brievenbus en 50 meter terug. De afgelegde weg is 180 meter, de verplaatsing 80 meter.', 200, straat,
  ['Je staat bij de start. De brievenbus is 130 m verderop.', { p: ['persoon', 40, 108, {}] }],
  ['Je loopt naar de bus: 130 m.', { p: ['persoon', 284, 108, { loop: 1 }], h: P(40, 156, 250, 0, { k: VAK }), th: T(165, 150, '130 m', { m: 16 }) }],
  ['Je loopt 50 m terug. Samen heb je 130 + 50 = 180 m gelopen.', { p: ['persoon', 200, 108, { loop: 1 }], h: P(40, 156, 250, 0, { k: VAK }), th: T(165, 150, '130 m', { m: 16 }), t: P(290, 172, -96, 0, { k: VAK }), tt: T(242, 192, '50 m', { m: 16 }) }],
  ['Van de start tot waar je nu bent is maar 130 − 50 = 80 m. Dat is de verplaatsing.', { p: ['persoon', 200, 108, {}], v: P(40, 164, 152, 0, { k: BLAUW }), tv: T(116, 156, '80 m', { m: 16 }) }], S);
const strandbal = () => `<circle r="20" fill="${WIT}" ${RAND}/><path d="M0 -20Q16 0 0 20Q-16 0 0 -20z" fill="${VAK}" ${RAND}/>`;
const pijlen = (y, lucht) => ({ b: ['strandbal', 120, y, {}], z: P(120, y + 22, 0, 48, { k: VAK }), ...(lucht ? { l: P(120, y - 22, 0, -lucht, { k: BLAUW }) } : {}) });
film('be-lucht', 'Een vallende strandbal met twee pijlen. De zwaartekracht blijft gelijk, de luchtweerstand groeit tot hij even groot is.', 230, {},
  ['Net losgelaten. Alleen de zwaartekracht trekt. Er komt 9,81 m/s per seconde bij.', { ...pijlen(60), a: T(190, 66, 'erbij: veel', { a: 'start', m: 17 }) }],
  ['De bal valt al flink. De lucht duwt terug. Er komt nog snelheid bij, maar minder.', { ...pijlen(105, 24), a: T(190, 110, 'erbij: minder', { a: 'start', m: 17 }) }],
  ['Nu zijn de pijlen even lang. Er komt niets meer bij. De bal houdt zijn hoogste snelheid.', { ...pijlen(140, 48), a: T(190, 146, 'erbij: niets', { a: 'start', m: 17 }) }], { soorten: { strandbal } });
