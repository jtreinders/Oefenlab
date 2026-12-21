/* Logische schakelingen – tekeningen in SVG (alleen tekst terug, geen DOM-aanroepen).
 * teken(spec, opt) → '<svg …>'. Soorten: bord, poorten, kmap, ff, teller, fsm, bits, optellen.
 * opt: {stijl:'iec'|'ansi', klik:true (ingangen zijn knoppen)}
 * Hoog = dikke lijn in de vakkleur met "1", laag = dunne grijze lijn met "0", verborgen = "?".
 */
import * as K from './kern.js';

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const komma = x => String(Math.round(x * 10) / 10).replace('.', ',');
const W = 640;
const STIJL = `<style>
.d{fill:none;stroke-linejoin:round;stroke-linecap:round}
.d.h{stroke:var(--vak,#c2410c);stroke-width:4}.d.l{stroke:#8792a2;stroke-width:2.2}.d.o{stroke:#16233b;stroke-width:2;stroke-dasharray:5 4}.d.a{stroke:#16233b;stroke-width:2}
.t{font:600 13px 'Atkinson Hyperlegible',sans-serif;fill:#16233b}.t.s{font-size:11.5px;font-weight:400;fill:#4b5563}.t.b{font-size:15px;font-weight:700}
.t.kt{font-size:17px}.t.ks{font-size:13px;font-weight:400;fill:#4b5563}
.t.w{font:700 12px 'Atkinson Hyperlegible',sans-serif}.t.w.h{fill:var(--vak,#c2410c)}.t.w.l{fill:#4b5563}.t.w.o{fill:#16233b}
.blok{fill:#fff;stroke:#16233b;stroke-width:1.6}.mod{fill:#eef2f7;stroke:#16233b;stroke-width:1.4}
.kol{font:700 11px 'Atkinson Hyperlegible',sans-serif;fill:#4b5563;letter-spacing:.08em}
.lamp{stroke:#16233b;stroke-width:1.6}.lamp.h{fill:#fbbf24}.lamp.l{fill:#e5e7eb}.lamp.o{fill:#fff}
.kn{cursor:pointer}.kn:focus{outline:none}.kn:focus .knr{stroke:#16233b;stroke-width:3}
.vak{fill:#fff;stroke:#16233b;stroke-width:1.2}.vak.een{fill:var(--vak-soft,#fde7d9)}
.grp{fill:none;stroke-width:2.6}.akt{fill:var(--vak-soft,#fde7d9);stroke:var(--vak,#c2410c);stroke-width:3}
</style>`;
const svg = (h, inhoud, label, w = W) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${STIJL}${inhoud}</svg>`;
const kl = v => (v === undefined || v === null ? 'o' : v ? 'h' : 'l');
const tw = v => (v === undefined || v === null ? '?' : String(v ? 1 : 0));
const tekst = (x, y, s, c = 't', anker = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${anker}">${esc(s)}</text>`;

/* ---------- indeling van een netlijst in kolommen ---------- */
const BRON = new Set(['in', 'sensor', 'puls', 'aan']);
const EIND = new Set(['uit', 'bit']);
function indeling(net, maat) {
  const per = new Map(net.map(k => [k.id, k])), diep = {};
  for (const k of K.volgorde(net)) diep[k.id] = BRON.has(k.t) ? 0 : Math.max(0, ...(k.in || []).map(i => diep[i] + 1));
  const max = Math.max(1, ...net.filter(k => !EIND.has(k.t)).map(k => diep[k.id]));
  net.forEach(k => { if (EIND.has(k.t)) diep[k.id] = max + 1; });
  const nk = max + 2, kol = Array.from({length: nk}, () => []);
  net.forEach(k => kol[diep[k.id]].push(k));
  const pos = {}, gap = 18;
  // eerste plaatsing: onder elkaar
  kol.forEach(c => { let y = 0; c.forEach(k => { const m = maat(k); pos[k.id] = {...m, y: y + m.h / 2}; y += m.h + gap; }); });
  // twee keer schuiven naar het gemiddelde van de ingangen, dan uit elkaar duwen
  for (let it = 0; it < 3; it++) for (let c = 1; c < nk; c++) {
    kol[c].forEach(k => { const ins = (k.in || []).filter(i => pos[i]); if (ins.length) pos[k.id].y = ins.reduce((s, i) => s + pos[i].y, 0) / ins.length; });
    kol[c].sort((a, b) => pos[a.id].y - pos[b.id].y);
    for (let i = 1; i < kol[c].length; i++) {
      const p = pos[kol[c][i - 1].id], q = pos[kol[c][i].id], min = p.y + p.h / 2 + gap + q.h / 2;
      if (q.y < min) q.y = min;
    }
  }
  const alleY = net.map(k => [pos[k.id].y - pos[k.id].h / 2, pos[k.id].y + pos[k.id].h / 2]).flat();
  const top = Math.min(...alleY), hoog = Math.max(...alleY) - top;
  return {per, pos, kol, nk, top, hoog, diep};
}

/* ---------- systeembord ---------- */
const MOD = {
  in: 'drukschakelaar', sensor: 'sensor', puls: 'pulsgenerator', comp: 'comparator', mem: 'geheugencel', teller: 'teller',
  AND: 'EN-poort', OR: 'OF-poort', NOT: 'invertor', NAND: 'NAND', NOR: 'NOR', XOR: 'XOR', '?': '?', uit: 'led', bit: 'led',
};
function bord(spec, opt) {
  const net = spec.net, st = JSON.parse(JSON.stringify(spec.st || {}));
  const v = spec.v || K.evalueer(net, spec.inp || {}, st), ver = new Set(spec.verberg || []);
  const val = id => (ver.has(id) ? undefined : v[id]);
  const maat = k => ({w: 132, h: k.t === 'teller' ? 70 : k.t === 'comp' || k.t === 'sensor' ? 62 : 54});
  const L = indeling(net, maat), boven = 34, h = Math.max(220, L.hoog + boven + 30);
  const BW = Math.max(W, 28 + L.nk * 132 + (L.nk - 1) * 34);
  const kx = c => 14 + c * ((BW - 28 - 132) / Math.max(1, L.nk - 1));
  const Y = id => L.pos[id].y - L.top + boven + (h - boven - 10 - L.hoog) / 2;
  let o = '';
  // kolomkoppen: invoer · verwerking · uitvoer
  const xv = kx(1) - 12, xu = kx(L.nk - 1) - 12;
  o += `<line x1="${xv}" y1="8" x2="${xv}" y2="${h - 6}" stroke="#cbd5e1" stroke-dasharray="4 4"/><line x1="${xu}" y1="8" x2="${xu}" y2="${h - 6}" stroke="#cbd5e1" stroke-dasharray="4 4"/>`;
  o += tekst(kx(0) + 66, 20, 'INVOER', 'kol') + tekst((xv + xu) / 2, 20, 'VERWERKING', 'kol') + tekst(kx(L.nk - 1) + 66, 20, 'UITVOER', 'kol');
  // draden eerst
  for (const k of net) (k.in || []).forEach((i, n) => {
    if (k.t === 'bit') return; // bits hangen aan de teller via een bus, zie hieronder
    const x1 = kx(L.diep[i]) + 132, y1 = Y(i), x2 = kx(L.diep[k.id]), y2 = Y(k.id) + ((k.in.length > 1) ? (n - (k.in.length - 1) / 2) * 18 : 0);
    const xm = (x1 + x2) / 2 + (n - (k.in.length - 1) / 2) * 6;
    const c = L.per.get(i).t === 'sensor' ? 'a' : kl(val(i));
    o += `<path class="d ${c}" d="M${x1} ${y1}H${xm}V${y2}H${x2}"/>`;
  });
  // teller → leds: één bus met de waarde
  const tel = net.find(k => k.t === 'teller');
  if (tel) {
    const bits = net.filter(k => k.t === 'bit'), x1 = kx(L.diep[tel.id]) + 132, x2 = kx(L.diep[bits[0].id]);
    bits.forEach(b => { const c = kl(val(b.id)); o += `<path class="d ${c}" d="M${x1} ${Y(tel.id)}H${(x1 + x2) / 2}V${Y(b.id)}H${x2}"/>`; });
  }
  // blokken
  for (const k of net) {
    const x = kx(L.diep[k.id]), y = Y(k.id), {w, h: hh} = L.pos[k.id], y0 = y - hh / 2, wv = val(k.id);
    const isKnop = opt.klik && (k.t === 'in' || k.t === 'puls');
    const kop = k.t === 'in' ? (k.label || 'drukschakelaar') : k.t === 'sensor' ? (k.label || 'sensor') : k.t === 'uit' || k.t === 'bit' ? (k.label || 'led') : MOD[k.t] || k.t;
    let g = `<rect class="mod${isKnop ? ' knr' : ''}" x="${x}" y="${y0}" width="${w}" height="${hh}" rx="8"/>`;
    g += tekst(x + 8, y0 + 18, kop, 't', 'start');
    if (k.t === 'in' || k.t === 'puls') {
      const aan = (spec.inp || {})[k.id] ? 1 : 0;
      g += `<rect x="${x + 10}" y="${y0 + 26}" width="38" height="20" rx="10" fill="${aan ? 'var(--vak,#c2410c)' : '#cbd5e1'}" stroke="#16233b"/><circle cx="${x + (aan ? 38 : 20)}" cy="${y0 + 36}" r="7" fill="#fff" stroke="#16233b"/>`;
      g += tekst(x + 56, y0 + 41, aan ? 'aan' : 'uit', 't s', 'start');
    } else if (k.t === 'sensor') {
      const u = Number((spec.inp || {})[k.id] ?? 0);
      g += `<rect x="${x + 10}" y="${y0 + 28}" width="66" height="10" rx="5" fill="#e5e7eb" stroke="#16233b"/><rect x="${x + 10}" y="${y0 + 28}" width="${Math.max(0, Math.min(66, u / 5 * 66))}" height="10" rx="5" fill="var(--vak,#c2410c)"/>`;
      g += tekst(x + 82, y0 + 38, komma(u) + ' V', 't b', 'start') + tekst(x + 10, y0 + 54, '0–5 V', 't s', 'start');
    } else if (k.t === 'comp') {
      const ref = Number((spec.inp || {})[k.id + '.ref'] ?? k.ref ?? 2.5);
      g += tekst(x + 8, y0 + 36, 'ref ' + komma(ref) + ' V', 't s', 'start') + tekst(x + 8, y0 + 52, 'hoog als U > ref', 't s', 'start');
    } else if (k.t === 'teller') {
      g += tekst(x + 8, y0 + 40, 'stand: ' + (wv === undefined ? '?' : wv), 't b', 'start') + tekst(x + 8, y0 + 58, 'telpuls · reset', 't s', 'start');
    } else if (k.t === 'uit' || k.t === 'bit') {
      g += `<circle class="lamp ${kl(wv)}" cx="${x + 24}" cy="${y0 + 36}" r="10"/>` + tekst(x + 42, y0 + 41, wv === undefined ? '?' : wv ? 'aan' : 'uit', 't b', 'start');
    } else if (k.t === '?') {
      g += tekst(x + w / 2, y0 + 44, '?', 't b');
    }
    // uitgangsled en waarde van het blok (behalve bij leds)
    if (!EIND.has(k.t) && k.t !== 'sensor' && k.t !== 'teller') {
      g += `<circle class="lamp ${kl(wv)}" cx="${x + w - 12}" cy="${y0 + hh - 12}" r="5"/>` + tekst(x + w - 22, y0 + hh - 8, tw(wv), 't w ' + kl(wv), 'end');
    }
    // Punt P: de uitgang van het eerste blok, waar vragen en hints naar verwijzen.
    if (k.id === 'P' && !BRON.has(k.t) && !EIND.has(k.t)) {
      g += `<circle cx="${x + w + 9}" cy="${y}" r="4.5" fill="#16233b"/>` + tekst(x + w + 9, y - 9, 'P', 't b');
    }
    o += isKnop ? `<g class="kn" tabindex="0" role="button" aria-pressed="${(spec.inp || {})[k.id] ? 'true' : 'false'}" aria-label="${esc(kop)}" data-klik="${k.id}">${g}</g>` : g;
  }
  const uitL = net.filter(k => EIND.has(k.t)).map(k => `${k.label || 'led'} ${val(k.id) === undefined ? 'onbekend' : val(k.id) ? 'aan' : 'uit'}`).join(', ');
  return svg(h, o, `Systeembord. Invoer links, verwerking in het midden, uitvoer rechts. ${uitL}.`, BW);
}

/* ---------- poortschakeling ---------- */
const ANSI = {
  AND: (x, y, w, h) => `M${x} ${y}H${x + w * .5}A${w * .5} ${h / 2} 0 0 1 ${x + w * .5} ${y + h}H${x}Z`,
  OR: (x, y, w, h) => `M${x} ${y}Q${x + w * .25} ${y + h / 2} ${x} ${y + h}Q${x + w * .7} ${y + h} ${x + w} ${y + h / 2}Q${x + w * .7} ${y} ${x} ${y}Z`,
  NOT: (x, y, w, h) => `M${x} ${y}L${x + w} ${y + h / 2}L${x} ${y + h}Z`,
};
function poortSymbool(t, x, y, w, h, stijl, verborgen) {
  if (t === '?' || verborgen === 'type') return `<rect class="blok" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>` + tekst(x + w / 2, y + h / 2 + 6, '?', 't b');
  const P = K.POORT[t], inv = P.inv;
  let s;
  if (stijl === 'ansi') {
    const basis = t === 'NAND' ? 'AND' : t === 'NOR' || t === 'XOR' || t === 'XNOR' ? 'OR' : t;
    const ww = inv ? w - 10 : w;
    s = `<path class="blok" d="${ANSI[basis](x, y, ww, h)}"/>`;
    if (t === 'XOR' || t === 'XNOR') s += `<path class="d l" style="stroke:#16233b;stroke-width:1.6" d="M${x - 7} ${y}Q${x - 7 + ww * .25} ${y + h / 2} ${x - 7} ${y + h}"/>`;
    if (inv) s += `<circle class="blok" cx="${x + w - 5}" cy="${y + h / 2}" r="5"/>`;
  } else {
    s = `<rect class="blok" x="${x}" y="${y}" width="${inv ? w - 10 : w}" height="${h}" rx="3"/>` + tekst(x + (inv ? w - 10 : w) / 2, y + 19, P.iec, 't b');
    if (inv) s += `<circle class="blok" cx="${x + w - 5}" cy="${y + h / 2}" r="5"/>`;
  }
  return s;
}
function poorten(spec, opt) {
  const net = spec.net, ver = new Set(spec.verberg || []);
  let v = {};
  try { v = spec.v || K.evalueer(net, spec.inp || {}, {}); } catch (e) { v = {}; }
  const geen = !!spec.geenWaarden, val = id => (geen || ver.has(id) ? undefined : v[id]);
  const maat = k => (k.t === 'in' || k.t === 'aan' ? {w: 44, h: 34} : k.t === 'uit' ? {w: 54, h: 34} : {w: 56, h: Math.max(40, 18 * (k.in || []).length + 10)});
  const L = indeling(net, maat), h = Math.max(200, L.hoog + 40);
  const kx = c => 16 + c * ((W - 32 - 56) / Math.max(1, L.nk - 1));
  const Y = id => L.pos[id].y - L.top + (h - L.hoog) / 2;
  const insY = (k, n) => Y(k.id) + (n - ((k.in || []).length - 1) / 2) * 18;
  let o = '';
  // kruispunten waar één bron naar meer poorten gaat
  for (const k of net) (k.in || []).forEach((i, n) => {
    const x1 = kx(L.diep[i]) + L.pos[i].w, y1 = Y(i), x2 = kx(L.diep[k.id]) + (opt.stijl === 'ansi' && /OR/.test(k.t) ? 7 : 0), y2 = k.t === 'uit' ? Y(k.id) : insY(k, n);
    const xm = x2 - 14 - ((L.diep[k.id] - L.diep[i] > 1) ? 0 : n * 7);
    const c = geen ? 'l' : kl(val(i));
    o += `<path class="d ${c}" d="M${x1} ${y1}H${xm}V${y2}H${x2}"/>`;
    if (!geen && (net.filter(z => (z.in || []).includes(i)).length > 1)) o += `<circle cx="${xm}" cy="${y1}" r="3.5" fill="#16233b"/>`;
  });
  for (const k of net) {
    const x = kx(L.diep[k.id]), y = Y(k.id), {w, h: hh} = L.pos[k.id], wv = val(k.id);
    if (k.t === 'in' || k.t === 'aan') {
      const klik = opt.klik && k.t === 'in';
      let g = `<rect class="blok${klik ? ' knr' : ''}" x="${x}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="17"${!geen && wv ? ' style="fill:var(--vak-soft,#fde7d9)"' : ''}/>` + tekst(x + w / 2, y + 5, k.label || k.id, 't b');
      if (!geen) g += tekst(x + w + 6, y - 7, tw(wv), 't w ' + kl(wv), 'start');
      o += klik ? `<g class="kn" tabindex="0" role="button" aria-pressed="${wv ? 'true' : 'false'}" aria-label="Ingang ${esc(k.label || k.id)} is ${wv ? '1' : '0'}" data-klik="${k.id}">${g}</g>` : g;
    } else if (k.t === 'uit') {
      o += `<rect class="blok" x="${x}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="17"${!geen && wv ? ' style="fill:var(--vak-soft,#fde7d9)"' : ''}/>` + tekst(x + w / 2, y + 5, k.label || k.id, 't b');
      if (!geen) o += tekst(x + w / 2, y - hh / 2 - 6, `${k.label || k.id} = ${tw(wv)}`, 't w ' + kl(wv));
    } else {
      o += poortSymbool(k.t, x, y - hh / 2, w, hh, spec.stijl || opt.stijl, ver.has(k.id) && geen && spec.verbergType ? 'type' : '');
      if (!geen) o += tekst(x + w + 4, y - 6, tw(wv), 't w ' + kl(wv), 'start');
    }
  }
  return svg(h, o, `Schakeling met poorten${geen ? '' : '. Waarden: ' + net.filter(k => k.t === 'uit').map(k => `${k.label} = ${tw(val(k.id))}`).join(', ')}.`);
}

/* ---------- Karnaugh-diagram ---------- */
export function kmapGroepen(n, imp) {
  const k = K.karnaugh(n), uit = [];
  imp.forEach((p, gi) => {
    const rij = [], kol = [];
    k.rijen.forEach((_, r) => { if ([0, 1, 2, 3].slice(0, k.kols.length).some(c => ((k.vak(r, c)) & p.m) === p.w)) rij.push(r); });
    k.kols.forEach((_, c) => { if (k.rijen.some((__, r) => (k.vak(r, c) & p.m) === p.w)) kol.push(c); });
    const stukken = (ids, max) => {
      const s = []; let cur = [ids[0]];
      for (let i = 1; i < ids.length; i++) { if (ids[i] === ids[i - 1] + 1) cur.push(ids[i]); else { s.push(cur); cur = [ids[i]]; } }
      s.push(cur); void max; return s;
    };
    for (const a of stukken(rij, k.rijen.length)) for (const b of stukken(kol, k.kols.length)) uit.push({gi, r0: a[0], r1: a.at(-1), c0: b[0], c1: b.at(-1)});
  });
  return uit;
}
const GROEPKLEUR = ['var(--vak,#c2410c)', '#1d4fd8', '#15803d', '#7c3aed', '#b45309', '#0f766e'];
function kmap(spec) {
  const n = spec.n, vars = spec.vars, k = K.karnaugh(n), cel = 56, x0 = 72, y0 = 52;
  const rv = vars.slice(0, k.rb).join(''), cv = vars.slice(k.rb).join('');
  let o = `<line x1="${x0 - 50}" y1="${y0 - 40}" x2="${x0}" y2="${y0}" stroke="#16233b"/>` + tekst(x0 - 40, y0 - 6, rv, 't b kt', 'start') + tekst(x0 - 6, y0 - 28, cv, 't b kt', 'end');
  k.kols.forEach((c, j) => { o += tekst(x0 + j * cel + cel / 2, y0 - 10, c, 't kt'); });
  k.rijen.forEach((r, i) => {
    o += tekst(x0 - 12, y0 + i * cel + cel / 2 + 5, r, 't kt', 'end');
    k.kols.forEach((_, j) => {
      const m = k.vak(i, j), w = spec.cellen ? spec.cellen[m] : 0;
      const zicht = !spec.verberg;
      o += `<rect class="vak${zicht && w === 1 ? ' een' : ''}" x="${x0 + j * cel}" y="${y0 + i * cel}" width="${cel}" height="${cel}"/>`;
      o += tekst(x0 + j * cel + cel / 2, y0 + i * cel + cel / 2 + 7, zicht ? (w === 'x' ? 'x' : String(w ? 1 : 0)) : '', 't b kt');
      o += tekst(x0 + j * cel + cel - 5, y0 + i * cel + 13, m, 't ks', 'end');
    });
  });
  const onder = y0 + k.rijen.length * cel;
  const groepen = spec.groepen || [];
  if (groepen.length) {
    kmapGroepen(n, groepen).forEach(g => {
      const ins = 4 + (g.gi % 3) * 3;
      o += `<rect class="grp" style="stroke:${GROEPKLEUR[g.gi % GROEPKLEUR.length]}" stroke-dasharray="${g.gi % 2 ? '7 4' : 'none'}" x="${x0 + g.c0 * cel + ins}" y="${y0 + g.r0 * cel + ins}" width="${(g.c1 - g.c0 + 1) * cel - 2 * ins}" height="${(g.r1 - g.r0 + 1) * cel - 2 * ins}" rx="16"/>`;
    });
    groepen.forEach((p, i) => {
      const x = 14 + (i % 2) * 148;
      const y = onder + 24 + Math.floor(i / 2) * 24;
      o += `<rect x="${x}" y="${y - 11}" width="18" height="12" rx="6" fill="none"
        stroke="${GROEPKLEUR[i % GROEPKLEUR.length]}" stroke-width="2.6"
        stroke-dasharray="${i % 2 ? '5 3' : 'none'}"/>` + tekst(x + 25, y, K.termTekst(p, vars), 't ks', 'start');
    });
  }
  const h = onder + 12 + Math.ceil(groepen.length / 2) * 24;
  return svg(h, o, `Karnaugh-diagram met ${n} variabelen${spec.verberg ? ', nog leeg' : ''}.`, 310);
}

/* ---------- flipflop ---------- */
function ff(spec) {
  const t = spec.type, ins = K.FLIPFLOP[t].ingangen, x = 230, y = 40, w = 150, h = 150;
  let o = `<rect class="blok" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>` + tekst(x + w / 2, y + h + 22, K.FLIPFLOP[t].naam, 't b');
  const posIn = ins.length === 1 ? [y + 40] : [y + 32, y + 118];
  ins.forEach((nm, i) => {
    const v = spec.x[nm];
    o += `<path class="d ${kl(v)}" d="M${x - 110} ${posIn[i]}H${x}"/>` + tekst(x + 10, posIn[i] + 5, nm, 't b', 'start') + tekst(x - 116, posIn[i] + 5, `${nm} = ${v}`, 't b', 'end');
  });
  if (t !== 'SR') {
    const yc = ins.length === 1 ? y + 110 : y + 75;
    o += `<path class="d l" d="M${x - 110} ${yc}H${x}"/><path d="M${x} ${yc - 9}L${x + 12} ${yc}L${x} ${yc + 9}" fill="none" stroke="#16233b" stroke-width="1.6"/>` + tekst(x - 116, yc + 5, 'klok ↑', 't', 'end');
  }
  const q2 = spec.verberg ? undefined : K.ffVolgende(t, spec.q, spec.x);
  o += tekst(x + w - 12, y + 45, 'Q', 't b', 'end') + tekst(x + w - 12, y + 125, 'Q̄', 't b', 'end');
  o += `<path class="d ${kl(q2)}" d="M${x + w} ${y + 40}H${x + w + 70}"/><path class="d ${kl(q2 === undefined ? undefined : 1 - q2)}" d="M${x + w} ${y + 120}H${x + w + 70}"/>`;
  o += tekst(x + w + 76, y + 36, `Q was ${spec.q}`, 't s', 'start') + tekst(x + w + 76, y + 54, `Q wordt ${tw(q2)}`, 't b', 'start');
  return svg(250, o, `${K.FLIPFLOP[t].naam}. Q was ${spec.q}. Q wordt ${tw(q2)}.`);
}

/* ---------- teller met tijdvolgordediagram ---------- */
function teller(spec) {
  const {bits, start, pulsen, mod, op} = spec, standen = [start];
  for (let i = 0; i < pulsen; i++) standen.push(K.tellerStap(standen.at(-1), {mod, op}));
  const x0 = 96, x1 = W - 20, sw = (x1 - x0) / (pulsen + 1), rij = 40, y0 = 70;
  let o = '';
  // flipflops in een rij
  for (let b = bits - 1, i = 0; b >= 0; b--, i++) {
    const x = 30 + i * 140, v = spec.verberg ? undefined : (standen.at(-1) >> b) & 1;
    o += `<rect class="blok" x="${x}" y="8" width="96" height="34" rx="5"/>` + tekst(x + 48, 30, `Q${String.fromCharCode(65 + b)} = ${tw(v)}`, 't b');
  }
  // klok
  const klokY = y0 + 12;
  let d = `M${x0} ${klokY + 12}`;
  for (let i = 0; i < pulsen; i++) { const xs = x0 + (i + .5) * sw; d += `H${xs}V${klokY - 8}H${xs + sw / 2}V${klokY + 12}`; }
  d += `H${x1}`;
  o += tekst(x0 - 10, klokY + 6, 'klok', 't', 'end') + `<path class="d o" style="stroke-dasharray:none" d="${d}"/>`;
  for (let b = 0; b < bits; b++) {
    const y = klokY + (b + 1) * rij;
    o += tekst(x0 - 10, y + 6, 'Q' + String.fromCharCode(65 + b), 't', 'end');
    if (spec.verberg) { o += `<path class="d o" d="M${x0} ${y}H${x1}"/>` + tekst((x0 + x1) / 2, y - 4, '?', 't b'); continue; }
    let p = '';
    standen.forEach((s, i) => {
      const xa = i === 0 ? x0 : x0 + (i - .5) * sw, xb = i === pulsen ? x1 : x0 + (i + .5) * sw, yy = (s >> b) & 1 ? y - 12 : y + 8;
      p += (i === 0 ? `M${xa} ${yy}` : `V${yy}`) + `H${xb}`;
    });
    o += `<path class="d h" style="stroke-width:3" d="${p}"/>`;
  }
  const yb = klokY + (bits + 1) * rij;
  standen.forEach((s, i) => { const xa = i === 0 ? x0 : x0 + (i - .5) * sw, xb = i === pulsen ? x1 : x0 + (i + .5) * sw; if (!spec.verberg || i === 0) o += tekst((xa + xb) / 2, yb, String(s), 't s'); });
  o += tekst(x0 - 10, yb, 'stand', 't s', 'end');
  return svg(yb + 16, o, `Teller met ${bits} bits. Start ${start}, ${pulsen} pulsen. ${spec.verberg ? 'Eindstand verborgen.' : 'Eindstand ' + standen.at(-1) + '.'}`);
}

/* ---------- toestandsdiagram ---------- */
function fsm(spec) {
  const m = spec.fsm, n = m.toestanden.length, cx = W / 2, cy = 200, R = n === 2 ? 150 : 108, r = 34;
  const p = {}; m.toestanden.forEach((s, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n + (n === 2 ? Math.PI / 2 : 0); p[s] = {x: cx + R * Math.cos(a), y: cy + R * Math.sin(a)}; });
  let o = '<defs><marker id="pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#16233b"/></marker></defs>';
  for (const s of m.toestanden) {
    const doelen = {}; [0, 1].forEach(x => { const d = m.over[s][x]; (doelen[d] = doelen[d] || []).push(x); });
    for (const [d, xs] of Object.entries(doelen)) {
      const lab = xs.join(',');
      if (d === s) {
        const a = Math.atan2(p[s].y - cy, p[s].x - cx), bx = p[s].x + Math.cos(a) * r, by = p[s].y + Math.sin(a) * r;
        const ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
        o += `<path d="M${bx + nx * 14} ${by + ny * 14}C${bx + ux * 50 + nx * 30} ${by + uy * 50 + ny * 30} ${bx + ux * 50 - nx * 30} ${by + uy * 50 - ny * 30} ${bx - nx * 14} ${by - ny * 14}" fill="none" stroke="#16233b" stroke-width="1.6" marker-end="url(#pijl)"/>`;
        o += tekst(bx + ux * 52, by + uy * 52 + 5, lab, 't b');
      } else {
        const A = p[s], B = p[d], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, k = 22;
        const sx = A.x + ux * r + nx * 8, sy = A.y + uy * r + ny * 8, ex = B.x - ux * r + nx * 8, ey = B.y - uy * r + ny * 8;
        const mx = (sx + ex) / 2 + nx * k, my = (sy + ey) / 2 + ny * k;
        o += `<path d="M${sx} ${sy}Q${mx} ${my} ${ex} ${ey}" fill="none" stroke="#16233b" stroke-width="1.6" marker-end="url(#pijl)"/>` + tekst(mx + nx * 4, my + ny * 4 + 5, lab, 't b');
      }
    }
  }
  const start = m.toestanden[0];
  o += `<path d="M${p[start].x - 90} ${p[start].y}H${p[start].x - r - 2}" stroke="#16233b" stroke-width="1.6" marker-end="url(#pijl)"/>` + tekst(p[start].x - 92, p[start].y - 6, 'start', 't s', 'start');
  for (const s of m.toestanden) {
    const akt = s === spec.huidig && !(spec.verberg && s !== start);
    o += `<circle class="${akt ? 'akt' : 'blok'}" cx="${p[s].x}" cy="${p[s].y}" r="${r}"/>` + tekst(p[s].x, p[s].y - 2, s, 't b') + tekst(p[s].x, p[s].y + 15, 'uit ' + m.uit[s], 't s');
  }
  if (spec.invoer) o += tekst(W - 12, 22, 'invoer: ' + spec.invoer.join(' '), 't', 'end');
  return svg(370, o, `Toestandsdiagram "${m.naam}" met ${n} toestanden.${spec.verberg ? '' : ' Gemarkeerd: ' + spec.huidig + '.'}`);
}

/* ---------- bits en optellen ---------- */
function bits(spec) {
  const x = spec.waarde, cel = 62, x0 = (W - 8 * cel) / 2, y0 = 54, vb = spec.verberg === 'bits', vw = spec.verberg === 'waarde';
  let o = '';
  for (let i = 0; i < 8; i++) {
    const b = 7 - i, w = 1 << b, bit = (x >> b) & 1, xx = x0 + i * cel;
    o += tekst(xx + cel / 2, y0 - 12, String(w), 't s');
    o += `<rect class="vak${!vb && bit ? ' een' : ''}" x="${xx}" y="${y0}" width="${cel}" height="${cel}"/>` + tekst(xx + cel / 2, y0 + cel / 2 + 8, vb ? '?' : String(bit), 't b');
  }
  // groepjes van 4 bits = één hex-cijfer
  [0, 1].forEach(g => {
    const xa = x0 + g * 4 * cel + 6, xb = x0 + (g + 1) * 4 * cel - 6, y = y0 + cel + 14;
    o += `<path d="M${xa} ${y}V${y + 8}H${xb}V${y}" fill="none" stroke="#16233b"/>` + tekst((xa + xb) / 2, y + 28, vb || vw ? '?' : K.hex((x >> (4 - g * 4)) & 15), 't b');
  });
  o += tekst(W / 2, y0 + cel + 82, vb || vw ? 'decimaal: ?   ·   hex: ?' : `decimaal: ${x}   ·   hex: ${K.hex(x)}`, 't b');
  return svg(y0 + cel + 100, o, vb ? `Acht bits met hun waarde, de bits zijn nog verborgen.` : `Bits ${K.bin(x, 8)}.`);
}
function optellen(spec) {
  const {x, y} = spec, s = x + y, n = 5, cel = 46, x0 = W / 2 - (n * cel) / 2 + 30, y0 = 40;
  const carry = []; let c = 0; for (let i = 0; i < 4; i++) { const t = ((x >> i) & 1) + ((y >> i) & 1) + c; c = t >> 1; carry[i + 1] = c; }
  let o = '';
  const rij = (yy, f, label) => { o += tekst(x0 - 16, yy, label, 't s', 'end'); for (let i = 0; i < n; i++) { const b = n - 1 - i, v = f(b); if (v !== '') o += tekst(x0 + i * cel + cel / 2, yy, v, 't b'); } };
  rij(y0, b => (b >= 1 && b <= 4 && carry[b] ? (spec.verberg ? '?' : '1') : ''), 'onthouden');
  rij(y0 + 40, b => (b < 4 ? String((x >> b) & 1) : ''), '');
  rij(y0 + 80, b => (b < 4 ? String((y >> b) & 1) : ''), '');
  o += tekst(x0 - 6, y0 + 80, '+', 't b', 'end');
  o += `<line x1="${x0}" y1="${y0 + 94}" x2="${x0 + n * cel}" y2="${y0 + 94}" stroke="#16233b" stroke-width="2"/>`;
  rij(y0 + 124, b => (spec.verberg ? '?' : b === 4 && !(s >> 4) ? '' : String((s >> b) & 1)), 'som');
  o += tekst(x0 + n * cel + 20, y0 + 40, `= ${x}`, 't', 'start') + tekst(x0 + n * cel + 20, y0 + 80, `= ${y}`, 't', 'start') + tekst(x0 + n * cel + 20, y0 + 124, spec.verberg ? '= ?' : `= ${s}`, 't', 'start');
  return svg(190, o, `Binair optellen van ${K.bin(x, 4)} en ${K.bin(y, 4)}${spec.verberg ? '' : ': ' + K.bin(s, 5)}.`);
}

export function teken(spec, opt = {}) {
  const f = {bord, poorten, kmap, ff, teller, fsm, bits, optellen}[spec.soort];
  return f ? f(spec, opt) : '';
}
