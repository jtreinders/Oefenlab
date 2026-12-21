(function(root,factory){const model=factory();if(typeof module==="object")module.exports=model;else root.KnikkerPerspectief=model;})(globalThis,function(){
"use strict";
const pitch=.51, sin=Math.sin(pitch), cos=Math.cos(pitch), near=1.5;
function camera(w,h,x,z,ground){
 const focal=Math.min(w*1.04,h*1.53), originX=w*.5,originY=h*.50;
 const eyeY=ground+4.65, eyeZ=z+6.85, x0=x;
 function depth(_x,z,y=0){return (eyeZ-z)*cos-(y-eyeY)*sin}
 return {
  depth,
  scale(x,z,y){return focal/Math.max(near,depth(x,z,y))},
  project(x,z,y=0){
   const f=focal/Math.max(near,depth(x,z,y));
   return [originX+(x-x0)*f,originY-((y-eyeY)*cos+(eyeZ-z)*sin)*f];
  },
  visible(x,z,y=0){return depth(x,z,y)>near+.65},
  horizon:originY-focal*Math.tan(pitch)
 };
 // Fixed yaw keeps the controls aligned with the course and minimap.
}
return {camera};
});
