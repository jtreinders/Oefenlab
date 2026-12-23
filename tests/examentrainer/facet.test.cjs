/* Digitale examens uit Facet: bestanden compleet, en nakijken volgens de regels van het examen. */
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const MAP = path.join(__dirname, '../../site/examentrainer');
const F = require(path.join(MAP, 'digitaal-facet.js'));
const D = JSON.parse(fs.readFileSync(path.join(MAP, 'facet/nask1-kb.json'), 'utf8'));
const V = Object.fromEntries(D.vragen.map((q) => [q.id, q]));

test('elk examen is compleet: 60 punten, vragen in volgorde, bron en beeldbronnen', () => {
  for (const [id, e] of Object.entries(D.examens)) {
    assert.equal(e.vragen.reduce((s, v) => s + V[v].p, 0), 60, id);
    e.vragen.forEach((v, i) => { assert.equal(V[v].nr, String(i + 1)); assert.equal(V[v].ex, id); });
    assert.match(e.bron, /digitaal examen/); assert.ok(e.beeldbronnen.length > 200, id);
  }
});
test('elk beeld en filmpje bestaat, en er staat niets ongebruikts of van buiten in', () => {
  const tekst = JSON.stringify(D), nodig = new Set();
  for (const m of tekst.matchAll(/data-m=\\"([^"\\]+)\\"/g)) nodig.add(m[1]);
  for (const q of D.vragen) for (const v of Object.values(q.f.v)) for (const k of ['src', 'src2', 'houders', 'bat', 'achter', 'naald']) if (v[k]) nodig.add(v[k]);
  for (const n of nodig) assert.ok(fs.existsSync(path.join(MAP, 'facet/media', n)), n);
  const er = fs.readdirSync(path.join(MAP, 'facet/media')).flatMap((m) => fs.readdirSync(path.join(MAP, 'facet/media', m)).map((f) => m + '/' + f));
  assert.deepEqual(er.filter((n) => !nodig.has(n)), []);
  assert.doesNotMatch(tekst, /<\w+[^>]*\ssrc=|<script|mediaopenbaar/);
});
test('beeld op slot is echt versleuteld en staat nergens onversleuteld', () => {
  if (!D.slot) return;
  assert.ok(D.slot.ronden >= 600000);
  const er = fs.readdirSync(path.join(MAP, 'facet/media')).flatMap((m) => fs.readdirSync(path.join(MAP, 'facet/media', m)).map((f) => m + '/' + f));
  const dicht = er.filter((n) => n.endsWith('.slot')); assert.ok(dicht.length > 100);
  for (const n of dicht) {
    assert.ok(!er.includes(n.slice(0, -5)), n);
    const kop = fs.readFileSync(path.join(MAP, 'facet/media', n)).subarray(0, 40).toString('latin1'); assert.doesNotMatch(kop, /RIFF|WEBP|\x1aE\xdf\xa3/, n);
  }
});
test('goed antwoord geeft alle punten, geen antwoord geeft 0', () => {
  let n = 0;
  for (const q of D.vragen) {
    if (F.score(q, null) === null) { assert.ok(q.f.rub, q.id); continue; }
    n++; const w = {};
    for (const id in q.f.v) { const g = q.f.decl[id].goed; if (g.length) w[id] = q.f.v[id].t === 'in' || !q.f.decl[id].meer ? String(g[0]).replace('.', ',') : g; }
    if (q.f.rp && q.f.rp.meter) w.RESPONSE = { b: '0,5', w: 54 };
    assert.equal(F.score(q, { fq: w }), q.p, q.id);
    assert.equal(F.score(q, null), q.f.altijd ? q.p : 0, q.id);
  }
  assert.ok(n > 150);
});
test('bijzondere regels', () => {
  const afval = V['DIG-KB-2023-2-10'], meter = V['DIG-KB-2024-2-15'], schaar = V['DIG-KB-2026-2-37'];
  assert.equal(F.score(afval, { fq: { RESPONSE: ['A G4', 'B G6', 'C G5', 'D G2'] } }), 1);
  assert.equal(F.score(afval, { fq: { RESPONSE: ['A G4', 'B G6', 'C G5'] } }), 0);
  assert.equal(F.score(meter, { fq: { RESPONSE: { b: '5', w: 5.5 } } }), 1);
  assert.equal(F.score(meter, { fq: { RESPONSE: { b: '0,05', w: 54 } } }), 0);
  assert.deepEqual(schaar.f.lat, [100, 52, 10]);   // eigen schaal van de meetlat
  assert.equal(F.score(schaar, { fq: { RESPONSE: '4', RESPONSE2: '61', RESPONSE3: 'C' } }), 2);
  for (const id of ['DIG-KB-2021-1-29', 'DIG-KB-2021-2-32', 'DIG-KB-2025-2-26']) assert.ok(V[id].f.altijd, id);
});
