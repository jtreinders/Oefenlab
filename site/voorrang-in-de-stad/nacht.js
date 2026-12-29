// Avond en nacht: zonnestand, lantaarnlicht, koplampen en verlichte ramen.
// Alle lantaarns samen vormen een lichtkaart rond de camera (128 x 128 punten van 2 m). Zo kost het licht bijna niets, hoeveel lantaarns er ook staan.
import * as THREE from 'three';

const N = 128, CEL = 2, KOP = 8, data = new Uint8Array(N * N * 4), kaart = new THREE.DataTexture(data, N, N); kaart.magFilter = kaart.minFilter = THREE.LinearFilter; kaart.needsUpdate = true;
export const U = { uLamp: { value: kaart }, uLampMid: { value: new THREE.Vector2(1e6, 0) }, uNacht: { value: 0 }, uRamen: { value: 0 }, uKop: { value: Array.from({ length: KOP }, () => new THREE.Vector4()) }, uKopS: { value: new Float32Array(KOP) } };
export const zetU = s => { Object.assign(s.uniforms, U); };
THREE.MeshStandardMaterial.prototype.onBeforeCompile = function (s) { zetU(s); };
THREE.ShaderChunk.lights_pars_begin += `
#ifdef STANDARD
uniform sampler2D uLamp; uniform vec2 uLampMid; uniform float uNacht; uniform vec4 uKop[${KOP}]; uniform float uKopS[${KOP}];
vec3 stadslicht(vec3 n, vec3 zicht) {
  if (uNacht < .01) return vec3(0.);
  vec3 r = (vec4(-zicht, 0.) * viewMatrix).xyz, p = cameraPosition + r, wn = inverseTransformDirection(n, viewMatrix), som = vec3(0.);
  vec2 q = (vec2(p.x, -p.z) - uLampMid) / ${(N * CEL).toFixed(1)} + .5;
  if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) { vec4 l = texture2D(uLamp, q); float h = p.y - (l.g * 63.75 - 16.); som += vec3(1., .8, .55) * l.r * smoothstep(9., 2.5, h) * (.55 + .45 * wn.y) * 1.75; }
  for (int i = 0; i < ${KOP}; i++) { if (uKopS[i] <= 0.) continue; vec3 v = p - uKop[i].xyz; vec2 d = vec2(cos(uKop[i].w), -sin(uKop[i].w)); float a = dot(v.xz, d), b = abs(v.x * d.y - v.z * d.x); if (a < .15 || a > 48. || abs(v.y) > 6.) continue;
    float straal = smoothstep(a * .42 + 1.1, a * .1 + .3, b) * smoothstep(.15, 3., a) * (1. - smoothstep(20., 48., a)) * smoothstep(1.2 + a * .06, .2, v.y); som += vec3(1., .96, .86) * straal * uKopS[i] * (.35 + .65 * max(0., dot(wn, -normalize(v)))) * 3.2 / (1. + a * .07); }
  return som * uNacht; }
#endif
`;
THREE.ShaderChunk.lights_fragment_end += `
#ifdef STANDARD
  reflectedLight.indirectDiffuse += material.diffuseColor * stadslicht(normal, vViewPosition);
#endif
`;
const glad = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// Zonnestand rond de dag-en-nachtgelijke (zomertijd): zon op rond 7.30 uur, onder rond 19.30 uur.
export function zonstand(uur) { const br = 52.6 * Math.PI / 180, H = (uur - 13.5) * Math.PI / 12, hoog = Math.asin(Math.cos(br) * Math.cos(H)), az = Math.atan2(-Math.sin(H), -Math.sin(br) * Math.cos(H)); // az vanaf het noorden, met de klok mee
  const g = hoog * 180 / Math.PI, t = (g > 0 ? Math.min(46, g * 1.55) : g) * Math.PI / 180; // overdag iets hoger getekend: minder lange schaduwen in smalle straten
  return { hoog: g, r: new THREE.Vector3(Math.sin(az) * Math.cos(t), Math.sin(t), -Math.cos(az) * Math.cos(t)) }; }
export function lichtstand(uur) { const z = zonstand(uur), h = z.hoog, dag = glad(-9, 9, h), kl = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);
  const nacht = 1 - glad(-3, 5, h), laag = glad(-7, -1, h) * (1 - glad(3, 16, h));
  return { hoog: h, dag, nacht, zonr: h > -1 ? z.r.clone().setY(Math.max(.06, z.r.y)).normalize() : new THREE.Vector3(.35, .8, .45).normalize(), hemel: z.r, zon: h > -1 ? .2 + 4.2 * glad(-1, 13, h) : .16, zonkl: h > -1 ? kl('#ff9a55', '#fff0d8', glad(0, 18, h)) : new THREE.Color('#9db4e0'),
    lucht: .12 + .78 * dag, luchtkl: kl('#3a4d78', '#cfe2f2', dag), grondkl: kl('#1b1f2b', '#7a7462', dag), omg: .03 + .47 * dag, mist: kl('#0b111c', '#c3d3dc', dag).lerp(new THREE.Color('#5a4c55'), laag * .6), ramen: uur >= 16 && uur < 22.75 ? .5 : uur >= 22.75 || uur < .5 ? .22 : uur < 5.5 ? .05 : .32 }; }
// Lichtkaart opnieuw maken rond (x, y). L = [x, y, hoogte grond, sterkte]
const som = new Float32Array(N * N), hoogte = new Float32Array(N * N), best = new Float32Array(N * N);
export function maakKaart(x, y, L) { x = Math.round(x / CEL) * CEL; y = Math.round(y / CEL) * CEL; som.fill(0); best.fill(0); hoogte.fill(0); const x0 = x - N * CEL / 2, y0 = y - N * CEL / 2, R = 24;
  for (const [a, b, z, k] of L) { const i0 = Math.max(0, Math.floor((a - R - x0) / CEL)), i1 = Math.min(N - 1, Math.ceil((a + R - x0) / CEL)), j0 = Math.max(0, Math.floor((b - R - y0) / CEL)), j1 = Math.min(N - 1, Math.ceil((b + R - y0) / CEL));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = x0 + (i + .5) * CEL - a, dy = y0 + (j + .5) * CEL - b, d2 = dx * dx + dy * dy; if (d2 > R * R) continue; const v = k * (1 - d2 / (R * R)) / (1 + d2 / 60) ** 1.3, n = j * N + i; som[n] += v; if (v > best[n]) { best[n] = v; hoogte[n] = z; } } }
  for (let n = 0; n < N * N; n++) { data[4 * n] = Math.min(255, som[n] * 170); data[4 * n + 1] = Math.max(0, Math.min(255, (hoogte[n] + 16) * 4)); data[4 * n + 3] = 255; } kaart.needsUpdate = true; U.uLampMid.value.set(x, y); }
// Koplampen: de dichtstbijzijnde voertuigen verlichten de weg. K = [x, hoogte, y, richting, sterkte, afstand]
export function zetKoplampen(K) { K.sort((a, b) => a[5] - b[5]); for (let i = 0; i < KOP; i++) { const k = K[i]; if (k) { U.uKop.value[i].set(k[0], k[1], -k[2], k[3]); U.uKopS.value[i] = k[4]; } else U.uKopS.value[i] = 0; } }
// Zachte gloed om een lamp
let gt; const gloedT = () => { if (gt) return gt; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.12, 'rgba(255,240,215,.9)'); q.addColorStop(.35, 'rgba(255,215,160,.22)'); q.addColorStop(1, 'rgba(255,200,140,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return gt = new THREE.CanvasTexture(c); };
const pm = (color, size) => new THREE.PointsMaterial({ map: gloedT(), color, size, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
let lampM; export const lampPunten = () => lampM ??= pm('#ffd9a0', 2.6);
let kopM, achM; export const kopPunten = () => kopM ??= pm('#fff6e0', 1.1); export const achterPunten = () => achM ??= pm('#ff2a18', .55);
let boM; export const bootPunten = () => { if (!boM) { boM = pm('#ffffff', 1.3); boM.vertexColors = true; } return boM; };
export const koplampM = new THREE.MeshStandardMaterial({ color: '#eef4f8', roughness: .3, emissive: '#fff2d8', emissiveIntensity: 0 });
// Ramen: welke delen van de geveltekening zijn glas (zelfde maten als de gevel in beeld.js)
export function ramenKaart() { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.scale(.5, .5); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); const ruit = (x, y, b, h) => { const n = b > 120 ? 2 : 1, q = (b - 8) / n; for (let i = 0; i < n; i++) { const G = g.createLinearGradient(0, y, 0, y + h); G.addColorStop(0, '#fff'); G.addColorStop(1, '#a8a8a8'); g.fillStyle = G; g.fillRect(x + 8 + i * q, y + 8, q - 8, h - 16); } };
  for (let l = 0; l < 4; l++) for (let t = 0; t < 4; t++) { const x = t * 256, y = 1024 - (l + 1) * 256; if (l === 0 && t % 2 === 0) ruit(x + 122, y + 76, 112, 122); else if (l === 0) ruit(x + 34, y + 62, 188, 142); else ruit(x + 40 + (t % 2) * 12, y + 70, 160, 116); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
export const gevelLicht = s => { zetU(s); s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
 { vec3 wr = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz; vec2 rc = floor(vMapUv * 4.) + floor(wr.xz / 37.) * 7.; float rh = fract(sin(dot(rc, vec2(12.9898, 78.233))) * 43758.5453); totalEmissiveRadiance *= step(rh, uRamen) * (.45 + .55 * fract(rh * 57.)) * mix(vec3(1., .62, .28), vec3(1., .84, .58), fract(rh * 23.)); }`).replace('void main() {', 'uniform float uRamen;\nvoid main() {'); };
// Heel steile grond (bakken van verdiepte wegen, landhoofden) is in het echt een betonnen keerwand.
export const keerwand = s => { zetU(s); s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
 { vec3 kn = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); float kh = abs(inverseTransformDirection(kn, viewMatrix).y); vec3 kw = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.37, .365, .34) * (.88 + .12 * step(.06, fract(kw.y / 1.2))), smoothstep(.66, .5, kh)); }`); };
// Verkeersborden en wegwijzers kaatsen licht terug en blijven 's nachts leesbaar.
const borden = new Set(); let bordL = 0; export const kaatst = m => { m.emissive = new THREE.Color('#ffffff'); m.emissiveMap = m.map; m.emissiveIntensity = bordL; borden.add(m); m.addEventListener('dispose', () => borden.delete(m)); return m; };
export const zetBorden = n => { bordL = n * .32; for (const m of borden) m.emissiveIntensity = bordL; };
