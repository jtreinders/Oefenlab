// Gedeelde getalcontrole en gedeeld klein beeld op de telefoon (#1578).
// Draaien: node --test bronnen/tests/nakijken.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getalGoed, afgerondGoed, decimalen, leesGetal, leesInvoer, significantGoed, cijfersVan, puntAanwijzing} from '../../site/gedeeld/nakijken.js';
import * as Techniek from '../../site/techniek/oefenen/getal.js';
import * as Magnetisme from '../../site/natuurkunde/magnetismelab/kern.js';
import * as Energie from '../../site/natuurkunde/energielab/kern.js';
import * as Constructie from '../../site/natuurkunde/constructielab/model.js';
import * as Elektromotor from '../../site/techniek/elektromotorlab/model.js';

const lees = pad => readFileSync(new URL(`../../site/${pad}`, import.meta.url), 'utf8');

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
    assert.ok(!M.klopt('106', 100));
    assert.ok(!M.klopt('', 100));
  }
  assert.ok(Constructie.klopt('104', 100), 'vmbo: marge 5 %');
  assert.ok(!Elektromotor.klopt('103', 100));
});

// Audit Vakinhoud 24-12-2026 (#2269, #2270): besluiten van JT over lezen en afronden.
test('lezen: één punt is een decimaalteken, duizendtallen alleen met twee punten of punt en komma', () => {
  const goed = [['0.075', 0.075], ['3.905', 3.905], ['1.250', 1.25], ['1,250', 1.25], ['1.250.000', 1250000], ['1.250,5', 1250.5], ['1,250.5', 1250.5],
    ['1 250', 1250], ['3 600 000', 3.6e6], ['−3,2', -3.2], ['-3,2', -3.2], ['+4', 4], ['.5', 0.5], ['≈ 3,1', 3.1], ['€ 2,40', 2.4],
    ['1,25·10³', 1250], ['1,25e3', 1250], ['1,25 × 10^3', 1250], ['1,25 x 10^3', 1250], ['1,25*10^-3', 0.00125], ['1,25·10⁻³', 0.00125], ['1,25.10^3', 1250],
    ['1,25·10-3', 0.00125], ['10^3', 1000], ['10⁻³', 0.001], ['6,67e-11', 6.67e-11], ['12,5 N', 12.5], ['12,5N', 12.5], ['0,5%', 0.5], ['12 cm³', 12], ['3,0·10⁻⁴ m', 3e-4], ['4 m/s', 4]];
  for (const [t, w] of goed) assert.ok(Math.abs(leesGetal(t) - w) <= 1e-12 * Math.abs(w), `${t} → ${leesGetal(t)}`);
  for (const t of ['', 'abc', '1.5.2', '1,2,3', '12 13', '12,5 5', '2 10^3', '1/3', '3 x 4', 'x10^3', 'N', null, undefined]) assert.ok(Number.isNaN(leesGetal(t)), `${t} is geen getal`);
  assert.ok(Number.isNaN(leesGetal('12,5 N', {eenheid: false})));
  assert.ok(Math.abs(leesGetal('1/3', {breuk: true}) - 1 / 3) < 1e-12);
  assert.deepEqual(leesInvoer('1,50 kg'), {waarde: 1.5, cijfers: 3, eenheid: 'kg'});
  assert.equal(leesInvoer('15000').cijfers, 2);
  assert.equal(leesInvoer('0,0750').cijfers, 3);
});

test('afrondregel: de juiste waarde in het aantal getypte cijfers, minstens twee', () => {
  const g = (stap, tekst) => getalGoed(stap, leesGetal(tekst));
  for (const [a, t] of [[11.58, '12'], [14580, '15000'], [14580, '14600'], [1.35, '1,4'], [1.35, '1,3'], [0.001067, '1,1e-3'], [1.07e-13, '1,1·10⁻¹³'], [10.5, '11'], [144, '140'], [99.6, '100'], [-11.58, '-12']])
    assert.ok(g({antwoord: a, tol: 0.02}, t), `${t} bij ${a}`);
  for (const [a, t] of [[11.58, '10'], [11.58, '11'], [14580, '14000'], [14580, '13000'], [154, '160'], [96, '100'], [1.35, '1'], [11.58, '-12'], [0.001067, '1,2e-3']])
    assert.ok(!g({antwoord: a, tol: 0.02}, t), `${t} bij ${a} mag niet`);
  assert.ok(!g({antwoord: 11.58, tol: 0}, '12'), 'tol 0 blijft exact');
  assert.ok(!g({antwoord: 11.58, tol: 0.02, streng: true}, '12'), 'streng: geen afrondregel');
  assert.ok(g({antwoord: 12, tol: 0}, '12') && g({antwoord: 12, tol: 0}, '12,0'));
  assert.ok(getalGoed({antwoord: 14580, tol: 0.02}, 15000), 'ook zonder leesGetal, met alleen het getal');
  assert.ok(significantGoed(1.667, 1.7) && !significantGoed(1.667, 1.6));
  assert.equal(cijfersVan(15000), 2); assert.equal(cijfersVan(0.075), 2); assert.equal(cijfersVan(1.25e-19), 3);
});

test('vmbo: marge 5 %, behalve bij exact en streng', () => {
  for (const niveau of ['vmbo', 'bb', 'kb', 'gt', 'tl', 'vmbo-kader']) assert.ok(getalGoed({antwoord: 200, tol: 0.02, niveau}, 209), niveau);
  assert.ok(!getalGoed({antwoord: 200, tol: 0.02, niveau: 'vmbo'}, 212));
  for (const niveau of [undefined, 'havo', 'vwo', 'hv']) assert.ok(!getalGoed({antwoord: 200, tol: 0.02, niveau}, 209), String(niveau));
  assert.ok(!getalGoed({antwoord: 200, tol: 0, niveau: 'vmbo'}, 201));
  assert.ok(!getalGoed({antwoord: 200, tol: 0.02, niveau: 'vmbo', streng: true}, 209));
});

test('geen vaste absolute speling: 0 en het verkeerde teken zijn nooit goed', () => {
  for (const a of [4.75e-19, 3.54e-19, 1e-30, 0.0004, 0.4, 5, -3e-12])
    for (const stap of [{antwoord: a}, {antwoord: a, tol: 0.03}, {antwoord: a, tol: 0}, {antwoord: a, afrond: 2}, {antwoord: a, minMarge: 0.05}, {antwoord: a, niveau: 'vmbo'}]) {
      assert.ok(!getalGoed(stap, 0), `0 bij ${a}`);
      assert.ok(!getalGoed(stap, -a), `${-a} bij ${a}`);
      assert.ok(getalGoed(stap, a), `${a} zelf`);
    }
  assert.ok(!getalGoed({antwoord: 4.75e-19, tol: 0.03}, 1e-30));
  assert.ok(!getalGoed({antwoord: 3.54e-19, tol: 0.015}, 1.06e-18));
  assert.ok(getalGoed({antwoord: 0, tol: 0}, 0) && !getalGoed({antwoord: 0, tol: 0}, 0.01));
});

test('een punt als duizendtal geeft een aanwijzing', () => {
  assert.match(puntAanwijzing('150.000', 150000), /150\.000 is 150,000\. Typ 150000 of 150 000\./);
  assert.match(puntAanwijzing('12.000 N', 12000), /Typ 12000/);
  assert.equal(puntAanwijzing('0.075', 75), '');
  assert.equal(puntAanwijzing('3.905', 3.905), '');
  assert.equal(puntAanwijzing('150,000', 150000), '');
});

test('de labs lezen en kijken na met de gedeelde functies', () => {
  for (const pad of ['natuurkunde/warmtelab/kern.js', 'natuurkunde/drijvenlab/kern.js', 'natuurkunde/lenzenlab/kern.js', 'natuurkunde/energielab/kern.js', 'natuurkunde/dichtheid/kern.js',
    'natuurkunde/magnetismelab/kern.js', 'natuurkunde/constructielab/model.js', 'natuurkunde/kracht-en-beweging/model.js', 'natuurkunde/rekenen-met-formules/kern.js',
    'natuurkunde/gravitatielab/model.js', 'natuurkunde/impuls-botsingen/model.js', 'natuurkunde/relativiteit/model.js', 'natuurkunde/energiebanden/model.js',
    'natuurkunde/kern-deeltjesprocessen/model.js', 'natuurkunde/natuurwetten-modellen/model.js', 'techniek/elektromotorlab/model.js',
    'scheikunde/energie/model.js', 'scheikunde/evenwicht/model.js', 'scheikunde/reactiesnelheid/vwo-model.js', 'scheikunde/bindingen/model.js',
    'scheikunde/schoonmaak/kern.js', 'scheikunde/zuren-basen/kern.js']) {
    const bron = lees(pad);
    assert.match(bron, /gedeeld\/nakijken\.js/, pad);
    assert.doesNotMatch(bron, /export function leesGetal/, `${pad}: geen eigen leesGetal meer`);
  }
});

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
