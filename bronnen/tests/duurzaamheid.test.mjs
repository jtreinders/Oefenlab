/* Biobrandstof (Energietransitie) en duurzame ontwikkeling (Voetafdruk). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../../site/aardrijkskunde/energietransitie/biomodel.js';
import { LANDEN, HDI } from '../../site/aardrijkskunde/voetafdruk/data.js';
import { vakVan } from '../../site/aardrijkskunde/voetafdruk/model.js';
import { ONDERDELEN as E } from '../../site/aardrijkskunde/energietransitie/inhoud.js';
import { ONDERDELEN as V } from '../../site/aardrijkskunde/voetafdruk/inhoud.js';

test('biobrandstof: uitstoot, grond en terugverdientijd', () => {
  const u = k => B.uitstoot(B.BIO[k]); assert.ok(Math.abs(u('aardolie') - 2.82) < .01); assert.ok(u('aardolie') > u('koolzaad') && u('koolzaad') > u('biet') && u('biet') > u('vet') && u('vet') > 0); assert.equal(u('alg'), null);
  assert.ok(Math.abs(B.hectare(B.BIO.koolzaad) - .758) < .01 && Math.abs(B.hectare(B.BIO.biet) - .282) < .01); assert.ok(B.zonHectare < B.hectare(B.BIO.biet) / 50);
  assert.ok(B.terugverdien(B.BIO.koolzaad) > 100 && B.terugverdien(B.BIO.biet) < 50);
});
test('ontwikkeling: elk land heeft een HDI en ligt in het juiste vak', () => {
  assert.deepEqual(Object.keys(HDI).sort(), Object.keys(LANDEN).sort()); assert.equal(vakVan('USA'), 'goed-boven'); assert.equal(vakVan('ETH'), 'arm-binnen'); assert.equal(vakVan('EGY'), 'goed-binnen'); assert.equal(vakVan('GHA'), 'arm-boven');
});
test('nieuwe vragen: minstens zeven, met unieke opties, hint en uitleg', () => {
  for (const [L, id] of [[E, 'bio'], [V, 'ontwikkeling']]) { const o = L.find(x => x.id === id); assert.ok(o.vragen.length >= 7); for (const v of o.vragen) { assert.equal(new Set(v.opties).size, 3); assert.ok(v.hint && v.uitleg); } }
});
