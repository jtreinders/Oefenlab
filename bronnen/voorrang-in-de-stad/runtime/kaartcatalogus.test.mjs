import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const src=await readFile(new URL('../../../site/voorrang-in-de-stad/kaartcatalogus.js',import.meta.url));
const {UITGELICHT,PILOTS,leesMarker,haalPilots}=await import('data:text/javascript;base64,'+src.toString('base64'));
const e={grootte:10,sha256:'a'.repeat(64)};
const m={schema:1,slug:'zuidhorn',status:'beschikbaar',modus:'vrij',formaat:'kaart-v2',pad:'releases/abc/',gebied:{x:221000,y:584000,breed:3,hoog:2,nulpunt:[233500,582500]},bestanden:{'net.bin':e,'wegdek.bin':e,'gebouwen.bin':e,'kaart/-10_3.bin':e}};
test('volgorde en echte RD-blokafmetingen',()=>{assert.deepEqual(UITGELICHT,['amsterdam','utrecht','groningen']);assert.deepEqual(PILOTS,['ameland','drachten','lauwersmeer','schiermonnikoog','sneekermeer','veluwe','zuidhorn']);assert.deepEqual(leesMarker('zuidhorn',m).plan,[-11750,2000,1500,1000]);assert.equal(leesMarker('zuidhorn',m).map,'zuidhorn/releases/abc/');});
test('ongeldige status, slug, formaten, padtraversal en ontbrekende bestanden zijn gesloten',()=>{for(const bad of [{status:'gepland'},{modus:'examen'},{formaat:'kaart-v1'},{slug:'drachten'},{pad:'../'},{pad:'https://example.com'},{gebied:{...m.gebied,breed:1500}},{bestanden:{...m.bestanden,'net.bin':null}},{bestanden:{...m.bestanden,'foo.bin':e}},{bestanden:{'net.bin':e,'wegdek.bin':e,'gebouwen.bin':e}}])assert.equal(leesMarker('zuidhorn',{...m,...bad}),null);});
test('netwerkfout, html of 404 activeert nooit een kaart',async()=>{const p=await haalPilots(async u=>{if(u.startsWith('zuidhorn'))return new Response(JSON.stringify(m),{headers:{'Content-Type':'application/json'}});if(u.startsWith('drachten'))throw Error('offline');return new Response('<html>',{status:404,headers:{'Content-Type':'text/html'}});});assert.deepEqual(Object.keys(p),['zuidhorn']);});
test('slow markers independently announce availability; timeout, absent and invalid remain distinct',async()=>{
  const meld=[], begin=Date.now();
  const response=(slug)=>new Response(JSON.stringify({...m,slug}),{headers:{'Content-Type':'application/json'}});
  const result=await haalPilots(async (u,{signal,cache})=>{
    const s=u.split('/')[0];assert.equal(cache,'no-store');
    if(s==='ameland')return response(s);
    if(s==='lauwersmeer')return new Response('',{status:404});
    if(s==='veluwe')return new Response('<html>',{headers:{'Content-Type':'text/html'}});
    if(s==='schiermonnikoog')return new Response(JSON.stringify({...m,slug:s}),{headers:{'Content-Type':'text/plain'}});
    if(s==='drachten')return new Response('',{status:503});
    return await new Promise((resolve,reject)=>{
      const t=setTimeout(()=>resolve(response(s)),s==='zuidhorn'?30:300);
      signal.addEventListener('abort',()=>{clearTimeout(t);reject(signal.reason)},{once:true});
    });
  },(s,status,v)=>meld.push([s,status,!!v,Date.now()-begin]),{timeout:100});
  assert.deepEqual(Object.keys(result),['ameland','zuidhorn']);assert.equal(meld.length,7);
  assert.ok(meld.findIndex(([s])=>s==='ameland')<meld.findIndex(([s])=>s==='zuidhorn'));const stat=Object.fromEntries(meld.map(([s,st])=>[s,st]));
  assert.deepEqual(stat,{ameland:'beschikbaar',lauwersmeer:'gepland',veluwe:'tijdelijk',schiermonnikoog:'tijdelijk',drachten:'tijdelijk',zuidhorn:'beschikbaar',sneekermeer:'tijdelijk'});
});
test('manual retry only missing slugs; old API default return remains compatible',async()=>{
  const requested=[]; const p=await haalPilots(async u=>{requested.push(u); return new Response(JSON.stringify(m),{headers:{'Content-Type':'application/json; charset=utf-8'}});},()=>{}, {slugs:['zuidhorn','not-a-map'],timeout:100});
  assert.deepEqual(requested,['zuidhorn/kaart-manifest.json']);assert.ok(p.zuidhorn);
});

test('echte JSON met fout schema blijft ongeldig, niet tijdelijk of beschikbaar',async()=>{
 const status=[];const p=await haalPilots(async ()=>new Response(JSON.stringify({...m,schema:999}),{headers:{'Content-Type':'application/json'}}),(s,st)=>status.push(st),{slugs:['zuidhorn']});
 assert.deepEqual(p,{});assert.deepEqual(status,['ongeldig']);
});
