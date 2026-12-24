// Gedeelde getalcontrole en gedeeld klein beeld op de telefoon (#1578).
// Draaien: node --test bronnen/tests/nakijken.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getalGoed, afgerondGoed, decimalen} from '../../site/gedeeld/nakijken.js';
import * as Techniek from '../../site/techniek/oefenen/getal.js';
import * as Magnetisme from '../../site/natuurkunde/magnetismelab/kern.js';
import * as Energie from '../../site/natuurkunde/energielab/kern.js';
import * as Constructie from '../../site/natuurkunde/constructielab/model.js';
import * as Elektromotor from '../../site/techniek/elektromotorlab/model.js';

test('goed afgerond is goed, te grof of verkeerd teken niet', () => {
  for (const [a, w] of [[0.107, 0.11], [0.195, 0.2], [-0.107, -0.11]]) assert.ok(afgerondGoed(a, w), `${w} bij ${a}`);
  for (const [a, w] of [[0.107, 0.12], [0.107, 0.1], [0.006, 0.01], [0.195, -0.2], [0.004, 0], [0.1, NaN]]) assert.ok(!afgerondGoed(a, w), `${w} bij ${a}`);
});

test('heel kleine getallen worden niet te ruim nagekeken', () => {
  assert.equal(decimalen(4.5e-19), 20);
  assert.equal(decimalen(0.05), 2);
  assert.equal(decimalen(1200), 0);
  assert.ok(getalGoed({antwoord: 4.14e-19, tol: 0.015}, 4.1e-19));
  assert.ok(!getalGoed({antwoord: 4.14e-19, tol: 0.015}, 4.5e-19));
  assert.ok(!getalGoed({antwoord: 4.14e-19, tol: 0.015}, 0));
});

test('afrond en minMarge', () => {
  assert.ok(getalGoed({antwoord: 0.023, tol: 0.02, afrond: 2}, 0.02));
  assert.ok(!getalGoed({antwoord: 0.023, tol: 0.02}, 0.02), 'zonder afrond is dit te grof');
  assert.ok(!getalGoed({antwoord: 0.004, afrond: 2}, 0), 'nul is geen afgerond antwoord');
  assert.ok(getalGoed({antwoord: 0.54, tol: 0.02, minMarge: 0.05}, 0.5));
  assert.ok(!getalGoed({antwoord: 0.052, tol: 0.02, minMarge: 0.05}, 0.1), 'minMarge is hoogstens 10 %');
});

test('de labs gebruiken de gedeelde controle met hun eigen marge', () => {
  assert.equal(Techniek.getalGoed, getalGoed);
  assert.ok(Magnetisme.getalGoed({antwoord: 0.026, tol: 0.02, afrond: 2}, 0.03));
  assert.ok(Energie.kloptEuro(0.03, 0.0256));
  assert.ok(!Energie.kloptEuro(0, 0.004));
  for (const M of [Constructie, Elektromotor]) {
    assert.ok(M.klopt('0,33', 1 / 3));
    assert.ok(M.klopt('102', 100));
    assert.ok(!M.klopt('103', 100));
    assert.ok(!M.klopt('', 100));
  }
});

const lees = pad => readFileSync(new URL(`../../site/${pad}`, import.meta.url), 'utf8');
const KLEIN = ['natuurkunde/geluidlab.html', ...['magnetismelab', 'spectrumlab', 'constructielab'].map(l => `natuurkunde/${l}/index.html`),
  ...['elektromotorlab', 'motorenlab', 'stoomlab', 'plclab', 'transmissielab', 'laslab', 'hydraulieklab', 'warmtepomplab'].map(l => `techniek/${l}/index.html`)];

test('labs met een klein beeld hebben de klassen en het gedeelde script', () => {
  for (const pad of KLEIN) {
    const h = lees(pad);
    assert.match(h, /class="viewer-card beeld-klein/, pad);
    assert.equal(h.match(/class="chipbtn pauzeknop"/g)?.length, 1, pad);
    assert.match(h, /gedeeld\/lab\.css/, pad);
  }
  for (const pad of [...KLEIN, ...['waterlab', 'energielab', 'warmtelab', 'drijvenlab', 'lenzenlab'].map(l => `natuurkunde/${l}/index.html`)]) assert.match(lees(pad), /<script src="(\.\.\/)+gedeeld\/vraag-in-beeld\.js"><\/script>/, pad);
});

test('vraagInBeeld schuift alleen als het beeld de vraag bedekt', () => {
  const maak = (top, smal) => {
    let geschoven = 0;
    const window = {scrollBy: (_, d) => { geschoven += d; }};
    const document = {querySelector: s => ({getBoundingClientRect: () => s === '#left' ? {top} : {height: 150}})};
    new Function('window', 'document', 'matchMedia', lees('gedeeld/vraag-in-beeld.js'))(window, document, () => ({matches: smal}));
    window.vraagInBeeld();
    return geschoven;
  };
  assert.equal(maak(100, true), -58);
  assert.equal(maak(300, true), 0);
  assert.equal(maak(100, false), 0);
});
