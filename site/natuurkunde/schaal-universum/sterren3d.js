/* =====================================================================
   Sterren rond de zon in 3D (Schaal van het universum, fase 3)
   - Posities, helderheid en kleur uit de HYG-sterrencatalogus v4.1
     (CC BY-SA 4.0), bewerkt door bronnen/schaal-universum/maak-sterren.py.
   - Eenheid in de scène: 1 = 1 lichtjaar. Het vlak y = 0 is het
     hemelequatorvlak (het vlak van de evenaar van de aarde, doorgetrokken).
   Gebruik: const z = await maakSterren(houder, {opKeuze});
   ===================================================================== */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {maakMarkering} from './markering.js';

const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const JAAR = new Date().getFullYear();

/* kleur uit kleurindex B−V → temperatuur → RGB */
export const temperatuurCi = ci => 4600 * (1 / (0.92 * ci + 1.7) + 1 / (0.92 * ci + 0.62));
/* temperatuur bij voorkeur uit de spectraalklasse (betrouwbaarder voor hete sterren), anders uit B−V */
const KLASSE = {O: [42000, 31000], B: [30000, 10500], A: [9800, 7400], F: [7300, 6100], G: [5940, 5300], K: [5150, 3900], M: [3850, 2600]};
export function temperatuur(s) {
  const m = /^(?:sd|d)?([OBAFGKM])(\d(?:\.\d)?)?/.exec(s.spect || '');
  if (m && s.naam !== 'Zon') { const [a, b] = KLASSE[m[1]], f = m[2] ? Math.min(1, parseFloat(m[2]) / 10) : .5; return a + (b - a) * f; }
  return temperatuurCi(s.ci);
}
function kleurVan(T) {
  const t = T / 100; let r, g, b;
  r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332);
  g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * Math.pow(t - 60, -0.0755);
  b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305.0;
  const c = v => Math.min(255, Math.max(0, v)) / 255;
  return new THREE.Color(c(r), c(g), c(b));
}
export function soort(s) {
  const sp = (s.spect || '').replace(/^(sd|d)/, ''), k = sp[0] || '';
  if (s.naam === 'Zon') return 'een gele ster (een gele dwerg)';
  if (/^D/.test(s.spect || '') || k === 'D') return 'een witte dwerg: de uitgebrande kern van een oude ster';
  if (s.absmag < -3) return k === 'M' || k === 'K' ? 'een rode superreus' : 'een superreus';
  if (s.absmag < 1 && (k === 'M' || k === 'K' || k === 'G')) return k === 'M' ? 'een rode reus' : 'een oranje reus';
  return ({O: 'een blauwe ster: heel heet', B: 'een blauwwitte ster: heel heet', A: 'een witte ster', F: 'een geelwitte ster',
    G: 'een gele ster, net als de zon', K: 'een oranje dwerg: iets kleiner en koeler dan de zon', M: 'een rode dwerg: klein, koel en zwak'})[k] || 'een ster';
}

export async function maakSterren(houder, opties = {}) {
  const data = await fetch(opties.data || 'data/sterren.json').then(r => { if (!r.ok) throw new Error('data'); return r.json(); });
  const S0 = data.sterren.map(([x, y, z, mag, absmag, ci, lum, spect, naam, vx = 0, vy = 0, vz = 0], i) => ({i, x, y, z, vx, vy, vz, mag, absmag, ci, lum, spect, naam, d: Math.hypot(x, y, z)}));
  /* Voyager 1 en 2: richting (RA/Dec, 2025), afstand eind 2026 (AE) en snelheid (AE per jaar) */
  const AE_LJ = 1 / 63241.08;
  const VOY = [['v1', 'Voyager 1', 17 + 15.8 / 60, 12.37, 173.1, 3.57], ['v2', 'Voyager 2', 20 + 14 / 60, -59.52, 142, 3.22]].map(([id, naam, ra, dec, ae, aeJ]) => {
    const a = ra / 24 * 2 * Math.PI, d = dec * Math.PI / 180;
    return {id, naam, ae, aeJ, dir: new THREE.Vector3(Math.cos(d) * Math.cos(a), Math.sin(d), -Math.cos(d) * Math.sin(a))};
  });

  const canvas = document.createElement('canvas');
  canvas.className = 'cv3d'; canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'De sterren rond de zon in 3D. Sleep om te draaien, knijp of scroll om te zoomen. Kies een ster met de knoppen met namen.');
  const laag = document.createElement('div'); laag.className = 'lbl3d';
  houder.append(canvas, laag);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, antialias: true}); }
  catch (e) { canvas.remove(); laag.remove(); throw new Error('geen-webgl'); }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const PR = renderer.getPixelRatio();
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x05070f);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.0005, 50000);
  const BEGIN = {t: new THREE.Vector3(0, 0, 0), c: new THREE.Vector3(0, 32, 62)};
  camera.position.copy(BEGIN.c);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !RM; controls.dampingFactor = .08; controls.minDistance = 0.002; controls.maxDistance = 9000;
  controls.listenToKeyEvents(houder); controls.keyPanSpeed = 14;

  /* sterren als lichtpuntjes */
  const n = S0.length, snel = new Float32Array(n * 3), pos = new Float32Array(n * 3), kleur = new Float32Array(n * 3), maat = new Float32Array(n), zicht = new Float32Array(n);
  S0.forEach((s, i) => {
    pos.set([s.x, s.y, s.z], i * 3); snel.set([s.vx, s.vy, s.vz], i * 3);
    const c = s.naam === 'Zon' ? new THREE.Color(1, .93, .75) : kleurVan(temperatuur(s)); kleur.set([c.r, c.g, c.b], i * 3);
    s.kleur = '#' + c.getHexString();
    maat[i] = Math.min(26, Math.max(3, 5.5 + (4.8 - s.absmag) * 1.05));
    s.ver = s.d > 50;
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('kleur', new THREE.BufferAttribute(kleur, 3));
  geo.setAttribute('maat', new THREE.BufferAttribute(maat, 1));
  geo.setAttribute('zicht', new THREE.BufferAttribute(zicht, 1));
  geo.setAttribute('snel', new THREE.BufferAttribute(snel, 3));
  const mat = new THREE.ShaderMaterial({
    uniforms: {pr: {value: PR}, tijd: {value: 0}},
    vertexShader: `attribute vec3 kleur; attribute float maat; attribute float zicht; attribute vec3 snel; uniform float pr; uniform float tijd; varying vec3 vK; varying float vZ;
      void main(){ vec4 mv = modelViewMatrix * vec4(position + snel * tijd, 1.0); gl_Position = projectionMatrix * mv;
        float d = max(-mv.z, 0.0001); gl_PointSize = maat * pr * zicht * clamp(28.0 / d, 0.55, 2.2); vK = kleur; vZ = zicht; }`,
    fragmentShader: `varying vec3 vK; varying float vZ;
      void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
        float a = pow(1.0 - d, 1.6); float kern = smoothstep(0.45, 0.0, d);
        gl_FragColor = vec4(mix(vK, vec3(1.0), kern * 0.55), a * vZ); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const punten = new THREE.Points(geo, mat); scene.add(punten);

  /* hoogtelijnen: van elke ster naar het vlak */
  const lijnSterren = S0.filter(s => !s.ver && s.naam !== 'Zon' && s.d <= 20), lp = new Float32Array(lijnSterren.length * 6), lk = [];
  lijnSterren.forEach(s => { const k = s.y >= 0 ? [.45, .55, .8] : [.55, .38, .38]; lk.push(...k, ...k); });
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3)); lg.setAttribute('color', new THREE.Float32BufferAttribute(lk, 3));
  const lijnen = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({vertexColors: true, transparent: true, opacity: .45})); scene.add(lijnen);
  /* Voyagers: punt + spoor vanaf de zon */
  const vGeo = new THREE.BufferGeometry(), vPos = new Float32Array(6); vGeo.setAttribute('position', new THREE.BufferAttribute(vPos, 3));
  scene.add(new THREE.Points(vGeo, new THREE.PointsMaterial({color: 0x7ee0ff, size: 7, sizeAttenuation: false})));
  const sGeo = new THREE.BufferGeometry(), sPos = new Float32Array(12); sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  scene.add(new THREE.LineSegments(sGeo, new THREE.LineBasicMaterial({color: 0x7ee0ff, transparent: true, opacity: .6})));
  const P = new THREE.Vector3();
  function plek(id, uit = P) {                     // positie op het huidige moment
    const vy = VOY.find(x => x.id === id);
    if (vy) return uit.copy(vy.dir).multiplyScalar((vy.ae + vy.aeJ * T.tijd) * AE_LJ);
    const s = S0[id]; return uit.set(s.x + s.vx * T.tijd, s.y + s.vy * T.tijd, s.z + s.vz * T.tijd);
  }
  function bijwerken() {
    mat.uniforms.tijd.value = T.tijd;
    lijnSterren.forEach((s, k) => { plek(s.i); lp.set([P.x, P.y, P.z, P.x, 0, P.z], k * 6); });
    lg.attributes.position.needsUpdate = true;
    VOY.forEach((vy, k) => { plek(vy.id); vPos.set([P.x, P.y, P.z], k * 3); sPos.set([0, 0, 0, P.x, P.y, P.z], k * 6); });
    vGeo.attributes.position.needsUpdate = true; sGeo.attributes.position.needsUpdate = true;
  }

  /* afstandsringen in het vlak */
  const ringen = new THREE.Group(); scene.add(ringen);
  const RINGEN = [5, 10, 20, 50, 500, 1000, 2000];
  for (const r of RINGEN) {
    const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length: 200}, (_, k) => new THREE.Vector3(r * Math.cos(k / 100 * Math.PI), 0, r * Math.sin(k / 100 * Math.PI)))),
      new THREE.LineBasicMaterial({color: 0x4f5d82, transparent: true, opacity: .7}));
    l.userData.r = r; ringen.add(l);
  }

  /* labels */
  const L = [];
  for (const s of S0) if (s.naam) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'lb3'; b.textContent = s.naam;
    b.onclick = () => kies(s.i); laag.append(b); L.push({s, el: b, bekend: !/^(Gliese|GJ|LHS|LP|G |Struve|Lacaille|Ross|Wolf|Kruger|EZ|Groombridge|Lalande)/.test(s.naam) || s.d < 9});
  }
  for (const vy of VOY) { const b = document.createElement('button'); b.type = 'button'; b.className = 'lb3'; b.textContent = vy.naam; b.onclick = () => kies(vy.id); laag.append(b); L.push({vy, el: b}); }
  const RL = RINGEN.map(r => { const e = document.createElement('span'); e.className = 'lb3 afst'; e.textContent = `${r} lichtjaar`; laag.append(e); return {r, el: e}; });

  const T = {namen: true, ringen: true, lijnen: true, ver: false, oog: false, focus: null, afstDoel: null, actief: false, tijd: 0};
  function zichtbaarheid() {
    S0.forEach((s, i) => { zicht[i] = (s.ver && !T.ver) || (T.oog && s.mag > 6 && s.naam !== 'Zon') ? 0 : 1; });
    geo.attributes.zicht.needsUpdate = true;
    ringen.children.forEach(l => { l.visible = T.ringen && (l.userData.r <= 50 || T.ver); });
    lijnen.visible = T.lijnen && !T.oog && T.tijd <= 1e5;   // na lange tijd staan de sterren te ver uit elkaar
  }
  zichtbaarheid(); bijwerken();

  /* kiezen en volgen */
  function kies(i, stil) {
    T.focus = i;
    const vy = VOY.find(x => x.id === i);
    if (vy) { T.afstDoel = Math.max(0.012, plek(vy.id).length() * 1.2); L.forEach(o => o.el.classList.toggle('aan', o.vy === vy)); }
    else if (i !== null && i !== undefined) {
      const s = S0[i];
      if (s.ver && !T.ver) { T.ver = true; zichtbaarheid(); opties.opVer && opties.opVer(true); }
      T.afstDoel = s.naam === 'Zon' ? 12 : Math.max(3, Math.min(40, s.d * .35));
      L.forEach(o => o.el.classList.toggle('aan', !!o.s && o.s.i === i));
    }
    if (!stil && opties.opKeuze) opties.opKeuze(info(i));
  }
  function info(i) {
    if (i === null || i === undefined) return null;
    const vy = VOY.find(x => x.id === i);
    if (vy) {
      const p = plek(vy.id).clone(); let best = null, bd = 1e9;
      for (const s of S0) { if (s.naam === 'Zon' || s.ver) continue; const d = plek(s.i).distanceTo(p); if (d < bd) { bd = d; best = s; } }
      return {voyager: true, id: vy.id, naam: vy.naam, tijd: T.tijd, ae: vy.ae + vy.aeJ * T.tijd, lj: p.length(), dichtst: best ? (best.naam || 'een ster zonder naam') : '', dichtstD: bd};
    }
    const s = S0[i];
    return {i, naam: s.naam || 'Ster zonder naam', d: s.d, dNu: plek(s.i).length(), tijd: T.tijd, mag: s.mag, lum: s.lum, spect: s.spect, T: Math.round(temperatuur(s) / 100) * 100,
      soort: soort(s), oog: s.mag <= 6, vertrok: s.d < JAAR ? Math.round(JAAR - s.d) : null, zon: s.naam === 'Zon'};
  }
  let vlucht = null;
  function vlieg(doelT, doelC) {
    T.afstDoel = null;
    if (RM) { controls.target.copy(doelT); camera.position.copy(doelC); return; }
    vlucht = {t0: performance.now(), d: 1400, vt: controls.target.clone(), vc: camera.position.clone(), doelT, doelC};
  }
  function beginbeeld() {
    T.focus = null; L.forEach(o => o.el.classList.remove('aan'));
    vlieg(BEGIN.t.clone(), T.ver ? new THREE.Vector3(0, 900, 1700) : BEGIN.c.clone());
    opties.opKeuze && opties.opKeuze(null);
  }
  function vanafZon(doelNaam) {          // kijk rond vanaf de zon
    const s = S0.find(x => x.naam === doelNaam) || S0.find(x => x.naam === 'Betelgeuze');
    const dir = new THREE.Vector3(s.x, s.y, s.z).normalize();
    T.focus = null; L.forEach(o => o.el.classList.remove('aan'));
    vlieg(dir.clone().multiplyScalar(0.01), dir.clone().multiplyScalar(-0.004));
    opties.opKeuze && opties.opKeuze(null);
  }

  let W = 1, H = 1;
  function maatZet() { const r = houder.getBoundingClientRect(); W = Math.max(50, r.width); H = Math.max(50, r.height); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(() => { maatZet(); if (!T.actief) teken(); }); ro.observe(houder);

  const v = new THREE.Vector3();
  function labels() {
    const camD = camera.position.length();
    for (const o of L) {
      if (o.vy) { const toon = T.namen || T.focus === o.vy.id; o.el.style.display = toon ? '' : 'none'; if (!toon) continue; v.copy(plek(o.vy.id)); }
      else {
        const s = o.s, dicht = camera.position.distanceTo(plek(s.i, v)) < 5;
        const toon = s.i === T.focus || (T.namen && zicht[s.i] > 0 && (dicht || (s.ver ? s.mag < 1.6 || camD > 600 : (o.bekend && (s.d <= 12 || s.mag < 2.5 || camD < 25)))));
        o.el.style.display = toon ? '' : 'none'; if (!toon) continue;
        plek(s.i, v);
      }
      const d = camera.position.distanceTo(v); v.project(camera);
      if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1 || d < 1e-4) { o.el.style.visibility = 'hidden'; continue; }
      o.el.style.visibility = 'visible';
      o.el.style.transform = `translate(${(v.x + 1) / 2 * W + 8}px,${(1 - v.y) / 2 * H - 22}px)`;
    }
    for (const o of RL) {
      const toon = T.ringen && (o.r <= 50 || T.ver); o.el.style.display = toon ? '' : 'none'; if (!toon) continue;
      v.set(o.r * Math.cos(-.5), 0, o.r * Math.sin(-.5)); v.project(camera);
      if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) { o.el.style.visibility = 'hidden'; continue; }
      o.el.style.visibility = 'visible'; o.el.style.transform = `translate(${(v.x + 1) / 2 * W}px,${(1 - v.y) / 2 * H}px)`;
    }
  }
  const mark = maakMarkering(laag); mark.zet(new THREE.Vector3(), 30 * AE_LJ, 'Zonnestelsel tot Neptunus (60 AE breed)');
  function teken() { labels(); mark.teken(camera, W, H); renderer.render(scene, camera); }
  let vorige = performance.now(), id = 0;
  function stap(nu) {
    if (!T.actief) return;
    const dt = Math.min(.1, (nu - vorige) / 1000); vorige = nu;
    if (vlucht) {
      const t = Math.min(1, (nu - vlucht.t0) / vlucht.d), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      controls.target.lerpVectors(vlucht.vt, vlucht.doelT, e); camera.position.lerpVectors(vlucht.vc, vlucht.doelC, e);
      if (t >= 1) vlucht = null;
    } else if (T.focus !== null && T.focus !== undefined) {
      const doel = plek(T.focus).clone(), k = RM ? 1 : Math.min(1, dt * 4);
      const oud = controls.target.clone(), nieuw = oud.clone().lerp(doel, k);
      camera.position.add(nieuw.clone().sub(oud)); controls.target.copy(nieuw);
      if (T.afstDoel) {
        const off = camera.position.clone().sub(controls.target), d = off.length();
        const nd = Math.exp(Math.log(d) + (Math.log(T.afstDoel) - Math.log(d)) * k);
        camera.position.copy(controls.target).add(off.multiplyScalar(nd / d));
        if (Math.abs(Math.log(nd / T.afstDoel)) < .01) T.afstDoel = null;
      }
    }
    controls.update(); teken();
    id = requestAnimationFrame(stap);
  }
  controls.addEventListener('start', () => { T.afstDoel = null; vlucht = null; });

  /* klikken: dichtstbijzijnde zichtbare ster op het scherm */
  let neer = null;
  canvas.addEventListener('pointerdown', e => { neer = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!neer || Math.hypot(e.clientX - neer[0], e.clientY - neer[1]) > 5) return;
    const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    let best = null, bd = 16;
    for (const s of S0) { if (!zicht[s.i]) continue; plek(s.i, v).project(camera); if (v.z > 1) continue;
      const dx = (v.x + 1) / 2 * W - mx, dy = (1 - v.y) / 2 * H - my, d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = s.i; } }
    if (best !== null) kies(best);
  });

  maatZet(); teken();
  const telling = {binnen50: S0.filter(s => !s.ver && s.naam !== 'Zon').length, oog50: S0.filter(s => !s.ver && s.naam !== 'Zon' && s.mag <= 6).length};
  return {
    start() { if (T.actief) return; T.actief = true; vorige = performance.now(); maatZet(); id = requestAnimationFrame(stap); },
    stop() { T.actief = false; cancelAnimationFrame(id); },
    kies(naamOfI) { const vy = VOY.find(x => x.id === naamOfI || x.naam === naamOfI); if (vy) return kies(vy.id);
      const i = typeof naamOfI === 'number' ? naamOfI : (S0.find(s => s.naam === naamOfI) || {}).i; if (i !== undefined) kies(i); },
    zetTijd(j) { T.tijd = j; bijwerken(); zichtbaarheid(); if (!T.actief) teken(); if (T.focus !== null && opties.opKeuze) opties.opKeuze(info(T.focus)); },
    get tijd() { return T.tijd; },
    beginbeeld, info, vanafZon, telling,
    lijst: [...VOY.map(x => ({i: x.id, naam: x.naam, d: 0, ver: false})), ...S0.filter(s => s.naam).map(s => ({i: s.i, naam: s.naam, d: s.d, ver: s.ver}))],
    zoom(f) { T.afstDoel = null; const off = camera.position.clone().sub(controls.target); camera.position.copy(controls.target).add(off.multiplyScalar(f)); },
    zetNamen(a) { T.namen = a; }, zetRingen(a) { T.ringen = a; zichtbaarheid(); }, zetLijnen(a) { T.lijnen = a; zichtbaarheid(); },
    zetVer(a) { T.ver = a; zichtbaarheid(); if (a && T.focus === null) vlieg(BEGIN.t.clone(), new THREE.Vector3(0, 900, 1700)); },
    zetOog(a) { T.oog = a; zichtbaarheid(); },
    zetVorige(a) { mark.aan(a); if (!T.actief) teken(); },
    get toestand() { return {namen: T.namen, ringen: T.ringen, lijnen: T.lijnen, ver: T.ver, oog: T.oog}; },
    get focus() { return T.focus; }
  };
}
