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
