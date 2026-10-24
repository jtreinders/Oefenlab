const {test}=require('node:test'),assert=require('node:assert/strict');
const M=require('../../site/wiskunde/kwadratische-vergelijkingen/methodekeuze.js');
const G=require('../../site/wiskunde/kwadratische-vergelijkingen/grafieken.js');
test('methodekeuze onderscheidt geldig, efficiënt en niet rechtstreeks toepasbaar',()=>{
 for(const coefficients of [{a:1,b:2,c:-1},{a:2,b:1,c:-1},{a:1,b:0,c:1},{a:1,b:2,c:1}]){
  assert.ok(M.assess(coefficients,'abc-formule').valid);
  assert.ok(M.assess(coefficients,'kwadraat-afsplitsen').valid);
 }
 assert.deepEqual([M.assess({a:1,b:2,c:-1},'ontbinden').valid,M.assess({a:1,b:2,c:-1},'ontbinden').efficient],[true,false]);
 assert.equal(M.assess({a:1,b:0,c:1},'ontbinden').valid,false);
 assert.equal(M.assess({a:1,b:2,c:2},'worteltrekken').valid,false);
 assert.equal(M.assess({a:1,b:0,c:1},'worteltrekken').valid,true);
 assert.equal(M.assess({a:1,b:2,c:1},'worteltrekken').valid,true);
 let seed=150;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
 for(const kind of M.METHODS)for(let i=0;i<1000;i++){
  const p=M.create(kind,rng);assert.ok(p.acceptedMethods.includes(p.recommended));
  for(const method of M.METHODS)assert.equal(p.acceptedMethods.includes(method),M.assess(p.coefficients,method).valid);
  for(const x of p.solution.roots)assert.ok(Math.abs(p.coefficients.a*x*x+p.coefficients.b*x+p.coefficients.c)<1e-8);
 }
});
test('4000 grafieken: beide richtingen, alle aantallen en sliderbereik binnen vaste assen',()=>{
 let seed=150;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32),seen=new Set();
 for(let i=0;i<4000;i++){
  const p=G.generate(rng),{a,b,c}=p.coefficients;seen.add(a+':'+p.answer);
  assert.equal(p.answer,G.analyze(a,b,c,p.level).count);
  for(const point of p.info.intersections)assert.ok(Math.abs(a*point.x**2+b*point.x+c-p.level)<1e-8);
  const v=G.bounds(p.info);assert.ok(v.ymin<=p.info.vertex.y&&v.ymax>=p.level);
  assert.equal((G.plot(a,b,c,p.level,{reveal:true}).svg.match(/class="snijpunt"/g)||[]).length,p.answer);
 }
 assert.equal(seen.size,6);
});
