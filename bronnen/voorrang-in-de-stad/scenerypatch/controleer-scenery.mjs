// Gebruik de daadwerkelijk geteste uitpak.js decoder. Alle niet-scenevelden vergelijken.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [uitpakPath,oldPath,newPath,x,y]=process.argv.slice(2);
assert(uitpakPath&&oldPath&&newPath&&Number.isFinite(+x)&&Number.isFinite(+y));
const {uitpak}=await import('data:text/javascript;base64,'+fs.readFileSync(uitpakPath).toString('base64'));
function read(p){const b=fs.readFileSync(p);return uitpak(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));}
const a=read(oldPath),b=read(newPath);
function vals(d,desc,T){assert(Array.isArray(desc)&&desc.length===2);const [o,n]=desc;assert(Number.isInteger(o)&&Number.isInteger(n)&&o>=0&&n>=0&&o+n*T.BYTES_PER_ELEMENT<=d.raw.byteLength);return [...new T(d.raw,d.off+o,n)];}
const I=(d,v)=>vals(d,v,Int16Array),U=(d,v,big=false)=>vals(d,v,big?Uint32Array:Uint16Array),B=(d,v)=>vals(d,v,Uint8Array);
function field(d,k,v) {
 if(v===null||k==='c'||k==='dun')return v;
 if(k==='v'||k==='dk')return Object.fromEntries(Object.entries(v).map(([name,z])=>[name,vlak(d,z)]));
 if(k==='wat')return vlak(d,v);
 if(k==='gr'||k==='pla')return [I(d,v[0]),U(d,v[1])];
 if(k==='dak')return [I(d,v[0])];
 if(k==='gevel'||k==='muur')return [I(d,v[0]),I(d,v[1]),B(d,v[2])];
 return I(d,v);
}
function vlak(d,v){const r=[I(d,v[0]),U(d,v[1],v[2]),v[2]];if(v[3])r.push(I(d,v[3]));return r;}
function normalized(d,s){return Object.fromEntries(Object.entries(s).map(([k,v])=>[k,field(d,k,v)]));}
function validateTriangles(z,k){if(!z)return;assert.equal(z[0].length%9,0);if(k!=='dak'){assert.equal(z[1].length,z[0].length/3);assert.equal(z[2].length,z[0].length/9);assert(z[2].every(c=>c>=0&&c<=4));}}
// Header metadata (outside sub lists) must not change.
const ah={...a.H},bh={...b.H};delete ah.subs;delete bh.subs;
assert.deepEqual(ah,bh);assert.equal(a.H.subs.length,4);assert.equal(b.H.subs.length,4);
let changed=0,selected=0;
for(const s of a.H.subs){
 const t=b.H.subs.find(v=>v.c[0]===s.c[0]&&v.c[1]===s.c[1]);assert(t);
 const f=normalized(a,s),g=normalized(b,t);assert.deepEqual(Object.keys(f).sort(),Object.keys(g).sort());
 if(s.c[0]!==+x||s.c[1]!==+y){assert.deepEqual(f,g);continue;}
 selected++;
 for(const k of Object.keys(f)){
   if(['gevel','muur','dak'].includes(k)){validateTriangles(f[k],k);validateTriangles(g[k],k);if(JSON.stringify(f[k])!==JSON.stringify(g[k]))changed++;}
   else assert.deepEqual(f[k],g[k],`Niet-sceneveld veranderd: ${k}`);
 }
}
assert.equal(selected,1);assert(changed>0,"Geen meshwijziging");
console.log('Echte uitpak.js: uitsluitend dak/gevel/muur in goedgekeurde sub veranderd, alle andere velden exact');
