/* Groepen en permutaties. Afspraken, overal gelijk: a ∘ b = eerst b, dan a; draaien tegen de klok in; assen en plekken liggen vast in het vlak.
   Een symmetrie is hier een permutatie van plekken: p[i] = de plek waar het hoekpunt van plek i heen gaat (intern vanaf 0, op het scherm vanaf 1).
   Tekent met WisBeeld (site/wiskunde/uitlegbeeld.js). Getest met: node --test bronnen/tests/groepen-permutaties.test.mjs */
const WB=WisBeeld,{T,L,C}=WB,vak=WB.R,BLAUW='#1d4fd8',LICHT='#e1edf9',ORANJE='#f4b03c',ROZE='#e39bc4',BRUIN='#8a5a00',ZACHT='#4f5a6e',INKT='#16233b',GRIJS='#d5dbe5';

/* ---------- rekenen met permutaties ---------- */
const md=(a,n)=>((a%n)+n)%n;
const kgv=(a,b)=>a*b/ggd(a,b);
const reeks=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const na=(a,b)=>b.map(x=>a[x]);                       // a ∘ b: eerst b, dan a
const pinv=p=>{const q=[];p.forEach((x,i)=>q[x]=i);return q;};
const gelijk=(p,q)=>p.length===q.length&&p.every((x,i)=>x===q[i]);
const isE=p=>p.every((x,i)=>x===i);
const macht=(p,k)=>{let q=p.map((_,i)=>i);while(k-->0)q=na(p,q);return q;};
const kringen=p=>{const z=new Set(),u=[];p.forEach((_,i)=>{if(z.has(i))return;const k=[];let j=i;while(!z.has(j)){z.add(j);k.push(j);j=p[j];}u.push(k);});return u;};
const lang=p=>kringen(p).filter(k=>k.length>1);
const orde=p=>kringen(p).reduce((m,k)=>kgv(m,k.length),1);
const wissels=p=>kringen(p).reduce((s,k)=>s+k.length-1,0);
const kr=l=>l.length?l.map(k=>`(${k.map(x=>x+1).join(' ')})`).join(''):'e';
const kringTekst=p=>kr(lang(p));
const willP=n=>hussel(reeks(n));
const willNiet=(n,ok)=>{let p;do p=willP(n);while(!ok(p));return p;};
/* Kringnotatie lezen: spaties, komma's en vaste punten mogen, elke startplek mag. null = onleesbaar. Kringen los van elkaar. */
function leesKring(t,n){
  t=String(t).trim();const p=reeks(n);if(/^\(?\s*e\s*\)?$/i.test(t)||/^\(\s*\)$/.test(t))return p;
  if(!/^(\s*\([\d\s,]+\)\s*)+$/.test(t))return null;const z=new Set();
  for(const [,b] of t.matchAll(/\(([^)]*)\)/g)){const k=(b.match(/\d/g)||[]).map(c=>+c-1);if(!k.length||k.some(x=>x<0||x>=n||z.has(x)||(z.add(x),false)))return null;k.forEach((x,i)=>p[x]=k[(i+1)%k.length]);}
  return p;
}
const kringVeld=(l,p)=>({l,a:0,tekst:true,toon:kringTekst(p),check:t=>{const q=leesKring(t,p.length);return !!q&&gelijk(p,q);}});
const fac=n=>n<2?1:n*fac(n-1);
const onder=n=>String(n).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]);
const sup=n=>n===1?'':String(n).replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
const zet=l=>`{${l.join(', ')}}`;
const enLijst=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' en '+l.at(-1);
const fouten=(goed,l)=>{const z=new Set([goed]);return l.filter(([w])=>Number.isFinite(w)&&!z.has(w)&&z.add(w));};
const opties=(goed,l,max=4)=>{const z=new Set([goed]);return hussel([{t:goed,ok:true},...l.filter(([t])=>!z.has(t)&&z.add(t)).slice(0,max-1).map(([t,f])=>({t,ok:false,f}))]);};
const beurt=l=>{let z=[];return ()=>{if(!z.length)z=hussel(l);return z.pop()();};};

/* ---------- figuren ---------- */
const pool=h=>[Math.cos(h*Math.PI/180),Math.sin(h*Math.PI/180)];
function maakVorm(sl,naam,n,start,o={}){
  const st=360/n,pts=o.pts||reeks(n,i=>pool(start+i*st)),els=[];
  for(let k=0;k<n;k+=o.rstap||1)els.push({nm:k?'r'+sup(k/(o.rstap||1)):'e',hoek:k*st,p:reeks(n,i=>(i+k)%n),oms:k?`draai ${nl(k*st)}°`:'niets doen'});
  // Spiegelen in de as met hoek α: hoek φ wordt 2α − φ. In plekken: i wordt c − i.
  (o.assen||reeks(n,k=>['s'+onder(k+1),n%2?start+k*st:start+k*st/2])).forEach(([nm,as])=>{const c=Math.round(2*(as-start)/st);els.push({nm,as,p:reeks(n,i=>md(c-i,n)),oms:`spiegel in as ${nm}`});});
  return {sl,naam,n,pts,els};
}
const RH=[[-1,.62],[-1,-.62],[1,-.62],[1,.62]].map(p=>p.map(x=>x/Math.hypot(1,.62)));
const VORM={
  rechthoek:maakVorm('rechthoek','rechthoek',4,135,{pts:RH,rstap:2,assen:[['h',0],['v',90]]}),
  driehoek:maakVorm('driehoek','gelijkzijdige driehoek',3,90),
  vierkant:maakVorm('vierkant','vierkant',4,135,{assen:[['h',0],['v',90],['d₁',135],['d₂',45]]}),
  vijfhoek:maakVorm('vijfhoek','regelmatige vijfhoek',5,90),
  zeshoek:maakVorm('zeshoek','regelmatige zeshoek',6,90)
};
const zoekEl=(v,p)=>v.els.find(e=>gelijk(e.p,p));
const elNaam=(v,nm)=>v.els.find(e=>e.nm===nm);
const metOms=e=>`${e.nm} (${e.oms})`;
const EEN=[1,0,0,1];
const mmul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
/* Matrix van een beweging, voor een deel t uitgevoerd. Een spiegeling klapt om de as: de afstand tot de as wordt cos(πt) keer zo groot. */
function mat(el,t=1){
  if(el.as===undefined){const [c,s]=pool(el.hoek*t);return [c,-s,s,c];}
  const [x,y]=pool(el.as+90),q=Math.cos(Math.PI*t)-1;return [1+q*x*x,q*x*y,q*x*y,1+q*y*y];
}

/* ---------- groepen als tabel ---------- */
/* t[i][j] = element i ∘ element j: de rij is de tweede beweging, de kolom de eerste. */
const maakGroep=(naam,nm,op,teken='∘')=>({naam,nm,n:nm.length,teken,t:nm.map((_,i)=>nm.map((_,j)=>op(i,j)))});
const vanPerms=(naam,els)=>maakGroep(naam,els.map(e=>e.nm),(i,j)=>els.findIndex(e=>gelijk(e.p,na(els[i].p,els[j].p))));
const zn=n=>maakGroep('ℤ'+onder(n),reeks(n,String),(i,j)=>(i+j)%n,'+');
const D3=vanPerms('symmetrieën van de driehoek',VORM.driehoek.els),D4=vanPerms('symmetrieën van het vierkant',VORM.vierkant.els);
const KLEIN=maakGroep('Klein',['e','a','b','c'],(i,j)=>i^j);
const S3=vanPerms('S₃',[[0,1,2],[1,0,2],[2,1,0],[0,2,1],[1,2,0],[2,0,1]].map(p=>({nm:kringTekst(p),p})));
const nul=G=>G.t.findIndex((r,i)=>r.every((x,j)=>x===j));
const ginv=(G,i)=>G.t[i].indexOf(nul(G));
const gorde=(G,i)=>{let k=1,x=i;while(x!==nul(G)){x=G.t[i][x];k++;}return k;};
const sorteer=l=>[...l].sort((a,b)=>a-b);
function voortbreng(G,gen){const H=new Set([nul(G)]);let m=-1;while(m!==H.size){m=H.size;for(const x of [...H])for(const g of gen)H.add(G.t[g][x]);}return sorteer(H);}
const isOnder=(G,H)=>H.includes(nul(G))&&H.every(a=>H.every(b=>H.includes(G.t[a][b])));
function onderG(G){const u=new Map();for(let i=0;i<G.n;i++)for(let j=i;j<G.n;j++){const H=voortbreng(G,[i,j]);u.set(H.join(),H);}return [...u.values()].sort((a,b)=>a.length-b.length||a[1]-b[1]);}
const neven=(G,a,H)=>sorteer(H.map(h=>G.t[a][h]));      // a ∘ H
const nevenR=(G,a,H)=>sorteer(H.map(h=>G.t[h][a]));     // H ∘ a
function klassen(G,H){const u=[];for(let a=0;a<G.n;a++)if(!u.some(k=>k.includes(a)))u.push(neven(G,a,H));return u;}
const namen=(G,l)=>zet(l.map(i=>G.nm[i]));

/* ---------- beelden (560 breed, 520 hoog) ---------- */
const beeld=(svg,alt)=>({svg,alt,vb:'0 0 560 520'});
const t0=(x,y,t,m=18,k=INKT,a='middle')=>`<text x="${x.toFixed(1)}" y="${(y+m*.35).toFixed(1)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${k}">${t}</text>`;
const stip=(x,y,r,t,k,m)=>C(x,y,r,{k})+t0(x,y,t,m||Math.round(r*1.15));
/* Eén figuur. Rondjes = hoeken van de figuur (bewegen mee), vierkantjes = plekken in het vlak (liggen vast). */
function fig(v,{M=EEN,cx=280,cy=246,R=150,assen=true,sterk}={}){
  const P=(x,y)=>[cx+R*(M[0]*x+M[1]*y),cy-R*(M[2]*x+M[3]*y)],om=M[0]*M[3]-M[1]*M[2]<0,z=R/150,m=R<110?16:20;let s='',lab='';
  if(assen)for(const e of v.els.filter(e=>e.as!==undefined&&(assen===true||assen.includes(e.nm)))){
    const [x,y]=pool(e.as),vrij=h=>!v.pts.some(([a,b])=>a*pool(h)[0]+b*pool(h)[1]>.99),h=vrij(e.as)?e.as:vrij(e.as+180)?e.as+180:e.as,q=R+(vrij(h)?34:70*Math.min(1,z+.25)),[lx,ly]=pool(h),u=R*1.12,st=sterk===e.nm;
    s+=L(cx-x*u,cy+y*u,cx+x*u,cy-y*u,{k:st?BRUIN:'#8a94a6',d:st?4:2,s:1});lab+=T(cx+lx*q,cy-ly*q+6,e.nm,{m,k:BRUIN});}
  const pl=v.pts.map(([x,y],i)=>{const q=R+(R<110?28:34),a=cx+x*q,b=cy-y*q,w=R<110?12:14;return vak(a-w,b-w,2*w,2*w,{k:'#fff',r:'#6b7a90',d:1.5})+t0(a,b,i+1,m-3,ZACHT);}).join('');
  const lijn=p=>WB.lijnpad(p.map(q=>P(...q)),{k:om?BRUIN:BLAUW,d:Math.max(4,9*z)});
  return s+WB.V(v.pts.map(q=>P(...q)),{k:om?'#fbe3b5':'#c9d8fa',d:3})+lijn([[-.13,-.27],[-.13,.27],[.17,.27]])+lijn([[-.13,.03],[.09,.03]])+pl+lab+v.pts.map((q,i)=>{const [a,b]=P(...q);return stip(a,b,R<110?14:18,i+1,'#fff',m);}).join('');
}
const ligging=(v,p)=>p.map((x,i)=>`hoek ${i+1} op plek ${x+1}`).join(', ');
const figBeeld=(v,M,kop,alt,o)=>beeld(fig(v,{M,...o})+(kop?T(280,506,kop,{m:22,k:BLAUW}):''),alt);
/* Twee standen naast elkaar: links de start, rechts na de beweging. */
const vanNaar=(v,p,M,kop,alt)=>beeld(T(140,96,'start',{m:20,k:ZACHT})+T(420,96,'daarna',{m:20,k:ZACHT})+fig(v,{cx:136,cy:262,R:84})+fig(v,{M,cx:424,cy:262,R:84})+WB.pijl(262,262,298,262,{d:5})+(kop?T(280,440,kop,{m:26,k:BLAUW}):''),alt||`Links de start van de ${v.naam}. Rechts ligt ${ligging(v,p)}`);

const KKL=[BLAUW,'#b87400','#b3478a',BRUIN],KST=['','10 6','3 6','14 5 3 5'];
/* Draden: elke laag is een permutatie. De draad op plek i loopt naar plek p[i]. laag null = nog onbekend. */
function draden(lagen,{kop='',nm=[],volg=null,kleur=false,alt,h=470,knop}={}){
  const n=lagen.find(p=>p).length,st=Math.min(96,(nm.length?440:480)/(n-1)),mx=nm.length?300:280,x=i=>mx+(i-(n-1)/2)*st,y0=44,y1=kop?h-46:h-20,dy=(y1-y0)/lagen.length,r=Math.min(22,st*.4),kl={};let s='',stand=volg;
  if(kleur)lang(lagen[0]).forEach((k,j)=>k.forEach(i=>kl[i]=j%4));
  lagen.forEach((p,j)=>{const a=y0+j*dy,b=a+dy;if(nm[j])s+=T(24,(a+b)/2+8,nm[j],{m:26,k:BLAUW,a:'start'});
    if(!p){s+=T(mx,(a+b)/2+12,'?',{m:44,k:GRIJS});return;}
    p.forEach((q,i)=>{const dik=stand===i,k=kleur?(kl[i]===undefined?'#8a94a6':KKL[kl[i]]):dik?BRUIN:'#7795e8';
      s+=`<line x1="${x(i).toFixed(1)}" y1="${(a+r).toFixed(1)}" x2="${x(q).toFixed(1)}" y2="${(b-r).toFixed(1)}" stroke="${k}" stroke-width="${dik?7:4}" stroke-linecap="round"${kleur&&kl[i]?` stroke-dasharray="${KST[kl[i]]}"`:''}/>`;
      const X=x(q),Y=b-r,d=Math.hypot(X-x(i),dy-2*r),ex=(X-x(i))/d,ey=(dy-2*r)/d;s+=`<polygon points="${[[X,Y],[X-ex*12-ey*6,Y-ey*12+ex*6],[X-ex*12+ey*6,Y-ey*12-ex*6]].map(q=>q.map(z=>z.toFixed(1)).join()).join(' ')}" fill="${k}"/>`;});
    if(stand!==null)stand=p[stand];});
  let plek=volg;for(let j=0;j<=lagen.length;j++){for(let i=0;i<n;i++)s+=knop&&j===lagen.length?knop(i,x(i),y0+j*dy,r):stip(x(i),y0+j*dy,r,i+1,plek!==null&&plek===i?ORANJE:'#fff');if(plek!==null)plek=lagen[j]?lagen[j][plek]:null;}
  if(kop)s+=T(mx,h+18,kop,{m:22,k:BLAUW});
  return beeld(s,alt||`Draden van boven naar onder: ${lagen.map((p,j)=>p?`${nm[j]?nm[j]+' ':''}${p.map((q,i)=>`${i+1} naar ${q+1}`).join(', ')}`:`${nm[j]||''} nog onbekend`).join('. ')}`);
}
/* Kringen als ringen met pijlen. Vaste punten staan er los bij. */
function kringSvg(l,{y0=30,y1=430,vast=[],kleur}={}){
  const ds=[...l.map((k,j)=>({k,j,R:k.length<3?34:26/Math.sin(Math.PI/k.length)+4})),...vast.map(i=>({k:[i],R:0}))],rijen=[[]];let b=0;
  ds.forEach(d=>{d.b=2*d.R+66;if(b+d.b>540&&rijen.at(-1).length){rijen.push([]);b=0;}b+=d.b;rijen.at(-1).push(d);});
  const hs=rijen.map(r=>Math.max(...r.map(d=>2*d.R+50))),tot=hs.reduce((a,c)=>a+c,0),f=Math.min(1.6,(y1-y0)/tot,540/Math.max(...rijen.map(r=>r.reduce((a,d)=>a+d.b,0))));let y=(y0+y1)/2-tot*f/2,s='';
  rijen.forEach((r,q)=>{let x=280-r.reduce((a,d)=>a+d.b,0)*f/2;const cy=y+hs[q]*f/2;y+=hs[q]*f;r.forEach(d=>{const cx=x+d.b*f/2,R=d.R*f,m=d.k.length,k=kleur===false?BLAUW:KKL[(d.j||0)%4],pt=i=>[cx+R*Math.sin(2*Math.PI*i/m),cy-R*Math.cos(2*Math.PI*i/m)];x+=d.b*f;
    if(m>1)for(let i=0;i<m;i++){const h0=90-360*i/m,g=Math.asin(Math.min(.95,22*f/R/2))*2*180/Math.PI,bg=WB.boog(cx,cy,R,h0-g*.95,h0-360/m+g*1.15,{k,d:4,s:0}),e=WB.pk(cx,cy,R,h0-360/m+g*1.05),e2=WB.pk(cx,cy,R,h0-360/m+g*1.05+12);
      s+=bg+WB.pijl(e2[0],e2[1],e[0],e[1],{k,d:4});}
    d.k.forEach((v,i)=>{const [a,c]=m>1?pt(i):[cx,cy];s+=stip(a,c,20*f,v+1,m>1?'#fff':GRIJS);});});});
  return s;
}
const kringBeeld=(p,kop,alt)=>beeld(kringSvg(lang(p),{vast:p.map((x,i)=>x===i?i:-1).filter(i=>i>=0)})+(kop?T(280,492,kop,{m:26,k:BLAUW}):''),alt||`Kringen: ${kringen(p).map(k=>k.length>1?k.map(x=>x+1).join(' naar ')+` en terug naar ${k[0]+1}`:`${k[0]+1} blijft staan`).join('; ')}`);

const VUL=[LICHT,ORANJE,ROZE,'st0','st1','st2'],STREEP=`<defs>${[['#7795e8','#fff'],[ORANJE,'#fff'],[ROZE,'#fff']].map(([a,b],i)=>`<pattern id="st${i}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="${b}"/><rect width="4" height="10" fill="${a}"/></pattern>`).join('')}</defs>`;
const vulling=k=>k===undefined||k<0?'#fff':VUL[k].startsWith('st')?`url(#${VUL[k]})`:VUL[k];
/* Groepstabel. klas[i] = nummer van de nevenklasse van element i; gat = lege vakken; mark = [rij, kolom] met rand; cel = eigen inhoud per vak (voor knoppen). */
function tabel(G,{ord=reeks(G.n),klas=null,gat=[],vraag=null,mark=null,uit=true,kop='',alt,cel,kopKlas=true}={}){
  const n=G.n,c=Math.min(66,(kop?424:460)/(n+1)),x0=292-c*(n+1)/2,y0=40,len=Math.max(...G.nm.map(z=>z.length)),m=Math.min(24,c*.5,c*1.55/len),mm=Math.max(13,m),W=c*(n+1);
  let s=STREEP;const plus=G.teken!=='∘';
  s+=T(x0+c+(W-c)/2,26,plus?'tweede getal':'eerst deze',{m:17,k:BRUIN})+`<g transform="rotate(-90 ${(x0-16).toFixed(1)} ${(y0+c+(W-c)/2).toFixed(1)})">${T(x0-16,y0+c+(W-c)/2+6,plus?'eerste getal':'daarna deze',{m:17,k:BRUIN})}</g>`;
  const v=(x,y,k,d=1.2)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}" fill="${k}" stroke="${INKT}" stroke-width="${d}"/>`,tx=(x,y,t,k)=>{const b=typeof t==='string'?t.length:1;return `<text x="${(x+c/2).toFixed(1)}" y="${(y+c/2+mm*.35).toFixed(1)}" font-size="${mm.toFixed(1)}" font-weight="700" text-anchor="middle" fill="${k||INKT}"${klas?' stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"':''}>${t}</text>`;};
  s+=v(x0,y0,'#eef1f6',2)+tx(x0,y0,G.teken,BRUIN);
  ord.forEach((i,a)=>{const k=klas&&kopKlas?vulling(klas[i]):'#eef1f6',X=x0+(a+1)*c,Y=y0+(a+1)*c;s+=v(X,y0,k,2.4)+tx(X,y0,G.nm[i],BLAUW)+v(x0,Y,k,2.4)+tx(x0,Y,G.nm[i],BLAUW);});
  ord.forEach((i,a)=>ord.forEach((j,b)=>{const X=x0+(b+1)*c,Y=y0+(a+1)*c,g=gat.some(([p,q])=>p===i&&q===j),w=vraag&&vraag[0]===i&&vraag[1]===j;const h=v(X,Y,w?ORANJE:klas?vulling(klas[G.t[i][j]]):'#fff')+(w&&!uit?tx(X,Y,'?'):g&&!w?'':tx(X,Y,G.nm[G.t[i][j]]));s+=cel?cel(i,j,X,Y,c,h):h;}));
  if(mark){const [i,j]=mark,a=ord.indexOf(i),b=ord.indexOf(j);s+=`<rect x="${(x0+1).toFixed(1)}" y="${(y0+(a+1)*c+1).toFixed(1)}" width="${(c*(b+2)-2).toFixed(1)}" height="${(c-2).toFixed(1)}" fill="none" stroke="${BRUIN}" stroke-width="4" pointer-events="none"/><rect x="${(x0+(b+1)*c+1).toFixed(1)}" y="${(y0+1).toFixed(1)}" width="${(c-2).toFixed(1)}" height="${(c*(a+2)-2).toFixed(1)}" fill="none" stroke="${BLAUW}" stroke-width="4" pointer-events="none"/>`;}
  if(kop)s+=T(292,506,kop,{m:22,k:BLAUW});
  const rijT=i=>ord.map(j=>{const w=vraag&&vraag[0]===i&&vraag[1]===j&&!uit,g=gat.some(([p,q])=>p===i&&q===j)&&!(vraag&&vraag[0]===i&&vraag[1]===j);return w?'vraagteken':g?'leeg':G.nm[G.t[i][j]];}).join(', ');
  return beeld(s,alt||`Tabel van ${G.naam}. Kolommen: ${ord.map(i=>G.nm[i]).join(', ')}. ${ord.map(i=>`Rij ${G.nm[i]}: ${rijT(i)}`).join('. ')}`);
}
/* Regels op een bord; een regel met kleur valt op. */
function bord(l,alt){const h=Math.min(92,480/l.length),y0=260-h*l.length/2;return beeld(l.map((r,i)=>{const [t,k]=Array.isArray(r)?r:[r];return vak(26,y0+i*h+6,508,h-12,{k:k||'#fff',r:k?INKT:GRIJS})+t0(280,y0+i*h+h/2,t,Math.min(26,Math.floor(850/String(t).length)));}).join(''),alt||l.map(r=>Array.isArray(r)?r[0]:r).join('; '));}
/* Rooster van losse groepen: elk bakje is een verzameling. */
function bakjes(l,kop,alt){const n=l.length,w=Math.min(150,520/n),h=Math.min(64,330/Math.max(...l.map(b=>b.length))),x0=280-n*w/2,y0=60;return beeld(STREEP+l.map((b,j)=>vak(x0+j*w+6,y0-14,w-12,b.length*h+28,{k:'#fff'})+b.map((t,i)=>{const x=x0+j*w+w/2,y=y0+i*h+h/2;return `<rect x="${(x-w/2+14).toFixed(1)}" y="${(y-h/2+4).toFixed(1)}" width="${(w-28).toFixed(1)}" height="${(h-8).toFixed(1)}" rx="8" fill="${vulling(j%6)}" stroke="${INKT}" stroke-width="1.5"/>`+T(x,y+7,t,{m:20});}).join('')).join('')+T(280,480,kop,{m:24,k:BLAUW}),alt);}

/* ---------- vragen ---------- */
const K=(t,hint,goed,l,o={})=>({t,hint,type:'keuze',opts:opties(goed,l,o.max),uit:o.uit||goed,...o});
const JN=(t,hint,ja,uit,f,o={})=>({t,hint,type:'keuze',uit,opts:[{t:'Ja',ok:ja,f},{t:'Nee',ok:!ja,f}],...o});
const G1=(t,hint,l,a,diag,tip,uit,o={})=>({t,hint,type:'getal',velden:[{l,a}],diag:fouten(a,diag),tip,uit,...o});
const VOLG='a ∘ b betekent: eerst b, dan a.',VAST='De assen en de plekken liggen vast in het vlak. Draaien gaat tegen de klok in.';

/* 1. Symmetrieën */
const reg=(n,s=90)=>reeks(n,i=>pool(s+i*360/n));
const wiek=n=>reeks(3*n,i=>{const k=Math.floor(i/3),h=90+k*360/n,[a,b]=[[h,1],[h-140/n,.72],[h-60/n,.3]][i%3];const [x,y]=pool(a);return [x*b,y*b];});
const VEELHOEK=['','','','driehoek','vierhoek','vijfhoek','zeshoek','zevenhoek','achthoek','negenhoek','tienhoek','elfhoek','twaalfhoek'];
const TELFIG=[
  ['rechthoek die geen vierkant is',2,2,RH],['ruit die geen vierkant is',2,2,[[0,1],[-.6,0],[0,-1],[.6,0]]],['parallellogram zonder rechte hoeken, met zijden die niet alle vier even lang zijn',2,0,[[-.55,.5],[-1,-.5],[.55,-.5],[1,.5]]],
  ['gelijkbenige driehoek die niet gelijkzijdig is',1,1,[[0,1],[-.55,-.7],[.55,-.7]]],['vierkant',4,4,reg(4,45)],['gelijkzijdige driehoek',3,3,reg(3)],['vlieger die geen ruit is',1,1,[[0,.75],[-.6,.25],[0,-1],[.6,.25]]],
  ...[5,6,7,8,9,10].map(n=>['regelmatige '+VEELHOEK[n],n,n,reg(n)]),...[3,4,5,6].map(n=>[`molen met ${n} gelijke schuine wieken`,n,0,wiek(n)])];
const ASHOEK={'rechthoek die geen vierkant is':[0,90],'ruit die geen vierkant is':[0,90],'vierkant':[0,45,90,135]};
function omtrek(naam,pts,spiegel,fase){
  let s='';if(fase>1&&spiegel){const h=ASHOEK[naam]||(spiegel===1?[90]:reeks(spiegel,k=>90+k*180/spiegel));s=h.map(a=>{const [x,y]=pool(a);return L(280-x*215,250+y*215,280+x*215,250-y*215,{k:BRUIN,d:3,s:1});}).join('');}
  return WB.V(pts.map(([x,y])=>[280+180*x,250-180*y]),{k:'#c9d8fa',d:4})+s+C(280,250,5,{k:INKT});
}
function vTel(){
  const [naam,d,s,pts]=kies(TELFIG),tot=d+s;
  return {chk:{soort:'tel',pts,d,s},tag:'symmetrieën tellen',ask:'Een symmetrie is een beweging waarna de figuur precies op zijn oude plaats past. Niets doen telt mee.',big:`Hoeveel symmetrieën heeft een ${naam}?`,cap:['Past hij nog?','Denk aan een uitgeknipte figuur die terug moet in zijn gat.'],
    scene:f=>beeld(omtrek(naam,pts,s,f)+(f>2?T(280,500,`${d} + ${s} = ${tot}`,{m:28,k:BLAUW}):''),`Een ${naam}${f>1?`, met ${s===0?'geen spiegelassen':s===1?'1 spiegelas':s+' spiegelassen'}`:''}`),
    steps:[G1('Tel de draaiingen','Draai in gedachten van 0° tot 360°. Hoe vaak past de figuur? Niets doen (0°) telt mee, 360° niet nog eens.','draaiingen',d,[[d-1,'Tel niets doen (0°) ook mee.'],[d+1,'0° en 360° zijn dezelfde beweging. Tel die één keer.'],[tot,'Dat is meer. Tel hier alleen de draaiingen.'],[2*d,'Kijk hoe vaak hij past in één rondje.']],'Niets doen telt altijd mee, dus het is minstens 1.',`${d===1?'Alleen niets doen':d+' draaiingen, met niets doen erbij'}.`,{tussen:true}),
      G1('Tel de spiegelassen','Vouw in gedachten over een lijn door het midden. Vallen de helften precies op elkaar?','spiegelassen',s,[[4,s===2?'Over een diagonaal vouwen past hier niet.':'Controleer elke lijn door te vouwen.'],[2*s,'Een as door een hoekpunt loopt door naar de andere kant. Tel hem één keer.'],[d,s?'Tel nog eens.':'Hij past wel na draaien, maar niet na spiegelen.']],'Een lijn telt alleen als beide helften gelijk zijn.',s?`${s} ${s===1?'spiegelas':'spiegelassen'}.`:'Geen enkele. Gespiegeld wijzen de schuine kanten de andere kant op.',{tussen:true}),
      G1('Hoeveel symmetrieën samen?','Tel de draaiingen (met niets doen) en de spiegelingen bij elkaar op.','symmetrieën',tot,[[tot-1,'Vergeet niets doen niet.'],[s,s?'Dat zijn alleen de spiegelingen.':'Niets doen is ook een symmetrie.'],[d,'Dat zijn alleen de draaiingen.'],[d*s,'Optellen, niet vermenigvuldigen.']],'Draaiingen plus spiegelingen. Niets doen telt mee.',`${d} + ${s} = ${tot}.`)],res:`${naam}: ${tot} symmetrieën`};
}
function vHoek(){
  const n=kies([3,4,5,6,8,9,10,12]),st=360/n,k=rnd(2,n-1);
  return {chk:{soort:'hoek',n,k},tag:'draaihoek',ask:'r is de kleinste draaiing (niet 0°) waarna de figuur weer past. r'+sup(k)+` betekent: ${k} keer r na elkaar.`,big:`Regelmatige ${VEELHOEK[n]}: hoeveel graden draait r${sup(k)}?`,cap:['Een rondje in gelijke stappen','Een heel rondje is 360°.'],
    scene:f=>beeld(omtrek('',reg(n),0,0)+(f>0?WB.punt(280,250,120,90,90+st,{k:ORANJE})+T(280,500,`r = ${nl(st)}°`,{m:28,k:BLAUW}):'')+(f>1?WB.boog(280,250,205,90,90+k*st,{k:BRUIN,d:6}):''),`Een regelmatige ${VEELHOEK[n]}${f>0?`. De hoek van r is ${nl(st)}°`:''}`),
    steps:[G1('Hoeveel graden is r?',`In een rondje past de figuur ${n} keer. Verdeel 360° in gelijke stappen.`,'graden',st,[[180*(n-2)/n,'Dat is de hoek in een hoekpunt. Je zoekt de draaihoek.'],[180/n,'Een rondje is 360°, geen 180°.'],[360,'Dat is een heel rondje. Hij past al eerder.']],'Deel 360° door het aantal hoeken.',`360° : ${n} = ${nl(st)}°.`,{tussen:true}),
      G1(`Hoeveel graden is r${sup(k)}?`,`Draai ${k} keer dezelfde hoek.`,'graden',k*st,[[st,'Dat is één keer r.'],[(k+1)*st,'Je telt een stap te veel.'],[(k-1)*st,'Je telt een stap te weinig.'],[st**k,'Een beweging herhalen is optellen van de hoeken, niet vermenigvuldigen.'],[360/k,'Bereken eerst r: 360° gedeeld door het aantal hoeken.']],`Bereken ${k} keer de hoek van r.`,`${k} · ${nl(st)}° = ${nl(k*st)}°.`)],res:`r${sup(k)} = ${nl(k*st)}°`};
}
const kleineVorm=()=>kies([VORM.driehoek,VORM.driehoek,VORM.vierkant,VORM.vierkant,VORM.rechthoek]);
/* Feedback als een verkeerde beweging gekozen is: wijs een hoek aan die niet klopt. */
const misHoek=(goed,fout)=>{const i=goed.findIndex((x,k)=>x!==fout[k]);return `Dan komt hoek ${i+1} op plek ${fout[i]+1}. Hij moet op plek ${goed[i]+1} liggen.`;};
const plekTabel=(p,kop='ligt op plek')=>({rijen:[['hoek',...reeks(p.length,i=>i+1)],[kop,...p.map(x=>x+1)]]});
function vWelke(){
  const v=kleineVorm(),g=kies(v.els.slice(1)),rest=hussel(v.els.filter(e=>e!==g));
  return {chk:{soort:'welke',v:v.sl,p:g.p},tag:'beweging herkennen',ask:`Een ${v.naam} heeft één beweging gemaakt. ${VAST}`,big:'Welke beweging was het?',tabel:plekTabel(g.p),cap:['Start en daarna','Rondje = hoek van de figuur. Vierkantje = plek in het vlak.'],
    scene:f=>vanNaar(v,g.p,mat(g),f>0?metOms(g):''),
    steps:[K('Kies de beweging','Lopen de nummers nog dezelfde kant op? Dan is het een draaiing. Lopen ze andersom? Dan is het een spiegeling.',metOms(g),rest.map(e=>[metOms(e),misHoek(g.p,e.p)]),{uit:`${metOms(g)}: ${ligging(v,g.p)}.`})],res:`${ligging(v,g.p)}: ${g.nm}`};
}
function vNa(){
  const v=kleineVorm(),b=kies(v.els.slice(1)),a=kies(v.els.slice(1)),p=na(a.p,b.p),g=zoekEl(v,p),om=zoekEl(v,na(b.p,a.p)),h=rnd(0,v.n-1),q=b.p[h];
  const zelfde=v.els.filter(e=>e!==g&&e.p[h]===g.p[h]);
  return {chk:{soort:'na',v:v.sl,a:a.p,b:b.p,h},tag:'twee na elkaar',ask:`${VOLG} ${VAST}`,big:`${v.naam[0].toUpperCase()+v.naam.slice(1)}: welke ene beweging is ${a.nm} ∘ ${b.nm}?`,cap:[`Eerst ${b.nm}, dan ${a.nm}`,`${b.nm}: ${b.oms}. ${a.nm}: ${a.oms}.`],
    scene:f=>f===0?figBeeld(v,EEN,'start',`Een ${v.naam} in de startstand, met de spiegelassen`):f===1?figBeeld(v,mat(b),`na ${b.nm}`,`De ${v.naam} na ${b.nm}: ${ligging(v,b.p)}`):figBeeld(v,mmul(mat(a),mat(b)),f>2?`${a.nm} ∘ ${b.nm} = ${g.nm}`:`na ${b.nm} en ${a.nm}`,`De ${v.naam} na ${b.nm} en daarna ${a.nm}: ${ligging(v,p)}${f>2?`. Dat is ${metOms(g)}`:''}`),
    steps:[G1(`Voer eerst ${b.nm} uit. Op welke plek ligt hoek ${h+1} nu?`,`${b.nm} is: ${b.oms}. In de startstand ligt hoek ${h+1} op plek ${h+1}.`,'plek',q+1,[[a.p[h]+1,`Begin met ${b.nm}. Die staat rechts en gaat dus eerst.`],[pinv(b.p)[h]+1,'Tegen de klok in draaien, dus de andere kant op.'],[h+1,'Hoek '+(h+1)+' blijft bij deze beweging niet liggen.']],`Volg hoek ${h+1} in het beeld.`,`Hoek ${h+1} ligt nu op plek ${q+1}.`,{tussen:true}),
      G1(`Doe nu ${a.nm}. Op welke plek komt hoek ${h+1}?`,`Hoek ${h+1} ligt op plek ${q+1}. ${a.nm} is: ${a.oms}. De assen zijn niet meegedraaid.`,'plek',p[h]+1,[[q+1,'Daar lag hij al. Voer de tweede beweging nog uit.'],[om.p[h]+1,'Let op: de assen liggen vast in het vlak. Ze zijn niet meegedraaid.'],[a.p[h]+1,`Ga verder vanaf plek ${q+1}, niet vanaf de start.`]],`Kijk waar plek ${q+1} heen gaat.`,`Van plek ${q+1} naar plek ${p[h]+1}.`,{tussen:true}),
      K('Welke ene beweging doet hetzelfde?',`Hoek ${h+1} moet van plek ${h+1} naar plek ${p[h]+1}. Volg ook een tweede hoek.`,metOms(g),[...(om!==g?[[metOms(om),`Dat is ${b.nm} ∘ ${a.nm}. Doe eerst ${b.nm} en dan pas ${a.nm}. En laat de assen vast liggen.`]]:[]),...hussel(zelfde).map(e=>[metOms(e),`Hoek ${h+1} klopt dan. Controleer ook een andere hoek. ${misHoek(g.p,e.p)}`]),...hussel(v.els.filter(e=>e!==g&&e!==om)).map(e=>[metOms(e),misHoek(g.p,e.p)])],{uit:`${a.nm} ∘ ${b.nm} = ${g.nm}, want ${ligging(v,p)}.`})],res:`${a.nm} ∘ ${b.nm} = ${g.nm}`};
}

/* 2. Permutaties */
const tweeRij=(...l)=>({rijen:[['plek',...reeks(l[0][1].length,i=>i+1)],...l.map(([k,p])=>[k,...p.map(x=>x+1)])]});
const SIG='σ(1) = 3 betekent: wat op plek 1 ligt, gaat naar plek 3.',ZEG='σ (sigma) en τ (tau) zijn permutaties.';
const rijVeld=(p,nm)=>p.map((x,i)=>({l:`${nm}(${i+1}) =`,a:x+1}));
function vBeeldPunt(){
  const n=5;let s,t,k;do{s=willP(n);t=willP(n);k=rnd(0,n-1);}while(s[t[k]]===t[s[k]]||t[k]===k||s[t[k]]===t[k]);const u=s[t[k]];
  return {chk:{soort:'punt',s,t,k},tag:'eerst τ, dan σ',ask:`${ZEG} σ ∘ τ betekent: eerst τ, dan σ.`,big:`Bereken (σ ∘ τ)(${k+1}).`,tabel:tweeRij(['τ',t],['σ',s]),cap:['Volg één draad',`Begin bovenaan op plek ${k+1}.`],
    scene:f=>draden([t,f>1?s:null],{nm:['τ','σ'],volg:f>0?k:null}),
    steps:[G1(`Bereken τ(${k+1})`,`Kijk in de rij van τ, onder plek ${k+1}.`,`τ(${k+1}) =`,t[k]+1,[[s[k]+1,'Dat is σ. Begin met τ, die staat rechts.'],[t.indexOf(k)+1,`Zoek ${k+1} in de bovenste rij en lees eronder af.`]],'Zoek de plek in de bovenste rij.',`τ(${k+1}) = ${t[k]+1}.`,{tussen:true}),
      G1(`Bereken (σ ∘ τ)(${k+1})`,`Neem de uitkomst van τ. Kijk waar σ die heen stuurt.`,`(σ ∘ τ)(${k+1}) =`,u+1,[[t[s[k]]+1,'Dat is eerst σ, dan τ. Het moet andersom.'],[t[k]+1,'Dat is alleen τ. Doe daarna nog σ.'],[s[k]+1,'Dat is alleen σ. Begin met τ.']],'Doe eerst τ en gebruik die uitkomst bij σ.',`${k+1} gaat met τ naar ${t[k]+1}, en ${t[k]+1} gaat met σ naar ${u+1}.`)],res:`(σ ∘ τ)(${k+1}) = ${u+1}`};
}
function vSamen(){
  const n=kies([3,4,4]);let s,t;do{s=willP(n);t=willP(n);}while(isE(s)||isE(t)||gelijk(na(s,t),na(t,s)));const p=na(s,t),o=na(t,s);
  return {chk:{soort:'samen',s,t},tag:'samenstellen',ask:`${ZEG} σ ∘ τ betekent: eerst τ, dan σ.`,big:'Bereken de hele permutatie σ ∘ τ.',tabel:tweeRij(['τ',t],['σ',s]),cap:['Twee lagen draden','Volg elke draad van boven naar onder.'],
    scene:f=>draden([t,f>1?s:null],{nm:['τ','σ'],kop:f>1?`onderaan: σ ∘ τ`:''}),
    steps:[K('Welke permutatie voer je het eerst uit?','σ ∘ τ lees je van rechts naar links.','τ, de rechter',[['σ, de linker','De rechter gaat eerst, net als bij functies: σ(τ(x)).'],['Dat maakt niet uit','Hier wel. De andere volgorde geeft een andere permutatie.']],{tussen:true,uit:'Eerst τ, dan σ.'}),
      {t:'Vul σ ∘ τ in',hint:'Neem elke plek. Zoek op waar τ hem heen stuurt. Kijk dan waar σ die plek heen stuurt.',type:'getal',velden:rijVeld(p,'').map((v,i)=>({...v,l:`${i+1} gaat naar`})),diagFn:w=>w.every((x,i)=>x===o[i]+1)?'Dat is eerst σ, dan τ. Doe het andersom.':w.every((x,i)=>x===t[i]+1)?'Dat is alleen τ. Doe daarna nog σ.':new Set(w).size<n?'Elke plek komt precies één keer voor.':(i=>i<0?null:`Kijk naar ${i+1}: τ stuurt hem naar ${t[i]+1}. Waar gaat ${t[i]+1} heen met σ?`)(w.findIndex((x,i)=>x!==p[i]+1)),tip:'Eerst τ, dan σ.',uit:`${p.map((x,i)=>`${i+1} → ${t[i]+1} → ${x+1}`).join(', ')}.`}],res:`σ ∘ τ = ${p.map(x=>x+1).join(' ')}`};
}
function vOmkeer(){
  const n=kies([4,5]),p=willNiet(n,p=>orde(p)>2),q=pinv(p),k=rnd(0,n-1);
  return {chk:{soort:'invP',p},tag:'inverse permutatie',ask:'De inverse σ⁻¹ brengt alles terug. Doe je eerst σ en dan σ⁻¹, dan ligt alles weer op zijn plek.',big:'Bereken σ⁻¹.',tabel:tweeRij(['σ',p]),cap:['Alles weer terug','Draai de pijlen om.'],
    scene:f=>f<2?draden([p],{nm:['σ']}):draden([p,q],{nm:['σ','σ⁻¹'],kop:'alles ligt weer op zijn plek'}),
    steps:[G1(`Welke plek gaat met σ naar ${k+1}?`,`Zoek de ${k+1} in de rij van σ. Kijk welk getal erboven staat.`,'plek',q[k]+1,[[p[k]+1,`Dat is σ(${k+1}). Zoek ${k+1} in de onderste rij.`]],`Zoek ${k+1} in de rij van σ, niet in de rij plek.`,`σ(${q[k]+1}) = ${k+1}, dus σ⁻¹(${k+1}) = ${q[k]+1}.`,{tussen:true}),
      {t:'Vul σ⁻¹ in',hint:'Lees de tabel van onder naar boven.',type:'getal',velden:rijVeld(q,'σ⁻¹'),diagFn:w=>w.every((x,i)=>x===p[i]+1)?'Dat is σ zelf. Lees de tabel van onder naar boven.':new Set(w).size<n?'Elke plek komt precies één keer voor.':null,tip:'Lees de tabel van onder naar boven.',uit:`${q.map((x,i)=>`σ(${x+1}) = ${i+1}`).join(', ')}. Draai alle pijlen om.`}],res:`σ⁻¹ = ${q.map(x=>x+1).join(' ')}`};
}
function vVolgordes(){
  const n=rnd(3,7),w=kies([['boeken','op een plank'],['leerlingen','in een rij'],['kaarten','naast elkaar'],['liedjes','op een speellijst']]),vast=n>3&&Math.random()<.45,m=vast?n-1:n,a=fac(m),som=reeks(m,i=>m-i).join(' · ');
  return {chk:{soort:'volgordes',n,vast},tag:'n!',ask:`n! (zeg: n faculteit) is n · (n − 1) · … · 2 · 1. Je zet ${n} verschillende ${w[0]} ${w[1]}.`,big:vast?`Eén van de ${n} heeft een vaste plek. Hoeveel volgordes zijn er?`:'Hoeveel volgordes zijn er?',cap:['Plek voor plek kiezen','Bij elke plek heb je één keuze minder.'],
    scene:f=>beeld(reeks(m,i=>{const b=Math.min(84,500/m),x=280-m*b/2+i*b;return vak(x+4,200,b-8,90,{k:i%2?'#fff':LICHT})+t0(x+b/2,245,f>1||(f>0&&i===0)?m-i:'?',36);}).join('')+T(280,150,'keuzes per plek',{m:22,k:ZACHT})+(f>1?T(280,360,`${m}! = ${a}`,{m:32,k:BLAUW}):''),`${m} vakjes voor het aantal keuzes per plek${f>1?`: ${som} = ${a}`:''}`),
    steps:[G1('Hoeveel keuzes heb je voor de eerste plek die vrij is?',vast?'Het vaste ding doet niet meer mee.':'Alle dingen zijn nog vrij.','keuzes',m,[[n,'Eén ding heeft al een vaste plek.'],[1,'Je mag nog uit meer dingen kiezen.']],'Tel de dingen die nog vrij zijn.',`${m} keuzes. Daarna steeds één minder.`,{tussen:true}),
      G1('Hoeveel volgordes zijn er?',`Vermenigvuldig: ${m} keuzes, dan ${m-1}, enzovoort tot 1.`,'volgordes',a,[[fac(n),`Eén ding ligt vast. Reken met ${n-1} dingen.`],[m*m,'Je hebt elke keer één keuze minder.'],[m*(m+1)/2,'Vermenigvuldig de keuzes. Niet optellen.'],[m**m,'Je hebt elke keer één keuze minder.'],[a*(m+1),'Je hebt één factor te veel.']],`Reken ${m}! uit.`,`${som} = ${a}.`)],res:`${m}! = ${a}`};
}

/* 3. Kringen */
const KR='(1 3 2) is een kring: 1 gaat naar 3, 3 gaat naar 2, en 2 gaat terug naar 1.';
function vNaarKring(){
  const n=kies([5,6,6]),p=willNiet(n,p=>orde(p)>2),k1=kringen(p)[0].length;
  return {chk:{soort:'naarKring',p},tag:'kringen maken',ask:KR+' Wat blijft staan, mag je weglaten.',big:'Schrijf σ in kringnotatie.',tabel:tweeRij(['σ',p]),cap:['Loop de kring rond','Begin bij 1 en volg de pijlen.'],
    scene:f=>f<2?draden([p],{nm:['σ']}):kringBeeld(p,kringTekst(p)),
    steps:[G1('Hoeveel getallen zitten er in de kring van 1?','Begin bij 1. Kijk waar σ hem heen stuurt. Ga zo door tot je weer bij 1 bent.','getallen',k1,[[k1-1,'Tel de 1 zelf ook mee.'],[k1+1,'Tel de 1 maar één keer.'],[n,'Je bent al eerder terug bij 1.']],'Stop zodra je weer bij 1 bent.',k1===1?'1 blijft staan. Die kring heeft lengte 1.':`${[...kringen(p)[0],0].map(x=>x+1).join(' → ')}: ${k1} getallen.`,{tussen:true}),
      {t:'Schrijf alle kringen op',hint:'Ga na de eerste kring verder met het kleinste getal dat je nog niet hebt gehad. Bijvoorbeeld (1 4)(2 5 3).',type:'getal',velden:[kringVeld('σ =',p)],knoppen:['(',')'],diagFn:(w,inv)=>{const q=leesKring(inv[0],n);return !q?`Schrijf kringen met haakjes, zoals (1 4)(2 5 3). Elk getal van 1 tot en met ${n} hoogstens één keer.`:gelijk(q,pinv(p))?'Je leest de pijlen de verkeerde kant op. Na 1 schrijf je σ(1).':(i=>`Bij jou gaat ${i+1} naar ${q[i]+1}. In de tabel gaat ${i+1} naar ${p[i]+1}.`)(q.findIndex((x,i)=>x!==p[i]));},tip:'Volg de pijlen vanaf 1.',uit:`σ = ${kringTekst(p)}.${p.some((x,i)=>x===i)?` ${enLijst(p.map((x,i)=>x===i?i+1:0).filter(Boolean))} ${p.filter((x,i)=>x===i).length>1?'blijven':'blijft'} staan.`:''}`}],res:kringTekst(p)};
}
function vVanKring(){
  const n=kies([5,6]),p=willNiet(n,p=>lang(p).some(k=>k.length>2)),l=lang(p).map(k=>{const d=rnd(0,k.length-1);return [...k.slice(d),...k.slice(0,d)];}),g=kies(l.filter(k=>k.length>2)),i1=g.at(-1),i2=g[rnd(0,g.length-2)],s=kr(l);
  return {chk:{soort:'vanKring',s,n,i:i1},tag:'kringen lezen',ask:KR,big:`σ = ${s} op de getallen 1 tot en met ${n}. Wat is σ(${i1+1})?`,cap:['Naar het volgende getal','De laatste gaat terug naar de eerste.'],
    scene:f=>f<2?beeld(l.map((k,j)=>T(280,180+j*70,`(${k.map(x=>x+1).join(' ')})`,{m:44})).join(''),`De kringen ${s}`):kringBeeld(p,s),
    steps:[G1(`Wat is σ(${i2+1})?`,`Zoek ${i2+1} in een kring. Het getal erachter is het antwoord.`,`σ(${i2+1}) =`,p[i2]+1,[[pinv(p)[i2]+1,'Dat is het getal ervóór. Kijk naar het getal erachter.'],[i2+1,'Alleen getallen die niet in een kring staan, blijven staan.']],`Kijk naar het getal direct na ${i2+1}.`,`Na ${i2+1} komt ${p[i2]+1}.`,{tussen:true}),
      G1(`Wat is σ(${i1+1})?`,`${i1+1} staat als laatste in zijn kring.`,`σ(${i1+1}) =`,p[i1]+1,[[i1+1,'De laatste blijft niet staan. Hij gaat terug naar het begin van zijn kring.'],[pinv(p)[i1]+1,'Dat is het getal ervóór.'],...(l[l.indexOf(g)+1]?[[l[l.indexOf(g)+1][0]+1,'Je springt naar de volgende kring. Blijf in dezelfde kring.']]:[])],'Ga terug naar het begin van dezelfde kring.',`Na de laatste begin je opnieuw: ${i1+1} gaat naar ${p[i1]+1}.`)],res:`σ(${i1+1}) = ${p[i1]+1}`};
}
const TYPEN=[[3,2],[4,2],[4,3],[5,2],[3,3],[2,2,3],[6,2],[4,4],[5,3],[2,2],[4,2,2],[3,3,2],[6,3],[5]];
function vOrdeP(){
  const ty=kies(TYPEN),n=ty.reduce((a,b)=>a+b,0),h=willP(n);let q=0;const l=ty.map(k=>{q+=k;return h.slice(q-k,q);}),p=reeks(n);l.forEach(k=>k.forEach((x,i)=>p[x]=k[(i+1)%k.length]));const o=ty.reduce(kgv,1),mx=Math.max(...ty),prod=ty.reduce((a,b)=>a*b,1);
  return {chk:{soort:'ordeP',p},tag:'orde en kgv',ask:'De orde van σ is hoe vaak je σ minstens moet uitvoeren tot alles weer op zijn plek ligt. Elke keer schuift ieder getal één plaats door in zijn kring.',big:`Wat is de orde van σ = ${kr(l)}?`,cap:['Wanneer is alles terug?','Elke kring heeft zijn eigen ritme.'],
    scene:f=>kringBeeld(p,f>1?`na ${o} keer is alles terug`:''),
    steps:[G1('Hoe lang is de langste kring?','Tel de getallen in elke kring.','lengte',mx,[[n,'Tel per kring, niet alles samen.'],[ty.length,'Dat is het aantal kringen.']],'Tel de getallen in de langste kring.',`De lengtes zijn ${enLijst(ty)}.`,{tussen:true}),
      G1('Wat is de orde van σ?',ty.length>1?'Zoek het kleinste getal dat een veelvoud is van elke lengte (kgv).':'Er is maar één kring.','orde',o,[[n,'Niet optellen. Zoek het kleinste gemeenschappelijke veelvoud (kgv) van de lengtes.'],[prod,'Dan is alles terug, maar het kan eerder. Neem het kgv.'],[mx,`Na ${mx} keer is de langste kring terug, maar een andere nog niet.`]],'Neem het kgv van de kringlengtes.',ty.length>1?`kgv(${ty.join(', ')}) = ${o}.`:`Eén kring van ${mx}: na ${o} keer is alles terug.`)],res:`orde van ${kr(l)} is ${o}`};
}
function vEven(){
  const n=kies([5,6,7]),p=willNiet(n,p=>{const l=lang(p);return l.length>=1&&l[0].length+(l[1]||[]).length>=4;}),l=lang(p),a=wissels(p),k=l[0],w=k.length-1;
  return {chk:{soort:'even',p},tag:'even of oneven',ask:'Een verwisseling ruilt precies twee dingen. Een permutatie is even als je hem maakt met een even aantal verwisselingen, en anders oneven.',big:`Is σ = ${kr(l)} even of oneven?`,cap:['Tel de verwisselingen','(1 2 3) = (1 2) ∘ (2 3): twee verwisselingen.'],
    scene:f=>kringBeeld(p,f>1?`${l.map(k=>k.length-1).join(' + ')}${l.length>1?` = ${a}`:' verwisselingen'}`:''),
    steps:[G1(`Hoeveel verwisselingen heb je minstens nodig voor (${k.map(x=>x+1).join(' ')})?`,'Een kring van 2 is één verwisseling. Elk extra getal kost er één meer.','verwisselingen',w,[[w+1,'Eentje minder: het laatste getal valt vanzelf goed.'],[1,'Eén verwisseling ruilt maar twee dingen.']],'Neem de lengte van de kring min 1.',`Een kring van ${w+1} kost ${w} ${w===1?'verwisseling':'verwisselingen'}.`,{tussen:true}),
      G1('Hoeveel verwisselingen zijn het samen?','Doe dit voor elke kring en tel op.','samen',a,[[l.reduce((s,k)=>s+k.length,0),'Trek van elke kring 1 af.'],[w,'Tel de andere kringen ook mee.'],[l.length,'Dat is het aantal kringen.']],'Lengte min 1, voor elke kring.',`${l.length>1?`${l.map(k=>k.length-1).join(' + ')} = ${a}`:`Er is maar één kring, dus ${a}`}.`,{tussen:true}),
      K('Even of oneven?','Kijk naar het totaal aantal verwisselingen, niet naar de lengte van de kringen.',a%2?'oneven':'even',[[a%2?'even':'oneven',`Een kring van lengte 3 kost 2 verwisselingen. Tel zo alle kringen. Het zijn er samen ${a}.`]],{uit:`${a} ${a===1?'verwisseling':'verwisselingen'}, dus ${a%2?'oneven':'even'}.`})],res:`${kr(l)} is ${a%2?'oneven':'even'}`};
}
function vKringMaal(){
  const n=4;let s,t,p;do{s=willP(n);t=willP(n);p=na(s,t);}while(lang(s).length!==1||lang(t).length!==1||isE(p)||gelijk(p,na(t,s))||p[0]===0);const o=na(t,s),S=kringTekst(s),U=kringTekst(t);
  return {chk:{soort:'kringMaal',s,t},tag:'kringen samenstellen',ask:'Ook hier geldt: de rechter kring gaat eerst.',big:`Schrijf ${S} ∘ ${U} met kringen die elkaar niet raken.`,cap:['Twee keer kijken',`Eerst ${U}, dan ${S}.`],
    scene:f=>draden([t,f>1?s:null],{nm:['1e','2e'],volg:f===1?0:null,kop:f>1?kringTekst(p):''}),
    steps:[G1('Volg de 1. Waar komt hij uiteindelijk uit?',`Zoek 1 in ${U}. Neem die uitkomst mee naar ${S}. Staat een getal niet in de kring, dan blijft het staan.`,'1 gaat naar',p[0]+1,[[o[0]+1,`Begin met de rechter kring: ${U}.`],[t[0]+1,`Doe daarna ook ${S} nog.`]],'Eerst rechts, dan links.',`1 → ${t[0]+1} → ${p[0]+1}.`,{tussen:true}),
      {t:'Schrijf het resultaat in kringen',hint:'Ga verder met het getal waar je uitkwam. Voer elke keer beide kringen uit. Stop als je terug bent.',type:'getal',velden:[kringVeld('resultaat',p)],knoppen:['(',')'],diagFn:(w,inv)=>{const q=leesKring(inv[0],n);return !q?'Schrijf kringen met haakjes, zoals (1 4 2). Elk getal hoogstens één keer.':gelijk(q,o)?`Je begon links. De rechter kring ${U} gaat eerst.`:gelijk(q,pinv(p))?'Je schrijft de kring de verkeerde kant op.':(i=>`Controleer ${i+1}: die gaat eerst naar ${t[i]+1}. Waar gaat ${t[i]+1} dan heen?`)(q.findIndex((x,i)=>x!==p[i]));},tip:'Eerst rechts, dan links.',uit:`${reeks(n,i=>`${i+1} → ${t[i]+1} → ${p[i]+1}`).join(', ')}. Dus ${kringTekst(p)}.`}],res:`${S} ∘ ${U} = ${kringTekst(p)}`};
}

/* 4. Groepsregels */
const REGELS=['Nee, hij is niet gesloten','Nee, hij is niet associatief','Nee, er is geen neutraal element','Nee, niet elk element heeft een inverse'],RNAAM=['gesloten','associatief','neutraal element','inverse'];
/* [verzameling, bewerking, eerste regel die misgaat (0 = groep), uitleg, voor de test] */
function groepVraag(){
  const n=rnd(4,12),p=kies([5,7,11]),q=kies([[4,2,2],[6,2,3],[8,2,4],[9,3,3],[10,2,5],[12,3,4]]);
  return kies([
    ()=>[`0 tot en met ${n-1}`,`optellen modulo ${n}`,0,`0 is neutraal en de inverse van a is ${n} − a (en 0 bij 0). Dit is ℤ${onder(n)}.`,{t:'plus',l:reeks(n),n}],
    ()=>[`1 tot en met ${p-1}`,`vermenigvuldigen modulo ${p}`,0,`${p} is een priemgetal. Dus heeft elk getal een inverse.`,{t:'keer',l:reeks(p-1,i=>i+1),n:p}],
    ()=>[`1 tot en met ${q[0]-1}`,`vermenigvuldigen modulo ${q[0]}`,1,`${q[1]} · ${q[2]} = ${q[1]*q[2]} ≡ 0 (mod ${q[0]}), en 0 zit er niet in.`,{t:'keer',l:reeks(q[0]-1,i=>i+1),n:q[0]}],
    ()=>[`0 tot en met ${n-1}`,`vermenigvuldigen modulo ${n}`,4,'1 is neutraal, maar 0 keer iets is altijd 0. Dus 0 heeft geen inverse.',{t:'keer',l:reeks(n),n}],
    ()=>['alle gehele getallen','optellen',0,'0 is neutraal en de inverse van a is −a.',{t:'inf',nm:'Z+'}],
    ()=>['alle even gehele getallen','optellen',0,'Even plus even is even. 0 is even, en −a ook.',{t:'inf',nm:'2Z+'}],
    ()=>['alle oneven gehele getallen','optellen',1,'3 + 5 = 8, en 8 is even.',{t:'inf',nm:'odd+'}],
    ()=>['alle gehele getallen','aftrekken',2,'(9 − 4) − 3 = 2, maar 9 − (4 − 3) = 8.',{t:'inf',nm:'Z-'}],
    ()=>['de getallen 1, 2, 3, …','optellen',3,'Het zou 0 moeten zijn, maar 0 zit er niet in.',{t:'inf',nm:'N1+'}],
    ()=>['de getallen 0, 1, 2, …','optellen',4,'0 is neutraal, maar 3 + ? = 0 lukt niet met deze getallen.',{t:'inf',nm:'N0+'}],
    ()=>['de getallen 1, 2, 3, …','vermenigvuldigen',4,'1 is neutraal, maar 2 · ? = 1 lukt niet met deze getallen.',{t:'inf',nm:'N1*'}],
    ()=>['alle breuken groter dan 0','vermenigvuldigen',0,'1 is neutraal. De inverse van a/b is b/a.',{t:'inf',nm:'Q*'}],
    ()=>['de draaiingen van een vierkant (met niets doen)','na elkaar uitvoeren',0,'Twee draaiingen geven weer een draaiing. Terugdraaien is de inverse.',{t:'sym',v:'vierkant',l:[0,1,2,3]}],
    ()=>['de drie spiegelingen van een gelijkzijdige driehoek','na elkaar uitvoeren',1,'Twee spiegelingen na elkaar geven een draaiing, of niets doen.',{t:'sym',v:'driehoek',l:[3,4,5]}]
  ])();
}
function vIsGroep(){
  const [S,op,r,u,def]=groepVraag(),OK_=['De uitkomst zit altijd weer in de verzameling.','Haakjes verplaatsen verandert de uitkomst hier niet.','Er is wel een element dat niets verandert.','Elk element kun je hier ongedaan maken.'],fb=i=>r===0||i<r-1?OK_[i]:i>r-1?`Er gaat eerder al een regel mis: ${RNAAM[r-1]}.`:'';
  return {chk:{soort:'isGroep',def,r},tag:'groep of niet',ask:'Controleer in deze volgorde: gesloten, associatief, neutraal element, inverse. Noem de eerste regel die misgaat.',big:`Is dit een groep? ${S[0].toUpperCase()+S.slice(1)}, met ${op}.`,cap:['Vier regels','Gaat er één mis, dan is het geen groep.'],
    scene:f=>bord(['gesloten','associatief','neutraal element','inverse'].map((t,i)=>f<2?`${i+1}. ${t}`:r===0||i<r-1?[`✓ ${t}`,LICHT]:i===r-1?[`✗ ${t}`,ORANJE]:`${i+1}. ${t}`)),
    steps:[JN('Is de verzameling gesloten?','Neem twee elementen. Zit de uitkomst altijd weer in de verzameling?',r!==1,r===1?u:'De uitkomst zit altijd weer in de verzameling.',r===1?`Er is een tegenvoorbeeld. ${u}`:'Je vindt geen uitkomst die erbuiten valt.',{tussen:true}),
      K('Is het een groep?','Vraag je af: welk element verandert niets? Kun je elk element ongedaan maken?',r===0?'Ja, alle vier de regels kloppen':REGELS[r-1],[...hussel(REGELS.map((t,i)=>[t,fb(i)]).filter((_,i)=>i!==r-1)),...(r?[['Ja, alle vier de regels kloppen',u]]:[])].sort((a,b)=>b[0].startsWith('Ja')-a[0].startsWith('Ja')),{uit:u})],res:`${S}, ${op}: ${r?'geen groep':'groep'}`};
}
function vInvMod(){
  const keer=Math.random()<.55,n=keer?kies([5,7,11,13]):rnd(5,15),a=keer?rnd(2,n-2):rnd(1,n-1),e=keer?1:0,x=reeks(n).find(y=>(keer?a*y:a+y)%n===e);
  return {chk:{soort:'invMod',keer,n,a},tag:'inverse zoeken',ask:'De inverse van a maakt a ongedaan: samen geven ze het neutrale element.',big:keer?`Getallen 1 tot en met ${n-1}, vermenigvuldigen modulo ${n}. Wat is de inverse van ${a}?`:`ℤ${onder(n)}: getallen 0 tot en met ${n-1}, optellen modulo ${n}. Wat is de inverse van ${a}?`,cap:['Terug naar neutraal','Welk getal verandert niets?'],
    scene:f=>bord([`neutraal: ${f>0?e:'?'}`,[`${a} ${keer?'·':'+'} ${f>1?x:'?'} ≡ ${f>0?e:'?'} (mod ${n})`,f>1?ORANJE:LICHT]]),
    steps:[G1('Wat is het neutrale element?',keer?'Welk getal verandert niets bij vermenigvuldigen?':'Welk getal verandert niets bij optellen?','neutraal',e,[[1-e,keer?'Keer 0 maakt alles 0. Welk getal verandert niets?':'Plus 1 verandert het getal wel.']],'Het neutrale element verandert niets.',`${e} verandert niets.`,{tussen:true}),
      G1(`Wat is de inverse van ${a}?`,keer?`Zoek x met ${a} · x ≡ 1 (mod ${n}).`:`Zoek x met ${a} + x ≡ 0 (mod ${n}).`,'inverse',x,[[-a,`Het antwoord ligt van ${e} tot en met ${n-1}. Tel er ${n} bij op.`],[n-a,`Dat is de inverse bij optellen. Hier moet ${a} · x ≡ 1.`],[keer?1/a:NaN,'Een breuk zit niet in de verzameling. Zoek een geheel getal.'],[a,`Controleer: samen moet het ${e} geven.`]],keer?`Loop de tafel van ${a} af tot je 1 meer hebt dan een veelvoud van ${n}.`:`Vul aan tot ${n}.`,keer?`${a} · ${x} = ${a*x} ≡ 1 (mod ${n}).`:`${a} + ${x} = ${n} ≡ 0 (mod ${n}).`)],res:`inverse van ${a} is ${x}`};
}
function vNieuw(){
  const k=kies([-6,-5,-4,-3,-2,2,3,4,5,6]);let x,y,a;do{x=rnd(1,9);y=rnd(1,9);a=rnd(1,9);}while(a===-k||x===y||x===-k||y===-k);const K1=`${k<0?'−':'+'} ${Math.abs(k)}`,e=-k,i=-2*k-a,h=v=>v<0?`(${nl(v)})`:nl(v);
  return {chk:{soort:'nieuw',k,x,y,a},tag:'nieuwe bewerking',ask:'Een bewerking mag je zelf verzinnen. Deze werkt op alle gehele getallen, ook op negatieve.',big:`a ∗ b = a + b ${K1}. Wat is de inverse van ${a}?`,cap:['Nieuwe spelregels','Het neutrale element hoeft niet 0 te zijn.'],
    scene:f=>bord([`a ∗ b = a + b ${K1}`,`neutraal: ${f>1?nl(e):'?'}`,[`${a} ∗ ${f>2?h(i):'?'} = ${f>1?nl(e):'?'}`,f>2?ORANJE:LICHT]]),
    steps:[G1(`Bereken ${x} ∗ ${y}`,`Vul a = ${x} en b = ${y} in.`,`${x} ∗ ${y} =`,x+y+k,[[x+y,`Vergeet ${K1} niet.`],[x*y+k,'Eerst optellen, niet vermenigvuldigen.']],'Vul de getallen in de regel in.',`${x} + ${y} ${K1} = ${nl(x+y+k)}.`,{tussen:true}),
      G1('Wat is het neutrale element?',`Zoek e zodat a ∗ e = a. Dus a + e ${K1} = a.`,'e =',e,[[0,`a ∗ 0 = a ${K1}. Dat verandert a wel.`],[k,'Let op het teken.']],`e ${K1} moet 0 zijn.`,`e = ${nl(e)}, want a + ${h(e)} ${K1} = a.`,{tussen:true}),
      G1(`Wat is de inverse van ${a}?`,`Zoek x zodat ${a} ∗ x gelijk is aan het neutrale element.`,'x =',i,[[-a,'Dat is de inverse bij gewoon optellen. Hier is het neutrale element geen 0.'],[k-a,'Let op het teken van het neutrale element.'],[e-a,`Tel ook ${K1} nog mee in je vergelijking.`]],`Los op: ${a} + x ${K1} = ${nl(e)}.`,`${a} + ${h(i)} ${K1} = ${nl(e)}.`)],res:`inverse van ${a} is ${nl(i)}`};
}
function vTerug(){
  const v=kies([VORM.driehoek,VORM.vierkant]);let a,b,ia,ib,l;const doe=(...q)=>q.reduce((p,e)=>na(e.p,p),reeks(v.n)),inv=e=>zoekEl(v,pinv(e.p));
  do{a=kies(v.els.slice(1));b=kies(v.els.slice(1));ia=inv(a);ib=inv(b);const na1=doe(b,a);l=[[ib,ia,`Je maakt eerst ${b.nm} ongedaan. Maar ${a.nm} ligt er nog overheen. Begin met de laatste.`],[a,b,`${ia===a?'':`${a.nm} nog eens doen maakt ${a.nm} niet ongedaan. `}Draai elke beweging terug, in omgekeerde volgorde.`],[b,a,'Dan doe je alles nog een keer. Je moet terug.']].filter(([x,y])=>!isE(na(doe(x,y),na1)));}while(l.length<2||gelijk(na(a.p,b.p),na(b.p,a.p)));
  const n2=(x,y)=>`eerst ${x.nm}, dan ${y.nm}`,g=doe(b,a);
  return {chk:{soort:'terug',v:v.sl,a:a.p,b:b.p},tag:'terug naar de start',ask:`${VAST} Je doet eerst ${b.nm} (${b.oms}) en dan ${a.nm} (${a.oms}).`,big:`Hoe maak je ${a.nm} ∘ ${b.nm} ongedaan?`,cap:['De weg terug','Wat je het laatst deed, maak je het eerst ongedaan.'],
    scene:f=>figBeeld(v,f>1?EEN:mmul(mat(a),mat(b)),f>1?'terug bij de start':`na ${b.nm} en ${a.nm}`,f>1?`De ${v.naam} ligt weer in de startstand`:`De ${v.naam} na ${b.nm} en ${a.nm}: ${ligging(v,g)}`),
    steps:[K(`Wat maakt ${a.nm} ongedaan?`,'Bij een draaiing draai je terug, of je maakt het rondje vol. Een spiegeling doe je nog eens.',metOms(ia),hussel(v.els.filter(e=>e!==ia)).map(e=>[metOms(e),e===a?`Twee keer ${a.nm} is niet hetzelfde als niets doen.`:`${e.nm} ∘ ${a.nm} is niet hetzelfde als niets doen.`]),{tussen:true,uit:`${ia.nm} ∘ ${a.nm} = e.`}),
      K('Kies de goede weg terug',`Je deed het laatst ${a.nm}. Maak die dus het eerst ongedaan.`,n2(ia,ib),l.map(([x,y,f])=>[n2(x,y),f]),{uit:`${ia.nm} maakt ${a.nm} ongedaan en ${ib.nm} maakt ${b.nm} ongedaan.`})],res:`terug: ${n2(ia,ib)}`};
}

/* 5. Tabel en orde */
const elOpties=(G,g,f)=>hussel(reeks(G.n).filter(i=>i!==g)).map(i=>[G.nm[i],f(i)]);
const LEES='Tabel lezen: bij a ∘ b kijk je in rij a en kolom b. De kolom is de beweging die je het eerst doet.';
function vLees(){
  const G=kies([D3,D3,D4,S3]);let a,b,c,x,y;do{[a,b,c]=[1,2,3].map(()=>rnd(1,G.n-1));x=G.t[a][b];y=G.t[x][c];}while(G.t[a][b]===G.t[b][a]||x===0||G.t[x][c]===G.t[c][x]);
  return {chk:{soort:'lees',g:G.naam,a,b,c},tag:'tabel lezen',ask:LEES,big:`Bereken (${G.nm[a]} ∘ ${G.nm[b]}) ∘ ${G.nm[c]}.`,cap:[`Tabel: ${G.naam}`,'Zoek de rij en de kolom. Lees af waar ze elkaar raken.'],
    scene:f=>tabel(G,{mark:f>1?[x,c]:f>0?[a,b]:null,kop:f>1?`${G.nm[x]} ∘ ${G.nm[c]} = ${G.nm[y]}`:f>0?`${G.nm[a]} ∘ ${G.nm[b]} = ${G.nm[x]}`:''}),
    steps:[K(`Lees af: ${G.nm[a]} ∘ ${G.nm[b]}`,`Rij ${G.nm[a]}, kolom ${G.nm[b]}.`,G.nm[x],[[G.nm[G.t[b][a]],`Dat is ${G.nm[b]} ∘ ${G.nm[a]}. Je hebt rij en kolom verwisseld.`],...elOpties(G,x,()=>`Zoek rij ${G.nm[a]} links en kolom ${G.nm[b]} boven.`)],{tussen:true,uit:`${G.nm[a]} ∘ ${G.nm[b]} = ${G.nm[x]}.`}),
      K('Lees nu de uitkomst af',`Gebruik ${G.nm[a]} ∘ ${G.nm[b]} als rij. Neem dan kolom ${G.nm[c]}.`,G.nm[y],[[G.nm[G.t[c][x]],`Dat is ${G.nm[c]} ∘ ${G.nm[x]}. Je hebt rij en kolom verwisseld.`],[G.nm[x],`Dat is nog maar ${G.nm[a]} ∘ ${G.nm[b]}.`],...elOpties(G,y,()=>`Zoek rij ${G.nm[x]} en kolom ${G.nm[c]}.`)],{uit:`${G.nm[x]} ∘ ${G.nm[c]} = ${G.nm[y]}.`})],res:`(${G.nm[a]} ∘ ${G.nm[b]}) ∘ ${G.nm[c]} = ${G.nm[y]}`};
}
function vLeeg(){
  const G0=kies([zn(4),KLEIN,zn(5),zn(6),D3]),n=G0.n,h=[0,...hussel(reeks(n-1,i=>i+1))],q=pinv(h),nm=['e','a','b','c','d','f'].slice(0,n),G=maakGroep('een onbekende groep',nm,(i,j)=>q[G0.t[h[i]][h[j]]]);
  let i=rnd(1,n-1),j=rnd(1,n-1),g=G.t[i][j],gat=[];while(gat.length<Math.min(5,n-1)){const a=rnd(1,n-1),b=rnd(1,n-1);if(a!==i&&!gat.some(([x,y])=>x===a&&y===b))gat.push([a,b]);}
  const T0=G.t.map((r,a)=>r.map((x,b)=>(a===i&&b===j)||gat.some(([p,s])=>p===a&&s===b)?null:x)),rij=T0[i].filter(x=>x!==null).map(x=>nm[x]);
  return {chk:{soort:'leeg',T0,i,j},tag:'elk element één keer',ask:'In een groepstabel staat elk element precies één keer in elke rij en in elke kolom. e is het neutrale element.',big:'Welk element hoort op het vraagteken?',cap:['Net een sudoku','Kijk eerst naar de rij, dan naar de kolom.'],
    scene:f=>tabel(G,{gat,vraag:[i,j],uit:f>1,kop:f>1?`${nm[i]} ∘ ${nm[j]} = ${nm[g]}`:''}),
    steps:[G1(`Hoeveel vakken van rij ${nm[i]} zijn al ingevuld?`,`Zoek rij ${nm[i]}. Tel alleen de vakken met een letter, niet de kop.`,'vakken',n-1,[[n,'Eén vak is nog leeg. En de kop van de rij telt niet mee.']],'Tel de vakken met een letter in deze rij.',`Er staan ${n-1} elementen: ${rij.join(', ')}.`,{tussen:true}),
      K('Welk element ontbreekt?',`De elementen zijn ${nm.join(', ')}. Welk mis je in rij ${nm[i]}?`,nm[g],reeks(n).filter(x=>x!==g).map(x=>[nm[x],`${nm[x]} staat al in rij ${nm[i]}.`]),{uit:`Alleen ${nm[g]} staat nog niet in rij ${nm[i]}.`,max:6})],res:`op het vraagteken hoort ${nm[g]}`};
}
function vOrdeEl(){
  const s=kies(['plus','plus','keer','sym','sym']);let ask,big,o,st,e,naam,chk;
  if(s==='plus'){const n=rnd(6,15),a=rnd(2,n-1);o=n/ggd(a,n);naam=String(a);big=`Wat is de orde van ${a} in ℤ${onder(n)} (optellen modulo ${n})?`;e='0';st=reeks(Math.min(o,12),k=>a*(k+1)%n);chk={soort:'ordePlus',n,a};}
  else if(s==='keer'){const n=kies([5,7,11,13]),a=rnd(2,n-1);const l=[];let x=1;do{x=x*a%n;l.push(x);}while(x!==1);o=l.length;st=l;naam=String(a);big=`Wat is de orde van ${a} bij vermenigvuldigen modulo ${n}?`;e='1';chk={soort:'ordeKeer',n,a};}
  else{const v=kies([VORM.driehoek,VORM.vierkant,VORM.vijfhoek,VORM.zeshoek]),g=kies(v.els.slice(1));o=orde(g.p);naam=g.nm;big=`Wat is de orde van ${g.nm} (${g.oms}) bij een ${v.naam}?`;e='e';st=reeks(o,k=>zoekEl(v,macht(g.p,k+1)).nm);chk={soort:'ordeSym',v:v.sl,p:g.p};}
  const n=chk.n;
  return {chk,tag:'orde van een element',ask:'De orde van een element is hoe vaak je het minstens herhaalt tot je bij het neutrale element bent.',big,cap:['Steeds nog een keer','Schrijf de uitkomsten op een rij.'],
    scene:f=>beeld((f>1?st:reeks(3)).map((t,i)=>{const [x,y]=[70+(i%5)*105,120+Math.floor(i/5)*130];return stip(x,y,36,f>1?t:i===0?st[0]:'?',i===o-1&&f>1?ORANJE:'#fff',22)+T(x,y+60,`${i+1}×`,{m:18,k:BRUIN});}).join('')+(f>1?T(280,500,`orde ${o}`,{m:28,k:BLAUW}):''),f>1?`Uitkomsten: ${st.join(', ')}. De orde is ${o}`:`Rondjes voor de uitkomsten. Na 1 keer: ${st[0]}`),
    steps:[K('Wat is het neutrale element?','Dit element verandert niets.',s==='sym'?'e (niets doen)':e,s==='sym'?[[metOms({nm:'r',oms:'de kleinste draaiing'}),'Die verandert de ligging wel.'],['een spiegeling','Die draait de volgorde van de hoeken om.']]:[[s==='plus'?'1':'0',s==='plus'?'1 erbij optellen verandert het getal.':'Keer 0 geeft altijd 0.'],[String(n),`${n} zit niet in de verzameling.`]],{tussen:true,uit:s==='sym'?'e, niets doen.':`${e} verandert niets.`}),
      G1(`Wat is de orde van ${naam}?`,s==='plus'?`Tel ${naam} steeds bij zichzelf op, modulo ${n}. Stop bij 0.`:s==='keer'?`Bereken steeds de volgende macht van ${naam}, modulo ${n}. Stop bij 1.`:'Herhaal de beweging tot alles weer ligt als bij de start.','orde',o,[...(s==='sym'?[[1,'Alleen e heeft orde 1.'],[orde(VORM[chk.v].els[1].p),`Dat is de orde van r. Volg ${naam} zelf.`]]:[[+naam,'Dat is het element zelf. Tel hoeveel stappen je nodig hebt.'],[n,s==='plus'?'Je bent al eerder terug bij 0.':'Je bent eerder terug bij 1.'],[n-1,s==='keer'?'Je bent al eerder terug bij 1.':'Tel de stappen tot je op 0 bent.']]),[o-1,'Tel de stap naar het neutrale element ook mee.'],[o+1,'Je telt een stap te veel.']],'Schrijf elke uitkomst op en stop bij het neutrale element.',`${st.join(', ')}: na ${o} keer ben je terug.`)],res:`orde ${o}`};
}
const ABELS=[['de draaiingen van een vijfhoek','twee draaiingen kun je altijd verwisselen'],['ℤ₈ met optellen','a + b = b + a'],['de symmetrieën van een rechthoek','de volgorde maakt daar nooit uit'],['1 tot en met 6, vermenigvuldigen modulo 7','a · b = b · a'],['ℤ₁₂ met optellen','a + b = b + a'],['de draaiingen van een zeshoek','twee draaiingen kun je altijd verwisselen']],
  NIETAB=[['de symmetrieën van een gelijkzijdige driehoek','r ∘ s₁ = s₃, maar s₁ ∘ r = s₂.'],['de symmetrieën van een vierkant','h ∘ v = v ∘ h, maar r ∘ h is niet h ∘ r.'],['alle permutaties van drie dingen','(1 2) ∘ (2 3) is niet (2 3) ∘ (1 2).'],['alle permutaties van vier dingen','(1 2) ∘ (2 3) is niet (2 3) ∘ (1 2).'],['de symmetrieën van een regelmatige zeshoek','r ∘ s₁ is niet s₁ ∘ r.']];
function vAbels(){
  if(Math.random()<.45){const g=kies(ABELS);return {chk:{soort:'abelsGroep',goed:g[0]},tag:'abels of niet',ask:'Een groep is abels als de volgorde nooit uitmaakt: a ∘ b = b ∘ a voor elk paar.',big:'Welke groep is abels?',cap:['Mag je omwisselen?','Eén paar dat niet klopt, is genoeg om het te weerleggen.'],
    scene:f=>bord(['a ∘ b = b ∘ a',f>0?[g[1],ORANJE]:'voor elk paar?']),steps:[K('Kies de abelse groep','Probeer bij elke groep twee bewegingen om te wisselen. Bij draaien én spiegelen maakt de volgorde vaak uit.',g[0],hussel(NIETAB).slice(0,3).map(([t,f])=>[t,f]),{uit:`${g[0]}: ${g[1]}.`})],res:`abels: ${g[0]}`};}
  const G=kies([D3,D4]),paren=[];for(let a=1;a<G.n;a++)for(let b=a+1;b<G.n;b++)paren.push([a,b,G.t[a][b]===G.t[b][a]]);const [a,b]=kies(paren.filter(p=>!p[2])),wel=hussel(paren.filter(p=>p[2])).slice(0,3).map(([x,y])=>[`${G.nm[x]} en ${G.nm[y]}`,`${G.nm[x]} ∘ ${G.nm[y]} en ${G.nm[y]} ∘ ${G.nm[x]} zijn allebei ${G.nm[G.t[x][y]]}.`]);
  if(!wel.length||wel.length<2)wel.push([`e en ${G.nm[a]}`,'Met e mag je altijd omwisselen.']);
  return {chk:{soort:'abelsPaar',g:G.naam,a,b},tag:'abels of niet',ask:'Een groep is abels als a ∘ b = b ∘ a voor elk paar. De tabel is dan gelijk aan zijn spiegelbeeld in de diagonaal van linksboven naar rechtsonder.',big:'Welk paar laat zien dat deze groep niet abels is?',cap:[`Tabel: ${G.naam}`,'Vergelijk a ∘ b met b ∘ a.'],
    scene:f=>tabel(G,{mark:f>0?[a,b]:null,kop:f>0?`${G.nm[a]} ∘ ${G.nm[b]} = ${G.nm[G.t[a][b]]}, maar ${G.nm[b]} ∘ ${G.nm[a]} = ${G.nm[G.t[b][a]]}`:''}),
    steps:[K('Kies het paar','Zoek per paar twee vakken: rij a met kolom b, en rij b met kolom a.',`${G.nm[a]} en ${G.nm[b]}`,wel,{uit:`${G.nm[a]} ∘ ${G.nm[b]} = ${G.nm[G.t[a][b]]}, maar ${G.nm[b]} ∘ ${G.nm[a]} = ${G.nm[G.t[b][a]]}.`})],res:`${G.nm[a]} en ${G.nm[b]} wisselen niet`};
}

/* 6. Ondergroepen */
const veelv=(a,n)=>sorteer(new Set(reeks(n,k=>a*k%n)));
/* Een klok met de elementen van ℤn; aan = gekleurde plekken. */
function klokje(n,{aan=[],pad=[],kop='',alt}={}){const R=180,r=Math.min(24,R*Math.PI/n*.8),P=i=>[280+R*Math.sin(2*Math.PI*i/n),240-R*Math.cos(2*Math.PI*i/n)];let s=C(280,240,R,{k:'#fff',r:GRIJS,d:3});
  for(let j=1;j<pad.length;j++){const A=P(pad[j-1]),B=P(pad[j]),d=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/d,(B[1]-A[1])/d];s+=WB.pijl(A[0]+u[0]*r,A[1]+u[1]*r,B[0]-u[0]*(r+3),B[1]-u[1]*(r+3),{k:BLAUW,d:3});}
  return beeld(s+reeks(n,i=>{const [x,y]=P(i),g=aan.find(a=>(Array.isArray(a)?a[0]:a)===i);return C(x,y,r,{k:g===undefined?'#fff':Array.isArray(g)?g[1]:ORANJE,d:g===undefined?1.5:3.5})+t0(x,y,i,Math.max(15,r*.95));}).join('')+(kop?T(280,496,kop,{m:24,k:BLAUW}):''),alt||`Een klok met de getallen 0 tot en met ${n-1}${aan.length?`. Gekleurd: ${aan.map(a=>Array.isArray(a)?a[0]:a).join(', ')}`:''}`);}
function vVoort(){
  let n,g,f;do{n=rnd(6,15);g=reeks(n).filter(a=>a>1&&ggd(a,n)===1);f=hussel(reeks(n).filter(a=>a>1&&ggd(a,n)>1)).slice(0,3);}while(f.length<2);const a=kies(g),b=f[0];
  return {chk:{soort:'voort',n},tag:'voortbrenger',ask:`In ℤ${onder(n)} tel je op modulo ${n}. Een voortbrenger komt met steeds dezelfde sprong op elk getal.`,big:`Welk getal is een voortbrenger van ℤ${onder(n)}?`,cap:['Springen over de klok','Begin op 0. Kom je overal?'],
    scene:fa=>fa<1?klokje(n):fa<2?klokje(n,{aan:veelv(b,n),pad:[...reeks(n/ggd(b,n),k=>b*k%n),0],alt:`Sprongen van ${b} komen op ${veelv(b,n).join(', ')}`}):klokje(n,{aan:reeks(n),pad:reeks(n+1,k=>a*k%n),kop:`${a} komt overal`}),
    steps:[G1(`Op hoeveel getallen kom je met sprongen van ${b}?`,'Tel de 0 ook mee.','getallen',n/ggd(b,n),[[n/ggd(b,n)-1,'Tel de 0 ook mee.'],[n,'Je bent eerder terug bij 0. Je slaat getallen over.'],[ggd(b,n),`Dat is de ggd van ${b} en ${n}.`]],'Schrijf de getallen op tot je weer bij 0 bent.',`${veelv(b,n).join(', ')}: ${n/ggd(b,n)} getallen.`,{tussen:true}),
      K('Kies de voortbrenger',`Zoek een getal dat geen deler groter dan 1 deelt met ${n}.`,String(a),f.map(x=>[String(x),`${x} en ${n} zijn allebei deelbaar door ${ggd(x,n)}. Je komt alleen op ${veelv(x,n).join(', ')}.`]),{uit:`De ggd van ${a} en ${n} is 1. Dus je komt overal.`})],res:`${a} brengt ℤ${onder(n)} voort`};
}
function vVerz(){
  let n,a,H;do{n=rnd(6,15);a=rnd(2,n-1);H=veelv(a,n);}while(H.length<2||H.length>6);
  const f=[[zet(H.filter(x=>x)),'0 hoort er altijd bij.'],[zet(sorteer(new Set([0,...reeks(n,k=>a*k).filter(x=>x<n)]))),`Ga door na ${n-1}. Reken modulo ${n} tot je weer op 0 komt.`],[zet([0,a]),`${a} + ${a} moet er ook in zitten.`],[zet(reeks(n).filter(x=>x%(ggd(a,n))===1).slice(0,6)),'0 hoort er altijd bij.'],[zet([...H,n]),`${n} is hetzelfde als 0. Dat getal zit niet in ℤ${onder(n)}.`],[zet(H.slice(0,-1)),'Tel nog een keer door. Je mist er één.']];
  return {chk:{soort:'verz',n,a},tag:'⟨a⟩ opschrijven',ask:`⟨a⟩ is de ondergroep die a voortbrengt: alles waar je komt met steeds +a. In ℤ${onder(n)} tel je op modulo ${n}.`,big:`Welke verzameling is ⟨${a}⟩ in ℤ${onder(n)}?`,cap:['Waar kom je?',`Begin op 0 en spring steeds ${a}.`],
    scene:fa=>fa<2?klokje(n):klokje(n,{aan:H,pad:[...reeks(H.length,k=>a*k%n),0],kop:`⟨${a}⟩ heeft ${H.length} elementen`}),
    steps:[G1(`Hoeveel elementen heeft ⟨${a}⟩?`,`Spring vanaf 0 steeds ${a} verder, modulo ${n}, tot je weer op 0 bent.`,'elementen',H.length,[[H.length-1,'Tel de 0 ook mee.'],[H.length+1,'Tel de 0 één keer.'],[ggd(a,n),`Dat is ggd(${a}, ${n}). Deel ${n} daardoor.`],[n,'Je bent eerder terug.']],'Tel de 0 mee.',`${n} : ggd(${a}, ${n}) = ${n} : ${ggd(a,n)} = ${H.length}.`,{tussen:true}),
      K('Kies de verzameling','Een ondergroep bevat altijd het neutrale element. Zet de getallen op volgorde.',zet(H),f,{uit:`Sprongen: ${[...reeks(H.length,k=>a*k%n),0].join(', ')}.`})],res:`⟨${a}⟩ = ${zet(H)}`};
}
const misOnder=(G,l)=>{if(!l.includes(nul(G)))return `${G.nm[nul(G)]} ontbreekt. Elke ondergroep bevat het neutrale element.`;for(const a of l)for(const b of l)if(!l.includes(G.t[a][b]))return `${G.nm[a]} ${G.teken} ${G.nm[b]} = ${G.nm[G.t[a][b]]}, en dat zit er niet in.`;return '';};
function vIsOnder(){
  const G=kies([D3,D4,D4,zn(6),zn(8),zn(12)]),S=onderG(G).filter(H=>H.length>1&&H.length<G.n),H=kies(S),f=[];
  while(f.length<3){const k=rnd(2,Math.min(4,G.n-1)),l=sorteer(hussel(reeks(G.n)).slice(0,k)),q=Math.random()<.8&&!l.includes(0)?sorteer([0,...l.slice(1)]):l;if(!isOnder(G,q)&&!f.some(x=>x.join()===q.join()))f.push(q);}
  return {chk:{soort:'isOnder',g:G.naam,n:G.n},tag:'ondergroep herkennen',ask:'Een ondergroep is een deel van een groep dat zelf ook een groep is, met dezelfde bewerking.',big:`Welke verzameling is een ondergroep van ${G.teken==='+'?G.naam:'de '+G.naam}?`,cap:[G.teken==='+'?`${G.naam}: optellen modulo ${G.n}`:`Tabel: ${G.naam}`,'Combineer twee elementen. Blijf je binnen de verzameling?'],
    scene:fa=>G.teken==='+'?klokje(G.n,fa>1?{aan:H,kop:namen(G,H)}:{}):tabel(G,fa>1?{klas:reeks(G.n,i=>H.includes(i)?0:-1),kop:namen(G,H)}:{}),
    steps:[K('Welk element zit in elke ondergroep?','Een ondergroep is zelf een groep. Hij heeft dus een neutraal element nodig.',G.nm[0],elOpties(G,0,i=>`${G.nm[i]} hoeft er niet in te zitten. Welk element verandert niets?`),{tussen:true,uit:`${G.nm[0]} is het neutrale element.`}),
      K('Kies de ondergroep','Zit het neutrale element erin? Blijf je erbinnen als je twee elementen combineert, ook een element met zichzelf?',namen(G,H),f.map(l=>[namen(G,l),misOnder(G,l)]),{uit:`${namen(G,H)} is gesloten, en van elk element zit de inverse erin.`})],res:`ondergroep: ${namen(G,H)}`};
}
function vAantalOnder(){
  const n=kies([6,7,8,9,10,11,12,13,14,15,16,18,20]),d=reeks(n,i=>i+1).filter(k=>n%k===0),g=d.at(-2);
  return {chk:{soort:'aantalOnder',n},tag:'alle ondergroepen van ℤₙ',ask:`Bij elke deler d van n heeft ℤₙ precies één ondergroep met d elementen. {0} en de hele groep tellen mee.`,big:`Hoeveel ondergroepen heeft ℤ${onder(n)}?`,cap:['Delers tellen','Elke deler hoort bij één ondergroep.'],
    scene:f=>f<2?klokje(n):bord([`delers van ${n}`,[d.join(', '),ORANJE],`${d.length} ondergroepen`]),
    steps:[G1(`Hoeveel elementen heeft de grootste ondergroep die niet heel ℤ${onder(n)} is?`,`Zoek de grootste deler van ${n} die kleiner is dan ${n}.`,'elementen',g,[[n-1,`${n-1} is geen deler van ${n}.`],[n,'Dat is de hele groep.']],`Het moet een deler van ${n} zijn.`,`${g} is de grootste deler van ${n} onder ${n}.`,{tussen:true}),
      G1(`Hoeveel ondergroepen heeft ℤ${onder(n)}?`,`Tel alle delers van ${n}, ook 1 en ${n}.`,'ondergroepen',d.length,[[d.length-1,`Tel zowel {0} als heel ℤ${onder(n)} mee.`],[d.length-2,`Tel {0} en heel ℤ${onder(n)} ook mee.`],[n,'Niet elk aantal elementen kan. Tel alleen de delers.']],`Schrijf alle delers van ${n} op.`,`Delers: ${enLijst(d)}. Dat zijn er ${d.length}.`)],res:`ℤ${onder(n)} heeft ${d.length} ondergroepen`};
}
function vPaar(){
  const [v,G]=kies([[VORM.driehoek,D3],[VORM.vierkant,D4],[VORM.vierkant,D4]]);let a,b;do{a=rnd(1,G.n-1);b=rnd(1,G.n-1);}while(a===b||G.t[a][b]===0);const x=G.t[a][b],H=voortbreng(G,[a,b]);
  return {chk:{soort:'paar',v:v.sl,a:v.els[a].p,b:v.els[b].p},tag:'door twee voortgebracht',ask:`${LEES} De ondergroep ⟨a, b⟩ bevat alles wat je met a en b kunt maken.`,big:`${v.naam[0].toUpperCase()+v.naam.slice(1)}: hoeveel elementen heeft ⟨${G.nm[a]}, ${G.nm[b]}⟩?`,cap:[`Tabel: ${G.naam}`,'Combineer tot er niets nieuws meer bij komt.'],
    scene:f=>tabel(G,{mark:f===1?[a,b]:null,klas:f>1?reeks(G.n,i=>H.includes(i)?0:-1):null,kop:f>1?(H.length===G.n?'samen maken ze de hele groep':namen(G,H)):''}),
    steps:[K(`Lees af: ${G.nm[a]} ∘ ${G.nm[b]}`,`Rij ${G.nm[a]}, kolom ${G.nm[b]}. Dit element hoort er ook bij.`,G.nm[x],elOpties(G,x,()=>`Zoek rij ${G.nm[a]} links en kolom ${G.nm[b]} boven.`),{tussen:true,uit:`${G.nm[a]} ∘ ${G.nm[b]} = ${G.nm[x]}.`}),
      G1('Hoeveel elementen krijg je?',`Begin met e, ${G.nm[a]} en ${G.nm[b]}. Voeg elke nieuwe uitkomst toe.`,'elementen',H.length,[[2,'Ook e hoort erbij, en alles wat je met de twee kunt maken.'],[3,`Combineer ook ${G.nm[a]} en ${G.nm[b]} met elkaar en met zichzelf.`],[H.length-1,'Vergeet e niet.'],[G.n,'Je krijgt niet de hele groep. Sommige elementen kun je niet maken.'],[4,'Ga door. Er komen nog nieuwe elementen bij.']],'Ga door tot elke combinatie al in je lijst staat.',`${namen(G,H)}: ${H.length} elementen.`)],res:`⟨${G.nm[a]}, ${G.nm[b]}⟩ heeft ${H.length} elementen`};
}

/* 7. Nevenklassen en Lagrange */
function vNevenZ(){
  let n,d;do{n=rnd(6,16);d=rnd(2,5);}while(n%d||n/d<2||n/d>6);const H=veelv(d,n),a=rnd(1,n-1);if(a%d===0)return vNevenZ();const g=reeks(n).filter(x=>x%d===a%d);
  const f=[[zet(H),`Dat is H zelf. Tel bij elk element ${a} op.`],[zet(reeks(H.length,k=>a+k*d)),a+(H.length-1)*d>=n?`Neem de rest modulo ${n}.`:''],[zet(reeks(n).filter(x=>x%d===(a+1)%d)),'Elk getal is één te ver.'],[zet(sorteer(new Set([a,...H]))),'Tel a op bij elk element van H. Zet hem er niet los bij.'],[zet(reeks(n).filter(x=>x%d===(a+d-1)%d)),'Elk getal is één te weinig.']].filter(x=>x[1]);
  return {chk:{soort:'nevenZ',n,d,a},tag:'nevenklasse in ℤₙ',ask:`H is een ondergroep van ℤ${onder(n)} (optellen modulo ${n}). De nevenklasse a + H krijg je door bij elk element van H het getal a op te tellen.`,big:`H = ${zet(H)}. Welke verzameling is ${a} + H?`,cap:['H opgeschoven','Alle nevenklassen zijn even groot.'],
    scene:fa=>klokje(n,{aan:[...H.map(x=>[x,LICHT]),...(fa>1?g:[])],kop:fa>1?`${a} + H = ${zet(g)}`:'H is licht gekleurd',alt:`Een klok met ${n} plekken. H = ${zet(H)}${fa>1?`. ${a} + H = ${zet(g)}`:''}`}),
    steps:[G1(`Hoeveel elementen heeft ${a} + H?`,'Elk element van H geeft precies één element van de nevenklasse.','elementen',H.length,[[n/H.length,'Dat is het aantal nevenklassen.'],[H.length+1,'a zit er al in: a + 0 = a.']],'Even veel als H.',`Even veel als H: ${H.length}.`,{tussen:true}),
      K(`Kies ${a} + H`,`Tel ${a} op bij elk element van H. Reken modulo ${n}. Zet de getallen op volgorde.`,zet(g),f,{uit:`${H.map(h=>`${a} + ${h} ≡ ${(a+h)%n}`).join(', ')}.`})],res:`${a} + H = ${zet(g)}`};
}
function vNevenS(){
  const G=kies([D3,D3,D4]);let H,a;do{H=kies(onderG(G).filter(H=>H.length>1&&H.length<G.n/1.5));a=rnd(1,G.n-1);}while(H.includes(a));const g=neven(G,a,H),r=nevenR(G,a,H);
  return {chk:{soort:'nevenS',g:G.naam,H,a},tag:'nevenklasse a ∘ H',ask:`${LEES} De nevenklasse a ∘ H bestaat uit alle a ∘ h met h uit H.`,big:`H = ${namen(G,H)}. Welke verzameling is ${G.nm[a]} ∘ H?`,cap:[`Tabel: ${G.naam}`,`Je hebt alleen rij ${G.nm[a]} nodig.`],
    scene:f=>f<2?tabel(G):tabel(G,{klas:reeks(G.n,i=>g.includes(i)?1:H.includes(i)?0:-1),kop:`${G.nm[a]} ∘ H = ${namen(G,g)}`}),
    steps:[K(`Lees af: ${G.nm[a]} ∘ ${G.nm[H[1]]}`,`Rij ${G.nm[a]}, kolom ${G.nm[H[1]]}.`,G.nm[G.t[a][H[1]]],[[G.nm[G.t[H[1]][a]],'Je hebt rij en kolom verwisseld.'],...elOpties(G,G.t[a][H[1]],()=>`Zoek rij ${G.nm[a]} links en kolom ${G.nm[H[1]]} boven.`)],{tussen:true,uit:`${G.nm[a]} ∘ ${G.nm[H[1]]} = ${G.nm[G.t[a][H[1]]]}.`}),
      K(`Kies ${G.nm[a]} ∘ H`,`Lees rij ${G.nm[a]} af bij elke kolom van H. Ook e hoort bij H.`,namen(G,g),[...(r.join()!==g.join()?[[namen(G,r),`Dat is H ∘ ${G.nm[a]}. Lees rij ${G.nm[a]} af, niet de kolom.`]]:[]),[namen(G,H),'Dat is H zelf.'],...hussel(reeks(G.n).map(x=>neven(G,x,H))).filter(k=>k.join()!==g.join()).map(k=>[namen(G,k),`${G.nm[a]} moet er zelf in zitten, want ${G.nm[a]} ∘ e = ${G.nm[a]}.`]),[namen(G,sorteer(new Set([0,a,...g.slice(0,H.length-2)]))),'e zit alleen in H zelf. Nevenklassen overlappen niet.']],{uit:`${H.map(h=>`${G.nm[a]} ∘ ${G.nm[h]} = ${G.nm[G.t[a][h]]}`).join(', ')}.`})],res:`${G.nm[a]} ∘ H = ${namen(G,g)}`};
}
function vAantalNeven(){
  let m,k;do{m=rnd(3,12);k=rnd(2,8);}while(m===k||m*k>72);const n=m*k;
  return {chk:{soort:'index',n,m},tag:'aantal nevenklassen',ask:'De orde van een groep is het aantal elementen. De nevenklassen van H verdelen de groep in even grote stukken.',big:`Een groep heeft orde ${n}. De ondergroep H heeft orde ${m}. Hoeveel verschillende nevenklassen heeft H?`,cap:['Eerlijk verdelen','H zelf is ook een nevenklasse.'],
    scene:f=>f<2?bord([`groep: ${n} elementen`,[`H: ${m} elementen`,LICHT]]):bakjes(reeks(k,i=>[i?'neven':'H',`${m} st.`]),`${n} : ${m} = ${k}`,`${k} bakjes met elk ${m} elementen`),
    steps:[G1('Hoeveel elementen heeft elke nevenklasse?','Alle nevenklassen van H zijn even groot als H.','elementen',m,[[k,'Dat is het aantal nevenklassen.'],[n,'Dat is de hele groep.']],'Even veel als H.',`${m}, even veel als H.`,{tussen:true}),
      G1('Hoeveel nevenklassen zijn er?',`Hoeveel stukken van ${m} passen in ${n}?`,'nevenklassen',k,[[k-1,'Tel H zelf ook mee.'],[n-m,'Delen, niet aftrekken.'],[m,'Dat is het aantal elementen per nevenklasse.']],`Deel ${n} door ${m}.`,`${n} : ${m} = ${k}.`)],res:`${n} : ${m} = ${k} nevenklassen`};
}
function vKanNiet(){
  const n=kies([10,12,14,15,16,18,20,21,24,28,30]),d=reeks(n,i=>i+1).filter(k=>n%k===0&&k>1&&k<n),nee=reeks(n-3,i=>i+3).filter(k=>n%k&&k<n),g=kies(nee);
  return {chk:{soort:'kanNiet',n},tag:'Lagrange',ask:'Stelling van Lagrange: de orde van een ondergroep is altijd een deler van de orde van de groep.',big:`Een groep heeft ${n} elementen. Welke orde kan een ondergroep zeker niet hebben?`,cap:['Past het precies?','Gelijke stukken zonder rest.'],
    scene:f=>bord([`groep van orde ${n}`,f>0?[`${n} : ${g} gaat niet op`,ORANJE]:'welke orde kan niet?']),
    steps:[K('Kies de orde die niet kan',`Deel ${n} door elk getal. Welke deling gaat niet op?`,String(g),hussel(d).slice(0,3).map(x=>[String(x),`${x} is een deler van ${n} (${x} · ${n/x} = ${n}). Lagrange sluit dit niet uit.`]),{uit:`${g} is geen deler van ${n}.`})],res:`orde ${g} kan niet bij ${n}`};
}
function vZeker(){
  const [n,m]=kies([[12,6],[24,12],[60,30],[60,20],[60,15]]),nee=kies(reeks(n,i=>i+1).filter(k=>n%k&&k>4&&k<n/1.5)),q=kies([[`Er is geen ondergroep van orde ${nee}`,`${nee} is geen deler van ${n}. Lagrange sluit het dus uit.`],[`Als je een element ${n} keer herhaalt, krijg je e`,`De orde van elk element is een deler van ${n}. Na ${n} keer ben je dus zeker terug.`],[`De orde van elk element is een deler van ${n}`,'Een element brengt een ondergroep voort. De orde daarvan is een deler.']]);
  return {chk:{soort:'zeker',n,m,goed:q[0]},tag:'wat zegt Lagrange?',ask:'Je weet alleen hoeveel elementen de groep heeft. Verder weet je niets.',big:`Een groep heeft ${n} elementen. Wat weet je zeker?`,cap:['Zeker of misschien?','Lagrange zegt wat niet kan. Hij belooft niet dat iets bestaat.'],
    scene:f=>bord([`${n} elementen`,f>0?[q[0].length>34?'dit weet je zeker':q[0],ORANJE]:'zeker?']),
    steps:[K('Kies de uitspraak die altijd waar is','Een deler zijn is nodig, maar niet genoeg. Denk aan A₄: 12 elementen, geen ondergroep van orde 6.',q[0],hussel([[`Er is een ondergroep van orde ${m}`,`${m} is een deler van ${n}, maar dat is geen garantie. ${n===12?'A₄ heeft 12 elementen en geen ondergroep van orde 6.':'Er bestaat een groep van deze orde waarbij hij ontbreekt.'}`],['De groep is abels',n===12?'Niet altijd. A₄ heeft 12 elementen en is niet abels.':'Niet altijd. Er zijn groepen van deze orde waarbij de volgorde uitmaakt.'],[`Er is een element van orde ${n}`,'Dat is alleen zo als één element de hele groep voortbrengt.']]),{uit:q[1]})],res:q[0]};
}
function vOrdeDeel(){
  let n,k,p;do{n=rnd(10,60);k=rnd(6,40);p=ggd(n,k);}while(![2,3,5,7,11,13].includes(p)||n===k||k%n===0||n%k===0);
  return {chk:{soort:'ordeDeel',n,k},tag:'orde van een element',ask:`Een groep heeft orde ${n}. Element a is niet het neutrale element. Herhaal je a ${k} keer, dan krijg je het neutrale element.`,big:'Wat is de orde van a?',cap:['Twee aanwijzingen',`De orde is een deler van ${n} en ook van ${k}.`],
    scene:f=>bord([`orde deelt ${n}`,`orde deelt ${k}`,f>1?[`orde = ${p}`,ORANJE]:'orde = ?']),
    steps:[G1(`Bereken de ggd van ${n} en ${k}`,'Een deler van allebei is ook een deler van de ggd.',`ggd(${n}, ${k}) =`,p,[[1,'Er is een grotere deler die in allebei past.'],[kgv(n,k),'Dat is het kgv. Je zoekt de grootste gemeenschappelijke deler.']],'Zoek het grootste getal dat in allebei past.',`ggd(${n}, ${k}) = ${p}.`,{tussen:true}),
      G1('Wat is de orde van a?',`De orde is een deler van de ggd. En a is niet neutraal, dus de orde is niet 1.`,'orde',p,[[1,'Alleen het neutrale element heeft orde 1.'],[k,`${k} is geen deler van ${n}. Zoek een kleiner getal.`],[n,`${n} is geen deler van ${k}. Dan kom je na ${k} keer niet uit.`]],'Welke deler van de ggd blijft over?',`${p} is een priemgetal. De delers zijn 1 en ${p}, en 1 valt af.`)],res:`orde ${p}`};
}
const VRAGEN={vTel,vHoek,vWelke,vNa,vBeeldPunt,vSamen,vOmkeer,vVolgordes,vNaarKring,vVanKring,vOrdeP,vEven,vKringMaal,vIsGroep,vInvMod,vNieuw,vTerug,vLees,vLeeg,vOrdeEl,vAbels,vVoort,vVerz,vIsOnder,vAantalOnder,vPaar,vNevenZ,vNevenS,vAantalNeven,vKanNiet,vZeker,vOrdeDeel};
const LEVELS=[
  {id:1,title:'Symmetrieën van een figuur',desc:'Draaien en spiegelen. Tellen, en twee bewegingen na elkaar.',ex:'vierkant: 4 draaiingen + 4 spiegelingen = 8',maak:beurt([vTel,vHoek,vWelke,vNa])},
  {id:2,title:'Permutaties',desc:'Dingen van plek wisselen. Samenstellen, omkeren en volgordes tellen.',ex:'σ ∘ τ: eerst τ, dan σ',maak:beurt([vBeeldPunt,vSamen,vOmkeer,vVolgordes])},
  {id:3,title:'Kringnotatie',desc:'Kringen lezen en maken. De orde vinden, en even of oneven.',ex:'(1 3)(2 5 4) heeft orde 6',maak:beurt([vNaarKring,vVanKring,vOrdeP,vEven,vKringMaal])},
  {id:4,title:'De groepsregels',desc:'Gesloten, associatief, neutraal element en inverse. Wat is wel en geen groep?',ex:'3 + 4 ≡ 0 (mod 7)',maak:beurt([vIsGroep,vIsGroep,vInvMod,vNieuw,vTerug])},
  {id:5,title:'Tabel en orde',desc:'Een groepstabel lezen en aanvullen. Orde van een element, en abels of niet.',ex:'rij a, kolom b: a ∘ b',maak:beurt([vLees,vLeeg,vOrdeEl,vAbels])},
  {id:6,title:'Ondergroepen en voortbrengers',desc:'Kleine groepen in een grote groep, bij getallen en bij figuren.',ex:'⟨4⟩ in ℤ₁₀ = {0, 2, 4, 6, 8}',maak:beurt([vVoort,vVerz,vIsOnder,vAantalOnder,vPaar])},
  {id:7,title:'Nevenklassen en Lagrange',desc:'Een groep in gelijke stukken verdelen, en wat daaruit volgt.',ex:'orde 15: geen ondergroep van orde 4',maak:beurt([vNevenZ,vNevenS,vAantalNeven,vKanNiet,vZeker,vOrdeDeel])},
  {id:8,title:'Alles door elkaar',desc:'Kies zelf de goede aanpak.',ex:'mix',maak:beurt([vTel,vWelke,vNa,vSamen,vOmkeer,vNaarKring,vOrdeP,vEven,vKringMaal,vIsGroep,vInvMod,vNieuw,vTerug,vLees,vLeeg,vOrdeEl,vAbels,vVoort,vVerz,vIsOnder,vPaar,vNevenZ,vNevenS,vKanNiet,vZeker,vOrdeDeel])},
];
const startBeeld=()=>figBeeld(VORM.vierkant,mat(elNaam(VORM.vierkant,'r')),'','Een vierkant met genummerde hoeken, een kwartslag gedraaid, met vier spiegelassen die vast liggen');

/* ---------- Vrij proberen ---------- */
const minderB=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}};
const VGROEP={z:n=>zn(n),driehoek:()=>D3,vierkant:()=>D4,s3:()=>S3,klein:()=>KLEIN};
const VRIJ0={mode:'figuur',vorm:'driehoek',rij:[],perm:[2,0,1,4,3],keer:1,groep:'driehoek',n:6,gen:[],blok:false,cel:[1,3]};
const isPerm=p=>Array.isArray(p)&&p.length>=3&&p.length<=8&&p.slice().every(x=>Number.isInteger(x)&&x>=0&&x<p.length)&&new Set(p).size===p.length;
function leesVrij(){
  const o=lees('vrij',null),v=JSON.parse(JSON.stringify(VRIJ0));if(!o||typeof o!=='object')return v;
  if(['figuur','perm','tabel'].includes(o.mode))v.mode=o.mode;if(Object.hasOwn(VORM,o.vorm))v.vorm=o.vorm;
  if(Array.isArray(o.rij))v.rij=o.rij.filter(x=>elNaam(VORM[v.vorm],x)).slice(0,12);
  if(isPerm(o.perm))v.perm=o.perm.slice();if(Number.isInteger(o.keer))v.keer=klem(o.keer,1,orde(v.perm));
  if(Object.hasOwn(VGROEP,o.groep))v.groep=o.groep;if(Number.isInteger(o.n))v.n=klem(o.n,2,12);const n=VGROEP[v.groep](v.n).n,ok=x=>Number.isInteger(x)&&x>=0&&x<n;
  if(Array.isArray(o.gen))v.gen=[...new Set(o.gen.filter(ok))];v.blok=o.blok===true;v.cel=Array.isArray(o.cel)&&o.cel.length===2&&o.cel.every(ok)?o.cel.slice():[Math.min(1,n-1),Math.min(3,n-1)];
  return v;
}
let V=leesVrij(),LOOP=null;
const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
/* Eén klok voor de bewegingen in Vrij proberen: stappen = [{duur, teken(t), klaar()}]. Stopt vanzelf op een ander tabblad. */
function speelAf(stappen,einde){
  stopLoop();if(minderB()||typeof requestAnimationFrame!=='function'){stappen.forEach(s=>s.klaar&&s.klaar());einde();return;}
  const L0=LOOP={i:0,t:0,vorig:null,pauze:false,einde};
  const tik=nu=>{if(LOOP!==L0)return;if(TAB!=='vrij'){LOOP=null;return;}
    if(L0.vorig!==null&&!L0.pauze&&!document.hidden){const s=stappen[L0.i];L0.t+=Math.min(80,nu-L0.vorig)/s.duur;if(L0.t>=1){s.teken(1);if(s.klaar)s.klaar();L0.i++;L0.t=0;if(L0.i>=stappen.length){LOOP=null;einde();pauzeKnop();return;}}else s.teken(WB.glad(L0.t));}
    L0.vorig=nu;requestAnimationFrame(tik);};
  requestAnimationFrame(tik);pauzeKnop();
}
function stopLoop(){LOOP=null;pauzeKnop();}
function pauzeKnop(){const b=$('#vpauze');if(!b)return;b.disabled=!LOOP;b.textContent=LOOP&&LOOP.pauze?'Verder':'Pauzeren';}
const beeldRol=()=>svg.setAttribute('role',TAB==='vrij'&&V.mode!=='figuur'?'group':'img');

/* 1. figuur */
const vormP=(v,rij)=>rij.reduce((p,nm)=>na(elNaam(v,nm).p,p),reeks(v.n)),vormM=(v,rij)=>rij.reduce((M,nm)=>mmul(mat(elNaam(v,nm)),M),EEN);
const alsSom=rij=>rij.length?rij.slice().reverse().join(' ∘ '):'e';
function figKlaar(rij=V.rij){
  const v=VORM[V.vorm],p=vormP(v,rij),g=zoekEl(v,p);
  toon(figBeeld(v,vormM(v,rij),'',`Een ${v.naam}: ${ligging(v,p)}. ${g.as!==undefined?'De achterkant ligt boven':'De voorkant ligt boven'}`,{R:158,cy:260}));
  caption(rij.length?`${alsSom(rij)} = ${g.nm}`:'De start',rij.length?`Samen is dit: ${g.oms}.`:'Rondje = hoek van de figuur. Vierkantje = vaste plek.');
  if($('#vtab'))$('#vtab').innerHTML=rw('gedaan, op volgorde',rij.length?rij.join(', dan '):'nog niets')+rw('opgeschreven',`${alsSom(rij)}`)+rw('<b>die ene beweging</b>',`<b>${g.nm}</b> (${g.oms})`)+rw('als permutatie',reeks(v.n,i=>`${i+1}→${p[i]+1}`).join(', '))+rw('in kringen',kringTekst(p));
}
const figStap=(v,voor,nm)=>{const el=elNaam(v,nm),M=vormM(v,voor);return {duur:nm==='e'?300:el.as===undefined?500+el.hoek*4:1200,teken:t=>{toon(figBeeld(v,mmul(mat(el,t),M),'',`De ${v.naam} beweegt: ${el.oms}`,{R:158,cy:260,sterk:nm}));}};};
function figDoe(rij,start=[]){const v=VORM[V.vorm];caption(rij.join(', dan '),rij.length===1?elNaam(v,rij[0]).oms:'Kijk naar de nummers.');
  speelAf(rij.map((nm,i)=>figStap(v,[...start,...rij.slice(0,i)],nm)),()=>figKlaar());}

/* 2. permutatie */
let VK=null;   // eerste gekozen draad om te verwisselen
const kruis=p=>{let k=0;p.forEach((x,i)=>p.forEach((y,j)=>{if(i<j&&x>y)k++;}));return k;};
/* Draden als plaatje; plaats[i] mag tijdens het verwisselen tussen twee plekken in liggen. */
function permSvg(p,plaats=p){
  const n=p.length,st=Math.min(84,470/(n-1)),x=i=>280+(i-(n-1)/2)*st,r=Math.min(24,st*.4),kl={};lang(p).forEach((k,j)=>k.forEach(i=>kl[i]=j%4));let s='';
  p.forEach((q,i)=>{const X=x(plaats[i]),k=kl[i]===undefined?'#8a94a6':KKL[kl[i]];s+=`<line x1="${x(i).toFixed(1)}" y1="${34+r}" x2="${X.toFixed(1)}" y2="${244-r}" stroke="${k}" stroke-width="5" stroke-linecap="round"${kl[i]?` stroke-dasharray="${KST[kl[i]]}"`:''}/>`;});
  for(let i=0;i<n;i++)s+=stip(x(i),34,r,i+1,'#fff');
  const op=pinv(p);for(let i=0;i<n;i++)s+=`<g class="gp-k" role="button" tabindex="0" data-draad="${i}" aria-pressed="${VK===i}" aria-label="Plek ${i+1}, hier komt ${op[i]+1} aan. Kies twee plekken om te wisselen"><circle cx="${x(i).toFixed(1)}" cy="244" r="${Math.max(r,st*.48).toFixed(1)}" fill="transparent"/><circle class="gp-r" cx="${x(i).toFixed(1)}" cy="244" r="${r.toFixed(1)}" fill="${VK===i?ORANJE:LICHT}" stroke="${INKT}" stroke-width="${VK===i?4:2.5}"/>${t0(x(i),244,i+1,Math.round(r*1.1))}</g>`;
  return s+L(30,282,530,282,{k:GRIJS,d:2})+kringSvg(lang(p),{y0:290,y1:516,vast:p.map((q,i)=>q===i?i:-1).filter(i=>i>=0)});
}
function permKlaar(){
  const p=macht(V.perm,V.keer),o=orde(V.perm),w=wissels(p);
  toon(beeld(permSvg(p),`Boven draden: ${p.map((q,i)=>`${i+1} naar ${q+1}`).join(', ')}. Onder de kringen ${kringTekst(p)}`));
  caption(`${V.keer>1?`σ${sup(V.keer)}`:'σ'} = ${kringTekst(p)}`,isE(p)?'Alles ligt op zijn plek.':VK===null?'Tik op twee plekken onderaan om ze te wisselen.':`Plek ${VK+1} is gekozen. Kies nog een plek.`);
  const l=kringen(p).map(k=>k.length).filter(k=>k>1);
  $('#vtab').innerHTML=rw('kringen',kringTekst(p))+rw('orde',`${orde(p)}${l.length>1?` = kgv(${l.join(', ')})`:''}`)+rw('verwisselingen nodig',w)+rw('teken',`${w%2?'oneven':'even'} (de draden kruisen ${kruis(p)} keer)`)+rw('inverse',kringTekst(pinv(p)));
  const s=$('#s_keer');s.max=o;s.value=V.keer;$('#o_keer').textContent=V.keer;
  $('#left').querySelectorAll('[data-wis]').forEach(b=>b.setAttribute('aria-pressed',String(VK===+b.dataset.wis)));
}
function wissel(i,terug){
  if(VK===null||VK===i){VK=VK===i?null:i;permKlaar();terug();return;}
  const oud=macht(V.perm,V.keer),j=VK,q=oud.map(x=>x===i?j:x===j?i:x);VK=null;V.perm=q;V.keer=1;bewaar('vrij',V);
  speelAf([{duur:500,teken:t=>toon(beeld(permSvg(q,q.map((x,k)=>oud[k]+(x-oud[k])*t)),'De draden wisselen'))}],()=>{permKlaar();terug();});
}

/* 3. groepstabel */
let VF=null;   // houdt de focus vast als de tabel opnieuw getekend wordt
function tabKlaar(){
  const G=VGROEP[V.groep](V.n),H=V.gen.length?voortbreng(G,V.gen):null,kl=H?klassen(G,H):null,klas=H&&kl.length>1&&kl.length<=6&&H.length>1?reeks(G.n,i=>kl.findIndex(k=>k.includes(i))):null,ord=klas&&V.blok?kl.flat():reeks(G.n),[a,b]=V.cel;
  toon(tabel(G,{klas,ord,mark:V.cel,cel:(i,j,x,y,c,h)=>`<g class="gp-k" role="button" tabindex="${i===a&&j===b?0:-1}" data-cel="${i},${j}" aria-label="${G.nm[i]} ${G.teken} ${G.nm[j]} = ${G.nm[G.t[i][j]]}">${h}<rect class="gp-r" x="${(x+2).toFixed(1)}" y="${(y+2).toFixed(1)}" width="${(c-4).toFixed(1)}" height="${(c-4).toFixed(1)}" fill="none"/></g>`,alt:`Tabel van ${G.naam}. Gekozen: ${G.nm[a]} ${G.teken} ${G.nm[b]} = ${G.nm[G.t[a][b]]}`}));
  if(VF){svg.querySelector(`[data-cel="${a},${b}"]`)?.focus();VF=null;}
  caption(`${G.nm[a]} ${G.teken} ${G.nm[b]} = ${G.nm[G.t[a][b]]}`,G.teken==='+'?`Rij ${G.nm[a]}, kolom ${G.nm[b]}. Optellen modulo ${G.n}.`:G===KLEIN?`Rij ${G.nm[a]}, kolom ${G.nm[b]}.`:`Rij ${G.nm[a]}, kolom ${G.nm[b]}: eerst ${G.nm[b]}, dan ${G.nm[a]}.`);
  const ab=G.t.every((r,i)=>r.every((x,j)=>x===G.t[j][i])),nrm=H&&reeks(G.n).every(x=>neven(G,x,H).join()===nevenR(G,x,H).join()),W=['licht effen','oranje effen','roze effen','blauw gestreept','oranje gestreept','roze gestreept'];
  $('#vtab').innerHTML=rw(`orde van ${G.nm[a]}`,gorde(G,a))+rw(`inverse van ${G.nm[a]}`,G.nm[ginv(G,a)])+rw('abels?',ab?'ja, de volgorde maakt nooit uit':'nee')+
    (H?rw('<b>ondergroep H</b>',`<b>${namen(G,H)}</b>`)+rw('elementen',`${G.n} = ${H.length} · ${G.n/H.length}`)+(klas?kl.map((k,i)=>rw(i?`nevenklasse ${G.nm[k[0]]} ${G.teken} H<br><span class="small">${W[i]}</span>`:`H zelf<br><span class="small">${W[0]}</span>`,namen(G,k))).join('')+rw(`${G.teken==='+'?'a + H = H + a':'a ∘ H = H ∘ a'}?`,nrm?'ja, voor elke a':'nee, niet voor elke a'):rw('nevenklassen',H.length===1?'elk element is er één':H.length===G.n?'alleen H, dat is de hele groep':'te veel om te kleuren')):rw('ondergroep H','kies hierboven een element'));
}
function vrijBeeld(){beeldRol();bewaar('vrij',V);({figuur:figKlaar,perm:permKlaar,tabel:tabKlaar})[V.mode]();}
function renderVrij(){
  stopLoop();VK=null;const v=VORM[V.vorm],G=VGROEP[V.groep](V.n),n=V.perm.length;
  const seg=(naam,attr,l,w)=>`<span class="seg" role="group" aria-label="${naam}">${l.map(([k,t])=>`<button type="button" data-${attr}="${k}" aria-pressed="${k===w}">${t}</button>`).join('')}</span>`;
  const inh={
    figuur:()=>`${seg('Figuur','vorm',[['rechthoek','Rechthoek'],['driehoek','Driehoek'],['vierkant','Vierkant'],['vijfhoek','Vijfhoek'],['zeshoek','Zeshoek']],V.vorm)}
      <div class="pick"><h3 id="vbl">Doe een beweging</h3><div class="gp-knoppen" role="group" aria-labelledby="vbl">${v.els.slice(1).map(e=>`<button type="button" class="chipbtn" data-el="${e.nm}" aria-label="${e.nm}: ${e.oms}">${e.nm}</button>`).join('')}</div>
      <p class="small">r draait ${nl(v.els[1].hoek)}° tegen de klok in. ${V.vorm==='vierkant'||V.vorm==='rechthoek'?'De andere letters':'Elke s'} ${V.vorm==='vierkant'||V.vorm==='rechthoek'?'spiegelen':'spiegelt'} in de as met die naam. De assen liggen vast.</p></div>
      <div class="actions"><button type="button" class="btn" id="vene">▶ Die ene beweging</button><button type="button" class="btn sec" id="valles">▶ Alles nog eens</button><button type="button" class="btn sec" id="vpauze" disabled>Pauzeren</button><button type="button" class="btn sec" id="vterug">Stap terug</button><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>`,
    perm:()=>`<div class="pick"><h3 id="vbl">Verwissel twee plekken</h3>${schuif('n','dingen',3,8,1,n)}<div class="gp-knoppen" role="group" aria-labelledby="vbl">${reeks(n,i=>`<button type="button" class="chipbtn" data-wis="${i}" aria-pressed="false">${i+1}</button>`).join('')}</div>${schuif('keer','herhaal',1,orde(V.perm),1,V.keer)}
      <p class="small">Kies twee nummers, hier of onderaan de draden. Met <b>herhaal</b> voer je σ een paar keer na elkaar uit.</p></div>
      <div class="actions"><button type="button" class="btn" id="vhussel">Hussel</button><button type="button" class="btn sec" id="vinv">Draai om (inverse)</button><button type="button" class="btn sec" id="vpauze" disabled>Pauzeren</button><button type="button" class="btn sec" id="vreset">Alles recht</button></div>`,
    tabel:()=>`${seg('Groep','groep',[['z','ℤₙ'],['driehoek','Driehoek'],['vierkant','Vierkant'],['s3','S₃'],['klein','Klein']],V.groep)}
      ${V.groep==='z'?schuif('zn','n',2,12,1,V.n):''}<div class="pick"><h3 id="vbl">Maak een ondergroep</h3><p class="small">Kies een of meer elementen. Je krijgt de kleinste ondergroep waar ze in zitten.</p><div class="gp-knoppen" role="group" aria-labelledby="vbl">${G.nm.map((t,i)=>`<button type="button" class="chipbtn" data-gen="${i}" aria-pressed="${V.gen.includes(i)}">${t}</button>`).join('')}</div></div>
      <div class="actions"><button type="button" class="btn" id="vblok" aria-pressed="${V.blok}">${V.blok?'Gewone volgorde':'Zet nevenklassen bij elkaar'}</button><button type="button" class="btn sec" id="vreset">Wis de ondergroep</button></div>`};
  $('#left').innerHTML=`<section class="card gp-vrij">${vrijKop('<p><b>Figuur:</b> doe een paar bewegingen na elkaar. Er is altijd één beweging die hetzelfde doet.</p><p><b>Permutatie:</b> verwissel draden en kijk welke kringen ontstaan.</p><p><b>Groepstabel:</b> rij a en kolom b geven a ∘ b. Tik op een vak, of loop met de pijltjes. Een ondergroep verdeelt de tabel in kleuren.</p>','Kies wat je wilt onderzoeken. Bij a ∘ b doe je eerst b en dan a.')}
    ${seg('Onderwerp','mode',[['figuur','Figuur'],['perm','Permutatie'],['tabel','Groepstabel']],V.mode)}
    ${inh[V.mode]()}<table class="telling"><tbody id="vtab"></tbody></table>
    <p class="hand">${{figuur:'Doe eerst r en dan een spiegeling. Begin opnieuw en doe het andersom. Krijg je hetzelfde?',perm:'Kun je met 7 dingen een permutatie maken die pas na 12 keer terug is?',tabel:'Kies bij het vierkant r² en zet de nevenklassen bij elkaar. Doe daarna hetzelfde met h. Wat valt op?'}[V.mode]}</p></section>`;
  const E=$('#left'),op=(q,f)=>E.querySelectorAll(q).forEach(b=>b.onclick=()=>f(b)),her=q=>{renderVrij();$(q)?.focus();};
  op('[data-mode]',b=>{V.mode=b.dataset.mode;her(`[data-mode="${V.mode}"]`);});
  op('[data-vorm]',b=>{V.vorm=b.dataset.vorm;V.rij=[];her(`[data-vorm="${V.vorm}"]`);});
  op('[data-el]',b=>{let oud=V.rij.slice();if(oud.length>=12){const g=zoekEl(v,vormP(v,oud)).nm;oud=g==='e'?[]:[g];}   // lange rij: ga verder met die ene beweging
    V.rij=[...oud,b.dataset.el];bewaar('vrij',V);figDoe([b.dataset.el],oud);});
  op('[data-groep]',b=>{V.groep=b.dataset.groep;V.gen=[];V.blok=false;const k=VGROEP[V.groep](V.n).n;V.cel=[1,Math.min(3,k-1)];her(`[data-groep="${V.groep}"]`);});
  op('[data-gen]',b=>{const i=+b.dataset.gen;V.gen=V.gen.includes(i)?V.gen.filter(x=>x!==i):[...V.gen,i];b.setAttribute('aria-pressed',String(V.gen.includes(i)));vrijBeeld();});
  op('[data-wis]',b=>wissel(+b.dataset.wis,()=>b.focus()));
  const kn=(id,f)=>{const b=$('#'+id);if(b)b.onclick=f;};
  kn('vene',()=>{const g=zoekEl(v,vormP(v,V.rij));caption(`${g.nm}: ${g.oms}`,'Kijk waar de nummers uitkomen.');speelAf([figStap(v,[],g.nm)],()=>figKlaar());});
  kn('valles',()=>{if(V.rij.length)figDoe(V.rij.slice(),[]);});
  kn('vterug',()=>{stopLoop();V.rij.pop();vrijBeeld();});
  kn('vpauze',()=>{if(LOOP){LOOP.pauze=!LOOP.pauze;pauzeKnop();}});
  kn('vhussel',()=>{stopLoop();VK=null;V.perm=willNiet(V.perm.length,p=>!isE(p));V.keer=1;vrijBeeld();});
  kn('vinv',()=>{stopLoop();VK=null;V.perm=pinv(V.perm);vrijBeeld();});
  kn('vblok',()=>{V.blok=!V.blok;const b=$('#vblok');b.setAttribute('aria-pressed',String(V.blok));b.textContent=V.blok?'Gewone volgorde':'Zet nevenklassen bij elkaar';vrijBeeld();});
  kn('vreset',()=>{stopLoop();if(V.mode==='figuur')V.rij=[];else if(V.mode==='perm'){V.perm=reeks(V.perm.length);V.keer=1;}else{V.gen=[];V.blok=false;}her('#vreset');});
  if($('#s_n'))$('#s_n').oninput=e=>{stopLoop();const m=+e.target.value,p=V.perm;if(m!==p.length){let q=p.slice();while(q.length<m)q.push(q.length);while(q.length>m){const z=q.length-1,w=q.indexOf(z);q[w]=q[z];q.pop();}V.perm=q;V.keer=1;her('#s_n');}};
  if($('#s_keer'))$('#s_keer').oninput=e=>{stopLoop();VK=null;V.keer=+e.target.value;vrijBeeld();};
  if($('#s_zn'))$('#s_zn').oninput=e=>{const m=+e.target.value;if(m!==V.n){V.n=m;V.gen=V.gen.filter(x=>x<m);V.cel=[1,Math.min(3,m-1)];her('#s_zn');}};
  vrijBeeld();
}
/* Knoppen in het beeld: draden wisselen en vakken in de tabel. */
svg.addEventListener('click',e=>{if(TAB!=='vrij')return;const d=e.target.closest('[data-draad]'),c=e.target.closest('[data-cel]');
  if(d)wissel(+d.dataset.draad,()=>svg.querySelector(`[data-draad="${d.dataset.draad}"]`)?.focus());
  if(c){V.cel=c.dataset.cel.split(',').map(Number);VF=true;vrijBeeld();}});
svg.addEventListener('keydown',e=>{if(TAB!=='vrij')return;const d=e.target.closest('[data-draad]'),c=e.target.closest('[data-cel]');if(!d&&!c)return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.closest('[data-draad],[data-cel]').dispatchEvent(new MouseEvent('click',{bubbles:true}));return;}
  const s={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(!s||!c)return;e.preventDefault();
  const G=VGROEP[V.groep](V.n),H=V.gen.length?voortbreng(G,V.gen):null,kl=H?klassen(G,H):[],ord=V.blok&&H&&H.length>1&&kl.length>1&&kl.length<=6?kl.flat():reeks(G.n),stap=(x,q)=>ord[klem(ord.indexOf(x)+q,0,G.n-1)];
  V.cel=[stap(V.cel[0],s[0]),stap(V.cel[1],s[1])];VF=true;vrijBeeld();});
/* Op de andere tabbladen is het beeld weer één plaatje. */
document.querySelectorAll('nav.tabs button').forEach(b=>b.addEventListener('click',()=>{stopLoop();beeldRol();}));

/* ---------- Uitleg ----------
   UX: de getallen van de voorbeelden, voor de test (permutaties vanaf 1). */
const UX={na:['driehoek','r','s₁','s₃','s₂'],sigma:[3,1,2,5,4],samenT:[2,3,1,4],samenS:[1,4,3,2],samen:[4,3,1,2],anders:[4,3,1,2],inv:[4,1,3,2],invQ:[2,4,3,1],volg:[4,24],kring:[5,3,2,1,4,6],kringT:'(1 5 4)(2 3)',ordeT:'(1 6 2 4)(3 7 5)',orde:12,evenT:'(1 4 2)(3 5)',evenN:3,zes:[6,2,3],keer:[5,2,3],ta:['s₃','r','s₁'],ordeR:['vierkant',4,2],cyc:[10,4,[0,2,4,6,8]],alle:[12,[1,2,3,4,6,12]],kl:[12,4,[0,4,8],[1,5,9],[2,6,10],[3,7,11]],a4:[12,6,8]};
const vm=l=>l.map(x=>x-1),D=VORM.driehoek,VK4=VORM.vierkant;
UX.anders=na(vm(UX.samenT),vm(UX.samenS)).map(x=>x+1);
const drie=(M,x,t)=>fig(D,{M,cx:x,cy:270,R:62,assen:['s₁']})+T(x,150,t,{m:20,k:BLAUW});
const WALKS=[
  {n:'Symmetrie',s:[
    {id:'gp-symmetrie',t:'Wat is een symmetrie?',p:'Knip een figuur uit. Draai hem of klap hem om. Past hij weer precies in zijn gat, dan is die beweging een <b>symmetrie</b>. Een gelijkzijdige driehoek past na een draai van 120° en van 240°. <b>Niets doen</b> telt ook mee. Die beweging heet <b>e</b>.',sc:()=>vanNaar(D,elNaam(D,'r').p,mat(elNaam(D,'r')),'r: draai 120° tegen de klok in')},
    {id:'gp-tellen',t:'Alle symmetrieën tellen',p:'Een vierkant past 4 keer in één rondje: 0°, 90°, 180° en 270°. Dat zijn <b>4 draaiingen</b>. Je kunt het ook omklappen over <b>4 assen</b>: h, v en de twee diagonalen. Samen <b>8</b>. Een regelmatige figuur met n hoeken heeft er altijd <b>2n</b>. Een gewone rechthoek heeft er maar 4.',sc:()=>figBeeld(VK4,EEN,'4 draaiingen + 4 spiegelingen = 8','Een vierkant met vier spiegelassen: h, v, d₁ en d₂')},
    {id:'gp-na',t:'Twee bewegingen na elkaar',p:'<b>a ∘ b</b> betekent: <b>eerst b, dan a</b>. Je leest dus van rechts naar links. De assen liggen <b>vast in het vlak</b>. Ze draaien niet mee. Doe eerst s₁ en dan r. De driehoek ligt dan net zo als na alleen s₃. Dus r ∘ s₁ = <b>s₃</b>.',sc:()=>{const a=mat(elNaam(D,'s₁')),b=mmul(mat(elNaam(D,'r')),a);return beeld(drie(EEN,92,'start')+WB.pijl(170,262,196,262,{d:4})+drie(a,280,'na s₁')+WB.pijl(358,262,384,262,{d:4})+drie(b,468,'en na r')+T(280,440,'r ∘ s₁ = s₃',{m:30,k:BLAUW}),'Drie driehoeken: de start, na spiegelen in s₁, en daarna na 120° draaien. De eindstand is die van s₃');}}]},
  {n:'Permutaties',s:[
    {id:'gp-tweeregel',t:'Dingen van plek wisselen',p:'Een <b>permutatie</b> verdeelt dezelfde dingen opnieuw over dezelfde plekken. Schrijf boven de plekken, en eronder waar elk ding heen gaat. Hier is σ(1) = 3: wat op plek 1 ligt, gaat naar plek 3. Elk getal komt onderaan <b>precies één keer</b> voor. σ is de Griekse letter sigma.',sc:()=>draden([vm(UX.sigma)],{nm:['σ'],kop:'σ = 3 1 2 5 4'})},
    {id:'gp-samen',t:'Permutaties samenstellen',p:'Bij <b>σ ∘ τ</b> doe je eerst τ (tau) en dan σ. Volg elk ding door twee lagen. Hier gaat 1 met τ naar 2, en 2 gaat met σ naar 4. Dus (σ ∘ τ)(1) = <b>4</b>. Andersom, bij τ ∘ σ, gaat 1 naar 2. De volgorde maakt dus uit.',sc:()=>draden([vm(UX.samenT),vm(UX.samenS)],{nm:['τ','σ'],volg:0,kop:'σ ∘ τ: 1 → 2 → 4'})},
    {id:'gp-omkeren',t:'De inverse: alles terug',p:'De <b>inverse</b> σ⁻¹ brengt alles terug naar zijn oude plek. Draai elke pijl om, of lees de tabel van onder naar boven. Is σ(1) = 4, dan is σ⁻¹(4) = 1. Na σ en daarna σ⁻¹ is er niets veranderd: <b>σ⁻¹ ∘ σ = e</b>.',sc:()=>draden([vm(UX.inv),vm(UX.invQ)],{nm:['σ','σ⁻¹'],kop:'σ⁻¹ ∘ σ = e'})},
    {id:'gp-faculteit',t:'Hoeveel permutaties zijn er?',p:'Zet 4 boeken op een plank. Voor de eerste plek heb je 4 keuzes, dan nog 3, dan 2, dan 1. Dat zijn 4 · 3 · 2 · 1 = <b>24</b> volgordes. Je schrijft <b>4!</b> en zegt <i>vier faculteit</i>. Alle permutaties van n dingen vormen samen <b>Sₙ</b>, met n! elementen.',sc:()=>beeld(reeks(4,i=>vak(60+i*112,190,96,96,{k:i%2?'#fff':LICHT})+t0(108+i*112,238,4-i,44)+(i<3?T(164+i*112,246,'·',{m:34}):'')).join('')+T(280,150,'keuzes per plek',{m:22,k:ZACHT})+T(280,370,'4! = 24',{m:36,k:BLAUW}),'Vier vakjes met 4, 3, 2 en 1. Het product is 24')}]},
  {n:'Kringen',s:[
    {id:'gp-kring',t:'Kringnotatie',p:'Begin bij 1 en volg de pijlen: 1 gaat naar 5, 5 naar 4 en 4 terug naar 1. Dat is de <b>kring (1 5 4)</b>. Ga verder met het kleinste getal dat je nog niet had: 2 en 3 wisselen, dus (2 3). 6 blijft staan en mag je weglaten. Samen: σ = <b>(1 5 4)(2 3)</b>.',sc:()=>kringBeeld(vm(UX.kring),UX.kringT)},
    {id:'gp-ordekring',t:'Orde: wanneer is alles terug?',p:'De <b>orde</b> is hoe vaak je σ minstens uitvoert tot alles weer op zijn plek ligt. Een kring van 4 is terug na 4, 8, 12, … keer. Een kring van 3 na 3, 6, 9, 12, … keer. Samen voor het eerst na <b>12</b>. Dat is het <b>kgv</b> van de kringlengtes: het kleinste gemeenschappelijke veelvoud.',sc:()=>kringBeeld(leesKring(UX.ordeT,7),'kgv(4, 3) = 12')},
    {id:'gp-even',t:'Even en oneven',p:'Een <b>verwisseling</b> ruilt twee dingen. Elke permutatie maak je met verwisselingen. Een kring van lengte 3 kost er 2, een kring van lengte 2 kost er 1. Dus (1 4 2)(3 5) kost er 3: <b>oneven</b>. Je kunt het ook met meer verwisselingen doen, maar het aantal blijft dan altijd oneven.',sc:()=>kringBeeld(leesKring(UX.evenT,5),'2 + 1 = 3: oneven')}]},
  {n:'Groepsregels',s:[
    {id:'gp-regels',t:'Vier regels voor een groep',p:'Een <b>groep</b> is een verzameling met een bewerking die aan vier regels voldoet. <b>Gesloten:</b> de uitkomst zit er altijd weer in. <b>Associatief:</b> (a ∘ b) ∘ c = a ∘ (b ∘ c). <b>Neutraal element:</b> e verandert niets. <b>Inverse:</b> elk element kun je ongedaan maken. De symmetrieën van een figuur vormen altijd een groep.',sc:()=>bord([['1. gesloten',LICHT],['2. associatief',LICHT],['3. neutraal element',LICHT],['4. inverse',LICHT]])},
    {id:'gp-resten',t:'Resten optellen: ℤₙ',p:'<b>ℤ₇</b> is de verzameling 0 tot en met 6. Je telt op modulo 7: je neemt steeds de rest bij delen door 7. 0 is neutraal. De inverse van 2 is <b>5</b>, want 2 + 5 = 7 en de rest is 0. ℤₙ met optellen is voor elke n een groep.',sc:()=>klokje(7,{aan:[2,[0,LICHT]],pad:[0,2,3,4,5,6,0],kop:'2 + 5 ≡ 0 (mod 7)',alt:'Een klok met 0 tot en met 6. Van 0 naar 2, en dan 5 stappen verder naar 0'})},
    {id:'gp-geengroep',t:'Wanneer is het geen groep?',p:'Neem 1 tot en met 5, en vermenigvuldig modulo 6. 2 · 3 = 6 geeft rest 0, en 0 zit er niet in. Dus <b>niet gesloten</b>. Met 1 tot en met 4 modulo 5 lukt het wel. 2 · 3 = 6 geeft daar rest 1: 2 en 3 zijn elkaars inverse. Bij keer lukt 1 tot en met n − 1 alleen als <b>n een priemgetal</b> is.',sc:()=>bord([['modulo 6: 2 · 3 ≡ 0  ✗',ORANJE],'0 zit er niet in',['modulo 5: 2 · 3 ≡ 1  ✓',LICHT],'2 en 3 zijn elkaars inverse'])}]},
  {n:'Tabel en orde',s:[
    {id:'gp-tabel',t:'De groepstabel',p:'In de tabel staat <b>rij a, kolom b</b> voor a ∘ b. Wat in de kolom staat, doe je dus eerst. Rij s₃ en kolom r geven s₃ ∘ r = <b>s₁</b>. In elke rij en elke kolom staat <b>elk element precies één keer</b>, net als bij een sudoku.',sc:()=>tabel(D3,{mark:[5,1],kop:'s₃ ∘ r = s₁'})},
    {id:'gp-orde',t:'De orde van een element',p:'De <b>orde</b> van een element is hoe vaak je het herhaalt tot je bij e bent. Bij het vierkant: r, r², r³, e. Dus r heeft orde <b>4</b>. Een spiegeling heeft orde <b>2</b>: twee keer omklappen is niets doen. De orde van een <b>groep</b> is het aantal elementen.',sc:()=>beeld(reeks(4,k=>{const x=[150,410,410,150][k],y=[130,130,370,370][k];return fig(VK4,{M:mat(VK4.els[k]),cx:x,cy:y,R:66,assen:false})+T(x,y+6-104,VK4.els[k].nm,{m:24,k:BLAUW});}).join('')+WB.pijl(262,130,298,130,{d:5})+WB.pijl(410,214,410,240,{d:5})+WB.pijl(298,370,262,370,{d:5})+T(280,506,'na 4 keer r ben je terug',{m:22,k:BLAUW}),'Vier standen van een vierkant: e, r, r² en r³. Daarna ben je terug bij e')},
    {id:'gp-abels',t:'Maakt de volgorde uit?',p:'Een groep is <b>abels</b> als a ∘ b = b ∘ a voor elk paar. De tabel is dan gelijk aan zijn spiegelbeeld in de diagonaal van linksboven naar rechtsonder. Bij ℤₙ klopt dat altijd: 2 + 3 = 3 + 2. De driehoek is <b>niet abels</b>: r ∘ s₁ = s₃, maar s₁ ∘ r = s₂.',sc:()=>tabel(zn(5),{kop:'ℤ₅ is abels'})}]},
  {n:'Ondergroepen',s:[
    {id:'gp-onder',t:'Een groep in een groep',p:'Een <b>ondergroep</b> is een deel van een groep dat zelf ook een groep is, met dezelfde bewerking. Bij de driehoek vormen {e, r, r²} een ondergroep: draaien na draaien blijft draaien. {e, s₁, s₂} is er geen, want s₁ ∘ s₂ is een draaiing. Die zit er niet in.',sc:()=>tabel(D3,{klas:[0,0,0,-1,-1,-1],kop:'{e, r, r²} is een ondergroep'})},
    {id:'gp-voortbrengen',t:'Eén element, een hele ondergroep',p:'<b>⟨a⟩</b> is alles wat je krijgt door a steeds te herhalen. In ℤ₁₀ geeft 4 de rij 4, 8, 2, 6, 0. Dus ⟨4⟩ = {0, 2, 4, 6, 8}. Komt een element overal, dan heet het een <b>voortbrenger</b>. De groep heet dan <b>cyclisch</b>. ℤₙ is cyclisch: 1 komt altijd overal.',sc:()=>klokje(10,{aan:UX.cyc[2],pad:[0,4,8,2,6,0],kop:'⟨4⟩ = {0, 2, 4, 6, 8}'})},
    {id:'gp-alleonder',t:'Alle ondergroepen van ℤₙ',p:'Bij elke <b>deler</b> d van n heeft ℤₙ precies één ondergroep met d elementen. 12 heeft de delers 1, 2, 3, 4, 6 en 12. Dus ℤ₁₂ heeft <b>6 ondergroepen</b>. De ondergroep met 3 elementen is {0, 4, 8}: sprongen van 12 : 3 = 4.',sc:()=>klokje(12,{aan:[0,4,8],pad:[0,4,8,0],kop:'3 elementen: {0, 4, 8}'})}]},
  {n:'Lagrange',s:[
    {id:'gp-neven',t:'Nevenklassen',p:'Neem H = {0, 4, 8} in ℤ₁₂. Tel overal 1 bij op: {1, 5, 9}. Dat is de <b>nevenklasse</b> 1 + H. Zo krijg je ook {2, 6, 10} en {3, 7, 11}. De nevenklassen zijn <b>even groot</b> en <b>overlappen niet</b>. Samen zijn ze de hele groep. Bij een figuur schrijf je a ∘ H.',sc:()=>bakjes(UX.kl.slice(2),'12 = 4 · 3','Vier bakjes: {0, 4, 8}, {1, 5, 9}, {2, 6, 10} en {3, 7, 11}')},
    {id:'gp-lagrange',t:'De stelling van Lagrange',p:'Elke ondergroep verdeelt de groep in even grote stukken, zonder rest. Dus: <b>de orde van een ondergroep is een deler van de orde van de groep</b>. Een groep met 15 elementen heeft dus nooit een ondergroep met 4 elementen. Ook de <b>orde van elk element</b> is een deler, want ⟨a⟩ is een ondergroep.',sc:()=>bord([['orde 15',LICHT],'delers: 1, 3, 5, 15',['ondergroep van orde 4? Nee.',ORANJE]])},
    {id:'gp-a4',t:'Andersom klopt het niet altijd',p:'Is d een deler, dan <b>hoeft</b> er geen ondergroep van orde d te zijn. Het bekendste voorbeeld is <b>A₄</b>: de 12 even permutaties van vier dingen. 6 is een deler van 12. Toch heeft A₄ <b>geen ondergroep van orde 6</b>. Wel van orde 1, 2, 3, 4 en 12.',sc:()=>bord(['A₄ heeft 12 elementen','ondergroepen: 1, 2, 3, 4 en 12',['orde 6 ontbreekt',ORANJE]])}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'gp-f-volgorde',t:'Van links naar rechts lezen',p:'<b>Fout:</b> bij r ∘ s₁ eerst r doen. De rechter beweging gaat eerst, net als bij functies: f(g(x)) begint met g. Doe dus eerst s₁ en dan r.',sc:()=>foutBeeld('eerst r, dan s₁\nr ∘ s₁ = s₂','eerst s₁, dan r\nr ∘ s₁ = s₃')},
    {id:'gp-f-as',t:'De assen laten meedraaien',p:'<b>Fout:</b> na een draai spiegelen in de as door hoek 1. Een as hoort bij een <b>plek in het vlak</b>, niet bij een hoek van de figuur. s₁ blijft dus de as door plek 1, welke hoek daar ook ligt.',sc:()=>foutBeeld('s₁ gaat door hoek 1\nde as draait mee','s₁ gaat door plek 1\nde as ligt vast')},
    {id:'gp-f-orde',t:'Kringlengtes optellen',p:'<b>Fout:</b> (1 2)(3 4 5 6) heeft orde 2 + 4 = 6. Na 4 keer zijn beide kringen al terug. Neem het <b>kgv</b> van de lengtes, niet de som en ook niet zomaar het product.',sc:()=>foutBeeld('lengtes 2 en 4\norde 2 + 4 = 6','kgv(2, 4) = 4\norde 4')},
    {id:'gp-f-even',t:'Een kring van 3 is oneven?',p:'<b>Fout:</b> 3 is oneven, dus (1 2 3) is oneven. Tel de <b>verwisselingen</b>, niet de getallen. Een kring van 3 kost 2 verwisselingen en is dus even.',sc:()=>foutBeeld('3 getallen\n(1 2 3) is oneven','2 verwisselingen\n(1 2 3) is even')},
    {id:'gp-f-lagrange',t:'Lagrange omdraaien',p:'<b>Fout:</b> 6 is een deler van 12, dus er is een ondergroep van orde 6. Lagrange zegt alleen welke ordes <b>niet</b> kunnen. Of een orde die wel past ook echt voorkomt, moet je nagaan.',sc:()=>foutBeeld('6 deelt 12\ndus orde 6 bestaat','6 deelt 12\ndus orde 6 is mogelijk')}]}
];
WALKS.forEach(w=>w.s.forEach(x=>x.p=heleKring(x.p)));

const LAB={id:'groepen-permutaties',titel:'Groepen en permutaties',LEVELS,startBeeld,startCap:'Groepen en permutaties',WALKS,HULP,renderVrij,
  leerpadNoot:'Overal geldt: a ∘ b betekent eerst b, dan a. Rekenen met resten oefen je bij <a href="getaltheorie.html">Getaltheorie</a>.',
  uitlegInfo:['Waar is dit goed voor?','Een groep beschrijft symmetrie. Scheikundigen gebruiken groepen bij kristallen en moleculen, natuurkundigen bij deeltjes, en computers bij geheimschrift. Ook de draaien van een Rubiks kubus vormen een groep.'],
  doelen:['Je kunt de symmetrieën van een figuur tellen en twee bewegingen na elkaar uitvoeren.','Je kunt permutaties samenstellen, omkeren en tellen.','Je kunt een permutatie in kringen schrijven, de orde vinden en zeggen of hij even of oneven is.','Je kunt met de vier groepsregels nagaan of iets een groep is.','Je kunt een groepstabel lezen, de orde van een element vinden en zeggen of een groep abels is.','Je kunt ondergroepen herkennen en vinden welke ondergroep een element voortbrengt.','Je kunt nevenklassen opschrijven en de stelling van Lagrange gebruiken.'],
  opRij:`<table><thead><tr><th>Wat</th><th>Regel</th></tr></thead><tbody>
    <tr><td>a ∘ b</td><td>eerst b, dan a</td></tr>
    <tr><td>regelmatige n-hoek</td><td>n draaiingen + n spiegelingen = 2n</td></tr>
    <tr><td>permutaties van n dingen</td><td>n!</td></tr>
    <tr><td>orde bij kringen</td><td>kgv van de kringlengtes</td></tr>
    <tr><td>even of oneven</td><td>tel per kring: lengte − 1</td></tr>
    <tr><td>groep</td><td>gesloten, associatief, neutraal element, inverse</td></tr>
    <tr><td>tabel</td><td>rij a, kolom b: a ∘ b</td></tr>
    <tr><td>abels</td><td>a ∘ b = b ∘ a voor elk paar</td></tr>
    <tr><td>⟨a⟩ in ℤₙ</td><td>n : ggd(a, n) elementen</td></tr>
    <tr><td>Lagrange</td><td>orde van een ondergroep deelt de orde van de groep</td></tr></tbody></table>
    <p class="hand">Orde van een groep: het aantal elementen. Orde van een element: hoe vaak herhalen tot je bij e bent.</p>`};
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(speel&&e.target.closest('.uh-knop')){stopSpeel();const b=$('#wspeel');if(b)b.textContent='▶ Speel alles af';}});
