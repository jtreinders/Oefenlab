// Tests voor het model van het lab Industriële chemie (node --test)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/industriele-chemie/model.js';

const dicht = (a, b, d = 0.05) => assert.ok(Math.abs(a - b) <= d, `${a} ≠ ${b}`);

test('molaire massa met BINAS-waarden', () => {
  dicht(M.molmassa('H2O'), 18.016, 0.001);
  dicht(M.molmassa('Ca(OH)2'), 74.096, 0.001);
  dicht(M.molmassa('C6H12O6'), 180.156, 0.001);
  dicht(M.molmassa('CH3COOC2H5'), 88.104, 0.001);
});

test('elke reactievergelijking is kloppend in massa', () => {
  for (const p of M.PROCESSEN) dicht(M.massaLinks(p), M.massaRechts(p), 0.02);
});

test('atoomeconomie van bekende processen', () => {
  dicht(M.atoomeconomie(M.proces('ammoniak')), 100, 0.001);
  dicht(M.atoomeconomie(M.proces('ethanol-v')), 51.1, 0.05);
  dicht(M.atoomeconomie(M.proces('kalk')), 56.0, 0.05);
  dicht(M.atoomeconomie(M.proces('eo-oud')), 25.5, 0.05);
});

test('theoretische opbrengst en rendement', () => {
  // 180,16 kg glucose geeft 2 kmol ethanol = 92,14 kg
  dicht(M.theoretisch(M.proces('ethanol-v'), M.molmassa('C6H12O6')), 2 * M.molmassa('C2H5OH'), 0.001);
  dicht(M.rendement(80, 100), 80);
  dicht(M.efactor(150, 100), 0.5);
});

test('blokschema: massabehoud en recycling', () => {
  for (const p of M.PROCESSEN) {
    const b = M.blokschema(p, 10, 25);
    dicht(b.s1, b.s4 + b.s5, 1e-9);
    if (p.conversie < 100) dicht(b.s6, b.s1 * 3, 1e-9);   // 25 % per doorgang: recycle = 3 × vers
    dicht(b.vers.reduce((s, x) => s + x.m, 0), b.s1, 1e-9);
  }
});

test('generatoren geven bruikbare vragen', () => {
  for (let i = 0; i < 200; i++) {
    const r = M.genRendement(); assert.ok(r.rd > 50 && r.rd < 100, 'rendement ' + r.rd);
    const s = M.genStroom(); assert.ok(s.stoffen.length > 0);
    const e = M.genEfactor(); assert.ok(e.afval > 0);
    const t = M.genTotaalrendement(); assert.ok(t.tot > 30 && t.tot < 100);
  }
});
