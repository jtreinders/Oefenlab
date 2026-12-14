// Modeltests voor de aansluiting van Installaties in huis, Zonnepanelen en Stroomnet op de techniekmotor
// "Oefenen op het model" (site/techniek/oefenen/). Zelfde controles als oefenen-techniek.test.mjs, maar voor
// de adapterbestanden (oefenmodel.js) van deze labs. De motor zelf wordt hier niet aangepast.
import test from 'node:test';
import assert from 'node:assert/strict';
import {sjablonen, modelvragen, maakVraag, maakRng, controleer, juistAntwoord,
  beschikbareStappen, metingen, fmt} from '../../site/techniek/oefenen/motor.js';

const LABS = {
  'techniek/installatietechnieklab': 'Installaties in huis (verwarming)',
  'techniek/gebouwinstallatielab': 'Installaties in huis (ventilatie, riool, isolatie)',
  'techniek/duurzame-energielab': 'Zonnepanelen, wind en waterstof',
  'natuurkunde/elektriciteitsnetlab': 'Stroomnet en transformator',
};
const alle = [];
for (const lab of Object.keys(LABS)) {
  let mod;
  try { mod = await import(`../../site/${lab}/oefenmodel.js`); } catch (e) { if (e.code === 'ERR_MODULE_NOT_FOUND') continue; throw e; }
  for (const module of Object.values(mod.oefenmodules)) alle.push({lab, module});
}

const tekstVan = v => [v.vraag, v.groot, v.na?.tekst, ...v.stappen.flatMap(s => [s.titel, s.instructie, s.hint, s.goedTekst, s.invullen,
  ...(s.opties ?? []).flatMap(o => [o.tekst, o.fout])])].filter(Boolean).join(' ');

test('elke module heeft minstens 12 modelvragen', () => {
  for (const {lab, module} of alle) {
    const n = modelvragen(module).length;
    assert.ok(n >= 12, `${lab}/${module.id}: ${n} modelvragen`);
    assert.ok(beschikbareStappen(module).length >= 2, `${lab}/${module.id}: te weinig leerpadstappen`);
  }
});

test('elke gemaakte vraag is volledig, eerlijk en zonder lege tekst', () => {
  for (const {lab, module} of alle) {
    for (const s of sjablonen(module)) {
      for (const hulp of [0, 1, 2]) {
        const v = maakVraag(module, s.id, hulp, maakRng(hulp * 97 + 5));
        assert.ok(v, `${lab}/${module.id}/${s.id} geeft geen vraag (hulp ${hulp})`);
        assert.ok(v.stappen.length >= 1);
        const tekst = tekstVan(v);
        assert.doesNotMatch(tekst, /undefined|NaN|Infinity|\[object/, `${lab}/${module.id}/${s.id}: ${tekst.slice(0, 160)}`);
        for (const stap of v.stappen) {
          if (stap.soort === 'keuze') {
            assert.equal(stap.opties.filter(o => o.goed).length, 1, `${module.id}/${s.id}: precies één goed antwoord`);
            assert.ok(stap.opties.length >= 2);
            assert.equal(new Set(stap.opties.map(o => o.tekst)).size, stap.opties.length, `${module.id}/${s.id}: dubbele opties`);
            for (const o of stap.opties.filter(o => !o.goed)) assert.ok(o.fout, `${module.id}/${s.id}: fout antwoord zonder feedback`);
            // De hint mag het goede antwoord niet letterlijk noemen.
            const goed = juistAntwoord(stap);
            if (stap.hint && goed.length > 4 && s.soort !== 'begrip') assert.ok(!stap.hint.includes(goed), `${module.id}/${s.id}: hint verklapt "${goed}"`);
          }
          if (stap.soort === 'getal') {
            assert.ok(Number.isFinite(stap.antwoord) && stap.tol > 0, `${module.id}/${s.id}`);
            assert.ok(controleer(stap, fmt(stap.antwoord, 6)).goed, `${module.id}/${s.id}: goed antwoord afgekeurd`);
            if (Math.abs(stap.antwoord) > 0.5) assert.ok(!controleer(stap, String(stap.antwoord * 3 + 7)).goed);
          }
          if (stap.soort === 'punt') {
            assert.ok(controleer(stap, stap.doel).goed);
            const fout = stap.punten.find(p => p.nr !== stap.doel);
            assert.match(controleer(stap, fout.nr).tekst, /Punt \d+ is/);
            assert.ok(!stap.hint.includes(stap.punten.find(p => p.nr === stap.doel).naam.toLowerCase()), `${module.id}/${s.id}: wijs-hint noemt het onderdeel`);
          }
          if (stap.soort === 'schuif') {
            // Er bestaat een stand van de schuif die het doel haalt, en de start haalt het niet.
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
  for (const {module} of alle) {
    for (const s of sjablonen(module).filter(s => s.id.startsWith('reken:'))) {
      const def = module.oefenen.reken.find(r => `reken:${r.id}` === s.id);
      for (let seed = 1; seed <= 6; seed++) {
        const v = maakVraag(module, s.id, 2, maakRng(seed));
        const stap = v.stappen.at(-1);
        const m = metingen(module, v.params, v.t).get(def.doel);
        if (m && typeof m.value === 'number') {
          assert.ok(Math.abs(m.value - stap.antwoord) <= Math.max(stap.tol * 1.5, Math.abs(m.value) * 0.03 + 1e-6),
            `${module.id}/${def.id}: formule ${stap.antwoord} ≠ model ${m.value}`);
          assert.ok(v.dek.includes(def.doel), `${module.id}/${def.id}: antwoord niet afgedekt`);
        }
        // Een veelgemaakte eenheidsfout krijgt specifieke feedback.
        if (Math.abs(stap.antwoord) > 0.01) assert.match(controleer(stap, String(stap.antwoord * 1000)).tekst, /keer te groot|omrekenen|Reken|eenhe|Deel|mm|Pa|kPa|cm|g|fractie|100|60|1000/i);
      }
    }
  }
});

test('voorspelvragen: het goede antwoord volgt uit het model', () => {
  for (const {module} of alle) {
    for (const s of sjablonen(module).filter(s => s.id.startsWith('voorspel:'))) {
      const [, veld, meting] = s.id.split(':');
      const v = maakVraag(module, s.id, 0, maakRng(11));
      const a = metingen(module, v.params, v.t).get(meting).value, b = metingen(module, v.na.params, v.t).get(meting).value;
      const verwacht = Math.abs(b - a) / Math.max(Math.abs(a), Math.abs(b), 1e-9) < 1e-6 ? 'Blijft gelijk' : b > a ? 'Neemt toe' : 'Neemt af';
      assert.equal(juistAntwoord(v.stappen.at(-1)), verwacht, `${module.id}/${veld}/${meting}`);
      assert.ok(v.dek.includes(meting), 'zonder hulp is de meting vooraf afgedekt');
      assert.notEqual(v.params[veld], v.na.params[veld]);
    }
  }
});


test('koudebrug: het snelle, geschaalde veld geeft dezelfde uitkomst als het volledige model', async () => {
  const {veldSnel} = await import('../../site/techniek/gebouwinstallatielab/oefenmodel.js');
  const {thermalField} = await import('../../site/techniek/gebouwinstallatielab/model.js');
  for (const p of [{inside: 20, outside: -5, humidity: 75, detail: 'through'}, {inside: 23, outside: 3, humidity: 60, detail: 'break'},
    {inside: 18, outside: 10, humidity: 90, detail: 'wrapped'}]) {
    const a = veldSnel(p), b = thermalField(p);
    for (const k of ['min', 'dew', 'margin', 'loss', 'extra']) assert.ok(Math.abs(a[k] - b[k]) < 0.02, `${p.detail}/${k}: ${a[k]} ≠ ${b[k]}`);
  }
});

test('zonnepanelen: richtingsfactor volgt de ijkpunten (K/PIE/5.2)', async () => {
  const {orientationFactor, solar} = await import('../../site/techniek/duurzame-energielab/model.js');
  const bijna = (x, y, d = 0.015) => assert.ok(Math.abs(x - y) <= d, `${x} ≠ ${y}`);
  bijna(orientationFactor(35, 'zuid'), 1);
  bijna(orientationFactor(0, 'oost'), 0.87);
  bijna(orientationFactor(90, 'zuid'), 0.73);
  assert.ok(orientationFactor(35, 'oost') < orientationFactor(35, 'zuidoost'));
  assert.ok(orientationFactor(35, 'noord') < orientationFactor(0, 'zuid'));
  for (let t = 0; t <= 90; t += 5) assert.ok(orientationFactor(t, 'zuid') <= orientationFactor(35, 'zuid') + 1e-3);
  const r = solar({sun: 1000, temperature: 25, shade: 50, area: 10, hours: 1, tilt: 35, facing: 'zuid'});
  bijna(r.yearly, 10 * 0.21 * 900 * 0.5, 1);
});
