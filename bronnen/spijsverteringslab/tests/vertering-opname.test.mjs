import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lees = n => readFileSync(new URL('../src/' + n, import.meta.url), 'utf8');
const zonderTags = s => s.replace(/^<script>\s*|\s*<\/script>\s*$/g, '');
function element(tag='div', attrs={}) {
  return { tag, attrs, children: [], style: {}, innerHTML: '', classList: { toggle(){}, contains(){return true;} },
    appendChild(e){this.children.push(e);}, setAttribute(k,v){this.attrs[k]=String(v);},
    getAttribute(k){return this.attrs[k]??'';}, toggleAttribute(){},
    querySelectorAll(){return [];}, getBBox(){return {x:0,y:0,width:20,height:30};}
  };
}
const E = (tag,a,p) => {const e=element(tag,{...a}); p?.appendChild(e); return e;};
const T = (p,x,y,s,o={})=>E('text',{x,y,text:s,...o},p);

test('werkelijke SVS-uitleg: acht stappen, samenvatting onderscheidt verteren en opname', () => {
  const nodes = new Map(), dots=Array.from({length:8},(_,i)=>Object.assign(element('button'),{dataset:{i}}));
  const $ = s=>{if(!nodes.has(s)) nodes.set(s,element());return nodes.get(s);};
  $('#svsCard').querySelectorAll=()=>dots;
  const $$ = s=>s.includes('svs-dots')?dots:[];
  const window={}, onTab=[], document={createElementNS:(_,tag)=>element(tag)};
  const CH=Object.fromEntries(['mech','chem','tr','help','opn','uit'].map(k=>[k,[k,k]]));
  const DET=Object.fromEntries(['mond','slokdarm','maag','twaalf','dunne','dikke','endel'].map(k=>[k,()=>()=>{}]));
  const makeClock=()=>({on:true,t:0,step:()=>0}),makePP=()=>({set(){}});
  new Function('window','$','$$','document','NS','E','BASE','CH','DET','makeClock','makePP','RM','LAB','tx','onTab','requestAnimationFrame','cancelAnimationFrame',zonderTags(lees('d_svs.js')))(
    window,$,$$,document,'svg',E,[0,0,705,1000],CH,DET,makeClock,makePP,false,[],x=>x,onTab,()=>1,()=>{});
  window.SVS.mount();
  for(let i=0;i<8;i++){
    assert.equal($('#svsCount').textContent,`Stap ${i+1} van 8`);
    if(i===4) assert.match($('#svsBody').innerHTML,/veel vetproducten gaan eerst via de lymfe/i);
    if(i<7) assert.doesNotMatch($('#svsBody').innerHTML,/Zelfcheck/);
    if(i<7) $('#svsNext').onclick();
  }
  const eind=$('#svsBody').innerHTML;
  assert.match(eind,/1 Verteren \(enzymen\)/);
  assert.match(eind,/2 Opnemen/);
  assert.match(eind,/Darmwand/);
  assert.match(eind,/water, mineralen en vitaminen hoeven niet eerst te worden verteerd/i);
  assert.match(eind,/<details><summary>Zelfcheck:/);
  assert.match(eind,/Pas als glucose de darmwand passeert/i);
  assert.equal($('#svsNext').disabled,true);
  $('#svsPrev').onclick();
  assert.equal($('#svsCount').textContent,'Stap 7 van 8');
  dots[7].onclick();
  assert.equal($('#svsBody').innerHTML,eind);
});

test('werkelijk 2D-dunnedarmmodel: bloed en lymfe gescheiden, animatie blijft bewegen',()=>{
  const svg=element('svg');
  const DET=new Function('E','T','en',lees('d_det.js')+'\nreturn DET;')(E,T,x=>x);
  const tick=DET.dunne(svg);
  const walk=e=>[e,...e.children.flatMap(walk)];
  const label=()=>walk(svg).filter(e=>e.tag==='text').map(e=>e.attrs.text);
  assert.ok(label().includes('glucose'));
  assert.ok(label().includes('aminozuren'));
  assert.ok(label().includes('rood: bloedvat'));
  assert.ok(label().includes('geel: lymfevat (vetproducten)'));
  const routes=walk(svg).filter(e=>e.attrs['data-opname-route']);
  assert.ok(routes.some(e=>e.attrs['data-opname-route']==='lymfe'));
  assert.ok(routes.some(e=>e.attrs['data-opname-route']==='bloed'));
  const arrived=new Set();
  for(let t=0;t<40;t+=.05){tick(t);for(const e of routes){const y=Number(e.attrs.transform?.match(/translate\([^,]+,([^\)]+)\)/)?.[1]);const route=e.attrs['data-opname-route'];if(Math.abs(y-(route==='lymfe'?186:200))<1e-8)arrived.add(e);}}
  assert.equal(arrived.size,routes.length,'elk deeltje bereikt het eigen uitlaatvat');
  tick(0);const pos=walk(svg).map(e=>e.attrs.transform);
  tick(2);assert.notDeepEqual(walk(svg).map(e=>e.attrs.transform),pos);
  const drieD=lees('f_3d.js');
  const deel=drieD.slice(drieD.indexOf(' dunne(){'),drieD.indexOf(' dikke(){'));
  assert.match(deel,/Glucose en aminozuren/);
  assert.match(deel,/kinds\[i%2\]/);
  assert.doesNotMatch(deel,/vetzuren/);
});

test('samenvatting en legenda zijn consistent met bloed en lymfe; maltase verteert alleen maltose',()=>{
 const head=lees('d_head.js'),trip=lees('d_trip.js');
 assert.match(head,/opname = door de darmwand het lichaam in/);
 assert.match(trip,/<b>opgenomen<\/b> via bloed of lymfe/);
 assert.match(trip,/'malt','wand van de dunne darm','dunne darm','maltose','glucose'/);
 assert.match(trip,/peptidasen.*eiwitstukjes af tot aminozuren/);
});
