/* Mechanicalabs in hoger-onderwijs/. Draai: node --test bronnen/tests/mechanica-hoger-onderwijs.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {keur} from './animatie-keuring.mjs';
import {rk4} from '../../site/hoger-onderwijs/mechanica/tekenen.js';
globalThis.window = globalThis; window.UitlegHulp = {animaties: {}};
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-9, `${a} ≠ ${b}`);
const MAP = '../../site/hoger-onderwijs/', LABS = ['bewegingsvergelijkingen', 'potentiele-energie', 'rotatie'], fout = /NaN|undefined|Infinity|null|\[object/;
const goed = (teken, b) => { const T = teken(b, 'hbo'); for (const t of T.los ? [0, .7, T.eind || 0, 3.1, 23.7] : [0]) { const s = T.vast + (T.los ? T.los(t) : '') + T.label + JSON.stringify(T.legenda); assert.ok(!fout.test(s), `${b.scene} t=${t}: ${s.match(new RegExp(`.{60}(${fout.source}).{20}`))?.[0]}`); } assert.ok(T.label.length > 10); };

for (const id of LABS) {
  const K = await import(`${MAP}${id}/kern.js`), {teken} = await import(`${MAP}${id}/beeld.js`), {WALK, DEEL} = await import(`${MAP}${id}/uitleg.js`), {vrij, start} = await import(`${MAP}${id}/vrij.js`), {HULP} = await import(`${MAP}${id}/uitleghulp.js`);
  for (const L of K.LEVELS) test(`${id}, ${L.id}: antwoorden, opties en beelden kloppen`, () => {
    const r = toeval(41), gezien = new Set();
    for (let i = 0; i < 120; i++) {
      const Q = K.maakVraag(L.id, 'hbo', r), t = JSON.stringify(Q); gezien.add(Q.prompt); assert.ok(!fout.test(t), t); assert.ok(Q.samen && Q.tag, t);
      for (const s of Q.stappen) {
        assert.ok(s.hint, t);
        if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed), t); assert.ok(s.opties.length > 1 && new Set(s.opties).size === s.opties.length, t); for (const f in s.foutbij || {}) assert.ok(f !== s.goed, t); }
        else { assert.ok((s.antwoord !== 0 || s.tol === 0) && K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), `${f}: ${t}`); }
      }
      if (i >= 30) continue;
      let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(teken, b); b = {...b, ...s.toon}; } goed(teken, {...b, open: false});
    }
    assert.ok(gezien.size >= 8, `${gezien.size} verschillende vragen`);
  });
  test(`${id}: elke uitlegstap en elke stand in Vrij proberen is te tekenen`, () => {
    for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); goed(teken, w.b); } for (const d of DEEL) assert.ok(WALK.some(w => w.deel === d.id));
    goed(teken, start().beeld); const r = toeval(7);
    for (const s of vrij.scenes) for (let i = 0; i < 25; i++) {
      const V = {...vrij.begin, scene: s.id};
      for (let ronde = 0; ronde < 2; ronde++) for (const b of vrij.bediening(V, 'hbo', s)) { if (b.soort === 'schuif') { assert.ok(V[b.k] !== undefined, b.k); const n = Math.round((b.max - b.min) / b.step), j = i === 0 ? 0 : i === 1 ? n : Math.floor(r() * (n + 1)); V[b.k] = +(b.min + j * b.step).toFixed(6); assert.ok(!fout.test(b.toon(V[b.k]))); } else if (b.opties) V[b.k] = b.opties[Math.floor(r() * b.opties.length)][0]; b.na?.(V); }
      const T = vrij.toestand(V, 'hbo', s); assert.ok(!fout.test(JSON.stringify({...T, beeld: 0})), JSON.stringify(T)); goed(teken, {...T.beeld, vrij: true});
    }
  });
  test(`${id}: hulpteksten en animaties`, () => {
    const A = window.UitlegHulp.animaties, tekst = JSON.stringify(HULP), bron = readFileSync(new URL(`${MAP}${id}/hulpbeelden.js`, import.meta.url), 'utf8');
    for (const w of WALK) assert.ok(HULP[w.id]?.snap || HULP[w.id]?.geen, w.id);
    const gebruikt = [...new Set([...tekst.matchAll(/data-uh-anim=\\"([^"\\]+)/g)].map(m => m[1]))], gemaakt = [...bron.matchAll(/^film\('([^']+)'/gm)].map(m => m[1]); assert.deepEqual(gebruikt.sort(), gemaakt.sort());
    for (const k of gemaakt) { const a = A[k]; keur({FASEN: a.fasen, teksten: () => Array.from({length: a.fasen}, (_, i) => a.teken(i / (a.fasen - 1)).tekst), beeld: a.teken}); }
  });
}

test('bewegingsvergelijkingen: val, looping, bocht en raket kloppen met een numerieke oplossing', async () => {
  const K = await import(`${MAP}bewegingsvergelijkingen/kern.js`), g = K.G;
  for (const [soort, m, k] of [['lin', .005, .05], ['kwad', 80, .25]]) { const W = K.val(m, k, soort), dt = W.tau / 500, L = rk4(([y, v]) => [v, g - k / m * (soort === 'lin' ? v : v * v)], [0, 0], dt, 1500); bijna(L[1500][1], W.v(1500 * dt)); bijna(L[1500][0], W.y(1500 * dt)); }
  bijna(K.loopN(K.loopMin(4), 4, Math.PI) + 1, 1); bijna(K.loopN(K.loopMin(4), 4, 0), 6); bijna(K.bochtMu(20, 100, K.bochtHoek(20, 100)) + 1, 1); bijna(K.bochtMu(20, 100, 0), 400 / 100 / g);
  const R = K.raket(500e3, 400e3, 3500, 150, g), L = rk4(([v], t) => [R.F / (500e3 - R.q * t) - g], [0], .1, 1500); bijna(L[1500][0], R.v(150));
  const T = K.tafel(4, 2, .2); bijna(T.T - .2 * 4 * g, 4 * T.a); bijna(2 * g - T.T, 2 * T.a); assert.equal(K.tafel(8, .5, .2).beweegt, false);
});

test('potentiële energie: afgeleiden, keerpunten, banen en massamiddelpunt kloppen', async () => {
  const K = await import(`${MAP}potentiele-energie/kern.js`), h = 1e-4;
  for (const L of Object.values(K.LAND)) { for (const x of [1.05, 1.3, 1.7]) { bijna((L.U(x + h) - L.U(x - h)) / 2 / h, L.d(x)); bijna((L.d(x + h) - L.d(x - h)) / 2 / h, L.dd(x)); } for (const x of L.min) { bijna(L.d(x) + 1, 1); assert.ok(L.dd(x) > 0); } for (const x of L.top || []) { bijna(L.d(x) + 1, 1); assert.ok(L.dd(x) < 0); } }
  const [a, b] = K.keer(K.LAND.veer, 2, 0); bijna(a, -1); bijna(b, 1); assert.deepEqual(K.keer(K.LAND.scheef, 5, 0)[1], null);
  const route = fn => Array.from({length: 2001}, (_, i) => fn(i / 2000)), W = (v, r) => K.arbeid(K.VELD[v].F, route(K.ROUTE[r]));
  for (const v of ['veer', 'zwaar']) bijna(W(v, 'boven') + 10, W(v, 'onder') + 10); assert.ok(Math.abs(W('wervel', 'boven') - W('wervel', 'onder')) > 5);
  const B = K.baanvorm(-.3, 1), r1 = B.r0 / (1 + B.e); bijna(K.Ueff(r1, 1), -.3); bijna(K.Ueff(B.r0, 1), B.Emin);
  const n = 20000; let M = 0, S = 0; for (let i = 0; i < n; i++) { const x = (i + .5) / n * 2, l = 1 + 3 * x / 2; M += l; S += l * x; } bijna(S / M, K.staafCm(2, 3));
});

test('rotatie: traagheidsmomenten, katrol, rollen en precessie kloppen', async () => {
  const K = await import(`${MAP}rotatie/kern.js`), n = 4000, som = (a, b, fn) => { let s = 0; for (let i = 0; i < n; i++) s += fn(a + (b - a) * (i + .5) / n); return s * (b - a) / n; };
  bijna(som(0, 1, r => 2 * r ** 3), K.VORM.cilinder.c); bijna(som(-.5, .5, x => x * x), K.VORM.midden.c); bijna(som(0, 1, x => x * x), K.VORM.eind.c);
  bijna(som(-1, 1, z => .75 * (1 - z * z) * (1 - z * z) / 2), K.VORM.bol.c); bijna(som(-1, 1, z => .5 * (1 - z * z)), K.VORM.holbol.c);
  bijna(K.steiner('staaf', 2, 1, .5).I, 2 / 3); const Z = K.katrol(5, 2, 4); bijna(Z.F1 - Z.F2, .5 * 4 * Z.a); bijna(5 * K.G - Z.F1, 5 * Z.a); bijna(Z.F2 - 2 * K.G, 2 * Z.a);
  const c = .4, R = K.rol(c, 20), h = 1.5, s = h / Math.sin(20 * Math.PI / 180); bijna(Math.sqrt(2 * R.a * s), K.rolV(c, h)); bijna(K.precessie(1, .15, .04, 60), K.G * .15 / 2.4);
});
