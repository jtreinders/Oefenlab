import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import { dag, datum, legePlanning, leesPlanning, verdeel } from '../../site/leren/planner/model.js';
import { leegWerkblad, leesWerkblad, uitBank, matrijs, vulMatrijs, controleer } from '../../site/toetslab/matrijs/model.js';
import { indexeer, leesvaardigheden, zoek } from '../../site/nederlands/tekstenbank/model.js';

test('planner: kalender rekent ook bij schrikkeljaar en zomer/wintertijd', () => {
  assert(Number.isNaN(dag('2026-02-29')));
  assert.equal(datum(dag('2028-02-28') + 1), '2028-02-29');
  assert.equal(datum(dag('2026-10-25') + 1), '2026-10-26');
});

test('planner: spreidt, respecteert dagbudget en behoudt afgevinkte sessies', () => {
  const planning = legePlanning();
  planning.tijd = [15, 0, 30, 0, 15, 15, 0];
  planning.doelen = ['a', 'b'].map(id => ({
    id, titel: id, minuten: 15, herhalingen: 3, toets: '2027-01-14', lab: 'stoffenlab'
  }));
  const eerder = { doel: 'a', ronde: 1, datum: '2027-01-04', minuten: 15, klaar: true };
  planning.taken = [eerder];
  const resultaat = verdeel(planning, '2027-01-04');
  assert.deepEqual(resultaat.gemist, []);
  assert.equal(resultaat.taken.length, 6);
  assert(resultaat.taken.includes(eerder));
  for (const [iso, taken] of Map.groupBy(resultaat.taken, t => t.datum)) {
    const weekdag = (dag(iso) + 3) % 7;
    assert(taken.reduce((n, t) => n + t.minuten, 0) <= planning.tijd[weekdag]);
    assert(iso < '2027-01-14');
    assert.equal(new Set(taken.map(t => t.doel)).size, taken.length);
  }
  planning.taken = resultaat.taken;
  assert.deepEqual(leesPlanning(JSON.parse(JSON.stringify(planning)), new Set(['stoffenlab'])), planning);
  assert.throws(() => leesPlanning(planning, new Set()), /geldige studieplanning/);
  planning.tijd.fill(0);
  assert.equal(verdeel(planning, '2027-01-04').gemist.length, 5);
});

test('planner: vroege toets krijgt beschikbare plek, nieuwe sessies beginnen vóór de toets', () => {
  const planning = legePlanning();
  planning.tijd.fill(10);
  planning.doelen = [
    { id: 'later', titel: 'Later', minuten: 10, herhalingen: 2, toets: '2027-01-10', lab: '' },
    { id: 'eerst', titel: 'Eerst', minuten: 10, herhalingen: 3, toets: '2027-01-05', lab: '' }
  ];
  const resultaat = verdeel(planning, '2027-01-04');
  assert.equal(resultaat.taken[0].doel, 'eerst');
  assert.equal(resultaat.gemist.filter(t => t.doel === 'eerst').length, 2);
});

test('Toetslab-pilot: alle vragen valide, onafhankelijke indelingen en deelpunten', async () => {
  const bestand = new URL('../toetslab/src/banken/leerstrategieen.vragen.js', import.meta.url);
  let bank;
  runInNewContext(await readFile(bestand, 'utf8'), { TOETSLAB: { add: b => { bank = b; } } });
  // JSON normaliseert arrays uit de afzonderlijke VM-context.
  const { vragen, overgeslagen } = uitBank(JSON.parse(JSON.stringify(bank)), v => v ?? '');
  assert.equal(overgeslagen, 0);
  assert.equal(vragen.length, 28);
  assert.equal(new Set(vragen.map(v => v.id)).size, 28);
  assert(vragen.some(v => v.rtti !== v.obit && v.obit));
  assert(vragen.filter(v => v.type === 'open').every(v => v.punten === 2));
  assert.deepEqual([...new Set(vragen.map(v => v.moeilijkheid))].sort(), [1, 2, 3]);
  const werk = { ...leegWerkblad(), vragen, gekozen: vragen.map(v => v.id) };
  assert.deepEqual(leesWerkblad(werk), werk);
  assert.equal(controleer(werk, vragen).punten, 36);
  assert.equal(controleer(werk, vragen).obitDekking, 4);
  assert.throws(() => leesWerkblad({ ...werk, gekozen: ['onbekend'] }), /selectie/);
  assert.throws(() => leesWerkblad({ ...werk, vragen: [...vragen, vragen[0]] }), /selectie/);
  const open = vragen.find(v => v.type === 'open');
  assert.throws(() => leesWerkblad({ ...werk, vragen: [{ ...open, punten: 7 }], gekozen: [] }), /puntenverdeling/);
});

test('matrijs telt vraagfamilies, respecteert filters en verplaatst zo nodig een kandidaat', () => {
  const vraag = (id, familie, leerdoel) => ({ id, familie, leerdoel, moeilijkheid: 1, punten: 2 });
  const a = vraag('a', 'f1', 'A');
  const b = vraag('b', 'f2', 'A');
  const c = vraag('c', 'f1', 'B');
  const werk = { ...leegWerkblad(), vragen: [a, b, c],
    doelen: ['A', 'B'].map(leerdoel => ({ leerdoel, moeilijkheid: 1, aantal: 1 })) };
  assert.equal(matrijs(werk)[0].families.size, 2);
  assert.deepEqual(new Set(vulMatrijs(werk, werk.vragen).ids), new Set(['b', 'c']));
  assert.equal(vulMatrijs(werk, [a, c]).gemist, 1);
  assert.equal(vulMatrijs({ ...werk, gekozen: ['a'] }, [b, c]).gemist, 1);
});

test('tekstenbank: drie nieuwe routes, acht vaardigheden, herkomst en stabiele opgaven', async () => {
  const data = JSON.parse(await readFile(new URL('../../site/nederlands/tekstenbank/data/tekstenbank.json', import.meta.url), 'utf8'));
  const index = indexeer(data);
  const oefeningen = zoek(index, { selectie: 'met-opdracht' });
  assert.equal(oefeningen.length, 150);
  for (const route of ['op-weg-1f', '1f', '2f']) {
    const selectie = 'oefenteksten-' + route;
    assert.equal(zoek(index, { selectie }).length, 50);
    for (const vaardigheid of Object.keys(leesvaardigheden)) assert(zoek(index, { selectie, vaardigheid }).length >= 5);
    assert.deepEqual([...new Set(zoek(index, { selectie }).map(t => t.primair_tekstdoel))].sort(),
      ['activeren', 'amuseren', 'beschouwen', 'informeren', 'instrueren', 'overtuigen']);
  }
  for (const record of oefeningen) {
    assert.equal(record.herkomst, 'originele oefentekst');
    assert.equal(record.licentie, 'CC0-1.0');
    assert(record.oefening.opdracht && record.oefening.modelantwoord && record.bron_url);
  }
  assert.equal(zoek(index, { selectie: 'op-weg-1f', herkomst: 'authentiek' }).length, 10);
});
