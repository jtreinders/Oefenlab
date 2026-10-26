const {test}=require('node:test');
const assert=require('node:assert/strict');
const Q=require('../../site/wiskunde/kwadratische-vergelijkingen/rekenen.js');
const E=require('../../site/wiskunde/kwadratische-vergelijkingen/exact.js');
// Zet nette notatie (−, x², (…)², x(…), 2(…)) om naar JavaScript; alleen voor vertrouwde generatoruitvoer.
function notatieNaarJs(text){
 let s=text.replaceAll('−','-').replace(/\s/g,''),prev;
 do{prev=s;s=s.replace(/\(([^()]*)\)²/g,'(($1)*($1))');}while(s!==prev);
 s=s.replaceAll('x²','(x*x)').replace(/(\d|\)|x)(?=x|\()/g,'$1*');
 return s.replace(/x/g,'z');
}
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
 const evaluate=(text,z)=>{const js=notatieNaarJs(text);assert.match(js,/^[\dz+\-*/().]+$/,text);return Function('z','return '+js)(z);};
 const [left,right]=p.question.split('=');
 for(const z of [-7,-.5,0,2,8])assert.ok(Math.abs(evaluate(left,z)-evaluate(right,z)-(p.a*z*z+p.b*z+p.c))<1e-8,p.question);

 assert.ok(p.a!==0);assert.ok(p.roots.length>=1);for(const r of p.roots)assert.ok(Math.abs(p.a*r*r+p.b*r+p.c)<1e-9);
 assert.equal(Q.check(p.roots.map(String).reverse(),p.roots).correct,true);
 assert.equal(E.checkQuadraticAnswers(p,p.roots.map(r=>String(r)+'/1').reverse()).correct,true);
 assert.equal(E.checkQuadraticAnswers(p,['999','998']).correct,false);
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

test('exacte parser: equivalente breuken, tekens, wortels en wortelbewerkingen',()=>{
 for(const [a,b] of [['-3/4','6/-8'],['−2','-2'],['sqrt(8)','2√2'],['(1+sqrt(5))/2','1/2+√5/2'],['3/4-√3/2','(3-2sqrt(3))/4'],['(1+sqrt(2))*(1-sqrt(2))','-1'],['sqrt(0)','0'],['sqrt(9)','3'],['sqrt(2)-sqrt(2)+sqrt(3)','sqrt(3)']])assert.equal(E.equivalent(a,b),true,`${a} = ${b}`);
 assert.equal(E.equivalent('1/2','2/3'),false);
});
test('nul, één en twee reële oplossingen, inclusief negatieve a en gebroken wortels',()=>{
 for(const [a,b,c,answers] of [[1,0,1,[]],[1,0,0,['0']],[4,4,1,['-1/2']],[2,1,-1,['1/2','-1']],[1,0,-2,['√2','-sqrt(2)']],[1,-1,-1,['(1+√5)/2','(1-√5)/2']],[-2,0,4,['√2','-√2']]]){
  assert.equal(E.checkQuadraticAnswers({a,b,c},answers).correct,true);
  const roots=Q.solve(a,b,c).roots;assert.equal(roots.length,answers.length);
  for(const r of roots)assert.ok(Math.abs(a*r*r+b*r+c)<1e-12);
  assert.equal(E.checkQuadraticAnswers({a,b,c},[...answers,'0']).correct,false);
 }
 assert.equal(E.checkQuadraticAnswers({a:1,b:0,c:-2},['1.414','-1.414']).correct,false);
 assert.equal(E.checkQuadraticAnswers({a:1,b:0,c:-2},['1,41','-1,41'],'afgerond').correct,true);
 assert.equal(E.checkQuadraticAnswers({a:1,b:2,c:1},['-1','-1']).correct,false);
 assert.equal(E.checkQuadraticAnswers({a:1,b:0,c:-2},['√2','√2']).correct,false);
});
test('parsergrenzen: ongeldige en nog niet ondersteunde notaties',()=>{
 for(const s of ['', '1/0', '(1+2', 'x=2', '±sqrt(2)', '1,5', '1.5', '1e2', '2^3', 'NaN', 'Infinity', 'sqrt(-1)', 'sqrt(1/2)', '1/sqrt(2)', 'sqrt(2)+sqrt(3)', 'sqrt(2)*sqrt(3)', 'sqrt(sqrt(2))', 'sqrt(1000001)', '9007199254740992', '1'.repeat(121), '<script>', 'alert(1)'])assert.throws(()=>E.parse(s),undefined,s);
 for(const coefficients of [{a:0,b:1,c:1},{a:0.5,b:1,c:0},{a:NaN,b:0,c:0}])assert.throws(()=>E.checkQuadraticAnswers(coefficients,[]));
});
