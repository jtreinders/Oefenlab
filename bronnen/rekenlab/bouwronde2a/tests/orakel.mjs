// Onafhankelijk rekenorakel voor bouwronde 2a.
// Leest alleen wat de leerling ziet (opgavetekst, opties, lijnlabels) en rekent met eigen BigInt-breuken.
// Gebruikt niets uit getal.mjs of de makers.
const SP=/[   ]/g;
// Breuk [teller, noemer] met BigInt.
const g=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
export const F=(n,d=1n)=>{const k=g(n,d)||1n;return [n/k,d/k];};
export const lees=t=>{const s=String(t).replace(SP,'').replace(',','.');const m=/^(\d+)(?:\.(\d+))?$/.exec(s);if(!m)throw Error('Geen getal: '+t);const f=m[2]||'';return F(BigInt(m[1]+f),10n**BigInt(f.length));};
export const som=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
export const verschil=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
export const maal=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
export const deel=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
export const cmp=(a,b)=>{const x=a[0]*b[1],y=b[0]*a[1];return x<y?-1:x>y?1:0;};
export const is=(a,b)=>cmp(a,b)===0;
// Terug naar de interne schrijfwijze (punt, geen eindnullen). Alleen eindige decimalen.
export function str(a){
 const [n,d]=a;if(n<0n)throw Error('negatief');let tw=0,vijf=0,x=d;while(x%2n===0n){x/=2n;tw++;}while(x%5n===0n){x/=5n;vijf++;}
 if(x!==1n)throw Error('niet eindig');const sc=Math.max(tw,vijf),t=(n*(10n**BigInt(sc))/d).toString();
 if(!sc)return t;const w=t.padStart(sc+1,'0');return (w.slice(0,-sc)+'.'+w.slice(-sc)).replace(/\.?0+$/,'');
}
// Getallen uit een tekst (decimale komma; smalle spaties tussen duizendtallen).
export const getallen=t=>(String(t).match(/\d{1,3}(?:[  ]\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g)||[]);
export const telwoord={'een heel getal':0,'één decimaal':1,'twee decimalen':2,'drie decimalen':3,'vier decimalen':4};
const plaats={eenheid:0,eenheden:0,tiental:1,tientallen:1,honderdtal:2,honderdtallen:2,duizendtal:3,duizendtallen:3,tiende:-1,tienden:-1,honderdste:-2,honderdsten:-2,duizendste:-3,duizendsten:-3,tienduizendste:-4,tienduizendsten:-4};
const macht=k=>k>=0?F(10n**BigInt(k)):F(1n,10n**BigInt(-k));
// Afronden op k decimalen, half naar boven, op exacte breuken.
export function afronden(a,k){const e=10n**BigInt(k),x=a[0]*e,q=x/a[1],r=x%a[1];return F(2n*r>=a[1]?q+1n:q,e);}
const decimalen=t=>{const m=/,(\d+)$/.exec(String(t).replace(SP,''));return m?m[1].length:0;};
// Cijfers van een getoond getal per plaats.
function cijferOp(t,p){const s=String(t).replace(SP,''),[i,f='']=s.split(',');return p>=0?Number(i[i.length-1-p]??0):Number(f[-p-1]??0);}
const optie=(q,pred)=>{const h=q.data.options.filter(pred);if(h.length!==1)throw Error(`Niet precies één juiste optie (${h.length}): ${q.prompt}`);return h[0].value;};

// Lijnwaarden uit de zichtbare labels: stap = verschil / aantal intervallen ertussen.
function lijn(d){
 const bekend=Object.entries(d.labels).filter(([,v])=>v!=='?').map(([i,v])=>[BigInt(i),lees(v)]).sort((a,b)=>a[0]<b[0]?-1:1);
 const [[i1,v1],[i2,v2]]=[bekend[0],bekend.at(-1)],stap=deel(verschil(v2,v1),F(i2-i1));
 for(const [i,v] of bekend)if(!is(som(v1,maal(stap,F(i-i1))),v))throw Error('Labels niet lineair');
 return {stap,waarde:i=>som(v1,maal(stap,F(BigInt(i)-i1)))};
}

export function orakel(q){
 const p=q.prompt.replace(SP,' '),id=q.skillId,v=q.variant,d=q.data;let m;
 if(id==='rk.g.036'){
  if((m=/de plaats van de (\w+) in ([\d,]+)\?/.exec(p))){const k=plaats[m[1]];return str(maal(F(BigInt(cijferOp(m[2],k))),macht(k)));}
  if((m=/cijfer (\d) in ([\d,]+)\?/.exec(p))||(m=/staat € ([\d,]+)\. Het cijfer (\d) staat/.exec(p))){
   const [c,x]=/^\d$/.test(m[1])?[m[1],m[2]]:[m[2],m[1]],cs=x.replace(',','');
   if(cs.split('').filter(y=>y===c).length!==1)throw Error('Cijfer niet uniek: '+p);
   const [i,f]=x.split(','),pos=i.includes(c)?i.length-1-i.indexOf(c):-(f.indexOf(c)+1);return str(maal(F(BigInt(c)),macht(pos)));
  }
  if((m=/even groot als (.+?)\?$/.exec(p))||(m=/staat € ([\d,]+)\. Welk bedrag is even groot\?/.exec(p))){
   let doel;const w=/^(\d+) ([a-z]+)$/.exec(m[1]);doel=w?maal(F(BigInt(w[1])),macht(plaats[w[2]])):lees(m[1]);
   return optie(q,o=>is(lees(o.label),doel)&&o.label!==m[1]);
  }
  if((m=/^Welk getal is (.+)\?$/.exec(p))){let t=F(0n);for(const [,n,w] of m[1].matchAll(/(\d+) ([a-z]+)/g)){if(!(w in plaats))throw Error(w);t=som(t,maal(F(BigInt(n)),macht(plaats[w])));}return str(t);}
 }
 if(id==='rk.g.037'){
  if(v==='vergelijken'){const xs=getallen(p).map(lees),[a,b]=xs.slice(-2).length===2&&/in: [\d,]+ …/.test(p)?xs.slice(-2):xs.slice(0,2);const c=cmp(a,b);return c<0?'<':c>0?'>':'=';}
  if(v==='kiezen'){const xs=d.options.map(o=>lees(o.label)),best=xs.reduce((a,b)=>(p.includes('grootst')?cmp(b,a)>0:cmp(b,a)<0)?b:a);return optie(q,o=>is(lees(o.label),best));}
  const L=lijn(d);
  if(v==='aflezen')return str(L.waarde(d.marker));
  if(v==='stap')return str(L.stap);
  const doel=lees(/hoort ([\d,]+)\?/.exec(p)[1]),hits=Object.entries(d.letters).filter(([i])=>is(L.waarde(i),doel));
  if(hits.length!==1)throw Error('Plaats niet eenduidig');return hits[0][1];
 }
 if(id==='rk.g.038'){
  if(v==='grens'){
   m=/met (.+?) is het (kleinste|grootste) getal dat afgerond op (.+?) ([\d,]+) wordt/.exec(p);const s=telwoord[m[1]],k=telwoord[m[3]],X=lees(m[4]),u=F(1n,10n**BigInt(s));
   // Zoeken in stappen van één eenheid rond X: geen formule uit de maker.
   let n=X;const binnen=y=>is(afronden(y,k),X);
   if(m[2]==='kleinste'){while(binnen(verschil(n,u)))n=verschil(n,u);}else{while(binnen(som(n,u)))n=som(n,u);}
   return str(n);
  }
  m=/(?:Rond ([\d,]+) af|Rond dit getal af) op (.+?)\./.exec(p)||/rondt ([\d,]+) af op (.+?)\./.exec(p);
  const x=lees(m[1]??getallen(p)[0]),k=telwoord[m[2]],y=afronden(x,k);
  if(v==='afronden'||v==='grensgeval')return str(y);
  const claim=lees(/Het antwoord is ([\d,]+)\./.exec(p)[1]);
  return optie(q,o=>is(claim,y)?o.label==='Ja, dat klopt.':(()=>{const z=/^Nee, het moet ([\d,]+) zijn\.$/.exec(o.label);return !!z&&is(lees(z[1]),y)&&decimalen(z[1])===k;})());
 }
 if(id==='rk.g.039'){
  const t=p.replace(/^Reken handig\. Vul in: /,'');
  if(t.includes('=')&&t.includes('…'))return str(los(t));
  const xs=getallen(t).map(lees);
  // Alleen de vraagzin bepaalt de bewerking.
  const vraag=t.slice(t.lastIndexOf('. ')+2);
  if(/blijft|over\?|nog|dan\?|houd/.test(vraag))return str(verschil(xs[0],xs[1]));
  if(/samen\?|totaal\?|nu\?/.test(vraag))return str(xs.reduce(som));
  throw Error('Onbekende context: '+p);
 }
 if(id==='rk.g.042'){
  if(v==='plaatswaarde'){
   m=/staat de (\d) op de plaats van de (\w+)\. Je rekent [\d,]+ ([×:]) ([\d ]+)\./.exec(p);
   const k=String(m[4]).replace(/ /g,'').length-1,nieuw=plaats[m[2]]+(m[3]==='×'?k:-k);
   return optie(q,o=>plaats[o.label]===nieuw);
  }
  if((m=/^([\d,]+) ([×:]) … = ([\d, ]+)$/.exec(p))){const a=lees(m[1]),b=lees(m[3]);return str(m[2]==='×'?deel(b,a):deel(a,b));}
  if((m=/^… ([×:]) ([\d ]+) = ([\d, ]+)$/.exec(p))){const k=lees(m[2]),b=lees(m[3]);return str(m[1]==='×'?deel(b,k):maal(b,k));}
  // Van links naar rechts.
  const tokens=p.replace(/ = …$/,'').match(/\d{1,3}(?: \d{3})+|[\d,]+|[×:]/g);let acc=lees(tokens[0]);
  for(let i=1;i<tokens.length;i+=2){const b=lees(tokens[i+1]);acc=tokens[i]==='×'?maal(acc,b):deel(acc,b);}
  return str(acc);
 }
 throw Error('Onbekende opgave '+id+' '+p);
}
// Lineaire vergelijking met + en − en precies één ….
export function los(eq){
 const [l,r]=eq.split('=');
 const zij=e=>{let c=F(0n),u=0,sign=1;for(const t of e.match(/\d{1,3}(?: \d{3})+(?:,\d+)?|[\d,]+|…|[+−]/g)){if(t==='+')sign=1;else if(t==='−')sign=-1;else if(t==='…')u+=sign;else c=sign>0?som(c,lees(t)):verschil(c,lees(t));}return {c,u};};
 const L=zij(l.replace(SP,' ')),R=zij(r.replace(SP,' ')),u=L.u-R.u,c=verschil(R.c,L.c);
 if(u===1)return c;if(u===-1)return verschil(F(0n),c);throw Error('Geen enkele onbekende: '+eq);
}

// ---------- eigen foutprocedures (voor de geldigheid van foutpatronen) ----------
const digitsOf=(t,s)=>{const [i,f='']=String(t).replace(SP,'').split(',');return (i+f.padEnd(s,'0')).split('').map(Number);};
const naarGetal=(ds,s)=>{const w=ds.join('').replace(/^0+(?=\d)/,'').padStart(s+1,'0');return lees(s?w.slice(0,-s)+','+w.slice(-s):w);};
function uitlijnen(a,b){const s=Math.max(decimalen(a),decimalen(b));let A=digitsOf(a,s),B=digitsOf(b,s);const L=Math.max(A.length,B.length)+1;A=Array(L-A.length).fill(0).concat(A);B=Array(L-B.length).fill(0).concat(B);return {A,B,s};}
export function zonderOnthouden(a,b){const {A,B,s}=uitlijnen(a,b);return naarGetal(A.map((x,i)=>(x+B[i])%10),s);}
export function kleinVanGroot(a,b){const {A,B,s}=uitlijnen(a,b);return naarGetal(A.map((x,i)=>Math.abs(x-B[i])),s);}
export function nietVerlaagd(a,b){const {A,B,s}=uitlijnen(a,b);return naarGetal(A.map((x,i)=>x-B[i]<0?x-B[i]+10:x-B[i]),s);}
export function nulOverslaan(a,b){const {A,B,s}=uitlijnen(a,b),X=[...A];for(let i=X.length-1;i>=0;i--){if(X[i]<B[i]){let j=i-1;while(j>=0&&X[j]===0)j--;if(j>=0)X[j]--;X[i]+=10;}}return naarGetal(X.map((x,i)=>x-B[i]),s);}
const kaal=t=>String(t).replace(SP,'').replace(',','');
export function rechts(a,b){const s=Math.max(decimalen(a),decimalen(b));return F(BigInt(kaal(a))+BigInt(kaal(b)),10n**BigInt(s));}
export function deelGeheel(a,b){const [ia,fa='']=a.replace(SP,'').split(','),[ib,fb='']=b.replace(SP,'').split(',');if(!fa||!fb||fa[0]==='0'||fb[0]==='0')return null;const n=String(Number(fa)+Number(fb));return lees(String(Number(ia)+Number(ib))+','+n);}
export function naarBeneden(a,b){
 const da=decimalen(a),db=decimalen(b);if(db<=da)return null;
 const bb=String(b).replace(SP,''),extra=db-da,boven=lees(bb.slice(0,-extra).replace(/,$/,'')),rest=BigInt(bb.slice(-extra));
 const top=verschil(lees(a),boven);if(top[0]<0n)return null;
 const topInt=top[0]*(10n**BigInt(da))/top[1];return F(topInt*(10n**BigInt(extra))+rest,10n**BigInt(db));
}
export function stapjes(x,k){let z=x,s=decimalen(str(x).replace('.',','));for(let i=s-1;i>=k;i--)z=afronden(z,i);return z;}
