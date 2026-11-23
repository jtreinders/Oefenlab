/* Ademhalingslab – 3D-lichaam (three.js 0.160, lokaal in gedeeld/three).
   Longen, luchtpijp, hart, lever en maag komen uit hetzelfde torso-model als het Bloedsomlooplab
   (../bloedsomloop/bloedsomloop-torso.js). De bronchiën, het middenrif en de luchtdeeltjes zijn hier in code getekend:
   een schema in 3D, geen exacte anatomie. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const KLEUR = {long: 0xe7a7b0, luchtpijp: 0xd9d4c8, bronchien: 0xcfc6b2, hart: 0xb8463c, lever: 0x8a3d2a, darm: 0xe6c49a, huid: 0xe9cfbf, middenrif: 0xb3554a};
const DOORZICHT = {huid: 0.13, long: 0.42, hart: 0.35, lever: 0.25, darm: 0.25, middenrif: 0.8};
const GEBRUIK = {huid: 'huid', 'long-1': 'longen', 'long-2': 'longen', 'long-3': 'longen', 'long-4': 'longen', 'long-5': 'longen', luchtpijp: 'luchtpijp', hart: 'hart', lever: 'lever', maag: 'darm'};
const NAMEN = {longen: 'longen', luchtpijp: 'luchtpijp', bronchien: 'bronchiën', middenrif: 'middenrif', hart: 'hart', lever: 'lever', darm: 'maag'};
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TOP = 0.548;                                   // bovenkant van de longen: vast punt bij het groter worden
const CARINA = V(0, 0.505, 0.024), KEEL = V(0, 0.615, 0.026);
/* bronchiën: hoofdtak en drie takken per long (x > 0 is de linkerlong, waar ook het hart ligt) */
const TAKKEN = [];
[1, -1].forEach(k => {
  const hoofd = [CARINA, V(0.03 * k, 0.488, 0.021), V(0.052 * k, 0.474, 0.02)];
  [[V(0.066 * k, 0.498, 0.02), V(0.08 * k, 0.515, 0.016)], [V(0.08 * k, 0.462, 0.03), V(0.108 * k, 0.452, 0.034)], [V(0.072 * k, 0.43, 0.002), V(0.094 * k, 0.388, -0.012)]]
    .forEach(t => TAKKEN.push(hoofd.concat(t)));
});

function geometrie(bin, m) {
  const q = new Uint16Array(bin, m.p, m.n * 3), nn = new Int8Array(bin, m.nm, m.n * 3), ii = new Uint16Array(bin, m.i, m.ni);
  const p = new Float32Array(m.n * 3), n = new Float32Array(m.n * 3);
  for (let k = 0; k < m.n * 3; k++) { const a = k % 3; p[k] = m.min[a] + q[k] / 65535 * (m.max[a] - m.min[a]); n[k] = nn[k] / 127; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); g.setIndex(new THREE.BufferAttribute(ii, 1));
  return g;
}

export function maak(stage, opt) {
  stage.innerHTML = '';
  stage.tabIndex = 0;
  stage.setAttribute('role', 'application');
  stage.setAttribute('aria-label', '3D-lichaam met longen, luchtpijp, bronchiën en middenrif. Pijltjes draaien, plus en min zoomen. Kies een onderdeel met de keuzelijst onder het lichaam.');
  const T = window.BLOEDSOMLOOP_TORSO;
  const bin = Uint8Array.from(atob(T.data), c => c.charCodeAt(0)).buffer;
  const W = () => stage.clientWidth || 600, H = () => stage.clientHeight || 500;
  const renderer = new THREE.WebGLRenderer({antialias: true, alpha: false});
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(W(), H());
  stage.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf6f8fc);
  const cam = new THREE.PerspectiveCamera(32, W() / H(), 0.01, 10);
  cam.position.set(0.14, 0.5, 0.85);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8890a0, 1.4));
  const zon = new THREE.DirectionalLight(0xffffff, 1.3); zon.position.set(0.6, 1.2, 1.4); scene.add(zon);
  const controls = new OrbitControls(cam, renderer.domElement);
  controls.target.set(0, 0.44, 0); controls.enableDamping = true; controls.minDistance = 0.25; controls.maxDistance = 2.2; controls.update();

  const kiesbaar = [], materialen = {};
  function mat(groep) {
    if (materialen[groep]) return materialen[groep];
    const d = DOORZICHT[groep];
    return (materialen[groep] = new THREE.MeshStandardMaterial({color: KLEUR[groep], roughness: 0.55, metalness: 0, transparent: d != null, opacity: d != null ? d : 1, depthWrite: d == null || d > 0.5, side: THREE.DoubleSide}));
  }
  /* longen en bronchiën samen in één groep, die vanaf de bovenkant groter en kleiner wordt */
  const longGroep = new THREE.Group(); longGroep.position.set(0, TOP, 0.0); scene.add(longGroep);
  for (const m of T.delen) {
    const id = GEBRUIK[m.id]; if (!id) continue;
    const groep = id === 'longen' ? 'long' : id;
    const mesh = new THREE.Mesh(geometrie(bin, m), mat(groep));
    mesh.userData.id = id; mesh.renderOrder = id === 'huid' ? 10 : DOORZICHT[groep] ? 5 : 0;
    if (id === 'longen') { mesh.position.set(0, -TOP, 0); longGroep.add(mesh); } else scene.add(mesh);
    if (id !== 'huid') kiesbaar.push(mesh);
  }
  const brMat = new THREE.MeshStandardMaterial({color: KLEUR.bronchien, roughness: 0.6});
  const curves = TAKKEN.map(p => new THREE.CatmullRomCurve3(p));
  curves.forEach((c, i) => {
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(c, 40, i % 3 === 0 ? 0.0055 : 0.0045, 10, false), brMat);
    mesh.position.set(0, -TOP, 0); mesh.userData.id = 'bronchien'; longGroep.add(mesh); kiesbaar.push(mesh);
  });
  /* middenrif: een koepel onder de longen */
  const mrGeo = new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, 0, 1.15);
  const middenrif = new THREE.Mesh(mrGeo, mat('middenrif'));
  middenrif.userData.id = 'middenrif'; scene.add(middenrif); kiesbaar.push(middenrif);
  function zetMiddenrif(plat) { middenrif.scale.set(0.15, 0.075 * (1 - 0.55 * plat), 0.085); middenrif.position.set(0.0, 0.272 - 0.006 * plat, 0.0); }
  zetMiddenrif(0);

  /* luchtdeeltjes: van de keel via de luchtpijp naar het eind van een tak */
  const routes = TAKKEN.map(t => new THREE.CatmullRomCurve3([KEEL].concat(t)));
  const geo = new THREE.SphereGeometry(0.0042, 12, 10);
  const lmat = {in: new THREE.MeshBasicMaterial({color: 0xe8343c, depthTest: false, transparent: true}), uit: new THREE.MeshBasicMaterial({color: 0x4a4a4a, depthTest: false, transparent: true})};
  const deeltjes = [];
  for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(geo, lmat.in); m.renderOrder = 21; scene.add(m); deeltjes.push({m, r: i % routes.length, s: i / 18 * 0.55}); }

  let modus = opt.modus || 'borst', luchtAan = opt.lucht !== false;
  const tmp = new THREE.Vector3();
  function zet(a, inademen) {
    const b = modus === 'borst' ? a : 0, k = modus === 'buik' ? a : 0;
    const sx = 1 + 0.07 * b + 0.015 * k, sy = 1 + 0.02 * b + 0.085 * k;
    longGroep.scale.set(sx, sy, 1 + 0.05 * b);
    zetMiddenrif(k + 0.15 * b);
    deeltjes.forEach(d => {
      const f = inademen ? Math.max(0, Math.min(1, a * 1.6 - d.s)) : 1 - Math.max(0, Math.min(1, (1 - a) * 1.6 - d.s));
      d.m.visible = luchtAan && f > 0.01 && f < 0.985;
      if (!d.m.visible) return;
      routes[d.r].getPointAt(f, tmp);
      if (tmp.y < CARINA.y) { tmp.x *= sx; tmp.y = TOP + (tmp.y - TOP) * sy; tmp.z *= 1 + 0.05 * b; }
      d.m.position.copy(tmp); d.m.material = inademen ? lmat.in : lmat.uit;
    });
  }

  /* namen */
  const LABELS = [['luchtpijp', V(0, 0.585, 0.04)], ['bronchien', V(-0.06, 0.48, 0.05)], ['longen', V(0.12, 0.5, 0.06)], ['middenrif', V(-0.1, 0.31, 0.06)], ['hart', V(0.03, 0.40, 0.085)]];
  const lbls = LABELS.map(([id, p]) => { const e = document.createElement('div'); e.className = 'lbl3d'; e.textContent = NAMEN[id]; stage.appendChild(e); return {e, p, id}; });
  let namenAan = opt.namen !== false;
  function plaatsNamen() {
    const w = W(), h = H(), v = new THREE.Vector3();
    lbls.forEach(l => {
      if (!namenAan) { l.e.style.display = 'none'; return; }
      v.copy(l.p).project(cam);
      if (v.z >= 1) { l.e.style.display = 'none'; return; }
      l.e.style.display = '';
      l.e.style.left = ((v.x + 1) / 2 * w).toFixed(0) + 'px'; l.e.style.top = ((1 - v.y) / 2 * h).toFixed(0) + 'px';
    });
  }
  /* kiezen */
  const ray = new THREE.Raycaster(), muis = new THREE.Vector2();
  let neer = null;
  function markeer(id) {
    kiesbaar.forEach(m => { if (m.material.emissive) m.material.emissive.setHex(0); });
    kiesbaar.forEach(m => {
      if (m.userData.id !== id) return;
      if (!m.userData.eigen) { m.material = m.material.clone(); m.userData.eigen = true; }
      m.material.emissive.setHex(0x333300);
    });
    if (opt.opKies) opt.opKies(id);
  }
  renderer.domElement.addEventListener('pointerdown', e => { neer = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!neer || Math.hypot(e.clientX - neer[0], e.clientY - neer[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    muis.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(muis, cam);
    const hit = ray.intersectObjects(kiesbaar, false)[0];
    if (hit) markeer(hit.object.userData.id);
  });
  stage.addEventListener('keydown', e => {
    const s = new THREE.Spherical().setFromVector3(cam.position.clone().sub(controls.target));
    if (e.key === 'ArrowLeft') s.theta -= 0.15; else if (e.key === 'ArrowRight') s.theta += 0.15;
    else if (e.key === 'ArrowUp') s.phi = Math.max(0.2, s.phi - 0.12); else if (e.key === 'ArrowDown') s.phi = Math.min(2.9, s.phi + 0.12);
    else if (e.key === '+' || e.key === '=') s.radius = Math.max(0.25, s.radius * 0.85); else if (e.key === '-') s.radius = Math.min(2.2, s.radius / 0.85);
    else return;
    e.preventDefault(); cam.position.copy(new THREE.Vector3().setFromSpherical(s).add(controls.target)); controls.update();
  });
  const lijst = document.createElement('div'); lijst.className = 'knoplijst';
  lijst.style.cssText = 'position:absolute;left:8px;right:8px;bottom:8px';
  lijst.innerHTML = '<select aria-label="Kies een onderdeel" style="min-height:44px;font:inherit;border:2px solid var(--ol-line);border-radius:8px;padding:4px 8px;background:#fff;max-width:100%"><option value="">Kies een onderdeel…</option>' +
    ['luchtpijp', 'bronchien', 'longen', 'middenrif', 'hart'].map(id => '<option value="' + id + '">' + NAMEN[id] + '</option>').join('') + '</select>';
  lijst.querySelector('select').addEventListener('change', function () { if (this.value) markeer(this.value); });
  stage.appendChild(lijst);

  /* afspelen: dezelfde ademhaling als in 2D (2,4 s in, 3 s uit) */
  let draait = false, t = 0, loopt = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), actief = true, laatst = performance.now();
  const knop = opt.knop;
  function zetKnop() { if (!knop) return; knop.textContent = loopt ? '❚❚' : '▶'; knop.setAttribute('aria-label', loopt ? 'Pauze' : 'Afspelen'); }
  function klik() { if (actief) { loopt = !loopt; zetKnop(); } }
  if (knop) knop.addEventListener('click', klik);
  const zacht = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  function frame(nu) {
    if (!actief) { draait = false; return; }
    const dt = Math.max(0, Math.min(0.1, (nu - laatst) / 1000)); laatst = nu;
    if (loopt) t += dt;
    const x = t % 5.4, inad = x < 2.4, a = inad ? zacht(x / 2.4) : 1 - zacht((x - 2.4) / 3);
    zet(a, inad); controls.update(); renderer.render(scene, cam); plaatsNamen();
    requestAnimationFrame(frame);
  }
  const ro = new ResizeObserver(() => { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); });
  ro.observe(stage);
  return {
    start() { actief = true; laatst = performance.now(); zetKnop(); if (!draait) { draait = true; requestAnimationFrame(frame); } },
    pauze() { actief = false; },
    namen(aan) { namenAan = aan; },
    modus(m) { modus = m; },
    lucht(aan) { luchtAan = aan; }
  };
}
