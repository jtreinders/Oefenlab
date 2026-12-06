// Hoeken en hoogtes volgen hetzelfde 80×40-tegelraster als world.mjs.
const colors=["#6da833","#70a936","#73ab36","#85b837","#82b638","#86b938"];
export function sportBeeld(stap,rotation){
const draai=(x,y)=>[[x,y],[7-y,x],[10-x,7-y],[y,10-x]][rotation];
const point=([x,y,z=0])=>{const [u,v]=draai(x,y);return ((u-v)*40).toFixed(2)+','+((u+v)*20-z).toFixed(2);};
const points=p=>p.map(point).join(' ');
const poly=(p,c)=>'<polygon points="'+points(p)+'" fill="'+c+'"/>';
const line=(p,c='#edeada',w=1,a=1)=>'<polyline points="'+points(p)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+a+'" stroke-linecap="round" stroke-linejoin="round"/>';
const rect=(x,y,X,Y,z=0)=>[[x,y,z],[X,y,z],[X,Y,z],[x,Y,z]];
const plane=(x,y,X,Y,c,z=0)=>poly(rect(x,y,X,Y,z),c);
const outline=(x,y,X,Y,z=2)=>{const a=rect(x,y,X,Y,z);return line([...a,a[0]],'#f6f1db',2.2);};
const circle=(x,y,r,a=0,b=2*Math.PI)=>Array.from({length:49},(_,i)=>[x+r*Math.cos(a+(b-a)*i/48),y+r*Math.sin(a+(b-a)*i/48),2]);
const noise=i=>{const v=Math.sin(i*12.9898+23.417)*43758.5453;return v-Math.floor(v);};
function hekje(x,y,X,Y){
 let r=poly([[x,y,3],[X,Y,3],[X,Y,27],[x,y,27]],'#525d4260');
 const t=Math.hypot(X-x,Y-y),n=Math.ceil(t*9);
 for(let i=0;i<=n;i++){const u=i/n;r+=line([[x+(X-x)*u,y+(Y-y)*u,4],[x+(X-x)*u,y+(Y-y)*u,25]],'#65715b',.65,.55);}
 for(const z of [4,10,16,22,27])r+=line([[x,y,z],[X,Y,z]],z===27?'#edd2a1':'#929a7a',z===27?2.55:.8,.83);
 for(let i=0;i<=Math.ceil(t);i++){
  const u=i/Math.ceil(t),a=x+(X-x)*u,b=y+(Y-y)*u;
  r+=line([[a,b,0],[a,b,31]],'#74533d',4.2)+line([[a-.023,b,1],[a-.023,b,31]],'#ceaa78',1.45);
 }
 return r;
}
function doel(x,d){
 const y=2.57,Y=4.43,z=48,X=x+d*.62;
 let r=plane(Math.min(x,X),y,Math.max(x,X),Y,'#2b453d50',1);
 r+=poly([[x,y,z],[x,Y,z],[X,Y,28],[X,y,28]],'#f5f0d846');
 r+=poly([[X,y,28],[X,Y,28],[X,Y,1],[X,y,1]],'#e4edcf58');
 r+=poly([[x,Y,0],[X,Y,0],[X,Y,28],[x,Y,z]],'#f3f0ca55');
 for(let i=0;i<=13;i++){
  const k=y+(Y-y)*i/13;
  r+=line([[x,k,z],[X,k,28],[X,k,1]],'#f3f3d9',.85,.78);
 }
 for(let i=0;i<=5;i++){
  const z1=28*i/5;
  r+=line([[X,y,z1],[X,Y,z1]],'#f3f3d9',.75,.78)+line([[x,Y,z*i/5],[X,Y,z1]],'#f3f3d9',.75,.78);
 }
 r+=line([[x,y,1],[x,y,z],[x,Y,z],[x,Y,1]],'#31473d',5)+line([[x,y,1],[x,y,z],[x,Y,z],[x,Y,1]],'#faf7e9',3.3);
 return r;
}
 const fase=stap;
 let r=plane(.02,.1,9.98,6.98,'#a5a58b',0)+plane(.12,.18,9.86,6.9,fase===1?'#bd986d':'#628831',1);
 if(fase>1){
  for(let i=0;i<12;i++){
   const x=.4+i*.77;r+=plane(x,.46,x+.77,6.52,colors[(i%2?0:3)+i%3],1.2);
  }
  r+=plane(.15,4,.94,5,'#d9c8a9',1.25);
  for(let j=0;j<4;j++)r+=line([[.16+j*.19,4,1.4],[.16+j*.19,5,1.4]],'#b6a48b',.9);
 }
 for(let i=0;i<950;i++){
  const x=.39+noise(i*3)*9.21,y=.36+noise(i*3+1)*6.29,s=noise(i*3+2);
  if(fase>1&&x<.95&&y>4&&y<5)continue;
  r+=line([[x,y,1.6],[x+.016+s*.055,y+.02+s*.09,2]],fase===1?(i%2?'#e7c999':'#765540'):(i%2?'#d4e782':'#315829'),.45+s*.47,.11+s*.28);
 }
 if(fase===1){
  for(let i=0;i<8;i++)r+=line([[.5,.9+i*.72,2],[9.6,.9+i*.68,2]],'#a58161',2,.45);
  const corners=rect(.65,.65,9.35,6.35,11);r+=line([...corners,corners[0]],'#f3dcac',1,.76);
  for(const [x,y] of corners)r+=line([[x,y,1],[x,y,17]],'#79573d',3);
 }
 if(fase===3){
  r+=outline(.73,.72,9.27,6.28)+line([[5,.72,2],[5,6.28,2]],'#f6f1db',2.15);
  r+=line(circle(5,3.5,.78),'#f6f1db',2.2);
  for(const x of [5,2.1,7.9])r+=poly(circle(x,3.5,.06),'#f7f1df');
  for(const [x,d] of [[.73,1],[9.27,-1]]){
   for(const [dx,y] of [[1.87,1.6],[.80,2.48]])r+=line([[x,y,2],[x+d*dx,y,2],[x+d*dx,7-y,2],[x,7-y,2]],'#f6f1db',2);
   r+=line(circle(x+d*1.38,3.5,.82,d===1?-0.91:Math.PI-.91,d===1?.91:Math.PI+.91),'#f6f1db',1.75);
  }
 }
 const fence=[[.28,.29,9.72,.29],[.28,.29,.28,4],[.28,5,.28,6.72],[9.72,.29,9.72,6.72],[.28,6.72,9.72,6.72]];
 const depth=(x,y)=>draai(x,y).reduce((a,b)=>a+b,0);
 const parts=[];
 if(fase>1)for(const x of [.73,9.27])parts.push([depth(x,3.5),doel(x,x<5?-1:1)]);
 if(fase===3){
  for(const [x,y,X,Y] of fence)parts.push([depth((x+X)/2,(y+Y)/2),hekje(x,y,X,Y)]);
  for(const [x,y] of [[.24,4.0],[.24,5.0]])parts.push([depth(x,y),line([[x,y,0],[x,y,37]],'#755338',5)+line([[x-.04,y,21],[x-.04,y,37]],'#e2b585',2.2)]);
 }
 for(const [,part] of parts.sort((a,b)=>a[0]-b[0]))r+=part;
 return r;
}
