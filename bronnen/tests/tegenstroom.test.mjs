/* Tegenstroom en meestroom: het rekenmodel achter de animatie in de hulpknoppen (issue #2266), en elk getal in elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { STANDAARD, FASEN, wisselaar, getallen, toestand, teksten, beeld } from '../../site/biologie/tegenstroom.js';
import { stroom } from '../../site/biologie/nieren/model.js';

const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
const VARIANTEN = [
  { buizen: [{ naam: 'water', lid: 'het' }, { naam: 'bloed', lid: 'het' }], stof: 'O₂', spiegel: true },
  { buizen: [{ naam: 'bovenste stroom', lid: 'de' }, { naam: 'onderste stroom', lid: 'de' }], stof: 'de stof' }
];
const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));   // de beelden bij "minder beweging"

test('het model volgt de vergelijkingen: overdracht in verhouding tot het verschil', () => {
  const { k } = STANDAARD, h = 1e-5, helling = (mee, x, b) => (wisselaar(mee, x + h)[b] - wisselaar(mee, x - h)[b]) / (2 * h);
  for (const x of [.01, .1, .37, .5, .8, .99]) {
    const m = wisselaar(true, x), t = wisselaar(false, x);
    bijna(helling(true, x, 'a'), -k * (m.a - m.b), 1e-4); bijna(helling(true, x, 'b'), k * (m.a - m.b), 1e-4);      // meestroom
    bijna(helling(false, x, 'a'), -k * (t.a - t.b), 1e-4); bijna(helling(false, x, 'b'), -k * (t.a - t.b), 1e-4);   // tegenstroom: buis 2 stroomt naar links
  }
});
test('de stromen komen binnen met de beginwaarden en er gaat geen stof verloren', () => {
  const { in1, in2 } = STANDAARD;
  bijna(wisselaar(true, 0).a, in1); bijna(wisselaar(true, 0).b, in2); bijna(wisselaar(false, 0).a, in1); bijna(wisselaar(false, 1).b, in2);
  bijna(wisselaar(true, 0).a - wisselaar(true, 1).a, wisselaar(true, 1).b - wisselaar(true, 0).b);       // wat buis 1 verliest, krijgt buis 2
  bijna(wisselaar(false, 0).a - wisselaar(false, 1).a, wisselaar(false, 0).b - wisselaar(false, 1).b);
});
test('hetzelfde model als het beeld in het lab Nieren (100 en 0)', () => {
  for (const mee of [true, false]) for (const p of stroom(mee)) { const w = wisselaar(mee, p.x, { in1: 100, in2: 0, k: 5 }); bijna(w.a, p.a); bijna(w.b, p.b); }
});
test('meestroom: halverwege gelijk, daarna niets meer; tegenstroom: overal hetzelfde verschil', () => {
  const half = wisselaar(true, .5); assert.equal(Math.round(half.a), Math.round(half.b)); assert.equal(Math.round(half.a), 55);
  const M = getallen(true), T = getallen(false), N = STANDAARD.plekken;
  assert.equal(M.length, N); assert.ok(N === 5 || N === 6);
  M.reduce((v, p) => (assert.ok(p.a <= v.a && p.b >= v.b && p.a >= p.b), p));                       // kruipen naar elkaar toe
  const g = M.findIndex(p => p.a === p.b); assert.ok(g > 1 && g <= N / 2, 'gelijk rond het midden'); assert.ok(M.slice(g).every(p => p.a === 55 && p.b === 55));
  assert.ok(T.every(p => p.a - p.b === 15)); assert.equal(T[0].b, 85); assert.equal(T.at(-1).b, 10);
  for (let i = 0; i < N; i++) { const w = wisselaar(false, i / (N - 1)); assert.ok(Number.isInteger(w.a) && Number.isInteger(w.b), 'tegenstroom geeft hele getallen'); }
  assert.ok(T[0].b > M.at(-1).b);                                                                    // tegenstroom draagt meer over
});
test('elk getal in elk beeld komt uit het model, in alle fasen en voor beide varianten', () => {
  for (const inst of VARIANTEN) for (const t of [...STIL, .03, .1, .15, .27, .33, .34, .45, .5, .55, .62, .7, .77, .83, .84, .95]) {
    const { svg, tekst } = beeld(t, inst), S = toestand(t), mee = t < .5, G = getallen(mee);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && tekst); assert.equal(S.mee, mee);
    const gezien = [...svg.matchAll(/data-buis="([ab])" data-plek="(\d)"[^>]*>(-?\d+)</g)];
    for (const [, k, i, v] of gezien) assert.equal(+v, Math.round(wisselaar(mee, i / (STANDAARD.plekken - 1))[k]), `t=${t} buis ${k} plek ${i}`);
    assert.equal(gezien.length, S.a.filter(Boolean).length + S.b.filter(Boolean).length);
    /* er staat geen ander getal in het beeld dan in de getallen-elementen (viewBox, maten en kleuren staan in attributen) */
    assert.deepEqual([...svg.matchAll(/>([^<]*\d[^<]*)</g)].map(m => m[1]).filter(x => !/^-?\d+$/.test(x) && !/O₂/.test(x)), []);
    /* pijl waar een verschil is, = waar het weg is, alleen waar beide getallen staan */
    G.forEach((p, i) => { const beide = S.a[i] && S.b[i]; assert.equal(svg.includes(`data-over="${i}"`), beide && p.a > p.b); assert.equal(svg.includes(`data-gelijk="${i}"`), beide && p.a === p.b); });
    assert.ok(svg.includes(inst.buizen[0].naam) && svg.includes(inst.buizen[1].naam));
  }
});
test('de stilstaande beelden tonen elk een eigen fase met het juiste eindbeeld', () => {
  const N = STANDAARD.plekken, tel = l => l.filter(Boolean).length;
  assert.deepEqual(STIL.map(t => toestand(t).fase), [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(STIL.map(t => [tel(toestand(t).a), tel(toestand(t).b)]), [[1, 1], [3, 3], [N, N], [1, 1], [N - 1, N - 1], [N, N]]);
  assert.ok(toestand(.8).b[N - 1] && !toestand(.8).b[0], 'bij tegenstroom komt buis 2 van rechts');
  for (const t of [0, .2, .4]) assert.ok(beeld(t, VARIANTEN[0]).svg.includes('Meestroom')); for (const t of [.6, .8, 1]) assert.ok(beeld(t, VARIANTEN[0]).svg.includes('Tegenstroom'));
});
test('gespiegeld: dezelfde getallen, van rechts naar links getekend', () => {
  const [sp, gewoon] = VARIANTEN, x = (svg, k, i) => +svg.match(new RegExp(`data-buis="${k}" data-plek="${i}" x="([\\d.]+)"`))[1];
  for (const t of [.4, 1]) { const a = beeld(t, sp).svg, b = beeld(t, gewoon).svg; for (let i = 0; i < STANDAARD.plekken; i++) for (const k of 'ab') bijna(x(a, k, i) + x(b, k, i), 360, .2); }
  assert.ok(x(beeld(0, sp).svg, 'a', 0) > 300 && x(beeld(0, gewoon).svg, 'a', 0) < 60);
  assert.ok(beeld(0, sp).svg.includes('← water') && beeld(0, sp).svg.includes('← bloed') && beeld(1, sp).svg.includes('bloed →'));
  assert.ok(teksten(sp)[3].includes('rechts binnen') && teksten(gewoon)[3].includes('links binnen'));
});
test('elke fase heeft een beschrijving in woorden, met alleen getallen uit het model', () => {
  const mag = new Set([...getallen(true), ...getallen(false)].flatMap(p => [p.a, p.b, p.a - p.b]));
  for (const inst of VARIANTEN) {
    const T = teksten(inst); assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
    T.forEach((z, i) => { assert.ok(z.length > 40 && z.length < 220 && !/undefined|NaN/.test(z), z); for (const g of z.replace(/O₂/g, '').match(/\d+/g) || []) assert.ok(mag.has(+g), `fase ${i}: ${g}`); assert.equal(beeld(i / (FASEN - 1), inst).tekst, z); });
    assert.ok(T[2].includes('55') && T[4].includes('15') && T[5].includes('85'));
  }
});
