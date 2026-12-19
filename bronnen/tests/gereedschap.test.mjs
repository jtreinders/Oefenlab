// Gereedschap en machines: leerstof, vragen, nakijken en tekeningen (zonder browser).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/techniek/gereedschap/kern.js';
import * as B from '../../site/techniek/gereedschap/beeld.js';

const ids=K.ONDERDELEN.map(o=>o.id);
test('elk onderdeel heeft uitleg en genoeg vragen',()=>{
  for(const id of ids){assert(K.UITLEG[id].length>=4,id);const q=K.vragenVoor(id);assert(q.length>=10,id);assert.equal(new Set(q.map(x=>x.id)).size,q.length,id);}
});
test('elke stap is oplosbaar, heeft uitleg en unieke keuzes',()=>{
  for(let n=0;n<40;n++)for(const q of K.vragenVoor('mix'))for(const s of q.stappen){
    assert(s.hint&&s.waarom&&s.tip,q.id);
    if(s.soort==='keuze'){assert(s.opties.some(o=>o.v===s.goed),q.id);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,q.id);}
    if(s.soort==='plaatje'){const l=s.ids||q.beeld.ids;assert(l.includes(s.goed)&&new Set(l).size===l.length,q.id);}
    if(s.soort==='meer')assert(s.goed.every(x=>s.opties.some(o=>o.v===x)),q.id);
    if(s.soort==='volgorde'){assert.equal(s.opties.length,s.goed.length,q.id);assert(!K.klopt(s,[...s.goed].reverse()),q.id);}
    assert(K.klopt(s,s.goed),q.id);
  }
});
test('alles waar een vraag naar verwijst, bestaat en heeft een tekening',()=>{
  for(const q of K.vragenVoor('mix')){
    for(const b of [q.beeld,q.na].filter(Boolean)){
      if(b.k==='ding'){assert(K.ding(b.id),q.id);assert(B.dingTekening(b.id).length>200,b.id);}
      if(b.k==='raster')b.ids.forEach(id=>assert(K.ding(id),`${q.id}: ${id}`));
      if(b.k==='werkplaats')(b.open||[]).forEach(p=>assert(B.PLEKKEN[p],p));
      if(b.k==='bord')assert(K.pbm(b.id),b.id);
    }
  }
  for(const m of [...K.GEREEDSCHAP,...K.MACHINES])m.lijkt.forEach(x=>assert(K.ding(x)&&x!==m.id,`${m.id} lijkt op ${x}`));
  for(const k of K.KLUSSEN)assert(k.opties.every(K.ding)&&new Set(k.opties).size===4,k.vraag);
  for(const v of K.VOLGORDES)assert(K.ding(v.ding),v.id);
  for(const s of K.SITUATIES)assert(B.PLEKKEN[s.plek],s.id);
  for(const m of K.MACHINES)m.pbm.forEach(id=>assert(K.pbm(id),id));
});
test('hints noemen de naam van het gevraagde ding niet',()=>{
  for(const q of [...K.vragenVoor('herkennen'),...K.vragenVoor('kiezen'),...K.vragenVoor('machines')]){
    const s=q.stappen[0];if(s.soort==='meer')continue;
    const goed=s.soort==='keuze'?s.opties.find(o=>o.v===s.goed).t:(s.bord?K.pbm(s.goed).naam:K.ding(s.goed).naam);
    assert(!s.hint.toLowerCase().includes(goed.toLowerCase()),`${q.id}: ${s.hint}`);}
});
test('rondes: zes verschillende vragen; de mix bevat alle onderdelen',()=>{
  for(const id of [...ids,'mix'])for(let n=0;n<200;n++){const r=K.maakRonde(id);assert.equal(r.length,K.ROUND_LEN,id);assert.equal(new Set(r.map(q=>q.id)).size,6,id);if(id==='mix')assert.equal(new Set(r.map(q=>q.ond)).size,5);}
});
test('volgorde: goedTot telt de goede stappen aan het begin',()=>{
  const s={soort:'volgorde',goed:[0,1,2,3]};
  assert.equal(K.goedTot(s,[0,1,3,2]),2);assert.equal(K.goedTot(s,[1,0,2,3]),0);assert.equal(K.goedTot(s,[0,1,2,3]),4);
  assert(K.klopt(s,[0,1,2,3])&&!K.klopt(s,[0,1,2])&&!K.klopt(s,[0,2,1,3]));
});
test('ontbrekende stap: de goede plek klopt met de echte volgorde',()=>{
  for(let n=0;n<50;n++)for(const q of K.vragenVoor('volgorde').filter(x=>x.id.startsWith('o-'))){
    const v=K.VOLGORDES.find(x=>'o-'+x.id===q.id),mis=q.stappen[0].opties.find(o=>o.v===0).t,i=v.stappen.indexOf(mis),plek=q.stappen[1].opties.find(o=>o.v===0).t;
    assert(i>0&&i<v.stappen.length-1,q.id);assert.equal(plek,K.plek(i,v.stappen.length-1),q.id);
    assert(!q.groot.includes(mis),q.id);
  }
});
test('de tekeningen zijn geldige svg en de werkplaats heeft acht klikbare plekken',()=>{
  const w=B.werkplaats({open:K.SITUATIES.map(s=>s.plek),klikbaar:true});
  assert.equal((w.match(/class="hot"/g)||[]).length,8);assert(w.startsWith('<svg')&&w.endsWith('</svg>'));
  for(const id of Object.keys(B.DINGEN)){const s=B.tekening(B.dingTekening(id),id);assert(!/undefined|NaN/.test(s),id);}
  for(const b of K.PBM)assert(!/undefined|NaN/.test(B.bordTekening(b.id)),b.id);
});
