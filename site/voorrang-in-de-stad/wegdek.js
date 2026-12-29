// Uitrusting van snelwegen en ringen: belijning, pijlen, portalen, wegwijzers, matrixborden, lantaarns en vangrails.
// Gegevens: Rijkswaterstaat (geografische areaalregistratie en Nationale Bewegwijzeringsdienst). Waar die ontbreken volgt de belijning uit breedte en soort weg.
import * as THREE from 'three';
import { tekenGeheel } from './vaarborden.js';
import { kaatst } from './nacht.js';

const RAD = Math.PI / 180;
// Pijlen, lengte 1, in de rijrichting (x) en naar links (y); driehoeken.
const kop = (x, y, h, l, b) => { const c = Math.cos(h), s = Math.sin(h), p = (u, v) => [x + (u * c - v * s), y + (u * s + v * c)]; return [p(0, b), p(0, -b), p(l, 0)]; };
const lijn = (a, b, w) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l * w / 2, ny = dx / l * w / 2; return [[a[0] + nx, a[1] + ny], [a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [a[0] + nx, a[1] + ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny]]; };
const PIJL = { // maten in meters bij een pijl van 7,5 m; het midden ligt op 0
  D: [...lijn([-3.75, 0], [1.4, 0], .15), ...kop(1.35, 0, 0, 2.4, .36)],
  R: [...lijn([-3.75, .3], [1.1, .3], .15), ...lijn([1.05, .33], [2.1, -.12], .2), ...kop(1.75, -.1, -58 * RAD, 1.05, .8)],
  T: [...lijn([-4, .95], [-4, -.95], .3), ...lijn([-4, .95], [4, 0], .22), ...lijn([-4, -.95], [4, 0], .22)],
  VR: [...lijn([-3.75, .5], [.4, .2], .2), ...lijn([.4, .2], [1.9, -.45], .24), ...kop(1.6, -.35, -24 * RAD, 2.0, .5)] };
const spiegel = v => v.map(([x, y]) => [x, -y]); PIJL.L = spiegel(PIJL.R); PIJL.VL = spiegel(PIJL.VR); PIJL.DR = [...PIJL.D, ...lijn([-1.2, 0], [.1, -.5], .18), ...kop(-.25, -.45, -58 * RAD, .8, .62)]; PIJL.DL = spiegel(PIJL.DR); PIJL.LR = [...lijn([-3.75, 0], [.9, 0], .15), ...lijn([.85, 0], [1.6, -.4], .18), ...lijn([.85, 0], [1.6, .4], .18), ...kop(1.3, -.4, -62 * RAD, .9, .7), ...kop(1.3, .4, 62 * RAD, .9, .7)]; PIJL.RL = PIJL.LR;

const uit = (q, k) => { const r = q.slice(k, k + 3).map(v => v / 100), P = [r]; for (let i = k + 3; i + 2 < q.length; i += 3) { const a = P.at(-1); P.push([a[0] + q[i] / 100, a[1] + q[i + 1] / 100, a[2] + q[i + 2] / 100]); } return P; };
// Verdeelt alles over de vakken. vak(x, y) geeft { p, b, ... }; p = witte driehoeken [x, hoogte, -y].
export function verdeel(n, U, vak) {
  const bij = (x, y, s, o) => { const v = vak(x, y); (v[s] ??= []).push(o); }, H = .045;
  const drie = (a, b, c) => { const P = vak(a[0], a[1]).p; if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) [b, c] = [c, b]; for (const z of [a, b, c]) P.push(z[0], z[2] + H, -z[1]); };
  // een streep met breedte b langs P; aan/uit in meters (0 = doorgetrokken)
  const streep = (P, b, aan, los, fase = 0) => { let s = fase; for (let i = 0; i < P.length - 1; i++) { const a = P[i], c = P[i + 1], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy); if (l < .01) continue; const nx = -dy / l * b / 2, ny = dx / l * b / 2, op = t => [a[0] + dx * t, a[1] + dy * t, a[2] + (c[2] - a[2]) * t]; const stuk = (u, v) => { const p = op(u / l), q = op(v / l); drie([p[0] + nx, p[1] + ny, p[2]], [p[0] - nx, p[1] - ny, p[2]], [q[0] - nx, q[1] - ny, q[2]]); drie([p[0] + nx, p[1] + ny, p[2]], [q[0] - nx, q[1] - ny, q[2]], [q[0] + nx, q[1] + ny, q[2]]); };
      if (!aan) stuk(0, l); else { const T = aan + los; let t = 0; while (t < l - .005) { const f = (s + t) % T, e = f < aan ? Math.min(l, t + aan - f) : Math.min(l, t + T - f); if (f < aan && e - t > .01) stuk(t, e); t = Math.max(e, t + .005); } } s += l; } };
  const tanden = P => { for (let i = 0; i < P.length - 1; i++) { const a = P[i], c = P[i + 1], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy), k = Math.max(1, Math.round(l / .75)); if (l < .3) continue; for (let j = 0; j < k; j++) { const t = (j + .15) / k, u = (j + .85) / k, z = a[2] + (c[2] - a[2]) * t, m = (t + u) / 2, nx = -dy / l * .6, ny = dx / l * .6; drie([a[0] + dx * t, a[1] + dy * t, z], [a[0] + dx * u, a[1] + dy * u, z], [a[0] + dx * m + nx, a[1] + dy * m + ny, z]); } } };
  const eigen = new Set(U?.wg || []), strook = new Map((U?.st || []).map(q => [q[0], q]));
  if (U) {
    for (const q of U.l) { const P = uit(q, 3); if (q[1] < 0) { if (!q.t) tanden(P); } else streep(P, q[0] / 100, q[1] / 100, q[2] / 100); }
    for (const q of U.v) { const P = uit(q, 1), h = q[0] * RAD, R = P.map(p => new THREE.Vector2(p[0], p[1])); let T; try { T = THREE.ShapeUtils.triangulateShape(R, []); } catch { continue; } // puntstuk: rand met schuine strepen
      const lig = P.map(p => p[0] * Math.cos(h) + p[1] * Math.sin(h)), dw = P.map(p => -p[0] * Math.sin(h) + p[1] * Math.cos(h)), l = Math.max(...lig) - Math.min(...lig), b = Math.max(...dw) - Math.min(...dw);
      if (b < .8 || l < 3) { for (const t of T) drie(...t.map(i => P[i])); continue; }
      for (let i = 0; i < P.length; i++) streep([P[i], P[(i + 1) % P.length]], .15, 0, 0);
      // schuine strepen: snij de veelhoek met banen onder 45 graden
      const c = Math.cos(h + .785), s = Math.sin(h + .785), D = P.map(p => p[0] * c + p[1] * s), d0 = Math.min(...D), d1 = Math.max(...D);
      for (let d = d0 + .6; d < d1 - .3; d += 1.7) { const X = []; for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; if ((D[i] - d) * (D[j] - d) < 0) { const t = (d - D[i]) / (D[j] - D[i]); X.push([0, 1, 2].map(k => P[i][k] + (P[j][k] - P[i][k]) * t)); } } X.sort((p, q) => (p[1] - q[1]) * c - (p[0] - q[0]) * s); for (let i = 0; i + 1 < X.length; i += 2) if (Math.hypot(X[i][0] - X[i + 1][0], X[i][1] - X[i + 1][1]) < 45) streep([X[i], X[i + 1]], .5, 0, 0); } }
    for (const [so, x, y, z, h, l] of U.p) { const V = PIJL[so]; if (!V) continue; const c = Math.cos(h * RAD), s = Math.sin(h * RAD), k = l / 75, T = V.map(([u, v]) => { u *= k; if (k < 1) v *= .85; return [x / 100 + u * c - v * s, y / 100 + u * s + v * c, z / 100]; }); for (let i = 0; i < T.length; i += 3) drie(T[i], T[i + 1], T[i + 2]); }
    const W = {}; for (const w of U.w) (W[w[7]] ??= []).push(w);
    for (const [i, [ax, ay, bx, by, z, half]] of U.po.entries()) bij((ax + bx) / 200, (ay + by) / 200, 'po', { a: [ax / 100, ay / 100], b: [bx / 100, by / 100], z: z / 100, half, top: Math.max(0, ...(W[i] || []).map(w => w[6] / 100)) });
    for (const w of U.w) bij(w[1] / 100, w[2] / 100, 'w', w); for (const m of U.m) bij(m[0] / 100, m[1] / 100, 'm', m); for (const l of U.la) bij(l[0] / 100, l[1] / 100, 'la', l); for (const b of U.vb || []) bij(b[0] / 100, b[1] / 100, 'vb', b);
    for (const r of U.ra) { const P = uit(r, 1); let i = 0; while (i < P.length - 1) { const j = Math.min(P.length - 1, i + 8); bij(P[i][0], P[i][1], 'ra', { s: r[0], P: P.slice(i, j + 1) }); i = j; } }
  }
  // Overige wegen: asstreep, rijstroken en kantstrepen naar breedte, snelheid en soort weg.
  for (const w of n.wegen) { if (!w.au || eigen.has(w.i) || w.t === 'FP' || w.t === 'NRB') continue; const lim = w.lim || 50, van = w.stop[0] + .6, tot = w.L - w.stop[1] - .6, L = tot - van, br = w.wr || w.w; if (L < 9 || (lim < 50 && !strook.has(w.i))) continue; const snel = lim >= 60;
    const langs = z => { const P = []; for (let s = van; ; s = Math.min(tot, s + 6)) { const q = n.punt(w, s); P.push([q.x + q.ty * z, q.y - q.tx * z, q.z]); if (s >= tot) break; } return P; }, h = br / 2;
    const O = strook.get(w.i); if (O) { // aantal rijstroken bekend
      const [, v, a] = O, k = v + a; if (!k) continue; const b = Math.min(3.5, Math.max(2.6, (br - (snel ? .7 : .2)) / k)), m = Math.min(h - .1, k * b / 2), los = lim >= 80 ? 9 : 3; if (k * 2.4 > br || (k < 2 && !snel)) { if (!(snel && br > 4)) continue; }
      if (k * 2.4 <= br) for (let i = 1; i < k; i++) { const z = -k * b / 2 + i * b; if (i === a && k > 2) { streep(langs(z - .12), .12, 0, 0); streep(langs(z + .12), .12, 0, 0); } else streep(langs(z), .12, 3, los); }
      if (snel) { streep(langs(-m), .12, 0, 0); streep(langs(m), .12, 0, 0); } continue; }
    if (w.e) { const k = Math.max(1, Math.min(4, Math.round((br - (snel ? .8 : .2)) / 3.3))), b = Math.min(3.5, (br - (snel ? .7 : .2)) / k), m = k * b / 2; for (let i = 1; i < k; i++) streep(langs(-m + i * b), .12, 3, lim >= 80 ? 9 : 3); if (snel && br > 4.5) { streep(langs(-m), .12, 0, 0); streep(langs(m), .12, 0, 0); } }
    else if (br >= 5.4 && !w.fs || br >= 6.4) { const k = br >= 12.4 ? 2 : 1, d = br >= 12.4 ? br / 4 : 0; if (k === 2) { streep(langs(-.12), .12, 0, 0); streep(langs(.12), .12, 0, 0); streep(langs(d), .12, 3, 3); streep(langs(-d), .12, 3, 3); } else streep(langs(0), .12, 3, lim >= 80 ? 9 : 3); if (snel && br > 6) { streep(langs(-h + .25), .12, 0, 0); streep(langs(h - .25), .12, 0, 0); } }
    // voorsorteerpijlen bij verkeerslichten, als de weg daar twee of meer stroken naar het kruispunt heeft
  }
}

/* ---------- voorwerpen ---------- */
const staal = new THREE.MeshStandardMaterial({ color: '#a9b0b3', metalness: .55, roughness: .45, side: THREE.DoubleSide }), beton = new THREE.MeshStandardMaterial({ color: '#b9b7b0', roughness: .92, side: THREE.DoubleSide }), zwart = new THREE.MeshStandardMaterial({ color: '#15181a', roughness: .6 }), grijs = new THREE.MeshStandardMaterial({ color: '#8d9498', roughness: .8, side: THREE.BackSide });
const doos = (l, h, b, x, y, z, r = 0) => { const g = new THREE.BoxGeometry(l, h, b); if (r) g.rotateY(r); g.translate(x, y, z); return g; };
const plaat = new THREE.PlaneGeometry(1, 1), matrixG = new THREE.BoxGeometry(1.25, 1.25, .3), beeldT = new Map(), lader = new THREE.TextureLoader();
export const BORDMAP = { map: '' }; // map van de stad
function bordM(id) { if (beeldT.has(id)) return beeldT.get(id); const m = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: false, alphaTest: .5, roughness: .55 }); m.visible = false; beeldT.set(id, m); lader.load(`${BORDMAP.map}wegwijzer/${id}.webp`, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; m.map = t; kaatst(m); m.visible = true; m.needsUpdate = true; }, undefined, () => { beeldT.delete(id); }); return m; }
// Bord en achterkant; per combinatie van bord en aanvullingen een plaatje.
const vaarT = new Map(), vaarG = new THREE.PlaneGeometry(2.6, 2.6).translate(0, -.14, 0), vaarA = vaarG.clone().scale(-1, 1, 1); for (const q of [plaat, vaarG, vaarA]) q.userData.vast = true; // gedeeld door alle vakken: niet opruimen
function vaarM(wat) { const k = JSON.stringify(wat); if (vaarT.has(k)) return vaarT.get(k); const maak = achter => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.scale(.5, .5); tekenGeheel(g, ...wat); if (achter) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#8b9094'; g.fillRect(0, 0, 512, 512); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return kaatst(new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, roughness: .55 })); }; const p = [maak(false), maak(true)]; vaarT.set(k, p); return p; }
export function wisBorden() { for (const m of beeldT.values()) { m.map?.dispose(); m.dispose(); } beeldT.clear(); for (const p of vaarT.values()) for (const m of p) { m.map.dispose(); m.dispose(); } vaarT.clear(); }
const lampG = {}; function lampVorm(armen) { if (lampG[armen]) return lampG[armen]; const d = [new THREE.CylinderGeometry(.05, .09, 1, 7).translate(0, .5, 0)]; return lampG[armen] = d[0]; }
const armG = new THREE.CylinderGeometry(.035, .045, 1, 6).rotateZ(-Math.PI / 2).translate(.5, 0, 0), kapG = new THREE.BoxGeometry(.75, .1, .28).translate(.2, 0, 0), kapM = new THREE.MeshStandardMaterial({ color: '#c6cccf', roughness: .5 });
// Bouwt de voorwerpen van een vak; g staat op (cx, 0, -cy). bestaand = lantaarns die al in het blok zitten.
export function bouwDelen(V, g, cx, cy, plak, bestaand) {
  const M = (ge, m, sch = true) => { const x = new THREE.Mesh(ge, m); x.castShadow = sch; x.receiveShadow = true; g.add(x); return x; }, m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), op = new THREE.Vector3(0, 1, 0);
  if (V.po) { const D = []; for (const p of V.po) { const ax = p.a[0] - cx, az = -(p.a[1] - cy), bx = p.b[0] - cx, bz = -(p.b[1] - cy), l = Math.hypot(bx - ax, bz - az), r = -Math.atan2(bz - az, bx - ax), H = 6.9, mx = (ax + bx) / 2, mz = (az + bz) / 2, z = p.z;
      if (!p.half) D.push(doos(.34, H + 1, .34, ax, z + H / 2 - .5, az, r), doos(.34, H + 1, .34, bx, z + H / 2 - .5, bz, r)); else D.push(doos(.4, H + 1, .4, p.kant ? bx : ax, z + H / 2 - .5, p.kant ? bz : az, r));
      const u = Math.sin(r), v = Math.cos(r); for (const [hy, o] of [[5.9, .3], [5.9, -.3], [6.8, .3], [6.8, -.3]]) D.push(doos(l, .11, .11, mx + u * o, z + hy, mz + v * o, r)); const k = Math.max(2, Math.round(l / 1.6)); for (let i = 0; i <= k; i++) { const t = i / k; D.push(doos(.06, .9, .6, ax + (bx - ax) * t, z + 6.35, az + (bz - az) * t, r)); } }
    M(plak(D), staal); D.forEach(d => d.dispose()); }
  for (const [id, x, y, z, h, br, ho, po, hoog] of V.w || []) { const b = br / 100, H = ho / 100, X = x / 100 - cx, Y = -(y / 100 - cy), r = (h - 90) * RAD, boven = po >= 0, vloer = boven ? hoog ? 6.45 : 5.15 : 1.5, mid = z / 100 + vloer + H / 2, o = boven ? .42 : .06; // de voorkant kijkt naar wie eraan komt
    const zet = (w, d) => { w.scale.set(b, H, 1); w.rotation.y = r; w.position.set(X - Math.cos(h * RAD) * d, mid, Y + Math.sin(h * RAD) * d); }; zet(M(plaat, bordM(id)), o + .02); zet(M(plaat, grijs, false), o);
    if (!boven) for (const s of [-.32, .32]) M(doos(.12, vloer + H + .3, .12, X + Math.cos(r) * b * s, z / 100 + (vloer + H) / 2 - .15, Y - Math.sin(r) * b * s), staal); }
  // Scheepvaartborden: [x, y, z, kijkrichting, paal, code, opschrift, boven, onder, links, rechts]
  for (const [x, y, z, h, paal, ...wat] of V.vb || []) { const [mv, ma] = vaarM(wat), r = (h + 90) * RAD, X = x / 100 - cx, Y = -(y / 100 - cy), H = z / 100 + (paal ? 2.6 : 0), vx = Math.cos(h * RAD), vy = -Math.sin(h * RAD);
    const a = M(vaarG, mv), b = M(vaarA, ma, false); for (const [w, d] of [[a, .13], [b, .11]]) { w.rotation.y = r; w.position.set(X + vx * d, H, Y + vy * d); } if (paal) M(doos(.09, 3.1, .09, X, z / 100 + 1.45, Y), staal); }
  if (V.m?.length) { const x = new THREE.InstancedMesh(matrixG, zwart, V.m.length); V.m.forEach(([a, b, z, h], i) => { q4.setFromAxisAngle(op, (h - 90) * RAD); m4.compose(new THREE.Vector3(a / 100 - cx - Math.cos(h * RAD) * .55, z / 100 + 5.75, -(b / 100 - cy) + Math.sin(h * RAD) * .55), q4, new THREE.Vector3(1, 1, 1)); x.setMatrixAt(i, m4); }); x.castShadow = true; g.add(x); }
  const la = (V.la || []).filter(l => !bestaand.some(([x, y]) => Math.hypot(x - l[0] / 100, y - l[1] / 100) < 4)); if (la.length) { const A = la.flatMap(l => l[5] === 2 ? [[l, 0], [l, 180]] : [[l, 0]]), p = new THREE.InstancedMesh(lampVorm(1), staal, la.length), a = new THREE.InstancedMesh(armG, staal, A.length), k = new THREE.InstancedMesh(kapG, kapM, A.length), e = new THREE.Vector3();
    la.forEach((l, i) => { m4.makeScale(1, l[4] / 10, 1); m4.setPosition(l[0] / 100 - cx, l[2] / 100, -(l[1] / 100 - cy)); p.setMatrixAt(i, m4); }); A.forEach(([l, d], i) => { const h = (l[3] + d) * RAD, w = l[5] === 0 ? .15 : l[4] > 90 ? 1.8 : 1.1, X = l[0] / 100 - cx, Y = l[2] / 100 + l[4] / 10 - .05, Z = -(l[1] / 100 - cy); q4.setFromAxisAngle(op, h); m4.compose(e.set(X, Y, Z), q4, new THREE.Vector3(w, 1, 1)); a.setMatrixAt(i, m4); m4.compose(e.set(X + Math.cos(h) * w, Y + .03, Z - Math.sin(h) * w), q4, new THREE.Vector3(1, 1, 1)); k.setMatrixAt(i, m4); }); for (const x of [p, a, k]) { x.castShadow = true; g.add(x); } }
  for (const s of [0, 1]) { const R = (V.ra || []).filter(r => r.s === s); if (!R.length) continue; const P = [], pal = [], prof = s ? [[-.3, 0], [-.12, .32], [-.08, .9], [.08, .9], [.12, .32], [.3, 0]] : [[0, .42], [.05, .5], [0, .585], [.05, .67], [0, .75]];
    for (const { P: L } of R) { const N = L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), pt = (i, [d, h]) => [L[i][0] - cx + N[i][0] * d, L[i][2] + h, -(L[i][1] - cy + N[i][1] * d)];
      for (let i = 0; i < L.length - 1; i++) { for (let j = 0; j < prof.length - 1; j++) { const a = pt(i, prof[j]), b = pt(i + 1, prof[j]), c = pt(i + 1, prof[j + 1]), d = pt(i, prof[j + 1]); P.push(...a, ...b, ...c, ...a, ...c, ...d); } if (!s) { const l = Math.hypot(L[i + 1][0] - L[i][0], L[i + 1][1] - L[i][1]); for (let t = 0; t < l; t += 4) pal.push([L[i][0] + (L[i + 1][0] - L[i][0]) * t / l - cx, L[i][2] + (L[i + 1][2] - L[i][2]) * t / l, -(L[i][1] + (L[i + 1][1] - L[i][1]) * t / l - cy)]); } } }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); ge.computeVertexNormals(); M(ge, s ? beton : staal); if (pal.length) { const x = new THREE.InstancedMesh(paalG, staal, pal.length); pal.forEach((p, i) => { m4.makeTranslation(...p); x.setMatrixAt(i, m4); }); g.add(x); } }
}
const paalG = new THREE.BoxGeometry(.08, .8, .08).translate(0, .3, 0);
