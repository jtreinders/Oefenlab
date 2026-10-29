import {CONTOUR} from './relief-data.mjs';
import {begrensBerghoogte} from '../kern/landschap.mjs';
const TOP=CONTOUR.reduce((a,b)=>a[1]<b[1]?a:b);
export const PROJECTIE=Object.freeze({breedte:1600,hoogte:900,zeeniveau:650,hoogteschaal:(650-TOP[1])/3000,topX:TOP[0],basis:760});
export const klem=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export function ruis(x,y=0){const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n);}
export function contourY(x){
 const i=klem(Math.floor((x-390)/1210*(CONTOUR.length-1)),0,CONTOUR.length-2),a=CONTOUR[i],b=CONTOUR[i+1];
 return a[1]+(b[1]-a[1])*klem((x-a[0])/(b[0]-a[0]));
}
// Het dieptevlak blijft staan wanneer de hoogte verandert. Alleen de relatieve
// elevatie boven dat vlak schaalt; geen uniform uitrekken van een 3000m-plaatje.
export function landPunt(x,bronY,h){
 const top=contourY(x),t=klem((bronY-top)/(760-top)),vloer=Math.max(bronY,Math.max(650,top)+(760-Math.max(650,top))*t);
 const referentieZ=Math.max(0,(vloer-bronY)/PROJECTIE.hoogteschaal);
 const z=referentieZ*begrensBerghoogte(h)/3000;
 return {x,y:vloer-z*PROJECTIE.hoogteschaal,z,diepte:t};
}
export function modelPunt(p){
 const x=p.x<=12?p.x/12*390:p.x<=26?390+(p.x-12)/14*(PROJECTIE.topX-390):PROJECTIE.topX+(p.x-26)/24*(1600-PROJECTIE.topX);
 return {x,y:650-p.z*PROJECTIE.hoogteschaal};
}
export const bronNaarBeeld=(x,y)=>({x:390+(x-100)/1572*1210,y:140+(y-140)/684*620});
const BOVENLOOP=[[1640,480],[1550,510],[1460,535],[1510,555],[1360,590],[1300,615],[1410,648],[1280,670],[1170,680],[1250,710],[1150,725],[1000,733],[880,760],[720,774],[500,777],[300,750],[120,725]].map(([x,y])=>bronNaarBeeld(x,y));
export function rivierRoute(h){
 const ankers=[...BOVENLOOP.slice(0,13),{x:960,y:740},{x:1060,y:765},{x:910,y:787},{x:695,y:780},{x:620,y:802},{x:480,y:812}];
 const punten=[];let vorige=Infinity;
 for(let i=0;i<ankers.length-1;i++){
  const a=ankers[Math.max(0,i-1)],b=ankers[i],c=ankers[i+1],d=ankers[Math.min(ankers.length-1,i+2)];
  for(let j=0;j<10;j++){
   const t=j/10,cat=k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(-a[k]+3*b[k]-3*c[k]+d[k])*t*t*t);
   const q=landPunt(cat('x'),cat('y'),h),z=Math.min(vorige,q.z);vorige=z;
   punten.push({x:q.x,z,beeld:{x:q.x,y:q.y+(q.z-z)*PROJECTIE.hoogteschaal}});
  }
 }
 const mond=ankers.at(-1);punten.push({x:mond.x,z:0,beeld:mond});return punten;
}
