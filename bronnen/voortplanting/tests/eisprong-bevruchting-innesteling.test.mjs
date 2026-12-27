import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const lees = n => readFileSync(new URL('../../../site/biologie/voortplanting/' + n, import.meta.url), 'utf8');
const ctx={window:{}};
runInNewContext(lees('vp-tekeningen.js'),ctx);
runInNewContext(lees('vp-uitleg.js'),ctx);
const {VP,UITLEG}=ctx.window;

test('vergelijkende uitsnede gebruikt bestaande anatomie, drie verschillende genummerde plekken',()=>{
  const svg=VP.fig.begrippenBevruchting().svg;
  assert.match(svg,/role="img" aria-label="Uitsnede.*1: eisprong.*2: bevruchting.*3: innesteling/);
  const punten=[...svg.matchAll(/data-stap="(\d)">.*?<circle cx="(\d+)" cy="(\d+)"/g)].map(m=>m.slice(1).map(Number));
  assert.deepEqual(punten,[[1,205,177],[2,235,99],[3,366,156]]);
  assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
  const standaard=VP.fig.vrouw({dik:.95}).svg;
  const contour=s=>s.match(/<g class="vp-p-baarmoeder"><path d="([^"]+)"/)[1];
  assert.equal(contour(svg),contour(standaard));
  const einde=UITLEG.find(o=>o.id==='bevruchting').stappen.at(-1);
  assert.equal(einde.fig,'begrippenBevruchting');
  assert.match(einde.tekst,/meestal in het brede deel van de eileider/);
  assert.match(einde.tekst,/dagen later begint/);
  assert.match(einde.tekst,/niet altijd tot bevruchting/);
  assert.match(einde.tekst,/niet altijd innesteling/);
  assert.match(einde.tekst,/<details class="vraagje">/);
});

test('werkelijke uitleg-render opent het eindbeeld en keert via Volgende naar de cyclus',()=>{
  const map=new Map();
  function node(s){
    if(!map.has(s)) map.set(s,{innerHTML:'',textContent:'',disabled:false,focus(){},handlers:{},addEventListener(k,f){this.handlers[k]=f;}});
    return map.get(s);
  }
  const bron=lees('vp-app.js');
  const helpers=bron.slice(bron.indexOf('/* een tekening in een doos zetten'),bron.indexOf('/* ================= VRIJ PROBEREN'));
  const api=new Function('$','$$','U','F','VP','lees','bewaar','esc','opTab','wegTab','BRON_ANA','BRON_UIT','UitlegHulp','window',
    helpers+'\nreturn {tekenStap, kies:(o,s)=>{uOnd=o;uStap=s;tekenStap();}};')(
    node,()=>[],UITLEG,VP.fig,VP,(_,v)=>v,()=>{},s=>s,{}, {},'','',{html:()=>'',koppel(){}},{});
  const i=UITLEG.findIndex(o=>o.id==='bevruchting');
  api.kies(i,UITLEG[i].stappen.length-1);
  assert.match(node('#u-fig').innerHTML,/data-stap="3"/);
  assert.match(node('#u-stapnr').innerHTML,/Stap 11 van 11/);
  assert.match(node('#u-volgende').textContent,/Volgende onderwerp/);
  // Replace only animation start for the next topic; its real SVG remains produced.
  const origineel=VP.fig[UITLEG[i+1].stappen[0].fig];
  const naam=UITLEG[i+1].stappen[0].fig;
  try {
    VP.fig[naam]=(...args)=>{const f=origineel(...args);return {...f,start:null};};
    node('#u-volgende').handlers.click();
    assert.equal(node('#u-titel').textContent,UITLEG[i+1].stappen[0].titel);
  } finally { VP.fig[naam]=origineel; }
});
