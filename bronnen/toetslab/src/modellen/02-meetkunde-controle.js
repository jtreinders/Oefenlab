/* Onafhankelijk van de generator: antwoorden afleiden uit coördinaten.
   Hoek- en spiegelascontrole gericht hergebruikt uit vlakke-figuren/fig.js.
   Geen toegang tot de toevalsgenerator, gekozen vormnaam of verwachte uitkomst. */
(()=>{
'use strict';
const M=window.ToetslabMeetkunde,sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],len=a=>Math.hypot(...a),dist=(a,b)=>len(sub(a,b));
const near=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-6;
const sides=p=>p.map((v,i)=>sub(p[(i+1)%p.length],v));
const parallel=(a,b)=>Math.abs(cross(a,b))<1e-7*len(a)*len(b);
function area(p){let s=0;for(let i=0;i<p.length;i++)s+=cross(p[i],p[(i+1)%p.length]);return Math.abs(s)/2;}
function angle(p,i){const u=sub(p[(i+p.length-1)%p.length],p[i]),v=sub(p[(i+1)%p.length],p[i]);return Math.acos(Math.max(-1,Math.min(1,dot(u,v)/(len(u)*len(v)))))*180/Math.PI;}
function naam(p){
  const s=sides(p),l=s.map(len),a=p.map((_,i)=>angle(p,i)),eq=(a,b)=>near(a,b);
  if(p.length===3){
    const gelijkbenig=eq(l[0],l[1])||eq(l[1],l[2])||eq(l[2],l[0]);
    if(eq(l[0],l[1])&&eq(l[1],l[2]))return 'gelijkzijdige driehoek';
    if(a.some(x=>eq(x,90)))return gelijkbenig?'gelijkbenige rechthoekige driehoek':'rechthoekige driehoek';
    return gelijkbenig?'gelijkbenige driehoek':'gewone driehoek';
  }
  const par=parallel(s[0],s[2])&&parallel(s[1],s[3]),recht=a.every(x=>eq(x,90)),gelijk=l.every(x=>eq(x,l[0]));
  if(par)return recht?(gelijk?'vierkant':'rechthoek'):(gelijk?'ruit':'parallellogram');
  if(parallel(s[0],s[2])||parallel(s[1],s[3])){
    const legs=parallel(s[0],s[2])?[1,3]:[0,2];
    return a.some(x=>eq(x,90))?'rechthoekig trapezium':eq(l[legs[0]],l[legs[1]])?'gelijkbenig trapezium':'trapezium';
  }
  return (eq(l[0],l[1])&&eq(l[2],l[3]))||(eq(l[1],l[2])&&eq(l[3],l[0]))?'vlieger':'gewone vierhoek';
}
function spiegelassen(p){
  const c=[p.reduce((s,v)=>s+v[0],0)/p.length,p.reduce((s,v)=>s+v[1],0)/p.length],dirs=[];
  const cand=p.flatMap((a,i)=>[a,[(a[0]+p[(i+1)%p.length][0])/2,(a[1]+p[(i+1)%p.length][1])/2]]);
  for(const a of cand){const v=sub(a,c),l=len(v);if(l<1e-7)continue;const d=v.map(x=>x/l);
    if(dirs.some(u=>Math.abs(cross(u,d))<1e-7))continue;
    if(p.every(a=>{const v=sub(a,c),t=dot(v,d),b=[c[0]+2*t*d[0]-v[0],c[1]+2*t*d[1]-v[1]];return p.some(a=>dist(a,b)<1e-6);}))dirs.push(d);
  }
  return dirs.length;
}
function geldig(p){
  if(!Array.isArray(p)||p.length<3||p.some(v=>!Array.isArray(v)||v.length!==2||v.some(x=>!Number.isFinite(x)||Math.abs(x)>10000))||area(p)<1e-6||sides(p).some(v=>len(v)<1e-6))return false;
  for(let i=0;i<p.length;i++)for(let j=i+2;j<p.length;j++){
    if(i===0&&j===p.length-1)continue;
    const a=p[i],b=p[(i+1)%p.length],c=p[j],d=p[(j+1)%p.length];
    if(cross(sub(b,a),sub(c,a))*cross(sub(b,a),sub(d,a))<0&&cross(sub(d,c),sub(a,c))*cross(sub(d,c),sub(b,c))<0)return false;
  }
  return true;
}
M.controleer=q=>{
  const g=q.geometrie,p=g?.punten,c=q.controle;
  if(!c||!geldig(p)||typeof q.fig!=='string'||!/role="img"/.test(q.fig)||/NaN|Infinity|undefined/.test(q.fig))return false;
  if(g.binnen&&(!geldig(g.binnen)||g.binnen.some(v=>v[0]<=p[0][0]||v[0]>=p[1][0]||v[1]<=p[0][1]||v[1]>=p[2][1])))return false;
  if(g.hoogte){const [a,b]=g.hoogte,base=sub(p[1],p[0]);if(!near(dot(sub(b,a),base),0)||!near(cross(sub(a,p[0]),base),0))return false;}
  for(const l of g.labels||[]){if(l.zijde!=null&&!l.tekst.includes('?')){const x=Number(l.tekst.split(' ')[0].replace(',','.'));if(!near(x,dist(p[l.zijde],p[(l.zijde+1)%p.length])))return false;}}
  let expected;
  switch(c.soort){
    case 'naam':return q.opts[q.a]===naam(p);
    case 'vierkant-eigenschappen':return naam(p)==='vierkant'&&JSON.stringify(q.a)==='[0,1,2]';
    case 'parallellogram-eigenschappen':return naam(p)==='parallellogram'&&q.rij.every((r,i)=>r[1]===[true,false,true][i]);
    case 'parallel-zijden':return q.opts[q.a]==='2 zijden'&&parallel(sides(p)[0],sides(p)[2]);
    case 'rechte-hoek':return near(angle(p,c.hoek),90)&&q.opts[q.a]==='De hoek is 90°';
    case 'evenwijdig':return parallel(sides(p)[0],sides(p)[2])&&q.a===2;
    case 'symmetrie':return Number(q.opts[q.a])===spiegelassen(p);
    case 'symmetrie-uitleg':return spiegelassen(p)===0&&q.type==='open'&&q.model.includes('geen spiegelas')&&q.punten.reduce((s,x)=>s+x[1],0)===q.p;
    case 'hoek':expected=angle(p,c.hoek);break;
    case 'buitenhoek':expected=180-angle(p,c.hoek);break;
    case 'omtrek':case 'omtrek-uitleg':expected=sides(p).reduce((s,x)=>s+len(x),0);break;
    case 'oppervlakte':expected=area(p)-(g.binnen?area(g.binnen):0);break;
    case 'zijde':expected=len(sides(p)[c.zijde]);break;
    case 'hoogte':expected=Math.abs(cross(sub(p[3],p[0]),sub(p[1],p[0])))/dist(p[1],p[0]);break;
    case 'cirkel':if(!near(dist(p[0],p[1]),2*g.cirkel.r))return false;expected=Math.round(314*g.cirkel.r**2)/100;break;
    case 'schaallengte':expected=dist(p[0],p[1])*c.schaal/100;break;
    case 'factor':expected=c.nieuw/dist(p[0],p[1]);break;
    case 'schaalverband':return q.opts[q.a]===`Omtrek × ${c.k}; oppervlakte × ${c.k**2}`;
    case 'lengtefactor':expected=Math.sqrt(c.oppervlaktefactor);break;
    default:return false;
  }
  if(c.soort==='omtrek-uitleg')return q.type==='open'&&q.model.includes(`= ${Math.round(expected)} cm`)&&q.punten[1][0].includes(`${Math.round(expected)} cm`)&&q.punten.reduce((s,x)=>s+x[1],0)===q.p;
  if(!near(q.a,expected)||!(q.tol>=0&&q.tol<=.00500001))return false;
  // De ingevulde formulegegevens moeten ook bij de zichtbare geometrie horen.
  if(q.type==='bereken'){
    const v=q.vars;
    const canon=c.soort==='cirkel'?['A','=','π','×','r','×','r']:
      q.doel==='O'?(p.length===4?['O','=','2','×','l','+','2','×','b']:['O','=','a','+','b','+','c']):
      v.l!=null?['A','=','l','×','b']:p.length===3?['A','=','b','×','h',':','2']:['A','=','b','×','h'];
    if(!q.formule?.length||!q.formule.every(f=>M.formuleGoed({...q,formule:[canon]},f)))return false;
    if(c.soort==='cirkel')return near(v.r,g.cirkel.r)&&v['π']===3.14;
    if(q.doel==='O'&&p.length===4)return near(v.l,dist(p[0],p[1]))&&near(v.b,dist(p[1],p[2]));
    if(q.doel==='O')return ['a','b','c'].every((k,i)=>near(v[k],len(sides(p)[i])));
    if(v.l!=null)return near(v.l,dist(p[0],p[1]))&&near(v.b,dist(p[1],p[2]));
    const hoogte=2*area(p)/dist(p[0],p[1])/(p.length===4?2:1);
    return near(v.b,dist(p[0],p[1]))&&near(v.h,hoogte);
  }
  return true;
};
/* Exacte veeltermnormalisatie voor de formuletegels van deze bank.
   Dit accepteert verwisselde factoren/termen en omgedraaide leden. Deling kan
   alleen door een niet-nul constante; dit is geen algemene algebra-parser. */
M.formuleGoed=(q,tokens)=>{
  const constant=x=>new Map([['',x]]),clean=p=>new Map([...p].filter(([,v])=>Math.abs(v)>1e-12));
  const plus=(a,b,k=1)=>{const c=new Map(a);for(const [s,v] of b)c.set(s,(c.get(s)||0)+v*k);return clean(c);};
  const keer=(a,b)=>{const c=new Map();for(const [s,v] of a)for(const [t,w] of b){const key=[...s.split('|'),...t.split('|')].filter(Boolean).sort().join('|');c.set(key,(c.get(key)||0)+v*w);}return clean(c);};
  const parse=t=>{let i=0;
    const factor=()=>{const x=t[i++];if(x==='('){const a=sum();if(t[i++]!==')')throw Error();return a;}if(x==='−')return keer(constant(-1),factor());if(/^\d+(?:[.,]\d+)?$/.test(x||''))return constant(Number(x.replace(',','.')));if(x===q.doel||Object.hasOwn(q.vars,x))return new Map([[x,1]]);throw Error();};
    const product=()=>{let a=factor();while(['×',':'].includes(t[i])){const op=t[i++],b=factor();if(op==='×')a=keer(a,b);else{if(b.size!==1||!b.has('')||b.get('')===0)throw Error();a=keer(a,constant(1/b.get('')));}}return a;};
    const sum=()=>{let a=product();while(['+','−'].includes(t[i])){const op=t[i++];a=plus(a,product(),op==='+'?1:-1);}return a;};
    const a=sum();if(i!==t.length)throw Error();return a;
  };
  const key=t=>{const at=t.indexOf('=');if(at<1||at!==t.lastIndexOf('='))throw Error();return plus(parse(t.slice(0,at)),parse(t.slice(at+1)),-1);};
  try{
    if(!Array.isArray(tokens)||tokens.length>40||tokens.some(t=>typeof t!=='string'))return false;
    const a=key(tokens);return q.formule.some(f=>{const b=key(f);if(a.size!==b.size)return false;return [1,-1].some(sign=>[...a].every(([k,v])=>Math.abs(v-sign*(b.get(k)??Infinity))<1e-9));});
  }catch(e){return false;}
};
})();
