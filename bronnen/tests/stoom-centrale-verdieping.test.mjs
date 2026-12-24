import test from 'node:test';
import assert from 'node:assert/strict';
import {CENTRALE,condensorDetail} from '../../site/techniek/stoomlab/centraleroutes.js';
import {centraleDetail,centraleDetailUpdate,generatorDetail,transformatorDetail,koeltorenDetail,oververhitterDetail,turbineDetail,koelpompDetail} from '../../site/techniek/stoomlab/centrale-verdieping.js';
const kinds=['generator','transformator','koeltoren','oververhitter','turbine','koelpomp'];
test('elke verdieping heeft een eigen toegankelijk SVG en uitleg',()=>{
 for (const k of kinds) {
  const h=centraleDetail(k);
  assert.match(h, new RegExp('data-centrale-detail="'+k+'"'));
  assert.match(h, /<summary>Bekijk .+ van binnen<\/summary>/);
  assert.match(h, /role="img" aria-label="[^"]+"/);
 }
});
test('twee gescheiden kringlopen en aangesloten koeltoren',()=>{
 for(const chain of [['stoom','turbine','uit','condensorStoom','condensorWater','water','pomp','terug'],['koelHeen','koeltoren','koelTerug','koelBundel','koelHeen']]){
 for(let i=1;i<chain.length;i++) assert.deepEqual(CENTRALE[chain[i-1]].at(-1),CENTRALE[chain[i]][0]);
 }
 assert.ok(CENTRALE.koeltoren.some(p=>p[0]===432&&p[1]===320));
 assert.match(condensorDetail(),/Stoom buiten de buis/);
});
test('procesweergaven bevatten afzonderlijke kernonderdelen',()=>{
 assert.match(generatorDetail(),/data-rotor/);
 assert.match(generatorDetail(),/data-wave-dot/);
 assert.match(transformatorDetail(),/data-flux-forward/);
 assert.match(transformatorDetail(),/data-flux-backward/);
 assert.match(koeltorenDetail(),/data-rain/);
 assert.match(oververhitterDetail(),/rookgas/i);
 assert.match(turbineDetail(),/Rotorschoep/);
 assert.match(koelpompDetail(),/data-pump-rotor/);
});
test('animatie valt stil bij vaste tijd en fase, gesloten paneel wordt overgeslagen',()=>{
 let data={};const node={setAttribute(k,v){data[k]=v;}};
 const n={closest:()=>({open:true}),querySelectorAll:s=>s==='[data-pump-rotor]'?[node]:[]};
 const root={querySelectorAll:()=>[n]};centraleDetailUpdate(root,1,25);assert.equal(data.transform,'rotate(-100.0)');
 centraleDetailUpdate(root,1,25);assert.equal(data.transform,'rotate(-100.0)');
 n.closest=()=>({open:false});centraleDetailUpdate(root,2,35);assert.equal(data.transform,'rotate(-100.0)');
});
