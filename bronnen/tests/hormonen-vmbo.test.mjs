/* Hormonen, vmbo en havo: modellen, vragen en beelden. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerLab } from './biologie-lab.mjs';
import { nepBrowser, tekenAlles } from './beweging.mjs';
nepBrowser(); globalThis.document ??= { querySelector: () => null };
const B = '../../site/biologie/hormonen/', M = await import(B + 'vmbo-model.js'), { LEVELS } = await import(B + 'vmbo-vragen.js'), { SCENES, raakKlier } = await import(B + 'vmbo-beeld.js'), I = await import(B + 'vmbo-inhoud.js'), H = await import(B + 'havo.js'), { stappen } = await import('../../site/biologie/processen.js');
const beelden = (I, min) => { for (const r of I.REEKSEN) for (const s of r.stappen) if (s.sc.type !== 'foto') assert.ok(I.beschrijf(s.sc)?.length > 20, s.id); assert.ok(tekenAlles(I) > min); };

test('bloedsuiker: hoog geeft insuline, laag geeft glucagon', () => assert.deepEqual([-1, 0, 1].map(M.suiker), ['glucagon', '', 'insuline']));
test('zenuw is eerder klaar dan het hormoon', () => { assert.equal(M.reactie('zenuw', 1), 1); assert.equal(M.reactie('hormoon', 1), 0); assert.equal(M.reactie('zenuw', 90), 0); assert.equal(M.reactie('hormoon', 90), 1); assert.equal(M.reactie('hormoon', 360), 0); });
test('aantikken geeft de klier onder de vinger', () => { for (const [k, v] of Object.entries(M.KLIER)) assert.equal(raakKlier(...v.p[0]), k); assert.equal(raakKlier(440, 20), undefined); });
test('vmbo: vragen en beelden', () => { controleerLab(LEVELS); beelden({ SCENES, LEVELS, ...I }, 60); });
test('havo: vragen en beelden', () => { controleerLab(H.LEVELS); beelden(H, 60); });
test('processen: stappen lopen op en zijn kort genoeg', () => { for (const id of ['v_insuline', 'v_spier', 'v_lever', 'v_actie', 'h_merg']) stappen(id).forEach(([t, z], i, L) => assert.ok((i ? t > L[i - 1][0] : t === 0) && z.length < 115, `${id} ${i} ${z.length}`)); });
test('havo gebruikt geen begrippen die alleen op vwo horen', () => { const t = JSON.stringify([H.REEKSEN, H.HULP, H.LEVELS.map(l => l.vragen)]); for (const w of ['second messenger', 'estradiol', 'steroïd', 'Ca²⁺', 'cortisol', 'G-eiwit', 'bètacel', 'gluconeogenese', 'orthosympatisch']) assert.ok(!t.includes(w), `${w}: ${t.slice(Math.max(0, t.indexOf(w) - 80), t.indexOf(w) + 40)}`); });
