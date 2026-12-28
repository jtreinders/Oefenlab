/* Platen (SVG) voor het lab Kernsplijting en kernfusie. */
import { NUCLIDEN, BIJ_SYM } from '../../gedeeld/kernhulp.js';

const INKT = '#16233b', ZACHT = '#55647e', LIJN = '#c9d4e5', VAK = '#c2410c';
export const M_H = 1.007825, M_N = 1.008665, MEV = 931.494;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const svg = (w, h, label, inhoud) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet" font-family="'Atkinson Hyperlegible', system-ui, sans-serif">${inhoud}</svg>`;
const txt = (x, y, t, { maat = 13, vet = false, kleur = INKT, anker = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${maat}" ${vet ? 'font-weight="700"' : ''} fill="${kleur}" text-anchor="${anker}">${t}</text>`;
const komma = x => String(x).replace('.', ',');
const pijl = (id, k) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${k}"/></marker>`;

/* bindingsenergie per kerndeeltje (MeV) uit de atoommassa */
export function bindingPerDeeltje(naam) {
  const x = NUCLIDEN[naam];
  if (!x || !x.m || x.A < 2) return null;
  return (x.Z * M_H + (x.A - x.Z) * M_N - x.m) * MEV / x.A;
}
/* per massagetal de stabielste (of langstlevende) kern */
export function kromme() {
  const per = {};
  for (const [k, x] of Object.entries(NUCLIDEN)) {
    if (x.meta || !x.m || x.A < 2 || (x.t && x.t < 3.15e7)) continue;
    const b = bindingPerDeeltje(k);
    if (!per[x.A] || b > per[x.A].b) per[x.A] = { k, b };
  }
  return Object.entries(per).map(([A, v]) => [+A, v.b, v.k]).sort((a, b) => a[0] - b[0]);
}

export function bindingsKromme({ licht = ['H-2', 'He-4', 'Fe-56', 'U-235'], pijlen = false } = {}) {
  const W = 620, H = 400, X0 = 60, Y0 = 340, B = 530, Hh = 290;
  const X = A => X0 + A / 250 * B, Y = b => Y0 - b / 9.5 * Hh;
  let s = `<defs>${pijl('kp', '#17703f')}${pijl('kq', '#b3261e')}</defs>` + txt(16, 24, 'Bindingsenergie per kerndeeltje', { maat: 15, vet: true });
  for (let b = 0; b <= 9; b += 1) s += `<line x1="${X0}" y1="${Y(b)}" x2="${X0 + B}" y2="${Y(b)}" stroke="${LIJN}"/>` + txt(X0 - 6, Y(b) + 4, b, { maat: 10, kleur: ZACHT, anker: 'end' });
  for (let A = 0; A <= 250; A += 50) s += txt(X(A), Y0 + 16, A, { maat: 10, kleur: ZACHT, anker: 'middle' });
  let d = '';
  for (const [A, b] of kromme()) d += (d ? 'L' : 'M') + X(A).toFixed(1) + ',' + Y(b).toFixed(1);
  s += `<path d="${d}" fill="none" stroke="${VAK}" stroke-width="2.2"/>`;
  for (const k of licht) {
    const x = NUCLIDEN[k], b = bindingPerDeeltje(k); if (b == null) continue;
    s += `<circle cx="${X(x.A)}" cy="${Y(b)}" r="5.5" fill="#2f86d6"/>` + txt(X(x.A) + 8, Y(b) - 8, `${k.replace('-', '‑')} (${komma(b.toFixed(1))})`, { maat: 11, vet: true });
  }
  if (pijlen) {
    s += `<line x1="${X(4)}" y1="${Y(1.4)}" x2="${X(40)}" y2="${Y(7.2)}" stroke="#17703f" stroke-width="3" marker-end="url(#kp)"/>` + txt(X(20) + 14, Y(4), 'fusie', { maat: 13, vet: true, kleur: '#17703f' });
    s += `<line x1="${X(235)}" y1="${Y(7.2)}" x2="${X(125)}" y2="${Y(8.2)}" stroke="#b3261e" stroke-width="3" marker-end="url(#kq)"/>` + txt(X(185), Y(7.95) - 10, 'splijting', { maat: 13, vet: true, kleur: '#b3261e', anker: 'middle' });
  }
  s += `<line x1="${X0}" y1="${Y0}" x2="${X0 + B}" y2="${Y0}" stroke="${INKT}"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="40" stroke="${INKT}"/>`;
  s += txt(X0 + B / 2, Y0 + 34, 'massagetal A', { maat: 12, anker: 'middle' }) + `<text x="18" y="${Y0 - Hh / 2}" font-size="12" fill="${INKT}" transform="rotate(-90 18 ${Y0 - Hh / 2})" text-anchor="middle">MeV per kerndeeltje</text>`;
  s += txt(16, H - 6, 'Hoger = steviger gebonden. Kernen rond ijzer zitten het stevigst. Uit atoommassa\'s (AME2020).', { maat: 11, kleur: ZACHT });
  return svg(W, H, 'Grafiek: bindingsenergie per kerndeeltje stijgt tot ijzer en daalt daarna langzaam', s);
}

/* ---------- een reactie met massa's ---------- */
export function reactie({ links = [], rechts = [], titel = 'Reactie', verborgen = false } = {}) {
  const som = l => l.reduce((t, [, m, n = 1]) => t + m * n, 0), sl = som(links), sr = som(rechts), dm = sl - sr;
  let s = txt(16, 24, titel, { maat: 15, vet: true });
  const kol = (x, kop, l, totaal) => {
    s += txt(x, 56, kop, { maat: 13, vet: true });
    l.forEach(([n, m, k = 1], i) => { s += txt(x, 82 + i * 22, `${k > 1 ? k + ' × ' : ''}${n}: ${komma(m.toFixed(6))} u`, { maat: 13 }); });
    s += txt(x, 82 + l.length * 22 + 6, verborgen ? 'samen: ?' : `samen: ${komma(totaal.toFixed(6))} u`, { maat: 13, vet: true });
  };
  kol(16, 'Vóór', links, sl); kol(320, 'Na', rechts, sr);
  s += `<rect x="16" y="200" width="588" height="74" rx="10" fill="#fff4ec" stroke="${VAK}"/>`;
  s += txt(310, 230, verborgen ? 'Δm = ? u' : `Δm = ${komma(dm.toFixed(6))} u`, { maat: 16, vet: true, kleur: VAK, anker: 'middle' });
  s += txt(310, 258, verborgen ? 'E = ? MeV' : `E = Δm · 931,5 MeV ≈ ${komma((dm * MEV).toFixed(1))} MeV`, { maat: 15, vet: true, anker: 'middle' });
  s += txt(16, 300, 'Atoommassa\'s (inclusief elektronen); de elektronen vallen links en rechts tegen elkaar weg.', { maat: 11, kleur: ZACHT });
  return svg(620, 312, verborgen ? `${titel}: massa vóór en na; het verschil reken je zelf uit` : `${titel}: massaverschil ${dm.toFixed(5)} u, ongeveer ${Math.round(dm * MEV)} MeV`, s);
}

/* ---------- bewegende platen: zuivere functies van de tijd t (s) ---------- */
const PI2 = 2 * Math.PI, klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), meng = (a, b, q) => a + (b - a) * q, stuk = (u, a, b) => klem((u - a) / (b - a)), r1 = n => n.toFixed(1);
/** punt op een gebroken lijn; q van 0 naar 1 */
export function langs(p, q) {
  const l = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])); let d = klem(q) * l.reduce((a, b) => a + b, 0), i = 0;
  while (i < l.length - 1 && d > l[i]) d -= l[i++];
  const f = l[i] ? d / l[i] : 0; return [meng(p[i][0], p[i + 1][0], f), meng(p[i][1], p[i + 1][1], f)];
}
const lijnD = p => 'M' + p.map(a => a.join(' ')).join('L');
const neutron = (x, y, r = 6) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="#9aa5b8" stroke="${INKT}" stroke-width="1.2"/>`;
const proton = (x, y, r = 11) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="#ef6a6a" stroke="${INKT}" stroke-width="1.2"/><path d="M${r1(x - r * .45)} ${r1(y)}h${r1(r * .9)}M${r1(x)} ${r1(y - r * .45)}v${r1(r * .9)}" stroke="#fff" stroke-width="2.2"/>`;

/* ---------- kettingreactie (schema) ---------- */
const LAAG = [[[84, 190]], [[212, 110], [212, 270]], [[352, 66], [352, 148], [352, 232], [352, 314]]];
/** Aantal splijtingen per ronde: 1, 2, 4. Elke kern maakt 3 neutronen; hier doet er per kern steeds één niet mee. */
export const KETENDUUR = 9;
export function keten({ t = 7.5 } = {}) {
  const u = t % KETENDUUR, T = [1.2, 3.2, 5.2]; let s = txt(16, 24, 'Kettingreactie: 1, 2, 4, 8 …', { maat: 17, vet: true });
  const vlieg = (x1, y1, x2, y2, t0, d) => { const q = stuk(u, t0, t0 + d); return q > 0 && q < 1 ? `<path d="M${r1(x1)} ${r1(y1)}L${r1(meng(x1, x2, q))} ${r1(meng(y1, y2, q))}" stroke="#2f86d6" stroke-width="2" stroke-dasharray="3 5"/>` + neutron(meng(x1, x2, q), meng(y1, y2, q)) : ''; };
  s += vlieg(6, 190, 84, 190, 0, T[0]);
  LAAG.forEach((l, i) => l.forEach(([x, y], j) => {
    const na = u - T[i], uit = i < 2 ? LAAG[i + 1].slice(j * 2, j * 2 + 2) : [[480, y - 34], [480, y + 26]];
    if (na < 0) { s += `<circle cx="${x}" cy="${y}" r="19" fill="#6f9a7c" stroke="#3c5a46" stroke-width="1.6"/>` + txt(x, y + 5, 'U', { maat: 15, vet: true, kleur: '#fff', anker: 'middle' }); return; }
    const w = klem(na / .8), d = 17 * w;
    if (na < .7) s += `<circle cx="${x}" cy="${y}" r="${r1(14 + 34 * na)}" fill="#ffb020" opacity="${r1(.8 - na)}"/>`;
    s += `<ellipse cx="${x - 2}" cy="${r1(y - d)}" rx="13" ry="${r1(meng(17, 12, w))}" fill="#c78a4a" stroke="${INKT}" stroke-width="1.2"/><ellipse cx="${x + 2}" cy="${r1(y + d)}" rx="11" ry="${r1(meng(17, 10, w))}" fill="#a0719f" stroke="${INKT}" stroke-width="1.2"/>`;
    uit.forEach(([a, b]) => { s += vlieg(x, y, a, b, T[i], 2); });
    s += vlieg(x, y, x + 96, j < l.length / 2 ? y - 110 : y + 110, T[i], 2);
  }));
  [[84, '1'], [212, '2'], [352, '4'], [446, '8 …']].forEach(([x, n]) => { s += txt(x, 366, n, { maat: 17, vet: true, anker: 'middle', kleur: VAK }); });
  s += txt(16, 392, 'splijtingen per ronde. Eén neutron per kern gaat hier verloren.', { maat: 14, kleur: ZACHT });
  return svg(480, 400, 'Kettingreactie: een neutron splijt een uraankern, de nieuwe neutronen splijten er twee, dan vier, dan acht', s);
}

/* ---------- kerncentrale: drie gescheiden waterkringen ---------- */
export const KRING1 = [[96, 118], [96, 100], [176, 100], [176, 236], [200, 236], [200, 150], [186, 150], [186, 262], [96, 262], [96, 240]];
export const KRING2S = [[216, 96], [216, 66], [312, 66], [312, 96]];
export const KRING2W = [[312, 226], [312, 292], [232, 292], [232, 240]];
export const KRING3 = [[474, 206], [300, 206], [300, 226], [474, 226]];
export function centrale({ t = 1 } = {}) {
  let s = txt(12, 24, 'Kerncentrale met drie waterkringen', { maat: 17, vet: true });
  const buis = (p, k, w = 9) => `<path d="${lijnD(p)}" fill="none" stroke="#5e6d79" stroke-width="${w + 3}" stroke-linejoin="round"/><path d="${lijnD(p)}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const stroom = (p, n, v, k, r = 3) => Array.from({ length: n }, (_, i) => { const q = (t * v + i / n) % 1, [x, y] = langs(p, q); return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${typeof k === 'function' ? k(q) : k}"/>`; }).join('');
  // reactorvat met splijtstof, regelstaven en water; stoomgenerator; condensor
  s += `<rect x="24" y="112" width="112" height="136" rx="20" fill="#f7cdbf" stroke="${INKT}" stroke-width="2"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${38 + i * 24}" y="150" width="11" height="76" fill="#6f9a7c" stroke="#3c5a46"/><circle cx="${43.5 + i * 24}" cy="${r1(160 + ((t * 23 + i * 31) % 56))}" r="${r1(4 + 2 * Math.sin(t * 5 + i * 2))}" fill="#ffb020"/>`;
  for (let i = 0; i < 3; i++) s += `<rect x="${52 + i * 24}" y="96" width="6" height="94" fill="#3f4b60"/>`;
  s += `<rect x="160" y="96" width="84" height="158" rx="16" fill="#e8f1f8" stroke="${INKT}" stroke-width="2"/><rect x="162" y="172" width="80" height="80" rx="14" fill="#bcdcf2"/>`;
  s += buis(KRING1, '#f3b8a4', 8) + stroom(KRING1, 22, .09, q => q < .42 ? '#c2301c' : q < .7 ? '#c26a4a' : '#7a5bb0');
  for (let i = 0; i < 9; i++) { const q = (t * .6 + i / 9) % 1; s += `<circle cx="${212 + i * 37 % 26}" cy="${r1(meng(236, 176, q))}" r="${r1(2 + 2 * q)}" fill="#fff" stroke="#7fb2d6"/>`; }
  s += buis(KRING2S, '#eef2f5') + buis(KRING2W, '#a9d3ef') + stroom(KRING2S, 10, .55, '#93a4b3', 2.6) + stroom(KRING2W, 9, .16, '#1f6fa8');
  s += `<path d="M284 98H340L352 176H272Z" fill="#dfe6ec" stroke="${INKT}" stroke-width="2"/>`;
  for (let i = 0; i < 5; i++) { const y = 108 + i * 14, h = 22 + i * 3; s += `<path d="M${312 - h} ${y}H${312 + h}" stroke="#7d8c98" stroke-width="3"/>` + [0, 1, 2].map(k => { const x = Math.cos(t * 5 + k * PI2 / 3 + i) * h; return `<path d="M${r1(312 + x - 3)} ${y + 5}L${r1(312 + x + 3)} ${y - 5}" stroke="#3f4b60" stroke-width="3.4"/>`; }).join(''); }
  s += `<rect x="272" y="176" width="80" height="66" rx="8" fill="#eef2f5" stroke="${INKT}" stroke-width="2"/><rect x="274" y="224" width="76" height="16" fill="#a9d3ef"/>`;
  s += buis(KRING3, '#c9e8d8', 7) + stroom(KRING3, 13, .13, q => q < .5 ? '#1b8a6b' : '#d08a2e');
  for (let i = 0; i < 6; i++) { const q = (t * .8 + i / 6) % 1; s += `<path d="M${284 + i * 11} ${r1(meng(190, 220, q))}v5" stroke="#1f6fa8" stroke-width="3" stroke-linecap="round" opacity="${q < .4 ? .2 : 1}"/>`; }
  s += `<path d="M344 134H388" stroke="${INKT}" stroke-width="6"/><circle cx="414" cy="134" r="27" fill="#fff4ec" stroke="${INKT}" stroke-width="2"/><g transform="rotate(${r1(t * 5 * 57.3 % 360)} 414 134)"><rect x="396" y="128" width="18" height="12" fill="#c0392b"/><rect x="414" y="128" width="18" height="12" fill="#2f6fb0"/></g>`;
  s += `<path d="M414 107V66H474" fill="none" stroke="#b8860b" stroke-width="3"/>`; for (let i = 0; i < 4; i++) { const [x, y] = langs([[414, 107], [414, 66], [474, 66]], (t * .5 + i / 4) % 1); s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4" fill="#f5b400" stroke="#8a6500"/>`; }
  const L = (x, y, a, k = INKT, anker = 'middle', maat = 14) => txt(x, y, a, { maat, vet: true, kleur: k, anker });
  s += L(66, 88, 'regelstaven', INKT, 'middle') + L(62, 284, 'reactor') + L(166, 284, 'stoom-', INKT, 'middle') + L(166, 300, 'generator', INKT, 'middle') + L(262, 56, 'stoom', ZACHT) + L(366, 100, 'turbine', INKT, 'start', 13).replace('start', 'middle') + L(414, 180, 'generator') + L(440, 54, 'stroom', '#8a6500') + L(364, 262, 'condensor') + L(446, 246, 'koelwater', '#15705a', 'middle');
  s += `<circle cx="20" cy="330" r="6" fill="#c2301c"/>` + txt(32, 335, '1: water onder hoge druk haalt warmte uit de reactor.', { maat: 14 }) + `<circle cx="20" cy="352" r="6" fill="#1f6fa8"/>` + txt(32, 357, '2: water wordt stoom, drijft de turbine aan en condenseert.', { maat: 14 }) + `<circle cx="20" cy="374" r="6" fill="#1b8a6b"/>` + txt(32, 379, '3: koelwater uit zee of rivier. De kringen mengen niet.', { maat: 14 });
  s += txt(12, 398, 'Ongeveer een derde van de warmte wordt elektrische energie.', { maat: 13, kleur: ZACHT });
  return svg(480, 404, 'Kerncentrale. In kring 1 haalt water onder hoge druk warmte uit de reactor. In kring 2 wordt water stoom, drijft de turbine met generator aan en condenseert. In kring 3 stroomt koelwater.', s);
}

/* ---------- fusie in de zon en op aarde ---------- */
export const FUSIEDUUR = 8;
/* kerndeeltjes van een lichte kern rond (x, y): p protonen en n neutronen */
const kern = (x, y, p, n, hoek = 0) => { const N = p + n, d = N === 1 ? 0 : N === 2 ? 10 : N === 3 ? 12 : 14; let s = ''; for (let i = 0; i < N; i++) { const a = hoek + i * PI2 / N; const f = p === 2 && n === 2 ? i % 2 === 0 : i < p; s += (f ? proton : (a_, b_) => neutron(a_, b_, 11))(x + Math.cos(a) * d, y + Math.sin(a) * d); } return s; };
const flits = (x, y, q, r = 60) => q > 0 && q < 1 ? `<circle cx="${x}" cy="${y}" r="${r1(14 + r * q)}" fill="#ffc83d" opacity="${r1(.85 * (1 - q))}"/>` + [0, 1, 2, 3, 4, 5].map(i => { const a = i * PI2 / 6 + .3; return `<path d="M${r1(x + Math.cos(a) * (24 + r * q))} ${r1(y + Math.sin(a) * (24 + r * q))}l${r1(Math.cos(a) * 16)} ${r1(Math.sin(a) * 16)}" stroke="${VAK}" stroke-width="3" opacity="${r1(1 - q)}"/>`; }).join('') : '';
/** Plaats van de deeltjes bij D + T: samen naar het midden, daarna vliegt het neutron vier keer zo ver als helium. */
export function fusieDT(u) {
  const naar = stuk(u, .06, .42) ** 2, uit = stuk(u, .46, .92), X = 240;
  return { samen: u >= .44, D: X - 170 * (1 - naar) - 12, T: X + 170 * (1 - naar) + 12, He: X - 52 * uit, n: X + 208 * uit, flits: stuk(u, .44, .64) };
}
export function fusieAarde({ t = 6 } = {}) {
  const u = t % FUSIEDUUR / FUSIEDUUR, f = fusieDT(u), y = 150; let s = txt(12, 26, 'Fusie op aarde: deuterium en tritium', { maat: 17, vet: true });
  s += `<rect x="8" y="78" width="464" height="146" rx="60" fill="#fff0f6" stroke="#d9a4c4" stroke-width="2"/>`;
  s += flits(240, y, f.flits, 58);
  if (!f.samen) s += kern(f.D, y, 1, 1, t * 3) + kern(f.T, y, 1, 2, -t * 3) + txt(f.D, y - 32, 'deuterium', { maat: 15, vet: true, anker: 'middle' }) + txt(f.T, y + 46, 'tritium', { maat: 15, vet: true, anker: 'middle' });
  else s += kern(f.He, y, 2, 2, t * 2) + neutron(f.n, y, 11) + (f.flits > .5 ? txt(f.He, y - 34, 'helium-4', { maat: 15, vet: true, anker: 'middle' }) + txt(Math.min(436, f.n), y + 34, 'neutron', { maat: 15, vet: true, anker: 'middle' }) : '');
  s += txt(240, 262, f.samen ? 'Er komt 17,6 MeV vrij.' : 'De kernen stoten elkaar af: allebei zijn ze positief.', { maat: 16, vet: true, kleur: VAK, anker: 'middle' }) + txt(240, 284, f.samen ? 'Het neutron krijgt daarvan het grootste deel.' : 'Alleen als ze heel snel zijn, komen ze dicht genoeg bij elkaar.', { maat: 14, anker: 'middle' });
  s += `<circle cx="60" cy="318" r="0"/>` + proton(24, 318, 9) + txt(40, 323, 'proton', { maat: 14 }) + neutron(108, 318, 9) + txt(124, 323, 'neutron', { maat: 14 });
  s += txt(12, 352, 'Nodig: ongeveer 150 miljoen °C. Een magneetveld houdt het', { maat: 14, kleur: ZACHT }) + txt(12, 370, 'hete gas (plasma) weg van de wand. ITER in Frankrijk bouwt', { maat: 14, kleur: ZACHT }) + txt(12, 388, 'zo’n reactor. Deeltjes zijn sterk vergroot en vertraagd.', { maat: 14, kleur: ZACHT });
  return svg(480, 400, 'Een deuteriumkern en een tritiumkern smelten samen tot helium-4 en een snel neutron. Daarbij komt 17,6 MeV vrij.', s);
}
export function fusieZon({ t = 6 } = {}) {
  const u = t % FUSIEDUUR / FUSIEDUUR, naar = stuk(u, .06, .44) ** 2, samen = u >= .46, X = 330, Y = 176; let s = `<defs><radialGradient id="zon"><stop offset="0" stop-color="#fff3a6"/><stop offset=".7" stop-color="#f5a623"/><stop offset="1" stop-color="#e06b00"/></radialGradient></defs>` + txt(12, 26, 'Fusie: de energie van de zon', { maat: 17, vet: true });
  s += `<circle cx="104" cy="164" r="${r1(80 + 1.5 * Math.sin(t * 2))}" fill="url(#zon)"/><circle cx="104" cy="164" r="20" fill="none" stroke="${INKT}" stroke-width="2"/><path d="M120 151L212 86M120 177L212 268" stroke="${INKT}" stroke-width="1.4" stroke-dasharray="4 4"/><rect x="212" y="70" width="258" height="212" rx="14" fill="#fff8e3" stroke="${INKT}" stroke-width="1.6"/>`;
  s += txt(104, 272, 'kern van de zon:', { maat: 14, anker: 'middle' }) + txt(104, 290, '15 miljoen °C', { maat: 14, anker: 'middle', vet: true });
  if (!samen) for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, d = meng(96, 15, naar); s += proton(X + Math.cos(a) * d * 1.05 + Math.sin(t * 5 + i) * 3 * (1 - naar), Y + Math.sin(a) * d * .82); }
  else s += flits(X, Y, stuk(u, .46, .7), 56) + kern(X, Y, 2, 2, t * .8);
  s += txt(X + 11, 96, samen ? '1 heliumkern' : '4 protonen', { maat: 16, vet: true, anker: 'middle' }) + txt(X + 11, 272, samen ? '+ 26,7 MeV energie' : 'botsen heel hard', { maat: 16, vet: true, kleur: samen ? VAK : INKT, anker: 'middle' });
  s += txt(12, 330, 'In het echt gaat dit in drie stappen. Twee protonen veranderen', { maat: 14, kleur: ZACHT }) + txt(12, 348, 'daarbij in een neutron. Hier zie je begin en eind.', { maat: 14, kleur: ZACHT });
  s += txt(12, 378, 'Op aarde probeert men het met deuterium en tritium.', { maat: 14 });
  return svg(480, 390, 'In de kern van de zon smelten vier protonen in stappen samen tot een heliumkern. Daarbij komt 26,7 MeV vrij.', s);
}
/** Platen die bewegen; de andere zijn een grafiek of een berekening. */
export const BEWEEGT = ['keten', 'centrale', 'fusieZon', 'fusieAarde'];
