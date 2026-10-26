import test from 'node:test';
import assert from 'node:assert/strict';
import {PAIRS,createBuffer,addReagent,evaluate} from './buffer-engine.mjs';
import {REFERENCES,BINAS} from './bronwaarden.mjs';
import {graphData} from './grafieken.mjs';
const close=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<=t, `${a} ≠ ${b}`);

// Onafhankelijke speciatie uit producten van K's en H-machten (geen loggewichten).
function independent(state, pH){
  const p=PAIRS[state.pair], H=10**-pH, C=state.nTotal/state.volume;
  const pKas=state.pair.startsWith('fosfaat')?[2.16,7.21,12.32]:state.pair==='carbonaat'?[6.35,10.33]:[p.pKa];
  const charge0=p.kind==='cation'?1:0;
  let weights=[H**pKas.length],product=1;
  pKas.forEach((pk,i)=>{product*=10**-pk; weights.push(product*H**(pKas.length-i-1));});
  const sum=weights.reduce((a,b)=>a+b,0),species=weights.map(w=>C*w/sum);
  const index=state.pair==='fosfaat2'||state.pair==='carbonaat'?1:state.pair==='fosfaat3'?2:0;
  const spectator=-(state.nAcidInitial*(charge0-index)+state.nBaseInitial*(charge0-index-1)) + state.strongBase-state.strongAcid;
  const residual=H-1e-14/H+spectator/state.volume+species.reduce((a,c,i)=>a+c*(charge0-i),0);
  return {species,residual,index};
}
for(const pair of Object.keys(PAIRS)) {
  test(`${pair}: onafhankelijke massa, lading en geselecteerd evenwicht, 90 grensgevallen`,()=>{
    for(const concentration of [1e-12,1e-7,.002,.2,2,10]) for(const baseFraction of [0,1/11,.5,10/11,1]) {
      const s=createBuffer({pair,concentration,baseFraction});
      for(const amount of [0,-.01,.01]) {
        const state=amount===0?s:addReagent(s,amount>0?'base':'acid',Math.abs(amount));
        const r=evaluate(state),ind=independent(state,r.pH);
        close(ind.species.reduce((a,b)=>a+b,0),concentration,Math.max(1e-24,concentration*1e-12));
        close(ind.residual,0,Math.max(1e-13,(concentration+.05)*1e-11));
        close(ind.species[ind.index],r.acid,Math.max(1e-25,concentration*1e-11));
        close(ind.species[ind.index+1],r.base,Math.max(1e-25,concentration*1e-11));
        close(Math.log10(r.H*r.base/r.acid),-PAIRS[pair].pKa,1e-11);
        close(r.H*r.OH,1e-14,1e-26);
      }
    }
  });
}
test('acht referenties en Kz/pKz consequent, afzonderlijke BINAS-transcriptie',()=>{
  assert.equal(Object.keys(REFERENCES).length,8);
  for(const [id,p] of Object.entries(PAIRS)) {
    assert.ok(Math.abs(p.pKa-REFERENCES[id].reference)<.04);
    close(-Math.log10(10**-p.pKa),p.pKa,1e-12);
  }
});
test('sterk zuur boven oude H=100-grens en sterke base onder oude H=1e-18-grens',()=>{
  const s=createBuffer({concentration:.1,volume:.1});
  close(evaluate(addReagent(s,'acid',1000)).pH,-4,1e-5);
  close(evaluate(addReagent(s,'base',10000)).pH,19,1e-5);
});
test('oneindige, negatieve en inconsistente toestanden afgewezen',()=>{
  const s=createBuffer();
  for(const patch of [{strongAcid:-1},{strongBase:Infinity},{nBaseInitial:NaN},{nTotal:1}])
    assert.throws(()=>evaluate({...s,...patch}),RangeError);
  assert.throws(()=>createBuffer({concentration:1e300,volume:1e300}),RangeError);
});
test('waterverdunning bewaart stof, verschuift extreme buffer naar neutraal',()=>{
  const s=createBuffer({baseFraction:.1});
  const dilute=addReagent(s,'water',1e10);
  close(dilute.nTotal,s.nTotal,1e-15);
  close(evaluate(dilute).pH,7,.001);
});
test('Henderson-benadering niet betrouwbaar in verdund en sterk basisch fosfaat',()=>{
  assert.equal(evaluate(createBuffer({concentration:1e-12})).approximationReliable,false);
  assert.equal(evaluate(createBuffer({pair:'fosfaat3',concentration:.02})).approximationReliable,false);
});
test('scanmarker gebruikt analytische beginfractie, inclusief polyprotische bijvormen',()=>{
  for(const pair of Object.keys(PAIRS)) {
    const s=createBuffer({pair}); const d=graphData(s);
    assert.equal(d.marker.x,50);
    close(d.points[50].pH,d.marker.pH,1e-12);
    close(d.points[50].acid,d.marker.acid,1e-12);
  }
});
test('grafiek van toevoegingen gebruikt werkelijk toegevoegde mmol en actuele solver',()=>{
  let s=createBuffer();const states=[s];
  for(const kind of ['acid','acid','base']){s=addReagent(s,kind,.001);states.push(s);}
  const d=graphData(s,states);
  assert.deepEqual(d.points.map(p=>p.x),[0,-1,-2,-1]);
  close(d.marker.pH,evaluate(s).pH,1e-12);
  close(d.points.at(-1).pH,d.marker.pH,1e-12);
});

test('BINAS tabel 49: alle acht pKz en afgeronde Kz gecontroleerd',()=>{
 for(const [id,p] of Object.entries(PAIRS)) {
  assert.equal(p.pKa,BINAS.values[id].pKa);
  // Tabel-Kz en pKz zijn onafhankelijk afgerond. Ethaanzuur wijkt 2,2% af.
  assert.ok(Math.abs(10**-p.pKa/BINAS.values[id].ka-1)<.025);
 }
 assert.equal(BINAS.temperatureK,298);
 assert.equal(BINAS.auxiliary.phosphate1.pKa,2.16);
 assert.equal(BINAS.auxiliary.carbonate1.pKa,6.35);
});
