'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
let seed=0x20261019;const math=Object.create(Math);math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const c={window:{},localStorage:{getItem:()=>null},Math:math};vm.createContext(c);
for(const name of ['lib.js','graph.js','gen.js','pg.js','pl.js']){let s=fs.readFileSync(path.join(root,name),'utf8');if(name==='pg.js'||name==='pl.js')s=s.split('initPage(')[0];vm.runInContext(s,c)}
const bounds={x0:-5,x1:5,y0:-10,y1:10};
for(const p of [null,[],[null,null],[[0,0],[0,1]],[[0,NaN],[2,2]],[[0,0],[Infinity,2]],[[0,0],[6,0]]])assert.equal(c.checkDrawnLine(bounds,1,0,p).ok,false);
for(const a of [-20,-2,-.5,0,.5,2,20]){
 const x=Math.min(3,9/(Math.abs(a)||1)),points=[[-x,-x*a],[x,x*a]];
 assert(c.checkDrawnLine(bounds,a,0,points).ok);
 assert(c.checkDrawnLine(bounds,a,0,[...points].reverse()).ok);
 assert(!c.checkDrawnLine(bounds,a,0,[[-3,6],[3,6]]).ok);
}
assert(c.checkDrawnLine(bounds,1,0,[[-3,-2.51],[3,3.49]]).ok);
assert(!c.checkDrawnLine(bounds,1,0,[[-3,-2.49],[3,3.51]]).ok);
const results=[];
for(const name of ['lZelf','gZelf']){
 let count=0;const start=Date.now();
 for(let i=0;i<10000;i++){
  c.LVL=['k','t','h'][i%3];const t=c.G[name](),d=t.drawing;
  for(const s of d.series){
   assert(s.autoPoints.length===2);assert(c.checkDrawnLine(d.gopt,s.a,s.b,s.autoPoints).ok);
   const [p,q]=s.autoPoints;const slope=(q[1]-p[1])/(q[0]-p[0]),offset=p[1]-slope*p[0];assert(Math.abs(slope-s.a)<1e-9);assert(Math.abs(offset-s.b)<1e-9);
   assert(!c.checkDrawnLine(d.gopt,s.a,s.b,[[d.gopt.x0,d.gopt.y0],[d.gopt.x1,d.gopt.y0]]).ok);
   assert(!c.checkDrawnLine(d.gopt,s.a,s.b,[[p[0],p[1]],[p[0],p[1]]]).ok);
  }
  if(t.gp){const p=t.gp,x=(p.b2-p.b1)/(p.a1-p.a2);assert(Math.abs(x-p.tS)<1e-9);assert(Math.abs((p.a1*x+p.b1)-p.yS)<1e-9)}
  count++;
 }
 results.push({generator:name,count,passed:count,failed:0,ms:Date.now()-start});
}
// Echte DOM-bediening voor eigen tabel, uitgestelde beoordeling, herstellen en twee lijnen.
const {JSDOM,VirtualConsole}=require('jsdom');const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
const dom=new JSDOM('<div id="test"></div>',{url:'https://test.invalid/',runScripts:'dangerously',virtualConsole:vc,beforeParse(w){w.matchMedia=()=>({matches:true})}}),w=dom.window,d=w.document;
const script=d.createElement('script');script.textContent=['lib.js','graph.js'].map(n=>fs.readFileSync(path.join(root,n),'utf8')).join('\n');d.body.append(script);let feedback='';w.fb=(type,msg)=>feedback=msg;const box=d.querySelector('#test');let completed=0,failed=0;const state={};
// Een tik net op de onderrand mag door schermafronding niet buiten de grafiek vallen.
const edge=w.Graph(box,{...bounds});let picked;edge.onPick((x,y)=>picked=[x,y],8);const svg=box.querySelector('svg');svg.getBoundingClientRect=()=>({left:0,top:0,width:edge.W,height:edge.H});box.querySelector('.gr-hit').dispatchEvent(new w.MouseEvent('click',{bubbles:true,clientX:edge.X(-4),clientY:edge.Y(-10)+.1}));assert.equal(picked[1],-10);
const table=w.ownTableStep({q:'Test',head:'x',lab:'y',bounds,f:x=>w.add(w.mul(w.Q(-1,2),x),w.Q(3,2)),state,autoXs:[-2,2]});
table.mount(box,()=>completed++,()=>failed++);
function tableFill(x1,y1,x2,y2){for(const [row,x,y] of [[0,x1,y1],[1,x2,y2]])for(const [axis,v] of [['x',x],['y',y]])box.querySelector(`[data-row="${row}"][data-axis="${axis}"]`).value=v;box.querySelector('.own-check').click()}
tableFill('0','1.5','0','1,5');assert.equal(completed,0);assert.equal(failed,1);
tableFill('0','1.5','1','7');assert.equal(completed,0);
tableFill('1/0','1','1','1');assert.match(feedback,/geldig/);
tableFill('-1/2','1,75','1,5','3/4');assert.equal(completed,1);assert.equal(state.rows.length,2);
const series=[{name:'A',a:-.5,b:1.5,cls:'s1',table:state,autoPoints:[[-2,2.5],[2,.5]]},{name:'B',a:1,b:0,cls:'s2',table:{rows:[{x:w.Q(-2),y:w.Q(-2)},{x:w.Q(2),y:w.Q(2)}]},autoPoints:[[-2,-2],[2,2]]}];
const result={},draw=w.drawLineStep({q:'Teken',gopt:{...bounds},series,result});completed=0;draw.mount(box,()=>completed++,()=>failed++);
function add(x,y){box.querySelector('.draw-x').value=x;box.querySelector('.draw-y').value=y;box.querySelector('.draw-add').click()}
function check(){box.querySelector('.draw-check').click()}
assert.equal(box.querySelectorAll('.gl').length,0);add(0,0);add(1,0);assert.equal(completed,0);check();assert.equal(completed,0);assert(box.querySelector('.draw-back').hidden);
box.querySelector('.draw-reset').click();add('-.5','1,75'); // Geen leidende nul is bewust ongeldige getalinvoer.
assert.match(feedback,/geldige/);add('-0.5','1,75');add('1,5','3/4');check();assert.equal(box.querySelector('.draw-back').hidden,false);assert.equal(box.querySelectorAll('.gl').length,0);
add(-2,-2);add(2,2);check();assert.equal(completed,0);box.querySelector('.draw-undo').click();assert.match(box.querySelector('.draw-status').textContent,/1 van 2/);box.querySelector('.draw-undo').click();add(-2,2.5);add(2,.5);check();assert.equal(completed,0);assert(box.querySelector('.draw-back').hidden);
add(-2,-2);add(2,2);check();assert.equal(completed,0);add(-2,-2);add(2,2);check();assert.equal(completed,1);assert.equal(result.lines.length,2);check();assert.equal(completed,1);
// Dicht bij elkaar gekozen tabelpunten moeten ook in omgekeerde volgorde passen.
const close=w.drawLineStep({q:'Dichtbij',gopt:{...bounds},series:[{name:'C',a:1,b:0,cls:'s1',table:{rows:[{x:w.Q(0),y:w.Q(0)},{x:w.Q(1,5),y:w.Q(1,5)}]},autoPoints:[[-2,-2],[2,2]]}]});close.mount(box,()=>{},()=>{});add('.2','.2'); // Ongeldige notatie verandert niets.
add('0.2','0.2');add('-0.2','-0.2');check();assert.equal(box.querySelector('.draw-back').hidden,false,'puntkoppeling mag niet van de plaatsingsvolgorde afhangen');
// Toon een tabel: de volgende stap krijgt bruikbare voorbeeldpunten, voortgangsmotor markeert de som getoond.
assert.match(table.reveal(),/Voorbeeldtabel/);assert.equal(state.rows.length,2);
assert.deepEqual(errors,[]);dom.window.close();
const report={seed:'0x20261019',results,dom:'Eigen tabel, ongeldige/gelijke/negatieve/decimale/breukwaarden; verkeerd punt en lijn; geen automatische lijn; undo/reset; twee lijnen; eenmalige afronding; voorbeeldtabel.',errors};
fs.writeFileSync(path.join(__dirname,'fase2-resultaten.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
