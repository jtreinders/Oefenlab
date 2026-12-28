// Kijk in de brander: het aantal deeltjes volgt de knoppen en gas en lucht mengen pas in de schoorsteen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { aantallen, deeltjes, mengingSVG, mengingTekst } from '../../site/natuurkunde/veilig-werken/menging.js';

test('dicht is dicht: geen gas betekent geen stroming en geen vlam', () => {
  assert.deepEqual(aantallen(.5, 0), { gas: 0, lucht: 0 });
  assert.equal(deeltjes(1, 0, 3).length, 0);
  assert.equal(mengingTekst(.5, 0)[0], 'Geen gas');
});
test('verder open geeft nooit minder deeltjes', () => {
  for (let v = null, l = 0; l <= 1; l += .1) { const n = aantallen(l, .6); if (v) assert.ok(n.lucht >= v.lucht && n.gas === v.gas); v = n; }
  for (let v = null, g = .1; g <= 1; g += .1) { const n = aantallen(.5, g); if (v) assert.ok(n.gas >= v.gas); v = n; }
});
test('lucht komt van opzij, gas uit het midden; bovenin zitten ze door elkaar', () => {
  const alle = []; for (let t = 0; t < 12; t += .1) alle.push(...deeltjes(.9, .8, t));
  const onder = alle.filter(d => d.y > 325), boven = alle.filter(d => d.y < 200);
  assert.ok(onder.filter(d => d.soort === 'gas').every(d => Math.abs(d.x - 230) < 12));
  assert.ok(onder.filter(d => d.soort === 'lucht').every(d => Math.abs(d.x - 230) > 25));
  const breed = s => Math.max(...boven.filter(d => d.soort === s).map(d => Math.abs(d.x - 230)));
  assert.ok(breed('gas') > 18 && breed('lucht') > 18 && boven.every(d => Math.abs(d.x - 230) < 34));
});
test('elk beeld is geldig', () => { for (const l of [0, .3, 1]) for (const g of [0, .5, 1]) for (let t = 0; t < 5; t += .3) assert.doesNotMatch(mengingSVG(l, g, t), /NaN|undefined/); });
