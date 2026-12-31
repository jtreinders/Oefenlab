/* Koude Oorlog: gegevens, rekenregels en vragen. Draai: node --test bronnen/koude-oorlog/tests/model.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
const MAP = new URL('../../../site/geschiedenis/koude-oorlog/', import.meta.url);
const K = await import(new URL('kern.js', MAP)), {lessons, levels, delen} = await import(new URL('oefenen.js', MAP)), {landen} = await import(new URL('landen.js', MAP));
const {levelsVoor, pastBij, ROUND, insidePolygon} = await import(new URL('../lab.js', MAP));

test('landen horen in elk jaar bij het juiste blok', () => {
  const vast = {nl: [1949, 'navo'], tr: [1949, 'west'], gr: [1952, 'navo'], es: [1981, 'geen'], brd: [1954, 'west'], ddr: [1955, 'pact'], hu: [1956, 'pact'], yu: [1955, 'eigen'], al: [1968, 'eigen'], at: [1955, 'geen'], pl: [1991, 'geen'], 'su-ua': [1991, 'nieuw'], 'su-ru': [1949, 'oost']};
  for (const [land, [jaar, b]] of Object.entries(vast)) assert.equal(K.blok(land, jaar), b, `${land} ${jaar}`);
  assert.equal(K.blok('es', 1982), 'navo'); assert.equal(K.blok('ddr', 1990), 'navo');
  assert.equal(Object.keys(landen).filter(l => K.blok(l, 1949) === 'navo').length, 10);
  for (const land of Object.keys(landen)) assert.ok(land.startsWith('su-') || K.NAMEN[land], land);
});
test('luchtbrug, raketten en stemming', () => {
  assert.equal(K.luchtbrug(450, 'c54').genoeg, true); assert.equal(K.luchtbrug(440, 'c54').genoeg, false); assert.equal(K.luchtbrug(1, 'c47').nodig, 1800);
  assert.ok(Math.abs(K.afstand([4.9, 52.37], [13.4, 52.52]) - 577) < 6);
  const raak = r => K.bereik(r).filter(b => b.raak).map(b => b.naam);
  assert.deepEqual(raak('r12'), ['Miami', 'Dallas', 'Washington']); assert.equal(raak('r14').length, 6); assert.ok(raak('jupiter').includes('Moskou'));
  const voor = Object.fromEntries(K.VAST.map(([id]) => [id, 'voor']));
  assert.equal(K.stemming(voor, 4).reden, 'ja'); assert.equal(K.stemming(voor, 3).reden, 'te-weinig'); assert.equal(K.stemming({...voor, su: 'tegen'}, 10).reden, 'veto'); assert.equal(K.stemming({...voor, cn: 'onthouding'}, 5).aangenomen, true);
});
test('elk niveau heeft genoeg vragen en elk onderdeel uitleg', () => {
  for (const {id} of K.NIVEAUS) {
    for (const l of levelsVoor(levels, id, K.NIVEAUS)) assert.ok(l.tasks.length >= ROUND, `${id} ${l.id}`);
    for (const d of delen.filter(d => pastBij(d, id, K.NIVEAUS))) assert.ok(lessons.some(l => l.deel === d.id && pastBij(l, id, K.NIVEAUS)), d.id);
  }
  assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length);
});
test('vragen: feedback bij elk fout antwoord, en de letters staan in het juiste land', () => {
  for (const t of levels.flatMap(l => l.tasks)) for (const s of t.steps) {
    assert.ok(s.kind === 'voorspel' || (s.hint && s.why), t.title);
    if (s.kind === 'keuze') s.answers.forEach(([, mis], i) => assert.equal(Boolean(mis), i !== s.correct, `${t.title}: ${s.answers[i][0]}`));
    if (s.kind === 'klik') for (const d of s.targets) {
      assert.ok(d.id === s.correct || s.mis[d.id], `${t.title}: ${d.name}`);
      assert.ok(landen[d.id === 'ua' ? 'su-ua' : d.id].some(v => insidePolygon(d.at, v[0])), d.name);
    }
    if (s.kind === 'getal') for (const [fout] of s.typical) assert.notEqual(fout, s.answer);
  }
});
test('elke foto bestaat en heeft een bronregel', () => {
  const csv = readFileSync(new URL('beeld/bronnen.csv', MAP), 'utf8'), beelden = readFileSync(new URL('beelden.js', MAP), 'utf8');
  for (const naam of [...lessons, ...levels.flatMap(l => l.tasks)].map(x => x.state.foto).filter(Boolean)) {
    assert.ok(existsSync(new URL(`beeld/${naam}.jpg`, MAP)), naam); assert.ok(csv.includes(`\n${naam}.jpg,`), naam); assert.ok(beelden.includes(naam), naam);
  }
});

test('kaart van 1955 en de besluiten van Kennedy', () => {
  for (const land of K.KLEURLAND) { assert.ok(landen[land] && K.NAMEN[land] && K.KLEURTIP[land], land); assert.ok(K.PENNEN[K.kleurGoed(land)]); }
  assert.deepEqual(['tr', 'brd', 'ddr', 'yu', 'at'].map(K.kleurGoed), ['navo', 'navo', 'pact', 'geen', 'geen']);
  for (const b of K.CRISIS) { assert.equal(b.opties.filter(o => o.echt).length, 1); assert.ok(b.vraag && b.echt && b.opties.length === 3 && b.opties.every(o => o.t && o.g)); }
  assert.ok(new Set(K.CRISIS.map(b => b.opties.findIndex(o => o.echt))).size > 1, 'het echte besluit staat niet steeds op dezelfde plek');
});
