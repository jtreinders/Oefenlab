import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sports} from '../../../site/natuurkunde/tactieklab/model.mjs';
import {shapes, opties, matchup, zoneCounts, zoneOf, zoneLayout, passLane, lijnAfstand, drukZetten, drukNiveaus, opstellingsfouten, positieVan, spelerOp, vastePlekken} from '../../../site/natuurkunde/tactieklab/opstellingen.mjs';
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
      const {actors, roles, druk} = bordVoor(sport, q.bord);
      const info = {druk};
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
        const goed = correcteSpelers(q, actors, info);
        assert.ok(goed.length >= 1 && goed.every(id => actors[id]), q.vraag);
        assert.equal(beoordeel(sport, q, goed[0], actors, roles, info).goed, true);
        // Een fout antwoord van het goede team krijgt eigen feedback.
        const team = q.team || (q.bord.A ? 'A' : 'B');
        const fout = Object.keys(actors).find(id => id[0] === team && !goed.includes(id));
        if (fout) {
          const r = beoordeel(sport, q, fout, actors, roles, info);
          assert.equal(r.goed, false, q.vraag);
          assert.ok(r.tekst.length > 5, q.vraag);
        }
      }
      if (q.type === 'sleep') {
        assert.ok(actors[q.speler], q.vraag);
        assert.equal(beoordeel(sport, q, null, actors, roles, info).goed, false, `al goed bij de start: ${q.vraag}`);
        const {length, width} = sports[sport];
        let oplosbaar = false;
        for (let gx = 0; gx < 40 && !oplosbaar; gx++) for (let gy = 0; gy < 30 && !oplosbaar; gy++) {
          const moved = {...actors, [q.speler]: {x: (gx + .5) * length / 40, y: (gy + .5) * width / 30}};
          oplosbaar = beoordeel(sport, q, null, moved, roles, info).goed;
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


// ---------- Ronde 3: hockey, volleybal en basketbal uitgewerkt ----------

test('hockey: echte hockeyopstellingen en bekende verhoudingen per vak', () => {
  assert.deepEqual(Object.keys(shapes.hockey), ['K-1-3-3-3', 'K-3-1-3-3', 'K-3-4-3', 'K-1-3-4-2']);
  const rollen = name => matchup('hockey', name).roles;
  assert.match(rollen('K-1-3-3-3').A2, /laatste man/);
  assert.match(rollen('K-3-1-3-3').A5, /vóór de achterlijn/);
  // De vrije verdediger staat achter (K-1) of vóór (K-3-1) de rij van drie.
  const x = (name, id) => matchup('hockey', name).actors[id].x;
  assert.ok(x('K-1-3-3-3', 'A2') < Math.min(x('K-1-3-3-3', 'A3'), x('K-1-3-3-3', 'A4'), x('K-1-3-3-3', 'A5')));
  assert.ok(x('K-3-1-3-3', 'A5') > Math.max(x('K-3-1-3-3', 'A2'), x('K-3-1-3-3', 'A3'), x('K-3-1-3-3', 'A4')));
  assert.deepEqual(telling('hockey', 'K-1-3-3-3', 'K-3-4-3')['Centrum · eigen derde'], [2, 1]);
  assert.deepEqual(telling('hockey', 'K-1-3-3-3', 'K-3-4-3')['Centrum · middenveld'], [1, 2]);
  assert.deepEqual(telling('hockey', 'K-3-4-3', 'K-1-3-3-3')['Centrum · middenveld'], [2, 1]);
  const twee = telling('hockey', 'K-1-3-4-2', 'K-1-3-3-3');
  assert.deepEqual(twee['Links · laatste derde'], [0, 1]);
  assert.deepEqual(twee['Rechts · laatste derde'], [0, 1]);
  assert.deepEqual(twee['Centrum · middenveld'], [2, 1]);
});

test('hockey: druk zetten verschuift team A naar de grens, met een point en dichte passlijnen', () => {
  const grenzen = Object.keys(drukNiveaus).map(n => drukNiveaus[n].grens(91.4));
  assert.ok(grenzen[0] > grenzen[1] && grenzen[1] > grenzen[2], 'vol ligt verder naar voren dan ¾, ¾ verder dan half');
  for (const a of opties('hockey', 'A')) for (const b of opties('hockey', 'B')) for (const niveau of Object.keys(drukNiveaus)) {
    const {actors} = matchup('hockey', a, b);
    const d = drukZetten(actors, niveau);
    const p = d.actors, tag = `${a}–${b} ${niveau}`;
    const veld = Object.keys(p).filter(id => id !== 'bal' && id.slice(1) !== '1');
    for (const id of Object.keys(p)) assert.ok(p[id].x >= 0 && p[id].x <= 91.4 && p[id].y >= 0 && p[id].y <= 55, `${tag}: ${id} binnen het veld`);
    assert.deepEqual(p.A1, actors.A1, `${tag}: de keeper blijft staan`);
    // Het point staat het dichtst bij de bal en aan de kant van het midden (boven de bal).
    const afstand = id => Math.hypot(p[id].x - p.bal.x, p[id].y - p.bal.y);
    // (Een speler die een heel korte passlijn dichtzet, mag dichterbij staan: hij dekt die ontvanger kort.)
    assert.equal(veld.filter(id => id[0] === 'A' && !d.sluiters.includes(id)).sort((m, n) => afstand(m) - afstand(n))[0], d.point, tag);
    assert.ok(p[d.point].y < p.bal.y, `${tag}: point komt van de middenkant`);
    assert.ok(Math.abs(p[d.houder].x - d.grens) < 6 || niveau === 'vol', `${tag}: de bal is bij de grens`);
    // Dichte lijnen: een speler van A staat op de lijn. De open lijn ligt aan de forehandkant (grotere y) en heeft een val.
    for (const id of d.dicht) assert.ok(passLane(p, d.houder, id) < 1.5, `${tag}: lijn naar ${id} is dicht`);
    assert.ok(d.dicht.every(id => p[id].y <= p[d.open].y), `${tag}: open lijn aan de forehandkant`);
    assert.equal(d.val.length, 2);
    for (const id of d.val) assert.ok(Math.hypot(p[id].x - p[d.open].x, p[id].y - p[d.open].y) < 12, `${tag}: val bij de open ontvanger`);
    // Het blok van A staat achter de grens, behalve het point, de spelers die passlijnen dichtzetten en de val.
    const vrij = veld.filter(id => id[0] === 'A' && id !== d.point && !d.sluiters.includes(id) && !d.val.includes(id));
    assert.ok(Math.max(...vrij.map(id => p[id].x)) <= Math.max(d.grens, p[d.houder].x) + 1, tag);
  }
});

test('volleybal: rotatie, opstellingsfout en systemen', () => {
  for (let rot = 0; rot < 6; rot++) for (let i = 1; i <= 6; i++) assert.equal(spelerOp(positieVan(i, rot), rot), i);
  assert.equal(positieVan(2, 1), 1, 'na één rotatie staat speler 2 op positie 1');
  for (const systeem of Object.keys(shapes.volleybal)) for (let rot = 0; rot < 6; rot++) {
    const {actors, roles} = matchup('volleybal', systeem, '5-1', {rotA: rot, rotB: rot});
    assert.deepEqual(opstellingsfouten(actors, 'A', rot), [], `${systeem} rotatie ${rot}: basisopstelling klopt`);
    assert.deepEqual(opstellingsfouten(actors, 'B', rot), [], `B ${rot}`);
    // Aanvallers van A aan het net: 6-2 altijd drie, 4-2 altijd twee, 5-1 drie of twee.
    const aan = zoneCounts('volleybal', actors, roles).reduce((s, c) => s + c.a, 0);
    assert.equal(aan, systeem === '6-2' ? 3 : systeem === '4-2' ? 2 : [2, 3, 4].includes(positieVan(1, rot)) ? 2 : 3, `${systeem} rotatie ${rot}`);
    // Na de opslag naar de vaste plekken: de spelverdeler die klaarlegt, staat aan het net rechts van het midden.
    const vast = vastePlekken(actors, roles, 'A', rot, systeem);
    const zetter = Object.keys(roles).filter(id => id[0] === 'A' && ['SV', 'S/D'].includes(roles[id]))
      .find(id => systeem === '4-2' ? [2, 3, 4].includes(positieVan(+id.slice(1), rot)) : systeem === '5-1' || ![2, 3, 4].includes(positieVan(+id.slice(1), rot)));
    assert.ok(vast[zetter].x > 7 && vast[zetter].y > 4.5, `${systeem} ${rot}: ${zetter} aan het net`);
  }
  // Speler 3 achter speler 6: één fout met precies die twee spelers. Bij een opslag telt de opslaggever niet mee.
  const {actors} = matchup('volleybal', '5-1', '5-1');
  const fout = opstellingsfouten({...actors, A3: {x: 1.5, y: 3.8}}, 'A', 0);
  assert.deepEqual(fout.map(f => f.spelers), [['A3', 'A6']]);
  assert.match(fout[0].tekst, /dichter bij het net/);
  const opslag = {...actors, A1: {x: 0, y: 3}};
  assert.ok(opstellingsfouten(opslag, 'A', 0).length > 0);
  assert.deepEqual(opstellingsfouten(opslag, 'A', 0, {serveert: true}), []);
  // Spelregels 2025-2028, regel 7.4: het serverende team mag overal in het eigen veld staan.
  assert.deepEqual(opstellingsfouten({...actors, A3: {x: 1.5, y: 3.8}}, 'A', 0, {serveert: true}), []);
  // Spiegeling: dezelfde fout bij team B.
  const b = {...actors, B3: {x: 18 - 1.5, y: 9 - 3.8}};
  assert.deepEqual(opstellingsfouten(b, 'B', 0).map(f => f.spelers), [['B3', 'B6']]);
});

test('uitleg: hockey, volleybal en basketbal per opstelling uitgewerkt, met oefenvormen en bijzondere kaarten', () => {
  const systemen = {hockey: Object.keys(shapes.hockey), volleybal: Object.keys(shapes.volleybal), basketbal: Object.keys(shapes.basketbal)};
  const extra = {hockey: ['druk', 'uitverdedigen'], volleybal: ['verdediging'], basketbal: ['help']};
  for (const [sport, namen] of Object.entries(systemen)) {
    const ids = kaarten[sport].map(k => k.id);
    assert.equal(ids[0], 'basis');
    for (const id of [...namen, ...extra[sport]]) assert.ok(ids.includes(id), `${sport}: kaart ${id}`);
    for (const naam of namen) {
      const kaart = kaarten[sport].find(k => k.id === naam);
      const titels = kaart.stappen.map(s => s.titel.toLowerCase()).join(' | ');
      for (const woord of ['waarom', 'sterke', 'zwakke', 'aanvallen', 'verdedigen', 'omschakelen', 'train']) assert.ok(titels.includes(woord), `${sport} ${naam} mist ${woord}`);
    }
    // Geen tekst die letterlijk Engels uit de bronnen overneemt.
    const alles = JSON.stringify(kaarten[sport]);
    for (const woord of ['sweeper', 'outlet', 'help side', 'penetrate']) assert.ok(!alles.toLowerCase().includes(woord), `${sport}: ${woord}`);
  }
  // Bijzondere borden: het point bij druk, een echte opstellingsfout, de helplijn.
  const druk = kaarten.hockey.find(k => k.id === 'druk');
  assert.ok(druk.stappen.some(s => s.bord?.toonPoint && bordVoor('hockey', s.bord).druk.point));
  const regel = kaarten.volleybal[0].stappen.find(s => s.bord?.fouten);
  assert.equal(opstellingsfouten(bordVoor('volleybal', regel.bord).actors, 'A', 0).length, 1);
  assert.ok(kaarten.basketbal.find(k => k.id === 'help').stappen.some(s => s.bord?.lijnen?.some(l => l.y === .5)));
});

test('vragen: minstens 12 nieuwe vragen voor hockey, volleybal en basketbal, met vragen op het bord', () => {
  for (const sport of ['hockey', 'volleybal', 'basketbal']) {
    const list = vragen[sport];
    assert.ok(list.length >= 24, `${sport}: ${list.length}`);
    assert.ok(list.filter(q => q.type !== 'kies').length >= 8, `${sport}: genoeg vragen op het bord`);
  }
  assert.ok(vragen.hockey.some(q => q.bord.druk && q.type === 'speler'));
  assert.ok(vragen.volleybal.some(q => q.type === 'sleep' && /opstellingsfout/.test(q.vraag)));
  assert.ok(vragen.basketbal.some(q => q.type === 'sleep' && /top/.test(q.vraag)));
});
