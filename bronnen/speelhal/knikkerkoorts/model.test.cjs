const assert=require("node:assert/strict");
const {Race,courses}=require("../../../site/speelhal/knikkerkoorts/model.js");
const way=[
[[8.5,15.5],[8.5,11.5],[14.5,11.5],[14.5,1.5],[21.5,1.5]],
[[9.5,16.5],[9.5,11.5],[5.5,11.5],[5.5,4.5],[14.5,4.5],[14.5,2.5],[20.5,2.5]],
[[8.5,18.5],[8.5,13.5],[15.5,13.5],[15.5,8.5],[11.5,8.5],[11.5,3.5],[11.5,1.5],[22.5,1.5]]
];
for(const [i,c] of courses.entries()){
 const r=new Race(c);r.start();let j=0;
 for(let f=0;f<8000&&r.status==='running';f++){
  const [x,z]=way[i][j]; let dx=x-r.x,dz=z-r.z;
  if(j<way[i].length-1&&Math.hypot(dx,dz)<.27)j++;
  r.step({x:Math.min(1,Math.max(-1,dx*2-r.vx*.48)),z:Math.min(1,Math.max(-1,dz*2-r.vz*.48)),brake:Math.hypot(dx,dz)<.56});
 }
 assert.equal(r.status,"won");console.log(c.name+" model: "+r.time.toFixed(2)+" sec, "+r.falls+" falls, "+r.checkpoint+" checkpoints");
}
const fail=new Race(courses[0]);fail.start();for(let i=0;i<800;i++)fail.step({z:1});assert(fail.falls>0);assert.equal(fail.penalty,fail.falls*3);
fail.pause();let saved=fail.time;for(let i=0;i<30;i++)fail.step({z:1});assert.equal(fail.time,saved);fail.pause();for(let i=0;i<5000;i++)fail.step();assert.equal(fail.status,"lost");
