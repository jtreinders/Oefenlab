/* Detailbeeld: één trap van de turbine of compressor, uitgerold tot een plat vlak.
 * De meedraaiende richting is naar beneden. Vaste schoepen zijn koper, draaiende schoepen staal, net als in de hoofddoorsnede.
 * De axiale snelheid is overal gelijk (100%). Hoeken staan als tangens ten opzichte van de as; w = c − u (snelheidsdriehoek).
 */
import {blue, orange, repeat, text} from '../machines/beeld.js';

const INK = '#22354a', n = x => Math.round(x * 10) / 10, STEEK = 52, KOORDE = 66;
/** u = bladsnelheid; a = absolute en w = relatieve richting vóór/na het draaiende wiel (tangens). */
export const TRAP = {
  impuls: {u: .95, c1: 1.9, w1: .95, w2: -.95, c2: 0, vast: 'voor', titel: 'Impulstrap', regels: ['Leidschoep: druk daalt, stoom versnelt.', 'Rotorschoep: buigt de stoom om.']},
  reactie: {u: 1.5, c1: 1.5, w1: 0, w2: -1.5, c2: 0, vast: 'voor', titel: 'Reactietrap', regels: ['De druk daalt in beide kanalen.', 'Ook in de rotor versnelt het gas.']},
  compressor: {u: 1.25, c1: 0, w1: -1.25, w2: -.55, c2: .7, vast: 'na', titel: 'Compressortrap', regels: ['Rotor: geeft de lucht energie.', 'Leidschoep: remt af, druk stijgt.']}
};
/** Zijwaartse weg over een schoep als de richting gelijkmatig van a naar b draait. */
const weg = (a, b, s) => KOORDE * (a * s + (b - a) * s * s / 2);
const blad = (x, y, a, b, vul, dik) => {
  const rand = k => Array.from({length: 15}, (_, i) => { const s = i / 14, h = dik * (1.9 * Math.sqrt(s) * (1 - s) + .12) * k, r = a + (b - a) * s, l = Math.hypot(1, r); return `${n(x + KOORDE * s - h * r / l)} ${n(y + weg(a, b, s) + h / l)}`; });
  return `<path d="M${rand(1).join('L')}L${rand(-1).reverse().join('L')}Z" fill="${vul}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
};
const pijl = (x, y, dx, dy, kleur, naam, nx = 0, ny = 0) => { const l = Math.hypot(dx, dy); return l < 4 ? '' : `<path d="M${n(x)} ${n(y)}l${n(dx)} ${n(dy)}" stroke="${kleur}" stroke-width="3"/><path d="M${n(x + dx)} ${n(y + dy)}l${n((-9 * dx - 5 * dy) / l)} ${n((-9 * dy + 5 * dx) / l)}l${n(10 * dy / l)} ${n(-10 * dx / l)}Z" fill="${kleur}"/>${text(naam, n(x + dx / 2 + nx), n(y + dy / 2 + ny)).replace('<text', `<text style="fill:${kleur}"`)}`; };

export function schoepView(soort, t, {flow = true, druk} = {}, draait = true) {
  const s = TRAP[soort], voor = s.vast === 'voor', x1 = 70, x2 = x1 + KOORDE + 26, eind = x2 + KOORDE, uit = eind + 40;
  const A = voor ? [0, s.c1] : [s.w1, s.w2], B = voor ? [s.w1, s.w2] : [s.c2, 0];          // richting in het eerste en tweede wiel, elk in zijn eigen stelsel
  const tijd = draait ? t : 0, schuif = tijd * STEEK * 1.8;                                  // verplaatsing van de rotor; u px per px axiaal
  const s1 = voor ? 0 : schuif, s2 = voor ? schuif : 0, mod = (a, b) => ((a % b) + b) % b;
  const rij = (x, a, b, off, draaiend) => repeat(12, i => blad(x, -120 + i * STEEK + mod(off, STEEK), a, b, draaiend ? 'url(#staal)' : 'url(#koper)', voor ? 6.5 : 4));
  // Plaats van een deeltje na axiale weg d; het deeltje volgt in elk wiel precies het schoepkanaal.
  const baan = d => {
    let y = 0; const u1 = voor ? 0 : s.u, u2 = voor ? s.u : 0, tussen = voor ? s.c1 : s.c2;
    const d1 = Math.min(KOORDE, Math.max(0, d - x1)); y += weg(...A, d1 / KOORDE) + u1 * d1;
    y += tussen * Math.min(x2 - x1 - KOORDE, Math.max(0, d - x1 - KOORDE));
    const d2 = Math.min(KOORDE, Math.max(0, d - x2)); y += weg(...B, d2 / KOORDE) + u2 * d2;
    return y + (voor ? s.c2 : 0) * Math.max(0, d - eind);
  };
  // In de spleet vóór elk wiel schuift een deeltje een klein beetje op. Zo komt het in een kanaal uit en nooit op een schoep.
  const pxPerU = 1 / s.u; let gas = '';
  if (flow) for (let k = Math.floor((schuif - (uit - 20) * s.u) / STEEK) - 1; k <= Math.ceil(schuif / STEEK) + 1; k += 1 / 3) for (let baanNr = -9; baanNr < 9; baanNr++) for (const h of [.34, .66]) {
    const x = 20 + (schuif - k * STEEK) * pxPerU; if (x < 20 || x > uit) continue;
    const xr = voor ? x2 : x1, inkomst = (xr - 20) * s.u, yr = voor ? weg(...A, 1) + s.c1 * (x2 - x1 - KOORDE) : 0;
    const y0 = baanNr * STEEK + h * STEEK, fase = mod(inkomst + k * STEEK, STEEK), rel = mod(y0 + yr - fase, STEEK);
    const bij = q => STEEK * (.3 + .4 * q / STEEK) - q, naar = bij(rel), meng = Math.min(1, Math.max(0, (x - (voor ? x1 + KOORDE : 20)) / (voor ? x2 - x1 - KOORDE : x1 - 20)));
    const meng2 = voor ? 0 : Math.min(1, Math.max(0, (x - x1 - KOORDE) / (x2 - x1 - KOORDE)));
    const y = y0 + naar * meng + baan(x) + meng2 * bij(mod(y0 + naar + baan(x2), STEEK)); if (y > 8 && y < 352) gas += `<circle cx="${n(x)}" cy="${n(y)}" r="2.3" fill="${blue}"/>`;
  }
  // Snelheidsdriehoeken met schaal 34 px voor de axiale snelheid.
  const S = 36, drie = (x, y, c, w, kop) => `${text(kop, x - 8, y - (c < 0 || w < 0 ? 62 : 22), 'start')}${pijl(x, y, S, c * S, blue, 'c', c > .1 ? 2 : -2, c > .1 ? 24 : -9)}${pijl(x, y, S, w * S, orange, 'w', w < -.1 ? -8 : c > .1 ? 6 : -2, w < -.1 ? -10 : -9)}${pijl(x + S, y + w * S, 0, s.u * S, INK, 'u', 13, 5)}`;
  const kracht = voor ? 1 : -1, ky = 180, rx = (voor ? x2 : x1) + KOORDE / 2;
  return `<clipPath id="schoepkader"><rect x="16" y="22" width="${uit - 16}" height="306" rx="8"/></clipPath><rect x="16" y="22" width="${uit - 16}" height="306" rx="8" fill="#eaf4fa" stroke="#8fa0b0"/>
    <g clip-path="url(#schoepkader)">${rij(x1, ...A, s1, !voor)}${rij(x2, ...B, s2, voor)}${gas}</g>
    ${text(voor ? 'vast' : 'draait', x1 + KOORDE / 2, 346)}${text(voor ? 'draait' : 'vast', x2 + KOORDE / 2, 346)}
    <path d="M${n(rx)} ${ky - 26 * kracht}V${ky + 14 * kracht}" stroke="#fff" stroke-width="9"/>${pijl(rx, ky - 26 * kracht, 0, 52 * kracht, '#b3261e', 'F', 15, 0)}
    ${text(s.titel, 322, 38, 'start').replace('<text', '<text font-weight="700"')}${s.regels.map((q, i) => text(q, 322, 60 + 20 * i, 'start')).join('')}
    ${drie(338, soort === 'compressor' ? 190 : 156, s.c1, s.w1, 'Vóór de rotor')}${drie(500, soort === 'compressor' ? 190 : 190, s.c2, s.w2, 'Na de rotor')}
    ${['c = snelheid voor iemand die stilstaat', 'w = snelheid gezien vanaf de rotor', 'u = snelheid van de rotorschoep', voor ? 'F = kracht van het gas op de rotor' : 'F = kracht van de lucht op de rotor'].map((q, i) => text(q, 322, 274 + 20 * i, 'start').replace('<text', `<text style="fill:${[blue, orange, INK, '#b3261e'][i]}"`)).join('')}
    ${druk ? druk.map((q, i) => text(q, [42, (x1 + KOORDE + x2) / 2, eind + 22][i], 16)).join('') : ''}`;
}
