// Modeltests voor "Oefenen op het model" in de werkbank-labs: Fiets, Trein en spoor, Schepen en Vliegtuig en helikopter.
// De labs zijn via site/techniek/oefenen/adapter-werkbank.js aangesloten op dezelfde motor als de machines-labs.
// Dezelfde controles als oefenen-techniek.test.mjs, plus controles op de adapter (labels, beeld, gewone taal).
import test from 'node:test';
import assert from 'node:assert/strict';
import {sjablonen, modelvragen, maakVraag, maakRng, controleer, juistAntwoord, beschikbareStappen, metingen, fmt, analyseer, standaard, tijdVan}
  from '../../site/techniek/oefenen/motor.js';
import {canvasModule, svgModule, canvasLabels} from '../../site/techniek/oefenen/adapter-werkbank.js';

const T = '../../site/techniek/';
const {drawing} = await import(T + 'fietstechnieklab/tekenen.js');
const alle = [];
for (const lab of ['fietstechnieklab', 'spoorwegtechnieklab']) {
  const {modules} = await import(`${T}${lab}/proeven.js`);
  const {scenes} = await import(`${T}${lab}/beelden.js`);
  const {oefenvragen} = await import(`${T}${lab}/oefenvragen.js`);
  for (const b of modules) alle.push({lab, bron: b, module: canvasModule(b, {scene: scenes[b.id], tekening: ctx => drawing(ctx, -1), cfg: oefenvragen[b.id] ?? {}})});
}
for (const lab of ['scheepvaarttechnieklab', 'luchtvaarttechnieklab']) {
  const {modules} = await import(`${T}${lab}/lessen.js`);
  const {draw} = await import(`${T}${lab}/beeld.js`);
  const {readMetric} = await import(`${T}${lab}/werkvormen.js`);
  const {oefenvragen} = await import(`${T}${lab}/oefenvragen.js`);
  for (const b of modules) alle.push({lab, bron: b, module: svgModule(b, {draw, readMetric, cfg: oefenvragen[b.id] ?? {}})});
}

const tekstVan = v => [v.vraag, v.groot, v.na?.tekst, ...v.stappen.flatMap(s => [s.titel, s.instructie, s.hint, s.goedTekst, s.invullen,
  ...(s.opties ?? []).flatMap(o => [o.tekst, o.fout])])].filter(Boolean).join(' ');

test('elke module van de werkbank-labs heeft minstens 12 modelvragen', () => {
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


test('elke oefenmodule hoort bij een configuratie in oefenvragen.js en elke configuratie bij een module', async () => {
  for (const lab of ['fietstechnieklab', 'spoorwegtechnieklab', 'scheepvaarttechnieklab', 'luchtvaarttechnieklab']) {
    const {oefenvragen} = await import(`${T}${lab}/oefenvragen.js`);
    const ids = alle.filter(x => x.lab === lab).map(x => x.module.id);
    for (const id of Object.keys(oefenvragen)) assert.ok(ids.includes(id), `${lab}: onbekende module ${id} in oefenvragen.js`);
    for (const id of ids) assert.ok(oefenvragen[id], `${lab}/${id}: geen oefenvragen`);
  }
});

test('meetwaarden en instellingen in de vragen staan in gewone taal (#1420)', () => {
  const jargon = /massamarge|KG\b|KB\b|GZ\b|Voortgangsgetal|Froude|coëfficiënt|modelequivalent|adhesie|Prime mover|eenfasig|\(\+\) \/|Tip\u00ad/i;
  for (const {lab, module} of alle) {
    const a = analyseer(module);
    for (const naam of [...a.getallen, ...a.teksten]) assert.doesNotMatch(naam, jargon, `${lab}/${module.id}: meetwaarde "${naam}"`);
    for (const veld of module.inputs) assert.doesNotMatch(veld.name, jargon, `${lab}/${module.id}: instelling "${veld.name}"`);
    for (const l of a.labels) assert.doesNotMatch(l.naam, jargon, `${lab}/${module.id}: onderdeel "${l.naam}"`);
  }
});

test('wijs aan: de punten liggen binnen de tekening (canvas 720 × 400, SVG 640 × 360)', () => {
  for (const {lab, module} of alle) {
    const [b, h] = lab.startsWith('fiets') || lab.startsWith('spoor') ? [720, 400] : [640, 360];
    for (const l of analyseer(module).labels) {
      assert.ok(l.x > 0 && l.x < b && l.y > 0 && l.y < h, `${lab}/${module.id}: punt ${l.naam} buiten beeld (${l.x}, ${l.y})`);
    }
  }
});

test('canvaslabels volgen de verschuivingen in de tekening', () => {
  const scene = d => { d.ctx.save(); d.ctx.translate(100, 50); d.ctx.scale(2, 2); d.label(10, 20, 0, 0, 'Naaf'); d.ctx.restore(); d.label(5, 6, 0, 0, 'Voorblad'); };
  const labels = canvasLabels(scene, ctx => drawing(ctx, -1), {}, {});
  assert.deepEqual(labels, [{naam: 'Naaf', x: 120, y: 90}, {naam: 'Voorblad', x: 5, y: 6}]);
});

test('keuzes van de canvas-proeven gaan als nummer naar het model', () => {
  const naaf = alle.find(x => x.module.id === 'naaf').module;
  const hoog = metingen(naaf, {...standaard(naaf), mode: 'Hoog'}, tijdVan(naaf)).get('Toerental eruit').value;
  const laag = metingen(naaf, {...standaard(naaf), mode: 'Laag'}, tijdVan(naaf)).get('Toerental eruit').value;
  assert.ok(hoog > laag);
  assert.equal(naaf.naarBron({mode: 'Hoog'}).mode, 2);
});
