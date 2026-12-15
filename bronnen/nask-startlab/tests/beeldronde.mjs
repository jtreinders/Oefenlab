import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
const root=resolve(process.argv[2]||'.');
const importeer=p=>import(pathToFileURL(resolve(root,p)).href);
const d='site/natuurkunde/nask-startlab/js/';
const {renderSVG,safetyIcon,flameName,instrumentBody}=await importeer(d+'view2d.js');
const {herkenVeilig,waterbadB}=await importeer(d+'beeldstijl.js');
const {MATERIALS}=await importeer(d+'data.js');
const uniq=(s)=>{const a=[...s.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(a.length,new Set(a).size);return a;};
const get=s=>[...s.matchAll(/data-pick="([^"]+)"/g)].map(m=>m[1]);
const vals=[0,5,12,25,30,50,59];
const safe=(s)=>assert.doesNotMatch(s,/(NaN|undefined|Infinity)/);
const bron='bronnen/nask-startlab/src/js/';
const src=readFileSync(resolve(root,bron+'view2d.js'),'utf8');
const out=readFileSync(resolve(root,d+'view2d.js'),'utf8');
assert.equal(out,src.replace('../../../../site/gedeeld/teclu-beeld.js','../../../gedeeld/teclu-beeld.js',1));
for(const file of ['beeldstijl.js','onderzoek-proeven.js'])assert.equal(readFileSync(resolve(root,bron+file),'utf8'),readFileSync(resolve(root,d+file),'utf8'));
assert.equal(MATERIALS.length,12);
for(const {id,name} of MATERIALS){
  const v=renderSVG({kind:'material',material:id,hideName:true,practicum13:true});
  safe(v);uniq(v);assert.match(v,/<svg .*role="img"/);assert.match(v,/Vorm:/);
  assert.doesNotMatch(v,/<text[^>]*>[^<]+<\/text>/);
  if(id==='brander')assert.match(v,/data-brander-model="teclu"/); else assert.match(v,/url\(#nask-\d+-/);
  const a=renderSVG({kind:'material',material:id});assert.ok(a.includes(name),id);
}
const materials=['borstel','rek','klem','voet'];
const a=renderSVG({kind:'collection',materials});assert.deepEqual(get(a),materials);assert.match(a,/role="group"/);
const b=renderSVG({kind:'collection',materials});uniq(a+b);
assert.deepEqual(get(renderSVG({kind:'bench',practicum13:true})),['bekerglas','brander','maatcilinder']);
for(const [gas,air] of [[0,0],[20,5],[40,35],[90,90]]){
 const z=renderSVG({kind:'burner',gas,air,practicum13:true,parts13:true});
 assert.match(z,/data-brander-model="teclu"/);assert.deepEqual(get(z),['gas','air','openings','chimney','feed']);safe(z);
}
assert.equal(flameName(0,0),'Geen vlam');assert.equal(flameName(10,0),'Geeloranje pauzevlam');assert.equal(flameName(55,45),'Stille blauwe vlam');assert.equal(flameName(90,90),'Ruisende blauwe vlam');
for(const id of ['brandblusser','branddeken','oogdouche','nooddouche','nooduitgang','noodstop','docent','bril']){const s=safetyIcon(id);safe(s);uniq(s);assert.match(s,/0 0 120 120/);}
assert.ok(herkenVeilig('docent').includes('url(#nask-white)'));
for(const id of ['liniaal','analoog','digitaal','weegschaal','thermometer','maatcilinder']){
 for(const val of vals){
  const v=id==='thermometer'?Math.min(val,50):val;
  const s=renderSVG({kind:'instrument',instrument:id,value:v,pair:true,offset:12});safe(s);uniq(s);
  if(id==='liniaal'){assert.ok(s.includes(`width="${v*20}" height="35"`));assert.ok(s.includes('translate(12 0)'));assert.equal([...s.matchAll(/<path d="M\d+ 160v(?:12|25)"/g)].length,41);}
  if(id==='analoog'){const t=v/60*Math.PI*2;const x=240+95*Math.sin(t),y=175-95*Math.cos(t);assert.ok(s.includes(`d="M240 175 ${x} ${y}"`));}
  if(id==='digitaal')assert.ok(s.includes(`00:${String(v).padStart(2,'0')},0`));
  if(id==='weegschaal')assert.ok(s.includes(`${v} g`));
  if(id==='maatcilinder'){const y=305-v/100*260;assert.ok(s.includes(`M200 ${y}h160`));assert.ok(s.includes(`Q290 ${y+5} 342 ${y-5}`));}
  if(id==='thermometer'){const y=305-v/50*260;assert.ok(s.includes(`M279 ${y}Q282 ${y} 285 ${y}`));}
 }
}
assert.notEqual(waterbadB(300,'lauw',[['L',-26]],23),waterbadB(300,'lauw',[['L',-26]],28));
for(const kind of ['vakken','zintuigen','onderzoek','nature','product','quantity','change','smell','emergency']){
 for(const progress of [0,.5,1]){const v=renderSVG({kind,progress,change:'roesten',item:'oogdouche'});safe(v);uniq(v);}
}
console.log('12 materialen, 8 veiligheidstekeningen, 6 instrumenten × 7 waarden, werkbank/Teclu/hit targets en bron/output gecontroleerd.');

