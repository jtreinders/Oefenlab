import fs from 'node:fs'; import zlib from 'node:zlib'; import assert from 'node:assert/strict';
import {uitpak} from '../../../../site/voorrang-in-de-stad/uitpak.js';
const [oldDir,newDir,auditPath,trajectoryPath,outputPath]=process.argv.slice(2);assert(outputPath,'usage: node controle.mjs BEFORE_BUNDLE_DIR AFTER_BUNDLE_DIR BASELINE_AUDIT BASELINE_TRAJECTORY REPORT');
const o=[121500,487000],audit=JSON.parse(fs.readFileSync(auditPath)),f=audit.frames.find(f=>f.file.includes('RD121569_488105'));assert(f);const O=[f.camera_position[0],-f.camera_position[2],f.camera_position[1]],bearing=f.camera_bearing_deg*Math.PI/180;
const minus=(a,b)=>a.map((v,i)=>v-b[i]);const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function hit(O,D,T){const [A,B,C]=T.V,E1=minus(B,A),E2=minus(C,A),P=cross(D,E2),det=dot(E1,P);if(Math.abs(det)<1e-10)return null;const t=minus(O,A),u=dot(t,P)/det;if(u<0||u>1)return null;const q=cross(t,E1),v=dot(D,q)/det;if(v<0||u+v>1)return null;const dis=dot(E2,q)/det;return dis<0?null:{distance:dis,point:O.map((v,i)=>v+dis*D[i]),...T};}
function read(root){let tris=[]; for(const file of fs.readdirSync(root)){
 const b=fs.readFileSync(root+'/'+file);for(let k=0;k<b.readUInt32LE(0);k++) {let a=4+k*12,i=b.readInt16LE(a),j=b.readInt16LE(a+2),start=b.readUInt32LE(a+4),z=b.readUInt32LE(start); if(Math.abs(-2500+i*500+250-O[0])>500||Math.abs(-2500+j*500+250-O[1])>500)continue;
 const raw=zlib.gunzipSync(b.subarray(start+8,start+8+z)),data=uitpak(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength));for(const sub of data.H.subs){if(Math.abs(sub.c[0]-O[0])>210||Math.abs(sub.c[1]-O[1])>210)continue;
 for(const type of ['gevel','muur','dak']){const v=sub[type];if(!v)continue;const A=new Int16Array(data.raw,data.off+v[0][0],v[0][1]);for(let q=0;q<A.length;q+=9){let V=[];for(let n=0;n<3;n++)V.push([A[q+3*n]/100+sub.c[0],A[q+3*n+1]/100+sub.c[1],A[q+3*n+2]/100]);const xs=V.map(v=>v[0]),ys=V.map(v=>v[1]);if(Math.min(...xs)>O[0]+40||Math.max(...xs)<O[0]-40||Math.min(...ys)>O[1]+40||Math.max(...ys)<O[1]-40)continue;tris.push({V,type,block:[i,j],sub:sub.c,tri:q/9});}}
 }}}return tris;}
let out={};const trajectory=JSON.parse(fs.readFileSync(trajectoryPath));
for(const [key,root] of Object.entries({before:oldDir,after:newDir})){
 const tris=read(root),rays=[]; for(const pitch of [0,-.05,-.10,.05]){const D=[Math.sin(bearing)*Math.cos(pitch),Math.cos(bearing)*Math.cos(pitch),Math.sin(pitch)];const hits=tris.map(t=>hit(O,D,t)).filter(Boolean).sort((a,b)=>a.distance-b.distance);rays.push({pitch,nearest:hits.at(0)||null});}
 let crossings=[],checks=0,ceilings=[];
 for(let i=1;i<trajectory.length;i++){const a=trajectory[i-1],b=trajectory[i];if(![3,4].includes(a.road_index)&&![3,4].includes(b.road_index))continue;
 if(Math.hypot(a.x-O[0],a.y-O[1])>40)continue;let dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);if(!len)continue;let nx=-dy/len,ny=dx/len;
 for(const side of [-.9,0,.9])for(const h of [.3,1,1.8]){const A=[a.x+side*nx,a.y+side*ny,a.z+h],B=[b.x+side*nx,b.y+side*ny,b.z+h],delta=minus(B,A),dist=Math.hypot(...delta);checks++;const hits=tris.map(t=>hit(A,delta.map(v=>v/dist),t)).filter(h=>h&&h.distance<=dist+.001).sort((a,b)=>a.distance-b.distance);if(hits.length)crossings.push({road:b.road_index,side,h,sim_t:b.sim_t_s,hit:hits[0]});}
 if(b.road_index===4){let floor=[b.x,b.y,b.z],h=tris.map(t=>hit(floor,[0,0,1],t)).filter(Boolean).sort((a,b)=>a.distance-b.distance).at(0);if(h)ceilings.push({s:b.s_m,rd:[b.rd_x,b.rd_y],clearance:h.distance,ceiling_z:h.point[2],type:h.type});}
 }
 out[key]={triangle_count:tris.length,rays,checks,intersections:crossings.length,crossings,ceilings};}
assert.equal(out.before.checks,180);assert.equal(out.before.intersections,18);assert.equal(out.after.checks,180);assert.equal(out.after.intersections,0);assert(out.after.ceilings.length>=5);assert(Math.min(...out.after.ceilings.map(c=>c.clearance))>7);
fs.writeFileSync(outputPath,JSON.stringify(out,null,2));console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([k,v])=>[k,{triangles:v.triangle_count,rays:v.rays.map(x=>x.nearest?.distance),checks:v.checks,intersections:v.intersections,centroidCrossings:v.crossings.filter(x=>x.side===0&&x.h===1).length,ceilingSamples:v.ceilings.length,minCeiling:Math.min(...v.ceilings.map(c=>c.clearance))}])),null,2));
