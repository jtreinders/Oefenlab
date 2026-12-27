// Tests voor het model van Redoxreacties (site/scheikunde/redox/model.js)
// Draaien: node --test bronnen/tests/redox.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/redox/model.js';

const zaad = x => () => (x = (x * 16807) % 2147483647) / 2147483647;
/* atomen en lading tellen in een reactievergelijking */
function balans(links, rechts) {
  const som = l => { const a = {}; let q = 0; for (const [n, s] of l) { const p = M.lees(s); for (const [el, k] of Object.entries(p.atomen)) a[el] = (a[el] || 0) + n * k; q += n * p.lading; } return {a, q}; };
  const L = som(links), R = som(rechts);
  return [...new Set([...Object.keys(L.a), ...Object.keys(R.a)])].every(el => (L.a[el] || 0) === (R.a[el] || 0)) && L.q === R.q;
}

test('formules lezen', () => {
  assert.deepEqual(M.lees('Cr₂O₇²⁻'), {atomen: {Cr: 2, O: 7}, lading: -2});
  assert.deepEqual(M.lees('H⁺'), {atomen: {H: 1}, lading: 1});
  assert.deepEqual(M.lees('H₂O'), {atomen: {H: 2, O: 1}, lading: 0});
  assert.deepEqual(M.lees('Fe³⁺'), {atomen: {Fe: 1}, lading: 3});
});

test('alle halfreacties kloppen en de tabel is gesorteerd', () => {
  for (const h of M.TABEL) assert.ok(M.klopt(h), M.alsReductie(h));
  for (let i = 1; i < M.TABEL.length; i++) assert.ok(M.TABEL[i].E0 <= M.TABEL[i - 1].E0);
});

test('waarden gelijk aan Binas havo/vwo 7e editie, tabel 48, en aan Elektrochemie', async () => {
  const E = (ox, red) => M.TABEL.find(h => h.ox === ox && h.red === red)?.E0;
  for (const [ox, red, v] of [['Cr₂O₇²⁻', 'Cr³⁺', 1.36], ['Br₂', 'Br⁻', 1.09], ['O₂', 'H₂O₂', .70], ['MnO₄⁻', 'MnO₂', .60], ['Ni²⁺', 'Ni', -.26], ['Fe²⁺', 'Fe', -.45], ['Al³⁺', 'Al', -1.66]]) assert.equal(E(ox, red), v, ox);
  const {KOPPELS} = await import('../../site/scheikunde/elektrochemielab/elektrokern.js');
  for (const k of Object.values(KOPPELS)) assert.equal(E(k.ox, k.red), k.V0, k.ox);
});

test('bekende reacties', () => {
  const b = ids => M.beoordeel(M.deeltjesVan(ids));
  assert.equal(b(['kmno4z', 'fe2']).tot.vgl, 'MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺');
  assert.equal(b(['agno3', 'cu']).tot.vgl, '2 Ag⁺ + Cu → 2 Ag + Cu²⁺');
  assert.equal(b(['hcl', 'zn']).tot.vgl, '2 H⁺ + Zn → H₂ + Zn²⁺');
  assert.equal(b(['dichromaat', 'ki']).tot.vgl, 'Cr₂O₇²⁻ + 14 H⁺ + 6 I⁻ → 2 Cr³⁺ + 7 H₂O + 3 I₂');
  assert.equal(b(['hno3', 'cu']).tot.vgl, '2 NO₃⁻ + 8 H⁺ + 3 Cu → 2 NO + 4 H₂O + 3 Cu²⁺');
  assert.equal(b(['hcl', 'cu']).verloopt, false);
  assert.equal(b(['naoh', 'cu']).verloopt, false);
  assert.equal(b(['water', 'na']).ox.ox, 'H₂O');
  assert.ok(Math.abs(b(['cuso4', 'zn']).dV - 1.10) < 1e-9);
});

test('elke totaalreactie uit elk paar stoffen klopt in atomen en lading', () => {
  let n = 0;
  for (const a of M.OPLOSSINGEN) for (const c of M.OPLOSSINGEN) {
    const x = M.beoordeel(M.deeltjesVan([a.id, c.id]));
    if (!x.verloopt) continue;
    n++; assert.ok(balans(x.tot.links, x.tot.rechts), `${a.naam} + ${c.naam}: ${x.tot.vgl}`);
    assert.ok(x.ox.E0 > x.red.E0);
    const o = M.totaalOpties(x); assert.ok(o.opties.includes(o.goed)); assert.equal(new Set(o.opties).size, o.opties.length);
  }
  assert.ok(n > 100);
});

test('de z geldt voor de oxidator; een reductor heeft geen zuur nodig (#2465)', () => {
  const b = ids => M.beoordeel(M.deeltjesVan(ids));
  assert.equal(b(['broomwater', 'so2']).tot.vgl, 'Br₂ + SO₂ + 2 H₂O → 2 Br⁻ + SO₄²⁻ + 4 H⁺');
  assert.equal(b(['fe3', 'h2o2']).red.red, 'H₂O₂');
  assert.equal(b(['h2o2', 'ki']).verloopt, false, 'als oxidator heeft H₂O₂ wel zuur nodig');
  /* OH⁻ en H⁺ aan dezelfde kant worden samen water */
  assert.equal(b(['kmno4', 'so2']).tot.vgl, '2 MnO₄⁻ + 2 H₂O + 3 SO₂ → 2 MnO₂ + 3 SO₄²⁻ + 4 H⁺');
  /* water doet niet als reductor mee, ook niet in zuur milieu (#2531) */
  for (const x of ['nacl', 'water', 'broomwater', 'chloorwater']) { assert.equal(b(['chloorwater', x]).verloopt, false, x); assert.ok(M.waterWeggelaten(b(['chloorwater', x]))); }
  assert.equal(M.waterWeggelaten(b(['broomwater', 'nacl'])), false);
  for (const a of M.OPLOSSINGEN) for (const c of M.OPLOSSINGEN) { const x = b([a.id, c.id]); assert.ok(!x.reds.some(h => h.red === 'H₂O' && h.ox === 'O₂')); if (x.verloopt) for (const k of [x.tot.links, x.tot.rechts]) assert.ok(!(k.some(y => y[1] === 'H⁺') && k.some(y => y[1] === 'OH⁻')), x.tot.vgl); }
});

test('geen reactie met water zelf; zilverionen met een halogenide geven een neerslag (#2531)', () => {
  const b = ids => M.beoordeel(M.deeltjesVan(ids));
  for (const id of ['kmno4z', 'dichromaat', 'h2o2z', 'chloorwater', 'jood', 'hno3']) { const x = b([id, 'water']); assert.ok(!x.verloopt || x.red.red !== 'H₂O', id); }
  assert.equal(b(['kmno4z', 'water']).verloopt, false); assert.ok(M.waterWeggelaten(b(['kmno4z', 'water'])));
  assert.equal(M.waterWeggelaten(b(['kmno4z', 'fe2'])), false, 'geen melding als er een betere reductor is');
  assert.ok(M.TABEL.some(h => h.red === 'H₂O' && M.kanRed(h, ['F₂', 'H₂O'])), 'fluor reageert wel met water');
  const ki = b(['agno3', 'ki']); assert.equal(ki.verloopt, false); assert.equal(ki.tot, null); assert.ok(ki.doorNeerslag); assert.equal(ki.neerslag.vgl, 'Ag⁺ + I⁻ → AgI');
  assert.equal(b(['agno3', 'kbr']).neerslag.zout, 'AgBr'); assert.equal(b(['agno3', 'nacl']).neerslag.zout, 'AgCl'); assert.equal(b(['agno3', 'cu']).neerslag, null);
});

test('generatoren', () => {
  M.zetRandom(zaad(9));
  for (let i = 0; i < 200; i++) {
    const h = M.genHalf(); assert.ok(h.opties.includes(h.goed)); assert.equal(new Set(h.opties).size, h.opties.length);
    const o = M.genOpstellen(); assert.ok(o.h2o > 0 && o.hplus > 0 && o.e > 0);
    const r = M.genRol(); assert.ok(['oxidator', 'reductor', 'beide'].includes(r.rol));
  }
  M.zetRandom(Math.random);
});
