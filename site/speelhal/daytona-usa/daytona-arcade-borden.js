/* Fictional Oefenlab ads. These are track scenery, not clicks or gameplay. */
(function(scope){
'use strict';
const cards={
  rem:{head:['REMMEN?','GOED IDEE.'],lab:'REMWEG & VEILIGHEID',mark:'rem',base:'#29102c',hot:'#ff4f5c',ink:'#ffde6e'},
  kracht:{head:['GRIP','GEZOCHT.'],lab:'KRACHTEN & DRUK',mark:'band',base:'#252045',hot:'#ff9c34',ink:'#fff0a3'},
  teken:{head:['BOCHT GEMIST?','TEKEN ’M.'],lab:'KRACHTEN TEKENEN',mark:'pijl',base:'#113456',hot:'#3ccbf4',ink:'#fff49a'},
  stroom:{head:['WAT EEN','SPANNING!'],lab:'SCHAKELINGEN',mark:'vonk',base:'#153e4c',hot:'#35e5b7',ink:'#dcffe5'},
  rit:{head:['SNELHEID','OP PAPIER.'],lab:'BEWEGINGSDIAGRAMMEN',mark:'grafiek',base:'#13294d',hot:'#2aaaff',ink:'#edfaff'},
  oefen:{head:['OEFENLAB','NET OP TIJD.'],lab:'jtreinders.nl',mark:'vlag',base:'#241551',hot:'#ff5f9a',ink:'#fff095',site:true}
};
const plan=[
 [[255, 1,'rit'],[586,-1,'rem'],[1214, 1,'oefen']],
 [[654,-1,'kracht'],[1650,1,'teken'],[2668,-1,'oefen']],
 [[520,-1,'stroom'],[2275,1,'rem'],[4745,-1,'oefen']]
];
const W=13.8,H=4.05;
function makeArt(T,id){
 const a=cards[id],c=document.createElement('canvas');c.width=768;c.height=224;
 const g=c.getContext('2d'),p=g.createLinearGradient(0,7,700,221);
 p.addColorStop(0,a.base);p.addColorStop(1,'#10142c');g.fillStyle=p;g.fillRect(0,0,768,224);
 g.fillStyle=a.hot;g.fillRect(0,0,768,11);g.fillRect(0,213,768,11);
 // Slanted graphic motif leaves the large headline uncluttered.
 g.fillStyle='rgba(255,255,255,.075)';
 for(let i=0;i<4;i++){const x=470+i*34;g.beginPath();g.moveTo(x,10);g.lineTo(x+19,10);g.lineTo(x-54,215);g.lineTo(x-73,215);g.fill();}
 g.textBaseline='middle';g.fillStyle='#fffcf0';g.font='italic 900 61px system-ui,sans-serif';
 g.fillText(a.head[0],26,53,545);g.fillStyle=a.ink;g.fillText(a.head[1],26,114,535);
 g.fillStyle=a.hot;g.fillRect(25,154,527,46);g.fillStyle='#111728';
 g.font=a.site?'italic 900 39px system-ui,sans-serif':'900 34px system-ui,sans-serif';
 g.fillText(a.lab,37,178,504);
 g.save();g.translate(650,105);
 g.fillStyle='#151a2e';g.strokeStyle=a.hot;g.lineWidth=7;
 g.beginPath();g.arc(0,0,75,0,2*Math.PI);g.fill();g.stroke();
 g.fillStyle=a.ink;g.strokeStyle=a.ink;g.lineWidth=8;g.lineJoin='round';g.lineCap='round';
 if(a.mark==='rem'){
   g.beginPath();g.arc(0,0,38,0,2*Math.PI);g.stroke();g.beginPath();g.arc(0,0,14,0,2*Math.PI);g.fill();
   g.fillStyle=a.hot;g.fillRect(28,-27,22,55);
 }else if(a.mark==='band'){
   g.beginPath();g.ellipse(0,0,29,53,-.42,0,2*Math.PI);g.stroke();
   for(let j=0;j<4;j++){g.beginPath();g.moveTo(-25+j*9,-24-j*6);g.lineTo(-2+j*9,2-j*6);g.stroke();}
 }else if(a.mark==='pijl'||a.mark==='grafiek'){
   g.beginPath();g.moveTo(-44,36);g.lineTo(-16,36);g.lineTo(+4,2);g.lineTo(38,-29);g.stroke();
   g.beginPath();g.moveTo(15,-28);g.lineTo(38,-29);g.lineTo(39,-7);g.stroke();
   if(a.mark==='grafiek'){g.lineWidth=5;g.beginPath();g.moveTo(-43,-40);g.lineTo(-43,47);g.lineTo(46,47);g.stroke();}
 }else if(a.mark==='vonk'){
   g.beginPath();g.moveTo(10,-53);g.lineTo(-31,8);g.lineTo(-4,8);g.lineTo(-14,50);g.lineTo(39,-15);g.lineTo(9,-15);g.fill();
 }else{
   g.beginPath();g.moveTo(-36,50);g.lineTo(-36,-47);g.stroke();
   for(let y=0;y<4;y++)for(let x=0;x<5;x++){
     g.fillStyle=(x+y)%2?a.hot:'#fffcf0';g.fillRect(-32+x*16,-47+y*15,16,15);
   }
 }
 g.restore();
 const tex=new T.CanvasTexture(c);tex.anisotropy=4;return tex;
}
function add(T,L,root,nr){
 const grid=new Map(),cell=20;
 for(let i=0;i<L.n;i++){
   const k=Math.floor(L.X[i]/cell)+':'+Math.floor(L.Z[i]/cell);
   if(!grid.has(k))grid.set(k,[]);grid.get(k).push(i);
 }
 const clip=(x,l,h)=>Math.max(l,Math.min(x,h));
 // Continuous segment test against all nearby lanes, not only the intended lane.
 function roadAt(x,y,z,head){
   let ix=Math.floor(x/cell),iz=Math.floor(z/cell);
   for(let a=ix-1;a<=ix+1;a++)for(let b=iz-1;b<=iz+1;b++){
     for(const j of grid.get(a+':'+b)||[]){
       const dx=x-L.X[j],dz=z-L.Z[j],s=dx*L.TX[j]+dz*L.TZ[j],u=dx*L.NX[j]+dz*L.NZ[j];
       if(s<-.75||s>L.LEN[j]+.75||Math.abs(u)>L.W[j]*.5+.65)continue;
       const t=clip(u/L.W[j]+.5,0,1),height=L.YL[j]*(1-t)+L.YR[j]*t;
       if(y<height+6&&head>height-.25)return true;
     }
   }
   return false;
 }
 function safe(i,side){
   if(L.DAK[i]<900)return null;
   // Forward approaches should look at a board head-on, not into a corner.
   let prior=i;
   while(prior>0&&L.S[i]-L.S[prior]<32)prior--;
   if(L.TX[prior]*L.TX[i]+L.TZ[prior]*L.TZ[i]<.91)return null;
   const lat=side*(L.W[i]*.5+W*.5+2.7),g=side>0?L.YR[i]:L.YL[i];
   const xx=L.X[i]+lat*L.NX[i],zz=L.Z[i]+lat*L.NZ[i];
   for(let x=-W/2;x<=W/2+.03;x+=W/16)for(const d of [-.27,.27]){
     if(roadAt(xx+x*L.NX[i]+d*L.TX[i],g-1,zz+x*L.NZ[i]+d*L.TZ[i],g+H+3.1))return null;
   }
   return {i,x:xx,z:zz,g,lat};
 }
 const added=[];
 for(const [target,preferred,id] of plan[nr]||[]){
   let p=null;
   for(const delta of [0,14,-14,29,-29,46,-46,67,-67,92,-92,119,-119]){
     const at=clip(target+delta,95,L.totaal-75);
     let i=0;while(i+1<L.n&&L.S[i+1]<at)i++;
     if(added.some(a=>Math.abs(a.s-L.S[i])<120))continue;
     p=safe(i,preferred)||safe(i,-preferred);if(p)break;
   }
   if(!p)continue;
   const group=new T.Group();group.name='Oefenlab-bord '+id;
   group.position.set(p.x,p.g-1,p.z);
   group.rotation.y=Math.atan2(L.TX[p.i],L.TZ[p.i])+Math.PI;
   const post=new T.MeshLambertMaterial({color:0x56606f}), rim=new T.MeshLambertMaterial({color:0x272b42});
   for(const x of [-W*.31,W*.31]){
     const pole=new T.Mesh(new T.BoxGeometry(.37,5.25,.39),post);pole.position.set(x,2.625,0);group.add(pole);
   }
   const frame=new T.Mesh(new T.BoxGeometry(W,H,.36),rim);
   frame.position.y=4.1+H*.5;group.add(frame);
   const tex=makeArt(T,id),face=new T.MeshBasicMaterial({map:tex});
   face.addEventListener('dispose',()=>tex.dispose());
   const print=new T.Mesh(new T.PlaneGeometry(W-.22,H-.16),face);
   print.position.set(0,frame.position.y,.198);group.add(print);
   group.userData.s=L.S[p.i];group.userData.width=W;group.userData.height=4.1+H;
   root.add(group);added.push({s:L.S[p.i],id});
 }
 return added;
}
scope.DaytonaArcadeBorden={add};
})(globalThis);
