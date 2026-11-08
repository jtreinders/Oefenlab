/* =====================================================================
   De Melkweg in 3D (Schaal van het universum, fase 4)
   Een MODEL, geen foto en geen kaart: we zitten zelf in de Melkweg.
   Gemeten maten: zon op 26 000 lj van het centrum, schijf ±100 000 lj
   breed en ±1000 lj dik, balk met halve lengte ±15 000 lj onder ±27°,
   armen als logaritmische spiralen (spoed ±12°) op de gemeten afstanden
   langs de lijn zon–centrum (Reid e.a. 2014/2019, vereenvoudigd).
   Objecten staan op hun echte richting (l, b) en afstand vanaf de zon.
   Eenheid: 1 = 1000 lichtjaar. Bovenaanzicht: noordpool van de Melkweg.
   Tijd: de zon draait in ±230 miljoen jaar rond; het patroon van de armen
   (±250 miljoen jaar) en de balk (±160 miljoen jaar) draaien als geheel.
   Blote oog: echte sterren tot magnitude 6 uit HYG v4.1 (data/oogsterren.json).
   ===================================================================== */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {maakMarkering} from './markering.js';

const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const R0 = 26;                                   // zon tot centrum (1000 lj)
const ZON = new THREE.Vector3(-R0, 0, 0);
const vanZon = (l, b, d) => new THREE.Vector3(Math.cos(b * Math.PI / 180) * Math.cos(l * Math.PI / 180), Math.sin(b * Math.PI / 180), -Math.cos(b * Math.PI / 180) * Math.sin(l * Math.PI / 180)).multiplyScalar(d).add(ZON);
/* armen: straal (1000 lj) waar de arm de lijn zon–centrum aan de kant van de zon kruist */
const ARMEN = [['Schild-Centaurusarm', 5.0 * 3.262, 3.2, 40], ['Boogschutterarm', 6.6 * 3.262, 4, 34], ['Orionarm (onze arm)', 8.4 * 3.262, 22, 32, true],
  ['Perseusarm', 9.9 * 3.262, 5, 48], ['Buitenarm', 13.0 * 3.262, 6, 52]];
const PSI = 12 * Math.PI / 180;
export const PERIODE = {zon: 230, armen: 250, balk: 160};     // miljoen jaar per rondje (draairichting: met de klok mee, van boven)
const MEE = new Set(['zon', 'orion', 'krab']);                 // draaien mee met de zon
const armPunt = (r0, r, kant = 0) => { const f = Math.PI + Math.log(r / r0) / Math.tan(PSI) + kant; return new THREE.Vector3(r * Math.cos(f), 0, -r * Math.sin(f)); };

export const OBJECTEN = [
  ['zon', 'Zon (hier zijn wij)', ZON.clone(), 'De zon draait in ongeveer 230 miljoen jaar één keer rond het centrum van de Melkweg, met ongeveer 230 km/s. Alle sterren uit het 3D-beeld "Sterren rond de zon" passen hier in een stipje van 100 lichtjaar.'],
  ['centrum', 'Sagittarius A*', new THREE.Vector3(0, 0, 0), 'In het centrum zit een zwart gat van ongeveer 4 miljoen keer de massa van de zon. Het licht ervan doet 26 000 jaar over de reis naar ons.'],
  ['lmc', 'Grote Magelhaense Wolk', vanZon(280.5, -32.9, 163), 'Een klein sterrenstelsel dat om de Melkweg draait, op 163 000 lichtjaar. Op het zuidelijk halfrond zie je hem met het blote oog.'],
  ['smc', 'Kleine Magelhaense Wolk', vanZon(302.8, -44.3, 200), 'Nog een klein sterrenstelsel naast de Melkweg, op 200 000 lichtjaar.'],
  ['sgr', 'Boogschutter-dwergstelsel', vanZon(5.6, -14.2, 70), 'Een klein sterrenstelsel dat door de Melkweg uit elkaar wordt getrokken. Het ligt op 70 000 lichtjaar, aan de andere kant van het centrum.'],
  ['omega', 'Omega Centauri', vanZon(309.1, 15.0, 17.1), 'Een bolhoop: ongeveer 10 miljoen sterren dicht op elkaar, op 17 000 lichtjaar.'],
  ['m13', 'M13 (bolhoop in Hercules)', vanZon(59.0, 40.9, 22.2), 'Een bolhoop met honderdduizenden sterren, op 22 000 lichtjaar. In 1974 is er een radiobericht naartoe gestuurd.'],
  ['orion', 'Orionnevel', vanZon(209.0, -19.4, 1.344), 'Een wolk van gas en stof waarin nieuwe sterren ontstaan, op 1344 lichtjaar. In de winter zie je hem met een verrekijker onder de gordel van Orion.'],
  ['krab', 'Krabnevel', vanZon(184.6, -5.8, 6.5), 'De rest van een ster die ontplofte. Het licht van die ontploffing (een supernova) werd in het jaar 1054 op aarde gezien.']
].map(([id, naam, p, tekst]) => ({id, naam, p, tekst}));

function rnd(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
function gloed(kleur) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, kleur); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export async function maakMelkweg(houder, opties = {}) {
  const canvas = document.createElement('canvas'); canvas.className = 'cv3d'; canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Een 3D-model van de Melkweg. Sleep om te draaien, knijp of scroll om te zoomen. Kies een object met de knoppen met namen.');
  const laag = document.createElement('div'); laag.className = 'lbl3d'; houder.append(canvas, laag);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, antialias: true}); } catch (e) { canvas.remove(); laag.remove(); throw new Error('geen-webgl'); }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const PR = renderer.getPixelRatio();
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x04050c);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.001, 20000);
  const BEGIN = {t: new THREE.Vector3(-4, 0, 0), c: new THREE.Vector3(-4, 95, 70)};
  camera.position.copy(BEGIN.c);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(BEGIN.t); controls.enableDamping = !RM; controls.dampingFactor = .08; controls.minDistance = .05; controls.maxDistance = 1500;
  controls.listenToKeyEvents(houder); controls.keyPanSpeed = 14;

  /* sterren van het model */
  const r = rnd(20261107), g = () => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const BAK = {schijf: {pos: [], kl: [], mt: []}, balk: {pos: [], kl: [], mt: []}};
  let bak = BAK.schijf;
  const voeg = (p, c, m) => { bak.pos.push(p.x, p.y, p.z); bak.kl.push(c.r, c.g, c.b); bak.mt.push(m); };
  const BLAUW = new THREE.Color(.72, .8, 1), WIT = new THREE.Color(1, .97, .92), GEEL = new THREE.Color(1, .82, .55), ROZE = new THREE.Color(1, .45, .6), ORANJE = new THREE.Color(1, .7, .45);
  for (const [, r0, rMin, rMax, kort] of ARMEN) {
    for (const kant of kort ? [0] : [0, Math.PI]) {          // elke grote arm ook aan de overkant (symmetrie)
      const n = kort ? 2200 : 7000;
      for (let k = 0; k < n; k++) {
        let rr = r0 * Math.exp((r() * 5 - 2.6) * Math.tan(PSI));     // ongeveer één slag per arm
        if (kort) rr = r0 + (r() - .5) * 9;
        if (!kort && (rr < 11 || rr > 54)) continue;
        const p = armPunt(r0, rr, kant), breed = kort ? 0.6 : 0.85;
        p.x += g() * breed; p.z += g() * breed; p.y = g() * .35;
        const jong = r() < .55;
        voeg(p, jong ? BLAUW : WIT, jong ? 2.3 : 1.6);
        if (r() < .012) for (let q = 0; q < 6; q++) voeg(new THREE.Vector3(p.x + g() * .25, p.y + g() * .08, p.z + g() * .25), ROZE, 2.2);   // gaswolken met nieuwe sterren
      }
    }
  }
  for (let k = 0; k < 16000; k++) {                       // gladde schijf (exponentieel)
    const rr = -9.5 * Math.log(1 - r() * .995), f = r() * 2 * Math.PI;
    if (rr > 55) continue;
    voeg(new THREE.Vector3(rr * Math.cos(f), g() * .5, rr * Math.sin(f)), (r() < .5 ? WIT : GEEL).clone().multiplyScalar(.35), 1.1);
  }
  const balk = 153 * Math.PI / 180; bak = BAK.balk;
  for (let k = 0; k < 9000; k++) {                        // balk en centrale verdikking
    const a = g() * 6.5, b = g() * 2.2, h = g() * 1.6;
    voeg(new THREE.Vector3(a * Math.cos(balk) - b * Math.sin(balk), h, -(a * Math.sin(balk) + b * Math.cos(balk))), r() < .6 ? GEEL : ORANJE, 1.5);
  }
  const mat = new THREE.ShaderMaterial({
    uniforms: {pr: {value: PR}, dim: {value: 1}},
    vertexShader: `attribute vec3 kleur; attribute float maat; uniform float pr; varying vec3 vK;
      void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = maat * pr * clamp(60.0 / max(-mv.z, .001), .7, 4.0); vK = kleur; }`,
    fragmentShader: `varying vec3 vK; uniform float dim; void main(){ float d = length(gl_PointCoord - .5) * 2.0; if (d > 1.0) discard; gl_FragColor = vec4(vK * dim, pow(1.0 - d, 1.8) * .55); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const groep = {armen: new THREE.Group(), balk: new THREE.Group(), zon: new THREE.Group()};
  for (const [k, b] of [['armen', BAK.schijf], ['balk', BAK.balk]]) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    geo.setAttribute('kleur', new THREE.Float32BufferAttribute(b.kl, 3));
    geo.setAttribute('maat', new THREE.Float32BufferAttribute(b.mt, 1));
    groep[k].add(new THREE.Points(geo, mat)); scene.add(groep[k]);
  }
  scene.add(groep.zon);
  const kern = new THREE.Sprite(new THREE.SpriteMaterial({map: gloed('rgba(255,215,150,.55)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true}));
  kern.scale.set(30, 30, 1); scene.add(kern);
  const ZICHT = {kern: kern.material, schijf: null};
  const schijf = new THREE.Mesh(new THREE.CircleGeometry(55, 96), new THREE.MeshBasicMaterial({map: gloed('rgba(140,150,210,.18)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide}));
  schijf.rotation.x = -Math.PI / 2; scene.add(schijf); ZICHT.schijf = schijf.material;

  /* objecten */
  const oMat = new THREE.PointsMaterial({color: 0xffffff, size: 6, sizeAttenuation: false});
  scene.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(OBJECTEN.filter(o => !MEE.has(o.id)).map(o => o.p)), oMat));
  groep.zon.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(OBJECTEN.filter(o => MEE.has(o.id) && o.id !== 'zon').map(o => o.p)), oMat));
  const zonStip = new THREE.Points(new THREE.BufferGeometry().setFromPoints([ZON]), new THREE.PointsMaterial({color: 0xff3b30, size: 10, sizeAttenuation: false}));
  groep.zon.add(zonStip);
  /* spoor van de zon in haar baan */
  const SPOOR = 361, spoorGeo = new THREE.BufferGeometry().setFromPoints(Array.from({length: SPOOR}, (_, k) => { const f = -k / (SPOOR - 1) * 2 * Math.PI; return new THREE.Vector3(-R0 * Math.cos(f), 0, R0 * Math.sin(f)); }));
  spoorGeo.setDrawRange(0, 0);
  scene.add(new THREE.Line(spoorGeo, new THREE.LineBasicMaterial({color: 0xff8a80, transparent: true, opacity: .8})));
  /* echte sterren die je met het blote oog ziet (HYG, magnitude <= 6) */
  const oog = {punten: null, aantal: 0, binnen1000: 0, binnen2000: 0};
  try {
    const data = await (await fetch(new URL('./data/oogsterren.json', import.meta.url))).json();
    const op = [], ok = [], om = [], kc = new THREE.Color();
    for (const [x, y, z, m, ci] of data.sterren) {
      op.push(ZON.x + x, y, z);
      const t = Math.max(0, Math.min(1, (ci + .3) / 2));          // kleurindex: blauw-wit tot oranje
      kc.setRGB(.7 + .3 * Math.min(1, t * 2), .78 + .12 * (1 - Math.abs(t - .4)), 1 - .55 * t); ok.push(kc.r, kc.g, kc.b);
      om.push(Math.max(1.3, Math.min(4, 3.4 - .38 * m)));
      const d = Math.hypot(x, y, z); oog.aantal++; if (d < 1) oog.binnen1000++; if (d < 2) oog.binnen2000++;
    }
    const og = new THREE.BufferGeometry();
    og.setAttribute('position', new THREE.Float32BufferAttribute(op, 3)); og.setAttribute('kleur', new THREE.Float32BufferAttribute(ok, 3)); og.setAttribute('maat', new THREE.Float32BufferAttribute(om, 1));
    oog.punten = new THREE.Points(og, new THREE.ShaderMaterial({
      uniforms: {pr: {value: PR}},
      vertexShader: `attribute vec3 kleur; attribute float maat; uniform float pr; varying vec3 vK; void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_PointSize = maat * pr; vK = kleur; }`,
      fragmentShader: `varying vec3 vK; void main(){ float d = length(gl_PointCoord - .5) * 2.0; if (d > 1.0) discard; gl_FragColor = vec4(vK, 1.0 - d * d); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}));
    oog.punten.visible = false; groep.zon.add(oog.punten);
  } catch (e) { /* zonder dit bestand werkt de rest gewoon */ }
  const oogRing = new THREE.Group(); oogRing.visible = false; groep.zon.add(oogRing);
  for (const rr of [1, 2]) oogRing.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length: 96}, (_, k) => new THREE.Vector3(ZON.x + rr * Math.cos(k / 48 * Math.PI), 0, rr * Math.sin(k / 48 * Math.PI)))),
    new THREE.LineBasicMaterial({color: 0xffd479, transparent: true, opacity: .75})));
  const stelsels = new THREE.Group(); scene.add(stelsels);       // Magelhaense Wolken als vlekjes
  for (const [id, rr, n] of [['lmc', 7, 1500], ['smc', 3.5, 700], ['sgr', 5, 600]]) {
    const o = OBJECTEN.find(x => x.id === id), p = [];
    for (let k = 0; k < n; k++) p.push(new THREE.Vector3(o.p.x + g() * rr * .5, o.p.y + g() * rr * .25, o.p.z + g() * rr * .5));
    stelsels.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(p), new THREE.PointsMaterial({color: 0xcfd8f5, size: 1.5, sizeAttenuation: false, transparent: true, opacity: .5})));
  }
  /* afstandsringen rond het centrum */
  const ringen = new THREE.Group(); ringen.visible = false; scene.add(ringen);
  for (const rr of [10, R0, 50]) ringen.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length: 200}, (_, k) => new THREE.Vector3(rr * Math.cos(k / 100 * Math.PI), 0, rr * Math.sin(k / 100 * Math.PI)))),
    new THREE.LineBasicMaterial({color: rr === R0 ? 0xff8a80 : 0x4f5d82, transparent: true, opacity: .7})));
  const zonBol = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length: 64}, (_, k) => new THREE.Vector3(ZON.x + .05 * Math.cos(k / 32 * Math.PI), 0, .05 * Math.sin(k / 32 * Math.PI)))),
    new THREE.LineBasicMaterial({color: 0xff8a80})); groep.zon.add(zonBol);

  /* labels */
  const L = [];
  for (const o of OBJECTEN) { const b = document.createElement('button'); b.type = 'button'; b.className = 'lb3'; b.textContent = o.naam; b.onclick = () => kies(o.id); laag.append(b); L.push({o, el: b, p: o.p.clone()}); }
  const ARMHOEK = [.9, .45, 0, -.5, -.9];
  const ARMLAB = ARMEN.map(([naam, r0, , , kort], k) => { const e = document.createElement('span'); e.className = 'lb3 afst arm'; e.textContent = naam;
    laag.append(e); return {el: e, p0: kort ? armPunt(r0, r0 + 4) : armPunt(r0, r0 * Math.exp(ARMHOEK[k] * Math.tan(PSI))), p: new THREE.Vector3()}; });
  const OOGLAB = [[1, '1000 lichtjaar'], [2, '2000 lichtjaar']].map(([rr, t]) => { const e = document.createElement('span'); e.className = 'lb3 afst'; e.textContent = t; laag.append(e); return {el: e, p0: new THREE.Vector3(ZON.x + rr * Math.cos(2.4), 0, rr * Math.sin(2.4)), p: new THREE.Vector3()}; });
  const RLAB = [[10, '10 000 lichtjaar'], [R0, '26 000 lichtjaar (de zon)'], [50, '50 000 lichtjaar']].map(([rr, t]) => { const e = document.createElement('span'); e.className = 'lb3 afst'; e.textContent = t; laag.append(e); return {el: e, p: new THREE.Vector3(rr * Math.cos(2.4), 0, rr * Math.sin(2.4))}; });

  const T = {namen: true, ringen: false, oog: false, myr: 0, focus: null, afstDoel: null, actief: false};
  const draai = (p, per, uit) => { const f = -2 * Math.PI * T.myr / per, c = Math.cos(f), s = Math.sin(f); return uit.set(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); };
  const nuP = o => (L.find(x => x.o === o) || {p: o.p}).p;
  function zetMyr(m) {
    T.myr = Math.max(0, Math.min(250, m));
    for (const k of ['armen', 'balk', 'zon']) groep[k].rotation.y = -2 * Math.PI * T.myr / PERIODE[k];
    spoorGeo.setDrawRange(0, Math.round(Math.min(1, T.myr / PERIODE.zon) * (SPOOR - 1)) + 1);
    for (const x of L) MEE.has(x.o.id) ? draai(x.o.p, PERIODE.zon, x.p) : x.p.copy(x.o.p);
    for (const x of OOGLAB) draai(x.p0, PERIODE.zon, x.p);
    for (const x of ARMLAB) draai(x.p0, PERIODE.armen, x.p);
  }
  function zetOog(a) {
    T.oog = a; mat.uniforms.dim.value = a ? .14 : 1; ZICHT.kern.opacity = a ? .15 : 1; ZICHT.schijf.opacity = a ? .15 : 1;
    if (oog.punten) oog.punten.visible = a; oogRing.visible = a;
    if (a) { kies('zon', true); T.afstDoel = 14; }
  }
  zetMyr(0);
  let vlucht = null;
  function vlieg(doelT, doelC) { T.afstDoel = null; if (RM) { controls.target.copy(doelT); camera.position.copy(doelC); return; } vlucht = {t0: performance.now(), d: 1500, vt: controls.target.clone(), vc: camera.position.clone(), doelT, doelC}; }
  const AFST = {zon: 6, centrum: 14, lmc: 60, smc: 60, sgr: 40, omega: 10, m13: 12, orion: 2.5, krab: 6};
  function kies(id, stil) {
    T.focus = id; const o = OBJECTEN.find(x => x.id === id);
    if (o) { T.afstDoel = AFST[id] || 10; L.forEach(x => x.el.classList.toggle('aan', x.o.id === id)); }
    if (!stil && opties.opKeuze) opties.opKeuze(info(id));
  }
  function info(id) {
    const o = OBJECTEN.find(x => x.id === id); if (!o) return null;
    return {id, naam: o.naam, tekst: o.tekst, dZon: o.p.distanceTo(ZON) * 1000, dCentrum: o.p.length() * 1000, myr: T.myr};
  }
  function beginbeeld() { T.focus = null; L.forEach(x => x.el.classList.remove('aan')); vlieg(BEGIN.t.clone(), BEGIN.c.clone()); opties.opKeuze && opties.opKeuze(null); }
  function zijaanzicht() { T.focus = null; L.forEach(x => x.el.classList.remove('aan')); vlieg(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1.2, 120)); opties.opKeuze && opties.opKeuze(null); }

  let W = 1, H = 1;
  function maatZet() { const b = houder.getBoundingClientRect(); W = Math.max(50, b.width); H = Math.max(50, b.height); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }
  new ResizeObserver(() => { maatZet(); if (!T.actief) teken(); }).observe(houder);
  const v = new THREE.Vector3();
  function zet(el, p, dx = 8, dy = -22) {
    v.copy(p).project(camera);
    if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) { el.style.visibility = 'hidden'; return; }
    el.style.visibility = 'visible'; el.style.transform = `translate(${(v.x + 1) / 2 * W + dx}px,${(1 - v.y) / 2 * H + dy}px)`;
  }
  function labels() {
    const camD = camera.position.distanceTo(controls.target);
    const hoog = Math.abs(camera.position.y - controls.target.y) / Math.max(camD, 1e-6);
    const zonNu = L.find(x => x.o.id === 'zon').p;
    for (const x of L) {
      const bijZon = x.o.id !== 'zon' && x.p.distanceTo(zonNu) < 8 && camera.position.distanceTo(x.p) > 18;
      const toon = x.o.id === T.focus || (T.namen && !bijZon); x.el.style.display = toon ? '' : 'none'; if (toon) zet(x.el, x.p);
    }
    for (const x of ARMLAB) { const toon = T.namen && camD > 25 && hoog > .35; x.el.style.display = toon ? '' : 'none'; if (toon) zet(x.el, x.p, -40, -8); }
    for (const x of OOGLAB) { const toon = T.oog && camera.position.distanceTo(x.p) < 40; x.el.style.display = toon ? '' : 'none'; if (toon) zet(x.el, x.p, 0, 0); }
    for (const x of RLAB) { x.el.style.display = T.ringen ? '' : 'none'; if (T.ringen) zet(x.el, x.p, 0, 0); }
  }
  const mark = maakMarkering(laag); mark.zet(L.find(x => x.o.id === 'zon').p, .05, 'Sterren rond de zon (100 lichtjaar breed)');
  function teken() { labels(); mark.teken(camera, W, H); renderer.render(scene, camera); }
  let vorige = performance.now(), id = 0;
  function stap(nu) {
    if (!T.actief) return;
    const dt = Math.min(.1, (nu - vorige) / 1000); vorige = nu;
    if (vlucht) {
      const t = Math.min(1, (nu - vlucht.t0) / vlucht.d), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      controls.target.lerpVectors(vlucht.vt, vlucht.doelT, e); camera.position.lerpVectors(vlucht.vc, vlucht.doelC, e); if (t >= 1) vlucht = null;
    } else if (T.focus) {
      const doel = nuP(OBJECTEN.find(x => x.id === T.focus)), k = RM ? 1 : Math.min(1, dt * 4);
      const oud = controls.target.clone(), nieuw = oud.clone().lerp(doel, k);
      camera.position.add(nieuw.clone().sub(oud)); controls.target.copy(nieuw);
      if (T.afstDoel) { const off = camera.position.clone().sub(controls.target), d = off.length(), nd = Math.exp(Math.log(d) + (Math.log(T.afstDoel) - Math.log(d)) * k);
        camera.position.copy(controls.target).add(off.multiplyScalar(nd / d)); if (Math.abs(Math.log(nd / T.afstDoel)) < .01) T.afstDoel = null; }
    }
    controls.update(); teken(); id = requestAnimationFrame(stap);
  }
  controls.addEventListener('start', () => { T.afstDoel = null; vlucht = null; });
  let neer = null;
  canvas.addEventListener('pointerdown', e => { neer = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!neer || Math.hypot(e.clientX - neer[0], e.clientY - neer[1]) > 5) return;
    const b = canvas.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top; let best = null, bd = 18;
    for (const o of OBJECTEN) { v.copy(nuP(o)).project(camera); if (v.z > 1) continue; const d = Math.hypot((v.x + 1) / 2 * W - mx, (1 - v.y) / 2 * H - my); if (d < bd) { bd = d; best = o.id; } }
    if (best) kies(best);
  });
  maatZet(); teken();
  return {
    start() { if (T.actief) return; T.actief = true; vorige = performance.now(); maatZet(); id = requestAnimationFrame(stap); },
    stop() { T.actief = false; cancelAnimationFrame(id); },
    kies, beginbeeld, info, zijaanzicht,
    lijst: OBJECTEN.map(o => ({i: o.id, naam: o.naam})),
    zoom(f) { T.afstDoel = null; const off = camera.position.clone().sub(controls.target); camera.position.copy(controls.target).add(off.multiplyScalar(f)); },
    zetNamen(a) { T.namen = a; }, zetRingen(a) { T.ringen = a; ringen.visible = a; },
    zetOog, oog,
    zetVorige(a) { mark.aan(a); if (!T.actief) teken(); },
    zetTijd(m) { zetMyr(m); if (!T.actief) teken(); },
    get tijd() { return T.myr; },
    get focus() { return T.focus; }
  };
}
