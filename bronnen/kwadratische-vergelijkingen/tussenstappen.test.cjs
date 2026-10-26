const {test}=require('node:test');
const assert=require('node:assert/strict');
const S=require('../../site/wiskunde/kwadratische-vergelijkingen/tussenstappen.js');
const Q=require('../../site/wiskunde/kwadratische-vergelijkingen/rekenen.js');
function answers(task,i){const s=task.stages[i];return s.labels.map((_,j)=>s.answers[j]??'');}
function run(task,firstState=S.initial(task)){
 let state=firstState,events=[];
 while(true){const r=S.submit(state,answers(task,state.index));assert.equal(r.result.valid,true,r.result.feedback);assert.equal(r.result.correct,true,task.kind+'/'+task.stages[state.index].id+': '+r.result.feedback);state=r.state;events.push(...r.events);if(state.index===task.stages.length-1)break;state=S.advance(state);}
 return {state,events};
}
test('1500 reproduceerbare generatoropgaven door alle tussenstappen',()=>{
 let seed=206;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
 for(const kind of ['factoren','kwadraat','abc'])for(let i=0;i<500;i++){
  const p=Q.generate(kind,rng),task=S.create(kind,p),r=run(task);
  assert.deepEqual(r.events,[{type:'assessed'},{type:'completed',independent:true}]);
  assert.ok(r.state.done);assert.equal(S.submit(r.state,answers(task,r.state.index)).events.length,0);
  for(const root of p.roots)assert.equal(p.a*root*root+p.b*root+p.c,0);
 }
});
test('equivalente factoren, volgorde, schalen en lineaire nulvergelijkingen',()=>{
 const t=S.create('factoren',{a:1,b:1,c:-6});
 for(const v of [['x+3','x-2'],['(6+2x)/2','x+(-2)'],['-x+2','-x-3'],['2(x-2)','(x+3)/2']])assert.equal(S.evaluate(t,0,v).correct,true,v.join(' ; '));
 for(const v of [['2x+6=0','4=2x'],['x=2','-3=x']])assert.equal(S.evaluate(t,1,v).correct,true);
 for(const v of [['x+2','x-3'],['x²+1','x-2'],['x+3','0']])assert.equal(S.evaluate(t,0,v).correct,false);
 assert.equal(S.evaluate(t,1,['x+3=0','x+3=0']).correct,false);
 assert.match(S.evaluate(t,1,['x=2','x=2']).feedback,/beide factoren/);
 assert.equal(S.evaluate(t,2,['4/2','-6/2']).correct,true);
});
test('afsplitsen: normaliseren, breukhelft, equivalent bordje, ± en tekenfouten',()=>{
 const t=S.create('kwadraat',{a:2,b:2,c:-4});
 for(const v of ['x*x+x=2','2=x²+x','x²+(2/2)x=4/2'])assert.equal(S.evaluate(t,0,[v]).correct,true);
 assert.equal(S.evaluate(t,0,['2x²+2x=4']).correct,false,'gevraagd is een monische vergelijking');
 assert.equal(S.evaluate(t,0,['x²+x=-2']).correct,false);
 assert.equal(S.evaluate(t,1,['2/(2*2)']).correct,true);
 assert.equal(S.evaluate(t,1,['1']).correct,false);
 assert.match(S.evaluate(t,1,['1']).feedback,/hele coëfficiënt/);
 for(const v of [['1/2+x','9/4'],['-x-1/2','(1/2)²+2']])assert.equal(S.evaluate(t,2,v).correct,true);
 assert.equal(S.evaluate(t,2,['x+1/2','2']).correct,false);
 assert.match(S.evaluate(t,2,['x+1','9/4']).feedback,/beide kanten/);
 assert.equal(S.evaluate(t,3,['x+1/2=3/2','-3/2=x+1/2']).correct,true);
 assert.equal(S.evaluate(t,3,['x+1/2=3/2','x+1/2=3/2']).correct,false);
 assert.match(S.evaluate(t,3,['x=1','']).feedback,/negatieve/);
 assert.equal(S.evaluate(t,4,['1','-2']).correct,true);
});
test('abc: negatieve a, correcte tekens, berekeningen en volledige noemer',()=>{
 const t=S.create('abc',{a:-2,b:6,c:-4});
 assert.equal(S.evaluate(t,0,['-4/2','2*3','-2²']).correct,true);
 assert.equal(S.evaluate(t,0,['2','6','4']).correct,false);
 assert.match(S.evaluate(t,0,['-2','-6','-4']).feedback,/coëfficiënt b/);
 assert.equal(S.evaluate(t,1,['6²-4*(-2)*(-4)']).correct,true);
 assert.equal(S.evaluate(t,1,['-4']).correct,false);
 assert.match(S.evaluate(t,1,['68']).feedback,/4ac opgeteld/);
 assert.match(S.evaluate(t,1,['-4']).feedback,/b²/);
 assert.equal(S.evaluate(t,2,['-3*2','2²','2*(-2)']).correct,true);
 assert.equal(S.evaluate(t,2,['-6','4','-2']).correct,false);
 assert.match(S.evaluate(t,2,['-6','4','-2']).feedback,/noemer/);
 assert.equal(S.evaluate(t,3,['1','2']).correct,true);
 assert.equal(S.evaluate(t,3,['2²/2','2·1/2']).correct,true,'ook equivalente berekeningen bij eindantwoorden');
 assert.equal(S.evaluate(t,1,['6²-4×(-2)×(-4)']).correct,true);
});
test('nuloplossing, dubbele wortel, D=0 en geen reële oplossingen',()=>{
 for(const kind of ['factoren','kwadraat','abc'])for(const p of [{a:1,b:-4,c:0},{a:1,b:-4,c:4}])assert.ok(run(S.create(kind,p)).state.done);
 for(const kind of ['kwadraat','abc'])assert.ok(run(S.create(kind,{a:1,b:2,c:2})).state.done);
 assert.throws(()=>S.create('factoren',{a:1,b:0,c:1}),/rationale wortels/);
 assert.equal(S.evaluate(S.create('abc',{a:1,b:0,c:-2}),3,['sqrt(8)/2','-√2']).correct,true,'exacte equivalente wortels bij vaste fixture');
});
test('ongeldige syntaxis, variabele noemers en code worden niet beoordeeld',()=>{
 const t=S.create('factoren',{a:1,b:1,c:-6});
 for(const value of ['','x+(', '1/x', 'x/0','alert(1)','x**2', 'x^3','9'.repeat(130)]){
  const r=S.submit(S.initial(t),[value,'x-2']);assert.equal(r.result.valid,false,value);assert.deepEqual(r.events,[]);assert.equal(r.state.help,false);
 }
 assert.equal(S.advance(S.initial(t)).index,0,'geen stappen overslaan');
});
test('score per hele opgave: eerste goed, fout, hint, opnieuw en dubbeltelling',()=>{
 const t=S.create('factoren',{a:1,b:1,c:-6});
 let first=S.submit(S.initial(t),['x+2','x-3']);assert.deepEqual(first.events,[{type:'assessed'}]);assert.equal(first.state.help,true);
 assert.deepEqual(run(t,first.state).events,[{type:'completed',independent:false}]);
 const hint=S.hint(S.initial(t));assert.equal(hint.state.help,true);
 assert.deepEqual(run(t,hint.state).events,[{type:'assessed'},{type:'completed',independent:false}]);
 let late=S.advance(S.submit(S.initial(t),answers(t,0)).state);
 late=S.submit(late,['x=2','x=2']).state;
 assert.deepEqual(run(t,late).events,[{type:'completed',independent:false}],'fout na een correcte eerste stap telt met hulp');
 let lateHint=S.advance(S.submit(S.initial(t),answers(t,0)).state);lateHint=S.hint(lateHint).state;
 assert.deepEqual(run(t,lateHint).events,[{type:'completed',independent:false}],'hint na een correcte eerste stap telt met hulp');
 const done=run(t).state;assert.equal(S.hint(done).state.help,false,'hint na goedkeuring verandert score niet');
 assert.deepEqual(run(t,S.restart(done)).events,[],'herhalen blijft dezelfde afgeronde opgave');
 assert.deepEqual(run(t,S.restart(S.initial(t))).events,[{type:'assessed'},{type:'completed',independent:false}]);
});
test('elke stap heeft vier oplopende hints; status blijft per stap bewaard',()=>{
 for(const kind of ['factoren','kwadraat','abc']){
  const t=S.create(kind,{a:1,b:6,c:5});let state=S.initial(t);
  for(let i=0;i<t.stages.length;i++){
   const seen=[];for(let h=0;h<4;h++){const r=S.hint(state);state=r.state;seen.push(r.message);assert.equal(state.hints[i],h+1);}
   assert.equal(new Set(seen).size,4);assert.match(seen[3],/^Antwoord:/);
   const r=S.submit(state,answers(t,i));state=S.advance(r.state);
  }
  assert.ok(state.hints.every(h=>h===4));assert.ok(state.done);assert.ok(state.help);
 }
});
