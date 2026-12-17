// Draait bij elke build: leerstof, vragen en tekeningen van Starten met NaSk (zonder browser).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as K from '../src/kern.js';
import * as B from '../src/beeld.js';
const site=new URL('../../../site/',import.meta.url);
// foto's bestaan en zijn goedgekeurd
const cat=new Map(JSON.parse(fs.readFileSync(new URL('img/catalogus/afbeeldingen.json',site))).map(a=>[a.id,a]));
for(const f of [...K.FOTOS,K.MATFOTO]){assert.equal(cat.get(f.foto)?.status,'goedgekeurd',f.foto);assert(cat.get(f.foto).gebruikt_in.includes('nask-startlab'),f.foto);}
for(const f of K.FOTOS){assert(f.vragen.length>=2);assert.equal(new Set(f.vragen.map(v=>v[0])).size,f.vragen.length,f.id);}
for(const [v] of K.VAKKEN)assert(K.FOTOS.filter(f=>f.vragen.some(q=>q[0]===v)).length>=5,v);
// materialen: verwachte keuzes, los van de eigenschappentabel opgeschreven
assert.deepEqual(Object.fromEntries(K.ONDERDEEL.map(d=>[d.id,K.passend(d.id)])),{bodem:['aluminium','koper','staal'],handvat:['hout','kunststof'],kern:['aluminium','koper'],mantel:['kunststof'],ruit:['glas','kunststof']});
for(const d of K.ONDERDEEL)for(const m of K.MATERIALEN)assert.equal(!!K.watGaatMis(d.id,m.id),!K.past(d.id,m.id));
assert.deepEqual(K.VERANDERINGEN.filter(v=>v.nieuw).map(v=>v.id),['verbranden','roesten','bruisen']);
// vragen en rondes
for(let n=0;n<100;n++)for(const q of K.vragenVoor('mix')){assert(q.kort&&q.tag&&q.groot,q.id);assert(!/undefined|NaN/.test(JSON.stringify(q)),q.id);for(const s of q.stappen){assert(s.hint&&s.waarom&&s.tip,q.id);assert.equal(s.opties.filter(o=>K.klopt(s,o.v)).length,1,q.id);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,q.id);}}
for(const id of [...K.ONDERDELEN.map(o=>o.id),'mix'])for(let n=0;n<200;n++){const r=K.maakRonde(id);assert.equal(r.length,6);assert.equal(new Set(r.map(q=>q.soort)).size,6,id);if(id==='mix')assert.equal(new Set(r.map(q=>q.ond)).size,3);if(id==='verandering')assert(r.some(q=>q.label==='nieuw')&&r.some(q=>q.label==='zelfde'));}
// tekeningen: geen lege waarden; het deeltjesmodel verliest of maakt nooit deeltjes
const alles=[B.vakken(),B.woorden()];
for(const d of K.ONDERDEEL)for(const m of [undefined,...K.MATERIALEN.map(x=>x.id)])alles.push(B.product(d.id,m));
for(const v of K.VERANDERINGEN){const tel=p=>{const s=B.veranderbeeld(v.id,p);alles.push(s);const m=s.slice(s.indexOf('<g clip-path'),s.indexOf('</g>',s.indexOf('<g clip-path')));return [...m.matchAll(/fill="(#[0-9a-f]{6})"/g)].map(x=>x[1]).sort().join();};const a=tel(0);assert(a.length>20,v.id);for(const p of [.2,.5,.8,1])assert.equal(tel(p),a,v.id);}
for(const s of alles){assert(!/undefined|NaN|Infinity/.test(s));for(const [,u] of s.matchAll(/url\(#([^)]+)\)/g))assert(s.includes(`id="${u}"`),u);}
// uitleg en route
for(const o of K.ONDERDELEN)assert(K.UITLEG[o.id].length>=4);
for(const r of K.ROUTE){assert(fs.existsSync(new URL('natuurkunde/nask-startlab/'+r.pad,site)),r.pad);const app=fs.readFileSync(new URL('natuurkunde/nask-startlab/'+r.pad,site),'utf8').match(/const APP='([^']+)'/)[1];assert.equal(r.opslag,app+'-voortgang');}
assert(fs.existsSync(new URL('toetslab/banken/nask-start.vragen.js',site)));
console.log('PASS Starten met NaSk: leerstof, vragen, rondes, tekeningen, foto’s en route.');
