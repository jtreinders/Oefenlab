/* Animaties onder de hulpknoppen van Statica (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, f} from '../../natuurkunde/hulpbouw.js';
const {sin} = Math, HOUT = '#d8b98a', rij = (n, g) => Array.from({length: n}, (_, i) => g(i));
const S = {soorten: {
  trapper: r => `<g transform="rotate(${f(r.h)})"><rect x="0" y="-6" width="80" height="12" rx="5" fill="${GRIJS}" ${RAND}/><g transform="translate(80) rotate(${f(-r.h)})"><rect x="-18" y="-5" width="36" height="10" rx="3" fill="${INKT}"/></g></g><circle r="16" fill="${WIT}" ${RAND}/><circle r="5" fill="${INKT}"/>`,
  plank: r => `<path d="M${f(-r.b / 2)} 0Q0 ${f(r.z || 0)} ${f(r.b / 2)} ${f(r.e || 0)}" fill="none" stroke="${INKT}" stroke-width="13"/><path d="M${f(-r.b / 2)} 0Q0 ${f(r.z || 0)} ${f(r.b / 2)} ${f(r.e || 0)}" fill="none" stroke="${HOUT}" stroke-width="9"/>`,
  poot: () => `<path d="M0 6L-14 44H14z" fill="${GRIJS}" ${RAND}/>`,
  boeken: r => rij(Math.round(r.n), i => `<rect x="${f(-r.b / 2 + i * r.b / Math.round(r.n))}" y="-40" width="${f(r.b / Math.round(r.n) - 1)}" height="40" fill="${i % 2 ? '#9dc1e8' : VAK}" ${RAND}/>`).join(''),
  spons: r => `<rect x="${f(-r.b / 2)}" y="-22" width="${f(r.b)}" height="44" rx="4" fill="#fde68a" ${RAND}/>${[-.3, .1, .35].map((u, i) => `<circle cx="${f(u * r.b)}" cy="${[-8, 9, -4][i]}" r="4" fill="#e9c95a"/>`).join('')}`,
  raam: r => `<path d="M-60 60H60L${f(60 + r.sch)} -50H${f(-60 + r.sch)}z" fill="none" stroke="${HOUT}" stroke-width="10" stroke-linejoin="round"/>${r.d ? `<path d="M-60 60L${f(60 + r.sch)} -50" stroke="${VAK}" stroke-width="8"/>` : ''}${[[-60, 60], [60, 60], [60 + r.sch, -50], [-60 + r.sch, -50]].map(([x, y]) => `<circle cx="${f(x)}" cy="${y}" r="6" fill="${WIT}" ${RAND}/>`).join('')}`,
  trap: r => `<g transform="rotate(${f(r.h)})"><path d="M-6 0V-150M6 0V-150${rij(8, i => `M-6 ${-15 - i * 17}H6`).join('')}" stroke="${INKT}" stroke-width="3"/><circle cy="${f(-150 * r.p)}" cx="-12" r="10" fill="${VAK}" ${RAND}/></g>`,
  bolder: r => `<path d="M-20 -44V50H20V-44" fill="${GRIJS}" ${RAND}/><ellipse cy="-46" rx="28" ry="10" fill="${GRIJS}" ${RAND}/>${rij(Math.round(r.n), i => `<path d="M-20 ${-20 + i * 14}Q0 ${-8 + i * 14} 20 ${-20 + i * 14}" fill="none" stroke="#a16207" stroke-width="6"/>`).join('')}<path d="M20 -18L170 ${f(-30 + 2 * sin(klok.s * 3))}M-20 ${f(-20 + 14 * (r.n - 1))}L-104 16" stroke="#a16207" stroke-width="5"/>`,
  schip: r => `<g transform="translate(0 ${f(3 * sin(klok.s * 2))})"><path d="M-60 -22H60L44 14H-46z" fill="${BLAUW}" ${RAND}/><rect x="0" y="-44" width="34" height="22" fill="${WIT}" ${RAND}/></g>`
}};
const vloer = L(20, 178, 320, 0);
film('st-trapper', 'Duw op de trapper van een fiets. Staat de crank recht omhoog, dan helpt duwen niet.', 210, {},
  ['De crank staat horizontaal. Je duwt omlaag en hij draait makkelijk.', {t: ['trapper', 130, 110, {h: 0}], p: P(210, 50, 0, 48), a: L(130, 168, 80, 0, {k: VAK, d: 4}), b: T(170, 192, 'lange arm', {m: 15})}],
  ['De crank staat schuin. De werklijn komt dichter bij de as.', {t: ['trapper', 130, 110, {h: -55}], p: P(176, -6, 0, 42), a: L(130, 168, 46, 0, {k: VAK, d: 4}), b: T(160, 192, 'korte arm', {m: 15})}],
  ['Recht omhoog gaat de kracht door de as. De arm is nul en er draait niets.', {t: ['trapper', 130, 124, {h: -90}], p: P(130, -6, 0, 42), b: T(190, 192, 'geen arm', {m: 15})}], S);
film('st-plank', 'Iemand loopt over een plank op twee schragen. De schraag waar hij dichtbij is, draagt het meest.', 200, {l: ['poot', 60, 130, {}], r: ['poot', 300, 130, {}], b: ['plank', 180, 130, {b: 280}]},
  ['Iemand staat in het midden van een plank. Beide schragen dragen evenveel.', {m: ['persoon', 180, 124, {}], p: P(60, 192, 0, -28), q: P(300, 192, 0, -28)}],
  ['Hij loopt naar links. De linker schraag draagt nu meer.', {m: ['persoon', 100, 124, {loop: 1}], p: P(60, 198, 0, -44), q: P(300, 192, 0, -14)}],
  ['Hij staat recht boven de schraag. De andere schraag draagt niets van hem.', {m: ['persoon', 60, 124, {}], p: P(60, 200, 0, -54)}], S);
film('st-boeken', 'Een rij boeken op een plank kun je vervangen door één stapel in het zwaartepunt.', 200, {l: ['poot', 60, 130, {}], r: ['poot', 300, 130, {}], b: ['plank', 180, 130, {b: 280}]},
  ['Op een plank staat een rij boeken. Ze drukken over de hele lengte.', {k: ['boeken', 180, 124, {n: 10, b: 200}]}],
  ['Schuif ze in gedachten naar het midden. De schragen merken geen verschil.', {k: ['boeken', 180, 124, {n: 10, b: 90}]}],
  ['Reken daarom met één kracht in het zwaartepunt van de rij.', {p: P(180, 50, 0, 70), t: T(206, 74, 'alle boeken samen', {m: 15, a: 'start'})}], S);
film('st-spons', 'Snijd een sponsbalk door. Je handen moeten nu doen wat het materiaal eerst deed.', 200, {},
  ['Een balk van schuim ligt op twee punten en draagt een gewicht.', {a: ['spons', 180, 110, {b: 240}], l: ['poot', 76, 128, {}], r: ['poot', 284, 128, {}], p: P(230, 40, 0, 46)}],
  ['Snijd hem door. Beide stukken vallen omlaag.', {a: ['spons', 110, 136, {b: 110}], c: ['spons', 250, 136, {b: 110}], p: P(250, 64, 0, 46)}],
  ['Je houdt het linker stuk vast. Je moet duwen én draaien. Dat zijn V en M.', {a: ['spons', 110, 110, {b: 110}], l: ['poot', 76, 128, {}], v: P(182, 84, 0, 50), t: T(222, 114, 'V', {a: 'start'}), m: ['pad', 170, 110, {d: 'M12 34Q52 0 12 -38', b: 3, r: '#6d28d9'}], u: T(214, 82, 'en M', {a: 'start'})}], S);
film('st-duik', 'Een duikplank buigt omlaag. De bovenkant wordt uitgerekt.', 200, {m: ['pad', 50, 100, {d: 'M-30 -40H10V60H-30z', k: GRIJS}]},
  ['Een duikplank zit aan één kant vast. Hij is nog recht.', {p: ['plank', 190, 100, {b: 260}]}],
  ['Iemand loopt naar het eind. De plank buigt en trekt aan de bevestiging.', {p: ['plank', 190, 100, {b: 260, z: 4, e: 44}], m2: ['persoon', 306, 136, {loop: 1}]}],
  ['De bovenkant wordt langer: trek. De onderkant wordt korter: druk.', {p: ['plank', 190, 100, {b: 260, z: 4, e: 44}], a: T(150, 78, '← trek →', {m: 16}), b: T(150, 138, '→ druk ←', {m: 16})}], S);
film('st-raam', 'Een vierkant van latten zakt scheef. Met een schuine lat erbij is het stevig.', 200, {},
  ['Maak een vierkant van vier latten met scharnieren in de hoeken.', {r: ['raam', 180, 110, {sch: 0}]}],
  ['Duw ertegen. Het vierkant zakt scheef, ook al breekt er niets.', {r: ['raam', 180, 110, {sch: 50}], p: P(66, 60, 54, 0)}],
  ['Zet er een schuine lat in. Nu zijn het twee driehoeken. Die kunnen niet vervormen.', {r: ['raam', 180, 110, {sch: 0, d: 1}], p: P(56, 60, 54, 0)}], S);
film('st-trap', 'Hoe hoger je op een ladder klimt, hoe harder de voet wil wegglijden.', 200, {g: vloer, m: L(110, 20, 0, 158)},
  ['Je staat laag op een ladder. De voet wil maar een beetje wegglijden.', {t: ['trap', 190, 176, {h: -31, p: .25}], p: P(200, 190, 26, 0)}],
  ['Je klimt hoger. De voet wil harder naar buiten.', {t: ['trap', 190, 176, {h: -31, p: .8}], p: P(200, 190, 66, 0)}],
  ['Zet de ladder steiler. De voet wil nu veel minder ver weg.', {t: ['trap', 150, 176, {h: -14, p: .8}], p: P(160, 190, 26, 0)}], S);
film('st-bolder', 'Een touw met een paar slagen om een bolder houdt een schip tegen.', 200, {},
  ['Een touw ligt met één slag om een bolder. Het schip trekt hard.', {b: ['bolder', 130, 110, {n: 1}], s: ['schip', 300, 90, {}], m: ['persoon', 30, 168, {arm: 80}]}],
  ['Met twee slagen is er twee keer zoveel contact. Jij voelt veel minder.', {b: ['bolder', 130, 110, {n: 2}], s: ['schip', 300, 90, {}], m: ['persoon', 30, 168, {arm: 70}]}],
  ['Met vier slagen houd je het schip met één hand.', {b: ['bolder', 130, 110, {n: 4}], s: ['schip', 300, 90, {}], m: ['persoon', 30, 168, {arm: 60}]}], S);
