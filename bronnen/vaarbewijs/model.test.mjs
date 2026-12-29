import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {onderwerpen,vragen,ronde,vector,marge,afbouw,snelheidOverGrond,lichtSector,ontmoeten} from '../../site/overig/vaarbewijs/model.mjs';
test('exacte examendomeinen met minimaal zes unieke vragen per thema',()=>{
 assert.deepEqual(onderwerpen.map(o=>o.code),['A1','A2','A3','A4','A2','A3','A4','A4','A3','B','C','D','E','F']);
 for(const o of onderwerpen){
  const q=vragen(o.id);assert(q.length>=6);
  assert.equal(new Set(q.map(v=>v.tekst)).size,q.length);
  for(const v of q){assert(v.opties[v.goed]);assert.equal(new Set(v.opties).size,v.opties.length);assert(v.feedback.length>20)}
 }
});
test('alle gemengde antwoordvolgordes behouden antwoordsleutel',()=>{
 for(const item of [...onderwerpen,{id:'mix'}])for(let i=0;i<100;i++){
  const r=ronde(item.id);
  assert.equal(r.length,6);
  assert.equal(new Set(r.map(x=>x.tekst)).size,6);
  for(const v of r){const b=vragen(v.onderwerp).find(x=>x.tekst===v.tekst);assert.equal(v.opties[v.goed],b.opties[b.goed])}
 }
});
test('marge rekenmodel en grensgevallen',()=>{
 assert.equal(marge(2.4,1.3),1.1);assert.equal(marge(1,1),0);assert.equal(marge(1,2),-1);
 for(const q of vragen('ruimte'))assert.equal(q.opties[q.goed],marge(q.beeld.ruimte,q.beeld.boot).toLocaleString('nl-NL',{maximumFractionDigits:2})+' m');
});
test('vectorresultaat inclusief stilstand en tegenstroom',()=>{
 assert.equal(vector(0,4,0,2).snelheid,6);
 assert.equal(vector(0,4,180,4).koers,null);
 const v=vector(0,3,90,4);assert(Math.abs(v.snelheid-5)<1e-10);assert(Math.abs(v.koers-53.1301023542)<1e-7);
 assert.equal(snelheidOverGrond(5,2,true),7);assert.equal(snelheidOverGrond(5,2,false),3);
});
test('adaptieve hulp wordt afgebouwd en hersteld',()=>{
 assert.deepEqual(afbouw(0,true,1),{s:1,streak:0});assert.deepEqual(afbouw(1,true,2),{s:2,streak:0});assert.deepEqual(afbouw(2,false,7),{s:1,streak:0});assert.deepEqual(afbouw(0,false,3),{s:0,streak:0});
});
test('volwassenonderwijs is apart, andere schooltypen blijven ongewijzigd',()=>{
 const context={window:{}};for(const p of ['../../site/onderdelen.js','../../site/homepage-niveaus.js'])vm.runInNewContext(fs.readFileSync(new URL(p,import.meta.url),'utf8'),context);
 const {ONDERDELEN,VAKKEN,HOME_NIVEAUS:n}=context.window;
 const kaart=ONDERDELEN.find(o=>o.bestand==='overig/vaarbewijs/');
 assert.equal(kaart.vak,'overig');assert.equal(kaart.schooltype,'volwassen');assert.equal(kaart.bouw,'geen');assert.equal(kaart.kwaliteitsstatus,'ontwikkeling');assert(VAKKEN.some(v=>v.id==='overig'));
 assert.equal(n.schoolLabels(kaart)[0][0],'Volwassenonderwijs');assert(n.matches(kaart,'volwassen','geen'));assert(n.matches(kaart,'all','all'));
 for(const school of ['vmbo','havo','vwo','mbo','hoger','geen'])assert(!n.matches(kaart,school,'all'));
 for(const bouw of ['onderbouw','bovenbouw'])assert(!n.matches(kaart,'volwassen',bouw));
 for(const item of ONDERDELEN.filter(o=>o!==kaart))assert(!n.matches(item,'volwassen','all'));
 for(const school of ['vmbo','havo','vwo'])assert(n.matches({schooltype:'beide',bouw:'beide'},school,'onderbouw'));
 assert(n.matches({schooltype:'vmbo',mbo:true,bouw:'geen'},'mbo','geen'));
 assert(n.matches({schooltype:'hoger',bouw:'geen'},'hoger','geen'));
});

test('lichtsectoren bij rechte kijkrichtingen en classificatie ontmoetingen',()=>{
 assert.deepEqual(lichtSector(0),{bakboord:true,stuurboord:true,top:true,hek:false});
 assert.deepEqual(lichtSector(90),{bakboord:false,stuurboord:true,top:true,hek:false});
 assert.deepEqual(lichtSector(180),{bakboord:false,stuurboord:false,top:false,hek:true});
 assert.deepEqual(lichtSector(270),{bakboord:true,stuurboord:false,top:true,hek:false});
 assert.equal(ontmoeten('motor','motor'),'beide');assert.equal(ontmoeten('motor','zeil'),'a');assert.equal(ontmoeten('zeil','motor'),'b');assert.equal(ontmoeten('spier','zeil'),'a');assert.equal(ontmoeten('zeil','groot'),'a');
});

test('uitgebreide situaties hebben 47 originele vragen en correcte domeinafbakening',()=>{
 const ids=['daglicht','kruisen','doorgang','seinen','rijn'];
 assert.equal(ids.flatMap(vragen).length,47);
 for(const id of ids) for(const q of vragen(id)){assert.equal(q.beeld.type,'extra');assert.equal(q.beeld.groep,id);assert(q.feedback.includes(id==='rijn'?'R':'BPR'));}
 assert.equal(vragen('doorgang').filter(q=>q.beeld.lichten?.join(',')==='rood,groen').length,2);
 for(const q of vragen('doorgang').filter(q=>q.beeld.lichten?.join(',')==='rood,groen')) assert(q.opties[q.goed].startsWith('Verboden'));
 const blauw=vragen('daglicht').filter(q=>q.beeld.kleur==='blauw');
 assert.equal(blauw.length,6);for(const q of blauw)assert.equal(q.goed,q.beeld.aantal-1);
});
