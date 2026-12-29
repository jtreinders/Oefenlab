import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import fs from 'node:fs/promises';
import {SceneryPins,leesSceneryMarker,sceneryAssetURL,geldigSceneryPak,scenerySha,leesBegrensd,SCENERY_COMPAT,SCENERY_SCHEMA} from '../../../site/voorrang-in-de-stad/scenery.js';
const root='https://test.local/voorrang-in-de-stad/',h='1'.repeat(64),j='2'.repeat(64),k='3'.repeat(64),N=new Uint8Array([1,2,3]).buffer,W=new Uint8Array([4,5,6]).buffer;
const AB=v=>v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength),buf=x=>new TextEncoder().encode(x).buffer;
const basis={net:N,wegdek:W};const NH=await scenerySha(N,webcrypto),WH=await scenerySha(W,webcrypto);
const assetKeys={groningen:['gebouwen.bin','gebouwen/magnusstraat-dakatlas.webp'],amsterdam:['kaart/2_3.bin'],utrecht:['kaart/1_2.bin']};
const obj={naam:'test',x:10,y:15,weg:[],dakAlleen:true,d:{dakfoto:{p:[0,0,0,200,0,0,100,100,100],u:[0,0,1,1,0,1],c:[0],k:['#888888']}},foto:{pad:'gebouwen/magnusstraat-dakatlas.webp',bbox:[0,0,40,40]}};
const G=AB(gzipSync(JSON.stringify([obj]))),A=buf('test-image');
function pack(x,y){
  const g=AB(gzipSync('x')),image=Uint8Array.from([255,216,255,217]),len=8+g.byteLength+image.length;
  const total=52+4*len,B=new ArrayBuffer(total),d=new DataView(B),u=new Uint8Array(B);
  d.setUint32(0,4,true);
  for(let i=0;i<4;i++){const o=52+i*len,t=4+i*12,X=x*2+(i>>1),Y=y*2+(i&1);d.setInt16(t,X,true);d.setInt16(t+2,Y,true);d.setUint32(t+4,o,true);d.setUint32(t+8,len,true);d.setUint32(o,g.byteLength,true);d.setUint32(o+4,image.length,true);u.set(new Uint8Array(g),o+8);u.set(image,o+8+g.byteLength);}
  return B;
}
const PACK_A=pack(2,3),PACK_U=pack(1,2);
const assetsFor={groningen:{'gebouwen.bin':G,'gebouwen/magnusstraat-dakatlas.webp':A},amsterdam:{'kaart/2_3.bin':PACK_A},utrecht:{'kaart/1_2.bin':PACK_U}};
async function marker(slug,assets=assetsFor[slug],r=h){const a={};for(const [key,b] of Object.entries(assets))a[key]={release_id:r,sha256:await scenerySha(b,webcrypto),bytes:b.byteLength};return {schema:SCENERY_SCHEMA,compat:SCENERY_COMPAT,status:'actief',slug,release_id:r,parent_marker_sha256:null,basis_net_sha256:NH,basis_wegdek_sha256:WH,assets:a}}
const current=await marker('groningen');
const mA=await marker('amsterdam'),mU=await marker('utrecht');
function fake({markers={groningen:current,amsterdam:mA,utrecht:mU},assets=assetsFor,fail={},before=null,hash=webcrypto}={}){
 const calls=[],counts={basis:0,image:0,url:0};
 const haal=async (url,opt)=>{
  calls.push({url,opt});let path=new URL(url).pathname.replace('/voorrang-in-de-stad/scenery/','');
  if(fail[path])return fail[path](url,opt);
  if(before)await before(path,opt);
  const a=path.split('/'),slug=a[0];
  if(a[1]==='actief.json')return new Response(markers[slug]?JSON.stringify(markers[slug]):'',{status:markers[slug]?200:404,headers:{'content-type':'application/json'}});
  const key=a.slice(3).join('/'),b=assets[slug]?.[key];
  return new Response(b||'',{status:b?200:404,headers:{'content-type':'application/octet-stream'}});
 };
 const loader=new SceneryPins({root,haal,crypto:hash,decodeAtlas:async b=>{counts.image++;return new Blob([b])},maakURL:()=>{counts.url++;return 'blob:test/verified-atlas'},markerMs:50,assetMs:50});
 const load=async()=>{counts.basis++;return basis};
 return {loader,load,calls,counts,markers,assets};
}
test('exact valid marker + all keys',()=>assert.deepEqual(leesSceneryMarker('groningen',current),current));
for(const [label,edit] of [
 ['wrong schema',m=>{m.schema='x'}],['wrong compat',m=>{m.compat='scenery-v2'}],['wrong slug',m=>{m.slug='utrecht'}],
 ['extra key',m=>{m.url='https://evil.example'}],['wrong status',m=>{m.status='proef'}],['wrong release ID',m=>{m.release_id='../x'}],
 ['wrong basis network',m=>{m.basis_net_sha256='a'}],['wrong basis wegdek',m=>{m.basis_wegdek_sha256=null}],
 ['wrong parent',m=>{m.parent_marker_sha256='x'}],['unexpected asset',m=>{m.assets['net.bin']=m.assets['gebouwen.bin']}],
 ['absent atlas',m=>{delete m.assets[assetKeys.groningen[1]]}],['unexpected asset field',m=>{m.assets['gebouwen.bin'].url='http://else'}],
 ['upper hash',m=>{m.assets['gebouwen.bin'].sha256='F'.repeat(64)}],['wrong release ancestor',m=>{m.assets['gebouwen.bin'].release_id='..'}],
 ['oversized building',m=>{m.assets['gebouwen.bin'].bytes=9*1024*1024}],['oversized image',m=>{m.assets[assetKeys.groningen[1]].bytes=3*1024*1024}],
 ['negative size',m=>{m.assets['gebouwen.bin'].bytes=-1}],['fractional size',m=>{m.assets['gebouwen.bin'].bytes=1.5}],
 ['prototype key',m=>{m.assets=JSON.parse('{"__proto__":{"bad":1}}')}],
]) test('marker rejects '+label,()=>{const m=structuredClone(current);edit(m);assert.equal(leesSceneryMarker('groningen',m),null)});
test('basis marker exact null and empty only',()=>{let m={...current,status:'basis',release_id:null,basis_net_sha256:null,basis_wegdek_sha256:null,assets:{}};assert.equal(leesSceneryMarker('groningen',m).status,'basis');m.assets=current.assets;assert.equal(leesSceneryMarker('groningen',m),null)});
test('strict URL allowlist + ancestor immutable path',()=>{assert.equal(sceneryAssetURL(root,'utrecht','kaart/1_2.bin',h),root+'scenery/utrecht/releases/'+h+'/kaart/1_2.bin');for(const v of [['../x','kaart/1_2.bin',h],['utrecht','../net.bin',h],['utrecht','kaart/1_2.bin','https://bad']])assert.throws(()=>sceneryAssetURL(root,...v))});
test('pack all four whole members and rejects wrong key/truncated',()=>{assert(geldigSceneryPak('kaart/2_3.bin',PACK_A));assert(!geldigSceneryPak('kaart/1_2.bin',PACK_A));assert(!geldigSceneryPak('kaart/2_3.bin',PACK_A.slice(0,-1)))});
test('pack duplicate/overlap corrupt member rejected',()=>{const a=PACK_A.slice(),d=new DataView(a);d.setInt16(16,d.getInt16(4,true),true);d.setInt16(18,d.getInt16(6,true),true);assert(!geldigSceneryPak('kaart/2_3.bin',a));const b=PACK_A.slice();new DataView(b).setUint32(20,52,true);assert(!geldigSceneryPak('kaart/2_3.bin',b))});
test('bounded response aborts excess and accepts exact',async()=>{assert.equal((await leesBegrensd(new Blob([N]).stream(),3)).byteLength,3);await assert.rejects(leesBegrensd(new Blob([N]).stream(),2))});
test('pin once marker no-store + verified scene + blob atlas only',async()=>{const f=fake();const p=await f.loader.open('groningen',f.load);assert.equal(p.status,'actief');assert.equal(p.atlas(assetKeys.groningen[1]),'blob:test/verified-atlas');assert.deepEqual(p.gebouwen,[obj]);assert.equal(f.counts.image,1);assert.equal(f.counts.basis,1);assert.equal(f.calls[0].opt.cache,'no-store');assert(f.calls.slice(1).every(x=>x.opt.cache==='force-cache'&&x.opt.redirect==='error'));assert.equal(await f.loader.open('groningen',f.load),p);assert.equal(f.calls.length,3)});
test('same-city simultaneous calls deduplicated',async()=>{const f=fake();const p=await Promise.all([f.loader.open('groningen',f.load),f.loader.open('groningen',f.load)]);assert.equal(p[0],p[1]);assert.equal(f.counts.basis,1)});
test('switch two cities and return, changed marker never applied mid-session',async()=>{const f=fake();const p=await f.loader.open('groningen',f.load);f.markers.groningen=await marker('groningen',assetsFor.groningen,j);const a=await f.loader.open('amsterdam',f.load),u=await f.loader.open('utrecht',f.load);assert.equal(a.pakket('kaart/2_3.bin').byteLength,PACK_A.byteLength);assert.equal(a.pakket('kaart/2_4.bin'),null);assert.equal(u.pakket('kaart/1_2.bin').byteLength,PACK_U.byteLength);assert.equal(await f.loader.open('groningen',f.load),p);assert.equal(f.calls.filter(x=>x.url.endsWith('groningen/actief.json')).length,1);assert.equal(f.counts.basis,3)});
test('cumulative ancestor release asset loaded only by allowed immutable URL',async()=>{const m=structuredClone(current);m.release_id=j;m.assets[assetKeys.groningen[1]].release_id=k;const f=fake({markers:{groningen:m}});assert.equal((await f.loader.open('groningen',f.load)).status,'actief');assert(f.calls.some(x=>x.url.includes('/releases/'+k+'/gebouwen/')));});
test('missing marker -> permanent basis, no extra base loads or assets',async()=>{const f=fake({markers:{}});const p=await f.loader.open('groningen',f.load);assert.equal(p.status,'basis');assert.equal(f.counts.basis,0);f.markers.groningen=current;assert.equal(await f.loader.open('groningen',f.load),p);assert.equal(f.calls.length,1)});
test('invalid marker -> all basis without loading or arbitrary URLs',async()=>{const m=structuredClone(current);m.assets['../net.bin']=m.assets['gebouwen.bin'];const f=fake({markers:{groningen:m}});assert.equal((await f.loader.open('groningen',f.load)).status,'basis');assert.equal(f.calls.length,1);assert.equal(f.counts.basis,0)});
test('unsupported city never requests marker',async()=>{const f=fake();assert.equal((await f.loader.open('zuidhorn',f.load)).status,'basis');assert.equal(f.calls.length,0)});
test('absent crypto never requests marker',async()=>{const f=fake({hash:{}});assert.equal((await f.loader.open('groningen',f.load)).status,'basis');assert.equal(f.calls.length,0)});
test('actual basis net mismatch before fetching any overlay',async()=>{const f=fake();const p=await f.loader.open('groningen',async()=>({net:W,wegdek:W}));assert.equal(p.status,'basis');assert.equal(f.calls.length,1);assert.equal(p.basis.net,W)});
test('actual basis wegdek mismatch before fetching any overlay',async()=>{const f=fake();const p=await f.loader.open('groningen',async()=>({net:N,wegdek:N}));assert.equal(p.status,'basis');assert.equal(f.calls.length,1)});
test('basis wegdek missing -> whole basis',async()=>{const f=fake();assert.equal((await f.loader.open('groningen',async()=>({net:N,wegdek:null}))).status,'basis');assert.equal(f.calls.length,1)});
for(const type of ['404','hash','size','html','redirect','short','imageDecode']){
 test('one failed atlas '+type+' discards buildings and pin',async()=>{
  const aa=structuredClone(assetsFor);
  let fail={};const p='groningen/releases/'+h+'/'+assetKeys.groningen[1];
  if(type==='404')fail[p]=()=>new Response('',{status:404});
  if(type==='hash')aa.groningen[assetKeys.groningen[1]]=buf('bad-image!');
  if(type==='size')aa.groningen[assetKeys.groningen[1]]=buf('larger-than-declared-image');
  if(type==='short')aa.groningen[assetKeys.groningen[1]]=buf('x');
  if(type==='html')fail[p]=()=>new Response('<html>',{headers:{'content-type':'text/html'}});
  if(type==='redirect')fail[p]=(_,opt)=>{assert.equal(opt.redirect,'error');throw Error('redirect rejected')};
  const f=fake({assets:aa,fail});
  if(type==='imageDecode')f.loader.decodeAtlas=()=>Promise.reject(Error('invalid webp'));
  const v=await f.loader.open('groningen',f.load);assert.equal(v.status,'basis');assert.equal(v.gebouwen,null);assert.equal(v.atlas(assetKeys.groningen[1]),null);assert.equal(f.counts.url,0);
 });
}
test('hash-valid but structurally malformed pack is rejected before slicing',async()=>{const a=PACK_A.slice();new DataView(a).setUint32(0,3,true);const assets={amsterdam:{'kaart/2_3.bin':a}},m=await marker('amsterdam',assets.amsterdam);const f=fake({assets,markers:{amsterdam:m}});const p=await f.loader.open('amsterdam',f.load);assert.equal(p.status,'basis');assert.equal(p.pakket('kaart/2_3.bin'),null)});
test('hash-valid malformed building geometry rejects whole scene',async()=>{const a={...obj,foto:{...obj.foto,pad:'../evil.webp'}},assets={groningen:{...assetsFor.groningen,'gebouwen.bin':AB(gzipSync(JSON.stringify([a])))}};const f=fake({assets,markers:{groningen:await marker('groningen',assets.groningen)}});assert.equal((await f.loader.open('groningen',f.load)).status,'basis')});
test('marker timeout abort leaves basis pinned',async()=>{const f=fake({before:(_,opt)=>new Promise((res,rej)=>opt.signal.addEventListener('abort',()=>rej(Error('abort')),{once:true}))});const p=await f.loader.open('groningen',f.load);assert.equal(p.status,'basis');assert.equal(f.calls.length,1)});
