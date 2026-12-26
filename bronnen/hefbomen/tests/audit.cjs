'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),m=require('../hefbomen-work/model.js');
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
// Independent cross product r × F in Cartesian coordinates, not arm() or torque().
for(const pivot of [0,.5,1.5,3])for(const point of [0,.5,2.5,3])for(const angle of [-180,-135,-90,-30,0,30,90,180])for(const F of [0,50,170]){
 const expected=(point-pivot)*F*Math.sin(angle*Math.PI/180);
 near(m.torque(pivot,point,F,angle),expected);
 if(F)assert.equal(m.arm(pivot,point,angle).momentSign,Math.abs(expected)<1e-8?0:Math.sign(expected));
}
for(const pivot of [.1,.8,1.5,2.9]){
 const weights=[{mass:5,x:.2},{mass:12,x:2.5},{mass:2,x:pivot}];
 const expected=weights.reduce((sum,w)=>sum-(w.x-pivot)*w.mass*10,0)-(1.5-pivot)*70;
 near(m.balance({pivot,weights,mass:7}).net,expected);
}
// Derive support from wheel tangencies and moving rope attachment, not support flags or n.
for(const kind of Object.keys(m.kinds))for(const pull of [0,.01,.33,.67,1]){
 const geo=m.pulleyGeometry(kind,pull),base=m.pulleyGeometry(kind,0);
 const count=geo.wheels.filter(w=>w.moving).length*2+(geo.anchor.moving?1:0);
 assert.equal(geo.n,count);assert.equal(geo.supports.length,count);
 near(geo.ropeLength,base.ropeLength);near((base.y-geo.y)/100,pull/count);
 near(Math.abs(geo.free.y-base.free.y)/100,pull);
 const result=m.pulley(count,35,pull);near(result.force,350/count);near(result.height,pull/count);near(result.force*pull,350*(base.y-geo.y)/100);
 for(const wheel of geo.wheels){
  assert(geo.segments.some(s=>s.b[0]===wheel.x-30&&s.b[1]===wheel.y));
  assert(geo.segments.some(s=>s.a[0]===wheel.x+30&&s.a[1]===wheel.y));
 }
}
for(const args of [[0,10,1],[2,-1,1],[1,NaN,0],[2,10,Infinity]])assert.throws(()=>m.pulley(...args));
assert(!m.answer('2,01',{answer:2,unit:'touwdelen',exact:true}).ok);
assert(m.answer('2 touwdelen',{answer:2,unit:'touwdelen',exact:true}).ok);
assert(m.answer('1,41 m',{answer:Math.SQRT2,unit:'m'}).ok);
assert(!m.answer('1,43 m',{answer:Math.SQRT2,unit:'m'}).ok);
assert.equal(m.answer('50 kg',{answer:50,unit:'N'}).reason,'unit');
for(const raw of ['','abc','50 N extra','1e2','Infinity','1,2,3'])assert(!m.answer(raw,{answer:50,unit:'N'}).ok);
assert(m.answer('50 N·m',{answer:50,unit:'N·m'}).ok);
// Run the ACTUAL bank preparation without the DOM. No duplicate generator.
const src=fs.readFileSync(require.resolve('../hefbomen-work/app.js'),'utf8');
const fn=(start,end)=>src.slice(src.indexOf('function '+start+'('),src.indexOf('function '+end+'('));
const context=vm.createContext({model:m,pulleyKinds:m.kinds,Math,Number});
vm.runInContext(`let topic,index,c,task;const num=(x,d=1)=>Number(x).toLocaleString('nl-NL',{maximumFractionDigits:d});${src.split('\n').find(l=>l.startsWith('const toolsData='))}\n${fn('defaults','save')}\n${fn('extraTask','prepareTask')}\n${fn('prepareTask','makeTask')}\nfunction generate(t,j){topic=t;index=j;prepareTask();return {c,task};}`,context);
const seen=new Set(),types=new Set();let total=0;
for(let i=0;i<10020;i++){
 const t=i%6,j=Math.floor(i/6),v=j%(t===5?12:t===3||t===4?6:8),cycle=Math.floor(j/(t===5?12:8));
 const {c,task:q}=context.generate(t,j);types.add(`${t}/${v}`);seen.add(JSON.stringify([q.question,q.answer,c]));
 assert(q.question&&q.hint&&q.solution&&q.difficulty);assert(['','m','N','N·m','J','touwdelen'].includes(q.unit));
 assert(q.choices?q.choices.includes(q.answer):Number.isFinite(q.answer));
 assert(c.pivot>=0&&c.pivot<=3&&c.point>=0&&c.point<=3&&c.load>0);
 let expected;
 if(t===0)expected=v===6?'D':v===7?0:Math.abs(c.point-c.pivot)*Math.abs(Math.sin(c.angle*Math.PI/180));
 if(t===1)expected=v===0?c.F*2:v===1?c.F:v===2?2:v===3?'linksom':v===4?24:v===5?'nee':Math.abs((c.point-c.pivot)*c.F*Math.sin(c.angle*Math.PI/180));
 if(t===2)expected=[200,.5,'linksom','nee, linksom','evenwicht',.5][v];
 if(t===3)expected=['enkele','enkele','dubbele','dubbele','nee','handen verder van D'][v];
 if(t===4)expected=[1.5,'nee, het moment is nul',(200*.6-100*.7)/2,100*.7,120*.5,120][v];
 if(t===5)expected=['vaste katrol',2,200/2,200/4,1.2/4,2*.4,'nee',4*75,300/3,6*.15][v];
 if(t===5&&v===10)expected=c.load*10*(.1+.05*(cycle%7));
 if(t===5&&v===11)expected='verdubbelt';
 if(q.interactive){const force=c.F1*(c.pivot-c.left)/(c.right-c.pivot),position=c.pivot+c.F1*(c.pivot-c.left)/c.F2;
  if(q.interactive==='F2')assert(force>=0&&force<=1200);else assert(position>=1.55&&position<=3);near(q.interactive==='F2'?force:position,q.interactive==='F2'?q.answer:2);
 }else if(typeof expected==='number')near(q.answer,expected);else assert.equal(q.answer,expected);
 // vmbo: marge 5 % bij een berekend antwoord (besluit JT 25-12-2026); een gemeten arm en touwdelen blijven streng
 assert.equal(q.tolerance,q.exact?0:q.construct?.035:Math.max(.005000001,Math.abs(q.answer)*.05));
 if(!q.choices&&!q.interactive){assert(m.answer(String(q.answer.toFixed(2)).replace('.',','),q).ok);assert(!m.answer(String(q.answer*1.08+1),q).ok,'8 % en 1 ernaast is fout');assert(m.answer(String(q.answer).replace('.',','),q).ok);if(q.answer!==0)assert(!m.answer('0',q).ok,'0 is nooit goed');}
 total++;
}
assert.equal(types.size,48);assert(seen.size>200,seen.size);
console.log(`PASS onafhankelijke modelcontrole; ${total} bankopgaven, ${types.size} varianten, ${seen.size} verschillende configuraties; eenheden en toleranties`);
