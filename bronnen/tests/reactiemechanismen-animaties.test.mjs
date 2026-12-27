/* De estafette en De rij bij de kassa (Reactiemechanismen, issue #2266, ronde 6). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../site/scheikunde/reactiemechanismen/estafette.js';
import * as K from '../../site/scheikunde/reactiemechanismen/kassa.js';
import { keur, tijden, tel, lees } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(E); keur(K); });

/* ---------- De estafette ---------- */
test('elke propagatiestap klopt: dezelfde atomen links en rechts, en één radicaal erin en één eruit', () => {
  for (const s of E.STAPPEN) {
    const a = E.atomen(s.erin), b = E.atomen(s.eruit);
    assert.deepEqual(Object.fromEntries(Object.entries(a).sort()), Object.fromEntries(Object.entries(b).sort()));
    assert.equal(a.ongepaard, 1); assert.equal(b.ongepaard, 1);
  }
  /* het radicaal dat stap 1 maakt, is het radicaal dat stap 2 gebruikt, en omgekeerd */
  const rad = l => l.find(d => E.DEELTJES[d].ongepaard);
  assert.equal(rad(E.STAPPEN[0].eruit), rad(E.STAPPEN[1].erin)); assert.equal(rad(E.STAPPEN[1].eruit), rad(E.STAPPEN[0].erin));
});
test('valentie-elektronen: een radicaal heeft een oneven aantal, een molecuul een even aantal', () => {
  const VAL = { C: 4, H: 1, Br: 7 };
  for (const [naam, d] of Object.entries(E.DEELTJES)) { const n = Object.entries(d).reduce((s, [k, v]) => s + (VAL[k] || 0) * v, 0); assert.equal(n % 2, d.ongepaard, naam); }
});
test('de twee stappen samen geven de gewone vergelijking: C₃H₈ + Br₂ → C₃H₇Br + HBr', () => { assert.deepEqual(E.netto(), { links: ['C₃H₈', 'Br₂'], rechts: ['HBr', 'C₃H₇Br'] }); });
test('de boekhouding: per ronde één C₃H₈ en één Br₂ erin, één HBr en één C₃H₇Br eruit, en altijd precies één stokje', () => {
  for (let k = 0; k <= 2 * E.RONDES; k++) {
    const b = E.boek(k); assert.equal(b.radicalen, 1);
    assert.equal(b.gemaakt['HBr'] || 0, Math.ceil(k / 2)); assert.equal(b.gemaakt['C₃H₇Br'] || 0, Math.floor(k / 2));
    assert.equal(b.verbruikt['C₃H₈'] || 0, Math.ceil(k / 2)); assert.equal(b.verbruikt['Br₂'] || 0, Math.floor(k / 2));
    assert.equal(b.stokje, k % 2 ? 'C₃H₇·' : 'Br·');
  }
});
test('in elk beeld is er precies één stokje, en de tellers gaan nooit terug', () => {
  let vorig = [0, 0];
  for (const t of tijden(800)) {
    const svg = E.beeld(t).svg, nu = [+lees(svg, 'data-teller="HBr"').replace(' ×', ''), +lees(svg, 'data-teller="C₃H₇Br"').replace(' ×', '')];
    assert.equal(tel(svg, 'data-stokje'), 1, `t = ${t}`); assert.ok(nu[0] >= vorig[0] && nu[1] >= vorig[1] && nu[0] - nu[1] >= 0 && nu[0] - nu[1] <= 1); vorig = nu;
  }
  assert.deepEqual(vorig, [3, 3]);
  assert.match(E.beeld(0).svg, /data-deeltje="Br·"/); assert.match(E.beeld(1 / 3).svg, /data-deeltje="C₃H₇·"/); assert.match(E.beeld(2 / 3).svg, /data-deeltje="Br·"/);
  assert.equal(lees(E.beeld(1 / 3).svg, 'data-teller="HBr"'), '1 ×'); assert.equal(lees(E.beeld(2 / 3).svg, 'data-teller="C₃H₇Br"'), '1 ×');
});

/* ---------- De rij bij de kassa ---------- */
test('de traagste stap bepaalt wat er buiten komt', () => {
  assert.deepEqual(K.winkel({ pakkers: 2, kassa: 4 }), { gepakt: 12, buiten: 4, rijGroei: 8, traagste: 'kassa' });
  for (let p = 1; p <= 10; p++) for (let k = 1; k <= 12; k++) { const w = K.winkel({ pakkers: p, kassa: k }); assert.equal(w.buiten, Math.min(w.gepakt, k)); assert.equal(w.gepakt - w.buiten, w.rijGroei); }
});
test('meer pakkers: langere rij, evenveel naar buiten; snellere kassa: meer naar buiten', () => {
  const [a, b, c] = K.STANDAARD.beelden.map(x => K.winkel(x));
  assert.equal(b.buiten, a.buiten); assert.ok(b.gepakt > a.gepakt && K.getekendeRij(b) > K.getekendeRij(a)); assert.equal(c.gepakt, a.gepakt); assert.equal(c.buiten, 2 * a.buiten);
});
test('het beeld volgt het model: pakkers, staven en getallen', () => {
  const b = (svg, naam) => +svg.match(new RegExp(`data-staaf="${naam}"[^>]* width="([\\d.]+)"`))[1];
  const beelden = [1 / 3, 2 / 3, 1].map(t => K.beeld(t).svg);
  K.STANDAARD.beelden.forEach((x, i) => {
    const w = K.winkel(x), svg = beelden[i];
    assert.equal(tel(svg, 'data-pakker '), x.pakkers); assert.equal(+lees(svg, 'data-getal="gepakt"'), w.gepakt); assert.equal(+lees(svg, 'data-getal="buiten"'), w.buiten);
    assert.equal(tel(svg, 'data-rij '), K.getekendeRij(w)); assert.ok(Math.abs(b(svg, 'buiten') / b(svg, 'gepakt') - w.buiten / w.gepakt) < .01);
  });
  assert.ok(Math.abs(b(beelden[0], 'buiten') - b(beelden[1], 'buiten')) < .05); assert.ok(b(beelden[2], 'buiten') > 1.9 * b(beelden[0], 'buiten'));
  assert.equal(tel(K.beeld(0).svg, 'data-staaf'), 0);   // het eerste beeld heeft nog geen getallen
});
