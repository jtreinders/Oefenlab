/* =====================================================================
   Zonnestelsel in 3D (Schaal van het universum, fase 2)
   - Banen en standen berekend uit baangegevens (JPL, Standish: geldig 1800–2050).
   - Texturen: Solar System Scope, CC BY 4.0 (zie texturen/BRONNEN.txt).
   - Eenheid in de scène: 1 = 1 AE. Ecliptica (x, y, z) → three (x, z, −y).
   Gebruik: const z = await maakZonnestelsel(houder, {opKeuze, opTijd, opLaden});
   ===================================================================== */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const D2R = Math.PI / 180, AU_KM = 149597870.7;
const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* a (AE), e, I, L, ϖ (lengte perihelium), Ω, L per eeuw — epoch J2000 */
const ELEM = {
  mercurius: [0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593, 149472.67411175],
  venus:     [0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255, 58517.81538729],
  aarde:     [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0, 35999.37244981],
  mars:      [1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 19140.30268499],
  jupiter:   [5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, 3034.74612775],
  saturnus:  [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, 1222.49362201],
  uranus:    [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503, 428.48202785],
  neptunus:  [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574, 218.45945325],
  pluto:     [39.48211675, 0.24882730, 17.14001206, 238.92903833, 224.06891629, 110.30393684, 145.20780515]
};
/* id, naam, middellijn (km), kleur (reserve), textuur, kanteling (°), dag (uur, − = andersom), omloop, tekst */
export const LICHAMEN = [
  ['zon', 'Zon', 1392700, '#ffb22e', 'zon', 7.25, 609, '', 'Een ster: een hete bol gas. 99,86 % van alle massa in het zonnestelsel zit in de zon.'],
  ['mercurius', 'Mercurius', 4879, '#a39588', 'mercurius', 0.03, 1407.6, '88 dagen', 'De kleinste planeet en het dichtst bij de zon. Er is bijna geen dampkring.'],
  ['venus', 'Venus', 12104, '#e6c27c', 'venus', 177.4, -5832.5, '225 dagen', 'Bijna even groot als de aarde. Dikke wolken houden de warmte vast: ongeveer 460 °C. Het beeld toont het oppervlak, gemeten met radar door de wolken heen.'],
  ['aarde', 'Aarde', 12742, '#3d7fd6', 'aarde', 23.44, 23.93, '365,25 dagen', 'Hier zijn wij. De enige planeet waarvan we weten dat er leven is.'],
  ['maan', 'Maan', 3474, '#b9b5ae', 'maan', 6.7, 655.7, '27,3 dagen (om de aarde)', 'Onze maan draait in ongeveer 27 dagen om de aarde. Hij keert ons steeds dezelfde kant toe.'],
  ['mars', 'Mars', 6779, '#c8552a', 'mars', 25.19, 24.62, '687 dagen', 'De rode planeet. Het rood komt van ijzeroxide (roest) in de bodem.'],
  ['jupiter', 'Jupiter', 139820, '#d6ad83', 'jupiter', 3.13, 9.93, '11,9 jaar', 'De grootste planeet: een gasreus. De Grote Rode Vlek is een storm die groter is dan de aarde.'],
  ['saturnus', 'Saturnus', 116460, '#e2c78f', 'saturnus', 26.73, 10.66, '29,5 jaar', 'Een gasreus met ringen van ijs en steen. De ringen zijn heel breed, maar vaak minder dan een kilometer dik.'],
  ['uranus', 'Uranus', 50724, '#9fdbe2', 'uranus', 97.77, -17.24, '84 jaar', 'Een ijsreus. Hij ligt bijna op zijn kant en rolt zo om de zon.'],
  ['neptunus', 'Neptunus', 49244, '#4c72e6', 'neptunus', 28.32, 16.11, '165 jaar', 'De verste planeet. Een ijsreus met de hardste winden van het zonnestelsel.'],
  ['pluto', 'Pluto', 2377, '#c9b39a', '', 122.5, -153.3, '248 jaar', 'Een dwergplaneet in de Kuipergordel. Sinds 2006 telt Pluto niet meer als planeet.'],
  ['voyager', 'Voyager 1', 0.004, '#7ee0ff', '', 0, 0, '', 'Gelanceerd in 1977. Het verste ruimtevaartuig dat mensen hebben gemaakt. Rond 18 november 2026 staat het op 1 lichtdag van de aarde.']
].map(([id, naam, d, kleur, tex, tilt, dag, omloop, tekst]) => ({id, naam, d, kleur, tex, tilt, dag, omloop, tekst}));

export const jdVan = datum => datum.getTime() / 86400000 + 2440587.5;
const JD2000 = 2451545.0;

function kepler(el, T, Mvast) {
  const [a, e, Ig, L0, wb, Om, Ld] = el;
  const I = Ig * D2R, O = Om * D2R, w = (wb - Om) * D2R;
  let M = Mvast !== undefined ? Mvast : ((L0 + Ld * T - wb) % 360) * D2R;
  let E = M + e * Math.sin(M);
  for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(I), sI = Math.sin(I);
  return [
    (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
    (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
    (sw * sI) * xp + (cw * sI) * yp
  ];
}
const naar3 = ([x, y, z], v = new THREE.Vector3()) => v.set(x, z, -y);   // ecliptica → scène

/* Voyager 1: richting (RA 17h13m, Dec +12°), 173,1 AE op 18-11-2026, 3,57 AE per jaar verder */
function voyager(jd) {
  const a = (17 + 13 / 60) / 24 * 2 * Math.PI, d = 12 * D2R, eps = 23.44 * D2R;
  const xe = Math.cos(d) * Math.cos(a), ye = Math.cos(d) * Math.sin(a), ze = Math.sin(d);
  const r = 173.1 + 3.57 * (jd - jdVan(new Date(Date.UTC(2026, 10, 18)))) / 365.25;
  return [xe * r, (ye * Math.cos(eps) + ze * Math.sin(eps)) * r, (-ye * Math.sin(eps) + ze * Math.cos(eps)) * r];
}
/* Maan: vereenvoudigd (cirkelbaan, 5,1° helling), fase uit de synodische maand */
function maanRichting(jd, aardeEcl) {
  const zonLengte = Math.atan2(-aardeEcl[1], -aardeEcl[0]);
  const lam = zonLengte + 2 * Math.PI * (jd - 2451550.26) / 29.530589;
  const knoop = (125.04 - 0.0529538 * (jd - JD2000)) * D2R, i = 5.14 * D2R;
  const u = lam - knoop;
  return [Math.cos(knoop) * Math.cos(u) - Math.sin(knoop) * Math.sin(u) * Math.cos(i),
          Math.sin(knoop) * Math.cos(u) + Math.cos(knoop) * Math.sin(u) * Math.cos(i),
          Math.sin(u) * Math.sin(i)];
}

function gloedTextuur(kleur) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, kleur); r.addColorStop(.25, kleur.replace(/[\d.]+\)$/, '.45)')); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export async function maakZonnestelsel(houder, opties = {}) {
  const map = opties.map || 'texturen/';
  const canvas = document.createElement('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Het zonnestelsel in 3D. Sleep om te draaien, knijp of scroll om te zoomen. Kies een hemellichaam met de knoppen met namen.');
  canvas.className = 'cv3d';
  const laag = document.createElement('div'); laag.className = 'lbl3d';
  houder.append(canvas, laag);

  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, antialias: true, logarithmicDepthBuffer: true}); }
  catch (e) { canvas.remove(); laag.remove(); throw new Error('geen-webgl'); }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 1e-7, 2e5);
  camera.position.set(0, 3.2, 4.6);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !RM; controls.dampingFactor = .08; controls.minDistance = 1e-6; controls.maxDistance = 3000;
  controls.listenToKeyEvents(houder); controls.keyPanSpeed = 14;

  /* laden */
  const beheer = new THREE.LoadingManager();
  const lader = new THREE.TextureLoader(beheer);
  let teLaden = 0, geladen = 0;
  const tex = naam => { teLaden++; const t = lader.load(map + naam, () => { geladen++; opties.opLaden && opties.opLaden(geladen / teLaden); }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

  /* sterrenhemel */
  const hemel = new THREE.Mesh(new THREE.SphereGeometry(1e5, 48, 24), new THREE.MeshBasicMaterial({map: tex('sterrenhemel.jpg'), side: THREE.BackSide, depthWrite: false, color: 0xbfc8dd}));
  hemel.renderOrder = -1; scene.add(hemel);

  scene.add(new THREE.AmbientLight(0xffffff, .09));
  const zonLicht = new THREE.PointLight(0xffffff, 2.6, 0, 0); scene.add(zonLicht);

  /* lichamen */
  const B = {};
  const bol = new THREE.SphereGeometry(1, 64, 32);
  for (const L of LICHAMEN) {
    const groep = new THREE.Group(), draai = new THREE.Group();
    groep.add(draai); scene.add(groep);
    let mesh = null;
    if (L.id === 'zon') {
      mesh = new THREE.Mesh(bol, new THREE.MeshBasicMaterial({map: tex('zon.jpg'), color: 0xffffff}));
      const gloed = new THREE.Sprite(new THREE.SpriteMaterial({map: gloedTextuur('rgba(255,190,90,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true}));
      gloed.scale.setScalar(5); mesh.add(gloed);
    } else if (L.id === 'voyager') {
      mesh = new THREE.Mesh(new THREE.OctahedronGeometry(1), new THREE.MeshBasicMaterial({color: 0x7ee0ff}));
    } else {
      mesh = new THREE.Mesh(bol, new THREE.MeshStandardMaterial(L.tex ? {map: tex(L.tex + '.jpg'), roughness: 1, metalness: 0} : {color: L.kleur, roughness: 1}));
    }
    draai.add(mesh);
    groep.rotation.z = -L.tilt * D2R;   // as gekanteld t.o.v. de ecliptica (richting vereenvoudigd)
    if (L.id === 'aarde') {
      const w = new THREE.Mesh(bol, new THREE.MeshStandardMaterial({color: 0xffffff, alphaMap: tex('aarde-wolken.jpg'), transparent: true, depthWrite: false, roughness: 1}));
      w.scale.setScalar(1.012); draai.add(w); L.wolken = w;
      const lucht = new THREE.Mesh(bol, new THREE.MeshBasicMaterial({color: 0x6fa8ff, transparent: true, opacity: .12, side: THREE.BackSide, depthWrite: false}));
      lucht.scale.setScalar(1.05); draai.add(lucht);
    }
    if (L.id === 'saturnus') {
      const rg = new THREE.RingGeometry(1.24, 2.27, 160, 1), pos = rg.attributes.position, uv = rg.attributes.uv;
      for (let i = 0; i < pos.count; i++) { const r = Math.hypot(pos.getX(i), pos.getY(i)); uv.setXY(i, (r - 1.24) / (2.27 - 1.24), .5); }
      const ring = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({map: tex('saturnus-ring.png'), transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 1}));
      ring.rotation.x = -Math.PI / 2; groep.add(ring);
    }
    B[L.id] = {L, groep, draai, mesh, pos: new THREE.Vector3(), r: 0, ecl: [0, 0, 0]};
  }

  /* banen */
  const banen = new THREE.Group(); scene.add(banen);
  for (const id of Object.keys(ELEM)) {
    const pts = [];
    for (let k = 0; k <= 360; k++) pts.push(naar3(kepler(ELEM[id], 0, k * D2R)));
    const kleur = id === 'aarde' ? 0x7fb2ff : id === 'pluto' ? 0x8c7f70 : 0x7a86a8;
    banen.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color: kleur, transparent: true, opacity: id === 'aarde' ? .9 : .55})));
  }
  const maanBaan = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length: 128}, (_, k) => new THREE.Vector3(Math.cos(k / 128 * 2 * Math.PI), 0, Math.sin(k / 128 * 2 * Math.PI)))),
    new THREE.LineBasicMaterial({color: 0x9aa3b8, transparent: true, opacity: .5}));
  banen.add(maanBaan);
  const voyagerLijn = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 0, 0)]), new THREE.LineDashedMaterial({color: 0x7ee0ff, dashSize: 2, gapSize: 2, transparent: true, opacity: .45}));
  banen.add(voyagerLijn);
  /* Kuipergordel */
  {
    const n = 2500, p = new Float32Array(n * 3);
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) { const r = 30 + 20 * rnd(), a = rnd() * 2 * Math.PI, z = (rnd() - .5) * r * .12; p.set([r * Math.cos(a), z, r * Math.sin(a)], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    banen.add(new THREE.Points(g, new THREE.PointsMaterial({color: 0x9fb2d6, size: 1.6, sizeAttenuation: false, transparent: true, opacity: .55})));
  }
  /* afstandsringen 1, 5, 10, 30 AE */
  const ringen = new THREE.Group(); scene.add(ringen); ringen.visible = false;
  for (const r of [1, 5, 10, 30, 100]) ringen.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length: 180}, (_, k) => new THREE.Vector3(r * Math.cos(k / 90 * Math.PI), 0, r * Math.sin(k / 90 * Math.PI)))),
    new THREE.LineBasicMaterial({color: 0x4f5d82, transparent: true, opacity: .6})));

  /* labels (knoppen, dus ook met het toetsenbord te kiezen) */
  for (const id in B) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'lb3'; b.textContent = B[id].L.naam;
    b.onclick = () => kies(id); laag.append(b); B[id].lbl = b;
  }
  for (const [r, t] of [[1, '1 AE'], [5, '5 AE'], [10, '10 AE'], [30, '30 AE'], [100, '100 AE']]) {
    const s = document.createElement('span'); s.className = 'lb3 afst'; s.textContent = t; laag.append(s);
    (B['_r' + r] = {ring: r, lbl: s, pos: new THREE.Vector3(r * Math.cos(-.6), 0, r * Math.sin(-.6))});
  }

  /* toestand */
  const S = {jd: jdVan(new Date()), speed: 1, play: false, echt: 0, echtDoel: 0, namen: true, focus: null, afstDoel: null, actief: false};

  function straal(L) {                     // weergaveradius (AE): vergroot ↔ echte schaal
    const echt = L.d / 2 / AU_KM;
    let groot;
    if (L.id === 'zon') groot = .08;
    else if (L.id === 'voyager') groot = .5;
    else groot = .012 * Math.pow(L.d / 12742, .5);
    if (L.id === 'voyager') return groot * (1 - S.echt) + 0.02 * S.echt;
    return Math.exp(Math.log(groot) * (1 - S.echt) + Math.log(echt) * S.echt);
  }
  function plaats() {
    const T = (S.jd - JD2000) / 36525;
    for (const id in ELEM) { B[id].ecl = kepler(ELEM[id], T); naar3(B[id].ecl, B[id].pos); }
    B.zon.ecl = [0, 0, 0]; B.zon.pos.set(0, 0, 0);
    const mr = maanRichting(S.jd, B.aarde.ecl), mAfst = Math.exp(Math.log(.035) * (1 - S.echt) + Math.log(384400 / AU_KM) * S.echt);
    B.maan.ecl = B.aarde.ecl.map((v, k) => v + mr[k] * 384400 / AU_KM);
    B.maan.pos.copy(B.aarde.pos).add(naar3(mr).multiplyScalar(mAfst));
    maanBaan.position.copy(B.aarde.pos); maanBaan.scale.setScalar(mAfst);
    B.voyager.ecl = voyager(S.jd); naar3(B.voyager.ecl, B.voyager.pos);
    voyagerLijn.geometry.setFromPoints([new THREE.Vector3(), B.voyager.pos.clone()]); voyagerLijn.computeLineDistances();
    const dagen = S.jd - JD2000, snel = Math.abs(S.speed) > 2 && S.play;
    for (const id in B) {
      const b = B[id]; if (!b.L) continue;
      b.r = straal(b.L); b.groep.position.copy(b.pos); b.groep.scale.setScalar(b.r);
      if (b.L.dag) b.draai.rotation.y = snel ? b.draai.rotation.y : (dagen * 24 / b.L.dag) % 1 * 2 * Math.PI;
      if (b.L.wolken) b.L.wolken.rotation.y = dagen * .05 % (2 * Math.PI);
    }
  }

  /* kiezen en volgen */
  function kies(id, stil) {
    S.focus = id; const b = B[id];
    if (id) {
      S.afstDoel = id === 'zon' ? Math.max(.6, b.r * 6) : id === 'voyager' ? 60 : Math.max(b.r * 7, id === 'aarde' || id === 'maan' ? (S.echt > .5 ? .004 : .2) : b.r * 7);
      for (const k in B) if (B[k].L) B[k].lbl.classList.toggle('aan', k === id);
    }
    if (!stil) opties.opKeuze && opties.opKeuze(info(id));
  }
  function info(id) {
    if (!id) return null;
    const b = B[id], L = b.L, ecl = b.ecl;
    const rZon = Math.hypot(...ecl), rAarde = Math.hypot(ecl[0] - B.aarde.ecl[0], ecl[1] - B.aarde.ecl[1], ecl[2] - B.aarde.ecl[2]);
    return {id, naam: L.naam, d: L.d, omloop: L.omloop, tekst: L.tekst, dag: L.dag, rZon, rAarde};
  }
  function beginbeeld() {
    S.focus = null; S.afstDoel = null; for (const k in B) if (B[k].L) B[k].lbl.classList.remove('aan');
    vlieg(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 3.2, 4.6));
    opties.opKeuze && opties.opKeuze(null);
  }
  let vlucht = null;
  function vlieg(doelT, doelC) {
    if (RM) { controls.target.copy(doelT); camera.position.copy(doelC); return; }
    vlucht = {t0: performance.now(), d: 1200, vt: controls.target.clone(), vc: camera.position.clone(), doelT, doelC};
  }

  /* maat */
  let W = 1, H = 1;
  function maat() {
    const r = houder.getBoundingClientRect(); W = Math.max(50, r.width); H = Math.max(50, r.height);
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(() => { maat(); if (!S.actief) teken(); }); ro.observe(houder);

  /* labels plaatsen */
  const v = new THREE.Vector3();
  function labels() {
    for (const id in B) {
      const b = B[id], el = b.lbl;
      if (b.ring) { el.style.display = ringen.visible ? '' : 'none'; if (!ringen.visible) continue; v.copy(b.pos); }
      else {
        const toon = id === S.focus || (S.namen && !(id === 'maan' && camera.position.distanceTo(b.pos) > (S.echt > .5 ? .05 : .6)));
        el.style.display = toon ? '' : 'none'; if (!toon) continue; v.copy(b.pos);
      }
      v.project(camera);
      if (v.z > 1 || Math.abs(v.x) > 1.2 || Math.abs(v.y) > 1.2) { el.style.visibility = 'hidden'; continue; }
      let off = 8;
      if (b.L) { const d = camera.position.distanceTo(b.pos); off += Math.min(200, b.r / d / Math.tan(camera.fov * D2R / 2) * H / 2); }
      el.style.visibility = 'visible';
      el.style.transform = `translate(${(v.x + 1) / 2 * W + off * .7}px,${(1 - v.y) / 2 * H - off * .7 - 12}px)`;
    }
  }

  /* lus */
  let vorige = performance.now(), id = 0, jdTeken = null;
  function teken() {
    plaats(); hemel.position.copy(camera.position); labels(); renderer.render(scene, camera);
  }
  function stap(nu) {
    if (!S.actief) return;
    const dt = Math.min(.1, (nu - vorige) / 1000); vorige = nu;
    if (S.play) { S.jd += dt * S.speed; opties.opTijd && opties.opTijd(S.jd); }
    if (Math.abs(S.echt - S.echtDoel) > 1e-4) { S.echt += (S.echtDoel - S.echt) * (RM ? 1 : Math.min(1, dt * 3)); if (Math.abs(S.echt - S.echtDoel) < 1e-3) S.echt = S.echtDoel; }
    const oudT = controls.target.clone();
    plaats();
    if (vlucht) {
      const t = Math.min(1, (nu - vlucht.t0) / vlucht.d), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      controls.target.lerpVectors(vlucht.vt, vlucht.doelT, e); camera.position.lerpVectors(vlucht.vc, vlucht.doelC, e);
      if (t >= 1) vlucht = null;
    } else if (S.focus) {
      const doel = B[S.focus].pos, k = RM ? 1 : Math.min(1, dt * 4);
      const nieuw = controls.target.clone().lerp(doel, k);
      camera.position.add(nieuw.clone().sub(oudT)); controls.target.copy(nieuw);
      if (S.afstDoel) {
        const off = camera.position.clone().sub(controls.target), d = off.length();
        const nd = Math.exp(Math.log(d) + (Math.log(S.afstDoel) - Math.log(d)) * k);
        camera.position.copy(controls.target).add(off.multiplyScalar(nd / d));
        if (Math.abs(Math.log(nd / S.afstDoel)) < .01) S.afstDoel = null;
      }
    }
    controls.update();
    hemel.position.copy(camera.position);
    labels();
    renderer.render(scene, camera);
    id = requestAnimationFrame(stap);
  }
  controls.addEventListener('start', () => { S.afstDoel = null; vlucht = null; });

  /* klikken in het beeld */
  const ray = new THREE.Raycaster(), muis = new THREE.Vector2(); let neer = null;
  canvas.addEventListener('pointerdown', e => { neer = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!neer || Math.hypot(e.clientX - neer[0], e.clientY - neer[1]) > 5) return;
    const r = canvas.getBoundingClientRect(); muis.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(muis, camera);
    const hits = ray.intersectObjects(Object.values(B).filter(b => b.mesh).map(b => b.mesh), false);
    if (hits.length) { const b = Object.values(B).find(x => x.mesh === hits[0].object); if (b) kies(b.L.id); }
  });

  maat(); plaats(); teken();
  await new Promise(res => { beheer.onLoad = res; beheer.onError = () => {}; setTimeout(res, 15000); });

  return {
    start() { if (S.actief) return; S.actief = true; vorige = performance.now(); maat(); id = requestAnimationFrame(stap); },
    stop() { S.actief = false; cancelAnimationFrame(id); },
    kies, beginbeeld, info,
    zoom(f) { S.afstDoel = null; const off = camera.position.clone().sub(controls.target); camera.position.copy(controls.target).add(off.multiplyScalar(f)); },
    zetEcht(aan) { S.echtDoel = aan ? 1 : 0; if (S.focus) kies(S.focus, true); },
    zetNamen(aan) { S.namen = aan; },
    zetBanen(aan) { banen.visible = aan; },
    zetRingen(aan) { ringen.visible = aan; },
    zetSpelen(aan) { S.play = aan; vorige = performance.now(); },
    zetSnelheid(dpS) { S.speed = dpS; },
    zetJd(jd) { S.jd = jd; if (!S.actief) teken(); },
    get jd() { return S.jd; },
    get spelen() { return S.play; },
    get focus() { return S.focus; }
  };
}
