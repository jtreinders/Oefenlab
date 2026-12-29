import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {kiesDrukte} from './drukte-consumer.mjs';
const src=fs.readFileSync(new URL('../../../site/voorrang-in-de-stad/app.js',import.meta.url),'utf8');
const block=src.slice(src.indexOf('const DRUKNAAM='),src.indexOf('let D, net, weg'));
const sha='a'.repeat(64);
function make(){
 const S={stad:'groningen',soort:'fiets',ndw:true,druk:2,blad:'',fase:'menu'};
 const knop={hidden:false,parentElement:{classList:{toggle(){}}},setAttribute(){}},status={hidden:false,textContent:''};
 const els={ndwdruk:knop,ndwdrukstatus:status};
 class Wereld{zetNDW(data){this.ndw=JSON.parse(JSON.stringify(data));}}
 const w=new Wereld();
 const STEDEN={groningen:{},utrecht:{},amsterdam:{},zuidhorn:{pilot:true}};
 const context=vm.createContext({S,STEDEN,Wereld,w,INGANG:'verkeer',boot:()=>S.soort==='sloep',$:id=>els[id],DRUK:[.4,1,1.8],crypto:{subtle:{}},AbortController,Date,Intl,setInterval(){}});
 vm.runInContext(block,context);
 const call=(s)=>vm.runInContext(s,context);
 const now=Date.now();
 const cache={schema:1,geschat:true,bron:{naam:'NDW'},publicatieTijd:new Date(now-30000).toISOString(),vervaltOp:new Date(now+60000).toISOString(),gebieden:{Groningen:{kaartSha256:sha,wegen:{snelweg:{status:'geschat',drukte:'rustig',vertrouwen:'redelijk',meetlocaties:7,dekkingCellen:4,metingenVan:new Date(now-120000).toISOString(),metingenTot:new Date(now-60000).toISOString()},wijkweg:{status:'onvoldoende-data',drukte:null}}}}};
 context.adapter={kiesDrukte};context.cache=cache;context.sha=sha;
 call('ndwAdapter=adapter;ndwCache=cache;ndwNetHash=sha;');
 return {S,context,call,els,w,knop,status};
}
test('exact actual app only applies valid matching estimates; other classes stay manual',()=>{
 const q=make();q.call('ndwPas(w);ndwScherm()');assert.deepEqual(q.w.ndw,{snelweg:.4});
 assert.match(q.status.textContent,/snelweg rustig/);assert.match(q.status.textContent,/wijkwegen simulatie/);assert.match(q.status.textContent,/Geen echte individuele auto/);
 q.call("ndwNetHash='b'.repeat(64);ndwPas(w);ndwScherm()");assert.deepEqual(q.w.ndw,{});assert.match(q.status.textContent,/druk \(simulatie\)/);
 q.call('ndwNetHash=sha;ndwCache=null;ndwPas(w);ndwScherm()');assert.deepEqual(q.w.ndw,{});
});
test('native app scope excludes pilots, varen, exam, lessons and hidden old HTML/engine',()=>{
 const q=make();assert.equal(q.call('ndwMogelijk()'),true);
 for(const [key,value] of [['stad','zuidhorn'],['soort','sloep'],['les',{}],['blad','lessen'],['zeil',{les:{}}]]){
  const before=q.S[key];q.S[key]=value;assert.equal(q.call('ndwMogelijk()'),false,key);q.call('ndwPas(w);ndwScherm()');assert.deepEqual(q.w.ndw,{});assert.equal(q.knop.hidden,true);q.S[key]=before;
 }
 for(const ingang of ['varen','examen']){q.context.INGANG=ingang;assert.equal(q.call('ndwMogelijk()'),false);q.call('ndwPas(w);ndwScherm()');assert.deepEqual(q.w.ndw,{});}
 q.context.INGANG='verkeer';delete q.els.ndwdruk;assert.equal(q.call('ndwMogelijk()'),false);q.call('ndwScherm()');
});
test('stop aborts pending request and clears aggregate, without altering manual setting',()=>{
 const q=make();q.call('ndwVraag=new AbortController();ndwLaatste=123');
 const controller=q.call('ndwVraag');q.call('ndwStop()');assert.equal(controller.signal.aborted,true);assert.equal(q.call('ndwCache'),null);assert.equal(q.call('ndwVraag'),null);assert.equal(q.S.druk,2);
});
test('same compressed net bytes are hashed, no second network read; scenery pin and catalog survive',()=>{
 assert.match(src,/let netBytes=pin\?\.basis\?\.net/);assert.match(src,/netBytes=await haalBytes\(st\.map\+'net\.bin'\)/);
 assert.match(src,/crypto\.subtle\.digest\('SHA-256',netBytes\)/);assert.match(src,/d=netBytes\?await jsonBytes\(netBytes\):await haalJson/);
 assert.match(src,/if\(geldig\(\)\)\{ndwNetHash=/);
 assert.match(src,/sceneryPins\.open/);assert.match(src,/probeerKaartproeven/);assert.match(src,/net\.planToegestaan/);assert.match(src,/liveLeerlingTekst/);
});
