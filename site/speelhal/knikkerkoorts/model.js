(function(root,factory){const v=factory();if(typeof module==="object")module.exports=v;else root.Knikker=v;})(globalThis,function(){
"use strict";
const DT=1/120, R=.27;
const key=(x,z)=>x+","+z;
function compile(spec){
 const tiles=new Map();
 for(const [x,z,w,d,mat="normal",base=0,gx=0,gz=0] of spec.rect){
  for(let i=0;i<w;i++)for(let j=0;j<d;j++){
   const k=key(x+i,z+j);
   tiles.set(k,{x:x+i,z:z+j,mat,base:base+i*gx+j*gz,gx,gz});
  }
 }
 return {...spec,tiles};
}
const courses=[
 {id:"spoorstart",name:"Spoorstart",level:"01 · Instap",color:"#63fff2",wall:"#146685",seconds:29,gold:10,silver:18,start:[1.5,15.5],
  checkpoints:[[8.5,11.5],[14.5,6.5]],finish:[21.5,1.5],gems:[[5.5,15.5],[8.5,14.5],[11.5,10.5],[15.5,3.5],[19.5,1.5]],bumpers:[],
  rect:[[0,14,10,3],[7,10,3,7],[7,10,9,3],[13,3,3,10],[13,0,10,4],[16,1,4,1,"boost"]]},
 {id:"neonbocht",name:"Neonbocht",level:"02 · Glad ijs",color:"#ed8cff",wall:"#8344a6",seconds:35,gold:14,silver:23,start:[2.5,16.5],
  checkpoints:[[9.5,11.5],[5.5,4.5]],finish:[20.5,2.5],gems:[[5.5,16.5],[9.5,14.5],[6.5,11.5],[5.5,7.5],[13.5,4.5],[15.5,2.5],[18.5,2.5]],bumpers:[[12.5,4.5,0,.7,1.6]],
  rect:[[1,15,10,3],[8,10,3,8],[4,10,7,3,"ice"],[4,3,3,10],[4,3,11,3],[13,1,3,5,"ice"],[13,1,10,3],[17,2,3,1,"boost"]]},
 {id:"de-afgrond",name:"De Afgrond",level:"03 · Snelheid",color:"#ffab69",wall:"#a85643",seconds:43,gold:18,silver:29,start:[2.5,18.5],
  checkpoints:[[8.5,13.5],[15.5,8.5],[11.5,3.5]],finish:[22.5,1.5],gems:[[5.5,18.5],[8.5,16.5],[11.5,13.5],[15.5,11.5],[13.5,8.5],[11.5,5.5],[16.5,2.5],[19.5,1.5]],bumpers:[[12.5,13.5,0,.75,1.9],[14.4,8.5,0,.75,2.4],[19.5,1.5,0,.86,2.6]],
  rect:[[1,17,9,3],[7,12,3,8],[7,12,10,3],[14,7,3,8],[10,7,7,3,"ice"],[10,2,3,8],[10,0,14,4],[5,18,3,1,"boost"],[10,2,3,5,"normal",0,0,.38]]},
].map(compile);
function surface(c,x,z){const tx=Math.floor(x),tz=Math.floor(z),t=c.tiles.get(key(tx,tz));return t?{mat:t.mat,y:t.base+(x-tx)*t.gx+(z-tz)*t.gz,gx:t.gx,gz:t.gz}:null;}
function pointOn(m,pt){return Math.hypot(m.x-pt[0],m.z-pt[1]);}
function obstacle(o,time){return{x:o[0]+o[2]*Math.sin(time*o[4]),z:o[1]+o[3]*Math.sin(time*o[4]),r:.36};}
class Race{
 constructor(course){this.course=course;this.status="ready";this.elapsed=0;this.penalty=0;this.checkpoint=0;this.falls=0;this.collected=new Set;this.events=[];this.prevBoost=false;this.cool=0;this.resetBall(course.start);}
 resetBall(pos){[this.x,this.z]=pos;this.y=surface(this.course,this.x,this.z)?.y||0;this.vx=this.vz=this.vy=0;this.falling=0;this.grace=.55;this.prevBoost=false;}
 start(){this.status="running";this.events.push("start");}
 pause(){if(this.status==="running")this.status="paused";else if(this.status==="paused")this.status="running";}
 get time(){return this.elapsed+this.penalty;}
 step(input={},dt=DT){
  if(this.status!=="running")return;
  this.elapsed+=dt;
  if(this.time>=this.course.seconds){this.status="lost";this.events.push("lost");return;}
  if(this.falling){
   this.falling+=dt;this.vy-=17*dt;this.y+=this.vy*dt;this.x+=this.vx*dt*.55;this.z+=this.vz*dt*.55;
   if(this.falling>.52){this.resetBall(this.checkpoint?this.course.checkpoints[this.checkpoint-1]:this.course.start);this.events.push("respawn");}
   return;
  }
  this.grace=Math.max(0,this.grace-dt);this.cool=Math.max(0,this.cool-dt);
  const local=surface(this.course,this.x,this.z)||{mat:"normal",y:this.y,gx:0,gz:0};
  const len=Math.max(1,Math.hypot(input.x||0,input.z||0)),ix=(input.x||0)/len,iz=(input.z||0)/len;
  const drag=input.brake?13:local.mat==="ice"?.78:2.25;
  const acc=input.brake?10:local.mat==="ice"?12:18;
  this.vx+=(ix*acc-local.gx*14)*dt;this.vz+=(iz*acc-local.gz*14)*dt;
  this.vx*=Math.exp(-drag*dt);this.vz*=Math.exp(-drag*dt);
  if(local.mat==="boost"&&!this.prevBoost){
   const mag=Math.hypot(this.vx,this.vz);
   if(mag>.25){this.vx*=1+3/mag;this.vz*=1+3/mag;this.events.push("boost");}
  }
  this.prevBoost=local.mat==="boost";
  const speed=Math.hypot(this.vx,this.vz),cap=local.mat==="ice"?8.7:local.mat==="boost"?10:7.7;
  if(speed>cap){this.vx*=cap/speed;this.vz*=cap/speed;}
  this.x+=this.vx*dt;this.z+=this.vz*dt;
  const t=surface(this.course,this.x,this.z);
  if(!t){
   this.falling=dt;this.penalty+=3;this.falls++;this.events.push("fall");return;
  }
  this.y=t.y;
  if(this.grace===0&&this.cool===0)for(const o of this.course.bumpers){
    const b=obstacle(o,this.elapsed),dx=this.x-b.x,dz=this.z-b.z,dist=Math.hypot(dx,dz);
    if(dist<b.r+R){
      this.vx=(dist>.0001?dx/dist:1)*6.8;this.vz=(dist>.0001?dz/dist:0)*6.8;
      this.cool=.45;this.events.push("bump");break;
    }
  }
  this.course.gems.forEach((g,i)=>{if(!this.collected.has(i)&&pointOn(this,g)<.56){this.collected.add(i);this.events.push("gem");}});
  if(this.checkpoint<this.course.checkpoints.length&&pointOn(this,this.course.checkpoints[this.checkpoint])<.9){this.checkpoint++;this.events.push("checkpoint");}
  if(pointOn(this,this.course.finish)<.85&&this.checkpoint===this.course.checkpoints.length){this.status="won";this.events.push("won");}
 }
}
return {DT,R,Race,courses,surface,obstacle,key};
});
