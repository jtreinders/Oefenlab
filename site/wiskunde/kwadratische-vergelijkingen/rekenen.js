/* Gedeelde, zuivere rekenlogica voor lab en tests. */
(function(root){
'use strict';
// Weergave via de centrale formulemodule; de rekenlogica hieronder is ongewijzigd.
const F=typeof module!=='undefined'?require('./formules.js'):root.KwadratischeFormule;
const poly=(a,b,c)=>F.veelterm(a,b,c);
const lin=r=>F.factor(r);
const prod=(lead,roots,square)=>F.product(lead,roots.map(lin),{kwadraat:square});
const n=F.getal;
const shift=p=>p===0?'Nu staat x al alleen.':p>0?'Tel '+n(p)+' bij beide kanten op.':'Trek '+n(-p)+' van beide kanten af.';
function solve(a,b,c){
 if(![a,b,c].every(Number.isFinite))return {valid:false,roots:[]};
 if(a===0)return {valid:true,D:null,roots:b===0?[]:[-c/b],linear:true,infinite:b===0&&c===0};
 const D=b*b-4*a*c;
 if(D<0)return {valid:true,D,roots:[]};
 if(D===0)return {valid:true,D,roots:[-b/(2*a)]};
 const q=-0.5*(b+(b>=0?1:-1)*Math.sqrt(D));
 return {valid:true,D,roots:[q/a,c/q].sort((x,y)=>x-y)};
}
function generate(kind,rng=Math.random){
 const pick=xs=>xs[Math.floor(rng()*xs.length)];
 const p=pick([-5,-4,-3,-2,-1,0,1,2,3,4,5]);
 const q=pick([-5,-4,-3,-2,-1,0,1,2,3,4,5].filter(x=>x!==p));
 let a=kind==='abc'?pick([2,3,-2,-3]):1,b=-a*(p+q),c=a*p*q;
 let question='',steps=[],feedback='Controleer beide oplossingen door ze in de oorspronkelijke vergelijking in te vullen.';
 if(kind==='bordjes'){
  const k=pick([0,1,4,9,16]); a=pick([1,2,-1,-2]);b=-2*a*p;c=a*(p*p-k);
  question=F.vergelijking(prod(a,[p],true),n(a*k));
  steps=[a===1?'Het kwadraat staat al alleen links.':'Deel beide kanten door '+n(a)+'.',F.vergelijking(prod(1,[p],true),n(k)),k===0?F.vergelijking(lin(p),'0'):F.vergelijking(lin(p),n(Math.sqrt(k)))+' of '+F.vergelijking(lin(p),n(-Math.sqrt(k))),shift(p)];
  feedback='Beschouw de uitdrukking tussen haakjes als een bordje. Neem na het delen zowel de positieve als de negatieve wortel.';
 }else if(kind==='gemeenschappelijk'){
  a=pick([2,3,-2,-3]);b=-a*q;c=0;question=poly(a,b,c)+' = 0';
  steps=['Haal '+F.veelterm(0,a,0)+' buiten haakjes.',F.vergelijking(prod(a,[0,q]),'0'),'Stel elke factor gelijk aan nul: x = 0 of x = '+n(q)+'.'];
  feedback='Deel niet door x: dan verlies je mogelijk x = 0. Haal x buiten haakjes en gebruik de nulproductregel.';
 }else if(kind==='merkwaardig'){
  const k=pick([1,2,3,4,5]); const square=pick([true,false]);
  b=square?-2*p:0;c=square?p*p:-k*k;question=poly(a,b,c)+' = 0';
  steps=square?['Herken x² − 2px + p² = (x − p)².',F.vergelijking(prod(1,[p],true),'0'),'Een kwadraat is nul als het bordje nul is: x = '+n(p)+'.']:['Herken het verschil van twee kwadraten.',F.vergelijking(prod(1,[k,-k]),'0'),'Gebruik de nulproductregel: x = '+n(k)+' of x = '+n(-k)+'.'];
  feedback='Een verschil van kwadraten wordt (x + k)(x − k). Bij een volledig kwadraat hoort ook de middelste term 2kx.';
 }else if(kind==='herleiden'){
  const h=pick([-3,-2,2,3]),t=pick([-4,-1,2,5]);question=F.vergelijking(poly(a,b+h,c+t),F.veelterm(0,h,t));
  steps=['Breng alle termen naar links: links komt er '+F.veelterm(0,-h,-t)+' bij.',F.vergelijking(poly(a,b,c),'0'),'Ontbind: '+F.vergelijking(prod(1,[p,q]),'0'),'Stel elke factor gelijk aan nul.'];
  if(pick([true,false])){question=F.vergelijking(prod(1,[-h,-t]),F.veelterm(0,h+t-b,h*t-c));steps=['Werk links de haakjes uit: '+F.veelterm(1,h+t,h*t)+'.','Breng alle termen naar links: '+F.vergelijking(poly(a,b,c),'0'),'Ontbind: '+F.vergelijking(prod(1,[p,q]),'0'),'Stel elke factor gelijk aan nul.'];}
  feedback='Voer aan beide kanten dezelfde bewerking uit. Breng alle termen naar links voordat je de nulproductregel gebruikt.';
 }else{
  question=F.vergelijking(kind==='factoren'?prod(1,[p,q]):poly(a,b,c),'0');
  if(kind==='factoren')steps=['Een product is nul als minstens één factor nul is.',F.vergelijking(lin(p),'0')+' of '+F.vergelijking(lin(q),'0'),'Los beide eenvoudige vergelijkingen op.'];
  if(kind==='kwadraat'){const half=[b,2];steps=['Breng de constante naar rechts: '+F.vergelijking(poly(1,b,0),n(-c)),(b===0?'Er is geen x-term: je hoeft niets op te tellen.':'Tel aan beide kanten '+F.invul(half)+'² = '+n([b*b,4])+' op.'),F.vergelijking(F.product(1,[F.veelterm(0,1,half)],{kwadraat:true}),n([b*b-4*c,4])),b===0?'Neem beide wortels.':'Neem beide wortels. '+shift(-b/2).replace('Nu staat x al alleen.','')];feedback='Neem de helft van de coëfficiënt van x. Tel het kwadraat daarvan aan beide kanten op en neem beide wortels.';}
  if(kind==='abc'){steps=['a = '+n(a)+', b = '+n(b)+', c = '+n(c),'D = b² − 4ac = '+n(b*b-4*a*c),'x = (−b ± √D) / (2a)','Gebruik haakjes rond de hele teller en rond 2a.'];feedback='Controleer de tekens van a, b en c. Bereken b² − 4ac en deel de hele teller door 2a.';}
 }
 const result=solve(a,b,c);
 return {kind,a,b,c,question,steps,feedback,roots:result.roots};
}
function check(values,roots){
 const filled=values.filter(x=>String(x).trim()!=='');
 if(filled.length!==roots.length)return {correct:false,incomplete:true};
 const numbers=filled.map(Number).sort((a,b)=>a-b);
 return {correct:numbers.every((x,i)=>Number.isFinite(x)&&Math.abs(x-roots[i])<=1e-9),incomplete:false};
}
function score(state,action,correct=false){
 const s={...state};
 if(action==='hint'&&!s.done)s.help=true;
 if(action==='check'&&!s.done){if(!s.checked){s.total++;s.checked=true;}if(correct){s[s.help?'helped':'independent']++;s.done=true;}else s.help=true;}
 return s;
}
const api={generate,solve,check,score};if(typeof module!=='undefined')module.exports=api;else root.Quadratic=api;
})(globalThis);
