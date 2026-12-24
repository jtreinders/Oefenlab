import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';
const path = name => new URL('../../site/biologie/cellen/'+name,import.meta.url);
const app=readFileSync(path('cellen-app.js'),'utf8'),uitleg=readFileSync(path('cellen-uitleg.js'),'utf8'),tekening=readFileSync(path('cellen-tekeningen.js'),'utf8');
const ctx=createContext({window:{}});
const extract=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b));
runInContext(uitleg,ctx);
runInContext(extract('function esc(','function hoofd(')+extract('var FOTO =','function schaal(')+extract('function toonFig(','function mLegenda('),ctx);
runInContext(tekening,ctx);
ctx.CT=ctx.window.CT;
test('originele foto blijft plus een precies begrensde uitsnede, uitsluitend bij de twee gekozen uitlegstappen',()=>{
 const steps=ctx.window.UITLEG.flatMap(o=>o.stappen);
 assert.equal(steps.filter(s=>s.opt?.detail).length,2);
 for(const step of steps.filter(s=>s.fig==='foto')){
   const doos={innerHTML:''};ctx.toonFig(doos,step.fig,step.opt);
   assert.match(doos.innerHTML,/class="foto"/);
   if(step.opt.detail){
    assert.match(doos.innerHTML,/<svg viewBox="[\d ]+" role="img" aria-label="[^"]+"/);
    assert.ok(doos.innerHTML.includes('<image href="beelden/'+step.opt.src+'.webp"'));
    assert.ok(existsSync(path('beelden/'+step.opt.src+'.webp')));
    assert.match(doos.innerHTML,/Volledig beeld vergroten/);assert.match(doos.innerHTML,/commons\.wikimedia\.org/);
   } else assert.doesNotMatch(doos.innerHTML,/class="foto-detail/);
 }
 assert.match(steps.find(s=>s.titel==='Chromosomen').tekst,/23 paren/);
});
test('dekweefseldetail toont vijf aaneengesloten cellen, vijf kernen en onderliggende steunlaag, alleen in juiste vergrotingsstap',()=>{
 const {CT}=ctx.window;
 for (const [soort,aantal] of [['mens',5],['plant',4]])for(let n=0;n<aantal;n++){
  const h=CT.inzoom(soort,n,{});
  if(soort==='mens'&&n===3){
   assert.match(h,/model van dekweefsel/i);assert.match(h,/zoom-maagslijmvlies.webp/);assert.match(h,/zoom-maagweefsel.webp/);
   const detail=h.slice(h.indexOf('epitheel-detail'));
   assert.equal((detail.match(/<ellipse /g)||[]).length,5);
   assert.equal((detail.match(/width="48" height="100" rx="4" fill="#f[37]/g)||[]).length,5);
   assert.match(detail,/y="137" width="240" height="7"/);
   assert.match(detail,/Dunne steunlaag/);
  }else assert.doesNotMatch(h,/epitheel-detail/);
 }
});
