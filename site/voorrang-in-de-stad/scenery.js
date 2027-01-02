// Gecontroleerde optionele scenerypatches (geen wijziging aan de legacy kaart).
// Marker wordt één keer per ondersteunde stad gelezen, daarna blijft de gekozen
// versie (of de hele basis) de volledige paginasessie vastgeprikt.
export const SCENERY_COMPAT = 'scenery-v1';
// Opt-in successor: only the reviewed Amsterdam column + shared owned atlas,
// together with the previously reviewed tile. Legacy readers reject this
// compat and continue with legacy data; old v1 profiles are unchanged.
export const DAM_COMPAT='scenery-dam-v1';
const DAM_ASSETS=Object.freeze({
  'gebouwen.bin':Object.freeze({sha256:'28b2df2840a86b95913a30064d8db3abb165152533d940facd66fec9b576cf1b',bytes:2127103}),
  'kaart/2_3.bin':Object.freeze({sha256:'0d87b318c5a9e8dbce5af6185ccdc343431bf721371fc4d0ad70187b295e4f41',bytes:3928584})
});
export const POSTER_COMPAT = 'scenery-poster-v1';
export const POSTER_ATLAS = 'gebouwen/oefenlab-posters.webp';
const POSTER_BASIS=Object.freeze({
  net:'acfd9fbb88d4581eabb4809bd007f4aa36dd5fbe50e50a9cc6579d9eddb44590',
  wegdek:'4846a9055a9f99f0420b7e19a776631dac9d8664944cbc602e1dfb8a1c6d60f7'
});
export const POSTER_ASSETS=Object.freeze({
  'kaart/2_3.bin':Object.freeze({sha256:'0d87b318c5a9e8dbce5af6185ccdc343431bf721371fc4d0ad70187b295e4f41',bytes:3928584}),
  'gebouwen.bin':Object.freeze({sha256:'68cbf5188f1c7481cb5a274428aed370bfe2b00345d054eb5f7003b7e392c1ba',bytes:2224519}),
  [POSTER_ATLAS]:Object.freeze({sha256:'eb938b48075e10e8886eee6b85edf2dc2df10c8d83336084fb5589000a0e717a',bytes:87252})
});
export const SCENERY_SCHEMA = 'oefenlab-scenery-actief-v1';
const MiB=1024*1024, MARKER_LIMIT=16*1024, TOTAL_LIMIT=40*MiB;
const HEX=/^[0-9a-f]{64}$/;
export const SCENERY_KEYS=Object.freeze({
  groningen:Object.freeze({'gebouwen.bin':8*MiB,'gebouwen/magnusstraat-dakatlas.webp':2*MiB}),
  amsterdam:Object.freeze({'kaart/2_3.bin':32*MiB}),
  utrecht:Object.freeze({'kaart/1_2.bin':32*MiB}),
});
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;
const exact=(x,keys)=>object(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
const hash=x=>typeof x==='string'&&HEX.test(x);
const supported=s=>typeof s==='string'&&Object.hasOwn(SCENERY_KEYS,s);
function posterMarker(slug,m){
  if(slug!=='amsterdam'||m.status!=='actief'||!hash(m.release_id)||!hash(m.parent_marker_sha256)||m.basis_net_sha256!==POSTER_BASIS.net||m.basis_wegdek_sha256!==POSTER_BASIS.wegdek||!exact(m.assets,Object.keys(POSTER_ASSETS)))return null;
  const assets={};for(const [k,v] of Object.entries(POSTER_ASSETS)){const a=m.assets[k];if(!exact(a,['release_id','sha256','bytes'])||!hash(a.release_id)||a.sha256!==v.sha256||a.bytes!==v.bytes||((k==='kaart/2_3.bin')===(a.release_id===m.release_id)))return null;assets[k]=Object.freeze({...a});}
  return Object.freeze({...m,assets:Object.freeze(assets)});
}
function damMarker(slug,m){
  if(slug!=='amsterdam'||m.status!=='actief'||!hash(m.release_id)||m.basis_net_sha256!==POSTER_BASIS.net||m.basis_wegdek_sha256!==POSTER_BASIS.wegdek||
    !(exact(m.assets,['gebouwen.bin'])||exact(m.assets,Object.keys(DAM_ASSETS))))return null;
  let current=0;const assets={};
  for(const [k,a] of Object.entries(m.assets)){const v=DAM_ASSETS[k];if(!exact(a,['release_id','sha256','bytes'])||!hash(a.release_id)||a.sha256!==v.sha256||a.bytes!==v.bytes)return null;current+=+(a.release_id===m.release_id);assets[k]=Object.freeze({...a});}
  return current===1?Object.freeze({...m,assets:Object.freeze(assets)}):null;
}
export function leesSceneryMarker(slug,m) {
  if(!supported(slug)||!exact(m,['schema','compat','status','slug','release_id','parent_marker_sha256','basis_net_sha256','basis_wegdek_sha256','assets'])||
    m.schema!==SCENERY_SCHEMA||![SCENERY_COMPAT,POSTER_COMPAT,DAM_COMPAT].includes(m.compat)||m.slug!==slug||
    !(m.parent_marker_sha256===null||hash(m.parent_marker_sha256))||!object(m.assets))return null;
  if(m.compat===POSTER_COMPAT)return posterMarker(slug,m);
  if(m.compat===DAM_COMPAT)return damMarker(slug,m);
  if(m.status==='basis')return m.release_id===null&&m.basis_net_sha256===null&&m.basis_wegdek_sha256===null&&Object.keys(m.assets).length===0?Object.freeze({...m,assets:Object.freeze({})}):null;
  if(m.status!=='actief'||!hash(m.release_id)||!hash(m.basis_net_sha256)||!hash(m.basis_wegdek_sha256))return null;
  const K=SCENERY_KEYS[slug],keys=Object.keys(K);if(!exact(m.assets,keys))return null;
  let size=0;const assets={};
  for(const k of keys){
    const a=m.assets[k];
    if(!exact(a,['release_id','sha256','bytes'])||!hash(a.release_id)||!hash(a.sha256)||!Number.isSafeInteger(a.bytes)||a.bytes<=0||a.bytes>K[k])return null;
    size+=a.bytes;assets[k]=Object.freeze({...a});
  }
  if(size>TOTAL_LIMIT)return null;
  return Object.freeze({...m,assets:Object.freeze(assets)});
}
// Derive every URL from an allowlisted slug/key and a lowercase hex release
// digest. Never trust a marker-supplied path, protocol, host or query string.
export function sceneryAssetURL(root,slug,key,id,compat=SCENERY_COMPAT){
  const allowed=compat===DAM_COMPAT?slug==='amsterdam'&&Object.hasOwn(DAM_ASSETS,key):compat===POSTER_COMPAT?slug==='amsterdam'&&Object.hasOwn(POSTER_ASSETS,key):compat===SCENERY_COMPAT&&supported(slug)&&Object.hasOwn(SCENERY_KEYS[slug],key);
  if(!allowed||!hash(id))throw Error('scenery-padafwijzing');
  return new URL('scenery/'+slug+'/releases/'+id+'/'+key,root).href;
}
const markerURL=(root,slug)=>new URL('scenery/'+slug+'/actief.json',root).href;
export async function leesBegrensd(stream,limit){
  if(!stream?.getReader)throw Error('scenery-response ontbreekt');
  const r=stream.getReader(), chunks=[];let n=0;
  try {
    for(;;){const {done,value}=await r.read();if(done)break;if(!(value instanceof Uint8Array)||n+value.byteLength>limit)throw Error('scenery-omvang');chunks.push(value);n+=value.byteLength;}
  }catch(e){try{await r.cancel();}catch{}throw e;}finally{try{r.releaseLock();}catch{}}
  const out=new Uint8Array(n);let p=0;for(const c of chunks){out.set(c,p);p+=c.byteLength;}return out.buffer;
}
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
export const scenerySha=async (b,crypto=globalThis.crypto)=>{
  if(!crypto?.subtle?.digest||!(b instanceof ArrayBuffer))throw Error('scenery-hash niet beschikbaar');
  return hex(await crypto.subtle.digest('SHA-256',b));
};
async function haalBegrensd(haal,url,limit,ms,cache){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
  // Abort whole response body, not merely headers. Reject redirects: even a
  // correct digest must never cause a request to an unapproved origin.
  try{
    const r=await haal(url,{cache,signal:c.signal,redirect:'error',credentials:'same-origin'});
    if(!r.ok||/html/i.test(r.headers.get('content-type')||''))throw Error('scenery-http '+r.status);
    const n=r.headers.get('content-length');if(n!==null&&Number(n)>limit)throw Error('scenery-omvang');
    return await leesBegrensd(r.body,limit);
  }finally{clearTimeout(t);}
}
async function gzipJson(b,limit){
  if(typeof DecompressionStream!=='function')throw Error('scenery-gzip niet beschikbaar');
  const stream=new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'));
  const d=await leesBegrensd(stream,limit);return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(d));
}
// A replacement is a whole 1km package. Validate the four expected 500m
// members *before* any member can be read by the native tile loader.
export function geldigSceneryPak(key,buffer){
  const q=/^kaart\/(-?\d+)_(-?\d+)\.bin$/.exec(key);if(!q||!(buffer instanceof ArrayBuffer)||buffer.byteLength<52)return false;
  const x=Number(q[1])*2,y=Number(q[2])*2,D=new DataView(buffer),B=new Uint8Array(buffer),N=D.getUint32(0,true);
  if(N!==4)return false;
  const members=new Set(),ranges=[];
  for(let i=0;i<N;i++){
    const at=4+12*i,X=D.getInt16(at,true),Y=D.getInt16(at+2,true),o=D.getUint32(at+4,true),n=D.getUint32(at+8,true);
    if(X<x||X>x+1||Y<y||Y>y+1||members.has(X+'_'+Y)||o<52||n<16||o+n>buffer.byteLength)return false;
    members.add(X+'_'+Y);ranges.push([o,o+n]);const gz=D.getUint32(o,true),img=D.getUint32(o+4,true);
    if(gz<10||img<4||8+gz+img!==n||B[o+8]!==31||B[o+9]!==139||B[o+10]!==8)return false;
    const p=o+8+gz,jpeg=B[p]===255&&B[p+1]===216,webp=img>=12&&B[p]===82&&B[p+1]===73&&B[p+2]===70&&B[p+3]===70&&B[p+8]===87&&B[p+9]===69&&B[p+10]===66&&B[p+11]===80;
    if(!jpeg&&!webp)return false;
  }
  ranges.sort((a,b)=>a[0]-b[0]);let end=52;for(const [a,b] of ranges){if(a<end||a-end>3)return false;for(;end<a;end++)if(B[end]!==0)return false;end=b;}
  if(buffer.byteLength-end>3)return false;for(;end<buffer.byteLength;end++)if(B[end]!==0)return false;
  return true;
}
function geldigGebouwen(L,assets,dam=false){
  if(dam&&(!Array.isArray(L)||L.length!==36||L.some(b=>b.naam==='Koninklijk Paleis'||b.foto||b.posterFoto||Object.hasOwn(b.d||{},'posterfoto'))))return false;
  if(!Array.isArray(L)||L.length>6000)return false;let atlas=0;
  for(const b of L){
    if(!object(b)||typeof b.naam!=='string'||![b.x,b.y].every(Number.isFinite)||!Array.isArray(b.weg)||!object(b.d))return false;
    if(b.foto){
      const f=b.foto,bb=f.bbox;if(!object(f)||typeof f.pad!=='string'||!Object.hasOwn(assets,f.pad)||!f.pad.endsWith('.webp')||
        !Array.isArray(bb)||bb.length!==4||!bb.every(Number.isFinite)||bb[2]<=bb[0]||bb[3]<=bb[1]||bb[2]-bb[0]>1000||bb[3]-bb[1]>1000||
        !Object.hasOwn(b.d,'dakfoto'))return false;
      atlas++;
    }else if(Object.hasOwn(b.d,'dakfoto')||b.dakAlleen)return false;
    for(const d of Object.values(b.d)){
      if(!object(d)||!Array.isArray(d.p)||!Array.isArray(d.u)||!Array.isArray(d.c)||!Array.isArray(d.k)||
        d.p.length!==9*d.c.length||d.u.length!==6*d.c.length||d.c.some(c=>!Number.isSafeInteger(c)||c<0||c>=d.k.length)||
        d.p.some(v=>!Number.isFinite(v))||d.u.some(v=>!Number.isFinite(v))||d.k.some(c=>typeof c!=='string'))return false;
    }
  }
  return dam?atlas===0:atlas>0;
}
// The new payload's complete compressed SHA is pinned by the marker parser,
// and the sole poster group is additionally constrained to the reviewed column.
function geldigPosterGebouwen(L){
  if(!Array.isArray(L)||L.length!==38)return false;
  let posters=0;
  for(const b of L){
    if(!object(b)||typeof b.naam!=='string'||![b.x,b.y].every(Number.isFinite)||!Array.isArray(b.weg)||!object(b.d)||b.foto||b.dakAlleen||Object.hasOwn(b.d,'dakfoto'))return false;
    for(const d of Object.values(b.d)){
      if(!object(d)||!Array.isArray(d.p)||!Array.isArray(d.u)||!Array.isArray(d.c)||!Array.isArray(d.k)||d.p.length!==9*d.c.length||d.u.length!==6*d.c.length||d.c.some(c=>!Number.isSafeInteger(c)||c<0||c>=d.k.length)||d.p.some(v=>!Number.isFinite(v))||d.u.some(v=>!Number.isFinite(v))||d.k.some(c=>typeof c!=='string'))return false;
    }
    const group=Object.hasOwn(b.d,'posterfoto');
    if(Object.hasOwn(b,'posterFoto')!==group)return false;
    if(group){
      const f=b.posterFoto,d=b.d.posterfoto;
      if(!exact(f,['pad','uv','sha256'])||f.pad!==POSTER_ATLAS||f.uv!=='explicit-v1'||f.sha256!==POSTER_ASSETS[POSTER_ATLAS].sha256||
        b.naam!=='Reclamezuil Nieuwezijds Voorburgwal (illustratief detail)'||Math.abs(b.x+64.005)>1e-6||Math.abs(b.y-762.802)>1e-6||b.z!==.1||b.r!==400||
        b.weg.length||Object.keys(b.d).length!==3||!Object.hasOwn(b.d,'metaal')||!Object.hasOwn(b.d,'verf')||
        d.c.length!==144||d.k.length!==1||d.k[0]!=='#ffffff'||d.c.some(c=>c!==0)||d.u.some(v=>v<=0||v>=100))return false;
      for(let i=0;i<d.p.length;i+=3)if(Math.hypot(d.p[i],d.p[i+1])>76.01||d.p[i+2]<28.5||d.p[i+2]>217.5)return false;
      posters++;
    }
  }
  return posters===1;
}
async function leesAtlas(bytes,key){
  if(typeof createImageBitmap!=='function')throw Error('scenery-atlasdecoder niet beschikbaar');
  const blob=new Blob([bytes],{type:'image/webp'}),B=await createImageBitmap(blob);
  try{if(B.width<1||B.height<1||B.width>2048||B.height>2048||(key===POSTER_ATLAS&&(B.width!==608||B.height!==752)))throw Error('scenery-atlasafmetingen');}finally{B.close();}
  return blob;
}
const basisPin=(slug,basis=null,reden='geen marker')=>Object.freeze({slug,status:'basis',release_id:null,basis,reden,pakket:()=>null,gebouwen:null,atlas:()=>null});
export class SceneryPins {
  constructor({root=new URL('./',import.meta.url),haal=globalThis.fetch,crypto=globalThis.crypto,decodeAtlas=leesAtlas,maakURL=blob=>URL.createObjectURL(blob),markerMs=5000,assetMs=20000,posterRuntime=false}={}){
    this.root=new URL(root);this.haal=haal;this.crypto=crypto;this.decodeAtlas=decodeAtlas;this.maakURL=maakURL;this.markerMs=markerMs;this.assetMs=assetMs;
    this.posterRuntime=posterRuntime===true;this.pins=new Map();
  }
  open(slug,basisLaden){
    if(!supported(slug))return Promise.resolve(basisPin(slug));
    if(!this.pins.has(slug))this.pins.set(slug,this.laadt(slug,basisLaden));
    return this.pins.get(slug);
  }
  async laadt(slug,basisLaden){
    let basis=null;
    try{
      if(!this.crypto?.subtle?.digest)return basisPin(slug,null,'hash niet beschikbaar');
      const raw=await haalBegrensd(this.haal,markerURL(this.root,slug),MARKER_LIMIT,this.markerMs,'no-store');
      const m=leesSceneryMarker(slug,JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw)));
      if(!m||m.status!=='actief'||(m.compat===POSTER_COMPAT&&!this.posterRuntime))return basisPin(slug,null,'geen geldige actieve/compatibele marker');
      // Bind the overlay to the actual compressed base data used by this
      // session, not an assumed or freshly refetched map version.
      basis=await basisLaden();
      if(!(basis?.net instanceof ArrayBuffer)||!(basis?.wegdek instanceof ArrayBuffer)||
        await scenerySha(basis.net,this.crypto)!==m.basis_net_sha256||
        await scenerySha(basis.wegdek,this.crypto)!==m.basis_wegdek_sha256)return basisPin(slug,basis,'basisversie wijkt af');
      const pairs=await Promise.all(Object.entries(m.assets).map(async ([key,a])=>{
        const bytes=await haalBegrensd(this.haal,sceneryAssetURL(this.root,slug,key,a.release_id,m.compat),a.bytes,this.assetMs,'force-cache');
        if(bytes.byteLength!==a.bytes||await scenerySha(bytes,this.crypto)!==a.sha256)throw Error('scenery-asset wijkt af');
        return [key,bytes];
      }));
      const bestanden=new Map(pairs),atlassen=new Map();let gebouwen=null;
      for(const [key,bytes] of bestanden){
        if(key.startsWith('kaart/')&&!geldigSceneryPak(key,bytes))throw Error('ongeldig scenery-pak');
        if(key==='gebouwen.bin'){gebouwen=await gzipJson(bytes,32*MiB);if(!(m.compat===POSTER_COMPAT?geldigPosterGebouwen(gebouwen):geldigGebouwen(gebouwen,m.assets,m.compat===DAM_COMPAT)))throw Error('ongeldige scenery-gebouwen');}
      }
      // Decode all optional images before activating the scene. The renderer
      // uses the exact verified bytes via local Blob URLs, never a second
      // network request or a mutable root atlas. Keep the small Blob URLs
      // pinned for this document; browsers revoke them at page unload.
      for(const [key,bytes] of bestanden)if(key.endsWith('.webp'))atlassen.set(key,await this.decodeAtlas(bytes,key));
      const urls=new Map();for(const [key,blob] of atlassen)urls.set(key,this.maakURL(blob));
      return Object.freeze({slug,status:'actief',compat:m.compat,release_id:m.release_id,basis:Object.freeze({net:basis.net,wegdek:basis.wegdek}),reden:null,
        pakket:key=>key.startsWith('kaart/')?bestanden.get(key)||null:null,gebouwen,atlas:key=>urls.get(key)||null});
    }catch{
      // Entire overlay discarded on a single missing/bad asset; never mix
      // an override package with legacy members, or one new scenery file
      // with another absent one. Basis chosen once per city until reload.
      return basisPin(slug,basis,'scenery niet beschikbaar');
    }
  }
}
