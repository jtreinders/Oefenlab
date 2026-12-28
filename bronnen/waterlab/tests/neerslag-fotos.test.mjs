import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createContext,runInContext} from 'node:vm';
const dir=new URL('../../../site/natuurkunde/waterlab/',import.meta.url);
const src=readFileSync(new URL('waterlab.js',dir),'utf8');
const extract=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert.ok(i>=0&&j>i,[a,b]);return src.slice(i,j);};
const nodes=new Map();
const $=s=>{if(!nodes.has(s))nodes.set(s,{});return nodes.get(s);};
const context=createContext({$,metNeerslagvak:()=>false,UitlegHulp:{html:()=>'',koppel(){}},HULP:{},SPEEL:null,document:{querySelectorAll:()=>[],addEventListener(){}},V:{ns:{licht:null},namen:true},GRIJS:'#333',OND:'neerslag',
  klem:(x,a,b)=>Math.max(a,Math.min(x,b)),zetBeeld:()=>{},tekenScene:()=>{},zetCaption:()=>{},
  vrijKop:()=>'<section>',ondNav:()=>'',kiesOnderdeelSelect:()=>'',bindOnderdeel:()=>{},bindNav:()=>{},renderVrij:()=>{}});
runInContext(extract('const OVERGANGEN =','const STOFFEN =')+
 extract('function tekenNeerslag()','/* ================= beeld: fasebalk')+
 extract('function vrijNeerslag()','function vrijThermo()')+
 extract('const WALKS =','function zetKookVergelijking(')+
 extract('function renderUitleg()','function ga(i)')+
 'this.uitlegStap=i=>{WI=i;renderUitleg()}; this.namen=NEERSLAG.map(n=>n.n);',context);
test('rijp en ijzel: vergelijking verschijnt alleen in juiste vrije keuze en uitlegstap',()=>{
 for(let i=0;i<6;i++) {
  for(const mode of ['vrij','uitleg']){
   context.V.ns.licht=i;
   if(mode==='vrij')context.vrijNeerslag();else context.uitlegStap(i);
   const html=$('#left').innerHTML;
   assert.equal(html.includes('neerslag-vergelijking'),i>=4);
   if(i>=4){
    assert.match(html,/Waterdamp \(gas\) → ijs \(vast\): <b>rijpen/);
    assert.match(html,/Regendruppels \(vloeibaar\) → ijs \(vast\): <b>stollen/);
    assert.match(html,/faseovergang zelf is niet gefotografeerd/);
    assert.match(html,/<details class="uitklap"><summary>Controlevraag/);
    assert.match(html,/CC BY-SA 4.0/);assert.match(html,/CC BY-SA 3.0/);
   }
  }
 }
 assert.doesNotMatch(extract('function renderVraag()','function antwoord('),/neerslagVergelijking/);
});
test('zes overzichtskaarten blijven bestaan met namen verborgen tijdens de oefening; twee bronfoto’s zijn correct gekoppeld',()=>{
 const expected={'rijp.webp':'db229c15655cd7ff0bffa47b3969015f53cce9b753ebd181c6bc27cf6509330a','ijzel.webp':'f9c447147ef7cc5c5a45439ce0f3dd4db8d1c9ac8b7a6cb40c30101fbf76b5c4'};
 for(let i=0;i<6;i++){
  context.V.ns.licht=i;context.V.ns.namenVerborgen=true;
  const svg=context.tekenNeerslag();
  assert.equal((svg.match(/<image href=/g)||[]).length,6);
  assert.match(svg,/>\?<\/text>/);assert.doesNotMatch(svg,/>rijp<\/text>|>ijzel<\/text>/);
  context.V.ns.namenVerborgen=false;
  assert.match(context.tekenNeerslag(),/>rijp<\/text>/);
 }
 const csv=readFileSync(new URL('beeld/bronnen.csv',dir),'utf8');
 for(const [name,sha] of Object.entries(expected)){
  assert.equal(createHash('sha256').update(readFileSync(new URL('beeld/'+name,dir))).digest('hex'),sha);
  assert.ok(csv.includes(name));
 }
 assert.match(csv,/W\.carter/);assert.match(csv,/Davepark/);
});
