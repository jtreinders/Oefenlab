/* Eigen isometrische maquette van de campagne. Spelregels blijven in wereld.js. */
'use strict';
const WERELDBEELD=(()=>{
const breedte=720,hoogte=396,dx=20,dy=9.6,ox=400,oy=64;
const iso=(x,y,z=0)=>[ox+(x-y)*dx,oy+(x+y)*dy-z];
let basis=null,klasse=0;
function vlak(g,p,fill,rand=null,lw=1){
 g.beginPath();for(let i=0;i<p.length;i++){if(i)g.lineTo(...p[i]);else g.moveTo(...p[i]);}g.closePath();
 if(fill){g.fillStyle=fill;g.fill();}
 if(rand){g.strokeStyle=rand;g.lineWidth=lw;g.stroke();}
}
function lijn(g,a,b,k,w=1){
 g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();
}
function oval(g,x,y,w,h,fill){
 g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=fill;g.fill();
}
function deel(g,x,y,w,h,c,z=0,rand=null,lw=1){
 vlak(g,[iso(x,y,z),iso(x+w,y,z),iso(x+w,y+h,z),iso(x,y+h,z)],c,rand,lw);
}
function blok(g,x,y,w,h,z,hg,c,schaduw=true){
 const p=[iso(x,y,z),iso(x+w,y,z),iso(x+w,y+h,z),iso(x,y+h,z)];
 const b=[iso(x,y,z+hg),iso(x+w,y,z+hg),iso(x+w,y+h,z+hg),iso(x,y+h,z+hg)];
 if(schaduw&&z===0)deel(g,x+.15,y+.24,w,h,'#14231c40');
 vlak(g,[p[3],p[2],b[2],b[3]],c[2],'#26241d60');
 vlak(g,[p[1],p[2],b[2],b[1]],c[1],'#26241d60');
 vlak(g,b,c[0],'#f4eedb44',.8);
}
function text(g,x,y,z,s,color='#f2e9bf'){
 const [xx,yy]=iso(x,y,z);g.font='800 11px system-ui';g.textAlign='center';g.fillStyle=color;g.fillText(s,xx,yy);g.textAlign='left';
}
function boom(g,x,y,s){
 const [a,b]=iso(x,y);oval(g,a+7,b+2,18*s,5.5*s,'#152c22aa');
 blok(g,x-.065,y-.065,.13,.13,0,19*s,['#9b7955','#6a503b','#56382d'],false);
 for(const [u,v,r,k] of [[-8,-22,13,'#235b3e'],[2,-25,17,'#296644'],[11,-22,11,'#235540'],[-11,-32,11,'#408552'],[7,-35,15,'#4e9056'],[1,-44,11,'#73a965'],[11,-37,7,'#75a764'],[-3,-39,8,'#85b478'],[-4,-27,8,'#5b9959']])
  oval(g,a+u*s,b+v*s,r*s,r*.83*s,k);
}
function base(g){
 const bg=g.createLinearGradient(0,0,0,hoogte);bg.addColorStop(0,'#1b2c26');bg.addColorStop(1,'#0e201f');g.fillStyle=bg;g.fillRect(0,0,breedte,hoogte);
 oval(g,375,294,239,57,'#08181176');oval(g,362,288,212,59,'#0c191ad0');
 const e=[iso(0,0),iso(12,0),iso(12,16),iso(0,16)],b=[iso(0,0,-12),iso(12,0,-12),iso(12,16,-12),iso(0,16,-12)];
 vlak(g,[e[1],e[2],b[2],b[1]],'#4e4e33','#98754a');
 vlak(g,[e[2],e[3],b[3],b[2]],'#694f38','#98754a');
 for(let i=0;i<16;i++){
   lijn(g,iso(12,i+.35,-4),iso(12,i+.80,-4.8),'#90815395',1.8);
   lijn(g,iso(i%12,16,-7-(i%3)),iso(i%12+.8,16,-8),'#cf996683',1.3);
 }
 let zaad=83;const rnd=()=>{zaad=(zaad*1664525+1013904223)>>>0;return zaad/4294967296;};
 const gras=['#4a7445','#507946','#416a40','#567e46','#487342'];
 const patio=['#9ca8a3','#bac0ae','#919d93','#aeb3a4'];
 const tapijt=['#a87559','#ae7b5c','#b58561','#b78968'];
 for(let y=0;y<16;y++)for(let x=0;x<12;x++){
   const kleur=x>=4?gras[(rnd()*gras.length)|0]:y<9?patio[(x+y*2+y%2)%patio.length]:tapijt[(x+y*3)%tapijt.length];
   deel(g,x,y,1,1,kleur,0,'#243b2b9c',.66);
   if(x>=4){
     for(let i=0;i<5;i++){
       const [px,py]=iso(x+.12+rnd()*.75,y+.13+rnd()*.72),f=rnd(); 
       lijn(g,[px,py],[px+1.2+f*2.7,py-1.6-f],i===0?'#abac6c82':'#89a86b68',.8);
     }
   }else if(y>=9){
      const [a,b]=iso(x+.39,y+.36);lijn(g,[a,b],[a+6,b+1],'#e7aa7b34');
   }
 }
 // Walkway plus front doorway, garden shed path, and fence along the far property line.
 for(const [x,y] of [[4,11],[5,11],[6,11],[7,11],[7,12],[7,13],[7,14],[7,15]])
  blok(g,x+.13,y+.19,.74,.66,0,2,['#aaa287','#827c65','#696953']);
 for(let x=4.2;x<12;x+=.71)blok(g,x,.04,.055,.13,0,15,['#ded7b3','#9e9c7a','#bfb998'],false);
 for(const z of [6,12])blok(g,4,.075,8,.045,z,2,['#e2dcb7','#a1a182','#a5a283'],false);
 for(let y=1;y<15;y+=.74)if(y<9.5||y>12.2){
  const [a,b]=iso(4.21,y,1);
  oval(g,a,b,6.6,2.4,'#314e33');
  oval(g,a-1,b-2,4,3.8,y<8?'#6f9b52':'#779e55');
  if(Math.floor(y)%3===0)oval(g,a+1,b-5,1.3,1.3,'#f1bc64');
 }
 // Two cutaway walls, window frames, patched plaster and baseboards.
 const wal=['#e6d9ac','#c6bd92','#807f65'];
 blok(g,.01,0,.15,16,0,35,wal,false);
 blok(g,.16,.03,3.8,.14,0,35,wal,false);
 blok(g,.155,0,.065,16,0,4,['#b7b391','#88816c','#71745f'],false);
 blok(g,.16,.16,3.61,.045,0,4,['#b7b391','#88816c','#71745f'],false);
 for(const [y,lang] of [[1.05,1.22],[5.3,1.5],[10.9,1.86],[14,1.08]]){
  vlak(g,[iso(.17,y,13),iso(.17,y+lang,13),iso(.17,y+lang,28),iso(.17,y,28)],'#91b5bd','#e7e2bb',2.4);
  vlak(g,[iso(.19,y+.09,14),iso(.19,y+lang-.13,14),iso(.19,y+lang-.13,21),iso(.19,y+.09,21)],'#5d8e92');
  lijn(g,iso(.19,y+lang/2,13),iso(.19,y+lang/2,28),'#e7e2bb',1.6);
 }
 // Kitchen and wash basin. Counters occupy one wall, leaving the central squares readable.
 const kast=['#ddd4b5','#8f9b84','#a6aa90'],hout=['#bd8e60','#87634c','#70543d'];
 for(let y=.4;y<5.4;y+=.63)blok(g,.24,y,.57,.60,0,10,kast);
 blok(g,.20,.30,.71,5.20,10,2,['#d9d4b8','#a7aa99','#8b8e80'],false);
 blok(g,.33,.62,.48,.92,12,1,['#96b5bc','#76909a','#556c73'],false);
 deel(g,.37,.75,.32,.61,'#526e7c',13.2,'#ced4ca',1);
 const [fx,fy]=iso(.57,1.41,13);lijn(g,[fx,fy],[fx,fy-6],'#d2dde0',1.6);lijn(g,[fx,fy-6],[fx+4,fy-5],'#bdd3da',1.2);
 blok(g,.22,4.75,.65,.76,0,25,['#e4e5cf','#a9b5a9','#829486']);
 for(let y=2.65;y<4.2;y+=.29) {const [x0,y0]=iso(.55,y,12.5);oval(g,x0,y0,2,1.2,'#5b6262');}
 for(let y=5.9;y<8.9;y+=.55)deel(g,1.24,y,2.0,.22,'#859f997e',.05);
 blok(g,1.50,6.8,1.05,1.08,0,10,hout);blok(g,1.56,6.90,.38,.32,10,1,['#c7c795','#999d72','#8b8e60']);
 for(const [x,y] of [[1.04,7.23],[2.67,7.20],[1.84,8.17]])blok(g,x,y,.35,.37,0,4,hout);
 // Living room: rug, couch, fireplace cabinet, side table and small steps at entrance.
 deel(g,.82,10.12,2.55,3.45,'#9b4845',.25,'#d58c62',1.5);
 deel(g,1.02,10.39,2.15,2.9,'#a85a50',.37,'#e0a37a',.9);
 for(let y=10.72;y<12.97;y+=.39)deel(g,1.17,y,1.84,.045,'#c27d666e',.44);
 blok(g,.27,10.1,.78,2.95,0,7,['#407a72','#345b58','#274a47']);
 blok(g,.24,10.08,.24,2.99,7,9,['#63988a','#437c71','#315c54'],false);
 for(let y=10.48;y<12.31;y+=.76)blok(g,.48,y,.50,.53,7,2,['#75a092','#51877b','#4a776a'],false);
 blok(g,1.63,11.38,.8,1.37,0,6,hout);
 blok(g,1.79,11.57,.29,.43,6,1,['#ceab82','#9b7a5a','#8e6e52']);
 blok(g,.28,14.12,.53,1.42,0,8,hout);
 blok(g,.18,14.38,.33,.78,8,7,['#536f61','#3d544c','#334439'],false);
 blok(g,3.66,11.15,.42,.90,0,2,['#d5bb87','#9b885e','#796f52']);
 blok(g,3.94,11.25,.25,.73,0,1.2,['#a0a18a','#7f816b','#6d6c58']);
 // Garden landmarks: low planted bed, lawn border and red-roofed garden shed in the far corner.
 for(const [x,y,sc] of [[10.86,1.53,1.12],[11.52,3.04,.83],[10.85,13.4,1.06],[10.10,14.55,.72]])boom(g,x,y,sc);
 for(const [x,y,sc] of [[7.8,3.44,1],[9.12,7.27,.85],[8.8,14.2,1],[4.66,14.77,.7]]) {
   const [q,r]=iso(x,y);oval(g,q+3,r+2,8*sc,2.4*sc,'#203c29');oval(g,q,r,6*sc,3.5*sc,'#83a265');oval(g,q-1.4*sc,r-1.4,4.3*sc,2.8*sc,'#a2b67d');
 }
 blok(g,6.12,.42,1.46,1.6,0,18,['#b4a279','#8a7355','#a38764']);
 blok(g,6.02,.32,1.67,1.79,18,3,['#a05f46','#764837','#803f32'],false);
 for(let y=.42;y<2.1;y+=.27)lijn(g,iso(6.08,y,21.1),iso(7.62,y,21.1),'#d39061a0');
 // Small area captions in the scene, separate from the per-tile status.
 text(g,1.9,2.85,23,'HUIS');
 text(g,9.4,9.15,1,'TUIN','#e0e8b8');
}
function positie(id){return iso(id%12+.5,(id/12|0)+.5);}
function teken(canvas,w,selected){
 if(!canvas||!w||canvas.hidden)return;
 const rect=canvas.getBoundingClientRect();if(rect.width<5)return;
 const d=Math.min(2,window.devicePixelRatio||1),s=rect.width/breedte;
 const ww=Math.round(rect.width*d),hh=Math.round(rect.width*hoogte/breedte*d);
 if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh;}
 if(!basis||klasse!==d){basis=document.createElement('canvas');klasse=d;basis.width=breedte*d;basis.height=hoogte*d;const b=basis.getContext('2d');b.scale(d,d);base(b);}
 const g=canvas.getContext('2d');g.setTransform(s*d,0,0,s*d,0,0);g.drawImage(basis,0,0,breedte,hoogte);
 for(const v of w.vakken){
   if(!v.zwartLeeft&&!v.roodLeeft)continue;
   const x=v.id%12,y=v.id/12|0,[a,b]=positie(v.id);
   const kleuren=v.zwartLeeft&&v.roodLeeft?['#29292995','#ffc976']:v.zwartLeeft?['#152c429b','#d4e5f0']:['#7c3029a6','#f5a189'];
   deel(g,x+.08,y+.08,.84,.84,kleuren[0],.2,kleuren[1],.8);
   oval(g,a,b-3.1,5,4,'#151c1cbc');
   if(v.roodLeeft)vlak(g,[[a,b-7],[a+4,b-3],[a,b+1],[a-4,b-3]],'#ff9879',v.zwartLeeft?'#eff4eb':null);
   else oval(g,a,b-3.1,3.2,2.6,'#efeee0');
 }
 for(const v of w.vluchten){
   const a=positie(v.van),b=positie(v.naar);
   g.beginPath();g.moveTo(...a);g.quadraticCurveTo((a[0]+b[0])/2,Math.min(a[1],b[1])-23,b[0],b[1]);
   g.setLineDash([3,5]);g.strokeStyle='#ffcb73';g.lineWidth=1.6;g.stroke();g.setLineDash([]);
   oval(g,b[0],b[1],3.2,2.8,'#ffcb73');
 }
 for(const [id,k,breed] of [[selected,'#ffd768',2],[w.actief,'#f9f2d3',1.3]]){
  if(!Number.isInteger(id))continue;
  const x=id%12,y=id/12|0,[a,b]=positie(id);
  deel(g,x+.03,y+.03,.94,.94,null,.2,k,breed);
  if(id===w.actief){oval(g,a,b-3.1,5.7,5.7,'#edc75a');oval(g,a,b-3.1,2.2,2.2,'#20363b');}
 }
}
function raak(projx,projy){
 const a=(projx-ox)/dx,b=(projy-oy)/dy,x=(a+b)/2,y=(b-a)/2;
 return x>=0&&x<12&&y>=0&&y<16?(y|0)*12+(x|0):null;
}
return {teken,positie,raak,breedte,hoogte};
})();
if(typeof module!=='undefined')module.exports=WERELDBEELD;
