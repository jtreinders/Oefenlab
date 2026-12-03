/* =====================================================================
   Bindingen en roosters – het 3D-beeld (three.js 0.160)
   toon(id): bouwt het rooster uit model.js · fase(0|1|2): vast, vloeibaar, gas
   schuif(): verschuif de bovenste helft · cel(aan): eenheidscel · pauze(aan)
   ===================================================================== */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import * as M from './model.js';

const S = 1 / 100;                      // 100 pm = 1 eenheid in de scène
const BOL = 0.62, BOL_ROOSTER = 0.5;   // metaal- en ionroosters: kleinere bollen, zodat je de lagen ziet                       // bollen kleiner dan de echte straal, zodat je in het rooster kijkt
const minder = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

let renderer = null, scene, camera, controls, groep, stage, klok, werkt = false;
let deel = [], banden = [], bruggen = [], elek = [], celLijn = null, stof = null, R = null;
let doelFase = 0, faseF = 0, schuifT = -1, schuifRicht = 1, gepauzeerd = false, celAan = false, grens = null, midY = 0, schuifL = 1;
const BOLGEO = new THREE.SphereGeometry(1, 24, 16), CILGEO = new THREE.CylinderGeometry(1, 1, 1, 10), PUNTGEO = new THREE.SphereGeometry(1, 8, 6);
const mats = {};
const mat = (kleur, extra = {}) => mats[kleur + JSON.stringify(extra)] ||= new THREE.MeshStandardMaterial({color: kleur, roughness: .45, metalness: 0, ...extra});

export function start(el) {
  stage = el;
  try {
    renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
  } catch (e) { renderer = null; }
  if (!renderer || !renderer.getContext()) { stage.insertAdjacentHTML('beforeend', '<div class="stage-msg"><div>Je browser kan geen 3D-beeld tonen. De tekst en de oefeningen werken wel.</div></div>'); return false; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  stage.prepend(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(35, 1, .1, 400);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9a9a8a, 1.6));
  const zon = new THREE.DirectionalLight(0xffffff, 1.6); zon.position.set(5, 8, 6); scene.add(zon);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false; controls.autoRotateSpeed = 1.1;
  controls.autoRotate = !minder();
  klok = new THREE.Clock();
  new ResizeObserver(maat).observe(stage); maat();
  werkt = true; renderer.setAnimationLoop(stap);
  return true;
}
function maat() {
  if (!renderer) return;
  const w = stage.clientWidth || 300, h = stage.clientHeight || 300;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); pasIn();
}
function pasIn() {
  if (!grens) return;
  const r = grens.getBoundingSphere(new THREE.Sphere()).radius * 1.05;
  const fov = camera.fov * Math.PI / 180, fovH = 2 * Math.atan(Math.tan(fov / 2) * camera.aspect);
  const d = r / Math.sin(Math.min(fov, fovH) / 2);
  const richt = camera.position.clone().sub(controls.target); if (richt.lengthSq() < 1e-6) richt.set(.45, .38, 1.4);
  camera.position.copy(richt.setLength(d)); controls.target.set(0, 0, 0); controls.update();
}

/* ---------- een rooster bouwen ---------- */
export function toon(id) {
  if (!werkt) return;
  zijaanzicht(false);
  if (groep) { scene.remove(groep); groep.traverse(o => o.geometry && o.geometry !== BOLGEO && o.geometry !== CILGEO && o.geometry !== PUNTGEO && o.geometry.dispose()); }
  groep = new THREE.Group(); scene.add(groep);
  stof = M.stof(id); R = M.rooster(id);
  deel = []; banden = []; bruggen = []; elek = []; celLijn = null;
  doelFase = faseF = 0; schuifT = -1;
  // model (x, y, z) → scène (x, z, y): de z-as van het model wordt "omhoog"
  const pos = R.deeltjes.map(d => new THREE.Vector3(d.p[0] * S, d.p[2] * S, d.p[1] * S));
  const box = new THREE.Box3().setFromPoints(pos), mid = box.getCenter(new THREE.Vector3());
  pos.forEach(p => p.sub(mid)); grens = box.clone().translate(mid.clone().negate());
  midY = 0;
  // componenten: atomen die met atoombindingen verbonden zijn (een molecuul) bewegen samen
  const netwerk = stof.soort.startsWith('atoomrooster'), ouder = pos.map((_, i) => i);
  const vind = i => ouder[i] === i ? i : (ouder[i] = vind(ouder[i]));
  if (!netwerk) for (const [i, j] of R.bindingen) ouder[vind(i)] = vind(j);
  const comp = new Map();
  pos.forEach((p, i) => { const k = vind(i); if (!comp.has(k)) comp.set(k, {leden: [], c: new THREE.Vector3()}); comp.get(k).leden.push(i); });
  for (const c of comp.values()) {
    c.leden.forEach(i => c.c.add(pos[i])); c.c.divideScalar(c.leden.length);
    const rnd = () => new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5);
    c.vl = c.c.clone().multiplyScalar(.28).add(rnd().multiplyScalar(.9));
    c.gas = c.c.clone().multiplyScalar(1.7).add(rnd().multiplyScalar(3));
    c.fase = Math.random() * 6.3; c.as = rnd().normalize();
  }
  R.deeltjes.forEach((d, i) => {
    const t = M.DEELTJES[d.t], m = new THREE.Mesh(BOLGEO, mat(t.kleur));
    m.scale.setScalar(t.r * S * (R.bindingen.length ? BOL : BOL_ROOSTER)); m.position.copy(pos[i]); groep.add(m);
    deel.push({m, base: pos[i].clone(), comp: comp.get(vind(i)), t: d.t});
  });
  for (const [i, j] of R.bindingen) { const m = new THREE.Mesh(CILGEO, mat('#5b6558')); groep.add(m); banden.push({m, i, j}); }
  for (const [i, j] of R.hbrug || []) {
    const punten = [1, 2, 3, 4].map(() => { const p = new THREE.Mesh(PUNTGEO, mat('#1f8fb4', {transparent: true})); p.scale.setScalar(.07); groep.add(p); return p; });
    bruggen.push({punten, i, j});
  }
  if (R.elektronen) {
    const b = grens.clone().expandByScalar(.3);
    for (let k = 0; k < 70; k++) {
      const m = new THREE.Mesh(PUNTGEO, mat('#1f5fae', {emissive: '#1f5fae', emissiveIntensity: .5}));
      m.scale.setScalar(M.DEELTJES.e.r * S); groep.add(m);
      const p = new THREE.Vector3(THREE.MathUtils.lerp(b.min.x, b.max.x, Math.random()), THREE.MathUtils.lerp(b.min.y, b.max.y, Math.random()), THREE.MathUtils.lerp(b.min.z, b.max.z, Math.random()));
      const v = new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).setLength(1.2 + Math.random());
      m.position.copy(p); elek.push({m, p, v, b});
    }
  }
  // eenheidscel: de kubus van (0,0,0) tot (a,a,a) in het model
  const a = R.a || (id === 'diamant' ? 356.7 : null);
  if (a) {
    const g = new THREE.EdgesGeometry(new THREE.BoxGeometry(a * S, a * S, a * S));
    celLijn = new THREE.LineSegments(g, new THREE.LineBasicMaterial({color: '#6d28d9'}));
    celLijn.position.set(a / 2 * S - mid.x, a / 2 * S - mid.y, a / 2 * S - mid.z); groep.add(celLijn);
  }
  schuifL = stof.schuif ? (stof.schuif === 'zout' ? R.a / 2 : R.a) * S : 1;
  zetCel(celAan); plaats(0); pasIn();
}
export const heeftCel = () => !!celLijn;
export const kanSchuiven = () => !!stof?.schuif;
export function zetCel(aan) { celAan = aan; if (celLijn) celLijn.visible = aan && faseF < .05 && schuifT < 0; }
export function fase(f) { doelFase = f; if (f) schuifT = -1; if (minder()) faseF = f; zetCel(celAan); }
export function pauze(aan) { gepauzeerd = aan; if (controls) controls.autoRotate = !aan && !zij && !minder(); }
export function draai(stapje) {
  if (!werkt) return;
  const v = camera.position.clone().sub(controls.target); v.applyAxisAngle(new THREE.Vector3(0, 1, 0), stapje); camera.position.copy(controls.target).add(v); controls.update();
}
/* verschuiven: geeft terug wat er gebeurt ('heel', 'stroef' of 'breekt') */
export function schuif() {
  if (!stof?.schuif) return null;
  if (schuifT >= 0) { schuifT = -1; plaats(0); zetCel(celAan); zijaanzicht(false); return 'terug'; }
  doelFase = faseF = 0; schuifT = minder() ? 1 : 0; zetCel(celAan); zijaanzicht(true);
  return stof.schuif === 'zout' ? 'breekt' : stof.schuif === 'legering' ? 'stroef' : 'heel';
}
export const isVerschoven = () => schuifT >= 0;
/* bij verschuiven: recht van voren kijken en niet draaien, zodat je de lagen ziet schuiven */
let zij = false;
function zijaanzicht(aan) {
  if (!werkt || aan === zij) return; zij = aan;
  controls.autoRotate = !aan && !gepauzeerd && !minder();
  if (aan) { const d = camera.position.distanceTo(controls.target) * 1.3; camera.position.set(.12 * d, .1 * d, d); controls.update(); }
  else pasIn();
}

/* ---------- elke beeldverversing ---------- */
const tmp = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
function cil(m, a, b, r) {
  tmp.subVectors(b, a); const l = tmp.length();
  m.position.copy(a).addScaledVector(tmp, .5); m.scale.set(r, l, r); m.quaternion.setFromUnitVectors(Y, tmp.normalize());
}
let tijd = 0;
function stap() {
  const dt = Math.min(.05, klok.getDelta());
  if (document.hidden) return;
  // pauzeren stopt draaien, trillen en elektronen; een knop die je zelf indrukt (toestand, verschuiven) werkt wel
  if (!gepauzeerd) tijd += dt;
  let beweegt = !gepauzeerd;
  if (faseF !== doelFase) { const d = doelFase - faseF, s = Math.sign(d) * dt * 1.2; faseF = Math.abs(s) >= Math.abs(d) ? doelFase : faseF + s; zetCel(celAan); beweegt = true; }
  if (schuifT >= 0 && schuifT < 1) { schuifT = Math.min(1, schuifT + dt / (stof.schuif === 'legering' ? 4.5 : 2.2)); beweegt = true; }
  if (!gepauzeerd && !minder()) for (const e of elek) {
    e.p.addScaledVector(e.v, dt);
    for (const k of ['x', 'y', 'z']) if (e.p[k] < e.b.min[k] || e.p[k] > e.b.max[k]) { e.v[k] *= -1; e.p[k] = THREE.MathUtils.clamp(e.p[k], e.b.min[k], e.b.max[k]); }
    e.m.position.copy(e.p);
  }
  if (beweegt && deel.length) plaats(tijd);
  controls.update(); renderer.render(scene, camera);
}
function plaats(t) {
  const f = faseF, w1 = Math.min(1, f), w2 = Math.max(0, f - 1), tril = minder() ? 0 : .08 + .25 * w1 + .2 * w2;
  // verschuiven
  let sx = 0, sy = 0, jit = 0;
  if (schuifT >= 0) {
    const s = schuifT, glad = x => x * x * (3 - 2 * x);
    if (stof.schuif === 'zout') { sx = glad(Math.min(1, s * 2)) * schuifL / 2; sy = s > .5 ? glad((s - .5) * 2) * schuifL * .45 : 0; }
    else { sx = glad(s) * schuifL / 2; if (stof.schuif === 'legering' && s < 1) jit = .05 * Math.sin(t * 40); }
  }
  for (const d of deel) {
    const c = d.comp, p = d.m.position.copy(d.base);
    if (f > 0) {
      p.addScaledVector(c.vl, w1).addScaledVector(c.gas, w2);
      const a = Math.sin(t * 2.1 + c.fase) * tril, b = Math.cos(t * 1.7 + c.fase * 1.3) * tril;
      p.x += a * c.as.x + b * c.as.z; p.y += a * c.as.y; p.z += b * c.as.x + a * c.as.z;
    } else if (tril && schuifT < 0) p.addScaledVector(c.as, Math.sin(t * 3 + c.fase) * .02);
    if (schuifT >= 0) { const boven = d.base.y > midY + 1e-3 ? 1 : -1; p.x += boven * (sx + jit); p.y += boven * sy; }
  }
  const netwerk = stof.soort.startsWith('atoomrooster'), toonBand = !netwerk || f < .3;
  for (const b of banden) { b.m.visible = toonBand; if (toonBand) cil(b.m, deel[b.i].m.position, deel[b.j].m.position, .055); }
  const zicht = f <= 1 ? 1 - .7 * f : .3 * (2 - f);
  for (const b of bruggen) {
    const a = deel[b.i].m.position, c = deel[b.j].m.position, ver = a.distanceTo(c);
    b.punten.forEach((p, k) => { p.position.lerpVectors(a, c, (k + 1) / 5); p.material.opacity = zicht; p.visible = zicht > .02 && ver < 4; });
  }
}
/* wat zit er in het beeld (voor de legenda) */
export function inhoud() {
  if (!R) return {soorten: [], banden: false, bruggen: false, elektronen: false};
  return {soorten: [...new Set(R.deeltjes.map(d => d.t))], banden: R.bindingen.length > 0, bruggen: (R.hbrug || []).length > 0, elektronen: !!R.elektronen};
}
export const actief = () => werkt;
