/* Kringlopen en omslagpunten: model en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/kringlopen/model.js';
import { LEVELS } from '../../site/biologie/kringlopen/vragen.js';
import { STIKSTOF } from '../../site/biologie/kringlopen/stikstof.js';
import { KOOLSTOF } from '../../site/biologie/kringlopen/koolstof.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('koolstof: er verdwijnt niets', () => {
  assert.ok(Math.abs(M.DEEL.lucht + M.DEEL.zee + M.DEEL.land - 1) < 1e-9);
  const q = M.verschuif(10, 50); assert.ok(Math.abs(q.lucht + q.zee + q.land + q.fossiel - (898 + 37900 + 2150 + 905)) < 1e-6); assert.equal(q.lucht, 1148);
});
test('akker: aanvoer is gelijk aan opname, verlies en rest', () => {
  for (const gift of [0, 150, 400]) for (const nat of [true, false]) for (const klaver of [true, false]) { const q = M.akker({ gift, nat, klaver }); assert.ok(Math.abs(q.aan - q.gewas - q.lucht - q.uit - q.bodem) < 1e-9); assert.ok(q.bodem >= 0); }
  const deel = g => { const q = M.akker({ gift: g }); return q.gewas / q.aan; }; assert.ok(deel(400) < deel(100)); assert.ok(M.akker({ gift: 200, nat: true }).lucht > 2 * M.akker({ gift: 200 }).lucht);
});
test('meer: twee omslagpunten en hysterese', () => {
  const { T1, T2 } = M.OMSLAG; assert.ok(T1 > T2 + .1); assert.equal(M.evenwichten((T1 + T2) / 2).length, 3); assert.equal(M.evenwichten(T2 - .03).length, 1); assert.equal(M.evenwichten(T1 + .03).length, 1);
  const loop = (x, a) => { for (let i = 0; i < 8000; i++) x = M.stapMeer(x, a); return x; }; let x = loop(.1, .3); assert.ok(x < .5); x = loop(x, T1 + .03); assert.ok(x > .8); x = loop(x, .3); assert.ok(x > .8, 'blijft troebel'); x = loop(x, T2 - .03); assert.ok(x < .5, 'wordt weer helder');
});
test('heide: minder stikstof helpt pas na plaggen', () => {
  const eind = o => M.heide(o).at(-1).gras; assert.ok(eind({ n: 8 }) < .1); assert.ok(eind({ n: 22 }) > .9); assert.ok(eind({ n: 22, n2: 8, van: 20 }) > .5); assert.ok(eind({ n: 22, n2: 8, van: 20, plag: 20 }) < .1); assert.ok(Math.abs(M.molNaarKg(1365) - 19.1) < .1);
});
test('visserij met regels en overgang van heide naar bos', () => {
  const e = r => M.zee(r).at(-1), som = q => q.in + q.uit; assert.ok(som(e('vrij')) < .05 && e('vrij').v < .01); assert.ok(som(e('quotum')) > .6 && e('quotum').v > .09); assert.ok(e('reservaat').v > 10 * e('vrij').v); assert.ok(som(e('beide')) > .6);
  for (const r of Object.keys(M.REGEL)) assert.ok(M.zee(r).every(q => q.in >= 0 && q.uit >= 0 && som(q) <= 1)); const n = b => M.soortenBij(b).filter(q => q.ok).length; assert.equal(n(.02), 6); assert.equal(n(.6), 10);
});
test('koraal, Amazone, vis en successie', () => {
  assert.ok(M.koraal(1, 3).every(q => q.algen > .9)); assert.ok(M.koraal(1, 6).some(q => q.algen < .6) && M.koraal(1, 6).at(-1).algen > .9); assert.ok(M.koraal(2, 8).at(-1).leeft < .5);
  assert.ok(M.amazone(0).soort.every(s => s === 'bos')); assert.equal(M.amazone(2).soort.filter(s => s === 'savanne').length, 3);
  assert.ok(M.vis(.12).at(-1).N > .5); assert.ok(M.vis(.16).at(-1).N < .05); assert.ok(M.successie(100).bos > .9 && M.successie(100, true).bos === 0);
});
test('elk proces heeft oplopende stappen binnen de duur', () => {
  for (const [id, p] of Object.entries({ ...STIKSTOF, ...KOOLSTOF })) { assert.ok(p.s.length >= 4, id); p.s.forEach(([t, z], i) => { assert.ok(i === 0 ? t === 0 : t > p.s[i - 1][0], id); assert.ok(t < p.l - 1.5, id); assert.ok(z.length < 105, `${id}: zin te lang`); }); }
});
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('in elk proces verspringt niets tijdens de beweging', () => {
  /* kalk en afbraak: rondlopende stroom, daar begint een deeltje buiten beeld of onzichtbaar opnieuw */
  const { kalk, afbraak, ...rest } = KOOLSTOF; assert.deepEqual(beweging({ ...STIKSTOF, ...rest }), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/kringlopen/beeld.js'), { PROCES } = await import('../../site/biologie/processen.js'), I = await import('../../site/biologie/kringlopen/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES }) > 60);
});
