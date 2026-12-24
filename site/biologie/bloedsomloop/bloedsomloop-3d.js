/* Bloedsomlooplab – 3D-lichaam (three.js 0.160, lokaal in gedeeld/three).
   Organen, hart en de grote vaten bij het hart komen uit het torso-model van het Spijsverteringslab
   (bloedsomloop-torso.js, gemaakt met bronnen/bloedsomlooplab/maak-torso.py).
   De bloedvaten naar hoofd, lever, darm, nieren en benen zijn hier in code getekend: een schema in 3D,
   geen exacte anatomie. Het model is gespiegeld, zodat het hart links in het lichaam ligt. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const RIJK = 0xc0262d, ARM = 0x1d56b3;
const KLEUR = {hart: 0xb8463c, slagader: RIJK, longslagader: ARM, longader: RIJK, ader: ARM, kransslagader: 0xe0565a, kransader: 0x4a74c9,
  long: 0xe7a7b0, lever: 0x8a3d2a, nier: 0x9a3a3a, darm: 0xe6c49a, luchtpijp: 0xd9d4c8, huid: 0xe9cfbf};
const DOORZICHT = {huid: 0.13, long: 0.35, lever: 0.55, darm: 0.45, nier: 0.85};
/* van onderdeel in het model naar onderdeel in het schema */
const NAAR = {hart: 'hart', aorta: 'aorta', 'armslagader-r': 'aorta', 'armslagader-l': 'aorta', halsslagader: 'hoofdslagader',
  longslagader: 'longslagader', 'longslagader-l': 'longslagader', 'longslagader-r': 'longslagader',
  'longader-1': 'longader', 'longader-2': 'longader', 'longader-3': 'longader', 'longader-4': 'longader',
  'bovenste-holle-ader': 'holle-ader', 'onderste-holle-ader': 'holle-ader', 'kransslagader-1': 'krans', 'kransslagader-2': 'krans', 'kransslagader-3': 'krans', kransader: 'krans',
  'long-1': 'longen', 'long-2': 'longen', 'long-3': 'longen', 'long-4': 'longen', 'long-5': 'longen', lever: 'lever', 'nier-1': 'nieren', 'nier-2': 'nieren',
  maag: 'darm', 'dunne-darm': 'darm', 'dikke-darm': 'darm', luchtpijp: 'luchtpijp'};
export const INFO = {
  hart: '<h3>Hart</h3><p style="margin:6px 0"><span class="soort">holle spier</span></p><p style="margin:0">Het hart ligt in je borstholte, tussen je longen, een beetje links van het midden. Het pompt elke minuut 4 tot 5 liter bloed rond.</p>',
  krans: '<h3>Kransslagaders en kransaders</h3><p style="margin:0">Over het hart lopen kransslagaders (rood) en kransaders (blauw). De kransslagaders brengen zuurstof en voedingsstoffen naar de hartspier zelf. De kransaders voeren koolstofdioxide en afvalstoffen af.</p>',
  luchtpijp: '<h3>Luchtpijp</h3><p style="margin:0">Hoort bij het ademhalingsstelsel. Via de luchtpijp komt lucht in je longen.</p>'
};

/* zelf getekende bloedvaten (in de ruimte van het gespiegelde model, in meter) */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const EXTRA = [
  {id: 'aorta', soort: 'slagader', r: 0.0075, p: [V(0.032, 0.505, 0.03), V(0.038, 0.49, 0.008), V(0.022, 0.44, -0.006), V(0.014, 0.33, -0.012), V(0.012, 0.2, -0.012), V(0.01, 0.08, -0.006)]},
  {id: 'beenslagader', soort: 'slagader', r: 0.0055, p: [V(0.01, 0.08, -0.006), V(0.04, 0.04, 0), V(0.065, 0, 0.004), V(0.075, -0.07, 0.006)]},
  {id: 'beenslagader', soort: 'slagader', r: 0.0055, p: [V(0.01, 0.08, -0.006), V(-0.025, 0.04, 0), V(-0.055, 0, 0.004), V(-0.065, -0.07, 0.006)]},
  {id: 'holle-ader', soort: 'ader', r: 0.008, p: [V(-0.015, 0.425, 0.026), V(-0.02, 0.36, 0.0), V(-0.022, 0.2, -0.01), V(-0.018, 0.08, -0.004)]},
  {id: 'beenader', soort: 'ader', r: 0.0062, p: [V(-0.018, 0.08, -0.004), V(-0.045, 0.04, 0.002), V(-0.07, 0, 0.006), V(-0.08, -0.07, 0.008)]},
  {id: 'beenader', soort: 'ader', r: 0.0062, p: [V(-0.018, 0.08, -0.004), V(0.02, 0.035, 0.002), V(0.05, 0, 0.006), V(0.06, -0.07, 0.008)]},
  {id: 'hoofdslagader', soort: 'slagader', r: 0.004, p: [V(0.026, 0.517, 0.042), V(0.026, 0.57, 0.04), V(0.025, 0.64, 0.035), V(0.024, 0.69, 0.03)]},
  {id: 'hoofdslagader', soort: 'slagader', r: 0.004, p: [V(0.004, 0.515, 0.046), V(-0.014, 0.56, 0.044), V(-0.018, 0.64, 0.035), V(-0.018, 0.69, 0.03)]},
  {id: 'hoofdader', soort: 'ader', r: 0.0055, p: [V(-0.016, 0.5, 0.032), V(-0.03, 0.56, 0.036), V(-0.034, 0.64, 0.03), V(-0.034, 0.69, 0.025)]},
  {id: 'hoofdader', soort: 'ader', r: 0.0055, p: [V(-0.016, 0.5, 0.032), V(0.02, 0.51, 0.03), V(0.042, 0.56, 0.034), V(0.044, 0.64, 0.03), V(0.044, 0.69, 0.025)]},
  {id: 'leverslagader', soort: 'slagader', r: 0.0035, p: [V(0.014, 0.31, -0.012), V(-0.01, 0.3, 0.0), V(-0.04, 0.29, 0.01)]},
  {id: 'leverader', soort: 'ader', r: 0.0045, p: [V(-0.045, 0.32, 0.0), V(-0.03, 0.34, 0.002), V(-0.021, 0.35, 0.0)]},
  {id: 'darmslagader', soort: 'slagader', r: 0.004, p: [V(0.012, 0.23, -0.012), V(0.01, 0.2, 0.01), V(0.0, 0.16, 0.035), V(-0.005, 0.12, 0.05)]},
  {id: 'poortader', soort: 'ader', r: 0.0048, p: [V(0.01, 0.12, 0.05), V(-0.005, 0.17, 0.03), V(-0.02, 0.22, 0.012), V(-0.03, 0.26, 0.006)]},
  {id: 'nierslagader', soort: 'slagader', r: 0.0035, p: [V(0.012, 0.225, -0.012), V(0.03, 0.225, -0.025), V(0.046, 0.222, -0.034)]},
  {id: 'nierslagader', soort: 'slagader', r: 0.0035, p: [V(0.012, 0.215, -0.012), V(-0.02, 0.212, -0.022), V(-0.046, 0.208, -0.034)]},
  {id: 'nierader', soort: 'ader', r: 0.0042, p: [V(0.046, 0.212, -0.03), V(0.02, 0.205, -0.02), V(-0.021, 0.2, -0.01)]},
  {id: 'nierader', soort: 'ader', r: 0.0042, p: [V(-0.046, 0.198, -0.03), V(-0.034, 0.198, -0.02), V(-0.022, 0.198, -0.01)]}
];
/* stroomroutes voor de bloedcellen: [punten, zuurstofrijk-vanaf (0..1), zuurstofarm-vanaf] */
const RA = V(-0.012, 0.44, 0.045), RV = V(0.005, 0.405, 0.066), LA = V(0.036, 0.455, 0.02), LV = V(0.045, 0.4, 0.05);
const PT = V(0.034, 0.47, 0.065), ASC = V(0.02, 0.485, 0.045), ARCH = V(0.032, 0.51, 0.03), DESC = V(0.036, 0.48, 0.005);
/* de kleine bloedsomloop: per long drie wegen (boven, midden, onder). LONGDEEL = het stuk in de long zelf:
   [heen, terug]; heen is zuurstofarm (longslagader → haarvaten), terug zuurstofrijk (haarvaten → longader). */
const LONGDEEL = [
  [[V(0.05, 0.478, 0.045), V(0.09, 0.46, 0.0)], [V(0.08, 0.43, -0.01), V(0.05, 0.45, 0.012)]],
  [[V(0.055, 0.49, 0.04), V(0.085, 0.52, 0.005)], [V(0.1, 0.5, -0.012), V(0.06, 0.462, 0.01)]],
  [[V(0.055, 0.468, 0.045), V(0.1, 0.4, 0.01)], [V(0.085, 0.385, -0.012), V(0.055, 0.44, 0.012)]],
  [[V(0.0, 0.478, 0.04), V(-0.05, 0.47, 0.02), V(-0.09, 0.44, 0.0)], [V(-0.06, 0.45, 0.01), V(-0.005, 0.447, 0.015)]],
  [[V(0.0, 0.48, 0.04), V(-0.05, 0.49, 0.02), V(-0.085, 0.52, 0.005)], [V(-0.1, 0.5, -0.012), V(-0.055, 0.462, 0.01), V(-0.005, 0.45, 0.015)]],
  [[V(0.0, 0.476, 0.04), V(-0.05, 0.455, 0.022), V(-0.1, 0.4, 0.01)], [V(-0.085, 0.385, -0.012), V(-0.055, 0.44, 0.01), V(-0.005, 0.445, 0.015)]]
];
const KLEIN = LONGDEEL.map(([heen, terug]) => [RA, RV, PT].concat(heen, terug, [LA, LV]));
const NAAR_ORGAAN = {
  hoofd: [[LV, ASC, ARCH, V(0.026, 0.517, 0.042), V(0.026, 0.6, 0.04), V(0.025, 0.69, 0.03)], [V(-0.034, 0.69, 0.025), V(-0.03, 0.56, 0.036), V(-0.016, 0.5, 0.032), V(-0.015, 0.47, 0.03), RA]],
  lever: [[LV, ASC, ARCH, DESC, V(0.014, 0.31, -0.012), V(-0.01, 0.3, 0.0), V(-0.04, 0.29, 0.01)], [V(-0.045, 0.32, 0.0), V(-0.021, 0.35, 0.0), V(-0.02, 0.4, 0.015), RA]],
  darm: [[LV, ASC, ARCH, DESC, V(0.012, 0.23, -0.012), V(0.0, 0.16, 0.035), V(-0.005, 0.12, 0.05)], [V(0.01, 0.12, 0.05), V(-0.02, 0.22, 0.012), V(-0.03, 0.26, 0.006), V(-0.045, 0.32, 0.0), V(-0.021, 0.35, 0.0), V(-0.02, 0.4, 0.015), RA]],
  nieren: [[LV, ASC, ARCH, DESC, V(0.012, 0.225, -0.012), V(0.046, 0.222, -0.034)], [V(0.046, 0.212, -0.03), V(-0.021, 0.2, -0.01), V(-0.02, 0.36, 0.0), V(-0.015, 0.425, 0.026), RA]],
// De heen- en terugweg lopen door hetzelfde been; naast elkaar, voor elk been een eigen route.
  benen: [[LV, ASC, ARCH, DESC, V(0.014, 0.33, -0.012), V(0.01, 0.08, -0.006), V(0.04, 0.04, 0), V(0.065, 0, 0.004), V(0.075, -0.07, 0.006)], [V(0.06, -0.07, 0.008), V(0.05, 0, 0.006), V(0.02, 0.035, 0.002), V(-0.018, 0.08, -0.004), V(-0.022, 0.2, -0.01), V(-0.02, 0.36, 0.0), V(-0.015, 0.425, 0.026), RA]]
};
const LABELS = [
  ['hart', V(0.03, 0.385, 0.08)], ['longen', V(-0.11, 0.5, 0.05)], ['aorta', V(0.04, 0.515, 0.03)], ['holle-ader', V(-0.025, 0.47, 0.03)],
  ['longslagader', V(0.045, 0.486, 0.07)], ['longader', V(0.07, 0.455, 0.02)], ['lever', V(-0.07, 0.3, 0.06)], ['darm', V(0.02, 0.1, 0.08)],
  ['nieren', V(0.07, 0.25, -0.03)], ['poortader', V(-0.02, 0.2, 0.03)], ['hoofdslagader', V(0.03, 0.62, 0.04)], ['hoofdader', V(-0.04, 0.62, 0.03)],
  ['beenslagader', V(0.07, -0.04, 0.01)], ['beenader', V(-0.085, -0.04, 0.01)]
];
const NAMEN = {hart: 'hart', longen: 'longen', aorta: 'aorta', 'holle-ader': 'holle ader', longslagader: 'longslagader', longader: 'longader', lever: 'lever', darm: 'darm', nieren: 'nieren',
  poortader: 'poortader', hoofdslagader: 'hoofdslagader', hoofdader: 'hoofdader', beenslagader: 'beenslagader', beenader: 'beenader', leverslagader: 'leverslagader', leverader: 'leverader',
  darmslagader: 'darmslagader', nierslagader: 'nierslagader', nierader: 'nierader', krans: 'kransvaten', luchtpijp: 'luchtpijp'};

function geometrie(T, bin, m) {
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
  stage.setAttribute('aria-label', '3D-lichaam met hart en bloedvaten. Pijltjes draaien, plus en min zoomen. Kies een onderdeel met de knoppen onder het lichaam.');
  const T = window.BLOEDSOMLOOP_TORSO;
  const bin = Uint8Array.from(atob(T.data), c => c.charCodeAt(0)).buffer;
  const W = () => stage.clientWidth || 600, H = () => stage.clientHeight || 500;
  const renderer = new THREE.WebGLRenderer({antialias: true, alpha: false});
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(W(), H());
  stage.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf6f8fc);
  const cam = new THREE.PerspectiveCamera(32, W() / H(), 0.01, 10);
  cam.position.set(0.16, 0.44, 1.22);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8890a0, 1.4));
  const zon = new THREE.DirectionalLight(0xffffff, 1.3); zon.position.set(0.6, 1.2, 1.4); scene.add(zon);
  const controls = new OrbitControls(cam, renderer.domElement);
  controls.target.set(0, 0.32, 0); controls.enableDamping = true; controls.minDistance = 0.25; controls.maxDistance = 2.2; controls.update();

  const kiesbaar = [];
  const materialen = {};
  function mat(groep) {
    if (materialen[groep]) return materialen[groep];
    const d = DOORZICHT[groep];
    return (materialen[groep] = new THREE.MeshStandardMaterial({color: KLEUR[groep], roughness: 0.55, metalness: 0, transparent: d != null, opacity: d != null ? d : 1, depthWrite: d == null || d > 0.5, side: THREE.DoubleSide}));
  }
  for (const m of T.delen) {
    const mesh = new THREE.Mesh(geometrie(T, bin, m), mat(m.groep));
    mesh.userData.id = NAAR[m.id] || m.id; mesh.renderOrder = m.groep === 'huid' ? 10 : DOORZICHT[m.groep] ? 5 : 0;
    scene.add(mesh); if (m.groep !== 'huid') kiesbaar.push(mesh);
  }
  for (const e of EXTRA) {
    const curve = new THREE.CatmullRomCurve3(e.p);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, e.r, 10, false), mat(e.soort));
    mesh.userData.id = e.id; scene.add(mesh); kiesbaar.push(mesh);
  }
  /* dunne vaatjes in de longen, zodat je ziet dat het bloed ook daar door bloedvaten stroomt */
  LONGDEEL.forEach(([heen, terug]) => {
    [[[PT].concat(heen, [terug[0]]), 'longslagader'], [[heen[heen.length - 1]].concat(terug, [LA]), 'longader']].forEach(([p, soort]) => {
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 40, 0.0022, 8, false), mat(soort));
      mesh.userData.id = soort; scene.add(mesh); kiesbaar.push(mesh);
    });
  });
  /* bloedcellen */
  const routes = [];
  function bouwRoutes(soort) {
    routes.length = 0;
    const klein = KLEIN.map((p, i) => ({pts: p, o2: [[0, 'arm'], [(3 + LONGDEEL[i][0].length) / p.length, 'rijk']]}));
    const groot = Object.keys(NAAR_ORGAAN).map(k => {
      const [heen, terug] = NAAR_ORGAAN[k];
      return {pts: heen.concat(terug), o2: [[0, 'rijk'], [heen.length / (heen.length + terug.length), 'arm']]};
    });
    (soort === 'klein' ? klein : soort === 'groot' ? groot : klein.concat(groot)).forEach(r => {
      r.curve = new THREE.CatmullRomCurve3(r.pts); r.len = r.curve.getLength(); routes.push(r);
    });
  }
  /* de bloedcellen stromen ín de bloedvaten; ze worden over de vaten heen getekend, anders zie je ze niet */
  const celGeo = new THREE.SphereGeometry(0.0034, 12, 10), randGeo = new THREE.SphereGeometry(0.0046, 12, 10);
  const celMat = {rijk: new THREE.MeshBasicMaterial({color: 0xff6b6b, depthTest: false, transparent: true}), arm: new THREE.MeshBasicMaterial({color: 0x6ea8ff, depthTest: false, transparent: true})};
  const randMat = new THREE.MeshBasicMaterial({color: 0xffffff, depthTest: false, transparent: true});
  const cellen = new THREE.Group(); scene.add(cellen);
  let deeltjes = [];
  function zetStroom(soort) {
    bouwRoutes(soort);
    cellen.clear(); deeltjes = [];
    routes.forEach((r, ri) => {
      const n = soort === 'klein' ? 5 : ri < (soort === 'groot' ? 0 : KLEIN.length) ? 2 : Math.max(4, Math.round(r.len / 0.05));
      for (let k = 0; k < n; k++) {
        const rand = new THREE.Mesh(randGeo, randMat); rand.renderOrder = 20; cellen.add(rand);
        const m = new THREE.Mesh(celGeo, celMat.arm); m.renderOrder = 21; cellen.add(m); deeltjes.push({r: ri, f: k / n + ri * 0.071, m, rand});
      }
    });
  }
  let draait = false, t = 0, loopt = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), actief = true, laatst = performance.now();
  function plaats() {
    deeltjes.forEach(d => {
      const r = routes[d.r], f = (((d.f + t * 0.06 / r.len) % 1) + 1) % 1;
      r.curve.getPointAt(f, d.m.position); d.rand.position.copy(d.m.position);
      let o2 = r.o2[0][1]; r.o2.forEach(([v, s]) => { if (f >= v) o2 = s; });
      d.m.material = celMat[o2];
    });
  }
  /* namen */
  const lbls = LABELS.map(([id, p]) => { const e = document.createElement('div'); e.className = 'lbl3d'; e.textContent = NAMEN[id]; stage.appendChild(e); return {e, p, id}; });
  let namenAan = opt.namen !== false;
  function plaatsNamen() {
    const w = W(), h = H(), v = new THREE.Vector3(), gezet = [];
    lbls.forEach(l => {
      if (!namenAan || (opt.niv === 'bb' && /hoofd|been|poort|lever|darm|nieren/.test(l.id)) || (opt.niv === 'k' && /hoofd/.test(l.id))) { l.e.style.display = 'none'; return; }
      v.copy(l.p).project(cam);
      if (v.z >= 1) { l.e.style.display = 'none'; return; }
      l.e.style.display = '';
      if (!l.b) l.b = l.e.offsetWidth || 70;
      const x = (v.x + 1) / 2 * w; let y = (1 - v.y) / 2 * h;
      /* namen die over elkaar vallen, schuiven uit elkaar (om en om omhoog en omlaag) */
      const botst = yy => gezet.some(g => Math.abs(g.x - x) < (g.b + l.b) / 2 + 4 && Math.abs(g.y - yy) < 24);
      for (let k = 1; k <= 6 && botst(y); k++) { const yy = (1 - v.y) / 2 * h + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 25; if (!botst(yy)) y = yy; }
      gezet.push({x, y, b: l.b});
      l.e.style.left = x.toFixed(0) + 'px'; l.e.style.top = y.toFixed(0) + 'px';
    });
  }
  /* kiezen */
  const ray = new THREE.Raycaster(), muis = new THREE.Vector2();
  let gekozen = null, neer = null;
  function markeer(id) {
    kiesbaar.forEach(m => { if (m.material.emissive) m.material.emissive.setHex(0); });
    gekozen = id;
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
  /* toetsenbord */
  stage.addEventListener('keydown', e => {
    const s = new THREE.Spherical().setFromVector3(cam.position.clone().sub(controls.target));
    if (e.key === 'ArrowLeft') s.theta -= 0.15; else if (e.key === 'ArrowRight') s.theta += 0.15;
    else if (e.key === 'ArrowUp') s.phi = Math.max(0.2, s.phi - 0.12); else if (e.key === 'ArrowDown') s.phi = Math.min(2.9, s.phi + 0.12);
    else if (e.key === '+' || e.key === '=') s.radius = Math.max(0.25, s.radius * 0.85); else if (e.key === '-') s.radius = Math.min(2.2, s.radius / 0.85);
    else return;
    e.preventDefault(); cam.position.copy(new THREE.Vector3().setFromSpherical(s).add(controls.target)); controls.update();
  });
  /* knoppen om een onderdeel te kiezen (ook voor het toetsenbord) */
  const lijst = document.createElement('div'); lijst.className = 'knoplijst'; lijst.setAttribute('role', 'group'); lijst.setAttribute('aria-label', 'Kies een onderdeel');
  lijst.style.cssText = 'position:absolute;left:8px;right:8px;bottom:8px';
  const ids = ['hart', 'aorta', 'holle-ader', 'longslagader', 'longader', 'longen', 'krans', 'hoofdslagader', 'hoofdader', 'leverslagader', 'leverader', 'lever', 'darmslagader', 'poortader', 'darm', 'nierslagader', 'nierader', 'nieren', 'beenslagader', 'beenader'];
  function tekenLijst() {
    const zicht = ids.filter(id => !(opt.niv === 'bb' && /hoofd|been|poort|lever|darm|nier/.test(id)) && !(opt.niv === 'k' && /hoofd/.test(id)));
    lijst.innerHTML = '<select aria-label="Kies een onderdeel" style="min-height:44px;font:inherit;border:2px solid var(--ol-line);border-radius:8px;padding:4px 8px;background:#fff;max-width:100%"><option value="">Kies een onderdeel…</option>' +
      zicht.map(id => '<option value="' + id + '">' + NAMEN[id] + '</option>').join('') + '</select>';
    lijst.querySelector('select').addEventListener('change', function () { if (this.value) markeer(this.value); });
  }
  tekenLijst(); stage.appendChild(lijst);

  /* afspeelknop (dezelfde als bij 2D) */
  const knop = opt.knop;
  function zetKnop() { if (!knop) return; knop.textContent = loopt ? '❚❚' : '▶'; knop.setAttribute('aria-label', loopt ? 'Pauze' : 'Afspelen'); }
  function klik() { if (actief) { loopt = !loopt; zetKnop(); } }
  if (knop) knop.addEventListener('click', klik);

  /* het hart klopt: 70 slagen per minuut, twee keer zo traag getoond als in het echt */
  const hartDelen = kiesbaar.filter(m => m.userData.id === 'hart' || m.userData.id === 'krans'), HC = V(0.028, 0.42, 0.05);
  function klop() {
    const f = (t * 70 / 60 / 2) % 1, s = 1 - 0.045 * (f < 0.35 ? Math.sin(f / 0.35 * Math.PI) : 0);
    hartDelen.forEach(m => { m.scale.setScalar(s); m.position.copy(HC).multiplyScalar(1 - s); });
  }
  function frame(nu) {
    if (!actief) { draait = false; return; }
    const dt = Math.max(0, Math.min(0.1, (nu - laatst) / 1000)); laatst = nu;
    if (loopt) { t += dt; klop(); }
    plaats(); controls.update(); renderer.render(scene, cam); plaatsNamen();
    requestAnimationFrame(frame);
  }
  const ro = new ResizeObserver(() => { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); });
  ro.observe(stage);
  return {
    start(soort) { zetStroom(soort || 'alles'); actief = true; laatst = performance.now(); zetKnop(); if (!draait) { draait = true; requestAnimationFrame(frame); } },
    pauze() { actief = false; },
    stroom(soort) { zetStroom(soort); },
    namen(aan) { namenAan = aan; },
    niveau(n) { opt.niv = n; tekenLijst(); }
  };
}
