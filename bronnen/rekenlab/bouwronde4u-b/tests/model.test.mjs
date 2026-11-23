import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kandidaten } from '../index.mjs';
import { kubusnet } from '../rk-m-032.mjs';
import { beoordeel } from '../../bouwronde4s-a/opgave.mjs';
import { orakel } from './orakel.mjs';

const seeds = [0, 1, 42, 0xffffffff, ...Array.from({length: 25}, (_, i) => Math.imul(i + 1, 2654435761) >>> 0)];
for (const maker of kandidaten) for (const variant of maker.vormen) for (let tier = 1; tier <= 5; tier++) {
  test(`${maker.id} · ${variant} · tier ${tier}`, () => {
    for (const seed of seeds) {
      const model = maker.generate(tier, variant, seed);
      assert.deepEqual(model, maker.generate(tier, variant, seed));
      assert.equal(new Set(model.hints).size, 3);
      const vraag = JSON.parse(JSON.stringify(model.vraag));
      const juist = orakel(vraag);
      assert.equal(beoordeel(model, juist).correct, true, JSON.stringify({ seed, vraag, juist }));
      assert.equal(beoordeel(model, {...juist, extra: true}).correct, false);
      for (const { id } of vraag.velden) {
        const zonder = {...juist};
        delete zonder[id];
        assert.equal(beoordeel(model, zonder).correct, false);
        assert.ok(beoordeel(model, zonder).feedback[id]);
        assert.equal(beoordeel(model, {...juist, [id]: '???'}).correct, false);
      }
    }
  });
}

test('van de 35 vrije hexomino’s zijn precies elf uitslagen van een kubus', () => {
  const vierRichtingen = [[1,0],[0,1],[-1,0],[0,-1]];
  function invariant(vorm) {
    const opties = [];
    for (const spiegel of [-1,1]) for (let r=0;r<4;r++) {
      const punten = vorm.map(([x,y]) => [[spiegel*x,y],[y,-spiegel*x],[-spiegel*x,-y],[-y,spiegel*x]][r]);
      const minX = Math.min(...punten.map(p => p[0]));
      const minY = Math.min(...punten.map(p => p[1]));
      opties.push(punten.map(([x,y]) => String.fromCharCode(65+x-minX, 65+y-minY)).sort().join(''));
    }
    return opties.sort()[0];
  }
  let vormen = [[[0,0]]];
  for (let grootte=2;grootte<=6;grootte++) {
    const volgende = new Map();
    for (const vorm of vormen) for (const [x,y] of vorm) for (const [dx,dy] of vierRichtingen) {
      const nieuw = [x+dx,y+dy];
      if (vorm.some(([a,b]) => a===nieuw[0]&&b===nieuw[1])) continue;
      const uitgebreid = [...vorm,nieuw];
      volgende.set(invariant(uitgebreid),uitgebreid);
    }
    vormen = [...volgende.values()];
  }
  assert.equal(vormen.length,35);
  assert.equal(vormen.filter(kubusnet).length,11);
  assert.equal(kubusnet([[0,0],[0,1],[0,2],[0,3],[0,4],[0,4]]),false);
});
