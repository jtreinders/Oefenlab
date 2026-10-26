/* Gerichte herwerking van de rationale/lineaire aanpak uit de actuele
   vergelijkingen/lib.js (inclusief PR #35). Geen globals of lesbediening
   importeren. BigInt voorkomt verlies van exacte breuken en onveilige integers. */
(()=>{
'use strict';
const A={},gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a||1n;};
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('Delen door nul');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);n/=g;d/=g;if(String(n).length>60||String(d).length>60)throw Error('Getal te groot');return {n,d};}
const add=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d),neg=a=>Q(-a.n,a.d),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a.n*b.n,a.d*b.d),div=(a,b)=>Q(a.n*b.d,a.d*b.n),eq=(a,b)=>a.n===b.n&&a.d===b.d;
const zero=a=>a.n===0n,one=Q(1),nil=Q(0),key=a=>a.d===1n?String(a.n):`${a.n}/${a.d}`;
function decimal(s){const m=/^(\d*)(?:\.(\d+))?$/.exec(s);if(!m||!(m[1]||m[2])||(m[1]||'').length+(m[2]||'').length>12)throw Error('Gebruik een kleiner getal');return Q((m[1]||'0')+(m[2]||''),10n**BigInt((m[2]||'').length));}
function expression(raw,variable='x'){
  try{
    if(!/^[a-z]$/.test(variable)||typeof raw!=='string'||raw.length>160)return null;
    // Gemengde breuken: het minteken geldt voor het hele gemengde getal.
    let s=raw.replace(/[−–]/g,'-').replace(/[·×]/g,'*').replace(/:/g,'/').replace(/,/g,'.')
      .replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g,'($1+$2/$3)');
    const tokens=[],re=/\s*(\d+(?:\.\d+)?|\.\d+|[a-zA-Z]|[()+*/-])/y;let pos=0;
    while(pos<s.length){if(!s.slice(pos).trim())break;re.lastIndex=pos;const m=re.exec(s);if(!m)return null;tokens.push(m[1]);pos=re.lastIndex;if(tokens.length>100)return null;}
    let at=0,depth=0;
    const lin=(a,b,ast)=>({a,b,ast});
    function factor(){if(++depth>16)throw Error('Te veel haakjes');let r;const t=tokens[at++];
      if(t==='+'||t==='-'){const f=factor();r=t==='+'?f:lin(neg(f.a),neg(f.b),{op:'neg',arg:f.ast});}
      else if(t==='('){r=sum();if(tokens[at++]!==')')throw Error('Haakje ontbreekt');}
      else if(t?.toLowerCase()===variable)r=lin(one,nil,{op:'var'});
      else{const q=decimal(t||'');r=lin(nil,q,{op:'num',value:key(q)});}
      depth--;return r;
    }
    function product(){let a=factor();while(at<tokens.length){const op=tokens[at];if(!['*','/','('].includes(op)&&op?.toLowerCase()!==variable)break;
      const implicit=op==='('||op.toLowerCase()===variable;if(!implicit)at++;const b=factor();
      if(op==='/'){if(!zero(b.a)||zero(b.b))throw Error('Alleen delen door een niet-nul constante');a=lin(div(a.a,b.b),div(a.b,b.b),{op:'div',left:a.ast,right:b.ast});}
      else{if(!zero(a.a)&&!zero(b.a))throw Error('Alleen lineaire uitdrukkingen');a=lin(add(mul(a.a,b.b),mul(a.b,b.a)),mul(a.b,b.b),{op:'mul',left:a.ast,right:b.ast});}
    }return a;}
    function sum(){let a=product();while(['+','-'].includes(tokens[at])){const op=tokens[at++],b=product();a=lin(op==='+'?add(a.a,b.a):sub(a.a,b.a),op==='+'?add(a.b,b.b):sub(a.b,b.b),{op:op==='+'?'add':'sub',left:a.ast,right:b.ast});}return a;}
    const r=sum();return at===tokens.length?r:null;
  }catch(e){return null;}
}
function number(raw){const r=expression(String(raw??''),'x');return r&&zero(r.a)&&!/[a-z]/i.test(String(raw))?r.b:null;}
function equation(s,v='x'){if(typeof s!=='string'||s.length>320||s.split('=').length!==2)return null;const [l,r]=s.split('=').map(x=>expression(x,v));return l&&r?{l,r}:null;}
function solve(e){if(!e)return null;const a=sub(e.l.a,e.r.a),b=sub(e.r.b,e.l.b);return zero(a)?{kind:zero(b)?'all':'none'}:{kind:'one',value:div(b,a)};}
function equivalent(a,b){const x=solve(a),y=solve(b);return !!x&&!!y&&x.kind===y.kind&&(x.kind!=='one'||eq(x.value,y.value));}
function sameSides(a,b){const same=(x,y)=>eq(x.a,y.a)&&eq(x.b,y.b);return !!a&&!!b&&((same(a.l,b.l)&&same(a.r,b.r))||(same(a.l,b.r)&&same(a.r,b.l)));}
function evalAST(t,x,depth=0){if(depth>32)throw Error('Boom te diep');switch(t.op){case 'num':{const z=number(t.value);if(!z)throw Error('Ongeldige constante');return z;}case 'var':return x;case 'neg':return neg(evalAST(t.arg,x,depth+1));default:{const a=evalAST(t.left,x,depth+1),b=evalAST(t.right,x,depth+1);if(t.op==='add')return add(a,b);if(t.op==='sub')return sub(a,b);if(t.op==='mul')return mul(a,b);if(t.op==='div')return div(a,b);throw Error('Onbekende bewerking');}}}
function fmt(a){if(!a)return '?';if(a.d===1n)return String(a.n).replace('-','−');let d=a.d,k=0;while(d%2n===0n){d/=2n;k++;}let f=0;while(d%5n===0n){d/=5n;f++;}if(d!==1n||Math.max(k,f)>10)return key(a).replace('-','−');const places=Math.max(k,f),p=10n**BigInt(places),abs=a.n<0n?-a.n:a.n,scaled=abs*p/a.d,whole=scaled/p,tail=String(scaled%p).padStart(places,'0');return (a.n<0n?'−':'')+whole+(places?','+tail:'');}
function lin(a,b,v='x'){a=typeof a==='object'?a:number(a);b=typeof b==='object'?b:number(b);let s=zero(a)?'':(eq(a,one)?v:eq(a,neg(one))?'−'+v:fmt(a)+v);if(!zero(b)||!s)s+=(s?(b.n<0n?' − ':' + '):b.n<0n?'−':'')+fmt(b.n<0n?neg(b):b);return s;}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function answer(q,v){
  let raw=String(v??'').trim(),factor=1;
  if(q.variabele&&/^[a-z]$/.test(q.variabele))raw=raw.replace(new RegExp('^'+q.variabele+'\\s*=\\s*','i'),'');
  if(q.eenheid){
    const units=[q.eenheid,...(q.eenheidAliassen||[]),...Object.keys(q.eenheidConversies||{})].sort((a,b)=>b.length-a.length),u=units.find(u=>raw.toLowerCase().endsWith(u.toLowerCase())||(u==='€'&&raw.startsWith('€')));
    if(u){raw=u==='€'&&raw.startsWith('€')?raw.slice(1).trim():raw.slice(0,-u.length).trim();factor=q.eenheidConversies?.[u]??1;}
  }
  const parsed=number(raw);return parsed?mul(parsed,Q(factor)):null;
}
Object.assign(A,{Q,add,sub,mul,div,neg,eq,zero,key,number,expression,equation,solve,equivalent,sameSides,evalAST,fmt,lin,esc,answer,value:a=>Number(a.n)/Number(a.d)});
A.toeval=seed=>{let s=seed>>>0;return{int(a,b){s=(Math.imul(s,1664525)+1013904223)>>>0;return a+Math.floor(s/4294967296*(b-a+1));},kies(a){return a[this.int(0,a.length-1)]}};};
window.ToetslabAlgebra=A;
})();
