/* =====================================================================
   Chemisch evenwicht – de app (beeld, grafiek, Oefenen, Vrij proberen, Uitleg)
   Rekenwerk staat in model.js. Het deeltjesvat bouwt voort op Box uit gedeeld/deeltjes.js.
   ===================================================================== */
import {Box, tekenStandaard} from '../../gedeeld/deeltjes.js';
import * as M from './model.js';
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/niveau.js';
import {HULP} from './uitleghulp.js';

/* ---------- hulpjes ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const APP = 'evenwicht';
const lees = (k, f) => { try { return JSON.parse(localStorage.getItem(APP + '-' + k) || 'null') ?? f; } catch (e) { return f; } };
const bewaar = (k, v) => { try { localStorage.setItem(APP + '-' + k, JSON.stringify(v)); } catch (e) { } };
const minder = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const fmt = M.fmt;
const komma = (x, d = 2) => x.toFixed(d).replace('.', ',').replace('-', '−');
const ST = M.STOFFEN;
const RICHTING = {rechts: 'naar rechts', links: 'naar links', geen: 'geen verschuiving'};

/* =====================================================================
   Het vat: Box uit gedeeld/deeltjes.js, met zuiger (gas) of vloeistofniveau (oplossing)
   ===================================================================== */
const tekenDeeltje = tekenStandaard;   // alle deeltjes staan in gedeeld/deeltjes.js
function tekenIcoon(canvas, type) {
  const dpr = Math.min(2, window.devicePixelRatio || 1), w = type === 'fescn' ? 40 : type === 'fe3' ? 32 : 28, h = 24;
  canvas.width = w * dpr; canvas.height = h * dpr; canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  const c = canvas.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  tekenDeeltje(c, {type, x: type === 'fescn' ? 13 : type === 'fe3' ? 11 : w / 2, y: h / 2 + 3, a: 0});
}

class Vat extends Box {
  constructor(canvas) {
    super(canvas, {w: 360, h: 230});
    this.volW = 360; this.ymin = 0; this.vloeistof = false; this.tint = 'rgba(0,0,0,0)';
  }
  zetVolume(frac, vloeistof) {
    const oudW = this.W, oudY = this.ymin;
    this.vloeistof = vloeistof;
    if (vloeistof) { this.W = this.volW; this.ymin = Math.round(this.H * (1 - frac)); }
    else { this.ymin = 0; this.W = Math.round(this.volW * frac); }
    // deeltjes schuiven mee, zodat ze niet tegen de zuiger of het oppervlak opeenhopen
    for (const p of this.P) {
      if (!vloeistof && oudW > 20) p.x = 10 + (p.x - 10) * (this.W - 20) / (oudW - 20);
      if (vloeistof && this.H - oudY > 20) p.y = this.H - 10 - (this.H - 10 - p.y) * (this.H - this.ymin - 20) / (this.H - oudY - 20);
    }
  }
  step(dt) {
    // hogere temperatuur = snellere deeltjes: v ~ wortel T (schematisch versterkt, zodat je het verschil ziet)
    super.step(dt * (this.tempo ?? 1));
    for (const p of this.P) if (p.y < this.ymin + 10) { p.y = this.ymin + 10; p.vy = Math.abs(p.vy); }
  }
  draw() {
    const c = this.ctx, FW = this.volW, H = this.H;
    c.clearRect(0, 0, FW, H);
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, FW, H);
    if (this.vloeistof) {
      c.fillStyle = this.tint; c.fillRect(0, this.ymin, FW, H - this.ymin);
      c.strokeStyle = '#6f93b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, this.ymin); c.lineTo(FW, this.ymin); c.stroke();
    } else {
      c.fillStyle = this.tint; c.fillRect(0, 0, this.W, H);
      if (this.W < FW) {
        c.fillStyle = '#e7ece4'; c.fillRect(this.W, 0, FW - this.W, H);
        c.save(); c.beginPath(); c.rect(this.W, 0, FW - this.W, H); c.clip();
        c.strokeStyle = '#c4ccc0'; c.lineWidth = 1;
        for (let x = this.W - H; x < FW; x += 12) { c.beginPath(); c.moveTo(x, H); c.lineTo(x + H, 0); c.stroke(); }
        c.restore();
      }
      c.fillStyle = '#5b6558'; c.fillRect(Math.min(this.W, FW - 7), 0, 7, H);
    }
    c.strokeStyle = '#1d211c'; c.lineWidth = 2.5; c.strokeRect(1.5, 1.5, FW - 3, H - 3);
    for (const p of this.P) {
      tekenDeeltje(c, p);
      if (p.ring > 0) { c.beginPath(); c.arc(p.x, p.y, 14, 0, 7); c.lineWidth = 2.2; c.strokeStyle = `rgba(240,180,20,${Math.min(1, p.ring * 1.4)})`; c.stroke(); }
    }
  }
}

/* =====================================================================
   Lab: koppelt het vat aan het model (heen- en terugreacties, grafiek, Q en K)
   ===================================================================== */
class Lab {
  constructor(canvas) {
    this.vat = new Vat(canvas); this.vat.onMeet = (p, t) => this.ontmoet(p, t);
    this.toonGetallen = true; this.plannen = []; this.r = null;
    let last = 0;
    const frame = t => {
      const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
      if (canvas.isConnected && canvas.offsetParent !== null && !document.hidden) this.tik(dt);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  get gepauzeerd() { return this.vat.paused; }
  pauzeer(aan) { this.vat.paused = !!aan; }
  get Vmax() { return Math.max(...this.r.volumes); }
  /* aantallen zoals de rekensom ze ziet: deeltjes onderweg tellen al als product */
  tel() {
    const a = {}; for (const s of M.stoffenVan(this.r)) a[s] = 0;
    for (const p of this.vat.P) if (!p.busy && p.type in a) a[p.type]++;
    for (const s in this.pending) a[s] += this.pending[s];
    return a;
  }
  c(s, a = this.tel()) { return M.conc(this.r, a[s], this.V); }
  get K() { return M.K(this.r, this.T); }
  get Q() { return M.Q(this.r, this.tel(), this.V); }

  start(id, {van = 'links', Tc, V, kat = false, aantallen} = {}) {
    this.id = id; this.r = M.REACTIES[id]; const r = this.r;
    this.T = r.T ? M.kelvin(Tc ?? r.T.start) : r.Tref; this.V = V ?? r.V0; this.kat = kat;
    this.vat.zetVolume(this.V / this.Vmax, r.fase === 'oplossing');
    let a = aantallen ? {...aantallen} : {...r.start};
    if (!aantallen && van === 'rechts') {
      const x = Math.min(...r.links.map(([s, nu]) => a[s] / nu));
      for (const [s, nu] of r.links) a[s] -= nu * x; for (const [s, nu] of r.rechts) a[s] += nu * x;
    }
    if (!aantallen && van === 'evenwicht') a = this.afgerondEvenwicht(a);
    this.vat.P = []; this.pending = {}; this.gebeurd = []; this.data = []; this.markers = []; this.t = 0; this.volgendMonster = 0; this.plannen = [];
    for (const [s, n] of Object.entries(a)) for (let i = 0; i < n; i++) this.voegToe(s, false);
    this.kleur(); this.monster(); this.tekenAlles(true);
  }
  afgerondEvenwicht(a) {
    const r = this.r, ev = M.evenwicht(r, a, this.V, this.T), [s0, nu0] = r.rechts[0];
    const x = Math.round((ev[s0] - a[s0]) / nu0), b = {...a};
    for (const [s, nu] of r.links) b[s] -= nu * x; for (const [s, nu] of r.rechts) b[s] += nu * x;
    return b;
  }
  voegToe(type, vanBoven = true) {
    const v = this.vat, xmin = 14, xmax = v.W - 14, ymin = v.ymin + 14, ymax = v.H - 14;
    const p = v.add(type, xmin + v.rng() * (xmax - xmin), vanBoven && !minder() ? ymin : ymin + v.rng() * (ymax - ymin));
    if (vanBoven) { p.vy = 40; p.ring = 1; }
    return p;
  }
  vrij(type, behalve) { return this.vat.P.filter(p => p.type === type && !p.busy && !p.target && p !== behalve); }
  dichtstbij(type, p) { let best = null, bd = 1e9; for (const q of this.vrij(type, p)) { const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < bd) { bd = d; best = q; } } return best; }
  willekeurig(type) { const l = this.vrij(type); return l.length ? l[Math.floor(this.vat.rng() * l.length)] : null; }
  stuur(p, t, kant, pend) {
    p.busy = t.busy = true; p.target = t; p.kant = kant; p.pend = pend;
    for (const [s, n] of Object.entries(pend)) this.pending[s] = (this.pending[s] || 0) + n;
  }
  splits(q, nieuwType, restType) {   // één deeltje valt uit elkaar in twee
    q.type = restType; q.ring = .6;
    const n = this.vat.add(nieuwType, q.x + 6, q.y + 2); n.vx = -q.vx || 12; n.vy = -q.vy || 6; n.ring = .6;
  }
  /* één heen- of terugreactie laten gebeuren; geeft false als het niet kan */
  vuur(kant) {
    const id = this.id;
    if (id === 'no2') {
      if (kant === 'heen') { const p = this.willekeurig('no2'); const t = p && this.dichtstbij('no2', p); if (!t) return false; this.stuur(p, t, 'heen', {n2o4: 1}); }
      else { const q = this.willekeurig('n2o4'); if (!q) return false; this.splits(q, 'no2', 'no2'); }
    } else if (id === 'hi') {
      if (kant === 'heen') { const p = this.willekeurig('h2'); const t = p && this.dichtstbij('i2', p); if (!t) return false; this.stuur(p, t, 'heen', {hi: 2}); }
      else { const p = this.willekeurig('hi'); const t = p && this.dichtstbij('hi', p); if (!t) return false; this.stuur(p, t, 'terug', {h2: 1, i2: 1}); }
    } else {
      if (kant === 'heen') { const p = this.willekeurig('scn'); const t = p && this.dichtstbij('fe3', p); if (!t) return false; this.stuur(p, t, 'heen', {fescn: 1}); }
      else { const q = this.willekeurig('fescn'); if (!q) return false; this.splits(q, 'scn', 'fe3'); }
    }
    this.gebeurd.push({t: this.t, kant});
    return true;
  }
  ontmoet(p, t) {
    if (!p.busy) return;
    for (const [s, n] of Object.entries(p.pend || {})) this.pending[s] -= n;
    p.busy = t.busy = false; t.ring = .6;
    const id = this.id;
    if (id === 'no2') { this.vat.remove(p); t.type = 'n2o4'; }
    else if (id === 'hi') {
      if (p.kant === 'heen') { p.type = 'hi'; t.type = 'hi'; } else { p.type = 'h2'; t.type = 'i2'; }
      p.ring = .6; p.vx = -t.vx || 10; p.vy = -t.vy || -8;
    } else { this.vat.remove(p); t.type = 'fescn'; }
  }
  tik(dt) {
    if (!this.r) return;
    if (!this.vat.paused) {
      this.t += dt;
      const k = M.kansen(this.r, this.tel(), this.V, this.T, this.kat);
      let nh = M.poisson(k.heen * dt), nt = M.poisson(k.terug * dt);
      while (nh > 0 || nt > 0) { if (nh > 0) { if (!this.vuur('heen')) nh = 0; else nh--; } if (nt > 0) { if (!this.vuur('terug')) nt = 0; else nt--; } }
      if (this.t >= this.volgendMonster) { this.monster(); this.volgendMonster = this.t + 0.5; }
      for (const pl of [...this.plannen]) if (this.t >= pl.t) { this.plannen.splice(this.plannen.indexOf(pl), 1); pl.f(); }
      while (this.gebeurd.length && this.gebeurd[0].t < this.t - 30) this.gebeurd.shift();
    }
    this.vat.tempo = Math.max(.5, Math.min(2.2, (this.T / (this.r?.Tref ?? 298)) ** 1.5));
    this.vat.step(dt);
    this.kleur();
    this.wacht = (this.wacht || 0) - dt;
    if (this.wacht <= 0) { this.wacht = 0.25; this.tekenAlles(); }
  }
  /* iets plannen in modeltijd: pauzeert mee met de pauzeknop */
  plan(sec, f) { this.plannen.push({t: this.t + sec, f}); }
  monster() {
    const a = this.tel(), c = {}; for (const s in a) c[s] = this.c(s, a);
    this.data.push({t: this.t, c, s: M.snelheden(this.r, a, this.V, this.T, this.kat)}); while (this.data.length && this.data[0].t < this.t - 62) this.data.shift();
  }
  kleur() {
    const r = this.r, c = this.c(r.kleurStof), f = Math.min(1, c / r.kleurMax), [R, G, B] = r.kleurRGB;
    this.vat.tint = `rgba(${R},${G},${B},${(0.05 + 0.5 * f).toFixed(3)})`;
  }
  /* Een verstoring. Geeft de richting volgens de theorie: hoe verandert Q ten opzichte van K? */
  verstoor(v) {
    const r = this.r, voor = this.tel(), Qv = M.Q(r, voor, this.V), Kv = this.K;
    let label = '';
    if (v.soort === 'conc') {
      if (v.d > 0) { const n = Math.min(v.d, M.MAX_DEELTJES - this.vat.P.length); for (let i = 0; i < n; i++) this.voegToe(v.stof, true); label = `+ ${ST[v.stof].f}`; }
      else { for (let i = 0; i < -v.d; i++) { const p = this.willekeurig(v.stof); if (p) this.vat.remove(p); } label = `− ${ST[v.stof].f}`; }
    } else if (v.soort === 'volume') {
      label = r.fase === 'oplossing' ? '+ water' : `V = ${komma(v.V)} L`;
      this.V = v.V; this.vat.zetVolume(this.V / this.Vmax, r.fase === 'oplossing');
    } else if (v.soort === 'temp') {
      const Tc = Math.round(this.T - 273.15) + (v.dT ?? 0), doel = v.Tc ?? Tc;
      this.T = M.kelvin(doel); label = `${doel} °C`;
    } else if (v.soort === 'kat') { this.kat = v.aan ?? true; label = this.kat ? 'katalysator' : 'zonder kat.'; }
    else if (v.soort === 'edelgas') { for (let i = 0; i < 6; i++) this.voegToe('ne', true); label = '+ Ne'; legenda(); }
    const na = this.tel(), Qn = M.Q(r, na, this.V), Kn = this.K;
    const d = (Math.log(Qn) - Math.log(Kn)) - (Math.log(Qv) - Math.log(Kv));
    const richting = !Number.isFinite(d) ? (Qn === Infinity ? 'links' : 'rechts') : Math.abs(d) < 1e-6 ? 'geen' : d < 0 ? 'rechts' : 'links';
    this.markers.push({t: this.t, label});
    this.kleur(); this.monster(); this.tekenAlles(true);
    return {richting, Kveranderd: Math.abs(Math.log(Kn / Kv)) > 1e-6, Kv, Kn};
  }
  tekenAlles(direct) { toestand(); grafiek(); qk(); if (direct) this.vat.draw(); }
}

/* ---------- beeld: toestand, legenda, grafiek, Q en K ---------- */
const lab = new Lab($('#vat'));
const NIVEAUS = [{id: 'havo', naam: 'havo/vwo'}, {id: 'hbo', naam: 'hbo/wo', extra: 'het verband tussen Q, K en ΔG, en de regel van Van ’t Hoff'}];
let NIV = Niveau.start(NIVEAUS, lees('instellingen', {}).niveau);

function toestand() {
  const r = lab.r, T = r.T ? `T = ${Math.round(lab.T - 273.15)} °C · ` : '';
  $('#toestand').textContent = `${T}V = ${komma(lab.V)} L${lab.kat ? ' · met katalysator' : ''}`;
}
function legenda() {
  const box = $('#legenda'); box.innerHTML = '';
  for (const s of [...M.stoffenVan(lab.r), ...(lab.vat.P.some(p => p.type === 'ne') ? ['ne'] : [])]) {
    const sp = document.createElement('span'), cv = document.createElement('canvas');
    cv.className = 'ico'; cv.setAttribute('aria-hidden', 'true'); tekenIcoon(cv, s);
    sp.append(cv, ` ${ST[s]?.f || 'Ne (edelgas)'}`); box.append(sp);
  }
  const e = document.createElement('span'); e.className = 'small';
  e.textContent = `· 1 deeltje = ${lab.r.eenheid >= 0.01 ? komma(lab.r.eenheid) + ' mol' : komma(lab.r.eenheid * 1000, 1) + ' mmol'}`;
  box.append(e);
}
function mooiMax(x) { const e = 10 ** Math.floor(Math.log10(x)), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * e; }
let yMax = 0, yId = '', GM = 'conc';
const LIJNEN = {heen: {f: 's→ (heen)', kleur: '#6d28d9', streep: ''}, terug: {f: 's← (terug)', kleur: '#b45309', streep: '7 4'}};
function grafiek() {
  const svg = $('#graf'), d0 = lab.data; if (!d0.length) return;
  const snel = GM === 'snel', d = snel ? d0.map(p => ({t: p.t, c: p.s})) : d0;
  const x0 = 44, x1 = 300, y0 = 126, y1 = 20, tEind = Math.max(60, lab.t), tBegin = tEind - 60;
  const soorten = snel ? ['heen', 'terug'] : M.stoffenVan(lab.r), STL = snel ? LIJNEN : ST;
  let m = 0; for (const p of d) for (const s of soorten) m = Math.max(m, p.c[s]);
  const doel = mooiMax(Math.max(m * 1.08, snel ? 1e-6 : lab.r.eenheid * 4 / lab.V));
  if (yId !== lab.id + GM || doel > yMax || doel < yMax / 2.2) { yMax = doel; yId = lab.id + GM; }
  const X = t => x0 + (t - tBegin) / 60 * (x1 - x0), Y = c => y0 - c / yMax * (y0 - y1);
  let h = '';
  for (let i = 0; i <= 5; i++) { const y = y0 - i * (y0 - y1) / 5; h += `<line class="grid" x1="${x0}" x2="${x1}" y1="${y}" y2="${y}"/><text x="${x0 - 4}" y="${y + 3.5}" text-anchor="end">${fmt(yMax * i / 5, 2)}</text>`; }
  for (let t = Math.ceil(tBegin / 10) * 10; t <= tEind; t += 10) h += `<text x="${X(t)}" y="${y0 + 13}" text-anchor="middle">${Math.round(t)}</text>`;
  h += `<line class="ax" x1="${x0}" x2="${x0}" y1="${y1}" y2="${y0}"/><line class="ax" x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}"/>`;
  h += `<text x="4" y="10">${snel ? 's (mol L⁻¹ s⁻¹)' : 'c (mol/L)'}</text><text x="${x1}" y="${y0 + 24}" text-anchor="end">t (s)</text>`;
  lab.markers.filter(mk => mk.t >= tBegin).forEach((mk, i) => { h += `<line class="mark" x1="${X(mk.t)}" x2="${X(mk.t)}" y1="${y1}" y2="${y0}"/><text x="${X(mk.t) + 3}" y="${y1 + 9 + (i % 3) * 11}">${esc(mk.label)}</text>`; });
  const eind = [];
  for (const s of soorten) {
    const pts = d.filter(p => p.t >= tBegin).map(p => `${X(p.t).toFixed(1)},${Y(p.c[s]).toFixed(1)}`).join(' ');
    h += `<polyline fill="none" stroke="${STL[s].kleur}" stroke-width="2.4" stroke-linejoin="round" ${STL[s].streep ? `stroke-dasharray="${STL[s].streep}"` : ''} points="${pts}"/>`;
    eind.push({s, y: Y(d.at(-1).c[s])});
  }
  eind.sort((a, b) => a.y - b.y); for (let i = 1; i < eind.length; i++) if (eind[i].y - eind[i - 1].y < 11) eind[i].y = eind[i - 1].y + 11;
  for (const e of eind) h += `<text x="${x1 + 4}" y="${Math.min(y0 + 4, e.y + 3.5)}" style="fill:${STL[e.s].kleur};font-weight:700">${STL[e.s].f.replace(/ \(.*\)/, '')}</text>`;
  svg.innerHTML = h;
  grafiek.n = (grafiek.n || 0) + 1;
  if (grafiek.n % 8 === 1) {
    svg.setAttribute('aria-label', snel ? `Reactiesnelheid-tijddiagram. Nu: heen ${fmt(d.at(-1).c.heen, 2)}, terug ${fmt(d.at(-1).c.terug, 2)} mol L⁻¹ s⁻¹.` : `Concentratie-tijddiagram. Nu: ${soorten.map(s => `${ST[s].f} ${fmt(d.at(-1).c[s], 2)} mol/L`).join(', ')}.`);
  }
}
function voorwaardeTekst(r) {
  const term = ([s, nu]) => `[${ST[s].f}]${nu === 2 ? '²' : ''}`;
  return `${r.rechts.map(term).join(' · ')} / ${r.links.length > 1 ? '(' + r.links.map(term).join(' · ') + ')' : r.links.map(term).join('')}`;
}
function qk() {
  const QQ = lab.Q, KK = lab.K, svg = $('#qksvg');
  const pos = Number.isFinite(QQ) && QQ > 0 ? Math.max(-3, Math.min(3, Math.log10(QQ / KK))) : (QQ === 0 ? -3 : 3);
  const X = v => 30 + (v + 3) / 6 * 300, xq = X(pos);
  svg.innerHTML = `<line x1="30" x2="330" y1="26" y2="26" stroke="#d9e2d3" stroke-width="6" stroke-linecap="round"/>
    <text x="30" y="42" text-anchor="start" style="font-weight:400">Q &lt; K</text><text x="330" y="42" text-anchor="end" style="font-weight:400">Q &gt; K</text>
    <line x1="${X(0)}" x2="${X(0)}" y1="16" y2="36" stroke="#1d211c" stroke-width="2.4"/><text x="${X(0)}" y="12" text-anchor="middle">K</text>
    <path d="M${xq - 7} 15 L${xq + 7} 15 L${xq} 25 Z" fill="var(--vak)" stroke="#1d211c" stroke-width="1"/><text x="${Math.max(12, Math.min(348, xq))}" y="11" text-anchor="middle" style="fill:var(--vak)">${Math.abs(pos) < .05 ? '' : 'Q'}</text>`;
  let tekst;
  if (!lab.toonGetallen) tekst = `Q = ${voorwaardeTekst(lab.r)} · K = ? (eerst zelf antwoorden)`;
  else {
    const v = Number.isFinite(QQ) ? Math.log10(QQ / KK) : (QQ === 0 ? -9 : 9);
    const wat = Math.abs(v) < 0.12 ? 'Q ≈ K: evenwicht' : v < 0 ? 'Q < K: netto naar rechts' : 'Q > K: netto naar links';
    tekst = `Q = ${fmt(QQ, 2)} · K = ${fmt(KK, 3)} · <b>${wat}</b>`;
    if (NIV === 'hbo' && Number.isFinite(QQ) && QQ > 0) tekst += ` · ΔG = RT·ln(Q/K) = ${fmt(M.R * lab.T * Math.log(QQ / KK) / 1000, 2)} kJ/mol`;
  }
  $('#qktekst').innerHTML = tekst;
  const h = lab.gebeurd.filter(g => g.kant === 'heen').length, t = lab.gebeurd.length - h, sp = Math.min(30, lab.t);
  $('#tempo').textContent = sp < 5 ? 'Reacties per minuut: even meten …' : `Reacties per minuut (laatste ${Math.round(sp)} s): heen ${Math.round(h / sp * 60)} · terug ${Math.round(t / sp * 60)}`;
}
function zetGrafiek(m) { GM = m; document.querySelectorAll('#gm button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.gm === m))); grafiek(); }
document.querySelectorAll('#gm button').forEach(b => b.onclick = () => zetGrafiek(b.dataset.gm));
function caption(f, t) { $('#caption').innerHTML = `<div class="f">${f}</div><div class="hand">${t}</div>`; }
function neutraal(aan) { document.querySelector('.viewer-card').classList.toggle('neutraal', aan); $('#rekenkaart').hidden = !aan; }
function kies(id, opt) { neutraal(false); lab.start(id, opt); legenda(); }
$('#pauze').onclick = () => { const aan = !lab.gepauzeerd; lab.pauzeer(aan); $('#pauze').setAttribute('aria-pressed', String(aan)); $('#pauze').textContent = aan ? 'Verder' : 'Pauzeren'; };

/* =====================================================================
   Tabbladen en niveau
   ===================================================================== */
const hash = (location.hash || '').slice(1);
let TAB = ['oefen', 'vrij', 'uitleg'].includes(hash) ? hash : 'vrij';
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => zetTab(b.dataset.tab));
function zetTab(t) {
  if (t !== TAB) { stopSpeel(); }
  TAB = t; document.querySelectorAll('nav.tabs button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.tab === t)));
  bij[t]?.(); render();
}
const bij = {
  vrij: () => { lab.toonGetallen = true; kies(V.id, {van: V.van}); },
  uitleg: () => { lab.toonGetallen = true; gaStap(Math.min(W, walk().length - 1)); },
  oefen: () => { if (!Q) { lab.toonGetallen = true; kies('no2', {van: 'evenwicht'}); caption(lab.r.vgl, 'Kies een onderdeel van het leerpad.'); } else if (Q.neutraalBeeld) neutraal(true); },
};
function zetNiveau(n) {
  NIV = n; bewaar('instellingen', {...lees('instellingen', {}), niveau: n});
  document.querySelectorAll('#niv button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.n === n)));
  Niveau.regel(NIVEAUS, n);
  if (TAB === 'uitleg' && W >= walk().length) gaStap(0);
  render(); qk();
}
document.querySelectorAll('#niv button').forEach(b => b.onclick = () => { if (Q) { Q = null; R = null; } Niveau.bewaar(NIVEAUS, b.dataset.n); zetNiveau(b.dataset.n); });
function render() {
  document.body.classList.toggle('vraag-actief', TAB === 'oefen' && !!Q);
  $('#score').hidden = !(TAB === 'oefen' && Q);
  ({oefen: renderOefen, vrij: renderVrij, uitleg: renderUitleg})[TAB]();
}

/* =====================================================================
   Vrij proberen
   ===================================================================== */
const ORDE = ['no2', 'hi', 'fescn'];
let V = {id: 'no2', van: 'links', voorspel: ''};
function renderVrij() {
  const r = lab.r;
  const knop = (s, teken) => `<button type="button" class="btn sec" data-conc="${s}" data-d="${teken > 0 ? 6 : -4}">${teken > 0 ? '+' : '−'} ${ST[s].f}<small style="display:block;font-weight:400;font-size:.75rem">${teken > 0 ? 'erbij' : 'weghalen'}</small></button>`;
  const temp = r.T ? `<div class="rij"><label for="vtemp">Temperatuur: <span class="tempwaarde" id="vtw">${Math.round(lab.T - 273.15)} °C</span></label>
      <input type="range" id="vtemp" min="${r.T.min}" max="${r.T.max}" step="${r.T.stap}" value="${Math.round(lab.T - 273.15)}" aria-describedby="vtuit">
      <span class="small" id="vtuit">De heenreactie is exotherm (${r.dETekst}). Laat de schuif los om de temperatuur te veranderen.</span></div>` : '';
  const vol = r.fase === 'gas'
    ? `<div class="rij"><span class="lbl" id="vvl">Volume (zuiger)</span><div class="seg" role="group" aria-labelledby="vvl">${r.volumes.map(v => `<button type="button" data-vol="${v}" aria-pressed="${Math.abs(v - lab.V) < 1e-9}">${komma(v)} L</button>`).join('')}</div></div>`
    : `<div class="knoppen"><button type="button" class="btn sec" id="vwater" ${lab.V >= lab.Vmax - 1e-9 ? 'disabled' : ''}>+ water<small style="display:block;font-weight:400;font-size:.75rem">verdunnen tot ${komma(Math.min(lab.Vmax, lab.V + 0.05))} L</small></button></div>`;
  $('#left').innerHTML = `<section class="card"><div class="kop"><h2>Vrij proberen</h2>
      <details class="info"><summary aria-label="Wat doe je hier?"><span aria-hidden="true">?</span></summary><div><p>Kies een evenwicht. Kijk hoe het zich instelt. Verander daarna iets en kijk welke kant het evenwicht op schuift. Onder het vat zie je de concentratiebreuk Q en de evenwichtsconstante K.</p></div></details></div>
    <p>Hier zijn geen opgaven en geen score. Kies een evenwicht en verander er iets aan.</p>
    <div class="pick"><div class="picklabel">Kies een evenwicht <span>(${ORDE.length} evenwichten)</span></div>
      <div class="pickrow"><button type="button" class="btn sec" id="vvor" aria-label="Vorig evenwicht">←</button>
        <select id="vkies" aria-label="Evenwicht">${ORDE.map(id => `<option value="${id}" ${id === V.id ? 'selected' : ''}>${M.REACTIES[id].naam}</option>`).join('')}</select>
        <button type="button" class="btn sec" id="vvol" aria-label="Volgend evenwicht">→</button></div></div>
    <div class="formule">${r.vgl}</div>
    <div class="rij"><span class="lbl" id="vbl">Begin opnieuw</span><div class="seg" role="group" aria-labelledby="vbl">
      <button type="button" data-van="links" aria-pressed="${V.van === 'links'}">alleen links</button><button type="button" data-van="rechts" aria-pressed="${V.van === 'rechts'}">alleen rechts</button></div></div>
  </section>
  <section class="card"><h3>Verander iets</h3>
    <label class="small" for="vpred">Voorspel eerst (mag ook overslaan)</label>
    <select id="vpred"><option value="">Welke kant verschuift het evenwicht op?</option><option value="rechts" ${V.voorspel === 'rechts' ? 'selected' : ''}>Naar rechts</option><option value="links" ${V.voorspel === 'links' ? 'selected' : ''}>Naar links</option><option value="geen" ${V.voorspel === 'geen' ? 'selected' : ''}>Geen verschuiving</option></select>
    <div class="knoppen">${r.toevoegen.map(s => knop(s, 1)).join('')}${r.weghalen.map(s => knop(s, -1)).join('')}${r.fase === 'gas' ? `<button type="button" class="btn sec" id="vne">+ Ne<small style="display:block;font-weight:400;font-size:.75rem">edelgas, zelfde volume</small></button>` : ''}</div>
    ${vol}${temp}
    <div class="actions"><button type="button" class="chipbtn" id="vkat" aria-pressed="${lab.kat}">Katalysator</button></div>
    <div class="fb" id="vfb" aria-live="polite"></div>
  </section>
  <section class="card"><h3>Telling</h3>
    <table class="telling"><thead><tr><th>Stof</th><th>Deeltjes</th><th>Concentratie</th></tr></thead><tbody>
      ${M.stoffenVan(r).map(s => `<tr><td>${ST[s].f}</td><td id="n-${s}"></td><td id="c-${s}"></td></tr>`).join('')}</tbody></table>
    <p class="small">${r.kleurTekst}</p>
  </section>`;
  const kiesR = id => { V = {id, van: 'links', voorspel: ''}; kies(id, {van: 'links'}); renderVrij(); };
  $('#vkies').onchange = e => kiesR(e.target.value);
  $('#vvor').onclick = () => kiesR(ORDE[(ORDE.indexOf(V.id) + 2) % 3]);
  $('#vvol').onclick = () => kiesR(ORDE[(ORDE.indexOf(V.id) + 1) % 3]);
  document.querySelectorAll('[data-van]').forEach(b => b.onclick = () => { V.van = b.dataset.van; kies(V.id, {van: V.van}); renderVrij(); });
  $('#vpred').onchange = e => V.voorspel = e.target.value;
  const doe = v => { const res = lab.verstoor(v); meld(res, v); renderVrijToestand(); };
  document.querySelectorAll('[data-conc]').forEach(b => b.onclick = () => doe({soort: 'conc', stof: b.dataset.conc, d: +b.dataset.d}));
  document.querySelectorAll('[data-vol]').forEach(b => b.onclick = () => { const v = +b.dataset.vol; if (Math.abs(v - lab.V) < 1e-9) return; doe({soort: 'volume', V: v}); document.querySelectorAll('[data-vol]').forEach(x => x.setAttribute('aria-pressed', String(Math.abs(+x.dataset.vol - lab.V) < 1e-9))); });
  $('#vwater')?.addEventListener('click', () => { doe({soort: 'volume', V: Math.min(lab.Vmax, +(lab.V + 0.05).toFixed(2))}); renderVrij(); });
  const tr = $('#vtemp');
  if (tr) { tr.oninput = () => $('#vtw').textContent = `${tr.value} °C`; tr.onchange = () => { if (+tr.value !== Math.round(lab.T - 273.15)) doe({soort: 'temp', Tc: +tr.value}); }; }
  $('#vne')?.addEventListener('click', () => doe({soort: 'edelgas'}));
  $('#vkat').onclick = () => { doe({soort: 'kat', aan: !lab.kat}); $('#vkat').setAttribute('aria-pressed', String(lab.kat)); };
  caption(r.vgl, r.kleurTekst);
  renderVrijToestand();
}
function meld(res, v) {
  const fb = $('#vfb'); if (!fb) return;
  let t;
  if (v.soort === 'edelgas') t = 'Neon reageert niet mee. De concentraties van de andere gassen blijven gelijk, dus Q verandert niet: geen verschuiving.';
  else if (v.soort === 'kat') t = lab.kat ? 'Met een katalysator gaan heen en terug allebei sneller: de insteltijd wordt korter. Q en K veranderen niet: geen verschuiving.' : 'Zonder katalysator gaat alles weer langzamer. De ligging verandert niet.';
  else if (v.soort === 'temp') t = `K werd ${res.Kn < res.Kv ? 'kleiner' : 'groter'} (van ${fmt(res.Kv, 3)} naar ${fmt(res.Kn, 3)}). Q is nog even groot. Het evenwicht verschuift ${RICHTING[res.richting]}${res.richting !== 'geen' ? `, naar de ${res.richting === 'links' ? 'endotherme' : 'exotherme'} kant` : ''}.`;
  else if (res.richting === 'geen') t = 'Q verandert niet ten opzichte van K. Er is geen verschuiving.';
  else t = `Q werd ${res.richting === 'rechts' ? 'kleiner' : 'groter'} dan K. Het evenwicht verschuift ${RICHTING[res.richting]} tot Q weer gelijk is aan K.`;
  if (V.voorspel) t += V.voorspel === res.richting ? ' Je voorspelling klopt.' : ` Je voorspelling klopte niet: het is ${RICHTING[res.richting]}.`;
  fb.className = 'fb info'; fb.textContent = t;
  V.voorspel = ''; const p = $('#vpred'); if (p) p.value = '';
}
function renderVrijToestand() {
  if (TAB !== 'vrij') return;
  const a = lab.tel();
  for (const s of M.stoffenVan(lab.r)) { const n = $('#n-' + s), c = $('#c-' + s); if (n) n.textContent = a[s]; if (c) c.textContent = `${fmt(lab.c(s, a), 2)} mol/L`; }
}
setInterval(renderVrijToestand, 500);

/* =====================================================================
   Uitleg: stap voor stap (het beeld loopt mee)
   ===================================================================== */
const WALK = [
  {uid: 'ev-omkeerbaar', t: 'Omkeerbaar of aflopend?', id: 'no2', van: 'links', p: 'In een gesloten vat zit bruin <b>NO₂</b>. Twee NO₂-moleculen kunnen samen één N₂O₄-molecuul vormen: de <b>heengaande reactie</b>. Kijk naar de gele kringetjes. Een reactie die ook terug kan, heet een <b>omkeerbare reactie</b>. Een <b>aflopende reactie</b> gaat door tot een beginstof op is.'},
  {uid: 'ev-terug', t: 'Ook terug', id: 'no2', van: 'rechts', p: 'N₂O₄ kan ook weer uit elkaar vallen in twee NO₂: de <b>teruggaande reactie</b>. Begin je met alleen N₂O₄, dan ontstaat er toch NO₂. Je komt bij hetzelfde mengsel uit.'},
  {uid: 'ev-evenwicht', t: 'Chemisch evenwicht', id: 'no2', van: 'links', p: 'Na een tijdje veranderen de concentraties niet meer. Op microniveau gaan de reacties wél door: heen en terug zijn even snel. Dat heet een <b>chemisch evenwicht</b> (dynamisch evenwicht). De tijd tot het evenwicht er is, heet de <b>insteltijd</b>.'},
  {uid: 'ev-snelheden', t: 'Reactiesnelheden', id: 'no2', van: 'links', gm: 'snel', p: 'Dit is het <b>reactiesnelheid-tijddiagram</b>. In het begin is s→ (heen) groot en s← (terug) nul. s→ daalt, s← stijgt, tot ze <b>even groot</b> zijn. Vanaf dat moment is er evenwicht.'},
  {uid: 'ev-voorwaarde', t: 'De evenwichtsvoorwaarde', id: 'no2', van: 'evenwicht', p: 'Bij evenwicht geldt: [N₂O₄] / [NO₂]² = K. Boven de streep staan de reactieproducten, onder de streep de beginstoffen. De coëfficiënt wordt een macht. Vaste stoffen en vloeistoffen tellen als 1. De breuk heet de <b>concentratiebreuk Q</b>. Bij evenwicht is <b>Q = K</b>.'},
  {uid: 'ev-ligging', t: 'Ligging van het evenwicht', id: 'no2', van: 'evenwicht', Tc: 25, p: 'De waarde van K zegt waar het evenwicht ligt. Is K ≫ 1, dan is er bij evenwicht veel meer product: het evenwicht <b>ligt rechts</b>. Is K ≪ 1, dan ligt het links. Bij 25 °C is K hier ongeveer 170: bijna alles is N₂O₄.'},
  {uid: 'ev-concentratie', t: 'Meer NO₂ erbij', id: 'no2', van: 'evenwicht', v: {soort: 'conc', stof: 'no2', d: 8}, p: 'Je voegt NO₂ toe. Nu is Q kleiner dan K. De heengaande reactie gaat tijdelijk sneller, tot Q weer gelijk is aan K. Het evenwicht <b>verschuift naar rechts</b>. K blijft gelijk.'},
  {uid: 'ev-volume', t: 'Volume kleiner', id: 'no2', van: 'evenwicht', v: {soort: 'volume', V: 0.5}, p: 'De zuiger gaat erin: het volume halveert. <b>Direct na de verandering</b>, nog voordat de reactie tijd heeft om te verschuiven, verdubbelen de concentraties. Kijk in het vat en naar Q en K. Bij dezelfde temperatuur blijft K gelijk.'},
  {uid: 'ev-edelgas', t: 'Een edelgas erbij', id: 'no2', van: 'evenwicht', v: {soort: 'edelgas'}, p: 'Je voegt neon toe, maar het volume blijft gelijk. Neon reageert niet mee. De concentraties van NO₂ en N₂O₄ veranderen niet, dus Q ook niet. Er is <b>geen verschuiving</b>.'},
  {uid: 'ev-temperatuur', t: 'Temperatuur hoger', id: 'no2', van: 'evenwicht', v: {soort: 'temp', Tc: 90}, p: 'De heengaande reactie is exotherm (ΔE &lt; 0). Bij verwarmen wordt <b>K kleiner</b>; Q blijft eerst gelijk. Het evenwicht verschuift naar de <b>endotherme kant</b>: links. Het mengsel wordt bruiner. Er stelt zich een nieuw evenwicht in met een nieuwe K.'},
  {uid: 'ev-katalysator', t: 'Een katalysator', id: 'no2', van: 'evenwicht', gm: 'snel', v: {soort: 'kat', aan: true}, p: 'Een katalysator maakt s→ én s← even veel groter. Q en K veranderen niet: het evenwicht <b>verschuift niet</b>. Wel wordt de <b>insteltijd korter</b>.'},
  {uid: 'ev-evenveel', t: 'Evenveel gasdeeltjes', id: 'hi', van: 'evenwicht', v: {soort: 'volume', V: 0.5}, p: 'Bij H₂ + I₂ ⇌ 2 HI verdubbelen de concentraties ook als het volume halveert. Links en rechts staan evenveel mol gas. Reken na waarom Q nu gelijk blijft, ook al veranderen de concentraties.'},
  {uid: 'ev-verdunnen', t: 'Verdunnen', id: 'fescn', van: 'evenwicht', v: {soort: 'volume', V: 0.2}, p: 'Verdun je een oplossing, dan worden alle concentraties kleiner. Links staan twee opgeloste deeltjes, rechts één. Q wordt groter dan K en het evenwicht verschuift naar de kant met de <b>meeste deeltjes</b>: links. De kleur wordt lichter dan door alleen verdunnen.'},
  {uid: 'ev-weghalen', t: 'Een stof weghalen', id: 'fescn', van: 'evenwicht', v: {soort: 'conc', stof: 'fe3', d: -5}, p: 'Met een beetje natronloog slaat een deel van de Fe³⁺ neer. [Fe³⁺] daalt, Q wordt groter dan K en het evenwicht verschuift naar <b>dezelfde kant</b>: links. Haal je een stof steeds weg, dan kan de reactie aflopend worden.'},
  {uid: 'ev-delta-g', t: 'Q, K en ΔG', hbo: true, id: 'no2', van: 'links', p: 'De Gibbs-energie van de reactie hangt af van Q: <b>ΔG = RT·ln(Q/K)</b>. Is Q &lt; K, dan is ΔG &lt; 0 en verloopt de heenreactie vanzelf. Bij evenwicht is ΔG = 0. Kijk onder het vat hoe ΔG naar 0 gaat.'},
  {uid: 'ev-delta-g0', t: 'ΔG° en K', hbo: true, id: 'no2', van: 'evenwicht', p: 'Voor de standaardtoestand geldt <b>ΔG° = −RT·ln K</b>. Een negatieve ΔG° hoort bij K &gt; 1. Let op: deze K is dimensieloos. Voor gassen hoort hij bij drukken in bar (Kp); het vat rekent met Kc in mol/L.'},
  {uid: 'ev-vant-hoff', t: "Van 't Hoff", hbo: true, id: 'no2', van: 'evenwicht', Tc: 25, v: {soort: 'temp', Tc: 100}, p: "Hoe sterk K met de temperatuur verandert, hangt af van ΔH°: <b>ln(K₂/K₁) = −ΔH°/R · (1/T₂ − 1/T₁)</b>. Bij deze exotherme reactie wordt K van 25 °C naar 100 °C bijna 100 keer kleiner."},
];
const walk = () => WALK.filter(w => !w.hbo || NIV === 'hbo');
let W = 0, speel = null;
function gaStap(i) {
  W = i; const w = walk()[W];
  kies(w.id, {van: w.van, Tc: w.Tc}); zetGrafiek(w.gm || 'conc');
  if (w.v) lab.plan(w.van === 'evenwicht' ? 3 : 6, () => lab.verstoor(w.v));
  caption(w.t, w.p.replace(/<[^>]+>/g, ''));
}
function stopSpeel() { clearInterval(speel); speel = null; }
// De breuk direct na de verstoring: de hoeveelheden zijn nog gelijk, T blijft gelijk.
function volumeBreuk(w) {
  if (w.v?.soort !== 'volume' || !['no2', 'hi'].includes(w.id)) return '';
  const no2 = w.id === 'no2';
  const breuk = (boven, onder) => `<span class="frac" role="img" aria-label="${esc(boven)} gedeeld door ${esc(onder)}"><span aria-hidden="true">${boven}</span><span aria-hidden="true">${onder}</span></span>`;
  const oud = no2 ? breuk('[N₂O₄]', '[NO₂]²') : breuk('[HI]²', '[H₂] · [I₂]');
  const nieuw = no2 ? breuk('2 · [N₂O₄]', '(2 · [NO₂])²') : breuk('(2 · [HI])²', '(2 · [H₂]) · (2 · [I₂])');
  const factor = no2 ? breuk('2', '4') : breuk('4', '4');
  return `<div class="qvolume">
    <p><b>Vóór:</b> Q = ${oud} = K</p>
    <p><b>Direct na halveren:</b> Q = ${nieuw} = ${factor} · K</p>
    <p><b>Daarna:</b> ${no2 ? 'Q is de helft van K. Er ontstaat netto N₂O₄, tot Q weer gelijk is aan K. Het evenwicht verschuift naar rechts.' : 'Q is nog steeds gelijk aan K. Er is geen netto omzetting door deze volumeverandering: het evenwicht verschuift niet.'}</p>
    <p class="small">De breuken gebruiken de concentraties van vóór de ingreep. K blijft gelijk omdat de temperatuur niet verandert. De deeltjes in het vat schommelen rond het berekende evenwicht.</p>
    <details><summary>Zelfcheck: wat als je het volume juist verdubbelt?</summary><p>${no2 ? 'Alle concentraties halveren. Q wordt tweemaal K, dus het evenwicht verschuift naar links.' : 'Alle concentraties halveren. Zowel teller als noemer worden vier keer zo klein. Q blijft gelijk aan K; er is geen verschuiving.'}</p></details>
  </div>`;
}
function renderUitleg() {
  const L = walk(), w = L[W] || L[0];
  $('#left').innerHTML = `<section class="card walk"><h2>Stap voor stap</h2>
    <div class="wprog">Stap ${W + 1} van ${L.length}<span class="wdots">${L.map((x, i) => `<button type="button" aria-label="Stap ${i + 1}: ${esc(x.t)}" class="${i < W ? 'done' : ''} ${i === W ? 'on' : ''}" data-w="${i}"></button>`).join('')}</span></div>
    <div class="wstep" aria-live="polite"><h3>${W + 1}. ${w.t}${Niveau.label(NIVEAUS, NIV, n => !w.hbo || n === 'hbo')}</h3><p>${w.p}</p>${volumeBreuk(w)}</div>
    ${UitlegHulp.html(w.uid, HULP, {titel: w.t, laatste: W === L.length - 1})}
    <div class="actions"><button type="button" class="btn sec" id="wvor" ${W === 0 ? 'disabled' : ''}>← Vorige</button><button type="button" class="btn" id="wvol" ${W === L.length - 1 ? 'disabled' : ''}>Volgende →</button><button type="button" class="btn sec" id="wspeel">${speel ? '■ Stoppen' : '▶ Speel alles af'}</button></div></section>
  <section class="card uitleg"><h2>De evenwichtsvoorwaarde</h2>
    <ol><li>Schrijf de kloppende reactievergelijking op.</li><li>Boven de streep: de stoffen <b>rechts</b> van de pijl. Onder de streep: de stoffen <b>links</b>.</li><li>De coëfficiënt wordt een <b>macht</b>. Concentraties vermenigvuldig je.</li><li>Vaste stoffen (s) en vloeistoffen (l) tellen als 1: je laat ze weg.</li></ol>
    <p>Voorbeeld: N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) geeft ${uHTML({boven: [['NH₃', 2]], onder: [['N₂', 1], ['H₂', 3]]})}</p></section>
  <section class="card uitleg"><div class="kop"><h2>Welke kant op?</h2>
      <details class="info"><summary aria-label="Meer over Le Chatelier"><span aria-hidden="true">?</span></summary><div><p>Dit heet ook het <b>principe van Le Chatelier</b>: na een verandering verschuift het evenwicht zo, dat de verandering voor een deel wordt tegengewerkt. Met Q en K kun je het altijd narekenen.</p></div></details></div>
    <table><thead><tr><th>Verandering</th><th>Wat gebeurt er?</th><th>Verschuiving</th></tr></thead><tbody>
      <tr><td>Stof links erbij</td><td>Q &lt; K</td><td>naar rechts</td></tr>
      <tr><td>Stof rechts erbij</td><td>Q &gt; K</td><td>naar links</td></tr>
      <tr><td>Stof weghalen</td><td>omgekeerd</td><td>naar die kant</td></tr>
      <tr><td>Volume kleiner (gas)</td><td>Q verandert als links en rechts niet evenveel gasdeeltjes staan</td><td>naar de kant met de minste gasdeeltjes</td></tr>
      <tr><td>Verdunnen (oplossing)</td><td>Q verandert als links en rechts niet evenveel opgeloste deeltjes staan</td><td>naar de kant met de meeste opgeloste deeltjes</td></tr>
      <tr><td>Temperatuur hoger</td><td>K verandert</td><td>naar de endotherme kant</td></tr>
      <tr><td>Katalysator</td><td>Q en K blijven gelijk; insteltijd korter</td><td>geen</td></tr>
      <tr><td>Edelgas (zelfde volume)</td><td>Q en K blijven gelijk</td><td>geen</td></tr>
      <tr><td>Vaste stof erbij</td><td>staat niet in Q</td><td>geen</td></tr></tbody></table>
    <p>In een <b>evenwichtsbeschouwing</b> leg je met Q en K uit welke kant het evenwicht op schuift.</p></section>
  <section class="card uitleg"><h2>Bijzondere evenwichten</h2>
    <p><b>Oplosbaarheidsproduct Ks.</b> In een verzadigde oplossing is een zout in evenwicht met zijn ionen. De vaste stof staat niet in de voorwaarde: BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq) geeft Ks = [Ba²⁺]·[SO₄²⁻]. Een kleine Ks betekent: slecht oplosbaar.</p>
    <p><b>Verdelingsconstante Kv.</b> Een stof kan zich verdelen over twee fasen, bijvoorbeeld CO₂(g) ⇌ CO₂(aq) in een fles frisdrank. Kv = [CO₂(aq)] / [CO₂(g)].</p></section>
  <section class="card uitleg"><h2>Rekenen met een omzettingstabel</h2>
    <p>In 1,0 L doe je 0,50 mol H₂ en 0,50 mol I₂. Bij evenwicht is er 0,78 mol HI.</p>
    <table class="boe"><thead><tr><th></th><th>H₂</th><th>I₂</th><th>HI</th></tr></thead><tbody>
      <tr><th>begin (mol)</th><td>0,50</td><td>0,50</td><td>0</td></tr><tr><th>omgezet (mol)</th><td>−0,39</td><td>−0,39</td><td>+0,78</td></tr><tr><th>evenwicht (mol)</th><td>0,11</td><td>0,11</td><td>0,78</td></tr></tbody></table>
    <p>Deel door het volume voor de concentraties. K = 0,78² / (0,11 · 0,11) = 50.</p></section>
  ${NIV === 'hbo' ? `<section class="card uitleg"><h2>Formules (hbo/wo)</h2><ul><li>ΔG = ΔG° + RT·ln Q = RT·ln(Q/K)</li><li>ΔG° = −RT·ln K, met R = 8,314 J mol⁻¹ K⁻¹</li><li>ln(K₂/K₁) = −ΔH°/R · (1/T₂ − 1/T₁)</li><li>Kp = Kc·(RT)<sup>Δn</sup>, met Δn = aantal mol gas rechts − links (R = 0,08314 L bar mol⁻¹ K⁻¹)</li></ul></section>` : ''}`;
  $('#wvor').onclick = () => { stopSpeel(); gaStap(W - 1); renderUitleg(); };
  $('#wvol').onclick = () => { stopSpeel(); gaStap(W + 1); renderUitleg(); };
  $('#left').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { stopSpeel(); gaStap(+b.dataset.w); renderUitleg(); });
  $('#wspeel').onclick = () => {
    if (speel) { stopSpeel(); renderUitleg(); return; }
    gaStap(0); speel = setInterval(() => { if (lab.gepauzeerd || TAB !== 'uitleg') return; if (W < walk().length - 1) { gaStap(W + 1); renderUitleg(); } else { stopSpeel(); renderUitleg(); } }, 10000);
    renderUitleg();
  };
  UitlegHulp.koppel({gaNaar: gaNaarStap});
}
/* Hulpknoppen onder een stap (gedeeld/uitleghulp.js): naar een stap springen via zijn vaste ID. */
function gaNaarStap(uid) { const i = walk().findIndex(w => w.uid === uid); if (i >= 0) { stopSpeel(); gaStap(i); renderUitleg(); } }
document.addEventListener('keydown', e => {
  if (TAB !== 'uitleg' || e.target.closest('input,select,textarea')) return;
  if (e.key === 'ArrowRight' && W < walk().length - 1) $('#wvol').click(); if (e.key === 'ArrowLeft' && W > 0) $('#wvor').click();
});

/* =====================================================================
   Oefenen
   ===================================================================== */
function uHTML(u) {
  const term = ([f, m]) => `${u.maal && m > 1 ? m + '·' : ''}[${f}]${!u.maal && m > 1 ? `<sup>${m}</sup>` : ''}`;
  const deel = d => d.length ? d.map(term).join(u.som ? ' + ' : ' · ') : '1';
  const k = u.onder.length ? `<span class="frac"><span>${deel(u.boven)}</span><span>${deel(u.onder)}</span></span>` : deel(u.boven);
  return `<span class="uitdr" role="img" aria-label="${esc(M.uitdrukkingTekst(u))}"><span aria-hidden="true">K = ${k}</span></span>`;
}
const LEVELS = [
  {id: 1, title: 'Aflopend of evenwicht?', ex: 'heen en terug even snel', desc: 'Juist of onjuist? En waar ligt het evenwicht bij deze K?', soort: ['uitspraak', 'uitspraak', 'ligging']},
  {id: 2, title: 'Evenwichtsvoorwaarde', ex: 'K = [NH₃]² / ([N₂]·[H₂]³)', desc: 'Stel de evenwichtsvoorwaarde op uit de reactievergelijking.', soort: ['voorwaarde']},
  {id: 3, title: 'K uitrekenen', ex: 'concentraties invullen', desc: 'Reken K uit met de concentraties bij evenwicht.', soort: ['krekenen']},
  {id: 4, title: 'Concentratiebreuk', ex: 'Q < K → naar rechts', desc: 'Reken Q uit. Is het mengsel in evenwicht, en zo niet: welke kant reageert het op?', soort: ['q']},
  {id: 5, title: 'Omzettingstabel', ex: 'begin · omgezet · evenwicht', desc: 'Reken K uit met de beginhoeveelheden en één hoeveelheid bij evenwicht.', soort: ['tabel']},
  {id: 6, title: 'Ks en Kv', markering: 'vwo', ex: 'Ks = [Ba²⁺]·[SO₄²⁻]', desc: 'Reken met het oplosbaarheidsproduct en met de verdelingsconstante.', soort: ['ks', 'ks', 'kv']},
  {id: 7, title: 'Evenwichtsbeschouwing', ex: 'welke kant op?', desc: 'Er verandert iets. Welke kant verschuift het evenwicht op?', soort: ['verschuiving']},
  {id: 8, title: 'Alles door elkaar', markering: 'deels vwo', ex: 'havo/vwo', desc: 'Vragen van alle onderdelen hierboven.', soort: ['uitspraak', 'ligging', 'voorwaarde', 'krekenen', 'q', 'tabel', 'ks', 'kv', 'verschuiving', 'verschuiving']},
  {id: 9, title: 'ΔG° en K', ex: 'ΔG° = −RT·ln K', desc: 'Reken van K naar ΔG° en terug.', soort: ['dg'], hbo: true},
  {id: 10, title: "Van 't Hoff", ex: 'K bij een andere temperatuur', desc: 'Reken K uit bij een andere temperatuur met ΔH°.', soort: ['vanthoff'], hbo: true},
  {id: 11, title: 'Alles door elkaar (hbo/wo)', ex: 'hbo/wo', desc: 'Vragen van alle onderdelen.', soort: ['voorwaarde', 'krekenen', 'q', 'tabel', 'ks', 'verschuiving', 'dg', 'vanthoff'], hbo: true},
];
const levels = () => LEVELS.filter(l => !l.hbo || NIV === 'hbo');
const ROUND_LEN = 6, MASTER = 5, SUPPORT = ['full', 'medium', 'none'], SUP_LABEL = {full: 'Met hulp', medium: 'Minder hulp', none: 'Zelfstandig'};
let PROG = lees('voortgang', {}), R = null, Q = null;

function renderOefen() {
  if (R && R.klaar) return renderResultaat();
  if (Q) return renderVraag();
  const L = levels(), next = L.find(l => !PROG[l.id]?.mastered) || L.at(-1);
  $('#left').innerHTML = `<section class="card"><h2>Leerpad</h2>
    <p class="hand">Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
    <p class="small"><b>Examenstof?</b> Op havo is chemisch evenwicht alleen schoolexamen (geen centraal examen). Ks en Kv (onderdeel 6) zijn alleen vwo-stof.</p>
    <ol class="path">${L.map(l => { const p = PROG[l.id] || {}; return `${l.id === 9 ? '<li class="groep">Verder voor hbo/wo</li>' : ''}<li class="${p.mastered ? 'mastered' : ''} ${l === next ? 'next' : ''}">
      <span class="lvnum">${p.mastered ? '✓' : l.id}</span>
      <div class="lvtxt"><strong>${l.title}${l.markering ? ` <span class="tag">${l.markering}</span>` : ''}</strong><span class="small">${l.desc}</span><span class="ex">${l.ex}</span></div>
      <div class="lvact"><button type="button" class="btn sec" data-start="${l.id}">Start</button><span class="small">${p.mastered ? 'beheerst' : p.best ? `beste: ${p.best} van ${ROUND_LEN}` : 'nog niet gedaan'}</span></div></li>`; }).join('')}</ol>
    <p class="small">Je voortgang blijft bewaard in deze browser.</p></section>`;
  $('#left').querySelectorAll('[data-start]').forEach(b => b.onclick = () => startRonde(+b.dataset.start));
}
function startRonde(id) { R = {level: id, i: 0, goed: 0, fout: 0, hints: 0, support: 'full', streak: 0, res: []}; nieuweVraag(); }

const GEN = {uitspraak: M.genUitspraak, ligging: M.genLigging, voorwaarde: M.genVoorwaarde, krekenen: M.genKRekenen, verschuiving: M.genVerschuiving, tabel: M.genTabel, q: M.genQ, ks: M.genKs, kv: M.genKv, dg: M.genDG, vanthoff: M.genVantHoff};
const sleutelVraag = g => JSON.stringify([g.soort, g.vgl || g.tekst || g.vraag || g.T, g.v?.t]);
function nieuweVraag() {
  const L = LEVELS.find(l => l.id === R.level);
  let g, n = 0;
  do { g = GEN[L.soort[Math.floor(Math.random() * L.soort.length)]](); n++; } while (n < 8 && R.vorige && sleutelVraag(g) === R.vorige);
  R.vorige = sleutelVraag(g);
  Q = bouwVraag(g); Q.g = g; Q.stap = 0; Q.fout = false;
  Q.stappen = Q.stappen.filter(s => s.toon === 'altijd' || (s.toon === 'medium' ? R.support !== 'none' : R.support === 'full'));
  // het beeld: bij een verschuivingsvraag het juiste evenwicht; bij een vraag over een reactie uit het vat (zonder eigen volume)
  // dat vat zonder getallen; anders een neutraal beeld, zodat er nooit een vat staat dat niet bij de vraag hoort
  if (g.soort === 'verschuiving' && g.reactie) { lab.toonGetallen = true; kies(g.reactie, {van: 'evenwicht', V: g.reactie === 'fescn' ? 0.1 : undefined}); caption(g.vgl, 'Het evenwicht is ingesteld. Wat gebeurt er na de verandering?'); }
  else if (g.rx && M.REACTIES[g.rx.id] && g.V === undefined) {
    lab.toonGetallen = false;
    if (lab.id !== g.rx.id || document.querySelector('.viewer-card.neutraal')) kies(g.rx.id, {van: 'evenwicht'});
    caption(lab.r.vgl, 'Het beeld geeft geen antwoord. Na je antwoord kun je verder kijken.');
  } else {
    lab.toonGetallen = false; neutraal(true); Q.neutraalBeeld = true;
    caption(g.vgl || '', 'Reken met de gegevens uit de vraag.');
  }
  render();
}
/* Elke vraag: prompt + stappen. Een stap: {titel, hint, toon, soort:'keuze'|'getal', ...} */
const keuze = (titel, hint, toon, opties, goed, fouten = [], extra = {}) => ({titel, hint, toon, soort: 'keuze', opties, goed, fouten, ...extra});
const getal = (titel, hint, toon, juist, extra = {}) => ({titel, hint, toon, soort: 'getal', juist, marge: 0.02, ...extra});
function stapVoorwaarde(g, toon) {
  return keuze('Kies de evenwichtsvoorwaarde', 'Rechts van de pijl komt boven de streep. De coëfficiënt wordt een macht.', toon,
    g.opties.map(o => uHTML(o.u)), g.opties.findIndex(o => o.goed), g.opties.map(o => o.fout || ''));
}
function bouwVraag(g) {
  const lijst = c => Object.entries(c).map(([f, v]) => `<span>[${f}] = ${fmt(v, 2)} mol/L</span>`).join('');
  switch (g.soort) {
    case 'uitspraak': return {
      prompt: `<div class="ask">Juist of onjuist?</div><div class="mid">${g.tekst}</div>`, resTekst: g.tekst,
      stappen: [keuze('Wat vind jij?', 'Denk aan heen- en terugreactie: gaan die door bij evenwicht?', 'altijd', ['Juist', 'Onjuist'], g.juist ? 0 : 1, [g.uitleg, g.uitleg], {uitleg: g.uitleg})],
    };
    case 'ligging': return {
      prompt: `<div class="ask">Waar ligt dit evenwicht?</div><div class="mid">${g.vgl}</div><div class="gegeven"><span>Bij een bepaalde temperatuur is K = ${fmt(g.K, 2)}</span></div>`, resTekst: `K = ${fmt(g.K, 2)} → evenwicht ligt ${g.antwoord}`,
      stappen: [keuze('Waar ligt het evenwicht?', 'Bij K ≫ 1 is er bij evenwicht veel meer product (rechts) dan beginstof.', 'altijd', ['Links', 'Rechts'], g.antwoord === 'links' ? 0 : 1,
        ['K is veel groter dan 1: er is bij evenwicht veel meer van de stoffen rechts. Het evenwicht ligt rechts.', 'K is veel kleiner dan 1: er is bij evenwicht veel meer van de stoffen links. Het evenwicht ligt links.'])],
    };
    case 'ks': {
      const z = g.z, terug = g.vorm === 'terug';
      const hint = g.vorm === 'zuiver' ? `Noem [${z.kat}] = x. Dan is [${z.an}] = ${z.b > 1 ? z.b + 'x' : 'x'}. Vul in: ${M.ksTekst(z)}.` : g.vorm === 'ion' ? `[${z.an}] ligt vast. Deel Ks door [${z.an}]${z.b > 1 ? '²' : ''}.` : `Bereken eerst [${z.an}] met de verhouding uit de vergelijking. Vul dan in: ${M.ksTekst(z)}.`;
      return {
        prompt: `<div class="ask">${g.vraag}</div><div class="mid">${g.vgl}</div>`, resTekst: `${g.vraag} → ${fmt(g.antwoord, 2)}`,
        stappen: [keuze('Wat is de evenwichtsvoorwaarde?', 'De vaste stof staat niet in de concentratiebreuk. De coëfficiënt wordt een macht.', 'full',
          [`${M.ksTekst(z)}`, `Ks = [${z.kat}]·[${z.an}] / [${z.f}]`, z.b > 1 ? `Ks = [${z.kat}]·[${z.an}]` : `Ks = [${z.kat}] + [${z.an}]`], 0,
          ['', 'Een vaste stof staat niet in de evenwichtsvoorwaarde (de concentratie telt als 1).', z.b > 1 ? 'De coëfficiënt 2 wordt een macht: [Cl⁻]².' : 'Concentraties vermenigvuldig je.']),
          getal(terug ? 'Bereken Ks' : `Bereken [${z.kat}]`, hint, 'altijd', g.antwoord, {eenheid: terug ? '' : 'mol L⁻¹', antwoord: `${terug ? 'Ks' : '[' + z.kat + ']'} = ${fmt(g.antwoord, 2)}${terug ? '' : ' mol L⁻¹'}`,
            fout: v => z.b > 1 && g.vorm === 'zuiver' && M.isGoed(v, Math.sqrt(z.Ks)) ? `Bij ${z.f} is [${z.an}] twee keer zo groot als [${z.kat}]. Dan geldt Ks = x·(2x)² = 4x³.` : z.b > 1 && g.vorm === 'terug' && M.isGoed(v, g.x * g.x * 2) ? 'Het getal 2 is een macht van [Cl⁻], en [Cl⁻] is zelf ook 2x.' : 'Schrijf eerst de evenwichtsvoorwaarde op en vul dan in.'})],
      };
    }
    case 'kv': return {
      prompt: `<div class="ask">${g.vraag}</div><div class="mid">${g.vgl}</div>`, resTekst: `${g.vraag} → ${fmt(g.antwoord, 2)}`,
      stappen: [getal(g.c2 ? 'Bereken Kv' : `Bereken [${g.d.x}] in ${g.d.naar}`, `Kv = [${g.d.x} in ${g.d.naar}] / [${g.d.x} in ${g.d.van}]. Rechts van de pijl komt boven de streep.`, 'altijd', g.antwoord,
        {eenheid: g.c2 ? '' : 'mol L⁻¹', antwoord: fmt(g.antwoord, 2), fout: v => M.isGoed(v, g.c2 ? g.c1 / g.c2 : g.c1 / g.Kv) ? 'Je hebt de breuk omgedraaid. De stof rechts van de pijl staat boven de streep.' : 'Gebruik Kv = [rechts] / [links].'})],
    };
    case 'voorwaarde': {
      const heeftVast = [...g.rx.links, ...g.rx.rechts].some(s => !M.telt(s));
      return {
        prompt: `<div class="ask">Stel de evenwichtsvoorwaarde op.</div><div class="mid">${g.vgl}</div>`, resTekst: `${g.vgl} → ${M.uitdrukkingTekst(g.goed)}`,
        stappen: [
          keuze('Welke stoffen tellen mee?', 'Kijk naar de toestand achter elke stof: (g), (aq), (s) of (l).', 'full', ['Alle stoffen uit de vergelijking', 'Alleen gassen (g) en opgeloste stoffen (aq)'], 1,
            [heeftVast ? 'Een vaste stof (s) of water als vloeistof (l) heeft geen concentratie die verandert. Die laat je weg.' : 'Hier zijn alle stoffen een gas of opgelost, maar in het algemeen laat je (s) en (l) weg.', '']),
          keuze('Wat komt boven de breukstreep?', 'Boven staat wat ontstaat bij de heenreactie.', 'medium', ['De stoffen rechts van de pijl', 'De stoffen links van de pijl'], 0, ['', 'Boven de streep staan de producten: de stoffen rechts van de pijl.']),
          stapVoorwaarde(g, 'altijd')],
      };
    }
    case 'krekenen': return {
      prompt: `<div class="ask">Bereken K.</div><div class="mid">${g.vgl}</div><div class="gegeven">${lijst(g.c)}</div>`, resTekst: `${g.vgl}: K = ${fmt(g.K, 3)}`,
      stappen: [stapVoorwaarde(g, 'full'),
        getal('Reken K uit', 'Vul de concentraties in de evenwichtsvoorwaarde in. Vergeet de machten niet.', 'altijd', g.K, {
          antwoord: `K = ${fmt(g.K, 3)}`,
          fout: v => { const a = M.afleiders(g.rx).find(a => M.isGoed(v, M.rekenK(a.u, g.c))); return a ? a.fout : `Kijk je berekening na. Schrijf eerst ${M.uitdrukkingTekst(g.goed)} op en vul dan in.`; }})],
    };
    case 'verschuiving': {
      const v = g.v, qi = {kleiner: 0, groter: 1, gelijk: 2, K: 3}[v.Q];
      const qhint = {conc: 'Staat de stof boven of onder de breukstreep? Een vaste stof staat er niet in.', volume: 'Alle concentraties veranderen. Tel de deeltjes (de machten) boven en onder de streep.', temp: 'Alleen de temperatuur verandert de waarde van K.', kat: 'Verandert dit een concentratie in Q?', edelgas: 'Verandert dit een concentratie in Q?'}[v.soort];
      const rfout = {conc: 'Kijk of Q groter of kleiner wordt dan K. Bij Q < K reageert er meer heen (naar rechts).', volume: v.Q === 'gelijk' ? 'Links en rechts staan evenveel deeltjes: Q verandert niet.' : 'Het evenwicht verschuift naar de kant met de minste gasdeeltjes (of bij verdunnen: de meeste opgeloste deeltjes).', temp: 'Verwarmen bevoordeelt de endotherme kant. Is de heenreactie exotherm, dan is dat de terugreactie (links).', kat: 'Een katalysator maakt heen en terug even veel sneller. Er verschuift niets.'}[v.soort];
      const regelFout = {plus: 'Komt er een stof bij aan één kant, dan verschuift het evenwicht naar de andere kant. Een vaste stof telt niet mee.', min: 'Haal je een stof weg, dan verschuift het evenwicht naar díe kant.', volume: v.Q === 'gelijk' ? 'Links en rechts staan evenveel gasdeeltjes: Q verandert niet.' : 'Kleiner volume: naar de kant met de minste gasdeeltjes. Groter volume: naar de kant met de meeste.', verdun: 'Verdunnen: naar de kant met de meeste opgeloste deeltjes.', temp: 'Hogere temperatuur: naar de endotherme kant. Lagere temperatuur: naar de exotherme kant.', kat: 'Een katalysator maakt heen en terug even veel sneller. Er verschuift niets.', edelgas: 'Een edelgas reageert niet mee en verandert geen concentraties. Er verschuift niets.'};
      const rf = v.regel ? regelFout[v.regel] : (v.soort === 'edelgas' ? regelFout.edelgas : rfout);
      return {
        prompt: `<div class="ask">${v.t}</div><div class="mid">${g.vgl}</div><div class="kind">het evenwicht was ingesteld</div>`, resTekst: `${g.vgl}: ${v.t} → ${RICHTING[v.antwoord]}`,
        stappen: [
          keuze('Wat gebeurt er direct na de verandering?', qhint, 'medium', ['Q wordt kleiner dan K', 'Q wordt groter dan K', 'Q blijft gelijk aan K', 'K verandert, Q nog niet'], qi,
            ['Q wordt dan kleiner dan K: alleen als er meer stof onder de streep komt.', 'Q wordt groter dan K: alleen als er meer stof boven de streep komt.', 'Dan verandert er niets. Kijk of de verandering een concentratie of K raakt.', 'Alleen de temperatuur verandert K.']),
          keuze('Welke kant verschuift het evenwicht op?', 'Bij Q < K reageert er netto meer heen: naar rechts. Bij Q > K naar links.', 'altijd', ['Naar rechts', 'Naar links', 'Geen verschuiving'], ['rechts', 'links', 'geen'].indexOf(v.antwoord), [rf, rf, rf])],
        naGoed: g.reactie ? () => { lab.verstoor(v); caption(g.vgl, `${v.t} Het evenwicht verschuift ${RICHTING[v.antwoord]}. Kijk naar de grafiek en naar Q.`); } : null,
      };
    }
    case 'tabel': {
      const [bf, , bc] = g.beginstof, [pf, , pc] = g.gegeven, tekst = Object.entries(g.begin).filter(([, n]) => n > 0).map(([f, n]) => `${komma(n)} mol ${f}`).join(' en ');
      const kMol = M.rekenK(g.u, g.ev);
      return {
        prompt: `<div class="ask">In een vat van ${komma(g.V, g.V < 1 ? 2 : 1)} L doe je ${tekst}. Bij evenwicht is er ${komma(g.ev[pf])} mol ${pf}. Bereken K.</div><div class="mid">${g.vgl}</div>`,
        resTekst: `${g.vgl}: K = ${fmt(g.K, 3)}`, tabel: g,
        stappen: [
          getal(`Hoeveel mol ${bf} is er omgezet?`, `Uit de coëfficiënten: voor ${pc} mol ${pf} is ${bc} mol ${bf} nodig.`, 'full', g.omgezet, {antwoord: `${fmt(g.omgezet, 3)} mol ${bf}`, fout: v => M.isGoed(v, g.ev[pf]) && bc !== pc ? 'Dat is de hoeveelheid product. Reken met de verhouding van de coëfficiënten.' : 'Gebruik de verhouding van de coëfficiënten in de reactievergelijking.'}),
          getal(`Hoeveel mol ${bf} is er bij evenwicht?`, 'Bij evenwicht = begin − omgezet.', 'medium', g.ev[bf], {antwoord: `${fmt(g.ev[bf], 3)} mol ${bf}`, fout: () => 'Trek de omgezette hoeveelheid af van de beginhoeveelheid.'}),
          getal('Reken K uit', 'Maak eerst de hele tabel af. Deel elke hoeveelheid door het volume: zo krijg je de concentraties.', 'altijd', g.K, {antwoord: `K = ${fmt(g.K, 3)}`,
            fout: v => M.isGoed(v, kMol) ? `Je rekende met mol in plaats van mol/L. Deel eerst door het volume (${komma(g.V, 2)} L).` : `Vul de concentraties bij evenwicht in: ${M.uitdrukkingTekst(g.u)}.`})],
      };
    }
    case 'q': return {
      prompt: `<div class="ask">Is dit mengsel in evenwicht? K = ${fmt(g.Kgeg, 2)}.</div><div class="mid">${g.vgl}</div><div class="gegeven">${lijst(g.c)}</div>`, resTekst: `Q = ${fmt(g.Q, 3)}, K = ${fmt(g.Kgeg, 2)} → ${RICHTING[g.antwoord]}`,
      stappen: [getal('Reken Q uit', 'Q heeft dezelfde vorm als de evenwichtsvoorwaarde, maar met de concentraties van nu.', 'medium', g.Q, {antwoord: `Q = ${fmt(g.Q, 3)}`, fout: v => { const a = M.afleiders(g.rx).find(a => M.isGoed(v, M.rekenK(a.u, g.c))); return a ? a.fout : 'Vul de gegeven concentraties in.'; }}),
        keuze('Welke kant reageert het mengsel netto op?', 'Vergelijk Q met K.', 'altijd', ['Naar rechts', 'Naar links', 'Het is in evenwicht'], g.antwoord === 'rechts' ? 0 : 1,
          [`Q = ${fmt(g.Q, 2)} is groter dan K: er reageert netto terug.`, `Q = ${fmt(g.Q, 2)} is kleiner dan K: er reageert netto heen.`, 'Q en K verschillen duidelijk. Dan is het geen evenwicht.'])],
    };
    case 'dg': {
      if (g.richtingVraag === 'dG') return {
        prompt: `<div class="ask">Bereken ΔG° in kJ/mol.</div><div class="mid">K = ${fmt(g.K, 2)} bij T = ${g.T} K</div>`, resTekst: `K = ${fmt(g.K, 2)} → ΔG° = ${fmt(g.dG, 3)} kJ/mol`,
        stappen: [getal('ΔG° in kJ/mol', 'ΔG° = −R·T·ln K, met R = 8,314 J mol⁻¹ K⁻¹. Deel door 1000 voor kJ.', 'altijd', g.dG, {eenheid: 'kJ/mol', antwoord: `ΔG° = ${fmt(g.dG, 3)} kJ/mol`,
          fout: v => M.isGoed(v, -g.dG) ? 'Let op het minteken: ΔG° = −RT·ln K.' : M.isGoed(v, g.dG * 1000) ? 'Je antwoord staat in J/mol. Deel door 1000.' : M.isGoed(v, g.dG / 2.302585) || M.isGoed(v, -g.dG / 2.302585) ? 'Gebruik ln (natuurlijke logaritme), niet log.' : 'Gebruik ΔG° = −R·T·ln K.'})],
      };
      return {
        prompt: `<div class="ask">Bereken K.</div><div class="mid">ΔG° = ${g.dG} kJ/mol bij T = ${g.T} K</div>`, resTekst: `ΔG° = ${g.dG} kJ/mol → K = ${fmt(g.K, 3)}`,
        stappen: [getal('K', 'K = e^(−ΔG°/(R·T)). Reken ΔG° eerst om naar J/mol.', 'altijd', g.K, {antwoord: `K = ${fmt(g.K, 3)}`,
          fout: v => M.isGoed(v, 1 / g.K) ? 'Let op het minteken: K = e^(−ΔG°/RT).' : 'Reken ΔG° om naar J/mol (× 1000) en gebruik K = e^(−ΔG°/RT).'})],
      };
    }
    case 'vanthoff': return {
      prompt: `<div class="ask">Bereken K bij ${g.T2} K.</div><div class="mid">K = ${fmt(g.K1, 2)} bij ${g.T1} K · ΔH° = ${g.dH} kJ/mol</div>`, resTekst: `K(${g.T2} K) = ${fmt(g.K2, 3)}`,
      stappen: [keuze('Wordt K groter of kleiner?', 'Bij een exotherme reactie (ΔH° < 0) wordt K kleiner als de temperatuur stijgt.', 'medium', ['Groter', 'Kleiner'], g.dH > 0 ? 0 : 1,
        ['ΔH° is negatief: de heenreactie is exotherm. Verwarmen maakt K dan kleiner.', 'ΔH° is positief: de heenreactie is endotherm. Verwarmen maakt K dan groter.']),
        getal(`K bij ${g.T2} K`, "ln(K₂/K₁) = −ΔH°/R · (1/T₂ − 1/T₁). Reken ΔH° om naar J/mol.", 'altijd', g.K2, {marge: 0.10, antwoord: `K = ${fmt(g.K2, 3)}`,
          fout: v => { const fout = g.K1 * Math.exp(g.dH * 1000 / M.R * (1 / g.T2 - 1 / g.T1)); return M.isGoed(v, fout, 0.03) ? 'Let op het minteken in de formule.' : 'Gebruik ln(K₂/K₁) = −ΔH°/R · (1/T₂ − 1/T₁), met ΔH° in J/mol en T in kelvin.'; }})],
    };
  }
}
function supportDots() { const i = SUPPORT.indexOf(R.support); return `<span class="sup" title="Hoeveel hulp je krijgt">${[0, 1, 2].map(k => `<i class="${k <= 2 - i ? 'on' : ''}"></i>`).join('')} ${SUP_LABEL[R.support]}</span>`; }
function hint(tekst) {
  if (!tekst || R.support === 'none') return '';
  if (R.support === 'medium') return `<div><button class="link hintbtn" type="button" data-hint>Hint</button><p class="hand" hidden>${tekst}</p></div>`;
  return `<p class="hand">${tekst}</p>`;
}
function tabelHTML(g, klaar) {
  const f = [...g.rx.links, ...g.rx.rechts].map(s => s[0]);
  const coef = Object.fromEntries([...g.rx.links.map(([s, , c]) => [s, -c]), ...g.rx.rechts.map(([s, , c]) => [s, c])]);
  const om = s => (coef[s] > 0 ? '+' : '−') + komma(Math.abs(coef[s]) * g.x);
  return `<table class="boe"><thead><tr><th></th>${f.map(s => `<th>${s}</th>`).join('')}</tr></thead><tbody>
    <tr><th>begin (mol)</th>${f.map(s => `<td>${g.begin[s] ? komma(g.begin[s]) : '0'}</td>`).join('')}</tr>
    <tr><th>omgezet (mol)</th>${f.map(s => `<td>${klaar ? om(s) : '?'}</td>`).join('')}</tr>
    <tr><th>evenwicht (mol)</th>${f.map(s => `<td>${klaar || s === g.gegeven[0] ? komma(g.ev[s]) : '?'}</td>`).join('')}</tr></tbody></table>`;
}
function renderVraag() {
  const L = LEVELS.find(l => l.id === R.level), g = Q.g;
  const klaar = Q.stap >= Q.stappen.length;
  let html = `<div class="qhead"><span>${L.id}. ${L.title} · vraag ${R.i + 1} van ${ROUND_LEN}</span><span class="tag">${g.label}</span>${supportDots()}<span class="grow"></span><button type="button" class="link" id="stop">Stoppen</button></div>
    <div class="prompt">${Q.prompt}${Q.tabel ? tabelHTML(Q.tabel, klaar) : ''}</div>`;
  Q.stappen.forEach((s, i) => {
    if (i > Q.stap) return;
    const af = i < Q.stap, nr = i + 1;
    html += `<section class="card step ${af ? 'done' : ''}"><h3><span class="num">${nr}</span>${s.titel}</h3>${af ? '' : hint(s.hint)}`;
    if (s.soort === 'keuze') html += `<div class="choices">${s.opties.map((o, k) => `<button type="button" class="choice ${af && k === s.goed ? 'ok' : ''} ${(s.fouteKeuzes || []).includes(k) ? 'no' : ''}" data-s="${i}" data-k="${k}" ${af || (s.fouteKeuzes || []).includes(k) ? 'disabled' : ''}>${o}</button>`).join('')}</div>`;
    else html += `<form class="inrow" data-f="${i}"><label class="small" for="in${i}" style="width:100%">${s.eenheid ? `Antwoord (${s.eenheid})` : 'Antwoord'}</label><input id="in${i}" inputmode="decimal" autocomplete="off" ${af ? `disabled value="${esc(s.ingevuld || '')}"` : ''}><button class="btn" ${af ? 'disabled' : ''}>Controleer</button></form>`;
    html += `<div class="fb ${af ? (s.toonFout ? 'bad' : 'good') : ''}" id="fb${i}" aria-live="polite">${af ? (s.toonFout ? `<b>Het goede antwoord:</b> ${s.antwoord || fmt(s.juist, 3)}. Kijk hoe je daarop komt en ga verder.` : `<b>Goed!</b> ${s.goedTekst || ''}`) : ''}</div>`;
    if (i === Q.stappen.length - 1) html += `<div id="nextwrap"></div>`;
    html += `</section>`;
  });
  $('#left').innerHTML = html;
  $('#stop').onclick = () => { R = null; Q = null; lab.toonGetallen = true; render(); qk(); };
  $('#left').querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); R.hints++; });
  $('#left').querySelectorAll('.choice:not(:disabled)').forEach(b => b.onclick = () => {
    const i = +b.dataset.s, k = +b.dataset.k, s = Q.stappen[i];
    if (k === s.goed) { s.goedTekst = s.uitleg || ''; stapGoed(i); }
    else { Q.fout = true; (s.fouteKeuzes ||= []).push(k); b.classList.add('no'); b.disabled = true; const fb = $('#fb' + i); fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fouten[k] || 'Kies een ander antwoord.'}`; }
  });
  $('#left').querySelectorAll('form[data-f]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const i = +f.dataset.f, s = Q.stappen[i], inp = $('#in' + i), fb = $('#fb' + i), v = M.leesGetal(inp.value);
    if (!Number.isFinite(v)) { fb.className = 'fb hint'; fb.textContent = 'Vul een getal in. Je mag ook 1,7e-5 of 1,7 × 10^-5 typen.'; return; }
    if (!M.antwoordGoed(v, s.juist, s.marge)) {
      Q.fout = true; s.pogingen = (s.pogingen || 0) + 1;
      // na 3 fouten het goede antwoord laten zien, zoals in de referentielabs (analyse/app.js)
      if (s.pogingen >= 3) { s.toonFout = true; s.ingevuld = inp.value; stapGoed(i); return; }
      fb.className = 'fb bad'; fb.innerHTML = `<b>Niet goed.</b> ${s.fout ? s.fout(v) : ''} ${s.pogingen === 2 ? 'Nog één poging; daarna zie je het goede antwoord.' : 'Probeer het nog eens.'}`; return;
    }
    s.ingevuld = inp.value; s.goedTekst = s.antwoord || ''; stapGoed(i);
  }));
  if (!klaar) { const eerste = $('#left').querySelector(`[data-s="${Q.stap}"]:not(:disabled)`) || $(`#in${Q.stap}`); if (Q.focus) eerste?.focus(); }
  if (klaar) eindVraag();
}
function stapGoed(i) {
  Q.stap = i + 1; Q.focus = true;
  if (Q.stap >= Q.stappen.length) { const schoon = !Q.fout; R.res.push({ok: schoon, t: Q.resTekst}); schoon ? R.goed++ : R.fout++; Q.melding = adapt(schoon); Q.naGoed?.(); if (Q.g.soort !== 'verschuiving') { lab.toonGetallen = true; } }
  renderVraag();
}
function eindVraag() {
  const laatste = R.i === ROUND_LEN - 1;
  $('#nextwrap').innerHTML = `${Q.melding || ''}<div class="actions" style="margin-top:10px"><button class="btn" id="verder">${laatste ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button></div>`;
  $('#verder').onclick = () => { R.i++; if (R.i >= ROUND_LEN) { R.klaar = true; Q = null; bewaarRonde(); lab.toonGetallen = true; render(); } else nieuweVraag(); };
  $('#verder').focus();
  $('#score').textContent = `${R.goed} van ${R.i + 1} foutloos`;
}
function adapt(schoon) {
  const i = SUPPORT.indexOf(R.support);
  if (schoon) { R.streak++; const nodig = R.support === 'full' ? 2 : 3; if (i < 2 && R.streak >= nodig) { R.support = SUPPORT[i + 1]; R.streak = 0; return `<div class="fb good">Goed bezig! Bij de volgende vraag krijg je minder hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  else { R.streak = 0; if (i > 0) { R.support = SUPPORT[i - 1]; return `<div class="fb info">Bij de volgende vraag krijg je weer meer hulp: <b>${SUP_LABEL[R.support]}</b>.</div>`; } }
  return '';
}
function bewaarRonde() { const p = PROG[R.level] || {}; p.best = Math.max(p.best || 0, R.goed); if (R.goed >= MASTER) p.mastered = true; PROG[R.level] = p; bewaar('voortgang', PROG); }
function renderResultaat() {
  $('#score').textContent = '';
  $('#left').innerHTML = `<section class="card"><h2>Resultaat</h2>
    <div class="sumgrid"><div><b>${R.goed}</b>goed</div><div><b>${R.fout}</b>met een fout</div><div><b>${R.hints}</b>hints</div></div>
    ${R.goed >= MASTER ? `<div class="fb good"><b>Onderdeel beheerst.</b> Ga verder met het volgende onderdeel.</div>` : `<div class="fb bad"><b>Nog niet gehaald:</b> je hebt ${MASTER} van de ${ROUND_LEN} vragen foutloos nodig. Oefen dit onderdeel nog een keer.</div>`}
    <ul class="reslist">${R.res.map(r => `<li><span class="mk ${r.ok ? 'ok' : 'no'}">${r.ok ? '✓' : '✗'}</span>${esc(r.t)}</li>`).join('')}</ul>
    <div class="actions"><button class="btn" id="terug">Naar het leerpad</button></div></section>`;
  $('#terug').onclick = () => { R = null; render(); };
}

/* ---------- start ---------- */
kies('no2', {van: 'links'});
zetNiveau(NIV);
{ const h = UitlegHulp.hervat(); zetTab(h ? 'uitleg' : TAB); if (h) gaNaarStap(h); }
