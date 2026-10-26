import test from 'node:test';import assert from 'node:assert/strict';import {fracties,fosfaatUitNaH2PO4,fosfaatContexten} from './fosfaat-model.mjs';
test('alle fracties samen één',()=>{for(let ph=0;ph<=14;ph+=.25){const v=fracties(ph);assert.ok(Math.abs(v.reduce((a,b)=>a+b,0)-1)<1e-12);assert.ok(v.every(x=>x>=0))}});
test('bij pKz2 zijn beide aangrenzende soorten even groot',()=>{const f=fracties(7.21);assert.ok(Math.abs(f[1]/f[2]-1)<1e-10)});
test('massabalans en ladingsbalans NaH2PO4',()=>{for(const c of [.0001,.001,.01,.1,.5,1]){const s=fosfaatUitNaH2PO4(c);assert.ok(s.pH>0&&s.pH<14);assert.ok(Math.abs(s.concentraties.reduce((a,b)=>a+b,0)-c)<c*1e-12);assert.ok(Math.abs(s.ladingsresidu)<1e-11)}});
test('NaH2PO4 pH rond 4.7 bij 0.1 M',()=>{const p=fosfaatUitNaH2PO4(.1).pH;assert.ok(p>4.5&&p<4.9)});
test('inputcontrole',()=>{assert.throws(()=>fosfaatUitNaH2PO4(0));assert.throws(()=>fosfaatUitNaH2PO4(-1));assert.throws(()=>fosfaatUitNaH2PO4(NaN))});
test('contextopgaven hebben stappen en numerieke antwoorden',()=>{const x=fosfaatContexten();assert.equal(x.length,3);for(const q of x){assert.ok(q.stappen.length>=2);assert.ok(q.stappen.every(s=>Number.isFinite(s.antwoord)&&s.hint&&s.uitleg))}});
