// Tests voor het model van Chemie van het leven (site/scheikunde/biochemie/model.js)
// Draaien: node --test bronnen/tests/biochemie.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/biochemie/model.js';
import * as T from '../../site/scheikunde/biochemie/tekening.js';

test('vetten: formules, verzadiging en massa', () => {
  assert.equal(M.vet(['ste', 'ste', 'ste']).formule, 'C₅₇H₁₁₀O₆');      // tristearine
  assert.equal(M.vet(['ole', 'ole', 'ole']).formule, 'C₅₇H₁₀₄O₆');      // trioleïne
  assert.equal(M.vet(['pal', 'pal', 'pal']).formule, 'C₅₁H₉₈O₆');       // tripalmitine
  assert.ok(Math.abs(M.vet(['ste', 'ste', 'ste']).M - 891.5) < 0.5);
  assert.equal(M.vet(['lin', 'ole', 'lnn']).cc, 6);
  assert.equal(M.vzKort(M.vetzuur('ole')), 'C₁₇H₃₃COOH');
  assert.equal(M.vzKort(M.vetzuur('ste')), 'C₁₇H₃₅COOH');
  for (const v of M.VETZUREN) assert.equal(M.vzAtomen(v).H, 2 * v.C - 2 * v.cc);
});

test('koolhydraten', () => {
  assert.equal(M.formule(M.keten(2).at), 'C₁₂H₂₂O₁₁');
  assert.equal(M.keten(100).water, 99);
  assert.match(M.di('glc', 'fru').naam, /sacharose/);
  assert.match(M.di('fru', 'glc').naam, /sacharose/);
  assert.match(M.di('glc', 'glc').naam, /maltose/);
  assert.equal(M.di('fru', 'gal'), null);
});

test('DNA', () => {
  assert.equal(M.complement('ATGC'), 'TACG');
  assert.equal(M.rna('ATGC'), 'UACG');
  assert.equal(M.bruggen('ATGC'), 10);
  assert.equal(M.schoon(' at-gc x'), 'ATGC');
  for (let i = 0; i < 50; i++) { const c = M.genChargaff(); assert.equal(c.A + c.T + c.G + c.C, 100); }
});

test('tekeningen', () => {
  assert.match(T.vetSvg(['lau', 'lin', 'lnn']), /^<svg/);
  assert.match(T.suikerSvg('glc', 'gal', {los: true}), /^<svg/);
  assert.match(T.polySvg(4), /^<svg/);
  assert.match(T.dnaSvg('ATGCGT', {rna: true}), /uracil/);
  for (const s of M.STRUCTUUR) assert.match(T.eiwitSvg(s.id), /^<svg/);
});
