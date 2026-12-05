import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../../site/rekenen/keuzes.js', import.meta.url), 'utf8');
const code = source.replace("import {rekenreeks} from './rekenreeks.js';",
 "const rekenreeks = (...args) => globalThis.testRekenreeks(...args);");
const { startKeuzes, _test } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));

class MockVeld {
 value = '';
 disabled = false;
 classList = { add(){}, remove(){} };
 focus(){}
}
class MockContainer {
 #html;
 velden = new Map();
 set innerHTML(html){
  this.#html = html;
  this.velden = new Map([...html.matchAll(/<select id="([^"]+)"/g)].map(([,id])=>[id,new MockVeld()]));
 }
 get innerHTML(){return this.#html;}
 querySelector(selector){return selector === 'select' ? this.velden.values().next().value : this.velden.get(selector.slice(1));}
 querySelectorAll(){return [...this.velden.values()];}
}
function start(soort, route, magTellen = () => true, heeftKaart = () => false){
 const werk = new MockContainer(), feedback = {}, score = {}, pane = {}, checked = new MockVeld(), next = new MockVeld();
 const elementen = new Map([['.kz-werk',werk],['.kz-fb',feedback],['.kz-score',score],['.kz-reeks',pane],
  ['[data-actie="controleer"]',checked],['[data-actie="nieuw"]',next]]);
 let klik;
 const kaart = {
  setAttribute(){}, querySelector(s){return elementen.get(s);},
  addEventListener(_type,handler){klik=handler;}
 };
 const rapport = [];
 globalThis.document = { createElement(){return kaart;} };
 globalThis.testRekenreeks = (element,path) => {
  assert.equal(element,pane);
  assert.equal(path,route);
  return {heeftKaart,async voltooid(...args){rapport.push(args);return {geteld:magTellen(...args)};}};
 };
 const random = Math.random;
 const laatVolgordeStaan = fn => {
  Math.random = () => .99999;
  try {return fn();} finally {Math.random = random;}
 };
 laatVolgordeStaan(()=>startKeuzes({append(el){assert.equal(el,kaart);}},soort,route));
 const doe = act => laatVolgordeStaan(()=>klik({target:{closest(){return {dataset:{actie:act}};}}}));
 return {
  doe, checked, rapport, feedback, score, werk,
  vul(id,v){werk.velden.get('kz-'+id).value=String(v).replace('.',',');},
 };
}
const wacht = async () => { await Promise.resolve(); };
const antwoordAssen = (ui,g) => {
 for(const [a,as] of [['x',g.x],['y',g.y]]) for(const [i,letter] of ['g','e','s'].entries())ui.vul(a+letter,as[i]);
};

test('incomplete and repeated checks do not count; a full wrong first try counts once as false after correction', async()=>{
 const ui = start('grootheid','meten');
 ui.vul('g','massa');
 ui.doe('controleer');
 assert.equal(ui.rapport.length,0);
 assert.match(ui.feedback.innerHTML,/Vul eerst alle keuzes in/);
 ui.vul('g','inhoud'); ui.vul('e','L'); ui.doe('controleer'); await wacht(); ui.doe('controleer');
 assert.deepEqual(ui.rapport,[['rk.m.001',true,'grootheid-1']]);
 assert.equal(ui.checked.disabled,true);
 ui.doe('nieuw'); ui.vul('g','massa');ui.vul('e','kg');ui.doe('controleer');
 assert.equal(ui.rapport.length,1);
 ui.vul('e','g');ui.doe('controleer'); await wacht(); ui.doe('controleer');
 assert.deepEqual(ui.rapport[1],['rk.m.001',false,'grootheid-2']);
 assert.deepEqual(ui.rapport.length,2);
});

test('ten solved graph cards get stable, distinct keys for the axes skill; skipped card does not count', async()=>{
 const ui=start('assen','grafieken');
 ui.doe('nieuw');
 for(const g of _test.GRAFIEKEN.slice(1,11)){
  antwoordAssen(ui,g);ui.doe('controleer'); await wacht(); ui.doe('nieuw');
 }
 assert.equal(ui.rapport.length,10);
 assert.deepEqual(ui.rapport.map(([,correct,id])=>[correct,id]),Array.from({length:10},(_,i)=>[true,'assen-'+(i+2)]));
 assert.ok(ui.rapport.every(([skill])=>skill==='rk.b.005'));
});

test('leaving and revisiting a card does not erase the first substantive mistake', async()=>{
 const ui=start('grootheid','meten');
 ui.vul('g','massa');ui.vul('e','kg');ui.doe('controleer');
 for(let i=0;i<_test.SITUATIES.length;i++)ui.doe('nieuw');
 ui.vul('g','inhoud');ui.vul('e','L');ui.doe('controleer'); await wacht();
 assert.deepEqual(ui.rapport,[['rk.m.001',false,'grootheid-1']]);
});

test('a card already credited by the stored series does not increase local counted totals', async()=>{
 const ui=start('grootheid','meten',()=>false);
 ui.vul('g','inhoud');ui.vul('e','L');ui.doe('controleer'); await wacht();
 assert.equal(ui.rapport.length,1);
 assert.equal(ui.score.textContent,undefined);
});

test('all graph variants have distinct stories, plotted data, viable scales and known units',()=>{
 const {GRAFIEKEN, GROOTHEID_VAN}=_test;
 assert.ok(GRAFIEKEN.length>=12);
 assert.equal(new Set(GRAFIEKEN.map(g=>g.titel)).size,GRAFIEKEN.length);
 assert.equal(new Set(GRAFIEKEN.map(g=>JSON.stringify(g.punten))).size,GRAFIEKEN.length);
 for(const graph of GRAFIEKEN){
  for(const [[g,unit,step],range] of [[graph.x,graph.xmax],[graph.y,graph.ymax]]){
   assert.equal(GROOTHEID_VAN[unit],g,graph.titel);
   assert.ok(range/step>=4 && range/step<=10 && Number.isInteger(range/step),graph.titel);
  }
  assert.ok(graph.punten.every(([x,y],i)=>x>=0&&x<=graph.xmax&&y>=0&&y<=graph.ymax&&(!i||x>graph.punten[i-1][0])),graph.titel);
 }
});

test('resuming a series skips cards that already got credit before reload', async()=>{
 const ui=start('grootheid','meten',undefined,id=>id==='grootheid-1');
 assert.match(ui.werk.innerHTML,/Hoe zwaar is een appel/);
 ui.vul('g','massa');ui.vul('e','g');ui.doe('controleer'); await wacht();
 assert.deepEqual(ui.rapport,[['rk.m.001',true,'grootheid-2']]);
});
