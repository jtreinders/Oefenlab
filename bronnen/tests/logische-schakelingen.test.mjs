// Tests voor site/techniek/logische-schakelingen (rekenkern en vragen). Draai: node --test bronnen/tests/logische-schakelingen.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/techniek/logische-schakelingen/kern.js';
import * as Q from '../../site/techniek/logische-schakelingen/vragen.js';

test('poorten volgen hun waarheidstabel', () => {
  const rij = t => [[0, 0], [0, 1], [1, 0], [1, 1]].map(x => K.poort(t, x)).join('');
  assert.equal(rij('AND'), '0001'); assert.equal(rij('OR'), '0111'); assert.equal(rij('NAND'), '1110');
  assert.equal(rij('NOR'), '1000'); assert.equal(rij('XOR'), '0110'); assert.equal(rij('XNOR'), '1001');
  assert.equal(K.poort('NOT', [0]), 1);
});

test('formules inlezen in veel notaties', () => {
  const zelfde = ['¬A + B·C', "A' + BC", '!A | B&C', 'NIET A OF B EN C', 'not a or b and c', 'A̅ + B·C'];
  const ref = K.leesFormule(zelfde[0]);
  for (const s of zelfde) assert.ok(K.gelijk(K.leesFormule(s), ref), s);
  assert.equal(K.tabel(K.leesFormule('A ⊕ B')).join(''), '0110');
  assert.equal(K.tabel(K.leesFormule('A NOR B')).join(''), '1000');
  assert.throws(() => K.leesFormule('(A + B'), /haakje/);
  assert.throws(() => K.leesFormule('A + '), /te vroeg/);
  assert.throws(() => K.leesFormule('A # B'), /teken/);
});

test('schrijven en weer inlezen geeft dezelfde functie', () => {
  for (const s of ['¬(A·B) + C', 'A·(B + C)', '¬(A + B)·C', 'A ⊕ B ⊕ C', '¬¬A', "(A+B)'C"]) {
    const f = K.leesFormule(s);
    assert.ok(K.gelijk(K.leesFormule(K.schrijf(f)), f), s + ' → ' + K.schrijf(f));
  }
});

test('formule naar schakeling rekent hetzelfde', () => {
  for (const s of ['¬(A·B) + C', 'A·B·C', '¬(A + B + C)', 'A ⊕ ¬B', '¬A·B + A·¬B']) {
    const f = K.leesFormule(s), net = K.naarSchakeling(f), vars = K.letters(f);
    for (const e of K.omgevingen(vars)) assert.equal(K.evalueer(net, e).Q, K.waarde(f, e), s);
  }
  // ketens worden één poort met meer ingangen
  assert.equal(K.naarSchakeling(K.leesFormule('A·B·C')).filter(k => k.t === 'AND').length, 1);
  assert.equal(K.naarSchakeling(K.leesFormule('¬(A+B)')).filter(k => k.t === 'NOR').length, 1);
});

test('systeembordblokken: comparator, geheugencel, teller', () => {
  const net = [{id: 'S', t: 'sensor'}, {id: 'C', t: 'comp', in: ['S'], ref: 2.5}, {id: 'L', t: 'uit', in: ['C']}];
  assert.equal(K.evalueer(net, {S: 3}).L, 1); assert.equal(K.evalueer(net, {S: 2}).L, 0);
  const mem = [{id: 'S', t: 'in'}, {id: 'R', t: 'in'}, {id: 'M', t: 'mem', in: ['S', 'R']}], st = {};
  assert.equal(K.evalueer(mem, {S: 1}, st).M, 1);
  assert.equal(K.evalueer(mem, {S: 0}, st).M, 1, 'onthoudt na loslaten');
  assert.equal(K.evalueer(mem, {R: 1}, st).M, 0);
  const tel = [{id: 'P', t: 'puls'}, {id: 'R', t: 'in'}, {id: 'T', t: 'teller', in: ['P', 'R'], mod: 16}, {id: 'b2', t: 'bit', in: ['T'], bit: 2}], s2 = {};
  for (let i = 0; i < 5; i++) { K.evalueer(tel, {P: 1}, s2); K.evalueer(tel, {P: 0}, s2); }
  const v = K.evalueer(tel, {P: 0}, s2);
  assert.equal(v.T, 5); assert.equal(v.b2, 1);
  assert.equal(K.evalueer(tel, {R: 1}, s2).T, 0);
  // onbekend blok geeft onbekende uitgang, geen fout
  assert.equal(K.evalueer([{id: 'A', t: 'in'}, {id: 'X', t: '?', in: ['A']}, {id: 'L', t: 'uit', in: ['X']}], {A: 1}).L, undefined);
});

test('vereenvoudigen geeft een gelijke en kleinste formule', () => {
  const geval = (n, enen, dc, termen) => {
    const imp = K.vereenvoudig(n, enen, dc), vars = ['A', 'B', 'C', 'D'].slice(0, n);
    const f = K.leesFormule(K.somTekst(imp, vars));
    K.omgevingen(vars).forEach((e, m) => { if (!dc.includes(m)) assert.equal(K.waarde(f, e), enen.includes(m) ? 1 : 0); });
    assert.equal(imp.length, termen, K.somTekst(imp, vars));
  };
  geval(3, [0, 1, 2, 3], [], 1);          // ¬A
  geval(3, [1, 3, 5, 7], [], 1);          // C
  geval(3, [0, 2, 5, 7], [], 2);          // ¬A¬C + AC
  geval(4, [0, 2, 8, 10], [], 1);         // ¬B¬D (hoeken)
  geval(4, [1, 3, 7, 11, 15], [0, 2, 5], 2);
  assert.equal(K.somTekst(K.vereenvoudig(3, [3, 7]), ['A', 'B', 'C']), 'B·C');
});

test('karnaugh-indeling in Gray-code', () => {
  const k = K.karnaugh(4);
  assert.deepEqual(k.kols, ['00', '01', '11', '10']);
  assert.equal(k.vak(2, 3), 0b1110);
  const k3 = K.karnaugh(3);
  assert.deepEqual(k3.rijen, ['0', '1']); assert.equal(k3.vak(1, 2), 0b111);
});

test('flipflops, tellers en toestandsmachines', () => {
  assert.equal(K.ffVolgende('JK', 0, {J: 1, K: 1}), 1);
  assert.equal(K.ffVolgende('JK', 1, {J: 0, K: 0}), 1);
  assert.equal(K.ffVolgende('T', 1, {T: 1}), 0);
  assert.equal(K.ffVolgende('D', 1, {D: 0}), 0);
  assert.equal(K.ffActie('SR', {S: 1, R: 1}), 'verboden');
  assert.equal(K.tellerNa(7, 3, {mod: 8}), 2);
  assert.equal(K.tellerNa(1, 3, {mod: 10, op: false}), 8);
  assert.equal(K.fsmNa(Q.MACHINES[0], 'S0', [1, 1, 0, 1, 1]), 'S2');
  assert.equal(K.leesGetal('0b1010', 2), 10); assert.equal(K.leesGetal('ff', 16), 255); assert.ok(Number.isNaN(K.leesGetal('12', 2)));
});

test('rekenregels: goed is gelijk, afleiders niet', () => {
  for (const r of Q.REKENREGELS) {
    const f = K.leesFormule(r.f);
    assert.ok(K.gelijk(f, K.leesFormule(r.goed)), r.f + ' = ' + r.goed);
    for (const x of r.fout) assert.ok(!K.gelijk(f, K.leesFormule(x)), r.f + ' ≠ ' + x);
  }
});

/** Lost een vraag op met de rekenkern en controleert dat het goede antwoord goed wordt gerekend. */
function goedAntwoord(st) {
  if (st.soort === 'keuze') return st.goed;
  if (st.soort === 'getal') return st.grondtal === 2 ? K.bin(st.antwoord, st.bits || 1) : st.antwoord.toString(st.grondtal);
  if (st.soort === 'tabel' || st.soort === 'kmap') return st.antwoord;
  if (st.soort === 'formule') return K.somTekst(K.vereenvoudig(st.vars.length, st.enen, st.dc), st.vars);
}
test('elke vraag van elk niveau is op te lossen en goed na te kijken', () => {
  let s = 12345; Q.zetToeval(() => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648));
  for (const niv of [1, 2, 3]) for (const L of Q.LEERPAD[niv]) for (let i = 0; i < 60; i++) {
    const q = L.gen();
    assert.ok(q.ask && q.big && q.beeld && q.stappen.length, `${niv}.${L.id}`);
    for (const st of q.stappen) {
      assert.ok(st.titel, `${niv}.${L.id} stap zonder titel`);
      if (st.soort === 'keuze') {
        assert.ok(st.goed >= 0 && st.opties.length >= 2, `${niv}.${L.id} ${st.titel}: ${st.opties}`);
        assert.equal(new Set(st.opties).size, st.opties.length, `${niv}.${L.id} dubbele opties`);
      }
      assert.ok(Q.controleer(st, goedAntwoord(st)).ok, `${niv}.${L.id}: ${st.titel} ${JSON.stringify(st).slice(0, 200)}`);
    }
    if (q.beeld.net) K.evalueer(q.beeld.net, q.beeld.inp || {}, {});
  }
  Q.zetToeval();
});

test('vragen 2.2: alle afleiders zijn echt anders dan de goede formule', () => {
  let s = 7; Q.zetToeval(() => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648));
  for (let i = 0; i < 80; i++) {
    const q = Q.LEERPAD[2][1].gen(), st = q.stappen[1], goed = K.leesFormule(st.opties[st.goed]);
    st.opties.forEach((o, j) => { if (j !== st.goed) assert.ok(!K.gelijk(K.leesFormule(o), goed), o); });
    assert.ok(st.opties.length >= 3, st.opties.join(' | '));
  }
  Q.zetToeval();
});

test('nakijken van formules: te lang, fout en vormfouten', () => {
  const st = {soort: 'formule', vars: ['A', 'B', 'C'], enen: [3, 7], dc: [], maxTermen: 1, maxLetters: 2};
  assert.ok(Q.controleer(st, 'BC').ok);
  assert.equal(Q.controleer(st, '¬A·B·C + A·B·C').bijna, true);
  assert.equal(Q.controleer(st, 'A·B').ok, false);
  assert.equal(Q.controleer(st, 'B·D').opnieuw, true);
  assert.equal(Q.controleer(st, '(B').opnieuw, true);
  assert.equal(Q.controleer({soort: 'getal', grondtal: 2, antwoord: 5, bits: 4}, '101').opnieuw, true);
  assert.ok(Q.controleer({soort: 'getal', grondtal: 2, antwoord: 5, bits: 4}, '0101').ok);
});

test('na 3 fouten: het getoonde goede antwoord wordt zelf goed gerekend (audit r3)', () => {
  for (const niv of [1, 2, 3]) for (const L of Q.LEERPAD[niv]) for (let i = 0; i < 80; i++) {
    const q = L.gen();
    for (const st of q.stappen) if (st.soort !== 'keuze') {
      const g = Q.goedeInvoer(st), r = Q.controleer(st, g);
      assert.ok(r.ok, `niveau ${niv}, ${L.title}, ${st.soort}: ${JSON.stringify(g)} → ${JSON.stringify(r)}`);
    }
  }
});

test('waarheidstabel: lege vakjes tellen niet als 0 (#1594)', () => {
  const st = {soort: 'tabel', kop: ['A', 'B', 'Q'], rijen: [[0, 0], [0, 1], [1, 0], [1, 1]], antwoord: [0, 0, 0, 1]};
  const leeg = Q.controleer(st, [null, null, null, null]);
  assert.ok(!leeg.ok && leeg.opnieuw, 'helemaal leeg is een vormfout, geen half-goed antwoord');
  const deels = Q.controleer(st, [0, null, 0, 1]);
  assert.ok(!deels.ok && deels.opnieuw && /1 vakje/.test(deels.melding));
  assert.ok(Q.controleer(st, [0, 0, 0, 1]).ok);
  assert.ok(!Q.controleer(st, [0, 0, 1, 1]).ok && !Q.controleer(st, [0, 0, 1, 1]).opnieuw);
});
