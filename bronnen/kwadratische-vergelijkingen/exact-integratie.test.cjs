const {test}=require('node:test');
const assert=require('node:assert/strict');
const Q=require('../../site/wiskunde/kwadratische-vergelijkingen/rekenen.js');
const E=require('../../site/wiskunde/kwadratische-vergelijkingen/exact.js');
test('7000 generatoropgaven door de exacte integratiecontrole',()=>{
 let seed=147;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
 for(const kind of ['herleiden','bordjes','gemeenschappelijk','merkwaardig','factoren','kwadraat','abc']){
  for(let i=0;i<1000;i++){
   const p=Q.generate(kind,rng);
   assert.equal(E.checkQuadraticAnswers(p,p.roots.map(String).reverse()).correct,true,JSON.stringify(p));
   assert.equal(E.checkQuadraticAnswers(p,['999','998']).correct,false);
  }
 }
});
test('exacte breuken, negatieve a, nul/een/twee reële oplossingen, irrationale wortels',()=>{
 for(const [a,b,c,answers] of [[1,0,1,[]],[4,4,1,['-1/2']],[2,1,-1,['1/2','-1']],[-2,-1,1,['-1','2/4']],[1,0,-2,['√8/2','-sqrt(2)']],[1,-2,-1,['1+√2','1-sqrt(2)']],[1,-1,-1,['(1+√5)/2','(1-√5)/2']]]){
  assert.equal(E.checkQuadraticAnswers({a,b,c},answers).correct,true,answers.join(','));
 }
 for(const [x,y] of [['sqrt(8)','2√2'],['3/4-√3/2','(3-2√3)/4'],['sqrt(2)*sqrt(2)','2'],['√2-√2','0'],['−3/4','-6/8']])assert.equal(E.equivalent(x,y),true,x);
 for(const answers of [['1/2','1/2'],['0.5','-1'],['1/2'],['NaN','-1'],['1/0','-1']])assert.equal(E.checkQuadraticAnswers({a:2,b:1,c:-1},answers).correct,false);
});
test('gedocumenteerde grenzen en ongeldige invoer',()=>{
 for(const s of ['0,5','0.5','x=2','±√2','2^3','sqrt(-1)','sqrt(1/2)','1/sqrt(2)','sqrt(2)+sqrt(3)','sqrt(2)*sqrt(3)','sqrt(1000001)','1/0','(','<script>','a'.repeat(121)])assert.throws(()=>E.parse(s),s);
});
