// Audit #1978: didactische vergelijking. Test de werkelijke inline renderer
// in een kleine DOM-stub; dit is geen browser- of layouttest.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as K from '../../site/natuurkunde/drijvenlab/kern.js';

const html=readFileSync(new URL('../../site/natuurkunde/drijvenlab/index.html',import.meta.url),'utf8');
const code=html.match(/<script type="module">([\s\S]+?)<\/script>/)[1]
  .replace("import * as K from './kern.js';",'')
  .replace(/import [^\n]*niveau\.js';\n/g,'')
  .replace(/import [^\n]*(?:uitleghulp|oefensteun)\.js';\n/g,'')   // hulpknoppen: hieronder een lege vervanger
  .replace(/\/\* ---------- start ---------- \*\/[\s\S]+$/,'return { zetBeeld, renderUitleg, svg, setNiveau:n=>{NIV=n;WS=1;}, setStap:n=>{WS=n;} };');
function app(niveau){
  const nodes=new Map();
  let choices=[];
  const node=()=>({innerHTML:'',attrs:{},dataset:{},setAttribute(k,v){this.attrs[k]=v;},addEventListener(){},classList:{toggle(){}}});
  const get=id=>{
    if(!nodes.has(id))nodes.set(id,node());
    return nodes.get(id);
  };
  Object.defineProperty(get('#left'),'innerHTML',{set(v){this.html=v;choices=Array.from(v.matchAll(/data-vergelijk="([^"]+)" aria-pressed="([^"]+)"/g),m=>({...node(),dataset:{vergelijk:m[1]},attrs:{'aria-pressed':m[2]}}));},get(){return this.html;}});
  get('#left').querySelectorAll=s=>s==='[data-vergelijk]'?choices:[];
  const document={querySelector:get,querySelectorAll:()=>[],addEventListener(){}};
  const api=new Function('Niveau','UitlegHulp','HULP','K','document','localStorage','matchMedia','Image','requestAnimationFrame','location',code)(
    {start:l=>l[0].id,bewaar(){},regel(){},label:()=>''},{html:()=>'',koppel(){},hervat:()=>null},{},K,document,{getItem:()=>null,setItem(){}},()=>({matches:false}),class{},()=>{}, {search:''});
  api.setNiveau(niveau);api.renderUitleg();
  return {...api,choices:()=>choices,nodes};
}
function force(svg,type){
  const group=svg.match(new RegExp('<g data-kracht="'+type+'">([\\s\\S]*?)</g>'))[1];
  const [,y]=group.match(/<line x1="[^"]+" y1="([^"]+)"/);
  const [,tip]=group.match(/<path d="M[^L]+L[^ ]+ ([^L]+)L/);
  return Number(tip)-Number(y);
}
function blockGeometry(svg){
  const tag=svg.match(/<rect [^>]+data-blok="kaars"[^>]*>/)[0];
  const attrs=Object.fromEntries(Array.from(tag.matchAll(/([\w-]+)="([^"]+)"/g),m=>[m[1],m[2]]));
  return {top:+attrs.y,bottom:+attrs.y+ +attrs.height,width:+attrs.width,height:+attrs.height};
}
test('hetzelfde blok, dichtheden en onderdompeling bepalen de drie krachtsituaties',()=>{
  const d=K.vergelijkDrijven('drijven'),z=K.vergelijkDrijven('zweven'),s=K.vergelijkDrijven('zinken');
  assert.equal(d.uit,'drijft');assert.equal(z.uit,'zweeft');assert.equal(s.uit,'zinkt');
  assert.equal(d.Fz,z.Fz);assert.equal(z.Fz,s.Fz);
  assert.ok(d.onder>0&&d.onder<1);
  assert.equal(z.onder,1);assert.equal(s.onder,1);
  assert.ok(Math.abs(d.Fopw-d.Fz)<1e-10);assert.equal(z.Fopw,z.Fz);
  assert.ok(s.Fz>s.Fopw);
});
for(const nv of ['bb','kb','gt','hv'])test(nv+': uitlegknoppen sturen werkelijk beeld, krachtpijlschaal en terugkoppeling',()=>{
  const a=app(nv);
  assert.deepEqual(a.choices().map(x=>x.dataset.vergelijk),['drijven','zweven','zinken']);
  assert.equal(a.svg.attrs.viewBox,'125 0 390 360');
  const maten=[];
  for(const [i,t] of ['drijven','zweven','zinken'].entries()){
    a.choices()[i].onclick();
    const svg=a.svg.innerHTML,b=blockGeometry(svg);
    const z=force(svg,'z'),op=force(svg,'opw');
    assert.equal(a.choices()[i].attrs['aria-pressed'],'true');
    assert.ok(a.choices().filter(x=>x.attrs['aria-pressed']==='true').length===1);
    assert.ok(z>0&&op<0); // SVG y-as: beneden positief, boven negatief
    assert.ok(Math.abs(z-68)<0.2); // vaste schaal bij dezelfde zwaartekracht
    assert.ok(i<2?Math.abs(z+op)<.3:z>Math.abs(op));
    assert.ok(!svg.includes('data-kracht="n"')); // onderweg of vrij zwevend/drijvend, nooit bodemsteun
    assert.ok(i===0?b.top<120&&b.bottom>120:b.top>120&&b.bottom<320);
    maten.push([b.width,b.height]);
    assert.match(a.nodes.get('#vergelijk-uit').innerHTML,new RegExp(['drijft','zweeft','zinkt'][i]));
    assert.match(a.svg.attrs['aria-label'],i===2?/nog boven de bodem/:/even groot/);
  }
  assert.deepEqual(maten,[[90,70],[90,70],[90,70]]);
  a.setStap(2);a.renderUitleg();
  assert.equal(a.svg.attrs.viewBox,'0 0 640 360');
  assert.equal(a.choices().length,0);
  // Gewoon zinkend blok in rust op de bodem heeft nog steeds een normaalkracht.
  a.zetBeeld({scene:'bak',voorwerp:'ijzer',krachten:true,klaar:true});
  assert.match(a.svg.innerHTML,/data-kracht="n"/);
});
