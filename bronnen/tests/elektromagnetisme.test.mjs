// Zes labs Elektromagnetisme (hoger onderwijs): bekende waarden, geldige opgaven en tekenbare beelden.
import test from 'node:test';
import assert from 'node:assert/strict';
const P = '../../site/hoger-onderwijs/', laad = async id => ({id, K: await import(`${P}${id}/kern.js`), teken: (await import(`${P}${id}/beeld.js`)).teken, WALK: (await import(`${P}${id}/uitleg.js`)).WALK});
const IDS = ['wet-van-gauss', 'potentiaal-en-condensator', 'magnetisch-veld-van-stromen', 'inductie-en-zelfinductie', 'wisselstroom-complex', 'maxwell-en-golven'];
const E = await import(`${P}elektromagnetisme.js`), LABS = await Promise.all(IDS.map(laad)), [GA, PO, MA, IN, WI, GO] = LABS.map(l => l.K);
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 2e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-12, `${a} ≠ ${b}`);
const schoon = (T, t) => { assert.ok(T.label.length > 10); const o = T.vast + (T.los ? T.los(t) : '') + (T.boven || '') + T.label + JSON.stringify(T.legenda); assert.ok(!/NaN|undefined|Infinity|null/.test(o), (o.match(/.{80}(NaN|undefined|Infinity|null).{40}/) || [o.slice(0, 200)])[0]); };

test('constanten en getallen', () => { bijna(1 / Math.sqrt(E.EPS0 * E.MU0), E.C0, 1e-3); bijna(1 / (4 * Math.PI * E.EPS0), E.KE, 1e-3); assert.equal(E.mac(2.5e-6), '2,5·10⁻⁶'); assert.equal(E.mac(-12), '−12'); });
test('potentiaal en condensator', () => {
  bijna(PO.potentiaal([[5e-9, .1]]), 449.4); bijna(PO.plaatC(.01, .001), 88.54e-12); bijna(PO.coaxC(1, Math.E), 55.63e-12);
  for (const s of ['serie', 'parallel', 'gemengd']) { const N = PO.netwerk(s, [6, 2, 1], 12), som = s === 'serie' ? N.U[0] + N.U[1] + N.U[2] : s === 'parallel' ? 12 : N.U[0] + N.U[1]; bijna(som, 12); [6, 2, 1].forEach((c, i) => bijna(N.Q[i], c * N.U[i])); }
  for (const p of Object.values(PO.PROFIEL)) for (const x of [1, 4.2, 6.7, 9]) assert.ok(Math.abs(p.E(x) + (p.V(x + 1e-5) - p.V(x - 1e-5)) / 2e-5) < 1e-3);
  bijna(PO.coaxE(10, 2, 8, 5), -(PO.coaxV(10, 2, 8, 5.0001) - PO.coaxV(10, 2, 8, 4.9999)) / 2e-4);
});
test('magnetisch veld van stromen', () => {
  bijna(MA.draadB(10, .05), 4e-5); bijna(MA.lusB(1, .05), 1.2566e-5); bijna(MA.spoelB(400, 2, .2), 5.027e-3); bijna(MA.draadF(1, 1, 1), 2e-7); bijna(MA.stukB(3, .1, 1e4), MA.draadB(3, .1));
  bijna(MA.lusN(1, .05, .04, 400), MA.lusB(1, .05, .04)); bijna(MA.lusveld(1, .7, 0, 200)[0], 2 * Math.PI / 1.49 ** 1.5, .03);
  assert.equal(MA.coaxB(5, 9, 2, 5, 6), 0); bijna(MA.coaxB(5, 2, 2, 5, 6), MA.draadB(5, 2)); bijna(MA.coaxB(5, 5.00001, 2, 5, 6), MA.draadB(5, 5));
  const [u, v] = MA.draadveld([[0, 0, 10]], 5, 0); assert.ok(Math.abs(u) < 1e-9); bijna(v, -40); // stroom naar je toe: rechts van de draad omhoog
  for (const R of [3, 6]) { let c = 0; for (let i = 0; i < 2000; i++) { const h = 2 * Math.PI * i / 2000, [a, b] = MA.draadveld([[1, .5, 4], [-5, 0, 7]], R * Math.cos(h), -R * Math.sin(h)); c += (a * -Math.sin(h) + b * -Math.cos(h)) * 2 * Math.PI * R / 2000 / 100; } bijna(c, E.MU0 * 1e6 * (R === 3 ? 4 : 11), 5e-3); }
});
test('inductie en zelfinductie', () => {
  const q = IN.rails(.8, .3, 4, .5); bijna(q.F * 4, q.P); bijna(IN.rails(.8, .3, IN.eindsnelheid(2, .8, .3, .5), .5).F, 2); bijna(IN.wervelE(1, .04, .04), IN.wervelE(1, .04, .0400001)); bijna(IN.spoelL(500, 1e-3, .2), 1.571e-3);
  bijna(IN.rlAan(12, 6, .06, .01), 2 * (1 - Math.exp(-1))); bijna(IN.rlUit(2, 6, .06, .01), 2 * Math.exp(-1)); bijna(IN.dichtheid(1), 397887); bijna(IN.lcF(.01, 1e-5), 503.3);
  for (const V of Object.values(IN.VORM)) for (const t of [.5, 1.4, 3.3, 6.1]) assert.ok(Math.abs(V.fn(t)[1] - (V.fn(t + 1e-5)[0] - V.fn(t - 1e-5)[0]) / 2e-5) < 1e-3);
});
test('wisselstroom met complexe getallen', () => {
  const w = WI.omega(50), Z = WI.rlc(w, 40, .1, 5e-5); bijna(Z[1], 31.416 - 63.662); bijna(WI.mod(WI.cdeel([3, 4], [0, 1])), 5); assert.deepEqual(WI.cmul([0, 1], [0, 1]), [-1, 0]);
  const f = WI.f0(.01, 1e-5); assert.ok(Math.abs(WI.rlc(WI.omega(f), 10, .01, 1e-5)[1]) < 1e-9); bijna(WI.dB(WI.mod(WI.overdracht('laag', 1))), -3.0103); assert.ok(WI.hoek(WI.overdracht('laag', 1)) < 0 && WI.hoek(WI.overdracht('hoog', 1)) > 0);
  for (const x of [.1, 1, 7]) bijna(WI.mod(WI.overdracht('laag', x)) ** 2 + WI.mod(WI.overdracht('hoog', x)) ** 2, 1);
  const b = WI.belasting(230, 1000, .7); bijna(b.S, 1000 / .7); bijna(WI.belasting(230, 1000, .7, b.Q / (WI.omega(50) * 230 ** 2)).cos, 1); assert.equal(WI.cz([40, -30]), '40 − 30j'); assert.equal(WI.cz([0, 5]), '5j');
});
test('Maxwell en golven', () => {
  bijna(GO.laadB(2, .05, .05), 8e-6); bijna(GO.topE(1361), 1012.6); bijna(GO.topB(1012.6), 3.378e-6); bijna(GO.druk(1361, 1), 9.079e-6); bijna(GO.intens(GO.topE(7)), 7); bijna(GO.malus(60), .25); bijna(E.EPS0 * Math.PI * .05 ** 2 * GO.dEdt(3, .05), 3);
});
for (const {id, K, teken} of LABS) test(`${id}: opgaven zijn geldig en te tekenen`, () => {
  for (const L of K.levelsVoor('ho')) { const r = toeval(97); for (let i = 0; i < 120; i++) { const Q = K.maakVraag(L.id, 'ho', r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t); assert.ok(Q.prompt && Q.samen && Q.tag, t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length, t); } else { assert.ok(K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), t); for (const [f, uitleg] of s.fouten) { assert.ok(!K.kloptStap(s, f), t); assert.ok(uitleg.length > 8); } }
    if (i < 25) { let b = {...Q.beeld}; for (const s of [...Q.stappen, {}]) { schoon(teken(b), 1.3); b = {...b, ...s.toon}; } } } }
});
for (const {id, WALK, teken} of LABS) test(`${id}: elke uitlegstap is te tekenen`, () => { assert.ok(WALK.length >= 9); assert.equal(new Set(WALK.map(w => w.id)).size, WALK.length); for (const w of WALK) { const T = teken(w.b); for (const t of [0, .4, 3, 17.2]) schoon(T, t); } });
