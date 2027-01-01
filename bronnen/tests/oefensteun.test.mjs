// Hulp die verdwijnt bij Oefenen (gedeeld/oefensteun.js): tussenstappen weglaten, terugzetten en een voorbeeld zoeken.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, existsSync} from 'node:fs';
import {klap, klapOpen, zoekVoorbeeld, steunKnop} from '../../site/gedeeld/oefensteun.js';

const g = (vraag, antwoord, extra = {}) => ({soort: 'getal', vraag, antwoord, ...extra}), k = (vraag, extra = {}) => ({soort: 'keuze', vraag, goed: 'a', opties: ['a', 'b'], ...extra});
const vraag = (...stappen) => ({tag: 't', prompt: 'p', stap: 0, mis: 0, stappen});

test('klap laat tussenstappen weg en neemt het beeld mee', () => {
  const Q = klap(vraag(k('Welke formule?', {toon: {f: 1}}), g('Hoeveel liter?', 3, {toon: {v: 1}}), g('Reken om naar mL.', 3000, {kort: 'Hoeveel mL?', toon: {m: 1}})), 'x', [/Welke formule/, /Hoeveel liter/]);
  assert.equal(Q.stappen.length, 1);
  assert.equal(Q.stappen[0].vraag, 'Hoeveel mL?');
  assert.deepEqual(Q.stappen[0].toon, {f: 1, v: 1, m: 1});
  assert.match(steunKnop(Q, true), /id="opdelen"/);
  klapOpen(Q);
  assert.equal(Q.stappen.length, 3); assert.equal(Q.stap, 0); assert.equal(Q.opgedeeld, true);
});
test('klapOpen gaat verder na de laatste gedane stap', () => {
  const Q = klap(vraag(k('a'), g('b', 1), k('a'), g('c', 2)), 'x', [/\|a$/]);
  assert.equal(Q.stappen.length, 2); Q.stap = 1; klapOpen(Q); assert.equal(Q.stap, 2);
});
test('een vraag die op een keuze eindigt, houdt alle stappen', () => {
  const Q = klap(vraag(g('Reken uit.', 2), k('Wat betekent dat?')), 'x', [/Reken/]);
  assert.equal(Q.stappen.length, 2); assert.equal(Q.vol, undefined);
});
test('een voorbeeld heeft dezelfde stappen en een ander antwoord', () => {
  let n = 0; const maak = () => vraag(k('Welke formule?'), g('Bereken F.', [5, 5, 8][n++ % 3]));
  assert.equal(zoekVoorbeeld(maak(), maak).stappen[1].antwoord, 8);
  assert.equal(zoekVoorbeeld(vraag(g('Bereken F.', 5)), maak), null);
});

const site = new URL('../../site/', import.meta.url), labs = [];
for (const vak of ['natuurkunde', 'scheikunde']) for (const map of readdirSync(new URL(vak, site))) {
  const kern = new URL(`${vak}/${map}/kern.js`, site);
  if (existsSync(kern) && /export const TUSSEN\b/.test(readFileSync(kern, 'utf8'))) labs.push([`${vak}/${map}`, kern]);
}
test('er doen labs mee', () => assert.ok(labs.length > 0));
for (const [naam, kern] of labs) test(`${naam}: elk patroon past op een echte tussenstap en de eindvraag blijft`, async () => {
  const K = await import(kern), nog = new Set(K.TUSSEN);
  for (const n of K.NIVEAUS.filter(n => !n.pagina)) for (const l of K.levelsVoor(n.id)) for (let i = 0; i < 40; i++) {
    const Q = K.maakVraag(l.id, n.id), vol = Q.stappen, eind = vol.at(-1);
    for (const p of nog) if (vol.slice(0, -1).some(st => p.test(`${l.id}|${st.vraag}`))) nog.delete(p);
    klap(Q, l.id, K.TUSSEN);
    assert.equal(Q.stappen.at(-1).antwoord, eind.antwoord); assert.equal(Q.stappen.at(-1).goed, eind.goed);
    if (Q.vol) { assert.equal(eind.soort, 'getal'); klapOpen(Q); assert.equal(Q.stappen, vol); }
  }
  assert.deepEqual([...nog].map(String), [], 'patronen die nergens op passen');
});
