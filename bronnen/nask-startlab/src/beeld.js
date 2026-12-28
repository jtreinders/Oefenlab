/* beeld.js – tekeningen van Starten met NaSk. Geen DOM. p = voortgang van de verandering, van 0 tot 1. */
import {VAKKEN,deel,materiaal,past,verandering} from './kern.js';
const INK='#16233b',METAAL='#5c6872',VAK='#c2410c';
const PAL={glasm:['#cfeaf3','#f4fcff','#bfe0ec'],aluminium:['#aeb8be','#f4f7f9','#a3adb4'],hout:['#8e623a','#d7ad75','#b58450'],koper:['#9a4f25','#eda26d','#a85a2c'],kunststof:['#2d6fb3','#6fb0ea','#2d6fb3'],staal:['#6d7a83','#dbe4ea','#66737c'],leeg:['#fff','#fff','#fff'],water:['#b8e3f2','#85bfda','#5b9cbd'],glas:['#8cb3c5','#f2fbfe','#809ba9'],ijs:['#eefaff','#bfe4f3','#92c9e0'],tafel:['#e9eef2','#c3ced6','#aab8c2'],vlam:['#ffd75e','#f59a2c','#d8482a']};
const defs=()=>`<defs>${Object.entries(PAL).map(([n,c])=>`<linearGradient id="sn-${n}" ${['water','ijs','tafel'].includes(n)?'x2="0" y2="1"':'x2="1" y2="0"'}>${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"${n==='glas'?' stop-opacity=".45"':n==='glasm'?' stop-opacity=".8"':''}/>`).join('')}</linearGradient>`).join('')}</defs>`;
const g=n=>`url(#sn-${n})`,r1=x=>Math.round(x*10)/10;
const p_=(d,f='none',s=METAAL,w=1.6,x='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const rect=(x,y,w,h,r,f,s='none',sw=1.6,e='')=>`<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0,w))}" height="${r1(Math.max(0,h))}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const el=(x,y,a,b,f,s='none',w=1.4,e='')=>`<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${f}" stroke="${s}" stroke-width="${w}" ${e}/>`;
const txt=(x,y,t,m=16,a='middle',e='',kl=INK)=>`<text x="${r1(x)}" y="${r1(y)}" font-size="${m}" text-anchor="${a}" fill="${kl}" ${e}>${t}</text>`;
const vet='font-weight="700"',rij=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
let NR=0;
export function tekening(body,label,vak='0 0 400 400'){
  const pre=`sn${++NR}-`,t=String(label).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vak}" role="img" aria-label="${t}"><g stroke-linejoin="round" stroke-linecap="round">${(defs()+body).replace(/(id="|url\(#)sn-/g,`$1${pre}`)}</g></svg>`;
}

/* ---------- vakken en beslisvraag ---------- */
const ICOON={
  bio:(x,y)=>p_(`M${x} ${y+26}V${y-4}`,'none','#2f7d3b',4)+p_(`M${x} ${y+4}C${x-30} ${y+4} ${x-30} ${y-20} ${x-28} ${y-22}C${x-6} ${y-22} ${x} ${y-8} ${x} ${y+4}Z`,'#7cc488','#2f7d3b',2)+p_(`M${x} ${y-2}C${x+26} ${y-4} ${x+26} ${y-26} ${x+24} ${y-28}C${x+6} ${y-28} ${x} ${y-14} ${x} ${y-2}Z`,'#a5dcae','#2f7d3b',2),
  nat:(x,y)=>p_(`M${x+6} ${y-32}L${x-18} ${y+4}H${x-2}L${x-8} ${y+30}L${x+18} ${y-8}H${x+2}Z`,'#ffd75e','#a76a00',2.2),
  schei:(x,y)=>p_(`M${x-8} ${y-30}H${x+8}M${x-6} ${y-30}V${y-8}L${x-24} ${y+22}Q${x-26} ${y+28} ${x-18} ${y+28}H${x+18}Q${x+26} ${y+28} ${x+24} ${y+22}L${x+6} ${y-8}V${y-30}`,'#f3fbff',METAAL,2.4)+p_(`M${x-16} ${y+9}H${x+16}L${x+23} ${y+22}Q${x+24} ${y+26} ${x+18} ${y+26}H${x-18}Q${x-24} ${y+26} ${x-23} ${y+22}Z`,'#b79be8','none',0),
};
export const vakken=()=>tekening(VAKKEN.map(([id,n,t],i)=>{const y=14+[2,0,1][i]*128+(i===0?8:0),nask=i>0;return rect(46,y,342,112,14,nask?'#fdf0e9':'#f3f6fb',nask?VAK:'#c9d4e5',2.4)+ICOON[id](94,y+56)+txt(140,y+50,n,25,'start',vet)+rij(1,()=>{const d=t.length>26?['licht, geluid, kracht,','warmte en stroom']:[t];return d.map((r,j)=>txt(140,y+76+j*21,r,17,'start')).join('');});}).join('')
  +rect(6,14,32,248,10,VAK)+`<text transform="translate(30 138) rotate(-90)" font-size="23" font-weight="700" text-anchor="middle" fill="#fff">NaSk</text>`,'NaSk bestaat uit natuurkunde (licht, geluid, kracht, warmte en stroom) en scheikunde (stoffen en nieuwe stoffen). Biologie (levende natuur) is een ander vak.','0 0 400 410');
export const woorden=()=>tekening(rect(60,24,280,70,14,'#fbfdfe','#8397ab',2.4)+txt(200,54,'Is de stof van het',20,'middle',vet)+txt(200,79,'begin er nog?',20,'middle',vet)
  +p_('M140 94L104 150m-1-14 1 14 12-7M260 94L296 150m-12-7 12 7 1-14','none',METAAL,2.6)+txt(94,128,'ja',19,'middle',vet)+txt(308,128,'nee',19,'middle',vet)
  +[[14,'zelfde stof','natuurkundige','ijs smelt'],[206,'nieuwe stof','scheikundige','ijzer roest']].map(([x,a,b,c],i)=>rect(x,160,180,150,14,i?'#f5effd':'#fdf0e9',i?'#6d28d9':VAK,2.4)+txt(x+90,194,a,20,'middle',vet)+txt(x+90,224,b,18)+txt(x+90,246,'verandering',18)+txt(x+90,286,`“${c}”`,17,'middle','font-style="italic"')).join(''),'Beslisvraag: is de stof van het begin er nog? Ja: zelfde stof, natuurkundige verandering, bijvoorbeeld ijs smelt. Nee: nieuwe stof, scheikundige verandering, bijvoorbeeld ijzer roest.','0 0 400 330');

/* ---------- voorwerpen ---------- het gekozen onderdeel krijgt de vulling van het materiaal */
const PRODUCT={
  pan(d,f,m,ok){
    const b=d==='bodem'?f:g('staal'),h=d==='handvat'?f:g('kunststof'),mark=n=>d===n?[VAK,3]:[METAAL,1.8];
    let s=rect(40,316,320,20,6,'#303940','#20282d')+el(170,316,96,6,'#e2573d','#8f2c1c');
    s+=rect(250,190,126,24,11,h,...mark('handvat'))+p_('M84 170H256V276Q256 290 242 290H98Q84 290 84 276Z',d==='bodem'?'#eef2f5':g('staal'),METAAL,2)+rect(84,288,172,22,5,b,...mark('bodem'))+el(170,170,86,12,'#f2d9a8',METAAL,2);
    if(m){
      if(ok||d==='handvat')s+=[130,170,210].map(x=>p_(`M${x} 148q-12-16 0-32q12-16 0-32`,'none','#a9bcc8',4)).join('');
      if(!ok&&d==='handvat')s+=materiaal(m).e.includes('warmte')?p_('M296 176q-8-10 0-20q8-10 0-20M322 176q-8-10 0-20q8-10 0-20M348 176q-8-10 0-20q8-10 0-20','none','#d8482a',4):p_('M318 186l8 12-10 8 8 12','none',INK,3);
      if(!ok&&d==='bodem'&&m==='hout')s+=p_('M110 314q-6-18 6-30q2 12 10 12q0-12 10-20q10 18 4 38ZM196 314q-6-18 6-30q2 12 10 12q0-12 10-20q10 18 4 38Z',g('vlam'),'#b23a1c',1.6);
      if(!ok&&d==='bodem'&&m==='kunststof')s+=p_('M112 308q2 22 10 22q8 0 8-22M196 308q2 16 8 16q7 0 8-16','#4f94d6','#235d99',1.6);
      if(!ok&&d==='bodem'&&m==='glas')s+=p_('M150 288l10 8-8 6 10 8','none',INK,2.4);
    }
    return s;
  },
  snoer(d,f,m,ok){
    const kern=d==='kern'?f:g('koper'),mantel=d==='mantel'?f:g('kunststof'),mark=n=>d===n?[VAK,3]:[METAAL,1.8];
    let s=rect(20,150,210,96,40,mantel,...mark('mantel'))+el(226,198,20,46,d==='mantel'&&!m?'#fff':'#eef2f5',...mark('mantel'));
    s+=[178,198,218].map(y=>rect(222,y-8,128,15,7,kern,...mark('kern'))).join('');
    s+=txt(110,282,'buitenkant',17)+txt(300,262,'binnenkant',17);
    if(m&&d==='kern'&&ok)s+=p_('M120 120H300m-14-10 14 10-14 10','none','#a76a00',4)+txt(200,102,'stroom',18,'middle',vet);
    if(m&&d==='kern'&&!ok)s+=materiaal(m).e.includes('geenstroom')?p_('M120 120H200m0-12v24','none','#a76a00',4)+txt(170,96,'geen stroom',18,'middle',vet):txt(200,110,'stroom: minder goed, en stijf',17,'middle',vet);
    if(m&&d==='mantel'&&!ok)s+=materiaal(m).e.includes('geenstroom')?p_('M100 146l12 30-16 20 14 48','none',INK,3.4):p_('M104 96L82 130H100L90 158L122 120H104L114 96Z','#ffd75e','#a76a00',2);
    return s;
  },
  raam(d,f,m,ok){
    let s=rect(60,60,280,270,6,'#cfeaf8')+p_('M60 250Q130 206 200 246T340 232V330H60Z','#8fca8c','#5a9a5a',1.6)+el(286,112,24,24,'#ffd75e','#e0a720',2)+rect(124,170,12,66,3,'#8e623a')+el(130,158,34,36,'#5fae66','#3b8446',2);
    s+=rect(60,60,280,270,4,m?(ok?'#e9f8ff':f):'#fff','none',0,m?(ok?'opacity=".22"':''):'opacity=".8"');
    if(ok&&m)s+=p_('M92 150L150 88M92 186L186 88','none','#fff',6,'opacity=".85"');
    s+=p_('M60 60H340V330H60Z','none',m?'#f6f8fa':'#f6f8fa',20)+p_('M50 50H350V340H50ZM70 70H330V320H70Z','none',METAAL,1.8)+rect(36,340,328,16,4,'#f6f8fa',METAAL);
    return s+(m?'':txt(200,206,'?',64,'middle',vet));
  },
};
export function product(d,m){
  const o=deel(d),ok=m?past(d,m):false;
  return tekening(PRODUCT[o.voorwerp](d,m?g(m==='glas'?'glasm':m):'#fff',m,ok),`${o.naam}${m?` van ${materiaal(m).naam}`:', materiaal nog niet gekozen'}`,o.voorwerp==='raam'?'10 30 380 340':'10 60 380 300');
}

/* ---------- veranderingen ---------- boven: wat je ziet; onder: het deeltjesmodel */
const mix=(a,b,p)=>a+(b-a)*p,tus=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const beker=(peil,kl=g('water'))=>p_(`M142 ${r1(peil)}H258V172Q258 182 248 182H152Q142 182 142 172Z`,kl,'none')+el(200,peil,58,6,'#d5eff8','#5b9cbd',1.2)+p_('M134 52Q130 48 140 46H260V172Q260 184 248 184H152Q140 184 140 172V60Z',g('glas'),'#7692a1',2.2);
const tafel=rect(40,184,320,12,4,g('tafel'),'#8596a3');
const ijsblok=q=>{const k=70*Math.cbrt(q),h=60*Math.cbrt(q);return q>.01?rect(200-k,176-h*1.5,k*2,h*1.5,9,g('ijs'),'#6fa9c3',2)+p_(`M${r1(200-k*.6)} ${r1(176-h*1.2)}l${r1(k*.5)} ${r1(h*.3)}M${r1(200+k*.1)} ${r1(176-h*.5)}l${r1(k*.5)} ${r1(-h*.3)}`,'none','#fff',3):'';};
const smelt=p=>tafel+el(200,180,40+110*Math.sqrt(p),4+5*p,g('water'),'#5b9cbd',p>0?1.4:0)+ijsblok(1-p);
const SCENE={
  smelten:smelt,bevriezen:p=>smelt(1-p),
  verdampen:p=>tafel+beker(mix(86,168,p))+(p>.02&&p<1.01?[168,200,232].map((x,i)=>p_(`M${x} ${r1(mix(86,168,p)-12)}V${26+i%2*8}`,'none','#7aa7bd',2.4,'stroke-dasharray="4 6"')+p_(`M${x-5} ${34+i%2*8}l5-8 5 8`,'none','#7aa7bd',2.4)).join('')+txt(268,36,'waterdamp',19,'start')+txt(268,59,'(onzichtbaar)',19,'start'):''),
  breken(p){const a=tus(p,0,.5)*9,b=tus(p,.35,1)*24;const half=(s)=>`<g transform="translate(${s*b} ${24*tus(p,.4,1)}) rotate(${s*(p<.4?a:9*(1-tus(p,.4,1)))} ${200+s*140} 150)">${p_(s<0?'M60 126H194l8 10-10 8 8 10-6 10H60Z':'M340 126H194l8 10-10 8 8 10-6 10H340Z',g('hout'),'#6f4625',2)}${p_(s<0?'M76 138H180M76 152H176':'M324 138H214M324 152H212','none','#a5794a',1.6)}</g>`;return tafel+half(-1)+half(1);},
  oplossen(p){const q=1-p,k=34*Math.cbrt(q);return tafel+beker(80)+(q>.01?rect(200-k/2,178-k,k,k,4,'#fff','#8d9aa6',1.6):'')+rij(Math.round(p*22),i=>el(152+((i*43)%98),92+((i*31)%80),1.5,1.5,'#fff','#7fa9bd',.6));},
  verbranden(p){const v=Math.sin(Math.PI*Math.min(1,p*1.02)),q=1-p;return tafel+(q>.02?rect(200-95*Math.cbrt(q),176-38*q,190*Math.cbrt(q),38*q+4,10,p>.2?'#5d4330':g('hout'),'#3d2a1c',2):'')+(p>.05?p_(`M${r1(200-80*p)} 183Q200 ${r1(183-30*p)} ${r1(200+80*p)} 183Z`,'#b9bec2','#7f878d',1.4):'')
    +(v>.04?[-52,0,50].map((x,i)=>{const h=(i===1?92:64)*v,y=178-26*q;return p_(`M${200+x-20} ${r1(y)}Q${200+x-26} ${r1(y-h*.5)} ${200+x-4} ${r1(y-h)}Q${200+x+2} ${r1(y-h*.6)} ${200+x+14} ${r1(y-h*.7)}Q${200+x+30} ${r1(y-h*.2)} ${200+x+20} ${r1(y)}Z`,g('vlam'),'#c8531d',1.6);}).join(''):'')
    +(p>.02&&p<.97?txt(318,34,'koolstofdioxide',19)+txt(318,57,'en waterdamp',19)+p_('M318 104V68','none','#7aa7bd',2.4,'stroke-dasharray="4 6"')+p_('M313 76l5-8 5 8','none','#7aa7bd',2.4):'');},
  roesten(p){const kl=`rgb(${[[176,145],[188,74],[197,35]].map(([a,b])=>Math.round(mix(a,b,p))).join(',')})`;return tafel+`<g transform="rotate(-8 200 130)">${p_('M96 108Q90 130 96 152H108V140H300L326 130L300 120H108V108Z',kl,INK,1.8)}${rij(Math.round(p*26),i=>el(112+((i*53)%186),124+((i*7)%13),2.5+(i%3)*1.5,2+(i%2)*1.4,i%2?'#b5602a':'#6f2f13'))}</g>`+rij(5,i=>p_(`M${130+i*36} ${62+(i%2)*14}q-7 11 0 15q7-4 0-15Z`,'#a9d8ec','#5b9cbd',1.2,`opacity="${r1(1-p*.6)}"`));},
  bruisen(p){const q=1-p;return tafel+beker(78)+(q>.01?rect(200-30*Math.sqrt(q),178-14*Math.sqrt(q),60*Math.sqrt(q),14*Math.sqrt(q),5,'#fff','#8d9aa6',1.8):'')+(p>.02&&p<.99?rij(26,i=>{const f=(p*3+i*.137)%1;return el(156+((i*37)%88),mix(174,84,f),2+(i%3),2+(i%3),'#fff','#5b9cbd',1.1);}):'')+(p>.02?txt(330,40,'koolstofdioxide',19)+p_('M228 66V32','none','#7aa7bd',2.4,'stroke-dasharray="4 6"')+p_('M223 40l5-8 5 8','none','#7aa7bd',2.4):'');},
};
/* deeltjes: elk deeltje heeft een begin- en een eindplek; het model telt ze dus nooit anders */
const CX=272,CY=300,R=92,KL={water:'#4f9bd0',suiker:'#fdfdfb',hout:'#c2925c',koolstof:'#3c4650',zuurstof:'#d8473c',ijzer:'#a3afb8',tablet:'#9a78d6'};
const raster=(a,dy=0)=>{const u=[];for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const x=i*a+(j%2?a/2:0),y=j*a*.87+dy;if(Math.hypot(x,y)<R-12)u.push([x,y]);}return u;};
const los=(n,a,z=7)=>{let q=z;const r=()=>(q=(q*16807)%2147483647)/2147483647,u=[];let t=0;while(u.length<n&&t++<20000){const x=(r()*2-1)*(R-11),y=(r()*2-1)*(R-11);if(Math.hypot(x,y)<R-11&&u.every(k=>Math.hypot(k[0]-x,k[1]-y)>a))u.push([x,y]);}return u;};
/* koppel elke beginplek aan de dichtstbijzijnde vrije eindplek; zo lopen de deeltjes niet door elkaar */
function dichtst(a,b){const u=Array(a.length),vrij=new Set(b.keys()),par=a.flatMap((p,i)=>b.map((q,j)=>[Math.hypot(p[0]-q[0],p[1]-q[1]),i,j])).sort((x,y)=>x[0]-y[0]);for(const [,i,j] of par)if(!u[i]&&vrij.has(j)){u[i]=b[j];vrij.delete(j);}return u;}
const bol=(x,y,k,m=9)=>el(CX+x,CY+y,m,m,KL[k],INK,1.2);
const VAST=raster(27),VLOEI=dichtst(VAST,los(VAST.length,17.5,11));
const rij2=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const langs=(a,b,p)=>a.map((q,i)=>{const z=b[i]||q;return [mix(q[0],z[0],p),mix(q[1],z[1],p)];});
const MODEL={
  smelten:p=>langs(VAST,VLOEI,p).map(q=>bol(...q,'water',10)).join(''),
  bevriezen:p=>MODEL.smelten(1-p),
  verdampen:p=>VLOEI.map((q,i)=>i<5?bol(mix(q[0],[-58,44,-10,62,-50][i],p),mix(q[1],[-40,-58,6,30,52][i],p),'water',10):bol(q[0]*mix(1,3.4,p),(q[1]+(q[1]<0?-1:1)*p*20)*mix(1,3.4,p),'water',10)).join(''),
  breken:p=>raster(22).map(([x,y])=>bol(x+(x<0?-1:1)*16*tus(p,.35,1),y,'hout',9)).join(''),
  oplossen(p){const s=[[-11,42],[11,42],[-22,60],[0,60],[22,60],[-11,24],[11,24]],n=los(7,42,31),w=los(27,21,11).filter(q=>Math.hypot(q[0],q[1]-46)>44);const uit=[[-24,32],[24,32],[0,12],[0,44],[0,70],[-44,60],[44,60]];
    return w.map(q=>bol(...q,'water',8)).join('')+langs(s,n,p).map(q=>bol(...q,'suiker',10)).join('');},
  verbranden:p=>reactie(p,'koolstof',2),
  roesten(p){ // 12 ijzerdeeltjes en 6 × O₂ worden één nieuw rooster, om en om
    const sch=[];for(let y=0;y<4;y++)for(let x=0;x<6;x++)sch.push([(x-2.5)*21,-6+y*21,(x+y)%2]);
    const fe=sch.filter(q=>q[2]),ox=sch.filter(q=>!q[2]),f0=rij2(12,k=>[(k%4-1.5)*24+(Math.floor(k/4)%2?6:-6),26+Math.floor(k/4)*21]),o0=[[-62,-28],[-34,-62],[4,-76],[40,-58],[66,-22],[0,-32]];
    return fe.map((q,k)=>bol(mix(f0[k][0],q[0],p),mix(f0[k][1],q[1],p),'ijzer',11)).join('')+ox.map((q,k)=>{const o=o0[k>>1];return bol(mix(o[0]+(k%2?8:-8),q[0],p),mix(o[1],q[1],p),'zuurstof',8.5);}).join('');},
  bruisen(p){ // de groepjes in de tablet vallen uit elkaar; koolstofdioxide komt vrij
    const b=[[-48,62],[0,66],[48,62],[-26,30],[26,30]],vrij=[[-54,-28],[-6,-70],[52,-34],[-30,10],[34,8]],rest=[[-60,40],[-22,72],[24,74],[-4,44],[62,36]];
    return rij(5,i=>{const x=mix(b[i][0]+6,vrij[i][0],p),y=mix(b[i][1],vrij[i][1],p);return bol(mix(b[i][0]-12,rest[i][0],p),mix(b[i][1],rest[i][1],p),'tablet',11)+bol(mix(x+4,x-17,p),mix(y-15,y,p),'zuurstof',8)+bol(mix(x+12,x+17,p),mix(y+10,y,p),'zuurstof',8)+bol(x,y,'koolstof',10);});},
};
/* eenvoudige reactie: 6 deeltjes in een rooster + 6 × O₂ → 6 nieuwe groepjes van drie */
function reactie(p,kern){
  const n=6,bron=[[-24,44],[0,44],[24,44],[-12,64],[12,64],[0,24]],eind=[[-56,-34],[0,-62],[54,-32],[-52,30],[4,0],[46,42]],o=[[-64,-30],[-30,-58],[14,-72],[48,-44],[66,0],[-66,12]];
  return rij(n,i=>{const x=mix(bron[i][0],eind[i][0],p),y=mix(bron[i][1],eind[i][1],p),z=s=>[mix(o[i][0]+s*8,eind[i][0]+s*17,p),mix(o[i][1],eind[i][1],p)];return bol(...z(-1),'zuurstof',8.5)+bol(...z(1),'zuurstof',8.5)+bol(x,y,kern,11);});
}
const LEGENDA={smelten:[['water','waterdeeltje']],bevriezen:[['water','waterdeeltje']],verdampen:[['water','waterdeeltje']],breken:[['hout','houtdeeltje']],oplossen:[['water','waterdeeltje'],['suiker','suikerdeeltje']],verbranden:[['koolstof','koolstof'],['zuurstof','zuurstof']],roesten:[['ijzer','ijzer'],['zuurstof','zuurstof']],bruisen:[['tablet','rest van tablet'],['koolstof','koolstof'],['zuurstof','zuurstof']]};
export function veranderbeeld(id,p){
  const v=verandering(id),leg=LEGENDA[id],fase=p<=0?`Begin: ${v.begin}`:p>=1?`Eind: ${v.eind}`:'Bezig';
  const m=el(CX,CY,R,R,'#fff','#8397ab',2.4)+`<clipPath id="sn-rond"><circle cx="${CX}" cy="${CY}" r="${R-1}"/></clipPath><g clip-path="url(#sn-rond)">${MODEL[id](p)}</g>`;
  return tekening(SCENE[id](p)+m+txt(12,226,'model van',19,'start')+txt(12,248,'de deeltjes',19,'start')+leg.map(([k,n],i)=>el(21,312+i*28,8,8,KL[k],INK,1)+txt(36,318+i*28,n,19,'start')).join(''),`${v.naam}. ${fase}. Onder: een model van de deeltjes.`);
}
