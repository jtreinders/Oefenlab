/* Animaties onder de hulpknoppen van Elektriciteit in huis (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in hulpbouw.js. */
import { film, rij, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, f } from '../hulpbouw.js';
const ROOD = '#b3261e';
const deur = r => `<path d="M-26 -62H26V0H-26z" fill="${r.dicht > .5 ? '#c98a4b' : WIT}" ${RAND}/>${r.dicht > .5 ? `<circle cx="16" cy="-30" r="3.5" fill="${INKT}"/>` : '<path d="M-26 -62L-44 -52V8L-26 0z" fill="#c98a4b" stroke="#1f2a44" stroke-width="1.8"/>'}`;
const rook = () => [0, 1, 2, 3].map(i => { const u = (klok.s * .4 + i / 4) % 1; return `<circle cx="${f(6 * Math.sin(i * 2 + klok.s))}" cy="${f(-50 * u)}" r="${f(6 + 10 * u)}" fill="#8d97a6" opacity="${f(.8 - .7 * u)}"/>`; }).join('');
const stop = () => `<rect x="-20" y="-24" width="40" height="48" rx="5" fill="${WIT}" ${RAND}/><circle r="13" fill="${GRIJS}" ${RAND}/><circle cx="-5" r="2.5" fill="${INKT}"/><circle cx="5" r="2.5" fill="${INKT}"/>`;
const S = { soorten: { deur, rook, stop } };
const gangen = d => rij(3, i => ['d' + i, ['deur', 80 + i * 100, 100, { dicht: d === i ? 1 : 0 }]]);
const auto1 = (i, aan) => ({ ['a' + i]: ['blok', 80 + i * 100, 46, { b: 44, h: 30, k: aan ? GEEL : GRIJS, t: aan ? 'aan' : 'uit', m: 15 }], ['l' + i]: ['lamp', 80 + i * 100, 120, { aan: aan ? 1 : 0 }], ['w' + i]: L(80 + i * 100, 62, 0, 42) });
film('eh-gangen', 'Een school met drie gangen. Alleen de deur van de gang met een probleem gaat dicht.', 190, {},
  ['Een school heeft drie gangen. Elke gang heeft een eigen deur.', { ...gangen(9), ...rij(3, i => ['t' + i, T(80 + i * 100, 130, 'gang ' + (i + 1), { m: 16 })]) }],
  ['In gang 2 is een probleem. Alleen die deur gaat dicht. In de andere gangen gaat de les door.', { ...gangen(1), ...rij(3, i => ['t' + i, T(80 + i * 100, 130, 'gang ' + (i + 1), { m: 16 })]), x: T(180, 24, 'probleem', { m: 17 }) }],
  ['In huis is een groep zo’n gang. De automaat van groep 2 gaat uit. De andere lampen blijven branden.', { ...auto1(0, 1), ...auto1(1, 0), ...auto1(2, 1), ...rij(3, i => ['t' + i, T(80 + i * 100, 172, 'groep ' + (i + 1), { m: 16 })]) }], S);
const draad = (n, v, k) => ({ m1: ['blok', 180, 90, { b: 330, h: 130, k: '#ecdccb', rond: 0 }], d: ['blok', 180, 90, { b: 330, h: 26, k, rond: 4 }], s: ['stroom', 0, 0, { p: [[20, 90], [340, 90]], n, v, draad: 0, r: 6 }] });
film('eh-heet', 'Een draad in de muur. Bij te veel stroom wordt hij heet. De automaat zet de groep uit.', 185, {},
  ['Een draad in de muur. Er loopt een gewone stroom door. De draad blijft koel.', { ...draad(6, 40, WIT) }],
  ['Te veel apparaten samen: er loopt veel te veel stroom. De draad wordt heet, en jij ziet het niet.', { ...draad(20, 90, '#ef7a4a'), r1: ['rook', 110, 72, {}], r2: ['rook', 250, 72, {}] }],
  ['De automaat voelt dat de stroom te groot is en zet de groep uit. De draad koelt af.', { ...draad(20, 0, WIT), d: ['blok', 180, 90, { b: 330, h: 26, k: WIT, rond: 4 }], a: ['blok', 180, 90, { b: 110, h: 44, k: GEEL, t: 'groep uit', m: 18 }] }], S);
const em = (d, t) => { let y = 180; const uit = { r: L(40, 40, 24, 0), rt: T(30, 30, '3680 W', { a: 'start', m: 17 }), k: ['pad', 180, 180, { d: 'M-70 -140V0H70V-140', b: 4 }] }; d.forEach(([w, k, n], i) => { const h = w / 3680 * 140; y -= h; uit['v' + i] = ['blok', 180, y + h / 2, { b: 132, h, k, rond: 0, t: h > 18 ? `${n} ${w} W` : '', m: 14 }]; }); uit.r = L(96, 40, 168, 0, { streep: 1 }); uit.rt = T(272, 45, '3680 W', { a: 'start', m: 16 }); return { ...uit, ...(t ? { t: T(180, 205, t, { m: 17 }) } : {}) }; };
film('eh-emmer', 'Een emmer waar 3680 watt in past. Een oven vult 2500. Met een waterkoker van 2000 erbij loopt hij over.', 215, {},
  ['In de emmer past 3680 W. Een oven vult 2500 W.', em([[2500, VAK, 'oven']])],
  ['Een lamp van 10 W zie je bijna niet. Dat past er makkelijk bij.', em([[2500, VAK, 'oven'], [10, GEEL, 'lamp']])],
  ['Een waterkoker van 2000 W erbij? Samen meer dan 3680 W. De emmer loopt over en de automaat schakelt uit.', em([[2500, VAK, 'oven'], [2000, BLAUW, 'waterkoker']], 'te vol: automaat uit')], S);
const kring = { k: ['pad', 0, 0, { d: 'M60 140V50H300V140', b: 3 }], s0: ['stop', 60, 160, {}], b: L(60, 184, 240, 0, { d: 3 }), b2: L(300, 140, 0, 44, { d: 3 }) };
film('eh-kort', 'De stroom gaat door een lamp. Raken de draden elkaar, dan neemt bijna alle stroom de korte weg zonder rem.', 210, {},
  ['De stroom moet door de lamp. Die houdt de stroom tegen: er loopt niet te veel.', { ...kring, l: ['lamp', 300, 110, { g: 1.3 }], s: ['stroom', 0, 0, { p: [[60, 140], [60, 50], [300, 50], [300, 184], [60, 184]], n: 9, v: 40, draad: 0 }] }],
  ['De draden raken elkaar. Nu is er een korte weg zonder rem.', { ...kring, l: ['lamp', 300, 110, { g: 1.3, aan: 0 }], x: L(150, 50, 0, 134, { d: 5, k: ROOD }), t: T(164, 112, 'korte weg', { a: 'start', m: 17 }) }],
  ['Bijna alle stroom neemt die weg. De stroom wordt enorm groot. Dat heet kortsluiting.', { ...kring, l: ['lamp', 300, 110, { g: 1.3, aan: 0 }], x: L(150, 50, 0, 134, { d: 5, k: ROOD }), s: ['stroom', 0, 0, { p: [[60, 140], [60, 50], [150, 50], [150, 184], [60, 184]], n: 26, v: 150, draad: 0 }], t: T(164, 112, 'korte weg', { a: 'start', m: 17 }) }], S);
const lat = (id, x, h, w, n, k) => ({ [id]: ['blok', x, 178 - h / 2, { b: 60, h, k, rond: 0 }], ['w' + id]: T(x, 170 - h, w, { m: 16 }), ['n' + id]: T(x, 198, n, { m: 14 }) });
film('eh-grens', 'Drie balken: aardlekschakelaar 30 milliampère, gevaarlijk 100 milliampère, automaat 16000 milliampère.', 210, { v: L(30, 178, 300, 0) },
  ['Voor een mens is 100 mA al levensgevaarlijk.', { ...lat('b', 180, 12, '100 mA', 'gevaarlijk', ROOD) }],
  ['De automaat grijpt pas in boven 16 000 mA. Dat is veel te laat voor jou. (De balk past niet in beeld.)', { ...lat('b', 180, 12, '100 mA', 'gevaarlijk', ROOD), ...lat('c', 290, 140, '16 000 mA', 'automaat', GRIJS), br: ['pad', 290, 100, { d: 'M-36 6l18 -12l18 12l18 -12l18 12', b: 6, r: WIT }] }],
  ['De aardlekschakelaar grijpt in boven 30 mA. Alleen die is op tijd.', { ...lat('a', 70, 4, '30 mA', 'aardlek', VAK), ...lat('b', 180, 12, '100 mA', 'gevaarlijk', ROOD), ...lat('c', 290, 140, '16 000 mA', 'automaat', GRIJS), br: ['pad', 290, 100, { d: 'M-36 6l18 -12l18 12l18 -12l18 12', b: 6, r: WIT }] }], S);
const wasm = { m: ['blok', 120, 120, { b: 90, h: 100, k: WIT, rond: 6 }], t: ['bol', 120, 126, { r: 28, k: BLAUW }], g: L(20, 190, 320, 0), p: ['persoon', 250, 190, { g: 2, arm: 80 }] };
film('eh-nood', 'Een wasmachine met een aarddraad. Is er iets mis, dan gaat de stroom door de dikke koperdraad en niet door jou.', 215, wasm,
  ['Een wasmachine met een metalen kast. De aarddraad is een dikke koperdraad naar de grond.', { d: ['pad', 0, 0, { d: 'M75 150H44V206', b: 7, r: '#5d9b3a' }], t1: T(64, 60, 'aarddraad', { m: 16 }), q: P(50, 68, -4, 74) }],
  ['Meestal gebruikt de stroom hem niet, net als een nooduitgang. Nu komt er een losse draad tegen de kast.', { d: ['pad', 0, 0, { d: 'M75 150H44V206', b: 7, r: '#5d9b3a' }], x: ['pad', 150, 84, { d: 'M0 0l-8 10h12l-8 12', b: 3, r: ROOD }] }],
  ['De stroom gaat door de dikke koperdraad naar de grond. Dat is veel makkelijker dan door jou.', { d: ['pad', 0, 0, { d: 'M75 150H44V206', b: 7, r: '#5d9b3a' }], x: ['pad', 150, 84, { d: 'M0 0l-8 10h12l-8 12', b: 3, r: ROOD }], s: ['stroom', 0, 0, { p: [[110, 150], [44, 150], [44, 206]], n: 9, v: 60, draad: 0 }] }], S);
const gr = a => rij(3, i => ['g' + i, ['blok', 80 + i * 100, 60, { b: 70, h: 44, k: a[i] === 'x' ? '#f6c9c3' : a[i] ? GEEL : GRIJS, t: a[i] === 'x' ? 'klik!' : a[i] ? 'aan' : 'uit', m: 18 }]]);
const namen = { ...rij(3, i => ['n' + i, T(80 + i * 100, 104, 'groep ' + (i + 1), { m: 16 })]) };
film('eh-zoek', 'Zet de groepen één voor één aan. Bij groep 2 gaat het mis. Probeer daarna de stekkers van groep 2 één voor één.', 205, {},
  ['Alles staat uit. Zet groep 1 aan. Blijft alles goed? Dan ligt het niet aan groep 1.', { ...namen, ...gr([1, 0, 0]) }],
  ['Zet groep 2 aan. Alles valt uit. Daar zit dus de fout.', { ...namen, ...gr([1, 'x', 0]) }],
  ['Trek in groep 2 alle stekkers eruit. Doe ze er één voor één weer in.', { ...namen, ...gr([1, 1, 0]), ...rij(3, i => ['s' + i, ['stop', 110 + i * 70, 160, {}]]) }],
  ['Gaat het bij het tweede apparaat mis? Dan heb je de schuldige gevonden.', { ...namen, ...gr([1, 'x', 0]), ...rij(3, i => ['s' + i, ['stop', 110 + i * 70, 160, {}]]), c: ['bol', 180, 160, { r: 32, k: 'none' }] }], S);
