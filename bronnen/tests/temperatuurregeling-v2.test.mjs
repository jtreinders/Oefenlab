import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root=resolve(process.argv[2]||'.');
const src='site/biologie/ademhaling/';
const get=name=>import(pathToFileURL(resolve(root,src+name)).href);
const {warmtebalans,temperatuurStap}=await get('temperatuur-model.js');
const {detailBeeld}=await get('temperatuur-detail.js');
const {vrijStadium,vrijActie,meetStop,werkKnoppenBij,lesStadium}=await get('temperatuur-vrij.js');
const begin=()=>({niveau:'basis',situatie:'normaal',omgeving:23,inspanning:0,vocht:50,vet:'gemiddeld',kleding:'zomer',reeks:[37],zicht:'lichaam',focus:'huidvaten',vergelijk:false});
const count=(s,m)=>s.split(m).length-1;
const withBalans=s=>vrijStadium(warmtebalans(s.reeks.at(-1),s),s);
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8, `${actual} ≠ ${expected}`);

let s=begin();
vrijActie(s,'situatie-koud');
assert.equal(s.focus,'kippenvel');
assert.match(withBalans(s),/Net begonnen/);
vrijActie(s,'stap-5'); close(s.reeks.at(-1),36.89413196962101);
assert.equal(s.reeks.length,6);
// De ruststand blijft staan; de huidige huid bevat zeven animatieframes
// en één stilstaand eindbeeld voor pauze en minder beweging.
const kippenvel=withBalans(s);
assert.equal(count(kippenvel,'data-detail-hair'),9);
assert.equal(count(kippenvel,'data-detail-arrector'),9);
assert.equal(count(kippenvel,'class="td-animated td-hair-frame'),7);
assert.equal(count(kippenvel,'class="td-hair-still"'),1);
const lengtes=[...kippenvel.matchAll(/data-spierlengte="([\d.]+)"/g)].map(m=>Number(m[1]));
assert.equal(lengtes.length,9);
close(lengtes[0],lengtes[1]);
for(let i=2;i<=7;i++) assert.ok(lengtes[i]<lengtes[i-1],'haarspiertje trekt samen');
close(lengtes[7],lengtes[8]);
assert.match(detailBeeld(warmtebalans(s.reeks.at(-1),s),{...s,detailPaused:true},'kippenvel'),/data-detail-motion="paused"/);
assert.match(withBalans(s),/Kippenvel|kippenvel/);
assert.match(withBalans(s),/data-minuut="5"/);
assert.match(withBalans(s),/Ildar Sagdejev/);
vrijActie(s,'focus-rillen');
assert.equal(count(withBalans(s),'data-detail-fiber'),8);
assert.ok(count(withBalans(s),'data-detail-heat')>0);
assert.match(withBalans(s),/Spieren trekken snel en onwillekeurig samen/);
assert.equal(s.reeks.length,6);

vrijActie(s,'situatie-sporten');
assert.equal(s.reeks.length,1);
assert.equal(s.inspanning,300);
assert.equal(s.focus,'zweten');
assert.equal(count(withBalans(s),'data-detail-drop'),0);
vrijActie(s,'stap-10'); close(s.reeks.at(-1),37.33042515247509);
assert.equal(count(withBalans(s),'data-detail-drop'),6);
assert.ok(count(withBalans(s),'data-detail-evaporation')>0);
assert.match(withBalans(s),/Minghong|CC BY-SA 3\.0/);
const tijdReeks=s.reeks.slice();
vrijActie(s,'vergelijk');
const start=withBalans(s);
assert.match(start,/Startbeeld · minuut 0/);
assert.equal(count(start,'data-detail-drop'),0);
assert.deepEqual(s.reeks,tijdReeks);
vrijActie(s,'vergelijk');
assert.match(withBalans(s),/Huidig beeld · minuut 10/);
assert.equal(count(withBalans(s),'data-detail-drop'),6);
vrijActie(s,'reset'); assert.deepEqual(s.reeks,[37]);

const laag={...begin(),omgeving:32,inspanning:300,vocht:30};
const hoog={...laag,reeks:[37],vocht:90};
assert.equal(warmtebalans(38,laag).zweet,warmtebalans(38,hoog).zweet);
assert.ok(warmtebalans(38,laag).verdamping>warmtebalans(38,hoog).verdamping);
vrijActie(laag,'stap-10');vrijActie(hoog,'stap-10');
close(laag.reeks.at(-1),37.433142699149606);
close(hoog.reeks.at(-1),37.658856785646414);
assert.ok(hoog.reeks.at(-1)>laag.reeks.at(-1));
assert.equal(vrijActie(laag,'onbekend'),undefined);
assert.equal(laag.reeks.length,11);
assert.match(lesStadium(warmtebalans(38,laag),laag,'zweten'),/data-stil="true"/);
assert.match(lesStadium(warmtebalans(38,laag),laag,'zweten'),/data-detail-drop/);
const proef=begin(); vrijActie(proef,'vocht-droog'); close(proef.reeks.at(-1),37.433142699149606);
assert.deepEqual([proef.omgeving,proef.inspanning,proef.vocht,proef.reeks.length],[32,300,30,11]);
vrijActie(proef,'vocht-vochtig'); close(proef.reeks.at(-1),37.658856785646414);
assert.deepEqual([proef.omgeving,proef.inspanning,proef.vocht,proef.reeks.length],[32,300,90,11]);
const drogeDetail=detailBeeld(warmtebalans(38,laag),laag,'zweten');
const vochtDetail=detailBeeld(warmtebalans(38,hoog),hoog,'zweten');
assert.notEqual(drogeDetail,vochtDetail);
assert.equal(count(drogeDetail,'data-detail-drop'),count(vochtDetail,'data-detail-drop'));

for(const focus of ['zweten','kippenvel','rillen','huidvaten']) {
  for(const T of [35,37,39]) {
    const b=warmtebalans(T,laag);
    const breed=detailBeeld(b,laag,focus,false), smal=detailBeeld(b,laag,focus,true);
    assert.match(breed,/viewBox="0 0 480 240"/);
    assert.match(smal,/viewBox="0 0 234 488"/);
    for(const html of [breed,smal]) {
      assert.match(html,new RegExp(`data-detail-focus="${focus}"`));
      assert.match(html,/role="img"/);
      assert.doesNotMatch(html,/(NaN|undefined|Infinity)/);
    }
  }
}

s={...begin(),reeks:Array(58).fill(37)};
vrijActie(s,'stap-10'); assert.equal(s.reeks.length,61); assert.equal(meetStop(s),true);
assert.equal(s.reeks.at(-1),Array.from({length:3}).reduce(t=>temperatuurStap(t,s),37));
s={...begin(),omgeving:45,inspanning:450,vocht:100,reeks:[39.999]};
vrijActie(s,'stap-10'); assert.equal(s.reeks.length,2); assert.equal(meetStop(s),true);

const testKnop=actie=>({dataset:{actie},attributen:{},setAttribute(n,v){this.attributen[n]=v;}});
const scenario=testKnop('situatie-koud'), focus=testKnop('focus-rillen'), tijd=testKnop('stap-5');
s=begin(); vrijActie(s,'situatie-koud');vrijActie(s,'focus-rillen');
werkKnoppenBij(s,{querySelectorAll:k=>k.startsWith('.thermo-')?[scenario,focus]:[tijd]});
assert.equal(scenario.attributen['aria-pressed'],'true');
assert.equal(focus.attributen['aria-pressed'],'true');
assert.equal(tijd.attributen['aria-disabled'],'false');

const html=readFileSync(resolve(root,src+'temperatuurregeling.html'),'utf8');
assert.match(html,/temperatuur-vrij\.css/);
assert.match(html,/temperatuur-detail\.css/);
assert.match(html,/class="temperatuur-v2"/);
console.log('Temperatuurregeling v2: vier detailprocessen, 24 beeldtoestanden, stappen, echte vergelijkingen, verhoudingen, bronnen en stopgrenzen geslaagd.');
