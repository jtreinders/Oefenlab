import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';

// Use the real Cijferen entry and its click/Enter listeners. Only the receipt
// boundary and the small DOM surface used by this widget are test doubles.
const routeMockURL='data:text/javascript,'+encodeURIComponent('export const rekenreeks=(root,id)=>globalThis.receiptBoundary(root,id);');
const real=await readFile(new URL('../../site/rekenen/cijferen.js',import.meta.url),'utf8');
const kolommenURL = new URL('../../site/rekenen/cijferkolommen.js', import.meta.url).href;
const source = real.replace("'./rekenreeks.js'", JSON.stringify(routeMockURL))
  .replace("'./cijferkolommen.js'", JSON.stringify(kolommenURL));
const {startCijferen,_test} = await import('data:text/javascript,' + encodeURIComponent(source));
class Node {
 constructor(tag,attr=''){
  this.tag=tag;this.children=[];this.handlers={};this.dataset={};
  this.value='';this.classList={add(){},remove(){}};
  this.attrs=Object.fromEntries([...attr.matchAll(/([\w-]+)="([^"]*)"/g)].map(([,k,v])=>[k,v]));
  for(const [k,v] of Object.entries(this.attrs))if(k.startsWith('data-'))this.dataset[k.slice(5)]=v;
  this.className=this.attrs.class??'';
 }
 append(...children){this.children.push(...children);}
 setAttribute(k,v){this.attrs[k]=v;}
 addEventListener(event,handler){this.handlers[event]=handler;}
 set innerHTML(html){
  this.html=html;this.children=[];
  if(this.tag==='section'&&html.includes('cf-werk')){
   for(const cls of ['cf-werk','cf-fb','cf-schat','cf-diagnose'])this.children.push(new Node('div','class="'+cls+'"'));
   for(const [,attrs]of html.matchAll(/<button([^>]*)>/g)) this.children.push(new Node('button',attrs));
  } else for(const [,attrs] of html.matchAll(/<input([^>]*)>/g))this.children.push(new Node('input',attrs));
 }
 get innerHTML(){return this.html??'';}
 matches(selector){
  if(selector.startsWith('.'))return this.className.split(' ').includes(selector.slice(1));
  if(selector.startsWith('#'))return this.attrs.id===selector.slice(1);
  const a=selector.match(/^\[(data-[\w-]+)(?:="([^"]*)")?\]$/);
  if(a)return a[1] in this.attrs&&(a[2]===undefined||this.attrs[a[1]]===a[2]);
  return this.tag===selector;
 }
 closest(s){return this.matches(s)?this:null;}
 querySelectorAll(s){return this.children.flatMap(n=>[...(n.matches(s)?[n]:[]),...n.querySelectorAll(s)]);}
 querySelector(s){return this.querySelectorAll(s)[0]??null;}
 focus(){}
}
function lab(t,soorten,{random=0,route='cijferroute'}={}){
 t.mock.method(Math,'random',()=>random);
 const oldDoc=globalThis.document,oldBoundary=globalThis.receiptBoundary;
 globalThis.document={createElement:s=>new Node(s)};
 const calls=[],attachments=[];
 globalThis.receiptBoundary=(root,id)=>{attachments.push([root,id]);return {voltooid:(...args)=>calls.push(args)};};
 t.after(()=>{globalThis.document=oldDoc;globalThis.receiptBoundary=oldBoundary;});
 const root=new Node('main'),card=startCijferen(root,soorten,route),work=card.querySelector('.cf-werk');
 return {card,calls,attachments,work,estimate:()=>card.querySelector('#cf-schat'),
  click(s){const target=card.querySelector(s);assert.ok(target,s);card.handlers.click({target});},
  check(){this.click('[data-actie="controleer"]');},
  enter(field){card.handlers.keydown({key:'Enter',target:field,preventDefault(){}});}
 };
}
function fillColumns(l,kind){
 const o=_test.maakOpgave(kind),k=_test.kolomSom(o);
 for(let i=0;i<k.n;i++){
  const out=l.work.querySelector('[data-kolom="'+i+'"]');out.value=k.juist[i].trim();
  const carry=l.work.querySelector('[data-onthoud="'+i+'"]');if(carry)carry.value=String(k.onthoud[i]||'');
 }
 return [o,k];
}
test('estimate and carrying blanks are not wrong; a full column exercise awards just once',t=>{
 const l=lab(t,['optellen'],{random:.6});assert.deepEqual(l.attachments,[[l.card,'cijferroute']]);
 l.check();assert.equal(l.calls.length,0);
 const estimate=l.estimate();estimate.value=String(_test.maakOpgave('optellen').uitkomst);
 l.enter(estimate);assert.equal(l.calls.length,0);
 const [,columns]=fillColumns(l,'optellen');
 const i=columns.onthoud.findIndex((v,i)=>i>0&&i<columns.n&&v!==0);assert.ok(i>0);
 const carry=l.work.querySelector('[data-onthoud="'+i+'"]');carry.value='';
 l.check();assert.equal(l.calls.length,0);
 carry.value=String(columns.onthoud[i]);l.enter(carry);l.check();l.enter(carry);
 assert.deepEqual(l.calls,[['rk.g.008',true]]);
});
test('a submitted wrong estimate stays wrong after improvement; skipping resets the next problem',t=>{
 const l=lab(t,['aftrekken']);let estimate=l.estimate();
 l.estimate().value='9999';l.check();
 estimate.value=String(_test.maakOpgave('aftrekken').uitkomst);l.check();
 fillColumns(l,'aftrekken');l.check();assert.deepEqual(l.calls,[['rk.g.009',false]]);
 l.click('[data-actie="nieuw"]');l.estimate().value='9999';l.check();l.click('[data-actie="schatten"]');
 fillColumns(l,'aftrekken');l.check();
 assert.deepEqual(l.calls,[['rk.g.009',false],['rk.g.009',true]]);
});
test('division only awards after the final remainder; a corrected earlier mistake stays wrong',t=>{
 const l=lab(t,['staartdeling']);const o=_test.maakOpgave('staartdeling'),steps=_test.staartStappen(o);
 l.work.querySelector('input').value='9';l.check();
 for(let i=0;i<steps.length;i++)for(const k of ['q','product','rest']){
  assert.equal(l.calls.length,0);
  const v=l.work.querySelector('input');v.value=String(steps[i][k]);l.enter(v);
 }
 l.check();assert.deepEqual(l.calls,[['rk.g.014',false]]);
});
test('mixed route uses actual operation ID and switching operation never completes abandoned work',t=>{
 const l=lab(t,['door elkaar','optellen','vermenigvuldigen'],{random:.6,route:'mix'});
 l.click('[data-actie="schatten"]'); // .6 selects multiplication before the explicit operation switch.
 const o=_test.maakOpgave('vermenigvuldigen');assert.ok(o.b>=10);
 l.work.querySelector('#cf-p1').value='0';l.check();
 l.click('[data-soort="optellen"]');assert.equal(l.calls.length,0);
 l.click('[data-soort="door elkaar"]');
 for(const [sel,val]of [['#cf-p1',o.a*(o.b%10)],['#cf-p2',o.a*Math.floor(o.b/10)*10],['#cf-tot',o.uitkomst]])l.work.querySelector(sel).value=String(val);
 l.check();assert.deepEqual(l.calls,[['rk.g.012',true]]);assert.equal(l.attachments.length,1);
});
test('without route, the standalone activity can still be solved without attaching a receipt',t=>{
 const l=lab(t,['optellen'],{route:null});
 l.click('[data-actie="schatten"]');fillColumns(l,'optellen');l.check();
 assert.deepEqual(l.attachments,[]);assert.deepEqual(l.calls,[]);
});

test('een grove maar consequent afgeronde schatting wordt geaccepteerd', () => {
 const product = {soort:'vermenigvuldigen', a:24, b:12, uitkomst:288};
 assert.deepEqual(_test.beoordeelSchatting(product, '200'), {waarde:200, dichtbij:false, passend:true});
 const verschil = {soort:'aftrekken', a:1030, b:978, uitkomst:52};
 assert.equal(_test.beoordeelSchatting(verschil, '0').passend, true);
 assert.equal(_test.beoordeelSchatting(verschil, '9000').passend, false);
});

test('herhaalde controle van dezelfde fout telt als één gemengde opgave', t => {
 const l = lab(t, ['door elkaar', 'optellen', 'vermenigvuldigen'], {random:.6, route:'mix'});
 l.click('[data-actie="schatten"]');
 const o = _test.maakOpgave('vermenigvuldigen');
 l.work.querySelector('#cf-p1').value = String(o.a * (o.b % 10));
 l.work.querySelector('#cf-p2').value = String(o.a * Math.floor(o.b / 10));
 l.check();
 l.check();
 assert.match(l.card.querySelector('.cf-diagnose').textContent, /bij vermenigvuldigen \(1 som\)/);
 assert.match(l.card.querySelector('.cf-diagnose').textContent, /de nul bij de tientallen/);
});
