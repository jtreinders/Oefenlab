/* Animaties onder de hulpknoppen van Bewegingsvergelijkingen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI} = Math;
const S = {soorten: {
  kar: r => `<g transform="rotate(${f(r.h || 0)})"><rect x="-26" y="-30" width="52" height="20" rx="4" fill="${r.k || VAK}" ${RAND}/><circle cx="-15" cy="-7" r="7" fill="${INKT}"/><circle cx="15" cy="-7" r="7" fill="${INKT}"/></g>`,
  blokh: r => `<g transform="rotate(${f(r.h || 0)})"><rect x="-28" y="-36" width="56" height="36" rx="3" fill="${r.k || VAK}" ${RAND}/></g>`,
  plank: r => `<path d="M0 0L${f(-230 * cos(r.h * PI / 180))} ${f(-230 * sin(r.h * PI / 180))}" stroke="${INKT}" stroke-width="6" stroke-linecap="round"/>`,
  emmer: r => { const h = r.h * PI / 180; return `<path d="M0 0L${f(74 * sin(h))} ${f(74 * cos(h))}" stroke="${INKT}" stroke-width="2.4"/><g transform="translate(${f(74 * sin(h))} ${f(74 * cos(h))}) rotate(${f(-r.h)})"><path d="M-15 0L-11 30H11L15 0z" fill="${WIT}" ${RAND}/><path d="M-14 9L-11 30H11L14 9z" fill="${BLAUW}"/></g>`; },
  schip: r => `<path d="M-60 0H60L46 22H-46z" fill="${GRIJS}" ${RAND}/>${Array.from({length: r.n}, (_, i) => `<circle cx="${-34 + 17 * (i % 5)}" cy="${-9 - 15 * Math.floor(i / 5)}" r="8" fill="${VAK}" ${RAND}/>`).join('')}`,
  golfjes: () => `<path d="M0 0${Array.from({length: 15}, (_, i) => `q6 ${i % 2 ? 6 : -6} 12 0t12 0`).join('')}" fill="none" stroke="${BLAUW}" stroke-width="3"/>`,
  plaat: r => `<g transform="rotate(${f(r.h)})"><circle r="78" fill="${WIT}" ${RAND}/><path d="M0 -78V78M-78 0H78" stroke="${GRIJS}" stroke-width="2"/>${r.p ? `<path d="M0 0${Array.from({length: 21}, (_, i) => { const u = i / 20 * r.u, a = u * 70 * PI / 180; return `L${f(74 * u * sin(a))} ${f(-74 * u * cos(a))}`; }).join('')}" fill="none" stroke="#c2410c" stroke-width="3.5"/>` : ''}</g>`
}}, vloer = L(20, 196, 320, 0);
film('bv-koorde', 'Steeds kortere stukjes van een kromme weg lijken steeds meer op een rechte lijn.', 210, {w: ['pad', 30, 180, {d: 'M0 0Q150 -10 250 -150', b: 3, r: GRIJS}], s: ['bol', 30, 180, {r: 7, k: VAK}]},
  ['Je loopt een minuut. De rechte lijn van begin naar eind snijdt de bocht af.', {p: P(30, 180, 244, -142, {k: '#c2410c'}), t: T(120, 70, 'een minuut')}],
  ['Kijk je naar tien seconden, dan ligt de rechte lijn al dicht bij de weg.', {p: P(30, 180, 130, -28, {k: '#c2410c'}), t: T(120, 70, 'tien seconden')}],
  ['In een heel klein moment vallen ze samen. Dat is de richting waarin je nu loopt.', {p: P(30, 180, 46, -4, {k: '#1d4fd8'}), t: T(120, 70, 'nu')}], S);
film('bv-plank', 'Een blok op een plank. Til je de plank steeds hoger, dan gaat het blok opeens glijden.', 215, {g: vloer},
  ['De plank ligt vlak. Er trekt niets opzij aan het blok. De wrijving is nul.', {p: ['plank', 300, 190, {h: 0}], b: ['blokh', 130, 187, {h: 0}]}],
  ['Je tilt de plank op. De wrijving groeit precies mee. Het blok blijft liggen.', {p: ['plank', 300, 190, {h: 15}], b: ['blokh', 130, 141, {h: 15}], w: P(122, 110, -40, -11)}],
  ['De plank is te steil. De wrijving zit op haar maximum en het blok glijdt weg.', {p: ['plank', 300, 190, {h: 28}], b: ['blokh', 232, 150, {h: 28}], w: P(210, 118, -34, -18)}], S);
film('bv-trein', 'Twee karren aan een touw: het touw hoeft alleen de achterste kar te trekken.', 200, {g: vloer},
  ['Je trekt twee karren die aan elkaar vastzitten. Ze versnellen samen.', {a: ['kar', 100, 194, {}], b: ['kar', 210, 194, {k: BLAUW}], t: L(126, 174, 58, 0), p: P(238, 174, 70, 0), n: T(275, 160, 'jij')}],
  ['Kijk nu alleen naar de achterste kar. Het touw is de enige kracht vooruit.', {a: ['kar', 100, 194, {}], p: P(128, 174, 42, 0), n: T(152, 160, 'touw')}],
  ['Het touw trekt dus minder hard dan jij. Het hoeft maar één kar te versnellen.', {a: ['kar', 130, 194, {}], b: ['kar', 240, 194, {k: BLAUW}], t: L(156, 174, 58, 0), p: P(268, 174, 70, 0), q: P(158, 158, 38, 0, {k: '#1d4fd8'})}], S);
film('bv-hand', 'Je steekt je hand uit het raam van een auto. Hoe harder je rijdt, hoe harder de lucht duwt.', 200, {g: vloer},
  ['Je rijdt langzaam met je hand uit het raam. Je voelt weinig.', {a: ['auto', 150, 196, {g: 1.5, rij: 1}], w: P(330, 140, -30, 0, {k: '#1d4fd8'}), t: T(300, 90, '30 km/h')}],
  ['Je rijdt twee keer zo hard. De lucht duwt nu vier keer zo hard.', {a: ['auto', 150, 196, {g: 1.5, rij: 2}], w: P(340, 140, -120, 0, {k: '#1d4fd8'}), t: T(300, 90, '60 km/h')}],
  ['Op de topsnelheid duwt de lucht even hard terug als de motor vooruit.', {a: ['auto', 150, 196, {g: 1.5, rij: 3}], w: P(345, 140, -125, 0, {k: '#1d4fd8'}), v: P(10, 170, 72, 0), t: T(290, 90, 'topsnelheid')}], S);
film('bv-emmer', 'Een emmer water aan een touw. Zwaai je snel genoeg, dan blijft het water erin.', 215, {h: ['bol', 180, 108, {r: 6, k: INKT}]},
  ['Je zwaait een emmer water rond. Onderaan trekt het touw hard omhoog.', {e: ['emmer', 180, 108, {h: 0}], p: P(200, 176, 0, -56)}],
  ['Bovenaan valt het water ook. Maar de emmer valt even hard mee de bocht door.', {e: ['emmer', 180, 108, {h: 180}], p: P(206, 20, 0, 44, {k: '#1d4fd8'})}],
  ['Zwaai je te langzaam, dan is de bocht te ruim voor de val. Het water valt eruit.', {e: ['emmer', 180, 108, {h: 150}], d: ['stroom', 226, 30, {p: [[0, 0], [14, 40], [20, 110]], n: 5, v: 60, draad: 0}]}], S);
film('bv-boot', 'Gooi je ballen van een bootje, dan gaat het bootje de andere kant op.', 200, {g: ['golfjes', 0, 176, {}]},
  ['Je ligt stil met een boot vol zware ballen.', {b: ['schip', 180, 150, {n: 10}]}],
  ['Je gooit een bal naar achteren. De boot krijgt een duwtje vooruit.', {b: ['schip', 196, 150, {n: 9}], k: ['bol', 70, 110, {r: 8, k: VAK}], p: P(92, 110, -40, 0)}],
  ['De boot wordt steeds lichter. De laatste ballen geven dus het grootste duwtje.', {b: ['schip', 262, 150, {n: 2}], k: ['bol', 120, 110, {r: 8, k: VAK}], p: P(142, 110, -40, 0), q: P(278, 110, 62, 0, {k: '#1d4fd8'})}], S);
film('bv-papier', 'Trek een rechte streep op een draaiend stuk papier. Op het papier staat een kromme lijn.', 215, {},
  ['Leg een rond papier op een draaischijf en zet je stift in het midden.', {p: ['plaat', 180, 112, {h: 0, u: 0}], s: ['bol', 180, 112, {r: 6, k: INKT}]}],
  ['De schijf draait. Jij trekt je stift in een rechte lijn naar boven.', {p: ['plaat', 180, 112, {h: -35, p: 1, u: .5}], s: ['bol', 180, 75, {r: 6, k: INKT}], l: L(180, 112, 0, -37, {streep: 1})}],
  ['Je hand ging rechtdoor. Toch staat er op het papier een kromme lijn.', {p: ['plaat', 180, 112, {h: -70, p: 1, u: 1}], s: ['bol', 180, 38, {r: 6, k: INKT}], l: L(180, 112, 0, -74, {streep: 1})}], S);
