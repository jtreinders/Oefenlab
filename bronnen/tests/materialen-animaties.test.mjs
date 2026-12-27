/* Een laag opschuiven, rekken en loslaten (Materialen, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as L from '../../site/scheikunde/materialen/laag-schuiven.js';
import * as R from '../../site/scheikunde/materialen/rekken.js';
import { keur, tijden, tel } from './animatie-keuring.mjs';
const bijna = (a, b, marge = 1e-6, wat = '') => assert.ok(Math.abs(a - b) <= marge, `${wat} ${a} is niet ${b}`);
const cirkels = (svg, naam) => [...svg.matchAll(new RegExp(`<circle ${naam}="(-?\\d+)" cx="([\\d.]+)" cy="([\\d.]+)" r="([\\d.]+)"`, 'g'))].map(m => ({ q: +m[1], x: +m[2], y: +m[3], r: +m[4] }));

/* ---------- een laag opschuiven ---------- */
const BREDER = { kolommen: 5 };
test('laag schuiven: zinnen en beelden', () => { keur(L); keur(L, BREDER); });
test('laag schuiven: plus en min wisselen af, in elke richting', () => {
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { assert.equal(L.lading(r, k), -L.lading(r, k + 1)); assert.equal(L.lading(r, k), -L.lading(r + 1, k)); }
});
test('laag schuiven: vóór het schuiven staat overal plus boven min, één plek verder overal gelijk boven gelijk', () => {
  assert.deepEqual(L.overLijn(0), { ongelijk: 4, gelijk: 0 }); assert.deepEqual(L.overLijn(1), { ongelijk: 0, gelijk: 3 });
  assert.deepEqual(L.overLijn(.5), { ongelijk: 0, gelijk: 0 }); assert.deepEqual(L.overLijn(2), { ongelijk: 2, gelijk: 0 });
  assert.deepEqual(L.overLijn(1, BREDER), { ongelijk: 0, gelijk: 4 });
});
test('laag schuiven: de telling in het beeld is na te tellen aan de getekende ionen', () => {
  for (const t of [0, .5, .6, 2 / 3, .76, 1]) {
    const svg = L.beeld(t).svg, S = L.toestand(t), ionen = cirkels(svg, 'data-ion'), y = [...new Set(ionen.map(i => i.y))].sort((a, b) => a - b);
    assert.equal(ionen.length, 16); assert.equal(y.length, 4);
    const boven = ionen.filter(i => i.y === y[1]), onder = ionen.filter(i => i.y === y[2]), paren = { ongelijk: 0, gelijk: 0 };
    for (const a of boven) for (const b of onder) if (Math.abs(a.x - b.x) < .06) paren[a.q === b.q ? 'gelijk' : 'ongelijk']++;
    assert.deepEqual(paren, S.lijn, `t = ${t}`);
    const telling = svg.match(/data-telling[^>]*>([^<]*)</)[1];
    assert.equal(telling, t === 0 ? 'plus boven min: 4' : 'gelijk boven gelijk: 3');
    assert.equal(tel(svg, 'data-afstoting'), t === 0 ? 0 : 3);
    for (const i of ionen) assert.equal(i.r, i.q > 0 ? 8 : 12, 'positief ion klein, negatief groot, zoals in het lab');
  }
});
test('laag schuiven: het metaal houdt zijn elektronen tussen de lagen en blijft dicht; alleen het ionrooster gaat open', () => {
  for (const t of tijden(60)) {
    const svg = L.beeld(t).svg, S = L.toestand(t), resten = cirkels(svg, 'data-rest'), ionen = cirkels(svg, 'data-ion');
    assert.equal(resten.length, 16); assert.ok(resten.every(r => r.q === 1));
    const ry = [...new Set(resten.map(r => r.y))].sort((a, b) => a - b), iy = [...new Set(ionen.map(i => i.y))].sort((a, b) => a - b);
    bijna(ry[2] - ry[1], L.STAP, 1e-9, 'metaal'); bijna(iy[2] - iy[1], L.STAP + S.splijt * L.OPEN, .06, 'ionrooster');
    const elektronen = [...svg.matchAll(/<circle data-elektron cx="([\d.]+)" cy="([\d.]+)"/g)].map(m => +m[2]);
    assert.equal(elektronen.length, 12); assert.equal(elektronen.filter(y => y > ry[1] && y < ry[2]).length, 4, 'vier elektronen tussen de twee lagen');
    if (S.schuif < 1) assert.equal(S.splijt, 0, 'eerst schuiven, dan splijten');
  }
});
test('laag schuiven: de kleuren zijn die van het beeld in het lab', () => {
  const css = fs.readFileSync(new URL('../../site/scheikunde/materialen/index.html', import.meta.url), 'utf8'), svg = L.beeld(0).svg;
  for (const klasse of ['ma-pos', 'ma-neg', 'ma-kern']) { const kleur = css.match(new RegExp(`\\.${klasse}\\{fill:(#[0-9a-f]{6})`))[1]; assert.ok(svg.includes(`fill="${kleur}"`), klasse); }
});

/* ---------- rekken en loslaten ---------- */
const VERDER = { rek: 2.2, keten: 23 };
test('rekken: zinnen en beelden', () => { keur(R); keur(R, VERDER); });
test('rekken: met bruggen 10, 20 en weer 10 cm; zonder bruggen 10, 20 en 15 cm', () => {
  const l = (t, vast) => +R.lengte(t, vast).toFixed(6);
  assert.deepEqual([l(0, true), l(.6, true), l(1, true)], [10, 20, 10]);
  assert.deepEqual([l(0, false), l(.6, false), l(1, false)], [10, 20, 15]);
  for (const t of tijden(100)) if (t <= R.DRAAIBOEK.los[0]) bijna(R.lengte(t, true), R.lengte(t, false), 1e-9, 'tot het loslaten zijn ze even lang');
});
test('rekken: elke keten houdt in elk beeld zijn eigen lengte', () => {
  for (const inst of [undefined, VERDER]) { const m = { ...R.STANDAARD, ...inst }; for (const t of tijden(25)) for (const vast of [true, false]) for (let i = 0; i < m.ketens; i++) bijna(R.ketenlengte(i, t, vast, inst), m.keten, m.keten * .002, `keten ${i} op t = ${t}`); }
});
test('rekken: de getekende lijn is zo lang als de keten, en de maat onder het stuk is gemeten aan de ketens', () => {
  for (const t of [0, .2, 1 / 3, .5, 2 / 3, .8, 1]) {
    const svg = R.beeld(t).svg;
    for (const vast of [true, false]) {
      const soort = vast ? 'vast' : 'los', paden = [...svg.matchAll(new RegExp(`<path data-keten="${soort}" d="([^"]+)"`, 'g'))].map(m => [...m[1].matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map(p => [+p[1], +p[2]]));
      assert.equal(paden.length, 3);
      for (const p of paden) { let som = 0; for (let j = 1; j < p.length; j++) som += Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]); bijna(som / R.PX, R.STANDAARD.keten, .25, 'getekende lengte in cm'); }
      const breed = (Math.max(...paden.map(p => p[p.length - 1][0])) - Math.min(...paden.map(p => p[0][0]))) / R.PX;
      const maat = svg.match(new RegExp(`data-lengte="${soort}"[^>]*>([^<]*) cm<`))[1].replace(',', '.');
      bijna(+maat, breed, .06, `maat ${soort} op t = ${t}`);
    }
    assert.equal(tel(svg, 'data-brug'), 5);
  }
});
test('rekken: bij het uitrekken worden de golven lager, bij het loslaten weer hoger', () => {
  assert.ok(R.golfhoogte(20) < R.golfhoogte(15) && R.golfhoogte(15) < R.golfhoogte(10));
  assert.ok(R.golfhoogte(20) * R.PX < 4, 'uitgerekt is de keten bijna recht');
});
