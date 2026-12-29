/* Mayonaise, room en schuim – de beelden. Geen DOM. Oliedeel, dikte en slagroom komen uit kern.js. */
import {oliedeel, mayo, room, NAAM} from './kern.js';
import {f, klem, tx, lijn, stip, reeks, mod, toeval, g, glad, meng, raadsel, kader, INKT, VAK, BLAUW, GRIJS, RAND, TAU} from '../keuken.js';

const OLIE = '#f3c64b', WAT = '#cfe4f8', KOP = '#d9472b', VETB = '#f7dd8c';
/** Emulgator: rode kop in het water, staart in de olie. h = richting naar het water in graden. */
const emul = (x, y, h, m = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(h)}) scale(${m})"><path d="M0 -2.5q-7 -4 -13 0t-12 0M0 2.5q-7 4 -13 0t-12 0" fill="none" stroke="#7a4f00" stroke-width="2.6" stroke-linecap="round"/><circle r="6.5" fill="${KOP}" stroke="${INKT}" stroke-width="1.6"/></g>`;
const kom = (x, y, b, h) => `<path d="M${x} ${y}V${y + h - 26}Q${x} ${y + h} ${x + 26} ${y + h}H${x + b - 26}Q${x + b} ${y + h} ${x + b} ${y + h - 26}V${y}" fill="none" ${RAND}/>`;
const lucht = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="${INKT}" stroke-width="1.6"/>`;

const S = {
  /* Een fles die net geschud is, met en zonder emulgator. */
  fles(B) {
    const e = B.emul, n = 26, vast = `<path d="M94 34H146V60Q188 74 188 104V270Q188 288 170 288H70Q52 288 52 270V104Q52 74 94 60Z" fill="#fff" ${RAND}/><path d="M55 116H185V270Q185 285 170 285H70Q55 285 55 270Z" fill="${WAT}"/><rect x="90" y="20" width="60" height="18" rx="4" fill="${VAK}" ${RAND}/>`
      + tx(120, 314, e ? 'met emulgator' : 'zonder emulgator', 'middle', 17, VAK) + kader(250, 50, 214, 190) + tx(357, 268, 'sterk vergroot', 'middle', 15) + tx(357, 34, e ? 'druppels blijven los' : 'druppels vloeien samen', 'middle', 16, VAK);
    return {vast, eind: 9, los: t => { const u = e ? 0 : klem((t - .8) / 6.5, 0, 1), laag = 46 * u;
      const klein = reeks(n, i => { const x = 66 + 108 * toeval(i), y0 = 128 + 146 * toeval(i + 40), v = klem((t - .8 - 3.6 * toeval(i + 70)) / 2.4, 0, 1), y = e ? y0 + 2 * Math.sin(t * 2 + i) : y0 + (124 - y0) * v; return v >= 1 && !e ? '' : `<circle cx="${f(x + 1.5 * Math.sin(t * 3 + i))}" cy="${f(y)}" r="${e ? 5.5 : f(6 + 2.5 * v)}" fill="${OLIE}" stroke="${INKT}" stroke-width="1.3"/>`; }).join('');
      const P = [[302, 98], [398, 92], [322, 184], [412, 178]], s = e ? 0 : glad((t - 1) / 5), M = [[357, 142], [357, 142], [357, 142], [357, 142]], r0 = 27;
      const groot = s > .97 ? `<circle cx="357" cy="142" r="54" fill="${OLIE}" ${RAND}/>` : P.map(([x, y], i) => { const k = e ? 0 : klem(s * 1.6 - .2 * i, 0, 1), cx = x + (M[i][0] - x) * k * .72 + 2 * Math.sin(t * 2 + i), cy = y + (M[i][1] - y) * k * .72 + 2 * Math.cos(t * 1.7 + i); return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r0}" fill="${OLIE}" ${RAND}/>` + (e ? reeks(12, j => { const h = j * 30 + 8 * i; return emul(cx + r0 * Math.cos(h * Math.PI / 180), cy + r0 * Math.sin(h * Math.PI / 180), h, .72); }).join('') : ''); }).join('');
      return (laag > 1 ? `<path d="M55 ${116}H185V${f(116 + laag)}H55Z" fill="${OLIE}" stroke="${INKT}" stroke-width="1.6"/>` : '') + klein + groot; },
      label: e ? 'Een fles met olie, water en een emulgator, net geschud. De kleine oliedruppels blijven verdeeld in het water. Om elke druppel zit een laagje emulgator.' : 'Een fles met olie en water, net geschud. De oliedruppels stijgen op, vloeien samen en vormen een laag boven op het water.', legenda: [[OLIE, 'olie'], [WAT, 'water'], ...(e ? [[KOP, 'emulgator']] : [])]};
  },
  /* Eén druppel olie met emulgator op de grens. */
  grens() {
    const vast = kader(20, 20, 440, 250) + `<circle cx="164" cy="145" r="88" fill="${OLIE}" ${RAND}/>` + tx(164, 151, 'olie', 'middle', 20) + tx(50, 48, 'water', 'middle', 18, BLAUW) + g(334, 92, emul(0, 0, -90, 2.4)) + tx(358, 80, 'kop: houdt', 'start', 14) + tx(358, 97, 'van water', 'start', 14) + tx(358, 132, 'staart: houdt', 'start', 14) + tx(358, 149, 'van olie', 'start', 14) + tx(240, 300, 'emulgator zit op de grens van olie en water', 'middle', 17, VAK);
    return {vast, eind: 3.5, los: t => reeks(20, i => { const h = i * 18, k = glad((t - .3 - .08 * i) / 1.4), r = 88 + 26 * (1 - k), a = h + 22 * (1 - k) + 1.6 * Math.sin(t * 2 + i), q = a * Math.PI / 180; return emul(164 + r * Math.cos(q), 145 + r * Math.sin(q), a + 60 * (1 - k), 1.05); }).join(''), label: 'Een druppel olie in water. Eromheen zitten emulgatormoleculen. De rode kop steekt in het water en de staart steekt in de olie.', legenda: [[OLIE, 'olie'], [WAT, 'water'], [KOP, 'emulgator']]};
  },
  /* Een kom mayonaise en de oliedruppels vergroot. */
  mayo(B) {
    const {olie, giet = 'druppels', geheim} = B, d = oliedeel(olie), s = mayo(olie, giet), stuk = s === 'geschift', vol = 34 + olie * .42, y0 = 254;
    const dik = klem((d - .4) / .4, 0, 1), top = y0 - klem(vol, 0, 160), vul = stuk ? '#f0dc9a' : meng('#f0b93a', '#fbf1c4', klem(d * 1.15, 0, 1));
    const inhoud = `<path d="M34 ${f(top)}` + (stuk || dik < .5 ? `H186` : `Q72 ${f(top - 16 * dik)} 98 ${f(top - 3)}T150 ${f(top - 12 * dik)}T186 ${f(top)}`) + `V${y0 - 24}Q186 ${y0} 162 ${y0}H58Q34 ${y0} 34 ${y0 - 24}Z" fill="${vul}" stroke="${INKT}" stroke-width="1.4"/>` + (stuk ? `<path d="M34 ${f(top)}H186V${f(top + 30)}H34Z" fill="${OLIE}" stroke="${INKT}" stroke-width="1.4"/>` + reeks(12, i => `<ellipse cx="${f(48 + 124 * toeval(i))}" cy="${f(top + 44 + (y0 - top - 58) * toeval(i + 20))}" rx="9" ry="6" fill="#fff6d6" stroke="#b79a5c" stroke-width="1.2"/>`).join('') : '');
    const sp = 37, r = sp * .525 * Math.sqrt(Math.min(d, .9)), jit = 9 * (1 - klem(d / .74, 0, 1));
    const plek = reeks(7, j => reeks(7, i => [243 + sp * i + (j % 2) * sp / 2 + jit * (toeval(i * 9 + j) - .5) * 2, 60 + sp * .866 * j + jit * (toeval(i + j * 11) - .5) * 2])).flat().filter(([x, y]) => x > 226 + r + 8 * jit / 9 && x < 467 - r - 8 * jit / 9 && y > 40 + r + 8 * jit / 9 && y < 273 - r - 8 * jit / 9);
    const vast = inhoud + kom(32, 70, 156, 186) + tx(110, 32, B.tekst || `${olie} mL olie`, 'middle', 18, VAK) + tx(110, 54, giet === 'ineens' ? 'in één keer erbij' : 'beetje bij beetje', 'middle', 15) + (geheim ? '' : tx(110, 284, s, 'middle', 17, VAK) + tx(110, 306, `${Math.round(100 * d)}% olie`, 'middle', 15)) + kader(224, 38, 244, 236, WAT) + (geheim ? raadsel(346, 172) : '') + tx(346, 298, stuk ? 'druppels zijn samengevloeid' : geheim ? 'sterk vergroot' : d >= .74 ? 'de druppels zitten klem' : 'de druppels kunnen bewegen', 'middle', 15);
    const beweeg = klem((.76 - d) / .3, 0, 1);
    return {vast, eind: 1, los: geheim ? null : t => stuk ? [[300, 110, 52], [402, 122, 42], [330, 214, 44], [424, 216, 32]].map(([x, y, q], i) => `<circle cx="${f(x + 2 * Math.sin(t + i))}" cy="${f(y + 2 * Math.cos(t * .8 + i))}" r="${q}" fill="${OLIE}" ${RAND}/>`).join('') : olie < 1 ? reeks(14, i => emul(244 + 200 * toeval(i), 60 + 190 * toeval(i + 30), 360 * toeval(i + 60) + 8 * Math.sin(t + i), .9)).join('') : plek.map(([x, y], i) => { const cx = x + 7 * beweeg * Math.sin(t * 1.3 + i * 2), cy = y + 7 * beweeg * Math.cos(t * 1.1 + i * 3); return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${OLIE}" stroke="${KOP}" stroke-width="3"/>`; }).join(''),
      label: `Een kom met een dooier en ${B.tekst ? B.tekst.replace(' mL olie', '') : olie} milliliter olie, ${giet === 'ineens' ? 'in één keer erbij gegoten' : 'beetje bij beetje erbij geklopt'}.` + (geheim ? ' Bereken het percentage olie.' : ` ${Math.round(100 * d)} procent is olie. De mayonaise is ${s}.`), legenda: [[OLIE, 'olie'], [WAT, 'water'], [KOP, 'laagje emulgator']]};
  },
  /* Olie in water naast water in olie. */
  soort(B) {
    const vak = (x, id, buiten, bin) => { const uit = B.kies && B.kies !== id, P = reeks(16, i => [x + 28 + (i % 4) * 50 + (Math.floor(i / 4) % 2) * 24, 80 + Math.floor(i / 4) * 45]).filter(([q]) => q < x + 192);
      return `<g${uit ? ' opacity=".3"' : ''}>` + kader(x, 52, 212, 190, buiten) + P.map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${12 + 4 * (i % 3)}" fill="${bin}" ${RAND}/>`).join('') + tx(x + 106, 36, NAAM[id], 'middle', 16, VAK) + (B.geheim ? tx(x + 106, 270, '?', 'middle', 26, VAK) : tx(x + 106, 268, id === 'ow' ? 'melk, room, mayonaise' : 'boter, margarine', 'middle', 15) + tx(x + 106, 290, id === 'ow' ? 'mengt met water' : 'voelt vet aan', 'middle', 15)) + '</g>'; };
    return {vast: vak(18, 'ow', WAT, OLIE) + vak(250, 'wo', OLIE, WAT), los: null, label: 'Links oliedruppels in water. Rechts waterdruppels in olie.' + (B.geheim ? '' : ' Melk, room en mayonaise zijn oliedruppels in water. Boter en margarine zijn waterdruppels in olie.'), legenda: [[OLIE, 'olie of vet'], [WAT, 'water']]};
  },
  /* Room kloppen: kom en één luchtbel met vetbolletjes. */
  room(B) {
    const {m, T} = B, s = room(m, T), h = 62 * s.vol, y0 = 254, top = y0 - h, bot = s.boter, stijf = s.klont > .5 && bot < .5;
    const vast = `<path d="M34 ${f(top)}` + (stijf ? `Q60 ${f(top - 26)} 84 ${f(top - 2)}T130 ${f(top - 6)}T186 ${f(top)}` : 'H186') + `V${y0 - 24}Q186 ${y0} 162 ${y0}H58Q34 ${y0} 34 ${y0 - 24}Z" fill="${bot > .5 ? '#e9f1f4' : '#fffaf0'}" stroke="${INKT}" stroke-width="1.4"/>` + (bot > .1 ? reeks(13, i => `<ellipse cx="${f(56 + 108 * toeval(i))}" cy="${f(top + 8 + (h - 26) * toeval(i + 9) * .8)}" rx="${f(5 + 12 * bot)}" ry="${f(4 + 8 * bot)}" fill="${VETB}" stroke="#a9852f" stroke-width="1.4"/>`).join('') : '') + kom(32, 70, 156, 186)
      + tx(110, 32, `${String(m).replace('.', ',')} min kloppen`, 'middle', 17, VAK) + tx(110, 54, `room van ${T} °C`, 'middle', 15) + tx(110, 284, s.toestand.split(', ')[0], 'middle', 16, VAK) + (s.toestand.includes(', ') ? tx(110, 304, s.toestand.split(', ')[1], 'middle', 15, VAK) : '') + kader(224, 38, 244, 236, WAT) + tx(346, 298, bot > .9 ? 'boterklont in karnemelk' : m < .5 ? 'vetbolletjes in water' : 'luchtbel, sterk vergroot', 'middle', 15);
    return {vast, eind: 1, los: t => { const n = 26, k = s.klont;
      const bel = m >= .5 && bot < .9, R = 58 * (bot > 0 ? 1 - .7 * bot : 1);
      return (bel ? lucht(346, 156, R) + (R > 30 ? tx(346, 162, 'lucht', 'middle', 17) : '') : '') + reeks(n, i => { const h = i * TAU / 18 + .03 * Math.sin(t + i), ring = i < 18, vx = 240 + 212 * toeval(i + 3), vy = 54 + 204 * toeval(i + 33), rr = 10 + 2 * (i % 3), rx = 346 + (ring ? 68 + 0 : 88) * Math.cos(h + (ring ? 0 : .3)), ry = 156 + (ring ? 68 : 88) * Math.sin(h + (ring ? 0 : .3)), hb = i * 2.4, rb = 13 * Math.sqrt(i), bx = 346 + rb * Math.cos(hb), by = 156 + rb * Math.sin(hb);
        const trek = Math.min(1, k * 1.2), los = 1 - Math.max(trek, bot); let x = vx + (rx - vx) * trek, y = vy + (ry - vy) * trek; x += (bx - x) * bot; y += (by - y) * bot; x += 6 * los * Math.sin(t * 1.4 + i * 2); y += 6 * los * Math.cos(t * 1.2 + i * 3);
        const dx = x - 346, dy = y - 156, a = Math.hypot(dx, dy) || 1; if (bel && a < R + rr) { x = 346 + dx / a * (R + rr); y = 156 + dy / a * (R + rr); }
        return `<circle cx="${f(klem(x, 238, 454))}" cy="${f(klem(y, 52, 260))}" r="${rr}" fill="${T > 12 ? '#ffc93d' : VETB}" stroke="${INKT}" stroke-width="1.5"/>`; }).join(''); },
      label: `Room van ${T} graden na ${String(m).replace('.', ',')} minuten kloppen: ${s.toestand}. ` + (bot > .9 ? 'De vetbolletjes zijn samengeklonterd tot boter.' : s.klont > .5 ? 'De vetbolletjes zitten aan elkaar om de luchtbel.' : 'De vetbolletjes bewegen los door het water.'), legenda: [[VETB, 'vetbolletje'], [WAT, 'water'], ['#ffffff', 'lucht']]};
  }
};
export const teken = B => S[B.scene](B);
