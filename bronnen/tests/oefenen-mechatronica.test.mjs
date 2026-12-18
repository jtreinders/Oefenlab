// Modeltests voor "Oefenen op het model" in Robotica, Regeltechniek en Storingzoeken
// (gedeelde motor site/techniek/oefenen/, koppeling in de map van elk lab).
import test from 'node:test';
import assert from 'node:assert/strict';
import {sjablonen, modelvragen, maakVraag, maakRng, controleer, juistAntwoord, beschikbareStappen, metingen, fmt, STAPPEN} from '../../site/techniek/oefenen/motor.js';
import {modules as robotLessen} from '../../site/techniek/roboticalab/lessen.js';
import {koppel as robotKoppel} from '../../site/techniek/roboticalab/oefenvragen.js';
import {modules as regelLessen} from '../../site/techniek/regeltechnieklab/lessen.js';
import {koppel as regelKoppel, simuleer, naarModel} from '../../site/techniek/regeltechnieklab/oefenvragen.js';
import {defaults, initial, step} from '../../site/techniek/regeltechnieklab/model.js';
import {systems} from '../../site/techniek/storingsdiagnoselab/scenarios.js';
import {oefenvragenVoor, bewijs, storingStappen} from '../../site/techniek/storingsdiagnoselab/oefenvragen.js';

const alle = [
  ...robotLessen.map(m => ({lab: 'robotica', module: robotKoppel({...m})})),
  ...regelLessen.map(m => ({lab: 'regeltechniek', module: regelKoppel({...m})})),
  ...systems.map(s => ({lab: 'storingzoeken', module: {...s, ...oefenvragenVoor(s)}}))
];
const tekstVan = v => [v.vraag, v.groot, v.na?.tekst, ...v.stappen.flatMap(s => [s.titel, s.instructie, s.hint, s.goedTekst, s.invullen,
  ...(s.opties ?? []).flatMap(o => [o.tekst, o.fout])])].filter(Boolean).join(' ');

test('elk onderdeel heeft minstens 12 modelvragen en een leerpad op Basis', () => {
  for (const {lab, module} of alle) {
    const n = modelvragen(module).length;
    assert.ok(n >= 12, `${lab}/${module.id}: ${n} modelvragen`);
    assert.ok(beschikbareStappen(module, 0).length >= 2, `${lab}/${module.id}: te weinig leerpadstappen op Basis`);
  }
});

test('elke vraag is volledig, eerlijk en heeft feedback per fout antwoord', () => {
  for (const {lab, module} of alle) {
    for (const s of sjablonen(module)) {
      for (const hulp of [0, 1, 2]) {
        const v = maakVraag(module, s.id, hulp, maakRng(hulp * 97 + 5));
        assert.ok(v, `${lab}/${module.id}/${s.id} geeft geen vraag (hulp ${hulp})`);
        assert.doesNotMatch(tekstVan(v), /undefined|NaN|Infinity|\[object/, `${lab}/${module.id}/${s.id}`);
        for (const stap of v.stappen) {
          if (stap.soort === 'keuze') {
            assert.equal(stap.opties.filter(o => o.goed).length, 1, `${module.id}/${s.id}: precies één goed antwoord`);
            assert.equal(new Set(stap.opties.map(o => o.tekst)).size, stap.opties.length, `${module.id}/${s.id}: dubbele opties`);
            for (const o of stap.opties.filter(o => !o.goed)) assert.ok(o.fout, `${module.id}/${s.id}: fout antwoord zonder feedback`);
            const goed = juistAntwoord(stap);
            if (stap.hint && goed.length > 4 && s.soort !== 'begrip') assert.ok(!stap.hint.includes(goed), `${module.id}/${s.id}: hint verklapt "${goed}"`);
          }
          if (stap.soort === 'getal') {
            assert.ok(controleer(stap, fmt(stap.antwoord, 6)).goed, `${module.id}/${s.id}: goed antwoord afgekeurd`);
            if (Math.abs(stap.antwoord) > .5) assert.ok(!controleer(stap, String(stap.antwoord * 3 + 7)).goed);
          }
          if (stap.soort === 'schuif') {
            const {min, max, step} = stap.veld;
            let raak = false;
            for (let w = min; w <= max + 1e-9 && !raak; w += step) raak = controleer(stap, w).goed;
            assert.ok(raak, `${module.id}/${s.id}: doel onbereikbaar`);
            assert.ok(!controleer(stap, stap.start).goed, `${module.id}/${s.id}: start ligt al in het doel`);
          }
        }
      }
    }
  }
});

test('rekenvragen geven hetzelfde antwoord als het model', () => {
  for (const {module} of alle.filter(x => x.module.model)) {
    for (const s of sjablonen(module).filter(s => s.id.startsWith('reken:'))) {
      const def = module.oefenen.reken.find(r => `reken:${r.id}` === s.id);
      for (let seed = 1; seed <= 5; seed++) {
        const v = maakVraag(module, s.id, 2, maakRng(seed));
        const m = metingen(module, v.params, v.t).get(def.doel);
        const stap = v.stappen.at(-1);
        assert.ok(Math.abs(m.value - stap.antwoord) <= Math.max(stap.tol * 1.5, Math.abs(m.value) * .03 + 1e-6), `${module.id}/${def.id}: ${stap.antwoord} ≠ ${m.value}`);
        assert.ok(v.dek.includes(def.doel), `${module.id}/${def.id}: antwoord niet afgedekt`);
      }
    }
  }
});

test('thermostaat: kachel aan onder de band, uit boven de band, nooit koelen', () => {
  const p = {...defaults, plant: 'heat', kind: 'Thermostaat', target: 20, hysteresis: 1, ambient: 8, capacity: 5000, disturbance: 0};
  const s = initial(p);
  let min = 0;
  for (let i = 0; i < 3000; i++) { step(p, s); min = Math.min(min, s.u); if (s.t > 40) {
    if (s.measured < 19.5 - 1e-9) assert.equal(s.u, 1);
    if (s.measured > 20.5 + 1e-9) assert.equal(s.u, 0);
  } }
  assert.equal(min, 0, 'een thermostaat koelt niet');
  assert.ok(s.switches >= 3, 'de kachel schakelt een paar keer in 60 s');
  const breed = simuleer({...p, hysteresis: 3});
  assert.ok(breed.s.switches < simuleer(p).s.switches, 'bredere band = minder schakelen');
  assert.ok(breed.hoog - breed.laag > simuleer(p).hoog - simuleer(p).laag, 'bredere band = grotere schommeling');
  const thermostaat = regelKoppel({...regelLessen[0]});
  assert.equal(naarModel(thermostaat, {}).kind, 'Thermostaat');
});

test('storingzoeken: elke casus is met de getoonde metingen eenduidig op te lossen', () => {
  for (const sys of systems) for (const c of sys.cases) {
    const {getoond, uniek} = bewijs(sys, c);
    assert.ok(uniek, `${c.id}: metingen ${getoond} onderscheiden de oorzaak niet`);
  }
  storingStappen();
  const titels = STAPPEN.map(s => s.titel);
  assert.ok(titels.includes('Casussen oplossen'), 'stappen hernoemd op de pagina Storingzoeken');
});

test('coördinaten bij Robotarm bedienen worden pas vanaf Gevorderd bevraagd', () => {
  const {module} = alle.find(m => m.lab === 'robotica' && m.module.id === 'bedienen');
  const coordinaten = sjablonen(module).filter(s => /[XY]-positie/.test(s.id));
  assert.ok(coordinaten.length > 0);
  assert.ok(coordinaten.every(s => s.niveau === 1));
});
