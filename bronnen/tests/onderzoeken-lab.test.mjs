// Onderzoeken: proefmodellen, eerlijkheid, vragen, verslag en tekeningen (zonder browser).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/onderzoeken/kern.js';
import * as B from '../../site/natuurkunde/onderzoeken/beeld.js';
const ids=K.ONDERDELEN.map(o=>o.id);

test('effect in de tekst klopt met het model, bij elke stand van de andere factoren',()=>{
  for(const p of K.PROEVEN)for(const f of p.factoren.filter(f=>f.soort==='getal')){
    let standen=[K.beginstand(p)];for(const g of p.factoren.filter(g=>g!==f))standen=standen.flatMap(s=>K.waarden(g).map(w=>({...s,[g.id]:w})));
    for(const s of standen){const y=K.waarden(f).map(w=>p.model({...s,[f.id]:w})),ver=(y.at(-1)-y[0])/y[0];
      if(p.effect[f.id]==='gelijk')assert(Math.abs(ver)<.01,p.id+f.id);else for(let i=1;i<y.length;i++)assert(p.effect[f.id]==='omhoog'?y[i]>y[i-1]:y[i]<y[i-1],p.id+f.id);}
  }
});
test('slinger: 1 meter duurt 2,0 s per slingering; helium: drie tot vierhonderd korrels bij 28 cm',()=>{
  assert(Math.abs(K.proef('slinger').model({lengte:100,massa:100,hoek:5})/10-2.006)<.01);
  const n=K.proef('rijst').model({diameter:28,bakjes:'1'});assert(n>250&&n<400,n);
});
test('ballonproef rijst past bij het model',()=>{for(const [k] of K.ballon('rijst').keuzes)assert.equal(K.draagRuimte(28)>Number(k)*K.HELIUM.korrel,K.ballon('rijst').lukt[k]);});
test('twee ballonnen: de kleine wordt kleiner, de lucht blijft gelijk',()=>{
  const p=K.tweeBallonnen(3.6,2.1),[a,b]=p.at(-1);assert(a>3.6&&b<2.1);assert(Math.abs(a**3+b**3-3.6**3-2.1**3)<.01);assert.equal(K.tweeBallonnen(3,3).length,2);
});
test('metingen: kleine spreiding, nooit negatief, gemiddelde geeft de goede trend',()=>{
  for(const p of K.PROEVEN){const c=K.beginstand(p),w=Array.from({length:400},()=>K.meet(p,c));assert(w.every(x=>x>=0&&Math.abs(x-p.model(c))<=2*p.fout(p.model(c))+1));assert(Math.abs(K.gemiddelde(w)-p.model(c))<p.fout(p.model(c))*.3+.5);assert(new Set(w).size>1);}
});
test('oneerlijke metingen tellen niet mee in de tabel',()=>{
  const c=K.beginstand(K.proef('stuiterbal')),m=[{c,w:80},{c:{...c,hoogte:40},w:32},{c:{...c,bal:'tennis'},w:55}],t=K.tabel(m,'hoogte',c);
  assert.deepEqual(t.map(r=>[r.x,r.g]),[[40,32],[100,80]]);
});
test('elke vraag is oplosbaar, met unieke keuzes en uitleg',()=>{
  for(let n=0;n<60;n++)for(const q of K.vragenVoor('mix')){assert(q.kort&&q.tag,q.id);assert(!/undefined|NaN/.test(JSON.stringify(q)),q.id);for(const s of q.stappen){
    assert(s.hint&&s.waarom&&s.tip,q.id);assert(K.klopt(s,s.goed),q.id);if(s.soort==='keuze'){assert(s.opties.some(o=>o.v===s.goed),q.id);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,q.id+JSON.stringify(s.opties));}}}
});
test('eerlijk: het antwoord klopt met het aantal verschillen in beeld',()=>{
  for(let n=0;n<40;n++)for(const q of K.vragenVoor('eerlijk')){const [a,b]=q.beeld.c,v=Object.keys(a).filter(k=>a[k]!==b[k]);assert(v.includes(q.beeld.fid));assert.equal(v.length,q.stappen[0].goed===0?1:2,q.id);}
});
test('gemiddelde: het antwoord is precies het gemiddelde van de tabel',()=>{
  for(let n=0;n<100;n++)for(const q of K.vragenVoor('meten').filter(q=>q.label==='gemiddelde')){const w=q.beeld.w.map(K.lees);assert.equal(new Set(w).size,3,q.id);assert(Math.abs(K.gemiddelde(w)-q.stappen[1].goed)<1e-6,q.id);}
});
test('rondes: zes verschillende vragen; de mix bevat alle onderdelen',()=>{
  for(const id of [...ids,'mix'])for(let n=0;n<200;n++){const r=K.maakRonde(id);assert.equal(r.length,6,id);assert.equal(new Set(r.map(q=>q.soort)).size,6,id);if(id==='mix')assert.equal(new Set(r.map(q=>q.ond)).size,5);}
});
test('verslag bevat vraag, gelijk gehouden factoren, tabel met tabs en conclusie',()=>{
  const p=K.proef('stuiterbal'),f=p.factoren[0],c=K.beginstand(p),t=K.verslag(p,f,c,K.tabel([{c,w:80},{c,w:82}],'hoogte',c),'','Hoe hoger');
  assert.match(t,/Hoe hangt de stuiterhoogte af van de valhoogte\?/);assert.match(t,/soort bal: stuiterbal/);assert.match(t,/100\t80\t82\t81/);assert.match(t,/vul zelf in/);
});
test('tekeningen: geen lege waarden, alle verlopen bestaan, alles op elk moment',()=>{
  const b=[B.lijnen(),B.lijnen(true),B.handen(1),B.handen(2),B.woorden(),B.stappen()];
  for(const p of K.PROEVEN){const c=K.beginstand(p);for(const f of p.factoren)for(const w of K.waarden(f))for(const t of [0,.3,.7,1])b.push(B.proefBeeld(p.id,{...c,[f.id]:w},t));for(const f of p.factoren)b.push(B.grafiek(p.id,f.id,c,[]),B.grafiek(p.id,f.id,c,K.waarden(f).map(x=>({x,y:p.model({...c,[f.id]:x})})),{lijn:true}));}
  for(const x of K.BALLONNEN)for(const [k] of x.keuzes){assert(k in x.lukt&&x.waarom[k],x.id);for(const t of [0,.4,.8,1])b.push(B.ballonBeeld(x.id,k,t));}
  for(const s of b){assert(!/undefined|NaN|Infinity/.test(s),s.slice(0,160));for(const [,u] of s.matchAll(/url\(#([^)]+)\)/g))assert(s.includes(`id="${u}"`),u);}
});
