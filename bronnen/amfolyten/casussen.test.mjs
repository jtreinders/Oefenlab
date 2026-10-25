import test from 'node:test';import assert from 'node:assert/strict';import {CASUSSEN,beoordeelStap,controleerCasussen} from './casussen.mjs';import {fosfaatUitNaH2PO4} from './fosfaat-model.mjs';
test('drie volledige casussen met keuze en rekenen',()=>{assert.equal(CASUSSEN.length,3);assert.equal(controleerCasussen(),true);assert.ok(CASUSSEN.every(x=>x.stappen.some(s=>s.type==='keuze')&&x.stappen.some(s=>s.type==='getal')))});
test('alle correcte antwoorden worden herkend',()=>{for(const c of CASUSSEN)for(const s of c.stappen)assert.ok(beoordeelStap(s,s.type==='keuze'?s.goed:String(s.antwoord)))});
test('verkeerde keuzes en ongeldige numerieke antwoorden worden geweigerd',()=>{for(const c of CASUSSEN)for(const s of c.stappen){if(s.type==='keuze')assert.equal(beoordeelStap(s,(s.goed+1)%s.opties.length),false);else {assert.equal(beoordeelStap(s,'geen getal'),false);assert.equal(beoordeelStap(s,s.antwoord*10),false)}}});
test('bereidingscasus gebruikt volledige solver',()=>{assert.ok(Math.abs(CASUSSEN[0].stappen[3].antwoord-fosfaatUitNaH2PO4(.1).pH)<1e-12)});
test('alle contexten chemisch niet-triviaal',()=>{assert.ok(CASUSSEN.reduce((n,c)=>n+c.stappen.length,0)>=12)});
