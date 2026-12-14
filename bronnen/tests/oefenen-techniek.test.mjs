// Modeltests voor de gedeelde techniekmotor "Oefenen op het model" (site/techniek/oefenen/).
import test from 'node:test';
import assert from 'node:assert/strict';
import {sjablonen, modelvragen, maakVraag, maakRng, controleer, juistAntwoord, nieuweRonde, pasHulpAan, uitslag,
  beschikbareStappen, labelsUit, metingen, fmt, leesGetal, RONDE} from '../../site/techniek/oefenen/motor.js';

const LABS = ['pompenlab', 'turbinelab', 'pneumatieklab', 'verspaningslab', 'fabricagelab', 'productielab'];
const alle = [];
for (const lab of LABS) {
  const {modules} = await import(`../../site/techniek/${lab}/modules.js`);
  for (const module of modules) alle.push({lab, module});
}
const tekstVan = v => [v.vraag, v.groot, v.na?.tekst, ...v.stappen.flatMap(s => [s.titel, s.instructie, s.hint, s.goedTekst, s.invullen,
  ...(s.opties ?? []).flatMap(o => [o.tekst, o.fout])])].filter(Boolean).join(' ');

test('elke module van de machines-labs heeft minstens 12 modelvragen', () => {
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

test('ronde, beheersing en aanpassende hulp volgen LABSTIJL §5', () => {
  const module = alle.find(x => x.module.id === 'centrifugaalpomp').module;
  const kort = nieuweRonde(module, 'voorspel', 2, maakRng(3));
  assert.equal(kort.lengte, 6); assert.equal(kort.beheerst, 5); assert.equal(kort.reeks.length, 6);
  assert.equal(new Set(kort.reeks).size, 6, 'geen herhaling als er genoeg sjablonen zijn');
  const mix = nieuweRonde(module, 'mix', 2, maakRng(3));
  assert.equal(mix.lengte, RONDE.lang.lengte); assert.equal(mix.beheerst, 8);
  assert.ok(new Set(mix.reeks.map(id => id.split(':')[0])).size >= 3, 'alles door elkaar mengt de soorten');
  assert.deepEqual(pasHulpAan(2, 0, true), {hulp: 2, opRij: 1, verandering: ''});
  assert.equal(pasHulpAan(2, 1, true).hulp, 1);
  assert.equal(pasHulpAan(1, 1, true).hulp, 1);
  assert.equal(pasHulpAan(1, 2, true).hulp, 0);
  assert.equal(pasHulpAan(0, 5, false).hulp, 1);
  assert.equal(pasHulpAan(2, 0, false).hulp, 2);
  kort.uitslag = [true, true, true, true, true, false].map(foutloos => ({foutloos, hint: false}));
  assert.equal(uitslag(kort).beheerst, true);
  kort.uitslag[0].foutloos = false;
  assert.equal(uitslag(kort).beheerst, false);
});

test('niveau filtert reken- en begripvragen; minder hulp laat tussenstappen weg', () => {
  const module = alle.find(x => x.module.id === 'centrifugaalpomp').module;
  const basis = sjablonen(module).filter(s => (s.niveau ?? 0) <= 0).map(s => s.id);
  assert.ok(!basis.includes('reken:opvoerhoogte') && sjablonen(module).some(s => s.id === 'reken:opvoerhoogte'));
  const veel = maakVraag(module, 'reken:hydraulisch-vermogen', 2, maakRng(1));
  const zelf = maakVraag(module, 'reken:hydraulisch-vermogen', 0, maakRng(1));
  assert.equal(veel.stappen.length, 2); assert.ok(veel.stappen[1].invullen);
  assert.equal(zelf.stappen.length, 1); assert.equal(zelf.stappen[0].invullen, '');
  const wijs = maakVraag(module, sjablonen(module).find(s => s.soort === 'wijs').id, 2, maakRng(1));
  assert.equal(wijs.stappen[0].punten.length, 3);
});

test('labels uit de tekening en nakijken van getallen', () => {
  const svg = '<g class="machine-label"><path d="M151 154 L124 86" stroke="#526982"/><circle cx="151" cy="154" r="2.6"/><text x="124" y="81">Bodemzijde</text></g>';
  assert.deepEqual(labelsUit(svg), [{naam: 'Bodemzijde', x: 151, y: 154}]);
  assert.equal(leesGetal('1.234,5'), 1234.5);
  assert.equal(leesGetal('3,2'), 3.2);
  assert.ok(Number.isNaN(leesGetal('drie')));
  const stap = {soort: 'getal', antwoord: 1097, tol: 30, fouten: [{waarde: 3942, tekst: 'eenheidsfout'}]};
  assert.ok(controleer(stap, '1100').goed);
  assert.equal(controleer(stap, '3942').tekst, 'eenheidsfout');
  assert.match(controleer(stap, '1,097').tekst, /1000 keer te klein/);
  assert.ok(controleer(stap, '').leeg);
});
