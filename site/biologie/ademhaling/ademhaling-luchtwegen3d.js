/* Ademhalingslab – 3D-luchtwegen (three.js 0.160, lokaal in gedeeld/three).
   Model: NIH 3D, "Respiratory System (Lungs) - Visible Human Male" (3DPX-013408), gemaakt door Kristen Browne
   voor het NLM3D-project, licentie CC BY 4.0. Vereenvoudigd in ademhaling-luchtwegen-model.js
   (gebouwd met bronnen/ademhaling/maak-luchtwegen3d.py). De luchtdeeltjes en de ademhaling zijn hier in code gemaakt. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const ID = {strot: 'strottenhoofd', ringen: 'luchtpijp', buis: 'luchtpijp', boom: 'bronchien'};
const KLEUR = {strottenhoofd: 0xc99aa2, luchtpijp: 0xf1ece2, bronchien: 0xe4d9cb, longkwab: 0xeb9aa6};
const NAMEN = {strottenhoofd: 'strottenhoofd', luchtpijp: 'luchtpijp', bronchien: 'bronchiën', longkwab: 'longkwab'};

function geometrie(d) {
  const b = Uint8Array.from(atob(d.p), c => c.charCodeAt(0));
  const q = new Int16Array(b.buffer), p = new Float32Array(q.length);
  for (let i = 0; i < q.length; i++) p[i] = q[i] / 32767;
  const ib = Uint8Array.from(atob(d.i), c => c.charCodeAt(0));
  const idx = d.i32 ? new Uint32Array(ib.buffer) : new Uint16Array(ib.buffer);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  return g;
}

/* kortste weg over het oppervlak van de luchtwegboom: zo volgen de luchtdeeltjes de vertakkingen */
function wegen(geo, start, kies) {
  const pos = geo.attributes.position.array, idx = geo.index.array, n = pos.length / 3;
  const buren = Array.from({length: n}, () => []);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i], b = idx[i + 1], c = idx[i + 2];
    buren[a].push(b, c); buren[b].push(a, c); buren[c].push(a, b);
  }
  const vorige = new Int32Array(n).fill(-1), gezien = new Uint8Array(n), rij = [start];
  gezien[start] = 1;
  for (let k = 0; k < rij.length; k++) for (const j of buren[rij[k]]) if (!gezien[j]) { gezien[j] = 1; vorige[j] = rij[k]; rij.push(j); }
  return kies(gezien).map(d => {
    const pad = [];
    for (let v = d; v >= 0; v = vorige[v]) pad.push(new THREE.Vector3(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]));
    pad.reverse();
    /* gladstrijken, zodat de deeltjes niet over het oppervlak zigzaggen */
    const glad = pad.map((p, i) => {
      const s = new THREE.Vector3(); let m = 0;
      for (let k = Math.max(0, i - 4); k <= Math.min(pad.length - 1, i + 4); k++) { s.add(pad[k]); m++; }
      return s.divideScalar(m);
    });
    return glad;
  });
}

export function maak(stage, opt) {
  stage.innerHTML = '';
  stage.tabIndex = 0;
  stage.setAttribute('role', 'application');
  stage.setAttribute('aria-label', '3D-model van de luchtwegen: strottenhoofd, luchtpijp, bronchiën en de vijf longkwabben. Pijltjes draaien, plus en min zoomen. Kies een onderdeel met de keuzelijst.');
  const M = window.ADEM_LONG3D;
  const W = () => stage.clientWidth || 600, H = () => stage.clientHeight || 500;
  const renderer = new THREE.WebGLRenderer({antialias: true});
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(W(), H());
  stage.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf6f8fc);
  const cam = new THREE.PerspectiveCamera(30, W() / H(), 0.05, 40);
  cam.position.set(0.6, 0.15, 4.4);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x887766, 1.25));
  const zon = new THREE.DirectionalLight(0xffffff, 1.6); zon.position.set(2, 3, 4); scene.add(zon);
  const tegen = new THREE.DirectionalLight(0xffffff, 0.5); tegen.position.set(-3, -1, -3); scene.add(tegen);
  const controls = new OrbitControls(cam, renderer.domElement);
  controls.target.set(0, -0.05, 0); controls.enableDamping = true; controls.minDistance = 1.2; controls.maxDistance = 9; controls.update();

  /* delen */
  const kiesbaar = [], kwabben = [], geos = {};
  for (const [k, d] of Object.entries(M.delen)) geos[k] = geometrie(d);
  geos.ringen.computeBoundingBox(); geos.kwab0.computeBoundingBox();
  const rb = geos.ringen.boundingBox;
  let TOP = -Infinity;
  Object.keys(geos).filter(k => k.startsWith('kwab')).forEach(k => { geos[k].computeBoundingBox(); TOP = Math.max(TOP, geos[k].boundingBox.max.y); });
  /* longen en bronchiën samen in één groep, die vanaf de bovenkant groter en kleiner wordt */
  const longGroep = new THREE.Group(); longGroep.position.set(0, TOP, 0); scene.add(longGroep);
  let doorzichtig = true;
  const longMat = new THREE.MeshStandardMaterial({color: KLEUR.longkwab, roughness: 0.6, transparent: true, opacity: 0.33, depthWrite: false, side: THREE.DoubleSide});
  for (const [k, g] of Object.entries(geos)) {
    const kwab = k.startsWith('kwab'), id = kwab ? 'longkwab' : ID[k];
    const m = new THREE.Mesh(g, kwab ? longMat : new THREE.MeshStandardMaterial({color: KLEUR[id], roughness: 0.5}));
    m.userData.id = id; m.renderOrder = kwab ? 5 : 0;
    if (kwab || k === 'boom') { m.position.set(0, -TOP, 0); longGroep.add(m); } else scene.add(m);
    if (kwab) kwabben.push(m);
    kiesbaar.push(m);
  }

  /* luchtdeeltjes: door de luchtpijp omlaag en dan langs een vertakking */
  const KEEL = new THREE.Vector3((rb.min.x + rb.max.x) / 2, rb.max.y, (rb.min.z + rb.max.z) / 2);
  const bpos = geos.boom.attributes.position.array, nb = bpos.length / 3;
  let start = 0, sd = Infinity;
  const CARINA = new THREE.Vector3(KEEL.x, rb.min.y, KEEL.z);
  for (let i = 0; i < nb; i++) { const d = (bpos[i * 3] - CARINA.x) ** 2 + (bpos[i * 3 + 1] - CARINA.y) ** 2 + (bpos[i * 3 + 2] - CARINA.z) ** 2; if (d < sd) { sd = d; start = i; } }
  /* doelen: bereikbare punten van de luchtwegboom, ver van de splitsing en verspreid over beide longen */
  function kies(gezien) {
    const kandidaat = [];
    let rmax = 0;
    for (let i = 0; i < nb; i++) if (gezien[i]) rmax = Math.max(rmax, Math.hypot(bpos[i * 3] - CARINA.x, bpos[i * 3 + 1] - CARINA.y));
    for (let i = 0; i < nb; i++) {
      if (!gezien[i]) continue;
      const dx = bpos[i * 3] - CARINA.x, dy = bpos[i * 3 + 1] - CARINA.y;
      if (Math.hypot(dx, dy) > rmax * 0.6) kandidaat.push([i, Math.atan2(dy, dx)]);
    }
    kandidaat.sort((a, b) => a[1] - b[1]);
    const d = [];
    if (kandidaat.length) for (let k = 0; k < 14; k++) d.push(kandidaat[Math.floor((k + 0.5) / 14 * kandidaat.length)][0]);
    return d;
  }
  const paden = wegen(geos.boom, start, kies).map(p => new THREE.CatmullRomCurve3([KEEL.clone(), CARINA.clone()].concat(p.filter((_, i) => i % 3 === 0))));
  const dgeo = new THREE.SphereGeometry(0.022, 12, 10);
  const lmat = {in: new THREE.MeshBasicMaterial({color: 0xe8343c, depthTest: false, transparent: true}), uit: new THREE.MeshBasicMaterial({color: 0x4a4a4a, depthTest: false, transparent: true})};
  const deeltjes = [];
  for (let i = 0; i < 28; i++) { const m = new THREE.Mesh(dgeo, lmat.in); m.renderOrder = 21; longGroep.add(m); deeltjes.push({m, r: i % paden.length, s: (i * 0.37) % 0.6}); }
  let luchtAan = opt.lucht !== false;
  const tmp = new THREE.Vector3();
  function zet(a, inademen) {
    longGroep.scale.set(1 + 0.05 * a, 1 + 0.07 * a, 1 + 0.04 * a);
    deeltjes.forEach(d => {
      const f = inademen ? Math.max(0, Math.min(1, a * 1.6 - d.s)) : 1 - Math.max(0, Math.min(1, (1 - a) * 1.6 - d.s));
      d.m.visible = luchtAan && paden.length > 0 && f > 0.01 && f < 0.985;
      if (!d.m.visible) return;
      paden[d.r].getPointAt(f, tmp);
      d.m.position.set(tmp.x, tmp.y - TOP, tmp.z); d.m.material = inademen ? lmat.in : lmat.uit;
    });
  }

  /* namen */
  const mid = g => { g.computeBoundingBox(); return g.boundingBox.getCenter(new THREE.Vector3()); };
  const sb = mid(geos.strot), links = mid(geos.kwab3), rechts = mid(geos.kwab0);
  const LABELS = [['strottenhoofd', 'strottenhoofd', sb.clone().add(new THREE.Vector3(0, 0.05, 0.12))],
    ['luchtpijp', 'luchtpijp', new THREE.Vector3(KEEL.x, (rb.min.y + rb.max.y) / 2, KEEL.z + 0.1)],
    ['bronchien', 'bronchiën', new THREE.Vector3(CARINA.x + 0.25, CARINA.y - 0.12, CARINA.z + 0.1)],
    ['longkwab', 'rechterlong: 3 kwabben', new THREE.Vector3(rechts.x - 0.25, rechts.y - 0.15, rechts.z + 0.3)],
    ['longkwab', 'linkerlong: 2 kwabben', new THREE.Vector3(links.x + 0.25, links.y - 0.2, links.z + 0.3)]];
  const lbls = LABELS.map(([id, t, p]) => { const e = document.createElement('div'); e.className = 'lbl3d'; e.textContent = t; stage.appendChild(e); return {e, p, id}; });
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
    kiesbaar.forEach(m => {
      if (!m.userData.eigen) { m.material = m.material.clone(); m.userData.eigen = true; }
      m.material.emissive.setHex(m.userData.id === id ? 0x443300 : 0);
    });
    if (opt.opKies) opt.opKies(id);
  }
  renderer.domElement.addEventListener('pointerdown', e => { neer = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!neer || Math.hypot(e.clientX - neer[0], e.clientY - neer[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    muis.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(muis, cam);
    const hits = ray.intersectObjects(kiesbaar, false);
    /* doorzichtige longen: kies liever wat erachter ligt (de bronchiën) */
    const hit = (doorzichtig && hits.find(h => h.object.userData.id !== 'longkwab')) || hits[0];
    if (hit) markeer(hit.object.userData.id);
  });
  stage.addEventListener('keydown', e => {
    const s = new THREE.Spherical().setFromVector3(cam.position.clone().sub(controls.target));
    if (e.key === 'ArrowLeft') s.theta -= 0.15; else if (e.key === 'ArrowRight') s.theta += 0.15;
    else if (e.key === 'ArrowUp') s.phi = Math.max(0.2, s.phi - 0.12); else if (e.key === 'ArrowDown') s.phi = Math.min(2.9, s.phi + 0.12);
    else if (e.key === '+' || e.key === '=') s.radius = Math.max(1.2, s.radius * 0.85); else if (e.key === '-') s.radius = Math.min(9, s.radius / 0.85);
    else return;
    e.preventDefault(); cam.position.copy(new THREE.Vector3().setFromSpherical(s).add(controls.target)); controls.update();
  });
  const balk = document.createElement('div'); balk.className = 'knoplijst';
  balk.style.cssText = 'position:absolute;left:8px;right:8px;bottom:8px;align-items:center';
  balk.innerHTML = '<select aria-label="Kies een onderdeel" style="min-height:44px;font:inherit;border:2px solid var(--ol-line);border-radius:8px;padding:4px 8px;background:#fff;max-width:100%"><option value="">Kies een onderdeel…</option>' +
    ['strottenhoofd', 'luchtpijp', 'bronchien', 'longkwab'].map(id => '<option value="' + id + '">' + NAMEN[id] + '</option>').join('') + '</select>' +
    '<label class="ol-check" style="background:#fff;border-radius:8px;padding:0 10px"><input type="checkbox" checked> Longen doorzichtig</label>';
  balk.querySelector('select').addEventListener('change', function () { if (this.value) markeer(this.value); });
  balk.querySelector('input').addEventListener('change', function () {
    doorzichtig = this.checked;
    kwabben.forEach(m => { m.material.opacity = doorzichtig ? 0.33 : 1; m.material.depthWrite = !doorzichtig; m.material.transparent = doorzichtig; m.material.needsUpdate = true; });
  });
  stage.appendChild(balk);

  /* afspelen: dezelfde ademhaling als in de tekening (2,4 s in, 3 s uit) */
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
    modus() {},
    lucht(aan) { luchtAan = aan; }
  };
}
