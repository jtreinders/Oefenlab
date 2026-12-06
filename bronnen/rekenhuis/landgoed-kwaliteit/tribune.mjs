// Hoeken en hoogtes volgen hetzelfde 80×40-tegelraster als world.mjs.
export function tribuneBeeld(stap,rotation,dak=true){
const draai=(x,y)=>[[x,y],[2-y,x],[4-x,2-y],[y,4-x]][rotation];
const point=([x,y,z=0])=>{const [u,v]=draai(x,y);return ((u-v)*40).toFixed(2)+','+((u+v)*20-z).toFixed(2);};
const poly=(ps,f,a=1)=>'<polygon points="'+ps.map(point).join(' ')+'" fill="'+f+'" opacity="'+a+'"/>';
const line=(ps,col,w=1,a=1)=>'<polyline points="'+ps.map(point).join(' ')+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" opacity="'+a+'" stroke-linecap="round" stroke-linejoin="round"/>';
const plane=(x,y,X,Y,z,c,a=1)=>poly([[x,y,z],[X,y,z],[X,Y,z],[x,Y,z]],c,a);
function box(x,y,X,Y,z,h,top,front,side){
 const vx=rotation<2?X:x,vy=rotation===0||rotation===3?Y:y;
 return poly([[vx,y,z],[vx,Y,z],[vx,Y,h],[vx,y,h]],side)+poly([[x,vy,z],[X,vy,z],[X,vy,h],[x,vy,h]],front)+plane(x,y,X,Y,h,top);
}
 let r=plane(.035,.035,3.98,1.98,0,'#527055',.57);
 r+=box(.05,.07,3.95,1.94,0,6,'#d7c6a9','#a99579','#a59177');
 for(let i=1;i<8;i++)r+=line([[i*.48,.08,6.1],[i*.48,1.94,6.1]],'#9c8b73',.9,.60);
 for(let i=1;i<4;i++)r+=line([[.06,i*.47,6.1],[3.95,i*.47,6.1]],'#aa987b',.9,.68);
 for(let i=0;i<38;i++){
  const n=((i*19)%37)/37,y=.13+((i*7)%41)/41*1.72,x=.1+n*3.8;
  r+=line([[x,y,6.2],[x+.035,y+.018,6.2]],i%2?'#f8eaca':'#ad987f',.75,.41);
 }
 if(stap===1){
  for(const x of [.16,3.84])for(const y of [.18,1.78]){
   r+=plane(x-.105,y-.105,x+.105,y+.105,6.4,'#aaa191');
   r+=line([[x,y,6],[x,y,17]],'#898775',3);
  }
  r+=line([[.16,.18,17],[3.84,.18,17],[3.84,1.78,17],[.16,1.78,17],[.16,.18,17]],'#fbebc1',.8,.85);
 }
 if(stap>=2){
  // The spectator faces the pitch along the positive y axis.
  // Paint from rear to front, with continuous steps and seat slats sharing the true ground projection.
  for(const i of rotation===1||rotation===2?[2,1,0]:[0,1,2]){
   const y=.19+i*.45,Y=y+.45,H=40-i*11;
   r+=box(.17,y,3.82,Y,6,H,'#c8b59b','#ad987d','#93826f');
   r+=line([[.17,Y-.012,H+.35],[3.8,Y-.012,H+.35]],'#efdec0',2,.76);
   for(let j=0;j<4;j++){
    const u=j*.56+1.2;
    r+=line([[u,Y,8],[u,Y,H-.2]],'#91806e',.6,.6);
   }
   for(let j=0;j<5;j++){
    const x=.76+j*.575,X=x+.51;
    r+=box(x,y+.045,X,y+.275,H+1,H+8,'#b97649','#966342','#734d34');
    r+=line([[x,y+.10,H+8.5],[X,y+.10,H+8.5]],'#eec68d',1.45,.84);
    r+=line([[x,y+.197,H+8.2],[X,y+.197,H+8.2]],'#805635',.8,.84);
    r+=poly([[x,y+.05,H+8],[X,y+.05,H+8],[X,y+.02,H+17],[x,y+.02,H+17]],'#b77e56');
    r+=line([[x,y+.02,H+17],[X,y+.02,H+17]],'#e5b682',1.25);
   }
   r+=line([[.18,y,40-i*11+23],[.18,Y,40-i*11+23]],'#42504a',2.4);
   r+=line([[3.82,y,H+23],[3.82,Y,H+23]],'#42504a',2.4);
  }
  for(let i=0;i<6;i++){
   const y=1.79-(i+1)*.20,H=9+5.25*i;
   r+=box(.21,y,.69,y+.20,6,H,'#d7c6a9','#a99579','#a59177');
   r+=line([[.22,y+.18,H+.3],[.68,y+.18,H+.3]],'#f6e8cd',1.45,.84);
  }
  for(const x of [.3,3.7]){
   r+=line([[x,.25,61],[x,1.78,22]],'#44524c',2.6);
   for(const [y,h] of [[.25,61],[.71,49],[1.16,38],[1.76,22]])r+=line([[x,y,h-12],[x,y,h]],'#596761',2);
  }
 }
 if(stap===3){
  for(const [x,y,z] of [[.18,.18,105],[3.82,.18,105],[.18,1.54,87],[3.82,1.54,87]]){
   r+=line([[x,y,5],[x,y,z]],'#4d5550',5.3);
   r+=line([[x-.028,y,7],[x-.028,y,z]],'#9d9c86',1.6,.85);
  }
  if(dak){
   const H=y=>108-(y+.05)*11.5;

   r+=poly([[.02,.08,H(.08)],[3.98,.08,H(.08)],[3.98,1.84,H(1.84)],[.02,1.84,H(1.84)]],'#465650');
   for(let i=0;i<13;i++){
    const x=.03+i*.305,top=i%2?'#5e6e65':'#68796e';
    r+=poly([[x,.08,H(.08)],[x+.30,.08,H(.08)],[x+.30,1.84,H(1.84)],[x,1.84,H(1.84)]],top);
    r+=line([[x,.08,H(.08)+.6],[x,1.84,H(1.84)+.6]],'#a1a895',1,.75);
    r+=line([[x+.035,.12,H(.12)],[x+.035,1.82,H(1.82)]],'#394841',.7,.61);
   }
   r+=line([[.02,.08,H(.08)],[3.98,.08,H(.08)]],'#a0a795',2.4);
   r+=line([[.02,1.84,H(1.84)],[3.98,1.84,H(1.84)]],'#303d38',5.2);
   r+=line([[.04,1.84,H(1.84)+1],[3.96,1.84,H(1.84)+1]],'#aaa68a',1.3);
  }
 }
 return r;
}
