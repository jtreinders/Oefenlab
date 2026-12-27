/* Hormonen en regelkringen: modellen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/hormonen/model.js';
import { LEVELS } from '../../site/biologie/hormonen/vragen.js';
import '../../site/biologie/hormonen/stress.js';
import '../../site/biologie/hormonen/signalen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

const top = o => Math.max(...M.glucose(o).map(p => p.G)), laag = o => Math.min(...M.glucose(o).map(p => p.G));
test('glucose: gezond blijft binnen de band, diabetes niet', () => {
  assert.ok(top({}) < 8 && laag({ sport: true }) > 4); assert.ok(Math.abs(M.glucose({}).at(-1).G - 5) < .3);
  assert.ok(top({ wie: 'type1' }) > 12 && top({ wie: 'type2' }) > 8 && top({ wie: 'type2' }) < top({ wie: 'type1' }));
  assert.ok(top({ wie: 'type1', spuit: 1 }) < 10 && laag({ wie: 'type1', spuit: 1 }) > 4); assert.ok(laag({ wie: 'type1', spuit: 3, maaltijd: .5 }) < 3.9);
});
test('hormoonketen reageert zoals de uitleg zegt', () => {
  const e = M.eind; assert.ok(Math.abs(e('geen').e - 1) < .01);
  assert.ok(e('klier').st > 1.3 && e('klier').e < .8); assert.ok(e('hypofyse').st < .8 && e('hypofyse').e < .8); assert.ok(e('tablet').st < .5 && e('tablet').e > 1.3); assert.ok(e('kou').e > 1.15);
});
test('oxytocine en bot', () => { const o = M.oxytocine(); assert.ok(o.at(-1).x < 2 && Math.max(...o.map(p => p.x)) > 8); assert.equal(Math.round(M.bot({}).at(-1).m), 100); assert.ok(M.bot({ oestrogeen: false }).at(-1).m < 80); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));

/* ---------- processen in de blokken ---------- */
test('elk proces heeft stappen die in de tijd passen en een bestaande orgaantekening', async () => {
  const { PROCES, ORGANEN, stappen } = await import('../../site/biologie/processen.js');
  for (const [id, p] of Object.entries(PROCES)) for (const r of [1, -1]) {
    const s = stappen(id, { r }); assert.equal(s[0][0], 0, id); assert.ok(!p.org || ORGANEN[p.org], `${id}: orgaan`);
    s.forEach(([t, zin], i) => { assert.ok(t < p.l - 1 && (!i || t > s[i - 1][0]), `${id}: tijd`); assert.ok(zin.length <= 110 && zin.endsWith('.'), `${id}: ${zin}`); });
  }
});

test('stress: adrenaline eerst, cortisol later en geremd', () => {
  const top = (o, k) => M.stress(o).reduce((a, b) => b[k] > a[k] ? b : a);
  for (const duur of ['kort', 'lang']) { const o = { duur }; assert.ok(top(o, 'a').t < top(o, 'acth').t && top(o, 'acth').t < top(o, 'cort').t, duur); assert.ok(top({ duur, rem: false }, 'cort').cort > top(o, 'cort').cort); }
  assert.ok(top({ duur: 'lang', rem: false }, 'cort').cort > 2 * top({ duur: 'lang' }, 'cort').cort); const p = M.stress(); assert.deepEqual([p[0].a, p[0].cort, p.length], [1, 1, 241]); assert.ok(Math.abs(p.at(-1).a - 1) < .01 && Math.abs(p.at(-1).cort - 1) < .05);
});

test('cyclus: oestradiol, dan LH, dan progesteron; en de terugkoppeling slaat één keer om', () => {
  const top = (s, k) => M.cyclus(s).reduce((a, b) => b[k] > a[k] ? b : a), q = M.cyclus(); assert.equal(q.length, 281);
  assert.ok(top('gewoon', 'o').d < top('gewoon', 'lh').d && top('gewoon', 'lh').d < top('gewoon', 'p').d); assert.ok(Math.abs(top('gewoon', 'lh').d - 14) < .3);
  assert.ok(top('geenpiek', 'lh').lh < 1 && top('geenpiek', 'p').p < .2); assert.ok(top('pil', 'lh').lh < 1 && top('pil', 'o').o < 1); assert.ok(M.cyclus('zwanger').at(-1).p > 4 && q.at(-1).p < .8 && q.at(-1).fsh > q[220].fsh);
  assert.deepEqual([2, 10, 13, 21, 28].map(d => M.terug('gewoon', d)), ['zwak', 'min', 'plus', 'min', 'zwak']); assert.equal(M.terug('pil', 13), 'min'); assert.notEqual(M.terug('geenpiek', 13), 'plus');
  for (const s of Object.keys(M.CYCLUS)) M.cyclus(s).forEach((p, i, L) => { for (const k of ['fsh', 'lh', 'o', 'p']) { assert.ok(p[k] >= 0 && p[k] < 6, `${s} ${k}`); if (i) assert.ok(Math.abs(p[k] - L[i - 1][k]) < .8, `${s} ${k} sprong op dag ${p.d}`); } });
});

test('glucosetest: de drie situaties van Eva vallen aan de goede kant van de grens', () => {
  const u = o => { const r = M.tolerantie(o); return [r[0].G, r[120].G, Math.max(...r.map(p => p.I))]; }, [v, z, g] = ['voor', 'zwanger', 'gdm'].map(wie => u({ wie }));
  assert.deepEqual(M.GRENS, { nuchter: 7, twee: 7.8 }); for (const [q, hoog] of [[v, false], [z, false], [g, true]]) assert.equal(M.oordeel(q[0], q[1]).gdm, hoog);
  assert.ok(g[0] < 7 && g[1] > 8.5, 'alleen de tweede waarde is te hoog, ook volgens de WHO'); assert.ok(z[1] < 7.4 && z[0] < 5.1 && v[0] < 5.1); assert.ok(z[2] > g[2] && g[2] > v[2], 'insuline: zwanger het meest, dan zwangerschapsdiabetes');
  for (const p of M.tolerantie({ gevoelig: .2, maak: .5 })) assert.ok(p.G < 20 && p.I >= 0); assert.ok(u({ gevoelig: .5, maak: .5 })[1] > u({ gevoelig: .5, maak: 4 })[1]);
  assert.deepEqual([M.oordeel(6.9, 7.7).gdm, M.oordeel(7, 5).gdm, M.oordeel(5, 7.8).gdm, M.oordeel(6.96, 5).gdm], [false, true, true, true]);
});
test('glucosetest: het goede antwoord bij een uitslag klopt met het model', () => {
  const f = LEVELS.find(l => l.id === 10).vragen.filter(v => typeof v === 'function').find(v => v().gen === 'zw-uitslag'), gezien = new Set();
  for (let i = 0; i < 300; i++) { const q = f(), [a, b] = q.naScene.punten, o = M.oordeel(a, b); assert.equal(q.steps[1].goedTekst.startsWith('Ja'), o.gdm); assert.equal(q.steps[0].goedTekst, o.nuchter ? 'allebei' : o.twee ? 'alleen de waarde na 2 uur' : 'geen van beide'); assert.ok(o.gdm ? b >= 8.5 : a < 5.1 && b < 8.5, 'zelfde oordeel met de WHO-grenzen'); gezien.add(q.steps[0].goedTekst); }
  assert.equal(gezien.size, 3);
});
test('placenta en alle beelden: niets verspringt en alles is te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/hormonen/beeld.js'), I = await import('../../site/biologie/hormonen/inhoud.js'), { PROCES } = await import('../../site/biologie/processen.js'), { rumoerBeeld } = await import('../../site/biologie/hormonen/zwangerschap.js');
  assert.deepEqual(beweging({ zwPlacenta: PROCES.zwPlacenta }), []); assert.ok(tekenAlles({ SCENES, LEVELS, ...I }) > 60); for (let t = 0; t <= 1; t += .01) assert.ok(!/NaN|undefined/.test(JSON.stringify(rumoerBeeld(t))));
});
