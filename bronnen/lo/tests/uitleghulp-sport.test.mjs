/* Hulpknoppen bij de zes sporten (#2276): de animaties, en of elke zin past bij wat er op het veld staat. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {keur} from '../../tests/animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = {animaties: {}}; globalThis.document ??= {};
const S = '../../../site/lo/', sporten = ['voetbal', 'volleybal', 'basketbal', 'handbal', 'hockey', 'korfbal'];
const hulp = Object.fromEntries(await Promise.all(sporten.map(async s => [s, (await import(`${S}${s}/uitleghulp.js`)).HULP])));
for (const map of ['natuurkunde/bewegingsanalyselab', 'natuurkunde/tactieklab', 'biologie/trainingslab']) hulp[map] = (await import(`../../../site/${map}/uitleghulp.js`)).HULP;
const {bereik} = await import('../../../site/natuurkunde/bewegingsanalyselab/uitleghulp.js');
const A = window.UitlegHulp.animaties;

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN', () => {
  for (const [k, a] of Object.entries(A)) { const T = Array.from({length: a.fasen}, (_, i) => a.teken(i / (a.fasen - 1)).tekst); try { keur({FASEN: a.fasen, teksten: () => T, beeld: a.teken}); } catch (e) { e.message = `${k}: ${e.message}`; throw e; } }
});
test('elke animatie wordt gebruikt en elke gevraagde animatie bestaat', () => {
  const tekst = Object.values(hulp).flatMap(h => Object.values(h)).map(h => (h.snap || '') + (h.meer || '')).join('');
  assert.deepEqual([...new Set([...tekst.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]))].sort(), Object.keys(A).sort());
});
test('elke speler in een zin staat op dat moment op het veld', () => {
  for (const [k, a] of Object.entries(A).filter(([, a]) => a.model?.scenes)) {
    let staat = {};
    for (const [zin, s = {}] of a.model.scenes) {
      staat = {...staat, ...s};
      for (const [, kleur, nr] of zin.matchAll(/([Bb]lauw|[Oo]ranje) (\d+)/g)) assert.ok(staat[(kleur.toLowerCase() === 'blauw' ? 'A' : 'B') + nr], `${k}: ${kleur} ${nr} ontbreekt bij "${zin}"`);
      if (typeof s.bal === 'string') assert.ok(staat[s.bal], `${k}: bal bij ${s.bal}`);
    }
  }
});
test('de motor hervat één keer en geeft de hulp aan elke stap mee', () => {
  const motor = readFileSync(new URL(S + 'sportapp.js', import.meta.url), 'utf8');
  assert.equal(motor.split('UitlegHulp.hervat()').length, 2); assert.ok(motor.includes('UitlegHulp.html(kaart.id, cfg.hulp'));
  for (const s of sporten) assert.ok(readFileSync(new URL(`${S}${s}/app.js`, import.meta.url), 'utf8').includes('hulp: HULP'), s);
});
test('Sportbewegingen, Tactiek en Trainen: één keer hervatten, en Speel alles af stopt bij hulp', () => {
  for (const map of ['natuurkunde/bewegingsanalyselab', 'natuurkunde/tactieklab', 'biologie/trainingslab']) {
    const app = readFileSync(new URL(`../../../site/${map}/app.js`, import.meta.url), 'utf8');
    assert.equal(app.split('UitlegHulp.hervat()').length, 2, map); assert.ok(app.includes(".closest('.uh-knop')"), map);
  }
});
test('de voorbeelden in de hulpteksten kloppen', () => {
  assert.ok(bereik(45, 0) > bereik(35, 0)); assert.ok(bereik(35, 1.9) > bereik(45, 1.9));   // afwerphoek
  assert.ok(Math.abs(3 * .8 - 2 * 1.2) < 1e-9); assert.equal(1 + 2 + 5, 8); assert.equal(80 + .3 * (180 - 80), 110);
  assert.equal(50 * 100, 5000); assert.ok(Math.abs(71 * 70 - 5000) < 50);   // slagvolume in ml
});
