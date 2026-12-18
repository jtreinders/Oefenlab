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

/* ---------- kettingreactie (schema) ---------- */
export function keten() {
  let s = `<defs>${pijl('kn', '#2f86d6')}</defs>` + txt(16, 24, 'Kettingreactie: elke splijting maakt 2 of 3 nieuwe neutronen', { maat: 15, vet: true });
  const kern = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#6f9a7c" stroke="#3c5a46"/><text x="${x}" y="${y + 4}" font-size="9" text-anchor="middle" fill="white">235</text>`;
  const n = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2f86d6" stroke-width="2" marker-end="url(#kn)"/>`;
  s += n(20, 200, 70, 200) + kern(90, 200);
  const lagen = [[[90, 200]], [[220, 120], [220, 200], [220, 280]], [[350, 70], [350, 130], [350, 190], [350, 250], [350, 310]]];
  for (let i = 0; i < 2; i++) for (const [x1, y1] of lagen[i]) for (const [x2, y2] of lagen[i + 1]) if (Math.abs(y2 - y1) < 110) s += n(x1 + 16, y1, x2 - 18, y2);
  for (const l of lagen.slice(1)) for (const [x, y] of l) s += kern(x, y);
  for (const [x, y] of lagen[2]) s += n(366, y, 420, y + (y - 190) * 0.25) + txt(430, y + 4 + (y - 190) * 0.25, '…', { maat: 18, vet: true });
  s += txt(470, 120, 'Onderkritisch: kettingreactie dooft uit.', { maat: 12 });
  s += txt(470, 190, 'Kritisch: precies 1 nieuw neutron', { maat: 12, vet: true }) + txt(470, 206, 'per splijting doet mee (kerncentrale).', { maat: 12 });
  s += txt(470, 270, 'Superkritisch: groeit snel.', { maat: 12 });
  s += txt(16, 360, 'Regelstaven vangen neutronen weg. Zo houdt een kerncentrale de reactie precies kritisch.', { maat: 12, kleur: ZACHT });
  return svg(620, 372, 'Schema van een kettingreactie: één neutron splijt een kern, die maakt nieuwe neutronen die weer kernen splijten', s);
}

/* ---------- kerncentrale ---------- */
export function centrale() {
  let s = `<defs>${pijl('cp', INKT)}</defs>` + txt(16, 24, 'Kerncentrale (drukwaterreactor, zoals Borssele)', { maat: 15, vet: true });
  s += `<rect x="30" y="60" width="150" height="220" rx="18" fill="#eef3f8" stroke="${INKT}"/>` + txt(105, 80, 'reactor', { maat: 12, vet: true, anker: 'middle' });
  for (let i = 0; i < 4; i++) s += `<rect x="${55 + i * 30}" y="120" width="12" height="130" fill="#6f9a7c"/>`;
  for (let i = 0; i < 3; i++) s += `<rect x="${70 + i * 30}" y="${100}" width="8" height="${90}" fill="#55647e"/>`;
  s += txt(105, 270, 'splijtstof + regelstaven', { maat: 10, kleur: ZACHT, anker: 'middle' }) + txt(105, 296, 'water = koeling én moderator', { maat: 10, kleur: ZACHT, anker: 'middle' });
  s += `<rect x="230" y="90" width="90" height="160" rx="12" fill="#fff4ec" stroke="${INKT}"/>` + txt(275, 110, 'stoom-', { maat: 12, vet: true, anker: 'middle' }) + txt(275, 126, 'generator', { maat: 12, vet: true, anker: 'middle' });
  s += `<path d="M180,130 L230,130 M230,220 L180,220" stroke="#b3261e" stroke-width="5"/>`;
  s += `<rect x="370" y="110" width="90" height="60" rx="8" fill="#e8eef6" stroke="${INKT}"/>` + txt(415, 146, 'turbine', { maat: 12, vet: true, anker: 'middle' });
  s += `<rect x="490" y="110" width="100" height="60" rx="8" fill="#e8eef6" stroke="${INKT}"/>` + txt(540, 146, 'generator', { maat: 12, vet: true, anker: 'middle' });
  s += `<path d="M320,130 L370,140" stroke="#8a9ab0" stroke-width="5" marker-end="url(#cp)"/><path d="M460,140 L490,140" stroke="${INKT}" stroke-width="3"/>`;
  s += `<path d="M415,170 L415,240 L320,240" stroke="#6fa8dc" stroke-width="5" fill="none"/>` + txt(370, 262, 'condensor: koelwater', { maat: 10, kleur: ZACHT, anker: 'middle' });
  s += txt(540, 200, '→ elektriciteit', { maat: 12, vet: true, anker: 'middle' });
  s += txt(16, 330, 'Kernenergie → warmte → stoom → bewegingsenergie (turbine) → elektrische energie.', { maat: 12 });
  s += txt(16, 350, 'Rendement ongeveer een derde; de rest gaat als warmte naar zee of rivier.', { maat: 12, kleur: ZACHT });
  return svg(620, 364, 'Schema van een kerncentrale: reactor, stoomgenerator, turbine, generator en condensor', s);
}

/* ---------- fusie in de zon en op aarde ---------- */
export function fusieZon() {
  let s = `<defs><radialGradient id="zon"><stop offset="0" stop-color="#fff3a6"/><stop offset=".7" stop-color="#f5a623"/><stop offset="1" stop-color="#e06b00"/></radialGradient>${pijl('fp', INKT)}</defs>`;
  s += txt(16, 24, 'Fusie: de energie van de zon', { maat: 15, vet: true });
  s += `<circle cx="110" cy="160" r="80" fill="url(#zon)"/>` + txt(110, 266, 'kern van de zon: ±15 miljoen °C', { maat: 11, kleur: ZACHT, anker: 'middle' });
  const bol = (x, y, k, t) => `<circle cx="${x}" cy="${y}" r="11" fill="${k}" stroke="#1d3a5a"/>` + (t ? txt(x, y + 4, t, { maat: 9, vet: true, kleur: 'white', anker: 'middle' }) : '');
  [0, 1, 2, 3].forEach(i => { s += bol(250 + (i % 2) * 26, 120 + Math.floor(i / 2) * 26, '#2f86d6', '+'); });
  s += txt(263, 190, '4 protonen', { maat: 12, anker: 'middle' });
  s += `<line x1="300" y1="134" x2="360" y2="134" stroke="${INKT}" stroke-width="2.5" marker-end="url(#fp)"/>`;
  s += bol(390, 122, '#2f86d6', '+') + bol(414, 122, '#e09a48') + bol(390, 146, '#e09a48') + bol(414, 146, '#2f86d6', '+');
  s += txt(402, 190, 'helium-4', { maat: 12, anker: 'middle' }) + txt(520, 120, '+ energie', { maat: 13, vet: true, kleur: VAK, anker: 'middle' }) + txt(520, 140, '(26,7 MeV)', { maat: 12, kleur: VAK, anker: 'middle' });
  s += txt(250, 240, 'Op aarde (ITER, Frankrijk, in aanbouw):', { maat: 13, vet: true });
  s += txt(250, 262, 'deuterium + tritium → helium-4 + neutron + 17,6 MeV', { maat: 12 });
  s += txt(250, 282, 'Nodig: zo\'n 150 miljoen °C en een magneetveld om het plasma vast te houden.', { maat: 11, kleur: ZACHT });
  return svg(620, 300, 'De zon zet waterstof om in helium; op aarde onderzoekt men fusie van deuterium en tritium', s);
}
