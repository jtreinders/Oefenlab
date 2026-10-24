/* Gedeelde, zuivere rekenlogica voor lab en tests. */
(function(root){
'use strict';
const term=(n,v='')=>n===0?'':(n<0?' − ':' + ')+Math.abs(n)+v;
const poly=(a,b,c)=>a+'x²'+term(b,'x')+term(c);
const factor=r=>'(x'+term(-r)+')';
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
  question=a+factor(p)+'² = '+a*k;
  steps=['Deel beide kanten door '+a+'.',factor(p)+'² = '+k,'x'+term(-p)+' = '+Math.sqrt(k)+' of '+(-Math.sqrt(k)), 'Tel '+p+' bij beide kanten op.'];
  feedback='Beschouw de uitdrukking tussen haakjes als een bordje. Neem na het delen zowel de positieve als de negatieve wortel.';
 }else if(kind==='gemeenschappelijk'){
  a=pick([2,3,-2,-3]);b=-a*q;c=0;question=poly(a,b,c)+' = 0';
  steps=['Haal '+a+'x buiten haakjes.',a+'x'+factor(q)+' = 0','Stel elke factor gelijk aan nul: x = 0 of x = '+q+'.'];
  feedback='Deel niet door x: dan verlies je mogelijk x = 0. Haal x buiten haakjes en gebruik de nulproductregel.';
 }else if(kind==='merkwaardig'){
  const k=pick([1,2,3,4,5]); const square=pick([true,false]);
  b=square?-2*p:0;c=square?p*p:-k*k;question=poly(a,b,c)+' = 0';
  steps=square?['Herken x² − 2px + p² = (x − p)².',factor(p)+'² = 0','Een kwadraat is nul als het bordje nul is: x = '+p+'.']:['Herken het verschil van twee kwadraten.',factor(k)+factor(-k)+' = 0','Gebruik de nulproductregel: x = '+k+' of x = '+(-k)+'.'];
  feedback='Een verschil van kwadraten wordt (x + k)(x − k). Bij een volledig kwadraat hoort ook de middelste term 2kx.';
 }else if(kind==='herleiden'){
  const h=pick([-3,-2,2,3]),t=pick([-4,-1,2,5]);question=poly(a,b+h,c+t)+' = '+h+'x'+term(t);
  steps=['Trek aan beide kanten '+h+'x en '+t+' af.',poly(a,b,c)+' = 0','Ontbind: '+factor(p)+factor(q)+' = 0','Stel elke factor gelijk aan nul.'];
  if(pick([true,false])){question=factor(-h)+factor(-t)+' = '+(h+t-b)+'x'+term(h*t-c);steps=['Werk links de haakjes uit: x²'+term(h+t,'x')+term(h*t)+'.','Breng alle termen naar links: '+poly(a,b,c)+' = 0','Ontbind: '+factor(p)+factor(q)+' = 0','Stel elke factor gelijk aan nul.'];}
  feedback='Voer aan beide kanten dezelfde bewerking uit. Breng alle termen naar links voordat je de nulproductregel gebruikt.';
 }else{
  question=kind==='factoren'?factor(p)+factor(q)+' = 0':poly(a,b,c)+' = 0';
  if(kind==='factoren')steps=['Een product is nul als minstens één factor nul is.','x'+term(-p)+' = 0 of x'+term(-q)+' = 0','Los beide eenvoudige vergelijkingen op.'];
  if(kind==='kwadraat'){const half=b/2;steps=['Breng de constante naar rechts: x²'+term(b,'x')+' = '+(-c), 'Tel aan beide kanten '+half*half+' op.', '(x'+term(half)+')² = '+(half*half-c),'Neem beide wortels en trek '+half+' af.'];feedback='Neem de helft van de coëfficiënt van x. Tel het kwadraat daarvan aan beide kanten op en neem beide wortels.';}
  if(kind==='abc'){steps=['a = '+a+', b = '+b+', c = '+c,'D = b² − 4ac = '+(b*b-4*a*c),'x = (−b ± √D) / (2a)','Gebruik haakjes rond de hele teller en rond 2a.'];feedback='Controleer de tekens van a, b en c. Bereken b² − 4ac en deel de hele teller door 2a.';}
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
