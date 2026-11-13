/* Snelle controle van de rekenkern van het Procentenlab.
   Draaien: node --test bronnen/procentenlab/kern.test.cjs */
const test = require('node:test'), assert = require('node:assert');
const K = require('../../site/wiskunde/procentenlab/kern.js');
globalThis.ProcentenKern = K;
require('../../site/wiskunde/procentenlab/beeld.js');
const B = globalThis.ProcentenBeeld;

test('getallen tonen en lezen', () => {
  assert.equal(K.fmt(1234.5), '1234,5');
  assert.equal(K.fmt(48067), '48 067');
  assert.equal(K.fmt(-3.25, 1), '−3,3');
  assert.equal(K.lees(' 12,5 % '), 12.5);
  assert.equal(K.lees('€ 1.250,50'), 1250.5);
  assert.equal(K.lees('−4.2'), -4.2);
  assert.ok(Number.isNaN(K.lees('twaalf')));
});

test('elke opgave klopt met zichzelf', () => {
  const r = K.maakRng(20261113), soorten = new Map();
  for (const L of K.LEVELS) for (let n = 0; n < 400; n++) {
    const q = K.maak(L.id, r), waar = `niveau ${L.id} (${q.tag}): ${q.ask} ${q.big}`;
    soorten.set(q.level + ':' + q.tag, 1);
    assert.ok(Number.isFinite(q.answer) && q.tol > 0, waar);
    assert.ok(q.ask && q.big && q.uit && q.kort && q.hint2 && q.opdracht, waar);
    assert.ok(!/NaN|undefined|null|Infinity/.test([q.ask, q.big, q.uit, q.kort, q.hint2, q.stap1.hint, q.stap1.vraag].join(' ')), waar);
    assert.equal(q.stap1.opties.filter(o => o.ok).length, 1, 'precies één goede keuze: ' + waar);
    assert.equal(new Set(q.stap1.opties.map(o => o.t)).size, q.stap1.opties.length, 'geen dubbele keuzes: ' + waar);
    assert.ok(q.stap1.opties.every(o => o.ok || o.fb), 'foute keuze zonder feedback: ' + waar);
    /* het afgeronde antwoord in Nederlandse notatie is goed */
    const dec = q.tol >= 0.5 ? 0 : q.tol >= 0.05 ? 1 : q.tol >= 0.005 ? 2 : 4;
    assert.equal(K.beoordeel(q, K.fmt(q.answer, dec)).status, 'goed', waar + ' → ' + K.fmt(q.answer, dec));
    assert.equal(K.beoordeel(q, String(K.rond(q.answer, 6))).status, 'goed', waar);
    /* elke bekende denkfout is fout en krijgt eigen feedback */
    for (const f of q.fouten) { const u = K.beoordeel(q, String(f.v)); assert.equal(u.status, 'fout', waar); assert.ok(q.fouten.some(g => g.msg === u.msg), waar); }
    assert.equal(K.beoordeel(q, '').status, 'leeg');
    assert.equal(K.beoordeel(q, 'abc').status, 'ongeldig');
    assert.equal(K.beoordeel(q, String(Math.abs(q.answer) * 3 + 1000)).status, 'fout', waar);
    /* het beeld vóór het antwoord verklapt het antwoord niet */
    const voor = B.teken(q.beeld), na = B.teken(q.beeldNa);
    assert.ok(voor.startsWith('<svg') && na.startsWith('<svg') && !/NaN|undefined/.test(voor + na), waar);
    assert.ok(!('schatting' in q.beeld), 'beeld verklapt de schatting: ' + waar);
    if (q.eenheid !== '%' && [1, 5, 6, 7].includes(q.level)) for (const rij of q.beeld.rijen || []) if ('waarde' in rij && rij.waarde !== null && !(rij.tekst || '').includes('?'))
      assert.ok(Math.abs(rij.waarde - q.answer) > q.tol, 'strook verklapt het antwoord: ' + waar);
    if ([2, 3, 8].includes(q.level)) assert.ok(String(q.beeld.verschil).includes('?'), 'verschil verklapt het antwoord: ' + waar);
  }
  assert.ok(soorten.size >= 19, 'te weinig soorten opgaven: ' + soorten.size);
});

test('teken telt bij twee veranderingen', () => {
  const r = K.maakRng(7); let gezien = 0;
  for (let n = 0; n < 300 && gezien < 20; n++) {
    const q = K.maak(5, r); if (!q.teken || q.answer >= 0) continue; gezien++;
    assert.equal(K.beoordeel(q, K.fmt(q.answer, 1)).status, 'goed');
    assert.match(K.beoordeel(q, K.fmt(-q.answer, 1)).msg, /teken/);
  }
  assert.ok(gezien > 0);
});

test('lineair schatten', () => {
  const P = [[2005, 42], [2010, 50], [2018, 66], [2022, 70]];
  assert.equal(K.schat(P, 1, 2, 2013), 56);
  assert.equal(K.schat(P, 2, 3, 2026), 74);
});
