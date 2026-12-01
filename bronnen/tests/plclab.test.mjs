// Tests voor de kern van Besturen met een PLC. Draai: node --test bronnen/tests/plclab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/techniek/plclab/kern.js');
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}
const band=K.installatie('band'),tank=K.installatie('tank'),pers=K.installatie('pers');

test('contacten: maak- en verbreekcontact, serie en parallel',()=>{
  const m={'I0.0':1,'I0.1':0,T:{}};
  assert.equal(K.geleidt(K.c('I0.0'),m),true);assert.equal(K.geleidt(K.c('I0.0',true),m),false);
  assert.equal(K.geleidt(K.c('I0.1',true),m),true);
  assert.equal(K.geleidt(K.serie(K.c('I0.0'),K.c('I0.1')),m),false);
  assert.equal(K.geleidt(K.par(K.c('I0.0'),K.c('I0.1')),m),true);
});
test('transportband: start, zelfhouding, stop en fotocel',()=>{
  const s=K.nieuweToestand('band');s.pakketten=[];const mem=K.nieuwGeheugen(band);
  K.simuleer(band,s,mem,[{t:0.1,doe:x=>{x.knop.start=1;}},{t:0.3,doe:x=>{x.knop.start=0;}}],1);
  assert.equal(mem['Q0.0'],true,'zelfhouding na loslaten');
  K.simuleer(band,s,mem,[{t:0.1,doe:x=>{x.knop.stop=1;}},{t:0.3,doe:x=>{x.knop.stop=0;}}],1);
  assert.equal(mem['Q0.0'],false,'stop');
  const s2=K.nieuweToestand('band');const m2=K.nieuwGeheugen(band);
  K.simuleer(band,s2,m2,[{t:0.1,doe:x=>{x.knop.start=1;}},{t:0.3,doe:x=>{x.knop.start=0;}}],12);
  assert.equal(m2['Q0.0'],false,'stopt bij de fotocel');assert.equal(m2['Q0.1'],true,'lamp aan');
  assert.ok(s2.pakketten[0]>=K.BAND.foto[0]&&s2.pakketten[0]<=K.BAND.foto[1]);assert.equal(s2.gevallen,0);
});
test('tank: pomp met hysterese tussen laag en hoog',()=>{
  const s=K.nieuweToestand('tank');s.niveau=0.5;const mem=K.nieuwGeheugen(tank);
  let min=1,max=0,aanGezien=false;
  for(let i=0;i<4000;i++){K.scan(tank,mem,K.ingangen(tank,s),0.02);K.proces(tank,s,mem,0.02);min=Math.min(min,s.niveau);max=Math.max(max,s.niveau);if(mem['Q0.0'])aanGezien=true;}
  assert.ok(aanGezien);assert.ok(min>K.TANK.laag-0.02&&max<K.TANK.hoog+0.02,`${min} ${max}`);assert.equal(s.over,false);
  // storing: sensor hoog defect → loopt over
  const s2=K.nieuweToestand('tank');s2.niveau=0.1;const m2=K.nieuwGeheugen(tank);
  for(let i=0;i<4000;i++){K.scan(tank,m2,K.ingangen(tank,s2,'hoogkapot'),0.02);K.proces(tank,s2,m2,0.02,'hoogkapot');}
  assert.equal(s2.over,true);
});
test('pers: tweehandsbediening binnen 0,5 s, en veilig bij een knop die hangt',()=>{
  // de knoppen worden pas na 1 s ingedrukt: een storing is er dan al een tijdje
  const p=(d,st='geen',hand=false)=>{const s=K.nieuweToestand('pers');s.hand=hand;const m=K.nieuwGeheugen(pers);
    K.simuleer(pers,s,m,[{t:1,doe:x=>{x.knop.links=1;}},{t:1+d,doe:x=>{x.knop.rechts=1;}}],1+d+0.5,st);return {m,s};};
  assert.equal(p(0.2).m['Q0.0'],true);assert.equal(p(0.8).m['Q0.0'],false);
  assert.equal(p(0.2,'geen',true).m['Q0.0'],false,'hand in de pers');
  assert.equal(p(0.2,'rechtsvast').m['Q0.0'],false,'knop rechts hangt');
  assert.equal(p(0.2,'schermvuil').m['Q0.0'],false);
  assert.ok(p(0.2).s.ram>0);
});
test('elke storing geeft het gedrag uit de beschrijving',()=>{
  const s=K.nieuweToestand('band');s.pakketten=[];const m=K.nieuwGeheugen(band);
  K.simuleer(band,s,m,[{t:0.1,doe:x=>{x.knop.start=1;}},{t:0.3,doe:x=>{x.knop.start=0;}}],1,'stopdraad');assert.equal(m['Q0.0'],false);
  const s2=K.nieuweToestand('band');s2.pakketten=[0.2];const m2=K.nieuwGeheugen(band);
  K.simuleer(band,s2,m2,[{t:0.1,doe:x=>{x.knop.start=1;}},{t:0.3,doe:x=>{x.knop.start=0;}}],2,'motordefect');
  assert.equal(m2['Q0.0'],true,'uitgang aan');assert.equal(s2.pakketten[0],0.2,'band staat stil');
  for(const st of K.STORINGEN)if(st.id!=='geen')assert.ok(st.merk&&st.uitleg&&st.doe&&st.inst.length===1);
});
test('lezen en getallen',()=>{assert.equal(K.leesGetal('3 s'),3);assert.equal(K.leesGetal('0,5'),0.5);});
test('3000 gemaakte vragen: geldig',()=>{
  const r=rng(9);
  for(let i=0;i<3000;i++){const n=1+(i%8),q=K.maakVraag(n,r);
    assert.ok(q.vraag&&q.groot&&q.uitleg&&q.kort&&q.beeld&&K.INSTALLATIES.some(x=>x.id===q.beeld.inst));
    for(const s of q.stappen){if(s.soort==='keuze'){assert.ok(s.goed>=0);assert.equal(new Set(s.opties).size,s.opties.length,`dubbel ${s.opties}`);}
      else{assert.ok(K.getalGoed(s,K.leesGetal(K.komma(s.antwoord,1))));}}}
});
