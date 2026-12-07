// Bewijs uit Onder elkaar oefenen (#927): de motor rekent na en telt alleen passende sommen.
import test from 'node:test';
import assert from 'node:assert/strict';
import {externOpgave,overdrachten,leensoort} from '../../../site/wiskunde/rekenlab/extern.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {_test as cijferen} from '../../../site/rekenen/cijferen.js';

const som=(skillId,a,b,antwoord,extra={})=>({skillId,a,b,antwoord,eersteKeerGoed:true,opgaveId:'t'+Math.random().toString(36).slice(2,9),...extra});

test('extern: overdracht en lenen worden ingedeeld zoals in de motor',()=>{
 assert.equal(overdrachten(4213,352),0);
 assert.equal(overdrachten(4218,352),1);
 assert.equal(overdrachten(2999,1),3);
 assert.equal(leensoort(4875,352),'no-borrow');
 assert.equal(leensoort(4835,352),'one-borrow');
 assert.equal(leensoort(4005,127),'zero-chain-borrow');
});

test('extern: tier en structuur per vaardigheid',()=>{
 let r=externOpgave(som('rk.g.008',4218,352,4570));assert.equal(r.q.tier,4);assert.equal(r.q.features.coverageKey,'one-carry');assert.equal(r.q.variant,'sum');assert.ok(r.correct);
 r=externOpgave(som('rk.g.009',4005,127,3878));assert.equal(r.q.features.coverageKey,'zero-chain-borrow');assert.equal(r.q.tier,4);
 r=externOpgave(som('rk.g.012',47,36,1692,{deelproducten:true}));assert.equal(r.q.tier,3);assert.deepEqual(r.q.features.coverageSignals,['rk.g.012:t3:deelproducten']);
 r=externOpgave(som('rk.g.012',47,6,282));assert.equal(r.q.tier,2);assert.equal(r.q.variant,'product');
 r=externOpgave(som('rk.g.014',2436,6,406));assert.equal(r.q.tier,3);assert.deepEqual(r.q.features.coverageSignals,['rk.g.014:t3']);
});

test('extern: wat niet bij de vaardigheid past, telt niet',()=>{
 assert.equal(externOpgave(som('rk.g.014',2437,6,406)).reden,'past-niet');   // rest: geen exact delen
 assert.equal(externOpgave(som('rk.g.012',347,6,2082)).reden,'past-niet');   // driecijferig × één cijfer: geen tier
 assert.equal(externOpgave(som('rk.g.020',12,3,36)).reden,'vaardigheid');
 assert.equal(externOpgave(som('rk.g.008',1.5,3,4.5)).reden,'getallen');
 assert.equal(externOpgave(som('rk.g.008',4,3,7,{opgaveId:'x y'})).reden,'id');
 assert.equal(externOpgave({...som('rk.g.008',4218,352,4570),eersteKeerGoed:undefined}).reden,'ongeldig');
});

test('extern: foutvoorbeelden tellen als fout, nooit als goed',()=>{
 assert.equal(externOpgave(som('rk.g.008',4218,352,4560)).correct,false);              // vergeten onthouden
 assert.equal(externOpgave(som('rk.g.008',4218,352,4570,{eersteKeerGoed:false})).correct,false); // verbeterde fout
});

test('extern: Practice registreert één keer, los van de reeks, en overleeft herstel',()=>{
 const p=new Practice();p.start({skillIds:['rk.g.008'],seed:3,sessionId:'s-extern'});const voor=structuredClone(p.session);
 const s=som('rk.g.008',4218,352,4570);
 const r=p.extern(s,1000);assert.equal(r.counted,true);assert.equal(r.correct,true);
 assert.equal(p.extern(s,2000).reden,'al-geteld');
 assert.deepEqual(p.session,voor);
 const h=p.learner.skills['rk.g.008'].history;assert.equal(h.length,1);assert.equal(h[0].questionId,'extern:'+s.opgaveId);
 assert.equal(p.extern(som('rk.g.014',2437,6,406),3000).counted,false);
 const terug=recover(p.snapshot());assert.equal(terug.practice.learner.skills['rk.g.008'].history.length,1);
 assert.equal(terug.practice.extern(s,4000).reden,'al-geteld');
});

test('extern: alleen kolomsommen geven geen beheersing; de omgekeerde vorm blijft nodig',()=>{
 const p=new Practice();let t=1000;
 for(const [a,b] of [[4213,352],[5124,743],[4218,352],[6137,425],[2999,1],[3879,456],[4106,281],[7215,684]])p.extern(som('rk.g.008',a,b,a+b),t+=1000);
 const st=p.learner.skills['rk.g.008'];assert.ok(st.tier>=3);assert.equal(st.mastered,false);
 assert.deepEqual([...new Set(st.history.map(h=>h.coverageKey))].sort(),['chain-carry','no-carry','one-carry']);
});

test('extern: elke som uit Onder elkaar oefenen telt of wordt bewust geweigerd',()=>{
 const reden={};
 for(const soort of ['optellen','aftrekken','vermenigvuldigen','staartdeling'])for(let i=0;i<400;i++){
  const o=cijferen.maakOpgave(soort),skillId={optellen:'rk.g.008',aftrekken:'rk.g.009',vermenigvuldigen:'rk.g.012',staartdeling:'rk.g.014'}[soort];
  if(soort==='staartdeling'&&o.rest)continue;
  const r=externOpgave(som(skillId,o.a,o.b,soort==='staartdeling'?o.quotient:o.uitkomst,{deelproducten:soort==='vermenigvuldigen'&&o.b>=10}));
  if(r.q){assert.ok(r.correct,soort);assert.ok(r.q.tier>=1&&r.q.tier<=5);}else{assert.equal(r.reden,'past-niet',`${soort} ${o.a} ${o.b}`);reden[soort]=(reden[soort]||0)+1;}
 }
 assert.ok(!reden.optellen&&!reden.aftrekken,'optellen en aftrekken tellen altijd');
});
