/* Exacte wortelantwoorden voor 3 vwo. Geen eval, geen externe bibliotheken.
 * Ondersteunde vorm: a + b√n, waarbij a en b gehele getallen of breuken zijn.
 * Voorbeelden: √8, 2√2, -1+√2, (1+√5)/2, 3/4-√3/2.
 * Browser: window.KwadratischeExact; Node: module.exports.
 */
(function(root){
"use strict";
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a||1;}
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d===0)throw Error("Ongeldige breuk.");if(d<0){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
function add(x,y){return rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);}
function mul(x,y){return rat(x[0]*y[0],x[1]*y[1]);}
function neg(x){return [-x[0],x[1]];}
function term(a,b,n){return {a,b,n};}
function sum(x,y){if(x.n!==y.n&&x.b[0]!==0&&y.b[0]!==0)throw Error("Twee verschillende worteltermen worden nog niet ondersteund.");return term(add(x.a,y.a),add(x.b,y.b),x.b[0]!==0?x.n:y.n);}
function product(x,y){
 if(x.b[0]!==0&&y.b[0]!==0&&x.n!==y.n)throw Error("Product met verschillende wortels niet ondersteund.");
 const n=x.b[0]!==0?x.n:y.n;
 return term(add(mul(x.a,y.a),mul(mul(x.b,y.b),rat(n))),add(mul(x.a,y.b),mul(x.b,y.a)),n);
}
function div(x,y){if(y.b[0]!==0)throw Error("Delen door een wortelterm wordt nog niet ondersteund.");if(y.a[0]===0)throw Error("Delen door nul.");const inverse=rat(y.a[1],y.a[0]);return term(mul(x.a,inverse),mul(x.b,inverse),x.n);}
function sqrtTerm(x){if(x.b[0]!==0||x.a[1]!==1||x.a[0]<0||x.a[0]>1000000)throw Error("Wortel alleen van een niet-negatief geheel getal.");let n=x.a[0],factor=1;for(let i=2;i*i<=n;i++){while(n%(i*i)===0){n/=i*i;factor*=i;}}return n===1||n===0?term(rat(factor*(n===0?0:1)),rat(0),1):term(rat(0),rat(factor),n);}
function parse(input){
 if(typeof input!=="string"||input.length>120)throw Error("Gebruik een korte exacte uitdrukking.");
 const s=input.replace(/\s/g,"").replace(/√/g,"sqrt").replace(/−/g,"-");
 if(!/^[0-9+\-*/().sqrt]+$/.test(s))throw Error("Ongeldige tekens.");
 let i=0;
 function peek(){return s[i];}
 function eat(c){if(s.slice(i,i+c.length)===c){i+=c.length;return true;}return false;}
 function atom(){
  if(eat("+"))return atom();
  if(eat("-")){const x=atom();return term(neg(x.a),neg(x.b),x.n);}
  if(eat("(")){const x=expression();if(!eat(")"))throw Error("Sluit het haakje.");return x;}
  if(eat("sqrt")){const x=atom();return sqrtTerm(x);}
  const m=/^\d+/.exec(s.slice(i));if(!m)throw Error("Verwacht een getal.");i+=m[0].length;
  return term(rat(Number(m[0])),rat(0),1);
 }
 function multiplication(){
  let x=atom();
  while(i<s.length){
   if(eat("*"))x=product(x,atom());
   else if(eat("/"))x=div(x,atom());
   else if(peek()==="("||s.slice(i,i+4)==="sqrt")x=product(x,atom());
   else break;
  }return x;
 }
 function expression(){let x=multiplication();while(i<s.length){if(eat("+"))x=sum(x,multiplication());else if(eat("-")){const y=multiplication();x=sum(x,term(neg(y.a),neg(y.b),y.n));}else break;}return x;}
 if(!s)throw Error("Vul een antwoord in.");
 const result=expression();if(i!==s.length)throw Error("Onverwachte tekens.");
 return result;
}
function equivalent(a,b){try{const x=parse(a),y=parse(b);return x.a[0]===y.a[0]&&x.a[1]===y.a[1]&&x.b[0]===y.b[0]&&x.b[1]===y.b[1]&&(x.b[0]===0||x.n===y.n);}catch{return false;}}
function compareSets(actual,expected){if(!Array.isArray(actual)||!Array.isArray(expected)||actual.length!==expected.length)return false;try{const used=new Set();return actual.every(a=>{const i=expected.findIndex((e,j)=>!used.has(j)&&equivalent(a,e));if(i<0)return false;used.add(i);return true;});}catch{return false;}}
function quadraticRoots(a,b,c){
 if(![a,b,c].every(Number.isSafeInteger)||a===0)throw Error("Gehele coëfficiënten vereist; a mag niet nul zijn.");
 const D=b*b-4*a*c;
 if(!Number.isSafeInteger(D))throw Error("Discriminant buiten ondersteund bereik.");
 if(D<0)return [];
 if(D===0)return [String(-b)+"/"+String(2*a)];
 return [
  "("+String(-b)+"-sqrt("+D+"))/("+String(2*a)+")",
  "("+String(-b)+"+sqrt("+D+"))/("+String(2*a)+")"
 ];
}
function checkQuadraticAnswers(coefficients,answers,mode="exact",decimals=2){
 const {a,b,c}=coefficients||{};
 if(!Array.isArray(answers))return {correct:false,reason:"Ongeldige antwoorden."};
 const expected=quadraticRoots(a,b,c);
 if(mode==="exact")return {correct:compareSets(answers,expected),expected,mode};
 if(mode!=="afgerond"||!Number.isInteger(decimals)||decimals<0||decimals>6)throw Error("Ongeldige antwoordmodus.");
 // Een echt minteken (−) telt als min, net als bij exacte invoer.
 answers=answers.map(x=>typeof x==="string"?x.replace(/\u2212/g,"-"):x);
 if(answers.length!==expected.length||!answers.every(x=>typeof x==="string"&&/^[+-]?\d+(?:[.,]\d+)?$/.test(x.trim())))return {correct:false,expected,mode};
 const actual=answers.map(x=>Number(x.replace(",","."))).sort((x,y)=>x-y);
 const D=b*b-4*a*c;
 const roots=D<0?[]:D===0?[-b/(2*a)]:[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)].sort((x,y)=>x-y);
 const round=x=>Number(x.toFixed(decimals));
 return {correct:actual.every((x,i)=>x===round(roots[i])),expected,mode};
}
const api=Object.freeze({parse,equivalent,compareSets,quadraticRoots,checkQuadraticAnswers});
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.KwadratischeExact=api;
})(typeof globalThis!=="undefined"?globalThis:this);
