import {test} from 'node:test';
import assert from 'node:assert/strict';
import {simuleer} from '../kern/pakketje.mjs';
import {adapteer,SCENARIOS} from '../beeld/modeladapter.mjs';
import {routes} from '../beeld/waterkringloop.mjs';
import {PROCESSEN,OEFENINGEN,feedback} from '../didactiek/waterkringloop.mjs';
import {mengverhoudingBijRV} from '../kern/thermo.mjs';
for(const s of SCENARIOS)test(`modelgestuurde procespijlen ${s.id}`,()=>{
 const res=simuleer(s.invoer),voor=JSON.stringify(res),r=routes(res),m=adapteer(res);
 assert.equal(!!r.condensatie.length,m.punten.some(p=>p.wolk));
 assert.equal(!!r.neerslag.length,m.punten.some(p=>p.neerslag));
 assert.equal(JSON.stringify(res),voor);
 for(const p of PROCESSEN)assert.ok(Array.isArray(r[p.id]));
});
test('grensgevallen blijven eindig en volgen condensaat, niet alleen regen',()=>{
 for(const temperatuur of [-10,35])for(const rv of [1,100])for(const berghoogte of [0,3000])for(const efficientie of [0,1])for(const wind of ['aanlandig','aflandig']){
  const res=simuleer({temperatuur,rv,rvLand:rv,berghoogte,efficientie,wind});
  assert.ok(Number.isFinite(res.samenvatting.tempTop));assert.ok(Number.isFinite(res.samenvatting.regenTotaal));
  const r=routes(res);assert.equal(!!r.neerslag.length,res.punten.some(p=>p.regen>0));
  if(efficientie===0)assert.equal(res.samenvatting.regenTotaal,0);
 }
});
test('aflandige lucht gebruikt rvLand; zeeluchtknop heeft dan geen effect',()=>{
 const i={wind:'aflandig',rvLand:50,berghoogte:3000};
 assert.deepEqual(simuleer({...i,rv:1}).punten,simuleer({...i,rv:100}).punten);
 assert.notEqual(simuleer({...i,rvLand:10}).samenvatting.regenTotaal,simuleer({...i,rvLand:95}).samenvatting.regenTotaal);
});
test('warmere lucht bevat bij gelijke RV meer waterdamp',()=>assert.ok(mengverhoudingBijRV(25,95,0)>mengverhoudingBijRV(15,95,0)));
test('feedback geeft verklaring en volgende stap voor alle opdrachten',()=>{
 OEFENINGEN.forEach((o,i)=>{
  assert.match(feedback(i,null).oordeel,/Kies/);
  assert.match(feedback(i,o.goed).oordeel,/✓/);
  assert.match(feedback(i,(o.goed+1)%3).oordeel,/✗/);
  assert.ok(feedback(i,o.goed).tekst.length>80);assert.ok(o.hint.length>20);
 });
});
