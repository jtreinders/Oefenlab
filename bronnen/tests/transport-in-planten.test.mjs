/* Transport in planten: modellen, processen en vragen. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/biologie/transport-in-planten/model.js';
import { LEVELS } from '../../site/biologie/transport-in-planten/vragen.js';
import { PLANTEN, raakBlad, SPONS } from '../../site/biologie/transport-in-planten/processen.js';
import { controleerLab } from './biologie-lab.mjs';
import { beweging, nepBrowser, tekenAlles } from './beweging.mjs';

test('stijghoogte: 25 µm geeft ongeveer 0,6 m en is omgekeerd evenredig', () => { assert.ok(Math.abs(M.stijg(25) - .596) < 1e-9); assert.ok(Math.abs(M.stijg(10) / M.stijg(20) - 2) < 1e-9); });
test('waterpotentiaal van lucht: 0 bij 100%, ongeveer −10 bij 93% en −100 bij 48%', () => { assert.equal(M.psiLucht(100), 0); assert.ok(Math.abs(M.psiLucht(93) + 10) < .2); assert.ok(Math.abs(M.psiLucht(48) + 100) < 1); });
test('water gaat in een gewone plant steeds omhoog, in zoute grond naar buiten', () => { const L = [M.BODEM.nat.psi, M.PLANT.wortel, M.PLANT.stengel, M.PLANT.blad, M.psiLucht(98)]; L.slice(1).forEach((v, i) => assert.equal(M.richting(L[i], v), 1)); assert.equal(M.opname('zout'), 'uit'); assert.equal(M.opname('nat'), 'in'); assert.equal(M.opname('droog'), 'traag'); });
test('verdamping: 1 als uitgangswaarde; meer bij wind, warmte en droge lucht; minder in het donker en bij watertekort', () => { const v = M.verdamping; assert.ok(Math.abs(v() - 1) < 1e-9); for (const o of [{ wind: 1 }, { T: 30 }, { rv: 30 }]) assert.ok(v(o) > 1.2, JSON.stringify(o)); for (const o of [{ licht: false }, { water: false }]) assert.ok(v(o) < .15); const open = v({ wind: 2 }) / v(), dicht = v({ wind: 2, licht: false }) / v({ licht: false }); assert.ok(open > dicht); });
test('bast weg: bladeren fris en wortels zonder suiker; hout weg: bladeren slap', () => { assert.deepEqual([M.SNIJ.bast.blad, M.SNIJ.bast.wortel, M.SNIJ.bast.bult], ['fris', 'hongert', true]); assert.equal(M.SNIJ.hout.blad, 'slap'); assert.equal(M.SEIZOEN.lente.source, 'wortels'); });
test('elk deel van het blad is aan te tikken', () => { const P = { cuticula: [60, 34], epidermis: [60, 52], palissade: [60, 100], spons: SPONS[0].slice(0, 2), holte: [236, 236], hout: [236, 172], bast: [236, 204], sluitcel: [262, 280], mondje: [240, 280] }; assert.deepEqual(Object.keys(P).sort(), Object.keys(M.BLAD).sort()); for (const [k, p] of Object.entries(P)) assert.equal(raakBlad(...p), k); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('richtingvraag: water gaat naar de laagste waterpotentiaal', () => { for (let k = 0; k < 200; k++) { const q = LEVELS[1].vragen[0](), [p, r] = q.ask.match(/−[\d,]+/g).map(x => parseFloat(x.replace('−', '-').replace(',', '.'))); assert.equal(q.steps[0].goedTekst, p > r ? 'van P naar Q' : 'van Q naar P'); } });
test('processen: oplopende stappen en niets verspringt', () => {
  for (const [id, p] of Object.entries(PLANTEN)) p.s.forEach(([t, z], i) => assert.ok((i ? t > p.s[i - 1][0] : t === 0) && t < p.l - 1.5 && z.length < 110, `${id} ${i} ${z.length}`));
  assert.deepEqual(beweging(PLANTEN), []);
});
test('elk beeld is over de hele looptijd te tekenen', async () => {
  nepBrowser(); const { SCENES } = await import('../../site/biologie/transport-in-planten/beeld.js'), I = await import('../../site/biologie/transport-in-planten/inhoud.js'); assert.ok(tekenAlles({ SCENES, LEVELS, ...I, PROCES: PLANTEN }) > 60);
});
