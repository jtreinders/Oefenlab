'use strict';
// Gerichte vakinhoudsregressie: feitelijke bewering is niet hetzelfde als feit.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const src = fs.readFileSync(path.resolve(__dirname, '../src/banken/nederlands-lezen.vragen.js'), 'utf8');
const output = fs.readFileSync(path.resolve(__dirname, '../../../site/toetslab/banken/nederlands-lezen.vragen.js'), 'utf8');
const engine = fs.readFileSync(path.resolve(__dirname, '../src/engine.js'), 'utf8');
const element = {querySelectorAll: () => []};
const context = vm.createContext({window:{addEventListener(){}}, document:{querySelector:()=>element}, console, localStorage:{getItem:()=>null,setItem(){}}, URLSearchParams});
vm.runInContext(engine, context);
vm.runInContext(output, context);
const bank = vm.runInContext('TOETSLAB.banken.find(b=>b.id==="nederlands-lezen")', context);
const score = vm.runInContext('score', context);
const goodAnswer = vm.runInContext('goodAnswer', context);
const pick = vm.runInContext('pickQuestions', context);
const vraag = id => bank.vragen.find(q => q.id === id);
const plain = v => JSON.parse(JSON.stringify(v));

test('canonieke bron en uitgeleverde bank zijn bytegelijk', () => {
  assert.equal(src, output);
  assert.match(src, /syllabus Nederlands havo 2026 v2, p\. 15/);
  assert.doesNotMatch(src, /Feit = controleerbare bewering|Een feit kun je controleren, ook als het niet klopt|Daarom is het een feit\./i);
  assert.equal(new Set(bank.vragen.map(q=>q.id)).size, bank.vragen.length);
  assert(bank.leerdoelen.some(l=>l.id==='feitmening'&&l.lab[0].includes('taal-herkennen')));
  assert.match(bank.foutsoorten.feitmening.tip, /kan waar of onwaar zijn\. Als de bewering klopt, is het een feit/);
});
test('nl27 vraagt naar een controleerbare bewering, niet of de gegeven zin al waar is', () => {
  const q = vraag('nl27');
  assert.equal(q.type,'mm');
  assert.equal(q.ld,'feitmening');
  assert.match(q.q,/feitelijke bewering/);
  assert.deepEqual(plain(q.a),[0,2,4]);
  assert.match(q.uitleg,/begintijd van school.*kun je nagaan/);
  assert.equal(score(q, [0,2,4]).pt, q.p||1);
  assert.equal(score(q, [1,3]).pt, 0);
  assert.equal(score(q, null).pt, 0);
});
test('nl28 heeft precies één juist antwoord: onjuiste feitelijke bewering, nooit feit of mening', () => {
  const q = vraag('nl28');
  assert.equal(q.type,'mc');
  assert.equal(q.ld,'feitmening');
  assert.equal(q.opts.length,4);
  assert.equal(q.a,0);
  assert.match(goodAnswer(q),/^Een onjuiste feitelijke bewering/);
  assert.match(q.uitleg,/geen feit en ook geen mening/);
  // Vermijd de oude, nu dubbelzinnige afleider "Geen feit en geen mening".
  assert(!q.opts.includes('Geen feit en geen mening.'));
  for(let i=0;i<q.opts.length;i++) assert.equal(score(q,i).pt,i===0?(q.p||1):0);
  assert.equal(score(q,null).pt,0);
});
test('bestaande vijf feitmening-vragen blijven in hetzelfde leerdoel geselecteerd en scoren', () => {
  const vragen = bank.vragen.filter(q=>q.ld==='feitmening'&&!q.id.startsWith('bij'));
  assert.deepEqual(plain(vragen.map(q=>q.id)),['nl27','nl28','nl29','nl30','nl31']);
  const selectie = pick(bank,{niv:bank.niveaus[0],mode:'toets',n:10,soort:'alle',lds:['feitmening']});
  assert.deepEqual(plain(selectie.map(q=>q.id).filter(id=>!id.startsWith('bij')).sort()),['nl27','nl28','nl29','nl30','nl31']);
  assert.equal(score(vraag('nl29'),0).pt,1);
  assert.equal(score(vraag('nl30'),{0:'juist',1:'juist',2:'onjuist'}).pt,3);
  assert.equal(score(vraag('nl31'),0).pt,1);
});
