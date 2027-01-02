/* Geen npm nodig. Extern orakel: eigen breuken en shunting-yard-evaluatie van
   de getoonde formuletekst. Geen productierekenfuncties voor modelcorrectheid. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),src=path.join(root,'bronnen/toetslab/src');
function context(){const warnings=[];const c=vm.createContext({window:{addEventListener(){}},document:{querySelector(){return{}}},localStorage:{getItem(){return null}},console:{warn(...x){warnings.push(x)},error(...x){throw Error(x.join(' '))}}});vm.runInContext(fs.readFileSync(path.join(src,'engine.js'),'utf8'),c);for(const f of fs.readdirSync(path.join(src,'modellen')).sort())vm.runInContext(fs.readFileSync(path.join(src,'modellen',f),'utf8'),c);for(const f of fs.readdirSync(path.join(src,'banken')).filter(f=>f.endsWith('.js')))vm.runInContext(fs.readFileSync(path.join(src,'banken',f),'utf8'),c);return {c,warnings};}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r;}return a||1n;}
class F{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('nulnoemer');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);this.n=n/g;this.d=d/g;}
 add(b){return new F(this.n*b.d+b.n*this.d,this.d*b.d)}
 neg(){return new F(-this.n,this.d)}
 sub(b){return this.add(b.neg())}
 mul(b){return new F(this.n*b.n,this.d*b.d)}
 div(b){return new F(this.n*b.d,this.d*b.n)}
 eq(b){return this.n===b.n&&this.d===b.d}
 str(){return this.d===1n?String(this.n):`${this.n}/${this.d}`}
 val(){return Number(this.n)/Number(this.d)}
 static literal(s){s=String(s).replace(/−/g,'-').replace(',','.');if(s.includes('/')){const [a,b]=s.split('/');return F.literal(a).div(F.literal(b));}const sign=s.startsWith('-')?-1n:1n;s=s.replace(/^[+-]/,'');const [a,b='']=s.split('.');return new F(sign*BigInt((a||'0')+b),10n**BigInt(b.length));}
}
const Z=new F(0),U=new F(1),T=new F(2);
function evalText(raw,v,x){
 const tokens=raw.replace(/[−–]/g,'-').replace(/,/g,'.').replace(/[×·]/g,'*').match(/\d+(?:\.\d+)?|\.\d+|[a-z]|[()+*/-]/g)||[];
 const output=[],ops=[],prec={'+':1,'-':1,'*':2,'/':2,'u-':3,'u+':3};let prev=null;
 const operator=op=>{while(ops.length&&ops.at(-1)!=='('&&(prec[ops.at(-1)]>prec[op]||(prec[ops.at(-1)]===prec[op]&&!op.startsWith('u'))))output.push(ops.pop());ops.push(op);};
 for(const t of tokens){const end=prev&&(/^[\d.]/.test(prev)||prev===v||prev===')'),start=t===v||t==='(';if(end&&start)operator('*');
  if(t===v)output.push(x);else if(/^[\d.]/.test(t))output.push(F.literal(t));else if(t==='(')ops.push(t);else if(t===')'){while(ops.at(-1)!=='('){assert(ops.length);output.push(ops.pop());}ops.pop();}else operator((t==='-'||t==='+')&&(!prev||['(','+','-','*','/'].includes(prev))?'u'+t:t);prev=t;
 }
 while(ops.length)output.push(ops.pop());const stack=[];
 for(const t of output){if(t instanceof F)stack.push(t);else if(t==='u-'||t==='u+'){const a=stack.pop();stack.push(t==='u-'?a.neg():a);}else{const b=stack.pop(),a=stack.pop();stack.push(t==='+'?a.add(b):t==='-'?a.sub(b):t==='*'?a.mul(b):a.div(b));}}
 assert.equal(stack.length,1,raw);return stack[0];
}
function externalSolve(eq,v){const [l,r]=eq.split('='),l0=evalText(l,v,Z),r0=evalText(r,v,Z),s=evalText(l,v,U).sub(l0).sub(evalText(r,v,U).sub(r0));return s.n===0n?{kind:l0.eq(r0)?'all':'none'}:{kind:'one',value:r0.sub(l0).div(s)};}
function evalTree(t,x){if(t.op==='num')return F.literal(t.value);if(t.op==='var')return x;if(t.op==='neg')return evalTree(t.arg,x).neg();const a=evalTree(t.left,x),b=evalTree(t.right,x);return t.op==='add'?a.add(b):t.op==='sub'?a.sub(b):t.op==='mul'?a.mul(b):a.div(b);}
const {c,warnings}=context(),A=c.window.ToetslabAlgebra,bank=c.window.TOETSLAB.banken.find(b=>b.id==='vergelijkingen'),score=vm.runInContext('score',c),clone=q=>JSON.parse(JSON.stringify(q));
// Losse vragen (bij1, bij2, ...) hebben geen generator en vallen buiten het orakel.
const families=bank.vragen.filter(q=>q.genereer);
assert.equal(families.length,40);assert.deepEqual(clone(families.reduce((s,q)=>(s[q.rtti]=(s[q.rtti]||0)+1,s),{})),{R:2,T1:24,T2:12,I:2});
let count=0,mutations=0,oracles=0;
function oracle(q){
 const v=q.variabele,id=q.id.slice(3);
 if(q.expressie){for(const x of [Z,U,T])assert(evalText(q.expressie,v,x).eq(evalTree(q.bron.expr,x)),q.id+' expressie/AST');
  if(q.type==='tabel')q.xs.forEach((x,i)=>assert(F.literal(q.a[i]).eq(evalText(q.expressie,v,F.literal(x))),q.id+' cel'));
  else if(q.type==='grafiek')q.a.forEach(([x,y])=>assert(F.literal(y).eq(evalText(q.expressie,v,F.literal(x))),q.id+' punt'));
  else if(id==='h06'){const good=q.opts.map(s=>[Z,U,T].every(x=>evalText(s,v,x).eq(evalText(q.expressie,v,x))));assert.equal(good.filter(Boolean).length,1);assert(good[q.a]);}
  else if(id==='t04'){const bad=q.xs.map((x,i)=>!F.literal(q.gegevenTabel[i]).eq(evalText(q.expressie,v,F.literal(x))));assert.equal(bad.filter(Boolean).length,1);assert(bad[q.a]);}
  oracles++;return;
 }
 const e=externalSolve(q.vergelijking,v),[l,r]=q.vergelijking.split('=');for(const x of [Z,U,T]){assert(evalText(l,v,x).eq(evalTree(q.bron.left,x)));assert(evalText(r,v,x).eq(evalTree(q.bron.right,x)));}
 if(id==='b04'||id==='p04')assert.equal(q.a,e.kind==='none'?0:2);
 else if(q.type==='mc'){
  if(id==='e01')assert.equal(q.a,evalText(l,v,F.literal(q.proefwaarde)).eq(evalText(r,v,F.literal(q.proefwaarde)))?0:1);
  if(id==='b05')assert(F.literal(q.opts[q.a]).eq(e.value));
  if(id==='s04'){const good=q.opts.map(s=>externalSolve(s,v).value.eq(e.value));assert.equal(good.filter(Boolean).length,1);assert(good[q.a]);}
  if(id==='c03')assert(q.opts[q.a].includes(e.value.str()+' maanden'));
  if(id==='s01')assert.equal(q.opts[q.a],`Trek ${evalText(l,v,Z).str()} af.`);
 }else if(q.type==='puntpaar'){assert(F.literal(q.a[0]).eq(e.value));assert(F.literal(q.a[1]).eq(evalText(l,v,e.value)));}
 else{assert.equal(e.kind,'one');assert(F.literal(q.a).eq(e.value),q.id+' oplossing');}
 // Ook de getoonde tussenregels onafhankelijk controleren, niet alleen q.a.
 if(q.stappenModel)for(const step of q.stappenModel)assert(externalSolve(step,v).value.eq(e.value),q.id+' modelstap');
 if(q.type==='volgorde'){
  assert.equal(q.items[0],q.vergelijking);
  for(const step of q.items)assert(externalSolve(step,v).value.eq(e.value),q.id+' volgorderegel');
  const [midLeft,midRight]=q.items[1].split('=');
  assert(evalText(midLeft,v,Z).eq(Z));assert(evalText(midRight,v,Z).eq(evalText(midRight,v,U)));
  assert.equal(q.items[2],v+' = '+e.value.str());
 }
 oracles++;
}
for(const t of families){const variants=new Set();for(const jaar of t.jaren)for(const niv of t.niv)for(let i=0;i<1000;i++){
 const seed=Math.imul(i,2654435761)>>>0,q=c.window.TOETSLAB.genereer(t,seed);count++;assert.equal(q.generatiePogingen,1,t.id+'/'+seed);assert.equal(q.reserve,false);oracle(q);variants.add(JSON.stringify([q.q,q.vergelijking,q.expressie]));
 if(i<20&&jaar===t.jaren[0]){
  const bad=clone(q);if(q.type==='mc')bad.a=(q.a+1)%q.opts.length;else if(Array.isArray(q.a)){if(Array.isArray(q.a[0]))bad.a[0][1]=F.literal(q.a[0][1]).add(U).str();else bad.a[0]=F.literal(q.a[0]).add(U).str();}else bad.a=F.literal(q.a).add(U).str();
  assert.equal(t.valideer(bad),false,t.id+' fout antwoord');mutations++;
  assert.equal(JSON.stringify(c.window.TOETSLAB.genereer(t,seed)),JSON.stringify(q),t.id+' niet deterministisch');
 }
}assert(variants.size>=20,t.id+': slechts '+variants.size+' varianten');console.log('PASS seeds '+t.id);}
assert.equal(warnings.length,0);
// Grenstoestanden uit minimum-/maximumkeuzes, zonder toevallig gunstige seeds.
const rng=A.toeval;for(let mask=0;mask<64;mask++){A.toeval=()=>{let i=0;return{int(a,b){return mask>>(i++%6)&1?b:a},kies(a){return a[this.int(0,a.length-1)]}};};for(const t of families){const q=c.window.TOETSLAB.genereer(t,0);assert.equal(q.generatiePogingen,1);oracle(q);}}A.toeval=rng;
function full(q){
 if(q.type==='mc')return q.a;if(q.type==='volgorde')return q.items.map((_,i)=>i);
 if(q.type==='getal-exact')return externalSolve(q.vergelijking,q.variabele).value.str();
 if(q.type==='vergelijking-stappen'){const x=externalSolve(q.vergelijking,q.variabele).value;return {stappen:q.eersteModel||q.vergelijking.split('=').map(s=>'2('+s+')').join('='),antwoord:x.str()};}
 if(q.type==='tabel')return {cellen:q.xs.map(x=>evalText(q.expressie,q.variabele,F.literal(x)).str())};
 if(q.type==='grafiek')return {punten:['0','2'].map(x=>({x,y:evalText(q.expressie,q.variabele,F.literal(x)).str()}))};
 if(q.type==='puntpaar'){const x=externalSolve(q.vergelijking,q.variabele).value;return {x:x.str(),y:evalText(q.formules[0],q.variabele,x).str()};}
 if(q.type==='inklemmen'){const x=externalSolve(q.vergelijking,q.variabele).value,w=F.literal(q.breedte),r=x.div(w);let k=r.n/r.d;if(r.n<0n&&r.n%r.d)k--;const lo=w.mul(new F(k)),hi=lo.add(w);return {onder:lo.str(),boven:hi.str(),proeven:[lo.str(),hi.str()]};}
 throw Error(q.type);
}
for(const t of families){for(const seed of [0,1,12345,4294967295]){const q=c.window.TOETSLAB.genereer(t,seed),v=full(q);assert.equal(score(q,v).pt,q.p,q.id+' correcte invoer');assert.equal(score(q,null).pt,0);
 if(q.type==='getal-exact'){for(const value of [q.a,A.fmt(A.number(q.a)),q.variabele+' = '+q.a])assert.equal(score(q,value).pt,q.p);assert.equal(score(q,'999999').pt,0);}
 if(q.type==='tabel'){const bad=clone(v);bad.cellen[0]='';assert.equal(score(q,bad).pt,3);}
 if(q.type==='grafiek'){assert.equal(score(q,{punten:[v.punten[0],v.punten[0]]}).pt,1);const wrong=clone(v);wrong.punten[1].y=F.literal(wrong.punten[1].y).add(new F(1)).str();assert.equal(score(q,wrong).pt,1);assert.equal(score(q,{punten:[{x:'999',y:'999'}]}).pt,0);}
 if(q.type==='inklemmen'){assert.equal(score(q,{...v,proeven:[]}).pt,2);assert.equal(score(q,{...v,onder:v.boven,boven:v.onder}).pt,0);const root=externalSolve(q.vergelijking,q.variabele).value.str();assert.equal(score(q,{onder:root,boven:root,proeven:[root]}).pt,2);assert.equal(score(q,{onder:root,boven:root,proeven:[root,'0']}).pt,3);}
}}
// Bijna samenvallende punten mogen geen onjuiste hele lijn goedkeuren.
const steep={p:3,variabele:'x',coefficienten:['1','0'],bron:{expr:{op:'var'}},grenzen:{x0:-6,x1:6,y0:-12,y1:12},tolerantieY:.2};
assert.equal(A.beoordeelGrafiek(steep,{punten:[{x:'0',y:'0'},{x:'0.01',y:'0.1'}]}).pt,2);
assert.equal(A.beoordeelGrafiek(steep,{punten:[{x:'0',y:'0'},{x:'0.01',y:'0.01'}]}).pt,3);
// Exacte notatie, balansequivalentie, afwijzen van verlies van oplossingen.
for(const [s,w] of [['0,5','1/2'],['.5','1/2'],['2/4','1/2'],['-1 1/2','-3/2'],['−2/3','-2/3'],['2*3','6'],['+2','2']])assert.equal(A.key(A.number(s)),w);
for(const s of ['','tekst','Infinity','NaN','1/0','1/(2-2)','2x','1 2','x/x','9007199254740993','1'.repeat(161),'('.repeat(20)+'1'+')'.repeat(20)])assert.equal(A.number(s),null,s);
assert.equal(A.key(A.expression('(x+3)/2').a),'1/2');assert.equal(A.key(A.expression('(x+3)/2').b),'3/2');
for(const s of ['x*x','x/(x+1)','2^3','fetch(1)'])assert.equal(A.expression(s),null,s);
const eq=s=>A.equation(s,'x');for(const s of ['x+2=7','3x=15','5=x','-x=-5','2*x=10'])assert(A.equivalent(eq('3(x+2)=21'),eq(s)),s);
for(const s of ['0=0','x=x','0=1','x=5.0000000001'])assert(!A.equivalent(eq('3(x+2)=21'),eq(s)),s);
assert(A.equivalent(eq('x=x'),eq('2x=2x')));assert(A.equivalent(eq('x=x+1'),eq('0=1')));
const custom={type:'vergelijking-stappen',p:3,variabele:'x',vergelijking:'3(x+2)=21',a:'5'};
for(const s of ['x+2=7','3x=15'])assert.equal(A.beoordeelStappen(custom,{stappen:s,antwoord:'5'}).pt,3);
assert.equal(A.beoordeelStappen({...custom,eersteModel:'3x=15'},{stappen:'x+2=7',antwoord:'5'}).pt,2);
assert.equal(A.beoordeelStappen(custom,{stappen:'0=0',antwoord:'5'}).pt,1);
assert.equal(A.beoordeelExact({p:1,a:'1/3'},'0.3333333333').pt,0);
assert.equal(A.beoordeelExact({p:1,a:'3',variabele:'t',eenheid:'minuten',eenheidConversies:{uur:60}},'t=0,05 uur').pt,1);
// Alle nieuwe filters en minimumaantal berekeningen, ook bij alleen kiezen.
c.bank=bank;vm.runInContext(`for(const jaar of [0,2,3,4])for(const moeilijkheid of [0,1,2,3])for(const soort of ['alle','open','gesloten'])for(const n of [10,15,25,9999])for(const ld of [null,...bank.leerdoelen.map(l=>l.id)]){
 const st={niv:'vmbo-gt',jaar,moeilijkheid,soort,n,lds:ld?[ld]:bank.leerdoelen.map(l=>l.id)};const qs=pickQuestions(bank,st),pool=bank.vragen.filter(q=>forKeuze(q,st)&&forSoort(q,soort)&&st.lds.includes(q.ld));
 if(qs.length!==Math.min(n,pool.length)||new Set(qs.map(q=>q.id)).size!==qs.length||qs.some(q=>!pool.includes(q)))throw Error('filter');
 const min=Math.min(pool.filter(isReken).length,Math.max(2,Math.round(qs.length*.2)));if(qs.filter(isReken).length<min)throw Error('rekenreserve');
}`,c);
console.log(`PASS ${count} jaar/niveau-instanties; ${oracles} onafhankelijke tekstorakels inclusief 2.560 grensgevallen; ${mutations} foutmodellen afgewezen.`);
console.log('PASS exacte parser, equivalente routes, deelpunten, eenheden, grafiekrandgevallen, inklemproces en 1.920 filtercombinaties.');
module.exports={context,full,externalSolve,evalText,F};
