import {test} from 'node:test';
import assert from 'node:assert/strict';
import {VELD, balUit, vrijeTrap, buitenspel, inGebied, vrijeLijnen, stand} from '../../../site/lo/voetbal/regels.mjs';
import {modules, kaarten, vragen, rondes} from '../../../site/lo/voetbal/inhoud.mjs';
import {bordVoor, extraVoor} from '../../../site/lo/voetbal/bord.mjs';

const L = VELD.lengte, W = VELD.breedte;
const naam = {A: 'blauw', B: 'oranje'};

test('bal uit: ingooi, doelschop, hoekschop en doelpunt', () => {
  assert.equal(balUit({x: 50, y: 10}, 'A').hervatting, 'doorspelen');
  assert.equal(balUit({x: 50, y: 0}, 'A').hervatting, 'doorspelen', 'op de lijn is nog in');
  assert.deepEqual([balUit({x: 50, y: -1}, 'A').hervatting, balUit({x: 50, y: -1}, 'A').voor], ['ingooi', 'B']);
  assert.deepEqual([balUit({x: 106, y: 10}, 'A').hervatting, balUit({x: 106, y: 10}, 'A').voor], ['doelschop', 'B']);
  assert.deepEqual([balUit({x: 106, y: 10}, 'B').hervatting, balUit({x: 106, y: 10}, 'B').voor], ['hoekschop', 'A']);
  assert.deepEqual([balUit({x: -1, y: 10}, 'B').hervatting, balUit({x: -1, y: 10}, 'B').voor], ['doelschop', 'A']);
  assert.deepEqual([balUit({x: 106, y: 34}, 'B').hervatting, balUit({x: 106, y: 34}, 'B').voor], ['doelpunt', 'A'], 'eigen doelpunt');
  assert.equal(balUit({x: -1, y: 35}, 'A').voor, 'B');
});

test('vrije trap of strafschop', () => {
  assert.equal(vrijeTrap({x: 95, y: 34}, 'B', 'direct').hervatting, 'strafschop');
  assert.equal(vrijeTrap({x: 95, y: 34}, 'B', 'indirect').hervatting, 'indirecte vrije trap');
  assert.equal(vrijeTrap({x: 95, y: 34}, 'A', 'direct').hervatting, 'directe vrije trap', 'blauw in de zestien van oranje');
  assert.equal(vrijeTrap({x: 50, y: 34}, 'A', 'direct').hervatting, 'directe vrije trap');
  assert.ok(inGebied({x: 16.5, y: 34 + 20.16}, 'A') && !inGebied({x: 16.6, y: 34}, 'A'));
});

test('buitenspel: positie, gelijk, eigen helft, achter de bal, keeper telt mee', () => {
  const s = pos => buitenspel(stand(pos), 'A', 'A6').spelers;
  const basis = {A6: [.55, .5], bal: [.56, .5], B1: [.98, .5], B3: [.8, .4], B4: [.75, .6]};
  assert.equal(s({...basis, A9: [.85, .4]}).A9.positie, true);
  assert.equal(s({...basis, A9: [.8, .3]}).A9.reden, 'gelijk');
  assert.equal(s({...basis, A9: [.78, .3]}).A9.positie, false);
  assert.equal(s({...basis, A9: [.45, .3], B3: [.3, .4], B4: [.3, .6]}).A9.reden, 'eigen helft');
  const terug = buitenspel(stand({A7: [.9, .3], bal: [.905, .3], A10: [.87, .5], B1: [.98, .5], B3: [.84, .4], B4: [.85, .6]}), 'A', 'A7');
  assert.equal(terug.spelers.A10.reden, 'achter de bal');
  const keeperUit = buitenspel(stand({A6: [.6, .5], bal: [.61, .5], A9: [.93, .35], B1: [.9, .5], B3: [.96, .4]}), 'A', 'A6');
  assert.equal(keeperUit.spelers.A9.positie, true, 'keeper is de voorlaatste');
  // Oranje valt aan naar links: gespiegeld.
  const oranje = buitenspel(stand({B6: [.45, .5], bal: [.44, .5], B9: [.15, .4], A1: [.02, .5], A3: [.2, .4], A4: [.25, .6]}), 'B', 'B6');
  assert.equal(oranje.spelers.B9.positie, true);
});

test('modules hebben uitleg en genoeg oefenvragen per ronde', () => {
  for (const m of modules) {
    assert.ok(kaarten[m.id]?.length >= 5, `${m.id}: uitleg`);
    for (let r = 1; r <= rondes.length; r++) assert.ok(vragen[m.id].filter(q => q.ronde === r).length >= 5, `${m.id} ronde ${r}`);
  }
});

const alleVragen = Object.entries(vragen).flatMap(([m, list]) => list.map((q, i) => ({m, i, q})));

test('elke vraag en elke kaart heeft een beschrijving voor de schermlezer en een geldig bord', () => {
  for (const {m, i, q} of alleVragen) {
    assert.ok(q.alt && q.alt.length > 10, `${m} vraag ${i}: alt`);
    assert.ok(q.hint && q.uitleg, `${m} vraag ${i}: hint en uitleg`);
    const actors = bordVoor(q.bord);
    for (const [id, p] of Object.entries(actors)) if (id !== 'bal') assert.ok(p.x >= 0 && p.x <= L && p.y >= 0 && p.y <= W, `${m} ${i}: ${id} in het veld`);
    for (const ref of [q.speler, q.passer, q.bord.buitenspel, q.bord.toonLijnen].filter(Boolean)) assert.ok(actors[ref], `${m} ${i}: ${ref} staat op het bord`);
    extraVoor(q.bord, actors);
  }
  for (const [m, list] of Object.entries(kaarten)) list.forEach((k, i) => { assert.ok(k.alt && k.titel && k.tekst, `${m} kaart ${i}`); extraVoor(k.bord, bordVoor(k.bord)); });
});

test('meerkeuze: drie unieke opties, foute opties hebben feedback', () => {
  for (const {m, i, q} of alleVragen.filter(v => v.q.type === 'kies')) {
    assert.equal(q.opties.length, 3, `${m} ${i}`);
    assert.equal(new Set(q.opties.map(o => o[0])).size, 3, `${m} ${i}`);
    q.opties.slice(1).forEach(o => assert.ok(o[1], `${m} ${i}: feedback bij "${o[0]}"`));
  }
});

test('antwoorden over bal uit en vrije trappen kloppen met de regels', () => {
  for (const {m, i, q} of alleVragen) {
    if (q.uit) {
      const r = balUit(bordVoor(q.bord).bal, q.uit);
      const verwacht = r.hervatting === 'doorspelen' ? 'Doorspelen' : `${r.hervatting[0].toUpperCase()}${r.hervatting.slice(1)} voor ${naam[r.voor]}`;
      assert.ok(q.opties[0][0].startsWith(verwacht), `${m} ${i}: verwacht "${verwacht}", staat "${q.opties[0][0]}"`);
    }
    if (q.vt) {
      const [x, y] = q.vt.plek;
      const r = vrijeTrap({x: x * L, y: y * W}, q.vt.door, q.vt.soort);
      assert.ok(q.opties[0][0].toLowerCase().startsWith(r.hervatting), `${m} ${i}: verwacht ${r.hervatting}`);
    }
  }
});

test('klikvragen: er is een goed antwoord en niet iedereen is goed', () => {
  for (const {m, i, q} of alleVragen.filter(v => v.q.type === 'speler')) {
    const actors = bordVoor(q.bord);
    const goed = typeof q.goed === 'function' ? q.goed(actors) : q.goed;
    const team = q.team || 'A';
    const kandidaten = Object.keys(actors).filter(id => id !== 'bal' && id[0] === team);
    assert.ok(goed.length >= 1, `${m} ${i}: geen goed antwoord`);
    assert.ok(goed.every(id => kandidaten.includes(id)), `${m} ${i}: goed antwoord staat niet op het bord`);
    assert.ok(goed.length < kandidaten.length, `${m} ${i}: iedereen is goed`);
  }
});

test('plek- en sleepvragen zijn oplosbaar en beginnen fout', () => {
  for (const {m, i, q} of alleVragen.filter(v => v.q.type === 'plek' || v.q.type === 'sleep')) {
    const actors = bordVoor(q.bord);
    if (q.type === 'sleep') assert.equal(q.goed(actors), false, `${m} ${i}: start al goed`);
    let oplosbaar = false;
    for (let x = 0; x <= L && !oplosbaar; x += 1.5) for (let y = 0; y <= W && !oplosbaar; y += 1.5) {
      const p = {x, y};
      oplosbaar = q.type === 'plek' ? q.goed(p) : q.goed({...actors, [q.speler]: p});
    }
    assert.ok(oplosbaar, `${m} ${i}: niet oplosbaar`);
  }
});

test('samen spelen: in vraag 1 is niet elke passlijn vrij', () => {
  const q = vragen.samenspelen[0];
  const r = vrijeLijnen(bordVoor(q.bord), 'A6');
  assert.ok(r.some(x => x.vrij) && r.some(x => !x.vrij));
});
