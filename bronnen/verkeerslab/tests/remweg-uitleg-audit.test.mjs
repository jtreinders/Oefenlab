import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../../../site/natuurkunde/verkeerslab-app.js',import.meta.url),'utf8');
const model=new Function(src.slice(src.indexOf('const physics = {'),src.indexOf('/* pxm:'))+'\nreturn physics')();
test('remweg en stopafstand volgen de grafiek bij verschillende reactietijden',()=>{
 for(const r of [0,.1,1,2]){const s=model.summary(10,5,r);assert.equal(s.reaction,10*r);assert.equal(s.braking,10);assert.equal(s.total,10*r+10);assert.equal(s.duration,r+2);assert.equal(model.at(10,5,r,r).v,10);assert.equal(model.at(10,5,r,s.duration).x,s.total);assert.equal(model.at(10,5,r,s.duration).v,0);assert.equal(model.timeAt(10,5,r,s.total),s.duration);}
});
test('daadwerkelijke uitleg-render houdt hetzelfde schaalvoorbeeld bij stap 3, op beide niveaus',()=>{
 const s=src.slice(src.indexOf('const STOPGRAFIEK ='),src.indexOf("document.addEventListener('keydown', e => { if (TAB !== 'uitleg'"));
 for(const VWO of [false,true]){const n=new Map(),$=k=>{if(!n.has(k))n.set(k,{innerHTML:'',querySelectorAll:()=>[]});return n.get(k)};const f=new Function('$','VWO','UitlegHulp','HULP',s+'\nreturn {count:WL().length,render:i=>{W=i;renderUitleg();return $("dyn").innerHTML},steps:WL()};')($,VWO,{html:()=>'',koppel(){}},{});assert.equal(f.count,VWO?11:9);for(let i=0;i<f.count;i++){const html=f.render(i);if(i===2){assert.match(html,/36 km\/h = 10 m\/s/);assert.match(html,/Stopafstand = 10 \+ 10 = 20 m/);assert.match(html,/Punt B = begin remmen, na 1 s/);assert.match(html,/stopafstand wordt 30 m/);assert.match(html,/M138 48L326 160H138Z/);assert.match(String(f.steps[i].doe),/uitlegRit\(36, 1, 5\)/);}else assert.doesNotMatch(html,/stopgrafiekTitel/);}}
});
