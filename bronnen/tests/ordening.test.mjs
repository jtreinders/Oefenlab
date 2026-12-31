/* Leven en ordening: modellen, vragen en beelden. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerLab } from './biologie-lab.mjs';
import { nepBrowser, tekenAlles } from './beweging.mjs';
nepBrowser(); globalThis.document ??= { querySelector: () => null };
const B = '../../site/biologie/ordening/', M = await import(B + 'model.js'), { LEVELS } = await import(B + 'vragen.js'), { SCENES } = await import(B + 'beeld.js'), I = await import(B + 'inhoud.js'), { heeftSil } = await import('../../site/biologie/silhouet.js');

test('zoekkaart: elk dier komt bij zijn eigen groep uit', () => { for (const [k, d] of Object.entries(M.DIER)) { const z = M.zoekweg(k); assert.equal(z.groep, d.g, k); assert.equal(M.plekNa(k, 99), '=' + d.g); assert.ok(heeftSil(k), k); } });
test('rijken: elke cel past bij hoogstens één rijk', () => { assert.equal(M.rijkVan({ wand: 1 }), 'bacterie'); assert.equal(M.rijkVan({ kern: 1, wand: 1 }), 'schimmel'); assert.equal(M.rijkVan({ kern: 1, wand: 1, groen: 1 }), 'plant'); assert.equal(M.rijkVan({ kern: 1 }), 'dier'); assert.equal(M.rijkVan({ groen: 1 }), undefined); });
test('verwantschap: gelijke rangen', () => { assert.equal(M.gelijk('paard', 'ezel'), 6); assert.equal(M.gelijk('kat', 'leeuw'), 5); assert.equal(M.gelijk('mens', 'chimp'), 5); assert.equal(M.gelijk('kat', 'bij'), 1); for (const n of Object.values(M.NAAM)) { assert.equal(n.r.length, 7); assert.ok(n.r[6].startsWith(n.r[5] + ' ')); } });
test('soort: alleen vruchtbare jongen tellen', () => assert.deepEqual(Object.keys(M.PAAR).filter(M.zelfdeSoort), ['hond', 'kip']));
test('levend: alle kenmerken, dood en levenloos: geen', () => { for (const d of Object.values(M.DING)) assert.equal(d.ja.length, d.stand === 'levend' ? 7 : 0, d.n); });
test('alle vragen zijn compleet en eerlijk', () => controleerLab(LEVELS));
test('elk beeld is te tekenen en heeft een beschrijving', () => { assert.ok(tekenAlles({ SCENES, LEVELS, ...I }) > 60); for (const r of I.REEKSEN) for (const s of r.stappen) if (s.sc.type !== 'foto') assert.ok(I.beschrijf(s.sc).length > 20, s.id); });
