// A4b.2 — regionale scènes: contract, eerlijkheid en geografische plausibiliteit. Zonder browser.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {valideerScene, modelInvoer, instelbaar} from '../beeld/scene-contract.mjs';
import {SCENES} from '../beeld/scenes.mjs';
import {REGIOSCENES, _vormen} from '../beeld/regioscenes.mjs';
import {laagPlan} from '../beeld/panorama.mjs';
import {maakHoogteveld} from '../beeld/procedureel.mjs';
import {LOCATIES, locatie} from '../klimaatlocaties.mjs';

const velden = new Map();
const veld = s => { if (!velden.has(s.id)) velden.set(s.id, maakHoogteveld(s.illustratie.geometrie.spec)); return velden.get(s.id); };
const vormen = s => new Set(Object.values(s.illustratie.vegetatie.sprites).map(v => v.vorm));
const n = i => j => ((Math.sin((i * 31 + j) * 12.9898) * 43758.5453) % 1 + 1) % 1;

test('regionale scènes: geldig contract, eigen locatie, geen rekenmodel en geen schuiven', () => {
  assert.ok(REGIOSCENES.length >= 2);
  for (const s of REGIOSCENES) {
    assert.deepEqual(valideerScene(s, LOCATIES), [], s.id);
    assert.equal(SCENES[s.id], s);
    assert.ok(locatie(s.geo.locatie), `${s.id} verwijst naar het register`);
    assert.equal(s.model.koppeling, 'geen');
    assert.equal(modelInvoer(s, {rv: 90, berghoogte: 2000}), null, 'de stuwingsregenkern rekent niet voor deze regio');
    assert.deepEqual(instelbaar(s), {});
    assert.notEqual(s.animatie.weer, 'model');
    assert.match(s.didactiek.afbakening, /niet berekend|niets berekend/);
    assert.equal(s.illustratie.zee.aanwezig, locatie(s.geo.locatie).landschap.kust);
    laagPlan(s);
  }
});

test('Amazone: vlak laagland, grote rivier en kronkelmeer, regenwoud zonder naaldbomen', () => {
  const s = SCENES.amazone, v = veld(s), {AM, amU} = _vormen;
  let max = 0; for (let i = 0; i < v.z.length; i++) max = Math.max(max, v.z[i]);
  assert.ok(max < 40, `laagland: hoogste tekenwaarde ${max.toFixed(1)}`);
  // De rivier loopt over de hele breedte en ligt het laagst.
  for (let x = 0; x < 1600; x += 50) {
    const d = AM.rivierD(x); assert.ok(s.illustratie.water.plek(x, d), `rivier bij x=${x}`);
    assert.ok(v.punt(x, d).z <= v.punt(x, Math.max(0, d - .2)).z + 1e-6, 'rivier ligt lager dan het bos erachter');
  }
  assert.ok([...Array(400)].some((_, i) => s.illustratie.water.plek(900 + i, .8)?.stijl === 'meer'), 'kronkelmeer aanwezig');
  const soorten = vormen(s);
  assert.ok(soorten.has('kroon') && soorten.has('palm') && !soorten.has('naald') && !soorten.has('acacia'));
  // Geen bomen in de rivier; het bos is dicht.
  let bomen = 0;
  for (let i = 0; i < 4000; i++) { const x = n(i)(1) * 1600, d = n(i)(2); const k = s.illustratie.vegetatie.kies(x, d, 0, 0, n(i)); if (amU(x, d) < 1) assert.equal(k, null); else if (k) bomen++; }
  assert.ok(bomen > 3000, `dicht bos: ${bomen}`);
  assert.equal(s.animatie.processen.transpiratie.status, 'zoals-getekend');
});

test('Sahara: plateau, tafelbergen en duinen; geen permanent water; planten alleen bij het wadi', () => {
  const s = SCENES.sahara, v = veld(s), {SA, saU, saErg} = _vormen;
  // Plateau achter de rand hoger dan de vlakte ervoor.
  for (let x = 100; x < 1600; x += 150) { const r = SA.rand(x); assert.ok(v.punt(x, r - .05).z > v.punt(x, r + .1).z + 80, `plateaurand bij x=${x}`); }
  // Duinen: grote hoogteverschillen in de zandzee, vlak op de grindvlakte.
  const spreiding = (x0, x1, d) => { const h = []; for (let x = x0; x < x1; x += 5) h.push(v.punt(x, d).z); return Math.max(...h) - Math.min(...h); };
  assert.ok(saErg(1400, .7) > .9 && spreiding(1300, 1600, .7) > 25, 'duinen in de zandzee');
  assert.ok(spreiding(100, 300, .75) < 15, 'grindvlakte is vlak');
  // Alle oppervlaktewater is een droog bed.
  let wadi = 0;
  for (let x = 0; x < 1600; x += 4) for (let d = 0; d <= 1; d += .02) { const w = s.illustratie.water.plek(x, d); if (w) { wadi++; assert.equal(w.stijl, 'droog'); } }
  assert.ok(wadi > 100);
  const soorten = vormen(s);
  assert.ok(!soorten.has('kroon') && !soorten.has('palm') && !soorten.has('naald'));
  // Bomen staan alleen langs het wadi.
  for (let i = 0; i < 6000; i++) { const x = n(i)(1) * 1600, d = .45 + n(i)(2) * .55; const k = s.illustratie.vegetatie.kies(x, d, 0, 0, n(i)); if (k?.soort === 'acacia') assert.ok(saU(x, d) < 2.4); }
  assert.equal(s.animatie.weer, 'geen');
  assert.equal(s.animatie.processen.afstroming.status, 'zeldzaam');
});

test('regio\'s zijn wezenlijk verschillend, niet alleen anders gekleurd', () => {
  const [a, b] = [SCENES.amazone, SCENES.sahara];
  const va = veld(a), vb = veld(b);
  const top = v => { let m = 0; for (let i = 0; i < v.z.length; i += 7) m = Math.max(m, v.z[i]); return m; };
  assert.ok(top(vb) > 3 * top(va), 'ander reliëf: plateau tegenover laagland');
  assert.notDeepEqual([...vormen(a)].sort(), [...vormen(b)].sort());
  assert.notEqual(a.animatie.weer, b.animatie.weer);
});

test('hoogteveld: voorrand loopt uit naar de bodem en verborgen delen worden herkend', () => {
  for (const s of REGIOSCENES) {
    const v = veld(s);
    for (let x = 0; x < 1600; x += 40) assert.ok(Math.abs(v.punt(x, 1).z) < 1e-6, `${s.id}: voorrand vlak`);
    for (let x = 0; x < 1600; x += 40) assert.ok(v.zichtbaar(x, 1), 'voorste rij altijd zichtbaar');
  }
  // Achter een hoge rand (plateau van voren gezien) is laag terrein verborgen.
  const v = maakHoogteveld({horizon: 500, rijen: 100, hoogte: (x, d) => d > .5 && d < .55 ? 300 : 0});
  assert.equal(v.zichtbaar(800, .3), false); assert.equal(v.zichtbaar(800, .8), true);
});
