import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {kaarten, vragen, bronnen} from '../../../site/lo/basketbal/inhoud.mjs';

// De kaarten en vragen hieronder zijn de echte exports die app.js in de browser gebruikt.
// FIBA, Official Basketball Rules art. 25.2.1, en FIBA's actuele casus 18-12-2026.
test('de twee-stappenregel betreft balcontrole in beweging, niet een staande vangbal', () => {
  const lopen = kaarten.bal.find(k => k.titel === 'Lopen (passen)');
  assert.match(lopen.tekst, /Vang je de bal <strong>terwijl je beweegt<\/strong>, of beëindig je in beweging je dribbel/);
  assert.match(lopen.tekst, /<strong>twee stappen<\/strong> zetten om te stoppen, passen of schieten/);
  assert.match(lopen.tekst, /Stap 1 begint zodra na balcontrole één voet of beide voeten de grond raken/);
  assert.match(lopen.tekst, /vóór stap 2 los/);
  assert.match(lopen.tekst, /stilstaat met twee voeten op de grond\? Dan geldt de regel van het standbeen/);
  assert.deepEqual(lopen.bord.pijlen.map(p => p.label), ['1', '2']);
  assert.match(lopen.alt, /vangt de bal in beweging/);
});

test('de pivotkaart onderscheidt stilstaande vangbal, starten met dribbelen en pass/schot', () => {
  const pivot = kaarten.bal.find(k => k.titel === 'De pivot');
  assert.match(pivot.tekst, /Zodra je één voet optilt, wordt de andere voet je <strong>standbeen<\/strong>/);
  assert.match(pivot.tekst, /Laat de bal los vóór je je standbeen optilt/);
  assert.match(pivot.tekst, /Bij een pass of schot mag je van je standbeen afspringen, maar geen voet terug op de grond zetten voordat de bal los is/);
});

test('de oefenvragen onderscheiden legaal en illegaal grondcontact na balcontrole', () => {
  const q = vragen.bal.find(q => /Bij welke actie fluit je voor lopen/.test(q.vraag));
  assert.match(q.vraag, /vangt de bal in beweging/);
  assert.equal(q.opties[0][0], 'Hij zet drie stappen met de bal vast');
  assert.match(q.opties[1][1], /twee stappen zetten om te schieten/);
  assert.match(q.opties[2][0], /vóór stap 2 los/);
  const stil = vragen.bal.find(q => /stilstaat met beide voeten op de grond/.test(q.vraag));
  assert.equal(stil.opties[0][0], 'Draaien op zijn standbeen');
  assert.match(stil.opties[1][1], /geldt niet bij vangen vanuit stilstand/);
  const dribbel = vragen.bal.find(q => /Hoe begint hij goed te dribbelen/.test(q.vraag));
  assert.match(dribbel.opties[0][0], /Bal los voordat het standbeen omhooggaat/);
  assert.match(dribbel.opties[1][1], /Dat is lopen/);
  const pass = vragen.bal.find(q => /tilt zijn standbeen op en zet het weer neer/.test(q.vraag));
  assert.equal(pass.opties[0][0], 'Lopen: oranje krijgt de bal');
  assert.match(pass.uitleg, /mag je afspringen van je standbeen/);
  assert.match(pass.uitleg, /geen voet terugzetten voordat de bal los is/);
  assert.equal(vragen.bal.filter(q => q.ronde === 1).length, 5);
  assert.equal(vragen.bal.filter(q => q.ronde === 2).length, 5);
});

test('de HTML start de echte basketbal-app en het docentblok behoudt bron en keurstatus', () => {
  const html = readFileSync(new URL('../../../site/lo/basketbal/index.html', import.meta.url), 'utf8');
  const app = readFileSync(new URL('../../../site/lo/basketbal/app.js', import.meta.url), 'utf8');
  assert.match(html, /data-module="app\.js"/);
  assert.match(app, /import \{modules, kaarten, vragen, rondes, bronnen, TACTIEK\} from '\.\/inhoud\.js'/);
  assert.match(app, /naast de officiële spelregels gelegd/);
  assert.ok(bronnen.some(([t, url]) => t.includes('artikel 25.2.1') && url === 'https://www.fiba.basketball/en/news/euroleague-women-tough-calls-gameday-7'));
});
