// A4b.1 — profielcontract en scènegenerator. Snel, zonder browser.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {valideerScene, modelInvoer, instelbaar, KERN_SLEUTELS, DELEN, PROCESSEN} from '../beeld/scene-contract.mjs';
import {GEMATIGDE_SCENE, SCENES} from '../beeld/scenes.mjs';
import {laagPlan, TEKENAARS} from '../beeld/panorama.mjs';
import {LOCATIES} from '../klimaatlocaties.mjs';
import {simuleer} from '../kern/pakketje.mjs';

// Kopie waarin functies behouden blijven (structuredClone kan geen functies kopiëren).
const kopie = o => Array.isArray(o) ? o.map(kopie) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, kopie(v)])) : o;
const met = (pad, waarde, bron = GEMATIGDE_SCENE) => {
  const s = kopie(bron), d = pad.split('.'), laatste = d.pop();
  let o = s; for (const k of d) o = o[k];
  if (waarde === undefined) delete o[laatste]; else o[laatste] = waarde;
  return s;
};
const heeft = (fouten, stuk) => assert.ok(fouten.some(f => f.includes(stuk)), `verwacht fout met "${stuk}", kreeg: ${fouten.join(' | ') || '(geen)'}`);

test('alle scènes in het register voldoen aan het contract en zijn bevroren', () => {
  for (const s of Object.values(SCENES)) {
    assert.deepEqual(valideerScene(s, LOCATIES), [], s.id);
    assert.ok(Object.isFrozen(s) && Object.isFrozen(s.illustratie) && Object.isFrozen(s.model.invoer));
    assert.deepEqual(DELEN.filter(d => !(d in s)), []);
  }
});

test('modelInvoer: alleen kerninvoer, begrensd op het scènebereik', () => {
  const uit = modelInvoer(GEMATIGDE_SCENE, {rv: 140, temperatuur: -40, wind: 'oost', stapKm: 5, kleur: 'rood'});
  assert.deepEqual(Object.keys(uit).sort(), [...KERN_SLEUTELS].sort());
  assert.equal(uit.rv, 100); assert.equal(uit.temperatuur, -10); assert.equal(uit.wind, 'aanlandig');
  assert.ok(!('stapKm' in uit) && !('kleur' in uit), 'technische en tekenwaarden komen niet in de kern');
  // Dezelfde invoer geeft dezelfde berekening als rechtstreeks aan de kern.
  const keuze = {temperatuur: 22, rv: 90, berghoogte: 2400, wind: 'aanlandig'};
  assert.deepEqual(simuleer(modelInvoer(GEMATIGDE_SCENE, keuze)), simuleer({...keuze, rvLand: 50, efficientie: 1}));
});

test('illustratie, animatie en didactiek bereiken de rekenkern nooit', () => {
  const s = kopie(GEMATIGDE_SCENE);
  const verander = o => { for (const [k, v] of Object.entries(o)) { if (typeof v === 'number') o[k] = v * 7 + 13; else if (typeof v === 'string') o[k] = v + '!'; else if (v && typeof v === 'object') verander(v); } };
  verander(s.illustratie); verander(s.animatie); verander(s.didactiek);
  for (const keuze of [{}, {rv: 30, berghoogte: 0}, {temperatuur: 30, wind: 'aflandig', efficientie: .3}])
    assert.deepEqual(modelInvoer(s, keuze), modelInvoer(GEMATIGDE_SCENE, keuze));
  // Zonder koppeling geen berekening en geen instelbare schuiven.
  const los = met('model', {koppeling: 'geen', invoer: {}, ontbreekt: ['alles']});
  assert.equal(modelInvoer(los, {rv: 50}), null);
  assert.deepEqual(instelbaar(los), {});
});

test('contract weigert vermenging van tekenwaarden en modelwaarden', () => {
  heeft(valideerScene(met('illustratie.vegetatie.neerslag', .8), LOCATIES), 'fysische naam in illustratie');
  heeft(valideerScene(met('illustratie.lucht.temperatuur', 30), LOCATIES), 'fysische naam in illustratie');
  heeft(valideerScene(met('model.invoer.rv.kleur', '#fff'), LOCATIES), 'tekenterm in model');
  heeft(valideerScene(met('model.invoer.neerslagMm', {standaard: 2000, bereik: [0, 4000], soort: 'klimaatgemiddelde', bron: 'GPCP'}), LOCATIES), 'geen invoer van de rekenkern');
  heeft(valideerScene(met('model.invoer.rv.bron', undefined), LOCATIES), 'mist een bron');
  heeft(valideerScene(met('model.invoer.rv.soort', 'berekend'), LOCATIES), 'klimaatgemiddelde of schematisch');
  heeft(valideerScene(met('model.invoer.temperatuur.bereik', [-20, 50]), LOCATIES), 'valt buiten');
  heeft(valideerScene(met('model.invoer.berghoogte.standaard', 3500), LOCATIES), 'standaard valt buiten');
  heeft(valideerScene(met('illustratie.weergave', 'Precies op schaal'), LOCATIES), 'schematisch benoemd');
});

test('contract bewaakt eerlijke koppeling met de kern en het locatieregister', () => {
  const zonderKern = met('model', {koppeling: 'geen', invoer: {rv: {standaard: 50, bereik: [1, 100], soort: 'schematisch', bron: 'x'}}, ontbreekt: []});
  heeft(valideerScene(zonderKern, LOCATIES), 'leeg zijn bij koppeling "geen"');
  const geenKernMaarModelweer = met('model', {koppeling: 'geen', invoer: {}, ontbreekt: []});
  heeft(valideerScene(geenKernMaarModelweer, LOCATIES), 'kan niet zonder koppeling');
  heeft(valideerScene(met('illustratie.zee.aanwezig', false, met('illustratie.kust.aanwezig', false)), LOCATIES), 'vraagt een zee');
  heeft(valideerScene(met('illustratie.geometrie.registratie', undefined), LOCATIES), 'registratieankers');
  // Een regio die naar het register verwijst, moet dezelfde kust hebben als het register.
  heeft(valideerScene(met('geo.locatie', 'sahara'), LOCATIES), 'wijkt af van het locatieregister');
  heeft(valideerScene(met('geo.locatie', 'atlantis'), LOCATIES), 'staat niet in klimaatlocaties');
  heeft(valideerScene(met('geo.coord', [0, 0]), LOCATIES), 'hoort alleen in klimaatlocaties');
  for (const p of PROCESSEN) heeft(valideerScene(met(`animatie.processen.${p}`, undefined), LOCATIES), `processen.${p}`);
});

test('generator: elke laag kiest een tekenaar uit het profiel; lege lagen mogen', () => {
  assert.deepEqual(laagPlan(GEMATIGDE_SCENE), {lucht: 'verloop', zee: 'standaard', relief: 'asset-contour', kust: 'standaard', water: 'rivier', vegetatie: 'atlas-zones', bodem: 'asset-lagen'});
  const binnenland = met('illustratie.zee.aanwezig', false, met('illustratie.kust.aanwezig', false, met('illustratie.water.soort', 'geen')));
  const plan = laagPlan(binnenland);
  assert.equal(plan.zee, null); assert.equal(plan.kust, null); assert.equal(plan.water, 'geen');
  assert.throws(() => laagPlan(met('illustratie.terrein.soort', 'onbekend')), /geen tekenaar voor relief/);
  for (const laag of Object.values(TEKENAARS)) for (const f of Object.values(laag)) assert.equal(typeof f, 'function');
});

test('registratie: de modeldoorsnede valt op de ankers van de scène', () => {
  const g = GEMATIGDE_SCENE.illustratie.geometrie;
  assert.equal(g.modelPunt({x: 0, z: 0}).x, 0);
  assert.equal(g.modelPunt({x: 12, z: 0}).x, g.registratie.kust);
  assert.equal(g.modelPunt({x: 26, z: 0}).x, g.registratie.top);
  assert.equal(g.modelPunt({x: 50, z: 0}).x, g.registratie.land);
});

test('generator leest alleen de illustratie; geen modelwaarden in de tekencode', () => {
  const bron = readFileSync(new URL('../beeld/panorama.mjs', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  for (const verboden of ['.model', '.animatie', '.didactiek', 'simuleer', 'kern/']) assert.ok(!bron.includes(verboden), `panorama.mjs gebruikt ${verboden}`);
});
