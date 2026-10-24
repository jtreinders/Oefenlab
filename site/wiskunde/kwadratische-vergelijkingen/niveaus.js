/* Onderwerpgerichte oefenbanken. Coëfficiënten worden exact als breuken bewaard. */
(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const Q=node?require('./rekenen.js'):root.Quadratic;
const E=node?require('./exact.js'):root.KwadratischeExact;
const F=node?require('./formules.js'):root.KwadratischeFormule;
const kinds=['herleiden','bordjes','gemeenschappelijk','merkwaardig','factoren','kwadraat','abc'];
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1;}
function rat(n,d=1){if(d<0){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const text=r=>r[1]===1?String(r[0]):r[0]+'/'+r[1];
// Coëfficiënten [c, b, a] als breuken; weergave via de centrale formulemodule.
function format(coefs){return F.veelterm(coefs[2],coefs[1],coefs[0]);}
function from(a,b,c,den=1){return [rat(c,den),rat(b,den),rat(a,den)];}
function generate(kind,level='basis',rng=Math.random){
 if(!kinds.includes(kind)||!['basis','gevorderd','uitdaging'].includes(level))throw Error('Onbekend onderwerp of niveau.');
 const pick=xs=>xs[Math.floor(rng()*xs.length)],sign=()=>pick([-1,1]);
 if(level==='basis'){
  const p=Q.generate(kind,rng);return {...p,level,exactRoots:E.quadraticRoots(p.a,p.b,p.c),left:from(p.a,p.b,p.c),right:from(0,0,0),denominator:1,needsRewrite:false,features:['gehele oplossingen']};
 }
 let a,b,c,form='',formLeft,formRight,answerType;
 const challenge=level==='uitdaging',q=pick([2,3]),p=pick([-4,-3,-2,-1,0,1,2,3,4]),sgn=sign();
 const inside=F.veelterm(0,q,-p);
 if(kind==='factoren'){
  const s=pick([1,2,3]),r=pick([-4,-3,-1,0,1,2,4]);
  a=sgn*q*s;b=-sgn*(p*s+r*q);c=sgn*p*r;answerType='rationaal';
 }else if(kind==='gemeenschappelijk'){
  a=sgn*q;b=-sgn*pick([-5,-3,-1,1,3,5]);c=0;answerType='rationaal';
 }else{
  let n=pick([-3,-2,-1,0,2,3,5,7,1,4,9]);
  if(kind==='merkwaardig')n=pick([0,1,4,9]);
  a=sgn*q*q;b=-2*sgn*p*q;c=sgn*(p*p-n);
  if(kind==='merkwaardig'&&n!==0){b=0;c=-sgn*n;}
  answerType=n<0?'geen reële oplossingen':n===0?'dubbel':Number.isInteger(Math.sqrt(n))?'rationaal':'irrationaal';
  if(kind==='bordjes'){form=F.vergelijking(F.product(sgn,[F.veelterm(0,q,-p)],{kwadraat:true}),F.getal(sgn*n));formLeft=from(sgn*q*q,-2*sgn*p*q,sgn*p*p);formRight=from(0,0,sgn*n);}
  if(kind==='merkwaardig'&&n===0){form=F.vergelijking(F.product(sgn,[F.veelterm(0,q,-p)],{kwadraat:true}),'0');formLeft=from(a,b,c);formRight=from(0,0,0);}
 }
 // Beperk coëfficiënten: uitdaging ontstaat uit bewerkingen, niet uit grote getallen.
 const common=gcd(gcd(a,b),c);a/=common;b/=common;c/=common;
 const denominator=challenge?pick([2,3]):pick([1,2,3]);
 let left=from(a,b,c,denominator),right=from(0,0,0),question;
 const rewrite=kind==='herleiden'||challenge;
 if(kind==='bordjes'){
  left=formLeft.map(r=>rat(r[0],r[1]*denominator));right=formRight.map(r=>rat(r[0],r[1]*denominator));
  const extra=challenge?rat(pick([-3,-1,1,3]),2):rat(0);
  left[0]=add(left[0],extra);right[0]=add(right[0],extra);
  question=F.vergelijking(F.metConstante(F.product(rat(sgn,denominator),[inside],{kwadraat:true}),extra),F.getal(right[0]));
 }else if(rewrite){
  const shared=[rat(pick([-3,-2,1,2,3]),2),rat(pick([-2,-1,1,2]),1),rat(0)];
  left=left.map((x,i)=>add(x,shared[i]));right=shared;
  question=format(left)+' = '+format(right);
 }else if(form&&denominator===1){question=form;left=formLeft;right=formRight;}
 else question=format(left)+' = 0';
 const exactRoots=E.quadraticRoots(a,b,c),D=b*b-4*a*c;
 const features=[answerType];if(denominator>1)features.push('gebroken coëfficiënten');if(rewrite)features.push('termen aan beide kanten');if(kind==='merkwaardig')features.push(b===0&&c!==0?'verschil van kwadraten':'volledig kwadraat');
 const needsRewrite=denominator>1||rewrite||Boolean(form&&denominator===1);
 const steps=[
  kind==='merkwaardig'?'Herken een volledig kwadraat of een verschil van twee kwadraten.':kind==='factoren'?'Zoek lineaire factoren; ook rationale nulpunten zijn mogelijk.':kind==='bordjes'?'Isoleer het kwadraat en bekijk het teken van het rechterlid.':'Werk eerst naar een vergelijking met 0 rechts.',
  'Breng alles links en werk breuken weg. Een equivalente vorm is '+format(from(a,b,c))+' = 0.',
  'Voor die gehele coëfficiënten is D = '+F.getal(D)+'. '+(D<0?'Er zijn geen reële oplossingen.':D===0?'Er is één verschillende reële oplossing.':'Er zijn twee verschillende reële oplossingen.'),
  exactRoots.length?'Exacte oplossingen: '+exactRoots.map(F.antwoord).join(' of '):'Geen reële oplossingen.'
 ];
 return {kind,level,a,b,c,D,question,roots:exactRoots,exactRoots,steps,feedback:'Controleer eerst het herleiden en de tekens. Bewaar breuken en wortels exact; let op 0, 1 of 2 reële oplossingen.',left,right,denominator,needsRewrite,normalQuestion:format(from(a,b,c))+' = 0',features};
}
const api=Object.freeze({generate,kinds,format});if(node)module.exports=api;root.KwadratischeNiveaus=api;
})(globalThis);
