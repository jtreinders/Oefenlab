/* =====================================================================
   Het waarneembare heelal in 3D (Schaal van het universum, fase 6)
   - Eenheid: 1 = 1 miljard lichtjaar; supergalactisch vlak horizontaal
     (zelfde assen als Laniakea). De Melkweg staat in het midden: dat is
     ons uitkijkpunt, geen middelpunt van het heelal.
   - Het kosmisch web is een SIMULATIE (geen kaart): knopen op een
     verschoven rooster, draden van stipjes ertussen. Dichtbij op de echte
     maat (leegtes van een paar honderd miljoen lj), verder weg grover.
   - Tijd: schaalfactor a(t) uit het standaardmodel (Planck 2018:
     H0 = 67,7 km/s/Mpc, materie 0,311, donkere energie 0,689, straling).
     Het getoonde gebied is het stuk heelal dat wij NU kunnen zien.
   ===================================================================== */
import * as THREE from 'three';
import {basis, rnd, sgRichting} from './stelsels3d.js';

const RAND = 46.5, CMB = 45.3;                    // miljard lj (meebewegende afstand nu)
export const NU = 13.79e9;                       // leeftijd van het heelal (jaar)
export const EERSTE_LICHT = 380000, EERSTE_STERREN = 2e8;

/* ---------- kosmologie: a(t) via een tabel ---------- */
const OM = .3111, OL = .6889, OR = 9.2e-5, TH = 977.8 / 67.66;   // 1/H0 in miljard jaar
const TAB = (() => {          // t(a) = ∫ da / (a H(a)), logaritmische stappen in a
  const n = 3000, la0 = Math.log(1e-8), uit = [];
  let t = 0, vorigeA = 1e-8; uit.push([0, 0]);
  for (let i = 1; i <= n; i++) {
    const a = Math.exp(la0 + (0 - la0) * i / n), am = Math.sqrt(a * vorigeA);
    t += (a - vorigeA) / (am * Math.sqrt(OM / am ** 3 + OL + OR / am ** 4)) * TH; uit.push([t * 1e9, a]); vorigeA = a;
  }
  const schaal = NU / uit[uit.length - 1][0]; uit.forEach(r => r[0] *= schaal);   // precies 13,79 miljard jaar voor a = 1
  return uit;
})();
export function schaalfactor(jaar) {
  if (jaar <= 0) return 0; if (jaar >= NU) return 1;
  let lo = 0, hi = TAB.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (TAB[m][0] < jaar) lo = m; else hi = m; }
  const [t0, a0] = TAB[lo], [t1, a1] = TAB[hi], f = (jaar - t0) / (t1 - t0 || 1);
  return a0 + (a1 - a0) * f;
}

/* ---------- kosmisch web (simulatie) ---------- */
function web(r, R0, R1, s, perDraad, perKnoop, helder, uit) {
  const gs = () => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const n = Math.ceil(R1 / s), K = [], cel = new Map(), sleutel = (i, j, k) => (i + 512) * 1048576 + (j + 512) * 1024 + (k + 512);
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -n; k <= n; k++) {
    const p = new THREE.Vector3((i + (r() - .5) * .9) * s, (j + (r() - .5) * .9) * s, (k + (r() - .5) * .9) * s), d = p.length();
    if (d > R1 + s || d < R0 - s) continue;
    const knoop = {p, i: K.length, gewicht: .4 + r() * r() * 2.4}; K.push(knoop); cel.set(sleutel(i, j, k), knoop);
  }
  const C = [];      // draden: elke knoop naar zijn 3 dichtstbijzijnde buren
  const gezien = new Set();
  for (const knoop of K) {
    const [i, j, k] = knoop.p.toArray().map(x => Math.round(x / s)), bur = [];
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
      const o = cel.get(sleutel(i + a, j + b, k + c)); if (o && o !== knoop) bur.push([o.p.distanceTo(knoop.p), o]);
    }
    bur.sort((x, y) => x[0] - y[0]);
    for (const [, o] of bur.slice(0, 3)) { const id = Math.min(o.i, knoop.i) * 1e6 + Math.max(o.i, knoop.i); if (!gezien.has(id)) { gezien.add(id); C.push([knoop, o]); } }
  }
  const voeg = (p, glad, kl, m) => { const d = p.length(); if (d < R0 || d > R1) return;
    uit.p.push(p.x, p.y, p.z); uit.q.push(glad.x, glad.y, glad.z); uit.k.push(kl[0], kl[1], kl[2]); uit.m.push(m); };
  const v = new THREE.Vector3(), w = new THREE.Vector3(), dik = s * .045;
  const KL = [[.75, .82, 1], [.95, .9, 1], [1, .86, .7]];
  for (const [a, b] of C) {
    const m = Math.round(perDraad * (a.gewicht + b.gewicht) / 2);
    for (let q = 0; q < m; q++) {
      const f = r(); v.lerpVectors(a.p, b.p, f).add(w.set(gs() * dik, gs() * dik, gs() * dik));
      voeg(v, v.clone().add(w.set(gs(), gs(), gs()).multiplyScalar(s * .45)), KL[q % 3], helder);   // vóór de structuurvorming: gladder verdeeld
    }
  }
  for (const knoop of K) {     // clusters op de knopen
    const m = Math.round(perKnoop * knoop.gewicht);
    for (let q = 0; q < m; q++) { v.copy(knoop.p).add(w.set(gs(), gs(), gs()).multiplyScalar(s * .05));
      voeg(v, v.clone().add(w.set(gs(), gs(), gs()).multiplyScalar(s * .45)), [1, .92, .78], helder * 1.25); }
  }
}

/* ---------- achtergrondstraling: vlekkenpatroon (schets van de Planck-kaart) ---------- */
function cmbTextuur() {
  const W = 512, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), img = g.createImageData(W, H), r = rnd(1965);
  const G = 24, rooster = Float32Array.from({length: G ** 3}, () => r() * 2 - 1);
  const ruis = (x, y, z) => {            // waardenruis in 3D (naadloos op de bol)
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), fx = x - xi, fy = y - yi, fz = z - zi, sm = t => t * t * (3 - 2 * t);
    const at = (i, j, k) => rooster[(((i % G) + G) % G) * G * G + (((j % G) + G) % G) * G + (((k % G) + G) % G)];
    const l = (a, b, t) => a + (b - a) * sm(t);
    return l(l(l(at(xi, yi, zi), at(xi + 1, yi, zi), fx), l(at(xi, yi + 1, zi), at(xi + 1, yi + 1, zi), fx), fy),
      l(l(at(xi, yi, zi + 1), at(xi + 1, yi, zi + 1), fx), l(at(xi, yi + 1, zi + 1), at(xi + 1, yi + 1, zi + 1), fx), fy), fz);
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const lon = x / W * 2 * Math.PI, lat = (y / H - .5) * Math.PI, px = Math.cos(lat) * Math.cos(lon), py = Math.sin(lat), pz = Math.cos(lat) * Math.sin(lon);
    let v = 0, f = 2.5, amp = .55; for (let o = 0; o < 4; o++) { v += ruis(px * f + 7, py * f + 3, pz * f + 11) * amp; f *= 2.1; amp *= .55; }
    const t = Math.max(-1, Math.min(1, v * 1.6));
    const R = t > 0 ? 255 : 255 * (1 + t * .85), Gc = t > 0 ? 255 * (1 - t * .55) : 255 * (1 + t * .55), B = t > 0 ? 255 * (1 - t * .95) : 255;
    const i = (y * W + x) * 4; img.data[i] = R; img.data[i + 1] = Gc; img.data[i + 2] = B; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}

export async function maakHeelal(houder, opties = {}) {
  const MY = 3.26156 / 70 / 1000;                 // miljard lj per km/s (zelfde regel als bij Laniakea)
  const GA = sgRichting(188.1, 7.1, 4870 * MY);
  const O = [
    {id: 'mw', naam: 'Melkweg (hier zijn wij)', p: new THREE.Vector3(), altijd: true, afst: 1.6, extra: {terug: 0},
      tekst: 'Hier zijn wij. Op deze schaal is de Melkweg veel kleiner dan een stofje. Wij zitten in het midden van ons waarneembare heelal, maar dat is geen middelpunt van het heelal: vanuit elk sterrenstelsel zie je een even groot stuk.'},
    {id: 'lan', naam: 'Laniakea', p: GA.clone().multiplyScalar(.7), half: true, afst: 1.4, extra: {terug: .2},
      tekst: 'Ons supercluster, ongeveer 520 miljoen lichtjaar breed (gele bol). In het hele waarneembare heelal passen er miljoenen van.'},
    {id: 'sha', naam: 'Shapley-concentratie', p: sgRichting(148.9, -1.4, 14500 * MY), half: true, afst: 2.5, extra: {terug: .64},
      tekst: 'De zwaarste concentratie van sterrenstelsels in onze omgeving, op ongeveer 650 miljoen lichtjaar.'},
    {id: 'mom', naam: 'MoM-z14 (verste sterrenstelsel)', p: sgRichting(99.25, -40.79, 33.8), altijd: true, afst: 14, extra: {terug: 13.5},
      tekst: 'Het verste sterrenstelsel dat we kennen, gevonden met de James Webb-telescoop (2025). Het licht vertrok 280 miljoen jaar na de oerknal en was 13,5 miljard jaar onderweg. Door de uitdijing staat het stelsel nu 33,8 miljard lichtjaar ver.'},
    {id: 'cmb', naam: 'Kosmische achtergrondstraling', p: sgRichting(25, 30, CMB), altijd: true, afst: 45, extra: {terug: 13.79},
      tekst: 'Het oudste licht dat we kunnen zien. Het ontstond 380 000 jaar na de oerknal, toen het heelal doorzichtig werd. Het komt van alle kanten en is afgekoeld tot −270 °C. We meten het als microgolven. De vlekjes zijn kleine verschillen in temperatuur: daaruit groeide later het kosmisch web.'},
    {id: 'rand', naam: 'Rand van het waarneembare heelal', p: sgRichting(250, -25, RAND), altijd: true, afst: 55, extra: {terug: 13.79},
      tekst: 'Verder kunnen we niet kijken: licht van verder weg heeft ons nog niet bereikt. Het heelal zelf gaat waarschijnlijk veel verder, misschien oneindig. Een wezen in een ver sterrenstelsel heeft zijn eigen waarneembare heelal, met zichzelf in het midden.'}
  ];
  const P0 = O.map(o => o.p.clone());
  const CFG = {aria: 'Het waarneembare heelal in 3D: een simulatie van het kosmisch web met de achtergrondstraling als rand. Sleep om te draaien, knijp of scroll om te zoomen.',
    near: .0005, far: 2400, eenheid: 1e9, begin: {t: new THREE.Vector3(), c: new THREE.Vector3(0, 48, 112)}, objecten: O, wij: new THREE.Vector3(), dichtbij: 3, soort: 'heelal',
    ringen: [[1, '1 miljard lichtjaar'], [10, '10 miljard lichtjaar'], [RAND, '46,5 miljard lichtjaar']]};
  const b = basis(houder, opties, CFG);
  const RL0 = b.RL.map(x => x.p.clone());
  b.mark.zet(O[1].p, () => .26 * Math.max(S.a, 2e-6), 'Laniakea (ongeveer 520 miljoen lichtjaar breed)');
  const PR = b.renderer.getPixelRatio();
  const heel = new THREE.Group(); b.scene.add(heel);
  const S = {jaar: NU, a: 1, cmb: true};

  /* web: drie lagen, van fijn (dichtbij) naar grof (ver weg) */
  /* lagen: [binnen, buiten, stap, stipjes per draad, per knoop, helderheid, dichtbij, ver, zwakst];
     een fijne laag dooft uit als je van ver kijkt, anders wordt het midden een witte vlek */
  const LAGEN = [[0, 2, .26, 9, 6, 1.5, 4, 30, .04], [2, 12, 1.5, 7, 5, 2.2, 20, 90, .15], [12, RAND, 5, 7, 6, 2.6, 1e9, 2e9, 1]];
  const r = rnd(13800), U = {pr: {value: PR}, groei: {value: 1}, licht: {value: 1}, sterkte: {value: 1}};
  let aantal = 0;
  const mat = new THREE.ShaderMaterial({
    uniforms: {...U, laag: {value: 1}},
    vertexShader: `attribute vec3 kleur; attribute float maat; attribute vec3 glad; uniform float pr; uniform float groei; uniform float licht; varying vec3 vK;
      void main(){ vec3 p = mix(glad, position, groei); vec4 mv = modelViewMatrix * vec4(p,1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = maat * pr * clamp(14.0 / max(-mv.z, .0001), .55, 3.0);
        vK = mix(vec3(.13,.055,.045), kleur, licht); }`,
    fragmentShader: `varying vec3 vK; uniform float sterkte; uniform float laag; void main(){ float d = length(gl_PointCoord - .5) * 2.0; if (d > 1.0) discard; gl_FragColor = vec4(vK * sterkte * laag, pow(1.0 - d, 1.6) * .5); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const midden = new THREE.Vector3();
  for (const [R0, R1, st, pd, pk, hl, dichtbij, ver, zwak] of LAGEN) {
    const D = {p: [], q: [], k: [], m: []}; web(r, R0, R1, st, pd, pk, hl, D); aantal += D.m.length;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(D.p, 3)); geo.setAttribute('glad', new THREE.Float32BufferAttribute(D.q, 3));
    geo.setAttribute('kleur', new THREE.Float32BufferAttribute(D.k, 3)); geo.setAttribute('maat', new THREE.Float32BufferAttribute(D.m, 1));
    const m = mat.clone(); Object.assign(m.uniforms, U, {laag: {value: 1}});
    const pts = new THREE.Points(geo, m); pts.frustumCulled = false;
    pts.onBeforeRender = (rd, sc, cam) => {      // afstand van de camera tot het midden, in meebewegende eenheden
      const d = cam.position.distanceTo(midden) / Math.max(S.a, 2e-6), f = Math.max(0, Math.min(1, Math.log(d / dichtbij) / Math.log(ver / dichtbij)));
      m.uniforms.laag.value = Math.exp(Math.log(zwak) * f);
    };
    heel.add(pts);
  }
  const wij = new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3()]), new THREE.PointsMaterial({color: 0xff3b30, size: 9, sizeAttenuation: false}));
  b.scene.add(wij);
  /* Laniakea */
  const lan = new THREE.Mesh(new THREE.SphereGeometry(.26, 32, 16), new THREE.MeshBasicMaterial({color: 0xffc860, transparent: true, opacity: .12, depthWrite: false}));
  lan.position.copy(O[1].p); heel.add(lan);
  /* MoM-z14: stipje */
  const mom = new THREE.Points(new THREE.BufferGeometry().setFromPoints([O[3].p]), new THREE.PointsMaterial({color: 0x9fe8ff, size: 7, sizeAttenuation: false}));
  heel.add(mom);
  /* achtergrondstraling en rand */
  const cmb = new THREE.Mesh(new THREE.SphereGeometry(CMB, 96, 48), new THREE.MeshBasicMaterial({map: cmbTextuur(), transparent: true, opacity: .2, side: THREE.BackSide, depthWrite: false}));   // binnenkant: achter het web
  heel.add(cmb);
  const rand = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(RAND, 24, 12)), new THREE.LineBasicMaterial({color: 0x8fa3d8, transparent: true, opacity: .16}));
  heel.add(rand);
  /* voor 380 000 jaar: heet, ondoorzichtig gas */
  const heet = new THREE.Mesh(new THREE.SphereGeometry(RAND, 64, 32), new THREE.MeshBasicMaterial({color: 0xffc58a, transparent: true, opacity: .97, depthWrite: false}));
  heet.visible = false; heel.add(heet);


  function zetJaar(j) {
    S.jaar = Math.max(0, Math.min(NU, j)); S.a = schaalfactor(S.jaar);
    const a = Math.max(S.a, 2e-6); CFG.dichtbij = 3 * a;
    heel.scale.setScalar(a); b.ringen.scale.setScalar(a);
    O.forEach((o, i) => o.p.copy(P0[i]).multiplyScalar(a)); b.RL.forEach((x, i) => x.p.copy(RL0[i]).multiplyScalar(a));
    const gMiljard = S.jaar / 1e9;
    U.groei.value = Math.min(1, Math.pow(S.a, .85));
    U.licht.value = Math.max(0, Math.min(1, (gMiljard - .15) / .85));
    U.sterkte.value = .45 + .55 * U.licht.value;
    const ondoorzichtig = S.jaar < EERSTE_LICHT;
    heet.visible = ondoorzichtig; heet.material.color.set(S.jaar < 1000 ? 0xffffff : 0xffc58a);
    cmb.visible = S.cmb && !ondoorzichtig; mom.visible = O[3].altijd = S.jaar >= 2.8e8;   // MoM-z14 bestond nog niet
    if (!b.T.actief) b.teken();
  }
  function info(id) {
    const i = b.api.info(id); if (!i) return null;
    return {...i, jaar: S.jaar, a: S.a};
  }
  b.maatZet(); zetJaar(NU);
  const api = b.api;
  Object.defineProperties(api, {tijd: {get: () => S.jaar}, a: {get: () => S.a}});
  return Object.assign(api, {
    wij: 'mw', soort: 'heelal', aantal,
    info,
    zetTijd: zetJaar,
    zetCmb(a) { S.cmb = a; zetJaar(S.jaar); },
    /* camera op een passende afstand voor het gekozen moment */
    pasBeeld() { const a = Math.max(S.a, 2e-6), d = 125 * a; b.vlieg(new THREE.Vector3(), new THREE.Vector3(0, .42 * d, d)); }
  });
}
