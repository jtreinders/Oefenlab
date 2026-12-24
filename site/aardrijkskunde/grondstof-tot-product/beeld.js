// Bewegende tekeningen bij Van grondstof tot product. De aantallen in de kring komen uit model.js.
import { INKT, WATER, lijnpad, lengte, opLijn, stip, toeval, tekst } from '../beweging.js';
const METAAL = { koper: '#d9772b', kobalt: '#3d5fc4', lithium: '#f4f4f0' };

/* ---------- 1. Metaal uit gesteente of zout water ---------- */
const brok = (x, y, r, i, k) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i * 50})"><path d="M${-r} 0L${-r * .5} ${-r * .8}L${r * .6} ${-r * .7}L${r} ${r * .2}L${r * .3} ${r * .9}L${-r * .7} ${r * .6}Z" fill="#9a9188" stroke="${INKT}" stroke-width="1.6"/>${r > 7 ? `<circle cx="${-r * .3}" cy="${-r * .1}" r="${r * .17}" fill="${k}"/><circle cx="${r * .35}" cy="${r * .15}" r="${r * .14}" fill="${k}"/>` : ''}</g>`;
export function zuiver(soort, t) {
  const k = METAAL[soort]; let s = '<rect width="900" height="430" fill="#eef2ee"/><path d="M0 372H900V430H0Z" fill="#b9ad92"/>';
  if (soort === 'lithium') { // pekel verdampt in bassins, van blauw naar zoutgeel
    const bak = [['#5aa9cf', 'zout water', 5], ['#8fc6c0', 'minder water', 9], ['#d8d27a', 'heel zout', 15]];
    s = '<rect width="900" height="430" fill="#cfe7f5"/><circle cx="820" cy="70" r="38" fill="#ffd23f" stroke="#e0a800" stroke-width="4"/><path d="M0 240H900V430H0Z" fill="#d8c7a0"/>';
    bak.forEach(([kl, n, z], b) => { const x = 40 + b * 215; s += `<path d="M${x} 262H${x + 180}L${x + 160} 352H${x + 20}Z" fill="${kl}" stroke="${INKT}" stroke-width="3"/>`; for (let i = 0; i < z; i++) s += stip(x + 32 + toeval(i, b) * 116 + Math.sin(t + i) * 3, 276 + toeval(i, b + 3) * 60, 5.5, k);
      for (let i = 0; i < 6 - b; i++) { const u = (t * .35 + i / (6 - b) + b * .2) % 1; s += `<path d="M${x + 30 + i * 24} ${250 - u * 80}q8 -10 0 -20t0 -20" fill="none" stroke="#fff" stroke-width="4" opacity="${(1 - u).toFixed(2)}"/>`; }
      if (b < 2) { const u = (t * .5) % 1; s += `<path d="M${x + 174} 288H${x + 224}" stroke="${INKT}" stroke-width="15"/><path d="M${x + 170} 288H${x + 228}" stroke="${kl}" stroke-width="9"/>` + stip(x + 176 + u * 44, 288, 4, k); }
      s += tekst(x + 90, 384, n, { a: 'middle', m: 21 }); });
    const h = 14 + ((t * .12) % 1) * 46; s += `<path d="M614 300H700" stroke="${INKT}" stroke-width="5"/><path d="M690 290l14 10l-14 10" fill="none" stroke="${INKT}" stroke-width="5"/><path d="M720 352L${790 - h * .4} ${352 - h}Q790 ${344 - h} ${790 + h * .4} ${352 - h}L860 352Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>`;
    return s + tekst(790, 384, 'lithiumzout', { a: 'middle', m: 21 }) + tekst(14, 34, 'De zon laat water verdampen, het zout blijft over', { m: 23 }) + tekst(450, 418, 'wit: lithium, sterk uitvergroot', { a: 'middle', m: 20 });
  }
  const zuur = soort === 'kobalt';
  // band met erts naar de breker
  s += `<path d="M20 196L170 156" stroke="${INKT}" stroke-width="12"/>`; for (let i = 0; i < 4; i++) { const u = (t * .16 + i / 4) % 1; s += brok(20 + u * 150, 176 - u * 40, 15, i, k); }
  const kaak = Math.sin(t * 7) * 6; s += `<path d="M150 130L${190 + kaak} 262H176L130 262Z" fill="#6c7f88" stroke="${INKT}" stroke-width="3"/><path d="M262 130L${216 + kaak * .4} 262H262Z" fill="#6c7f88" stroke="${INKT}" stroke-width="3"/>`;
  for (let i = 0; i < 9; i++) { const u = (t * .5 + i / 9) % 1; s += brok(203 + (toeval(i, 1) - .5) * 14 + u * 18, 262 + u * 74, 5, i, k); } s += `<path d="M196 340H344" stroke="${INKT}" stroke-width="10"/>`;
  for (let i = 0; i < 9; i++) { const u = (t * .3 + i / 9) % 1; s += i % 3 ? brok(222 + u * 124, 330, 5, i, k) : stip(222 + u * 124, 330, 5, k); }
  // bak: metaal en gesteente uit elkaar halen
  s += `<path d="M350 176H560V356H350Z" fill="${zuur ? '#cfe39a' : WATER}" stroke="${INKT}" stroke-width="4"/>`;
  for (let i = 0; i < 16; i++) { const u = (t * .2 + toeval(i, 2)) % 1, x = 370 + toeval(i, 3) * 170; if (zuur) s += stip(x + Math.sin(t + i * 2) * 14, 196 + toeval(i, 4) * 120 + Math.cos(t * .8 + i) * 8, 4.5, k); else { const y = 344 - u * 160; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#fff" fill-opacity=".6" stroke="${INKT}" stroke-width="1.4"/>` + (i % 2 ? stip(x + 8, y + 4, 4, k) : ''); } }
  for (let i = 0; i < 12; i++) { const u = (t * .12 + toeval(i, 6)) % 1; s += brok(368 + toeval(i, 7) * 174, 206 + u * 142, 5.5, i, k); } s += `<path d="M352 345H558V355H352Z" fill="#9a9188"/>`;
  if (!zuur) s += Array.from({ length: 14 }, (_, i) => stip(362 + i * 14, 176 + Math.sin(t * 2 + i) * 2, 7, i % 2 ? k : '#f1ece0')).join('');
  // buis naar de laatste stap
  const l = [[560, zuur ? 236 : 196], [640, zuur ? 236 : 196], [640, 226], [690, 226]]; s += `<path d="${lijnpad(l)}" fill="none" stroke="${INKT}" stroke-width="20" stroke-linejoin="round"/><path d="${lijnpad(l)}" fill="none" stroke="#f3efe4" stroke-width="13" stroke-linejoin="round"/>`; const L = lengte(l); for (let i = 0; i < 6; i++) { const [x, y] = opLijn(l, (t * 44 + i * L / 6) % L); s += stip(x, y, 4.5, k); }
  if (zuur) { const g = 6 + ((t * .1) % 1) * 22; s += `<path d="M690 176H870V356H690Z" fill="#dfeec0" stroke="${INKT}" stroke-width="4"/><path d="M730 146V330M830 146V330" stroke="${INKT}" stroke-width="7"/><rect x="${830 - g / 2 - 3}" y="200" width="${g + 6}" height="130" fill="${k}" stroke="${INKT}" stroke-width="2"/><path d="M730 146H766M830 146H794" stroke="${INKT}" stroke-width="5"/>` + tekst(780, 156, '⚡', { a: 'middle', m: 30 }); for (let i = 0; i < 8; i++) { const u = (t * .25 + i / 8) % 1; s += stip(742 + u * 80, 210 + toeval(i, 8) * 110, 4, k); } }
  else { const f = i => 26 + Math.sin(t * 9 + i * 2) * 8; s += `<path d="M690 356V196Q780 130 870 196V356Z" fill="#8c5a48" stroke="${INKT}" stroke-width="4"/><path d="M716 300H844V336H716Z" fill="#ff9d2e" stroke="${INKT}" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<path d="M${726 + i * 30} 300q0 ${-f(i)} 12 ${-f(i) - 8}q14 ${f(i) * .6} 12 ${f(i) + 8}Z" fill="#ffd23f" stroke="#e0632a" stroke-width="2"/>`).join('')}`; }
  return s + tekst(196, 34, '1. breken', { a: 'middle' }) + tekst(455, 34, zuur ? '2. oplossen in zuur' : '2. met bellen scheiden', { a: 'middle' }) + tekst(780, 34, zuur ? '3. met stroom eruit' : '3. smelten', { a: 'middle' }) + tekst(455, 396, 'rest: afval', { a: 'middle', m: 20 }) + tekst(780, 396, soort, { a: 'middle', m: 20 });
}

/* ---------- 2. Van rechte lijn naar kring ---------- */
const mobiel = (x, y, s = 1, k = '#dff1fa') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-16" width="18" height="32" rx="3" fill="#3a4448" stroke="${INKT}" stroke-width="1"/><rect x="-6.5" y="-12" width="13" height="22" fill="${k}"/></g>`;
const WEG = { mijn: [[150, 116], [318, 116]], nieuw: [[440, 116], [600, 116]], bak: [[690, 186], [690, 296]], weg: [[790, 116], [850, 116], [850, 376]], recycle: [[626, 340], [440, 340]], terug: [[380, 292], [380, 172]], verlies: [[320, 340], [110, 340], [110, 380]] };
export function kringbeeld(r, inzamel, jaren, t) { // één stip staat voor ongeveer 10 porties metaal per jaar
  const inz = r.nodig * inzamel / 100, S = { mijn: [r.mijn, '#7a5a12'], nieuw: [r.nodig, '#8a8172'], bak: [inz, '#3f7d3a'], weg: [r.nodig - inz, '#b3261e'], recycle: [inz, '#3f7d3a'], terug: [r.terug, '#3f7d3a'], verlies: [inz - r.terug, '#b3261e'] };
  let s = '<rect width="900" height="430" fill="#eef2ee"/>';
  for (const [n, [v, k]] of Object.entries(S)) { const l = WEG[n], b = v < .5 ? 2 : 6 + Math.sqrt(v) * 1.0; s += `<path d="${lijnpad(l)}" fill="none" stroke="${INKT}" stroke-width="${b + 5}" stroke-linejoin="round"/><path d="${lijnpad(l)}" fill="none" stroke="${v < .5 ? '#d5d5cc' : k}" stroke-width="${b}" stroke-linejoin="round"/>`;
    if (v >= .5) { const L = lengte(l), afst = 9000 / v, m = Math.max(1, Math.round(L / Math.min(L, Math.max(13, afst)))); for (let i = 0; i < m; i++) { const [x, y] = opLijn(l, (t * 46 + i * L / m) % L); s += stip(x, y, 4, '#fff'); } } }
  // mijn, fabriek, gebruik, inzamelbak, recycling, afval
  s += `<path d="M20 160L52 78Q92 56 132 78L164 160Z" fill="#b98f62" stroke="${INKT}" stroke-width="3"/><path d="M36 150L58 96H126L148 150Z" fill="#8c6b40"/><path d="M48 128H136M54 110H130" stroke="${INKT}" stroke-width="2"/>`;
  s += `<path d="M318 168V84L348 62V84L378 62V84L408 62V84H442V168Z" fill="#9fb4bd" stroke="${INKT}" stroke-width="3"/><rect x="420" y="38" width="16" height="48" fill="#6c7f88" stroke="${INKT}" stroke-width="2"/><rect x="334" y="104" width="22" height="20" fill="#ffe39a" stroke="${INKT}"/><rect x="368" y="104" width="22" height="20" fill="#ffe39a" stroke="${INKT}"/>`;
  s += `<rect x="600" y="48" width="190" height="138" rx="10" fill="#fff" stroke="${INKT}" stroke-width="3"/>`; for (let i = 0; i < 20; i++) { const leeft = (toeval(i, 1) + t / (jaren * 3)) % 1, nieuw = leeft < .5 / (jaren * 3); s += mobiel(624 + (i % 7) * 23.6, 82 + Math.floor(i / 7) * 36, nieuw ? 1.18 : 1, nieuw ? '#ffe39a' : leeft > .85 ? '#b9b09c' : '#dff1fa'); }
  s += `<path d="M626 296H754L742 392H638Z" fill="#7fb377" stroke="${INKT}" stroke-width="3"/>${Array.from({ length: Math.round(inzamel / 20) }, (_, i) => mobiel(660 + i * 15, 356 - (i % 2) * 8, .9, '#b9b09c')).join('')}`;
  const h = t * 40 * (inz > 0); s += `<rect x="320" y="292" width="120" height="96" rx="8" fill="#cfe3c8" stroke="${INKT}" stroke-width="3"/><g transform="translate(380 340) rotate(${h.toFixed(1)})">${[0, 45, 90, 135].map(a => `<rect x="-32" y="-6" width="64" height="12" fill="#6c7f88" transform="rotate(${a})"/>`).join('')}<circle r="22" fill="#6c7f88" stroke="${INKT}" stroke-width="2"/><circle r="8" fill="#eee"/></g>`;
  const berg = (x, v) => { const q = 16 + Math.sqrt(v) * .9; return `<path d="M${x - q * 1.3} 392Q${x - q * .6} ${392 - q} ${x} ${392 - q * 1.3}Q${x + q * .7} ${392 - q} ${x + q * 1.3} 392Z" fill="#8d8378" stroke="${INKT}" stroke-width="3"/>`; };
  s += berg(850, r.nodig - inz) + berg(110, inz - r.terug);
  const l = (x, y, q) => tekst(x, y, q, { a: 'middle', m: 21 }); return s + l(92, 192, 'mijn') + l(300, 190, 'fabriek') + l(695, 36, '1000 telefoons in gebruik') + l(690, 418, 'inzamelen') + l(380, 418, 'recyclen') + l(850, 418, 'weg') + l(110, 418, 'verlies');
}
