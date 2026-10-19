'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..');
function context(){const c={window:{},localStorage:{getItem:()=>null},console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(root,'lib.js'),'utf8'),c);return c}
const failures=[];
function test(name,f){try{f();console.log('PASS',name)}catch(e){failures.push(name);console.log('FAIL',name,e.message)}}
for(const name of ['lib.js','balansmethode.html']){
 let src=fs.readFileSync(path.join(root,name),'utf8');if(name.endsWith('html'))src=src.slice(src.indexOf('function gcd('),src.indexOf('/* ---------- sommen maken'));
 const c=context();vm.runInContext(src,c);
 test(name+' lange decimaal blijft snel weergeven',()=>assert.equal(vm.runInContext('fmt(Q(10000000001,10000000000))',c,{timeout:100}),'1,0000000001'));
 test(name+' weigert onveilige gehele invoer',()=>assert.equal(c.parseNum('9007199254740993'),null));
 if(name.endsWith('html'))test('balans vermenigvuldiging wordt niet aaneengeplakt',()=>assert.equal(c.parseSide('2*3'),null));
 test(name+' weigert nulnoemer',()=>assert.equal(c.parseNum('1/0'),null));
 test(name+' equivalente notaties',()=>{for(const s of ['0,5','0.5','1/2','2/4'])assert.equal(c.num(c.parseNum(s)),.5)});
}
test('verouderde stapcallback telt niet opnieuw',()=>{const c=context(),s={q:'test'};c.ST={t:{steps:[s]},i:0,done:[],shown:false};c.PG={id:'p'};c.CUR={id:'q'};let count=0;c.bump=()=>count++;c.drawTask=()=>{};c.drawTabs=()=>{};c.stepDone(s,'1');c.stepDone(s,'1');assert.equal(count,1);assert.equal(c.ST.i,1)});
test('inklemmen gebruikt exacte gelijkheid',()=>{const c=context();vm.runInContext(fs.readFileSync(path.join(root,'graph.js'),'utf8'),c);const input={value:'',focus(){},addEventListener(){}},button={},log={innerHTML:''};c.$=sel=>sel==='input'?input:sel==='button'?button:log;c.fb=()=>{};c.setTimeout=f=>f();let done=0;const step=c.klemStep({v:'x',side:c.S2(1,0),target:c.Q(1),ans:c.Q(1)});step.mount({innerHTML:''},()=>done++,()=>{});input.value='1.0000000001';button.onclick();assert.equal(done,0);input.value='1';button.onclick();assert.equal(done,1)});

test('grafiekgenerator sluit onmogelijk keuzebereik uit',()=>{const c=context();vm.runInContext(fs.readFileSync(path.join(root,'graph.js'),'utf8')+fs.readFileSync(path.join(root,'gen.js'),'utf8')+fs.readFileSync(path.join(root,'pg.js'),'utf8').split('initPage(')[0],c);c.Math=Object.create(Math);c.Math.random=()=>.1;c.pick=a=>a===c.GCTX?a[3]:a[0];const values=[1,2,6,15];c.ri=()=>values.length?values.shift():1;c.tryGen=f=>f();assert.equal(vm.runInContext('genPair()',c,{timeout:100}),null)});


test('balans getoonde tussenstap levert geen score',()=>{const c=context(),src=fs.readFileSync(path.join(root,'balansmethode.html'),'utf8');vm.runInContext(src.slice(src.indexOf('function checkSolved(){'),src.indexOf('function commit(')),c);c.S={cur:{L:{x:c.Q(1),k:c.Q(0)},R:{x:c.Q(0),k:c.Q(3)}},shown:true,view:'oefen',score:0,counted:false};c.checkSolved();assert.equal(c.S.score,0)});




test('negatieve coëfficiënten, nul en haakjes',()=>{const c=context();let p=c.parseSide('-2(x-3)');assert.equal(c.num(p.x),-2);assert.equal(c.num(p.k),6);assert.equal(c.num(c.parseNum('0')),0);for(const raw of ['', 'tekst','1/0'])assert.equal(c.parseNum(raw),null)});
test('tabel met negatieve en decimale invoer',()=>{const c=context();vm.runInContext(fs.readFileSync(path.join(root,'graph.js'),'utf8'),c);const inputs=[0,1,2].map(i=>({value:'',dataset:{i},classList:{add(){},remove(){}},focus(){}})),button={};c.$=sel=>sel==='.tbl-go'?button:inputs[0];c.$$=()=>inputs;c.fb=()=>{};let done=0,failed=0;const step=c.tableStep({head:'x',lab:'y',xs:[-2.5,0,1.5],f:x=>c.Q(Math.round((1-.5*x)*100),100)});step.mount({innerHTML:'',addEventListener(){}},()=>done++,()=>failed++);['2,25','1','1/4'].forEach((v,i)=>inputs[i].value=v);button.onclick();assert.equal(done,1);inputs[0].value='2.24';button.onclick();assert.equal(failed,1);assert.equal(done,1)});
if(failures.length)process.exitCode=1;
