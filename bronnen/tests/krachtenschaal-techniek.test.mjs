// Krachtenschaal (#1723): pijllengte evenredig met de kracht, lijntje van 1, 2 of 5 × 10^n, en bij Oefenen geen lengte die het antwoord verraadt.
import test from 'node:test';
import assert from 'node:assert/strict';
import {krachtenschaal, toonSchaal} from '../../site/techniek/scheepvaarttechnieklab/tekenen.js';
import {kiesSchaal} from '../../site/techniek/bouwtechnieklab/beeld.js';
import {draw} from '../../site/techniek/autotechnieklab/beeld.js';
import {drawing, toonSchaal as toonFiets} from '../../site/techniek/fietstechnieklab/tekenen.js';
import {draw as kraan} from '../../site/techniek/hijstechnieklab/drawing.js';
import {crane} from '../../site/techniek/hijstechnieklab/model.js';

const rond = v => assert.match(v.toExponential(), /^[125]e/);
test('schip en vliegtuig: evenredig, past in de ruimte, verborgen bij Oefenen', () => {
  for (let F = .07; F < 1e5; F *= 1.37) {
    toonSchaal(true);
    const s = krachtenschaal([F, F / 3], 90);
    rond(s.per);
    assert.ok(s.lengte(F) <= 90.001 && s.lengte(F) >= 35.9);
    assert.ok(Math.abs(s.lengte(F) / s.lengte(F / 3) - 3) < 1e-9);
    toonSchaal(false);
    assert.equal(s.lengte(F), s.lengte(F / 3));
    assert.match(s.lijntje(0, 0), /niet op schaal/);
    toonSchaal(true);
  }
  assert.equal(krachtenschaal([0], 90).lijntje(0, 0), '');
});
test('beton en bruggen: rond getal en de langste pijl past', () => {
  for (let F = .1; F < 5e3; F *= 1.41) { const per = kiesSchaal([F, F / 2], 60); rond(per); assert.ok(F / per * 30 <= 60.001 && F / per * 30 >= 23.9); }
});
test('fiets en trein: pijl evenredig met de kracht', () => {
  const punten = [];
  const ctx = new Proxy({}, {get: (o, k) => k === 'moveTo' || k === 'lineTo' ? (x, y) => punten.push([x, y]) : o[k] ?? (() => {}), set: (o, k, v) => { o[k] = v; return true; }});
  const lang = F => { punten.length = 0; const pijl = drawing(ctx, -1).krachten([300], 80); punten.length = 0; pijl(0, 0, F, 0); return Math.max(...punten.map(p => p[0])); };
  toonFiets(true);
  assert.ok(Math.abs(lang(300) / lang(100) - 3) < 1e-6);
  toonFiets(false); assert.equal(lang(300), lang(100)); toonFiets(true);
});
test('auto: lijntje bij remmen, niet op schaal bij Oefenen', () => {
  const f = {bar: 60, pistonForce: 14000, omega: 0, angle: 0};
  assert.match(draw('schijfrem', f, {}), /10\.000 N/);
  assert.match(draw('schijfrem', f, {oefenen: true}), /niet op schaal/);
  assert.doesNotMatch(draw('schijfrem', {...f, bar: 0}, {}), /krachtenschaal/);
});
test('kraan: lijntje alleen als de krachten zichtbaar zijn', () => {
  const c = {reach: 18, ballast: 8, mass: 2}, r = crane('tower', c), stage = {};
  kraan(stage, 'tower', c, r, {height: 0}, true); assert.match(stage.innerHTML, /krachtenschaal/); assert.doesNotMatch(stage.innerHTML, /NaN|undefined/);
  kraan(stage, 'tower', c, r, {height: 0}, false); assert.doesNotMatch(stage.innerHTML, /krachtenschaal/);
});
