/* Animaties onder de hulpknoppen van Potentiële energie en stabiliteit (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI} = Math, rij = (n, g) => Array.from({length: n}, (_, i) => g(i));
const S = {soorten: {
  berg: () => `<path d="M-150 60C-90 60 -60 -70 0 -70S90 60 150 60z" fill="${GRIJS}" ${RAND}/>`,
  pad: r => `<path d="${r.d}" fill="none" stroke="${r.k}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${r.streep ? '7 7' : 'none'}"/>`,
  kom: r => `<path d="M-90 ${r.om ? 50 : -50}Q0 ${r.om ? -60 : 60} 90 ${r.om ? 50 : -50}" fill="none" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/>`,
  baan: () => `<path d="M-150 -96C-120 60 -60 70 -10 10S60 -40 90 -10S130 40 150 40" fill="none" stroke="${INKT}" stroke-width="4"/>`,
  stuk: r => `<circle r="${r.r}" fill="${WIT}" ${RAND}/><path d="${rij(25, i => { const x = (i / 12 - 1) * r.r * .92, u = x / r.r * r.z, y = -(u * u * .9 - .25 * u ** 3 - .2) * r.r / r.z; return y < -r.r * .75 ? '' : `L${f(x)} ${f(y)}`; }).join('').replace('L', 'M')}" fill="none" stroke="#c2410c" stroke-width="4"/>`,
  schaatser: r => { const a = r.a; return `<path d="M0 -30L-7 6M0 -30L7 6M0 -58L${-a} ${f(-60 + a * .1)}M0 -58L${a} ${f(-60 + a * .1)}" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><rect x="-8" y="-62" width="16" height="36" rx="6" fill="${VAK}" ${RAND}/><circle cy="-72" r="9" fill="#f3d3b3" ${RAND}/>`; },
  hamer: r => `<g transform="rotate(${f(r.h ?? klok.s * 200)})"><rect x="-8" y="-4" width="66" height="8" rx="3" fill="#d8b98a" ${RAND}/><rect x="-22" y="-18" width="20" height="36" rx="3" fill="${GRIJS}" ${RAND}/><circle cx="0" r="5" fill="#c2410c"/></g>`
}};
const vloer = L(20, 196, 320, 0);
film('pe-berg', 'Twee wandelaars gaan naar dezelfde top. De een neemt de steile weg, de ander de lange.', 210, {b: ['berg', 180, 130, {}]},
  ['Twee wandelaars staan onderaan. De een kiest steil, de ander een lange weg.', {a: ['persoon', 60, 188, {g: .7}], c: ['persoon', 300, 188, {g: .7, k: BLAUW}]}],
  ['Boven zijn ze allebei even hoog. De zwaartekracht kostte dus evenveel arbeid.', {a: ['persoon', 168, 62, {g: .7}], c: ['persoon', 194, 62, {g: .7, k: BLAUW}], v: ['oordeel', 180, 92, {ja: 1}]}],
  ['Ze slepen nu een slee mee. De lange weg geeft meer wrijving en kost meer.', {a: ['persoon', 110, 128, {g: .7}], c: ['persoon', 268, 158, {g: .7, k: BLAUW}], t: T(80, 30, 'korte weg', {m: 15}), u: T(290, 30, 'lange weg', {m: 15})}], S);
film('pe-baan', 'Een karretje op een achtbaan komt nooit hoger dan het begonnen is.', 215, {b: ['baan', 180, 130, {}]},
  ['Een karretje start links op een heuvel, uit stilstand.', {k: ['bol', 40, 78, {r: 10, k: VAK}], l: L(20, 78, 320, 0, {streep: 1, k: '#17703f', d: 2})}],
  ['Onderin gaat het hard. De afstand tot de groene lijn is de bewegingsenergie.', {k: ['bol', 105, 164, {r: 10, k: VAK}], l: L(20, 78, 320, 0, {streep: 1, k: '#17703f', d: 2}), v: L(105, 150, 0, -72, {k: '#1d4fd8', d: 5})}],
  ['Het haalt de volgende heuvel, want die is lager dan de groene lijn.', {k: ['bol', 222, 86, {r: 10, k: VAK}], l: L(20, 78, 320, 0, {streep: 1, k: '#17703f', d: 2})}], S);
film('pe-kom', 'Een knikker in een kom rolt terug. Een knikker op een omgekeerde kom rolt weg.', 200, {},
  ['Leg een knikker in een kom. Onderin blijft hij liggen.', {k: ['kom', 180, 110, {}], b: ['bol', 180, 103, {r: 11, k: VAK}]}],
  ['Geef hem een duwtje. Hij rolt vanzelf terug: stabiel.', {k: ['kom', 180, 110, {}], b: ['bol', 228, 88, {r: 11, k: VAK}], p: P(224, 62, -44, 14)}],
  ['Zet de kom op zijn kop. Bovenop ligt de knikker ook stil.', {o: ['kom', 180, 110, {om: 1}], b: ['bol', 180, 93, {r: 11, k: VAK}]}],
  ['Een klein duwtje en hij rolt weg. Dat is labiel.', {o: ['kom', 180, 110, {om: 1}], b: ['bol', 250, 123, {r: 11, k: VAK}], p: P(262, 100, 38, 32)}], S);
film('pe-zoom', 'Kijk door een vergrootglas naar een dal. Van dichtbij is elk dal een parabool.', 215, {},
  ['Dit dal is scheef. De ene kant is steiler dan de andere.', {s: ['stuk', 180, 110, {r: 90, z: 2.1}]}],
  ['Zoom in op de bodem. Het verschil tussen links en rechts wordt kleiner.', {s: ['stuk', 180, 110, {r: 90, z: 1}]}],
  ['Van heel dichtbij zie je een gewone parabool. Daar reken je mee als een veer.', {s: ['stuk', 180, 110, {r: 90, z: .5}]}], S);
film('pe-schaats', 'Een schaatser trekt de armen in. Dat kost kracht, want de draaiing duwt naar buiten.', 200, {g: vloer},
  ['Een schaatser draait met de armen wijd.', {s: ['schaatser', 180, 190, {a: 52}]}],
  ['De armen intrekken kost moeite. De draaiing werkt als een wand die terugduwt.', {s: ['schaatser', 180, 190, {a: 26}], p: P(212, 128, 34, 0), q: P(148, 128, -34, 0)}],
  ['Heel dichtbij wordt die wand enorm steil. Daarom komt een planeet nooit in de zon.', {s: ['schaatser', 180, 190, {a: 11}], p: P(196, 128, 80, 0), q: P(164, 128, -80, 0)}], S);
film('pe-hamer', 'Een hamer die je weggooit, tolt rond. Eén punt volgt een gladde boog.', 215, {boog: ['pad', 0, 0, {d: 'M30 190Q180 -90 330 190', k: GRIJS, streep: 1}]},
  ['Je gooit een hamer schuin omhoog. Hij tolt om zijn as.', {h: ['hamer', 52, 152, {}]}],
  ['De steel zwaait alle kanten op. De rode stip volgt een gladde boog.', {h: ['hamer', 180, 50, {}]}],
  ['Die stip is het massamiddelpunt. Het ligt dicht bij de zware kop.', {h: ['hamer', 300, 136, {}], t: T(180, 205, 'massamiddelpunt', {m: 15})}], S);
