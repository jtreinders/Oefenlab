import fs from 'node:fs';import zlib from 'node:zlib';import assert from 'node:assert/strict';import {Net,loting} from './verkeer.js';
const p=process.argv[2];const D=JSON.parse(zlib.gunzipSync(fs.readFileSync(p))), n=new Net(D);assert(D.water===1&&D.preview.diepte_bekend===false&&D.preview.status==='ontwikkelproef-niet-publiceren');
const V=D.veld,buf=zlib.gunzipSync(Buffer.from(V.gz,'base64'));n.zetVeld(new Uint8Array(buf.buffer,buf.byteOffset,buf.byteLength),V);
let dir=0,turn=0,pts=0,turnpts=0,outside=0,min=Infinity;
const check=q=>{assert(q.every(Number.isFinite));const k=n.kant(q[0],q[1]);min=Math.min(min,k);if(k<.8)outside++;};
for(const w of n.wegen){
 assert(n.mag(w,0,'kano')&&n.mag(w,1,'kano'));assert(!n.mag(w,0,'sloep')&&!n.mag(w,0,'vracht'));assert(w.sn===0&&w.t==='VW');
 for(const ri of [0,1]){dir++;for(const q of n.lijn(w.i,ri,'kano')){pts++;check(q);}
 let k=n.knopen[ri?w.a:w.b],i=k.ar.findIndex(a=>a.e===w.i&&a.s===(ri?0:1));assert(i>=0);for(const j of n.keuzes(k,i,'kano')){turn++;for(const q of n.vb(k,i,j,'kano').pts){turnpts++;check(q);}}}
}
console.log(JSON.stringify({wegen:n.wegen.length,knopen:n.knopen.length,directions:dir,turns:turn,points:pts,turnpoints:turnpts,outside,minKant_m:min,metadata:D.preview},null,2));assert(outside===0)
