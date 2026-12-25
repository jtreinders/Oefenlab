// Tests voor de naamgevingsmotor van Organische naamgeving (site/scheikunde/naamgeving/model.js)
// Draaien: node --test bronnen/tests/naamgeving.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/naamgeving/model.js';

const s = (n, groepen = [], bindingen = {}) => ({n, groepen, bindingen});
const zaad = x => () => (x = (x * 16807) % 2147483647) / 2147483647;

test('bekende namen', () => {
  const T = [
    [s(3, [{p: 2, g: 'me'}]), 'methylpropaan'],
    [s(4, [{p: 2, g: 'me'}, {p: 3, g: 'me'}]), '2,3-dimethylbutaan'],
    [s(4, [{p: 2, g: 'et'}]), '3-methylpentaan'],
    [s(5, [{p: 4, g: 'me'}]), '2-methylpentaan'],
    [s(6, [{p: 2, g: 'me'}, {p: 3, g: 'et'}]), '3-ethyl-2-methylhexaan'],
    [s(5, [{p: 2, g: 'me'}, {p: 2, g: 'me'}]), '2,2-dimethylpentaan'],
    [s(4, [{p: 3, g: 'Cl'}, {p: 2, g: 'Br'}]), '2-broom-3-chloorbutaan'],
    [s(4, [{p: 1, g: 'Cl'}, {p: 4, g: 'Br'}]), '1-broom-4-chloorbutaan'],
    [s(1, [{p: 1, g: 'Cl'}, {p: 1, g: 'F'}, {p: 1, g: 'F'}]), 'chloordifluormethaan'],
    [s(2, [{p: 1, g: 'OH'}]), 'ethanol'],
    [s(3, [{p: 2, g: 'OH'}]), 'propaan-2-ol'],
    [s(3, [{p: 1, g: 'OH'}]), 'propaan-1-ol'],
    [s(2, [{p: 1, g: 'OH'}, {p: 2, g: 'OH'}]), 'ethaan-1,2-diol'],
    [s(3, [{p: 1, g: 'OH'}, {p: 2, g: 'OH'}, {p: 3, g: 'OH'}]), 'propaan-1,2,3-triol'],
    [s(4, [{p: 2, g: 'me'}, {p: 1, g: 'OH'}]), '2-methylbutaan-1-ol'],
    [s(2, [{p: 1, g: 'NH2'}]), 'ethaanamine'],
    [s(3, [{p: 2, g: 'NH2'}]), 'propaan-2-amine'],
    [s(1, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}]), 'methaanzuur'],
    [s(2, [{p: 2, g: 'O'}, {p: 2, g: 'OH'}]), 'ethaanzuur'],
    [s(4, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 4, g: 'O'}, {p: 4, g: 'OH'}]), 'butaandizuur'],
    [s(2, [{p: 1, g: 'O'}, {p: 1, g: 'OEt'}]), 'ethylethanoaat'],
    [s(4, [{p: 1, g: 'O'}, {p: 1, g: 'OMe'}]), 'methylbutanoaat'],
    [s(3, [{p: 1, g: 'O'}, {p: 1, g: 'OMe'}, {p: 2, g: 'me'}]), 'methyl-2-methylpropanoaat'],
    [s(1, [{p: 1, g: 'O'}]), 'methanal'],
    [s(2, [{p: 1, g: 'O'}]), 'ethanal'],
    [s(3, [{p: 2, g: 'O'}]), 'propanon'],
    [s(4, [{p: 2, g: 'O'}]), 'butanon'],
    [s(5, [{p: 2, g: 'O'}]), 'pentaan-2-on'],
    [s(3, [], {1: 2}), 'propeen'],
    [s(4, [], {2: 2}), 'but-2-een'],
    [s(4, [], {3: 2}), 'but-1-een'],
    [s(4, [], {1: 2, 3: 2}), 'buta-1,3-dieen'],
    [s(2, [], {1: 3}), 'ethyn'],
    [s(3, [{p: 2, g: 'me'}], {1: 2}), 'methylpropeen'],
    [s(4, [{p: 3, g: 'OH'}], {1: 2}), 'but-3-een-2-ol'],
    [s(3, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'OH'}]), '2-hydroxypropaanzuur'],
    [s(2, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'NH2'}]), 'aminoethaanzuur'],
    [s(4, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 3, g: 'O'}]), '3-oxobutaanzuur'],
  ];
  for (const [spec, naam] of T) assert.equal(M.naamVan(spec), naam, JSON.stringify(spec));
});

test('ongeldige of onbekende structuren krijgen een melding', () => {
  assert.match(M.benoem(s(3, [{p: 2, g: 'me'}, {p: 2, g: 'me'}, {p: 2, g: 'me'}])).fout, /vier bindingen/);
  assert.match(M.benoem(s(3, [{p: 2, g: 'OEt'}])).fout, /ether/);
  assert.match(M.benoem(s(3, [{p: 2, g: 'OH'}, {p: 2, g: 'OH'}])).fout, /niet stabiel/);
  assert.match(M.benoem(s(3, [{p: 2, g: 'OH'}], {1: 2})).fout, /enol/);
});

test('molecuulformules', () => {
  assert.equal(M.formule(s(2, [{p: 1, g: 'OH'}])).tekst, 'C₂H₆O');
  assert.equal(M.formule(s(2, [{p: 1, g: 'O'}, {p: 1, g: 'OEt'}])).tekst, 'C₄H₈O₂');
  assert.equal(M.formule(s(4, [{p: 2, g: 'Br'}, {p: 3, g: 'Cl'}])).tekst, 'C₄H₈BrCl');
  assert.equal(M.formule(s(3, [{p: 2, g: 'NH2'}])).tekst, 'C₃H₉N');
});

test('nakijken: varianten goed, typische fouten met de juiste uitleg', () => {
  const ok = (naam, spec) => assert.ok(M.controleerNaam(naam, M.benoem(spec)).goed, naam);
  const mis = (naam, spec, re) => { const c = M.controleerNaam(naam, M.benoem(spec)); assert.ok(!c.goed, naam); assert.match(c.melding, re, naam); };
  ok('2-methylpropaan', s(3, [{p: 2, g: 'me'}])); ok('Methylpropaan', s(3, [{p: 2, g: 'me'}])); ok('propaan–2–ol', s(3, [{p: 2, g: 'OH'}]));
  ok('ethanamine', s(2, [{p: 1, g: 'NH2'}])); ok('ethyl ethanoaat', s(2, [{p: 1, g: 'O'}, {p: 1, g: 'OEt'}])); ok('propaan-2-on', s(3, [{p: 2, g: 'O'}]));
  mis('2-ethylbutaan', s(4, [{p: 2, g: 'et'}]), /langste keten/);
  mis('3-broom-2-chloorbutaan', s(4, [{p: 2, g: 'Br'}, {p: 3, g: 'Cl'}]), /verkeerde kant/);
  mis('4-methylpentaan', s(5, [{p: 4, g: 'me'}]), /verkeerde kant/);
  mis('2-chloor-3-broombutaan', s(4, [{p: 2, g: 'Br'}, {p: 3, g: 'Cl'}]), /alfabetische/);
  mis('propanol', s(3, [{p: 2, g: 'OH'}]), /plaatsnummers/);
  // Besluit JT 24-12-2026 (vervangt #1138): de oudere schrijfwijze telt bij elke stof goed, met de melding welke naam de voorkeur heeft.
  ok('2-propanol', s(3, [{p: 2, g: 'OH'}])); ok('propaan-2-ol', s(3, [{p: 2, g: 'OH'}]));
  mis('propaan-1-ol', s(3, [{p: 2, g: 'OH'}]), /verkeerde kant|plaatsnummers/);
  mis('2-propanol', s(3, [{p: 1, g: 'OH'}]), /./);
  ok('2-butanol', s(4, [{p: 2, g: 'OH'}])); ok('1-propanol', s(3, [{p: 1, g: 'OH'}]));
  assert.equal(M.controleerNaam('2-butanol', M.benoem(s(4, [{p: 2, g: 'OH'}]))).ouder, true);
  assert.ok(!M.controleerNaam('butaan-2-ol', M.benoem(s(4, [{p: 2, g: 'OH'}]))).ouder);
  mis('3-butanol', s(4, [{p: 2, g: 'OH'}]), /./);
  assert.deepEqual(M.oudereNamen('but-2-een'), ['2-buteen']); assert.deepEqual(M.oudereNamen('butaan-2-on'), ['2-butanon']);
  assert.deepEqual(M.oudereNamen('pentaan-2,3-diol'), ['2,3-pentaandiol']); assert.deepEqual(M.oudereNamen('3-methylbutaan-2-ol'), ['3-methyl-2-butanol']);
  assert.ok(M.oudereNamen('ethaanzuur').includes('azijnzuur') && M.oudereNamen('methaanamine').includes('methylamine'));
  assert.deepEqual(M.oudereNamen('2-methylpropaan'), []);
  mis('propaan-2-on', s(3, [{p: 2, g: 'OH'}]), /uitgang/);
  mis('2,3-methylbutaan', s(4, [{p: 2, g: 'me'}, {p: 3, g: 'me'}]), /./);
});

test('stereo-isomerie: cis-trans, asymmetrische C-atomen en aantallen', async () => {
  const S = await import('../../site/scheikunde/naamgeving/stereo.js');
  const a = spec => S.analyse(spec);
  assert.equal(a({...s(4, [], {2: 2}), stereo: {2: 'cis'}}).naam, 'cis-but-2-een');
  assert.equal(a({...s(4, [], {2: 2}), stereo: {2: 'trans'}}).naam, 'trans-but-2-een');
  assert.equal(a({...s(2, [{p: 1, g: 'Cl'}, {p: 2, g: 'Cl'}], {1: 2}), stereo: {1: 'cis'}}).naam, 'cis-1,2-dichlooretheen');
  assert.equal(a({...s(5, [{p: 3, g: 'me'}], {2: 2}), stereo: {2: 'cis'}}).naam, 'cis-3-methylpent-2-een');
  assert.equal(a(s(4, [], {1: 2})).ct.length, 0);
  assert.equal(a(s(4, [{p: 2, g: 'me'}], {2: 2})).ct.length, 0);
  assert.deepEqual(a(s(4, [{p: 2, g: 'OH'}])).chNummers, ['C2']);
  assert.equal(a(s(3, [{p: 2, g: 'OH'}])).ch.length, 0);
  assert.equal(a(s(3, [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'NH2'}])).ch.length, 1);
  assert.equal(a(s(6, [{p: 3, g: 'me'}])).ch.length, 1);
  assert.equal(a(s(5, [{p: 3, g: 'OH'}])).ch.length, 0);
  assert.equal(a(s(4, [{p: 2, g: 'OH'}, {p: 3, g: 'Cl'}])).max, 4);
  const b = a({...s(4, [], {2: 2}), stereo: {2: 'cis'}});
  assert.ok(S.controleerStereoNaam('cis-but-2-een', b).goed);
  assert.match(S.controleerStereoNaam('but-2-een', b).melding, /cis- of trans-/);
  assert.match(S.controleerStereoNaam('trans-but-2-een', b).melding, /dezelfde kant/);
});

test('generatoren: geldige, eenduidige stoffen waarvan de eigen naam goed wordt gekeurd', () => {
  M.zetRandom(zaad(11));
  for (const g of M.GEN_VWO) for (let i = 0; i < 40; i++) {
    const r = M.GEN[g](true);
    assert.ok(r.ok && !r.twijfel, g);
    for (const v of r.varianten) assert.ok(M.controleerNaam(v, r).goed, v);
    for (const a of M.afleiders(r)) assert.notEqual(M.normaal(a.naam), M.normaal(r.naam));
  }
  M.zetRandom(Math.random);
});
