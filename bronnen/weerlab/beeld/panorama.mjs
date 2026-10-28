// Eén herbruikbare compositie: reliëf, vegetatie, bodem, water en kust los.
import {GEMATIGD,vegetatieKeuze} from './klimaatprofielen.mjs';
import {landPunt,contourY,ruis,klem,rivierRoute} from './relief.mjs';
const W=1600,H=900;
const canvas=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c;};
const pad=(c,ps)=>{c.beginPath();ps.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));};
const geladen=new Map();
function laad(naam){if(!geladen.has(naam))geladen.set(naam,new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Ontbrekende landschapslaag: '+naam));i.src='beeld/assets/'+naam+'.webp';}));return geladen.get(naam);}
function lucht(c){
 const g=c.createLinearGradient(0,0,0,760);g.addColorStop(0,'#86bcd5');g.addColorStop(.65,'#c2dde0');g.addColorStop(1,'#ecedce');c.fillStyle=g;c.fillRect(0,0,W,H);
 const l=c.createRadialGradient(170,140,0,170,140,350);l.addColorStop(0,'#fff5cd88');l.addColorStop(1,'#fff5cd00');c.fillStyle=l;c.fillRect(0,0,650,550);
}
function zee(c){
 const g=c.createLinearGradient(0,630,0,805);g.addColorStop(0,'#6fa7b4');g.addColorStop(.4,'#368ca8');g.addColorStop(1,'#22758f');c.fillStyle=g;c.fillRect(0,650,530,175);
 for(let i=0;i<1800;i++){
  const x=ruis(i,1)*500,y=652+ruis(i,2)*172;
  c.strokeStyle=i%4?'#cdebe45a':'#f8f9e6b0';c.lineWidth=.4+(y-650)/200;
  c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+3,y-1,x+8,y+1,x+10+ruis(i,3)*15,y);c.stroke();
 }
}
function terrein(c,h,img){
 // Vaste kustvlakte en diepte; per kolom een afzonderlijke hoogteprojectie.
 c.fillStyle='#acb57d';c.beginPath();c.moveTo(390,650);c.quadraticCurveTo(460,690,500,760);c.lineTo(1600,760);c.lineTo(1600,710);c.closePath();c.fill();
 const bron=canvas(),bc=bron.getContext('2d');bc.drawImage(img,100,140,1572,684,390,140,1210,620);
 for(let x=390;x<1600;x++){
  const top=contourY(x),nieuw=landPunt(x,top,h).y;
  c.drawImage(bron,x,top,1,760-top,x,nieuw,1,760-nieuw);
 }
 const vlakte=c.createLinearGradient(0,730,0,820);vlakte.addColorStop(0,'#a4af73');vlakte.addColorStop(1,'#879c58');
 c.fillStyle=vlakte;c.beginPath();c.moveTo(450,750);c.bezierCurveTo(750,760,1100,758,1600,750);c.lineTo(1600,820);c.lineTo(500,820);c.closePath();c.fill();
 // Kleine bodemvariatie in het lage terrein: ook bij nulhoogte geen kale balk.
 for(let i=0;i<5500;i++){
  const x=420+ruis(i,11)*1180,y=760+ruis(i,12)*60;
  c.fillStyle=i%2?'#5d85421c':'#eef2bd20';c.fillRect(x,y,2+ruis(i,13)*6,1);
 }
}
function kust(c,img){
 const ps=[];for(let i=0;i<=100;i++){const t=i/100;ps.push({x:390+110*t+7*Math.sin(t*7),y:650+170*t});}
 c.lineJoin='round';c.lineCap='round';pad(c,ps);c.strokeStyle='#d9c99e';c.lineWidth=19;c.stroke();
 pad(c,ps.map(p=>({x:p.x-11,y:p.y})));c.strokeStyle='#98c4c4';c.lineWidth=11;c.stroke();
 pad(c,ps.map(p=>({x:p.x-18,y:p.y})));c.strokeStyle='#edf1dd';c.lineWidth=2;c.stroke();
 for(let i=0;i<40;i++){
  const t=.35+ruis(i,43)*.65,x=390+110*t+7*Math.sin(t*7)+9+ruis(i,44)*12,y=650+170*t;
  const maat=8+ruis(i,45)*8;
  c.drawImage(img,img.width*.75,img.height*.64,img.width*.25,img.height*.36,x-maat*.5,y-maat*.6,maat,maat*.65);
 }
}

function oppervlaktewater(c,h){
 const ps=rivierRoute(h),mond=ps.at(-1).beeld;
 const lint=(extra)=>{
  const links=[],rechts=[];
  for(let i=0;i<ps.length;i++){
   const p=ps[i].beeld,a=ps[Math.max(0,i-1)].beeld,b=ps[Math.min(ps.length-1,i+1)].beeld;
   const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,w=(3+22*(i/(ps.length-1))**2)/2+extra;
   links.push({x:p.x-dy/l*w,y:p.y+dx/l*w});rechts.push({x:p.x+dy/l*w,y:p.y-dx/l*w});
  }
  pad(c,[...links,...rechts.reverse()]);c.closePath();c.fill();
 };
 c.fillStyle='#c3bd94';lint(4);c.fillStyle='#90c0c2';lint(0);c.fillStyle='#438fa5';lint(-1.1);
 pad(c,ps.map(p=>p.beeld));c.strokeStyle='#c6e3d9';c.lineWidth=1.1;c.stroke();
 c.fillStyle='#70b4bf';c.beginPath();c.moveTo(mond.x+7,mond.y-10);c.bezierCurveTo(mond.x-15,mond.y-6,mond.x-35,mond.y-6,mond.x-52,mond.y+3);c.bezierCurveTo(mond.x-30,mond.y+12,mond.x-5,mond.y+13,mond.x+9,mond.y+10);c.fill();
}
function bodem(c,img){
 c.fillStyle='#89765a';c.fillRect(0,820,W,80);
 for(let j=0;j<5;j++){
  c.fillStyle=['#746247','#b4a384','#96977e','#747d77','#929f96'][j];c.beginPath();c.moveTo(0,820+j*16);
  for(let x=0;x<=W;x+=8)c.lineTo(x,820+j*16+5*Math.sin(x/230+j));
  c.lineTo(W,900);c.lineTo(0,900);c.fill();
 }
 for(let i=0;i<8000;i++){
  c.fillStyle=i%2?'#eee3c43b':'#353c363b';c.fillRect(ruis(i,20)*W,820+ruis(i,21)*80,1+ruis(i,22)*5,1);
 }
 c.drawImage(img,0,650,1600,250,0,820,1600,80);
 // Gronddek boven de doorsnede; zee links is apart aangegeven.
 c.fillStyle='#606d45';c.fillRect(500,817,1100,6);c.fillStyle='#a5a47a';c.fillRect(500,820,1100,4);
 c.fillStyle='#3785a0';c.fillRect(0,817,500,6);
}
function afstandTotRivier(x,y,ps){
 let min=Infinity;
 for(let i=0;i<ps.length-1;i++){
  const a=ps[i].beeld,b=ps[i+1].beeld,dx=b.x-a.x,dy=b.y-a.y,t=klem(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy));
  min=Math.min(min,Math.hypot(x-a.x-t*dx,y-a.y-t*dy));
 }
 return min;
}
function begroeiing(c,h,profiel,img){
 const items=[],rivier=rivierRoute(h);
 for(let i=0;i<6000;i++){
  const x=430+ruis(i,31)*1170,top=contourY(x),y=top+ruis(i,32)*(818-top);
  const p=landPunt(x,y,h);if(afstandTotRivier(p.x,p.y,rivier)<19)continue;
  const steil=klem((p.z-1600)/1600)*.5,keuze=vegetatieKeuze(p.z,steil,ruis(i,33),profiel);
  // Open weiden en onregelmatige bosgroepen, geen dicht uniform tapijt.
  const bosplek=.12+.88*(.5+.5*Math.sin(x*.013+y*.028))**2;
  if(ruis(i,34)>keuze.dichtheid*bosplek*.9)continue;
  const soort=keuze.soorten[Math.floor(ruis(i,35)*keuze.soorten.length)];
  const maat=(soort<4?29:18)*(.45+p.diepte*.85)*(.7+ruis(i,36)*.7);
  items.push({p,soort,maat});
 }
 items.sort((a,b)=>a.p.y-b.p.y);
 for(const {p,soort,maat} of items){
  c.globalAlpha=.7+p.diepte*.3;c.fillStyle='#304d3738';c.beginPath();c.ellipse(p.x+maat*.15,p.y,maat*.27,maat*.055,0,0,7);c.fill();
  const sw=img.width/4,sy=soort<4?0:img.height*.64,sh=img.height*(soort<4?.64:.36),w=maat*sw/sh;
  c.drawImage(img,(soort%4)*sw,sy,sw,sh,p.x-w*.5,p.y-maat*.98,w,maat);
 }
 c.globalAlpha=1;
}
const cache=new Map();
export async function maakPanorama(hoogte,profiel=GEMATIGD){
 const key=profiel.id+':'+hoogte;if(cache.has(key))return cache.get(key);
 const [img,bomen,grond]=await Promise.all([laad(profiel.reliefAsset),laad(profiel.vegetatieAsset),laad(profiel.bodemAsset)]),lagen={};
 for(const id of ['lucht','zee','relief','kust','water','vegetatie','bodem'])lagen[id]=canvas();
 lucht(lagen.lucht.getContext('2d'));zee(lagen.zee.getContext('2d'));
 terrein(lagen.relief.getContext('2d'),hoogte,img);kust(lagen.kust.getContext('2d'),bomen);
 oppervlaktewater(lagen.water.getContext('2d'),hoogte);begroeiing(lagen.vegetatie.getContext('2d'),hoogte,profiel,bomen);bodem(lagen.bodem.getContext('2d'),grond);
 const exports=Object.fromEntries(Object.entries(lagen).map(([id,c])=>[id,c.toDataURL('image/png')]));
 cache.set(key,exports);if(cache.size>2)cache.delete(cache.keys().next().value);return exports;
}
