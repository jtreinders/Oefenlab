/* Animaties onder de hulpknoppen van Draaien van starre lichamen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI} = Math, rij = (n, g) => Array.from({length: n}, (_, i) => g(i)), HUID = '#f3d3b3';
const S = {soorten: {
  molen: r => `<ellipse rx="150" ry="44" fill="${GRIJS}" ${RAND}/>${rij(4, i => { const h = i * PI / 2 + klok.s * r.w; return `<path d="M0 0L${f(150 * cos(h))} ${f(44 * sin(h))}" stroke="${WIT}" stroke-width="2"/>`; }).join('')}${[[r.a, VAK], [r.b, BLAUW]].map(([q, c], i) => { const h = klok.s * r.w + i * PI, x = q * cos(h), y = q * .29 * sin(h); return `<g transform="translate(${f(x)} ${f(y)})"><rect x="-7" y="-34" width="14" height="26" rx="6" fill="${c}" ${RAND}/><circle cy="-42" r="8" fill="${HUID}" ${RAND}/></g>`; }).join('')}<circle r="5" fill="${INKT}"/>`,
  taart: r => `<circle r="70" fill="${WIT}" ${RAND}/>${rij(6, i => `<circle r="${f(70 * (i + .5) / 6)}" fill="none" stroke="${i === Math.round(r.n) ? VAK : GRIJS}" stroke-width="10"/>`).join('')}<circle r="3" fill="${INKT}"/>`,
  knuppel: r => `<g transform="rotate(${f(r.h * sin(klok.s * r.w))})"><path d="M0 -5H90q40 -10 46 5q-6 15 -46 5H0z" fill="#d8b98a" ${RAND} transform="translate(${f(r.v)})"/><circle r="6" fill="${INKT}"/></g>`,
  deur: r => `<g transform="rotate(${f(r.h)})"><rect x="0" y="-5" width="150" height="10" fill="#d8b98a" ${RAND}/></g><circle r="7" fill="${INKT}"/>`,
  rups: r => `<path d="${rij(7, i => `M${f(r.b / 7 * i - r.b / 2)} 0v8`).join('')}" stroke="${INKT}" stroke-width="3"/><rect x="${f(-r.b / 2)}" y="-36" width="${f(r.b)}" height="36" rx="18" fill="${GRIJS}" ${RAND}/>${[-1, 1].map(s => `<circle cx="${f(s * (r.b / 2 - 18))}" cy="-18" r="12" fill="${VAK}" ${RAND}/>`).join('')}<path d="${rij(8, i => { const x = ((i * r.b / 8 - klok.s * 20) % r.b + r.b) % r.b - r.b / 2; return Math.abs(x) < r.b / 2 - 16 ? `M${f(x)} -36v-5` : ''; }).join('')}" stroke="${INKT}" stroke-width="3"/>`,
  pot: r => `<rect x="-19" y="${-r.h}" width="38" height="${r.h}" rx="4" fill="${WIT}" ${RAND}/><rect x="-19" y="${f(-r.h * r.v)}" width="38" height="${f(r.h * r.v)}" rx="4" fill="${r.k}"/>`,
  schaats: r => { const a = r.a * Math.abs(cos(klok.s * r.w)), h = klok.s * r.w; return `<path d="M0 -30L-6 4M0 -30L6 4M${f(-a)} -58H${f(a)}" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><rect x="-8" y="-62" width="16" height="36" rx="6" fill="${VAK}" ${RAND}/><circle cy="-72" r="9" fill="${HUID}" ${RAND}/><path d="M${f(5 * sin(h))} -74h2" stroke="${INKT}" stroke-width="3" stroke-linecap="round"/>`; },
  tol: r => { const a = klok.s * .9, k = r.om ? 62 : 16 * cos(a), b = r.om ? 1 : 1 + .2 * sin(a); return `<g transform="rotate(${f(k)})"><path d="M-44 ${-58 * b}H44L6 -10L0 0L-6 -10z" fill="${VAK}" ${RAND}/><ellipse cy="${f(-58 * b)}" rx="44" ry="${f(9 + (r.om ? 0 : 5 * sin(a)))}" fill="#f0a27a" ${RAND}/>${r.om ? '' : `<path d="M0 ${f(-58 * b)}L${f(38 * cos(klok.s * 14))} ${f(-58 * b + 8 * sin(klok.s * 14))}" stroke="${WIT}" stroke-width="3"/>`}<path d="M0 ${f(-58 * b - 6)}v-24" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/></g>`; }
}};
const vloer = L(20, 190, 320, 0);
film('ro-molen', 'Twee kinderen op een draaimolen. Wie verder van het midden zit, gaat harder en maakt de molen trager.', 200, {},
  ['Twee kinderen zitten dicht bij het midden. De molen komt makkelijk op gang.', {m: ['molen', 180, 120, {a: 30, b: 30, w: 1.4}]}],
  ['Ze schuiven naar de rand. Bij elk rondje leggen ze nu een veel langere weg af.', {m: ['molen', 180, 120, {a: 130, b: 130, w: 1.4}]}],
  ['De molen op gang brengen kost nu veel meer moeite. De massa is gelijk, de afstand niet.', {m: ['molen', 180, 120, {a: 130, b: 130, w: .5}]}], S);
film('ro-ringen', 'Snijd een schijf in dunne ringen. Elke ring heeft één afstand tot de as.', 200, {},
  ['Snijd een schijf in dunne ringen. De binnenste ring is klein en dichtbij.', {t: ['taart', 110, 100, {n: 0}], a: T(262, 80, 'weinig massa'), b: T(262, 110, 'kleine r')}],
  ['Een ring halverwege heeft meer massa en zit verder weg.', {t: ['taart', 110, 100, {n: 3}], a: T(262, 80, 'meer massa'), b: T(262, 110, 'grotere r')}],
  ['De buitenste ring telt het zwaarst. Hij is het langst én zit het verst weg.', {t: ['taart', 110, 100, {n: 5}], a: T(262, 80, 'meeste massa'), b: T(262, 110, 'grootste r')}], S);
film('ro-knuppel', 'Zwaai een knuppel rond je hand. Houd je hem in het midden vast, dan gaat dat veel makkelijker.', 190, {},
  ['Je houdt een knuppel in het midden vast en zwaait. Dat gaat makkelijk.', {k: ['knuppel', 180, 90, {v: -72, h: 28, w: 4}]}],
  ['Pak hem nu aan het uiteinde vast. Dezelfde knuppel zwaait veel zwaarder.', {k: ['knuppel', 90, 90, {v: 0, h: 22, w: 2}]}],
  ['De knuppel is niet zwaarder geworden. Zijn massa zit verder van je hand.', {k: ['knuppel', 90, 90, {v: 0, h: 22, w: 2}], d: L(90, 150, 72, 0, {k: '#1d4fd8', d: 3}), t: T(126, 174, 'd')}], S);
film('ro-deur', 'Duw een deur open bij de klink of vlak bij het scharnier. Bij de klink gaat het makkelijk.', 200, {},
  ['Je kijkt van boven op een deur. Links zit het scharnier.', {d: ['deur', 90, 130, {h: 0}]}],
  ['Duw bij de klink. De arm is lang, dus het moment is groot.', {d: ['deur', 90, 130, {h: -32}], p: P(226, 108, -28, -46)}],
  ['Duw vlak bij het scharnier. Met dezelfde kracht beweegt de deur nauwelijks.', {d: ['deur', 90, 130, {h: -6}], p: P(122, 182, -6, -46)}], S);
film('ro-rups', 'De rupsband van een tractor ligt stil op de grond, terwijl de tractor rijdt.', 190, {g: vloer},
  ['Kijk naar een rupsband. Het onderste stuk ligt plat op de grond.', {r: ['rups', 120, 182, {b: 150}]}],
  ['De tractor rijdt. Het onderste stuk blijft liggen, het bovenste schuift naar voren.', {r: ['rups', 240, 182, {b: 150}], p: P(210, 120, 70, 0)}],
  ['Een wiel doet hetzelfde. Het punt op de grond staat heel even stil.', {w: ['bol', 180, 140, {r: 48, k: GRIJS}], q: ['bol', 180, 188, {r: 6, k: VAK}], p: P(180, 92, 90, 0)}], S);
film('ro-potten', 'Elke vorm verdeelt dezelfde energie over vooruitgaan en draaien.', 200, {t: T(180, 24, 'dezelfde energie boven aan de helling')},
  ['De massieve bol stopt weinig energie in draaien. Er blijft veel over voor snelheid.', {a: ['pot', 110, 160, {h: 110, v: .714, k: '#1d4fd8'}], b: ['pot', 170, 160, {h: 110, v: .286, k: VAK}], c: T(260, 90, 'bol'), d: T(110, 182, 'vooruit', {m: 15}), e: T(170, 182, 'draaien', {m: 15})}],
  ['Bij de cilinder gaat er een derde naar het draaien.', {a: ['pot', 110, 160, {h: 110, v: .667, k: '#1d4fd8'}], b: ['pot', 170, 160, {h: 110, v: .333, k: VAK}], c: T(260, 90, 'cilinder'), d: T(110, 182, 'vooruit', {m: 15}), e: T(170, 182, 'draaien', {m: 15})}],
  ['De hoepel verdeelt eerlijk: half om half. Hij is dus het langzaamst.', {a: ['pot', 110, 160, {h: 110, v: .5, k: '#1d4fd8'}], b: ['pot', 170, 160, {h: 110, v: .5, k: VAK}], c: T(260, 90, 'hoepel'), d: T(110, 182, 'vooruit', {m: 15}), e: T(170, 182, 'draaien', {m: 15})}], S);
film('ro-schaats', 'Een schaatser trekt in een pirouette de armen in en gaat sneller draaien.', 200, {g: vloer},
  ['Een schaatser draait langzaam, met de armen wijd.', {s: ['schaats', 180, 184, {a: 56, w: 1.6}]}],
  ['De armen gaan naar binnen. De schaatser draait nu veel sneller.', {s: ['schaats', 180, 184, {a: 14, w: 5}]}],
  ['Armen weer wijd en het draaien wordt rustig. Zo stopt de schaatser de pirouette.', {s: ['schaats', 180, 184, {a: 56, w: 1.6}]}], S);
film('ro-tol', 'Een stilstaande tol valt om. Een draaiende tol zwenkt langzaam rond.', 200, {g: vloer},
  ['Zet een tol stil op zijn punt. Hij valt meteen om.', {t: ['tol', 170, 184, {om: 1}]}],
  ['Laat hem nu snel draaien. Hij blijft staan, ook als hij scheef staat.', {t: ['tol', 180, 184, {}]}],
  ['De as zwenkt langzaam rond. Hoe sneller de tol draait, hoe trager dat gaat.', {t: ['tol', 180, 184, {}], u: T(180, 28, 'de as zwenkt rond', {m: 15})}], S);
