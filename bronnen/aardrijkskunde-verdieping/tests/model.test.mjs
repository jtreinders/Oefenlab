import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as model from '../../../site/aardrijkskunde/verdieping/model.js';
import { defaults, proeven } from '../../../site/aardrijkskunde/verdieping/inhoud.js';
import { vragen } from '../../../site/aardrijkskunde/verdieping/vragen.js';
import { klimaatstations } from '../../weerlab/klimaatstations.mjs';
import { schaal } from '../../weerlab/klimaatdiagram.mjs';
import { LOCATIES } from '../../weerlab/klimaatlocaties.mjs';

const run = (key, values = {}) => model[key]({ ...defaults(proeven[key]), ...values });
const add = series => series.reduce((sum, n) => sum + n, 0);
const nearly = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);

test('CBS: leeftijdsopbouw, eindstand en jaarsaldi sluiten onafhankelijk aan', async () => {
  const file = new URL('../../../site/aardrijkskunde/bevolkingslab/cbs.json', import.meta.url);
  const cbs = JSON.parse(await readFile(file, 'utf8'));
  assert.equal(cbs.years.at(-1).year, 2026);
  assert.equal(cbs.years.at(-1).flow.end, 18130208);
  for (const { men, women, flow, oldest } of cbs.years) {
    assert.equal(oldest, 100);
    assert.equal(men.length, 21);
    assert.equal(women.length, 21);
    assert.equal(add(men) + add(women), flow.end);
    assert.equal(flow.end - flow.begin, flow.growth);
    assert.equal(flow.born - flow.died + flow.in - flow.out + flow.correction, flow.growth);
  }
  for (const [a, b] of cbs.years.slice(1).map((b, i) => [cbs.years[i], b])) {
    if (b.year === a.year + 1) assert.equal(a.flow.end, b.flow.begin);
  }
});

test('Transitie: uitgestelde daling vergroot natuurlijke groei en cohortvoorraden kloppen', () => {
  const early = run('transitie', { uitstel: 0, jaar: 35 });
  const late = run('transitie', { uitstel: 35, jaar: 35 });
  assert.equal(early.reeks[0].total, late.reeks[0].total);
  assert.ok(late.now.total > early.now.total);
  assert.ok(late.now.birthRate > early.now.birthRate);
  for (const state of early.reeks) {
    assert.equal(add(state.bands.flat()), state.total);
    assert.ok(state.young + state.old <= 100);
  }
});

test('Migratie: gesloten regio, woningbouw remt uitloop, dichtheid bespaart ruimte', () => {
  const dense = run('migratie', { wonen: 2500 });
  const spread = run('migratie', { wonen: 0, dichtheid: 25 });
  const compact = run('migratie', { wonen: 0, dichtheid: 100 });
  for (const r of [dense, spread, compact]) {
    for (const { dorp, stad, rand } of r.reeks) assert.equal(dorp + stad + rand, 100000);
  }
  assert.ok(dense.rand < spread.rand);
  assert.equal(compact.rand, spread.rand);
  nearly(compact.ruimte * 4, spread.ruimte);
});

test('Weer: dauwpunt, vochtgrens, frontpassage en hogedruk', () => {
  const dry = run('weer', { rv: 25, passage: 50 });
  const wet = run('weer', { rv: 100, passage: 50 });
  assert.equal(dry.cloud, 0);
  nearly(wet.cloudBase, 0);
  assert.ok(wet.cloud > dry.cloud);
  assert.ok(wet.airLift > run('weer', { rv: 100, passage: 100 }).airLift);
  assert.equal(run('weer', { front: 'hoog', rv: 100 }).cloud, 0);
});

test('Klimaat: neutraal referentiepad, stralingsbehoud en traag zeeniveau', () => {
  const ref = run('klimaat', { co2: 280, reflectie: 0, jaar: 100 });
  assert.equal(ref.now.temp, 0);
  assert.equal(ref.now.thermal + ref.now.ice, 0);
  const warm = run('klimaat', { co2: 560, jaar: 100 });
  nearly(warm.reeks[50].forcing, 5.35 * Math.log(2));
  for (const r of warm.reeks) nearly(r.absorbed - r.outgoing, r.imbalance);
  assert.ok(warm.now.thermal > warm.reeks[50].thermal);
  assert.ok(run('klimaat', { co2: 560, terugkoppeling: 2.4 }).now.temp > run('klimaat', { co2: 560, terugkoppeling: 0 }).now.temp);
  assert.ok(run('klimaat', { co2: 280, reflectie: 1 }).now.temp < 0);
});

test('Rivier: transportbalans, erosiegrens en hoogwater', () => {
  const upper = run('rivier', { zone: 'boven', sediment: 15 });
  const lower = run('rivier', { zone: 'beneden', sediment: 90 });
  assert.ok(upper.power > lower.power);
  assert.ok(upper.erosion > 0);
  assert.ok(lower.deposited > 0);
  assert.equal(lower.erosion, 0);
  nearly(lower.carried + lower.deposited, 90);
  assert.equal(run('rivier', { zone: 'midden', debiet: 1500 }).flood, true);
});

test('Kust: zandbalans, richting en twee typen bescherming', () => {
  for (const bescherming of ['geen', 'strandhoofd', 'suppletie']) {
    for (const hoek of [-45, 0, 45]) {
      const r = run('kust', { hoek, bescherming, golf: 3.5 });
      assert.equal(r.west + r.east + r.dune, 44000 + r.supply);
      assert.equal(Math.sign(r.transport), Math.sign(hoek));
    }
  }
  assert.ok(run('kust', { bescherming: 'strandhoofd' }).transport < run('kust').transport);
  // Strandhoofd: aanwas aan de aanvoerzijde (stroomopwaarts), afslag aan de lijzijde.
  for (const hoek of [10, 26, 45]) {
    for (const golf of [.8, 1.8, 3.5]) {
      const oost = run('kust', { hoek, golf, bescherming: 'strandhoofd' });
      assert.ok(oost.west > 22000 && oost.east < 22000, `hoek ${hoek}: west moet aangroeien`);
      assert.ok(oost.west > run('kust', { hoek, golf }).west);
      const west = run('kust', { hoek: -hoek, golf, bescherming: 'strandhoofd' });
      assert.ok(west.east > 22000 && west.west < 22000, `hoek ${-hoek}: oost moet aangroeien`);
    }
  }
});

test('Gletsjer: positieve en negatieve balans, terugtrekken en verdwijnen', () => {
  const cold = run('gletsjer', { jaar: 80, sneeuw: 3, zomer: 0 });
  const warm = run('gletsjer', { jaar: 80, sneeuw: .2, zomer: 8 });
  const receding = run('gletsjer', { jaar: 25, sneeuw: .2, zomer: 5.2 });
  assert.ok(cold.length > cold.reeks[0].length);
  assert.ok(warm.equilibrium > cold.equilibrium);
  assert.equal(warm.volume, 0);
  assert.equal(warm.flow, 0);
  assert.ok(receding.length < receding.reeks[0].length && receding.flow > 0);
});

test('Bodem: waterbalans over alle texturen, verzadiging en bodembedekking', () => {
  for (const grond of ['zand', 'leem', 'klei']) {
    const bare = run('bodem', { grond, nat: 100, regen: 65, beheer: 'kaal' });
    const covered = run('bodem', { grond, nat: 100, regen: 65, beheer: 'gras' });
    assert.equal(bare.stored, 0);
    assert.ok(covered.erosion < bare.erosion);
    nearly(covered.stored + covered.drainage + covered.runoff, 65);
    assert.ok(covered.final <= covered.capacity);
  }
});

test('Handel: verlies en hergebruik sluiten aan op de vraag', () => {
  for (const grondstof of Object.keys(model.KETENS)) {
    const closed = run('handel', { grondstof, concentratie: 100, uitval: 100 });
    nearly(closed.arriving + closed.shortage, 100);
    assert.equal(closed.arriving, closed.secondary);
    assert.equal(closed.oceanUnits, 0);
  }
  assert.ok(run('handel', { route: 'kaap' }).oceanUnits > run('handel', { route: 'suez' }).oceanUnits);
  assert.ok(run('handel', { concentratie: 95 }).shortage > run('handel', { concentratie: 45 }).shortage);
});

test('Klimaatatlas: locatiecontract, bronperiode en gezamenlijke schaal voor vijf regio’s', () => {
  const stations = LOCATIES.map(({ id, coord }) => {
    const station = klimaatstations.points[id];
    assert.deepEqual(station.coord.slice(0, 2), coord);
    assert.match(station.header.range, /January 2001 - December 2025/);
    const { ANN, ...monthly } = station.precipitation;
    assert.equal(Object.keys(monthly).length, 12);
    assert.ok(Object.values(monthly).every(n => Number.isFinite(n) && n >= 0));
    return station;
  });
  const range = schaal(stations);
  for (const { temperature, precipitation } of stations) {
    assert.ok(Object.values(temperature).every(n => n >= range.low && n <= range.high));
    assert.ok(Object.values(precipitation).every(n => n <= range.rain));
  }
});

test('Alle presets en voorbeelden hebben geldige waarden en leveren eindige modeluitkomsten', () => {
  function check(result) {
    if (typeof result === 'number') assert.ok(Number.isFinite(result));
    else if (result !== null && typeof result === 'object') Object.values(result).forEach(check);
  }
  for (const [key, proef] of Object.entries(proeven)) {
    assert.ok(vragen[key].length >= 10);
    for (const v of vragen[key]) if (v.beeld) {
      for (const [name, value] of Object.entries(v.beeld.instellingen)) {
        const c = proef.controls.find(c => c.key === name);
        assert.ok(c && (c.options ? Object.hasOwn(c.options, value) : value >= c.min && value <= c.max), `${v.id}.${name}`);
      }
      check(run(key, v.beeld.instellingen));
    }
    for (const settings of [defaults(proef), ...proef.presets.map(([, p]) => p), ...proef.steps.map(step => step.settings)]) {
      for (const [parameter, value] of Object.entries(settings)) {
        const control = proef.controls.find(({ key }) => key === parameter);
        assert.ok(control, `${key}.${parameter}`);
        assert.ok(control.options ? Object.hasOwn(control.options, value)
          : value >= control.min && value <= control.max);
      }
      check(run(key, settings));
    }
  }
});

test('drukkaart: laag draait linksom naar binnen, hoog rechtsom naar buiten', () => {
  for (const front of ['koud', 'warm', 'hoog']) {
    assert.deepEqual(model.windpad(run('weer', { front, druk: 0 }), 100, 100), []);
    for (const druk of [1, 25]) {
      const [[xStart, yStart], , [xEnd, yEnd]] = model.windpad(run('weer', { front, druk }), 100, 100);
      assert.ok(xStart < 100 && xEnd < 100, 'pijl ligt ten westen van de kern');
      assert.equal(yEnd > yStart, front !== 'hoog', 'ten westen beweegt lucht rond een laag naar het zuiden');
      assert.equal(xEnd > xStart, front !== 'hoog', 'wind kruist aan de grond isobaren naar lagere druk');
    }
  }
});

test('rivier: 100 m³/s, verval 12 m/km en breedte 35 m geven 336,34 W/m²', () => {
  const rivier = run('rivier', { zone: 'boven', debiet: 100, helling: 100 });
  assert.equal(rivier.power.toFixed(2), '336.34');
  const stil = run('rivier', { zone: 'boven', debiet: 0, helling: 100, sediment: 28 });
  assert.equal(stil.capacity, 0);
  assert.equal(stil.deposited, 28);
  assert.equal(stil.erosion, 0);
});

test('Vragen: unieke id, drie opties met eigen feedback, en het beeld past bij het antwoord', () => {
  const alle = Object.values(vragen).flat();
  assert.equal(new Set(alle.map(v => v.id)).size, alle.length);
  for (const v of alle) {
    assert.ok(v.v && v.hint && v.uitleg, v.id);
    if (v.soort === 'getal') { assert.ok(Number.isFinite(v.antwoord), v.id); continue; }
    assert.equal(new Set([v.goed, ...v.fout.map(([o]) => o)]).size, 3, v.id);
  }
  const uit = id => { const [key, lijst] = Object.entries(vragen).find(([, l]) => l.some(v => v.id === id)); return run(key, lijst.find(v => v.id === id).beeld.instellingen); };
  assert.ok(uit('t-kruis').now.deathRate > uit('t-kruis').now.birthRate);
  assert.ok(uit('t-gat').now.birthRate > uit('t-gat').now.deathRate);
  assert.ok(uit('m-dik').heen > uit('m-dik').terug);
  assert.equal(uit('w-hoog').cloud, 0);
  assert.equal(uit('k-nul').now.temp, 0);
  assert.equal(uit('r-hoogwater').flood, true);
  assert.equal(uit('r-buiten').flood, false);
  assert.ok(uit('r-bank').deposited > 0);
  assert.equal(uit('u-recht').transport, 0);
  assert.ok(uit('u-hoofd').west > uit('u-hoofd').east);
  const ijs = uit('g-richting'); assert.ok(ijs.length < ijs.reeks[0].length && ijs.flow > 0);
  assert.ok(uit('b-afstroom').runoff > uit('b-afstroom').infiltrated);
  assert.ok(uit('b-zand').infiltrated > 5 * uit('b-zand').runoff);
});
