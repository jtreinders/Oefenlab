/* Platen (SVG) voor het lab Radioactief verval. */
import { NUCLIDEN, BIJ_Z, hoofdVerval, reeks, getal } from '../../gedeeld/kernhulp.js';

const INKT = '#16233b', ZACHT = '#55647e', LIJN = '#c9d4e5', VAK = '#c2410c';
const KL = { a: '#d9a400', 'b-': '#2f86d6', 'b+': '#d6457a', g: '#7a3fc0' };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const svg = (w, h, label, inhoud) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet" font-family="'Atkinson Hyperlegible', system-ui, sans-serif">${inhoud}</svg>`;
const txt = (x, y, t, { maat = 13, vet = false, kleur = INKT, anker = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${maat}" ${vet ? 'font-weight="700"' : ''} fill="${kleur}" text-anchor="${anker}">${t}</text>`;
const pijlDef = (id, k) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${k}"/></marker>`;

/* ---------- soorten straling ---------- */
export function soorten() {
  const rij = (y, k, titel, wat, lading, door) => {
    let s = `<rect x="16" y="${y}" width="588" height="78" rx="10" fill="#f7f9fc" stroke="${LIJN}"/>`;
    s += `<circle cx="56" cy="${y + 39}" r="22" fill="${k}" opacity=".9"/>` + txt(56, y + 46, titel[0], { maat: 20, vet: true, kleur: 'white', anker: 'middle' });
    s += txt(94, y + 26, titel, { maat: 14, vet: true }) + txt(94, y + 46, wat, { maat: 12, kleur: ZACHT }) + txt(94, y + 64, lading, { maat: 12, kleur: ZACHT });
    s += txt(596, y + 26, 'tegengehouden door', { maat: 11, kleur: ZACHT, anker: 'end' }) + txt(596, y + 46, door, { maat: 12, vet: true, anker: 'end' });
    return s;
  };
  let s = txt(16, 24, 'Drie soorten straling (en een vierde)', { maat: 15, vet: true });
  s += rij(40, KL.a, 'α alfastraling', 'een heliumkern: 2 protonen + 2 neutronen', 'lading +2 · sterk ioniserend', 'een vel papier of de huid');
  s += rij(128, KL['b-'], 'β bètastraling (β⁻)', 'een snel elektron uit de kern', 'lading −1 · minder ioniserend', 'een paar mm aluminium');
  s += rij(216, KL.g, 'γ gammastraling', 'een foton: elektromagnetische straling', 'geen lading · zwak ioniserend', 'dik lood of beton: halveert per laag');
  s += rij(304, KL['b+'], 'β⁺ positronstraling', 'een positron: een positief elektron', 'lading +1 · vooral vwo', 'zoals β⁻');
  return svg(620, 396, 'Soorten straling: alfa, bèta, gamma en positron, met wat ze tegenhoudt', s);
}

/* ---------- doordringend vermogen ---------- */
export function doordringend() {
  let s = `<defs>${pijlDef('pa', KL.a)}${pijlDef('pb', KL['b-'])}${pijlDef('pg', KL.g)}</defs>` + txt(16, 24, 'Doordringend vermogen', { maat: 15, vet: true });
  const schermen = [[200, 6, '#f2ede1', 'papier'], [320, 14, '#c4ccd4', 'aluminium (3 mm)'], [450, 34, '#7d8794', 'lood (enkele cm)']];
  for (const [x, w, k, t] of schermen) s += `<rect x="${x}" y="50" width="${w}" height="250" fill="${k}" stroke="#55647e"/>` + txt(x + w / 2, 320, t, { maat: 12, anker: 'middle' });
  s += txt(40, 90, 'bron', { maat: 12, kleur: ZACHT });
  s += `<line x1="60" y1="110" x2="194" y2="110" stroke="${KL.a}" stroke-width="5" marker-end="url(#pa)"/>` + txt(70, 102, 'α', { maat: 16, vet: true, kleur: KL.a });
  s += `<line x1="60" y1="175" x2="314" y2="175" stroke="${KL['b-']}" stroke-width="4" marker-end="url(#pb)"/>` + txt(70, 167, 'β', { maat: 16, vet: true, kleur: KL['b-'] });
  let golf = 'M60,240';
  for (let x = 60; x <= 590; x += 4) golf += ` L${x},${240 + Math.sin(x / 6) * 6}`;
  s += `<path d="${golf}" fill="none" stroke="${KL.g}" stroke-width="3" marker-end="url(#pg)"/>` + txt(70, 228, 'γ', { maat: 16, vet: true, kleur: KL.g });
  s += `<path d="M484,240 L590,240" stroke="white" stroke-width="10" opacity=".55"/>` + txt(536, 270, 'zwakker', { maat: 11, kleur: KL.g, anker: 'middle' });
  s += txt(16, 352, 'Hoe sterker straling ioniseert, hoe sneller ze haar energie kwijt is en hoe minder ver ze komt.', { maat: 12, kleur: ZACHT });
  return svg(620, 366, 'Alfa wordt tegengehouden door papier, bèta door aluminium, gamma wordt door lood zwakker', s);
}

/* ---------- vervalreeks op de kaart (Z tegen N) ---------- */
export function reeksKaart({ start = 'U-238' } = {}) {
  const r = reeks(start), kernen = [start, ...r.map(x => x.naar).filter(k => k !== 'SF')];
  const zs = kernen.map(k => NUCLIDEN[k].Z), ns = kernen.map(k => NUCLIDEN[k].A - NUCLIDEN[k].Z);
  const z0 = Math.min(...zs) - 1, z1 = Math.max(...zs) + 1, n0 = Math.min(...ns) - 1, n1 = Math.max(...ns) + 1;
  const W = 620, H = 440, X0 = 60, Y0 = 370;
  const c = Math.min((W - X0 - 20) / (n1 - n0), (Y0 - 40) / (z1 - z0));
  const X = n => X0 + (n - n0) * c, Y = z => Y0 - (z - z0) * c;
  let s = `<defs>${pijlDef('ra', KL.a)}${pijlDef('rb', KL['b-'])}${pijlDef('rp', KL['b+'])}</defs>`;
  s += txt(16, 24, `Vervalreeks van ${start.replace('-', '‑')}`, { maat: 15, vet: true });
  for (let z = z0; z <= z1; z++) s += txt(X0 - 8, Y(z) + 4, `${BIJ_Z[z]?.sym || ''} ${z}`, { maat: 10, kleur: ZACHT, anker: 'end' });
  for (let n = n0; n <= n1; n += 2) s += txt(X(n), Y0 + 26, n, { maat: 10, kleur: ZACHT, anker: 'middle' });
  s += txt((X0 + W) / 2, Y0 + 44, 'aantal neutronen →', { maat: 12, anker: 'middle' });
  for (const k of kernen) {
    const x = NUCLIDEN[k], n = x.A - x.Z;
    s += `<rect x="${X(n) - c * 0.45}" y="${Y(x.Z) - c * 0.45}" width="${c * 0.9}" height="${c * 0.9}" rx="3" fill="${x.t ? '#fff' : '#16233b'}" stroke="#55647e"/>`;
    s += txt(X(n), Y(x.Z) + 4, x.A, { maat: Math.min(11, c * 0.42), kleur: x.t ? INKT : 'white', anker: 'middle' });
  }
  for (const st of r) {
    if (st.naar === 'SF') continue;
    const a = NUCLIDEN[st.van], b = NUCLIDEN[st.naar], k = st.wijze === 'a' ? 'ra' : st.wijze === 'b-' ? 'rb' : 'rp';
    const x1 = X(a.A - a.Z), y1 = Y(a.Z), x2 = X(b.A - b.Z), y2 = Y(b.Z), d = Math.hypot(x2 - x1, y2 - y1) || 1, f = c * 0.5 / d;
    s += `<line x1="${x1 + (x2 - x1) * f}" y1="${y1 + (y2 - y1) * f}" x2="${x2 - (x2 - x1) * f}" y2="${y2 - (y2 - y1) * f}" stroke="${KL[st.wijze] || KL['b+']}" stroke-width="2.5" marker-end="url(#${k})"/>`;
  }
  s += `<line x1="16" y1="${H - 8}" x2="40" y2="${H - 8}" stroke="${KL.a}" stroke-width="3"/>` + txt(46, H - 4, 'α: Z − 2, N − 2', { maat: 11, kleur: ZACHT });
  s += `<line x1="170" y1="${H - 8}" x2="194" y2="${H - 8}" stroke="${KL['b-']}" stroke-width="3"/>` + txt(200, H - 4, 'β⁻: Z + 1, N − 1', { maat: 11, kleur: ZACHT });
  s += `<rect x="330" y="${H - 14}" width="12" height="12" fill="#16233b"/>` + txt(348, H - 4, 'stabiel eindpunt', { maat: 11, kleur: ZACHT });
  return svg(W, H + 4, `Vervalreeks van ${start}: pijlen van kern naar kern tot een stabiele kern`, s);
}

/* ---------- halveringstijd: grafiek ---------- */
export function grafiek({ halveringen = 5, N0 = 400, eenheid = 'dagen', th = 8, punten = [], label = 'N', verborgen = false } = {}) {
  const W = 620, H = 380, X0 = 70, Y0 = 320, B = 520, Hh = 270;
  const tmax = halveringen * th, X = t => X0 + t / tmax * B, Y = n => Y0 - n / N0 * Hh;
  let s = txt(16, 24, verborgen ? 'Verval: na elke halveringstijd de helft' : `Verval met een halveringstijd van ${getal(th, 3)} ${eenheid}`, { maat: 15, vet: true });
  for (let i = 0; i <= halveringen; i++) {
    const t = i * th, n = N0 / 2 ** i;
    s += `<line x1="${X(t)}" y1="${Y0}" x2="${X(t)}" y2="${Y(n)}" stroke="${LIJN}" stroke-dasharray="4 4"/><line x1="${X0}" y1="${Y(n)}" x2="${X(t)}" y2="${Y(n)}" stroke="${LIJN}" stroke-dasharray="4 4"/>`;
    s += txt(X(t), Y0 + 16, verborgen ? (i ? `${i} t½` : '0') : getal(t, 3), { maat: 11, kleur: ZACHT, anker: 'middle' }) + txt(X0 - 6, Y(n) + 4, verborgen ? (i ? '' : 'N₀') : getal(n, 3), { maat: 10, kleur: ZACHT, anker: 'end' });
  }
  let d = '';
  for (let i = 0; i <= 200; i++) { const t = i / 200 * tmax; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ',' + Y(N0 * 0.5 ** (t / th)).toFixed(1); }
  s += `<path d="${d}" fill="none" stroke="${VAK}" stroke-width="3"/>`;
  if (punten.length) { let p = ''; punten.forEach(([t, n], i) => { p += (i ? 'L' : 'M') + X(Math.min(t, tmax)).toFixed(1) + ',' + Y(n).toFixed(1); }); s += `<path d="${p}" fill="none" stroke="#2f86d6" stroke-width="2"/>`; }
  s += `<line x1="${X0}" y1="${Y0}" x2="${X0 + B + 10}" y2="${Y0}" stroke="${INKT}"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="40" stroke="${INKT}"/>`;
  s += txt(X0 + B / 2, Y0 + 36, verborgen ? 'tijd' : `tijd (${eenheid})`, { maat: 12, anker: 'middle' }) + `<text x="18" y="${Y0 - Hh / 2}" font-size="12" fill="${INKT}" transform="rotate(-90 18 ${Y0 - Hh / 2})" text-anchor="middle">${label}</text>`;
  if (punten.length) s += txt(X0 + B, 54, 'oranje: N₀ · (½)ⁿ · blauw: gesimuleerd', { maat: 11, kleur: ZACHT, anker: 'end' });
  s += txt(16, H - 6, 'Na elke halveringstijd is er nog de helft over.', { maat: 12, kleur: ZACHT });
  return svg(W, H, 'Grafiek: na elke halveringstijd halveert het aantal kernen', s);
}

/* ---------- simulatie: kernen als stippen ---------- */
export function stippen({ staat = [], tekst = '' } = {}) {
  const W = 620, H = 380, kol = 25, c = 14.5, X0 = (W - kol * c) / 2, Y0 = 40;
  let s = txt(16, 24, tekst, { maat: 14, vet: true });
  staat.forEach((v, i) => {
    const x = X0 + (i % kol) * c + c / 2, y = Y0 + Math.floor(i / kol) * c + c / 2;
    s += `<circle cx="${x}" cy="${y}" r="${c * 0.38}" fill="${v === 2 ? '#ffd84d' : v ? '#2f86d6' : '#dfe6ee'}" ${v === 2 ? 'stroke="#b07d00"' : ''}/>`;
  });
  s += `<circle cx="20" cy="${H - 10}" r="5" fill="#2f86d6"/>` + txt(30, H - 6, 'nog niet vervallen', { maat: 11, kleur: ZACHT });
  s += `<circle cx="170" cy="${H - 10}" r="5" fill="#ffd84d" stroke="#b07d00"/>` + txt(180, H - 6, 'vervalt nu', { maat: 11, kleur: ZACHT });
  s += `<circle cx="270" cy="${H - 10}" r="5" fill="#dfe6ee"/>` + txt(280, H - 6, 'vervallen', { maat: 11, kleur: ZACHT });
  return svg(W, H, 'Simulatie: stippen zijn kernen; grijze stippen zijn al vervallen', s);
}

/* ---------- afscherming: halveringsdikte ---------- */
export function afscherming({ d = 2, dh = 1, soort = 'γ', materiaal = 'lood' } = {}) {
  const W = 620, H = 330, f = 0.5 ** (d / dh);
  let s = txt(16, 24, `${soort === 'γ' ? 'Gammastraling' : 'Straling'} door ${materiaal}: halveringsdikte ${getal(dh, 2)} cm`, { maat: 15, vet: true });
  const x0 = 220, sch = 34;
  for (let i = 0; i < Math.ceil(d / dh * 2) / 2; i += 1) {
    const w = Math.min(1, d / dh - i) * sch;
    s += `<rect x="${x0 + i * sch}" y="60" width="${w}" height="180" fill="${i % 2 ? '#8892a0' : '#7d8794'}" stroke="#55647e"/>`;
  }
  const breed = Math.max(0.0, d / dh) * sch;
  s += txt(x0 + breed / 2, 258, `${getal(d, 2)} cm`, { maat: 12, anker: 'middle' });
  s += `<rect x="40" y="130" width="${180 - 40}" height="40" fill="${KL.g}" opacity=".85"/>` + txt(110, 156, '100 %', { maat: 14, vet: true, kleur: 'white', anker: 'middle' });
  const h = Math.max(2, 40 * f);
  s += `<rect x="${x0 + breed}" y="${150 - h / 2}" width="${600 - x0 - breed}" height="${h}" fill="${KL.g}" opacity=".85"/>` + txt(Math.min(560, x0 + breed + 80), 150 - h / 2 - 8, `${getal(f * 100, 3)} %`, { maat: 14, vet: true, kleur: KL.g, anker: 'middle' });
  s += txt(16, 300, 'Elke halveringsdikte laat de helft door: I = I₀ · (½)ⁿ met n = d / d½.', { maat: 12, kleur: ZACHT });
  return svg(W, H, `Na ${d} cm ${materiaal} komt nog ${Math.round(f * 1000) / 10} procent van de straling door`, s);
}

/* ---------- dosis ---------- */
export function dosis() {
  let s = txt(16, 24, 'Dosis: hoeveel stralingsenergie per kilogram', { maat: 15, vet: true });
  s += `<rect x="16" y="44" width="588" height="96" rx="10" fill="#f7f9fc" stroke="${LIJN}"/>`;
  s += txt(32, 72, 'Geabsorbeerde dosis', { maat: 14, vet: true }) + txt(32, 98, 'D = E / m', { maat: 20, vet: true, kleur: VAK }) + txt(220, 98, 'E in J, m in kg, D in gray (Gy)', { maat: 13, kleur: ZACHT });
  s += txt(32, 124, 'Hoeveel energie het lichaam(sdeel) per kilogram opneemt.', { maat: 12, kleur: ZACHT });
  s += `<rect x="16" y="156" width="588" height="96" rx="10" fill="#f7f9fc" stroke="${LIJN}"/>`;
  s += txt(32, 184, 'Equivalente dosis', { maat: 14, vet: true }) + txt(32, 210, 'H = w_R · D', { maat: 20, vet: true, kleur: VAK }) + txt(220, 210, 'H in sievert (Sv)', { maat: 13, kleur: ZACHT });
  s += txt(32, 236, 'De weegfactor w_R zegt hoe schadelijk de soort straling is.', { maat: 12, kleur: ZACHT });
  [['α', 20, KL.a], ['β', 1, KL['b-']], ['γ', 1, KL.g]].forEach(([t, w, k], i) => {
    const x = 60 + i * 180;
    s += `<rect x="${x}" y="${344 - w * 3.6}" width="60" height="${w * 3.6}" fill="${k}"/>` + txt(x + 30, 340 - w * 3.6, `w_R = ${w}`, { maat: 12, vet: true, anker: 'middle' }) + txt(x + 30, 362, t, { maat: 16, vet: true, kleur: k, anker: 'middle' });
  });
  return svg(620, 372, 'Dosis D is energie per kilogram; equivalente dosis H is weegfactor maal D; alfa heeft weegfactor 20', s);
}

/* ---------- massa en energie (vwo) ---------- */
export function massadefect({ voor = [['Po-210', 209.982874]], na = [['Pb-206', 205.974465], ['He-4', 4.002603]], verborgen = false } = {}) {
  const sv = voor.reduce((a, b) => a + b[1], 0), sn = na.reduce((a, b) => a + b[1], 0), dm = sv - sn;
  let s = txt(16, 24, 'Massa vóór en na het verval', { maat: 15, vet: true });
  const rij = (y, titel, lijst, som) => {
    s += txt(16, y, titel, { maat: 13, vet: true });
    lijst.forEach(([k, m], i) => { s += txt(40, y + 24 + i * 22, `${k.replace('-', '‑')}: ${String(m.toFixed(6)).replace('.', ',')} u`, { maat: 13 }); });
    s += txt(40, y + 24 + lijst.length * 22, verborgen ? 'samen: ?' : `samen: ${String(som.toFixed(6)).replace('.', ',')} u`, { maat: 13, vet: true });
  };
  rij(60, 'Vóór', voor, sv);
  rij(170, 'Na', na, sn);
  s += `<rect x="330" y="60" width="270" height="170" rx="12" fill="#fff4ec" stroke="${VAK}"/>`;
  s += txt(465, 96, 'massaverschil', { maat: 13, anker: 'middle' }) + txt(465, 124, verborgen ? 'Δm = ?' : `Δm = ${String(dm.toFixed(6)).replace('.', ',')} u`, { maat: 16, vet: true, kleur: VAK, anker: 'middle' });
  s += txt(465, 158, `E = Δm · c²`, { maat: 14, vet: true, anker: 'middle' }) + txt(465, 184, verborgen ? '= ? MeV' : `≈ ${String((dm * 931.494).toFixed(2)).replace('.', ',')} MeV`, { maat: 16, vet: true, kleur: VAK, anker: 'middle' });
  s += txt(465, 212, '1 u komt overeen met 931,5 MeV', { maat: 11, kleur: ZACHT, anker: 'middle' });
  s += txt(16, 300, 'Na het verval is de massa iets kleiner. Dat verschil is omgezet in bewegingsenergie (en straling).', { maat: 12, kleur: ZACHT });
  s += txt(16, 318, 'Atoommassa\'s (inclusief elektronen) uit AME2020; Binas gebruikt dezelfde soort waarden.', { maat: 11, kleur: ZACHT });
  return svg(620, 330, verborgen ? 'Massa voor en na verval; het massaverschil reken je zelf uit' : `Massa voor en na verval; het massaverschil is ${dm.toFixed(5)} u`, s);
}
