/* Jagers, boeren en oudheid – beelden: kamp, dorp, kaarten van Europa en het Midden-Oosten, Nijl, lagen in Egypte, Athene, Rome en drie godsdiensten. */
import {tx, lijn, INKT, ZACHT} from '../../gedeeld/tekenbouw.js';
import {foto, regels, vak, BRUIN, GEEL} from '../labbouw.js';
import wereld from '../land.js';
import {DING} from '../tijdvakken/dingen.js';
import {FOTO} from './fotos.js';
import {PLEKKEN, LANDBOUW, MAAND, SEIZOEN, VLOED, seizoen, LAAG, ATHENE, REGEL, mogen, GEBIED, isRomeins, romeBij, BESTUUR, GELOOF, VRAAGG, PLAATS, jaarTekst} from './kern.js';

const f1 = x => (+x).toFixed(1), rij = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');
const ding = (k, x, y, m = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${m})">${DING[k].s}</g>`;
const klikbaar = (id, naam, inhoud, aan) => aan ? `<g data-klik="${id}" role="button" tabindex="0" aria-label="${naam}">${inhoud}</g>` : inhoud;
const zak = (x, y, k = '#d9b45b') => `<path d="M${f1(x - 5)} ${f1(y)}Q${f1(x - 8)} ${f1(y - 9)} ${f1(x - 3)} ${f1(y - 12)}H${f1(x + 3)}Q${f1(x + 8)} ${f1(y - 9)} ${f1(x + 5)} ${f1(y)}Z" fill="${k}" stroke="${INKT}" stroke-width="1"/>`;

/* ---------- kaart: 11° west tot 62° oost, 19° tot 59° noord ---------- */
export const KX = l => (l + 11) * 6.575, KY = b => (59 - b) * 8.25;
const pad = q => 'M' + q.map(([l, b]) => `${f1(KX(l))} ${f1(KY(b))}`).join('L') + 'Z';
const LAND = wereld.flat().filter(q => q.some(([l, b]) => l > -14 && l < 65 && b > 16 && b < 62)).map(pad).join('');
const ondergrond = (inhoud = '') => `<rect width="480" height="330" fill="#dcebf0"/><svg width="480" height="330" viewBox="0 0 480 330" overflow="hidden"><path d="${LAND}" fill="#f6f1e5"/><clipPath id="jboland"><path d="${LAND}"/></clipPath>${inhoud}<path d="${LAND}" fill="none" stroke="#a9987d" stroke-width="1"/></svg>`;
const RIVIER = {nijl: [[31.2, 31.3], [31.2, 29.5], [32.6, 26], [32.9, 24], [31.5, 21.5], [33.5, 19]], rijn: [[8.3, 47.6], [7.7, 48.6], [8.3, 50], [7, 51], [6, 51.85], [4.4, 52.1]], donau: [[8.5, 48], [12.5, 48.9], [16.5, 48.1], [19, 47.7], [19, 45.5], [21, 44.8], [23, 43.8], [27, 44.1], [28.9, 45.2]], eufraat: [[38, 37.5], [40.5, 35], [44, 32.3], [47.8, 30.3]], tigris: [[41, 37.5], [43.2, 36], [44.5, 33.2], [47.8, 30.5]]};
const rivier = (...n) => n.map(k => lijn(RIVIER[k].map(([l, b]) => [KX(l), KY(b)]), '#5f93b5', 1.8)).join('');
const naamvak = (t, y = 24, m = 16) => `<rect x="6" y="${y - 18}" width="${Math.min(468, t.length * m * .56 + 18).toFixed(0)}" height="26" rx="7" fill="#fff" stroke="${INKT}" stroke-width="1.5"/>` + tx(15, y, t, 'start', m);

function landbouw(B) {
  const j = B.jaar, P = LANDBOUW.map((p, i) => ({i, naam: p[0], x: KX(p[1]), y: KY(p[2]), jaar: p[3], van: p[4]})), er = P.filter(p => p.jaar <= j), nieuw = er.at(-1);
  const vlek = er.map(p => `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(Math.min(70, 16 + (j - p.jaar) / 45))}" fill="#c9d59a" opacity=".75"/>`).join('');
  const pijl = er.filter(p => p.van !== null).map(p => { const q = P[p.van], dx = p.x - q.x, dy = p.y - q.y, L = Math.hypot(dx, dy); return lijn([[q.x + dx * 12 / L, q.y + dy * 12 / L], [p.x - dx * 14 / L, p.y - dy * 14 / L]], '#4d7030', 2.4, 'marker-end="url(#jbopijl)"'); }).join('');
  return {vast: `<defs><marker id="jbopijl" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#4d7030"/></marker></defs>` + ondergrond(`<g clip-path="url(#jboland)">${vlek}</g>`) + rivier('nijl', 'eufraat', 'tigris', 'donau') + pijl,
    boven: er.map(p => { const aan = B.kies === p.i; return klikbaar(`p${p.i}`, `${p.naam}, ${jaarTekst(p.jaar)}`, `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="20" fill="#fff" fill-opacity="0"/><circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${aan ? 10 : 7}" fill="${aan ? BRUIN : GEEL}" stroke="${INKT}" stroke-width="2"/>` + (aan || p === nieuw ? tx(Math.min(418, Math.max(56, p.x)), p.y - (p.y < 66 ? -26 : 14), p.naam, 'middle', 14) : ''), B.klik); }).join('') + naamvak(jaarTekst(j)),
    label: `Kaart van Europa en het Midden-Oosten rond ${jaarTekst(j)}. ${er.length ? `Er zijn boeren in ${er.map(p => p.naam).join(', ')}.` : 'Er zijn nog nergens boeren.'}`, legenda: [['#c9d59a', 'gebied met boeren'], ['#f6f1e5', 'jagers en verzamelaars']]};
}

const VLAK = {
  spanje2: [[-10, 36.6], [-6.3, 36], [-5.4, 35.97], [-1, 36.7], [.8, 38.6], [3.6, 41.5], [3.4, 42.45], [.7, 42.75], [-1.8, 43.4], [-10, 44.2]], spanje1: [[-6.6, 36], [-5.4, 35.97], [-1, 36.7], [.8, 38.6], [3.6, 41.5], [3.4, 42.45], [.7, 42.6], [-1.5, 41], [-3, 39.2], [-6.8, 38.2]],
  gallie: [[-1.8, 43.35], [.7, 42.75], [3.4, 42.45], [6, 42.8], [7.6, 43.75], [7, 45.8], [7.6, 47.6], [7.8, 48.6], [8.3, 50], [7, 51], [6, 51.85], [4.2, 52.15], [1.9, 51.1], [1.4, 50.6], [-5.8, 49.3], [-5.8, 47], [-1.7, 45]], provence: [[1, 42.7], [1.2, 44], [4.6, 45.6], [6.8, 46], [7.6, 43.75], [6, 42.8], [3.4, 42.4]],
  italie: [[9.5, 44.3], [12.7, 44.1], [16, 42.6], [19, 40.7], [18.8, 39.3], [16.6, 37.5], [15.75, 37.8], [15.72, 38.25], [13.5, 39.8], [10.5, 41.8]], noord: [[7.6, 43.75], [7, 45.8], [10.2, 46.4], [13.7, 46.3], [13.8, 45.5], [12.9, 44.1], [9.5, 44.2]], latium: [[11.6, 42.3], [12.8, 42.4], [13.4, 41.5], [12.5, 41]],
  sicilie: [[12, 38.6], [15.68, 38.4], [15.7, 36.3], [12, 37]], sardinie: [[8, 43.2], [9.8, 43.2], [10.1, 38.6], [7.9, 38.6]], carthago: [[7.6, 37.4], [11.7, 37.6], [11.8, 33.1], [9.2, 33.2], [7.8, 35.3]], libie: [[11.8, 33.6], [11.6, 31.4], [15.5, 30.2], [19.3, 29.6], [20, 32.5]], cyrene: [[20, 33.4], [19.4, 29.9], [25, 30.6], [25, 33]],
  grieks: [[19.2, 42], [22.6, 42.2], [24.5, 41.6], [26.3, 41], [26, 39.6], [24.6, 37.5], [23.3, 36], [21, 36.2], [19, 39.6]], kreta: [[23, 36], [26.8, 36], [26.8, 34.6], [23, 34.6]], cyprus: [[32, 35.9], [34.9, 35.9], [34.9, 34.4], [32, 34.4]],
  azie1: [[25.8, 40.4], [27.5, 40.4], [30, 41], [31, 39], [30.5, 37], [29, 35.9], [26, 36.6]], azie2: [[29, 41.4], [35, 42.3], [41, 41.5], [39.5, 38.5], [36.8, 37], [36, 36], [30.5, 35.9], [30.5, 37], [31, 39]], syrie: [[36, 36.2], [36.8, 37.2], [38.5, 37], [40.4, 35.2], [37.5, 33], [36, 32.6], [35.5, 31.2], [34.2, 31.2], [34.5, 34]],
  egypte: [[25, 32], [34.2, 31.4], [34.9, 29.5], [34, 27.5], [36, 24], [32, 23.8], [30, 27], [25, 30]], arabie: [[34.2, 31.2], [35.5, 31.2], [36, 32.6], [37.4, 32.6], [38, 30.5], [36.4, 28], [34.6, 28.5], [34.9, 29.5]],
  alpen: [[7, 45.8], [7.6, 47.6], [8.5, 48], [12.5, 48.9], [16.5, 48.1], [19, 47.7], [19, 45.5], [20.5, 44.8], [16, 45.2], [13.7, 46.3], [10.2, 46.4]], balkan: [[13.7, 45.6], [16, 45.2], [20.5, 44.8], [23, 43.8], [27, 44.1], [28.9, 45.3], [28.8, 43], [28.4, 41], [26.3, 40.6], [24.5, 41.6], [22.6, 42.2], [19.2, 42], [15, 43]],
  marokko: [[-6.4, 35.9], [-2, 35.3], [3, 37], [7.6, 37.4], [7.8, 35.3], [0, 34.2], [-7, 33.4]], britannie: [[-5.9, 49.9], [1.8, 50.95], [2, 53], [-1.3, 55], [-3.3, 54.95], [-3.4, 53.6], [-5.6, 53.4], [-5.5, 51.6]], limesknik: [[7.6, 47.6], [7.8, 48.6], [8.3, 50], [9.2, 49.9], [10, 48.9], [12.5, 48.9], [8.5, 48]], dacie: [[20.8, 44.7], [21.5, 46.8], [24, 47.7], [26, 46.6], [27, 44.1], [23, 43.7]]
};
export const HEEFT = Object.keys(VLAK);
function rome(B) {
  const j = B.jaar, aan = HEEFT.filter(k => isRomeins(k, j)), deel = j >= 395, r = romeBij(j);
  return {vast: ondergrond(`<g clip-path="url(#jboland)">${aan.map(k => { const c = deel && GEBIED[k][2] ? '#8f7bb8' : '#d9775a'; return `<path d="${pad(VLAK[k])}" fill="${c}" stroke="${c}" stroke-width="1.2" stroke-linejoin="round"/>`; }).join('')}</g>`) + rivier('nijl', 'rijn', 'donau'),
    boven: `<circle cx="${f1(KX(12.5))}" cy="${f1(KY(41.9))}" r="5" fill="${GEEL}" stroke="${INKT}" stroke-width="2"/>` + tx(KX(12.5) + 9, KY(41.9) + 1, 'Rome', 'start', 14) + (j >= 47 ? tx(KX(4.6), KY(52.9), 'limes', 'middle', 14, '#24598c') : '') + (deel ? `<circle cx="${f1(KX(29))}" cy="${f1(KY(41))}" r="5" fill="${GEEL}" stroke="${INKT}" stroke-width="2"/>` + tx(KX(30), KY(41) - 9, 'Constantinopel', 'middle', 13) : '') + (j < -146 ? `<circle cx="${f1(KX(10.3))}" cy="${f1(KY(36.8))}" r="4" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + tx(KX(10.3) - 4, KY(36.8) + 18, 'Karthago', 'middle', 13) : '') + naamvak(jaarTekst(j)),
    label: `Kaart rond de Middellandse Zee in ${jaarTekst(j)}. ${r[1]}`, legenda: deel ? [...(j < 476 ? [['#d9775a', 'West-Romeinse Rijk']] : []), ['#8f7bb8', 'Oost-Romeinse Rijk']] : [['#d9775a', 'Romeins gebied']]};
}

function plaatsen(B) {
  return {vast: ondergrond() + rivier('nijl', 'eufraat', 'tigris', 'rijn'), boven: Object.entries(PLAATS).map(([k, [n, l, b]]) => { const x = KX(l), y = Math.min(306, KY(b)), aan = B.kies === k; return klikbaar(k, `punt op ${Math.round(b)} graden noord en ${Math.round(l)} graden oost`, `<circle cx="${f1(x)}" cy="${f1(y)}" r="17" fill="#fff" fill-opacity="0"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${aan ? 12 : 9}" fill="${aan ? BRUIN : GEEL}" stroke="${INKT}" stroke-width="2.2"/>` + (aan ? tx(Math.min(400, Math.max(60, x)), y - 17, n, 'middle', 16) : ''), B.klik); }).join(''),
    label: `Kaart van Europa, Noord-Afrika en het Midden-Oosten met negen punten.${B.kies ? ` Gekozen: ${PLAATS[B.kies][0]}.` : ''}`};
}

/* ---------- rondtrekken ---------- */
function trek(B) {
  const p = PLEKKEN[B.pos];
  return {vast: `<rect width="480" height="330" fill="#cfe0b0"/><path d="M0 150Q90 120 190 150T360 150T480 130" fill="none" stroke="#a8cfe6" stroke-width="16"/><path d="M0 150Q90 120 190 150T360 150T480 130" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="16 22"/>`,
    boven: PLEKKEN.map(([n, x, y], i) => { const e = B.eten[i], st = Math.ceil(e / 20), hier = i === B.pos; return klikbaar(`plek${i}`, `${n}: ${e} van de 100 eten${hier ? ', hier is het kamp' : ''}`, `<rect x="${x - 72}" y="${y - 56}" width="144" height="98" rx="12" fill="${hier ? '#fff6d6' : '#e3edcb'}" stroke="${hier ? BRUIN : '#7f9a66'}" stroke-width="${hier ? 4 : 1.8}"/>`
        + rij(5, k => `<g opacity="${k < st ? 1 : .18}"><path d="M${x - 50 + 25 * k} ${y - 24}v-10" stroke="#6b4423" stroke-width="2.4"/><circle cx="${x - 50 + 25 * k}" cy="${y - 38}" r="8" fill="#5c8f4e" stroke="${INKT}" stroke-width="1.3"/><circle cx="${x - 53 + 25 * k}" cy="${y - 38}" r="2.4" fill="#b3432f"/><circle cx="${x - 47 + 25 * k}" cy="${y - 41}" r="2.4" fill="#b3432f"/></g>`) + `<rect x="${x - 56}" y="${y - 16}" width="112" height="9" rx="4" fill="#fff" stroke="${INKT}" stroke-width="1.2"/><rect x="${x - 56}" y="${y - 16}" width="${f1(1.12 * e)}" height="9" rx="4" fill="${e < 40 ? '#c4694a' : '#5c8f4e'}"/>`
        + (hier ? ding('tent', x - 34, y + 38, .56) + ding('vuur', x + 4, y + 38, .5) + ding('jager', x + 40, y + 38, .52) : tx(x, y + 16, n, 'middle', 14)), B.klik); }).join(''),
    label: `Zes plekken in een landschap met een beek. Het kamp staat ${p[0]}. Eten: ${PLEKKEN.map(([n], i) => `${n} ${B.eten[i]}`).join(', ')}.`, legenda: [['#5c8f4e', 'genoeg eten'], ['#c4694a', 'bijna op']]};
}

/* ---------- zaaien, eten of bewaren ---------- */
function boer(B) {
  const z = Math.min(B.zaai, B.graan), nodig = B.mensen * 3, eten = Math.min(nodig, B.graan - z), rest = B.graan - z - eten, kort = nodig - eten;
  const hoop = (n, x, kleur, naam, extra = '') => { const s = Math.ceil(n / 5); return rij(Math.min(40, s), i => zak(x + 16 * (i % 8), 246 - 13 * Math.floor(i / 8), kleur)) + tx(x + 56, 270, naam, 'middle', 15) + tx(x + 56, 290, `${n} zakken`, 'middle', 15, BRUIN) + (extra ? tx(x + 56, 310, extra, 'middle', 13, '#b3261e') : ''); };
  return {vast: `<rect width="480" height="330" fill="#d8ecf7"/><path d="M0 116Q120 92 250 112T480 104V330H0Z" fill="#bdd39b"/><rect y="250" width="480" height="80" fill="#fff"/>` + ding('boerderij', 74, 138, .9) + ding('boerderij', 190, 130, .7) + ding('akker', 330, 140, 1.1) + ding('akker', 420, 138, .9) + hoop(z, 24, '#8fb56c', 'zaaien') + hoop(eten, 184, '#d9b45b', 'opeten', kort > 0 ? `${kort} te weinig!` : '') + hoop(rest, 344, '#cfc8bb', 'bewaren'),
    label: `Een dorp met akkers. Van ${B.graan} zakken graan gaan er ${z} naar het zaaien, ${eten} worden opgegeten en ${rest} bewaard.${kort > 0 ? ` Er zijn ${kort} zakken te weinig voor ${B.mensen} mensen.` : ''} Elk zakje in beeld is vijf zakken.`};
}

/* ---------- een jaar langs de Nijl ---------- */
function nijl(B) {
  const m = B.maand, s = seizoen(m), V = VLOED[B.vloed], top = {laag: 14, goed: 40, hoog: 66}[B.vloed], stijg = {7: .4, 8: 1, 9: 1, 10: .5}[m] || 0, w = 224 - top * stijg, hoogte = s === 'oogst' ? 1 : s === 'zaai' ? {11: .12, 12: .35, 1: .6, 2: .85}[m] : 0, n = Math.round(14 * V[2]), weg = B.vloed === 'hoog' && stijg === 1;
  const plant = i => { const k = i % 14, x = k < 7 ? 34 + 20 * k : 326 + 20 * (k - 7), y = 200 - (k < 7 ? (6 - k) * 1.5 : (k - 7) * 1.5), h = 34 * hoogte; return lijn([[x, y], [x, y - h]], s === 'oogst' ? '#a8842c' : '#5c8f4e', 2.4) + (hoogte > .8 ? `<ellipse cx="${x}" cy="${f1(y - h - 5)}" rx="4.5" ry="8" fill="${s === 'oogst' ? '#e3bb45' : '#8fb56c'}" stroke="${INKT}" stroke-width="1"/>` : ''); };
  const huis = (x, y) => `<rect x="${x - 17}" y="${y - 22}" width="34" height="22" fill="#e0c79c" stroke="${INKT}" stroke-width="1.8"/><rect x="${x - 5}" y="${y - 13}" width="10" height="13" fill="#5a3a20"/>`;
  return {vast: `<rect width="480" height="330" fill="#fbeecb"/><circle cx="424" cy="44" r="20" fill="${GEEL}" stroke="#d9a520" stroke-width="2"/><path d="M52 150L98 78L144 150Z" fill="#e3c27e" stroke="${INKT}" stroke-width="1.8"/><path d="M98 78L112 150H144Z" fill="#c9a45e"/><path d="M0 150H480V330H0Z" fill="#ecd39a"/>`
      + `<path d="M0 176L186 210L200 268H280L294 210L480 176V330H0Z" fill="#8a6a48" stroke="${INKT}" stroke-width="1.8"/>` + (stijg < 1 && (s === 'zaai' || (s === 'water' && m === 10)) ? `<path d="M${B.vloed === 'laag' ? 130 : 24} ${B.vloed === 'laag' ? 200 : 181}L186 210M294 210L${B.vloed === 'laag' ? 350 : 456} ${B.vloed === 'laag' ? 200 : 181}" stroke="#3f2d1c" stroke-width="7" stroke-linecap="round"/>` : '')
      + `<clipPath id="jbowater"><path d="M0 176L186 210L200 268H280L294 210L480 176V100H0Z"/></clipPath><rect x="0" y="${f1(w)}" width="480" height="${f1(280 - w)}" fill="#6fa9cc" opacity=".92" clip-path="url(#jbowater)"/>`
      + (hoogte ? Array.from({length: 14}, (_, i) => (i * 5) % 14 < n ? plant(i) : '').join('') : '') + (weg ? '' : huis(24, 178) + huis(456, 178))
      + `<rect y="278" width="480" height="52" fill="#fff"/>` + rij(12, i => { const q = i + 1, k = {water: '#a8cfe6', zaai: '#c9d59a', oogst: '#f0d98a'}[seizoen(q)]; return `<rect x="${6 + 39 * i}" y="284" width="37" height="26" rx="4" fill="${k}" stroke="${q === m ? BRUIN : ZACHT}" stroke-width="${q === m ? 4 : 1}"/>` + tx(24.5 + 39 * i, 302, MAAND[i].slice(0, 3), 'middle', 13); }),
    boven: naamvak(`${MAAND[m - 1]}: ${SEIZOEN[s][0].toLowerCase()}`), label: `Doorsnede van het Nijldal in ${MAAND[m - 1]}. ${SEIZOEN[s][1]} Waterstand dit jaar: ${V[0].toLowerCase()}.`, legenda: [['#a8cfe6', 'overstroming'], ['#c9d59a', 'zaaien en groeien'], ['#f0d98a', 'oogsten']]};
}

/* ---------- lagen in Egypte: zelf leggen ---------- */
const LY = i => 18 + 34 * i, KAART = i => i < 3 ? [4 + 158 * i, 216] : [83 + 158 * (i - 3), 270];
const KORT = ['farao', 'priesters en|hoge ambtenaren', 'schrijvers|en soldaten', 'ambachtslieden', 'boeren'];
export const LAAGVAK = (x, y) => { const i = Math.floor((y - 18) / 34); return i >= 0 && i < 5 ? i : -1; };
function lagen(B) {
  const klaar = B.leg.every(Boolean), breed = i => 32 + 42 * (i + 1);
  const L = LAAG.map(([n], i) => { const b0 = breed(i - 1) , b1 = breed(i), y = LY(i), open = B.leg[i]; return klikbaar(`laag${i}`, open ? n : `laag ${i + 1} van boven, leeg`, `<rect x="0" y="${y}" width="480" height="34" fill="#fff" fill-opacity="0"/><path d="M${240 - b0} ${y}H${240 + b0}L${240 + b1} ${y + 34}H${240 - b1}Z" fill="${open ? ['#ffd24d', '#f0c48a', '#e3b697', '#d9c3a0', '#c9d59a'][i] : '#eef1f5'}" stroke="${B.toon === i ? BRUIN : INKT}" stroke-width="${B.toon === i ? 4 : 1.8}" ${open ? '' : 'stroke-dasharray="6 5"'}/>` + tx(240, y + 23, open ? n : i + 1, 'middle', i === 0 || !open ? 16 : 14), B.klik !== false); }).join('');
  const K = (B.stapel || []).map((n, i) => { if (B.leg[n]) return ''; const s = B.sleep?.n === n, [x, y] = s ? [B.sleep.x - 77, B.sleep.y - 23] : KAART(i), w = KORT[n].split('|'); return [s, `<g data-sleep="k${n}" data-klik="k${n}" role="button" tabindex="0" aria-pressed="${B.kies === n}" aria-label="${LAAG[n][0]}"><rect x="${f1(x)}" y="${f1(y)}" width="154" height="46" rx="8" fill="${B.kies === n ? '#fff6d6' : '#fff'}" stroke="${B.kies === n ? BRUIN : INKT}" stroke-width="${B.kies === n ? 4 : 1.8}"/>${w.map((t, q) => tx(x + 77, y + (w.length > 1 ? 20 + 17 * q : 28), t, 'middle', 14)).join('')}</g>`]; }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('');
  return {vast: `<rect width="480" height="330" fill="#fdf6e3"/>`, boven: L + K + (klaar ? tx(240, 240, 'Hoe lager in de piramide, hoe meer mensen.', 'middle', 16) + tx(240, 264, 'Onderaan stonden ook tot slaaf gemaakte mensen.', 'middle', 15, ZACHT) : ''),
    label: `Een piramide met vijf lagen. ${LAAG.map(([n], i) => `Laag ${i + 1}: ${B.leg[i] ? n : 'nog leeg'}`).join('; ')}.`};
}

/* ---------- wie mag stemmen in Athene? ---------- */
const AK = {slaaf: '#8b95a5', vreemd: '#e3a24d', kind: '#8fb56c', vrouw: '#b58ac0', man: '#2f6db0'};
function stem(B) {
  const n = B.n ?? 0; let i = 0;
  const P = ATHENE.map(([id, naam, a], g) => klikbaar(id, naam, Array.from({length: a}, () => { const x = 22 + 23 * (i % 20), y = 62 + 46 * Math.floor(i / 20), m = id === 'kind' ? .72 : 1; i++; return `<g opacity="${g < n ? .16 : 1}"><rect x="${x - 11}" y="${y - 12}" width="22" height="44" fill="#fff" fill-opacity="0"/><circle cx="${x}" cy="${f1(y + 12 * (1 - m))}" r="${5.5 * m}" fill="${AK[id]}" stroke="${B.kies === id ? BRUIN : INKT}" stroke-width="${B.kies === id ? 2.4 : 1}"/><path d="M${x - 8 * m} ${y + 28}Q${x - 8 * m} ${f1(y + 28 - 20 * m)} ${x} ${f1(y + 28 - 20 * m)}T${x + 8 * m} ${y + 28}Z" fill="${AK[id]}" stroke="${B.kies === id ? BRUIN : INKT}" stroke-width="${B.kies === id ? 2.4 : 1}"/></g>`; }).join(''), B.klik)).join('');
  return {vast: tx(240, 26, B.open && !n ? 'Honderd bewoners van Athene' : `${REGEL[n]}: nog ${mogen(n)} van de 100`, 'middle', 17), boven: P + tx(240, 312, 'Elk poppetje is één van de honderd bewoners.', 'middle', 13, ZACHT),
    label: `Honderd poppetjes staan voor de bewoners van Athene. ${REGEL.slice(0, n + 1).join('. ')}.${B.open && !n ? '' : ` Er blijven ${mogen(n)} van de 100 over.`}`, legenda: ATHENE.map(([id, naam]) => [AK[id], naam])};
}

/* ---------- bestuur van Rome ---------- */
function bestuur(B) {
  const pop = (x, y, k, m = 1, kroon = '') => `<g transform="translate(${x} ${y}) scale(${m})"><path d="M-12 0Q-13 -28 0 -28T12 0Z" fill="${k}" stroke="${INKT}" stroke-width="1.8"/><circle cy="-36" r="8.5" fill="#f0c9a4" stroke="${INKT}" stroke-width="1.8"/>${kroon}</g>`, kroon = `<path d="M-8 -43L-9 -53L-4 -48L0 -55L4 -48L9 -53L8 -43Z" fill="${GEEL}" stroke="${INKT}" stroke-width="1.4"/>`, krans = `<path d="M-9 -38Q-8 -48 0 -47M9 -38Q8 -48 0 -47" fill="none" stroke="#4d7030" stroke-width="3.4"/>`;
  return {vast: BESTUUR.map(([n, t, u], i) => { const x = 82 + 158 * i, aan = B.n === 3 || B.n === i; return `<g opacity="${aan ? 1 : .3}">` + vak(x - 76, 34, 152, 250, i === 1 ? '#fbf4ee' : '#fff') + tx(x, 60, n, 'middle', 17) + tx(x, 80, t, 'middle', 13, ZACHT)
      + (i === 0 ? pop(x, 172, '#8f5a9e', 1.3, kroon) : i === 1 ? pop(x - 18, 150, '#b3432f') + pop(x + 18, 150, '#b3432f') + rij(6, k => pop(x - 50 + 20 * k, 194, '#fff', .62)) : pop(x, 158, '#8f5a9e', 1.2, krans) + rij(6, k => pop(x - 50 + 20 * k, 194, '#fff', .5))) + regels(x, 216, i === 0 ? 'één koning' : i === 1 ? 'twee consuls en de senaat' : 'één keizer, de senaat heeft weinig macht', 19, 'middle', 14) + '</g>'; }).join('') + tx(240, 310, 'vroeger → later', 'middle', 13, ZACHT),
    label: `Drie manieren van besturen in Rome. ${BESTUUR.map(b => b.join(', ')).join(' ')}`};
}

/* ---------- drie godsdiensten naast elkaar ---------- */
const TEKEN = [x => `<path d="M${x} 52L${x + 17} 82H${x - 17}ZM${x} 92L${x + 17} 62H${x - 17}Z" fill="none" stroke="#2f6db0" stroke-width="4" stroke-linejoin="round"/>`, x => `<path d="M${x} 50V94M${x - 14} 65H${x + 14}" stroke="#b3432f" stroke-width="6" stroke-linecap="round"/>`, x => `<path d="M${x + 8} 54A20 20 0 1 0 ${x + 8} 90A15 18 0 1 1 ${x + 8} 54Z" fill="#17703f"/><path d="M${x + 16} 63l2.6 6 6.4 .5 -5 4.2 1.7 6.3 -5.7 -3.4 -5.7 3.4 1.7 -6.3 -5 -4.2 6.4 -.5Z" fill="#17703f"/>`];
function geloof(B) {
  const V = VRAAGG[B.vraag];
  return {vast: tx(240, 22, V[0], 'middle', 17), boven: GELOOF.map((n, i) => { const x = 82 + 158 * i, open = B.om[i]; return klikbaar(`g${i}`, `${n}: ${open ? V[1][i] : 'klik voor het antwoord'}`, vak(x - 76, 36, 152, 252, open ? '#fff' : '#f4efe6', B.kies === i ? BRUIN : INKT, B.kies === i ? 'style="stroke-width:4"' : '') + TEKEN[i](x) + tx(x, 120, n, 'middle', 17) + (open ? regels(x, 150, V[1][i], 18, 'middle', 14.5) : tx(x, 200, '?', 'middle', 46, ZACHT)), B.klik); }).join('') + tx(240, 314, B.om.every(Boolean) ? 'Lees de drie antwoorden naast elkaar.' : 'Denk eerst na. Welk antwoord verwacht je?', 'middle', 14, ZACHT),
    label: `Drie kaarten: jodendom, christendom en islam. ${V[0]} ${GELOOF.map((n, i) => `${n}: ${B.om[i] ? V[1][i] : 'nog dicht'}`).join(' ')}`};
}

const SCENE = {landbouw, rome, plaatsen, trek, boer, nijl, lagen, stem, bestuur, geloof, foto: B => foto(FOTO[B.f])};
export const teken = (B, niv) => SCENE[B.scene](B, niv);
