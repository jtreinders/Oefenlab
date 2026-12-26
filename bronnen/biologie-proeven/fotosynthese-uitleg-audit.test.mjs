import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { belletjes, fotosynthese } from '../../site/biologie/fotosynthese/model.mjs';
import { bladDeeltjes, korrelDeeltjes, pauzeknop, symbool } from '../../site/biologie/fotosynthese/deeltjes.js';
import { getal, grafiek, reeks, svg } from '../../site/biologie/biologie-proeven/beeld.mjs';

// Capture the real app's registration without mounting a browser. Use its own SVG- and model helpers.
const bron = readFileSync(new URL('../../site/biologie/fotosynthese/fotosynthese.js', import.meta.url), 'utf8');
let lab;
runInNewContext(bron.replace(/^import .*;\n/gm, ''), {
  belletjes, fotosynthese, bladDeeltjes, korrelDeeltjes, pauzeknop, symbool, getal, grafiek, reeks, svg, startProef: config => { lab = config; }
});
const les = lab.lessen.find(x => x.naam === 'Fotosynthese en verbranding');
const bij = stap => lab.beeld({ ...lab.begin(), ...les.stappen[stap][2] });

test('uitleg: licht geeft aan beide processen een pijl, netto is het verschil', () => {
  const { beeld, tekst } = bij(1);
  assert.match(beeld, /Gemaakt door fotosynthese: 6/);
  assert.match(beeld, /Verbruikt door verbranding: 2/);
  assert.match(beeld, /Netto: 6 − 2 = 4/);
  assert.match(beeld, /M18 88L342 88/); // naar rechts, zes
  assert.match(beeld, /M126 139L18 139/); // naar links, twee
  assert.match(beeld, /M18 201L234 201/); // naar rechts, vier
  assert.match(tekst, /zuurstof uit het blad en CO₂ erin/);
});

test('uitleg: in donker is fotosynthese nul; verbranding en netto-opname blijven', () => {
  const { beeld, tekst } = bij(2);
  assert.match(beeld, /Gemaakt door fotosynthese: 0/);
  assert.doesNotMatch(beeld, /stroke="#17703f"/);
  assert.match(beeld, /Verbruikt door verbranding: 2/);
  assert.match(beeld, /Netto: 0 − 2 = −2/);
  assert.match(beeld, /M126 201L18 201/);
  assert.match(tekst, /zuurstof het blad in en CO₂ eruit/);
});

test('uitleg: gelijk grote tegengestelde pijlen, geen netto pijl, echte ongescoorde zelfcheck', () => {
  const { beeld, tekst } = bij(3);
  assert.equal(les.stappen.length, 4);
  assert.match(beeld, /M18 88L126 88/);
  assert.match(beeld, /M126 139L18 139/);
  assert.match(beeld, /Netto: 2 − 2 = 0/);
  assert.doesNotMatch(beeld, /stroke="#294a8d"/);
  assert.match(tekst, /beide processen doorgaan/);
  assert.match(les.stappen[3][1], /<details[^>]*><summary>Controleer: netto nul\. Stoppen beide processen\?<\/summary>/);
  assert.match(les.stappen[3][1], /Antwoord: nee. Netto is 0/);
  assert.doesNotMatch(les.stappen[3][1], /data-actie|data-instelling|<form/);
});

test('vrije vergelijking, oefenbeelden en model blijven werken zonder de lesvoorbeelden', () => {
  const vrij = lab.beeld({ ...lab.begin(), zicht: 'vergelijk', dag:'dag' });
  assert.match(vrij.beeld, /Fotosynthese · loopt, alleen in licht/);
  assert.doesNotMatch(vrij.beeld, /denk-eenheden/);
  assert.deepEqual(Array.from(lab.routes, r => r.vragen.length), [13,13,12]);
  for (const route of lab.routes) for (const vraag of route.vragen) {
    assert.ok(vraag[2][vraag[3]], vraag[0]);
    if (vraag[6]) assert.doesNotMatch(lab.beeld({ ...lab.begin(), ...vraag[6] }).beeld, /denk-eenheden/);
  }
  const donker = fotosynthese({licht:0,co2:420,temperatuur:20});
  assert.equal(donker.bruto,0);
  assert.equal(donker.netto,-donker.ademhaling);
  assert.ok(fotosynthese({licht:600,co2:420,temperatuur:20}).netto > 0);
  const licht = 240 * donker.ademhaling / (28-donker.ademhaling);
  assert.ok(Math.abs(fotosynthese({licht,co2:420,temperatuur:20}).netto) < 1e-8);
});
