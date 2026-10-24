const {test}=require('node:test'),assert=require('node:assert/strict');
const G=require('../../site/wiskunde/kwadratische-vergelijkingen/niveaus.js');
const E=require('../../site/wiskunde/kwadratische-vergelijkingen/exact.js');
const S=require('../../site/wiskunde/kwadratische-vergelijkingen/tussenstappen.js');
const f=(n,d=1n)=>[BigInt(n),BigInt(d)];
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const minus=(a,b)=>add(a,[-b[0],b[1]]);
// Zet nette notatie (−, x², (…)², x(…), 2(…)) om naar JavaScript; alleen voor vertrouwde generatoruitvoer.
function notatieNaarJs(text){
 let s=text.replaceAll('−','-').replace(/\s/g,''),prev;
 do{prev=s;s=s.replace(/\(([^()]*)\)²/g,'(($1)*($1))');}while(s!==prev);
 s=s.replaceAll('x²','(x*x)').replace(/(\d|\)|x)(?=x|\()/g,'$1*');
 return s.replace(/x/g,'z');
}
function evalTrusted(text,x){
 const s=notatieNaarJs(text);
 assert.match(s,/^[\dz+\-*/().\s]+$/);return Function('z','return '+s)(x);
}
for(const level of ['basis','gevorderd','uitdaging'])for(const kind of G.kinds)test(level+'/'+kind+': 1000 onafhankelijke controles',()=>{
 let seed=2345;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),cases=new Set(),features=new Set();
 for(let i=0;i<1000;i++){
  const p=G.generate(kind,level,rng),coefs=p.left.map((x,j)=>minus(f(...x),f(...p.right[j]))),[c,b,a]=coefs;
  const D=minus(mul(b,b),mul(f(4),mul(a,c))),expected=D[0]<0n?0:D[0]===0n?1:2;
  assert.equal(p.exactRoots.length,expected,p.question);cases.add(expected);
  const [left,right]=p.question.split('=');assert.ok(right!==undefined);
  for(const x of [-3,-.5,0,1,4]){
   const actual=evalTrusted(left,x)-evalTrusted(right,x),independent=Number(a[0])/Number(a[1])*x*x+Number(b[0])/Number(b[1])*x+Number(c[0])/Number(c[1]);
   assert.ok(Math.abs(actual-independent)<1e-8,p.question);
  }
  const distinct=new Set();
  for(const root of p.exactRoots){
   const r=E.parse(root);distinct.add(JSON.stringify(r));const u=f(...r.a),v=f(...r.b),n=f(r.n);
   const constant=add(add(mul(a,add(mul(u,u),mul(mul(v,v),n))),mul(b,u)),c);
   const radical=mul(add(mul(f(2),mul(a,u)),b),v);
   assert.equal(constant[0],0n,p.question+' / '+root);assert.equal(radical[0],0n);
   if(r.b[0])features.add('irrationaal');else if(r.a[1]!==1)features.add('rationale breuk');
  }
  assert.equal(distinct.size,expected,'verschillende oplossingen');
  if(p.denominator>1)features.add('breukcoëfficiënten');
  for(const [j,label] of [[0,'c<0'],[1,'b<0'],[2,'a<0']])if(coefs[j][0]<0n)features.add(label);
  if(p.needsRewrite)features.add('herleiden');
  assert.ok(p.question.length<130,'leesbare formule');assert.ok(Math.max(Math.abs(p.a),Math.abs(p.b),Math.abs(p.c))<=100);
  if(['factoren','kwadraat','abc'].includes(kind)){
   const t=S.create(kind,p);let state=S.initial(t),events=[];
   for(let j=0;j<t.stages.length;j++){
    const values=t.stages[j].labels.map((_,k)=>t.stages[j].answers[k]??''),r=S.submit(state,values);
    events.push(...r.events);assert.equal(r.result.correct,true,kind+'/'+level+'/'+t.stages[j].id+' '+p.question+' '+r.result.feedback);state=S.advance(r.state);
   }assert.ok(state.done);assert.deepEqual(events,[{type:'assessed'},{type:'completed',independent:true}]);
  }
 }
 if(level!=='basis'){
  assert.ok(features.has('breukcoëfficiënten'));
  assert.ok(features.has('a<0')&&features.has('b<0')&&(kind==='gemeenschappelijk'||features.has('c<0')),[...features].join());
  if(!['factoren','gemeenschappelijk','merkwaardig'].includes(kind)){
   assert.deepEqual([...cases].sort(),[0,1,2]);assert.ok(features.has('irrationaal'));assert.ok(features.has('rationale breuk'));
  }
  if(level==='uitdaging')assert.ok(features.has('herleiden'));
 }
});
test('irrationale wortelvergelijkingen, schaal, volgorde, breuken en foutgevallen',()=>{
 const t=S.create('kwadraat',{a:2,b:2,c:-1}),i=t.stages.findIndex(s=>s.id==='wortels');
 for(const values of [['2x+1=√3','2x+1=-sqrt(3)'],['x=(-1-sqrt(3))/2','x=(-1+√3)/2'],['sqrt(3)/2=x+1/2','-sqrt(3)/2=x+1/2']])assert.equal(S.evaluate(t,i,values).correct,true,values.join(';'));
 assert.equal(S.evaluate(t,i,['2x+1=√3','2x+1=√3']).correct,false);
 assert.equal(S.evaluate(t,i,['x²=3','x=-sqrt(3)']).correct,false);
});
