/* =====================================================================
   Heelallab – zon, aarde en maan in 3D
   - Vier standen: dagnacht · seizoenen · fasen · verduistering.
   - Schaduwen worden per beeldpunt berekend: welk deel van de zonneschijf
     ziet dit stukje aarde (of maan) nog? Zo kloppen kernschaduw en
     halfschaduw vanzelf, op elke schaal.
   - Twee schalen: Vergroot (afstanden kleiner, schijngrootte van zon en
     maan gelijk gehouden) en Echte schaal. Eenheid: 1 = straal van de aarde.
   - Texturen uit ../schaal-universum/texturen/ (Solar System Scope, CC BY 4.0).
   - Ecliptica (x, y, z) → scène (x, z, −y), zoals in Schaal van het universum.
   ===================================================================== */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const D2R = Math.PI / 180, EPS = 23.44 * D2R, SYN = 29.530589, NM0 = 2451550.26, J2000 = 2451545;
const RM = .2727;                        // straal maan / straal aarde
const TAN_I = 5.13;                       // tan(helling maanbaan) × afstand maan: zo blijft de schaduwligging gelijk op elke schaal
const RM_RED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
/* afstand maan (Dm), afstand zon (Ds), straal zon (Rs), in aardstralen.
   Maan op korte afstand (57 = 363 000 km), zodat de kernschaduw de aarde raakt, zoals bij een totale verduistering. */
const LAY = {
  vergroot: {Dm: 12, Ds: 240, Rs: 240 * (RM / 12) / 1.03},
  seizoen:  {Dm: 12, Ds: 22, Rs: 3.2},
  echt:     {Dm: 57, Ds: 23481, Rs: 23481 * (RM / 57) / 1.03}
};

export const jdVan = d => d.getTime() / 86400000 + 2440587.5;
export const datumVan = jd => new Date((jd - 2440587.5) * 86400000);
const frac = x => x - Math.floor(x);
export const zonLengte = jd => (280.460 + 0.9856474 * (jd - J2000)) * D2R;       // geocentrisch, rad
export const maanFase = jd => 2 * Math.PI * frac((jd - NM0) / SYN);               // 0 = nieuwe maan, π = volle maan
export const declinatie = jd => Math.asin(Math.sin(EPS) * Math.sin(zonLengte(jd)));
export function daglengte(jd, lat) {                                              // uren
  const x = -Math.tan(lat * D2R) * Math.tan(declinatie(jd));
  return x <= -1 ? 24 : x >= 1 ? 0 : 2 * Math.acos(x) / Math.PI * 12;
}
export function nieuweMaan(jd, vol) {                                              // dichtstbijzijnde nieuwe (of volle) maan
  const k = Math.round((jd - NM0 - (vol ? SYN / 2 : 0)) / SYN);
  return NM0 + k * SYN + (vol ? SYN / 2 : 0);
}
const gmst = jd => (280.46061837 + 360.98564736629 * (jd - J2000)) * D2R;
/* equatoriaal → scène */
const eqNaarScene = (x, y, z, v = new THREE.Vector3()) => {
  const ye = y * Math.cos(EPS) + z * Math.sin(EPS), ze = -y * Math.sin(EPS) + z * Math.cos(EPS);
  return v.set(x, ze, -ye);
};
const eclNaarScene = (x, y, z, v = new THREE.Vector3()) => v.set(x, z, -y);

/* bedekking van een schijf (straal rs) door een schijf (straal ro) op afstand d: deel van rs dat bedekt is */
export function dekking(rs, ro, d) {
  if (d >= rs + ro) return 0;
  if (d <= Math.abs(rs - ro)) return ro >= rs ? 1 : (ro * ro) / (rs * rs);
  const a1 = rs * rs * Math.acos(Math.min(1, Math.max(-1, (d * d + rs * rs - ro * ro) / (2 * d * rs))));
  const a2 = ro * ro * Math.acos(Math.min(1, Math.max(-1, (d * d + ro * ro - rs * rs) / (2 * d * ro))));
  const a3 = .5 * Math.sqrt(Math.max(0, (-d + rs + ro) * (d + rs - ro) * (d - rs + ro) * (d + rs + ro)));
  return (a1 + a2 - a3) / (Math.PI * rs * rs);
}

const VERT = `
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = `
precision highp float;
uniform sampler2D kaart; uniform vec3 zonP; uniform float zonR; uniform vec3 occP; uniform float occR;
uniform float omg; uniform float rood; uniform float wolk; uniform float aardlicht; uniform vec3 aardeP;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
float dekking(float rs, float ro, float d){
  if (d >= rs + ro) return 0.0;
  if (d <= abs(rs - ro)) return ro >= rs ? 1.0 : (ro*ro)/(rs*rs);
  float a1 = rs*rs*acos(clamp((d*d + rs*rs - ro*ro)/(2.0*d*rs), -1.0, 1.0));
  float a2 = ro*ro*acos(clamp((d*d + ro*ro - rs*rs)/(2.0*d*ro), -1.0, 1.0));
  float a3 = 0.5*sqrt(max(0.0, (-d+rs+ro)*(d+rs-ro)*(d-rs+ro)*(d+rs+ro)));
  return (a1 + a2 - a3)/(3.14159265*rs*rs);
}
void main(){
  vec3 n = normalize(vN);
  vec3 ts = zonP - vW; float ds = length(ts); vec3 l = ts/ds;
  float ndl = max(dot(n, l), 0.0);
  vec3 to = occP - vW; float dO = length(to); vec3 lo = to/dO;
  float aS = asin(min(1.0, zonR/ds)), aO = asin(min(1.0, occR/dO));
  float sep = atan(length(cross(l, lo)), dot(l, lo));
  float bedekt = dekking(aS, aO, sep);
  vec4 t = texture2D(kaart, vUv);
  vec3 c = wolk > 0.5 ? vec3(1.0) : t.rgb;
  float licht = ndl * (1.0 - bedekt);
  vec3 kleur = c * (omg + licht);
  /* rood licht in de schaduw van de aarde: zonlicht dat door de dampkring van de aarde is afgebogen */
  kleur += c * rood * ndl * smoothstep(0.55, 1.0, bedekt) * vec3(0.42, 0.10, 0.04);
  /* aardlicht: zwak licht van de verlichte aarde op de donkere kant van de maan */
  if (aardlicht > 0.0) { vec3 ta = normalize(aardeP - vW); float fase = 0.5 + 0.5 * dot(normalize(zonP - aardeP), normalize(vW - aardeP));
    kleur += c * aardlicht * max(dot(n, ta), 0.0) * fase; }
  gl_FragColor = vec4(kleur, wolk > 0.5 ? t.r * 0.92 : 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function gloedTextuur() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,236,200,1)'); r.addColorStop(.22, 'rgba(255,214,150,.55)'); r.addColorStop(.5, 'rgba(255,190,110,.12)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export async function maakHemel(houder, opties = {}) {
  const map = opties.map || '../schaal-universum/texturen/';
  const canvas = document.createElement('canvas');
  canvas.className = 'cv3d'; canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', opties.label || 'Zon, aarde en maan in 3D. Sleep om te draaien, knijp of scroll om te zoomen.');
  const laag = document.createElement('div'); laag.className = 'lbl3d';
  const inzetRand = document.createElement('div'); inzetRand.className = 'inzet'; inzetRand.hidden = true;
  inzetRand.innerHTML = '<span class="inzet-t"></span><span class="inzet-m"></span>';
  houder.append(canvas, laag, inzetRand);

  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: !!opties.bewaarBeeld}); }
  catch (e) { canvas.remove(); laag.remove(); inzetRand.remove(); throw new Error('geen-webgl'); }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.autoClear = false;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 2e5);
  camera.layers.enableAll();
  const kijker = new THREE.PerspectiveCamera(2, 1, 0.002, 2e5);   // het beeld "zo zie je het vanaf de aarde"
  kijker.layers.set(0);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !RM_RED; controls.dampingFactor = .08; controls.minDistance = 1.3; controls.maxDistance = 1.2e5;
  controls.listenToKeyEvents(houder); controls.keyPanSpeed = 14;

  /* texturen */
  const lader = new THREE.TextureLoader();
  let teLaden = 0, geladen = 0;
  const tex = naam => { teLaden++; const t = lader.load(map + naam, () => { geladen++; opties.opLaden && opties.opLaden(geladen / teLaden); teken(); }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

  const hemel = new THREE.Mesh(new THREE.SphereGeometry(1e5, 48, 24), new THREE.MeshBasicMaterial({map: tex('sterrenhemel.jpg'), side: THREE.BackSide, depthWrite: false, color: 0x8f98ad}));
  hemel.layers.set(2); hemel.renderOrder = -1; scene.add(hemel);

  const bol = new THREE.SphereGeometry(1, 96, 48);
  const shader = (kaart, extra = {}) => new THREE.ShaderMaterial({
    uniforms: {kaart: {value: kaart}, zonP: {value: new THREE.Vector3()}, zonR: {value: 1}, occP: {value: new THREE.Vector3(1e9, 0, 0)}, occR: {value: 0},
      omg: {value: .035}, rood: {value: 0}, wolk: {value: 0}, aardlicht: {value: 0}, aardeP: {value: new THREE.Vector3()}, ...extra},
    vertexShader: VERT, fragmentShader: FRAG, transparent: !!extra.wolk, depthWrite: !extra.wolk});

  /* zon */
  const zon = new THREE.Mesh(bol, new THREE.MeshBasicMaterial({map: tex('zon.jpg'), color: 0xfff4e0}));
  const gloed = new THREE.Sprite(new THREE.SpriteMaterial({map: gloedTextuur(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true}));
  gloed.scale.setScalar(5.5); zon.add(gloed); scene.add(zon);

  /* aarde */
  const aarde = new THREE.Group(); scene.add(aarde);
  const aardeDraai = new THREE.Group(); aarde.add(aardeDraai);
  const aardeMat = shader(tex('aarde.jpg'));
  const aardeMesh = new THREE.Mesh(bol, aardeMat); aardeDraai.add(aardeMesh);
  const wolkMat = shader(tex('aarde-wolken.jpg'), {wolk: {value: 1}});
  const wolken = new THREE.Mesh(bol, wolkMat); wolken.scale.setScalar(1.008); aardeDraai.add(wolken);
  const lucht = new THREE.Mesh(bol, new THREE.MeshBasicMaterial({color: 0x6fa8ff, transparent: true, opacity: .10, side: THREE.BackSide, depthWrite: false}));
  lucht.scale.setScalar(1.04); lucht.layers.set(1); aarde.add(lucht);

  /* maan */
  const maan = new THREE.Group(); scene.add(maan);
  const maanMat = shader(tex('maan.jpg'), {rood: {value: 1}, aardlicht: {value: .025}});
  const maanMesh = new THREE.Mesh(bol, maanMat); maanMesh.scale.setScalar(RM); maan.add(maanMesh);

  /* hulplijnen (laag 1: niet in het beeld vanaf de aarde) */
  const L1 = o => { o.layers.set(1); o.traverse(c => c.layers.set(1)); return o; };
  const lijnMat = (kleur, op = .6) => new THREE.LineBasicMaterial({color: kleur, transparent: true, opacity: op, depthWrite: false});
  const cirkel = (n = 256) => new THREE.BufferGeometry().setFromPoints(Array.from({length: n}, (_, k) => new THREE.Vector3(Math.cos(k / n * 2 * Math.PI), 0, Math.sin(k / n * 2 * Math.PI))));
  const aardBaan = L1(new THREE.LineLoop(cirkel(512), lijnMat(0x7fb2ff, .7))); scene.add(aardBaan); aardBaan.frustumCulled = false;
  const maanBaan = L1(new THREE.LineLoop(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(256 * 3), 3)), lijnMat(0xc9cfdd, .65))); scene.add(maanBaan); maanBaan.frustumCulled = false;
  /* vlak van de aardbaan rond de aarde (het "gekleurde vlak" uit de uitleg) */
  const vlak = L1(new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshBasicMaterial({color: 0xffd27a, transparent: true, opacity: .07, side: THREE.DoubleSide, depthWrite: false})));
  vlak.rotation.x = -Math.PI / 2; const vlakRand = L1(new THREE.LineLoop(cirkel(128), lijnMat(0xffd27a, .35)));
  const vlakGroep = new THREE.Group(); vlakGroep.add(vlak, vlakRand); scene.add(vlakGroep);
  /* aardas en breedtecirkels (seizoenen) */
  const as = L1(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -1.6, 0), new THREE.Vector3(0, 1.6, 0)]), lijnMat(0xffffff, .8)));
  aardeDraai.add(as);
  const breedte = (lat, kleur) => { const g = cirkel(128); const r = Math.cos(lat * D2R), y = Math.sin(lat * D2R);
    const l = L1(new THREE.LineLoop(g, new THREE.LineBasicMaterial({color: kleur}))); l.scale.set(r * 1.004, 1, r * 1.004); l.position.y = y * 1.004; return l; };
  const cirkelNL = breedte(52.1, 0xffa45c), cirkelNK = breedte(71.2, 0x8fd3ff), evenaar = breedte(0, 0x8a96b8);
  evenaar.material.transparent = true; evenaar.material.opacity = .5;
  aardeDraai.add(cirkelNL, cirkelNK, evenaar);
  /* schaduwkegels */
  const kegel = (kleur, op) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 64, 1, true), new THREE.MeshBasicMaterial({color: kleur, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false}));
    m.renderOrder = 2; return L1(m); };
  const kern = kegel(0x9fb0d8, .30), half = kegel(0x9fb0d8, .12);
  scene.add(kern, half); kern.frustumCulled = half.frustumCulled = false;
  /* waarnemer (de plek "jij") */
  const stip = new THREE.Mesh(new THREE.SphereGeometry(.035, 16, 8), new THREE.MeshBasicMaterial({color: 0xffd479})); L1(stip); aardeMesh.add(stip);
  const stipRing = L1(new THREE.Mesh(new THREE.RingGeometry(.05, .075, 32), new THREE.MeshBasicMaterial({color: 0xffd479, side: THREE.DoubleSide})));
  aardeMesh.add(stipRing);

  /* labels */
  const label = (tekst, kl = '') => { const s = document.createElement('span'); s.className = 'lb3 ' + kl; s.textContent = tekst; s.dataset.naam = tekst; laag.append(s); return s; };
  const LB = {zon: label('Zon'), aarde: label('Aarde'), maan: label('Maan'), jij: label('Jij', 'jij'), kern: label('kernschaduw', 'sch'), half: label('halfschaduw', 'sch')};

  /* toestand */
  const S = {
    jd: jdVan(new Date()), stand: 'verduistering', echt: 0, echtDoel: 0, schuin: 1, schuinDoel: 1, knoop: (125.04 - 0.0529538 * (jdVan(new Date()) - J2000)) * D2R,
    C: {...LAY.vergroot}, kegels: true, namen: true, inzet: null, lat: 52.1, lon: 5.3, draaiAnker: null,
    toonStip: false, soort: 'zon', volg: 'aarde', zicht: 'vrij', zichtbaar: true, actief: true, maanZichtbaar: true, vlak: false, aardas: false, cirkels: false
  };
  const P = {zon: new THREE.Vector3(), aarde: new THREE.Vector3(), maan: new THREE.Vector3(), jij: new THREE.Vector3()};
  const doelLay = () => S.stand === 'seizoenen' ? (S.echtDoel ? LAY.echt : LAY.seizoen) : (S.echtDoel ? LAY.echt : LAY.vergroot);
  const tanI = () => S.schuin * TAN_I / S.C.Dm;

  function maanEcl(jd, uit = [0, 0, 0]) {
    const lam = zonLengte(jd) + maanFase(jd);
    const b = Math.atan(tanI() * Math.sin(lam - S.knoop));
    uit[0] = Math.cos(b) * Math.cos(lam); uit[1] = Math.cos(b) * Math.sin(lam); uit[2] = Math.sin(b); return uit;
  }
  const lokaal = (lat, lon, v = new THREE.Vector3()) => v.set(Math.cos(lat * D2R) * Math.cos(lon * D2R), Math.sin(lat * D2R), -Math.cos(lat * D2R) * Math.sin(lon * D2R));
  const _m = new THREE.Matrix4(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _q = new THREE.Quaternion();
  function draaiAarde(jd) {
    let jr = jd;
    if (S.stand === 'seizoenen' || S.stand === 'fasen') jr = Math.floor(jd) + .5 - 5.3 / 360;   // steeds 12 uur 's middags in Nederland: de aarde tolt niet
    else if (S.stand === 'verduistering' && S.draaiAnker !== null) jr = S.draaiAnker + (jd - S.draaiAnker) * S.C.Dm / LAY.echt.Dm;  // vergroot: aarde draait evenveel als op echte schaal
    const t = gmst(jr);
    eqNaarScene(Math.cos(t), Math.sin(t), 0, _a); eqNaarScene(0, 0, 1, _b); eqNaarScene(Math.sin(t), -Math.cos(t), 0, _c);
    _m.makeBasis(_a, _b, _c); aardeDraai.quaternion.setFromRotationMatrix(_m);
  }

  function plaats() {
    const C = S.C, jd = S.jd, ls = zonLengte(jd);
    P.zon.set(0, 0, 0);
    eclNaarScene(-Math.cos(ls) * C.Ds, -Math.sin(ls) * C.Ds, 0, P.aarde);
    const m = maanEcl(jd);
    eclNaarScene(m[0] * C.Dm, m[1] * C.Dm, m[2] * C.Dm, P.maan).add(P.aarde);
    zon.position.copy(P.zon); zon.scale.setScalar(C.Rs);
    aarde.position.copy(P.aarde); maan.position.copy(P.maan);
    draaiAarde(jd);
    /* maan keert steeds dezelfde kant naar de aarde */
    _a.subVectors(P.aarde, P.maan).normalize(); _b.set(0, 1, 0); _c.crossVectors(_a, _b).normalize(); _b.crossVectors(_c, _a);
    _m.makeBasis(_a, _b, _c); maan.quaternion.setFromRotationMatrix(_m);
    maan.visible = S.maanZichtbaar;
    /* banen */
    aardBaan.scale.setScalar(C.Ds); aardBaan.visible = S.stand === 'seizoenen';
    const pos = maanBaan.geometry.attributes.position, ti = tanI();
    for (let k = 0; k < 256; k++) { const lam = k / 256 * 2 * Math.PI, b = Math.atan(ti * Math.sin(lam - S.knoop));
      eclNaarScene(Math.cos(b) * Math.cos(lam) * C.Dm, Math.cos(b) * Math.sin(lam) * C.Dm, Math.sin(b) * C.Dm, _a); pos.setXYZ(k, _a.x, _a.y, _a.z); }
    pos.needsUpdate = true; maanBaan.position.copy(P.aarde); maanBaan.visible = S.maanZichtbaar;
    vlakGroep.position.copy(P.aarde); vlakGroep.scale.setScalar(C.Dm * 1.35); vlakGroep.visible = S.vlak;
    as.visible = S.aardas; cirkelNL.visible = cirkelNK.visible = evenaar.visible = S.cirkels;
    /* waarnemer */
    lokaal(S.lat, S.lon, _a); stip.position.copy(_a).multiplyScalar(1.004); stipRing.position.copy(_a).multiplyScalar(1.006); stipRing.quaternion.setFromUnitVectors(_b.set(0, 0, 1), _a);
    stip.visible = stipRing.visible = (S.inzet !== null && S.stand === 'verduistering') || S.stand === 'dagnacht' || S.toonStip;
    aarde.updateMatrixWorld(true); P.jij.copy(_a).multiplyScalar(1.004).applyMatrix4(aardeMesh.matrixWorld);
    /* shaders */
    for (const mat of [aardeMat, wolkMat]) { const u = mat.uniforms; u.zonP.value.copy(P.zon); u.zonR.value = C.Rs; u.occP.value.copy(S.maanZichtbaar ? P.maan : _b.set(1e9, 0, 0)); u.occR.value = S.maanZichtbaar ? RM : 0; }
    { const u = maanMat.uniforms; u.zonP.value.copy(P.zon); u.zonR.value = C.Rs; u.occP.value.copy(P.aarde); u.occR.value = 1; u.aardeP.value.copy(P.aarde); }
    zetKegels();
  }

  /* kegels: kernschaduw en halfschaduw van de maan (zonsverduistering) of van de aarde (maansverduistering) */
  function zetKegels() {
    const toon = S.kegels && S.stand === 'verduistering' && S.maanZichtbaar;
    kern.visible = half.visible = toon; LB.kern.hidden = LB.half.hidden = true;
    if (!toon) return;
    const C = S.C, zonsv = S.soort !== 'maan';
    const O = zonsv ? P.maan : P.aarde, r = zonsv ? RM : 1;
    const ax = _a.subVectors(O, P.zon); const d = ax.length(); ax.normalize();
    const Lk = r * d / (C.Rs - r);                                  // lengte kernschaduw
    const lengte = zonsv ? C.Dm * 1.25 : C.Dm * 1.45;
    const lk = Math.min(Lk, lengte);
    const rEind = r * (1 - lk / Lk);
    zetCilinder(kern, O, ax, r, rEind, lk);
    const rh = r + lengte * (C.Rs + r) / d;
    zetCilinder(half, O, ax, r, rh, lengte);
    S._kegel = {O: O.clone(), ax: ax.clone(), lk, lengte, rEind, rh};
  }
  const _y = new THREE.Vector3(0, 1, 0);
  function zetCilinder(m, O, ax, r0, r1, len) {
    const g = m.geometry, p = g.attributes.position;
    if (!g.userData.y) g.userData.y = Float32Array.from({length: p.count}, (_, i) => p.getY(i));
    for (let i = 0; i < p.count; i++) {
      const top = g.userData.y[i] > 0, x = p.getX(i), z = p.getZ(i), f = Math.hypot(x, z) || 1, rr = top ? r0 : Math.max(r1, 1e-4);
      p.setXYZ(i, x / f * rr, top ? 0 : -len, z / f * rr);
    }
    p.needsUpdate = true; g.computeBoundingSphere();
    m.position.copy(O); m.quaternion.setFromUnitVectors(_y, _b.copy(ax).negate());
  }

  /* licht op een plek op aarde (0 = donker, 1 = volle zon) en hoogte van de zon */
  function lichtOp(p) {
    const C = S.C;
    const ts = _a.subVectors(P.zon, p), ds = ts.length(); ts.normalize();
    const n = _c.subVectors(p, P.aarde).normalize();
    const hoogte = Math.asin(Math.max(-1, Math.min(1, n.dot(ts))));
    if (!S.maanZichtbaar) return {bedekt: 0, hoogte};
    const to = _b.subVectors(P.maan, p), dO = to.length(); to.normalize();
    const sep = Math.atan2(ts.clone().cross(to).length(), ts.dot(to));
    return {bedekt: dekking(Math.asin(C.Rs / ds), Math.asin(RM / dO), sep), hoogte};
  }
  /* deel van de maanschijf dat in de kernschaduw van de aarde ligt */
  function maanInSchaduw() {
    const C = S.C;
    const ax = _a.subVectors(P.aarde, P.zon); const D = ax.length(); ax.normalize();
    const rel = _b.subVectors(P.maan, P.aarde), x = rel.dot(ax);
    if (x <= 0) return 0;
    const afstand = rel.addScaledVector(ax, -x).length();          // afstand van het midden van de maan tot de as
    const rKern = 1 - x * (C.Rs - 1) / D;                          // straal van de kernschaduw op die afstand
    return rKern <= 0 ? 0 : dekking(RM, rKern, afstand);
  }

  /* camera */
  const camOff = new THREE.Vector3(), _t = new THREE.Vector3();
  /* afstand waarop een bol met straal R net in beeld past */
  function pas(R) {
    const v = camera.fov / 2 * D2R, h = Math.atan(Math.tan(v) * camera.aspect);
    return R / Math.sin(Math.min(v, h));
  }
  function beginbeeld(stand = S.stand) {
    maat();
    const C = doelLay();
    if (stand === 'seizoenen') { S.volg = 'zon'; controls.target.set(0, 0, 0); camera.position.set(C.Ds * .18, C.Ds * .62, C.Ds * 1.35).setLength(pas(C.Ds * 1.08)); }
    else {
      S.volg = 'aarde';
      const ls = zonLengte(S.jd); eclNaarScene(-Math.cos(ls), -Math.sin(ls), 0, _a);      // richting zon → aarde
      eclNaarScene(-Math.sin(ls), Math.cos(ls), 0, _b);                                     // dwars
      if (stand === 'dagnacht') camOff.copy(_b).multiplyScalar(2.6).addScaledVector(_a, -1.4).add(_c.set(0, 1.2, 0)).setLength(pas(1.45));
      else if (stand === 'fasen') camOff.set(0, C.Dm * 1.9, 0).addScaledVector(_b, C.Dm * .35).setLength(pas(C.Dm * 1.12));
      else camOff.copy(_b).multiplyScalar(C.Dm * 1.6).addScaledVector(_a, C.Dm * .2).add(_c.set(0, C.Dm * .5, 0)).setLength(pas(C.Dm * .78));
      /* bij een verduistering kijkt de camera naar een punt tussen aarde en maan */
      const midden = _t.copy(P.aarde);
      if (stand === 'verduistering') midden.addScaledVector(_a, S.soort === 'maan' ? C.Dm * .45 : -C.Dm * .45);
      controls.target.copy(midden); camera.position.copy(midden).add(camOff);
      /* zon altijd links in beeld: anders spiegelen */
      if (stand !== 'fasen') { camera.lookAt(midden); camera.updateMatrixWorld(); const z = _c.copy(P.zon).project(camera);
        if (z.x > 0) { camOff.addScaledVector(_b, -2 * camOff.dot(_b)); camera.position.copy(controls.target).add(camOff); } }
    }
    controls.update(); teken();
  }
  function bovenNoordpool() {
    S.volg = 'aarde'; eqNaarScene(0, 0, 1, _a);
    controls.target.copy(P.aarde); camera.position.copy(P.aarde).addScaledVector(_a, 4.2).add(_b.set(.001, 0, 0)); controls.update(); teken();
  }
  let vorigeAarde = new THREE.Vector3();

  /* tekenen */
  let breed = 1, hoog = 1;
  function maat() {
    const r = houder.getBoundingClientRect(); breed = Math.max(10, r.width); hoog = Math.max(10, r.height);
    renderer.setSize(breed, hoog, false); camera.aspect = breed / hoog; camera.updateProjectionMatrix(); teken();
  }
  new ResizeObserver(maat).observe(houder);
  let vuil = true;
  function teken() { vuil = true; }
  function render() {
    plaats();
    /* camera volgt de aarde */
    if (S.volg === 'aarde') { _t.subVectors(P.aarde, vorigeAarde); camera.position.add(_t); controls.target.add(_t); }
    vorigeAarde.copy(P.aarde);
    controls.update();
    renderer.setScissorTest(false); renderer.setViewport(0, 0, breed, hoog); renderer.setClearColor(0x05070f, 1); renderer.clear();
    renderer.render(scene, camera);
    labels();
    inzet();
    vuil = false;
  }
  const _p = new THREE.Vector3();
  function zetLabel(el, v, aan, dy = 0, rand = false) {
    if (!aan) { el.hidden = true; return; }
    _p.copy(v).project(camera);
    const buiten = _p.z > 1 || Math.abs(_p.x) > 1.05 || Math.abs(_p.y) > 1.05;
    if (buiten && !rand) { el.hidden = true; return; }
    el.hidden = false;
    if (buiten) {                                  /* buiten beeld: pijl aan de rand in de richting van het hemellichaam */
      const cam = _q.copy(camera.quaternion).invert(), r = _b.copy(v).sub(camera.position).applyQuaternion(cam);
      const ang = Math.atan2(r.y, r.x), kx = Math.cos(ang), ky = Math.sin(ang), s = Math.min((breed / 2 - 50) / Math.abs(kx || 1e-6), (hoog / 2 - 20) / Math.abs(ky || 1e-6));
      const pijl = Math.abs(kx) > Math.abs(ky) ? (kx < 0 ? '← ' : '') : (ky > 0 ? '↑ ' : '↓ ');
      el.textContent = pijl + el.dataset.naam + (Math.abs(kx) > Math.abs(ky) && kx > 0 ? ' →' : '');
      el.classList.add('rand'); el.style.transform = `translate(${breed / 2 + kx * s - 30}px,${hoog / 2 - ky * s - 10}px)`; return;
    }
    if (el.classList.contains('rand')) { el.classList.remove('rand'); el.textContent = el.dataset.naam; }
    el.style.transform = `translate(${(_p.x + 1) / 2 * breed + 8}px,${(1 - _p.y) / 2 * hoog - 10 + dy}px)`;
  }
  function labels() {
    const C = S.C;
    zetLabel(LB.zon, _a.copy(P.zon).add(_b.set(0, C.Rs, 0)), S.namen, 0, true);
    zetLabel(LB.aarde, _a.copy(P.aarde).add(_b.set(0, 1.05, 0)), S.namen);
    zetLabel(LB.maan, _a.copy(P.maan).add(_b.set(0, RM * 1.1, 0)), S.namen && S.maanZichtbaar);
    zetLabel(LB.jij, P.jij, S.namen && stip.visible && _a.subVectors(camera.position, P.jij).dot(_b.subVectors(P.jij, P.aarde)) > 0);
    if (S.namen && kern.visible && S._kegel) {
      const k = S._kegel;
      zetLabel(LB.kern, _a.copy(k.O).addScaledVector(k.ax, k.lk * .55), true);
      zetLabel(LB.half, _a.copy(k.O).addScaledVector(k.ax, k.lengte * .8).add(_b.set(0, -(k.rh * .8), 0)), true);
    }
  }

  /* het kleine beeld: zo zie je de zon of de maan vanaf jouw plek */
  const luchtKleur = new THREE.Color();
  function inzet() {
    if (!S.inzet) { inzetRand.hidden = true; return; }
    const doel = S.inzet === 'zon' ? P.zon : P.maan, r = S.inzet === 'zon' ? S.C.Rs : RM;
    const fasen = S.stand === 'fasen';
    const n = fasen ? _c.subVectors(P.maan, P.aarde).normalize() : _c.subVectors(P.jij, P.aarde).normalize();
    const oog = fasen ? _a.copy(P.aarde).addScaledVector(n, 1.01) : _a.copy(P.jij).addScaledVector(n, .006);
    const dir = _b.subVectors(doel, oog); const d = dir.length(); dir.normalize();
    const hoogte = Math.asin(n.dot(dir));
    const ang = Math.asin(Math.min(1, r / d));
    kijker.fov = Math.min(60, 2 * Math.atan(Math.tan(ang) * (S.inzet === 'zon' ? 2.3 : 2.1)) / D2R);
    kijker.aspect = 1; kijker.updateProjectionMatrix();
    kijker.position.copy(oog); kijker.up.copy(n); kijker.lookAt(doel);
    const z = Math.round(Math.min(breed, hoog) * (breed < 520 ? .4 : .38)), x = 10, y = hoog - z - 10;
    inzetRand.hidden = false; inzetRand.style.cssText = `left:${x - 2}px;top:${y - 2}px;width:${z}px;height:${z}px`;
    const L = fasen ? {bedekt: 0, hoogte: -1} : lichtOp(P.jij);   // schijngestalten: nachtlucht
    if (fasen) kijker.up.set(0, 1, 0), kijker.lookAt(doel);
    let tekst = '';
    if (hoogte < -.01) {
      luchtKleur.setRGB(.02, .03, .07); tekst = S.inzet === 'zon' ? 'Hier staat de zon onder de horizon.' : 'Hier staat de maan onder de horizon.';
    } else if (S.inzet === 'zon') {
      const f = (1 - L.bedekt) * Math.min(1, Math.max(0, L.hoogte * 4 + .2));
      luchtKleur.setRGB(.02 + .30 * f, .04 + .50 * f, .10 + .78 * f);
    } else {
      const f = Math.min(1, Math.max(0, L.hoogte * 4 + .2));
      luchtKleur.setRGB(.02 + .30 * f, .03 + .48 * f, .08 + .75 * f);
    }
    inzetRand.querySelector('.inzet-m').textContent = tekst;
    const dpr = renderer.getPixelRatio();
    renderer.setScissorTest(true); renderer.setScissor(x, hoog - y - z, z, z); renderer.setViewport(x, hoog - y - z, z, z);
    renderer.setClearColor(luchtKleur, 1); renderer.clear();
    if (hoogte >= -.01) { aardeMesh.visible = false; wolken.visible = false; renderer.render(scene, kijker); aardeMesh.visible = true; wolken.visible = true; }
    renderer.setScissorTest(false);
  }

  /* klikken op de aarde kiest de plek van "jij" */
  const ray = new THREE.Raycaster(), muis = new THREE.Vector2(); let neer = null;
  canvas.addEventListener('pointerdown', e => { neer = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!neer || Math.hypot(e.clientX - neer[0], e.clientY - neer[1]) > 6 || !opties.opPlek || !stip.visible) return;
    const r = canvas.getBoundingClientRect(); muis.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(muis, camera); ray.layers.set(0);
    const hit = ray.intersectObject(aardeMesh, false)[0]; if (!hit) return;
    const l = aardeMesh.worldToLocal(hit.point.clone()).normalize();
    opties.opPlek(Math.asin(l.y) / D2R, Math.atan2(-l.z, l.x) / D2R);
  });

  /* lus */
  document.addEventListener('visibilitychange', () => { S.zichtbaar = !document.hidden; });
  let vorige = performance.now();
  function lus(nu) {
    requestAnimationFrame(lus);
    const dt = Math.min(.1, (nu - vorige) / 1000); vorige = nu;
    if (!S.zichtbaar || !S.actief) return;
    if (opties.opFrame) opties.opFrame(dt);
    /* schaal en helling vloeiend laten veranderen */
    const doel = doelLay(), k = RM_RED ? 1 : 1 - Math.exp(-dt * 3.2);
    let beweegt = false;
    for (const key of ['Dm', 'Ds', 'Rs']) { const a = Math.log(S.C[key]), b = Math.log(doel[key]); if (Math.abs(a - b) > 1e-4) { S.C[key] = Math.exp(a + (b - a) * k); beweegt = true; } else S.C[key] = doel[key]; }
    if (Math.abs(S.schuin - S.schuinDoel) > 1e-3) { S.schuin += (S.schuinDoel - S.schuin) * k; beweegt = true; } else S.schuin = S.schuinDoel;
    if (beweegt && S.volg === 'aarde') { const f = Math.pow(S.C.Dm / S._dmVorig || 1, 1); camOff.subVectors(camera.position, controls.target); if (S.stand !== 'dagnacht') camera.position.copy(controls.target).addScaledVector(camOff, f); }
    S._dmVorig = S.C.Dm;
    if (beweegt || vuil || controls.enableDamping) render();
  }
  S._dmVorig = S.C.Dm;
  plaats(); vorigeAarde.copy(P.aarde); beginbeeld();
  maat(); requestAnimationFrame(lus);

  const api = {
    S, P,
    stand(s) {
      S.stand = s; S.draaiAnker = null;
      S.maanZichtbaar = s === 'fasen' || s === 'verduistering';
      S.vlak = s === 'verduistering'; S.aardas = s === 'seizoenen' || s === 'dagnacht'; S.cirkels = s === 'seizoenen';
      if (s !== 'verduistering' && s !== 'fasen') S.inzet = null;
      controls.minDistance = s === 'seizoenen' ? 1.5 : 1.3;
      LB.jij.textContent = LB.jij.dataset.naam = s === 'dagnacht' ? 'Nederland' : 'Jij';
      S.C = {...doelLay()}; S._dmVorig = S.C.Dm;          // nieuw onderdeel: meteen op de goede schaal
      plaats(); vorigeAarde.copy(P.aarde); beginbeeld(s);
    },
    tijd(jd) { if (jd === undefined) return S.jd; S.jd = jd; teken(); },
    echt(aan) { if (aan === undefined) return !!S.echtDoel; S.echtDoel = aan ? 1 : 0; if (RM_RED) S.C = {...doelLay()}; teken(); },
    schuin(aan) { S.schuinDoel = aan ? 1 : 0; if (RM_RED) S.schuin = S.schuinDoel; teken(); },
    kegels(aan) { S.kegels = aan; teken(); },
    namen(aan) { S.namen = aan; teken(); },
    plekNaam(t) { LB.jij.textContent = t; LB.jij.dataset.naam = t; },
    inzet(soort, titel) { S.inzet = soort; inzetRand.querySelector('.inzet-t').textContent = titel || ''; teken(); },
    plek(lat, lon) { S.lat = lat; S.lon = lon; teken(); },
    knoop(rad) { if (rad === undefined) return S.knoop; S.knoop = rad; teken(); },
    actief(aan) { S.actief = aan; if (aan) teken(); },
    /* verduistering opzetten: soort 'zon' of 'maan', g = afstand van de schaduw-as tot het midden van de aarde (in aardstralen) */
    scenario(soort, g, rond) {
      const jd0 = nieuweMaan(rond || S.jd, soort === 'maan');
      const lam = zonLengte(jd0) + maanFase(jd0);
      S.knoop = lam - Math.asin(Math.max(-1, Math.min(1, g / TAN_I)));
      S.jd = jd0; S.draaiAnker = jd0; teken(); return jd0;
    },
    soort(s) { S.soort = s; teken(); },
    toonStip(aan) { S.toonStip = aan; teken(); },
    /* plek op aarde die het dichtst bij de schaduw-as ligt (aan de kant van de zon of de maan) */
    middenSchaduw(soort) {
      plaats();
      let p;
      if (soort === 'zon') {
        const ax = _a.subVectors(P.maan, P.zon).normalize(), rel = _b.subVectors(P.aarde, P.maan);
        const t = rel.dot(ax); const dichtst = _c.copy(P.maan).addScaledVector(ax, t).sub(P.aarde);
        const q = dichtst.length();
        /* raakt de as de aarde niet, kies dan een plek tussen de as en het punt onder de zon (zon 30° hoog) */
        p = q < 1 ? dichtst.clone().addScaledVector(ax, -Math.sqrt(1 - q * q)) : dichtst.clone().normalize().multiplyScalar(Math.cos(Math.PI / 6)).addScaledVector(ax, -Math.sin(Math.PI / 6));
      } else p = _a.subVectors(P.maan, P.aarde).normalize().clone();
      const l = p.normalize().applyQuaternion(_q.copy(aardeDraai.quaternion).invert());
      return [Math.asin(l.y) / D2R, Math.atan2(-l.z, l.x) / D2R];
    },
    licht() { plaats(); return lichtOp(P.jij); },
    maanInSchaduw() { plaats(); return maanInSchaduw(); },
    /* hoogte van de zon (graden) op een plek */
    zonHoogte(lat, lon) { plaats(); lokaal(lat, lon, _a).applyQuaternion(aardeDraai.quaternion); const s = _b.subVectors(P.zon, P.aarde).normalize(); return Math.asin(_a.dot(s)) / D2R; },
    afstandKm() { return {maan: S.C.Dm * 6371, zon: S.C.Ds * 6371}; },
    beginbeeld() { beginbeeld(); }, bovenNoordpool,
    /* zon en aarde samen in beeld (zon op de achtergrond) */
    zonBeeld() {
      S.cirkels = false; S.aardas = false; S.volg = 'aarde';
      const r = _a.subVectors(P.aarde, P.zon).normalize(), dw = _b.set(-r.z, 0, r.x);
      controls.target.copy(P.aarde).lerp(P.zon, .45);
      camera.position.copy(P.aarde).addScaledVector(r, 7).addScaledVector(dw, 5).add(_c.set(0, 3, 0)); controls.update(); teken();
    },
    vanOpzij() {
      S.volg = 'aarde'; const ls = zonLengte(S.jd); eclNaarScene(-Math.sin(ls), Math.cos(ls), 0, _b);
      camOff.copy(_b).multiplyScalar(S.C.Dm * 1.9).add(_c.set(0, S.C.Dm * .12, 0)).setLength(pas(S.C.Dm * 1.1));
      controls.target.copy(P.aarde); camera.position.copy(P.aarde).add(camOff); controls.update(); teken();
    },
    teken, render,
    canvas
  };
  return api;
}
