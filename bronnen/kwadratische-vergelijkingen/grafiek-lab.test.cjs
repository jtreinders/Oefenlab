const {test}=require('node:test'),assert=require('node:assert/strict');
const G=require('../../site/wiskunde/kwadratische-vergelijkingen/grafiek-rekenen.js');
const B=require('../../site/wiskunde/kwadratische-vergelijkingen/grafiek-beeld.js');
const T=require('../../site/wiskunde/kwadratische-vergelijkingen/grafiek-taken.js');
const S=require('../../site/wiskunde/kwadratische-vergelijkingen/tussenstappen.js');
function random(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);}
const f=(n,d=1)=>[BigInt(n),BigInt(d)],add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b));
const close=(a,b,label)=>assert.ok(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),label+': '+a+' / '+b);
test('formule-invoer: machten, decimalen, breuken, scientific en ongeldige syntaxis',()=>{
 for(const text of ['y=2x²-4x-6','2*x^2 - 4*x - 6','f(x) = (2x-2)(x+1)-4x-4'])assert.deepEqual(G.parseFormula(text),G.coefficients(2,-4,-6));
 assert.deepEqual(G.parseFormula('y = 0,1x² + 0.6x + 0.9'),G.coefficients('1/10','3/5','9/10'));
 assert.deepEqual(G.parseFormula('y=1e-6*x^2'),G.coefficients('1/1000000',0,0));
 assert.equal(G.analyze(G.parseFormula('y=0.1x²+0.6x+0.9')).count,1,'decimalenraakpunt exact bepaald');
 for(const text of ['','y=','x³','x^3','1/x','sqrt(x)','y=alert(1)','x²=2x','1/0','1000001x²','0.0000001x²','1e99x²'])assert.throws(()=>G.parseFormula(text),text);
 assert.throws(()=>G.coefficients('',1,2));assert.throws(()=>G.analyze({a:1,b:0,c:0},Infinity));
});
test('12000 grafieken: onafhankelijke rationale D, top, symmetrie, wortels en automatisch venster',()=>{
 const rng=random(4190),pick=xs=>xs[Math.floor(rng()*xs.length)],seen=new Set();
 for(let i=0;i<12000;i++){
  const sign=pick([-1,1]),A=pick([[1,1000000],[1,1000],[1,1],[10,1],[100000,1]]),h2=pick([-2,-1,0,1,2]),v=pick([-2,-1,0,1,2]),q=pick([-4,-1,0,1,4]);
  const a=[sign*A[0],A[1]],b=[-sign*A[0]*h2,A[1]],c=[sign*A[0]*h2*h2+4*v*A[1],4*A[1]],k=[v*A[1]+sign*A[0]*q,A[1]],coef={a,b,c};
  const r=G.analyze(coef,k),D=sub(mul(f(...b),f(...b)),mul(f(4),mul(f(...a),sub(f(...c),f(...k))))),actualD=r.exact.D.split('/').map(BigInt);
  assert.equal(actualD[0]*D[1],D[0]*(actualD[1]||1n));
  assert.equal(r.count,q<0?0:q===0?1:2);seen.add(sign+':'+r.count);close(r.axis,h2/2,'symmetrie');close(r.vertex.y,v,'top');
  const expected=q<0?[]:q===0?[h2/2]:[h2/2-Math.sqrt(q),h2/2+Math.sqrt(q)];
  r.intersections.forEach((p,j)=>close(p.x,expected[j],'snijpunt onafhankelijk uit topvorm'));
  const view=G.bounds([coef],k,true);assert.ok(G.validView(view));
  for(const point of [{x:h2/2,y:v},...r.intersections,...G.analyze(coef,0).intersections])assert.ok(point.x>=view.xmin&&point.x<=view.xmax&&point.y>=view.ymin&&point.y<=view.ymax,'bijzonder punt binnen venster');
 }
 assert.equal(seen.size,6);
});
test('extremen, vrijwel raakpunten, lineaire randgevallen en begrensde zoom',()=>{
 for(const coef of [G.coefficients('0.000001','1000000','-1000000'),G.coefficients('1000000','-1000000','250000'),G.coefficients('1000000','1/1000000000000000','0')]){
  const r=G.analyze(coef),view=G.bounds([coef],0);assert.ok(G.validView(view));assert.ok(r.vertex);const svg=B.draw([coef],0,{view,reveal:true}).svg;assert.doesNotMatch(svg,/(?:NaN|Infinity)/);
  let z=view;for(let i=0;i<500;i++)z=G.zoom(z,.5);assert.ok(G.validView(z));for(let i=0;i<500;i++)z=G.zoom(z,2);assert.ok(G.validView(z));
 }
 assert.equal(G.analyze({a:0,b:2,c:1}).count,1);assert.equal(G.analyze({a:0,b:0,c:1},1).count,Infinity);assert.equal(G.analyze({a:0,b:0,c:1}).count,0);
});
test('SVG bevat schaal, verborgen voorspellingen, clipping en mathematisch juiste Béziersegmenten',()=>{
 for(const a of [-4,-1,1,4])for(const b of [-4,0,4]){
  const coef={a,b,c:-2},view=G.bounds([coef],1,true),plot=B.draw([coef],1,{view,width:700,height:440,reveal:false,prefix:'test'});
  assert.match(plot.svg,/<text /);assert.match(plot.svg,/<desc /);assert.match(plot.svg,/clipPath/);assert.doesNotMatch(plot.svg,/class="snijpunt"/);assert.doesNotMatch(plot.svg,/class="nulpunt"/);
  const path=/class="parabool" d="([^"]*)"/.exec(plot.svg)[1],segments=[...path.matchAll(/M([\d.e+\-]+) ([\d.e+\-]+) Q([\d.e+\-]+) ([\d.e+\-]+) ([\d.e+\-]+) ([\d.e+\-]+)/g)];assert.ok(segments.length);
  for(const match of segments){const [x0,y0,xc,yc,x1,y1]=match.slice(1).map(Number);for(const t of [.25,.5,.75]){const px=(1-t)**2*x0+2*(1-t)*t*xc+t*t*x1,py=(1-t)**2*y0+2*(1-t)*t*yc+t*t*y1,x=view.xmin+(px-68)/(700-88)*(view.xmax-view.xmin),expected=24+(view.ymax-(a*x*x+b*x-2))/(view.ymax-view.ymin)*(440-72);assert.ok(Math.abs(py-expected)<.001,'zichtbare curve past bij onafhankelijke functie');}}
  const revealed=B.draw([coef],1,{view,reveal:true,showAxis:true,showVertex:true});assert.equal((revealed.svg.match(/class="snijpunt"/g)||[]).length,G.analyze(coef,1).count);
 }
});
for(const type of ['snijpunten','top','verband'])for(const level of ['basis','gevorderd','uitdaging'])test(type+'/'+level+': 1000 gecontroleerde grafiekoefeningen',()=>{
 const rng=random(4209),counts=new Set();for(let i=0;i<1000;i++){
  const task=T.create(type,level,rng),D=task.b*task.b-4*task.a*(task.c-task.k);counts.add(D<0?0:D===0?1:2);
  close(-task.b/(2*task.a),task.h,'top-x');close(task.a*task.h**2+task.b*task.h+task.c,task.v,'top-y');
  let state=S.initial(task),events=[];for(let j=0;j<task.stages.length;j++){const values=task.stages[j].labels.map((_,k)=>task.stages[j].answers[k]??''),r=S.submit(state,values);assert.equal(r.result.correct,true,r.result.feedback);events.push(...r.events);state=S.advance(r.state);}
  assert.deepEqual(events,[{type:'assessed'},{type:'completed',independent:true}]);assert.deepEqual(S.submit(state,task.stages.at(-1).answers).events,[]);
 }assert.deepEqual([...counts].sort(),[0,1,2]);
});
test('fout, hint, herkansen en equivalentie in grafische toepassingen',()=>{
 const t=T.create('verband','basis',()=>.8);let state=S.initial(t);const wrong=String((Number(t.stages[0].answers[0])+1)%3);
 state=S.submit(state,[wrong]).state;state=S.submit(state,t.stages[0].answers).state;state=S.advance(state);
 assert.ok(state.help);assert.equal(S.evaluate(t,1,['x=1']).correct,false);
 const equation=t.stages[1].answers[0].split('=');assert.equal(S.evaluate(t,1,['2*('+equation[0]+')=2*('+equation[1]+')']).correct,true);
 const top=T.create('top','gevorderd',()=>.7);let h=S.hint(S.initial(top)).state;assert.ok(h.help);assert.equal(S.evaluate(top,0,['999','999']).correct,false);
});
test('contrast van tekst, assen en zes onderscheiden curves tegen wit',()=>{
 const luminance=hex=>{const rgb=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};
 for(const color of [...B.colors,'#16233b','#42526b','#965516'])assert.ok(1.05/(luminance(color)+.05)>=4.5,color);
 assert.equal(new Set(B.dashes).size,6,'lijnstijlen geven onderscheid naast kleur');
});
