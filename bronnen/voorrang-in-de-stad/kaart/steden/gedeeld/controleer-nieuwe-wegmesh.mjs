#!/usr/bin/env node
/** Test daadwerkelijk gerenderde wegdriehoeken, niet alleen kaartblokdekking.
 * Gebruik actuele verkeer.js + uitpak.js (dezelfde modules als de site).
 * De kandidaatkaartmap bevat uitsluitend nieuwe/gewijzigde pakketten; een
 * optionele oude kaartmap levert overige buurtegels voor expliciete probes.
 */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL, fileURLToPath } from 'node:url';
const HOOG = {asfalt:0,klinkers:0,fiets:.012,parkeer:.008,stoep:.1,groen:.1,water:-.06};
const WEG = new Set(['asfalt','klinkers','fiets','parkeer']);
const nieuw = (n=0) => ({punten:n,zonderWeg:0,hoogteFout:0,zonderKaart:0,alternatiefVlak:0,maxAfwijking:0});
export function hoogteOpDriehoek(p,q,r,x,y) {
  const den=(q[1]-r[1])*(p[0]-r[0])+(r[0]-q[0])*(p[1]-r[1]);
  if(Math.abs(den)<1e-9)return null;
  const a=((q[1]-r[1])*(x-r[0])+(r[0]-q[0])*(y-r[1]))/den;
  const b=((r[1]-p[1])*(x-r[0])+(p[0]-r[0])*(y-r[1]))/den,c=1-a-b;
  return Math.min(a,b,c)<-1e-5?null:a*p[2]+b*q[2]+c*r[2];
}
class Mesh {
  constructor(D,uitpak,kandidaat,oud){this.uitpak=uitpak;this.kandidaat=kandidaat;this.oud=oud;[this.x0,this.y0]=D.x0||[-2000,-2000];this.pakketten=new Map();this.blokken=new Map();this.grids=new WeakMap();}
  sleutel([x,y]){return `${Math.floor((x-this.x0)/500)}_${Math.floor((y-this.y0)/500)}`;}
  pakket(a,b){const k=`${a}_${b}.bin`,cached=this.pakketten.get(k);if(cached)return cached;
    const p=path.join(this.kandidaat,k),o=this.oud&&path.join(this.oud,k);const f=fs.existsSync(p)?p:o&&fs.existsSync(o)?o:null;if(!f)return null;
    const raw=fs.readFileSync(f);if(raw.length<4)throw Error(`pakket ${k} te kort`);const n=raw.readUInt32LE(0);if(n<1||n>4||4+12*n>raw.length)throw Error(`pakket ${k} header`);const out=new Map();
    for(let i=0;i<n;i++){const t=4+12*i,x=raw.readInt16LE(t),y=raw.readInt16LE(t+2),off=raw.readUInt32LE(t+4),l=raw.readUInt32LE(t+8);if((x>>1)!==a||(y>>1)!==b||off<4+12*n||l<8||off+l>raw.length||out.has(`${x}_${y}`))throw Error(`pakket ${k} lid ongeldig`);const gz=raw.readUInt32LE(off),jp=raw.readUInt32LE(off+4);if(8+gz+jp!==l)throw Error(`pakket ${k} lidlengte`);const u=zlib.gunzipSync(raw.subarray(off+8,off+8+gz));const q=this.uitpak(u.buffer.slice(u.byteOffset,u.byteOffset+u.byteLength));const centers=q.H.subs.map(s=>s.c),verwacht=[125,375].flatMap(a=>[125,375].map(b=>[this.x0+x*500+a,this.y0+y*500+b]));if(JSON.stringify(centers)!==JSON.stringify(verwacht))throw Error(`pakket ${k} verkeerde lokale oorsprong`);out.set(`${x}_${y}`,q);}
    this.pakketten.set(k,out);while(this.pakketten.size>3)this.pakketten.delete(this.pakketten.keys().next().value);return out;
  }
  blok(x,y){const k=this.sleutel([x,y]);if(this.blokken.has(k))return this.blokken.get(k);const [i,j]=k.split('_').map(Number),e=this.pakket(i>>1,j>>1)?.get(k);if(!e)return null;this.blokken.set(k,e);while(this.blokken.size>6)this.blokken.delete(this.blokken.keys().next().value);return e;}
  grid(e){if(this.grids.has(e))return this.grids.get(e);const {H,raw,off}=e,g=new Map();for(const q of H.subs){const [cx,cy]=q.c,I=r=>new Int16Array(raw,off+r[0],r[1]);for(const lk of ['v','dk'])for(const [k,[a,b,w,z]] of Object.entries(q[lk]||{})){const A=I(a),Z=z&&I(z),T=new(w?Uint32Array:Uint16Array)(raw,off+b[0],b[1]),h=HOOG[k]||0;const xyz=i=>[A[2*i]/100+cx,A[2*i+1]/100+cy,h+(Z?Z[i]/100:0)];for(let i=0;i<T.length;i+=3){const p=xyz(T[i]),q=xyz(T[i+1]),r=xyz(T[i+2]),bb=[Math.min(p[0],q[0],r[0]),Math.min(p[1],q[1],r[1]),Math.max(p[0],q[0],r[0]),Math.max(p[1],q[1],r[1])],v={p,q,r,k,bb,weg:WEG.has(k)};for(let x=Math.floor(bb[0]/10);x<=Math.floor(bb[2]/10);x++)for(let y=Math.floor(bb[1]/10);y<=Math.floor(bb[3]/10);y++){const key=x+','+y;if(!g.has(key))g.set(key,[]);g.get(key).push(v);}}}}this.grids.set(e,g);return g;}
  lagen(x,y){const e=this.blok(x,y);if(!e)return null;const el=this.grid(e).get(Math.floor(x/10)+','+Math.floor(y/10))||[],hs=[];for(const t of el){const [x0,y0,x1,y1]=t.bb;if(x<x0-1e-6||x>x1+1e-6||y<y0-1e-6||y>y1+1e-6)continue;const z=hoogteOpDriehoek(t.p,t.q,t.r,x,y);if(z!==null)hs.push({z,weg:t.weg,k:t.k});}return hs;}
}
function meet(M,pts,R,details,identiteit){for(const [x,y,z] of pts){R.punten++;const L=M.lagen(x,y);if(L===null){R.zonderKaart++;details.push({identiteit,loc:[x,y],reden:'geen bloklid'});continue;}const wegen=L.filter(a=>a.weg);if(!wegen.length){R.zonderWeg++;if(L.length)R.alternatiefVlak++;details.push({identiteit,loc:[x,y],reden:'geen wegdriehoek'});continue;}const delta=Math.min(...wegen.map(a=>Math.abs(a.z-z)));R.maxAfwijking=Math.max(R.maxAfwijking,delta);if(delta>.3500001){R.hoogteFout++;details.push({identiteit,loc:[x,y],reden:'hoogte',routeZ:z,wegZ:wegen.map(a=>a.z),delta});}}}
export function controleerNieuwMesh(A,D,Net,uitpak,kandidaat,oud,probes=[]){
  const voor=new Set(A.blok),na=new Set(D.blok),m=new Mesh(D,uitpak,kandidaat,oud),n=new Net(D),dekkingsnieuw=nieuw(),probe=nieuw(),details=[];
  for(const w of n.wegen){for(const s of ['auto','fiets'])for(const r of [0,1])if(n.mag(w,r,s)){const pts=n.lijn(w.i,r,s).filter(p=>{const b=m.sleutel(p);return !voor.has(b)&&na.has(b);});meet(m,pts,dekkingsnieuw,details,{wegvak:w.i,soort:s,richting:r});}n.rij.clear();}
  for(const spec of probes){const [id,s,r]=spec.split(':');const i=+id,ri=+r,w=n.wegen[i];if(!w||!['auto','fiets'].includes(s)||![0,1].includes(ri)||!n.mag(w,ri,s))throw Error(`ongeldige probe ${spec}`);meet(m,n.lijn(i,ri,s),probe,details,{wegvak:i,soort:s,richting:ri});for(const kid of [w.a,w.b]){const k=n.knopen[kid],ix=k.ar.findIndex(a=>a.e===i),inR=n.in(k.ar[ix]),outR=n.uit(k.ar[ix]);for(let a=0;a<k.ar.length;a++){if(!n.mag(n.wegen[k.ar[a].e],n.in(k.ar[a]),s))continue;for(const b of n.keuzes(k,a,s))if((a===ix&&inR===ri)||(b===ix&&outR===ri))meet(m,n.vb(k,a,b,s).pts,probe,details,{knoop:kid,van:k.ar[a].e,naar:k.ar[b].e,soort:s});}}n.rij.clear();n.vbs.clear();}
  return {nieuweBlokken:[...na].filter(k=>!voor.has(k)).sort(),nieuweRijlijnpunten:dekkingsnieuw,explicieteRijlijnBochtprobes:probe,details};
}
async function main(){const [before,after,verkeer,uitpakFile,kandidaat,...rest]=process.argv.slice(2);if(!kandidaat||rest.length%2)throw Error('Gebruik: node controleer-nieuwe-wegmesh.mjs bron-net.bin kandidaat-net.bin verkeer.js uitpak.js kandidaat-kaartmap [--oud-kaartmap map] [--probe 1069:fiets:0] [--rapport bestand] [--verwacht-punten N] [--verwacht-probepunten N]');const opt={},probes=[];for(let i=0;i<rest.length;i+=2){const [k,v]=rest.slice(i,i+2);if(k==='--probe')probes.push(v);else if(['--oud-kaartmap','--rapport','--verwacht-punten','--verwacht-probepunten'].includes(k))opt[k]=v;else throw Error(`onbekende optie ${k}`);}const load=f=>JSON.parse(zlib.gunzipSync(fs.readFileSync(f))),A=load(before),D=load(after);if(JSON.stringify(A.o)!==JSON.stringify(D.o)||JSON.stringify(A.x0||[-2000,-2000])!==JSON.stringify(D.x0||[-2000,-2000]))throw Error('kaartnulpunt gewijzigd');const[{Net},{uitpak}]=await Promise.all([verkeer,uitpakFile].map(f=>import(pathToFileURL(path.resolve(f)).href)));const R=controleerNieuwMesh(A,D,Net,uitpak,kandidaat,opt['--oud-kaartmap'],probes);if(opt['--rapport'])fs.writeFileSync(opt['--rapport'],JSON.stringify(R,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({...R,details:undefined}));const n=R.nieuweRijlijnpunten,p=R.explicieteRijlijnBochtprobes;if(n.zonderKaart+n.zonderWeg+n.hoogteFout+p.zonderKaart+p.zonderWeg+p.hoogteFout||opt['--verwacht-punten']!==undefined&&n.punten!==+opt['--verwacht-punten']||opt['--verwacht-probepunten']!==undefined&&p.punten!==+opt['--verwacht-probepunten'])process.exitCode=1;}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(e=>{console.error(e);process.exitCode=2});
