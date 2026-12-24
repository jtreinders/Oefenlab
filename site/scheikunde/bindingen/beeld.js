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
let molDraai = null, deel = [], banden = [], bruggen = [], elek = [], celLijn = null, stof = null, R = null, molModus = false, ladAan = true, parenAan = true, molDelen = {lad: [], paren: [], pijl: null};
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
  molModus = !!M.mol(id);
  stof = molModus ? {id, naam: M.mol(id).naam, soort: 'molecuul'} : M.stof(id); R = molModus ? M.molecuul(id) : M.rooster(id);
  molDelen = {lad: [], paren: [], pijl: null};
  deel = []; banden = []; bruggen = []; elek = []; celLijn = null;
  doelFase = faseF = 0; schuifT = -1;
  // model (x, y, z) → scène (x, z, y): de z-as van het model wordt "omhoog"
  const pos = R.deeltjes.map(d => new THREE.Vector3(d.p[0] * S, d.p[2] * S, d.p[1] * S));
  // een dipoolmolecuul rechtop zetten: de dipool verticaal
  molDraai = new THREE.Quaternion();
  if (molModus && R.dipool) { const d = new THREE.Vector3(R.dipool[0], R.dipool[2], R.dipool[1]).normalize(); molDraai.setFromUnitVectors(d, new THREE.Vector3(0, d.y < -1e-6 ? -1 : 1, 0)); pos.forEach(p => p.applyQuaternion(molDraai)); }
  const box = new THREE.Box3().setFromPoints(pos), mid = box.getCenter(new THREE.Vector3());
  pos.forEach(p => p.sub(mid)); grens = box.clone().translate(mid.clone().negate());
  midY = 0;
  // componenten: atomen die met atoombindingen verbonden zijn (een molecuul) bewegen samen
  if (molModus) { grens.expandByScalar(.6); bouwMolecuul(pos); pasIn(); return; }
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
/* een los molecuul: bindingen (ook dubbel en drievoudig), vrije elektronenparen, δ+ en δ−, dipoolpijl */
function bouwMolecuul(pos) {
  R.deeltjes.forEach((d, i) => {
    const t = M.DEELTJES[d.t], m = new THREE.Mesh(BOLGEO, mat(t.kleur));
    m.scale.setScalar(Math.max(.17, t.r * S * .5)); m.position.copy(pos[i]); groep.add(m); deel.push({m, base: pos[i].clone(), t: d.t});
  });
  for (const [i, j, orde = 1] of R.bindingen) {
    const a = pos[i], b = pos[j], as = b.clone().sub(a).normalize();
    const loodrecht = new THREE.Vector3().crossVectors(as, Math.abs(as.y) > .9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize();
    for (let k = 0; k < orde; k++) {
      const v = loodrecht.clone().multiplyScalar((k - (orde - 1) / 2) * .16), m = new THREE.Mesh(CILGEO, mat('#5b6558'));
      cil(m, a.clone().add(v), b.clone().add(v), orde > 1 ? .04 : .055); groep.add(m);
    }
  }
  const midden = pos[0];
  for (const p of R.vrijeParen) {
    const d = new THREE.Vector3(p[0], p[2], p[1]).normalize().applyQuaternion(molDraai), m = new THREE.Mesh(BOLGEO, mat('#8fb0dd', {transparent: true, opacity: .5, depthWrite: false}));
    m.scale.set(.16, .34, .16); m.quaternion.setFromUnitVectors(Y, d); m.position.copy(midden).addScaledVector(d, .5); groep.add(m); molDelen.paren.push(m);
    for (const z of [-1, 1]) { const e = new THREE.Mesh(PUNTGEO, mat('#1f5fae')); e.scale.setScalar(.06); const q = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > .9 ? new THREE.Vector3(1, 0, 0) : Y).normalize(); e.position.copy(midden).addScaledVector(d, .62).addScaledVector(q, z * .07); groep.add(e); molDelen.paren.push(e); }
  }
  R.ladingen.forEach((l, i) => {
    if (!l) return;
    const uit = i ? pos[i].clone().sub(midden).normalize() : new THREE.Vector3(.85, .2, .5).normalize();
    const sp = tekstSprite(l < 0 ? 'δ−' : 'δ+', l < 0 ? '#b3261e' : '#1d4fd8');
    sp.position.copy(pos[i]).addScaledVector(uit, Math.max(.17, M.DEELTJES[R.deeltjes[i].t].r * S * .5) + .3); groep.add(sp); molDelen.lad.push(sp);
  });
  if (R.dipool) {
    // de pijl loopt dwars door het molecuul, van de δ+-kant naar de δ−-kant, en is altijd zichtbaar
    const d = new THREE.Vector3(R.dipool[0], R.dipool[2], R.dipool[1]).normalize().applyQuaternion(molDraai), L = Math.max(...pos.map(p => p.length())) * 2 + .7;
    const pijl = new THREE.ArrowHelper(d, midden.clone().addScaledVector(d, -L / 2), L, 0x6d28d9, .38, .24);
    for (const o of [pijl.line, pijl.cone]) { o.material.depthTest = false; o.renderOrder = 4; }
    const staart = new THREE.Mesh(CILGEO, new THREE.MeshBasicMaterial({color: 0x6d28d9, depthTest: false}));
    const q = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > .9 ? new THREE.Vector3(1, 0, 0) : Y).normalize(), t0 = midden.clone().addScaledVector(d, -L / 2 + .25);
    cil(staart, t0.clone().addScaledVector(q, -.14), t0.clone().addScaledVector(q, .14), .025); staart.renderOrder = 4;   // het plusje aan de staart
    const lijn = new THREE.Mesh(CILGEO, new THREE.MeshBasicMaterial({color: 0x6d28d9, depthTest: false}));
    cil(lijn, midden.clone().addScaledVector(d, -L / 2), midden.clone().addScaledVector(d, L / 2 - .38), .025); lijn.renderOrder = 4;
    pijl.line.visible = false;
    const g = new THREE.Group(); g.add(pijl, staart, lijn); groep.add(g); molDelen.pijl = g; molDelen.lad.push(g);
  }
  zetLadingen(ladAan); zetParen(parenAan);
}
function tekstSprite(t, kleur) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 80;
  const g = c.getContext('2d'); g.font = 'bold 60px "Atkinson Hyperlegible", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 8; g.strokeStyle = '#fbfaf6'; g.strokeText(t, 64, 42); g.fillStyle = kleur; g.fillText(t, 64, 42);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: new THREE.CanvasTexture(c), depthTest: false, transparent: true}));
  sp.scale.set(.56, .35, 1); sp.renderOrder = 5; return sp;
}
export function zetLadingen(aan) { ladAan = aan; molDelen.lad.forEach(o => o.visible = aan); }
export function zetParen(aan) { parenAan = aan; molDelen.paren.forEach(o => o.visible = aan); }
export const isMolecuul = () => molModus;
export const heeftCel = () => !!celLijn;
export const kanSchuiven = () => !!stof?.schuif;
export function zetCel(aan) { celAan = aan; if (celLijn) celLijn.visible = aan && faseF < .05 && schuifT < 0; }
export function fase(f) { if (molModus) f = 0; doelFase = f; if (f) schuifT = -1; if (minder()) faseF = f; zetCel(celAan); }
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
  for (const e of elek) e.m.visible = faseF < 1.5; // metaaldamp: losse atomen, geen gedeelde vrije elektronen
  if (!gepauzeerd && !minder()) for (const e of elek) {
    e.p.addScaledVector(e.v, dt);
    for (const k of ['x', 'y', 'z']) if (e.p[k] < e.b.min[k] || e.p[k] > e.b.max[k]) { e.v[k] *= -1; e.p[k] = THREE.MathUtils.clamp(e.p[k], e.b.min[k], e.b.max[k]); }
    e.m.position.copy(e.p);
  }
  if (beweegt && deel.length && !molModus) plaats(tijd);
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
  return {soorten: [...new Set(R.deeltjes.map(d => d.t))], banden: R.bindingen.length > 0, bruggen: (R.hbrug || []).length > 0, elektronen: !!R.elektronen && doelFase < 2,
    paren: molModus && R.vrijeParen.length > 0 && parenAan, ladingen: molModus && ladAan && R.ladingen.some(x => x), pijl: molModus && ladAan && !!R.dipool};
}
export const actief = () => werkt;
export { minder };
