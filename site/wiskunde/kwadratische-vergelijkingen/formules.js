/* Centrale formuleweergave voor het Kwadratische vergelijkingenlab.
 * Alleen weergave: rekenen en antwoordcontrole blijven in exact.js en tussenstappen.js.
 * Notatie: geen coëfficiënt 1, geen termen met 0, een echt minteken (−),
 * negatieve getallen alleen tussen haakjes bij invullen, breuken als 1/2.
 * Browser: window.KwadratischeFormule; Node: module.exports.
 */
(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const E=node?require('./exact.js'):root.KwadratischeExact;
const MIN='−';

const big=v=>typeof v==='bigint';
const absolute=v=>v<0?-v:v;
function gcd(a,b){a=absolute(a);b=absolute(b);while(b){const t=a%b;a=b;b=t;}return a;}
// Een getal als breuk [teller, noemer] met noemer > 0; Number of BigInt.
function rational(v){
 if(Array.isArray(v)){
  let n=v[0],d=v.length>1?v[1]:(big(v[0])?1n:1);
  if(big(n)!==big(d)){n=BigInt(n);d=BigInt(d);}
  const zero=big(n)?0n:0;
  if(d===zero)throw Error('Noemer is nul.');
  if(d<zero){n=-n;d=-d;}
  const g=gcd(n,d)||(big(n)?1n:1);return [n/g,d/g];
 }
 if(big(v))return [v,1n];
 if(typeof v==='number'){
  if(!Number.isFinite(v))throw Error('Geen eindig getal.');
  if(Number.isInteger(v))return [v===0?0:v,1];
  for(let d=2;d<=1000;d++){const n=Math.round(v*d);if(Math.abs(n-v*d)<1e-9)return rational([n,d]);}
  throw Error('Geen eenvoudige breuk.');
 }
 if(typeof v==='string'){
  const m=v.trim().match(/^([−-]?)(\d+)(?:\/(\d+))?$/);
  if(!m)throw Error('Geen getal: '+v);
  return rational([(m[1]?-1:1)*Number(m[2]),m[3]?Number(m[3]):1]);
 }
 throw Error('Onbekend getaltype.');
}
const isZero=r=>r[0]==0;
const isNeg=r=>r[0]<0;
const isOne=r=>absolute(r[0])==1&&r[1]==1;
const absText=r=>String(absolute(r[0]))+(r[1]==1?'':'/'+r[1]);

/** Getal als tekst: −3, 3/2, −1/4. */
function getal(v){const r=rational(v);return (isNeg(r)?MIN:'')+absText(r);}

/** Getal om in te vullen in een formule: negatief of breuk tussen haakjes, bijvoorbeeld (−3)² of (1/2)². */
function invul(v){const r=rational(v),t=getal(r);return isNeg(r)||r[1]!=1?'('+t+')':t;}

/**
 * Som van termen in de gegeven volgorde: [[coëfficiënt, letterdeel], ...].
 * termen([[2,'x²'],[-1,'x'],[0,'']]) → '2x² − x'
 * termen([[24,''],[-2,'x']])         → '24 − 2x'
 */
function termen(list){
 let out='';
 for(const [coefficient,letters] of list){
  const r=rational(coefficient);if(isZero(r))continue;
  const body=letters?(isOne(r)?'':r[1]==1?absText(r):'('+absText(r)+')')+letters:absText(r);
  out+=out?(isNeg(r)?' '+MIN+' ':' + ')+body:(isNeg(r)?MIN:'')+body;
 }
 return out||'0';
}

/** ax² + bx + c in nette notatie. */
function veelterm(a,b,c,x='x'){return termen([[a,x+'²'],[b,x],[c,'']]);}

/** De lineaire factor x − r, bijvoorbeeld x − 3, x + 3/2 of x. */
function factor(r){return termen([[1,'x'],[getalNeg(r),'']]);}
function getalNeg(v){const r=rational(v);return [-r[0],r[1]];}

/** Voegt een constante toe aan een uitdrukking: (x − 1)² + 3/2. */
function metConstante(expression,v){const r=rational(v);return isZero(r)?expression:expression+(isNeg(r)?' '+MIN+' ':' + ')+absText(r);}

/**
 * Product van een getal en factoren. Een factor 'x' komt zonder haakjes vooraan.
 * product(2,['x − 1','x + 3']) → '2(x − 1)(x + 3)'
 * product(1,['x','x + 2'])     → 'x(x + 2)'
 * product(-1,['x − 3'],{kwadraat:true}) → '−(x − 3)²'
 */
function product(lead,factors,options={}){
 const r=rational(lead),square=Boolean(options.kwadraat);
 if(isZero(r))return '0';
 const plain=factors.filter(f=>f==='x').length,rest=factors.filter(f=>f!=='x');
 const power=plain*(square?2:1);
 const xPart=power===0?'':power===1?'x':power===2?'x²':'x^'+power;
 const restPart=rest.map(f=>'('+f+')'+(square?'²':'')).join('');
 if(!xPart&&!restPart)return getal(r);
 if(isOne(r)&&!isNeg(r)&&!xPart&&rest.length===1&&!square)return rest[0]; // één losse factor: x − 3, geen (x − 3)
 let leadPart=isOne(r)?'':r[1]==1?absText(r):'('+absText(r)+')';
 return (isNeg(r)?MIN:'')+leadPart+xPart+restPart;
}

/** Linker- en rechterlid met =. */
function vergelijking(left,right){return left+' = '+right;}

/**
 * Een exact getal (uit exact.js) vereenvoudigd en leesbaar:
 * '(0-sqrt(128))/(4)' → '−2√2', '(1+sqrt(5))/(2)' → '(1 + √5)/2', '-4/8' → '−1/2'.
 * De uitkomst is ook weer in te typen.
 */
function exact(text){
 const v=E.parse(String(text));
 const a=rational(v.a),b=rational(v.b);
 if(isZero(b)||v.n===1){const n=a[0]*b[1]+b[0]*a[1]*(v.n===1?1:0),d=a[1]*b[1];return getal(isZero(b)?a:[n,d]);}
 const den=a[1]/gcd(a[1],b[1])*b[1];
 const A=a[0]*(den/a[1]),B=absolute(b[0])*(den/b[1]);
 const radical=(B===1?'':String(B))+'√'+v.n;
 if(A===0)return (isNeg(b)?MIN:'')+radical+(den===1?'':'/'+den);
 const inner=getal(A)+(isNeg(b)?' '+MIN+' ':' + ')+radical;
 return den===1?inner:'('+inner+')/'+den;
}

/** Fix alleen het teken: koppelteken als minteken wordt −. */
function minteken(text){return String(text).replace(/(^|[\s(=·;:,])-(?=\s*[\d(x√s])/g,'$1'+MIN);}

/**
 * Een antwoord voor op het scherm (hint 'Antwoord: …', oplossingen in feedback).
 * Exacte getallen worden vereenvoudigd, decimalen krijgen een komma,
 * woorden (geen, nee, omhoog, m²) blijven zoals ze zijn.
 */
function antwoord(value){
 if(typeof value==='number'){try{return getal(value);}catch{return String(value).replace('.',',').replace(/^-/,MIN);}}
 const s=String(value).trim();
 if(!s)return s;
 const prefix=s.match(/^x\s*=\s*(.+)$/);if(prefix)return 'x = '+antwoord(prefix[1]);
 if(/^[+\-−]?\d+[.,]\d+$/.test(s))return s.replace('.',',').replace(/^[-−]/,MIN).replace(/^\+/,'');
 try{return exact(s);}catch{return minteken(s);}
}

/**
 * Herkent notatie die een wiskundedocent niet zou opschrijven.
 * Geeft een lijst van {regel, fragment}; leeg betekent in orde.
 */
const REGELS=[
 ['coëfficiënt 1 vóór x of een haakje',/(^|[^\d/.,])1(?=x|\()/],
 ['coëfficiënt 0 vóór x',/(^|[^\d/.,])0(?=x)/],
 ['0 tussen haakjes',/\(\s*0\s*\)/],
 ['term + 0 of − 0',/[+−-]\s*0(?![\d,./])/],
 ['plus of min vóór een negatief getal',/[+−-]\s*\(\s*[−-]|[+−]\s+[−-]\s*[\d(x√]/],
 ['geheel getal tussen haakjes',/(?<![A-Za-z√])\(\s*\d+\s*\)/],
 ['losse breukterm tussen haakjes',/(^|[=+−]\s*)\(\s*\d+\/\d+\s*\)(?=\s*($|[=+−,.;]))/],
 ['x tussen haakjes',/(?<![A-Za-z])\(\s*x\s*\)/],
 ['koppelteken als minteken',/(^|[\s(=·;:,])-(?=\s*[\d(x√])/],
 ['sqrt-notatie in een formule',/sqrt\(/],
 ['dubbel plusteken of = +',/\+\s*\+|=\s*\+/],
 ['decimale punt',/\d\.\d/]
];
function controleer(text){
 const s=String(text),out=[];
 for(const [regel,pattern] of REGELS){const m=s.match(pattern);if(m){const i=Math.max(0,m.index-12);out.push({regel,fragment:s.slice(i,m.index+m[0].length+12)});}}
 return out;
}

const api=Object.freeze({rational,getal,invul,termen,veelterm,factor,metConstante,product,vergelijking,exact,antwoord,minteken,controleer,REGELS});
if(node)module.exports=api;
root.KwadratischeFormule=api;
})(globalThis);
