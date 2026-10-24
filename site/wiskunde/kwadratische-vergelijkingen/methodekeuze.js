/* Methodekeuze — zelfstandige, pure opgavengenerator voor kwadratische vergelijkingen.
 * Geen afhankelijkheid van de DOM of het bestaande lab. Later integreren na afstemming.
 * Browser: window.KwadratischeMethodekeuze; Node: module.exports.
 */
(function(root){
"use strict";
const METHODS=Object.freeze(["worteltrekken","ontbinden","kwadraat-afsplitsen","abc-formule"]);
function assert(ok,message){if(!ok)throw new Error(message);}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a||1;}
function square(n){return n>=0&&Number.isInteger(Math.sqrt(n));}
function normalize(a,b,c){
 assert([a,b,c].every(Number.isInteger)&&a!==0,"Gehele coëfficiënten vereist; a mag niet nul zijn.");
 const g=gcd(gcd(a,b),c),sign=a<0?-1:1;
 return [sign*a/g,sign*b/g,sign*c/g];
}
function solve(a,b,c){
 assert([a,b,c].every(Number.isFinite)&&a!==0,"Ongeldige kwadratische vergelijking.");
 const D=b*b-4*a*c;
 if(D<0)return {discriminant:D,roots:[],count:0};
 const mid=-b/(2*a);
 if(D===0)return {discriminant:D,roots:[mid],count:1};
 const s=Math.sqrt(D),roots=[(-b-s)/(2*a),(-b+s)/(2*a)].sort((x,y)=>x-y);
 return {discriminant:D,roots,count:2};
}
function integerBetween(rng,lo,hi){const u=rng();assert(Number.isFinite(u)&&u>=0&&u<1,"Randomgenerator moet [0,1) teruggeven.");return lo+Math.floor(u*(hi-lo+1));}
function choice(rng,items){return items[integerBetween(rng,0,items.length-1)];}
function assess(coefficients,method){
 const {a,b,c}=coefficients,D=b*b-4*a*c;
 const direct=method!=="worteltrekken"||b===0||D===0;
 const valid=direct&&(method!=="ontbinden"||D>=0);
 const efficient=valid&&(method==="worteltrekken"?(b===0||D===0):method==="ontbinden"?square(D):method==="kwadraat-afsplitsen"?b!==0&&b%(2*a)===0:!square(D)&&b!==0);
 const feedback=!valid?"Deze methode is niet rechtstreeks toepasbaar. "+(method==="ontbinden"?"Bij een negatieve discriminant zijn er geen reële lineaire factoren.":"Splits eerst een kwadraat af om de x-term weg te werken."):efficient?"Goed. Dit is een geschikte en efficiënte methode.":"Dit is een geldige, maar mogelijk omslachtige methode. "+(method==="ontbinden"&&!square(D)?"Bij irrationale nulpunten moet je de wortels eerst bepalen.":"Een andere aanpak kan korter zijn.");
 return {valid,efficient,feedback};
}
function create(kind,rng=Math.random){
 assert(METHODS.includes(kind),"Onbekende methode.");
 let a,b,c,reason;
 if(kind==="worteltrekken"){
  const k=integerBetween(rng,1,10);
  a=1;b=0;c=-k*k;reason="Isoleer x² en trek de positieve en negatieve wortel.";
 }else if(kind==="ontbinden"){
  const p=integerBetween(rng,-7,7),q=integerBetween(rng,-7,7);
  a=1;b=-(p+q);c=p*q;reason="Zoek factoren of haal een gemeenschappelijke factor buiten haakjes.";
 }else if(kind==="kwadraat-afsplitsen"){
  const h=integerBetween(rng,-5,5),r=choice(rng,[2,3,5,6,7]);
  a=1;b=2*h;c=h*h-r;reason="Vorm een volledig kwadraat; de oplossingen bevatten een wortel.";
 }else{
  // Coëfficiënten zonder gehele nulpunten en niet eenvoudig te ontbinden.
  const pairs=[[2,1,-1],[2,1,-2],[3,2,-2],[2,3,-2],[3,1,-1],[1,0,1],[1,2,1],[2,2,3],[3,-6,3]];
  [a,b,c]=choice(rng,pairs);reason="De abc-formule is hier een directe, algemene aanpak.";
 }
 const [A,B,C]=normalize(a,b,c),solution=solve(A,B,C);
 return {kind,coefficients:{a:A,b:B,c:C},solution,recommended:kind,reason,acceptedMethods:METHODS.filter(m=>assess({a:A,b:B,c:C},m).valid)};
}
function evaluate(problem,method,submitted){
 assert(METHODS.includes(method),"Ongeldige oplossingsmethode.");
 assert(Array.isArray(submitted),"Antwoorden moeten een lijst zijn.");
 const expected=problem.solution.roots;
 const validInput=submitted.every(x=>typeof x==="number"&&Number.isFinite(x));
 const actual=validInput?submitted:[];
 const valid=validInput&&actual.length===expected.length;
 const sorted=actual.slice().sort((a,b)=>a-b);
 const correct=valid&&sorted.every((x,i)=>Math.abs(x-expected[i])<=1e-8*Math.max(1,Math.abs(expected[i])));
 const methodAccepted=problem.acceptedMethods.includes(method);
 const efficient=assess(problem.coefficients,method).efficient;
 const feedback=!correct?"Controleer de vergelijking en alle reële oplossingen.":!methodAccepted?"De antwoorden kloppen, maar deze aanpak is niet zonder meer geschikt voor deze vergelijking.":efficient?"Correct en een geschikte aanpak.":"Correct. Er bestaat ook een directere aanpak.";
 return {correct,efficient,methodAccepted,feedback};
}
function generateMixed(count=10,rng=Math.random){
 assert(Number.isInteger(count)&&count>=1&&count<=100,"Aantal opgaven moet 1–100 zijn.");
 const offset=integerBetween(rng,0,METHODS.length-1);
 const items=Array.from({length:count},(_,i)=>create(METHODS[(i+offset)%METHODS.length],rng));
 for(let i=items.length-1;i>0;i--){const j=integerBetween(rng,0,i);[items[i],items[j]]=[items[j],items[i]];}
 return items;
}
const api=Object.freeze({METHODS,solve,assess,create,evaluate,generateMixed});
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.KwadratischeMethodekeuze=api;
})(typeof globalThis!=="undefined"?globalThis:this);
