const assert=require("node:assert/strict");
const {camera}=require("../../../site/speelhal/knikkerkoorts/perspectief.js");
for(const [w,h] of [[320,280],[390,340],[1280,565]])for(const height of [-1,0,2]) {
 const c=camera(w,h,3,7,height);
 assert.equal(c.project(3,7,height)[0],w/2);
 assert.ok(c.project(3,7,height)[1]>c.project(3,4,height)[1]);
 assert.ok(c.project(4,7,height)[0]>c.project(2,7,height)[0]);
 assert.ok(c.project(3,7,height+1)[1]<c.project(3,7,height)[1]);
 assert.ok(c.scale(3,7,height)>c.scale(3,2,height));
 assert.equal(c.visible(3,18,height),false);
 assert.ok(c.project(3,7,height)[1]<h*.8);
 assert.ok(c.project(3,7,height).every(Number.isFinite));
}
console.log("3D-projectie schaalt met diepte, behoudt stuurrichting en blijft binnen zicht.");
