import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../../site/maatschappijleer/nieuws/index.html',import.meta.url),'utf8');
test('zeven uitlegstappen, zelfcheck over afzender en oude foto zonder score',()=>{
const code=src.slice(src.indexOf('const WALK=['),src.indexOf("document.addEventListener('keydown',e=>{if(TAB!=='uitleg'",src.indexOf('const WALK=[')));const map=new Map(),$=s=>{if(!map.has(s))map.set(s,{});return map.get(s)};
const run=new Function('UitlegHulp','HULP','$','esc','STANDAARD','stopAlles','simuleer','NET','B','toonStap','teken','caption','document','RUN','STAP',code+'\nreturn {n:WALK.length,render:i=>{WI=i;renderUitleg();return $("#left").innerHTML}}')({html:()=>'',koppel(){}},{},$,String,{},()=>{},()=>({rondes:[{}]}),{},()=>({titel:'voorbeeld'}),()=>{},()=>{},()=>{},{querySelectorAll:()=>[]},null,0);assert.equal(run.n,7);for(let i=0;i<7;i++){const h=run.render(i);if(i===0){assert.match(h,/zonder extra bewijs weet je niet/);assert.match(h,/per ongeluk/);}else if(i===4)assert.match(h,/oorspronkelijke foto, publicatiedatum/);else assert.doesNotMatch(h,/Zelfcheck:/);}
});
