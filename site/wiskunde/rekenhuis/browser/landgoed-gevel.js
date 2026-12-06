// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {project} from './world.js';
const pos=([x,y,z=0])=>{const p=project(x,y);return [p.x,p.y-z].map(n=>n.toFixed(2)).join(',');};
const poly=(points,fill,attrs='')=>`<polygon points="${points.map(pos).join(' ')}" fill="${fill}" ${attrs}/>`;
const line=(points,stroke,width=1,opacity=1)=>`<polyline points="${points.map(pos).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round"/>`;
const slab=(x0,y0,x1,y1,h)=>[[x0,y0,h],[x1,y0,h],[x1,y1,h],[x0,y1,h]];
const choose=(arr,n)=>arr[((n%arr.length)+arr.length)%arr.length];
function stoneWall(point,w,h,side){
 const p=(u,z)=>point(u,z);
 let v=poly([p(0,0),p(w,0),p(w,h),p(0,h)],side?'#ba9b7a':'#d7c7aa');
 let row=0;
 for(let z=8;z<h;z+=10,row++)for(let u=-((row%2)*.34);u<w;u+=.68){
  const a=Math.max(0,u)+.010,b=Math.min(w,u+.68)-.010,t=Math.min(h,z+9.3);
  if(a>=b)continue;
  const shade=choose(side?['#c2a687','#c8ae8d','#b69a7d','#cbb292','#bfa584']:['#e1d1b3','#e5d7ba','#dbc9ab','#d6c3a4','#eadbc0'],row*11+Math.round(u*14));
  v+=poly([p(a,z),p(b,z),p(b,t),p(a,t)],shade);
  if((row+Math.round(u*10))%4===0) v+=line([p(a+.015,z+6),p(a+(b-a)*.63,z+6.6)],side?'#aa896d':'#b29877',.6,.33);
 }
 v+=poly([p(0,0),p(w,0),p(w,9),p(0,9)],side?'#70645a':'#897767');
 v+=line([p(0,9),p(w,9)],'#d6c4a4',1.45,.9);
 return v;
}
function opening(p,u0,u1,z0,z1,{door=false}={}){
 const q=(a,b,c,d,fill,n=0)=>poly([p(a,c,n),p(b,c,n),p(b,d,n),p(a,d,n)],fill);
 let v=q(u0-.045,u1+.045,z0-3,z1+5,'#86715d',.01)+q(u0,u1,z0,z1,'#344643',.029);
 const lo=z0+4,hi=z1-4,a=u0+.09,b=u1-.09,mid=(a+b)/2;
 v+=q(a,b,lo,hi,'url(#gevelglas)',.035);
 v+=poly([p(a,lo+7,.038),p(a,lo+19,.038),p(b,hi-1,.038),p(b,hi-11,.038)],'#e4f2dc','opacity=".25"');
 v+=line([p(mid,lo,.042),p(mid,hi,.042)],'#52625a',2.2);
 if(!door){
  v+=line([p(a,lo+(hi-lo)*.43,.045),p(b,lo+(hi-lo)*.43,.045)],'#60756a',2.1);
  v+=q(u0-.13,u1+.13,z0-4,z0+.1,'#b09977',.07);
  v+=line([p(u0-.15,z0+.5,.09),p(u1+.15,z0+.5,.09)],'#ece0c1',2.6);
 }else{
  v+=q(a,b,lo,lo+18,'#715743',.045);
  v+=line([p(u0-.06,z0,.06),p(u1+.06,z0,.06)],'#cfb89e',2.6);
  v+=line([p(mid+.09,lo+31,.055),p(mid+.09,lo+37,.055)],'#e3c280',2.4);
 }
 v+=line([p(u0,z1,.053),p(u1,z1,.053)],'#9da79b',1.15,.85);
 return v;
}
function bouwdeel(r,main,entree){
 const {x,y,width:w,depth:d}=r,X=x+w,Y=y+d,H=main?120:99,rise=main?57:43,peak=x+w/2;
 const east=(u,z,n=0)=>[X+n,y+u,z],south=(u,z,n=0)=>[x+u,Y+n,z];
 let out=poly(slab(x-.02,y-.02,X+.15,Y+.16,0),'#726f59','opacity=".38"');
 out+=stoneWall(east,d,H,true)+stoneWall(south,w,H,false);
 out+=poly([south(0,H),south(w/2,H+rise),south(w,H)],main?'#d8c6a9':'#d8c3a5');
 for(let z=7;z<rise;z+=7){const s=z/rise*w/2;out+=line([south(s,H+z,.008),south(w-s,H+z,.008)],'#a9957b',.8,.52);}
 if(entree){
  out+=opening(east,.29,1.66,35,91)+opening(east,2.09,3.54,8,94,{door:true})+opening(east,4.14,5.63,31,94);
  // Overstek, cedar en warm wandlicht maken de ingang vanaf het pad herkenbaar.
  out+=poly([[X,1.89,101],[X+.61,1.89,101],[X+.61,3.72,101],[X,3.72,101]],'#b78052');
  out+=poly([[X+.61,1.89,101],[X+.61,3.72,101],[X+.61,3.72,94],[X+.61,1.89,94]],'#73513d');
  out+=line([[X+.64,1.91,102],[X+.64,3.71,102]],'#e3b985',2.1);
  for(const yy of [1.86,3.79]){
   out+=line([[X+.043,yy,77],[X+.043,yy,64]],'#5b4b3b',5.0);
   out+=line([[X+.06,yy,74],[X+.06,yy,68]],'#ffe0a2',2.6);
  }
  for(const [x0,x1,y0,y1,z] of [[X,X+1.02,1.91,3.71,2.5],[X,X+.67,2.03,3.59,6],[X,X+.34,2.13,3.48,9]]){
   out+=poly(slab(x0,y0,x1,y1,z),'#dfcdb1');
   out+=poly([[x1,y0,z],[x1,y1,z],[x1,y1,0],[x1,y0,0]],'#9e896d');
   out+=line([[x1,y0,z],[x1,y1,z]],'#f7e8ce',1.7);
  }
 }else{
  out+=opening(east,.5,d-.5,26,78)+opening(south,.48,w-.48,22,78);
 }
 const O=.16,front=Y+.09,back=y-.12,roofZ=(u)=>H+5+rise*(1-Math.abs(u-peak)/(w/2+O));
 out+=poly([[x-O,back,roofZ(x-O)],[peak,back,roofZ(peak)],[peak,front,roofZ(peak)],[x-O,front,roofZ(x-O)]],'url(#rooflicht)');
 out+=poly([[peak,back,roofZ(peak)],[X+O,back,roofZ(X+O)],[X+O,front,roofZ(X+O)],[peak,front,roofZ(peak)]],'url(#roofschaduw)');
 for(let yy=back+.15;yy<front;yy+=.36){
  out+=line([[x-O,yy,roofZ(x-O)+.8],[peak,yy,roofZ(peak)+.8]],'#c5b3a5',.9,.37);
  out+=line([[peak,yy,roofZ(peak)+.8],[X+O,yy,roofZ(X+O)+.8]],'#ad9c90',.85,.45);
  out+=line([[peak,yy+.029,roofZ(peak)+.7],[X+O,yy+.029,roofZ(X+O)+.7]],'#483c36',.65,.53);
 }
 out+=line([[peak,back,roofZ(peak)+1.2],[peak,front,roofZ(peak)+1.2]],'#c7b5a5',3.3,.87);
 out+=line([[x-O,front,roofZ(x-O)],[peak,front,roofZ(peak)],[X+O,front,roofZ(X+O)]],'#605044',4.2);
 out+=line([[X+O,back,roofZ(X+O)],[X+O,front,roofZ(X+O)]],'#695748',4.8);
 return out;
}
const gevelAanraak=(r,s,k,lo,hi)=>r!==s&&(k==='east'
 ?s.x===r.x+r.width&&s.y<r.y+hi&&s.y+s.depth>r.y+lo
 :s.y===r.y+r.depth&&s.x<r.x+hi&&s.x+s.width>r.x+lo);
// Alleen de buitenweergave leest deze gevel. De huisplattegrond en opgeslagen kamers wijzigen niet.
export function gevelSvg(rooms){
 const art=[...rooms].sort((a,b)=>a.x+a.y-b.x-b.y).map(r=>{
  const main=r.id==='room-1';
  const east=main&&!rooms.some(s=>gevelAanraak(r,s,'east',1.85,3.8));
  return '<g data-landgoed-gevelkamer="">'+bouwdeel(r,main,east)+'</g>';
 }).join('');
 return '<g data-landgoed-gevel="" aria-hidden="true"><defs><linearGradient id="gevelglas" x1="0%" y1="100%" x2="95%" y2="0%"><stop stop-color="#4f706b"/><stop offset=".48" stop-color="#7e9c8b"/><stop offset="1" stop-color="#c5e0c8"/></linearGradient><linearGradient id="rooflicht" x2="75%" y2="100%"><stop stop-color="#938076"/><stop offset="1" stop-color="#6e5f59"/></linearGradient><linearGradient id="roofschaduw" x2="65%" y2="100%"><stop stop-color="#746056"/><stop offset="1" stop-color="#554741"/></linearGradient></defs>'+art+'</g>';
}
