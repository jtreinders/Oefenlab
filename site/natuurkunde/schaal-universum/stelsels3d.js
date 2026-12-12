/* =====================================================================
   Lokale Groep en Laniakea in 3D (Schaal van het universum, fase 5)
   - Lokale Groep: Local Volume Database (Pace 2024, CC0), + Melkweg, M31, M33.
     Eenheid 1 = 1000 lichtjaar; Melkweg-vlak horizontaal.
   - Laniakea: 2MASS Redshift Survey (Huchra e.a. 2012), 39 652 sterrenstelsels.
     Afstand = snelheid / 70 km/s/Mpc. Eenheid 1 = 1 miljoen lichtjaar;
     supergalactisch vlak horizontaal.
   Beide: maakLokaleGroep(houder, opties) en maakLaniakea(houder, opties).
   ===================================================================== */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {maakMarkering} from './markering.js';

const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const sgRichting = (sgl, sgb, d) => { const a = sgl * Math.PI / 180, b = sgb * Math.PI / 180;   // supergalactisch → scène
  return new THREE.Vector3(Math.cos(b) * Math.cos(a), Math.sin(b), -Math.cos(b) * Math.sin(a)).multiplyScalar(d); };

function puntMateriaal(PR, schaal, max = 5) {
  return new THREE.ShaderMaterial({
    uniforms: {pr: {value: PR}},
    vertexShader: `attribute vec3 kleur; attribute float maat; uniform float pr; varying vec3 vK;
      void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = maat * pr * clamp(${schaal.toFixed(1)} / max(-mv.z, .0001), .6, ${max.toFixed(1)}); vK = kleur; }`,
    fragmentShader: `varying vec3 vK; void main(){ float d = length(gl_PointCoord - .5) * 2.0; if (d > 1.0) discard; gl_FragColor = vec4(vK, pow(1.0 - d, 1.7) * .8); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
}
function wolk(pts, kleuren, maten, mat) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  g.setAttribute('kleur', new THREE.Float32BufferAttribute(kleuren, 3));
  g.setAttribute('maat', new THREE.Float32BufferAttribute(maten, 1));
  return new THREE.Points(g, mat);
}
export function rnd(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

/* gemeenschappelijke basis: renderer, camera, labels, kiezen, volgen */
export function basis(houder, opties, cfg) {
  const canvas = document.createElement('canvas'); canvas.className = 'cv3d'; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', cfg.aria);
  const laag = document.createElement('div'); laag.className = 'lbl3d'; houder.append(canvas, laag);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, antialias: true}); } catch (e) { canvas.remove(); laag.remove(); throw new Error('geen-webgl'); }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x04050c);
  const camera = new THREE.PerspectiveCamera(50, 1, cfg.near, cfg.far);
  camera.position.copy(cfg.begin.c);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(cfg.begin.t); controls.enableDamping = !RM; controls.dampingFactor = .08; controls.minDistance = cfg.near * 20; controls.maxDistance = cfg.far / 4;
  controls.listenToKeyEvents(houder); controls.keyPanSpeed = 14;
  const O = cfg.objecten;                         // [{id, naam, p, tekst, afst, altijd}]
  const L = O.map(o => { const b = document.createElement('button'); b.type = 'button'; b.className = 'lb3'; b.textContent = o.naam; b.onclick = () => kies(o.id); laag.append(b); return {o, el: b}; });
  const ringen = new THREE.Group(); ringen.visible = false; scene.add(ringen);
  const RL = cfg.ringen.map(([r, t]) => {
    ringen.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length: 200}, (_, k) => new THREE.Vector3(r * Math.cos(k / 100 * Math.PI), 0, r * Math.sin(k / 100 * Math.PI)))),
      new THREE.LineBasicMaterial({color: 0x4f5d82, transparent: true, opacity: .7})));
    const e = document.createElement('span'); e.className = 'lb3 afst'; e.textContent = t; laag.append(e); return {el: e, p: new THREE.Vector3(r * Math.cos(2.4), 0, r * Math.sin(2.4))};
  });
  const T = {namen: true, ringen: false, focus: null, afstDoel: null, actief: false};
  let vlucht = null;
  function vlieg(doelT, doelC) { T.afstDoel = null; if (RM) { controls.target.copy(doelT); camera.position.copy(doelC); return; } vlucht = {t0: performance.now(), d: 1500, vt: controls.target.clone(), vc: camera.position.clone(), doelT, doelC}; }
  function kies(id, stil) { T.focus = id; const o = O.find(x => x.id === id); if (o) { T.afstDoel = o.afst; L.forEach(x => x.el.classList.toggle('aan', x.o.id === id)); } if (!stil && opties.opKeuze) opties.opKeuze(info(id)); }
  function info(id) { const o = O.find(x => x.id === id); if (!o) return null; return {id, naam: o.naam, tekst: o.tekst, d: o.p.distanceTo(cfg.wij) * cfg.eenheid, groep: o.groep, soort: cfg.soort, extra: o.extra}; }
  function beginbeeld() { T.focus = null; L.forEach(x => x.el.classList.remove('aan')); vlieg(cfg.begin.t.clone(), cfg.begin.c.clone()); opties.opKeuze && opties.opKeuze(null); }
  let W = 1, H = 1;
  function maatZet() { const b = houder.getBoundingClientRect(); W = Math.max(50, b.width); H = Math.max(50, b.height); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }
  new ResizeObserver(() => { maatZet(); if (!T.actief) teken(); }).observe(houder);
  const v = new THREE.Vector3();
  function zet(el, p, dx = 8, dy = -22) { v.copy(p).project(camera); if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) { el.style.visibility = 'hidden'; return; }
    el.style.visibility = 'visible'; el.style.transform = `translate(${(v.x + 1) / 2 * W + dx}px,${(1 - v.y) / 2 * H + dy}px)`; }
  function labels() {
    for (const x of L) { const cd = camera.position.distanceTo(x.o.p), dicht = cd < cfg.dichtbij; const toon = x.o.id === T.focus || (T.namen && (x.o.altijd || dicht || (x.o.half && cd < cfg.dichtbij * 3))); x.el.style.display = toon ? '' : 'none'; if (toon) zet(x.el, x.o.p); }
    for (const x of RL) { x.el.style.display = T.ringen ? '' : 'none'; if (T.ringen) zet(x.el, x.p, 0, 0); }
  }
  const mark = maakMarkering(laag);
  function teken() { labels(); mark.teken(camera, W, H); renderer.render(scene, camera); }
  let vorige = performance.now(), id = 0;
  function stap(nu) {
    if (!T.actief) return;
    const dt = Math.min(.1, (nu - vorige) / 1000); vorige = nu;
    if (vlucht) { const t = Math.min(1, (nu - vlucht.t0) / vlucht.d), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      controls.target.lerpVectors(vlucht.vt, vlucht.doelT, e); camera.position.lerpVectors(vlucht.vc, vlucht.doelC, e); if (t >= 1) vlucht = null; }
    else if (T.focus) {
      const doel = O.find(x => x.id === T.focus).p, k = RM ? 1 : Math.min(1, dt * 4), oud = controls.target.clone(), nieuw = oud.clone().lerp(doel, k);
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
    const b = canvas.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top; let best = null, bd = 16;
    for (const o of O) { v.copy(o.p).project(camera); if (v.z > 1) continue; const d = Math.hypot((v.x + 1) / 2 * W - mx, (1 - v.y) / 2 * H - my); if (d < bd) { bd = d; best = o.id; } }
    if (best) kies(best);
  });
  return {mark, scene, camera, renderer, controls, maatZet, teken, T, ringen, RL, vlieg, api: {
    start() { if (T.actief) return; T.actief = true; vorige = performance.now(); maatZet(); id = requestAnimationFrame(stap); },
    stop() { T.actief = false; cancelAnimationFrame(id); },
    kies, beginbeeld, info,
    lijst: O.map(o => ({i: o.id, naam: o.naam})),
    zoom(f) { T.afstDoel = null; const off = camera.position.clone().sub(controls.target); camera.position.copy(controls.target).add(off.multiplyScalar(f)); },
    zetNamen(a) { T.namen = a; }, zetRingen(a) { T.ringen = a; ringen.visible = a; },
    zetVorige(a) { mark.aan(a); if (!T.actief) teken(); },
    get focus() { return T.focus; }
  }};
}

/* een sterrenstelsel als schijf van stipjes (schets) */
function schijf(r, n, normaal, midden, kleurA, kleurB, seed) {
  const g = rnd(seed), gs = () => { let a = 0, b = 0; while (!a) a = g(); while (!b) b = g(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normaal.clone().normalize());
  const p = [], k = [], m = [], v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const kern = i < n * .25, rr = kern ? Math.abs(gs()) * r * .12 : Math.pow(g(), .8) * r, f = kern ? g() * 6.283 : Math.log(1 + rr / (r * .1)) * 2.6 + (i % 2) * Math.PI + gs() * .3;
    v.set(rr * Math.cos(f), gs() * r * (kern ? .06 : .015), rr * Math.sin(f)).applyQuaternion(q).add(midden);
    p.push(v.x, v.y, v.z); const c = kern ? kleurA : kleurB; k.push(c.r, c.g, c.b); m.push(kern ? 2 : 1.4);
  }
  return {p, k, m};
}

export async function maakLokaleGroep(houder, opties = {}) {
  const data = await fetch(opties.data || 'data/lokalegroep.json').then(r => { if (!r.ok) throw new Error('data'); return r.json(); });
  const S = data.stelsels.map(([naam, x, y, z, groep, Mv]) => ({naam, p: new THREE.Vector3(x, y, z), groep, Mv}));
  const MW = S.find(s => s.naam === 'Melkweg'), M31 = S.find(s => s.naam.startsWith('Andromeda (')), M33 = S.find(s => s.naam.startsWith('Driehoek'));
  const midden = MW.p.clone().lerp(M31.p, .5);
  const TEKST = {
    'Melkweg': 'Ons eigen sterrenstelsel, ongeveer 100 000 lichtjaar breed. Samen met Andromeda is het de grootste van de Lokale Groep.',
    'Andromeda (M31)': 'Het grootste sterrenstelsel van de Lokale Groep, op 2,5 miljoen lichtjaar. Op een donkere plek zie je hem met het blote oog. Andromeda en de Melkweg naderen elkaar. Een nauwe passage of samensmelting hangt af van hun dwarsbeweging, massa’s en begeleiders.',
    'Driehoeksnevel (M33)': 'Het derde grote sterrenstelsel van de Lokale Groep, op 2,7 miljoen lichtjaar. Het beweegt ten opzichte van Andromeda. Of M33 al eerder dicht langs Andromeda kwam, hangt af van het baanmodel.',
    'Grote Magelhaense Wolk': 'Het grootste begeleidende stelsel van de Melkweg, op 163 000 lichtjaar.',
    'Kleine Magelhaense Wolk': 'Een klein stelsel naast de Grote Magelhaense Wolk, op 200 000 lichtjaar.'
  };
  const HOOFD = new Set(['Melkweg', 'Andromeda (M31)', 'Driehoeksnevel (M33)', 'NGC 6822', 'IC 1613', 'WLM', 'NGC 3109']);
  const HALF = new Set(['Grote Magelhaense Wolk', 'Kleine Magelhaense Wolk', 'M32', 'NGC 205', 'Boogschutter-dwergstelsel', 'Leo I', 'Oven-dwergstelsel', 'IC 10']);
  const O = S.map((s, i) => ({id: 'g' + i, naam: s.naam, p: s.p, groep: s.groep, altijd: HOOFD.has(s.naam), half: HALF.has(s.naam), afst: s.groep === 'groot' ? 420 : 80,
    tekst: TEKST[s.naam] || `Een dwergstelsel: een klein sterrenstelsel met duizenden tot miljarden sterren. ${s.groep === 'melkweg' ? 'Het draait om de Melkweg.' : s.groep === 'andromeda' ? 'Het draait om Andromeda.' : 'Het hoort bij geen van de grote stelsels.'}`}));
  const b = basis(houder, opties, {aria: 'De Lokale Groep in 3D. Sleep om te draaien, knijp of scroll om te zoomen.', near: .05, far: 80000, eenheid: 1000,
    begin: {t: midden.clone(), c: midden.clone().add(new THREE.Vector3(0, 2600, 3600))}, objecten: O, wij: MW.p, dichtbij: 500, soort: 'lokalegroep',
    ringen: [[1000, '1 miljoen lichtjaar'], [2500, '2,5 miljoen lichtjaar'], [5000, '5 miljoen lichtjaar']]});
  const PR = b.renderer.getPixelRatio(), mat = puntMateriaal(PR, 900, 2.5);
  const delen = [];
  const blauw = new THREE.Color(.75, .82, 1), geel = new THREE.Color(1, .85, .6), roze = new THREE.Color(1, .75, .7);
  delen.push(schijf(50, 6000, new THREE.Vector3(0, 1, 0), MW.p, geel, blauw, 3));
  const n31 = M31.p.clone().normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 1.2).lerp(new THREE.Vector3(0, 1, 0), .25);
  delen.push(schijf(110, 7000, n31, M31.p, geel, roze, 4));
  delen.push(schijf(30, 2200, M33.p.clone().normalize().applyAxisAngle(new THREE.Vector3(1, 0, 0), .9), M33.p, geel, blauw, 5));
  const p = [], k = [], m = [];
  for (const d of delen) { p.push(...d.p); k.push(...d.k); m.push(...d.m); }
  for (const s of S) { if (s.groep === 'groot') continue; const c = s.groep === 'melkweg' ? blauw : s.groep === 'andromeda' ? roze : new THREE.Color(.7, 1, .8);
    p.push(s.p.x, s.p.y, s.p.z); k.push(c.r, c.g, c.b); m.push(Math.max(3, Math.min(10, 3.5 + (-s.Mv - 6) * .6))); }
  b.scene.add(wolk(p, k, m, mat));
  b.scene.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-26, 0, 0)]), new THREE.PointsMaterial({color: 0xff3b30, size: 8, sizeAttenuation: false})));
  b.ringen.position.copy(MW.p);
  b.mark.zet(MW.p, 50, 'Melkweg (100 000 lichtjaar breed)');
  b.maatZet(); b.teken();
  b.api.aantal = S.length; b.api.wij = 'g' + S.indexOf(MW);
  return b.api;
}

export async function maakLaniakea(houder, opties = {}) {
  const data = await fetch(opties.data || 'data/laniakea.json').then(r => { if (!r.ok) throw new Error('data'); return r.json(); });
  const pts = data.punten, n = pts.length / 3;
  const MY = 3.26156 / 70;                       // miljoen lichtjaar per km/s
  const C = [ // naam, sgl, sgb, afstand (Mlj), tekst
    ['Virgocluster', 102.9, -2.4, 54, 'De dichtstbijzijnde grote cluster: meer dan 1000 sterrenstelsels. Hij trekt de Lokale Groep naar zich toe.'],
    ['Ovencluster (Fornax)', 262.5, -42.1, 62, 'Een cluster van ongeveer 60 sterrenstelsels aan de zuidelijke hemel.'],
    ['Centauruscluster', 156.4, -11.4, 3400 * MY, 'Een rijke cluster in de richting van de Grote Aantrekker.'],
    ['Hydracluster', 139.3, -37.5, 3700 * MY, 'Een cluster van ongeveer 150 grote sterrenstelsels.'],
    ['Grote Aantrekker (Normacluster)', 188.1, 7.1, 4870 * MY, 'Het zwaartepunt van Laniakea. Alle sterrenstelsels in Laniakea, ook de Melkweg, bewegen hierheen. Hij ligt achter de Melkweg, dus we kunnen hem moeilijk zien.'],
    ['Perseus-Vissen', 347.9, -14.3, 5260 * MY, 'Een lange keten van sterrenstelsels. Hij hoort niet bij Laniakea: hier stroomt alles een andere kant op.'],
    ['Comacluster', 89.6, 8.3, 6925 * MY, 'Een van de rijkste clusters dichtbij: meer dan 1000 sterrenstelsels. Hier vond Fritz Zwicky in 1933 de eerste aanwijzing voor donkere materie.'],
    ['Herculescluster', 107.4, 49.4, 11000 * MY, 'Een cluster van ongeveer 200 sterrenstelsels, buiten Laniakea.'],
    ['Shapley-concentratie', 148.9, -1.4, 14500 * MY, 'De zwaarste concentratie van sterrenstelsels in onze omgeving. Misschien trekt hij Laniakea ook naar zich toe; daar wordt nog onderzoek naar gedaan.']
  ];
  const O = [{id: 'mw', naam: 'Melkweg (hier zijn wij)', p: new THREE.Vector3(0, 0, 0), altijd: true, afst: 60,
    tekst: 'Hier zijn wij. De Melkweg is in dit beeld kleiner dan een speldenprik: het hele beeld is honderden miljoenen lichtjaren breed.'},
    ...C.map(([naam, l, b, d, tekst], i) => ({id: 'c' + i, naam, p: sgRichting(l, b, d), tekst, altijd: true, afst: Math.max(60, d * .5)}))];
  const GA = O.find(o => o.naam.startsWith('Grote')).p;
  const b = basis(houder, opties, {aria: 'Laniakea in 3D: bijna 40 000 echte sterrenstelsels. Sleep om te draaien, knijp of scroll om te zoomen.', near: .1, far: 40000, eenheid: 1e6,
    begin: {t: GA.clone().multiplyScalar(.4), c: GA.clone().multiplyScalar(.4).add(new THREE.Vector3(150, 650, 900))}, objecten: O, wij: new THREE.Vector3(), dichtbij: 1e9, soort: 'laniakea',
    ringen: [[100, '100 miljoen lichtjaar'], [250, '250 miljoen lichtjaar'], [500, '500 miljoen lichtjaar']]});
  const PR = b.renderer.getPixelRatio(), mat = puntMateriaal(PR, 300);
  const kl = new Float32Array(n * 3), mt = new Float32Array(n), ps = new Float32Array(pts);
  for (let i = 0; i < n; i++) { const d = Math.hypot(ps[3 * i], ps[3 * i + 1], ps[3 * i + 2]), t = Math.min(1, d / 700);
    kl.set([.95 - .25 * t, .9 - .2 * t, 1], i * 3); mt[i] = 1.6; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(ps, 3)); g.setAttribute('kleur', new THREE.BufferAttribute(kl, 3)); g.setAttribute('maat', new THREE.BufferAttribute(mt, 1));
  b.scene.add(new THREE.Points(g, mat));
  b.scene.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3()]), new THREE.PointsMaterial({color: 0xff3b30, size: 9, sizeAttenuation: false})));
  /* grens van Laniakea: schatting (bol rond een punt tussen de Melkweg en de Grote Aantrekker) */
  const grens = new THREE.Mesh(new THREE.SphereGeometry(260, 64, 32), new THREE.MeshBasicMaterial({color: 0xffc860, transparent: true, opacity: .035, side: THREE.DoubleSide, depthWrite: false}));
  grens.position.copy(GA.clone().multiplyScalar(.7)); b.scene.add(grens);
  /* lijnen: de Melkweg stroomt naar de Grote Aantrekker */
  const pijl = new THREE.ArrowHelper(GA.clone().normalize(), new THREE.Vector3(), GA.length() * .92, 0xffd27a, 14, 8); b.scene.add(pijl);
  b.maatZet(); b.teken();
  b.mark.zet(new THREE.Vector3(), 5, 'Lokale Groep (ongeveer 10 miljoen lichtjaar breed)');
  b.api.aantal = n; b.api.wij = 'mw';
  b.api.zetGrens = a => { grens.visible = a; pijl.visible = a; };
  return b.api;
}
