/* Animaties onder de hulpknoppen van Demping, koppeling en Lagrange (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, exp, PI} = Math, rij = (n, g) => Array.from({length: n}, (_, i) => g(i)), HUID = '#f3d3b3';
const S = {soorten: {
  deur: r => { const t = klok.s % 4, h = r.soort === 'vast' ? 60 : r.soort === 'zwaai' ? 60 * exp(-.5 * t) * cos(4 * t) : r.soort === 'traag' ? 60 * exp(-.25 * t) : 60 * (1 + 2.4 * t) * exp(-2.4 * t); return `<path d="M-60 0H0M110 0H170" stroke="${INKT}" stroke-width="9"/><g transform="rotate(${f(-h)})"><rect x="0" y="-4" width="108" height="8" fill="#d8b98a" ${RAND}/></g><circle r="5" fill="${INKT}"/>`; },
  schommel: r => { const h = r.a * sin(klok.s * 2.4), x = 120 * sin(h * PI / 180), y = 120 * cos(h * PI / 180); return `<path d="M-70 130L-50 0H50L70 130" fill="none" stroke="${GRIJS}" stroke-width="6"/><path d="M0 0L${f(x)} ${f(y)}" stroke="${INKT}" stroke-width="3"/><g transform="translate(${f(x)} ${f(y)}) rotate(${f(-h)})"><rect x="-14" y="-3" width="28" height="6" fill="#d8b98a" ${RAND}/><rect x="-7" y="-28" width="14" height="25" rx="6" fill="${VAK}" ${RAND}/><circle cy="-36" r="8" fill="${HUID}" ${RAND}/></g>`; },
  duo: r => { const s = klok.s, a = 24, slow = .35, p = r.soort === 'mee' ? a * cos(3 * s) : r.soort === 'tegen' ? a * cos(3.6 * s) : a * cos(slow * s + r.f) * cos(3 * s), q = r.soort === 'mee' ? p : r.soort === 'tegen' ? -p : a * sin(slow * s + r.f) * sin(3 * s), arm = (x, h, k) => `<g transform="translate(${x} 0) rotate(${f(-h)})"><path d="M0 0V95" stroke="${INKT}" stroke-width="2.5"/><circle cy="104" r="14" fill="${k}" ${RAND}/></g>`; return `<path d="M-130 0Q0 18 130 0" fill="none" stroke="#a16207" stroke-width="4"/>${arm(-55, p, VAK)}${arm(55, q, BLAUW)}`; },
  spoor: () => `<path d="M-150 40C-90 -60 -30 70 30 0S120 -50 150 10" fill="none" stroke="${INKT}" stroke-width="9"/><path d="M-150 40C-90 -60 -30 70 30 0S120 -50 150 10" fill="none" stroke="${WIT}" stroke-width="5" stroke-dasharray="3 7"/>`,
  strand: () => `<rect x="-170" y="-90" width="340" height="90" fill="#9dc1e8"/><rect x="-170" y="0" width="340" height="90" fill="#efe3cf"/>`,
  hoep: r => { const c = Math.abs(cos(klok.s * r.w)), h = r.h * PI / 180; return `<ellipse rx="${f(Math.max(2, 66 * c))}" ry="66" fill="none" stroke="${INKT}" stroke-width="5"/>${(r.h > 3 ? [1, -1] : [1]).map(s => `<circle cx="${f(s * 66 * sin(h) * cos(klok.s * r.w))}" cy="${f(66 * cos(h))}" r="9" fill="${VAK}" ${RAND}/>`).join('')}<path d="M0 -84V84" stroke="${GRIJS}" stroke-width="3" stroke-dasharray="5 5"/>`; },
  rivier: r => `<path d="M0 -80Q-14 -30 0 0" fill="none" stroke="${BLAUW}" stroke-width="16"/><path d="M0 0Q-30 50 -110 70M0 0Q30 50 110 70" fill="none" stroke="${BLAUW}" stroke-width="12"/><path d="M-22 16L0 -4L22 16z" fill="${GRIJS}" ${RAND}/>${r.t ? `<ellipse cx="${f(r.kant * 110 * r.t + (1 - r.t) * r.kant * 3)}" cy="${f(-50 + 120 * r.t)}" rx="9" ry="5" fill="#15803d" ${RAND}/>` : `<ellipse cx="${f(r.kant * 3 - 6)}" cy="-50" rx="9" ry="5" fill="#15803d" ${RAND}/>`}`
}};
film('dt-deur', 'Drie deurdrangers, van boven gezien. De ene deur zwaait door, de andere doet er te lang over.', 170, {},
  ['Je kijkt van boven op een klapdeur met weinig demping. Hij zwaait een paar keer door.', {d: ['deur', 120, 120, {soort: 'zwaai'}]}],
  ['Met veel te veel demping kruipt de deur dicht. Dat duurt lang.', {d: ['deur', 120, 120, {soort: 'traag'}]}],
  ['Precies goed afgesteld sluit hij vlot en zonder doorslaan.', {d: ['deur', 120, 120, {soort: 'goed'}]}], S);
film('dt-schommel', 'Duw een schommel. Op het goede moment duwen geeft een grote uitslag.', 200, {},
  ['Een kind schommelt een beetje. Jij geeft steeds een klein duwtje.', {s: ['schommel', 180, 34, {a: 14}], m: ['persoon', 60, 180, {arm: 80}]}],
  ['Duw je in het ritme van de schommel, dan wordt de uitslag steeds groter.', {s: ['schommel', 180, 34, {a: 42}], m: ['persoon', 40, 180, {arm: 90}]}],
  ['Duw je in een ander ritme, dan werk je hem vaak tegen.', {s: ['schommel', 180, 34, {a: 8}], m: ['persoon', 60, 180, {arm: 80}], v: ['oordeel', 320, 60, {ja: 0}]}], S);
film('dt-duo', 'Twee slingers aan een slap touw. Ze geven hun beweging aan elkaar door.', 170, {},
  ['Twee slingers hangen aan één slap touw. Ze kunnen gelijk op bewegen.', {d: ['duo', 180, 24, {soort: 'mee', f: 0}]}],
  ['Ze kunnen ook precies tegen elkaar in bewegen.', {e: ['duo', 180, 24, {soort: 'tegen', f: 0}]}],
  ['Geef je er maar één een zet, dan neemt de andere het na een tijdje over.', {g: ['duo', 180, 24, {soort: 'een', f: .5}]}], S);
film('dt-spoor', 'Een trein op een spoor. Eén getal zegt precies waar hij is.', 180, {s: ['spoor', 180, 100, {}]},
  ['Waar is de trein? Je kunt zeggen: zoveel naar rechts en zoveel omhoog.', {t: ['bol', 72, 106, {r: 11, k: VAK}], a: L(30, 170, 42, 0, {k: '#1d4fd8', d: 3}), b: L(30, 170, 0, -64, {k: '#1d4fd8', d: 3})}],
  ['Maar hij zit vast aan de rails. Eén getal is genoeg: hoeveel kilometer spoor.', {t: ['bol', 210, 100, {r: 11, k: VAK}], u: T(168, 78, 'km 12', {m: 16})}],
  ['De kracht van de rails hoef je niet te kennen. Die houdt hem alleen op zijn plek.', {t: ['bol', 210, 100, {r: 11, k: VAK}], v: ['oordeel', 320, 40, {ja: 1}]}], S);
film('dt-strand', 'Een strandwacht rent en zwemt naar een drenkeling. De snelste route is niet de rechte lijn.', 190, {s: ['strand', 180, 95, {}], m: ['persoon', 60, 176, {g: .8}], d: ['bol', 300, 26, {r: 8, k: '#c2410c'}]},
  ['Een strandwacht wil snel bij iemand in zee zijn. Rennen gaat sneller dan zwemmen.', {a: L(60, 160, 240, -134, {streep: 1, d: 3})}],
  ['Probeer verschillende routes. Eerst een stuk extra rennen scheelt tijd.', {a: L(60, 160, 180, -65, {d: 3, k: '#17703f'}), b: L(240, 95, 60, -69, {d: 3, k: '#17703f'})}],
  ['Bij de beste route maakt een klein stapje opzij bijna niets uit. Zo vind je hem.', {a: L(60, 160, 184, -65, {d: 3, k: '#17703f'}), b: L(244, 95, 56, -69, {d: 3, k: '#17703f'}), c: P(232, 112, 26, 0), e: P(232, 112, -26, 0)}], S);
film('dt-hoep', 'Een kraal op een hoepel. Draait de hoepel snel, dan klimt de kraal omhoog.', 200, {},
  ['Een kraal ligt onderin een hoepel. De hoepel draait langzaam.', {h: ['hoep', 180, 100, {w: .8, h: 0}]}],
  ['Draai sneller. De kraal wil naar buiten, zoals jij in een draaimolen.', {h: ['hoep', 180, 100, {w: 2.4, h: 38}]}],
  ['Nog sneller en hij komt bijna op halve hoogte. Daarboven komt hij nooit.', {h: ['hoep', 180, 100, {w: 4, h: 74}]}], S);
film('dt-rivier', 'Twee blaadjes drijven naar een splitsing in een rivier. Een klein verschil bepaalt de kant.', 190, {},
  ['Twee blaadjes drijven vlak naast elkaar naar een splitsing.', {a: ['rivier', 180, 95, {t: 0, kant: -1}], b: ['bol', 185, 45, {r: 5, k: '#15803d'}]}],
  ['Het ene gaat net links langs de punt, het andere net rechts.', {a: ['rivier', 180, 95, {t: 1, kant: -1}], b: ['bol', 290, 165, {r: 5, k: '#15803d'}]}],
  ['Bij een dubbele slinger komt zo’n splitsing steeds opnieuw. Dan groeit elk verschil snel.', {a: ['rivier', 180, 95, {t: 1, kant: -1}], b: ['bol', 290, 165, {r: 5, k: '#15803d'}], t: T(262, 40, 'steeds opnieuw', {m: 15})}], S);
