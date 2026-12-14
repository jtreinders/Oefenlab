import {test} from 'node:test';
import assert from 'node:assert/strict';
import {breukenwerk, lab} from '../../site/rekenen/klassieke-breuken.js';

test('gelijknamig maken gebruikt het kleinste gemeenschappelijke veelvoud', () => {
  const werk = breukenwerk({soort:'kgv',a:5,b:12,c:7,d:18});
  assert.deepEqual(werk.uitkomst, [[15,36],[14,36]]);
  assert.equal(werk.stappen[0].antwoord, 36);
  assert.match(werk.stappen[0].tekst, /2² × 3²/);
});

test('alle bewerkingen houden gehele tellers en noemers', () => {
  const som = (soort,a,b,c,d) => breukenwerk({soort,a,b,c,d}).uitkomst;
  assert.deepEqual(som('op',3,8,1,6),[13,24]);
  assert.deepEqual(som('af',1,12,5,8),[-13,24]);
  assert.deepEqual(som('af',1,2,2,4),[0,1]);
  assert.deepEqual(som('keer',2,3,3,8),[1,4]);
  assert.deepEqual(som('deel',3,4,2,5),[15,8]);
  assert.equal(som('vergelijk',1,2,2,4),'=');
  assert.equal(som('vergelijk',99,98,98,99),'>');
  assert.deepEqual(som('drie',6,4,10),[15,1]);
  assert.deepEqual(som('drie',8,3,5),[40,3]);
  assert.throws(() => som('deel',1,3,0,9));
  assert.throws(() => som('op',1,0,0,9));
});

test('regel van drieën geeft een bedrag in euro en centen', () => {
  const precies = breukenwerk({soort:'drie',a:6,b:4,c:10});
  assert.equal(precies.slot, 'Uitkomst: € 15,00.');
  assert.equal(precies.stappen.at(-1).antwoord, '15,00');
  const afgerond = breukenwerk({soort:'drie',a:70,b:3,c:1});
  assert.equal(afgerond.slot, 'Uitkomst: ongeveer € 23,33.');
  assert.doesNotMatch(`${afgerond.slot} ${afgerond.nu}`, /\d+\/\d+ euro/);
});

test('aftrekken met uitkomst 0 vraagt geen ggd met 0', () => {
  const werk = breukenwerk({soort:'af',a:1,b:2,c:2,d:4});
  assert(werk.stappen.every(s => !/grootste gehele getal/.test(s.vraag)));
});

test('oefenreeks: aftrekken is positief en prijzen zijn hele centen', () => {
  for (let i = 0; i < 5000; i++) {
    const af = lab.oefen('op', 2*i + 1);
    assert.equal(af.soort, 'af');
    assert(af.a * af.d > af.c * af.b, JSON.stringify(af));
    const [t] = breukenwerk(af).uitkomst;
    assert(t > 0);
    const drie = lab.oefen('drie', i);
    assert.equal((100 * drie.a * drie.c) % drie.b, 0, JSON.stringify(drie));
    const werk = breukenwerk(drie);
    assert.match(werk.slot, /^Uitkomst: € \d+,\d\d\.$/);
    assert.doesNotMatch(werk.nu + werk.stappen.map(s => s.tekst).join(' '), /\d+\/\d+ euro/);
  }
});

test('alle leerpad- en vrije voorbeelden bouwen een geldig rekenblad', () => {
  for (const v of lab.voorbeelden) assert(breukenwerk(v.waarden).stappen.length >= 2);
  for (const les of lab.lessen) for (let i = 0; i < 10; i++) assert(breukenwerk(lab.oefen(les.id,i)).stappen.length >= 2);
});
