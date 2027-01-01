/* Animaties onder de hulpknoppen van Entropie (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../../natuurkunde/hulpbouw.js. */
import {film, klok, T, RAND, INKT, VAK, BLAUW, GRIJS, f} from '../../natuurkunde/hulpbouw.js';
const reeks = (n, g) => Array.from({length: n}, (_, i) => g(i)).join(''), ruis = i => { const x = Math.sin(i * 91.7 + 3.1) * 9631.7; return x - Math.floor(x); };
/* Inkt in water: u groeit met de tijd en blijft dan verspreid. */
const inkt = () => { const u = Math.min(1, (klok.s % 6) / 4); return `<path d="M-70 -100V0H70V-100" fill="#e6f0fb" stroke="${INKT}" stroke-width="3.5"/>${reeks(34, i => { const x = (ruis(i) - .5) * 124 * u + (ruis(i + 50) - .5) * 14, y = -50 - (ruis(i + 99) - .5) * 88 * u + (ruis(i + 150) - .5) * 14; return `<circle cx="${f(x + 2 * Math.sin(klok.s * 2 + i))}" cy="${f(y)}" r="4" fill="${BLAUW}" ${RAND}/>`; })}`; };
/* Munten die gegooid worden: kop = vakkleur, munt = grijs. */
const munten = r => { const b = Math.floor(klok.s * r.v); return reeks(r.n, i => { const kop = r.kop ? true : ruis(i * 7 + b * 13) > .5; return `<circle cx="${(i % r.per) * 30}" cy="${Math.floor(i / r.per) * 30}" r="12" fill="${kop ? VAK : GRIJS}" ${RAND}/><text x="${(i % r.per) * 30}" y="${Math.floor(i / r.per) * 30 + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">${kop ? 'K' : 'M'}</text>`; }); };
/* Cijferslot: elke ring erbij vermenigvuldigt de mogelijkheden met tien. */
const slot = r => `<rect x="-14" y="-24" width="${r.n * 36 + 28}" height="48" rx="10" fill="${GRIJS}" ${RAND}/>${reeks(r.n, i => `<rect x="${i * 36 + 2}" y="-19" width="32" height="38" rx="4" fill="#fff" ${RAND}/><text x="${i * 36 + 18}" y="7" font-size="20" font-weight="700" text-anchor="middle" fill="${INKT}">${Math.floor(klok.s * (2 + i) + i * 3) % 10}</text>`)}`;
/* Kuch in een stille bibliotheek of op een druk plein. */
const kuch = r => `${reeks(r.n, i => { const x = (i % 7) * 26, y = Math.floor(i / 7) * 34, t = r.druk ? 3 * Math.sin(klok.s * 9 + i * 2) : 0; return `<circle cx="${f(x)}" cy="${f(y + t)}" r="8" fill="#f3d3b3" ${RAND}/>${r.druk ? `<path d="M${f(x + 9)} ${f(y + t - 6)}q5 5 0 10" fill="none" stroke="${INKT}" stroke-width="2"/>` : ''}`; })}<circle cx="218" cy="34" r="11" fill="${VAK}" ${RAND}/>${reeks(3, i => { const q = (klok.s * .8 + i / 3) % 1; return `<path d="M${f(206 - 26 * q)} ${f(34 - 8 - 12 * q)}q${f(-6 - 6 * q)} ${f(8 + 12 * q)} 0 ${f(16 + 24 * q)}" fill="none" stroke="${VAK}" stroke-width="3" stroke-opacity="${f(1 - q)}"/>`; })}`;
/* Bal die stuitert en steeds lager komt: de energie gaat naar de tegels. */
const bal = () => { const t = klok.s % 6; let h = 1, q = t, d = 1.1; while (q > d && d > .12) { q -= d; d *= .78; h *= .6; } const y = d > .12 ? 86 * h * (1 - (2 * q / d - 1) ** 2) : 0, w = 1 - h; return `<path d="M-110 0H110" stroke="${INKT}" stroke-width="3"/>${reeks(14, i => `<rect x="${-110 + i * 16}" y="${f(3 + w * 2.4 * Math.sin(klok.s * 20 + i * 2))}" width="13" height="12" fill="${VAK}" fill-opacity="${f(.15 + .8 * w)}" ${RAND}/>`)}<circle cx="${f(-80 + 24 * t)}" cy="${f(-11 - y)}" r="11" fill="${BLAUW}" ${RAND}/>`; };
/* Waterval of klein stroompje: zelfde hoeveelheid water, andere hoogte. */
const val = r => `<path d="M-70 ${-r.h}H-10V0H80" fill="none" stroke="${INKT}" stroke-width="3"/><path d="M-70 ${-r.h - 8}H-4Q2 ${-r.h - 8} 4 ${-r.h + 6}V-6" fill="none" stroke="#4d8fe0" stroke-width="9"/><path d="M4 -6H80" stroke="#4d8fe0" stroke-width="9"/>${reeks(4, i => { const q = (klok.s * .9 + i / 4) % 1; return `<circle cx="4" cy="${f(-r.h + (r.h - 8) * q * q)}" r="4.5" fill="#fff" ${RAND}/>`; })}`;
const S = {soorten: {inkt, munten, slot, kuch, bal, val}};
film('en-inkt', 'Een druppel inkt verspreidt zich door een glas water.', 170, {},
  ['Laat een druppel inkt in water vallen. De inkt verspreidt zich vanzelf.', {i: ['inkt', 180, 140, {}]}],
  ['Je ziet nooit dat de inkt vanzelf weer een druppel wordt. Toch zou elk molecuul daarvoor gewoon terug kunnen bewegen.', {i: ['inkt', 180, 140, {}]}], S);
film('en-munten', 'Munten gooien: met vier munten is alles kop goed mogelijk, met veertig niet.', 190, {},
  ['Gooi vier munten. Alles kop komt best vaak voor: 1 op de 16 keer.', {m: ['munten', 135, 70, {n: 4, per: 4, v: 1.4}]}],
  ['Gooi veertig munten. Nu is het steeds ongeveer half kop, half munt. Alles kop zie je in je hele leven niet.', {m: ['munten', 46, 40, {n: 40, per: 10, v: 1.4}]}], S);
film('en-slot', 'Een cijferslot met twee, drie en vijf ringen.', 150, {},
  ['Een slot met 2 ringen heeft 100 mogelijkheden.', {s: ['slot', 144, 62, {n: 2}], t: T(180, 120, '100 mogelijkheden')}],
  ['Met 3 ringen zijn het er 1000. Elke ring vermenigvuldigt met 10.', {s: ['slot', 126, 62, {n: 3}], t: T(180, 120, '1000 mogelijkheden')}],
  ['De logaritme telt gewoon de ringen: 2, 3, 5. Zo werkt ook de entropie: twee systemen samen tel je op.', {s: ['slot', 90, 62, {n: 5}], t: T(180, 120, '100 000 mogelijkheden')}], S);
film('en-kuch', 'Iemand kucht in een stille bibliotheek en op een druk plein.', 170, {},
  ['Kuch in een stille bibliotheek. Iedereen merkt het. Zo telt warmte bij een lage temperatuur zwaar mee.', {k: ['kuch', 60, 50, {n: 14}]}],
  ['Kuch op een druk plein. Bijna niemand merkt het. Zo telt dezelfde warmte bij een hoge temperatuur weinig mee.', {k: ['kuch', 60, 50, {n: 21, druk: 1}]}], S);
film('en-bal', 'Een bal stuitert steeds lager. De vloer gaat trillen en wordt een beetje warmer.', 150, {},
  ['Een bal stuitert steeds lager. Zijn energie gaat naar de moleculen van de vloer.', {b: ['bal', 180, 120, {}]}],
  ['Die energie zit nu verdeeld over heel veel moleculen. Ze gaan niet allemaal tegelijk de bal weer omhoog duwen.', {b: ['bal', 180, 120, {}]}], S);
film('en-val', 'Dezelfde hoeveelheid water valt van een grote of van een kleine hoogte.', 180, {},
  ['Een liter water boven aan een hoge waterval kan veel arbeid leveren.', {v: ['val', 180, 150, {h: 104}]}],
  ['Dezelfde liter van een laag stoepje levert bijna niets. Het water is er nog, maar de hoogte is weg. Zo is het ook met warmte en temperatuur.', {v: ['val', 180, 150, {h: 24}]}], S);
