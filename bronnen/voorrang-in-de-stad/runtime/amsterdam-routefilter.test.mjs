import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Net } from '../../../site/voorrang-in-de-stad/verkeer.js';
import { readFileSync } from 'node:fs';
function data(){
 const wegen=[],knopen=[[0,0,'gelijk',true,[]],[50,0,'gelijk',true,[]],[100,0,'gelijk',true,[]],[50,50,'gelijk',true,[]],[150,0,'gelijk',true,[]]];
 for(const [a,b] of [[0,1],[1,2],[1,3],[3,2],[2,4],[4,0]]){const i=wegen.length;wegen.push({a,b,p:[...knopen[a].slice(0,2).map(x=>10*x),...knopen[b].slice(0,2).map(x=>10*x)],n:'Testweg',t:'RB',au:1,fi:1,w:6,z:[],h:[0,0],sn:50,f:6});knopen[a][4].push([i,0,2,0,0]);knopen[b][4].push([i,1,2,0,0]);}
 return {wegen,knopen,o:[121500,487000]};
}
test('Onbekende Amsterdamse kaart biedt geen geplande autoroute, blijft wel toegankelijk voor fiets/OV/vrije rit',()=>{const a=new Net(data(),'amsterdam'),g=new Net(data(),'groningen');assert.equal(a.middenwegBronOnzeker,true);assert.equal(a.middenwegPlanVersie,1);assert.equal(a.planToegestaan('auto',[0]),false);assert.equal(a.maakRoute('auto',()=>.5,[50,0,150],100),null);assert.equal(a.eigen('auto',[{w:0,s:10},{w:4,s:10}]).q,undefined);for(const s of ['fiets','bus','lijnbus','geledebus','sloep'])assert.equal(a.planFilter(s),null);assert.equal(a.mag(a.wegen[1],0,'auto'),g.mag(g.wegen[1],0,'auto'));assert.deepEqual(a.route('auto',0,8),g.route('auto',0,8));assert.equal(a.snelheidOnzeker({i:7824}),false);assert.equal(a.snelheidOnzeker({i:9554}),false);});
test('Water en andere steden erven geen Middenwegfilter',()=>{assert.equal(new Net(data(),'groningen').planFilter('auto'),null);const d=data();d.water=true;assert.equal(new Net(d,'amsterdam').planFilter('auto'),null);});
test('HTML en app gebruiken dezelfde versie en weigeren oude Amsterdamse verkeersmodule',()=>{const html=readFileSync(new URL('../../../site/voorrang-in-de-stad/index.html',import.meta.url),'utf8'),app=readFileSync(new URL('../../../site/voorrang-in-de-stad/app.js',import.meta.url),'utf8');assert.match(html,/app\.js\?[^"\n]*middenweg=1/);assert.match(app,/verkeer\.js\?[^'\n]*middenweg=1/);assert.match(app,/id === 'amsterdam' && net\.middenwegPlanVersie !== 1/);assert.match(app,/Geen passende autoroute gevonden/);});
