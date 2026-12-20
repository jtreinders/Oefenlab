/* Eigen rustige VGA-achtige tuin. Geen origineel beeldmateriaal. */
'use strict';
const RETROTERREIN=(()=>{
const palette=['#59594c','#5f5e51','#656457','#6a695b','#6d6c5e','#727061','#78766a','#646657'];
const rock=['#292d29','#464944','#777c72','#a5aa9a','#c5c6b3'];
let grond=null;
function maakGrond(){
 const c=document.createElement('canvas');c.width=768;c.height=384;const g=c.getContext('2d');const b=g.createImageData(c.width,c.height);
 let n=17231;const r=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
 const kleuren=palette.map(k=>[1,3,5].map(i=>parseInt(k.slice(i,i+2),16)));
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
  const band=Math.sin(x*.021+y*.015)*.6+Math.sin(y*.052-x*.014)*.31, p=r(),k=Math.max(0,Math.min(7,Math.floor(3.5+band+(x+y)%2*.8+(p-.5)*3.2+(p>.97?1:0))));
  const i=(y*c.width+x)*4;b.data.set(kleuren[k],i);b.data[i+3]=255;
 }
 g.putImageData(b,0,0);
 for(let i=0;i<1650;i++){
  const x=(r()*c.width)|0,y=(r()*c.height)|0,t=r(),k=t<.44?'#444638':t<.84?'#8f8c79':'#aaa48c';
  g.fillStyle=k;g.fillRect(x,y,1,t>.93?2:1);
  if(t>.94){g.fillStyle='#41433a';g.fillRect(x+1,y+1,2,1);}
 }
 return c;
}
function vlak(g,a,k){
 g.beginPath();for(let i=0;i<a.length;i++){if(i)g.lineTo(...a[i]);else g.moveTo(...a[i]);}
 g.closePath();g.fillStyle=k;g.fill();
}
function steen(g,x,y,w,h,variant=0){
  g.save();g.translate(Math.round(x/2)*2,Math.round(y/2)*2);g.scale(w/16,h/11);
  const a=[[-8,1],[-6,-3],[-1,-5],[4,-4],[7,-2],[8,2],[5,5],[-2,5],[-7,4]];
  vlak(g,a.map(([xx,yy])=>[xx+1,yy+1]),rock[0]);vlak(g,a,rock[1]);
  vlak(g,[[-7,0],[-5,-3],[-1,-4],[3,-4],[6,-2],[6,1],[3,3],[-5,3]],rock[2]);
  vlak(g,[[-6,-1],[-4,-3],[0,-4],[3,-3],[4,-2],[1,0],[-4,1]],rock[3]);
  const z=variant%3;
  for(const [xx,yy] of [[-4,-1],[-2,-2],[1,-3],[3,-1],[-1,1],[5,0],[-6,1]]){
    g.fillStyle=(xx+yy+z)%3===0?rock[4]:rock[2];g.fillRect(xx,yy,1,1);
  }
  g.restore();
}
function plant(g,x,y,n){
  g.save();g.translate(Math.round(x/4)*4,Math.round(y/4)*4);g.scale(3.6,3.6);if(n%3===0)g.scale(-1,1);
  vlak(g,[[0,5],[-2,1],[-5,0],[-8,-5],[-5,-4],[-1,-1],[-2,-6],[0,-9],[2,-7],[2,-2],[5,-5],[8,-6],[8,-3],[6,0],[2,2],[2,5]],'#323d2e');
  vlak(g,[[-.5,4],[-3,0],[-6,-4],[-4,-3],[1,1],[4,-4],[6,-5],[7,-4],[4,-1],[1,3],[1,5]],'#606d46');
  g.fillStyle='#89916a';g.fillRect(-1,-6,1,4);g.fillRect(4,-3,2,1);g.restore();
}
function tegelBasis(g,S,BW,BH,SW,SH,GX,GY){
 if(!grond)grond=maakGrond();
 g.imageSmoothingEnabled=false;g.drawImage(grond,0,0,BW,BH);
 const O=S.opp;
 for(let i=0;i<SW*SH;i++){
   const x=(i%SW+.5)*GX,y=((i/SW|0)+.5)*GY;
   if(O.rots[i]){
     const x0=i%SW,buur=(x0>0&&O.rots[i-1])||(x0+1<SW&&O.rots[i+1])||O.rots[i-SW]||O.rots[i+SW]; 
     steen(g,x+((i*3)%9)-4,y+((i*5)%9)-4,buur?56:30,buur?38:24,i);
   }else if(O.gras[i]||((i*131+21)%257===0)){
     // Don't cover the floor in high contrast leaves.
     if((O.gras[i]&&(i%4)!==0)||!O.gras[i])plant(g,x,y,i);
   }else if(i%79===8)steen(g,x,y,13+(i%13),9+(i%9),i);
 }
}
function opening(g,x,y,c){
  g.save();g.translate(x,y);
  vlak(g,[[-31,5],[-28,-11],[-12,-22],[10,-21],[29,-10],[32,5],[21,16],[-16,18]],'#4b4734');
  vlak(g,[[-25,3],[-20,-9],[-8,-16],[11,-16],[23,-7],[25,4],[12,13],[-12,14]],c?'#927257':'#9a8d63');
  vlak(g,[[-14,1],[-9,-8],[6,-10],[14,-3],[15,5],[7,10],[-8,9]],'#21231c');
  vlak(g,[[-10,1],[-6,-5],[6,-5],[11,1],[8,5],[-5,6]],'#101511');g.restore();
}
function ant(g,x,y,hoek,kleur,soldaat,fase){
  const f=Math.sin(fase||0)>0?1:0;
  g.save();g.translate(Math.round(x/2)*2,Math.round(y/2)*2);g.rotate(hoek);g.scale(soldaat?2.45:2.08,soldaat?2.45:2.08);
  const dark=kleur==='goud'?'#422d13':kleur==='rood'?'#3c2020':'#202521';
  const licht=kleur==='goud'?'#f4c864':kleur==='rood'?'#c16f61':'#a0a498';
  g.strokeStyle=dark;g.lineWidth=1;g.lineCap='square';
  for(let i=-1;i<=1;i++)for(const p of [-1,1]){
    g.beginPath();g.moveTo(i*2,0);g.lineTo(i*3+.4,p*2);g.lineTo(i*3-2+f,p*4.9);g.stroke();
  }
  g.fillStyle=dark;g.fillRect(-7,-2,5,4);g.fillRect(-6,-3,3,6);g.fillRect(-2,-2,5,4);g.fillRect(3,-2,4,4);
  g.fillStyle=licht;g.fillRect(-6,-2,3,2);g.fillRect(-1,-1,2,1);g.fillRect(4,-1,2,1);
  g.strokeStyle=dark;for(const p of [-1,1]){g.beginPath();g.moveTo(6,p);g.lineTo(9,p*3);g.lineTo(soldaat?8:10,p*(soldaat?1.7:3.3));g.stroke();}
  g.restore();
}
return {tegelBasis,opening,ant};
})();
