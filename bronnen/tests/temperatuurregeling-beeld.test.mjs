import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
const root=resolve(process.argv[2]||'.'), get=p=>import(pathToFileURL(resolve(root,p)).href), base='site/biologie/ademhaling/';
const {lichaam,tegelSVG}=await get(base+'temperatuur-beeld.js');
const {warmtebalans,temperatuurStap}=await get(base+'temperatuur-model.js');
const orig=readFileSync(resolve(root,base+'temperatuur.js'),'utf8');
const env={omgeving:23,inspanning:0,vocht:50,vet:'gemiddeld',kleding:'zomer'};
const states=['dun','gemiddeld','dik'], clothes=['geen','zomer','winter'];
const truth=(a,p)=>{assert.match(a,p);return a.match(p)[1];};
const count=(a,k)=>a.split(k).length-1;
let total=0;
for(const vet of states)for(const kleding of clothes)for(const vocht of [15,30,50,80,95])for(const kern of [34,35.8,36.98,37,37.18,38,40]){
 const s={...env,vet,kleding,vocht};const b=warmtebalans(kern,s);const svg=lichaam(b,s);
 assert.match(svg,/role="img" aria-label="Temperatuurregeling/);
 assert.doesNotMatch(svg,/(undefined|NaN|Infinity|<image|<script)/);
 assert.match(svg,/data-vetdikte="(?:22|37|58)"/);
 assert.match(svg,/data-huidvatbreedte="[\d.]+"/);
 assert.match(svg,/>Hypothalamus</);assert.match(svg,/>hypofyse</);
 assert.equal(svg.includes('data-zweetdruppel=""'),b.warm>.02);
 assert.equal(svg.includes('Spieren rillen'),b.koud>.02);
 for(const [,id] of svg.matchAll(/url\(#([^)]+)\)/g))assert.ok(svg.includes(`id="${id}"`),id);
 assert.equal(new Set([...svg.matchAll(/id="([^"]+)"/g)].map(z=>z[1])).size,count(svg,' id='));
 assert.ok(Number.isFinite(temperatuurStap(kern,s)));
 total++;
}
const droog=lichaam(warmtebalans(38,{...env,vocht:15}),{...env,vocht:15});
const vochtig=lichaam(warmtebalans(38,{...env,vocht:95}),{...env,vocht:95});
assert.ok(count(droog,'data-verdampingspijl')>count(vochtig,'data-verdampingspijl'));
assert.ok(count(vochtig,'data-zweetdruppel')>=count(droog,'data-zweetdruppel'));
const koud=lichaam(warmtebalans(35,{...env,vet:'dik',kleding:'winter'}),{...env,vet:'dik',kleding:'winter'});
assert.ok(Number(truth(koud,/data-huidvatbreedte="([\d.]+)"/))<Number(truth(droog,/data-huidvatbreedte="([\d.]+)"/)));
assert.ok(Number(truth(koud,/data-vetdikte="([\d.]+)"/))>Number(truth(droog,/data-vetdikte="([\d.]+)"/)));
assert.match(tegelSVG(),/600" height="300/);assert.doesNotMatch(tegelSVG(),/<text/);
assert.equal(count(orig,'<details class="temperatuur-foto">'),3);
for(const f of ['kippenvel.webp','zweetdruppels.webp','thermografie-hand.webp']){
 const st=statSync(resolve(root,base+'temperatuurregeling-beeld/'+f));assert.ok(st.size>800&&st.size<200000,f);
 assert.ok(orig.includes(`src="temperatuurregeling-beeld/${f}"`));
}
assert.ok(statSync(resolve(root,'overdracht/temperatuurregeling-beeldbronnen.md')).size>=1500);
console.log(`${total} SVG-toestanden: vocht, druppels/pijlen, rillen, kleding, vet/vaatdiameter, uniek SVG-id-bereik, 3 lesfoto's en bronnen correct.`);
