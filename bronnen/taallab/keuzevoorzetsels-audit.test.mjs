import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import lab from '../../site/duits/grammatica/keuzevoorzetsels.js';
import audio from '../../site/duits/grammatica/audio/keuzevoorzetsels.js';
import { maakItem, zinTekst, zinSleutel, spreekTekst } from '../../site/gedeeld/taallab-zin.js';

const stappen = Object.fromEntries(lab.stappen.map(s => [s.id, s]));
const items = s => stappen[s].zinnen.map((z, nr) => maakItem(stappen[s], z, nr));
const vind = (s, tekst) => items(s).find(i => zinTekst(i, true) === tekst);

test('Uitleg onderscheidt plaats van beweging en bestemming bij hetzelfde werkwoord, met leesbare routebeelden', () => {
  const rijen = lab.uitleg.tabel;
  const binnen = rijen.find(r => r[2].includes('laufen <b>im</b> Park'));
  const naar = rijen.find(r => r[2].includes('laufen <b>in den</b> Park'));
  assert.equal(binnen[1], 'Dativ'); assert.equal(naar[1], 'Akkusativ');
  assert.match(binnen[2], /aria-label="Pijl geheel binnen het park\."/);
  assert.match(naar[2], /aria-label="Pijl van buiten door de ingang het park in\."/);
  assert.notEqual(binnen[2].match(/M53 22H91/)[0], naar[2].match(/M4 22H60/)[0]);
  assert.match(lab.regels.wo, /Ook bij beweging op die plaats/);
  assert.match(lab.regels.wohin, /bestemming/);
  assert.match(lab.uitleg.letop.join(' '), /grammis\.ids-mannheim\.de\/progr@mm\/6858/);
  assert.doesNotMatch(JSON.stringify(lab.regels), /geen verplaatsing/);
});

test('De echte taallab-parser krijgt in elke oefenvorm dezelfde Dativ bij lopen binnen een plek', () => {
  assert.equal(vind('klik', 'Die Kinder laufen im Park.').regel, 'wo');
  for (const id of ['kies', 'vul']) {
    const i = vind(id, 'Die Kinder laufen im Park (m).');
    assert.deepEqual(i.antwoord, [['im']]); assert.equal(i.regel, 'wo');
    assert.match(i.vraag, /al in het park/); assert.equal(i.gaten, 1);
    if (id === 'kies') assert.deepEqual(i.opties, ['im', 'in den']);
  }
  assert.equal(vind('kies', 'Das Kind läuft in die Küche (v).').regel, 'wohin');
  assert.equal(vind('kies', 'Das Kind spielt in der Küche (v).').regel, 'wo');
  assert.match(vind('kies', 'Das Kind läuft in die Küche (v).').vraag, /de keuken in/);
  assert.match(vind('kies', 'Das Kind spielt in der Küche (v).').vraag, /daar al/);
});

test('Zinnen met lopen, gaan, springen, vliegen, rijden en rollen hebben bij keuze en invullen een duidelijke bedoelde context', () => {
  for (const id of ['kies', 'vul']) for (const i of items(id)) {
    const zin = zinTekst(i, true);
    if (/\b(läuft|laufen|rollt|springt|spring(en|e)|fährt|fahren|geht|gehen|fliegt|fliegen|spielt|spielen|ziehen)\b/.test(zin)) {
      assert.ok(i.vraag, `context ontbreekt: ${zin}`);
      assert.equal(i.gaten, 1);
    }
  }
});

test('Aantal oefenzinnen groeit per stap, alle audio-hashes passen bij de werkelijk uitgesproken zin', () => {
  const keys = new Set();
  for (const id of ['klik', 'kies', 'vul']) {
    assert.equal(items(id).length, 21);
    for (const i of items(id)) keys.add(zinSleutel(spreekTekst(zinTekst(i, true))));
  }
  for (const v of lab.uitleg.voorbeelden) keys.add(zinSleutel(spreekTekst(zinTekst(maakItem({ id: 'vb' }, v.zin, 0), true))));
  assert.deepEqual([...keys].sort(), audio);
  const nieuweSleutel = zinSleutel('Die Kinder laufen im Park.');
  assert.equal(nieuweSleutel, '592829b3');
  const basis = new URL('../../site/duits/grammatica/audio/', import.meta.url);
  assert.deepEqual(readFileSync(new URL(`keuzevoorzetsels/${nieuweSleutel}.mp3`, basis)), readFileSync(new URL(`sterke-werkwoorden/${nieuweSleutel}.mp3`, basis)));
});
