/* Animaties onder de hulpknoppen van Geluid (LABSTIJL.md §7a). De teksten staan in geluidlab-uitleghulp.js, de bouwstenen in hulpbouw.js. */
import { film, rij, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, HUID, f } from './hulpbouw.js';
/* Rij deeltjes waar steeds een duw doorheen gaat. v = snelheid van de duw, veer = 1: aan elkaar vast. */
const duw = r => { const u = (klok.s * r.v) % (r.n + 3), x = Array.from({ length: r.n }, (_, i) => i * r.d + 9 * Math.exp(-(((i - u) / 1.1) ** 2))); return (r.veer ? x.slice(1).map((q, i) => `<path d="M${f(x[i])} 0L${f(q)} 0" stroke="${INKT}" stroke-width="4"/>`).join('') : '') + x.map((q, i) => `<circle cx="${f(q)}" r="10" fill="${Math.abs(i - u) < 1 ? VAK : BLAUW}" ${RAND}/>`).join(''); };
/* Het oor van buiten naar binnen: deel 1 opvangen, 2 doorgeven, 3 vertalen. */
const oor = r => { const a = n => r.deel === n || r.deel === 0 ? 1 : .22, t = 2 * Math.sin(klok.s * 14); return `<g opacity="${a(1)}"><path d="M-130 46Q-160 10 -150 -40Q-138 -78 -104 -70Q-76 -62 -84 -26L-20 -20V14L-88 12Q-100 60 -130 46z" fill="${HUID}" ${RAND}/><path d="M-128 26Q-142 -4 -130 -36Q-118 -56 -104 -46" fill="none" ${RAND}/></g>
<g opacity="${a(2)}"><path d="M${f(-16 + t)} -26Q${f(-6 + t)} -4 ${f(-16 + t)} 20" fill="none" stroke="${VAK}" stroke-width="6"/><path d="M${f(-8 + t)} -4L${f(12 + t)} -24L${f(28 + t)} -8L${f(46 + t)} -6" fill="none" stroke="${INKT}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></g>
<g opacity="${a(3)}"><path d="M54 -6a30 30 0 1 1 30 30a22 22 0 1 1 20 -30a14 14 0 1 1 -24 -4" fill="none" stroke="${BLAUW}" stroke-width="11"/><path d="M54 -6a30 30 0 1 1 30 30a22 22 0 1 1 20 -30a14 14 0 1 1 -24 -4" fill="none" ${RAND}/><path d="M112 14Q136 30 160 26" fill="none" stroke="#c98500" stroke-width="7"/></g>`; };
const muur = () => `<rect x="0" y="-80" width="18" height="160" fill="#c98a4b" ${RAND}/>${[-50, -20, 10, 40].map(y => `<path d="M0 ${y}h18" ${RAND}/>`).join('')}`;
const S = { soorten: { duw, oor, muur } };
const water = n => ({ w: ['blok', 180, 90, { b: 340, h: 90, k: '#cfe2f7', rond: 4 }], b: ['blok', 26, 90, { b: 18, h: 40, k: VAK }], ...rij(n, i => ['s' + i, P(38 + i * 98, 90, 92, 0)]), ...rij(n, i => ['t' + i, T(84 + i * 98, 76, '1480 m', { m: 16 })]), u: T(180, 168, `na ${n} s: ${n} × 1480 = ${1480 * n} m`, { m: 18 }) });
film('ge-water', 'Geluid in water. Elke seconde komt er 1480 meter bij. Na 3 seconden is dat 4440 meter.', 190, {},
  ['Geluid in water legt elke seconde 1480 m af.', water(1)], ['Na 2 seconden is dat twee keer zo ver.', water(2)], ['Na 3 seconden drie keer zo ver.', water(3)],
  ['Zoek je de tijd? Tel hoe vaak 1480 m in de afstand past. In 7400 m past het 5 keer: 5 s.', { ...water(3), u: T(180, 168, '7400 : 1480 = 5 s', { m: 20 }) }], S);
film('ge-ijzer', 'In ijzer zitten de deeltjes vast aan elkaar en gaat een duw snel door. In lucht gaat het langzamer.', 200, {},
  ['Boven ijzer: de deeltjes zitten stevig aan elkaar. Een duw is meteen bij de buur.', { a: ['duw', 40, 60, { n: 13, d: 23, v: 11, veer: 1 }], t: T(40, 32, 'ijzer', { a: 'start', m: 17 }) }],
  ['Onder lucht: een deeltje vliegt eerst een stukje voordat het een ander raakt. Dat kost tijd.', { a: ['duw', 40, 60, { n: 13, d: 23, v: 11, veer: 1 }], t: T(40, 32, 'ijzer', { a: 'start', m: 17 }), b: ['duw', 40, 150, { n: 7, d: 46, v: 1.2 }], u: T(40, 122, 'lucht', { a: 'start', m: 17 }) }],
  ['In het echt gaat geluid in ijzer ongeveer 15 keer zo snel als in lucht.', { a: ['duw', 40, 60, { n: 13, d: 23, v: 11, veer: 1 }], t: T(40, 32, 'ijzer: ongeveer 5100 m/s', { a: 'start', m: 17 }), b: ['duw', 40, 150, { n: 7, d: 46, v: 1.2 }], u: T(40, 122, 'lucht: ongeveer 340 m/s', { a: 'start', m: 17 }) }], S);
film('ge-groepen', 'Het oor in drie groepen: opvangen, doorgeven en vertalen.', 200, {},
  ['1. Opvangen: de oorschelp en de gehoorgang vangen het geluid op.', { o: ['oor', 180, 96, { deel: 1 }], t: T(100, 186, '1. opvangen', { m: 18 }) }],
  ['2. Doorgeven: het trommelvlies en de gehoorbeentjes trillen mee.', { o: ['oor', 180, 96, { deel: 2 }], t: T(190, 186, '2. doorgeven', { m: 18 }) }],
  ['3. Vertalen: het slakkenhuis maakt van de trilling een signaal. De gehoorzenuw brengt het weg.', { o: ['oor', 180, 96, { deel: 3 }], t: T(270, 186, '3. vertalen', { m: 18 }), p: P(326, 108, 26, 0) }],
  ['Alles samen, van buiten naar binnen.', { o: ['oor', 180, 96, { deel: 0 }], p: P(40, 186, 280, 0) }], S);
const scherm = { ...rij(11, i => ['v' + i, L(30 + i * 30, 20, 0, 90, { d: 1, k: '#b9c2cf' })]), ...rij(4, i => ['h' + i, L(30, 20 + i * 30, 300, 0, { d: 1, k: '#b9c2cf' })]), g: ['pad', 30, 65, { d: 'M0 0' + 'q37.5 -70 75 0t75 0t75 0t75 0', b: 3, r: '#2b6cb0' }] };
film('ge-hokjes', 'Eén trilling is 5 hokjes van 10 milliseconde. Dat is 50 milliseconde, dus 0,05 seconde. Dat past 20 keer in een seconde.', 205, scherm,
  ['Tel hoeveel hokjes één trilling breed is: 5. Elk hokje is 10 ms.', { p: P(30, 126, 146, 0), t: T(103, 150, '5 × 10 = 50 ms', { m: 17 }) }],
  ['De formule wil seconden. Deel door 1000: 50 ms = 0,05 s.', { p: P(30, 126, 146, 0), t: T(103, 150, '0,05 s', { m: 17 }) }],
  ['Hoeveel van die trillingen passen in één seconde? 1 : 0,05 = 20. De frequentie is 20 Hz.', { p: P(30, 126, 146, 0), t: T(103, 150, '0,05 s', { m: 17 }), u: T(180, 186, '1 : 0,05 = 20 Hz', { m: 20 }) }], S);
film('ge-heenterug', 'Geluid gaat naar een muur op 102 meter en weer terug. De hele weg is 204 meter.', 200, { m: ['persoon', 40, 160, { g: 1.8, arm: 60 }], w: ['muur', 320, 90, {}], g: L(10, 162, 340, 0) },
  ['Je roept. Het geluid gaat naar de muur: 102 m.', { h: P(66, 70, 244, 0), t: T(190, 58, 'heen: 102 m', { m: 17 }) }],
  ['Het kaatst terug: nog eens 102 m. De hele weg is 204 m.', { h: P(66, 70, 244, 0), t: T(190, 58, 'heen: 102 m', { m: 17 }), k: P(310, 100, -222, 0, { k: '#2b6cb0' }), u: T(190, 124, 'terug: 102 m', { m: 17 }) }],
  ['Je hoort de echo na 204 : 340 = 0,6 s. Weet je de tijd, reken dan eerst de hele weg uit en deel door 2.', { h: P(66, 70, 244, 0), k: P(310, 100, -222, 0, { k: '#2b6cb0' }), t: T(180, 188, '204 : 340 = 0,6 s', { m: 20 }) }], S);
/* Zand met een kuil en een berg van dezelfde vorm. dx = plek van de berg, in = 1: de berg zakt in de kuil. */
const bult = x => 34 * Math.exp(-((x / 30) ** 2));
const zand = r => { let d = 'M-160 60V0'; for (let x = -160; x <= 160; x += 4) d += `L${x} ${f(r.kuil * bult(x + 60) - r.berg * bult(x - r.dx))}`; return `<path d="${d}V60z" fill="#ecd29a" ${RAND}/>`; };
/* Twee golven over elkaar: het lawaai en het omgekeerde antigeluid, dat r.te px te laat is. */
const paar = r => { const y = (x, s) => 26 * Math.sin(2 * Math.PI * (x - s) / r.l), pad = g => { let d = ''; for (let x = 0; x <= 300; x += 3) d += `${x ? 'L' : 'M'}${x} ${f(g(x))}`; return d; }, k = klok.s * 14; return `<path d="${pad(x => -y(x - k, 0))}" fill="none" stroke="${INKT}" stroke-width="3"/><path d="${pad(x => y(x - k, r.te))}" fill="none" stroke="${BLAUW}" stroke-width="3" stroke-dasharray="8 5"/><path d="M0 74H300" stroke="${GRIJS}" stroke-width="2"/><path d="${pad(x => 74 - y(x - k, 0) + y(x - k, r.te))}" fill="none" stroke="${VAK}" stroke-width="4"/>`; };
const A = { soorten: { zand, paar } };
film('ge-kuil', 'Een kuil en een berg zand van dezelfde grootte. Samen worden ze vlak.', 190, {},
  ['Hier is een kuil in het zand. Dat is een dal in de golf.', { z: ['zand', 180, 110, { kuil: 1, berg: 0, dx: 70 }] }],
  ['En hier is een berg van precies dezelfde grootte. Dat is een top.', { z: ['zand', 180, 110, { kuil: 1, berg: 1, dx: 70 }] }],
  ['Schuif de berg in de kuil. Alles is vlak. Een top en een dal heffen elkaar op.', { z: ['zand', 180, 110, { kuil: 1, berg: 1, dx: -60 }], t: T(180, 60, 'vlak: stilte', { m: 18 }) }],
  ['Komt de berg op de verkeerde plek, dan blijft er een kuil en een berg over.', { z: ['zand', 180, 110, { kuil: 1, berg: 1, dx: -24 }], t: T(180, 60, 'past niet', { m: 18 }) }], A);
film('ge-telaat', 'Bij een lage toon valt een klein beetje te laat bijna niet op. Bij een hoge toon past het antigeluid niet meer.', 200, { u: T(30, 186, 'oranje: wat je hoort', { a: 'start', m: 16 }) },
  ['Een lage toon. Het antigeluid (gestippeld) komt een klein beetje te laat. Er blijft bijna niets over.', { p: ['paar', 30, 66, { l: 240, te: 5 }], t: T(180, 26, 'lage toon', { m: 18 }) }],
  ['Een hogere toon, met dezelfde vertraging. Er blijft meer over.', { p: ['paar', 30, 66, { l: 80, te: 5 }], t: T(180, 26, 'hogere toon', { m: 18 }) }],
  ['Een hoge toon. Nu is dezelfde vertraging een groot deel van de trilling. Het geluid gaat niet weg.', { p: ['paar', 30, 66, { l: 30, te: 5 }], t: T(180, 26, 'hoge toon', { m: 18 }) }], A);
