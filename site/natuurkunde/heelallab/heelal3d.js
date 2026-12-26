/* =====================================================================
   Heelallab – de bouw van het heelal in 3D
   'beeld'   : een sterrenbeeld met de sterren op hun echte afstand.
               Vanaf de aarde zie je de bekende figuur; draai je het beeld,
               dan zie je dat de sterren heel verschillend ver weg staan.
               Eenheid: 1 = 1 lichtjaar.
   'melkweg' : een MODEL van de Melkweg (spiraalvormig sterrenstelsel) met de
               plek van de zon, en de buren (Magelhaense Wolken, Andromeda,
               Driehoek). De sterren van het model staan niet op echte plekken.
               Eenheid: 1 = 1000 lichtjaar.
   ===================================================================== */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const D2R = Math.PI / 180;
const RM_RED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* naam, RA (uur), Dec (°), afstand (lichtjaar, afgerond; schattingen lopen uiteen), temperatuur (K), helderheid (mag) */
export const BEELDEN3D = {
  'Orion': {sterren: [['Betelgeuze', 5.919, 7.407, 548, 3600, .5], ['Bellatrix', 5.419, 6.350, 250, 22000, 1.6], ['Mintaka', 5.533, -.299, 1200, 29500, 2.2],
    ['Alnilam', 5.604, -1.202, 1344, 27500, 1.7], ['Alnitak', 5.679, -1.943, 1260, 29000, 1.8], ['Rigel', 5.242, -8.202, 863, 12000, .1], ['Saiph', 5.796, -9.670, 650, 26500, 2.1]],
    lijnen: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [2, 5], [4, 6]]},
  'Grote Beer': {sterren: [['Dubhe', 11.062, 61.751, 123, 4700, 1.8], ['Merak', 11.031, 56.382, 79, 9400, 2.4], ['Phecda', 11.897, 53.695, 84, 9400, 2.4], ['Megrez', 12.257, 57.033, 81, 9000, 3.3],
    ['Alioth', 12.900, 55.960, 83, 9000, 1.8], ['Mizar', 13.399, 54.925, 83, 9000, 2.2], ['Alkaid', 13.792, 49.313, 104, 15500, 1.9]],
    lijnen: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]]},
  'Cassiopeia': {sterren: [['Caph', .153, 59.150, 55, 7000, 2.3], ['Schedar', .675, 56.537, 228, 4500, 2.2], ['Navi', .945, 60.717, 550, 25000, 2.2], ['Ruchbah', 1.430, 60.235, 99, 8400, 2.7], ['Segin', 1.907, 63.670, 410, 15000, 3.4]],
    lijnen: [[0, 1], [1, 2], [2, 3], [3, 4]]}
};
const TK = [[3000, [255, 170, 100]], [3600, [255, 190, 125]], [4700, [255, 215, 170]], [5800, [255, 243, 228]], [7000, [248, 247, 255]], [9500, [222, 231, 255]], [12000, [200, 215, 255]], [22000, [170, 192, 255]], [40000, [155, 180, 255]]];
function kleurBij(t) {
  let i = 0; while (i < TK.length - 2 && t > TK[i + 1][0]) i++;
  const [t0, a] = TK[i], [t1, b] = TK[i + 1], f = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
  return new THREE.Color(...a.map((v, k) => (v + (b[k] - v) * f) / 255));
}
/* richting aan de hemel → scène (noord = +y) */
const richting = (raU, decG, v = new THREE.Vector3()) => { const a = raU * 15 * D2R, d = decG * D2R; return v.set(-Math.cos(d) * Math.sin(a), Math.sin(d), -Math.cos(d) * Math.cos(a)); };

function gloed(kleur = '#ffffff') {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, '#fff'); r.addColorStop(.25, kleur); r.addColorStop(.55, 'rgba(255,255,255,.18)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/* eenvoudige toevalsgenerator met vast zaadje: het model ziet er elke keer hetzelfde uit */
function rng(z) { return () => ((z = (z * 16807) % 2147483647) / 2147483647); }
function gauss(r) { return Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r()); }

export function maakHeelal(houder, opties = {}) {
  const canvas = document.createElement('canvas'); canvas.className = 'cv3d'; canvas.setAttribute('role', 'img');
  const laag = document.createElement('div'); laag.className = 'lbl3d';
  houder.append(canvas, laag);
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true});
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const camera = new THREE.PerspectiveCamera(50, 1, .05, 1e6);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !RM_RED; controls.dampingFactor = .08; controls.listenToKeyEvents(houder); controls.keyPanSpeed = 14;
  const S = {modus: 'beeld', beeld: 'Orion', namen: true, zicht: true, actief: false, vlucht: null};

  /* ---------------- sterrenbeeld ---------------- */
  const sb = new THREE.Scene();
  const sbGroep = new THREE.Group(); sb.add(sbGroep);
  const textuur = gloed();
  const aardeStip = new THREE.Sprite(new THREE.SpriteMaterial({map: gloed('#6fa8ff'), color: 0x8fc0ff, sizeAttenuation: false, depthWrite: false, transparent: true}));
  aardeStip.scale.setScalar(.05); sb.add(aardeStip);
  let sbData = null;
  const labels = [];
  function label(tekst, kl = '') { const s = document.createElement('span'); s.className = 'lb3 ' + kl; s.textContent = tekst; laag.append(s); labels.push(s); return s; }
  function wisLabels() { labels.splice(0).forEach(l => l.remove()); }
  function bouwBeeld(naam) {
    S.beeld = naam; while (sbGroep.children.length) sbGroep.remove(sbGroep.children[0]);
    wisLabels();
    const B = BEELDEN3D[naam], pos = B.sterren.map(([, ra, dec, lj]) => richting(ra, dec).multiplyScalar(lj));
    B.sterren.forEach(([n, , , lj, t, mag], i) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: textuur, color: kleurBij(t), sizeAttenuation: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending}));
      sp.scale.setScalar(.075 - mag * .012); sp.position.copy(pos[i]); sbGroep.add(sp);
    });
    const lp = []; for (const [i, j] of B.lijnen) lp.push(pos[i], pos[j]);
    sbGroep.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(lp), new THREE.LineBasicMaterial({color: 0x96b4ff, transparent: true, opacity: .55})));
    const zl = []; pos.forEach(p => zl.push(new THREE.Vector3(), p));
    const zicht = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(zl), new THREE.LineDashedMaterial({color: 0xffd479, dashSize: 12, gapSize: 10, transparent: true, opacity: .45}));
    zicht.computeLineDistances(); zicht.name = 'zicht'; zicht.visible = S.zicht; sbGroep.add(zicht);
    const midden = pos.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / pos.length);
    const verst = Math.max(...pos.map(p => p.length()));
    sbData = {pos, midden, verst, sterren: B.sterren, lbl: B.sterren.map(([n, , , lj]) => label(`${n} · ${lj.toLocaleString('nl-NL', {useGrouping: false})} lj`)), aarde: label('Aarde (en zon)', 'jij')};
    vanAarde(true);
  }
  function vanAarde(direct) {
    const d = sbData.midden.clone().normalize();
    vlieg(sbData.midden.clone(), d.clone().multiplyScalar(-.001 * sbData.verst), direct);
  }
  function vanOpzij() {
    const d = sbData.midden.clone().normalize(), dw = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize();
    const doel = d.clone().multiplyScalar(sbData.verst * .56), afst = sbData.verst * 2.3;
    vlieg(doel, doel.clone().addScaledVector(dw, afst).add(new THREE.Vector3(0, afst * .18, 0)));
  }

  /* ---------------- Melkweg (model) ---------------- */
  const mw = new THREE.Scene();
  function stelsel({n, R, armen = 4, spoed = 17, dik = .45, kern = .22, zaad = 7, kleurArm = [0.62, 0.72, 1], kleurKern = [1, .82, .55], balk = 0}) {
    const r_ = rng(zaad), p = new Float32Array(n * 3), c = new Float32Array(n * 3), tp = Math.tan(spoed * D2R);
    for (let i = 0; i < n; i++) {
      let x, y, z, k;
      if (r_() < kern) {           // centrale verdikking
        const rr = Math.abs(gauss(r_)) * R * .09, a = r_() * 2 * Math.PI, h = gauss(r_) * R * .05;
        x = rr * Math.cos(a) * (1 + balk); z = rr * Math.sin(a); y = h * .55; k = kleurKern;
      } else {
        let u; do { u = -Math.log(1 - r_() * .999) * .28; } while (u > .92);
        const rr = R * (.08 + u), arm = Math.floor(r_() * armen);
        const th = Math.log(rr / (R * .08)) / tp + arm * 2 * Math.PI / armen + gauss(r_) * (.22 + .25 * r_() * r_());
        x = rr * Math.cos(th); z = rr * Math.sin(th); y = gauss(r_) * dik * (1 - rr / R * .5); k = kleurArm;
      }
      p.set([x, y, z], i * 3);
      const f = .35 + .65 * r_() * r_(); c.set([k[0] * f, k[1] * f, k[2] * f], i * 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({size: 1.3, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: .42, depthWrite: false, blending: THREE.AdditiveBlending}));
  }
  const melkweg = stelsel({n: 60000, R: 52, balk: .6}); mw.add(melkweg);
  /* de zon: 26 000 lichtjaar van het centrum, in het vlak */
  const zonPos = new THREE.Vector3(-26, .02, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), .5);
  const zonStip = new THREE.Sprite(new THREE.SpriteMaterial({map: gloed('#ffd479'), color: 0xffd479, sizeAttenuation: false, depthWrite: false, transparent: true}));
  zonStip.scale.setScalar(.045); zonStip.position.copy(zonPos); mw.add(zonStip);
  /* schaalstreep 100 000 lichtjaar */
  mw.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-50, 0, 64), new THREE.Vector3(50, 0, 64)]), new THREE.LineBasicMaterial({color: 0x9fb2d6})));
  /* buren: richting vanaf de zon (galactische lengte l, breedte b) en afstand (×1000 lj) */
  const ex = zonPos.clone().negate().normalize(), ey = new THREE.Vector3(0, 1, 0), ez = new THREE.Vector3().crossVectors(ey, ex).normalize();
  const vanZon = (l, b, afst) => zonPos.clone().addScaledVector(ex, afst * Math.cos(b * D2R) * Math.cos(l * D2R)).addScaledVector(ez, afst * Math.cos(b * D2R) * Math.sin(l * D2R)).addScaledVector(ey, afst * Math.sin(b * D2R));
  const BUREN = [
    {naam: 'Grote Magelhaense Wolk', l: 280.5, b: -32.9, afst: 160, R: 7, n: 5000, armen: 1},
    {naam: 'Kleine Magelhaense Wolk', l: 302.8, b: -44.3, afst: 200, R: 3.5, n: 2500, armen: 1},
    {naam: 'Andromedastelsel', l: 121.2, b: -21.6, afst: 2500, R: 85, n: 30000, armen: 2},
    {naam: 'Driehoekstelsel', l: 133.6, b: -31.3, afst: 2730, R: 30, n: 8000, armen: 2}
  ];
  BUREN.forEach((b, i) => {
    const s = stelsel({n: b.n, R: b.R, armen: b.armen, zaad: 11 + i, kern: b.armen === 1 ? .5 : .25, dik: b.R * .012});
    s.position.copy(vanZon(b.l, b.b, b.afst)); s.rotation.set(.9 + i * .4, i, .3 * i); mw.add(s); b.obj = s;
  });
  const mwLbl = {
    centrum: label('centrum van de Melkweg'), zon: label('Zon (wij)', 'jij'), schaal: label('100 000 lichtjaar'),
    buren: BUREN.map(b => label(`${b.naam} · ${b.afst >= 1000 ? (b.afst / 1000).toLocaleString('nl-NL').replace(/\./g,'\u00a0') + ' miljoen' : b.afst + ' 000'} lj`))
  };
  const mwLabels = [mwLbl.centrum, mwLbl.zon, mwLbl.schaal, ...mwLbl.buren];
  labels.length = 0;            // de Melkweg-labels blijven; alleen sterrenbeeld-labels worden gewist
  function aanzicht(k, direct) {
    const doelen = {
      boven: [new THREE.Vector3(0, 0, 0), new THREE.Vector3(.01, 125, 30)],
      opzij: [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 9, 118)],
      zon: [new THREE.Vector3(0, 0, 0), zonPos.clone().multiplyScalar(1.02).add(new THREE.Vector3(0, .3, 0))],
      buren: [vanZon(121.2, -21.6, 1100), vanZon(121.2, -21.6, 1100).add(new THREE.Vector3(1400, 2200, 2600))]
    }[k];
    S.aanzicht = k; vlieg(doelen[0], doelen[1], direct);
  }

  /* ---------------- camera-vlucht ---------------- */
  function vlieg(doelT, doelC, direct) {
    if (direct || RM_RED) { controls.target.copy(doelT); camera.position.copy(doelC); controls.update(); S.vlucht = null; return; }
    S.vlucht = {t0: performance.now(), d: 1600, vt: controls.target.clone(), vc: camera.position.clone(), doelT, doelC};
  }
  controls.addEventListener('start', () => { S.vlucht = null; });

  /* ---------------- tekenen ---------------- */
  let W = 1, Hh = 1;
  function maat() { const r = houder.getBoundingClientRect(); W = Math.max(10, r.width); Hh = Math.max(10, r.height); renderer.setSize(W, Hh, false); camera.aspect = W / Hh; camera.updateProjectionMatrix(); }
  new ResizeObserver(maat).observe(houder); maat();
  const v = new THREE.Vector3();
  function zet(el, p, aan, dx = 10, dy = -12) {
    if (!aan) { el.hidden = true; return; }
    v.copy(p).project(camera); if (v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05) { el.hidden = true; return; }
    el.hidden = false; el.style.transform = `translate(${(v.x + 1) / 2 * W + dx}px,${(1 - v.y) / 2 * Hh + dy}px)`;
  }
  function labelsBij() {
    const beeld = S.modus === 'beeld';
    if (sbData) { sbData.lbl.forEach((l, i) => zet(l, sbData.pos[i], beeld && S.namen)); zet(sbData.aarde, new THREE.Vector3(), beeld && S.namen && camera.position.length() > sbData.verst * .05); }
    mwLabels.forEach(l => { if (!beeld) return; l.hidden = true; });
    if (!beeld) {
      zet(mwLbl.centrum, new THREE.Vector3(0, 1, 0), S.namen && S.aanzicht !== 'buren' && S.aanzicht !== 'zon');
      const tz = S.aanzicht === 'buren' ? 'Melkweg (met de zon)' : 'Zon (wij)'; if (mwLbl.zon.textContent !== tz) mwLbl.zon.textContent = tz;
      zet(mwLbl.zon, zonPos, S.namen && S.aanzicht !== 'zon');
      zet(mwLbl.schaal, new THREE.Vector3(0, 0, 64), S.aanzicht === 'boven', -50, 8);
      BUREN.forEach((b, i) => zet(mwLbl.buren[i], b.obj.position, S.namen && (S.aanzicht === 'buren' ? b.afst >= 1000 : b.afst < 1000) && S.aanzicht !== 'zon'));
    }
  }
  let vorige = performance.now();
  function lus(nu) {
    requestAnimationFrame(lus);
    if (!S.actief || document.hidden) return;
    if (S.vlucht) {
      const f = Math.min(1, (nu - S.vlucht.t0) / S.vlucht.d), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
      controls.target.lerpVectors(S.vlucht.vt, S.vlucht.doelT, e); camera.position.lerpVectors(S.vlucht.vc, S.vlucht.doelC, e);
      if (f >= 1) S.vlucht = null;
    }
    if (S.modus === 'melkweg' && S.draai && !RM_RED) melkweg.rotation.y += (nu - vorige) / 1000 * .03;
    vorige = nu;
    controls.update();
    renderer.render(S.modus === 'beeld' ? sb : mw, camera);
    labelsBij();
  }
  requestAnimationFrame(lus);

  const api = {
    modus(m) {
      S.modus = m;
      canvas.setAttribute('aria-label', m === 'beeld' ? 'Een sterrenbeeld in 3D, met de sterren op hun echte afstand. Sleep om te draaien.' : 'Een model van de Melkweg in 3D, met de plek van de zon. Sleep om te draaien.');
      if (m === 'beeld') { camera.fov = 30; camera.near = .5; camera.far = 2e4; controls.minDistance = .001; controls.maxDistance = 1e4; if (!sbData) bouwBeeld(S.beeld); else vanAarde(true); }
      else { camera.fov = 50; camera.near = .05; camera.far = 1e5; controls.minDistance = .2; controls.maxDistance = 9000; aanzicht('boven', true); }
      camera.updateProjectionMatrix(); labelsBij();
    },
    beeld(naam) { bouwBeeld(naam); },
    vanAarde() { vanAarde(false); }, vanOpzij,
    aanzicht(k) { aanzicht(k, false); },
    zichtlijnen(aan) { S.zicht = aan; const z = sbGroep.getObjectByName('zicht'); if (z) z.visible = aan; },
    namen(aan) { S.namen = aan; },
    draai(aan) { S.draai = aan; },
    actief(aan) { S.actief = aan; if (aan) { maat(); vorige = performance.now(); } else { labels.forEach(l => l.hidden = true); mwLabels.forEach(l => l.hidden = true); } },
    beginbeeld() { S.modus === 'beeld' ? vanAarde(false) : aanzicht('boven', false); },
    S
  };
  return api;
}
