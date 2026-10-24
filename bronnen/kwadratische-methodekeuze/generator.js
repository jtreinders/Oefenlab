/* Methodekeuze — zelfstandige, pure opgavengenerator voor kwadratische vergelijkingen.
 * Geen afhankelijkheid van de DOM of het bestaande lab. Later integreren na afstemming.
 * Browser: window.KwadratischeMethodekeuze; Node: module.exports.
 */
(function(root){
"use strict";
const METHODS=Object.freeze(["worteltrekken","ontbinden","kwadraat-afsplitsen","abc-formule"]);
function assert(ok,message){if(!ok)throw new Error(message);}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a||1;}
function square(n){return Number.isInteger(Math.sqrt(n));}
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
  const pairs=[[2,1,-1],[2,1,-2],[3,2,-2],[2,3,-2],[3,1,-1]];
  [a,b,c]=choice(rng,pairs);reason="De abc-formule is hier een directe, algemene aanpak.";
 }
 const [A,B,C]=normalize(a,b,c),solution=solve(A,B,C);
 return {kind,coefficients:{a:A,b:B,c:C},solution,recommended:kind,reason,acceptedMethods:METHODS.filter(m=>m==="abc-formule"||m==="kwadraat-afsplitsen"||(m==="worteltrekken"&&B===0)||(m==="ontbinden"&&Number.isInteger(Math.sqrt(solution.discriminant))))};
}
function evaluate(problem,method,submitted){
 assert(METHODS.includes(method),"Ongeldige oplossingsmethode.");
 assert(Array.isArray(submitted),"Antwoorden moeten een lijst zijn.");
 const expected=problem.solution.roots;
 const actual=submitted.map(Number);
 const valid=actual.every(Number.isFinite)&&actual.length===expected.length;
 const sorted=actual.slice().sort((a,b)=>a-b);
 const correct=valid&&sorted.every((x,i)=>Math.abs(x-expected[i])<=1e-8*Math.max(1,Math.abs(expected[i])));
 return {correct,efficient:method===problem.recommended,methodAccepted:problem.acceptedMethods.includes(method),feedback:correct?(method===problem.recommended?"Correct en een geschikte aanpak.":"Correct. Er bestaat ook een directere aanpak."): "Controleer de vergelijking en alle reële oplossingen."};
}
function generateMixed(count=10,rng=Math.random){
 assert(Number.isInteger(count)&&count>=1&&count<=100,"Aantal opgaven moet 1–100 zijn.");
 return Array.from({length:count},(_,i)=>create(METHODS[i%METHODS.length],rng));
}
const api=Object.freeze({METHODS,solve,create,evaluate,generateMixed});
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.KwadratischeMethodekeuze=api;
})(typeof globalThis!=="undefined"?globalThis:this);
