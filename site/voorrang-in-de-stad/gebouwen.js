// Herkenbare gebouwen: nagebouwd met eigen vormen, op de plek van het gewone gebouw. Gegevens: gebouwen.bin per stad, gemaakt met bouwsel.py.
import * as THREE from 'three';
import * as Scenery from './scenery.js';
const {POSTER_COMPAT,POSTER_ATLAS,POSTER_ASSETS}=Scenery;
const RAD = Math.PI / 180;
function doek(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const ruis = n => { let s = n * 7919 + 13; return () => (s = s * 16807 % 2147483647) / 2147483647; };
// Lichte patronen; de kleur komt per vlak uit de gegevens. Een herhaling is `maat` meter.
const PATROON = {
  steen: [2, 2, .92, g => { const L = ruis(3), r = 256 / 32; g.fillStyle = '#cfc8be'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 32; y++) for (let x = -1; x < 9; x++) { const v = 205 + L() * 50 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 28.44 + (y % 2) * 14.2 + .8, y * r + .8, 26.8, r - 1.6); } }],
  pan: [1.2, 1.2, .8, g => { for (let x = 0; x < 4; x++) { const q = g.createLinearGradient(x * 64, 0, x * 64 + 64, 0); q.addColorStop(0, '#8d8d8d'); q.addColorStop(.35, '#ffffff'); q.addColorStop(.8, '#d0d0d0'); q.addColorStop(1, '#7a7a7a'); g.fillStyle = q; g.fillRect(x * 64, 0, 64, 256); } g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 0; y < 4; y++) g.fillRect(0, y * 64, 256, 5); }],
  lei: [2, 2, .75, g => { const L = ruis(5); for (let y = 0; y < 10; y++) for (let x = -1; x < 9; x++) { const v = 190 + L() * 60 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 32 + (y % 2) * 16, y * 25.6, 31, 24.6); } }],
  natuursteen: [2.4, 1.6, .85, g => { const L = ruis(9); g.fillStyle = '#a9a9a9'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 4; y++) for (let x = -1; x < 4; x++) { const v = 222 + L() * 33 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 85.3 + (y % 2) * 42 + 1.5, y * 64 + 1.5, 82.3, 61); } }],
  klinker: [1.2, 1.2, .95, g => { const L = ruis(4); g.fillStyle = '#8f8f8f'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 12; y++) for (let x = -1; x < 7; x++) { const v = 195 + L() * 60 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 42.7 + (y % 2) * 21, y * 21.3 + 1, 41, 19.6); } }],
  erfgrond: [2,2,.97,g=>{const L=ruis(47);g.fillStyle='#b9b4a9';g.fillRect(0,0,256,256);for(let i=0;i<11000;i++){const x=L()*256,y=L()*256,v=155+L()*80|0;g.fillStyle=`rgb(${v},${v},${Math.max(0,v-5)})`;g.fillRect(x,y,1+L()*2,1+L()*2);}}],
  bladgroen: [1.25, 1.25, .95, g => { const L = ruis(29); g.fillStyle = '#7b8b68'; g.fillRect(0,0,256,256); for(let i=0;i<1800;i++){const x=L()*256,y=L()*256,a=L()*6.28,v=110+L()*125|0;g.fillStyle=`rgb(${v},${Math.min(255,v+15)},${v-15})`;g.beginPath();g.ellipse(x,y,2+L()*4,1+L()*2,a,0,6.29);g.fill();} }],
  grasdetail: [2,2,.95,g=>{const L=ruis(32);g.fillStyle='#80906d';g.fillRect(0,0,256,256);for(let i=0;i<11000;i++){const v=120+L()*120|0;g.strokeStyle=`rgb(${v},${v},${Math.max(0,v-18)})`;const x=L()*256,y=L()*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+L()*4-2,y-L()*4);g.stroke();}}],
  hout: [1.5, 1.5, .8, g => { const L = ruis(6); for (let x = 0; x < 10; x++) { const v = 205 + L() * 45 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x * 25.6, 0, 24, 256); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x * 25.6 + 24, 0, 1.6, 256); } }],
};
const M = {};
function mat(k) { if (M[k]) return M[k]; const p = PATROON[k], o = { vertexColors: true, side: THREE.DoubleSide, roughness: .8 }; if (p) { o.map = doek(256, 256, p[3]); o.map.repeat.set(1 / p[0], 1 / p[1]); o.roughness = p[2]; }
  if (k === 'glas') { o.roughness = .12; o.metalness = .55; o.envMapIntensity = 1.2; } if (k === 'metaal') { o.roughness = .38; o.metalness = .7; } if (k === 'verf') o.roughness = .55; return M[k] = new THREE.MeshStandardMaterial(o); }
// Optional source-licensed roof atlas. One same-origin texture/material shared
// by the loaded buildings in a local cluster. No atlas = existing vertex-colour
// fallback. Loaded atlas is freed when the last LOD group leaves its radius.
const ATLAS = new Map();
function roofAtlas(b) {
  const f=b.foto, bb=f?.bbox;
  if (!f || typeof f.pad!=='string' || !/^gebouwen\/[a-z0-9][a-z0-9-]*\.webp$/.test(f.pad) ||
      !Array.isArray(bb) || bb.length!==4 || !bb.every(Number.isFinite) || !(bb[2]>bb[0]&&bb[3]>bb[1]) ||
      bb[2]-bb[0]>1000 || bb[3]-bb[1]>1000) return null;
  const key=b.atlasURL||new URL(f.pad,import.meta.url).href;
  let a=ATLAS.get(key);
  if(!a) {
    a={refs:0,texture:null,mat:new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.8})};
    ATLAS.set(key,a);
    try {
      new THREE.TextureLoader().load(key,t=>{
        if(ATLAS.get(key)!==a){t.dispose();return;}
        t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;a.texture=t;
        a.mat.map=t;a.mat.vertexColors=false;a.mat.needsUpdate=true;
      },undefined,()=>{/* preserve colour fallback */});
    } catch { /* preserve colour fallback */ }
  }
  a.refs++;b.atlasKey=key;return a.mat;
}
function releaseAtlas(b) {
  const key=b.atlasKey;if(!key)return;
  const a=ATLAS.get(key);b.atlasKey=null;
  if(a&&--a.refs===0){ATLAS.delete(key);a.texture?.dispose();a.mat.dispose();}
}
// The poster atlas is never fetched by path from an object record. Only a
// verified pinned Blob URL supplied by the new opt-in Amsterdam loader is
// used. While decoding or on failure, leave the original neutral panel visible.
const POSTER_CACHE=new Map();
function posterAtlasURL(b,scenery){
  const f=b.posterFoto;
  if(!POSTER_COMPAT||scenery?.compat!==POSTER_COMPAT||scenery.slug!=='amsterdam'||f?.pad!==POSTER_ATLAS||f.uv!=='explicit-v1'||f.sha256!==POSTER_ASSETS[POSTER_ATLAS].sha256)return null;
  const url=scenery.atlas(POSTER_ATLAS);return typeof url==='string'&&url.startsWith('blob:')?url:null;
}
function posterMesh(b,ge){
  const key=b.posterAtlasURL;if(!key)return null;
  let a=POSTER_CACHE.get(key);
  if(!a){
    a={refs:0,texture:null,meshes:new Set(),mat:new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:.8,metalness:0})};
    POSTER_CACHE.set(key,a);
    try{
      new THREE.TextureLoader().load(key,t=>{
        if(POSTER_CACHE.get(key)!==a){t.dispose();return;}
        t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
        a.texture=t;a.mat.map=t;a.mat.needsUpdate=true;
        for(const m of a.meshes)m.visible=true;
      },undefined,()=>{/* neutral panel stays visible */});
    }catch{/* neutral panel stays visible */}
  }
  const m=new THREE.Mesh(ge,a.mat);m.visible=!!a.texture;
  a.refs++;a.meshes.add(m);b.posterAtlasKey=key;b.posterMesh=m;return m;
}
function releasePoster(b){
  const key=b.posterAtlasKey;if(!key)return;
  const a=POSTER_CACHE.get(key);if(a){
    a.meshes.delete(b.posterMesh);
    if(--a.refs===0){POSTER_CACHE.delete(key);a.texture?.dispose();a.mat.dispose();}
  }
  b.posterAtlasKey=null;b.posterMesh=null;
}
// Test-only state counter (no URLs, assets or user data).
export function posterCacheState(){
  return [...POSTER_CACHE.values()].map(a=>({refs:a.refs,meshes:a.meshes.size,ready:!!a.texture}));
}
const binnen = (P, x, y) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, d] = P[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };
export class Gebouwen {
  static get sceneryCompat(){return 'scenery-v1';}
  static get posterCompat(){return POSTER_COMPAT==='scenery-poster-v1'?POSTER_COMPAT:null;}
  constructor(scene) { this.s = scene; this.l = []; }
  // Nieuwe stad: alles weg en de lijst van die stad klaarzetten.
  stad(L,scenery=null) { for (const b of this.l) this.ruim(b); this.l = (L || []).map(b => ({ ...b, g: null, atlasURL:b.foto&&scenery?.atlas(b.foto.pad)||null,posterAtlasURL:posterAtlasURL(b,scenery) })); }
  // Ligt dit punt in een gebouw dat wij zelf tekenen? Alleen gebouwen die in de buurt van het vak liggen meenemen.
  bij(x0, y0, x1, y1, dak = false) { const W = []; for (const b of this.l) if (!b.dakAlleen || dak) for (const p of b.weg) { const X = p.map(q => q[0]), Y = p.map(q => q[1]); if (Math.min(...X) < x1 && Math.max(...X) > x0 && Math.min(...Y) < y1 && Math.max(...Y) > y0) W.push([p, Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)]); } return W.length ? (x, y) => W.some(([p, a, b, c, d]) => x >= a && x <= b && y >= c && y <= d && binnen(p, x, y)) : null; }
  ruim(b) { if (!b.g) return; this.s.remove(b.g); b.g.traverse(o => { if (o.isInstancedMesh) o.dispose(); else o.geometry?.dispose(); }); b.g = null; releaseAtlas(b); releasePoster(b); }
  rond(x, y, autos) { for (const b of this.l) { const d = Math.hypot(b.x - x, b.y - y), r = b.r || 900; if (!b.g && d < r) { this.maak(b, autos); return; } if (b.g && d > r + 150) this.ruim(b); } }
  maak(b, autos) { const g = b.g = new THREE.Group(); g.position.set(b.x, b.z || 0, -b.y); for (const [k, D] of Object.entries(b.d)) { if(k==='posterfoto'&&!b.posterAtlasURL)continue; const n = D.p.length / 3, P = new Float32Array(n * 3), C = new Float32Array(n * 3), kl = D.k.map(c => new THREE.Color(c)); for (let i = 0; i < n; i++) { P[3 * i] = D.p[3 * i] / 100; P[3 * i + 1] = D.p[3 * i + 2] / 100; P[3 * i + 2] = -D.p[3 * i + 1] / 100; const c = kl[D.c[i / 3 | 0]]; C[3 * i] = c.r; C[3 * i + 1] = c.g; C[3 * i + 2] = c.b; }
      const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.BufferAttribute(P, 3)); ge.setAttribute('color', new THREE.BufferAttribute(C, 3)); const roof=k==='dakfoto'?roofAtlas(b):null;
      let uv=Float32Array.from(D.u || new Array(n*2).fill(0),v=>v/100);
      if(roof){const [x0,y0,x1,y1]=b.foto.bbox;uv=new Float32Array(n*2);for(let i=0;i<n;i++){uv[i*2]=(P[i*3]+b.x-x0)/(x1-x0);uv[i*2+1]=(-P[i*3+2]+b.y-y0)/(y1-y0);}}
      ge.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); ge.computeVertexNormals(); const x = k==='posterfoto'?posterMesh(b,ge):new THREE.Mesh(ge, roof||mat(k)); if(!x){ge.dispose();continue;} x.castShadow = k!=='posterfoto'; x.receiveShadow = true; g.add(x); }
    if (b.autos) autos(g, b.autos); this.s.add(g); }
}
