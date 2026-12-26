// Kernbeeld in Atomen en ionen (#1840). Draai: node --test bronnen/stoffenlab/tests/kernbeeld.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {atoomVoor,BIJ_SYM} from '../../../site/gedeeld/kernhulp.js';

const lees=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const lijst=JSON.parse(lees('../src/kernbeeld.js').match(/const KERN_EL=(\[.*?\]);/)[1].replaceAll("'",'"'));
// meest voorkomende isotoop: massagetal per element
const A={H:1,He:4,C:12,O:16,Na:23,Al:27,Cl:35,Fe:56,Cu:63,Ag:107,Au:197,Pb:208};

test('elk element toont de meest voorkomende isotoop',()=>{
  for(const s of lijst){ const a=atoomVoor(BIJ_SYM[s].Z,undefined,{info:''}); assert.equal(a.sym,s); assert.equal(a.Z+a.N,A[s],s); assert.equal(a.info,''); }
});
test('het kernbeeld zit alleen in Atomen en ionen',()=>{
  assert.match(lees('../../../site/scheikunde/deeltjeslab.html'),/KERN_EL/);
  for(const f of ['scheikunde/stoffenlab','scheikunde/scheidingslab','scheikunde/meetlab','natuurkunde/gaslab','natuurkunde/materialenlab'])
    assert.doesNotMatch(lees(`../../../site/${f}.html`),/KERN_EL/,f);
});
test('proton, neutron en elektron hebben dezelfde kleur als bij de ringen (#2038)',()=>{
  const k=lees('../src/kernbeeld.js').match(/KERN_KLEUR=\{proton:'(.*?)',neutron:'(.*?)',elektron:'(.*?)'\}/).slice(1);
  const ringen=lees('../src/deel3d.js').match(/function atom3D[\s\S]*?\n\/\*/)[0];
  for(const x of k) assert.ok(ringen.includes(x),x);
});

// Audit Vakinhoud 24-12-2026 (#2269): schillen volgens Binas, niet de lengtes van de perioden.
test('elektronen per schil volgen Binas', async () => {
  const { schillen } = await import('../../../site/gedeeld/kernbeeld.js');
  const verwacht = { 1: '1', 2: '2', 11: '2-8-1', 18: '2-8-8', 19: '2-8-8-1', 20: '2-8-8-2', 21: '2-8-9-2', 24: '2-8-13-1', 26: '2-8-14-2', 29: '2-8-18-1',
    30: '2-8-18-2', 36: '2-8-18-8', 47: '2-8-18-18-1', 53: '2-8-18-18-7', 79: '2-8-18-32-18-1', 82: '2-8-18-32-18-4', 92: '2-8-18-32-21-9-2', 118: '2-8-18-32-32-18-8' };
  for (const [Z, v] of Object.entries(verwacht)) assert.equal(schillen(+Z).join('-'), v, `Z = ${Z}`);
  for (let Z = 1; Z <= 120; Z++) {
    const s = schillen(Z);
    assert.equal(s.reduce((a, b) => a + b, 0), Z, `Z = ${Z}: alle elektronen geteld`);
    s.forEach((k, n) => assert.ok(k >= 1 && k <= 2 * (n + 1) ** 2, `Z = ${Z}: schil ${n + 1} heeft ${k}`));
  }
});
