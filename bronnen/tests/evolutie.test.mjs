/* Evolutie: modellen, vragen en beelden voor vmbo en havo. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerLab } from './biologie-lab.mjs';
import { nepBrowser, tekenAlles, beweging } from './beweging.mjs';
nepBrowser(); globalThis.document ??= { querySelector: () => null };
const B = '../../site/biologie/evolutie/', M = await import(B + 'model.js'), { VMBO, HAVO } = await import(B + 'vragen.js'), { SCENES } = await import(B + 'beeld.js'), I = await import(B + 'inhoud.js'), { stappen, PROCES } = await import('../../site/biologie/processen.js');
const na = (b, j, m = 'ja', n = 10) => M.verloop(Array(n).fill({ b, j, m })).at(-1).pop;

test('kevers: selectie maakt de groep donkerder of lichter, zonder jager gebeurt dat niet', () => { const begin = M.gem(M.beginKevers()); assert.ok(M.gem(na('donker', 'vogel')) > begin + .25); assert.ok(M.gem(na('licht', 'vogel')) < begin - .25); assert.ok(Math.abs(M.gem(na('donker', 'geen')) - begin) < .12); });
test('kevers: zonder mutatie raakt de variatie op en wordt geen kever donkerder dan aan het begin', () => { const p = na('donker', 'vogel', 'nee'); assert.ok(M.spreiding(p) < .06); assert.ok(Math.max(...p) <= Math.max(...M.beginKevers())); assert.ok(M.spreiding(na('donker', 'vogel')) > .15); });
test('kevers: de aangetikte kevers vallen af en er blijven er steeds 24', () => { const tik = [1, 4, 9], [a, b] = M.verloop([{ b: 'licht', j: 'jij', m: 'ja', tik }]); assert.ok(tik.every(i => a.weg.includes(i)) && a.weg.length === 12 && new Set(a.weg).size === 12); assert.equal(b.pop.length, 24); });
test('honden: kiezen van klein of groot werkt, willekeurig blijft in de buurt', () => { const g = k => M.gem(M.fok(Array(8).fill(k)).at(-1).pop); assert.ok(g('klein') < 30 && g('groot') > 70 && Math.abs(g('toeval') - 46) < 8); });
test('resistentie: alleen met een kuur neemt het deel toe', () => { assert.equal(M.kuren(['nee', 'nee']).at(-1).res, 2); const L = M.kuren(['ja', 'ja', 'ja']).map(x => x.res); assert.ok(L.every((x, i) => !i || x > L[i - 1])); assert.equal(L.at(-1), 60); });
test('genenpool: gelijk zonder selectie, stijgend of dalend met selectie', () => { assert.ok(Math.abs(M.genenlijn(.3, 1).at(-1) - .3) < 1e-9); assert.ok(M.genenlijn(.1, 1.5).at(-1) > .95); const d = M.genenlijn(.5, 0).at(-1); assert.ok(d > 0 && d < .05); assert.equal(M.allelfreq({ AA: 3, Aa: 4, aa: 3 }), .5); });
test('tijd: klok en overlap', () => { assert.equal(M.kloktijd(4600), '00:00:00'); assert.equal(M.kloktijd(2300), '12:00:00'); assert.equal(M.kloktijd(.3), '23:59:54'); assert.deepEqual(M.overlap(['trilobiet', 'ammoniet']), [410, 252]); assert.equal(M.overlap(['trilobiet', 'dino']), null); });
test('stamboom: voorouders kloppen en omdraaien verandert alleen de volgorde', () => { assert.equal(M.voorouder('mens', 'chimp').oud, 7); assert.equal(M.voorouder('merel', 'krokodil').oud, 250); assert.equal(M.voorouder('merel', 'muis').oud, 320); const a = M.toppen(), b = M.toppen(['k3', 'k5']); assert.notDeepEqual(a, b); assert.deepEqual([...a].sort(), [...b].sort()); });
test('DNA: minder verschillen bij een jongere voorouder', () => { const S = Object.keys(M.DNA); for (const a of S) for (const b of S) for (const c of S) if (new Set([a, b, c]).size === 3 && M.voorouder(a, b).oud < M.voorouder(a, c).oud) assert.ok(M.verschil(a, b) < M.verschil(a, c), `${a} ${b} ${c}`); });
test('alle vragen zijn compleet en eerlijk', () => { controleerLab(VMBO); controleerLab(HAVO); });
const MIJN = ['e_fossiel', 'e_soort', 'e_mutatie'];
test('processen: korte stappen, geen sprongen', () => { for (const id of MIJN) stappen(id).forEach(([t, z], i, L) => assert.ok((i ? t > L[i - 1][0] : t === 0) && z.length < 110, `${id} ${i}`)); assert.deepEqual(beweging(Object.fromEntries(MIJN.map(k => [k, PROCES[k]]))), []); });
test('elk beeld is te tekenen en heeft een beschrijving', () => { assert.ok(tekenAlles({ SCENES, LEVELS: HAVO.filter(l => l.vragen), ...I }) > 80); for (const r of I.REEKSEN) for (const s of r.stappen) if (s.sc.type !== 'foto') assert.ok(I.beschrijf(s.sc).length > 20, s.id); });
