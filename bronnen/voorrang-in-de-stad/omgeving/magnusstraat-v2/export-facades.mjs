import fs from 'node:fs';
import z from 'node:zlib';
import path from 'node:path';
import {uitpak} from '../../../../site/voorrang-in-de-stad/uitpak.js';
const dir=process.argv[2], out=process.argv[3], origin=[233500,582500];
const rows=[], members=[], keys=['-2_2','-2_3','-3_2','-3_3'];
for(const k of keys){
 const pack=fs.readFileSync(path.join(dir,k+'.bin'));let count=pack.readUInt32LE(0);if(count<1||count>4)throw Error('bad bundle');
 for(let i=0;i<count;i++){
  const o=4+12*i, x=pack.readInt16LE(o),y=pack.readInt16LE(o+2),off=pack.readUInt32LE(o+4),len=pack.readUInt32LE(o+8),b=pack.subarray(off,off+len);if(b.length!==len)throw Error('member short');
  const g=b.readUInt32LE(0),j=b.readUInt32LE(4);if(8+g+j>b.length)throw Error('member short');
  const d=z.gunzipSync(b.subarray(8,8+g));const p=uitpak(d.buffer.slice(d.byteOffset,d.byteOffset+d.byteLength));members.push([k,x,y]);
  for(const s of p.H.subs) for(const t of ['dak','gevel','muur']){
   if(!s[t])continue;const a=new Int16Array(p.raw,p.off+s[t][0][0],s[t][0][1]); const u=t==='gevel'?new Int16Array(p.raw,p.off+s[t][1][0],s[t][1][1]):null;
   if(a.length%9)throw Error('triangles');
   for(let q=0;q<a.length;q+=9){
    const P=[];for(let v=0;v<3;v++)P.push([origin[0]+s.c[0]+a[q+v*3]/100,origin[1]+s.c[1]+a[q+v*3+1]/100,a[q+v*3+2]/100]);
    const cx=P.reduce((x,p)=>x+p[0],0)/3,cy=P.reduce((y,p)=>y+p[1],0)/3;
    if(cx<229490||cx>229680||cy<583535||cy>583700)continue;rows.push({t,k:`${x}_${y}`,c:s.c,p:P,...(u?{u:Array.from(u.slice(q/3,q/3+3))}: {})});
   }
  }
 }
}
fs.writeFileSync(out,JSON.stringify({origin,members,triangles:rows}));console.log('members',members.length,'area triangles',rows.length);
