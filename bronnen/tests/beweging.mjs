/* Bewegingstest voor de biologielabs: tekent op een nepcanvas.
     beweging(P)              lijst met deeltjes die verspringen in de processen P
     tekenAlles({SCENES, …})  tekent elk beeld van een lab 30 seconden lang; vindt vastlopers en NaN */
import assert from 'node:assert/strict';
const KLEUR = { ink: '#000', rood: '#b00', blauw: '#00b', vak: '#080', line: '#ccc', soft: '#555', paars: '#60b', oranje: '#c40', wash: '#eee', geel: '#ca0', groen: '#080', grijs: '#999' };
/** Voor modules die bij het laden een browser verwachten. */
export function nepBrowser() { globalThis.window ??= { matchMedia: () => ({ matches: false }) }; globalThis.Image = class { set src(v) { this.naturalWidth = this.naturalHeight = 100; this.onload?.(); } }; }
function nep(melding) {
  const stapel = [], goed = (...v) => assert.ok(v.flat(9).every(Number.isFinite), `geen getal: ${v} ${melding()}`), straal = r => assert.ok([r].flat().every(q => q >= 0), `negatieve straal ${r} ${melding()}`);
  const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : /^create.*Gradient$/.test(k) ? () => ({ addColorStop() {} }) : k === 'measureText' ? () => ({ width: 40 }) : k === 'roundRect' ? (x, y, w, h, r) => { goed(x, y, w, h, r); straal(r); } : k === 'ellipse' || k === 'arc' ? (...a) => { goed(a.slice(0, 5)); straal(a[2]); } : k === 'save' ? () => stapel.push(o.globalAlpha) : k === 'restore' ? () => { o.globalAlpha = stapel.pop(); } : () => {}, set: (o, k, v) => { o[k] = v; return true; } }); ctx.globalAlpha = 1;
  const g = { ctx, K: KLEUR, W: 460, H: 430, t: 0, RM: false, kaal: String, fmt: String, bollen: [], tekst: (t, x, y) => { goed(x, y); assert.ok(!/NaN|undefined/.test(t), `${t} ${melding()}`); }, lijn: p => goed(p), pijl: (...a) => goed(a.slice(0, 4)), vak: (x, y, w, h, r) => { goed(x, y, w, h, r); straal(r); }, bol: (x, y, r, kl) => { goed(x, y, r); g.bollen.push([x, y, r, kl, ctx.globalAlpha]); }, meng: (a, b, f) => a + (b - a) * f, fase: (a, b) => Math.max(0, Math.min(1, (g.t - a) / (b - a))), kader: (w, h, f) => f(), assen: (b, o) => ({ X: v => b.x + (v - o.xmin) / (o.xmax - o.xmin) * b.w, Y: v => b.y + b.h - (v - o.ymin) / (o.ymax - o.ymin) * b.h }) };
  return g;
}
export function beweging(P, { dt = .025, grens = 24, o = {} } = {}) {
  const uit = []; let nu = ''; const g = nep(() => nu);
  for (const [id, p] of Object.entries(P)) { let oud = null; for (let t = 0; t < p.l; t += dt) {
    nu = `${id} ${t.toFixed(2)}`; g.bollen = []; g.t = t; p.teken(g, t, o); assert.equal(g.ctx.globalAlpha, 1, nu); const B = g.bollen;
    if (oud?.length === B.length) B.forEach((b, i) => { const a = oud[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), in_ = q => q[4] > .25 && q[0] > 0 && q[0] < 460 && q[1] > 0 && q[1] < 330; if (d > grens && b[2] === a[2] && b[3] === a[3] && in_(a) && in_(b) && !oud.some(q => q[2] === b[2] && q[3] === b[3] && Math.hypot(b[0] - q[0], b[1] - q[1]) <= grens / 2)) uit.push(`${nu} ${Math.round(d)}px`); }); oud = B;
  } }
  return uit;
}
export function tekenAlles({ SCENES, LEVELS, SITUATIES, REEKSEN, STAND, PROCES = {} }) {
  let nu = ''; const g = nep(() => nu), vragen = LEVELS.flatMap(l => l.vragen).filter(v => typeof v === 'object');
  const alle = [...Object.keys(PROCES).map(id => ({ type: 'proces', id })), ...SITUATIES.map(s => s.beeld({ ...STAND })), ...REEKSEN.flatMap(r => r.stappen.map(s => s.sc)), ...vragen.flatMap(v => Object.values(v).filter(x => x?.type))]; let n = 0;
  for (const S of alle) { if (S.type === 'foto') continue; assert.ok(SCENES[S.type], S.type); g.S = { ...S }; n++; for (let t = 0; t < 30; t += .13) { nu = `${S.type} ${S.id || ''} ${t.toFixed(2)}`; g.t = t; SCENES[S.type](g, g.S); assert.equal(g.ctx.globalAlpha, 1, nu); } }
  return n;
}
