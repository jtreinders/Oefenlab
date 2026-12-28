import assert from 'node:assert/strict';
import {dienst,kaart,montage} from '../../site/techniek/productielab/dienst.js';
for(const plan of ['Correctief','Preventief','Predictief'])
for(const punt of [0,3,10]) for(const vraag of [1,4]) for(const kaarten of [1,6])
for(let i=0;i<=60;i++){
  const r=dienst({plan,punt,vraag,kaarten,interval:10,levertijd:6},i/2);
  assert.equal(10+r.ontvangen,r.voorraad+r.gestart);
  assert.equal(r.gestart,r.fout+r.goed);
  assert.equal(r.goed,r.verkocht+r.rij.length);
  assert.equal(r.verkocht+r.tekort,Math.floor(i/vraag));
  assert.ok(r.voorraad>=0 && r.rij.length<=kaarten && r.goed<=i-r.stil);
  if(plan!=='Correctief')assert.equal(r.fout,0);
}
const p={n:4,tol:20,drift:3,ernst:7,kans:5,detectie:4};
const r=kaart(p,15);
assert.deepEqual([r.grens,r.fouten,r.alarm,r.risico],[15,13,3,140]);
assert.equal(kaart({...p,drift:0},15).alarm,0);
assert.deepEqual(kaart(p,5).punten,r.punten.slice(0,6));
const as={gat:6,as:0,tolerantie:2};
assert.equal(montage(as,10).minimum,2);
assert.ok(montage({...as,as:7},10).fout);
assert.ok(montage({...as,volgorde:'Deksel eerst'},10).fout);
import {kanban,kwaliteit,assembleren} from '../../site/techniek/productielab/dienst.js';
import {spaan} from '../../site/techniek/verspaningslab/model.js';
import {matrix,fdm} from '../../site/techniek/fabricagelab/model.js';
for(const m of [kanban,kwaliteit,assembleren]){
  assert.equal(new Set(m.questions.map(q=>q.prompt)).size,8);
  assert.ok(m.questions.every(q=>q.feedback && (q.options?.includes(q.correct)||q.tolerance>0)));
  const params=Object.fromEntries(m.inputs.map(x=>[x.id,x.value]));
  for(const overlay of m.overlays)for(let t=0;t<=30;t+=.25){
    assert.doesNotMatch(m.draw(params,m.model(params,t),t,{overlay}),/NaN|undefined|Infinity/);
  }
}
const snede=spaan({materiaal:'Constructiestaal',voeding:.2,diepte:2,radius:.8,snelheid:100,spaanhoek:10,vrijloop:8,snijtijd:2},1);
assert.equal(snede.kracht,720);
assert.equal(snede.vermogen,1.2);
assert.ok(Math.abs(snede.ra-1.5625)<1e-8);
assert.equal(matrix({stijfheid:5})[0].score,25);
assert.equal(fdm({orientatie:'Staand',infill:100,laag:.2,nozzle:.4,snelheid:50},2).index,60);
