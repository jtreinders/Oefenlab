/* Kringlopen en omslagpunten: model en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/kringlopen/model.js';
import { LEVELS } from '../../site/biologie/kringlopen/vragen.js';
import { STIKSTOF } from '../../site/biologie/kringlopen/stikstof.js';
import { KOOLSTOF } from '../../site/biologie/kringlopen/koolstof.js';
import { controleerLab } from './biologie-lab.mjs';

test('koolstof: er verdwijnt niets', () => {
  assert.ok(Math.abs(M.DEEL.lucht + M.DEEL.zee + M.DEEL.land - 1) < 1e-9);
  const q = M.verschuif(10, 50); assert.ok(Math.abs(q.lucht + q.zee + q.land + q.fossiel - (898 + 37900 + 2150 + 905)) < 1e-6); assert.equal(q.lucht, 1148);
});
test('akker: aanvoer is gelijk aan opname, verlies en rest', () => {
  for (const gift of [0, 150, 400]) for (const nat of [true, false]) for (const klaver of [true, false]) { const q = M.akker({ gift, nat, klaver }); assert.ok(Math.abs(q.aan - q.gewas - q.lucht - q.uit - q.bodem) < 1e-9); assert.ok(q.bodem >= 0); }
  const deel = g => { const q = M.akker({ gift: g }); return q.gewas / q.aan; }; assert.ok(deel(400) < deel(100)); assert.ok(M.akker({ gift: 200, nat: true }).lucht > 2 * M.akker({ gift: 200 }).lucht);
});
test('meer: twee omslagpunten en hysterese', () => {
  const { T1, T2 } = M.OMSLAG; assert.ok(T1 > T2 + .1); assert.equal(M.evenwichten((T1 + T2) / 2).length, 3); assert.equal(M.evenwichten(T2 - .03).length, 1); assert.equal(M.evenwichten(T1 + .03).length, 1);
  const loop = (x, a) => { for (let i = 0; i < 8000; i++) x = M.stapMeer(x, a); return x; }; let x = loop(.1, .3); assert.ok(x < .5); x = loop(x, T1 + .03); assert.ok(x > .8); x = loop(x, .3); assert.ok(x > .8, 'blijft troebel'); x = loop(x, T2 - .03); assert.ok(x < .5, 'wordt weer helder');
});
test('heide: minder stikstof helpt pas na plaggen', () => {
  const eind = o => M.heide(o).at(-1).gras; assert.ok(eind({ n: 8 }) < .1); assert.ok(eind({ n: 22 }) > .9); assert.ok(eind({ n: 22, n2: 8, van: 20 }) > .5); assert.ok(eind({ n: 22, n2: 8, van: 20, plag: 20 }) < .1); assert.ok(Math.abs(M.molNaarKg(1365) - 19.1) < .1);
});
test('koraal, Amazone, vis en successie', () => {
  assert.ok(M.koraal(1, 3).every(q => q.algen > .9)); assert.ok(M.koraal(1, 6).some(q => q.algen < .6) && M.koraal(1, 6).at(-1).algen > .9); assert.ok(M.koraal(2, 8).at(-1).leeft < .5);
  assert.ok(M.amazone(0).soort.every(s => s === 'bos')); assert.equal(M.amazone(2).soort.filter(s => s === 'savanne').length, 3);
  assert.ok(M.vis(.12).at(-1).N > .5); assert.ok(M.vis(.16).at(-1).N < .05); assert.ok(M.successie(100).bos > .9 && M.successie(100, true).bos === 0);
});
test('elk proces heeft oplopende stappen binnen de duur', () => {
  for (const [id, p] of Object.entries({ ...STIKSTOF, ...KOOLSTOF })) { assert.ok(p.s.length >= 4, id); p.s.forEach(([t, z], i) => { assert.ok(i === 0 ? t === 0 : t > p.s[i - 1][0], id); assert.ok(t < p.l - 1.5, id); assert.ok(z.length < 105, `${id}: zin te lang`); }); }
});
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));

/* Beweging: tekent elk proces 40 keer per seconde met een nepcanvas en zoekt bollen die verspringen. */
export function beweging(P, dt = .025) {
  const sprongen = []; let B = [], G = [1];
  const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'createLinearGradient' ? () => ({ addColorStop() {} }) : k === 'measureText' ? () => ({ width: 40 }) : () => {}, set: (o, k, v) => { o[k] = v; return true; } }); ctx.globalAlpha = 1;
  const g = { ctx, K: { ink: '#000', rood: '#b00', blauw: '#00b', vak: '#080', line: '#ccc', soft: '#555', paars: '#60b', oranje: '#c40' }, W: 460, H: 330, t: 0, tekst() {}, lijn() {}, pijl() {}, vak(x, y, w, h, r) { assert.ok(r >= 0 && [x, y, w, h].every(Number.isFinite), `vak ${[x, y, w, h, r]}`); }, bol: (x, y, r, kl) => B.push([x, y, r, kl, ctx.globalAlpha]) };
  for (const [id, p] of Object.entries(P)) { let oud = null; for (let t = 0; t < p.l; t += dt) { B = []; ctx.globalAlpha = 1; g.t = t; p.teken(g, t, {}); assert.ok(B.flat().every(v => typeof v !== 'number' || Number.isFinite(v)), `${id} ${t}`); if (oud && oud.length === B.length) B.forEach((b, i) => { const o = oud[i], d = Math.hypot(b[0] - o[0], b[1] - o[1]); if (d > 24 && b[2] === o[2] && b[3] === o[3] && b[4] > .25 && o[4] > .25 && o[0] > 0 && o[0] < 460 && o[1] > 0 && o[1] < 330 && b[0] > 0 && b[0] < 460 && b[1] > 0 && b[1] < 330) sprongen.push(`${id} t=${t.toFixed(2)} ${Math.round(d)}px`); }); oud = B; } }
  return sprongen;
}
test('in elk proces verspringt niets tijdens de beweging', () => {
  /* kalk en afbraak: rondlopende stroom, daar begint een deeltje buiten beeld of onzichtbaar opnieuw */
  const { kalk, afbraak, ...rest } = KOOLSTOF; assert.deepEqual(beweging({ ...STIKSTOF, ...rest }), []);
});

test('elk beeld is over de hele looptijd te tekenen', async () => {
  globalThis.window = { matchMedia: () => ({ matches: false }) }; globalThis.Image = class { set src(v) { this.naturalWidth = 100; this.onload?.(); } };
  const { SCENES } = await import('../../site/biologie/kringlopen/beeld.js'), { PROCES } = await import('../../site/biologie/processen.js'), I = await import('../../site/biologie/kringlopen/inhoud.js');
  const stapel = [], goed = (...v) => assert.ok(v.flat(9).every(Number.isFinite), `geen getal: ${v}`), ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'createLinearGradient' ? () => ({ addColorStop() {} }) : k === 'roundRect' ? (x, y, w, h, r) => { goed(x, y, w, h, r); assert.ok(r >= 0); } : k === 'ellipse' || k === 'arc' ? (...a) => { goed(a); assert.ok(a[2] >= 0); } : k === 'save' ? () => stapel.push(o.globalAlpha) : k === 'restore' ? () => { o.globalAlpha = stapel.pop(); } : () => {}, set: (o, k, v) => { o[k] = v; return true; } }); ctx.globalAlpha = 1;
  const g = { ctx, K: { ink: '#000', rood: '#b00', blauw: '#00b', vak: '#080', line: '#ccc', soft: '#555', paars: '#60b', oranje: '#c40' }, W: 460, H: 430, t: 0, RM: false, tekst: (t, x, y) => { goed(x, y); assert.ok(!/NaN|undefined/.test(t), t); }, lijn: p => goed(p), pijl: (...a) => goed(a.slice(0, 4)), vak: (x, y, w, h, r) => { goed(x, y, w, h, r); assert.ok(r >= 0); }, bol: (x, y, r) => goed(x, y, r), meng: (a, b, f) => a + (b - a) * f, fase: () => 1, kader: (w, h, f) => f(), assen: (b, o) => ({ X: v => b.x + (v - o.xmin) / (o.xmax - o.xmin) * b.w, Y: v => b.y + b.h - (v - o.ymin) / (o.ymax - o.ymin) * b.h }) };
  const alle = [...Object.keys(PROCES).map(id => ({ type: 'proces', id })), ...I.SITUATIES.map(s => s.beeld({ ...I.STAND })), ...I.REEKSEN.flatMap(r => r.stappen.map(s => s.sc)), ...LEVELS.flatMap(l => l.vragen).filter(v => typeof v === 'object').flatMap(v => Object.values(v).filter(x => x?.type))];
  for (const S of alle) { if (S.type === 'foto') continue; assert.ok(SCENES[S.type], S.type); g.S = { ...S }; for (let t = 0; t < 30; t += .13) { g.t = t; SCENES[S.type](g, g.S); assert.equal(ctx.globalAlpha, 1, `${S.type} ${S.id}`); } }
});
