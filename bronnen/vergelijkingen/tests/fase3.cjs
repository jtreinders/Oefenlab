'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');let seed=0x20261020;const math=Object.create(Math);math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const sources=['lib.js','graph.js','klemproces.js','gen.js'];const c={window:{},localStorage:{getItem:()=>null},Math:math};vm.createContext(c);for(const n of sources)vm.runInContext(fs.readFileSync(path.join(root,n),'utf8'),c);
const q=(n,d=1)=>c.Q(n,d),same=(a,b)=>assert.equal(BigInt(a.n)*BigInt(b.d),BigInt(b.n)*BigInt(a.d));
// Onafhankelijke referentie: f(x) vergeleken met doel door één kruisproduct, zonder productiefuncties.
function verdict(side,target,x){const a=side.x,b=side.k,t=target;const n=BigInt(a.n)*BigInt(x.n)*BigInt(b.d)*BigInt(t.d)+BigInt(b.n)*BigInt(a.d)*BigInt(x.d)*BigInt(t.d)-BigInt(t.n)*BigInt(a.d)*BigInt(x.d)*BigInt(b.d);return n<0n?'low':n>0n?'high':'equal'}
function width(s){return (s.hi.n/s.hi.d)-(s.lo.n/s.lo.d)}
function trial(e,side,target,x){assert(e.prepare(x).ok);const p=e.state().pending;assert.equal(p.verdict,verdict(side,target,x));
 const a=side.x,b=side.k;assert.equal(BigInt(p.y.n)*BigInt(a.d)*BigInt(x.d)*BigInt(b.d),(BigInt(a.n)*BigInt(x.n)*BigInt(b.d)+BigInt(b.n)*BigInt(a.d)*BigInt(x.d))*BigInt(p.y.d));
 const before=JSON.stringify(e.state());assert(!e.submit(p.verdict==='low'?'high':'low').ok);assert.equal(JSON.stringify(e.state()),before);return e.submit(p.verdict)}
function exercise(side,target,x){const e=c.makeKlemProcess(side,target);assert(trial(e,side,target,x).early);assert(!e.state().solved);assert(!e.state().lo&&!e.state().hi);
 const lo=c.sub(x,q(4)),hi=c.add(x,q(4));trial(e,side,target,lo);trial(e,side,target,hi);let s=e.state();same(s.lo,lo);same(s.hi,hi);assert.equal(s.shrinks,0);
 const before=JSON.stringify(s);for(const bad of [lo,hi,c.sub(lo,q(1)),c.add(hi,q(1)),null,q(1,0),{n:Infinity,d:1},{n:1,d:0},{n:1.5,d:1}]){assert(!e.prepare(bad).ok);assert.equal(JSON.stringify(e.state()),before)}
 assert(trial(e,side,target,x).early);assert.equal(e.state().shrinks,0);
 for(const v of [c.sub(x,q(2)),c.add(x,q(2))]){const previous=e.state();trial(e,side,target,v);s=e.state();assert(width(s)<width(previous));assert.equal(s.shrinks,previous.shrinks+1);e.undo();assert.equal(JSON.stringify(e.state()),JSON.stringify(previous));trial(e,side,target,v)}
 assert(e.state().ready);const exposed=e.state();exposed.lo.n=999;assert.notEqual(e.state().lo.n,999);
 assert(trial(e,side,target,x).complete);assert(e.state().solved);assert(!e.prepare(x).ok);const end=JSON.stringify(e.state());e.undo();e.reset();assert.equal(JSON.stringify(e.state()),end);
}
const results=[];let start=Date.now();let signs={positive:0,negative:0};
for(let i=0;i<10000;i++){c.LVL=['k','t','h'][i%3];const t=c.G.klemProces(),p=t.process;assert(t.steps.length===2);assert.equal(verdict(p.side,p.target,p.ans),'equal');assert(p.target.n>0&&p.ans.d===1&&p.ans.n>0);signs[p.side.x.n>0?'positive':'negative']++;exercise(p.side,p.target,p.ans)}
results.push({generator:'klemProces',count:10000,passed:10000,failed:0,ms:Date.now()-start,signs});
start=Date.now();
for(let i=0;i<10000;i++){const a=q((i%2?-1:1)*(1+i%29),[1,2,5,10][i%4]),b=q((i%41)-20,2),x=q((i%43)-21,[1,2,3,5][i%4]),target=c.add(c.mul(a,x),b);exercise({x:a,k:b},target,x)}
results.push({generator:'exact-proces-grensgevallen',count:10000,passed:10000,failed:0,ms:Date.now()-start});
// Nulcoëfficiënt: geen oplossing / oneindig veel; expliciet uitgesloten.
for(const target of [q(1),q(2)])assert.throws(()=>c.makeKlemProcess({x:q(0),k:q(1)},target),/niet-nul/);
assert.throws(()=>c.makeKlemProcess({x:q(1),k:{n:1,d:0}},q(1)),/geldige/);
for(const text of ['', 'abc', '1/0', '-1/0','NaN','Infinity','9007199254740992'])assert.equal(c.parseNum(text),null);
for(const text of ['0,5','0.5','1/2','2/4'])same(c.parseNum(text),q(1,2));
let e=c.makeKlemProcess({x:q(-2),k:q(5)},q(4));assert(e.prepare(q(1,2)).ok);assert(!e.prepare(q(2)).ok);e.cancel();assert(!e.state().pending);assert(e.prepare(q(0)).ok);assert(e.submit('high').ok);same(e.state().lo,q(0));e.reset();assert.equal(e.state().log.length,0);
// Ook met slechts één grens mag die niet terug naar buiten schuiven.
for(const sign of [-1,1]){const side={x:q(sign),k:q(0)},target=q(0),e=c.makeKlemProcess(side,target);trial(e,side,target,q(-4));assert(!e.prepare(q(-5)).ok);trial(e,side,target,q(-2));assert.equal(e.state().shrinks,0);same(e.state().lo,q(-2));e.reset();trial(e,side,target,q(4));assert(!e.prepare(q(5)).ok);trial(e,side,target,q(2));same(e.state().hi,q(2));assert.equal(e.state().shrinks,0)}
e=c.makeKlemProcess({x:q(2),k:q(0)},q(1));assert(!e.prepare(q(Number.MAX_SAFE_INTEGER)).ok);assert(!e.state().pending);
// Bijna gelijk is niet gelijk, ook als Number de uitkomsten afrondt naar hetzelfde getal.
e=c.makeKlemProcess({x:q(1,Number.MAX_SAFE_INTEGER),k:q(1)},q(1));assert(e.prepare(q(1)).ok===false,'onrepresentabele exacte uitkomst veilig afwijzen');
e=c.makeKlemProcess({x:q(1),k:q(0)},q(1));assert(e.prepare(q(10000000001,10000000000)).ok);assert.equal(e.state().pending.verdict,'high');assert(!e.submit('equal').ok);
// Werkelijke DOM: parser, beoordelingen, terug, opnieuw en eenmalige callbacks.
const {JSDOM,VirtualConsole}=require('jsdom'),errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));const dom=new JSDOM('<div id="in"></div><div id="fb"></div>',{url:'https://test.invalid/',runScripts:'dangerously',virtualConsole:vc}),w=dom.window,d=w.document;const script=d.createElement('script');script.textContent=sources.map(n=>fs.readFileSync(path.join(root,n),'utf8')).join('\n');d.body.append(script);const box=d.querySelector('#in');let completed=0,failed=0;
const step=w.processKlemStep({v:'x',side:{x:w.Q(-2),k:w.Q(5)},target:w.Q(4),ans:w.Q(1,2)});step.mount(box,()=>completed++,()=>failed++);
function prepare(x){d.querySelector('#process-x').value=x;d.querySelector('.process-calc').click()}
function judge(k){d.querySelector('[data-verdict="'+k+'"]').click()}
for(const x of ['','abc','1/0']){prepare(x);assert(d.querySelector('.process-pending').hidden)}
for(const x of ['0,5','0.5','1/2','2/4']){prepare(x);judge('equal');assert.equal(completed,0);assert.match(d.querySelector('#fb').textContent,/Dit getal klopt/)}
prepare('-2');judge('low');assert.equal(failed,1);assert(!d.querySelector('.process-pending').hidden);judge('high');assert.match(d.querySelector('.process-status').textContent,/Ondergrens: −2/);
prepare('2');judge('low');prepare('-1/2');judge('high');assert.match(d.querySelector('.process-status').textContent,/1 van 2/);d.querySelector('.process-undo').click();assert.match(d.querySelector('.process-status').textContent,/0 van 2/);d.querySelector('.process-reset').click();assert.equal(d.querySelectorAll('tbody tr').length,0);step.auto();assert.equal(completed,1);const stale=d.querySelector('[data-verdict="equal"]');stale.click();assert.equal(completed,1);
assert.deepEqual(errors,[]);dom.window.close();const report={seed:'0x20261020',results,boundaries:'Positief/negatief/nul, decimalen/breuken, equivalente invoer, exacte vergelijking, onveilige getallen, nulcoëfficiënt, ongeldige invoer, fout oordeel, herhaling/buiten interval, vroeg raden, undo/reset, snapshot-isolatie, eenmalige afronding',dom:'passed',errors};fs.writeFileSync(path.join(__dirname,'fase3-resultaten.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
