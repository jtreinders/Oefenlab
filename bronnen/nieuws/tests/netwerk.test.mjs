// Modeltests Nieuws en nepnieuws.  node --test bronnen/nieuws/tests/netwerk.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/maatschappijleer/nieuws/netwerk.js';

const net = M.maakNetwerk();
const B = id => M.BERICHTEN.find(b => b.id === id);
const R = (extra = {}) => ({ ...M.STANDAARD, ...extra });

test('netwerk: 150 accounts, 5 groepen, symmetrische verbindingen', () => {
  assert.equal(net.length, M.N);
  assert.equal(new Set(net.map(k => k.g)).size, 5);
  net.forEach(k => k.buren.forEach(j => assert.ok(net[j].buren.includes(k.i))));
});

test('zelfde seed geeft dezelfde verspreiding', () => {
  assert.deepEqual(M.simuleer(net, B('citroen'), R(), 7).eind, M.simuleer(net, B('citroen'), R(), 7).eind);
});

test('emotionele berichten komen verder dan rustige', () => {
  assert.ok(M.gemiddeld(net, B('sporthal'), R()).gezien > M.gemiddeld(net, B('bieb'), R()).gezien);
  assert.ok(M.gemiddeld(net, B('brand'), R()).gezien > M.gemiddeld(net, B('bieb'), R()).gezien, 'ook een waar bericht kan ver komen');
});

test('feed op meeste reacties versterkt emotionele berichten', () => {
  assert.ok(M.gemiddeld(net, B('sporthal'), R({ feed: 'reacties' })).gezien > 1.5 * M.gemiddeld(net, B('sporthal'), R()).gezien);
});

test('maatregelen remmen onware berichten', () => {
  const basis = M.gemiddeld(net, B('citroen'), R({ feed: 'reacties' })).gezien;
  for (const m of ['label', 'lees', 'limiet']) assert.ok(M.gemiddeld(net, B('citroen'), R({ feed: 'reacties', [m]: true })).gezien < basis, m);
});

test('een label verandert niets aan een waar bericht', () => {
  assert.equal(M.gemiddeld(net, B('brand'), R({ label: true })).gezien, M.gemiddeld(net, B('brand'), R()).gezien);
});

test('18 berichten: de helft klopt, elk heeft een uitleg, onware berichten hebben geen betrouwbare bron', () => {
  assert.equal(M.BERICHTEN.length, 18);
  assert.equal(M.BERICHTEN.filter(b => b.waar).length, 9);
  assert.equal(new Set(M.BERICHTEN.map(b => b.id)).size, 18);
  M.BERICHTEN.forEach(b => { assert.ok(b.waarom && b.afzender && b.tekst, b.id); if (!b.waar) assert.notEqual(b.bron, 'betrouwbaar', b.id); });
});
