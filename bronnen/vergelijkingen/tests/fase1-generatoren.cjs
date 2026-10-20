'use strict';
// Geen browser of productiewijzigingen nodig. Elke generator draait rechtstreeks in een VM.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const root=path.resolve(__dirname,'..'),N=Number(process.env.CASES||10000),seed=0x19761983;
let state=seed;const math=Object.create(Math);math.random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/2**32};
const c={window:{},localStorage:{getItem:()=>null},Math:math,console};vm.createContext(c);
for(const file of ['lib.js','graph.js','klemproces.js','gen.js','pg.js','pl.js']){let s=fs.readFileSync(path.join(root,file),'utf8');if(['pg.js','pl.js'].includes(file))s=s.slice(0,s.indexOf('initPage('));vm.runInContext(s,c)}
const captures=[];
for(const key of ['tableStep','plotStep','klemStep','genPair','genLine','genAB']){const original=c[key];c[key]=function(...args){const out=original(...args);captures.push({key,args,out});return out}}
const val=q=>{assert(q&&Number.isSafeInteger(q.n)&&Number.isSafeInteger(q.d)&&q.d>0);return q.n/q.d};
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
// Onafhankelijke evaluatie van uitsluitend door de generator geproduceerde expressies.
function clean(s){return s.replace(/<span class="fr"><span>([^<]+)<\/span><span>([^<]+)<\/span><\/span>/g,'($1/$2)').replace(/<[^>]*>/g,'').replace(/[−–]/g,'-').replace(/,/g,'.')}
function evaluate(raw,x){let s=clean(raw).replace(/\s/g,'').replace(/([0-9)])(?=[a-z(])/gi,'$1*').replace(/([a-z])(?=\()/gi,'$1*').replace(/[a-z]/gi,'('+x+')');assert(/^[0-9.+*/()\-]+$/.test(s),s);return Function('return ('+s+')')()}
function equation(raw,x){const a=clean(raw).split('=');assert.equal(a.length,2);near(evaluate(a[0],x),evaluate(a[1],x))}
// Voer de echte mountStep-beoordelaar uit met minimale invoerelementen.
function grade(s,t){
 if(!['num','eq','side','mc'].includes(s.kind))return;
 const els={};for(const id of ['#in','#i1','#i2','#go'])els[id]={value:'',innerHTML:'',addEventListener(){},focus(){}};
 c.$=id=>els[id]||null;c.ST={t};let accepted=false;c.stepDone=()=>accepted=true;c.fb=()=>{};c.wrong=()=>{};c.mountStep(s,false);
 if(s.kind==='mc'){for(let i=0;i<s.opts.length;i++){accepted=false;const button={dataset:{i:String(i)}};els['#in'].onclick({target:{closest:()=>button}});assert.equal(accepted,!!s.opts[i].ok,'meerkeuze verkeerd beoordeeld')}return}
 function fill(wrong){if(s.kind==='eq'){els['#i1'].value=c.plainSide(s.L);els['#i2'].value=c.plainSide(s.R)+(wrong?'+1':'')}else if(s.kind==='num')els['#i1'].value=c.fmt(wrong?c.Q(s.ans.n+s.ans.d,s.ans.d):s.ans);else els['#i1'].value=c.plainSide(s.ans)+(wrong?'+1':'');}
 fill(false);els['#go'].onclick();assert(accepted,'juist antwoord geweigerd');accepted=false;fill(true);els['#go'].onclick();assert(!accepted,'onjuist antwoord geaccepteerd');
}
function checkTask(t,name){assert(t&&t.head&&Array.isArray(t.steps)&&t.steps.length);for(const s of t.steps){grade(s,t);assert(['num','side','eq','mc','custom'].includes(s.kind));if(s.kind==='num'){
 const n=val(s.ans),parsed=c.parseNum(c.fmt(s.ans));near(val(parsed),n);assert(c.eq(parsed,s.ans));assert(!c.eq(c.Q(s.ans.n+s.ans.d,s.ans.d),s.ans));
 }if(s.kind==='side'){val(s.ans.x);val(s.ans.k)}if(s.kind==='eq'){for(const side of [s.L,s.R]){val(side.x);val(side.k)}}if(s.kind==='mc'){assert.equal(s.opts.filter(o=>o.ok).length,1);assert(s.opts.some(o=>!o.ok))}}
 const firstEq=t.steps.find(s=>s.kind==='eq'),final=t.steps[t.steps.length-1];
 if(firstEq&&final.kind==='num'&&name!=='gBereken'){const x=val(final.ans);near(val(firstEq.L.x)*x+val(firstEq.L.k),val(firstEq.R.x)*x+val(firstEq.R.k))}
 const text=clean(t.head);
 if(name==='klopt'){const m=/Is [a-z] = ([^ ]+) een oplossing van (.*)\?/.exec(text);assert(m);const x=Number(m[1]),parts=m[2].split('='),got=evaluate(parts[0],x),target=evaluate(parts[1],x);near(val(t.steps[0].ans),got);assert.equal(!!t.steps[1].opts[0].ok,got===target)}
 if(name==='teken'){const sides=text.split('='),a=evaluate(sides[0],1)-evaluate(sides[0],0)-evaluate(sides[1],1)+evaluate(sides[1],0),x=(evaluate(sides[1],0)-evaluate(sides[0],0))/a;for(const o of t.steps[0].opts){const sides=clean(o.h).split('=');assert.equal(Math.abs(evaluate(sides[0],x)-evaluate(sides[1],x))<1e-8,!!o.ok)}}
 if(name==='lPunt'){const point=/punt \(([^;]+); ([^)]+)\)/.exec(text),f=/y = (.*)\?/.exec(text);assert(point&&f);const y=evaluate(f[1],Number(point[1]));near(val(t.steps[0].ans),y);assert.equal(!!t.steps[1].opts[0].ok,y===Number(point[2]))}
 if(name==='lMissend'){const point=/A\(([^;]+);/.exec(text),f=/y = (.*?)\. Bereken/.exec(text);assert(point&&f);near(val(t.steps[0].ans),evaluate(f[1],Number(point[1])))}
 if(name==='lOpstellen'){let m=/A\(([^;]+); ([^)]+)\) en B\(([^;]+); ([^)]+)\)/.exec(text);if(!m)m=/Bij (\d+) pakketten zijn de kosten € (\d+)[,.] bij (\d+) pakketten € (\d+)/.exec(text);assert(m);const [x1,y1,x2,y2]=m.slice(1).map(Number),a=(y2-y1)/(x2-x1),b=y1-a*x1;near(val(t.steps[0].ans),a);near(val(t.steps[1].ans),b);near(val(t.steps[2].ans.x),a);near(val(t.steps[2].ans.k),b)}
 if(name==='lEven'){const lines={};for(const m of text.matchAll(/([ABCD]): y = (.*?)(?=[ABCD]:|$)/g))lines[m[1]]={a:evaluate(m[2],1)-evaluate(m[2],0),b:evaluate(m[2],0)};assert.equal(Object.keys(lines).length,4);for(const o of t.steps[0].opts){const [a,b]=o.h.split(' en ');assert.equal(lines[a].a===lines[b].a&&lines[a].b!==lines[b].b,!!o.ok)}}
 if(name==='gBereken'){const x=val(t.steps[1].ans);near(val(t.steps[2].ans),val(firstEq.L.x)*x+val(firstEq.L.k))}
 const last=[...t.steps].reverse().find(s=>s.kind==='num');
 if(['bedek','zoek','l2','l3','l4','over','breuk','som','min'].includes(name))equation(t.head,val(last.ans));
 if(name==='weg'){for(const x of [-3,0,2])near(evaluate(t.head,x),val(t.steps[0].ans.x)*x+val(t.steps[0].ans.k))}
 for(const cap of captures){const o=cap.args[0],p=cap.out;
 if(cap.key==='genPair'){near((p.b2-p.b1)/(p.a1-p.a2),p.tS);near(p.a1*p.tS+p.b1,p.yS);assert(p.tS>0&&p.tS<p.X);assert(p.rg.y1>p.rg.y0)}
 if(cap.key==='genLine'){assert(p.b+p.a*p.c.x1>=0);const f=t.steps.find(s=>s.kind==='side');if(f){near(val(f.ans.x),p.a);near(val(f.ans.k),p.b)}if(name==='lTabel'){const values=[...t.head.matchAll(/<td>(.*?)<\/td>/g)].map(m=>Number(clean(m[1]))),n=values.length/2;for(let i=0;i<n;i++)near(values[n+i],p.a*values[i]+p.b)}}
 if(cap.key==='tableStep'){for(const x of o.xs)val(o.f(x))}
 if(cap.key==='plotStep'){assert(o.gopt.x1>o.gopt.x0&&o.gopt.y1>o.gopt.y0);for(const s of o.series)for(const x of s.xs){near(s.f(x),s.a*x+s.b);assert(x>=o.gopt.x0&&x<=o.gopt.x1);assert(s.f(x)>=o.gopt.y0&&s.f(x)<=o.gopt.y1)}}
 if(cap.key==='klemStep'){assert(val(o.side.x)!==0);near(val(o.side.x)*val(o.ans)+val(o.side.k),val(o.target))}
 }
 if(t.ctx){near(val(t.a)*val(t.x)+val(t.b),val(t.y));assert(val(t.y)>0)}
}
const results=[];
const generators=[...Object.entries(c.G),['raadsel:false',()=>c.raadsel(false)],['raadsel:true',()=>c.raadsel(true)],['verhaal:dal',()=>c.verhaal({dal:true})],['mixPart',()=>c.mixPart(['zoek','klem','l2','l3','l4','over','weg','som']).make()]];
for(const [name,generate] of generators){
 const row={generator:name,count:N,passed:0,failed:0,exceptions:[],ms:0,maxMs:0};const start=performance.now();
 for(let i=0;i<N;i++){c.LVL=['k','t','h'][i%3];captures.length=0;const before=performance.now();try{checkTask(generate(),name);row.passed++}catch(e){row.failed++;if(row.exceptions.length<3)row.exceptions.push({case:i,level:c.LVL,message:e.message})}row.maxMs=Math.max(row.maxMs,performance.now()-before)}
 row.ms=Math.round(performance.now()-start);results.push(row);console.log(JSON.stringify(row));
}
// Losse balansgenerator: 10.000 opgaven per modus/niveau, onafhankelijke deling + substitutie.
const html=fs.readFileSync(path.join(root,'balansmethode.html'),'utf8');const b={Math:math,S:{kgt:false}};vm.createContext(b);vm.runInContext(html.slice(html.indexOf('function gcd('),html.indexOf('/* ---------- toestand')),b);
for(const mode of ['balans','notatie'])for(let level=1;level<=5;level++){
 const row={generator:`balans:${mode}:${level}`,count:N,passed:0,failed:0,exceptions:[]};const start=performance.now();
 for(let i=0;i<N;i++)try{const e=b.gen(mode,level),a=val(e.L.x)-val(e.R.x),k=val(e.R.k)-val(e.L.k);assert(a!==0);const x=k/a;near(val(b.solve(e)),x);near(val(e.L.x)*x+val(e.L.k),val(e.R.x)*x+val(e.R.k));if(mode==='balans'){assert(Number.isInteger(x)&&x>0);assert(b.fitsBalance(e))}if(mode==='notatie'&&level===5)assert(!Number.isInteger(x));row.passed++}catch(e){row.failed++;if(row.exceptions.length<3)row.exceptions.push(e.message)}row.ms=Math.round(performance.now()-start);results.push(row);console.log(JSON.stringify(row));
}
const report={seed,casesPerGenerator:N,note:'Generatorcontroles; antwoord-UI en browser apart getest. Niveaus cyclisch k/t/h; balans apart per niveau.',results};
fs.writeFileSync(path.join(__dirname,process.env.RESULT_FILE||'fase1-resultaten.json'),JSON.stringify(report,null,2)+'\n');if(results.some(r=>r.failed))process.exitCode=1;
