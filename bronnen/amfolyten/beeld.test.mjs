import test from 'node:test';import assert from 'node:assert/strict';
import {teken,beschrijf} from './beeld.mjs';import {STRUCTUREN} from './structuren.mjs';
import {STELSELS,AMFOLYTEN,reactie,amfolyt} from './stelsels.mjs';
import {STAPPEN,maakVraag,WEL,NIET} from './leerpad.mjs';import {SETS,migreer} from './opgaven.mjs';import {uitlegStappen} from './uitleg.mjs';
const goed=b=>{const s=teken(b),t=beschrijf(b);assert.ok(s.length>50&&t.length>5);assert.doesNotMatch(s+t,/NaN|undefined|null|Infinity/,JSON.stringify(b))};
const tel=(svg,el)=>(svg.match(new RegExp(`>${el}</text>`,'g'))||[]).length;
const atomen=(f,el)=>{const m=f.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).match(new RegExp(el+'(?![a-z])(\\d*)'));return m?Number(m[1]||1):0};
test('elke reactie tekent in elk stadium',()=>{for(const a of AMFOLYTEN)for(const rol of ['zuur','base'])for(const t of [0,.1,.14,.3,.5,.72,.9,1])goed({type:'reactie',id:a.id,rol,t})});
test('het beeld heeft evenveel H als de formule (H aan C niet getekend) en verliest er geen',()=>{
 const vastH={glycine:2,citraat:1};
 for(const a of AMFOLYTEN)for(const rol of ['zuur','base']){
  const n=t=>tel(teken({type:'reactie',id:a.id,rol,t}),'H'),s=STRUCTUREN[a.stelsel],protonen=s.protonen.length-a.vorm;
  assert.equal(n(0),protonen+(vastH[a.stelsel]||0)+2,a.id);for(const t of [.2,.4,.6,.8,1])assert.equal(n(t),n(0),`${a.id} ${rol} ${t}`);
  assert.equal(STELSELS[a.stelsel].pKas.length,s.protonen.length)}
 for(const id of ['hco3','h2po4','hpo4','hso3','hc2o4','hso4']){const a=amfolyt(id),svg=teken({type:'reactie',id,rol:'zuur',t:0});assert.equal(tel(svg,'O'),atomen(a.formule,'O')+1,id);assert.equal(tel(svg,'H'),atomen(a.formule,'H')+2,id)}
});
test('minnetjes in het beeld kloppen met de lading',()=>{for(const a of AMFOLYTEN){const svg=teken({type:'reactie',id:a.id,rol:'zuur',t:0});assert.equal(tel(svg,'−')-tel(svg,'\\+')+1+STELSELS[a.stelsel].ladingen[a.vorm],0,a.id)}});
test('beelden bij vragen, opgaven en uitleg tekenen allemaal',()=>{
 for(const s of STAPPEN)for(let i=1;i<=400;i++){const q=maakVraag(s.id,i);goed(q.beeld);goed(q.na)}
 for(const s of SETS)for(const o of s.opgaven)goed(o.beeld);for(const a of AMFOLYTEN)for(const u of uitlegStappen(a.id))goed(u.beeld)});
test('het beeld vóór het antwoord verklapt niets',()=>{for(const s of STAPPEN)for(let i=1;i<=400;i++){const q=maakVraag(s.id,i),b=q.beeld;
 assert.ok(!['k','reactie'].includes(b.type));if(b.type==='diagram')assert.equal(b.lijnen,false);
 if(q.soort==='keuze'&&['schema','leeg'].includes(b.type))assert.ok(!teken(b).includes(`>${q.opties[q.goed]}<`),q.vraag)}
 for(const s of SETS)for(const o of s.opgaven)if(o.beeld.type==='diagram')assert.equal(o.beeld.lijnen,false)});
test('voorstappen hebben één goed antwoord en unieke opties',()=>{let n=0;for(const s of STAPPEN)for(let i=1;i<=400;i++){const v=maakVraag(s.id,i).voorstap;if(!v)continue;n++;assert.equal(new Set(v.opties).size,v.opties.length);assert.ok(v.opties[v.goed]&&v.hint)}assert.ok(n>500)});
test('amfolyten en niet-amfolyten overlappen niet en passen bij de stelsels',()=>{assert.ok(Object.keys(WEL).every(f=>!(f in NIET)));for(const a of AMFOLYTEN)if(WEL[a.formule])assert.deepEqual(WEL[a.formule],[reactie(a.id,'base').product,reactie(a.id,'zuur').product])});
test('uitleg: zeven stappen per amfolyt, zonder dubbel minteken',()=>{for(const a of AMFOLYTEN){const u=uitlegStappen(a.id);assert.equal(u.length,7);assert.doesNotMatch(JSON.stringify(u),/−−|NaN|undefined/)}});
test('opgaven: oude voortgang gaat mee, ids zijn uniek',()=>{const ids=SETS.flatMap(s=>s.opgaven.map(o=>o.id));assert.equal(new Set(ids).size,ids.length);
 const oud={rekenen:{nummer:2},contexten:{q:1},casussen:{ci:9}};assert.deepEqual(migreer(n=>oud[n]||{}).klaar,{r0:true,r1:true,f0:true,c0:true,c1:true,c2:true});assert.deepEqual(migreer(()=>({})).klaar,{})});
