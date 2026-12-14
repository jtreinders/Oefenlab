// Gemeenschappelijke inhoudstests voor alle sport-apps in site/lo/<sport>/.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sports} from '../../../site/natuurkunde/tactieklab/model.mjs';

const APPS = ['voetbal', 'volleybal', 'basketbal', 'handbal', 'hockey', 'korfbal'];
const laad = async sport => ({...(await import(`../../../site/lo/${sport}/inhoud.mjs`)), ...(await import(`../../../site/lo/${sport}/bord.mjs`))});

for (const sport of APPS) {
  const {modules, kaarten, vragen, rondes, bordVoor, extraVoor, SPELER_MARGE = 0} = await laad(sport);
  const {length: L, width: W} = sports[sport];
  const alle = Object.entries(vragen).flatMap(([m, list]) => list.map((q, i) => ({m, i, q})));

  test(`${sport}: elk onderdeel heeft uitleg en per ronde minstens 5 vragen`, () => {
    for (const m of modules) {
      assert.ok(kaarten[m.id]?.length >= 4, `${m.id}: uitleg`);
      for (let r = 1; r <= rondes.length; r++) assert.ok(vragen[m.id].filter(q => q.ronde === r).length >= 5, `${m.id} ronde ${r}`);
    }
  });

  test(`${sport}: borden geldig, met beschrijving, hint en uitleg`, () => {
    const binnen = (p, m) => p.x >= -m - 1e-9 && p.x <= L + m + 1e-9 && p.y >= -m - 1e-9 && p.y <= W + m + 1e-9;
    for (const {m, i, q} of alle) {
      assert.ok(q.alt?.length > 10 && q.hint && q.uitleg, `${m} ${i}: alt, hint en uitleg`);
      const actors = bordVoor(q.bord);
      for (const [id, p] of Object.entries(actors)) if (id !== 'bal') assert.ok(binnen(p, SPELER_MARGE), `${m} ${i}: ${id} op het bord`);
      for (const ref of [q.speler, q.passer, q.bord.buitenspel, q.bord.toonLijnen, q.toonLijnen].filter(Boolean)) assert.ok(actors[ref], `${m} ${i}: ${ref} ontbreekt`);
      for (const p of q.bord.pijlen || []) for (const r of [p.van, p.naar]) if (typeof r === 'string') assert.ok(actors[r], `${m} ${i}: pijl naar ${r}`);
      extraVoor(q.bord, actors);
    }
    for (const [m, list] of Object.entries(kaarten)) list.forEach((k, i) => {
      assert.ok(k.alt && k.titel && k.tekst, `${m} kaart ${i}`);
      const actors = bordVoor(k.bord);
      for (const p of k.bord.pijlen || []) for (const r of [p.van, p.naar]) if (typeof r === 'string') assert.ok(actors[r], `${m} kaart ${i}: pijl naar ${r}`);
      extraVoor(k.bord, actors);
    });
  });

  test(`${sport}: meerkeuze heeft drie unieke opties met feedback`, () => {
    for (const {m, i, q} of alle.filter(v => v.q.type === 'kies')) {
      assert.equal(q.opties.length, 3, `${m} ${i}`);
      assert.equal(new Set(q.opties.map(o => o[0])).size, 3, `${m} ${i}`);
      q.opties.slice(1).forEach(o => assert.ok(o[1], `${m} ${i}: feedback bij "${o[0]}"`));
    }
  });

  test(`${sport}: klikvragen hebben een goed antwoord, maar niet iedereen is goed`, () => {
    for (const {m, i, q} of alle.filter(v => v.q.type === 'speler')) {
      const actors = bordVoor(q.bord);
      const goed = typeof q.goed === 'function' ? q.goed(actors) : q.goed;
      const kandidaten = Object.keys(actors).filter(id => id !== 'bal' && id[0] === (q.team || 'A'));
      assert.ok(goed.length >= 1 && goed.every(id => kandidaten.includes(id)), `${m} ${i}: goed antwoord`);
      assert.ok(goed.length < kandidaten.length, `${m} ${i}: iedereen is goed`);
    }
  });

  test(`${sport}: plek- en sleepvragen zijn oplosbaar en beginnen fout`, () => {
    for (const {m, i, q} of alle.filter(v => v.q.type === 'plek' || v.q.type === 'sleep')) {
      const actors = bordVoor(q.bord);
      if (q.type === 'sleep') assert.equal(q.goed(actors), false, `${m} ${i}: start al goed`);
      const s = Math.max(L, W) / 70, mm = q.type === 'sleep' ? SPELER_MARGE : 0;
      let ok = false;
      for (let x = -mm; x <= L + mm && !ok; x += s) for (let y = -mm; y <= W + mm && !ok; y += s)
        ok = q.type === 'plek' ? q.goed({x, y}) : q.goed({...actors, [q.speler]: {x, y}});
      assert.ok(ok, `${m} ${i}: niet oplosbaar`);
    }
  });
}
