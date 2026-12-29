import fs from 'node:fs'; import z from 'node:zlib'; import path from 'node:path'; import {uitpak} from '../../../../site/voorrang-in-de-stad/uitpak.js';
const dir=process.argv[2], out=process.argv[3], origin=[233500,582500], bounds=[229510,583555,229655,583675];
const terrain=[],trees=[],lamps=[],parking=[];
for(const k of ['-2_2','-2_3','-3_2','-3_3']){
 const pack=fs.readFileSync(path.join(dir,k+'.bin'));let count=pack.readUInt32LE(0);
 for(let i=0;i<count;i++){
  const o=4+12*i,off=pack.readUInt32LE(o+4),len=pack.readUInt32LE(o+8),b=pack.subarray(off,off+len);const d=z.gunzipSync(b.subarray(8,8+b.readUInt32LE(0))), p=uitpak(d.buffer.slice(d.byteOffset,d.byteOffset+d.byteLength));
  for(const s of p.H.subs){
   const X=origin[0]+s.c[0],Y=origin[1]+s.c[1],I=r=>new Int16Array(p.raw,p.off+r[0],r[1]),N=(r,w)=>new (w?Uint32Array:Uint16Array)(p.raw,p.off+r[0],r[1]);
   if(X+125<bounds[0]||X-125>bounds[2]||Y+125<bounds[1]||Y-125>bounds[3])continue;
   if(s.gr){let A=I(s.gr[0]), T=N(s.gr[1],false);for(let t=0;t<T.length;t+=3){let P=[];for(let j=0;j<3;j++){const v=T[t+j]*3;P.push([X+A[v]/100,Y+A[v+1]/100,A[v+2]/100-.09]);}terrain.push({k:'grond',p:P});}}
   for(const [k,r] of Object.entries(s.v||{})){const A=I(r[0]), T=N(r[1],r[2]),Z=r[3]&&I(r[3]);for(let t=0;t<T.length;t+=3){let P=[];for(let j=0;j<3;j++){const v=T[t+j];P.push([X+A[v*2]/100,Y+A[v*2+1]/100,(Z?Z[v]/100:0)]);}terrain.push({k,p:P});}}
   for(const [k,n,zKey,output] of [['bomen',5,'bz',trees],['lamp',2,'lz',lamps],['pk',3,'pz',parking]]){if(!s[k])continue;let A=I(s[k]),Z=s[zKey]&&I(s[zKey]);for(let t=0;t<A.length;t+=n)output.push([X+A[t]/100,Y+A[t+1]/100,Z?Z[t/n]/100:0,...Array.from(A.slice(t+2,t+n))]);}
  }
 }
}
fs.writeFileSync(out,JSON.stringify({terrain,trees,lamps,parking}));
console.log(terrain.length,trees.length,lamps.length,parking.length);
