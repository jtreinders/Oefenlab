import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';import {webcrypto} from 'node:crypto';
import {SceneryPins,leesSceneryMarker,sceneryAssetURL,SCENERY_COMPAT,POSTER_COMPAT,POSTER_ASSETS,POSTER_ATLAS,SCENERY_SCHEMA} from '../../../site/voorrang-in-de-stad/scenery.js';
const root='https://test.local/voorrang-in-de-stad/',h='1'.repeat(64),j='2'.repeat(64),k='3'.repeat(64),net='acfd9fbb88d4581eabb4809bd007f4aa36dd5fbe50e50a9cc6579d9eddb44590',weg='4846a9055a9f99f0420b7e19a776631dac9d8664944cbc602e1dfb8a1c6d60f7';
const m={schema:SCENERY_SCHEMA,compat:POSTER_COMPAT,status:'actief',slug:'amsterdam',release_id:h,parent_marker_sha256:j,basis_net_sha256:net,basis_wegdek_sha256:weg,assets:Object.fromEntries(Object.entries(POSTER_ASSETS).map(([key,v])=>[key,{release_id:key==='kaart/2_3.bin'?k:h,...v}]))};
const clone=()=>structuredClone(m);
test('new compat only exact pinned Amsterdam snapshot',()=>assert.deepEqual(leesSceneryMarker('amsterdam',m),m));
for(const [desc,change] of [
 ['wrong parent',a=>a.parent_marker_sha256=null],['wrong net',a=>a.basis_net_sha256=j],['wrong wegdek',a=>a.basis_wegdek_sha256=j],['marker wrong slug',a=>a.slug='utrecht'],['wrong atlas SHA',a=>a.assets[POSTER_ATLAS].sha256=j],['wrong atlas size',a=>a.assets[POSTER_ATLAS].bytes++],['wrong buildings SHA',a=>a.assets['gebouwen.bin'].sha256=j],['wrong pack SHA',a=>a.assets['kaart/2_3.bin'].sha256=j],['missing pack',a=>delete a.assets['kaart/2_3.bin']],['missing atlas',a=>delete a.assets[POSTER_ATLAS]],['extra asset',a=>a.assets['evil.webp']={...a.assets[POSTER_ATLAS]}],['wrong atlas release',a=>a.assets[POSTER_ATLAS].release_id=k],['rewritten parent pack release',a=>a.assets['kaart/2_3.bin'].release_id=h],['fake base status',a=>a.status='basis'],['legacy compat cannot take poster asset',a=>a.compat=SCENERY_COMPAT]
]) test(desc,()=>{let a=clone();change(a);assert.equal(leesSceneryMarker('amsterdam',a),null);});
test('other cities never get new poster scope',()=>{for(const slug of ['groningen','utrecht']){const a=clone();a.slug=slug;assert.equal(leesSceneryMarker(slug,a),null);assert.throws(()=>sceneryAssetURL(root,slug,POSTER_ATLAS,h,POSTER_COMPAT));}});
test('URL derives only exact city/compat/asset and release digest',()=>{assert.equal(sceneryAssetURL(root,'amsterdam',POSTER_ATLAS,h,POSTER_COMPAT),root+'scenery/amsterdam/releases/'+h+'/'+POSTER_ATLAS);for(const key of ['../evil','https://evil.local/poster.webp','gebouwen/ander.webp'])assert.throws(()=>sceneryAssetURL(root,'amsterdam',key,h,POSTER_COMPAT));assert.throws(()=>sceneryAssetURL(root,'amsterdam',POSTER_ATLAS,h));assert.throws(()=>sceneryAssetURL(root,'amsterdam',POSTER_ATLAS,'../evil',POSTER_COMPAT));});
test('old/mixed caller defaults failclosed BEFORE basis/assets',async()=>{const calls=[];const l=new SceneryPins({root,crypto:webcrypto,haal:async(url)=>{calls.push(url);return new Response(JSON.stringify(m))}});const p=await l.open('amsterdam',()=>{throw Error('must not fetch basis')});assert.equal(p.status,'basis');assert.equal(p.gebouwen,null);assert.equal(calls.length,1);});
// Optional real exact reviewed bytes. Repository holds no map binaries, nor a
// mock digest bypass. Run against a controlled local staging fixture directory.
const dir=process.env.POSTER_PROOF_DATA;
if(dir){
  const marker=JSON.parse(await fs.readFile(dir+'/scenery/amsterdam/actief.json','utf8')),enc=v=>new TextEncoder().encode(JSON.stringify(v));
  const ab=async p=>{let b=await fs.readFile(dir+'/'+p);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};
  const B={net:await ab('amsterdam/net.bin'),wegdek:await ab('amsterdam/wegdek.bin')};
  const source={};for(const [key,a] of Object.entries(marker.assets))source[key]=await ab('scenery/amsterdam/releases/'+a.release_id+'/'+key);
  function fixture(failure=''){
    const calls=[],counts={basis:0,image:0,blob:0};const haul=async(url,opt)=>{
      calls.push({url,opt});if(url.endsWith('/actief.json'))return new Response(enc(marker));
      const key=Object.keys(source).find(k=>url.endsWith('/'+k));assert(key,url);
      if(key===POSTER_ATLAS&&failure==='404')return new Response('',{status:404});let body=source[key];
      if(key===POSTER_ATLAS&&failure==='corrupt'){const v=new Uint8Array(body.slice(0));v[v.length-1]^=1;body=v;}
      if(key===POSTER_ATLAS&&failure==='short')body=body.slice(0,-1);
      return new Response(body);
    };
    const l=new SceneryPins({root,crypto:webcrypto,posterRuntime:true,haal:haul,decodeAtlas:async(bytes,key)=>{assert.equal(key,POSTER_ATLAS);counts.image++;if(failure==='decode')throw Error('decode');return new Blob([bytes]);},maakURL:()=>{counts.blob++;return 'blob:test/verified-poster'}});
    const load=()=>{counts.basis++;return failure==='basis'?{...B,wegdek:new Uint8Array([0]).buffer}:B};return {l,calls,counts,load};
  }
  test('actual exact assets pin shared atlas, validated column and older pack once',async()=>{const f=fixture(),p=await f.l.open('amsterdam',f.load);assert.equal(p.status,'actief');assert.equal(p.compat,POSTER_COMPAT);assert.equal(p.gebouwen.length,38);assert.equal(p.gebouwen.filter(x=>x.posterFoto).length,1);assert.equal(p.gebouwen.find(x=>x.posterFoto).d.posterfoto.c.length,144);assert.equal(p.atlas(POSTER_ATLAS),'blob:test/verified-poster');assert.deepEqual(p.pakket('kaart/2_3.bin'),source['kaart/2_3.bin']);assert.equal(f.counts.image,1);assert.equal(f.counts.blob,1);assert.equal(await f.l.open('amsterdam',f.load),p);assert.equal(f.calls.length,4);});
  for(const failure of ['404','corrupt','short','decode','basis'])test('actual '+failure+' fails entire pinned snapshot',async()=>{const f=fixture(failure),p=await f.l.open('amsterdam',f.load);assert.equal(p.status,'basis');assert.equal(p.gebouwen,null);assert.equal(p.atlas(POSTER_ATLAS),null);assert.equal(p.pakket('kaart/2_3.bin'),null);assert.equal(f.counts.blob,0);assert.equal(await f.l.open('amsterdam',f.load),p);if(failure==='basis')assert.equal(f.calls.length,1);});
}
