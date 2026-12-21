/* Mierenlab – tekenen en bediening */
'use strict';
(() => {
const { SW, SH, NW, NH, ZWART, ROOD } = ML;
const cv = document.getElementById('veld'), ctx = cv.getContext('2d');
const BW=3072,BH=1536,GX=BW/SW,GY=BH/SH,NC=40,NY=72,NWpx=NW*NC,NHpx=NH*NC+NY;
const $=s=>document.querySelector(s), mini=$('#mini'), mx=mini.getContext('2d');
let vorigeMier=0,laatsteTik=null,graafstand='lopen',eenvoudigKaartje=false,retroTuin=false;
try{retroTuin=localStorage.getItem('mierenlab-tuin-beeld')==='retro';}catch{}
const stilBeeld=matchMedia('(prefers-reduced-motion: reduce)').matches;
let view='tuin', snelheid=1, pauze=true, geurZien=false, volgView=true, frame=0;
let cx=0,cy=0,schermW=0,schermH=0,zoom=1, pxratio=1, handZoom=false;
let cacheOpp, cacheNest=[null,null];
const art=new Map();
function beeld(p){if(!art.has(p)){const a=new Image();a.src=`beeld/${p}`;art.set(p,a)}const a=art.get(p);return a.complete&&a.naturalWidth?a:null;}
const gebiedNummer=()=>Number.isInteger(ML.S?.gebied)?ML.S.gebied:0;
const terrein=()=>GEBIEDEN[gebiedNummer()];
const retroHier=()=>retroTuin&&gebiedNummer()===0;
const lim=(n,a,b)=>Math.max(a,Math.min(b,n));
const eigenView=(g)=>g?.loc==='n'?(g.nest===ZWART?'zwart':'rood'):'tuin';
function maat(){return view==='tuin'?[BW,BH]:[NWpx,NHpx]}
const RANDZONE=34,RANDWACHT=125;
let scrollRand=true,randX=0,randY=0,randSinds=0,schermVullen=false;
try{scrollRand=localStorage.getItem('mierenlab-randscrollen')!=='uit';}catch{}
function wisRand(){randX=randY=0;randSinds=0;}
function richtingRand(e){
 if(!scrollRand||e.pointerType!=='mouse'||e.buttons||document.querySelector('dialog[open]')){wisRand();return;}
 const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 const richting=(p,b)=>p<RANDZONE?-(1-p/RANDZONE):p>b-RANDZONE?1-(b-p)/RANDZONE:0;
 const vx=lim(richting(x,r.width),-1,1),vy=lim(richting(y,r.height),-1,1);
 if(((!randX&&!randY)||Math.sign(vx)!==Math.sign(randX)||Math.sign(vy)!==Math.sign(randY))&&(vx||vy))randSinds=performance.now();
 randX=vx;randY=vy;
 if(!randX&&!randY)randSinds=0;
}
function randScroll(dt,t){
 if(document.querySelector('dialog[open]')){wisRand();return;}
 if(!scrollRand||(!randX&&!randY)||t-randSinds<RANDWACHT)return;
 const [w,h]=maat(),{width,height}=cv.getBoundingClientRect(),s=560*Math.max(0,Math.min(dt,40))/1000;
 const hw=width/(2*zoom),hh=height/(2*zoom),d=Math.max(1,Math.hypot(randX,randY));
 const x=lim(cx+randX*s/d,hw,w-hw),y=lim(cy+randY*s/d,hh,h-hh);
 if(x!==cx||y!==cy){volgView=false;cx=x;cy=y;}
}
const nativeVolledig=()=>document.fullscreenElement||document.webkitFullscreenElement;
function statusVolledig(){
 const aan=!!nativeVolledig()||schermVullen,b=$('#bVolledig');
 b.textContent=aan?'Verlaat volledig scherm':'Volledig scherm';b.setAttribute('aria-pressed',String(aan));wisRand();
}
async function wisselVolledig(){
 const doc=document,root=doc.documentElement;
 if(nativeVolledig()){
   const uit=doc.exitFullscreen||doc.webkitExitFullscreen;if(uit)try{await uit.call(doc);}catch{}
 }else if(schermVullen){
   schermVullen=false;root.classList.remove('spelvullend');
 }else{
   try{const aan=root.requestFullscreen||root.webkitRequestFullscreen;if(!aan)throw Error('fullscreen');await aan.call(root);}
   catch{schermVullen=true;root.classList.add('spelvullend');}
 }
 statusVolledig();
}
function venster(){
  const r=cv.getBoundingClientRect();schermW=r.width;schermH=r.height;
  pxratio=Math.min(2,window.devicePixelRatio||1);
  const a=Math.round(schermW*pxratio),b=Math.round(schermH*pxratio);
  if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b;}
  const klassiek=view==='tuin'&&retroHier();zoom=(klassiek?Math.max(.66,Math.min(1.35,schermW/935)):Math.max(.82,Math.min(1.6,schermW/690)))*(handZoom?1.38:1);
  const [ww,hh]=maat(), g=ML.geel();
  if((volgView||!cx)&&g&&eigenView(g)===view){cx=g.x*(view==='tuin'?GX:NC);cy=g.y*(view==='tuin'?GY:NC)+(view==='tuin'?0:NY);}
  if(!cx&&!cy&&view!=='tuin'){const n=ML.S.kol[view==='zwart'?0:1].nest;cx=n.kx*NC;cy=NY+n.ky*NC;}
  cx=lim(cx||ww/2,schermW/(2*zoom),ww-schermW/(2*zoom));
  cy=lim(cy||hh/2,schermH/(2*zoom),hh-schermH/(2*zoom));
  ctx.setTransform(pxratio*zoom,0,0,pxratio*zoom,pxratio*(schermW/2-cx*zoom),pxratio*(schermH/2-cy*zoom));
  ctx.imageSmoothingEnabled=false;
}
const dichtbij=(x,y,n=80)=>Math.abs(x-cx)<schermW/(2*zoom)+n&&Math.abs(y-cy)<schermH/(2*zoom)+n;
function sprite(g,n,x,y,s,r=0){
  const a=beeld('sprites/'+n+'.png');if(!a)return false;
  g.save();g.translate(x,y);if(r)g.rotate(r);g.drawImage(a,-s/2,-s/2,s,s);g.restore();return true;
}
function stip(g,x,y,r,kleur){g.fillStyle=kleur;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
function gat(g,x,y,k){
  if(!sprite(g,'nestingang',x,y,104))stip(g,x,y,15,'#312010');
  g.strokeStyle=k?'#eb7358':'#e1e4dc';g.lineWidth=3;g.beginPath();g.arc(x,y,32,0,Math.PI*2);g.stroke();
}
function maakKaart(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function tuinBasis(){
  const S=ML.S,O=S.opp,T=terrein(),retro=retroHier(),a=retro?null:beeld(T.id+'.webp'), klaar=art.size&&!!a,openingen=S.kol.map(k=>k.nest.noodUitgangen?.length||0).join(',')+':'+O.kuilen.length;
  const sprites=['nestingang','mierenleeuw-trechter','kiezel','stenen'].map(n=>!!beeld('sprites/'+n+'.png')).join(',');
  if(cacheOpp?.S===S&&cacheOpp.klaar===klaar&&cacheOpp.sprites===sprites&&cacheOpp.openingen===openingen&&cacheOpp.retro===retro)return cacheOpp.c;
  const c=maakKaart(BW/2,BH/2),g=c.getContext('2d');g.scale(.5,.5);
  if(retro)RETROTERREIN.tegelBasis(g,S,BW,BH,SW,SH,GX,GY);
  else{g.fillStyle=['#72673b','#1f5951','#506b72','#5b686e'][gebiedNummer()];g.fillRect(0,0,BW,BH);if(a)g.drawImage(a,0,0,BW,BH);}
  for(let i=0;i<SW*SH;i++)if(!retro&&O.rots[i]&&(!Number.isInteger(S.gebied)||!a)){
    const x=(i%SW+.5)*GX,y=((i/SW|0)+.5)*GY;
    if(!sprite(g,i%8?'kiezel':'stenen',x,y,38,(i%7)/3))stip(g,x,y,13,'#898a83');
  }
  for(const p of O.kuilen)if(!sprite(g,'mierenleeuw-trechter',p.x*GX,p.y*GY,2.4*p.r*GX))stip(g,p.x*GX,p.y*GY,33,'#63442a');
  const uitgang=retro?RETROTERREIN.opening:gat;
  for(const k of S.kol){uitgang(g,k.ingang.x*GX,k.ingang.y*GY,k.c);for(const q of k.nest.noodUitgangen||[])uitgang(g,q.x*GX,q.y*GY,k.c);}
  cacheOpp={S,klaar,sprites,openingen,retro,c};return c;
}
function gangVorm(N,rand=0){
  const vorm=new Path2D(),is=(x,y)=>x>=0&&x<NW&&y>=0&&y<NH&&!!N.gang[y*NW+x];
  const px=(x,y)=>x*NC+NC/2+((x*13+y*7)%7-3)*1.5;
  const py=(x,y)=>NY+y*NC+NC/2+((x*7+y*11)%7-3)*1.4;
  function ovaal(x,y,rx,ry){vorm.moveTo(x+rx,y);vorm.ellipse(x,y,rx,ry,0,0,Math.PI*2);}
  function brug(x,y,xx,yy,w){
   const d=Math.hypot(xx-x,yy-y),dx=(yy-y)/d*w,dy=-(xx-x)/d*w;
   vorm.moveTo(x+dx,y+dy);vorm.lineTo(xx+dx,yy+dy);vorm.lineTo(xx-dx,yy-dy);vorm.lineTo(x-dx,y-dy);vorm.closePath();
  }
  for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){
   if(!is(x,y))continue;
   const graad=[[-1,0],[1,0],[0,-1],[0,1]].filter(([dx,dy])=>is(x+dx,y+dy)).length;
   const xx=px(x,y),yy=py(x,y),r=(graad>=3?18:12)+((x*5+y)%4);
   ovaal(xx,yy,r+rand,r+rand*.88);
   if(is(x+1,y))brug(xx,yy,px(x+1,y),py(x+1,y),r-1+rand);
   if(is(x,y+1))brug(xx,yy,px(x,y+1),py(x,y+1),r-1+rand);
   if(is(x+1,y)&&is(x+1,y+1)&&is(x,y+1)){
    ovaal((x+1)*NC,NY+(y+1)*NC,22+rand,22+rand);
   }
   if(y===0&&(x===N.ix||(N.noodUitgangen||[]).some(e=>e.ix===x)))brug(xx,yy,xx,NY-5,10+rand);
  }
  return vorm;
}
function tunnelBasis(c){
  const N=ML.S.kol[c].nest, grond=beeld(c?'nest-rood-grond.webp':'nest-donker-grond.webp'),vloer=beeld('tegels/'+(c?'vloer-klei':'vloer-zand')+'.png');
  const oud=cacheNest[c],openingen=(N.noodUitgangen||[]).length;
  if(oud?.N===N&&oud.cellen===N.cellen&&oud.grond===grond&&oud.vloer===vloer&&oud.openingen===openingen)return oud.b;
  const b=maakKaart(NWpx/2,NHpx/2), g=b.getContext('2d');g.scale(.5,.5);
  g.fillStyle=c?'#4b231a':'#362317';g.fillRect(0,0,NWpx,NHpx);
  if(grond)g.drawImage(grond,0,NY,NWpx,NHpx-NY);
  g.fillStyle=ML.S.gebied?'#405150':'#304a20';g.fillRect(0,0,NWpx,NY);
  g.fillStyle=ML.S.gebied?'#838881':'#7b8942';g.fillRect(0,NY-13,NWpx,13);
  const vloerpad=gangVorm(N),rand=gangVorm(N,4),schaduw=gangVorm(N,7);
  g.fillStyle=c?'#5c3228':'#5a3b22';g.fill(schaduw);
  g.fillStyle=c?'#ac6347':'#aa7843';g.fill(rand);
  g.fillStyle=vloer?g.createPattern(vloer,'repeat'):(c?'#a9583c':'#bd8a55');
  g.fill(vloerpad);
  if(c){g.fillStyle='rgba(232,133,78,.12)';g.fill(vloerpad);}
  for(let i=0;i<NW*NH;i++)if(N.steen[i]&&!N.gang[i]){
    const x=(i%NW+.5)*NC,y=(i/NW|0)*NC+NY+NC/2;
    if(!sprite(g,'kiezel',x,y,35,(i%6)/2))stip(g,x,y,13,'#84827d');
  }
  gat(g,(N.ix+.5)*NC,NY-14,c);
  for(const p of N.noodUitgangen||[])gat(g,(p.ix+.5)*NC,NY-14,c);
  cacheNest[c]={N,cellen:N.cellen,grond,vloer,b,openingen,vloerpad};return b;
}
function tekenMier(a,x,y){
  if(!dichtbij(x,y))return;
  const geel=a.id===ML.S.geel,k=a.kaste==='s',n=geel?'speler-goud':a.c?'soldaat-rood':'werkster-donker';
  const s=k?42:34,d=stilBeeld?0:Math.sin(a.fase)*.57;
  if(k){ctx.save();ctx.translate(x,y);ctx.rotate(a.hoek);ctx.strokeStyle=a.c?'#ef8c63':'#b9d1c5';ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(-2,-12);ctx.lineTo(3,-9);ctx.lineTo(-2,-6);ctx.moveTo(-2,6);ctx.lineTo(3,9);ctx.lineTo(-2,12);ctx.stroke();ctx.restore();}
  if(geel){ctx.strokeStyle='#ffea69';ctx.shadowColor='#172119';ctx.shadowBlur=2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,20,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;}
  if(view==='tuin'&&retroHier()){RETROTERREIN.ant(ctx,x,y,a.hoek,geel?'goud':a.c?'rood':'donker',k,stilBeeld?0:a.fase);}
  else if(!sprite(ctx,n,x,y+d,s,a.hoek)){
    ctx.save();ctx.translate(x,y);ctx.rotate(a.hoek);const kleur=geel?'#f7d946':a.c?'#d65138':'#24232a';
    ctx.strokeStyle=kleur;ctx.lineWidth=2;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*4-4,-6);ctx.lineTo(i*4,0);ctx.lineTo(i*4-4,6);ctx.stroke();}
    stip(ctx,-5,0,4,kleur);stip(ctx,0,0,3,kleur);stip(ctx,5,0,3,kleur);ctx.restore();
  }
  if(a.draagt)stip(ctx,x+Math.cos(a.hoek)*13,y+Math.sin(a.hoek)*13,3.8,'#b9ec71');
  if(a.vecht&&(stilBeeld||frame%24<12))stip(ctx,x+10,y-8,3,'#ffb355');
  if(ML.S.volgers.has(a.id))stip(ctx,x,y-14,2.5,'#ffdf53');
}
function deurtje(g,p,label,open,ch){
  const x=p[0]*BW,y=p[1]*BH;
  g.fillStyle='rgba(19,27,24,.87)';g.fillRect(x-61,y-22,122,44);
  g.strokeStyle=open?'#d6ee8c':'#e7b961';g.lineWidth=2;g.strokeRect(x-61,y-22,122,44);
  g.textAlign='center';g.fillStyle='#ffefc8';g.font='600 14px system-ui';g.fillText(ch||label,x,y+5);g.textAlign='left';
}
function tekenTuin(){
  const S=ML.S,O=S.opp,T=terrein();
  ctx.drawImage(tuinBasis(),0,0,BW,BH);
  const x0=lim(Math.floor((cx-schermW/zoom/2)/GX)-1,0,SW-1),x1=lim(Math.ceil((cx+schermW/zoom/2)/GX)+1,0,SW-1);
  const y0=lim(Math.floor((cy-schermH/zoom/2)/GY)-1,0,SH-1),y1=lim(Math.ceil((cy+schermH/zoom/2)/GY)+1,0,SH-1);
  if(geurZien)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*SW+x;const a=O.spoor[0][i],b=O.spoor[1][i],c=O.alarm[0][i]+O.alarm[1][i];
    if(a+b+c<.22)continue;ctx.fillStyle=a>b?'rgba(181,236,101,.26)':'rgba(226,112,83,.26)';ctx.fillRect(x*GX,y*GY,GX,GY);}
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*SW+x,v=O.voer[i];if(!v)continue;
    for(let k=0;k<Math.min(3,v);k++){const xx=(x+.31+((i*71+k*23)%32)/92)*GX,yy=(y+.34+((i*17+k*19)%28)/90)*GY;
      if(retroHier()){
       ctx.fillStyle='#213522';ctx.fillRect(Math.floor(xx/2)*2-4,Math.floor(yy/2)*2-4,9,9);
       ctx.fillStyle='#86b858';ctx.fillRect(Math.floor(xx/2)*2-3,Math.floor(yy/2)*2-3,6,6);
      }else{stip(ctx,xx,yy,4.4,'#40501c');stip(ctx,xx-1,yy-1,3.1,'#c8ed76');}}}
  for(const p of O.kuilen)if(dichtbij(p.x*GX,p.y*GY))sprite(ctx,'mierenleeuw-larve',p.x*GX,p.y*GY,26,.1);
  if(S.rups)sprite(ctx,'rups',S.rups.x*GX,S.rups.y*GY,110,S.rups.hoek||0);
 if(S.bladluis)sprite(ctx,'bladluis',S.bladluis.x*GX,S.bladluis.y*GY,65);
 if(S.dierAanval){
   const d=ML.dierDoelen().find(x=>x.soort===S.dierAanval.soort&&x.i===S.dierAanval.i);
   if(d){const x=d.x*GX,y=d.y*GY;ctx.strokeStyle='#ffde71';ctx.lineWidth=2;ctx.beginPath();
    ctx.ellipse(x,y,58,43,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#402520';ctx.fillRect(x-30,y-54,60,5);ctx.fillStyle='#ffc56c';ctx.fillRect(x-30,y-54,60*d.hp/d.max,5);}
 }
  for(const a of S.mieren)if(a.hp>0&&a.loc==='o')tekenMier(a,a.x*GX,a.y*GY);
  if(S.spin&&dichtbij(S.spin.x*GX,S.spin.y*GY)){const P=S.spin;
    if(!sprite(ctx,'spin',P.x*GX,P.y*GY,117,P.hoek))stip(ctx,P.x*GX,P.y*GY,21,'#281714');
    ctx.fillStyle='#701d18';ctx.fillRect(P.x*GX-24,P.y*GY-46,48,4);
    ctx.fillStyle='#f9a56d';ctx.fillRect(P.x*GX-24,P.y*GY-46,48*P.hp/P.max,4);}
  const G=S.gebeurtenis;
  if(G?.soort==='maaier'){const y=G.y0*GY,h=(G.y1-G.y0+1)*GY;
    ctx.fillStyle='rgba(205,61,31,.27)';ctx.fillRect(0,y,BW,h);
    if(G.t>70){ctx.fillStyle='#ae3525';ctx.fillRect(G.x*GX-50,y,70,h);}}
  if(G?.soort==='voet')for(const q of G.stappen){
    ctx.fillStyle=q.neer?'rgba(20,15,12,.27)':'rgba(20,15,12,.49)';
    ctx.beginPath();ctx.ellipse(q.x*GX,q.y*GY,116,75,.18,0,Math.PI*2);ctx.fill();}
  if(S.regen>0){ctx.fillStyle='rgba(48,83,133,.25)';ctx.fillRect(0,0,BW,BH);if(!stilBeeld){ctx.strokeStyle='rgba(206,232,248,.53)';ctx.lineWidth=1.2;ctx.beginPath();for(let i=0;i<38;i++){const x=cx-schermW/(2*zoom)+((i*113+frame*4)%1000),y=cy-schermH/(2*zoom)+((i*173+frame*11)%650);ctx.moveTo(x,y);ctx.lineTo(x-6,y+19);}ctx.stroke();}}
  if(campagne){if(T.terug)deurtje(ctx,T.terug,GEBIEDEN[gebiedNummer()-1].naam,true,'← '+GEBIEDEN[gebiedNummer()-1].naam);
    if(T.vooruit)deurtje(ctx,T.vooruit,GEBIEDEN[gebiedNummer()+1].naam,nieuwGebiedOpen(),'→ '+GEBIEDEN[gebiedNummer()+1].naam);}
}
function tekenNest(c){
  const k=ML.S.kol[c], N=k.nest;ctx.drawImage(tunnelBasis(c),0,0,NWpx,NHpx);
  for(let i=0;i<NW*NH;i++)if(N.graaf[i]>0&&!N.gang[i]){
    const x=(i%NW)*NC,y=(i/NW|0)*NC+NY;
    if(dichtbij(x,y)){const r=Math.min(11,2+N.graaf[i]*7);ctx.fillStyle='rgba(205,158,99,'+Math.min(.5,N.graaf[i]*.7)+')';ctx.beginPath();ctx.ellipse(x+NC/2,y+NC/2,r,r*.75,0,0,Math.PI*2);ctx.fill();}}
  if(Number.isFinite(N.waterlijn)){
    const water=NY+N.waterlijn*NC;
    ctx.save();ctx.clip(cacheNest[c].vloerpad);
    for(let i=0;i<NW*NH;i++)if(N.gang[i]&&N.dE[i]>=0){
      const x=(i%NW)*NC,y=NY+(i/NW|0)*NC;const a=Math.max(y,water);
      if(a<y+NC&&dichtbij(x,y)){ctx.fillStyle='rgba(42,142,193,.63)';ctx.fillRect(x,a,NC,y+NC-a);if(a===water){ctx.fillStyle='#aae2ed';ctx.fillRect(x,a,NC,2);}}
    }
    ctx.restore();
  }
  const x=(N.kx+.5)*NC,y=NY+(N.ky+.5)*NC;
  const d=ML.invoer.doel;
  if(d?.route?.length&&d.modus!=='lopen'&&ML.geel()?.nest===c){
    ctx.save();ctx.strokeStyle='#eac27a';ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();
    const a=ML.geel();ctx.moveTo(a.x*NC,NY+a.y*NC);
    for(const i of d.route)ctx.lineTo((i%NW+.5)*NC,NY+((i/NW|0)+.5)*NC);
    ctx.stroke();ctx.restore();
  }
  const plekken=[];
  for(let j=N.ky-2;j<=N.ky+2;j++)for(let i=N.kx-4;i<=N.kx+4;i++)if(N.gang[j*NW+i]&&(i!==N.kx||j!==N.ky))plekken.push([(i+.5)*NC,NY+(j+.5)*NC]);
  for(let i=0;i<Math.min(k.broed.length,plekken.length*2);i++){const [bx,by]=plekken[i%plekken.length];const fase=k.broed[i].fase;
    if(fase===1){if(!sprite(ctx,'broed',bx,by,21))stip(ctx,bx,by,4,'#faf5d8');}
    else stip(ctx,bx+(i%2?7:-7),by+(i%3)*3, fase===0?3.5:5,'#fff0c9');}
  const ox=(N.opslagx+.5)*NC,oy=NY+(N.opslagy+.5)*NC;
  if(k.voer>0)for(let i=0;i<Math.min(12,Math.ceil(k.voer/4));i++)stip(ctx,ox-8+(i%4)*5,oy-7+Math.floor(i/4)*6,2.6,'#cfed87');
  if(k.koningin.leeft){if(!sprite(ctx,'koningin',x,y,102,c?Math.PI:0))stip(ctx,x,y,18,c?'#921f13':'#25212a');
    ctx.fillStyle='#2e2016';ctx.fillRect(x-31,y-33,62,5);ctx.fillStyle=c?'#ef937c':'#f8db6b';ctx.fillRect(x-31,y-33,62*k.koningin.hp/k.koningin.max,5);}
  for(const a of ML.S.mieren)if(a.hp>0&&a.loc==='n'&&a.nest===c)tekenMier(a,a.x*NC,NY+a.y*NC);
}
function tekenDuel(){
 const d=ML.S.duel, paneel=$('#duel'), g=ML.geel();
 if(!d||$('#wereldKaart').open||$('#start').open){paneel.hidden=true;return;}
 const tegen=ML.S.mieren.find(a=>a.id===d.rivaal),speler=ML.S.mieren.find(a=>a.id===d.speler);
 const loc=speler||tegen||g;
 if(!loc||eigenView(loc)!==view){paneel.hidden=true;return;}
 paneel.hidden=false;paneel.dataset.klap=stilBeeld||ML.S.t-d.slag>4?'':d.klap||'';
 $('#duelKop').textContent=d.uitslag||'Mierenduel';
 $('#duelGeel').style.width=(d.gHp/d.gMax*100)+'%';
 $('#duelRood').style.width=(d.rHp/d.rMax*100)+'%';
 $('#duelGWaarde').textContent=Math.ceil(d.gHp)+' / '+d.gMax;$('#duelRWaarde').textContent=Math.ceil(d.rHp)+' / '+d.rMax;
 $('#duelRNaam').textContent=d.tegenKaste==='s'?'Rode soldaat':'Rode werkster';
}
function tekenEenvoudigKaartje(){
 const w=mini.width,h=mini.height,S=ML.S,O=S.opp;
 mx.fillStyle='#17231f';mx.fillRect(0,0,w,h);
 // Cyan dots are food; ring shapes mark openings, animal symbols have warm colors.
 for(let i=0;i<SW*SH;i++)if(O.voer[i]>0)stip(mx,((i%SW)+.5)/SW*w,((i/SW|0)+.5)/SH*h,1.05,'#7bdef6');
 for(const k of S.kol)for(const e of [k.ingang,...(k.nest.noodUitgangen||[])]){
  const x=e.x/SW*w,y=e.y/SH*h;stip(mx,x,y,4.1,'#17231f');mx.strokeStyle=k.c?'#ff8b79':'#e5e9d8';mx.lineWidth=1.6;
  mx.beginPath();mx.arc(x,y,3.8,0,Math.PI*2);mx.stroke();
 }
 for(const d of ML.dierDoelen()){
   const x=d.x/SW*w,y=d.y/SH*h;
   mx.fillStyle=mx.strokeStyle=d.soort==='spin'?'#ffcb71':d.soort==='rups'?'#bfdd77':d.soort==='bladluis'?'#e1aeef':'#ffa585';mx.lineWidth=1.5;
   if(d.soort==='spin'){
     mx.beginPath();mx.moveTo(x-3,y-3);mx.lineTo(x+3,y+3);mx.moveTo(x-3,y+3);mx.lineTo(x+3,y-3);mx.stroke();
   }else if(d.soort==='mierenleeuw'){
     mx.beginPath();mx.moveTo(x,y-4);mx.lineTo(x+4,y);mx.lineTo(x,y+4);mx.lineTo(x-4,y);mx.closePath();mx.fill();
   }else if(d.soort==='rups'){
     mx.fillRect(x-4,y-1.6,8,3.2);
   }else stip(mx,x,y,2.1,'#e1aeef');
 }
}
function tekenMini(){
  if(eenvoudigKaartje){tekenEenvoudigKaartje();return;}
  const [ww,hh]=maat(), w=mini.width,h=mini.height;
  mx.imageSmoothingEnabled=true;mx.drawImage(view==='tuin'?tuinBasis():tunnelBasis(view==='zwart'?0:1),0,0,w,h);
  mx.strokeStyle='#f9e36f';mx.lineWidth=1.5;mx.strokeRect((cx-schermW/(2*zoom))/ww*w,(cy-schermH/(2*zoom))/hh*h,schermW/zoom/ww*w,schermH/zoom/hh*h);
  const g=ML.geel();
  if(g&&eigenView(g)===view)stip(mx,g.x*(view==='tuin'?GX:NC)/ww*w,(g.y*(view==='tuin'?GY:NC)+(view==='tuin'?0:NY))/hh*h,2.7,'#fff591');
  if(view==='tuin'&&campagne)for(const p of [terrein().terug,terrein().vooruit].filter(Boolean))stip(mx,p[0]*w,p[1]*h,2.7,'#fff');
}
// ------------------------------------------------------------------ paneel bijwerken
const fmt = (n) => Math.floor(n).toLocaleString('nl-NL');
function balk(el, v, max) { el.style.width = Math.max(0, Math.min(100, v / max * 100)) + '%'; }
function paneel() {
  const S = ML.S, z = ML.telKolonie(ZWART), r = ML.telKolonie(ROOD), g = ML.geel();
  $('#zW').textContent = fmt(z.werksters); $('#zS').textContent = fmt(z.soldaten);
  $('#zE').textContent = z.eieren; $('#zL').textContent = z.larven; $('#zP').textContent = z.poppen;
  $('#zV').textContent = fmt(z.voer); $('#zC').textContent = fmt(z.totaal + z.eieren + z.larven + z.poppen) + ' / ' + fmt(z.cap);
  balk($('#zQ'), z.koningin.hp, z.koningin.max);
  $('#rT').textContent = fmt(r.totaal); $('#rS').textContent = fmt(r.soldaten); balk($('#rQ'), r.koningin.hp, r.koningin.max);
  $('#gHp').style.width = g ? (g.hp / g.max * 100) + '%' : '0%';
  const d=S.eetDrempel??35;
  $('#eetMark').style.left=d+'%';$('#eetWaarde').textContent=d===0?'uit':d+'%';
  if(document.activeElement!==$('#eetDrempel'))$('#eetDrempel').value=d;
  $('#bDier').textContent=S.dierAanval?'Stop groepsaanval (J)':'Val dier aan (J)';
  const pct=wereld?.vakken?.[wereld.actief]?.broedPct||0;
  $('#zBroedInstelling').hidden=!wereld;
  if(document.activeElement!==$('#zBroedPct'))$('#zBroedPct').value=pct;
  $('#zBroedWaarde').textContent=pct+'%';
  const rest=100-pct,soldaten=Math.round(rest*(S.kol[0].instel.soldaat||0));
  $('#zVerdeling').textContent=(rest-soldaten)+'% werksters · '+soldaten+'% soldaten · '+pct+'% voortplanters';
  $('#gRol').textContent=g?(g.kaste==='s'?'Soldaat':'Werkster'):'—';
  $('#gWaar').textContent = !g ? '—' : g.loc === 'o' ? (terrein().naam + (g.draagt ? ', draagt voedsel' : '')) : g.nest === ZWART ? 'in het eigen nest' : 'in het rode nest!';
  $('#gVolg').textContent = S.volgers.size;
  $('#bSpoor').classList.toggle('aan', S.geurspoor);
  const m = Math.floor(S.t / 20 / 60), s = Math.floor(S.t / 20) % 60;
  $('#tijd').textContent = m + ':' + String(s).padStart(2, '0');
  $('#zKaste').value = Math.round(S.kol[ZWART].instel.soldaat * 100); $('#zKasteW').textContent = Math.round(S.kol[ZWART].instel.soldaat * 100) + '% soldaten';
}
function nieuwsRegel(t, soort) {
  const l = $('#nieuws'), d = document.createElement('li');
  d.textContent = t; d.className = soort || 'info';
  l.prepend(d); while (l.children.length > 30) l.lastChild.remove();
  if (soort === 'slecht' || soort === 'goed') { const b = $('#melding'); b.textContent = t; b.className = 'toon ' + soort; clearTimeout(b._t); b._t = setTimeout(() => { b.className = ''; }, 3500); }
}
ML.luister(nieuwsRegel);

// gedrag (driehoek als drie schuiven die samen 100% zijn)
function zetGedrag(welk, v) {
  const I = ML.S.kol[ZWART].instel, keys = ['zoek', 'graaf', 'zorg'];
  v = v / 100; const rest = keys.filter((k) => k !== welk), som = I[rest[0]] + I[rest[1]];
  I[welk] = v;
  for (const k of rest) I[k] = som > 0 ? (1 - v) * I[k] / som : (1 - v) / 2;
  toonGedrag();
}
function toonGedrag() {
  const I = ML.S.kol[ZWART].instel;
  for (const k of ['zoek', 'graaf', 'zorg']) { $('#g_' + k).value = Math.round(I[k] * 100); $('#w_' + k).textContent = Math.round(I[k] * 100) + '%'; }
}

// ------------------------------------------------------------------ geluid
let au = null, geluidAan = true;
function initAudio() { if (!au) { try { au = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* */ } } else if (au.state === 'suspended') au.resume(); }
function toon(f1, f2, dur, type, vol) {
  if (!au || !geluidAan) return;
  const o = au.createOscillator(), gn = au.createGain(), t = au.currentTime;
  o.type = type || 'square'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
  gn.gain.setValueAtTime(vol || 0.06, t); gn.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(gn); gn.connect(au.destination); o.start(t); o.stop(t + dur + 0.02);
}
function ruis(dur, vol) {
  if (!au || !geluidAan) return;
  const b = au.createBuffer(1, au.sampleRate * dur, au.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = au.createBufferSource(), gn = au.createGain(); s.buffer = b; gn.gain.value = vol || 0.05; s.connect(gn); gn.connect(au.destination); s.start();
}
const GELUID = { hap: () => toon(300, 80, 0.15, 'sawtooth'), pak: () => toon(600, 900, 0.07), gevecht: () => toon(900, 500, 0.04, 'square', 0.03),
  dood: () => toon(400, 60, 0.5, 'triangle', 0.08), spin: () => toon(120, 90, 0.6, 'sawtooth', 0.05), regen: () => ruis(1.5, 0.05), maaier: () => toon(90, 110, 1.4, 'sawtooth', 0.05),
  stamp: () => toon(80, 40, 0.25, 'sine', 0.2), rekruteer: () => { toon(500, 700, 0.08); setTimeout(() => toon(700, 1000, 0.08), 90); }, alarm: () => { toon(700, 600, 0.12); setTimeout(() => toon(700, 600, 0.12), 180); },
  graaf: () => toon(200, 150, 0.03, 'square', 0.02) };


// Strategic 12 × 16 map; one detailed active simulation plus strategic background economies.
let wereld=null,gekozenVak=0,wereldDetails={},wereldClock=0,wereldUitslag=null,werkbank='lopen',wereldPlat=false;
const wereldCanvas=$('#wereldMaquette');
let uitzendVak=null;
function bronVak(){return wereld.vakken[uitzendVak]?.zwartLeeft?uitzendVak:wereld.actief;}
const WERELDSLEUTEL='mierenlab-volledig-v1';
const wereldID=()=>wereld?.actief;
const vakNaam=(id)=>{const a=wereld.vakken[id];return GEBIEDEN[a.gebied].naam+' · rij '+(Math.floor(id/12)+1)+', kolom '+(id%12+1)};
const vakKleur=v=>v.zwart&&v.rood?'strijd':v.zwart?'zwart':v.rood?'rood':v.gebied?'huis':'tuin';
function wijzigWereldTekst(t){const a=$('#wereldMelding');a.textContent=t;}
function toonWereld(){
 if(!wereld)return;
 const grid=$('#wereldGrid'),w=wereld;
 grid.hidden=!wereldPlat;wereldCanvas.hidden=wereldPlat;
 $('#kaartRuimtelijk').setAttribute('aria-pressed',String(!wereldPlat));$('#kaartPlat').setAttribute('aria-pressed',String(wereldPlat));
 if(!grid.children.length){
  for(let id=0;id<192;id++){const b=document.createElement('button');b.type='button';b.dataset.vak=id;b.tabIndex=-1;
    b.addEventListener('click',()=>selecteerVak(id));b.addEventListener('dblclick',()=>openWereldVak(id));grid.append(b);}
 }
 for(let id=0;id<w.vakken.length;id++){
  const v=w.vakken[id],b=grid.children[id],k=vakKleur(v);
  b.className=k+(id===w.actief?' actief':'')+(id===gekozenVak?' gekozen':'');
  b.tabIndex=id===gekozenVak?0:-1;
  b.textContent=id===w.actief?'⊙':k==='strijd'?'⚔':k==='zwart'?'●':k==='rood'?'◆':v.gebied?'·':'';
  b.title=vakNaam(id)+' · '+({strijd:'betwist',zwart:'zwart',rood:'rood',huis:'onbezet huis',tuin:'onbezette tuin'}[k]);
  b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(id===gekozenVak));
 }
 const vak=w.vakken[gekozenVak],bron=bronVak(),act=w.vakken[bron];
 const binnen=w.vakken.filter(x=>x.gebied>0),huis=binnen.filter(x=>x.zwart>0&&x.rood===0).length;
 const rood=w.vakken.filter(x=>x.rood>0).length;
 $('#wereldTitel').textContent=w.scenario==='snel'?'Wereldkaart · Snelle start':'Wereldkaart · huis en tuin';
 $('#wereldStat').textContent='Zwarte vakken '+w.vakken.filter(x=>x.zwartLeeft).length+' · Huis '+huis+'/'+binnen.length+' · Rode vakken '+rood+' · In de lucht '+w.vluchten.length;
 $('#wereldKeuze').textContent=vakNaam(gekozenVak)+' · zwart '+Math.round(vak.zwart)+' · rood '+Math.round(vak.rood)+' · voorraad '+Math.round(vak.voer||0);
 $('#wereldOpen').disabled=!WERELD.magOpenen(w,gekozenVak);
 const k=$('#wereldPct');k.disabled=!vak.zwartLeeft;if(document.activeElement!==k)k.value=vak.broedPct||0;
 $('#wereldPctWaarde').textContent=(vak.broedPct||0)+'%';
 $('#wereldKweek').disabled=!vak.zwartLeeft;
 $('#wereldKweek').setAttribute('aria-pressed',String((vak.broedPct||0)>0));
 $('#wereldKweek').textContent=vak.broedPct>0?'Stop kweek':'Start kweek (40%)';
 $('#wereldBroed').textContent='Mannetjes '+(vak.mannetjes||0)+' · Jonge koninginnen '+(vak.jongeKoninginnen||0)+' · Bevrucht en klaar '+(vak.koninginnen||0);
 $('#wereldParen').disabled=!WERELD.kanParen(w,gekozenVak);
 $('#wereldBronKies').disabled=!vak.zwartLeeft;
 $('#wereldBronKies').setAttribute('aria-pressed',String(uitzendVak===gekozenVak));
 $('#wereldStuur').disabled=!WERELD.kanSturen(w,bron,gekozenVak);
 $('#wereldBron').textContent='Vertrekvak: '+vakNaam(bron)+' · klaar om te sturen: '+(act.koninginnen||0)+'.';
 $('#wereldKweekInfo').textContent=vak.paarRonde?'Paringsvlucht bezig · nog '+Math.max(0,vak.paarRonde.klaar-w.tijd)+' spelseconden.'
    :vak.broedPct>0&&vak.zwartLeeft?'De kweek wacht op nieuwe geboortes, voedsel en ruimte in het nest.':'';
 if(!wereldPlat)WERELDBEELD.teken(wereldCanvas,w,gekozenVak);
}
function selecteerVak(id,focus=false){
 if(!wereld||id<0||id>=192)return;
 gekozenVak=id;toonWereld();if(focus)focusWereld();
}
function koninginMelding(tekst){
 wijzigWereldTekst(tekst);
 if(!$('#wereldKaart').open)nieuwsRegel(tekst,'goed');
}
function stelBroedIn(id,pct){
 if(!wereld||!WERELD.setKweek(wereld,id,+pct))return false;
 if(id===wereld.actief&&ML.S.kol[0])ML.S.kol[0].broedTeller=0;
 toonWereld();return true;
}
ML.zetBroedDeel(k=>{
 if(!wereld||!wereld.lokaalBroed)return false;
 const v=wereld.vakken[wereld.actief],pct=v.broedPct||0;
 if(!pct){k.broedTeller=0;return false;}
 k.broedTeller=(k.broedTeller||0)+pct;
 if(k.broedTeller<100)return false;
 k.broedTeller-=100;
 if(k.voer<WERELD.BROEDKOST)return false;
 const sexe=WERELD.registreerBroeder(wereld,wereld.actief);
 if(!sexe)return false;
 k.voer-=WERELD.BROEDKOST;
 if(sexe==='koningin')koninginMelding('Een jonge koningin is geboren bij '+vakNaam(wereld.actief)+'.');
 return true;
});
function syncActief(){
 if(!wereld||!ML.S)return;
 const z=ML.telKolonie(0),r=ML.telKolonie(1);
 WERELD.synchroniseer(wereld,wereld.actief,{zwart:ML.S.kol[0].koningin.leeft?z.totaal:0,rood:ML.S.kol[1].koningin.leeft?r.totaal:0,zwartLeeft:ML.S.kol[0].koningin.leeft,roodLeeft:ML.S.kol[1].koningin.leeft,voer:ML.S.kol[0].voer});
}
function vangVak(id){
 if(ML.S.kol[0].koningin.leeft)wereldDetails[id]=ML.opslaan();
 else delete wereldDetails[id];
}
function openWereldVak(id){
 if(!wereld||!WERELD.magOpenen(wereld,id)){wijzigWereldTekst('Je kunt pas spelen als een zwarte koningin er is aangekomen.');return false;}
 if(id!==wereld.actief){
   syncActief();vangVak(wereld.actief);
   const drempel=ML.S.eetDrempel;
   wereld.actief=id;uitzendVak=null;
   const v=wereld.vakken[id];
   if(wereldDetails[id])ML.laden(wereldDetails[id]);
   else ML.nieuwSpel({niveau:wereld.niveau,gebied:v.gebied,seed:(wereld.seed+id*1979)|1});
   ML.vertaalStrategie({zwart:v.zwart,rood:v.rood,voer:v.voer});
   ML.S.afgelopen=null;ML.eetDrempel(drempel);
   cacheOpp=null;cacheNest=[null,null];$('#nieuws').replaceChildren();ML.S.msgs.forEach(m=>nieuwsRegel(m.tekst,'info'));
   volgView=true;kiesView(eigenView(ML.geel()));toonGedrag();laatsteOpslag=ML.S.t;eindeGetoond=false;
   nieuwsRegel('Je speelt nu bij '+vakNaam(id)+'.','goed');
 }
 gekozenVak=id;if($('#wereldKaart').open)$('#wereldKaart').close();
 toonWereld();bewaarWereld(true);return true;
}
function startVolledig(niveau,scenario='gewoon'){
 const seed=(Date.now()&0x7fffffff)|1;wereld=WERELD.nieuw(seed,niveau,scenario);wereld.seed=seed;wereld.lokaalBroed=true;uitzendVak=null;$('#wereldResultaat').textContent='';
 wereldDetails={};wereldClock=0;wereldUitslag=null;gekozenVak=wereld.actief;campagne=null;
 const v=wereld.vakken[wereld.actief];
 ML.nieuwSpel({niveau,gebied:v.gebied,seed:wereld.seed});
 ML.vertaalStrategie({zwart:v.zwart,rood:v.rood,voer:v.voer});
 cacheOpp=null;cacheNest=[null,null];$('#nieuws').replaceChildren();toonGedrag();
 ML.S.msgs.forEach(m=>nieuwsRegel(m.tekst,m.soort));
 if($('#start').open)$('#start').close();volgView=true;eindeGetoond=false;laatsteOpslag=0;kiesView('tuin');zetPauze(false);campagnePaneel();toonWereld();bewaarWereld(true);
 wijzigWereldTekst(wereld.scenario==='snel'
  ? (niveau===0?'Snelle start: zwart begint met vier grotere kolonies, rood met drie.':'Snelle start: zwart en rood beginnen allebei met drie kolonies.')+' Dubbelklik op een zwart vak om daar te spelen.'
  : 'Kies je zwarte thuisvak en start de koninginnenkweek. Je opent een bezet zwart vak met dubbelklik of Speel dit vak.');
 $('#wereldKaart').showModal();focusWereld();
}
function wereldStap(){
 if(!wereld)return;
 const actief=wereld.vakken[wereld.actief];
 syncActief();if(ML.S.afgelopen==='gewonnen')ML.S.afgelopen=null;const kostenVoor=actief.voer;
 const gebeurtenissen=WERELD.stap(wereld) || [];
 // De strategische kweek gebruikt ook voorraad uit het lokale actieve nest.
 if(ML.S.kol[0].koningin.leeft && actief.voer < kostenVoor)ML.S.kol[0].voer=actief.voer;
 const uit=WERELD.stand(wereld);if(uit&&!wereldUitslag){wereldUitslag=uit;zetPauze(true);$('#wereldResultaat').textContent=uit==='gewonnen'?'Gewonnen: het huis is van de zwarte kolonie!':'Verloren: geen zwarte kolonie of vliegende koningin meer.';if(!$('#wereldKaart').open)$('#wereldKaart').showModal();bewaarWereld(true);}
 for(const e of gebeurtenissen){
   const id=e.naar??e.vak??e.van;
   if(e.soort==='geland'&&id!=null)koninginMelding('Een koningin heeft een kolonie gesticht bij '+vakNaam(id)+'.');
   if(e.soort==='broeder'&&e.geslacht==='koningin'&&id!=null)koninginMelding('Een jonge koningin is geboren bij '+vakNaam(id)+'.');
   if(e.soort==='gepaard'&&id!=null){
    const blijft=wereld.vakken[id].koninginnen;
    koninginMelding(e.automatisch&&blijft===0?'Paringsvlucht klaar: de bevruchte koninginnen uit '+vakNaam(id)+' zijn uitgezonden.'
      :'Paringsvlucht klaar bij '+vakNaam(id)+': '+blijft+' bevruchte '+(blijft===1?'koningin is':'koninginnen zijn')+' klaar om te sturen.');
   }
 }
 if($('#wereldKaart').open)toonWereld();
}
let laatsteWereldSave=Promise.resolve();
async function zipWereld(tekst){
 if(typeof CompressionStream==='undefined')return tekst;
 const buf=new Uint8Array(await new Response(new Blob([tekst]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
 let s='';for(let i=0;i<buf.length;i+=16000)s+=String.fromCharCode(...buf.subarray(i,i+16000));return 'gz:'+btoa(s);
}
async function leesWereldTekst(s){
 if(!s.startsWith('gz:'))return s;
 const buf=Uint8Array.from(atob(s.slice(3)),c=>c.charCodeAt(0));
 return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
}
function heeftWereld(){try{return !!localStorage.getItem(WERELDSLEUTEL);}catch{return false;}}
function bewaarWereld(stil){
 if(!wereld)return;
 syncActief();vangVak(wereld.actief);const tekst=JSON.stringify({versie:1,wereld,details:wereldDetails});
 laatsteWereldSave=laatsteWereldSave.catch(()=>{}).then(async()=>{
  try{localStorage.setItem(WERELDSLEUTEL,await zipWereld(tekst));if(!stil)nieuwsRegel('Het volledige spel is opgeslagen.','goed');}
  catch{if(!stil)nieuwsRegel('Opslaan lukte niet: onvoldoende ruimte of geen browseropslag.','slecht');}
 });
 return laatsteWereldSave;
}
async function laadWereld(){
 try{
  await laatsteWereldSave;const rauw=localStorage.getItem(WERELDSLEUTEL);if(!rauw)return;
  const d=JSON.parse(await leesWereldTekst(rauw));
  if(d.versie!==1||d.wereld?.vakken?.length!==192)throw Error('versie');
  wereld=WERELD.migreer(d.wereld);wereld.lokaalBroed=true;uitzendVak=null;wereldDetails=d.details||{};wereldClock=0;wereldUitslag=WERELD.stand(wereld);campagne=null;
  const i=wereld.actief,v=wereld.vakken[i];
  if(wereldDetails[i])ML.laden(wereldDetails[i]);else{ML.nieuwSpel({niveau:wereld.niveau,gebied:v.gebied,seed:wereld.seed+i*1979});ML.vertaalStrategie(v);}
  gekozenVak=i;cacheOpp=null;cacheNest=[null,null];toonGedrag();volgView=true;kiesView(eigenView(ML.geel()));
  laatsteOpslag=ML.S.t;eindeGetoond=false;$('#start').close();zetPauze(!!wereldUitslag);campagnePaneel();toonWereld();
  nieuwsRegel('Volledig spel geladen.','goed');
 }catch{ $('#laadFout').textContent='Het opgeslagen volledige spel kon niet worden geopend.'; }
}
$('#wereldGrid').addEventListener('keydown',e=>{
 const id=+e.target.dataset.vak;if(!Number.isInteger(id))return;
 const [x,y]=[id%12,Math.floor(id/12)];
 const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;
 e.preventDefault();selecteerVak(lim(y+d[1],0,15)*12+lim(x+d[0],0,11),true);
});
function focusWereld(){
 if(wereldPlat)$('#wereldGrid').children[gekozenVak]?.focus({preventScroll:true});
 else wereldCanvas.focus({preventScroll:true});
 if(wereld)toonWereld();
}
function raakMaquette(e){
 const r=wereldCanvas.getBoundingClientRect();
 return WERELDBEELD.raak((e.clientX-r.left)/r.width*WERELDBEELD.breedte,(e.clientY-r.top)/r.height*WERELDBEELD.hoogte);
}
wereldCanvas.addEventListener('click',e=>{const i=raakMaquette(e);if(i!==null)selecteerVak(i);});
wereldCanvas.addEventListener('dblclick',e=>{const i=raakMaquette(e);if(i!==null)openWereldVak(i);});
wereldCanvas.addEventListener('keydown',e=>{
 const id=gekozenVak, d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 if(d){e.preventDefault();selecteerVak(lim((id/12|0)+d[1],0,15)*12+lim(id%12+d[0],0,11));}
 else if(e.key==='Enter'||e.key===' '){e.preventDefault();openWereldVak(id);}
});
for(const [knop,plat] of [['#kaartRuimtelijk',false],['#kaartPlat',true]])$(knop).onclick=()=>{wereldPlat=plat;toonWereld();};
new ResizeObserver(()=>{if(wereld&&$('#wereldKaart').open&&!wereldPlat)WERELDBEELD.teken(wereldCanvas,wereld,gekozenVak);}).observe(wereldCanvas);
$('#bWereld').onclick=()=>{if(!wereld)return;if(!$('#wereldKaart').open)$('#wereldKaart').showModal();focusWereld();};
$('#wereldAnderSpel').onclick=()=>{$('#wereldKaart').close();openSpelmenu();};
$('#wereldOpen').onclick=()=>openWereldVak(gekozenVak);
$('#wereldKweek').onclick=()=>{
 const v=wereld?.vakken[gekozenVak];if(!v)return;
 const pct=v.broedPct>0?0:40;
 if(stelBroedIn(gekozenVak,pct))wijzigWereldTekst(pct?'Kweek gestart: 40% van de nieuwe mieren wordt voortplanter.':'Kweek gestopt. Bestaande voortplanters blijven.');
};
$('#wereldPct').oninput=e=>stelBroedIn(gekozenVak,+e.target.value);
$('#wereldParen').onclick=()=>{
 const auto=$('#paarMethode').value==='automatisch';
 if(WERELD.paar(wereld,gekozenVak,auto)){wijzigWereldTekst('Paringsvlucht gestart bij '+vakNaam(gekozenVak)+'.');bewaarWereld(true);}
 toonWereld();
};
$('#wereldBronKies').onclick=()=>{
 if(!wereld?.vakken[gekozenVak]?.zwartLeeft)return;
 uitzendVak=uitzendVak===gekozenVak?null:gekozenVak;toonWereld();
 wijzigWereldTekst('Vertrekvak gekozen. Kies nu een doelvak op maximaal drie stappen afstand.');
};
$('#wereldStuur').onclick=()=>{
 if(WERELD.stuur(wereld,bronVak(),gekozenVak)){koninginMelding('Koningin onderweg naar '+vakNaam(gekozenVak)+'.');bewaarWereld(true);}
 else wijzigWereldTekst('Kies een onbezet of rood vak op maximaal drie stappen afstand. Je hebt één bevruchte koningin nodig.');
 toonWereld();
};
$('#bLaadWereld').onclick=laadWereld;
$('#bWerkbank').onclick=()=>{$('#werkbank').hidden=!$('#werkbank').hidden;};
for(const b of document.querySelectorAll('[data-werkbank]'))b.onclick=()=>{
 werkbank=b.dataset.werkbank;
 document.querySelectorAll('[data-werkbank]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 if(werkbank==='regen'){ML.werkbank('regen',0,0,'o',0);werkbank='lopen';$('#werkbank [data-werkbank=lopen]').click();}
};

// ------------------------------------------------------------------ hoofdlus
let acc=0,last=0,laatsteOpslag=0;
function lus(t){
 const dt=Math.min(200,t-last);last=t;frame++;
 const S=ML.S, terminal=!wereld&&!S.sandbox&&S.afgelopen&&(S.afgelopen==='verloren'||!campagne||gebiedNummer()===3);
 if(!pauze&&!terminal&&!wereldUitslag){acc+=dt*snelheid;let n=0;while(acc>=50&&n<12){
   acc-=50;ML.stapSpel();n++;
   if(wereld&&++wereldClock>=20){wereldClock=0;wereldStap();}
 }if(n>=12)acc=0;}
 if(!pauze&&terminal&&!eindeGetoond){eindeGetoond=true;einde();}
 if(wereld&&frame%25===0&&!S.kol[0].koningin.leeft&&!$('#wereldKaart').open&&!wereldUitslag){
   $('#wereldKaart').showModal();wijzigWereldTekst('Je kolonie in dit vak is weg. Kies een ander zwart vak of wacht op een koningin.');
 }
 while(ML.geluiden.length){const g=ML.geluiden.shift();if(GELUID[g])GELUID[g]();}
 const g=ML.geel();
 if(g&&g.id!==vorigeMier){vorigeMier=g.id;toetsen.clear();volgView=true;kiesView(eigenView(g));}
 if(g?.autoNestView){g.autoNestView=false;volgView=true;kiesView(eigenView(g));}
 else if(volgView&&g&&eigenView(g)!==view)kiesView(eigenView(g));
 randScroll(dt,t);venster();if(view==='tuin')tekenTuin();else tekenNest(view==='zwart'?ZWART:ROOD);
 if(pauze&&!terminal&&!$('#start').open){
  ctx.setTransform(pxratio,0,0,pxratio,0,0);ctx.fillStyle='rgba(0,0,0,.47)';ctx.fillRect(0,0,schermW,schermH);
  ctx.fillStyle='#fff5d5';ctx.textAlign='center';ctx.font='700 22px system-ui';ctx.fillText('Gepauzeerd',schermW/2,schermH/2);ctx.textAlign='left';
 }
 const eff=S.werkbankEffect;
 if(eff?.soort==='insecticide'&&S.t<eff.tot&&((view==='tuin'&&eff.loc==='o')||(view!=='tuin'&&eff.loc==='n'&&(view==='rood'?1:0)===eff.nest))){
  const px=eff.x*(view==='tuin'?GX:NC),py=eff.y*(view==='tuin'?GY:NC)+(view==='tuin'?0:NY);
  ctx.strokeStyle='#e2b9ec';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(px,py,65,48,0,0,Math.PI*2);ctx.stroke();
 }
 tekenDuel();
 if(frame%6===0){paneel();tekenMini();campagnePaneel();}
 if(S.t-laatsteOpslag>600){laatsteOpslag=S.t;bewaar(true);}
 requestAnimationFrame(lus);
}
function kiesView(w){
 view=w;cx=cy=0;
 const g=ML.geel(),k=w==='tuin'?null:ML.S.kol[w==='zwart'?0:1].nest;
 if(g&&eigenView(g)===w){cx=g.x*(w==='tuin'?GX:NC);cy=g.y*(w==='tuin'?GY:NC)+(k?NY:0);}
 else if(k){cx=(k.kx+.5)*NC;cy=NY+k.ky*NC;}
 else{cx=ML.S.kol[0].ingang.x*GX;cy=ML.S.kol[0].ingang.y*GY;}
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===w)));
 cv.setAttribute('aria-label',w==='tuin'?'Speelveld: '+terrein().naam:w==='zwart'?'Speelveld: zwart nest':'Speelveld: rood nest');
}
function zetPauze(p){pauze=p;$('#bPauze').textContent=p?'▶':'❚❚';$('#bPauze').title=p?'Verder (P)':'Pauze (P)';$('#bPauze').setAttribute('aria-label',$('#bPauze').title);}
function zetSnelheid(s){snelheid=s;document.querySelectorAll('[data-snel]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.snel===s)));}
let campagne=null, eindeGetoond=false;
const SLEUTEL='mierenlab-v2', OUD='mierenlab-v1';
function nieuwGebiedOpen(){return !campagne||campagne.verderTot>gebiedNummer()||ML.S.kol[ZWART].stat.voerIn>=2||ML.S.afgelopen==='gewonnen';}
function afstandDoorgang(p,g){return p?Math.hypot((p[0]*SW-g.x)*GX,(p[1]*SH-g.y)*GY):Infinity;}
function portaal(){
 const t=terrein(),g=ML.geel();if(!campagne||g?.loc!=='o'||g.vecht)return null;
 if(afstandDoorgang(t.terug,g)<82)return {p:t.terug,volgend:gebiedNummer()-1,open:true};
 if(afstandDoorgang(t.vooruit,g)<82)return {p:t.vooruit,volgend:gebiedNummer()+1,open:nieuwGebiedOpen()};
 return null;
}
function gaNaarDoorgang(verder){
 const T=terrein(),g=ML.geel();if(!campagne||!g||g.loc!=='o'){nieuwsRegel('Ga eerst het nest uit.','info');return;}
 const p=verder?T.vooruit:T.terug;if(!p)return;
 kiesView('tuin');volgView=true;
 if(verder&&!nieuwGebiedOpen()){nieuwsRegel('Breng eerst twee stukjes voedsel naar je eigen nest.','info');return;}
 ML.invoer.doel={loc:'o',x:p[0]*SW,y:p[1]*SH};
}
function oversteken(){
 const po=portaal();if(!po){nieuwsRegel('Loop eerst tot aan een doorgang.','info');return false;}
 if(!po.open){nieuwsRegel('Breng eerst twee stukjes voedsel naar je eigen nest.','info');return false;}
 const van=gebiedNummer(),naar=po.volgend,drempel=ML.S.eetDrempel;
 campagne.vakken[van]=ML.opslaan();campagne.verderTot=Math.max(campagne.verderTot,naar);
 toetsen.clear();ML.invoer.dx=0;ML.invoer.dy=0;ML.invoer.doel=null;
 if(campagne.vakken[naar])ML.laden(campagne.vakken[naar]);
 else ML.nieuwSpel({niveau:campagne.niveau,gebied:naar,seed:campagne.seed+naar*2999});
 ML.eetDrempel(drempel);
 const g=ML.geel(), T=terrein(),p=naar>van?T.terug:T.vooruit;
 if(g&&p){g.loc='o';g.nest=ZWART;g.x=p[0]*SW+(naar>van?2.2:-2.2);g.y=p[1]*SH;g.vecht=0;}
 $('#nieuws').replaceChildren();ML.S.msgs.forEach(m=>nieuwsRegel(m.tekst,'info'));
 kiesView('tuin');volgView=true;toonGedrag();laatsteOpslag=ML.S.t;eindeGetoond=false;
 nieuwsRegel('Je bent nu bij '+T.naam.toLowerCase()+'.','goed');bewaar(true);return true;
}
function campagnePaneel(){
 const wb=$('#bWerkbank');wb.hidden=!ML.S.sandbox;
 if(!ML.S.sandbox)$('#werkbank').hidden=true;
 $('#bWereld').hidden=!wereld;
 $('#graafGereedschap').hidden=!(view==='zwart'&&ML.geel()?.loc==='n'&&ML.geel()?.nest===ZWART);
 $('#bLaadWereld').hidden=!heeftWereld();
 const b=$('#route'),g=$('#bDoorgang');b.hidden=!campagne;
 if(!campagne){g.hidden=true;return;}
 const T=terrein(),po=portaal();
 $('#routeTitel').textContent='Expeditie · '+(gebiedNummer()+1)+' / 4 · '+T.naam;
 const vakken=$('#routeVakken').children;
 for(let i=0;i<vakken.length;i++){vakken[i].classList.toggle('hier',i===gebiedNummer());vakken[i].classList.toggle('bezocht',i<=campagne.verderTot);if(i===gebiedNummer())vakken[i].setAttribute('aria-current','location');else vakken[i].removeAttribute('aria-current');}
 $('#routeHint').textContent=ML.S.afgelopen==='gewonnen'?'Dit vak is veroverd.':T.vooruit&&!nieuwGebiedOpen()
  ?'Voor de volgende doorgang: '+Math.min(2,ML.S.kol[ZWART].stat.voerIn)+' / 2 voedsel naar het nest.'
  :T.vooruit?'Volg de doorgang naar '+GEBIEDEN[gebiedNummer()+1].naam.toLowerCase()+'.':'Versla de rode koningin in het laatste vak.';
 $('#bNaarVoort').hidden=!T.vooruit;
 $('#bNaarTerug').hidden=!T.terug;
 g.hidden=!po||!po.open;
 if(po?.open)g.textContent='Naar '+GEBIEDEN[po.volgend].naam+' (E)';
}
function bewaar(stil){
 if(wereld)return bewaarWereld(stil);
 if(ML.S.sandbox){if(!stil)nieuwsRegel('Godmodus verandert je opgeslagen spel niet.','info');return;}
 try{
   if(campagne)campagne.vakken[gebiedNummer()]=ML.opslaan();
   localStorage.setItem(SLEUTEL,JSON.stringify({versie:2,modus:campagne?'expeditie':'kort',actief:gebiedNummer(),campagne,spel:campagne?null:ML.opslaan()}));
   if(!stil)nieuwsRegel('Spel opgeslagen.','goed');
 }catch(e){if(!stil)nieuwsRegel('Opslaan lukte niet.','slecht');}
}
function heeftOpslag(){try{return !!(localStorage.getItem(SLEUTEL)||localStorage.getItem(OUD));}catch(e){return false;}}
function laadSpel(){
  try{
   const nieuw=localStorage.getItem(SLEUTEL);
   if(nieuw){
     const d=JSON.parse(nieuw);
     if(d.versie!==2||!['expeditie','kort'].includes(d.modus))return false;
     if(d.modus==='expeditie'){
       if(!Array.isArray(d.campagne?.vakken)||!d.campagne.vakken[d.actief])return false;
       ML.laden(d.campagne.vakken[d.actief]);campagne=d.campagne;
     }else{ML.laden(d.spel);campagne=null;}
   }else{ML.laden(localStorage.getItem(OUD));campagne=null;}
   wereld=null;wereldUitslag=null;cacheOpp=null;cacheNest=[null,null];toonGedrag();volgView=true;kiesView(eigenView(ML.geel()));
   laatsteOpslag=ML.S.t;eindeGetoond=false;campagnePaneel();return true;
  }catch(e){return false;}
}
function start(niveau,modus=$('input[name=modus]:checked')?.value){
  if(modus==='volledig'||modus==='snel')return startVolledig(niveau,modus==='snel'?'snel':'gewoon');
  wereld=null;wereldUitslag=null;werkbank='lopen';
  campagne=modus==='expeditie'?{niveau,seed:Date.now()&0x7fffffff,verderTot:0,vakken:[null,null,null,null]}:null;
  ML.nieuwSpel(campagne?{niveau,gebied:0,seed:campagne.seed}:modus==='god'?{niveau,gebied:0,sandbox:true}:{niveau});
  $('#werkbank').hidden=modus!=='god';
  cacheOpp=null;cacheNest=[null,null];$('#nieuws').replaceChildren();toonGedrag();
  ML.S.msgs.forEach(m=>nieuwsRegel(m.tekst,m.soort));
  if($('#start').open)$('#start').close();
  volgView=true;eindeGetoond=false;laatsteOpslag=0;kiesView('tuin');zetPauze(false);campagnePaneel();bewaar(true);
}

function einde() {
  zetPauze(true);
  const S = ML.S, z = S.kol[ZWART].stat, r = S.kol[ROOD].stat, m = Math.floor(S.t / 1200);
  $('#eTitel').textContent = S.afgelopen === 'gewonnen' ? 'Gewonnen!' : 'Verloren...';
  $('#eTekst').textContent = S.afgelopen === 'gewonnen' ? 'De rode koningin is verslagen. De zwarte kolonie wint!' : 'De zwarte koningin is gestorven. Probeer het nog eens: verzamel meer voedsel en bouw een sterk leger.';
  $('#eStat').innerHTML = `<tr><th></th><th>Zwart</th><th>Rood</th></tr>
    <tr><td>Mieren geboren</td><td>${fmt(z.geboren)}</td><td>${fmt(r.geboren)}</td></tr>
    <tr><td>Mieren gestorven</td><td>${fmt(z.gestorven)}</td><td>${fmt(r.gestorven)}</td></tr>
    <tr><td>Vijanden verslagen</td><td>${fmt(z.gedood)}</td><td>${fmt(r.gedood)}</td></tr>
    <tr><td>Voedsel verzameld</td><td>${fmt(z.voerIn)}</td><td>${fmt(r.voerIn)}</td></tr>
    <tr><td>Gangen gegraven</td><td>${fmt(z.gegraven)}</td><td>${fmt(r.gegraven)}</td></tr>`;
  $('#eTijd').textContent = 'Speeltijd: ' + m + ' minuten (speltijd).';
  bewaar(true);
  $('#einde').showModal();
}

// ------------------------------------------------------------------ invoer
const toetsen = new Set();
function richting() {
  let dx = 0, dy = 0;
  if (toetsen.has('ArrowLeft') || toetsen.has('KeyA')) dx -= 1;
  if (toetsen.has('ArrowRight') || toetsen.has('KeyD')) dx += 1;
  if (toetsen.has('ArrowUp') || toetsen.has('KeyW')) dy -= 1;
  if (toetsen.has('ArrowDown') || toetsen.has('KeyS')) dy += 1;
  ML.invoer.dx = dx; ML.invoer.dy = dy;
  if (dx || dy) ML.invoer.doel = null;
}
document.addEventListener('keydown', (e) => {
  if(e.code==='Escape'&&schermVullen&&!document.querySelector('dialog[open]')){e.preventDefault();wisselVolledig();return;}
  initAudio();
  if(document.querySelector('dialog[open]')||e.target.matches('input,textarea,select')||(e.target.closest('button')&&['Space','Enter'].includes(e.code)))return;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault();
  if(e.repeat)return;
  if (/^(Arrow|Key[WASD]$)/.test(e.code)) { toetsen.add(e.code); richting(); return; }
  const k = e.code;
  if (k === 'Space') ML.actie('pak');
  else if (k === 'KeyT') ML.actie('spoor');
  else if (k === 'KeyR') ML.actie(e.shiftKey ? 'rekruteeralle' : 'rekruteer5');
  else if (k === 'KeyX') ML.actie('ontsla');
  else if (k === 'Enter' || k === 'KeyN') ML.actie('nest');
  else if (k === 'KeyP') zetPauze(!pauze);
  else if (k === 'KeyG') { geurZien = !geurZien; $('#bGeur').setAttribute('aria-pressed', geurZien); }
  else if (k === 'Digit1') { volgView = false; kiesView('tuin'); } else if (k === 'Digit2') { volgView = false; kiesView('zwart'); } else if (k === 'Digit3') { volgView = false; kiesView('rood'); }
  else if(k==='KeyE'&&campagne)oversteken();
  else if(k==='KeyM'&&wereld)$('#bWereld').click();
  else if(k==='KeyJ')valDierAan();
  else if(k==='KeyF'){$('#bVolg').click();}
});
document.addEventListener('keyup', (e) => { if (toetsen.delete(e.code)) richting(); });
window.addEventListener('blur', () => { toetsen.clear(); richting(); });
function valDierAan(x,y){
 const g=ML.geel();if(!g||g.loc!=='o'||pauze)return;
 if(ML.S.dierAanval&&x==null){ML.actie('dierStop');return;}
 const doelen=ML.dierDoelen(),xx=x??g.x,yy=y??g.y;
 const d=doelen.sort((a,b)=>Math.hypot(a.x-xx,a.y-yy)-Math.hypot(b.x-xx,b.y-yy))[0];
 if(!d||Math.hypot(d.x-xx,d.y-yy)>(x==null?20:5)){nieuwsRegel('Er is geen dier dichtbij genoeg.','info');return;}
 ML.valDierAan(d.soort,d.i);
}
$('#bDier').onclick=()=>valDierAan();
function veldPunt(e){const r=cv.getBoundingClientRect();return [cx+(e.clientX-r.left-r.width/2)/zoom,cy+(e.clientY-r.top-r.height/2)/zoom];}
function mierOpVeld(x,y){
 let keuze=null,beste=24;
 for(const a of ML.S.mieren)if(a.c===ZWART&&a.hp>0&&a.id!==ML.S.geel&&eigenView(a)===view){
   const ax=a.x*(view==='tuin'?GX:NC),ay=a.y*(view==='tuin'?GY:NC)+(view==='tuin'?0:NY),d=Math.hypot(ax-x,ay-y);
   if(d<beste){beste=d;keuze=a;}
 }
 return keuze;
}
function kiesAndereMier(a){if(a&&ML.wisselMier(a.id)){toetsen.clear();volgView=true;kiesView(eigenView(a));cv.focus({preventScroll:true});return true;}return false;}
cv.addEventListener('dblclick',e=>{if(!pauze&&(!ML.S.sandbox||werkbank==='lopen'))kiesAndereMier(mierOpVeld(...veldPunt(e)));});
cv.addEventListener('pointermove',richtingRand);
cv.addEventListener('pointerenter',richtingRand);
for(const soort of ['pointerleave','pointercancel'])cv.addEventListener(soort,wisRand);
window.addEventListener('blur',wisRand);
document.addEventListener('fullscreenchange',statusVolledig);
document.addEventListener('webkitfullscreenchange',statusVolledig);
$('#bVolledig').onclick=wisselVolledig;
const randKnop=$('#bRand');
randKnop.setAttribute('aria-pressed',String(scrollRand));
randKnop.onclick=()=>{scrollRand=!scrollRand;wisRand();randKnop.setAttribute('aria-pressed',String(scrollRand));try{localStorage.setItem('mierenlab-randscrollen',scrollRand?'aan':'uit');}catch{}};
cv.addEventListener('pointerdown', e=>{
  if(pauze||e.button!==0)return;
  initAudio();const [x,y]=veldPunt(e);
  if(e.pointerType==='touch'&&(!ML.S.sandbox||werkbank==='lopen')){
    const a=mierOpVeld(x,y),nu=performance.now();
    if(a&&laatsteTik?.id===a.id&&nu-laatsteTik.t<420&&kiesAndereMier(a)){laatsteTik=null;return;}
    laatsteTik=a?{id:a.id,t:nu}:null;
  }
  const g=ML.geel();
  const loc=view==='tuin'?'o':'n', x0=loc==='o'?x/GX:x/NC,y0=loc==='o'?y/GY:(y-NY)/NC;
  if(ML.S.sandbox&&werkbank!=='lopen'){
    if(ML.werkbank(werkbank,x0,y0,loc,view==='rood'?ROOD:ZWART)){cacheOpp=null;cacheNest=[null,null];}
    return;
  }
  if(!g||eigenView(g)!==view)return;
  if(loc==='o'){
    let xx=lim(x0,.05,SW-.05),yy=lim(y0,.05,SH-.05);
   if(e.shiftKey){valDierAan(xx,yy);return;}
    if(ML.S.opp.kuilen.some(p=>Math.hypot(p.x-xx,p.y-yy)<p.r+.80)){
       let best=Infinity, bx=xx,by=yy;
       for(let py=Math.max(0,(yy|0)-4);py<Math.min(SH,(yy|0)+5);py++)for(let px=Math.max(0,(xx|0)-4);px<Math.min(SW,(xx|0)+5);px++){
          if(!ML.veiligeCel(px,py))continue;
          const d=Math.hypot(px+.5-xx,py+.5-yy)+.25*Math.hypot(px+.5-g.x,py+.5-g.y);
          if(d<best){best=d;bx=px+.5;by=py+.5;}
       }
       xx=bx;yy=by;nieuwsRegel('Mierenleeuw! Je loopt tot aan de veilige rand.','info');
    }
    if(!ML.veiligeCel(xx|0,yy|0)){
      let d=Infinity,bx=xx,by=yy;
      for(let j=Math.max(0,(yy|0)-4);j<Math.min(SH,(yy|0)+5);j++)for(let i=Math.max(0,(xx|0)-4);i<Math.min(SW,(xx|0)+5);i++){
        const s=Math.hypot(i+.5-xx,j+.5-yy);if(s<d&&ML.veiligeCel(i,j)){d=s;bx=i+.5;by=j+.5;}
      }
      xx=bx;yy=by;
    }
    ML.invoer.doel={loc:'o',x:xx,y:yy};volgView=true;
  } else {ML.nestDoel(lim(x0,.05,NW-.05),lim(y0,-2,NH-.05),view==='zwart'?graafstand:'lopen');volgView=true;}
  cv.focus({preventScroll:true});
});
function kiesKijkplek(e){if(eenvoudigKaartje&&view!=='tuin')kiesView('tuin');const r=mini.getBoundingClientRect(),[w,h]=maat();volgView=false;
 cx=(e.clientX-r.left)/r.width*w;cy=(e.clientY-r.top)/r.height*h;}
mini.addEventListener('pointerdown',e=>{mini.setPointerCapture(e.pointerId);kiesKijkplek(e);});
mini.addEventListener('pointermove',e=>{if(mini.hasPointerCapture(e.pointerId))kiesKijkplek(e);});
for(const b of document.querySelectorAll('[data-camera]'))b.onclick=()=>{const [x,y]=b.dataset.camera.split(',').map(Number);volgView=false;cx+=x*220;cy+=y*150;};
for(const b of document.querySelectorAll('[data-graaf]'))b.onclick=()=>{
 graafstand=b.dataset.graaf;ML.invoer.doel=null;
 document.querySelectorAll('[data-graaf]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
};
$('#bKaartSimpel').onclick=()=>{
 eenvoudigKaartje=!eenvoudigKaartje;mini.width=mini.width;
 $('#bKaartSimpel').setAttribute('aria-pressed',String(eenvoudigKaartje));$('#kaartLegende').hidden=!eenvoudigKaartje;
 mini.setAttribute('aria-label',eenvoudigKaartje?'Eenvoudige minikaart: voedsel, nestingangen en dieren':'Minikaart');tekenMini();
};
function toonTuinstijl(){
 const b=$('#bTuinstijl');b.textContent=retroTuin?'Tuin: Retro':'Tuin: Modern';b.setAttribute('aria-pressed',String(retroTuin));
 b.title=retroTuin?'Wissel naar de gedetailleerde moderne tuin':'Wissel naar de rustige Retro-tuin met ruimer zicht';
}
$('#bTuinstijl').onclick=()=>{
 retroTuin=!retroTuin;cacheOpp=null;toonTuinstijl();
 try{localStorage.setItem('mierenlab-tuin-beeld',retroTuin?'retro':'modern');}catch{}
};
toonTuinstijl();
$('#bZoom').onclick=()=>{handZoom=!handZoom;$('#bZoom').setAttribute('aria-pressed',String(handZoom));};
$('#bDoorgang').onclick=oversteken;
$('#bNaarVoort').onclick=()=>gaNaarDoorgang(true);
$('#bNaarTerug').onclick=()=>gaNaarDoorgang(false);
// knoppen
document.querySelectorAll('[data-view]').forEach((b) => b.onclick = () => { volgView = false; kiesView(b.dataset.view); });
document.querySelectorAll('[data-snel]').forEach((b) => b.onclick = () => { zetSnelheid(+b.dataset.snel); if (pauze) zetPauze(false); });
document.querySelectorAll('[data-actie]').forEach((b) => b.onclick = () => { initAudio(); ML.actie(b.dataset.actie); });
$('#bPauze').onclick = () => zetPauze(!pauze);
$('#bGeur').onclick = () => { geurZien = !geurZien; $('#bGeur').setAttribute('aria-pressed', geurZien); };
$('#bVolg').onclick = () => { wisRand();volgView = true; const g = ML.geel(); if (g) kiesView(g.loc === 'o' ? 'tuin' : g.nest === ZWART ? 'zwart' : 'rood'); };
$('#bGeluid').onclick = () => { geluidAan = !geluidAan; $('#bGeluid').setAttribute('aria-pressed', geluidAan); $('#bGeluid').textContent = geluidAan ? '🔊' : '🔇'; };
function openSpelmenu(){
 zetPauze(true);$('#bVerder').hidden=!ML.S||(!!ML.S.afgelopen&&!wereld);
 $('#bLaad').hidden=!heeftOpslag();$('#bLaadWereld').hidden=!heeftWereld();
 if(!$('#start').open)$('#start').showModal();
}
$('#bMenu').onclick=openSpelmenu;
$('#bUitleg').onclick = () => { zetPauze(true); $('#uitleg').showModal(); };
$('#bOpslaan').onclick = () => bewaar(false);
$('#eetDrempel').oninput=e=>ML.eetDrempel(e.target.value);
$('#zBroedPct').oninput=e=>{if(wereld)stelBroedIn(wereld.actief,+e.target.value);};
$('#zKaste').oninput = (e) => { ML.S.kol[ZWART].instel.soldaat = e.target.value / 100; paneel(); };
for (const k of ['zoek', 'graaf', 'zorg']) $('#g_' + k).oninput = (e) => zetGedrag(k, +e.target.value);
document.querySelectorAll('[data-niveau]').forEach((b) => b.onclick = () => { initAudio(); start(+b.dataset.niveau); });
$('#bVerder').onclick = () => { $('#start').close(); zetPauze(!!wereldUitslag); };
$('#bLaad').onclick = () => { if (laadSpel()) { $('#nieuws').innerHTML = ''; nieuwsRegel('Opgeslagen spel geladen.', 'goed'); $('#start').close(); zetPauze(false); }else nieuwsRegel('Dit opgeslagen spel kan niet worden geopend.','slecht'); };
$('#bOpnieuw').onclick = () => { $('#einde').close(); $('#bVerder').hidden = true; $('#bLaad').hidden = !heeftOpslag(); $('#start').showModal(); };
document.querySelectorAll('dialog .sluit').forEach((b) => b.onclick = () => b.closest('dialog').close());
document.querySelectorAll('.tabs button').forEach((b) => b.onclick = () => {
  document.querySelectorAll('.tabs button').forEach((x) => x.setAttribute('aria-selected', x === b));
  document.querySelectorAll('.tabblad').forEach((t) => t.hidden = t.id !== b.dataset.tab);
});
// aanraakknoppen voor de gele mier
document.querySelectorAll('[data-pijl]').forEach((b) => {
  const code = { l: 'ArrowLeft', r: 'ArrowRight', o: 'ArrowUp', n: 'ArrowDown' }[b.dataset.pijl];
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); initAudio(); toetsen.add(code); richting(); if(b.setPointerCapture)b.setPointerCapture(e.pointerId); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, () => { toetsen.delete(code); richting(); });
});

// Eén spel en één set saves voor beide ingangen. Alleen de voorkeur verschilt.
const viaSpeelhal = new URLSearchParams(location.search).get('via') === 'speelhal';
if (viaSpeelhal) {
 document.body.classList.add('via-speelhal');
 $('#terugNaarHal').hidden = false;
 $('input[name=modus][value=kort]').checked = true;
 $('#starttip').textContent = 'Kort spel staat klaar. Kies een niveau of probeer een andere spelstand.';
} else {
 $('#starttip').textContent = 'Snelle start staat klaar. Kies een niveau of probeer een andere spelstand.';
}
// ------------------------------------------------------------------ opstarten
ML.nieuwSpel({ niveau: 1 }); toonGedrag(); paneel();
$('#bVerder').hidden = true; $('#bLaad').hidden = !heeftOpslag(); $('#bLaadWereld').hidden = !heeftWereld();
$('#start').showModal();
zetSnelheid(1); kiesView('tuin');
requestAnimationFrame(lus);
window.MLUI={start,kiesView,zetPauze,zetSnelheid,oversteken,gaNaarDoorgang,get view(){return view;},get camera(){return {cx,cy,zoom,schermW,schermH};},get gebied(){return gebiedNummer();},get retro(){return retroTuin;},get wereld(){return wereld;},get gekozenVak(){return gekozenVak;},openWereldVak,wereldStap,set geur(v){geurZien=v;}};
})();
