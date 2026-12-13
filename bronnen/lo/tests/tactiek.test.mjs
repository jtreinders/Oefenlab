import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sports} from '../../../site/natuurkunde/tactieklab/model.mjs';
import {shapes, opties, matchup, zoneCounts, zoneOf, zoneLayout, passLane} from '../../../site/natuurkunde/tactieklab/opstellingen.mjs';
import {vragen, rondes, bordVoor, beoordeel, correcteZones, correcteSpelers, husselen} from '../../../site/natuurkunde/tactieklab/vragen.mjs';
import {kaarten, drills} from '../../../site/natuurkunde/tactieklab/kaarten.mjs';

const tal = {voetbal: 11, hockey: 11, basketbal: 5, handbal: 7, volleybal: 6};
// Kleinste afstand (m) tussen twee spelers, zodat shirtnummers leesbaar blijven.
const ruimte = {voetbal: 3, hockey: 3, basketbal: .8, handbal: .9, volleybal: 2};
const telling = (sport, a, b, opts) => {
  const {actors, roles} = matchup(sport, a, b, opts);
  return Object.fromEntries(zoneCounts(sport, actors, roles).map(c => [c.naam, [c.a, c.b]]));
};

test('opstellingen: juiste aantallen, binnen het veld en geen spelers op elkaar', () => {
  for (const [sport, list] of Object.entries(shapes)) {
    const {length, width} = sports[sport];
    for (const a of opties(sport, 'A')) for (const b of opties(sport, 'B')) {
      const {actors} = matchup(sport, a, b);
      const players = Object.entries(actors).filter(([id]) => id !== 'bal');
      assert.equal(players.filter(([id]) => id[0] === 'A').length, tal[sport], `${sport} ${a}`);
      assert.equal(players.filter(([id]) => id[0] === 'B').length, tal[sport], `${sport} ${b}`);
      for (const [id, p] of players) assert.ok(p.x >= 0 && p.x <= length && p.y >= 0 && p.y <= width, `${sport} ${id} binnen het veld`);
      for (let i = 0; i < players.length; i++) for (let j = i + 1; j < players.length; j++) {
        const d = Math.hypot(players[i][1].x - players[j][1].x, players[i][1].y - players[j][1].y);
        assert.ok(d > ruimte[sport], `${sport} ${a}–${b}: ${players[i][0]} en ${players[j][0]} staan op elkaar`);
      }
    }
    assert.ok(Object.keys(list).length >= 2);
  }
});

test('voetbal: bekende verhoudingen op het middenveld en in de opbouw', () => {
  assert.deepEqual(telling('voetbal', '4-4-2', '4-3-3')['Centrum · middenveld'], [2, 3]);
  assert.deepEqual(telling('voetbal', '4-3-3', '4-4-2')['Centrum · middenveld'], [3, 2]);
  assert.deepEqual(telling('voetbal', '3-5-2', '4-4-2')['Centrum · eigen derde'], [3, 2]);
  const vleugel = telling('voetbal', '3-5-2', '4-3-3');
  assert.deepEqual(vleugel['Links · eigen derde'], [0, 1]);
  assert.deepEqual(vleugel['Rechts · eigen derde'], [0, 1]);
  // Keepers tellen niet mee: 10 veldspelers per team.
  for (const [a, b] of [['4-4-2','3-5-2'], ['4-3-3','4-3-3']]) {
    const sum = Object.values(telling('voetbal', a, b)).reduce((s, [x, y]) => [s[0] + x, s[1] + y], [0, 0]);
    assert.deepEqual(sum, [10, 10]);
  }
});

test('basketbal, handbal en volleybal: zone tegen mandekking en spelverdeler aan het net', () => {
  const zone = telling('basketbal', '5 buiten', '2-3 zone');
  assert.deepEqual(zone['Bij de basket'], [0, 3]);
  assert.ok(zone['Linkerkant, buiten'][0] > zone['Linkerkant, buiten'][1]);
  for (const [a, b] of Object.values(telling('basketbal', '4 buiten, 1 binnen', 'Mandekking'))) assert.equal(a, b);
  const zesnul = telling('handbal', '3-3 aanval', '6-0 verdediging');
  for (const kant of ['Links', 'Centrum', 'Rechts']) {
    assert.ok(zesnul[kant + ' op afstand'][0] > zesnul[kant + ' op afstand'][1]);
    assert.ok(zesnul[kant + ' bij de cirkel'][0] < zesnul[kant + ' bij de cirkel'][1]);
  }
  assert.deepEqual(telling('volleybal', '5-1', '5-1')['Links aan het net (positie 4)'], [1, 1]);
  assert.deepEqual(telling('volleybal', '4-2', '5-1')['Links aan het net (positie 4)'], [0, 1]);
  assert.deepEqual(telling('volleybal', '5-1', '5-1', {rotA: 3})['Links aan het net (positie 4)'], [0, 1]);
});

test('zones: elk label ligt in zijn eigen vak', () => {
  for (const sport of Object.keys(shapes)) {
    const layout = zoneLayout(sport);
    layout.labels.forEach((p, i) => assert.equal(zoneOf(sport, p), i, `${sport} vak ${i}`));
  }
});

test('passlijn: een speler op de lijn sluit de pass af', () => {
  const actors = {A1: {x: 0, y: 0}, A2: {x: 10, y: 0}, B1: {x: 5, y: 1}};
  assert.equal(passLane(actors, 'A1', 'A2'), 1);
});

test('vragen: per sport minstens 12, per ronde minstens 4, met hint, uitleg en een oplosbaar antwoord', () => {
  assert.equal(rondes.length, 3);
  for (const [sport, list] of Object.entries(vragen)) {
    assert.ok(list.length >= 12, sport);
    for (const r of [1, 2, 3]) assert.ok(list.filter(q => q.ronde === r).length >= 4, `${sport} ronde ${r}`);
    assert.equal(new Set(list.map(q => q.vraag + JSON.stringify(q.bord))).size, list.length, `${sport}: dubbele vraag`);
    assert.ok(new Set(list.map(q => q.type)).size >= 3, `${sport}: gemengde vraagtypen`);
    for (const q of list) {
      assert.ok(q.hint && q.uitleg, `${sport}: ${q.vraag}`);
      const {actors, roles} = bordVoor(sport, q.bord);
      if (q.type === 'kies') {
        assert.ok(q.opties.length >= 3);
        assert.ok(q.opties.slice(1).every(o => o[1]), `fout-feedback bij ${q.vraag}`);
        assert.equal(beoordeel(sport, q, 0, actors, roles).goed, true);
        assert.equal(beoordeel(sport, q, 1, actors, roles).goed, false);
      }
      if (q.type === 'zone') {
        const goed = correcteZones(sport, q, actors, roles);
        assert.ok(goed.length >= 1, `geen goed vak bij ${q.vraag}`);
        assert.ok(goed.length < zoneLayout(sport).names.length);
        const fout = zoneLayout(sport).names.findIndex((_, i) => !goed.includes(i));
        const result = beoordeel(sport, q, fout, actors, roles);
        assert.equal(result.goed, false);
        assert.match(result.tekst, /tegen|niemand/);
      }
      if (q.type === 'speler') {
        const goed = correcteSpelers(q, actors);
        assert.ok(goed.length >= 1 && goed.every(id => actors[id]), q.vraag);
        assert.equal(beoordeel(sport, q, goed[0], actors, roles).goed, true);
      }
      if (q.type === 'sleep') {
        assert.ok(actors[q.speler], q.vraag);
        assert.equal(beoordeel(sport, q, null, actors, roles).goed, false, `al goed bij de start: ${q.vraag}`);
        const {length, width} = sports[sport];
        let oplosbaar = false;
        for (let gx = 0; gx < 40 && !oplosbaar; gx++) for (let gy = 0; gy < 30 && !oplosbaar; gy++) {
          const moved = {...actors, [q.speler]: {x: (gx + .5) * length / 40, y: (gy + .5) * width / 30}};
          oplosbaar = beoordeel(sport, q, null, moved, roles).goed;
        }
        assert.ok(oplosbaar, `geen oplossing voor ${q.vraag}`);
      }
    }
  }
});

test('vragen: foute vakken krijgen feedback per denkfout', () => {
  const q = vragen.voetbal.find(item => item.type === 'zone' && item.goed.vak === 1 && item.goed.soort === 'ondertal');
  const {actors, roles} = bordVoor('voetbal', q.bord);
  assert.match(beoordeel('voetbal', q, 1, actors, roles).tekst, /niet in het middenveld/);
  assert.match(beoordeel('voetbal', q, 3, actors, roles).tekst, /Je zoekt ondertal/);
});

test('uitleg: voetbal volledig uitgewerkt, andere sporten kort, alle borden geldig', () => {
  const voetbal = kaarten.voetbal.filter(k => k.id !== 'basis');
  assert.deepEqual(voetbal.map(k => k.id), ['4-4-2', '4-3-3', '3-5-2']);
  for (const kaart of voetbal) {
    const titels = kaart.stappen.map(s => s.titel.toLowerCase()).join(' | ');
    for (const woord of ['waarom', 'sterke', 'zwakke', 'aanvallen', 'verdedigen', 'omschakelen', 'train']) assert.ok(titels.includes(woord), `${kaart.id} mist ${woord}`);
    assert.ok(kaart.stappen.filter(s => s.drill).length >= 2);
  }
  assert.ok(kaarten.voetbal[0].stappen.some(s => /rondo/i.test(s.tekst)) || voetbal.some(k => k.stappen.some(s => /rondo/i.test(s.titel))));
  for (const [sport, list] of Object.entries(kaarten)) {
    for (const kaart of list) for (const stap of kaart.stappen) {
      if (stap.drill) { assert.ok(drills[stap.drill], stap.drill); continue; }
      const {actors} = bordVoor(sport, stap.bord);
      for (const p of stap.bord.pijlen || []) for (const ref of [p.van, p.naar]) if (typeof ref === 'string') assert.ok(actors[ref], `${sport} ${kaart.id}: ${ref}`);
    }
    for (const id of new Set(opties(sport, 'A').concat(opties(sport, 'B')))) assert.ok(list.some(k => k.id === id), `${sport}: geen kaart voor ${id}`);
    for (const kaart of list.filter(k => k.id !== 'basis')) assert.ok(kaart.stappen.some(s => s.drill), `${sport} ${kaart.id}: geen oefenvorm`);
  }
});

test('husselen geeft een permutatie', () => {
  let seed = 3;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const order = husselen(6, random);
  assert.deepEqual([...order].sort(), [0, 1, 2, 3, 4, 5]);
});
