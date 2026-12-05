// Modeltests Gemeente.  node --test bronnen/gemeente/tests/gemeente.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../../../site/maatschappijleer/gemeente/gemeente.js';

const r1 = x => Math.round(x * 10) / 10;

test('startbegroting: lasten 224,2, baten 221,0, gat 3,2 miljoen', () => {
  assert.equal(r1(G.START.uitgaven), 224.2);
  assert.equal(r1(G.START.inkomsten), 221.0);
  assert.equal(r1(G.START.saldo), -3.2);
  assert.equal(G.START.sluitend, false);
});

test('raad: 29 zetels, coalitie 16, meerderheid 15', () => {
  assert.equal(G.PARTIJEN.reduce((s, p) => s + p.zetels, 0), G.RAADSZETELS);
  assert.equal(G.PARTIJEN.filter(p => p.coalitie).reduce((s, p) => s + p.zetels, 0), 16);
  assert.equal(G.MEERDERHEID, 15);
});

test('lokale lasten: ozb op woningen raakt eigenaren, niet huurders', () => {
  const r = G.bereken({ ozbw: 20 });
  assert.ok(r.lasten.eigenaar > G.START.lasten.eigenaar);
  assert.equal(Math.round(r.lasten.huurder), Math.round(G.START.lasten.huurder));
  assert.ok(Math.abs(G.START.lasten.eigenaar - 973) < 5, 'ongeveer € 973 per jaar');
});

test('schuifjes blijven binnen hun grenzen en vaste posten bewegen niet', () => {
  const r = G.bereken({ fonds: 25, inkomen: -25, afval: 50 });
  assert.equal(r1(r.ink.find(p => p.id === 'fonds').nieuw), 124.4);
  assert.equal(r.uit.find(p => p.id === 'inkomen').pct, -5);
  assert.equal(r.ink.find(p => p.id === 'afval').pct, 10);
});

test('breekpunten: Vrij Lindedam stemt tegen bij meer dan 10% ozb op woningen', () => {
  const vl = G.PARTIJEN.find(p => p.id === 'VL');
  assert.equal(G.oordeel(vl, { ozbw: 15 }).voor, false);
  assert.equal(G.oordeel(vl, { ozbw: 5, ozbnw: 5 }).voor, true);
});

test('elke uitdaging is haalbaar: een sluitende begroting met een meerderheid bestaat', () => {
  const w = { ozbnw: 10, parkeren: 15, heffingen: 10, bestuur: -3, sport: 0 };
  assert.ok(G.bereken(w).saldo > -0.05);
  assert.ok(G.stemming(w).aangenomen);
  const w2 = { ozbnw: 10, heffingen: 15, parkeren: 10, bestuur: -8, economie: -19, sport: 5, verkeer: 0 };
  assert.ok(G.bereken(w2).sluitend && G.stemming(w2).aangenomen, 'sporthal');
});
