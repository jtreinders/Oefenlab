// A4b — regionale scènegenerator. Eén compositie met zeven losse lagen; elke laag kiest
// een tekenaar op basis van `scene.illustratie.<laag>.soort`. Een nieuwe regio levert een
// scèneprofiel (beeld/scenes.js) en zo nodig een nieuwe tekenaar, nooit een kopie van deze file.
// De generator leest alleen `illustratie`; model, animatie en didactiek blijven buiten beeld.
import {AMAZONE_VAKKEN} from './sprite-atlas.mjs';
import {GEMATIGDE_SCENE} from './scenes.mjs';
import {ruis,klem} from './relief.mjs';
import {maakHoogteveld,tekenHoogteveld,tekenWaterveld,maakSpritebank,tekenPlantveld,tekenBodemlagen,rgb} from './procedureel.mjs';
const W=1600,H=900;
const canvas=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c;};
const pad=(c,ps)=>{c.beginPath();ps.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));};
const geladen=new Map();
function laad(naam){if(!geladen.has(naam))geladen.set(naam,new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Ontbrekende landschapslaag: '+naam));i.src='beeld/assets/'+naam+'.webp';}));return geladen.get(naam);}

// ---------- lucht ----------
function luchtVerloop(c,il){
 const g=c.createLinearGradient(0,0,0,760);for(const [t,k] of il.lucht.verloop)g.addColorStop(t,k);c.fillStyle=g;c.fillRect(0,0,W,H);
 const z=il.lucht.zon;if(!z)return;
 const l=c.createRadialGradient(z.x,z.y,0,z.x,z.y,z.straal);l.addColorStop(0,z.kleur+'88');l.addColorStop(1,z.kleur+'00');c.fillStyle=l;c.fillRect(Math.max(0,z.x-z.straal),Math.max(0,z.y-z.straal),z.straal*2,z.straal*2);
}
// ---------- zee ----------
function zee(c,il){
 const k=il.zee.kleuren,g=c.createLinearGradient(0,630,0,805);g.addColorStop(0,k[0]);g.addColorStop(.4,k[1]);g.addColorStop(1,k[2]);c.fillStyle=g;c.fillRect(0,650,530,175);
 for(let i=0;i<1800;i++){
  const x=ruis(i,1)*500,y=652+ruis(i,2)*172;
  c.strokeStyle=i%4?'#cdebe45a':'#f8f9e6b0';c.lineWidth=.4+(y-650)/200;
  c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+3,y-1,x+8,y+1,x+10+ruis(i,3)*15,y);c.stroke();
 }
}
// ---------- terrein ----------
function terreinAsset(c,h,il,geo,img){
 // Vaste kustvlakte en diepte; per kolom een afzonderlijke hoogteprojectie.
 const t=il.terrein;
 c.fillStyle=t.kustvlakte;c.beginPath();c.moveTo(390,650);c.quadraticCurveTo(460,690,500,760);c.lineTo(1600,760);c.lineTo(1600,710);c.closePath();c.fill();
 const bron=canvas(),bc=bron.getContext('2d');bc.drawImage(img,...t.bronvak,...t.doelvak);
 for(let x=390;x<1600;x++){
  const top=geo.contourY(x),nieuw=geo.landPunt(x,top,h).y;
  c.drawImage(bron,x,top,1,760-top,x,nieuw,1,760-nieuw);
 }
 const vlakte=c.createLinearGradient(0,730,0,820);vlakte.addColorStop(0,t.vlakte[0]);vlakte.addColorStop(1,t.vlakte[1]);
 c.fillStyle=vlakte;c.beginPath();c.moveTo(450,750);c.bezierCurveTo(750,760,1100,758,1600,750);c.lineTo(1600,820);c.lineTo(500,820);c.closePath();c.fill();
 // Kleine bodemvariatie in het lage terrein: ook bij nulhoogte geen kale balk.
 for(let i=0;i<5500;i++){
  const x=420+ruis(i,11)*1180,y=760+ruis(i,12)*60;
  c.fillStyle=i%2?t.spikkels[0]:t.spikkels[1];c.fillRect(x,y,2+ruis(i,13)*6,1);
 }
}
// ---------- kust ----------
function kust(c,il,img){
 const ps=[];for(let i=0;i<=100;i++){const t=i/100;ps.push({x:390+110*t+7*Math.sin(t*7),y:650+170*t});}
 c.save();
 c.lineJoin='round';c.lineCap='round';
 // Ondiep water, nat zand en droge berm als in elkaar overlopende rand.
 pad(c,ps.map(p=>({x:p.x-12,y:p.y})));c.strokeStyle='#4d9dab';c.lineWidth=26;c.stroke();
 pad(c,ps.map(p=>({x:p.x-6,y:p.y})));c.strokeStyle='#86c4bc';c.lineWidth=18;c.stroke();
 pad(c,ps);c.strokeStyle='#a5a17b';c.lineWidth=15;c.stroke();
 pad(c,ps.map(p=>({x:p.x+5,y:p.y})));c.strokeStyle=il.kust.strand;c.lineWidth=11;c.stroke();
 for(let i=1;i<ps.length;i++){
  const p=ps[i];const r=ruis(i,81);
  c.fillStyle=i%2?'#f4e3aa99':'#6d765655';
  c.fillRect(p.x+2+r*10,p.y-2,1+r*4,1+r);
  if(i%3!==0){
    c.strokeStyle=i%4?'#e1f3df83':'#ffffffae';c.lineWidth=.6+ruis(i,82);
    c.beginPath();c.moveTo(p.x-8-r*7,p.y-2);c.quadraticCurveTo(p.x-10,p.y,p.x-7,p.y+2);c.stroke();
  }
 }
 c.restore();
 if(!il.kust.begroeiing)return;
 for(let i=0;i<40;i++){
  const t=.35+ruis(i,43)*.65,x=390+110*t+7*Math.sin(t*7)+9+ruis(i,44)*12,y=650+170*t;
  const maat=8+ruis(i,45)*8;
  c.drawImage(img,img.width*.75,img.height*.64,img.width*.25,img.height*.36,x-maat*.5,y-maat*.6,maat,maat*.65);
 }
}
// ---------- oppervlaktewater ----------
function rivier(c,h,il,geo){
 const ps=geo.rivierRoute(h),mond=ps.at(-1).beeld,k=il.water.kleuren;
 const lint=(extra)=>{
  const links=[],rechts=[];
  for(let i=0;i<ps.length;i++){
   const p=ps[i].beeld,a=ps[Math.max(0,i-1)].beeld,b=ps[Math.min(ps.length-1,i+1)].beeld;
   const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,w=(il.water.bron+il.water.verbreding*(i/(ps.length-1))**2)/2+extra;
   links.push({x:p.x-dy/l*w,y:p.y+dx/l*w});rechts.push({x:p.x+dy/l*w,y:p.y-dx/l*w});
  }
  pad(c,[...links,...rechts.reverse()]);c.closePath();c.fill();
 };
 c.fillStyle=k.oever;lint(4);c.fillStyle=k.ondiep;lint(0);c.fillStyle=k.diep;lint(-1.1);
 pad(c,ps.map(p=>p.beeld));c.strokeStyle=k.glans;c.lineWidth=1.1;c.stroke();
 if(!il.water.monding)return;
 c.fillStyle='#70b4bf';c.beginPath();c.moveTo(mond.x+7,mond.y-10);c.bezierCurveTo(mond.x-15,mond.y-6,mond.x-35,mond.y-6,mond.x-52,mond.y+3);c.bezierCurveTo(mond.x-30,mond.y+12,mond.x-5,mond.y+13,mond.x+9,mond.y+10);c.fill();
}
// ---------- bodem ----------
function bodemLagen(c,il,img){
 const b=il.bodem;
 c.fillStyle=b.basis;c.fillRect(0,820,W,80);
 for(let j=0;j<b.lagen.length;j++){
  c.fillStyle=b.lagen[j];c.beginPath();c.moveTo(0,820+j*16);
  for(let x=0;x<=W;x+=8)c.lineTo(x,820+j*16+5*Math.sin(x/230+j));
  c.lineTo(W,900);c.lineTo(0,900);c.fill();
 }
 for(let i=0;i<8000;i++){
  c.fillStyle=i%2?'#eee3c43b':'#353c363b';c.fillRect(ruis(i,20)*W,820+ruis(i,21)*80,1+ruis(i,22)*5,1);
 }
 c.drawImage(img,0,650,1600,250,0,820,1600,80);
 // Gronddek boven de doorsnede; zee links is apart aangegeven.
 const zeeRand=il.zee.aanwezig?500:0;
 c.fillStyle=b.dek[0];c.fillRect(zeeRand,817,1600-zeeRand,6);c.fillStyle=b.dek[1];c.fillRect(zeeRand,820,1600-zeeRand,4);
 if(il.zee.aanwezig){c.fillStyle='#3785a0';c.fillRect(0,817,500,6);}
}
// ---------- vegetatie ----------
function afstandTotRivier(x,y,ps){
 let min=Infinity;
 for(let i=0;i<ps.length-1;i++){
  const a=ps[i].beeld,b=ps[i+1].beeld,dx=b.x-a.x,dy=b.y-a.y,t=klem(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy));
  min=Math.min(min,Math.hypot(x-a.x-t*dx,y-a.y-t*dy));
 }
 return min;
}
function atlasZones(c,h,il,geo,img){
 const v=il.vegetatie,profiel=v.profiel,items=[],route=il.water.soort==='rivier'?geo.rivierRoute(h):null;
 for(let i=0;i<v.pogingen;i++){
  const x=430+ruis(i,31)*1170,top=geo.contourY(x),y=top+ruis(i,32)*(818-top);
  const p=geo.landPunt(x,y,h);if(route&&afstandTotRivier(p.x,p.y,route)<19)continue;
  const steil=klem((p.z-1600)/1600)*.5,keuze=v.kies(p.z,steil,ruis(i,33),profiel);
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

// ---------- hoogteveld (regionale scènes) ----------
// Eén hoogteveld per scène, gedeeld door reliëf, water en vegetatie, zodat alles op hetzelfde terrein staat.
const velden=new WeakMap();
const veldVan=geo=>{if(!velden.has(geo))velden.set(geo,maakHoogteveld(geo.spec));return velden.get(geo);};
// Project a diffuse material into the existing relief, not over the independent water/bodem layers.
const materialen=new WeakMap();
function materiaalVan(img){
 if(!img)return null;
 if(!materialen.has(img)){
  const cv=document.createElement('canvas');cv.width=cv.height=256;
  const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0,256,256);
  materialen.set(img,ctx.getImageData(0,0,256,256).data);
 }
 return materialen.get(img);
}
const spiegelCoord=n=>{const i=Math.floor(n)&511;return i<256?i:511-i;};
function terreinVeld(c,il,geo,asset){
 const t=il.terrein,mat=materiaalVan(asset);
 const kleur=mat?(z,h,x,d,n)=>{
  const basis=t.kleur(z,h,x,d,n), sterkte=t.materiaal(z,h,x,d);
  if(!sterkte)return basis;
  const u=spiegelCoord(x*.78+d*220), v=spiegelCoord(d*1200-z*1.35);
  const i=(u+v*256)*4, detail=((mat[i]+mat[i+1]+mat[i+2])/3-128)/128*sterkte;
  return basis.map(q=>Math.min(255,Math.max(0,q*(1+detail))));
 }:t.kleur;
 tekenHoogteveld(c,veldVan(geo),{kleur,licht:t.licht,wandInterpolatie:t.wandInterpolatie,overslaan:il.zee.plek,nevel:rgb(t.nevel),nevelSterkte:t.nevelSterkte,korrel:t.korrel});
}
// Zee, strand en oppervlaktewater gebruiken dezelfde vlaktekenaar: een plekfunctie en een stijl.
function vlakVeld(c,deel,geo){tekenWaterveld(c,veldVan(geo),deel.plek,{...deel.stijl,nevel:deel.stijl.nevel&&rgb(deel.stijl.nevel)});}
function waterVeld(c,il,geo){vlakVeld(c,il.water,geo);}
function plantVeld(c,il,geo,atlas){
 const v=il.vegetatie,veld=veldVan(geo),bank=maakSpritebank(v.sprites,rgb(v.nevel),5,atlas);
 tekenPlantveld(c,veld,bank,v.kies,{pogingen:v.pogingen,inWater:(x,d)=>!!(il.water.plek?.(x,d)||il.zee.plek?.(x,d)),schaduw:true});
}

// Register van tekenaars. Elke tekenaar krijgt (context, h, illustratie, geometrie, assets).
// Een regio voegt hier een nieuwe soort toe; bestaande soorten veranderen dan niet.
export const TEKENAARS = {
 lucht:{verloop:(c,h,il)=>luchtVerloop(c,il)},
 zee:{standaard:(c,h,il)=>zee(c,il),hoogteveld:(c,h,il,geo)=>vlakVeld(c,il.zee,geo)},
 relief:{'asset-contour':(c,h,il,geo,a)=>terreinAsset(c,h,il,geo,a.relief),hoogteveld:(c,h,il,geo,a)=>terreinVeld(c,il,geo,a.materiaal)},
 kust:{standaard:(c,h,il,geo,a)=>kust(c,il,a.vegetatie),'hoogteveld-strand':(c,h,il,geo)=>vlakVeld(c,il.kust,geo)},
 water:{rivier:(c,h,il,geo)=>rivier(c,h,il,geo),hoogteveld:(c,h,il,geo)=>waterVeld(c,il,geo),geen:()=>{}},
 vegetatie:{'atlas-zones':(c,h,il,geo,a)=>atlasZones(c,h,il,geo,a.vegetatie),'hoogteveld-planten':(c,h,il,geo,a)=>plantVeld(c,il,geo,a.atlas),geen:()=>{}},
 bodem:{'asset-lagen':(c,h,il,geo,a)=>bodemLagen(c,il,a.bodem),'procedurele-lagen':(c,h,il)=>tekenBodemlagen(c,il.bodem,il.bodem.zeeTot||0)}
};
const SOORT={lucht:il=>il.lucht.soort,zee:il=>il.zee.aanwezig?(il.zee.soort||'standaard'):null,relief:il=>il.terrein.soort,kust:il=>il.kust.aanwezig?(il.kust.soort||'standaard'):null,water:il=>il.water.soort,vegetatie:il=>il.vegetatie.soort,bodem:il=>il.bodem.soort};
/** Welke tekenaar elke laag gebruikt; null = laag blijft leeg (bijvoorbeeld geen zee). Gooit bij een onbekende soort. */
export function laagPlan(scene){
 const il=scene.illustratie;
 return Object.fromEntries(Object.keys(TEKENAARS).map(id=>{
  const soort=SOORT[id](il);
  if(soort!==null&&!TEKENAARS[id][soort])throw Error(`Scène ${scene.id}: geen tekenaar voor ${id} "${soort}"`);
  return [id,soort];
 }));
}

const cache=new Map(), lopend=new Map();
// De optionele atlas bevat exact dezelfde 54 basisplanten, zonder verliescompressie.
// Bij een ontbrekend bestand blijft de oorspronkelijke deterministische tekenaar beschikbaar.
let atlasBelofte;
function laadAtlas(){
 return atlasBelofte ||= new Promise(resolve=>{const i=new Image();i.onload=()=>resolve({beeld:i,vakken:AMAZONE_VAKKEN});i.onerror=()=>resolve(null);i.src='beeld/assets/amazone-sprites.png';});
}
export async function maakPanorama(hoogte,scene=GEMATIGDE_SCENE){
 const key=scene.id+':'+hoogte;
 if(cache.has(key)){const hit=cache.get(key);cache.delete(key);cache.set(key,hit);return hit;}
 if(lopend.has(key))return lopend.get(key);
 const taak=bouw(hoogte,scene).then(exports=>{
  cache.set(key,exports);if(cache.size>4)cache.delete(cache.keys().next().value);return exports;
 }).finally(()=>lopend.delete(key));
 lopend.set(key,taak);return taak;
}
async function bouw(hoogte,scene){
 const il=scene.illustratie,geo=il.geometrie,plan=laagPlan(scene);
 const namen=il.assets,sleutels=Object.keys(namen);
 const [beelden,atlas]=await Promise.all([Promise.all(sleutels.map(k=>k==='materiaal'?laad(namen[k]).catch(()=>null):laad(namen[k]))),scene.id==='amazone'?laadAtlas():null]);
 const assets={...Object.fromEntries(sleutels.map((k,i)=>[k,beelden[i]])),atlas},exports={};
 // Eén tijdelijk groot canvas, direct na elke laag exporteren en daarna vrijgeven.
 const laag=canvas(),c=laag.getContext('2d');
 for(const id of ['lucht','zee','relief','kust','water','vegetatie','bodem']){
  laag.width=W;
  if(plan[id]!==null)TEKENAARS[id][plan[id]](c,hoogte,il,geo,assets);
  exports[id]=laag.toDataURL('image/png');
 }
 laag.width=laag.height=0;
 return exports;
}
