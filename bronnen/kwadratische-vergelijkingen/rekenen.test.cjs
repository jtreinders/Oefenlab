const {test}=require('node:test');
const assert=require('node:assert/strict');
const Q=require('../../site/wiskunde/kwadratische-vergelijkingen/rekenen.js');
test('discriminant, dubbele wortel, geen wortels, breuken en lineaire gevallen',()=>{
 for(const [a,b,c,D,roots] of [[1,-1,-6,25,[-2,3]],[1,2,1,0,[-1]],[1,0,1,-4,[]],[2,-1,0,1,[0,.5]],[-2,0,8,64,[-2,2]]]){const r=Q.solve(a,b,c);assert.equal(r.D,D);assert.deepEqual(r.roots,roots);}
 assert.deepEqual(Q.solve(0,2,1).roots,[-.5]);assert.equal(Q.solve(0,0,0).infinite,true);assert.equal(Q.solve(NaN,1,2).valid,false);
});
test('alle generatoren: 7000 reproduceerbare opgaven, substitutie, variatie en stappen',()=>{
 let seed=144;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
 for(const kind of ['factoren','kwadraat','abc','herleiden','bordjes','gemeenschappelijk','merkwaardig']){
 const seen=new Set();for(let i=0;i<1000;i++){
 const p=Q.generate(kind,rng);seen.add(p.question);assert.ok(p.steps.length>=3);
 // Evalueer alleen de vertrouwde generatoruitvoer; controleer de getoonde vergelijking onafhankelijk van de wortelberekening.
 const evaluate=(text,z)=>Function('z','return '+text.replaceAll('−','-').replaceAll('²','**2').replaceAll('x','z').replace(/(\d)(z|\()/g,'$1*$2').replace(/\)(\(|z)/g,')*$1'))(z);
 const [left,right]=p.question.split('=');
 for(const z of [-7,-.5,0,2,8])assert.ok(Math.abs(evaluate(left,z)-evaluate(right,z)-(p.a*z*z+p.b*z+p.c))<1e-8,p.question);

 assert.ok(p.a!==0);assert.ok(p.roots.length>=1);for(const r of p.roots)assert.ok(Math.abs(p.a*r*r+p.b*r+p.c)<1e-9);
 assert.equal(Q.check(p.roots.map(String).reverse(),p.roots).correct,true);
 if(kind==='gemeenschappelijk')assert.ok(p.roots.includes(0));
 }assert.ok(seen.size>=10,kind);
 }
});
test('antwoordcontrole weigert leeg, ongeldige getallen, dubbele en verkeerde oplossingen',()=>{
 for(const input of [['',''],['2','2'],['2','NaN'],['2','Infinity'],['-2','3']])assert.equal(Q.check(input,[-3,2]).correct,false);
 assert.equal(Q.check(['2','-3'],[-3,2]).correct,true);assert.equal(Q.check(['','-1'],[-1]).correct,true);assert.equal(Q.check(['-1','-1'],[-1]).correct,false);
});
test('score: eerste goed, hulp, herstel, herhaling en hint na afronden',()=>{
 const fresh=()=>({total:0,independent:0,helped:0,help:false,checked:false,done:false});
 let s=Q.score(fresh(),'check',true);assert.equal(s.independent,1);assert.equal(s.total,1);assert.deepEqual(Q.score(s,'check',true),s);assert.deepEqual(Q.score(s,'hint'),s);
 s=Q.score(Q.score(fresh(),'hint'),'check',true);assert.equal(s.helped,1);assert.equal(s.independent,0);
 s=Q.score(Q.score(fresh(),'check',false),'check',true);assert.equal(s.helped,1);assert.equal(s.total,1);
});
