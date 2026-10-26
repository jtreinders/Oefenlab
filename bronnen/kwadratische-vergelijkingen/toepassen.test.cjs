const {test}=require('node:test'),assert=require('node:assert/strict');
const T=require('../../site/wiskunde/kwadratische-vergelijkingen/toepassen.js');
const E=require('../../site/wiskunde/kwadratische-vergelijkingen/exact.js');
const S=require('../../site/wiskunde/kwadratische-vergelijkingen/tussenstappen.js');
const M=require('../../site/wiskunde/kwadratische-vergelijkingen/methodekeuze.js');
function random(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);}
function solve(task,state=S.initial(task)){
 const events=[];while(true){const s=task.stages[state.index],values=s.labels.map((_,i)=>s.answers[i]??'');const r=S.submit(state,values);assert.equal(r.result.correct,true,s.title+': '+r.result.feedback+' '+JSON.stringify(values));events.push(...r.events);state=r.state;if(state.index===task.stages.length-1)break;state=S.advance(state);}return {state,events};
}
const f=(n,d=1n)=>[BigInt(n),BigInt(d)],add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
for(const type of ['oppervlakte','beweging','opbrengst'])for(const level of ['basis','gevorderd','uitdaging'])test(type+'/'+level+': 1000 onafhankelijke model- en domeincontroles',()=>{
 const rng=random(3105),seen=new Set();for(let i=0;i<1000;i++){
  const t=T.context(type,level,rng),m=t.meta;let a,b,c;
  if(type==='oppervlakte'){a=1;b=m.d+4*m.w;c=4*m.w*m.w+2*m.d*m.w-m.area;assert.ok(m.area>0);}
  if(type==='beweging'){a=-m.g;b=2*m.g*m.t0;c=m.h0-m.target;assert.ok(m.target>=0);}
  if(type==='opbrengst'){a=-m.k;b=m.B-m.k*m.p0;c=m.p0*m.B-m.target;assert.ok(m.target>=0);}
  assert.deepEqual([t.a,t.b,t.c],[a,b,c]);const D=b*b-4*a*c;assert.equal(t.roots.length,D<0?0:D===0?1:2);
  for(const text of t.roots){const r=E.parse(text),u=f(...r.a),v=f(...r.b),n=f(r.n);
   const constant=add(add(mul(f(a),add(mul(u,u),mul(mul(v,v),n))),mul(f(b),u)),f(c));
   const radical=mul(add(mul(f(2*a),u),f(b)),v);assert.equal(constant[0],0n);assert.equal(radical[0],0n);
  }
  const independent=t.roots.filter(s=>{const r=E.parse(s),x=r.a[0]/r.a[1]+r.b[0]/r.b[1]*Math.sqrt(r.n);return type==='oppervlakte'?x>0:type==='beweging'?x>=0:x>=0&&m.B-m.k*x>=0;});
  assert.deepEqual(t.validRoots,independent);seen.add(t.validRoots.length+'/'+t.roots.length);
  if(t.mode==='afgerond')for(const text of independent){const n=T.number(text),scale=10**t.decimals,expected=Math.sign(n)*Math.floor(Math.abs(n)*scale+.5)/scale;assert.equal(T.rounded(text,t.decimals),expected,'afronden onafhankelijk gecontroleerd');}
  assert.deepEqual(solve(t).events,[{type:'assessed'},{type:'completed',independent:true}]);
 }
 if(type==='oppervlakte')assert.ok(seen.has('1/2'),'negatieve lengte moet afvallen');
 if(type==='beweging'&&level!=='basis')assert.ok(seen.has('0/0'),'onbereikbare hoogte');
 if(type==='beweging'&&level==='uitdaging')assert.ok(seen.has('1/2'),'negatieve tijd moet afvallen');
});
test('model-equivalentie, alle algebraïsche wortels, domein en eenheid apart beoordelen',()=>{
 const t=T.context('oppervlakte','basis',()=>0),[negative,positive]=t.roots.map(T.number).sort((a,b)=>a-b);
 assert.equal(T.modelEquation('2*('+t.model.split('=')[0]+') = 2*('+t.model.split('=')[1]+')',t).correct,true);
 assert.equal(T.modelEquation('x=2',t).correct,false);
 assert.equal(t.stages[1].assess([String(positive),'']).correct,false,'negatieve wiskundige oplossing nog nodig');
 assert.equal(t.stages[2].assess([String(negative),'','buiten']).correct,false,'negatieve lengte niet geldig');
 assert.equal(t.stages[2].assess([String(positive),'','alle']).correct,false,'reden moet bij selectie passen');
 assert.equal(t.stages[3].assess([String(positive),'','m²']).correct,false,'gevraagd is lengte');
 assert.equal(t.stages[3].assess([String(positive),'','m']).correct,true);
});
test('exact en afgerond gescheiden, komma/punt, nauwkeurigheid en volgorde',()=>{
 const roots=['1+sqrt(2)','1-sqrt(2)'];
 assert.equal(T.exactSet(['2.41','-0.41'],roots,'afgerond',2).correct,true);
 assert.equal(T.exactSet(['-0,41','2,41'],roots,'afgerond',2).correct,true);
 assert.equal(T.exactSet(['2.4','-0.4'],roots,'afgerond',2).correct,false);
 assert.equal(T.exactSet(['sqrt(2)+1','1-√2'],roots).correct,true);
 assert.equal(T.exactSet(['2.41','-0.41'],roots).valid,false,'exacte opgave keurt benadering niet goed');
 assert.equal(T.exactSet(roots,roots,'afgerond',2).valid,false,'hier is decimale invoer gevraagd');
 assert.equal(T.exactSet(['geen',''],[]).correct,true);
});
for(const level of ['basis','gevorderd','uitdaging'])test('methode kiezen, onderbouwen en oplossen: 1000 '+level,()=>{
 const rng=random(3137);for(let i=0;i<1000;i++){
  const t=T.method(level,rng);assert.deepEqual(solve(t).events,[{type:'assessed'},{type:'completed',independent:true}]);
  for(const method of M.METHODS){const assess=M.assess(t,method);if(!assess.valid)continue;
   const copy=T.method(level,rng,t),reason=T.validReasons(method,t)[0];let s=S.submit(S.initial(copy),[method,reason,'Een eigen toelichting.']);assert.equal(s.result.correct,true);
   assert.match(s.result.feedback,/Andere correcte/);assert.deepEqual(solve(copy,S.advance(s.state)).events,[{type:'completed',independent:true}],'ook omslachtige maar geldige methode blijft zelfstandig');
  }
 }
});
test('methodefouten, onderbouwing, efficiënt versus geldig, late fout en hints',()=>{
 const t=T.method('basis',Math.random,{a:1,b:2,c:-1});
 assert.equal(t.stages[0].assess(['worteltrekken','geenx','']).correct,false);
 assert.equal(t.stages[0].assess(['abc-formule','geenx','']).correct,false);
 const correct=t.stages[0].assess(['ontbinden','reeel','']);assert.equal(correct.correct,true);assert.match(correct.feedback,/omslachtig/);
 let r=S.submit(S.initial(t),['abc-formule','algemeen','']);let state=S.advance(r.state);
 state=S.submit(state,['999']).state;assert.deepEqual(solve(t,state).events,[{type:'completed',independent:false}]);
 const h=S.hint(S.initial(T.context()));assert.equal(solve(h.state.task,h.state).events.at(-1).independent,false);
 const done=solve(T.context()).state;assert.deepEqual(solve(done.task,S.restart(done)).events,[]);
});
for(const level of ['basis','gevorderd','uitdaging'])test('gemengde reeks: vormen en oplossingsgevallen geschud op '+level,()=>{
 const rng=random(3191),orders=new Set();for(let i=0;i<1000;i++){
  const rows=T.mixed(level,14,rng);assert.equal(rows.length,14);orders.add(rows.map(p=>p.kind).join(','));
  assert.ok(new Set(rows.map(p=>p.kind)).size>=5);
  if(level!=='basis')assert.deepEqual([...new Set(rows.map(p=>p.exactRoots.length))].sort(),[0,1,2]);
  assert.deepEqual(rows.map(p=>p.position),Array.from({length:14},(_,i)=>i+1));
 }assert.ok(orders.size>900,'geen vaste categoriecyclus');
});
