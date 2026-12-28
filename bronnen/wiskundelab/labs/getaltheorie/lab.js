/* Getaltheorie: talstelsels, modulorekenen, Euclides, ax + by = c, inversen, Chinese reststelling, Fermat en Euler.
   Tekent met WisBeeld (site/wiskunde/uitlegbeeld.js). Getest met: node --test bronnen/tests/getaltheorie.test.mjs */
const WB=WisBeeld,{T,L,C}=WB,vak=WB.R,veelhoek=WB.V,BLAUW='#1d4fd8',LICHT='#e1edf9',ORANJE='#f4b03c',ROZE='#e39bc4',BRUIN='#8a5a00',ZACHT='#4f5a6e';

/* ---------- rekenen met gehele getallen ---------- */
const md=(a,n)=>((a%n)+n)%n;
const mpow=(a,k,n)=>{let r=1%n;a=md(a,n);while(k>0){if(k%2)r=r*a%n;a=a*a%n;k=Math.floor(k/2);}return r;};
const inv=(a,n)=>{for(let x=1;x<n;x++)if(md(a*x,n)===1)return x;return null;};
const phi=n=>{let k=0;for(let i=1;i<=n;i++)if(ggd(i,n)===1)k++;return k;};
const euclides=(a,b)=>{const r=[];while(b){r.push([a,b,Math.floor(a/b),a%b]);[a,b]=[b,a%b];}return r;};
const priem=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>1;};
const alsTal=(N,g)=>N.toString(g).toUpperCase();
const onder=n=>String(n).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]);
const sup=n=>String(n).replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).replace('-','⁻');
const mt=n=>nl(n),hk=n=>n<0?`(${nl(n)})`:nl(n);
const plus=(n,t='')=>`${n<0?'−':'+'} ${Math.abs(n)}${t}`;
// Bekende rekenfouten: nooit een melding bij het goede antwoord of twee keer dezelfde waarde.
const fouten=(goed,l)=>{const z=new Set([goed]);return l.filter(([w])=>Number.isFinite(w)&&!z.has(w)&&z.add(w));};
// Keuzeopties: eerste is goed, dubbele teksten vallen weg.
const opties=(goed,l)=>{const z=new Set([goed]);return hussel([{t:goed,ok:true},...l.filter(([t])=>!z.has(t)&&z.add(t)).map(([t,f])=>({t,ok:false,f}))]);};
// Elke soort vraag komt aan de beurt voordat er een terugkomt.
const beurt=l=>{let z=[];return ()=>{if(!z.length)z=hussel(l);return z.pop()();};};
const CIJFERS='0123456789ABCDEF';
function leesTal(t,g){
  t=String(t).toUpperCase().replace(/\s/g,'').replace(/[₀-₉]+$/,'');
  if(g===16)t=t.replace(/^0X/,'');if(g===2)t=t.replace(/^0B/,'');
  return t&&[...t].every(c=>CIJFERS.slice(0,g).includes(c))?parseInt(t,g):null;
}
const cijferVeld=(l,g,N,breed)=>({l,a:0,tekst:g>10,toon:alsTal(N,g).padStart(breed||1,'0'),check:t=>leesTal(t,g)===N});

/* ---------- beelden (560 breed, 520 hoog) ---------- */
const beeld=(svg,alt)=>({svg,alt,vb:'0 0 560 520'});
const KX=280,KY=262;
/* Restenklok: n plekken. merk: [{i,t,k}] gekleurde plekken (t = label buiten de ring), groot: grote ring zonder labels, pad: rij plekken met pijlen ertussen, midden: tekst. */
function klok(n,{merk=[],pad=[],midden='',dik=3,groot,alt}={}){
  const KR=groot?212:168,kp=(i,n,r=KR)=>[KX+r*Math.sin(2*Math.PI*i/n),KY-r*Math.cos(2*Math.PI*i/n)],r=Math.max(14,Math.min(23,KR*Math.PI/n*.8)),f=Math.max(15,Math.min(20,r*.95)),kleur={},labels={};
  merk.forEach(m=>{kleur[m.i]=m.k||ORANJE;if(m.t)(labels[m.i]=labels[m.i]||[]).push(m.t);});
  let s=`<circle cx="${KX}" cy="${KY}" r="${KR}" fill="none" stroke="#d5dbe5" stroke-width="3"/>`;
  for(let j=1;j<pad.length;j++){const A=kp(pad[j-1],n),B=kp(pad[j],n),d=Math.hypot(B[0]-A[0],B[1]-A[1]);if(d<1)continue;
    const u=[(B[0]-A[0])/d,(B[1]-A[1])/d],a=Math.min(r,d*.3),b=Math.min(r+2,d*.36);s+=WB.pijl(A[0]+u[0]*a,A[1]+u[1]*a,B[0]-u[0]*b,B[1]-u[1]*b,{k:BLAUW,d:dik});}
  for(let i=0;i<n;i++){const [x,y]=kp(i,n);s+=C(x,y,r,{k:kleur[i]||'#fff',d:kleur[i]?3:1.6})+`<text x="${x.toFixed(1)}" y="${(y+f*.35).toFixed(1)}" font-size="${f.toFixed(1)}" font-weight="700" text-anchor="middle" fill="#16233b">${i}</text>`;}
  for(const i in labels){const [x,y]=kp(+i,n,KR+r+(Math.abs(kp(+i,n)[0]-KX)>60?8:20));const l=labels[i],y0=y+6-(l.length-1)*(y<KY-120?20:y>KY+120?0:10);l.forEach((t,j)=>s+=T(x,y0+j*20,t,{m:18,k:BRUIN,a:x>KX+60?'start':x<KX-60?'end':'middle'}));}
  if(midden)String(midden).split('\n').forEach((t,i,z)=>s+=T(KX,KY+8+(i-(z.length-1)/2)*34,t,{m:26,k:BLAUW}));
  return beeld(s,alt||`Een restenklok met de getallen 0 tot en met ${n-1}${pad.length>1?`. Het pad loopt langs ${pad.join(', ')}`:''}${merk.length?`. Gekleurd: ${[...new Set(merk.map(m=>m.i))].join(', ')}`:''}`);
}
const veelvouden=(a,n,k)=>Array.from({length:k+1},(_,i)=>md(a*i,n));
/* Positiestelsel: per plek de waarde, het cijfer en zoveel schijven. stand: 0 = alleen cijfers, 1 = ook de waarde, 2 = ook de uitkomst. */
function telraam(g,cijfers,stand=2){
  const n=cijfers.length,b=Math.min(96,520/n),x0=280-n*b/2,N=cijfers.reduce((s,c)=>s*g+c,0);let s='';
  cijfers.forEach((c,j)=>{const p=n-1-j,x=x0+j*b+b/2,w=g**p,h=Math.min(26,232/(g-1));
    s+=L(x,40,x,284,{k:'#d5dbe5',d:4})+vak(x-b*.42,284,b*.84,6,{k:'grijs',r:false});
    for(let i=0;i<c;i++)s+=vak(x-b*.36,284-(i+1)*h,b*.72,h*.86,{k:1,d:1.4});
    s+=vak(x-b*.38,302,b*.76,52,{k:'#fff'})+T(x,338,CIJFERS[c],{m:30})+T(x,384,stand>=1?'×'+w:'×?',{m:n>7?17:20,k:BRUIN})+(stand>=2?T(x,420,c*w,{m:n>7?17:20,k:BLAUW}):'');});
  s+=stand>=2?T(280,476,`samen ${N}`,{m:30,k:BLAUW}):T(280,476,`grondtal ${g}`,{m:24,k:ZACHT});
  return beeld(s,`Het getal ${cijfers.map(c=>CIJFERS[c]).join('')} in grondtal ${g}, op een telraam met ${n} staven${stand>=2?`. Samen is het ${N}`:''}`);
}
/* Steeds delen door het grondtal. klaar = hoeveel regels ingevuld zijn. */
function ladder(N,g,klaar){
  const r=[];for(let a=N;a>0;a=Math.floor(a/g))r.push([a,Math.floor(a/g),a%g]);
  const vol=klaar>=r.length,tonen=vol?r:r.slice(0,klaar+1),h=Math.min(58,400/r.length),m=Math.min(28,h*.62);let s=T(400,42,'rest',{m:22,k:BRUIN});
  tonen.forEach(([a,q,z],i)=>{const y=62+i*h,ok=i<klaar;s+=T(300,y+h*.62,`${a} : ${g} = ${ok?q:'?'}`,{m,a:'end'})+vak(366,y+3,68,h-8,{k:ok?2:'#fff',d:1.6})+T(400,y+h*.62,ok?(z>9?`${z} = ${CIJFERS[z]}`:z):'?',{m:z>9&&ok?Math.min(20,m):m});});
  if(vol)s+=WB.pijl(478,62+r.length*h-8,478,70,{d:4})+T(490,62+r.length*h/2,'lees',{a:'start',k:BRUIN,m:18})+T(490,62+r.length*h/2+22,'omhoog',{a:'start',k:BRUIN,m:18})+T(280,500,`${N} = ${alsTal(N,g)}${onder(g)}`,{m:28,k:BLAUW});
  return beeld(s,vol?`${N} steeds delen door ${g}. De resten van onder naar boven zijn ${alsTal(N,g)}`:`${N} delen door ${g}`);
}
/* Twee hexcijfers als groepjes van vier bits. bits/hex: hoeveel groepjes er zichtbaar zijn (0, 1 of 2); de rest is een vraagteken. */
function nibbels(N,nb,nh){
  let s='';const alt=[];
  [N>>4,N&15].forEach((d,k)=>{const bits=nb>k,hex=nh>k, x0=22+k*268;s+=vak(x0,120,248,200,{k:k?'#fdf1dc':LICHT,d:2});let som=[];
    [8,4,2,1].forEach((w,j)=>{const aan=(d&w)>0,x=x0+31+j*62;s+=T(x,158,w,{m:20,k:BRUIN})+vak(x-23,176,46,62,{k:bits&&aan?(k?2:1):'#fff'})+T(x,217,bits?(aan?1:0):'?',{m:30});if(aan)som.push(w);});
    s+=T(x0+124,286,bits&&hex?(som.join(' + ')||'0')+(som.length>1?` = ${d}`:''):'',{m:20,k:ZACHT})+vak(x0+89,352,70,74,{k:hex?(k?2:1):'#fff'})+T(x0+124,403,hex?CIJFERS[d]:'?',{m:40})+L(x0+124,322,x0+124,350,{d:3});
    alt.push(`${bits?d.toString(2).padStart(4,'0'):'?'} is ${hex?CIJFERS[d]:'?'}`);});
  return beeld(s+T(280,82,'vier bits = één hexcijfer',{m:24,k:BLAUW}),'Twee groepjes van vier bits: '+alt.join(' en '));
}
/* Euclides: een rechthoek van a bij b in zo groot mogelijke vierkanten. stappen = hoeveel delingen getekend zijn. */
function rechthoek(a,b,stappen,{onderschrift}={}){
  const S=Math.min(470/a,380/b),w=a*S,h=b*S,x0=300-w/2,y0=44;let x=x0,y=y0,W=a,H=b,s=vak(x0,y0,w,h,{k:'#fff',d:3});
  const E=euclides(Math.max(a,b),Math.min(a,b)),kl=[1,2,3];
  E.slice(0,stappen).forEach(([,z,q],i)=>{for(let j=0;j<q;j++){const p=z*S;s+=vak(x,y,p,p,{k:kl[i%3],d:p<14?.8:2});if(p>26)s+=T(x+p/2,y+p/2+7,z,{m:Math.min(24,Math.max(15,p*.42))});
      if(W>=H){x+=p;W-=z;}else{y+=p;H-=z;}}});
  s+=T(x0+w/2,34,a,{m:22,k:BLAUW})+T(x0-10,y0+h/2+8,b,{m:22,k:BLAUW,a:'end'});
  const st=E.slice(0,stappen).map(([p,q,d,r])=>`${p} = ${d} · ${q} + ${r}`);
  if(onderschrift)s+=T(280,Math.min(500,y0+h+44),onderschrift,{m:24,k:BLAUW});
  return beeld(s,`Een rechthoek van ${a} bij ${b}${st.length?`, verdeeld in vierkanten: ${st.join('; ')}`:''}`);
}
/* Twee rijen stappen: lengte a boven, b onder. vol = tot het punt waar ze gelijk komen. */
function stroken(a,b,vol){
  const K=a*b/ggd(a,b),tot=vol?K:Math.min(K*.8,Math.max(a,b)*1.9),S=(vol?480:400)/tot;let s='';const alt=[];
  [[a,110,1],[b,250,2]].forEach(([z,y,k])=>{const n=vol?K/z:Math.max(1,Math.floor(tot/z-1e-9)),g=[];for(let i=0;i<n;i++){s+=vak(40+i*z*S,y,z*S,64,{k,d:2});if(z*S>28)s+=T(40+(i+.5)*z*S,y+40,z,{m:18});g.push((i+1)*z);}
    if(!vol)s+=T(52+n*z*S,y+40,'…',{m:28,a:'start'});alt.push(`stappen van ${z}`);});
  if(vol)s+=L(520,84,520,340,{k:BRUIN,d:4,s:1})+T(516,372,`samen bij ${K}`,{m:26,k:BRUIN,a:'end'});
  return beeld(s+T(40,96,`stappen van ${a}`,{a:'start',k:ZACHT,m:20})+T(40,236,`stappen van ${b}`,{a:'start',k:ZACHT,m:20}),`Twee stroken: ${alt.join(' en ')}${vol?`. Ze komen gelijk bij ${K}`:''}`);
}
/* Rooster met gehele punten. win=[x0,x1,y0,y1]; lijn=[a,b,c]; punten=[{p,t,k}]; stap: pijl van punt naar volgend punt. */
function rooster(win,{lijn,punten=[],stap,alt,onder:lo}={}){
  const [x0,x1,y0,y1]=win,S=Math.min(500/(x1-x0),450/(y1-y0)),ox=280-(x1-x0)*S/2,oy=250+(y1-y0)*S/2,p=(x,y)=>[ox+(x-x0)*S,oy-(y-y0)*S],st=S>=26?1:S>=13?2:5;let s='';
  for(let x=x0;x<=x1;x++)s+=L(...p(x,y0),...p(x,y1),{k:x===0?'#16233b':'#e3e8f0',d:x===0?2.5:1.2});
  for(let y=y0;y<=y1;y++)s+=L(...p(x0,y),...p(x1,y),{k:y===0?'#16233b':'#e3e8f0',d:y===0?2.5:1.2});
  if(lijn){const [a,b,c]=lijn,q=[];for(let i=0;i<=600;i++){const x=x0+(x1-x0)*i/600,y=(c-a*x)/b;if(y>=y0-1e-9&&y<=y1+1e-9)q.push(p(x,y));}if(q.length>1)s+=L(...q[0],...q.at(-1),{k:BLAUW,d:3});}
  const ay=y0<=0&&y1>=0?0:y0,ax=x0<=0&&x1>=0?0:x0;
  for(let x=x0;x<=x1;x++)if(x%st===0&&x!==0)s+=T(p(x,ay)[0],p(x,ay)[1]+20,mt(x),{m:15,k:ZACHT});
  for(let y=y0;y<=y1;y++)if(y%st===0&&y!==0)s+=T(p(ax,y)[0]-8,p(ax,y)[1]+5,mt(y),{m:15,k:ZACHT,a:'end'});
  s+=T(p(x1,ay)[0]+12,p(x1,ay)[1]-6,'x',{m:20})+T(p(ax,y1)[0]+14,p(ax,y1)[1]+4,'y',{m:20});
  if(stap){const [A,B]=stap,M=p(B[0],A[1]);s+=WB.pijl(...p(...A),...M,{d:4})+WB.pijl(...M,...p(...B),{d:4})+T((p(...A)[0]+M[0])/2,M[1]+24,plus(B[0]-A[0]),{m:20,k:BRUIN})+T(M[0]+12,(M[1]+p(...B)[1])/2+6,plus(B[1]-A[1]),{m:20,k:BRUIN,a:'start'});}
  punten.forEach(({p:q,t,k=2})=>{const [x,y]=p(...q),links=lo?x>150:x>400;s+=C(x,y,8,{k})+(t?T(x+(links?-13:13),y+(lo&&links?24:-11),t,{m:18,a:links?'end':'start',k:BLAUW}):'');});
  return beeld(s,alt||`Een rooster met gehele punten${punten.length?`. Gemarkeerd: ${punten.map(q=>`(${q.p.map(mt).join(', ')})`).join(', ')}`:''}`);
}
function roosterPunten(a,b,c,[x0,x1,y0,y1]){const l=[];for(let x=x0;x<=x1;x++){const y=(c-a*x)/b;if(Number.isInteger(y)&&y>=y0&&y<=y1)l.push([x,y]);}return l;}
/* Chinese reststelling: getal x staat op rij (x mod m) en kolom (x mod n). tot = hoeveel getallen er staan. */
function resttabel(m,n,{tot=0,rij:ri,kol,los}={}){
  const S=Math.min(478/n,400/m,72),x0=300-n*S/2+14,y0=78,f=Math.min(24,Math.max(15,S*.42));let s=T(x0+n*S/2,26,`rest bij delen door ${n}`,{m:20,k:BRUIN})+`<g transform="translate(${(x0-46).toFixed(1)} ${(y0+m*S/2).toFixed(1)}) rotate(-90)">${T(0,0,`rest bij ${m}`,{m:20,k:BRUIN})}</g>`;
  for(let i=0;i<m;i++)s+=T(x0-20,y0+(i+.5)*S+6,i,{m:18,k:BRUIN});for(let j=0;j<n;j++)s+=T(x0+(j+.5)*S,y0-12,j,{m:18,k:BRUIN});
  const vol={};for(let x=0;x<tot;x++)vol[`${x%m},${x%n}`]=x;
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){const hier=i===ri&&j===kol,w=vol[`${i},${j}`];s+=vak(x0+j*S,y0+i*S,S,S,{k:hier?2:(i===ri||j===kol)?LICHT:'#fff',d:hier?3.5:1.2})+(hier&&los!=null?T(x0+(j+.5)*S,y0+(i+.5)*S+f*.36,los,{m:f}):hier&&tot<=0?T(x0+(j+.5)*S,y0+(i+.5)*S+f*.36,'?',{m:f}):w!=null?T(x0+(j+.5)*S,y0+(i+.5)*S+f*.36,w,{m:f}):'');}
  return beeld(s,`Een tabel met ${m} rijen en ${n} kolommen${ri!=null?`. Gekleurd is rij ${ri}, kolom ${kol}${los!=null?`: daar staat ${los}`:''}`:''}${tot?`. De getallen 0 tot en met ${tot-1} staan op de plek van hun twee resten`:''}`);
}
/* Rekenregels onder elkaar, elk in een vak. */
function bord(regels,alt){
  const n=regels.length,h=Math.min(84,440/n),y0=260-n*h/2;
  return beeld(regels.map((r,i)=>{const [t,k]=Array.isArray(r)?r:[r];const m=Math.min(30,900/String(t).length);return vak(24,y0+i*h+5,512,h-10,{k:k||'#fff',d:k?3:1.6})+`<text x="280" y="${(y0+(i+.5)*h+m*.35).toFixed(1)}" font-size="${m.toFixed(1)}" font-weight="700" text-anchor="middle" fill="#16233b">${esc(t)}</text>`;}).join(''),alt||regels.map(r=>Array.isArray(r)?r[0]:r).join('; '));
}

/* ---------- Oefenen ----------
   chk = de gegevens van de vraag, alleen voor de test. */
const GR={2:'binair',16:'hexadecimaal'};
function vNaarTien(){
  const g=kies([2,2,16,16,3,5,8]),[lo,hi]={2:[17,63],16:[17,255],3:[10,80],5:[26,124],8:[65,300]}[g];let N;do N=rnd(lo,hi);while(N%g**(alsTal(N,g).length-1)===0);
  const s=alsTal(N,g),d=[...s].map(c=>CIJFERS.indexOf(c)),k=d.length,w=g**(k-1),som=d.map((c,j)=>`${c} · ${g**(k-1-j)}`).join(' + '),om=parseInt([...s].reverse().join(''),g);
  return {chk:{soort:'naarTien',g,s},tag:`grondtal ${g} → gewoon`,ask:`Grondtal ${g}: elke plek is ${g} keer zoveel waard als de plek rechts ervan.${g===16?' A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.':''}`,big:`Schrijf ${s}${onder(g)} als gewoon getal.`,cap:[`Grondtal ${g}`,`Het kleine cijfer achter het getal is het grondtal.`],
    scene:fa=>telraam(g,d,fa),
    steps:[{t:'Hoeveel is de voorste plek waard?',tussen:true,type:'getal',hint:`Van rechts naar links: 1, ${g}, ${g*g}${k>3?', enzovoort':''}. Er zijn ${k} plekken.`,velden:[{l:'waarde',a:w}],diag:fouten(w,[[w*g,`Een plek te ver. De laatste plek is 1 waard, niet ${g}.`],[g*(k-1),`Elke plek is ${g} keer zoveel, niet ${g} erbij.`],[10**(k-1),`Dat is de waarde bij grondtal 10. Hier is het grondtal ${g}.`]]),tip:`Begin rechts met 1. Doe bij elke plek naar links keer ${g}.`,uit:`De voorste plek is ${g}${sup(k-1)} = ${w} waard.`},
      {t:'Tel alles op',type:'getal',hint:som,velden:[{l:`${s}${onder(g)} =`,a:N}],diag:fouten(N,[[om,'Je las het getal van achter naar voren. Rechts staan de enen.'],[N*g,`De laatste plek is 1 waard, niet ${g}.`],[d.reduce((a,b)=>a+b),'Doe elk cijfer eerst keer de waarde van zijn plek.'],[/^\d+$/.test(s)?+s:NaN,`Je leest het als grondtal 10. Hier is het grondtal ${g}.`]]),tip:`Doe elk cijfer keer de waarde van zijn plek en tel op.`,uit:`${som} = ${N}.`}],
    res:`${s}${onder(g)} = ${N}`};
}
function vVanTien(){
  const g=kies([2,2,2,16,16,3,5,8]),[lo,hi]={2:[17,60],16:[26,250],3:[10,80],5:[26,124],8:[65,300]}[g],N=rnd(lo,hi),s=alsTal(N,g),q=Math.floor(N/g),r=N%g,k=s.length;
  return {chk:{soort:'vanTien',g,N},tag:`gewoon → grondtal ${g}`,ask:`Deel steeds door ${g} en schrijf de rest op. Stop als je op 0 uitkomt.${g===16?' A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.':''}`,big:`Schrijf ${N} in grondtal ${g}${GR[g]?` (${GR[g]})`:''}.`,cap:[`Delen door ${g}`,'De resten zijn de cijfers van het nieuwe getal.'],
    scene:fa=>ladder(N,g,fa===0?0:fa===1?1:99),
    steps:[{t:`Deel ${N} door ${g}`,tussen:true,type:'getal',hint:`Hoe vaak past ${g} in ${N}? Wat blijft er over?`,velden:[{l:'uitkomst (heel getal)',a:q},{l:'rest',a:r}],diagFn:w=>w[0]===r&&w[1]===q?'Je hebt de uitkomst en de rest omgewisseld.':w[0]*g+w[1]===N?`De rest moet kleiner zijn dan ${g}.`:'',tip:`${g} · ${q} = ${g*q}. Hoeveel is het nog tot ${N}?`,uit:`${N} = ${g} · ${q} + ${r}. De rest ${r>9?`${r} schrijf je als ${CIJFERS[r]}. Dat`:r} is het laatste cijfer.`},
      {t:`Schrijf ${N} in grondtal ${g}`,type:'getal',hint:'Ga door tot de uitkomst 0 is. Lees de resten dan van onder naar boven.',velden:[cijferVeld(`${N} =`,g,N)],diagFn:(w,inv)=>{const t=String(inv[0]).toUpperCase().replace(/\s/g,'');return t===[...s].reverse().join('')?'Je las de resten van boven naar beneden. De laatste rest komt vooraan.':leesTal(t,g)==null?`In grondtal ${g} gebruik je alleen de cijfers 0 tot en met ${CIJFERS[g-1]}.`:leesTal(t,g)===q?'Je mist het laatste cijfer: de rest van de eerste deling.':`${t} in grondtal ${g} is ${leesTal(t,g)}, niet ${N}.`;},tip:'Reken je antwoord terug.',uit:`${N} = ${s}${onder(g)}.`}],
    res:`${N} = ${s}${onder(g)}`};
}
function vBinHex(){
  let N;do N=rnd(18,254);while(N%16===0||N%16===15&&N>>4===15);const b=N.toString(2).padStart(8,'0'),h=alsTal(N,16),a=N>>4,z=N&15,A=a.toString(2).padStart(4,'0'),Z=z.toString(2).padStart(4,'0'),toon4=x=>[8,4,2,1].filter(w=>x&w).join(' + ');
  if(Math.random()<.5)return {chk:{soort:'binHex',b},tag:'binair → hexadecimaal',ask:'16 = 2⁴. Daarom hoort bij elk groepje van vier bits precies één hexcijfer. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.',big:`Schrijf ${A} ${Z}₂ hexadecimaal.`,cap:['Vier bits per cijfer','In een groepje zijn de plekken 8, 4, 2 en 1 waard.'],
    scene:fa=>nibbels(N,2,fa),
    steps:[{t:`Hoeveel is het eerste groepje, ${A}?`,tussen:true,type:'getal',hint:'De plekken zijn 8, 4, 2 en 1 waard.',velden:[{l:`${A}₂ =`,a}],diag:fouten(a,[[parseInt([...A].reverse().join(''),2),'Links staat de 8, rechts de 1.'],[z,'Dat is het tweede groepje.'],[a*16,'Kijk alleen naar het groepje: de plekken zijn 8, 4, 2 en 1.']]),tip:'Tel de waarden op waar een 1 staat.',uit:`${toon4(a)} = ${a}${a>9?`, dus het hexcijfer ${CIJFERS[a]}`:''}.`},
      {t:'Schrijf het hele getal hexadecimaal',type:'getal',hint:`Doe hetzelfde met ${Z}. Schrijf de twee hexcijfers naast elkaar.`,velden:[cijferVeld('hexadecimaal',16,N)],diagFn:(w,inv)=>{const t=String(inv[0]).toUpperCase().replace(/\s/g,'');return t===[...h].reverse().join('')?'Je hebt de twee cijfers omgewisseld.':t===`${a}${z}`?'Schrijf 10 tot en met 15 als één teken: A tot en met F.':t===String(N)?'Dat is het gewone getal. Schrijf één hexcijfer per groepje.':'';},tip:'Maak van elk groepje van vier bits één cijfer.',uit:`${A} = ${CIJFERS[a]} en ${Z} = ${CIJFERS[z]}. Samen ${h}₁₆.`}],res:`${A} ${Z}₂ = ${h}₁₆`};
  return {chk:{soort:'hexBin',h},tag:'hexadecimaal → binair',ask:'16 = 2⁴. Daarom wordt elk hexcijfer precies vier bits. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.',big:`Schrijf ${h}₁₆ binair.`,cap:['Vier bits per cijfer','In een groepje zijn de plekken 8, 4, 2 en 1 waard.'],
    scene:fa=>nibbels(N,fa,2),
    steps:[{t:`Schrijf het eerste cijfer, ${CIJFERS[a]}, met vier bits`,tussen:true,type:'getal',hint:`Maak ${a} met 8, 4, 2 en 1.`,velden:[cijferVeld(`${CIJFERS[a]} =`,2,a,4)],diagFn:(w,inv)=>leesTal(inv[0],2)==null?'Gebruik alleen de cijfers 0 en 1.':`${inv[0]} is samen ${leesTal(inv[0],2)}, niet ${a}.`,tip:'Zet een 1 op elke plek die je nodig hebt.',uit:`${a} = ${toon4(a)}, dus ${A}.`},
      {t:'Schrijf het hele getal binair',type:'getal',hint:`Doe hetzelfde met ${CIJFERS[z]}. Zet de groepjes achter elkaar.`,velden:[cijferVeld('binair',2,N)],diagFn:(w,inv)=>{const t=String(inv[0]).replace(/\s/g,'');return leesTal(t,2)==null?'Gebruik alleen de cijfers 0 en 1.':t===A.replace(/^0+/,'')+Z.replace(/^0+/,'')||t===A+Z.replace(/^0+/,'')?'Het tweede groepje moet precies vier bits hebben. Zet er nullen voor.':leesTal(t,2)===z*16+a?'Je hebt de twee groepjes omgewisseld.':`Dat is samen ${leesTal(t,2)}, niet ${N}.`;},tip:'Vier bits per hexcijfer.',uit:`${CIJFERS[a]} = ${A} en ${CIJFERS[z]} = ${Z}. Samen ${A} ${Z}₂.`}],res:`${h}₁₆ = ${A} ${Z}₂`};
}

function vRest(){
  const neg=Math.random()<.5,n=rnd(3,12),a=neg?-rnd(n+1,60):rnd(n+3,150),r=md(a,n),v=a-r;
  return {chk:{soort:'rest',a,n},tag:neg?'rest van een negatief getal':'rest',ask:`a mod n is de rest bij delen door n. Die rest ligt altijd van 0 tot en met n − 1.`,big:`Bereken ${mt(a)} mod ${n}.`,cap:['Restenklok',`Op deze klok staan de resten bij delen door ${n}.`],
    scene:fa=>klok(n,{merk:[{i:0,k:LICHT},...(fa>=2?[{i:r,t:mt(a)}]:[])],alt:fa>=2?undefined:`Een restenklok met de getallen 0 tot en met ${n-1}`}),
    steps:[{t:`Wat is het grootste veelvoud van ${n} dat niet groter is dan ${mt(a)}?`,tussen:true,type:'getal',hint:neg?`Kijk op de getallenlijn links van ${mt(a)}, of op ${mt(a)} zelf.`:`Zoek in de tafel van ${n}.`,velden:[{l:'veelvoud',a:v}],diag:fouten(v,[[v+n,`${mt(v+n)} is groter dan ${mt(a)}.`],[v-n,`Er past nog een ${n} bij.`],[Math.floor(a/n),'Dat is hoe vaak het past. Geef het veelvoud zelf.'],[-v,'Let op het minteken.']]),tip:`Een veelvoud van ${n} is ${n} keer een geheel getal.`,uit:`${n} · ${hk(v/n)} = ${mt(v)}. Het volgende veelvoud, ${mt(v+n)}, is al te groot.`},
      {t:'Bereken de rest',type:'getal',hint:`De rest is de afstand van ${mt(v)} tot ${mt(a)}.`,velden:[{l:`${mt(a)} mod ${n} =`,a:r}],diag:fouten(r,[[r-n,`Een rest is nooit negatief. Tel er ${n} bij op.`],[md(-a,n),`Dat is de rest van ${mt(-a)}. Het minteken doet mee.`],[-md(-a,n),`Een rest is nooit negatief. Tel er ${n} bij op.`],[Math.floor(a/n),'Dat is de uitkomst van de deling, niet de rest.'],[n,`Een rest is kleiner dan ${n}.`]]),tip:`Ga vanaf een veelvoud van ${n} omhoog tot ${mt(a)}.`,uit:`${mt(a)} = ${n} · ${hk(v/n)} + ${r}, dus de rest is ${r}.`}],
    res:`${mt(a)} mod ${n} = ${r}`};
}
const DAGEN=['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'];
function vKlok(){
  const terug=Math.random()<.35;
  if(Math.random()<.5){
    let k;do k=rnd(20,200);while(k%7===0);const d=rnd(0,6),r=k%7,g=md(terug?d-r:d+r,7);
    return {chk:{soort:'dag',d:DAGEN[d],k,terug},tag:'dagen van de week',ask:'Na 7 dagen is het weer dezelfde dag. Hele weken tellen dus niet mee.',big:`Vandaag is het ${DAGEN[d]}. Welke dag ${terug?`was het ${k} dagen geleden`:`is het over ${k} dagen`}?`,cap:['Weekklok','Reken modulo 7.'],
      scene:fa=>klok(7,{merk:[{i:d,t:'vandaag',k:LICHT},...(fa>=2?[{i:g,t:DAGEN[g]}]:[])],midden:'0 = maandag',alt:`Een klok met zeven plekken voor de dagen. Vandaag is plek ${d}${fa>=2?`, de gevraagde dag is plek ${g}`:''}`}),
      steps:[{t:`Bereken ${k} mod 7`,tussen:true,type:'getal',hint:'Haal zoveel mogelijk hele weken weg.',velden:[{l:'dagen over',a:r}],diag:fouten(r,[[Math.floor(k/7),'Dat is het aantal hele weken.']]),tip:`7 · ${Math.floor(k/7)} = ${7*Math.floor(k/7)}.`,uit:`${k} = 7 · ${Math.floor(k/7)} + ${r}. Er ${r===1?'blijft 1 dag':`blijven ${r} dagen`} over.`},
        {t:'Kies de dag',type:'keuze',hint:`Tel ${r} ${r===1?'dag':'dagen'} ${terug?'terug':'verder'} vanaf ${DAGEN[d]}.`,opts:opties(DAGEN[g],[[DAGEN[md(terug?d+r:d-r,7)],'Je telde de verkeerde kant op.'],[DAGEN[d],`Dat klopt alleen als ${k} een veelvoud van 7 is.`],[DAGEN[md(g+1,7)],'Je zit er één dag naast. Tel vandaag zelf niet mee.'],[DAGEN[md(g-1,7)],'Je zit er één dag naast. Tel vandaag zelf niet mee.']].slice(0,4)),uit:`${r} ${r===1?'dag':'dagen'} ${terug?'terug':'verder'} vanaf ${DAGEN[d]}: ${DAGEN[g]}.`}],res:`${DAGEN[d]}, ${k} dagen ${terug?'terug':'verder'}: ${DAGEN[g]}`};
  }
  let k;do k=rnd(26,200);while(k%24===0);const u=rnd(0,23),r=k%24,g=md(terug?u-r:u+r,24);
  return {chk:{soort:'uur',u,k,terug},tag:'uren van de dag',ask:'Na 24 uur is het weer even laat. Geef het hele uur, van 0 tot en met 23.',big:`Het is ${u} uur. Hoe laat ${terug?`was het ${k} uur geleden`:`is het over ${k} uur`}?`,cap:['Klok met 24 uren','Reken modulo 24.'],
    scene:fa=>klok(24,{merk:[{i:u,t:'nu',k:LICHT},...(fa>=2?[{i:g,t:'antwoord'}]:[])]}),
    steps:[{t:`Bereken ${k} mod 24`,tussen:true,type:'getal',hint:'Haal zoveel mogelijk hele dagen weg.',velden:[{l:'uren over',a:r}],diag:fouten(r,[[Math.floor(k/24),'Dat is het aantal hele dagen.'],[k%12,'Reken met 24 uren, niet met 12.']]),tip:`24 · ${Math.floor(k/24)} = ${24*Math.floor(k/24)}.`,uit:`${k} = 24 · ${Math.floor(k/24)} + ${r}.`},
      {t:'Hoe laat is het dan?',type:'getal',hint:terug?`Reken ${u} − ${r}. Kom je onder 0? Tel er 24 bij op.`:`Reken ${u} + ${r}. Kom je op 24 of hoger? Haal er 24 af.`,velden:[{l:'uur',a:g}],diag:fouten(g,[[terug?u-r:u+r,'Dat uur staat niet op de klok. Reken nog modulo 24.'],[md(terug?u+r:u-r,24),'Je rekende de verkeerde kant op.'],[terug?u-k:u+k,'Reken nog modulo 24.']]),tip:'Neem de rest bij delen door 24.',uit:`${u} ${terug?'−':'+'} ${r} = ${mt(terug?u-r:u+r)}, dus ${g} uur.`}],res:`${u} uur, ${k} uur ${terug?'terug':'verder'}: ${g} uur`};
}
function vCongruent(){
  const n=rnd(4,12);let a;do a=rnd(15,80);while(a%n===0||(2*a)%n===0);const r=md(a,n);let k;do k=rnd(-Math.floor(a/n)-4,6);while(k===0||a+k*n===r);const goed=a+k*n;
  const kand=[[-a,'dat is het tegengestelde'],[a+10===goed||10%n===0?NaN:a+10,'hetzelfde laatste cijfer zegt niets over de rest'],[goed+1,'je zit er één naast'],[a*2,'het dubbele heeft een andere rest'],[goed-1,'je zit er één naast']].filter(([w])=>Number.isFinite(w)&&md(w,n)!==r).slice(0,3);
  return {chk:{soort:'congruent',a,n},tag:'congruentie',ask:`Twee getallen zijn congruent modulo n als ze dezelfde rest hebben bij delen door n. Je schrijft a ≡ b (mod n).`,big:`Welk getal is congruent met ${a} modulo ${n}?`,cap:['Congruent','Congruente getallen staan op dezelfde plek van de klok.'],
    scene:fa=>klok(n,{merk:[{i:0,k:LICHT},...(fa>=1?[{i:r,t:String(a)},...(fa>=2?[{i:r,t:mt(goed)}]:[])]:[])],alt:fa>=1?undefined:`Een restenklok met de getallen 0 tot en met ${n-1}`}),
    steps:[{t:`Bereken ${a} mod ${n}`,tussen:true,type:'getal',hint:`Haal zo vaak mogelijk ${n} van ${a} af.`,velden:[{l:'rest',a:r}],diag:fouten(r,[[Math.floor(a/n),'Dat is hoe vaak het past. Je zoekt de rest.']]),tip:`${n} · ${Math.floor(a/n)} = ${n*Math.floor(a/n)}.`,uit:`${a} = ${n} · ${Math.floor(a/n)} + ${r}.`},
      {t:'Kies het congruente getal',type:'keuze',hint:`Het verschil met ${a} moet een veelvoud van ${n} zijn.`,opts:opties(mt(goed),kand.map(([w,f])=>[mt(w),`Let op: ${f}. ${a} − ${hk(w)} = ${mt(a-w)} is geen veelvoud van ${n}.`])),uit:`${a} − ${hk(goed)} = ${mt(a-goed)} = ${n} · ${hk((a-goed)/n)}. Dus ${a} ≡ ${mt(goed)} (mod ${n}).`}],res:`${a} ≡ ${mt(goed)} (mod ${n})`};
}
function vReken(){
  const op=kies(['+','−','·','·']),n=rnd(5,13);let a,b;do{a=rnd(n+2,99);b=rnd(n+2,99);}while(a%n<2||b%n<2||a===b);const x=a%n,y=b%n,ruw=op==='+'?x+y:op==='−'?x-y:x*y,g=md(ruw,n);
  return {chk:{soort:'reken',a,b,op,n},tag:{'+':'optellen','−':'aftrekken','·':'vermenigvuldigen'}[op]+' modulo n',ask:'Je mag eerst de resten nemen en daarna pas rekenen. Dat scheelt veel werk.',big:`Bereken (${a} ${op} ${b}) mod ${n}.`,cap:['Eerst de rest',`De klok heeft ${n} plekken.`],
    scene:fa=>klok(n,{merk:[{i:0,k:LICHT},...(fa>=1?[{i:x,t:String(a),k:'#7795e8'},{i:y,t:String(b),k:'#7795e8'}]:[]),...(fa>=2?[{i:g,t:'uitkomst'}]:[])],alt:fa>=1?undefined:`Een restenklok met de getallen 0 tot en met ${n-1}`}),
    steps:[{t:'Neem eerst de resten',tussen:true,type:'getal',hint:`Deel ${a} en ${b} door ${n}.`,velden:[{l:`${a} mod ${n}`,a:x},{l:`${b} mod ${n}`,a:y}],tip:`Een rest is kleiner dan ${n}.`,uit:`${a} ≡ ${x} en ${b} ≡ ${y} (mod ${n}).`},
      {t:'Reken met de resten',type:'getal',hint:`Bereken ${x} ${op} ${y}. Neem daarna weer de rest bij delen door ${n}.`,velden:[{l:'uitkomst mod '+n,a:g}],diag:fouten(g,[[ruw,ruw<0?`Een rest is nooit negatief. Tel er ${n} bij op.`:`Neem nog de rest bij delen door ${n}.`],[op==='−'?md(-ruw,n):NaN,`Je draaide de aftrekking om. Het is ${x} − ${y}.`],[op==='·'?md(x+y,n):NaN,'Je telde op. Er staat een maalteken.'],[op==='+'?md(x*y,n):NaN,'Je vermenigvuldigde. Er staat een plus.']]),tip:`${x} ${op} ${y} = ${mt(ruw)}.`,uit:`${x} ${op} ${y} = ${mt(ruw)}${ruw===g?'':` ≡ ${g} (mod ${n})`}.`}],res:`(${a} ${op} ${b}) mod ${n} = ${g}`};
}
const SPLITS={5:[4,1],6:[4,2],8:[4,4],9:[4,4,1],10:[4,4,2],12:[4,4,4]};
function vMacht(){
  let a,n,k,q,v;do{n=rnd(7,19);a=rnd(2,9);k=+kies(Object.keys(SPLITS));q=mpow(a,2,n);v=mpow(a,4,n);}while(a>=n||ggd(a,n)>1||q===1||v===1||a*a<=n);
  const d=SPLITS[k],g=mpow(a,k,n),w=d.map(e=>({4:v,2:q,1:a})[e]),namen=d.map(e=>e===1?String(a):a+sup(e));
  return {chk:{soort:'macht',a,k,n},tag:'macht modulo n',ask:'Kwadrateer steeds en neem meteen de rest. Zo blijven de getallen klein.',big:`Bereken ${a}${sup(k)} mod ${n}.`,cap:['Steeds kwadrateren',`De getallen blijven onder ${n}.`],
    scene:fa=>klok(n,{merk:[{i:a,t:String(a),k:LICHT},...(fa>=1?[{i:q,t:a+sup(2),k:'#7795e8'}]:[]),...(fa>=2?[{i:v,t:a+sup(4),k:'#7795e8'}]:[]),...(fa>=3?[{i:g,t:a+sup(k)}]:[])]}),
    steps:[{t:`Bereken ${a}² mod ${n}`,tussen:true,type:'getal',hint:`${a} · ${a} = ${a*a}. Haal er zo vaak mogelijk ${n} van af.`,velden:[{l:`${a}² mod ${n}`,a:q}],diag:fouten(q,[[a*a,`Neem nog de rest bij delen door ${n}.`],[2*a,`${a}² is ${a} keer ${a}.`]]),tip:`Deel ${a*a} door ${n} en kijk naar de rest.`,uit:`${a*a} ≡ ${q} (mod ${n}).`},
      {t:`Bereken ${a}⁴ mod ${n}`,tussen:true,type:'getal',hint:`${a}⁴ = (${a}²)². Kwadrateer dus ${q}.`,velden:[{l:`${a}⁴ mod ${n}`,a:v}],diag:fouten(v,[[q*q,`Neem nog de rest bij delen door ${n}.`],[md(2*q,n),'Kwadrateren is niet hetzelfde als verdubbelen.']]),tip:`Bereken ${q} · ${q} en neem de rest.`,uit:`${q}² = ${q*q} ≡ ${v} (mod ${n}).`},
      {t:`Bereken ${a}${sup(k)} mod ${n}`,type:'getal',hint:`${a}${sup(k)} = ${namen.join(' · ')}. Neem na elke keer de rest.`,velden:[{l:`${a}${sup(k)} mod ${n}`,a:g}],diag:fouten(g,[[md(a*k,n),`Een macht is iets anders dan ${a} · ${k}.`],[mpow(a,k%n,n),`Je mag de exponent niet modulo ${n} nemen.`],[w.reduce((x,y)=>x*y),`Neem nog de rest bij delen door ${n}.`],[md(w.reduce((x,y)=>x+y),n),'Bij machten met hetzelfde grondtal vermenigvuldig je de stukken.']]),tip:`Gebruik ${a}${sup(k)} = ${namen.join(' · ')}.`,uit:`${w.join(' · ')} ≡ ${g} (mod ${n}).`}],res:`${a}${sup(k)} mod ${n} = ${g}`};
}

function paarGgd(eis){let a,b;do{b=rnd(8,70);a=b+rnd(5,Math.min(60,2*b));}while(a>120||euclides(a,b).length<3||euclides(a,b).length>5||!eis(ggd(a,b)));return [a,b];}
function vGgd(){
  const [a,b]=paarGgd(g=>g<=16),E=euclides(a,b),g=ggd(a,b);
  return {chk:{soort:'ggd',a,b},tag:'algoritme van Euclides',ask:'De ggd is de grootste gemeenschappelijke deler: het grootste getal waar je beide door kunt delen. Vervang steeds het grootste getal door de rest.',big:`Bereken de ggd van ${a} en ${b}.`,cap:['Vierkanten passen','Haal steeds zo groot mogelijke vierkanten uit de rechthoek.'],
    scene:fa=>rechthoek(a,b,fa===0?0:fa===1?1:fa===2?2:99,{onderschrift:fa>=3?`ggd = ${g}`:''}),
    steps:[{t:`Deel ${a} door ${b}. Wat is de rest?`,tussen:true,type:'getal',hint:`${a} = … · ${b} + rest`,velden:[{l:'rest',a:E[0][3]}],diag:fouten(E[0][3],[[E[0][2],'Dat is hoe vaak het past. Je zoekt wat er overblijft.']]),tip:`Haal ${b} zo vaak mogelijk van ${a} af.`,uit:`${a} = ${E[0][2]} · ${b} + ${E[0][3]}.`},
      {t:`Deel nu ${b} door ${E[0][3]}. Wat is de rest?`,tussen:true,type:'getal',hint:`${b} = … · ${E[0][3]} + rest`,velden:[{l:'rest',a:E[1][3]}],diag:fouten(E[1][3],[[E[1][2],'Dat is hoe vaak het past. Je zoekt wat er overblijft.']]),tip:`Haal ${E[0][3]} zo vaak mogelijk van ${b} af.`,uit:`${b} = ${E[1][2]} · ${E[0][3]} + ${E[1][3]}.`},
      {t:'Ga door tot de rest 0 is. Wat is de ggd?',type:'getal',hint:'De ggd is de laatste rest die niet 0 is.',velden:[{l:`ggd(${a}, ${b}) =`,a:g}],diag:fouten(g,[[0,'De ggd is de laatste rest vóór de 0.'],[E[0][3],`Ga verder. ${E[0][3]} deelt niet allebei de getallen.`],[E.at(-1)[2],'Dat is de laatste uitkomst. Je zoekt de laatste rest die niet 0 is.'],[a*b/g,'Dat is het kgv. De ggd is een deler en kan niet groter zijn dan het kleinste getal.'],...[2,3,4,5,6,7,8].filter(d=>d<g&&g%d===0).map(d=>[d,`${d} is een gemeenschappelijke deler, maar niet de grootste.`])]),tip:`${E[0][3]>0&&E[1][3]>0?`Ga verder met ${E[0][3]} en ${E[1][3]}.`:''}`,uit:`${E.map(([p,q,d,r])=>`${p} = ${d} · ${q} + ${r}`).join('; ')}. De ggd is ${g}.`}],res:`ggd(${a}, ${b}) = ${g}`};
}
function vKgv(){
  let a,b,g,K;do{a=rnd(6,40);b=rnd(6,40);g=ggd(a,b);K=a*b/g;}while(a>=b||g<2||K>240||b%a===0||K/a>12);const verhaal=Math.random()<.5;
  return {chk:{soort:'kgv',a,b},tag:'kgv via ggd',ask:'Het kgv is het kleinste gemeenschappelijke veelvoud. Er geldt: kgv = a · b / ggd.',big:verhaal?`Bus 1 vertrekt elke ${a} minuten, bus 2 elke ${b} minuten. Nu vertrekken ze samen. Over hoeveel minuten weer?`:`Bereken het kgv van ${a} en ${b}.`,cap:['Gelijk uitkomen',`Stappen van ${a} en stappen van ${b}.`],
    scene:fa=>stroken(a,b,fa>=2),
    steps:[{t:`Bereken de ggd van ${a} en ${b}`,tussen:true,type:'getal',hint:`Gebruik Euclides: ${b} = ${Math.floor(b/a)} · ${a} + ${b%a}, enzovoort.`,velden:[{l:'ggd',a:g}],diag:fouten(g,[[1,'Er is een grotere gemeenschappelijke deler.'],[K,'Dat is het kgv. Je zoekt eerst de ggd.'],...[2,3,4,5].filter(d=>d<g&&g%d===0).map(d=>[d,`${d} deelt beide, maar er is een grotere.`])]),tip:'Deel het grootste door het kleinste en ga verder met de rest.',uit:`ggd(${a}, ${b}) = ${g}.`},
      {t:verhaal?'Over hoeveel minuten?':'Bereken het kgv',type:'getal',hint:`Deel ${a} · ${b} door ${g}. Het makkelijkst: ${a} : ${g} = ${a/g}, en dan keer ${b}.`,velden:[{l:verhaal?'minuten':'kgv',a:K}],diag:fouten(K,[[a*b,'Dat is een gemeenschappelijk veelvoud, maar niet het kleinste. Deel nog door de ggd.'],[g,'Dat is de ggd. Het kgv is een veelvoud van beide getallen.'],[a+b,'Optellen geeft geen gemeenschappelijk veelvoud.']]),tip:'kgv = a · b / ggd.',uit:`${a} · ${b} : ${g} = ${K}.`}],res:`kgv(${a}, ${b}) = ${K}`};
}
function vPriemPaar(){
  const ja=Math.random()<.5,[a,b]=paarGgd(g=>ja?g===1:g>1&&g<14),g=ggd(a,b),E=euclides(a,b);
  return {chk:{soort:'relatief',a,b},tag:'relatief priem',ask:'Twee getallen heten relatief priem als hun ggd 1 is. Ze hebben dan geen gemeenschappelijke deler behalve 1.',big:`Zijn ${a} en ${b} relatief priem?`,cap:['Relatief priem','Kijk hoe groot het laatste vierkant is.'],
    scene:fa=>rechthoek(a,b,fa>=1?99:0,{onderschrift:fa>=1?`ggd = ${g}`:''}),
    steps:[{t:`Bereken de ggd van ${a} en ${b}`,tussen:true,type:'getal',hint:`Begin met ${a} = ${E[0][2]} · ${b} + ${E[0][3]}. Ga verder met ${b} en ${E[0][3]}.`,velden:[{l:'ggd',a:g}],diag:fouten(g,[[0,'De ggd is de laatste rest die niet 0 is.'],[g>1?1:NaN,'Er is een grotere deler die in beide past.']]),tip:'Ga door tot de rest 0 is.',uit:`ggd(${a}, ${b}) = ${g}.`},
      {t:'Relatief priem?',type:'keuze',hint:'Is de ggd 1, dan zijn ze relatief priem.',opts:[{t:'Ja',ok:g===1,f:`Beide zijn deelbaar door ${g}.`},{t:'Nee',ok:g!==1,f:`De ggd is 1.${priem(a)||priem(b)?'':' De getallen hoeven zelf geen priemgetal te zijn.'}`}],uit:g===1?'De ggd is 1, dus ze zijn relatief priem.':`Beide zijn deelbaar door ${g}, dus ze zijn niet relatief priem.`}],res:`${a} en ${b}: ggd ${g}, ${g===1?'wel':'niet'} relatief priem`};
}

function vOplosbaar(){
  const ja=Math.random()<.5;let a,b,g,c;const w=[-8,8,-7,7];
  do{a=rnd(3,15);b=rnd(3,15);g=ggd(a,b);c=rnd(5,60);}while(a===b||g<2||(c%g===0)!==ja||(ja&&roosterPunten(a,b,c,w).length<1)||(!ja&&(c/b>7||c/a>8)));
  return {chk:{soort:'oplosbaar',a,b,c},tag:'wel of geen oplossing',ask:'ax + by is altijd deelbaar door ggd(a, b). Zoek gehele getallen x en y. Negatief en 0 mogen ook.',big:`Heeft ${a}x + ${b}y = ${c} oplossingen met gehele getallen?`,cap:['Gehele punten','Een oplossing is een roosterpunt op de lijn.'],
    scene:fa=>fa<2?rooster(w,{alt:'Een leeg rooster met gehele punten'}):rooster(w,{lijn:[a,b,c],punten:roosterPunten(a,b,c,w).map(p=>({p})),alt:ja?`De lijn ${a}x + ${b}y = ${c} gaat door gehele punten`:`De lijn ${a}x + ${b}y = ${c} mist alle gehele punten`}),
    steps:[{t:`Bereken ggd(${a}, ${b})`,tussen:true,type:'getal',hint:'Zoek het grootste getal dat beide deelt.',velden:[{l:'ggd',a:g}],diag:fouten(g,[[1,'Beide getallen zijn ook deelbaar door iets groters.']]),tip:`Schrijf de delers van ${Math.min(a,b)} op.`,uit:`ggd(${a}, ${b}) = ${g}.`},
      {t:'Is er een oplossing?',type:'keuze',hint:`Is ${c} deelbaar door de ggd?`,opts:[{t:'Ja',ok:ja,f:`${a}x + ${b}y is altijd deelbaar door ${g}, maar ${c} niet.`},{t:'Nee',ok:!ja,f:`${c} is deelbaar door ${g}, en dat is genoeg. x of y mag ook negatief zijn.`}],uit:ja?`${c} = ${g} · ${c/g}, dus er zijn oplossingen. Bijvoorbeeld x = ${mt(roosterPunten(a,b,c,w)[0][0])}, y = ${mt(roosterPunten(a,b,c,w)[0][1])}.`:`${c} is niet deelbaar door ${g}. Er is dus geen oplossing.`}],res:`${a}x + ${b}y = ${c}: ${ja?'wel':'geen'} oplossingen`};
}
// Twee velden x en y die samen moeten kloppen: elk goed paar telt.
function paarVelden(a,b,c,x,y){let vx=null;return [{l:'x =',a:x,check:t=>{const w=getal(t);vx=Number.isInteger(w)&&(c-a*w)%b===0?w:null;return vx!=null;}},{l:'y =',a:y,check:t=>{const w=getal(t);return Number.isInteger(w)&&vx!=null&&a*vx+b*w===c;}}];}
function vUitgebreid(){
  let a,b,g,q1,q2,r;do{g=rnd(1,4);r=g*rnd(2,5);q2=rnd(1,4);b=q2*r+g;q1=rnd(1,3);a=q1*b+r;}while(a>99);const x=-q2,y=1+q1*q2;
  return {chk:{soort:'uitgebreid',a,b},tag:'uitgebreide Euclides',ask:`De ggd van a en b is altijd te schrijven als a · x + b · y. Loop Euclides daarvoor terug. Elk goed paar telt.`,big:`Zoek gehele getallen met ${a}x + ${b}y = ggd(${a}, ${b}).`,cap:['Euclides terug lezen','Schrijf eerst de delingen op. Vul daarna van onder naar boven in.'],
    scene:fa=>fa<3?rechthoek(a,b,fa):bord([`${a} = ${q1} · ${b} + ${r}`,`${b} = ${q2} · ${r} + ${g}`,[`${g} = ${b} − ${q2} · ${r}`,LICHT],[`${g} = ${b} − ${q2} · (${a} − ${q1} · ${b})`,LICHT],[`${g} = ${a} · (${mt(x)}) + ${b} · ${y}`,ORANJE]]),
    steps:[{t:`Deel ${a} door ${b}`,tussen:true,type:'getal',hint:`${a} = … · ${b} + rest`,velden:[{l:'uitkomst',a:q1},{l:'rest',a:r}],diagFn:w=>w[0]===r&&w[1]===q1?'Je hebt de uitkomst en de rest omgewisseld.':'',tip:`De rest is kleiner dan ${b}.`,uit:`${a} = ${q1} · ${b} + ${r}, dus ${r} = ${a} − ${q1} · ${b}.`},
      {t:`Deel ${b} door ${r}`,tussen:true,type:'getal',hint:`${b} = … · ${r} + rest`,velden:[{l:'uitkomst',a:q2},{l:'rest (dit is de ggd)',a:g}],diagFn:w=>w[0]===g&&w[1]===q2?'Je hebt de uitkomst en de rest omgewisseld.':'',tip:`De rest is kleiner dan ${r}.`,uit:`${b} = ${q2} · ${r} + ${g}, dus ${g} = ${b} − ${q2} · ${r}. En ${g} deelt ${r}, dus ${g} is de ggd.`},
      {t:`Zoek x en y met ${a}x + ${b}y = ggd`,type:'getal',hint:`${g} = ${b} − ${q2} · ${r}. Vul in: ${r} = ${a} − ${q1} · ${b}. Tel daarna hoeveel keer ${a} en hoeveel keer ${b} je hebt.`,velden:paarVelden(a,b,g,x,y),
        diagFn:w=>w.some(v=>v==null||!Number.isInteger(v))?'Vul gehele getallen in.':a*w[1]+b*w[0]===g?'Je hebt x en y omgewisseld.':`${a} · ${hk(w[0])} + ${b} · ${hk(w[1])} = ${mt(a*w[0]+b*w[1])}. Er moet de ggd uitkomen.`,tip:'Controleer door in te vullen.',uit:`${g} = ${b} − ${q2} · (${a} − ${q1} · ${b}) = ${a} · (${mt(x)}) + ${b} · ${y}. Dus x = ${mt(x)} en y = ${y} is goed.`}],res:`${a} · (${mt(x)}) + ${b} · ${y} = ${g}`};
}
function vAlle(){
  let a1,b1,g,x0,y0,c;do{a1=rnd(1,6);b1=rnd(1,6);g=rnd(1,4);x0=rnd(-4,5);y0=rnd(-4,5);c=g*(a1*x0+b1*y0);}while(a1===b1||ggd(a1,b1)>1||a1*g<2||b1*g<2||c===0||x0===0||y0===0);const a=a1*g,b=b1*g,w=[x0-b1-1,x0+b1+1,y0-a1-1,y0+a1+1];let s0=null;
  const velden=[{l:`x = ${mt(x0)} + … · t`,a:b1,check:t=>{const v=getal(t);s0=Math.abs(v)===b1?Math.sign(v):null;return s0!=null;}},{l:`y = ${mt(y0)} − … · t`,a:a1,check:t=>s0!=null&&getal(t)===s0*a1}];
  return {chk:{soort:'alle',a,b,c,x0,y0},tag:'alle oplossingen',ask:'Ken je één oplossing, dan ken je ze allemaal. Maak x groter en y kleiner, zodat ax + by gelijk blijft.',big:`${a}x + ${b}y = ${mt(c)} heeft de oplossing x = ${mt(x0)}, y = ${mt(y0)}. Geef alle oplossingen.`,cap:['Van punt naar punt','t is een geheel getal. Elke t geeft een oplossing.'],
    scene:fa=>fa<2?rooster(w,{punten:[{p:[x0,y0],t:`(${mt(x0)}, ${mt(y0)})`}]}):rooster(w,{lijn:[a,b,c],punten:roosterPunten(a,b,c,w).map(p=>({p})),stap:[[x0,y0],[x0+b1,y0-a1]]}),
    steps:[{t:`Bereken ggd(${a}, ${b})`,tussen:true,type:'getal',hint:'Door welk getal kun je beide delen?',velden:[{l:'ggd',a:g}],diag:fouten(g,[[1,'Beide getallen zijn ook deelbaar door iets groters.']]),tip:'Zoek het grootste getal dat beide deelt.',uit:`De ggd is ${g}.`},
      {t:'Vul de stappen in',type:'getal',hint:`x gaat met ${b} : ggd omhoog, y met ${a} : ggd omlaag.`,velden,diagFn:w=>g>1&&Math.abs(w[0])===b&&Math.abs(w[1])===a?`Dat geeft wel oplossingen, maar je slaat er een paar over. Deel nog door de ggd, ${g}.`:Math.abs(w[0])===a1&&Math.abs(w[1])===b1?'Omgekeerd: bij x hoort het getal dat voor y staat.':'',tip:`Controleer: ${a} · (stap van x) moet gelijk zijn aan ${b} · (stap van y).`,uit:`x = ${mt(x0)} + ${b1}t en y = ${mt(y0)} − ${a1}t. Controle: ${a} · ${b1} = ${b} · ${a1}.`}],res:`x = ${mt(x0)} + ${b1}t, y = ${mt(y0)} − ${a1}t`};
}
function vKaartjes(){
  let a,b,c,opl;do{a=rnd(3,9);b=rnd(3,11);c=rnd(20,75);opl=ggd(a,b)>1?[]:roosterPunten(a,b,c,[0,Math.floor(c/a),0,Math.floor(c/b)]);}while(a===b||c/a>16||opl.length<1||opl.length>5);
  const w=[0,Math.max(5,Math.floor(c/a)+1),0,Math.max(5,Math.floor(c/b)+1)],x=opl[0][0];
  return {chk:{soort:'kaartjes',a,b,c},tag:'alleen 0 en hoger',ask:`Je koopt x kaartjes van € ${a} en y kaartjes van € ${b}. Hier mogen x en y niet negatief zijn.`,big:`Op hoeveel manieren betaal je precies € ${c}?`,cap:[`${a}x + ${b}y = ${c}`,'Alleen roosterpunten met x en y vanaf 0 tellen mee.'],
    scene:fa=>fa<2?rooster(w,{alt:'Een leeg rooster met gehele punten vanaf 0'}):rooster(w,{lijn:[a,b,c],punten:opl.map((p,i)=>({p,t:opl.length<5?`(${p.join(', ')})`:''}))}),
    steps:[{t:`Wat is het kleinste aantal kaartjes van € ${a}?`,tussen:true,type:'getal',hint:`Probeer x = 0, 1, 2, … Wat er overblijft moet deelbaar zijn door ${b}.`,velden:[{l:'kleinste x',a:x}],diagFn:w=>w[0]>x&&(c-a*w[0])%b===0&&c>=a*w[0]?'Dat kan, maar er is een kleinere x.':Number.isInteger(w[0])&&w[0]>=0&&c>=a*w[0]?`Dan blijft er € ${c-a*w[0]} over. Dat is niet deelbaar door ${b}.`:'',tip:`Bereken ${c} − ${a}x en kijk of je dat door ${b} kunt delen.`,uit:`${c} − ${a} · ${x} = ${c-a*x} = ${b} · ${opl[0][1]}.`},
      {t:'Hoeveel manieren zijn er?',type:'getal',hint:`Daarna gaat x steeds ${b} omhoog en y steeds ${a} omlaag. Stop als y negatief wordt.`,velden:[{l:'aantal manieren',a:opl.length}],diag:fouten(opl.length,[[opl.length+1,'Je telt er één te veel. x en y mogen niet negatief zijn.'],[opl.length-1,'Je mist er één. Tel de eerste oplossing ook mee.']]),tip:'Schrijf alle paren onder elkaar.',uit:`${opl.map(p=>`(${p.join(', ')})`).join(', ')}: ${opl.length} ${opl.length===1?'manier':'manieren'}.`}],res:`${a}x + ${b}y = ${c}: ${opl.length} ${opl.length===1?'manier':'manieren'}`};
}

function vInverse(){
  let n,a;do{n=rnd(5,26);a=rnd(2,n-2);}while(ggd(a,n)>1||inv(a,n)===a&&Math.random()<.8);const x=inv(a,n);
  return {chk:{soort:'inverse',a,n},tag:'inverse',ask:`De inverse van a modulo n is het getal x met a · x ≡ 1 (mod n). Kies x van 1 tot en met n − 1.`,big:`Bereken de inverse van ${a} modulo ${n}.`,cap:[`Sprongen van ${a}`,`Hoeveel sprongen van ${a} zijn er nodig om op 1 te komen?`],
    scene:fa=>fa<2?klok(n,{merk:[{i:0,k:LICHT},{i:1,t:'doel',k:ROZE}],pad:[0,a],alt:`Een restenklok met ${n} plekken. De eerste sprong gaat van 0 naar ${a}. Het doel is plek 1`}):klok(n,{merk:[{i:0,k:LICHT},{i:1,t:`na ${x}`}],pad:veelvouden(a,n,x),dik:n>16?2.4:3}),
    steps:[{t:`Bereken ggd(${a}, ${n})`,tussen:true,type:'getal',hint:'Alleen als de ggd 1 is, bestaat er een inverse.',velden:[{l:'ggd',a:1}],tip:`Zoek een getal dat ${a} en ${n} allebei deelt. Is er geen groter dan 1?`,uit:'De ggd is 1, dus er is precies één inverse.'},
      {t:'Zoek de inverse',type:'getal',hint:`Welk veelvoud van ${a} is 1 meer dan een veelvoud van ${n}? Of loop Euclides terug.`,velden:[{l:'x =',a:x}],diagFn:w=>Number.isInteger(w[0])&&md(a*w[0],n)===1?`Dat klopt modulo ${n}, maar geef het getal van 1 tot en met ${n-1}.`:w[0]===n-a?`Dat is het tegengestelde: ${a} + ${n-a} ≡ 0. Je zoekt keer, niet plus.`:md(a*w[0],n)===n-1&&Number.isInteger(w[0])?`${a} · ${hk(w[0])} ≡ −1. Je bent er bijna: neem ${n} − ${hk(w[0])}.`:Number.isInteger(w[0])?`${a} · ${hk(w[0])} = ${mt(a*w[0])} ≡ ${md(a*w[0],n)} (mod ${n}). Er moet 1 uitkomen.`:'Zoek een geheel getal.',tip:'Reken na.',uit:`${a} · ${x} = ${a*x} = ${n} · ${(a*x-1)/n} + 1. Dus ${x} is de inverse.`}],res:`${a} · ${x} ≡ 1 (mod ${n})`};
}
function vHeeftInverse(){
  let n,ok,nee;do{n=kies([8,9,10,12,14,15,16,18,20,21,24]);const r=Array.from({length:n-3},(_,i)=>i+2);ok=kies(r.filter(a=>ggd(a,n)===1));nee=hussel(r.filter(a=>ggd(a,n)>1)).slice(0,3);}while(nee.length<3||ok==null);
  return {chk:{soort:'heeftInverse',n},tag:'bestaat de inverse?',ask:`Een getal heeft alleen een inverse modulo n als het relatief priem is met n: de ggd is 1.`,big:`Welk getal heeft een inverse modulo ${n}?`,cap:['Wel of geen inverse',`Sprongen op een klok met ${n} plekken.`],
    scene:fa=>fa<1?klok(n,{merk:[{i:0,k:LICHT}],alt:`Een restenklok met ${n} plekken`}):klok(n,{merk:[{i:0,k:LICHT},{i:1,t:`na ${inv(ok,n)}`}],pad:veelvouden(ok,n,inv(ok,n)),dik:2.6}),
    steps:[{t:'Kies het getal',type:'keuze',hint:`Zoek het getal dat geen deler (behalve 1) met ${n} deelt.`,opts:opties(String(ok),nee.map(a=>[String(a),`ggd(${a}, ${n}) = ${ggd(a,n)}. De veelvouden van ${a} komen dan nooit op 1.`])),uit:`ggd(${ok}, ${n}) = 1 en ${ok} · ${inv(ok,n)} = ${ok*inv(ok,n)} ≡ 1 (mod ${n}).`}],res:`${ok} heeft een inverse modulo ${n}`};
}
function vCongruentie(){
  let n,a,b;do{n=rnd(5,19);a=rnd(2,n-1);b=rnd(2,n-1);}while(ggd(a,n)>1||inv(a,n)===1||b%a===0);const i=inv(a,n),x=md(i*b,n);
  return {chk:{soort:'congruentie',a,b,n},tag:'lineaire congruentie',ask:'Delen kan niet zomaar bij modulorekenen. Vermenigvuldig beide kanten met de inverse.',big:`Los op: ${a}x ≡ ${b} (mod ${n}). Geef de kleinste x vanaf 0.`,cap:[`Sprongen van ${a}`,`Na hoeveel sprongen van ${a} sta je op ${b}?`],
    scene:fa=>fa<2?klok(n,{merk:[{i:0,k:LICHT},{i:b,t:'doel',k:ROZE}],pad:[0,a]}):klok(n,{merk:[{i:0,k:LICHT},{i:b,t:`na ${x}`}],pad:veelvouden(a,n,x),dik:2.8}),
    steps:[{t:`Zoek de inverse van ${a} modulo ${n}`,tussen:true,type:'getal',hint:`${a} · … moet 1 meer zijn dan een veelvoud van ${n}.`,velden:[{l:'inverse',a:i}],diagFn:w=>w[0]===n-a?'Dat is het tegengestelde. Je zoekt een getal met product 1.':Number.isInteger(w[0])?`${a} · ${hk(w[0])} ≡ ${md(a*w[0],n)} (mod ${n}). Er moet 1 uitkomen.`:'',tip:`Probeer de tafel van ${a}.`,uit:`${a} · ${i} = ${a*i} ≡ 1 (mod ${n}).`},
      {t:'Bereken x',type:'getal',hint:`x ≡ ${i} · ${b} (mod ${n}).`,velden:[{l:'x =',a:x}],diagFn:w=>w[0]===i*b?`Neem nog de rest bij delen door ${n}.`:w[0]===md(b-a,n)?`Je trok ${a} af. Tussen ${a} en x staat keer.`:Number.isInteger(w[0])&&md(a*w[0]-b,n)===0?'Dat klopt, maar er is een kleinere x vanaf 0.':Number.isInteger(w[0])?`${a} · ${hk(w[0])} ≡ ${md(a*w[0],n)} (mod ${n}), niet ${b}.`:'Zoek een geheel getal.',tip:'Vermenigvuldig b met de inverse en neem de rest.',uit:`${i} · ${b} = ${i*b}${i*b===x?'':` ≡ ${x}`} (mod ${n}). Controle: ${a} · ${x} = ${a*x} ≡ ${b}.`}],res:`${a}x ≡ ${b} (mod ${n}): x = ${x}`};
}
function vAantal(){
  let g,n1,a1,n,a,b,wel;do{g=rnd(2,6);n1=rnd(2,8);a1=rnd(1,n1-1);n=g*n1;a=g*a1;wel=Math.random()<.65;b=wel?g*rnd(1,n1-1):rnd(1,n-1);}while(n>24||a<2||ggd(a1,n1)>1||(b%g===0)!==wel||(wel&&a===b));
  let x=0;while(wel&&md(a*x-b,n))x++;const alle=wel?Array.from({length:g},(_,i)=>x+i*n1):[];
  return {chk:{soort:'aantal',a,b,n},tag:'hoeveel oplossingen?',ask:'Is ggd(a, n) groter dan 1? Dan is ax ≡ b (mod n) alleen oplosbaar als de ggd ook b deelt. Er zijn dan evenveel oplossingen als de ggd.',big:`${a}x ≡ ${b} (mod ${n}). Hoeveel oplossingen zijn er van 0 tot en met ${n-1}?`,cap:[`Sprongen van ${a}`,`De klok heeft ${n} plekken.`],
    scene:fa=>fa<2?klok(n,{merk:[{i:0,k:LICHT},{i:b,t:'doel',k:ROZE}]}):klok(n,{merk:[{i:0,k:LICHT},{i:b,k:wel?ORANJE:ROZE,t:wel?'bereikt':'nooit'}],pad:veelvouden(a,n,n1)}),
    steps:[{t:`Bereken ggd(${a}, ${n})`,tussen:true,type:'getal',hint:'Zoek het grootste getal dat beide deelt.',velden:[{l:'ggd',a:g}],diag:fouten(g,[[1,'Beide zijn ook deelbaar door iets groters.']]),tip:'Gebruik Euclides.',uit:`De ggd is ${g}.`},
      {t:'Hoeveel oplossingen?',type:'getal',hint:`Is ${b} deelbaar door de ggd? Zo nee: 0 oplossingen. Zo ja: evenveel als de ggd.`,velden:[{l:'aantal',a:wel?g:0}],diag:fouten(wel?g:0,[[1,wel?`Je hebt er één. Tel er steeds ${n1} bij op: je vindt er meer.`:`${a}x is modulo ${n} altijd deelbaar door ${g}, maar ${b} niet.`],[0,`${b} is deelbaar door ${g}. Er zijn dus wel oplossingen.`],[g,`${b} is niet deelbaar door ${g}.`],[wel?n1:NaN,'Dat is de afstand tussen twee oplossingen.']]),tip:'Vergelijk b met de ggd.',uit:wel?`${b} is deelbaar door ${g}, dus er zijn ${g} oplossingen: ${alle.join(', ')}.`:`${b} is niet deelbaar door ${g}, dus er is geen oplossing.`}],res:`${a}x ≡ ${b} (mod ${n}): ${wel?g:0} oplossingen`};
}

const los=(a,m,b,n)=>{for(let x=0;x<m*n;x++)if(x%m===a&&x%n===b)return x;return null;};
function vChinees(){
  const verhaal=Math.random()<.4;let m,n,a,b,x;do{m=rnd(3,7);n=rnd(4,11);a=rnd(0,m-1);b=rnd(0,n-1);}while(m>=n||ggd(m,n)>1||m*n>70||(x=los(a,m,b,n))<=n||(verhaal&&(!a||!b)));const k=(x-b)/n;
  return {chk:{soort:'chinees',mod:[[a,m],[b,n]]},tag:'twee congruenties',ask:'Als m en n relatief priem zijn, is er precies één oplossing van 0 tot en met m · n − 1.',big:verhaal?`Een klas in rijen van ${m}: ${a} over. In rijen van ${n}: ${b} over. Wat is het kleinste aantal leerlingen?`:`x ≡ ${a} (mod ${m}) en x ≡ ${b} (mod ${n}). Wat is de kleinste x vanaf 0?`,cap:['Twee resten tegelijk',`Elk vakje hoort bij één getal van 0 tot en met ${m*n-1}.`],
    scene:fa=>resttabel(m,n,{rij:a,kol:b,tot:fa>=2?m*n:0}),
    steps:[{t:`Schrijf x = ${b} + ${n}k. Wat is de kleinste k?`,tussen:true,type:'getal',hint:`Probeer k = 0, 1, 2, … Stop als ${b} + ${n}k rest ${a} heeft bij delen door ${m}.`,velden:[{l:'k =',a:k}],diagFn:w=>Number.isInteger(w[0])&&w[0]>=0?((b+n*w[0])%m===a?'Dat kan, maar er is een kleinere k.':`${b} + ${n} · ${w[0]} = ${b+n*w[0]} heeft rest ${(b+n*w[0])%m} bij delen door ${m}. Dat moet ${a} zijn.`):'',tip:`De getallen zijn ${b}, ${b+n}, ${b+2*n}, …`,uit:`${b} + ${n} · ${k} = ${x}, en ${x} heeft rest ${a} bij delen door ${m}.`},
      {t:verhaal?'Hoeveel leerlingen?':'Wat is x?',type:'getal',hint:`Maak de rij ${b}, ${b+n}, ${b+2*n}, … Zoek het eerste getal met rest ${a} bij delen door ${m}.`,velden:[{l:verhaal?'leerlingen':'x =',a:x}],diagFn:w=>{const v=w[0];if(!Number.isInteger(v)||v<0)return 'Zoek een geheel getal vanaf 0.';const p=v%m===a,q=v%n===b;return p&&q?`Dat getal klopt, maar er is een kleinere. Haal er ${m*n} af.`:p?`Rest ${a} bij ${m} klopt. Maar ${v} heeft rest ${v%n} bij delen door ${n}.`:q?`Rest ${b} bij ${n} klopt. Maar ${v} heeft rest ${v%m} bij delen door ${m}.`:`${v} heeft rest ${v%m} bij ${m} en rest ${v%n} bij ${n}.`;},tip:'Controleer beide resten.',uit:`${x} = ${m} · ${(x-a)/m} + ${a} en ${x} = ${n} · ${k} + ${b}. Het volgende getal is ${x+m*n}.`}],res:`rest ${a} bij ${m}, rest ${b} bij ${n}: ${x}`};
}
function vVolgende(){
  let m,n,x;do{m=rnd(3,9);n=rnd(4,12);x=rnd(3,m*n-1);}while(m>=n||ggd(m,n)>1||x<n);const N=m*n;
  return {chk:{soort:'volgende',m,n,x},tag:'alle oplossingen',ask:'Twee getallen met dezelfde resten verschillen een veelvoud van m en ook een veelvoud van n.',big:`x = ${x} geeft de goede rest bij ${m} én bij ${n}. Wat is het eerstvolgende grotere getal met dezelfde twee resten?`,cap:['Het patroon herhaalt',`${m} en ${n} zijn relatief priem.`],
    scene:fa=>m*n<=77?resttabel(m,n,{rij:x%m,kol:x%n,los:fa>=2?`${x+N}`:x}):bord([`${x} → rest ${x%m} bij ${m}`,`${x} → rest ${x%n} bij ${n}`,...(fa>=2?[[`${x+N} → ook rest ${x%m} en rest ${x%n}`,ORANJE]]:[])]),
    steps:[{t:'Na hoeveel getallen herhaalt het patroon?',tussen:true,type:'getal',hint:`Zoek het kleinste getal dat een veelvoud is van ${m} en van ${n}.`,velden:[{l:'afstand',a:N}],diag:fouten(N,[[m+n,'Vermenigvuldig in plaats van optellen.'],[n,`Dan klopt de rest bij ${n} nog, maar niet die bij ${m}.`],[m,`Dan klopt de rest bij ${m} nog, maar niet die bij ${n}.`]]),tip:'Het is het kgv.',uit:`kgv(${m}, ${n}) = ${m} · ${n} = ${N}.`},
      {t:'Wat is het volgende getal?',type:'getal',hint:`Tel het kgv bij ${x} op.`,velden:[{l:'getal',a:x+N}],diag:fouten(x+N,[[x+n,`Dan klopt de rest bij ${m} niet meer.`],[x+m,`Dan klopt de rest bij ${n} niet meer.`],[N,`Dat is de afstand. Tel hem nog bij ${x} op.`],[2*x,'Verdubbelen verandert de resten.']]),tip:'Tel het kgv erbij op.',uit:`${x} + ${N} = ${x+N}.`}],res:`na ${x} komt ${x+N}`};
}
function vKanHet(){
  let m,n,a,b,g;const wel=Math.random()<.5;do{m=rnd(4,12);n=rnd(4,15);g=ggd(m,n);a=rnd(0,m-1);b=rnd(0,n-1);}while(m>=n||g<2||n%m===0||(md(a-b,g)===0)!==wel||a===b);const K=m*n/g;let x=null;for(let i=0;i<K;i++)if(i%m===a&&i%n===b){x=i;break;}
  return {chk:{soort:'kanHet',a,m,b,n},tag:'wel of geen oplossing',ask:`Zijn m en n niet relatief priem? Dan moeten de twee resten bij elkaar passen: a en b moeten congruent zijn modulo ggd(m, n).`,big:`x ≡ ${a} (mod ${m}) en x ≡ ${b} (mod ${n}). Is er een oplossing?`,cap:['Passen de resten bij elkaar?',`${m} en ${n} hebben een gemeenschappelijke deler.`],
    scene:fa=>fa<2?bord([`x ≡ ${a} (mod ${m})`,`x ≡ ${b} (mod ${n})`]):bord([`x ≡ ${a} (mod ${m}) → rest ${a%g} bij ${g}`,`x ≡ ${b} (mod ${n}) → rest ${b%g} bij ${g}`,[wel?`past: bijvoorbeeld x = ${x}`:'past niet: geen oplossing',ORANJE]]),
    steps:[{t:`Bereken ggd(${m}, ${n})`,tussen:true,type:'getal',hint:'Zoek het grootste getal dat beide deelt.',velden:[{l:'ggd',a:g}],diag:fouten(g,[[1,'Beide zijn ook deelbaar door iets groters.']]),tip:'Zoek een gemeenschappelijke deler.',uit:`De ggd is ${g}.`},
      {t:'Is er een oplossing?',type:'keuze',hint:`Vergelijk ${a} mod ggd met ${b} mod ggd.`,opts:[{t:'Ja',ok:wel,f:`Modulo ${g} moet x dan rest ${a%g} én rest ${b%g} hebben. Dat kan niet.`},{t:'Nee',ok:!wel,f:`${a} en ${b} hebben allebei rest ${a%g} bij delen door ${g}. Ze spreken elkaar niet tegen.`}],uit:wel?`Beide geven rest ${a%g} modulo ${g}. Bijvoorbeeld x = ${x}.`:`Modulo ${g} geeft de een rest ${a%g} en de ander rest ${b%g}. Dat spreekt elkaar tegen.`}],res:`rest ${a} bij ${m} en rest ${b} bij ${n}: ${wel?'kan':'kan niet'}`};
}
function vDrie(){
  const [p,q,r]=kies([[3,5,7],[2,3,5],[2,3,7],[3,4,5],[2,5,7],[3,4,7],[2,5,9]]);let x,y;do{x=rnd(p*q,p*q*r-1);y=x%(p*q);}while(!(x%q)||!(x%r)||y===x%q);
  const pq=p*q;return {chk:{soort:'chinees',mod:[[x%p,p],[x%q,q],[x%r,r]]},tag:'drie congruenties',ask:'Los eerst twee congruenties op. Voeg daarna de derde toe.',big:`x ≡ ${x%p} (mod ${p}), x ≡ ${x%q} (mod ${q}) en x ≡ ${x%r} (mod ${r}). Wat is de kleinste x vanaf 0?`,cap:['Eerst twee, dan drie','Maak van twee congruenties er één.'],
    scene:fa=>bord([`x ≡ ${x%p} (mod ${p})`,`x ≡ ${x%q} (mod ${q})`,...(fa>=1?[[`samen: x ≡ ${y} (mod ${pq})`,LICHT]]:[]),`x ≡ ${x%r} (mod ${r})`,...(fa>=2?[[`alles: x ≡ ${x} (mod ${pq*r})`,ORANJE]]:[])]),
    steps:[{t:`Neem eerst ${p} en ${q}. Wat is de kleinste x daarvoor?`,tussen:true,type:'getal',hint:`Zoek van 0 tot en met ${pq-1}: rest ${x%p} bij ${p} en rest ${x%q} bij ${q}.`,velden:[{l:'x =',a:y}],diagFn:w=>Number.isInteger(w[0])&&w[0]>=0?(w[0]%p===x%p&&w[0]%q===x%q?'Dat klopt, maar er is een kleinere.':`${w[0]} heeft rest ${w[0]%p} bij ${p} en rest ${w[0]%q} bij ${q}.`):'',tip:'Controleer beide resten.',uit:`x ≡ ${y} (mod ${pq}).`},
      {t:'Voeg de derde toe',type:'getal',hint:`Kijk naar ${y}, ${y+pq}, ${y+2*pq}, … Welk getal heeft rest ${x%r} bij delen door ${r}?`,velden:[{l:'x =',a:x}],diagFn:w=>{const v=w[0];if(!Number.isInteger(v)||v<0)return 'Zoek een geheel getal vanaf 0.';const mis=[p,q,r].filter(z=>v%z!==x%z);return mis.length?`De rest bij ${mis[0]} klopt niet: ${v} heeft daar rest ${v%mis[0]}.`:`Dat klopt, maar er is een kleinere. Haal er ${pq*r} af.`;},tip:'Controleer alle drie de resten.',uit:`${x} = ${y}${x>y?` + ${(x-y)/pq} · ${pq}`:''}. De resten zijn ${x%p}, ${x%q} en ${x%r}.`}],res:`resten ${x%p}, ${x%q}, ${x%r} bij ${p}, ${q}, ${r}: ${x}`};
}

const machten=(a,n,k)=>Array.from({length:k+1},(_,i)=>mpow(a,i,n));
function vFermat(){
  let p,a,s,q;do{p=kies([5,7,11,13,17,19,23]);a=rnd(2,Math.min(12,p-1));s=rnd(0,4);q=rnd(3,12);}while(a===p-1||s>=p-1);const k=(p-1)*q+s,g=mpow(a,s,p);
  return {chk:{soort:'groteMacht',a,k,n:p},tag:'kleine stelling van Fermat',ask:`Is p een priemgetal en a geen veelvoud van p? Dan is a${'ᵖ⁻¹'} ≡ 1 (mod p).`,big:`Bereken ${a}${sup(k)} mod ${p}.`,cap:['Rondjes van p − 1',`${p} is een priemgetal.`],
    scene:fa=>fa<2?klok(p,{merk:[{i:1,k:LICHT},{i:a,t:String(a),k:'#7795e8'}],midden:fa===1?`${a}${sup(p-1)} ≡ 1`:''}):klok(p,{merk:[{i:1,k:LICHT,t:s?'start':''},{i:g,t:`${a}${sup(k)}`}],pad:machten(a,p,s),alt:`Een restenklok met ${p} plekken. ${a}${sup(k)} staat op ${g}`}),
    steps:[{t:`Bereken ${k} mod ${p-1}`,tussen:true,type:'getal',hint:`${a}${sup(p-1)} ≡ 1. Hele groepjes van ${p-1} in de exponent mogen dus weg.`,velden:[{l:'nieuwe exponent',a:s}],diag:fouten(s,[[k%p,`Neem de exponent modulo ${p} − 1 = ${p-1}, niet modulo ${p}.`],[q,`Dat is hoe vaak ${p-1} past. Je zoekt de rest.`]]),tip:`${p-1} · ${q} = ${(p-1)*q}.`,uit:`${k} = ${p-1} · ${q} + ${s}, dus ${a}${sup(k)} ≡ ${a}${sup(s)} (mod ${p}).`},
      {t:'Bereken de macht',type:'getal',hint:`Deel de exponent door ${p-1} en houd de rest. Bereken dan die kleine macht modulo ${p}.`,velden:[{l:`${a}${sup(k)} mod ${p}`,a:g}],diag:fouten(g,[[a**s,`Neem nog de rest bij delen door ${p}.`],[mpow(a,k%p,p),`Neem de exponent modulo ${p-1}, niet modulo ${p}.`],[0,s?'Een macht van a is hier nooit 0.':`${a}⁰ = 1, niet 0.`],[md(a*s,p),`${a}${sup(s)} is geen ${a} · ${s}.`]]),tip:`${a}${sup(p-1)} ≡ 1 (mod ${p}).`,uit:`${a}${sup(s)} = ${a**s}${a**s===g?'':` ≡ ${g}`} (mod ${p}).`}],res:`${a}${sup(k)} mod ${p} = ${g}`};
}
const PRIEMEN=[2,3,5,7,11,13,17,19,23,29,31];
function vPhi(){
  const soort=kies(['pq','pq','macht','mix','priem']),n=kies({pq:[10,14,15,21,22,26,33,34,35],macht:[8,9,16,25,27,32],mix:[12,18,20,24,28,30,36],priem:[11,13,17,19,23,29]}[soort]),f=phi(n),P=PRIEMEN.filter(p=>n%p===0),
    som=`${n}${P.map(p=>` · (1 − 1/${p})`).join('')}`,uitleg=soort==='priem'?`${n} is een priemgetal. Alle getallen van 1 tot en met ${n-1} zijn relatief priem met ${n}`:soort==='pq'?`${n} = ${P[0]} · ${P[1]}, dus φ = ${P[0]-1} · ${P[1]-1}`:som;
  return {chk:{soort:'phi',n},tag:'phi van n',ask:'φ(n), zeg fie van n, telt hoeveel getallen van 1 tot en met n relatief priem zijn met n.',big:`Bereken φ(${n}).`,cap:['Tellen zonder deler',`Welke getallen hebben geen deler gemeen met ${n}?`],
    scene:fa=>fa<2?klok(n,{merk:[],groot:true,alt:`Een restenklok met ${n} plekken`}):klok(n,{merk:Array.from({length:n},(_,i)=>i).filter(i=>ggd(i,n)===1).map(i=>({i})),midden:`φ(${n}) = ${f}`,groot:true}),
    steps:[{t:`Hoeveel verschillende priemgetallen delen ${n}?`,tussen:true,type:'getal',hint:`Ontbind ${n} in priemfactoren. Tel elk priemgetal één keer.`,velden:[{l:'aantal',a:P.length}],diagFn:()=>`Probeer 2, 3, 5, 7, … Ook ${n} zelf kan een priemgetal zijn.`,tip:'Tel elk priemgetal één keer.',uit:`${P.length===1?'Dat is er één':`Dat zijn er ${P.length}`}: ${P.join(' en ').replace(/ en (?=.* en )/g,', ')}.`},
      {t:`Bereken φ(${n})`,type:'getal',hint:soort==='priem'?'Bij een priemgetal p is φ(p) = p − 1.':soort==='pq'?'Bij twee verschillende priemgetallen is φ(p · q) = (p − 1) · (q − 1).':'Streep de veelvouden van elk priemgetal weg. Of reken n · (1 − 1/p) voor elk priemgetal p.',velden:[{l:`φ(${n}) =`,a:f}],diag:fouten(f,[[n-1,'n − 1 geldt alleen als n een priemgetal is.'],[n-f,'Dat zijn de getallen die wel een deler gemeen hebben.'],[P.length===2?P[0]*P[1]===n?(P[0]-1)+(P[1]-1):(P[0]-1)*(P[1]-1):NaN,P[0]*P[1]===n?'Vermenigvuldig p − 1 en q − 1. Niet optellen.':`Dat is φ(${P[0]*(P[1]||1)}). ${n} heeft ook een dubbele priemfactor.`],[n,`${n} zelf telt niet mee.`],[f+1,'Je telt er één te veel.'],[f-1,'Je mist er één. Tel de 1 ook mee.']]),tip:`Tel de getallen onder ${n} die geen deler met ${n} delen.`,uit:`${uitleg}${soort==='priem'?`: φ(${n}) = ${f}`:` = ${f}`}.`}],res:`φ(${n}) = ${f}`};
}
function vEuler(){
  const cijfer=Math.random()<.4;let n,a,f,s,q;do{n=cijfer?10:kies([8,9,12,14,15,16,18,20,21]);a=cijfer?kies([3,7,13,17,23]):rnd(2,Math.min(13,n-2));f=phi(n);s=rnd(0,Math.min(3,f-1));q=rnd(5,40);}while(ggd(a,n)>1||a%n===1);const k=f*q+s,g=mpow(a,s,n);
  return {chk:{soort:'groteMacht',a,k,n},tag:cijfer?'laatste cijfer':'stelling van Euler',ask:cijfer?'Het laatste cijfer van een getal is de rest bij delen door 10. Als ggd(a, n) = 1, dan is a tot de macht φ(n) ≡ 1 (mod n).':'Als ggd(a, n) = 1, dan is a tot de macht φ(n) ≡ 1 (mod n). Dat is de stelling van Euler.',big:cijfer?`Wat is het laatste cijfer van ${a}${sup(k)}?`:`Bereken ${a}${sup(k)} mod ${n}.`,cap:['Rondjes van φ(n)',`φ(${n}) telt de getallen die relatief priem zijn met ${n}.`],
    scene:fa=>fa<3?klok(n,{merk:fa>=1?Array.from({length:n},(_,i)=>i).filter(i=>ggd(i,n)===1).map(i=>({i,k:LICHT})):[],midden:fa>=1?`φ(${n}) = ${f}`:'',alt:`Een restenklok met ${n} plekken${fa>=1?`. φ(${n}) is ${f}`:''}`}):klok(n,{merk:[{i:1,k:LICHT},{i:g,t:`${a}${sup(k)}`}],pad:machten(a,n,s)}),
    steps:[{t:`Bereken φ(${n})`,tussen:true,type:'getal',hint:`Tel de getallen van 1 tot en met ${n} die geen deler met ${n} delen.`,velden:[{l:`φ(${n})`,a:f}],diag:fouten(f,[[n-1,`${n} is geen priemgetal, dus φ is kleiner dan ${n} − 1.`],[f+1,'Je telt er één te veel.'],[f-1,'Je mist er één. Tel de 1 ook mee.']]),tip:'Streep de getallen weg die een deler gemeen hebben.',uit:`φ(${n}) = ${f}: ${Array.from({length:n},(_,i)=>i).filter(i=>ggd(i,n)===1).join(', ')}.`},
      {t:`Bereken ${k} mod φ(${n})`,tussen:true,type:'getal',hint:`${a}${sup(f)} ≡ 1, dus groepjes van ${f} mogen weg.`,velden:[{l:'nieuwe exponent',a:s}],diag:fouten(s,[[k%n,`Reken modulo φ(${n}) = ${f}, niet modulo ${n}.`],[q,'Dat is hoe vaak het past. Je zoekt de rest.']]),tip:`${f} · ${q} = ${f*q}.`,uit:`${k} = ${f} · ${q} + ${s}.`},
      {t:cijfer?'Wat is het laatste cijfer?':'Bereken de macht',type:'getal',hint:`Bereken de kleine macht die overblijft, modulo ${n}.`,velden:[{l:cijfer?'laatste cijfer':'uitkomst',a:g}],diag:fouten(g,[[a**s,`Neem nog de rest bij delen door ${n}.`],[mpow(a,k%n,n),`Neem de exponent modulo φ(${n}), niet modulo ${n}.`],[0,s?`Een macht van ${a} is modulo ${n} nooit 0.`:`${a}⁰ = 1, niet 0.`],[md(a*s,n),`${a}${sup(s)} is geen ${a} · ${s}.`]]),tip:`${a}${sup(f)} ≡ 1 (mod ${n}).`,uit:`${a}${sup(k)} ≡ ${a}${sup(s)} = ${a**s}${a**s===g?'':` ≡ ${g}`} (mod ${n}).`}],res:`${a}${sup(k)} mod ${n} = ${g}`};
}
const VRAGEN={vNaarTien,vVanTien,vBinHex,vRest,vKlok,vCongruent,vReken,vMacht,vGgd,vKgv,vPriemPaar,vOplosbaar,vUitgebreid,vAlle,vKaartjes,vInverse,vHeeftInverse,vCongruentie,vAantal,vChinees,vVolgende,vKanHet,vDrie,vFermat,vPhi,vEuler};
const LEVELS=[
  {id:1,title:'Talstelsels',desc:'Binair, hexadecimaal en andere grondtallen. Omzetten beide kanten op.',ex:'1011₂ = 8 + 2 + 1 = 11',maak:beurt([vNaarTien,vVanTien,vBinHex])},
  {id:2,title:'Modulorekenen',desc:'Rest, klokrekenen en congruentie. Ook met negatieve getallen en machten.',ex:'−3 mod 7 = 4',maak:beurt([vRest,vKlok,vCongruent,vReken,vMacht])},
  {id:3,title:'Algoritme van Euclides',desc:'De ggd vinden met steeds delen met rest. Daarna het kgv.',ex:'ggd(30, 18): 12, 6, 0 → 6',maak:beurt([vGgd,vKgv,vPriemPaar])},
  {id:4,title:'Vergelijkingen met gehele getallen',desc:'ax + by = c: is er een oplossing, en wat zijn ze allemaal?',ex:'3x + 5y = 1: x = 2, y = −1',maak:beurt([vOplosbaar,vUitgebreid,vAlle,vKaartjes])},
  {id:5,title:'Inverse en congruentie',desc:'Delen modulo n met de inverse. Los ax ≡ b (mod n) op.',ex:'2 · 4 ≡ 1 (mod 7)',maak:beurt([vInverse,vHeeftInverse,vCongruentie,vAantal])},
  {id:6,title:'Chinese reststelling',desc:'Zoek een getal met twee of drie gegeven resten.',ex:'rest 1 bij 2, rest 2 bij 3: 5',maak:beurt([vChinees,vVolgende,vKanHet,vDrie])},
  {id:7,title:'Fermat en Euler',desc:'Grote machten modulo n met p − 1 en φ(n).',ex:'2⁶ ≡ 1 (mod 7)',maak:beurt([vFermat,vPhi,vEuler])},
  {id:8,title:'Alles door elkaar',desc:'Kies zelf de goede aanpak.',ex:'mix',maak:beurt([vNaarTien,vVanTien,vBinHex,vRest,vCongruent,vReken,vMacht,vGgd,vKgv,vUitgebreid,vAlle,vKaartjes,vInverse,vCongruentie,vAantal,vChinees,vKanHet,vFermat,vPhi,vEuler])},
];
const startBeeld=()=>klok(12,{merk:[{i:0,k:LICHT}],pad:veelvouden(5,12,12),groot:true,alt:'Een restenklok met 12 plekken. Sprongen van 5 maken een ster langs alle plekken'});

/* ---------- Vrij proberen ---------- */
const VMAX=255,VRIJ0={mode:'klok',n:12,a:5,k:12,p:34,q:21,s:9,N:45,g:2};
function leesVrij(){
  const o=lees('vrij',null),v={...VRIJ0};if(o&&typeof o==='object'){for(const k of Object.keys(VRIJ0))if(k!=='mode'&&Number.isInteger(o[k]))v[k]=o[k];if(['klok','euclides','stelsel'].includes(o.mode))v.mode=o.mode;}
  v.n=klem(v.n,2,30);v.a=klem(v.a,1,29);v.k=klem(v.k,0,30);v.p=klem(v.p,1,60);v.q=klem(v.q,1,60);v.s=klem(v.s,0,9);v.N=klem(v.N,0,VMAX);if(![2,3,5,8,10,16].includes(v.g))v.g=2;return v;
}
let V=leesVrij(),loopt=null;
const vrijStop=()=>{if(loopt){clearInterval(loopt);loopt=null;}};
const cijfersVan=(N,g)=>{const k=alsTal(VMAX,g).length,s=alsTal(N,g).padStart(k,'0');return [...s].map(c=>CIJFERS.indexOf(c));};
const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
function vrijBeeld(){
  bewaar('vrij',V);
  if(V.mode==='klok'){
    V.a=klem(V.a,1,Math.max(1,V.n-1));V.k=klem(V.k,0,V.n);const {n,a,k}=V,g=ggd(a,n),r=md(a*k,n),i=n>1?inv(a,n):null;
    toon(klok(n,{pad:veelvouden(a,n,k),merk:[{i:0,k:LICHT},{i:r,k:ORANJE}],dik:n>18?2.2:3,groot:true,alt:`Een restenklok met ${n} plekken. Na ${k} sprongen van ${a} sta je op ${r}`}));
    caption(`${k} · ${a} = ${k*a} ≡ ${r} (mod ${n})`,g===1?`Je komt overal: ggd(${a}, ${n}) = 1.`:`Je komt op ${n/g} van de ${n} plekken: ggd(${a}, ${n}) = ${g}.`);
    $('#vtab').innerHTML=rw(`ggd(${a}, ${n})`,g)+rw('sprongen tot je weer op 0 bent',n/g)+rw(`inverse van ${a} modulo ${n}`,i==null?'bestaat niet':`${i}, want ${a} · ${i} = ${a*i}`);
    for(const [z,mx] of [['a',Math.max(1,n-1)],['k',n]]){$('#s_'+z).max=mx;$('#s_'+z).value=V[z];}
  }else if(V.mode==='euclides'){
    const a=Math.max(V.p,V.q),b=Math.min(V.p,V.q),E=euclides(a,b),s=Math.min(V.s,E.length),g=ggd(a,b);V.s=s;$('#s_s').max=E.length;$('#s_s').value=s;
    toon(rechthoek(a,b,s));const kl=s>=E.length;
    caption(kl?`ggd(${a}, ${b}) = ${g}`:`${a} bij ${b}`,kl?`Klaar. Het kleinste vierkant is ${g} bij ${g}. Dat past precies in de hele rechthoek.`:s?`${E[s-1][2]} ${E[s-1][2]===1?'vierkant':'vierkanten'} van ${E[s-1][1]}. Er blijft een strook van ${E[s-1][3]} over.`:'Zet stap hoger om vierkanten te leggen.');
    $('#vtab').innerHTML=E.slice(0,s).map(([p,q,d,r],i)=>rw(`stap ${i+1}`,`${p} = ${d} · ${q} + ${r}`)).join('')+(kl?rw('kgv',`${a} · ${b} : ${g} = ${a*b/g}`):'');
  }else{
    const {N,g}=V,d=cijfersVan(N,g),z=alsTal(N,g);
    toon(telraam(g,d,2));caption(`${N} = ${z}${onder(g)}`,g===10?'Ons gewone stelsel: tien vingers, grondtal tien.':`In grondtal ${g} heb je alleen de cijfers 0 tot en met ${CIJFERS[g-1]}.`);
    $('#vcijfers').querySelectorAll('button').forEach((b,j)=>{b.textContent=CIJFERS[d[j]];b.setAttribute('aria-label',`Plek ${g**(d.length-1-j)}, cijfer ${CIJFERS[d[j]]}. Druk om te verhogen`);});
    $('#vtab').innerHTML=[2,3,5,8,10,16].map(h=>rw(`grondtal ${h}`,alsTal(N,h))).join('');
  }
  for(const z of ['n','a','k','p','q','s','N']){const o=$('#o_'+z);if(o)o.textContent=V[z];}
}
function renderVrij(){
  vrijStop();const seg=[['klok','Restenklok'],['euclides','Euclides'],['stelsel','Talstelsels']];
  const inh={klok:()=>`<div class="pick"><h3>Spring over de klok</h3>${schuif('n','n',2,30,1,V.n)}${schuif('a','a',1,Math.max(1,V.n-1),1,Math.min(V.a,V.n-1))}${schuif('k','keer',0,V.n,1,Math.min(V.k,V.n))}</div>
      <p class="small">n is het aantal plekken, a de lengte van een sprong. <b>keer</b> is hoeveel sprongen je maakt.</p>
      <div class="actions"><button type="button" class="btn" id="vspring">▶ Spring</button><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>`,
    euclides:()=>`<div class="pick"><h3>Leg vierkanten in de rechthoek</h3>${schuif('p','a',1,60,1,V.p)}${schuif('q','b',1,60,1,V.q)}${schuif('s','stap',0,9,1,V.s)}</div><div class="actions"><button type="button" class="btn" id="vstap">Volgende stap</button><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>`,
    stelsel:()=>`<div class="pick"><h3>Schrijf een getal anders</h3>${schuif('N','getal',0,VMAX,1,V.N)}<p class="small" id="vglab">Kies een grondtal:</p><span class="seg" role="group" aria-labelledby="vglab">${[2,3,5,8,10,16].map(g=>`<button type="button" data-g="${g}" aria-pressed="${g===V.g}">${g}</button>`).join('')}</span></div>
      <p>Of druk op een cijfer. Het gaat dan één omhoog.</p><div class="gt-cijfers" id="vcijfers">${cijfersVan(V.N,V.g).map((_,j)=>`<button type="button" class="chipbtn" data-j="${j}"></button>`).join('')}</div>
      <div class="actions"><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>`};
  $('#left').innerHTML=`<section class="card gt-vrij">${vrijKop('<p><b>Restenklok:</b> je begint op 0 en springt steeds a verder. Soms kom je overal, soms sla je plekken over.</p><p><b>Euclides:</b> leg steeds de grootste vierkanten die passen. Het laatste vierkant is de ggd.</p><p><b>Talstelsels:</b> hetzelfde getal in een ander grondtal.</p>','Kies wat je wilt onderzoeken.')}
    <span class="seg" role="group" aria-label="Onderwerp">${seg.map(([k,t])=>`<button type="button" data-mode="${k}" aria-pressed="${V.mode===k}">${t}</button>`).join('')}</span>
    ${inh[V.mode]()}<table class="telling"><tbody id="vtab"></tbody></table>
    <p class="hand">${{klok:'Probeer n = 12 met a = 5 en daarna met a = 4. Bij welke a krijg je een volle ster?',euclides:'Probeer 34 bij 21 en daarna 36 bij 24. Welke rechthoek heeft de meeste stappen nodig?',stelsel:'Hoe ziet 255 eruit in grondtal 2? En in grondtal 16?'}[V.mode]}</p></section>`;
  $('#left').querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{V.mode=b.dataset.mode;renderVrij();$(`[data-mode="${V.mode}"]`).focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);springUit();V[k]=+s.value;if(k==='n'||k==='a')V.k=V.n;if(k==='p'||k==='q')V.s=9;vrijBeeld();});
  $('#left').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{V.g=+b.dataset.g;renderVrij();$(`[data-g="${V.g}"]`).focus();});
  $('#left').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const d=cijfersVan(V.N,V.g),j=+b.dataset.j,w=V.g**(d.length-1-j),c=(d[j]+1)%V.g,M=V.N+(c-d[j])*w;V.N=M>VMAX?V.N-d[j]*w:M;$('#s_N').value=V.N;vrijBeeld();});
  $('#vreset').onclick=()=>{V={...VRIJ0,mode:V.mode};renderVrij();$('#vreset').focus();};
  if($('#vstap'))$('#vstap').onclick=()=>{const E=euclides(Math.max(V.p,V.q),Math.min(V.p,V.q));V.s=V.s>=E.length?0:V.s+1;vrijBeeld();};
  if($('#vspring'))$('#vspring').onclick=()=>{if(loopt){springUit();return;}if(V.k>=V.n/ggd(V.a,V.n))V.k=0;$('#vspring').textContent='Pauzeren';vrijBeeld();
    loopt=setInterval(()=>{if(!$('#vspring')){vrijStop();return;}V.k++;vrijBeeld();if(V.k>=V.n/ggd(V.a,V.n))springUit();},650);};
  vrijBeeld();
}
function springUit(){vrijStop();const b=$('#vspring');if(b)b.textContent='▶ Spring';}

/* ---------- Uitleg ----------
   UX: de getallen van de voorbeelden, voor de test. */
const UX={plaats:[22,2],delen:[37,2],hex:182,rest:[17,5],neg:[-8,5],reken:[23,14,5],macht:[3,8,11],euclides:[68,28],kan:[6,10,8],terug:[-2,5],alle:[7,17],inv:[5,17,7],cong:[5,3,17,4],meer:[6,9,15,[4,9,14]],crt:[3,4,2,9,11],drie:[1,2,2,3,3,5,23],voorw:[1,4,2,6],fermat:[3,7,100,4],phi:[15,8],euler:[2,15,50,4],rsa:{p:3,q:11,e:3,d:7,m:4,c:31},foutExp:[2,10,7]};
const mk=l=>l.map(i=>({i}));
const WALKS=[
  {n:'Talstelsels',s:[
    {id:'gt-plaats',t:'Elke plek heeft een waarde',p:'Een <b>grondtal</b> is het getal waarmee elke plek naar links meer waard wordt. Bij grondtal 2 (<b>binair</b>) zijn de plekken 1, 2, 4, 8, 16. Dus 10110₂ = 16 + 4 + 2 = <b>22</b>. Het kleine cijfer achter het getal is het grondtal.',sc:()=>telraam(2,[1,0,1,1,0],2)},
    {id:'gt-delen',t:'Omzetten met delen',p:'Van gewoon naar binair: <b>deel steeds door 2</b> en schrijf de rest op. Stop bij 0. Lees de resten van <b>onder naar boven</b>: 37 = 100101₂. Dit werkt bij elk grondtal.',sc:()=>ladder(37,2,99)},
    {id:'gt-hex',t:'Hexadecimaal: vier bits per cijfer',p:'Bij grondtal 16 (<b>hexadecimaal</b>) heb je zestien cijfers: 0 tot en met 9 en A tot en met F. A = 10, F = 15. Omdat 16 = 2⁴, is elk hexcijfer precies <b>vier bits</b>: 1011 0110₂ = B6₁₆ = 182.',sc:()=>nibbels(182,2,2)}]},
  {n:'Modulorekenen',s:[
    {id:'gt-rest',t:'De rest op een klok',p:'<b>17 mod 5</b> is de rest als je 17 deelt door 5. Loop 17 stappen op een klok met 5 plekken. Je maakt 3 hele rondjes en nog 2 stappen. Dus 17 mod 5 = <b>2</b>.',sc:()=>klok(5,{merk:[{i:0,k:LICHT,t:'start'},{i:2,t:'17'}],midden:'3 rondjes\nen 2'})},
    {id:'gt-negatief',t:'Negatieve getallen',p:'Bij <b>−8 mod 5</b> loop je 8 stappen terug: 1 rondje en nog 3 stappen. Je komt uit op <b>2</b>. In een som: −8 = 5 · (−2) + 2. Een rest is nooit negatief: hij ligt van 0 tot en met n − 1.',sc:()=>klok(5,{merk:[{i:0,k:LICHT,t:'start'},{i:2,t:'−8'}],pad:[0,4,3,2],midden:'1 rondje terug\nen dan 3',alt:'Een restenklok met 5 plekken. Terug vanaf 0 kom je via 4 en 3 op 2'})},
    {id:'gt-reken',t:'Congruent: rekenen met resten',p:'23 en 3 staan op dezelfde plek van de klok met 5. Ze zijn <b>congruent</b>: 23 ≡ 3 (mod 5). Bij optellen, aftrekken en vermenigvuldigen mag je een getal vervangen door een congruent getal. Dus 23 · 14 ≡ 3 · 4 = 12 ≡ <b>2</b> (mod 5).',sc:()=>klok(5,{merk:[{i:0,k:LICHT},{i:3,t:'23',k:'#7795e8'},{i:4,t:'14',k:'#7795e8'},{i:2,t:'23 · 14'}]})},
    {id:'gt-macht',t:'Machten: steeds kwadrateren',p:'3⁸ mod 11 bereken je in drie stappen. 3² = <b>9</b>. 3⁴ = 9² = 81 ≡ <b>4</b>. 3⁸ ≡ 4² = 16 ≡ <b>5</b>. Neem na elke stap de rest. Zo blijven de getallen klein, ook bij een enorme exponent.',sc:()=>klok(11,{merk:[{i:3,t:'3',k:LICHT},{i:9,t:'3²',k:'#7795e8'},{i:4,t:'3⁴',k:'#7795e8'},{i:5,t:'3⁸'}],pad:[3,9,4,5]})}]},
  {n:'Euclides',s:[
    {id:'gt-ggd',t:'De grootste vierkanten',p:'De <b>ggd</b> is de grootste gemeenschappelijke deler. Neem een rechthoek van 68 bij 28. Leg steeds de grootste vierkanten die passen: 28, dan 12, dan <b>4</b>. Het laatste vierkant past precies in alles. Dus ggd(68, 28) = 4.',sc:()=>rechthoek(68,28,9)},
    {id:'gt-euclides',t:'Hetzelfde met delen',p:'<b>Algoritme van Euclides:</b> deel het grootste getal door het kleinste. Ga verder met het kleinste getal en de rest. Stop als de rest 0 is. De <b>laatste rest die niet 0 is</b>, is de ggd.',sc:()=>bord(['68 = 2 · 28 + 12',['28 = 2 · 12 + 4',ORANJE],'12 = 3 · 4 + 0','ggd(68, 28) = 4'])},
    {id:'gt-kgv',t:'Van ggd naar kgv',p:'Het <b>kgv</b> is het kleinste gemeenschappelijke veelvoud. Er geldt: ggd · kgv = a · b. Dus kgv(12, 18) = 12 · 18 : 6 = <b>36</b>.',sc:()=>stroken(12,18,true)}]},
  {n:'ax + by = c',s:[
    {id:'gt-kan',t:'Wanneer is er een oplossing?',p:'Zoek <b>gehele getallen</b> met 6x + 10y = 8. Negatief mag. 6x en 10y zijn altijd even, dus hun som ook. Algemeen: er is een oplossing <b>als ggd(a, b) een deler is van c</b>, en anders niet. Hier is de ggd 2, en 2 deelt 8.',sc:()=>rooster([-7,8,-5,6],{lijn:[6,10,8],onder:true,punten:roosterPunten(6,10,8,[-7,8,-5,6]).map(p=>({p,t:`(${p.map(mt).join(', ')})`}))})},
    {id:'gt-terug',t:'Euclides teruglezen',p:'Zo vind je 68x + 28y = 4. Uit 28 = 2 · 12 + 4 volgt 4 = 28 − 2 · 12. En 12 = 68 − 2 · 28. Vul in: 4 = 28 − 2 · (68 − 2 · 28) = <b>68 · (−2) + 28 · 5</b>. Dit heet het <b>uitgebreide algoritme van Euclides</b>.',sc:()=>bord(['4 = 28 − 2 · 12',['12 = 68 − 2 · 28',LICHT],'4 = 28 − 2 · (68 − 2 · 28)',['4 = 68 · (−2) + 28 · 5',ORANJE]])},
    {id:'gt-alle',t:'Alle oplossingen',p:'Van 6x + 10y = 8 ken je x = 3, y = −1. Maak x <b>5 groter</b> en y <b>3 kleiner</b>: 6 · 5 en 10 · 3 zijn allebei 30, dus de som blijft 8. Alle oplossingen: <b>x = 3 + 5t, y = −1 − 3t</b>, met t een geheel getal. De stappen zijn b : ggd en a : ggd.',sc:()=>rooster([-7,9,-5,6],{lijn:[6,10,8],punten:roosterPunten(6,10,8,[-7,9,-5,6]).map(p=>({p})),stap:[[3,-1],[8,-4]]})}]},
  {n:'Inverse',s:[
    {id:'gt-inverse',t:'De inverse',p:'Gewoon delen kan niet op een klok. Je zoekt een getal dat terugrekent. De <b>inverse</b> van 5 modulo 17 is 7, want 5 · 7 = 35 = 2 · 17 + 1, dus <b>5 · 7 ≡ 1</b>. Een inverse bestaat alleen als de ggd met n gelijk is aan 1.',sc:()=>klok(17,{merk:[{i:0,k:LICHT},{i:1,t:'na 7'}],pad:veelvouden(5,17,7)})},
    {id:'gt-congruentie',t:'ax ≡ b oplossen',p:'Los op: 5x ≡ 3 (mod 17). Doe beide kanten keer de inverse 7. Links blijft x over, rechts staat 7 · 3 = 21 ≡ 4. Dus <b>x ≡ 4</b>. Controle: 5 · 4 = 20 ≡ 3.',sc:()=>bord(['5x ≡ 3 (mod 17)',['7 · 5x ≡ 7 · 3',LICHT],'x ≡ 21',['x ≡ 4 (mod 17)',ORANJE]])},
    {id:'gt-meer',t:'Geen of meer oplossingen',p:'Is de ggd van a en n groter dan 1? Bij 6x ≡ 9 (mod 15) is de ggd 3. 3 deelt 9, dus er zijn <b>3 oplossingen</b>: 4, 9 en 14. Ze liggen 15 : 3 = 5 uit elkaar. Bij 6x ≡ 8 (mod 15) is er <b>geen</b>: sprongen van 6 komen nooit op 8.',sc:()=>klok(15,{merk:[{i:0,k:LICHT},{i:9,t:'wel'},{i:8,t:'nooit',k:ROZE}],pad:veelvouden(6,15,5)})}]},
  {n:'Chinese reststelling',s:[
    {id:'gt-crt',t:'Twee resten, één getal',p:'Zoek een getal met rest 3 bij delen door 4 en rest 2 bij delen door 9. Elk getal van 0 tot en met 35 heeft een <b>eigen vakje</b>: rij is de rest bij 4, kolom de rest bij 9. Op rij 3, kolom 2 staat <b>11</b>.',sc:()=>resttabel(4,9,{tot:36,rij:3,kol:2})},
    {id:'gt-crt-rekenen',t:'Zo reken je het uit',p:'Schrijf de getallen op met rest 2 bij 9: <b>2, 11, 20, 29</b>. Kijk welke rest 3 heeft bij delen door 4. Dat is 11. Daarna herhaalt het zich om de 4 · 9 = 36. Dus <b>x ≡ 11 (mod 36)</b>. Het werkt altijd als de getallen waardoor je deelt relatief priem zijn.',sc:()=>bord(['2 → rest 2 bij 4',['11 → rest 3 bij 4',ORANJE],'20 → rest 0 bij 4','29 → rest 1 bij 4'])},
    {id:'gt-crt-drie',t:'Drie resten',p:'Rest 1 bij 2, rest 2 bij 3 en rest 3 bij 5? Neem er eerst twee: rest 1 bij 2 en rest 2 bij 3 geeft <b>5 (mod 6)</b>. Loop dan 5, 11, 17, 23 af. 23 heeft rest 3 bij 5. Dus <b>x ≡ 23 (mod 30)</b>.',sc:()=>bord(['x ≡ 1 (mod 2)','x ≡ 2 (mod 3)',['samen: x ≡ 5 (mod 6)',LICHT],'x ≡ 3 (mod 5)',['alles: x ≡ 23 (mod 30)',ORANJE]])}]},
  {n:'Fermat en Euler',s:[
    {id:'gt-fermat',t:'Kleine stelling van Fermat',p:'Is p een priemgetal en is a geen veelvoud van p? Dan is <b>aᵖ⁻¹ ≡ 1 (mod p)</b>. De machten van 3 modulo 7 lopen rond: 1, 3, 2, 6, 4, 5 en weer 1. Na 6 stappen ben je terug.',sc:()=>klok(7,{merk:[{i:1,t:'start'}],pad:machten(3,7,6)})},
    {id:'gt-exponent',t:'De exponent kleiner maken',p:'Hele rondjes tellen niet mee. Bereken 3¹⁰⁰ mod 7: een rondje is 6 lang en 100 = 6 · 16 + <b>4</b>. Dus 3¹⁰⁰ ≡ 3⁴ = 81 ≡ <b>4</b> (mod 7). Let op: de exponent neem je <b>modulo p − 1</b>, niet modulo p.',sc:()=>bord(['3¹⁰⁰ (mod 7)',['3⁶ ≡ 1',LICHT],'100 = 6 · 16 + 4',['3¹⁰⁰ ≡ 3⁴ = 81 ≡ 4',ORANJE]])},
    {id:'gt-phi',t:'φ(n) telt',p:'<b>φ(n)</b>, zeg <i>fie van n</i>, is het aantal getallen van 1 tot en met n dat relatief priem is met n. φ(15) = <b>8</b>. Voor een priemgetal is φ(p) = p − 1. Voor twee verschillende priemgetallen is φ(p · q) = (p − 1)(q − 1): hier 2 · 4 = 8.',sc:()=>klok(15,{merk:mk([1,2,4,7,8,11,13,14]),midden:'φ(15) = 8',groot:true})},
    {id:'gt-euler',t:'Stelling van Euler',p:'Fermat werkt alleen bij priemgetallen. Euler maakte hem algemeen: is ggd(a, n) = 1, dan is <b>a<sup>φ(n)</sup> ≡ 1 (mod n)</b>. Bereken 2⁵⁰ mod 15: φ(15) = 8 en 50 = 8 · 6 + 2. Dus 2⁵⁰ ≡ 2² = <b>4</b>.',sc:()=>bord(['2⁵⁰ (mod 15)',['φ(15) = 8, dus 2⁸ ≡ 1',LICHT],'50 = 8 · 6 + 2',['2⁵⁰ ≡ 2² = 4',ORANJE]])},
    {id:'gt-rsa',t:'Toepassing: RSA',p:'Met RSA maak je berichten geheim. Kies p = 3 en q = 11: n = 33 en φ = 2 · 10 = 20. De <b>openbare</b> sleutel is 3, de <b>geheime</b> is de inverse van 3 modulo 20: 7. Bericht 4 wordt 4³ = 64 ≡ <b>31</b>. De ontvanger rekent 31⁷ ≡ <b>4</b> (mod 33) en heeft het bericht terug.',sc:()=>bord(['bericht: 4',['4³ = 64 ≡ 31 (mod 33)',LICHT],'verstuurd: 31',['31⁷ ≡ 4 (mod 33)',ORANJE]])}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'gt-f-neg',t:'Een negatieve rest',p:'<b>Fout:</b> −7 mod 5 = −2. Een rest ligt van 0 tot en met n − 1. Tel er dus nog 5 bij op: −2 + 5 = <b>3</b>.',sc:()=>foutBeeld('−7 mod 5 = −2','−7 = 5 · (−2) + 3\n−7 mod 5 = 3')},
    {id:'gt-f-ggd',t:'De verkeerde rest kiezen',p:'<b>Fout:</b> de laatste rest is 0, dus de ggd is 0. Neem de laatste rest <b>vóór</b> de 0.',sc:()=>foutBeeld('45 = 1 · 27 + 18, 27 = 1 · 18 + 9\n18 = 2 · 9 + 0 → ggd = 0','de laatste rest die niet 0 is\nggd(45, 27) = 9')},
    {id:'gt-f-delen',t:'Links en rechts delen',p:'<b>Fout:</b> uit 4x ≡ 8 (mod 12) volgt x ≡ 2 (mod 12). Deel je door 4, deel dan ook 12 door de ggd van 4 en 12. Zo krijg je x ≡ 2 (mod 3). Ook 5, 8 en 11 zijn dus oplossingen.',sc:()=>foutBeeld('4x ≡ 8 (mod 12)\nx ≡ 2 (mod 12)','4x ≡ 8 (mod 12)\nx ≡ 2 (mod 3)')},
    {id:'gt-f-exp',t:'De exponent modulo n',p:'<b>Fout:</b> 2¹⁰ mod 7 uitrekenen met 10 mod 7 = 3. De exponent telt sprongen, en een rondje is 6 lang. Neem 10 mod <b>6</b> = 4.',sc:()=>foutBeeld('2¹⁰ ≡ 2³ = 8 ≡ 1 (mod 7)','10 mod 6 = 4\n2¹⁰ ≡ 2⁴ = 16 ≡ 2 (mod 7)')}]}
];

const LAB={id:'getaltheorie',titel:'Getaltheorie',LEVELS,startBeeld,startCap:'Getaltheorie',WALKS,HULP,renderVrij,
  leerpadNoot:'Priemgetallen en ontbinden oefen je bij <a href="../rekenen/priemgetallen.html">Priemgetallen</a>.',
  uitlegInfo:['Waar is dit goed voor?','Getaltheorie gaat over gehele getallen. Computers rekenen ermee: bij geheime berichten, bij controlecijfers en in elk binair getal.'],
  doelen:['Je kunt een getal omzetten tussen grondtal 10 en een ander grondtal, zoals binair en hexadecimaal.','Je kunt rekenen met resten (modulo n), ook met negatieve getallen en machten.','Je kunt de ggd vinden met het algoritme van Euclides, en daarmee het kgv.','Je kunt bepalen of ax + by = c gehele oplossingen heeft en ze allemaal opschrijven.','Je kunt een inverse modulo n vinden en ax ≡ b (mod n) oplossen.','Je kunt een getal vinden bij twee of drie gegeven resten (Chinese reststelling).','Je kunt grote machten modulo n berekenen met de stelling van Fermat of Euler.'],
  opRij:`<table><thead><tr><th>Wat</th><th>Regel</th></tr></thead><tbody>
    <tr><td>a mod n</td><td>rest van 0 tot en met n − 1</td></tr>
    <tr><td>a ≡ b (mod n)</td><td>a − b is een veelvoud van n</td></tr>
    <tr><td>Euclides</td><td>ggd = laatste rest die niet 0 is</td></tr>
    <tr><td>kgv</td><td>a · b : ggd</td></tr>
    <tr><td>ax + by = c</td><td>oplosbaar als ggd(a, b) deler is van c</td></tr>
    <tr><td>alle oplossingen</td><td>x + (b : ggd)t en y − (a : ggd)t</td></tr>
    <tr><td>inverse</td><td>bestaat als ggd(a, n) = 1</td></tr>
    <tr><td>Chinese reststelling</td><td>m, n relatief priem: één oplossing modulo m · n</td></tr>
    <tr><td>Euler</td><td>a<sup>φ(n)</sup> ≡ 1 (mod n) als ggd(a, n) = 1</td></tr></tbody></table>
    <p class="hand">Relatief priem betekent: de ggd is 1.</p>`};
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(speel&&e.target.closest('.uh-knop')){stopSpeel();const b=$('#wspeel');if(b)b.textContent='▶ Speel alles af';}});
