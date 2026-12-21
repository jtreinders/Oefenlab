window.DaytonaModernStart=function(THREE,BANEN){
/* Daytona USA – HTML5-nabouw.  Banen: geometrie uit de pc-versie (SEGA 1996).
   Auto's, besturing, tegenstanders, geluid en code: nieuw, door Jan Tiemen Reinders. */
(function () {
'use strict';

// Shared Three.js retains the legacy colour/lighting response of the proof.
if(THREE.ColorManagement)THREE.ColorManagement.enabled=false;
var Q = new URLSearchParams(location.search);
var TEST = Q.has('test');

// ---------- instellingen per baan ----------
var BAAN_INFO = [
  { naam: 'Three Seven Speedway', niveau: 'Beginner', kleur: '#1d6fd8', ronden: 8, kort: 3, auto: 19, start: [-50, 100], spiegel: true, omdraai: true,
    lucht: [0x1f5fd6, 0xcfe6ff], mist: 0xd6e9ff, zon: [0.6, 1, 0.35], vlak: 0x557f27, vlakDiep: 1.5,
    grond: [0x4c8a32, 0x579638, 0x8d8d86], muur: [0xe3dfd3, 0xc9c4b6, 0xf2ede0, 0xd23b2f, 0x2f62c5, 0xf3c623], plafond: 0x55575c },
  { naam: 'Dinosaur Canyon', niveau: 'Gevorderd', kleur: '#2f9e44', ronden: 4, kort: 2, auto: 15, start: [-292, 150], spiegel: true, omdraai: true,
    lucht: [0x1747b8, 0xdfe9ff], mist: 0xe6eefc, zon: [-0.5, 1, 0.4], vlak: 0xe9eef8, vlakDiep: 260,
    grond: [0xcf9f63, 0x76913c, 0xbb8850], muur: [0xc47a48, 0xaa6a42, 0xd8935c, 0xb88a5f, 0x8f5a38], plafond: 0x4a3a30 },
  { naam: 'Seaside Street Galaxy', niveau: 'Expert', kleur: '#e03131', ronden: 2, kort: 1, auto: 15, start: [60, -140, 0.78, 0.62], spiegel: true, omdraai: false,
    lucht: [0x126ac9, 0xdce9fb], mist: 0xd4e2f4, zon: [0.4, 1, -0.5], vlak: 0x1d4f9a, vlakDiep: 2,
    grond: [0x468a42, 0xb5b3aa, 0x5f9c4c], muur: [0xf4efe4, 0xeadabc, 0xa9cdee, 0xdd7f55, 0x7696b8, 0xd6d6d6], plafond: 0x5a5a60 }
];
var AUTO_KLEUREN = [
  [0xd62828, 0xf7f7f7], [0x1c5bd8, 0xf2c94c], [0xf2c94c, 0x1b1b1b], [0x2b9348, 0xffffff], [0xff7f11, 0x1b3a8a],
  [0x7b2cbf, 0xf7f7f7], [0x111111, 0xe63946], [0xf7f7f7, 0x1d4ed8], [0x00a6a6, 0xffd166], [0xe5383b, 0x222222],
  [0x8ecae6, 0x023047], [0xffb703, 0xd00000], [0x6a994e, 0xf2e8cf], [0xbc4749, 0xf2e8cf], [0x3a86ff, 0xff006e],
  [0x9d0208, 0xffba08], [0x2d6a4f, 0xd8f3dc], [0x5e548e, 0xe0b1cb], [0xc9184a, 0xfff0f3], [0x264653, 0xe9c46a]
];
var SPELER_KLEUR = [0xd8231f, 0x1c4fd8];

// ---------- hulpjes ----------
function b64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; }
function klem(v, a, b) { return v < a ? a : v > b ? b : v; }
function hoekVerschil(a, b) { var d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }
function $(id) { return document.getElementById(id); }
function tijdTekst(t, kort) {
  if (!isFinite(t)) return '--';
  var m = Math.floor(t / 60), s = t - m * 60;
  var ss = s.toFixed(2); if (s < 10) ss = '0' + ss;
  return (kort && m === 0) ? ss.replace('.', '"') : m + "'" + ss.replace('.', '"');
}
function laad(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function bewaar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

var instel = laad('daytona-nabouw-v1', { bak: 'auto', camera: 1, geluid: true, ronden: 'normaal', tijd: true, beste: {} });
if (!instel.beste) instel.beste = {};
if(typeof instel.autogas!=='boolean')instel.autogas=navigator.maxTouchPoints>0 || matchMedia('(pointer:coarse)').matches;
if(!['ring','slepen'].includes(instel.sturen))instel.sturen='ring';
if(!['precies','direct'].includes(instel.gevoel))instel.gevoel='precies';
function syncTouch(){
 document.body.classList.toggle('race-autogas',instel.autogas);
 document.body.classList.toggle('race-vegen',instel.sturen==='slepen');
 $('race-auto').textContent=instel.autogas?'AUTO-GAS AAN':'AUTO-GAS UIT';
 $('race-auto').setAttribute('aria-pressed',String(instel.autogas));
}
$('race-auto').addEventListener('click',function(){instel.autogas=!instel.autogas;bewaarInstel();tekenMenu();});
function bewaarInstel() { bewaar('daytona-nabouw-v1', instel); }

// ---------- three.js ----------
var renderer = (function(){try{return new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:TEST});}catch(err){return null;}})();
if(!renderer){
 var p=document.createElement('p');p.id='race-webgl';p.setAttribute('role','status');
 p.innerHTML='Deze browser ondersteunt geen WebGL. Probeer Safari, Chrome of Edge met WebGL, of ga <a href="./">terug naar het Daytona-menu</a>.';
 $('m-start').after(p);$('m-start').disabled=true;return;
}
if(THREE.LinearSRGBColorSpace&&'outputColorSpace' in renderer)renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
if('useLegacyLights' in renderer)renderer.useLegacyLights=true;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

$('scherm').appendChild(renderer.domElement);
var scene = new THREE.Scene();
var camera = new THREE.PerspectiveCamera(62, 1, 0.3, 4000);
// Old cached pages may not reference the new visual module. Keep racing.
var finishArt = window.DaytonaArcadeFinish;
var rijEffecten = finishArt ? finishArt.effects(THREE, scene) : {resize:function(){},clear:function(){},frame:function(){}};
var rustigBewegen = matchMedia('(prefers-reduced-motion: reduce)');
function maatScherm() {
  var w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h); rijEffecten.resize(h); camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', maatScherm); maatScherm();

var hemi = new THREE.HemisphereLight(0xffffff, 0x6b5a45, 0.62); scene.add(hemi);
var zon = new THREE.DirectionalLight(0xfff3dd, 0.72); scene.add(zon);

// ---------- weg-textuur ----------
function maakWegTextuur() {
  var c = document.createElement('canvas'); c.width = 256; c.height = 512;
  var g = c.getContext('2d');
  g.fillStyle = '#6f7276'; g.fillRect(0, 0, 256, 512);
  var id = g.getImageData(0, 0, 256, 512), d = id.data, zaad = 7;
  for (var i = 0; i < d.length; i += 4) {
    zaad = (zaad * 16807) % 2147483647; var r = (zaad / 2147483647 - 0.5) * 26;
    d[i] += r; d[i + 1] += r; d[i + 2] += r;
  }
  g.putImageData(id, 0, 0);
  g.fillStyle = 'rgba(40,40,44,0.25)';                // bandensporen
  [0.18, 0.28, 0.46, 0.56, 0.74, 0.84].forEach(function (u) { g.fillRect(u * 256 - 6, 0, 12, 512); });
  g.fillStyle = '#f4f4ef';
  g.fillRect(5, 0, 7, 512); g.fillRect(244, 0, 7, 512);             // randlijnen
  g.fillRect(256 / 3 - 3, 0, 6, 256); g.fillRect(512 / 3 - 3, 0, 6, 256); // onderbroken lijnen
  var t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
var wegTextuur = maakWegTextuur(); CanyonScene.roadTexture(THREE,wegTextuur);

function maakFinishTextuur() {
  var c = document.createElement('canvas'); c.width = 64; c.height = 16; var g = c.getContext('2d');
  for (var x = 0; x < 16; x++) for (var y = 0; y < 4; y++) { g.fillStyle = (x + y) % 2 ? '#111' : '#fff'; g.fillRect(x * 4, y * 4, 4, 4); }
  var t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ---------- baan opbouwen ----------
var baan = null;   // huidige baan
var baanGroep = null;

function bouwLijn(d) {
  var L = d.lijn, n = L.length;
  var X = new Float32Array(n), Z = new Float32Array(n), Y = new Float32Array(n), W = new Float32Array(n),
      YL = new Float32Array(n), YR = new Float32Array(n), DAK = new Float32Array(n);
  for (var i = 0; i < n; i++) { X[i] = L[i][0]; Z[i] = L[i][1]; Y[i] = L[i][2]; W[i] = L[i][3]; YL[i] = L[i][4]; YR[i] = L[i][5]; DAK[i] = L[i][6] === undefined ? 999 : L[i][6]; }
  var TX = new Float32Array(n), TZ = new Float32Array(n), NX = new Float32Array(n), NZ = new Float32Array(n),
      LEN = new Float32Array(n), S = new Float64Array(n + 1), K = new Float32Array(n);
  for (i = 0; i < n; i++) {
    var j = (i + 1) % n, dx = X[j] - X[i], dz = Z[j] - Z[i], l = Math.hypot(dx, dz) || 0.01;
    LEN[i] = l; TX[i] = dx / l; TZ[i] = dz / l; NX[i] = -TZ[i]; NZ[i] = TX[i];
    S[i + 1] = S[i] + l;
  }
  for (i = 0; i < n; i++) {   // kromming (gladgestreken)
    var a = (i - 8 + n) % n, b = (i + 8) % n;
    var h1 = Math.atan2(TX[a], TZ[a]), h2 = Math.atan2(TX[b], TZ[b]);
    K[i] = hoekVerschil(h2, h1) / Math.max(1, (S[i] - S[a] + (i < 8 ? S[n] : 0)) + (S[b] - S[i] + (b < i ? S[n] : 0)));
  }
  return { n: n, X: X, Z: Z, Y: Y, W: W, YL: YL, YR: YR, DAK: DAK, TX: TX, TZ: TZ, NX: NX, NZ: NZ, LEN: LEN, S: S, totaal: S[n], K: K };
}

function snelheidsProfiel(lijn, vmax, alat, rem) {
  var n = lijn.n, v = new Float32Array(n);
  for (var i = 0; i < n; i++) {
    var k = 0; for (var j = -3; j <= 3; j++) k = Math.max(k, Math.abs(lijn.K[(i + j + n) % n]));
    v[i] = Math.min(vmax, Math.sqrt(alat / Math.max(k, 1e-4)));
  }
  for (var r = 0; r < 2; r++) for (i = n - 1; i >= 0; i--) {
    var nx = (i + 1) % n; var vv = Math.sqrt(v[nx] * v[nx] + 2 * rem * lijn.LEN[i]);
    if (vv < v[i]) v[i] = vv;
  }
  return v;
}

function verschuifLijn(lijn, k0) {      // laat index k0 de nieuwe index 0 zijn
  if (!k0) return;
  ['X', 'Z', 'Y', 'W', 'YL', 'YR'].forEach(function (a) {
    var o = lijn[a], m = new Float32Array(o.length);
    for (var i = 0; i < o.length; i++) m[i] = o[(i + k0) % o.length];
    lijn[a] = m;
  });
}

var SPIEGEL = Q.has('spiegel'), OMDRAAI = Q.has('omdraai');
function baanLijnData(nr) {
  var d = BANEN[nr], lijn = d.lijn.map(function (p) { return p.slice(); });
  var sp = BAAN_INFO[nr].spiegel !== undefined ? BAAN_INFO[nr].spiegel : false; if (SPIEGEL) sp = !sp;
  var om = BAAN_INFO[nr].omdraai || false; if (OMDRAAI) om = !om;
  if (sp) lijn.forEach(function (p) { p[1] = -p[1]; var t = p[4]; p[4] = p[5]; p[5] = t; });
  if (om) { lijn.reverse(); lijn.forEach(function (p) { var t = p[4]; p[4] = p[5]; p[5] = t; }); }
  return { lijn: lijn, sp: sp };
}
function bouwBaan(nr) {
  var info = BAAN_INFO[nr], d = BANEN[nr], ld = baanLijnData(nr);
  if (baanGroep) { scene.remove(baanGroep); baanGroep.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== wegMateriaal) o.material.dispose(); }); }
  baanGroep = new THREE.Group(); scene.add(baanGroep);

  // middenlijn (mogelijk startpunt verschuiven)
  var L = bouwLijn(ld);
  var k0 = 0;
  if (info.start) {
    var best = 1e18;
    for (var i = 0; i < L.n; i++) {
      if (info.start.length > 2 && L.TX[i] * info.start[2] + L.TZ[i] * info.start[3] < 0.5) continue;
      var dd = Math.pow(L.X[i] - info.start[0], 2) + Math.pow(L.Z[i] - info.start[1], 2); if (dd < best) { best = dd; k0 = i; } }
  }
  var ruw = ld.lijn.slice(k0).concat(ld.lijn.slice(0, k0));
  L = bouwLijn({ lijn: ruw });

  // ruimtelijk raster voor 'dichtstbijzijnd punt op de middenlijn'
  var CEL = 25, raster = new Map();
  for (i = 0; i < L.n; i++) {
    var key = Math.floor(L.X[i] / CEL) + ',' + Math.floor(L.Z[i] / CEL);
    var arr = raster.get(key); if (!arr) raster.set(key, arr = []); arr.push(i);
  }
  function dichtbij(x, y, z) {
    var cx = Math.floor(x / CEL), cz = Math.floor(z / CEL), best = -1, bd = 1e18;
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
      var arr = raster.get((cx + a) + ',' + (cz + b)); if (!arr) continue;
      for (var k = 0; k < arr.length; k++) {
        var j = arr[k], dx = x - L.X[j], dz = z - L.Z[j], dy = y - L.Y[j];
        var dd = dx * dx + dz * dz + (Math.abs(dy) > 6 ? 1e6 : 0);
        if (dd < bd) { bd = dd; best = j; }
      }
    }
    return best;
  }

  // geometrie
  var V = new Int16Array(b64(d.v.slice ? d.v : d.v)), Qd = new Uint16Array(b64(d.q)), T = new Uint16Array(b64(d.t));
  var nq = T.length;
  var wegPos = [], wegUV = [], wegKl = [], restPos = [], restKl = [];
  var col = new THREE.Color(), pa = new THREE.Vector3(), pb = new THREE.Vector3(), pc = new THREE.Vector3(), nrm = new THREE.Vector3();
  var zs = ld.sp ? -1 : 1, minY = 1e9;
  for (var vi = 1; vi < V.length; vi += 3) minY = Math.min(minY, V[vi] / 20);
  function vtx(k, out) { out.set(V[k * 3] / 20, V[k * 3 + 1] / 20, zs * V[k * 3 + 2] / 20); return out; }
  function hashKleur(lijst, t) { return lijst[(t * 2654435761 >>> 0) % lijst.length]; }
  for (var q = 0; q < nq; q++) {
    var ids = [Qd[q * 4], Qd[q * 4 + 1], Qd[q * 4 + 2], Qd[q * 4 + 3]], tex = T[q];
    var isWeg = tex >= 16 && tex <= 23;
    vtx(ids[0], pa); vtx(ids[1], pb); vtx(ids[2], pc);
    nrm.subVectors(pb, pa).cross(pc.clone().sub(pa)); if (nrm.lengthSq() < 1e-6) { vtx(ids[3], pc); nrm.subVectors(pb, pa).cross(pc.clone().sub(pa)); }
    nrm.normalize();
    var ny = Math.abs(nrm.y);
    var tris = [[0, 1, 2], [0, 2, 3]];
    if (!isWeg && ny > 0.85) {
      var mx = (pa.x + pb.x + pc.x) / 3, my = (pa.y + pb.y + pc.y) / 3, mz = (pa.z + pb.z + pc.z) / 3;
      var jj = dichtbij(mx, my, mz);
      if (jj >= 0) {
        var lt = (mx - L.X[jj]) * L.NX[jj] + (mz - L.Z[jj]) * L.NZ[jj];
        if (Math.abs(lt) < L.W[jj] / 2 - 0.3 && Math.abs(my - (L.YL[jj] + L.YR[jj]) / 2) < 2) isWeg = true;
      }
    }
    if (isWeg) {
      for (var tt = 0; tt < 2; tt++) for (var c = 0; c < 3; c++) {
        var k = ids[tris[tt][c]]; vtx(k, pa);
        var j = dichtbij(pa.x, pa.y, pa.z), u = 0.5, vv = 0;
        if (j >= 0) {
          var lat = (pa.x - L.X[j]) * L.NX[j] + (pa.z - L.Z[j]) * L.NZ[j];
          var lon = (pa.x - L.X[j]) * L.TX[j] + (pa.z - L.Z[j]) * L.TZ[j];
          var hw = L.W[j] / 2;
          if (Math.abs(lat) < hw + 2.5) u = klem((lat + hw) / (2 * hw), 0, 1);
          vv = (L.S[j] + lon) / 12;
        }
        wegPos.push(pa.x, pa.y, pa.z); wegUV.push(u, vv);
      }
    } else {
      var basis;
      if (nrm.y > 0.55 || (ny > 0.55 && pa.y < -1e9)) basis = hashKleur(info.grond, tex);
      else if (ny > 0.55) basis = info.plafond;
      else basis = hashKleur(info.muur, tex);
      col.setHex(basis);
      var schaduw = 0.92 + ((tex * 97) % 17) / 100;
      col.multiplyScalar(schaduw);
      for (tt = 0; tt < 2; tt++) for (c = 0; c < 3; c++) {
        vtx(ids[tris[tt][c]], pa); restPos.push(pa.x, pa.y, pa.z); restKl.push(col.r, col.g, col.b);
      }
    }
  }
  // The mesh contains below-ground scenery down at -318 m. The harbor
  // surface belongs below the lowest driveable edge, not at that hidden depth.
  var waterGrens = nr === 2 ? Math.min(L.YL.reduce(function(a,b){return Math.min(a,b);},Infinity),
    L.YR.reduce(function(a,b){return Math.min(a,b);},Infinity)) - 2 : minY - info.vlakDiep;
  function geo(pos, extra, naam, n) { var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute(naam, new THREE.Float32BufferAttribute(extra, n)); g.computeVertexNormals(); return g; }
  var restMesh = new THREE.Mesh(geo(restPos, restKl, 'color', 3),
    new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, flatShading: true }));
  baanGroep.add(restMesh);
  wegMateriaal.onBeforeCompile=THREE.Material.prototype.onBeforeCompile;
  wegMateriaal.customProgramCacheKey=THREE.Material.prototype.customProgramCacheKey;
  wegMateriaal.needsUpdate=true;
  if(nr===1){CanyonScene.stone(THREE,restMesh);if(!SPIEGEL&&!OMDRAAI){CanyonScene.scenery(THREE,L,baanGroep);CanyonScene.shadeRoad(THREE,L,wegMateriaal);}}
  else if(!SPIEGEL&&!OMDRAAI&&window.DaytonaExtraScenery) DaytonaExtraScenery.add(THREE,L,baanGroep,nr,{waterY:waterGrens});
  var wegMesh = new THREE.Mesh(geo(wegPos, wegUV, 'uv', 2), wegMateriaal);
  wegMesh.renderOrder = 1;
  baanGroep.add(wegMesh);

  // start/finish-streep
  var fGeo = new THREE.PlaneGeometry(1, 1), fTex = maakFinishTextuur();
  var fw = L.W[0];
  fTex.repeat.set(fw / 8, 0.75);
  var fin = new THREE.Mesh(fGeo, new THREE.MeshBasicMaterial({ map: fTex, polygonOffset: true, polygonOffsetFactor: -4 }));
  fin.scale.set(fw, 3, 1);
  fin.rotation.x = -Math.PI / 2;
  fin.position.set(L.X[0], (L.YL[0] + L.YR[0]) / 2 + 0.06, L.Z[0]);
  fin.rotation.z = Math.atan2(L.TX[0], L.TZ[0]);
  fin.rotation.order = 'YXZ'; fin.rotation.y = Math.atan2(L.TX[0], L.TZ[0]); fin.rotation.z = 0;
  baanGroep.add(fin);
  // poort boven de start
  var poortMat = new THREE.MeshLambertMaterial({ color: 0xd8231f }), wit = new THREE.MeshLambertMaterial({ color: 0xf5f5f5 });
  var poort = new THREE.Group();
  [-1, 1].forEach(function (s) { var p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 9, 0.8), wit); p.position.set(s * (fw / 2 + 0.6), 4.5, 0); poort.add(p); });
  var balk = new THREE.Mesh(new THREE.BoxGeometry(fw + 2.2, 1.8, 0.7), poortMat); balk.position.y = 9; poort.add(balk);
  if (finishArt) finishArt.gantry(THREE, nr, poort, fw);
  poort.position.set(L.X[0], (L.YL[0] + L.YR[0]) / 2, L.Z[0]); poort.rotation.y = Math.atan2(L.TX[0], L.TZ[0]);
  baanGroep.add(poort);
  if (window.DaytonaArcadeBorden && !SPIEGEL && !OMDRAAI) window.DaytonaArcadeBorden.add(THREE, L, baanGroep, nr);

  // grondvlak tot aan de horizon (gras, wolkenzee of zee)
  var grond = new THREE.Mesh(new THREE.PlaneGeometry(12000, 12000), new THREE.MeshLambertMaterial({ color: info.vlak }));
  grond.rotation.x = -Math.PI / 2; grond.position.y = waterGrens; baanGroep.add(grond);
  var waterTijd = finishArt ? finishArt.terrain(THREE, grond, nr) : null;
  // lucht
  var luchtGeo = new THREE.SphereGeometry(3000, 24, 12);
  var lc = [], boven = new THREE.Color(info.lucht[0]), onder = new THREE.Color(info.lucht[1]), tmp = new THREE.Color();
  var lp = luchtGeo.attributes.position;
  for (i = 0; i < lp.count; i++) { var hy = klem(lp.getY(i) / 3000, -0.2, 1); tmp.copy(onder).lerp(boven, Math.pow(Math.max(0, hy), 0.55)); lc.push(tmp.r, tmp.g, tmp.b); }
  luchtGeo.setAttribute('color', new THREE.Float32BufferAttribute(lc, 3));
  var lucht = new THREE.Mesh(luchtGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  lucht.renderOrder = -1; baanGroep.add(lucht);
  if (finishArt) finishArt.skylineClouds(THREE, baanGroep, nr);
  scene.fog = new THREE.Fog(info.mist, 350, 2200);
  renderer.setClearColor(info.mist);
  zon.position.set(info.zon[0] * 100, info.zon[1] * 100, info.zon[2] * 100);

  var vmaxAI = 84;
  baan = { nr: nr, info: info, lijn: L, dichtbij: dichtbij, profiel: snelheidsProfiel(L, vmaxAI, 31, 14), lucht: lucht, waterTijd: waterTijd };
  // verwachte rondetijd (voor de tijdslimiet)
  var t = 0; for (i = 0; i < L.n; i++) t += L.LEN[i] / baan.profiel[i];
  baan.rondeTijd = t;
  maakMinikaart();
}
var wegMateriaal = new THREE.MeshLambertMaterial({ map: wegTextuur, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });

// ---------- auto-model ----------
var wielGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.3, 14); wielGeo.rotateZ(Math.PI / 2);
var wielMat = new THREE.MeshLambertMaterial({ color: 0x1a1a1a });
var glasMat = new THREE.MeshLambertMaterial({ color: 0x1d2836 });
var schaduwMat = finishArt ? finishArt.contactMaterial(THREE) : new THREE.MeshBasicMaterial({ color:0x000000, transparent:true, opacity:.28, depthWrite:false });
var remLampen = finishArt ? finishArt.brakes(THREE) : null;
function profielGeo(pts, breedte) {
  var sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
  var g = new THREE.ExtrudeGeometry(sh, { depth: breedte, bevelEnabled: false });
  g.translate(0, 0, -breedte / 2); g.rotateY(-Math.PI / 2);   // profiel ligt nu in het z-y-vlak, rijrichting +z
  return g;
}
var bodyGeo = profielGeo([[-2.45, 0.22], [2.4, 0.22], [2.5, 0.48], [2.3, 0.72], [0.95, 0.82], [-1.75, 0.9], [-2.5, 0.92], [-2.5, 0.22]], 1.92);
var cabGeo = profielGeo([[0.95, 0.8], [0.25, 1.3], [-1.05, 1.32], [-1.75, 0.9]], 1.62);
var dakGeo = new THREE.BoxGeometry(1.5, 0.06, 1.2);
function nummerTextuur(nr, kleur, kleur2) {
  var c = document.createElement('canvas'); c.width = 128; c.height = 128; var g = c.getContext('2d');
  g.fillStyle = '#' + new THREE.Color(kleur).getHexString(); g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.fill();
  g.fillStyle = '#' + new THREE.Color(kleur2).getHexString() === '#ffffff' ? '#111' : '#' + new THREE.Color(kleur2).getHexString();
  g.fillStyle = '#111'; g.font = 'italic 900 70px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(nr), 64, 68);
  var t = new THREE.CanvasTexture(c); return t;
}
function maakAuto(kleur, kleur2, nr) {
  var g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  var mat = new THREE.MeshLambertMaterial({ color: kleur }), mat2 = new THREE.MeshLambertMaterial({ color: kleur2 });
  var b = new THREE.Mesh(bodyGeo, mat); body.add(b);
  var c = new THREE.Mesh(cabGeo, glasMat); body.add(c);
  var streep = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.16, 4.6), mat2); streep.position.set(0, 0.5, 0); body.add(streep);
  var dak = new THREE.Mesh(dakGeo, new THREE.MeshLambertMaterial({ map: nummerTextuur(nr, kleur, kleur2) })); dak.position.set(0, 1.33, -0.4); body.add(dak);
  var spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.35), mat2); spoiler.position.set(0, 1.02, -2.35); spoiler.rotation.x = -0.35; body.add(spoiler);
  [[-0.86, 1.5], [0.86, 1.5], [-0.86, -1.55], [0.86, -1.55]].forEach(function (p) {
    var w = new THREE.Mesh(wielGeo, wielMat); w.position.set(p[0], 0.36, p[1]); body.add(w);
  });
  var lamp = new THREE.MeshBasicMaterial({ color: 0xff2a2a });
  [-0.65, 0.65].forEach(function (x) { var l = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.05), lamp); l.position.set(x, 0.75, -2.52); body.add(l); });
  var sch = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 5.35), schaduwMat); sch.rotation.x = -Math.PI / 2; sch.position.y = 0.04; g.add(sch);
  g.userData.body = body; CanyonArt.detailCar(THREE,g,kleur,kleur2,nr);
  if (remLampen) {
    var remlicht = new THREE.Mesh(remLampen.geometry, remLampen.material);
    remlicht.visible = false; body.add(remlicht); g.userData.remlicht = remlicht;
  }
  return g;
}

// ---------- vonken ----------
var vonkGeo = new THREE.BufferGeometry(), VONK = 120;
var vonkPos = new Float32Array(VONK * 3), vonkVel = new Float32Array(VONK * 3), vonkLeef = new Float32Array(VONK);
vonkGeo.setAttribute('position', new THREE.BufferAttribute(vonkPos, 3));
var vonken = new THREE.Points(vonkGeo, new THREE.PointsMaterial({ color: 0xffd34d, size: 0.12 }));
vonken.frustumCulled = false; scene.add(vonken);
var vonkI = 0;
var vonkKlaar = 0;
function vonk(x, y, z, vx, vz) {
  if (spel.klok < vonkKlaar) return; vonkKlaar = spel.klok + 0.04;
  for (var k = 0; k < 5; k++) {
    var i = vonkI = (vonkI + 1) % VONK;
    vonkPos[i * 3] = x; vonkPos[i * 3 + 1] = y; vonkPos[i * 3 + 2] = z;
    vonkVel[i * 3] = vx * 0.3 + (Math.random() - 0.5) * 8; vonkVel[i * 3 + 1] = 2 + Math.random() * 5; vonkVel[i * 3 + 2] = vz * 0.3 + (Math.random() - 0.5) * 8;
    vonkLeef[i] = 0.4 + Math.random() * 0.3;
  }
}
function updateVonken(dt) {
  for (var i = 0; i < VONK; i++) {
    if (vonkLeef[i] <= 0) { vonkPos[i * 3 + 1] = -9999; continue; }
    vonkLeef[i] -= dt; vonkVel[i * 3 + 1] -= 20 * dt;
    vonkPos[i * 3] += vonkVel[i * 3] * dt; vonkPos[i * 3 + 1] += vonkVel[i * 3 + 1] * dt; vonkPos[i * 3 + 2] += vonkVel[i * 3 + 2] * dt;
  }
  vonkGeo.attributes.position.needsUpdate = true;
}

// ---------- geluid ----------
var audio = null;
function startGeluid() {
  if (audio || !instel.geluid) return;
  try {
    var AC = window.AudioContext || window.webkitAudioContext; var ctx = new AC();
    var master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    var motorGain = ctx.createGain(); motorGain.gain.value = 0; motorGain.connect(master);
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(motorGain);
    var o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.connect(lp); o1.start();
    var o2 = ctx.createOscillator(); o2.type = 'square'; var g2 = ctx.createGain(); g2.gain.value = 0.35; o2.connect(g2); g2.connect(lp); o2.start();
    // ruis voor piepende banden en wind
    var buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), dd = buf.getChannelData(0);
    for (var i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1;
    var ruis = ctx.createBufferSource(); ruis.buffer = buf; ruis.loop = true;
    var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 6;
    var piepGain = ctx.createGain(); piepGain.gain.value = 0; ruis.connect(bp); bp.connect(piepGain); piepGain.connect(master);
    var wind = ctx.createBiquadFilter(); wind.type = 'lowpass'; wind.frequency.value = 500; var windGain = ctx.createGain(); windGain.gain.value = 0;
    ruis.connect(wind); wind.connect(windGain); windGain.connect(master); ruis.start();
    audio = { ctx: ctx, master: master, motorGain: motorGain, o1: o1, o2: o2, lp: lp, piepGain: piepGain, windGain: windGain, buf: buf };
  } catch (e) { audio = null; }
}
function stopGeluid() { if (audio) { try { audio.ctx.close(); } catch (e) {} audio = null; } }
function piep(f, duur, vol, type) {
  if (!audio) return; var c = audio.ctx, o = c.createOscillator(), g = c.createGain();
  o.type = type || 'square'; o.frequency.value = f; g.gain.setValueAtTime(vol || 0.25, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duur);
  o.connect(g); g.connect(audio.master); o.start(); o.stop(c.currentTime + duur + 0.02);
}
function bonk(kracht) {
  if (!audio) return; var c = audio.ctx, s = c.createBufferSource(); s.buffer = audio.buf;
  var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380; var g = c.createGain();
  g.gain.setValueAtTime(Math.min(0.9, 0.2 + kracht * 0.03), c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.35);
  s.connect(f); f.connect(g); g.connect(audio.master); s.start(); s.stop(c.currentTime + 0.4);
}
function updateGeluid(toeren, gas, slip, v) {
  if (!audio) return; var t = audio.ctx.currentTime;
  var f = 48 + toeren * 150;
  audio.o1.frequency.setTargetAtTime(f, t, 0.03); audio.o2.frequency.setTargetAtTime(f * 0.5, t, 0.03);
  audio.lp.frequency.setTargetAtTime(500 + gas * 1400 + toeren * 600, t, 0.05);
  audio.motorGain.gain.setTargetAtTime(spel.toestand === 'race' || spel.toestand === 'aftellen' ? 0.16 + gas * 0.1 : 0.05, t, 0.08);
  audio.piepGain.gain.setTargetAtTime(slip > 0.06 && v > 12 ? Math.min(0.18, (slip - 0.06) * 0.8) : 0, t, 0.05);
  audio.windGain.gain.setTargetAtTime(Math.min(0.12, v / 900), t, 0.2);
}

// ---------- invoer ----------
var toets = {};
window.addEventListener('keydown', function (e) {
  if (e.repeat) { if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].indexOf(e.key) >= 0) e.preventDefault(); return; }
  toets[e.code] = true;
  if (spel.toestand === 'race' || spel.toestand === 'aftellen') {
    if (e.code === 'KeyA') schakel(-1);
    if (e.code === 'KeyS') schakel(1);
    if (e.code === 'KeyC' || e.code === 'KeyV') zetCamera((spel.camera + 1) % 4);
    if (/^Digit[1-4]$/.test(e.code)) zetCamera(+e.code.slice(5) - 1);
    if (e.code === 'KeyP' || e.code === 'Escape') pauze();
  } else if (spel.toestand === 'pauze' && (e.code === 'KeyP' || e.code === 'Escape')) pauze();
  if (e.code === 'KeyM') { instel.geluid = !instel.geluid; bewaarInstel(); if (instel.geluid) startGeluid(); else stopGeluid(); toonMelding(instel.geluid ? 'GELUID AAN' : 'GELUID UIT', 1); }
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].indexOf(e.code) >= 0 && spel.toestand !== 'menu') e.preventDefault();
});
window.addEventListener('keyup', function (e) { toets[e.code] = false; });
window.addEventListener('blur', function () { toets = {}; if (spel.toestand === 'race') pauze(); });
document.addEventListener('visibilitychange', function () { if (document.hidden && spel.toestand === 'race') pauze(); });
var touch = RaceTouch.mount({ring:$('racestuur'),canvas:renderer.domElement,pedals:document.querySelectorAll('[data-aanraak]'),
  reading:function(){return instel;},enabled:function(){return !!spel && spel.toestand==='race';}});
var padVorig = {};
function leesInvoer() {
  var stuur = 0, gas = 0, rem = 0;
  if (toets.ArrowLeft || toets.KeyJ) stuur -= 1;
  if (toets.ArrowRight || toets.KeyL) stuur += 1;
  if (toets.ArrowUp || toets.KeyX || toets.KeyK) gas = 1;
  if (toets.ArrowDown || toets.KeyZ || toets.Space) rem = 1;
  var aanr=touch.read();
  if(aanr.stuur!==null && !stuur)stuur=aanr.stuur;gas=Math.max(gas,aanr.gas);rem=Math.max(rem,aanr.rem);
  var pads = navigator.getGamepads ? navigator.getGamepads() : [];
  for (var i = 0; i < pads.length; i++) {
    var p = pads[i]; if (!p) continue;
    var ax = p.axes[0] || 0; if (Math.abs(ax) > 0.12) stuur += ax;
    if (p.buttons[14] && p.buttons[14].pressed) stuur -= 1; if (p.buttons[15] && p.buttons[15].pressed) stuur += 1;
    var rt = p.buttons[7] ? p.buttons[7].value : 0, lt = p.buttons[6] ? p.buttons[6].value : 0;
    gas = Math.max(gas, rt, p.buttons[0] && p.buttons[0].pressed ? 1 : 0);
    rem = Math.max(rem, lt, p.buttons[1] && p.buttons[1].pressed ? 1 : 0);
    var nu = { lb: p.buttons[4] && p.buttons[4].pressed, rb: p.buttons[5] && p.buttons[5].pressed, y: p.buttons[3] && p.buttons[3].pressed, st: p.buttons[9] && p.buttons[9].pressed };
    if (nu.lb && !padVorig.lb) schakel(-1); if (nu.rb && !padVorig.rb) schakel(1);
    if (nu.y && !padVorig.y && spel.toestand === 'race') zetCamera((spel.camera + 1) % 4);
    if (nu.st && !padVorig.st && (spel.toestand === 'race' || spel.toestand === 'pauze')) pauze();
    padVorig = nu;
  }
  if(rem>.05)gas=0;else if(instel.autogas && spel.toestand==='race')gas=1;
  // Scherm-rechts is negatieve gier: de volgcamera kijkt mee langs +Z.
  return { stuur: klem(-stuur, -1, 1), gas: gas, rem: rem };
}

// ---------- spelstaat ----------
var spel = { toestand: 'menu', camera: instel.camera || 1, tijd: 0, klok: 0 };
var speler = null, ais = [], autos = [];
var GEARS_AUTO = [0.36, 0.56, 0.78, 1.0], GEAR_KRACHT = [2.35, 1.65, 1.2, 0.9];

function nieuweAutoToestand(nr) {
  return { s: 0, ronde: 0, idx: 0, lat: 0, x: 0, y: 0, z: 0, kop: 0, rich: 0, v: 0, versn: 1, toeren: 0, stuur: 0,
           slip: 0, klap: 0, draai: 0, pitch: 0, roll: 0, finish: -1, nr: nr, cp: 0, verkeerd: 0, rondeStart: 0, besteRonde: Infinity, rondeTijden: [] };
}

function plaatsOpLijn(a, s, lat) {
  var L = baan.lijn; s = ((s % L.totaal) + L.totaal) % L.totaal;
  var i = zoekIndex(s), f = (s - L.S[i]) / L.LEN[i], j = (i + 1) % L.n;
  var x = L.X[i] + (L.X[j] - L.X[i]) * f, z = L.Z[i] + (L.Z[j] - L.Z[i]) * f;
  a.x = x + L.NX[i] * lat; a.z = z + L.NZ[i] * lat; a.idx = i; a.lat = lat;
  a.kop = a.rich = Math.atan2(L.TX[i], L.TZ[i]);
}
function zoekIndex(s) {
  var S = baan.lijn.S, lo = 0, hi = baan.lijn.n - 1;
  while (lo < hi) { var m = (lo + hi + 1) >> 1; if (S[m] <= s) lo = m; else hi = m - 1; }
  return lo;
}
// projectie van (x,z) op de lijn, zoekend rond index a.idx
function projecteer(a) {
  var L = baan.lijn, n = L.n, best = a.idx, bd = 1e18;
  for (var k = -25; k <= 25; k++) {
    var i = (a.idx + k + n) % n, dx = a.x - L.X[i], dz = a.z - L.Z[i], d = dx * dx + dz * dz;
    if (d < bd) { bd = d; best = i; }
  }
  var i0 = best, lon = (a.x - L.X[i0]) * L.TX[i0] + (a.z - L.Z[i0]) * L.TZ[i0];
  if (lon < 0) { i0 = (i0 - 1 + n) % n; lon = (a.x - L.X[i0]) * L.TX[i0] + (a.z - L.Z[i0]) * L.TZ[i0]; }
  var f = klem(lon / L.LEN[i0], 0, 1);
  a.idx = i0; a.f = f;
  a.lat = (a.x - L.X[i0]) * L.NX[i0] + (a.z - L.Z[i0]) * L.NZ[i0];
  return i0;
}
function hoogte(i, f, lat) {
  var L = baan.lijn, j = (i + 1) % L.n;
  var w = L.W[i] + (L.W[j] - L.W[i]) * f, u = klem(lat / w + 0.5, -0.2, 1.2);
  var yl = L.YL[i] + (L.YL[j] - L.YL[i]) * f, yr = L.YR[i] + (L.YR[j] - L.YR[i]) * f;
  return yl + (yr - yl) * u;
}

function startRace(nr) { touch.clear(); rijEffecten.clear();
  bouwBaan(nr);
  autos.forEach(function (a) { scene.remove(a.mesh); });
  ais = []; autos = [];
  var info = baan.info, L = baan.lijn, n = info.auto;
  spel.ronden = instel.ronden === 'kort' ? info.kort : info.ronden;
  // startgrid: twee rijen, speler achteraan
  var totaal = n + 1;
  for (var k = 0; k < totaal; k++) {
    var rij = Math.floor(k / 2), kant = k % 2 ? 1 : -1;
    var a = nieuweAutoToestand(k + 1);
    var s = -12 - rij * 9;
    var hw = L.W[zoekIndex(((s % L.totaal) + L.totaal) % L.totaal)] / 2;
    plaatsOpLijn(a, s, kant * Math.min(3.2, hw - 2.5));
    a.s = s; a.ronde = -1;
    var isSpeler = k === totaal - 1;
    var kl = isSpeler ? SPELER_KLEUR : AUTO_KLEUREN[k % AUTO_KLEUREN.length];
    a.mesh = maakAuto(kl[0], kl[1], isSpeler ? 41 : (k * 7 % 89) + 2);
    scene.add(a.mesh);
    if (isSpeler) { speler = a; a.speler = true; a.versn = 1; }
    else { a.skill = 0.925 + 0.07 * (1 - k / totaal) + Math.random() * 0.02; a.baan = a.lat; a.doelLat = a.lat; ais.push(a); }
    autos.push(a);
  }
  speler.handbak = instel.bak === 'hand';
  spel.vmax = speler.handbak ? 90.3 : 87.5;
  spel.klok = 0; spel.tijdOver = instel.tijd ? Math.round(baan.rondeTijd * 1.45 + 8) : Infinity;
  spel.toestand = 'aftellen'; spel.aftel = 4.2; spel.uitslag = null; spel.besteRonde = Infinity;
  spel.cps = L.totaal > 2500 ? [0.5] : [];
  zetCamera(spel.camera);
  autos.forEach(function (a) { projecteer(a); werkMeshBij(a, 0); });
  camInit = true;
  $('hud').hidden = false; $('menu').hidden = true; $('uitslag').hidden = true; $('pauze').hidden = true;
  toonAanraak();
  $('h-ronde').textContent = '1/' + spel.ronden;
  startGeluid();
  toonMelding('GENTLEMEN, START YOUR ENGINES!', 2.6);
}

function schakel(r) {
  if (!speler || !speler.handbak) return;
  speler.versn = klem(speler.versn + r, 1, 4);
}

function stapSpeler(a, dt, inv) {
  var L = baan.lijn;
  var mag = spel.toestand === 'race';
  var gas = mag ? inv.gas : 0, rem = mag ? inv.rem : 0;
  if (spel.toestand === 'klaar') { gas = 0; rem = 0.4; }
  // automaat
  var gtop = GEARS_AUTO.map(function (g) { return g * spel.vmax; });
  if (!a.handbak) {
    var g = a.versn;
    if (g < 4 && a.v > gtop[g - 1] * 0.97) g++;
    else if (g > 1 && a.v < gtop[g - 2] * 0.82) g--;
    a.versn = g;
  }
  a.toeren = a.v / gtop[a.versn - 1];
  var curve = a.toeren < 0.25 ? 0.55 + a.toeren * 1.8 : a.toeren < 0.95 ? 1.0 : a.toeren < 1.03 ? 1.0 - (a.toeren - 0.95) * 10 : 0;
  if (spel.toestand === 'aftellen') a.toeren = 0.35 + (inv.gas ? 0.5 + Math.random() * 0.1 : 0);
  var A0 = 7.0, kr = GEAR_KRACHT[a.versn - 1];
  var cd = A0 * GEAR_KRACHT[3] * 0.92 / (spel.vmax * spel.vmax);
  var acc = gas * A0 * kr * curve - cd * a.v * a.v - 0.25 - rem * 26;
  if (a.v + acc * dt < 0) acc = -a.v / dt;
  a.v += acc * dt;
  // sturen
  var doelStuur = mag || spel.toestand === 'klaar' ? inv.stuur : 0;
  a.stuur += (doelStuur - a.stuur) * Math.min(1, dt * 7);
  var maxGier = Math.min(1.9, 34 / Math.max(a.v, 9));
  var gier = a.stuur * maxGier * klem(a.v / 6, 0, 1);
  a.kop += gier * dt;
  // grip: bij hard remmen of loslaten in een bocht schuift de auto (powerslide)
  var grip = 9;
  if (rem > 0.5 && Math.abs(a.stuur) > 0.4 && a.v > 30) grip = 2.2;
  else if (gas < 0.5 && Math.abs(a.stuur) > 0.6 && a.v > 45) grip = 4.5;
  var vh = hoekVerschil(a.kop, a.rich);
  a.rich += vh * Math.min(1, grip * dt);
  a.slip = Math.abs(hoekVerschil(a.kop, a.rich));
  if (a.slip > 0.05) a.v -= a.slip * 4 * dt * (a.v / 40);
  // spin na een klap
  if (a.draai) { a.kop += a.draai * dt; a.draai *= Math.pow(0.12, dt); if (Math.abs(a.draai) < 0.2) a.draai = 0; }
  var vx = Math.sin(a.rich) * a.v, vz = Math.cos(a.rich) * a.v;
  a.x += vx * dt; a.z += vz * dt;
  muurBotsing(a, dt);
}

function muurBotsing(a, dt) {
  var L = baan.lijn, i = projecteer(a), j = (i + 1) % L.n;
  var w = L.W[i] + (L.W[j] - L.W[i]) * a.f, hw = w / 2 - 1.05;
  var nx = L.NX[i], nz = L.NZ[i];
  if (Math.abs(a.lat) > hw) {
    var kant = a.lat > 0 ? 1 : -1, diep = Math.abs(a.lat) - hw;
    a.x -= nx * kant * diep; a.z -= nz * kant * diep; a.lat = kant * hw;
    var vx = Math.sin(a.rich) * a.v, vz = Math.cos(a.rich) * a.v;
    var vn = (vx * nx + vz * nz) * kant;
    if (vn > 0) {
      vx -= nx * kant * vn * 1.45; vz -= nz * kant * vn * 1.45;
      var nieuw = Math.hypot(vx, vz);
      a.v = Math.max(0, nieuw - vn * 0.35);
      a.rich = Math.atan2(vx, vz);
      a.kop += hoekVerschil(a.rich, a.kop) * 0.5;
      if (vn > 4 && a.speler) {
        bonk(vn); spel.schok = Math.min(0.6, vn / 40);
        if (vn > 22) a.draai = (Math.random() < 0.5 ? -1 : 1) * vn * 0.25;
      }
      if (a.speler && a.v > 8) vonk(a.x + nx * kant, a.y + 0.4, a.z + nz * kant, vx, vz);
    } else if (a.speler && a.v > 20 && Math.random() < 0.3) vonk(a.x + nx * kant, a.y + 0.4, a.z + nz * kant, vx, vz);
  }
  a.y = hoogte(a.idx, a.f, a.lat);
  // voortgang
  var sNieuw = L.S[a.idx] + a.f * L.LEN[a.idx];
  var oud = a.sMod === undefined ? sNieuw : a.sMod;
  var d = sNieuw - oud; if (d < -L.totaal / 2) d += L.totaal; if (d > L.totaal / 2) d -= L.totaal;
  a.s += d; a.sMod = sNieuw;
}

function stapAI(a, dt) {
  var L = baan.lijn, prof = baan.profiel;
  var mag = spel.toestand === 'race' || spel.toestand === 'klaar';
  var i = a.idx;
  // vooruitkijken
  var vDoel = Infinity;
  for (var k = 0; k < 6; k++) vDoel = Math.min(vDoel, prof[(i + k * 3) % L.n]);
  vDoel *= a.skill;
  // elastiek: achterlopers iets sneller, koplopers iets langzamer
  var vs = (a.s - speler.s);
  if (spel.toestand === 'race') vDoel *= klem(1 - vs / 2500, 0.93, 1.06);
  if (a.finish >= 0) vDoel = Math.min(vDoel, 30);
  if (!mag) vDoel = 0;
  // ruimte voor ons?
  var hw = L.W[i] / 2 - 1.6;
  var voor = null, vd = 1e9;
  for (var m = 0; m < autos.length; m++) {
    var b = autos[m]; if (b === a) continue;
    var ds = b.s - a.s; if (ds < 0 || ds > 22) continue;
    if (Math.abs(b.lat - a.lat) < 2.4 && ds < vd) { vd = ds; voor = b; }
  }
  if (voor) {
    if (voor.v < vDoel) {
      // inhalen: kies de kant met de meeste ruimte
      var links = a.lat - 3.2, rechts = a.lat + 3.2;
      a.doelLat = (Math.abs(links) < hw && (Math.abs(rechts) >= hw || Math.random() < 0.5)) ? links : (Math.abs(rechts) < hw ? rechts : a.lat);
      if (vd < 9) vDoel = Math.min(vDoel, voor.v - 1);
    }
  } else if (Math.random() < dt * 0.15) a.doelLat = a.baan;
  // binnenbocht opzoeken in bochten
  var bocht = L.K[(i + 12) % L.n];
  var doel = klem(a.doelLat - klem(bocht * 160, -1, 1) * hw * 0.5, -hw, hw);
  var acc = a.v < vDoel ? 7.5 * (1 - a.v / 95) + 1.8 : -14;
  if (spel.toestand === 'aftellen') acc = 0;
  a.v = Math.max(0, a.v + acc * dt);
  if (a.v > vDoel && vDoel < a.v - 0.5) a.v = Math.max(vDoel, a.v - 13 * dt);
  a.lat += klem(doel - a.lat, -dt * 3.5, dt * 3.5);
  a.lat = klem(a.lat, -hw, hw);
  // positie langs de lijn
  a.s += a.v * dt;
  var sm = ((a.s % L.totaal) + L.totaal) % L.totaal;
  var ii = zoekIndex(sm), f = (sm - L.S[ii]) / L.LEN[ii], jj = (ii + 1) % L.n;
  a.idx = ii; a.f = f; a.sMod = sm;
  a.x = L.X[ii] + (L.X[jj] - L.X[ii]) * f + L.NX[ii] * a.lat;
  a.z = L.Z[ii] + (L.Z[jj] - L.Z[ii]) * f + L.NZ[ii] * a.lat;
  a.y = hoogte(ii, f, a.lat);
  var doelKop = Math.atan2(L.TX[ii] + (L.TX[jj] - L.TX[ii]) * f, L.TZ[ii] + (L.TZ[jj] - L.TZ[ii]) * f) + klem((doel - a.lat) * 0.05, -0.15, 0.15);
  a.kop += hoekVerschil(doelKop, a.kop) * Math.min(1, dt * 8); a.rich = a.kop;
}

function botsAutos() {
  var p = speler;
  for (var m = 0; m < ais.length; m++) {
    var a = ais[m];
    var dx = p.x - a.x, dz = p.z - a.z; if (dx * dx + dz * dz > 40 || Math.abs(p.y - a.y) > 3) continue;
    var c = Math.cos(a.kop), s = Math.sin(a.kop);
    var lx = dx * c - dz * s, lz = dx * s + dz * c;   // in het assenstelsel van de AI-auto
    var ox = 1.95 - Math.abs(lx), oz = 4.7 - Math.abs(lz);
    if (ox <= 0 || oz <= 0) continue;
    var pvx = Math.sin(p.rich) * p.v, pvz = Math.cos(p.rich) * p.v;
    if (ox < oz) {      // zij aan zij
      var kant = lx > 0 ? 1 : -1, px = c * kant, pz = -s * kant;
      p.x += px * ox * 0.7; p.z += pz * ox * 0.7;
      a.lat -= kant * ox * 0.3 * Math.sign(baan.lijn.NX[a.idx] * px + baan.lijn.NZ[a.idx] * pz || 1);
      p.kop += kant * 0.04; p.v *= 0.985;
      if (ox > 0.15) bonk(6);
    } else {            // kop-staart
      var achter = lz < 0;
      if (achter) { p.x += s * -oz * 0.9; p.z += c * -oz * 0.9; if (p.v > a.v) { var dv = p.v - a.v; p.v = a.v - 1; a.v += dv * 0.4; bonk(dv); spel.schok = Math.min(0.5, dv / 30); if (dv > 12) vonk(a.x, a.y + 0.5, a.z, pvx, pvz); } }
      else { p.x += s * oz * 0.9; p.z += c * oz * 0.9; if (a.v > p.v) { var dv2 = a.v - p.v; p.v += dv2 * 0.6; a.v -= dv2 * 0.5; bonk(dv2); } }
    }
  }
}

function werkMeshBij(a, dt) {
  var L = baan.lijn, i = a.idx, j = (i + 1) % L.n;
  // helling en kanteling
  var dy = (L.Y[j] - L.Y[i]) / L.LEN[i];
  var bank = (L.YR[i] - L.YL[i]) / L.W[i];
  var rel = hoekVerschil(a.kop, Math.atan2(L.TX[i], L.TZ[i]));
  var pitchDoel = -Math.atan(dy) * Math.cos(rel) + Math.atan(bank) * Math.sin(rel);
  var rollDoel = Math.atan(bank) * Math.cos(rel) + Math.atan(dy) * Math.sin(rel);
  if (dt) { a.pitch += (pitchDoel - a.pitch) * Math.min(1, dt * 8); a.roll += (rollDoel - a.roll) * Math.min(1, dt * 8); }
  else { a.pitch = pitchDoel; a.roll = rollDoel; }
  var m = a.mesh;
  m.position.set(a.x, a.y, a.z);
  if (m.userData.remlicht) {
    var remt = a.speler ? spel.toestand === 'race' && spel.inv && spel.inv.rem > .08 : dt > 0 && a.v < a.visualLastV - 9 * dt && a.v > 8;
    m.userData.remlicht.visible = !!remt;
    if (dt > 0 && spel.toestand !== 'pauze') a.visualLastV = a.v;
  }
  m.rotation.order = 'YXZ';
  m.rotation.set(a.pitch, a.kop, -a.roll + (a.speler ? -a.stuur * Math.min(1, a.v / 60) * 0.035 : 0));
}

// ---------- camera ----------
var camPos = new THREE.Vector3(), camKijk = new THREE.Vector3(), camInit = true;
var CAM = [
  { naam: 'V1', af: 0, hoog: 1.05, voor: 0.6, fov: 70 },
  { naam: 'V2', af: 7.5, hoog: 2.6, voor: 8, fov: 64 },
  { naam: 'V3', af: 12, hoog: 4.6, voor: 10, fov: 60 },
  { naam: 'V4', af: 22, hoog: 10, voor: 14, fov: 55 }
];
function zetCamera(k) { spel.camera = k; instel.camera = k; bewaarInstel(); camInit = true; $('h-cam').textContent = CAM[k].naam; if (speler) speler.mesh.visible = k !== 0; }
function updateCamera(dt) {
  var c = CAM[spel.camera], a = speler;
  if(spel.camera===1)c={af:6.5,hoog:2.24,voor:9.2,fov:59};
  var sx = Math.sin(a.kop), sz = Math.cos(a.kop);
  var doel = new THREE.Vector3(a.x - sx * c.af, a.y + c.hoog, a.z - sz * c.af);
  var kijk = new THREE.Vector3(a.x + sx * c.voor, a.y + (spel.camera === 0 ? 0.9 : 1.2), a.z + sz * c.voor);
  if (spel.camera === 0) { doel.set(a.x + sx * 0.3, a.y + c.hoog, a.z + sz * 0.3); kijk.set(a.x + sx * 20, a.y + 0.6 + Math.sin(a.pitch) * -20, a.z + sz * 20); }
  if (camInit || spel.camera === 0) { camPos.copy(doel); camKijk.copy(kijk); camInit = false; }
  else { var k = 1 - Math.pow(0.0005, dt); camPos.lerp(doel, k); camKijk.lerp(kijk, 1 - Math.pow(0.00002, dt)); }
  // onder bogen en tunneldaken blijven
  var dak = baan.lijn.DAK[a.idx];
  if(baan.nr===1&&!SPIEGEL&&!OMDRAAI&&a.sMod>=CanyonScene.ENTRY-4&&a.sMod<=CanyonScene.EXIT+7)dak=Math.min(dak,a.y+7.7);
  if (dak < 900 && spel.camera > 0) { var max = Math.max(a.y + 1.4, dak - 1.0); if (camPos.y > max) camPos.y = max; }
  camera.position.copy(camPos);
  if (spel.schok) { camera.position.x += (Math.random() - 0.5) * spel.schok; camera.position.y += (Math.random() - 0.5) * spel.schok; spel.schok = Math.max(0, spel.schok - dt * 1.5); }
  camera.lookAt(camKijk);
  if (spel.camera === 0) camera.rotateZ(a.roll * 0.35);
  if (camera.fov !== c.fov) { camera.fov = c.fov + Math.min(8, a.v / 12) * (spel.camera === 0 ? 1 : 0.5); camera.updateProjectionMatrix(); }
  else { camera.fov = c.fov + Math.min(8, a.v / 12) * 0.5; camera.updateProjectionMatrix(); }
  baan.lucht.position.copy(camera.position);
}

// ---------- minikaart ----------
var mk = $('minikaart'), mkCtx = mk.getContext('2d'), mkAchter = null, mkSchaal = 1, mkMin = [0, 0];
function maakMinikaart() {
  var L = baan.lijn, minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9;
  for (var i = 0; i < L.n; i++) { minx = Math.min(minx, L.X[i]); maxx = Math.max(maxx, L.X[i]); minz = Math.min(minz, L.Z[i]); maxz = Math.max(maxz, L.Z[i]); }
  var W = mk.width, H = mk.height, pad = 10;
  mkSchaal = Math.min((W - 2 * pad) / (maxx - minx), (H - 2 * pad) / (maxz - minz));
  mkMin = [minx - ((W - 2 * pad) / mkSchaal - (maxx - minx)) / 2 - pad / mkSchaal, minz - ((H - 2 * pad) / mkSchaal - (maxz - minz)) / 2 - pad / mkSchaal];
  var c = document.createElement('canvas'); c.width = W; c.height = H; var g = c.getContext('2d');
  g.lineJoin = 'round'; g.lineCap = 'round';
  [[7, 'rgba(0,0,0,.55)'], [3.5, '#fff']].forEach(function (s) {
    g.lineWidth = s[0]; g.strokeStyle = s[1]; g.beginPath();
    for (var i = 0; i <= L.n; i += 2) { var k = i % L.n, p = mkP(L.X[k], L.Z[k]); if (!i) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); }
    g.closePath(); g.stroke();
  });
  var p0 = mkP(L.X[0], L.Z[0]); g.fillStyle = '#ffd400'; g.fillRect(p0[0] - 4, p0[1] - 4, 8, 8);
  mkAchter = c;
}
function mkP(x, z) { return [(x - mkMin[0]) * mkSchaal, (z - mkMin[1]) * mkSchaal]; }
function tekenMinikaart() {
  mkCtx.clearRect(0, 0, mk.width, mk.height); mkCtx.drawImage(mkAchter, 0, 0);
  for (var i = 0; i < autos.length; i++) {
    var a = autos[i]; if (a.speler) continue; var p = mkP(a.x, a.z);
    mkCtx.fillStyle = '#ff4d4d'; mkCtx.beginPath(); mkCtx.arc(p[0], p[1], 2.6, 0, 7); mkCtx.fill();
  }
  var q = mkP(speler.x, speler.z);
  mkCtx.fillStyle = '#1d6fff'; mkCtx.strokeStyle = '#fff'; mkCtx.lineWidth = 2; mkCtx.beginPath(); mkCtx.arc(q[0], q[1], 5, 0, 7); mkCtx.fill(); mkCtx.stroke();
}

// ---------- HUD ----------
var meldingTot = 0;
function toonMelding(t, duur, klein) { var m = $('melding'); m.textContent = t; m.className = klein ? 'klein' : ''; m.hidden = false; meldingTot = spel.klok + (duur || 2); meldingEcht = performance.now() + (duur || 2) * 1000; }
var meldingEcht = 0;
function positie() {
  var p = 1; for (var i = 0; i < ais.length; i++) { var a = ais[i]; if (a.finish >= 0 && (speler.finish < 0 || a.finish < speler.finish)) p++; else if (speler.finish < 0 && a.finish < 0 && a.s > speler.s) p++; }
  return p;
}
function updateHUD() {
  var a = speler;
  $('h-snelheid').textContent = Math.round(a.v * 3.6);
  $('h-versn').textContent = (a.handbak ? 'M' : 'A') + a.versn;
  $('h-toeren').style.width = Math.round(klem(a.toeren, 0, 1.05) * 95) + '%';
  $('h-toeren').style.background = a.toeren > 0.95 ? '#ff3b30' : a.toeren > 0.8 ? '#ffd400' : '#36d66b';
  $('h-ronde').textContent = Math.min(spel.ronden, Math.max(1, a.ronde + 1)) + '/' + spel.ronden;
  $('h-positie').textContent = positie() + '/' + autos.length;
  var tl = spel.tijdOver;
  $('h-tijd').textContent = isFinite(tl) ? Math.max(0, Math.ceil(tl)) : '∞';
  $('h-tijd').classList.toggle('laag', isFinite(tl) && tl < 10);
  $('h-rondetijd').textContent = tijdTekst(Math.max(0, spel.klok - a.rondeStart));
  var lijst = a.rondeTijden.slice(-4).map(function (t, i, arr) { return (a.rondeTijden.length - arr.length + i + 1) + ': ' + tijdTekst(t); });
  $('h-rondes').textContent = lijst.join('\n');
  if (performance.now() > meldingEcht) $('melding').hidden = true;
  tekenMinikaart();
}

// ---------- ronden, tijd, einde ----------
function controleerRonde(a) {
  var L = baan.lijn;
  var ronde = Math.floor(a.s / L.totaal);
  if (ronde > a.ronde) {
    if (a.ronde >= 0) {
      var rt = spel.klok - a.rondeStart; a.rondeTijden.push(rt); a.besteRonde = Math.min(a.besteRonde, rt);
      if (a.speler) {
        spel.besteRonde = Math.min(spel.besteRonde, rt);
        if (ronde >= spel.ronden) { finish(); }
        else {
          if (isFinite(spel.tijdOver)) { var ext = Math.round(baan.rondeTijd * (spel.cps.length ? 0.6 : 1.12)); spel.tijdOver += ext; toonMelding(ronde === spel.ronden - 1 ? 'LAATSTE RONDE!  +' + ext + ' s' : 'EXTENDED TIME  +' + ext + ' s', 2.2); piep(880, 0.12); setTimeout(function () { piep(1320, 0.2); }, 130); }
          else toonMelding(ronde === spel.ronden - 1 ? 'LAATSTE RONDE!' : 'RONDE ' + (ronde + 1), 1.6);
        }
      } else if (ronde >= spel.ronden && a.finish < 0) a.finish = spel.klok;
    }
    a.ronde = ronde; a.rondeStart = spel.klok; a.cp = 0;
  }
  if (a.speler && spel.cps.length && a.cp < spel.cps.length && a.ronde >= 0) {
    var fr = (a.s - a.ronde * L.totaal) / L.totaal;
    if (fr > spel.cps[a.cp] && fr < spel.cps[a.cp] + 0.1) {
      a.cp++;
      if (isFinite(spel.tijdOver)) { var e2 = Math.round(baan.rondeTijd * 0.55); spel.tijdOver += e2; toonMelding('CHECKPOINT  +' + e2 + ' s', 2); piep(880, 0.12); setTimeout(function () { piep(1320, 0.2); }, 130); }
    }
  }
}
function finish() { touch.clear();
  spel.toestand = 'klaar'; speler.finish = spel.klok;
  var pos = positie();
  toonMelding(pos === 1 ? 'GOAL!  WINNAAR!' : 'GOAL!', 3);
  piep(660, 0.15); setTimeout(function () { piep(880, 0.15); }, 160); setTimeout(function () { piep(1320, 0.4); }, 320);
  spel.uitslag = { pos: pos, totaal: spel.klok, beste: spel.besteRonde, gehaald: true };
  setTimeout(toonUitslag, 3200);
}
function tijdOp() { touch.clear();
  spel.toestand = 'klaar';
  toonMelding('TIME UP — GAME OVER', 3.5);
  piep(330, 0.5, 0.3, 'sawtooth');
  spel.uitslag = { pos: positie(), totaal: spel.klok, beste: spel.besteRonde, gehaald: false };
  setTimeout(toonUitslag, 3500);
}
function sleutel() { return baan.nr + '-' + (instel.ronden === 'kort' ? 'k' : 'n'); }
function toonUitslag() {
  if (spel.toestand !== 'klaar') return;
  var u = spel.uitslag, k = sleutel(), b = instel.beste[k] || { totaal: [], ronde: null };
  $('u-titel').textContent = u.gehaald ? (u.pos === 1 ? 'Gewonnen!' : 'Finish!') : 'Tijd op';
  $('u-regels').innerHTML =
    '<tr><th>Baan</th><td>' + baan.info.naam + ' (' + spel.ronden + ' ronden)</td></tr>' +
    '<tr><th>Eindpositie</th><td>' + u.pos + ' van ' + autos.length + '</td></tr>' +
    (u.gehaald ? '<tr><th>Totaaltijd</th><td>' + tijdTekst(u.totaal) + '</td></tr>' : '<tr><th>Gereden</th><td>' + Math.max(0, speler.ronde) + ' ronden</td></tr>') +
    '<tr><th>Snelste ronde</th><td>' + tijdTekst(u.beste) + '</td></tr>';
  var nieuwRecord = false;
  if (isFinite(u.beste) && (!b.ronde || u.beste < b.ronde)) { b.ronde = u.beste; nieuwRecord = true; }
  var kanLijst = u.gehaald && (b.totaal.length < 5 || u.totaal < b.totaal[b.totaal.length - 1].t);
  $('u-naam-blok').hidden = !kanLijst;
  instel.beste[k] = b; bewaarInstel();
  $('u-record').textContent = nieuwRecord ? 'Nieuw ronderecord op deze baan!' : '';
  tekenTop(b);
  $('uitslag').hidden = false; $('hud').hidden = true; toonAanraak();
  if (kanLijst) { $('u-naam').value = laad('daytona-naam', ''); $('u-naam').focus(); } else $('u-opnieuw').focus();
}
function tekenTop(b) {
  $('u-top').innerHTML = b.totaal.length ? b.totaal.map(function (r, i) { return '<li><b>' + (i + 1) + '.</b> ' + r.n.replace(/[<>&]/g, '') + ' <span>' + tijdTekst(r.t) + ' · ' + r.p + 'e</span></li>'; }).join('') : '<li>Nog geen tijden.</li>';
  $('u-ronde-record').textContent = b.ronde ? tijdTekst(b.ronde) : '--';
}
$('u-naam-bewaar').addEventListener('click', function () {
  var n = ($('u-naam').value || 'SPELER').trim().slice(0, 10) || 'SPELER';
  bewaar('daytona-naam', n);
  var k = sleutel(), b = instel.beste[k] || { totaal: [], ronde: null };
  b.totaal.push({ n: n, t: spel.uitslag.totaal, p: spel.uitslag.pos }); b.totaal.sort(function (x, y) { return x.t - y.t; }); b.totaal = b.totaal.slice(0, 5);
  instel.beste[k] = b; bewaarInstel(); tekenTop(b); $('u-naam-blok').hidden = true; $('u-opnieuw').focus();
});
$('u-naam').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('u-naam-bewaar').click(); e.stopPropagation(); });
$('u-opnieuw').addEventListener('click', function () { startRace(baan.nr); });
$('u-menu').addEventListener('click', naarMenu);
$('p-door').addEventListener('click', pauze);
$('p-opnieuw').addEventListener('click', function () { $('pauze').hidden = true; startRace(baan.nr); });
$('p-menu').addEventListener('click', function () { $('pauze').hidden = true; naarMenu(); });

function pauze() { touch.clear();
  if (spel.toestand === 'race' || spel.toestand === 'aftellen') { spel.vorige = spel.toestand; spel.toestand = 'pauze'; $('pauze').hidden = false; $('p-door').focus(); if (audio) audio.ctx.suspend(); }
  else if (spel.toestand === 'pauze') { spel.toestand = spel.vorige; $('pauze').hidden = true; if (audio) audio.ctx.resume(); laatst = performance.now(); }
}

// ---------- menu ----------
var keuze = { baan: laad('daytona-baan', 0) };
function naarMenu() { touch.clear(); rijEffecten.clear();
  spel.toestand = 'menu'; $('menu').hidden = false; $('hud').hidden = true; $('uitslag').hidden = true; $('pauze').hidden = true; toonAanraak();
  if (audio) audio.motorGain.gain.value = 0;
  tekenMenu();
  if (!baan || baan.nr !== keuze.baan) bouwBaan(keuze.baan);
  menuCamHoek = 0;
  var k = document.querySelector('.baankaart[data-baan="' + keuze.baan + '"]'); if (k) k.focus();
}
function tekenMenu() { syncTouch();
  document.querySelectorAll('.baankaart').forEach(function (el) { el.classList.toggle('gekozen', +el.dataset.baan === keuze.baan); el.setAttribute('aria-pressed', +el.dataset.baan === keuze.baan ? 'true' : 'false'); });
  document.querySelectorAll('[data-instel]').forEach(function (el) {
    var k = el.dataset.instel, v = el.dataset.waarde, cur = String(instel[k]);
    el.classList.toggle('gekozen', cur === v); el.setAttribute('aria-pressed', cur === v ? 'true' : 'false');
  });
  var k = keuze.baan + '-' + (instel.ronden === 'kort' ? 'k' : 'n'), b = instel.beste[k];
  $('m-record').textContent = b && b.ronde ? 'Ronderecord: ' + tijdTekst(b.ronde) + (b.totaal.length ? ' · Beste race: ' + tijdTekst(b.totaal[0].t) + ' (' + b.totaal[0].n + ')' : '') : 'Nog geen tijden op deze baan.';
}
// minikaartjes in het menu
document.querySelectorAll('.baankaart').forEach(function (el) {
  var nr = +el.dataset.baan, L = bouwLijn(baanLijnData(nr)), c = el.querySelector('canvas'), g = c.getContext('2d');
  var minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9;
  for (var i = 0; i < L.n; i++) { minx = Math.min(minx, L.X[i]); maxx = Math.max(maxx, L.X[i]); minz = Math.min(minz, L.Z[i]); maxz = Math.max(maxz, L.Z[i]); }
  var sc = Math.min((c.width - 20) / (maxx - minx), (c.height - 20) / (maxz - minz)), ox = (c.width - (maxx - minx) * sc) / 2, oz = (c.height - (maxz - minz) * sc) / 2;
  g.lineJoin = 'round'; [[8, 'rgba(0,0,0,.35)'], [4, '#fff']].forEach(function (s) {
    g.lineWidth = s[0]; g.strokeStyle = s[1]; g.beginPath();
    for (var i = 0; i <= L.n; i += 3) { var k = i % L.n; var x = ox + (L.X[k] - minx) * sc, y = oz + (L.Z[k] - minz) * sc; if (!i) g.moveTo(x, y); else g.lineTo(x, y); }
    g.closePath(); g.stroke();
  });
  el.querySelector('.niveau').style.background = BAAN_INFO[nr].kleur;
  el.addEventListener('click', function () { keuze.baan = nr; bewaar('daytona-baan', nr); tekenMenu(); bouwBaan(nr); });
});
document.querySelectorAll('[data-instel]').forEach(function (el) {
  el.addEventListener('click', function () {
    var k = el.dataset.instel, v = el.dataset.waarde;
    instel[k] = v === 'true' ? true : v === 'false' ? false : v; bewaarInstel(); tekenMenu();
    if (k === 'geluid') { if (instel.geluid) startGeluid(); else stopGeluid(); }
  });
});
$('m-start').addEventListener('click', function () { startRace(keuze.baan); });
document.addEventListener('keydown', function (e) {
  if (spel.toestand !== 'menu') return;
  if (e.key === 'Enter' && document.activeElement && document.activeElement.classList.contains('baankaart')) { document.activeElement.click(); $('m-start').focus(); e.preventDefault(); }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    var kaarten = [].slice.call(document.querySelectorAll('.baankaart')), i = kaarten.indexOf(document.activeElement);
    if (i >= 0) { var n = kaarten[(i + (e.key === 'ArrowRight' ? 1 : 2)) % 3]; n.focus(); n.click(); e.preventDefault(); }
  }
});
function toonAanraak() {
  var t = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  document.body.classList.toggle('aanraak', !!t);
  document.body.classList.toggle('aan-race',spel.toestand!=='menu');
  $('aanraak').hidden = !(t && (spel.toestand === 'race' || spel.toestand === 'aftellen'));
}
$('h-pauze').addEventListener('click', pauze);

// ---------- hoofdlus ----------
var laatst = performance.now(), acc = 0, menuCamHoek = 0;
var STAP = 1 / 120;
function stap(dt) {
  if (spel.toestand === 'aftellen') {
    var oud = Math.ceil(spel.aftel - 1);
    spel.aftel -= dt;
    var nu = Math.ceil(spel.aftel - 1);
    if (nu !== oud && nu >= 0 && nu <= 2) { piep(440, 0.25); $('lichten').dataset.stand = String(3 - nu); $('lichten').hidden = false; }
    if (spel.aftel <= 1) {
      spel.toestand = 'race'; piep(880, 0.6); $('lichten').dataset.stand = 'groen'; toonMelding('GO!', 1);
      setTimeout(function () { $('lichten').hidden = true; }, 1200);
      autos.forEach(function (a) { a.rondeStart = 0; });
    }
  }
  var inv = TEST && spel.auto ? autopiloot() : leesInvoer();
  stapSpeler(speler, dt, inv);
  for (var i = 0; i < ais.length; i++) stapAI(ais[i], dt);
  botsAutos();
  if (spel.toestand === 'race' || spel.toestand === 'klaar') {
    spel.klok += dt;
    autos.forEach(controleerRonde);
    if (spel.toestand === 'race' && isFinite(spel.tijdOver)) { spel.tijdOver -= dt; if (spel.tijdOver <= 0) { spel.tijdOver = 0; tijdOp(); } }
    // verkeerde richting
    var L = baan.lijn, rel = Math.cos(hoekVerschil(speler.rich, Math.atan2(L.TX[speler.idx], L.TZ[speler.idx])));
    if (rel < -0.3 && speler.v > 5) speler.verkeerd += dt; else speler.verkeerd = 0;
    if (speler.verkeerd > 1.5 && performance.now() > meldingEcht) toonMelding('VERKEERDE RICHTING!', 1);
  }
  spel.inv = inv;
}
function autopiloot() {   // alleen voor tests
  var a = speler, L = baan.lijn, i = a.idx, k = (i + Math.round(8 + a.v * 0.35)) % L.n;
  var tx = L.X[k], tz = L.Z[k];
  var hk = Math.atan2(tx - a.x, tz - a.z), d = hoekVerschil(hk, a.kop);
  var vd = 1e9; for (var m = 0; m < 8; m++) vd = Math.min(vd, baan.profiel[(i + m * 3) % L.n] * 1.02);
  return { stuur: klem(d * 3, -1, 1), gas: a.v < vd ? 1 : 0, rem: a.v > vd + 3 ? 1 : 0 };
}
function frame(t) {
  requestAnimationFrame(frame);
  var dt = Math.min(0.1, (t - laatst) / 1000); laatst = t;
  if (spel.toestand === 'test') return;
  if (spel.toestand === 'menu') {
    menuCam(dt); if (!rustigBewegen.matches && baan && baan.waterTijd) baan.waterTijd.value += dt;
    renderer.render(scene, camera); return;
  }
  if (spel.toestand !== 'pauze') {
    acc += dt; var n = 0;
    while (acc >= STAP && n < 12) { stap(STAP); acc -= STAP; n++; }
    if (n === 12) acc = 0;
    updateVonken(dt);
    if (!rustigBewegen.matches && baan.waterTijd) baan.waterTijd.value += dt;
    var actief = spel.toestand === 'race' && !rustigBewegen.matches;
    var opRand = actief && speler.v > 14 && Math.abs(speler.lat) + 2.1 > baan.lijn.W[speler.idx] / 2;
    rijEffecten.frame(speler, dt, actief && speler.v > 26 && speler.slip > .21, opRand && baan.nr === 1);
  }
  autos.forEach(function (a) { werkMeshBij(a, dt); });
  updateCamera(dt);
  updateHUD();
  var inv = spel.inv || { gas: 0 };
  updateGeluid(speler.toeren, inv.gas || 0, speler.slip, speler.v);
  renderer.render(scene, camera);
}
function menuCam(dt) {
  if (!baan) return;
  menuCamHoek += dt * 0.012;
  var L = baan.lijn, s = (menuCamHoek * L.totaal) % L.totaal, i = zoekIndex(s), j = (i + 40) % L.n;
  var y = (L.YL[i] + L.YR[i]) / 2;
  camera.position.set(L.X[i] + L.NX[i] * (L.W[i] * 0.9) , y + 14, L.Z[i] + L.NZ[i] * (L.W[i] * 0.9));
  camera.lookAt(L.X[j], (L.YL[j] + L.YR[j]) / 2 + 2, L.Z[j]);
  camera.fov = 60; camera.updateProjectionMatrix();
  baan.lucht.position.copy(camera.position);
}

// testhaken
if (TEST) window.DT = {
  spel: spel, get speler() { return speler; }, get ais() { return ais; }, get baan() { return baan; },
  start: function (nr) { startRace(nr); },
  renderInfo: function(){return {draw:renderer.info.render.calls,tris:renderer.info.render.triangles};},
  input: leesInvoer,
  pause: pauze,
  autopiloot: function (aan) { spel.auto = aan; },
  stap: function (sec) { for (var t = 0; t < sec; t += STAP) stap(STAP); autos.forEach(function (a) { werkMeshBij(a, 0); }); updateCamera(1); updateHUD(); renderer.render(scene, camera); },
  kijk: function (nr, s, lat, h, voor) { if (!baan || baan.nr !== nr) bouwBaan(nr); var L = baan.lijn, i = zoekIndex(s), j = (i + Math.round(voor || 15)) % L.n; camera.position.set(L.X[i] + L.NX[i] * lat, L.Y[i] + h, L.Z[i] + L.NZ[i] * lat); camera.lookAt(L.X[j] + L.NX[j] * lat, L.Y[j] + h * 0.6, L.Z[j] + L.NZ[j] * lat); camera.fov = 62; camera.updateProjectionMatrix(); baan.lucht.position.copy(camera.position); spel.toestand = 'test'; renderer.render(scene, camera); },
  boven: function (nr) { scene.fog = null; if (!baan || baan.nr !== nr) bouwBaan(nr); var L = baan.lijn; var cx = 0, cz = 0; for (var i = 0; i < L.n; i++) { cx += L.X[i]; cz += L.Z[i]; } cx /= L.n; cz /= L.n; camera.position.set(cx, 1800, cz + 1); camera.up.set(0, 0, -1); camera.lookAt(cx, 0, cz); camera.up.set(0, 1, 0); spel.toestand = 'test'; renderer.render(scene, camera); }
};

naarMenu();
requestAnimationFrame(frame);
})();

};
