// Proefstraten (Mispellaan en Magnusstraat): een nieuwe tekenstijl boven op het gewone spel. Het gewone spel laadt dit bestand niet.
// De auto's komen uit autos.js; de rest is zelf getekend of berekend. Gevels en tuinen zijn een benadering, geen kopie van echte huizen.
import * as THREE from 'three';
import * as NA from './nacht.js';
import { laadAutos } from './autos.js';
import { loting } from './verkeer.js?utrecht-routefilter=1&stadsbus=1';

const VRAAG = new URLSearchParams(location.search), OUD = VRAAG.get('beeld') === 'oud', BLOK = 500, UP = new THREE.Vector3(0, 1, 0);
// van, naar en kijk zijn punten op de kaart van Groningen, in meters
const STRATEN = {
  mispellaan: { naam: 'Mispellaan', van: [-610, 1216], naar: [-360, 1300], kijk: [-520, 1246] },
  magnusstraat: { naam: 'Magnusstraat', van: [-4060, 1046], naar: [-3800, 1184], kijk: [-3930, 1114] },
};
const SLEUTEL = STRATEN[VRAAG.get('straat')] ? VRAAG.get('straat') : 'mispellaan', HIER = STRATEN[SLEUTEL];
const adres = (straat, oud) => { const q = new URLSearchParams(); if (straat !== 'mispellaan') q.set('straat', straat); if (oud) q.set('beeld', 'oud'); return 'proefstraat.html' + (q.size ? '?' + q : ''); };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), F32 = (a, n) => new THREE.Float32BufferAttribute(a, n);
const wacht = f => new Promise(k => { const t = setInterval(() => { const r = f(); if (r) { clearInterval(t); k(r); } }, 80); });

/* ---------- plaatjes en reliëf ---------- */
// Het getekende plaatje gaat als gewone pixels naar de videokaart. Op een iPhone kon een canvas al leeg zijn voordat het werd gebruikt; de gevels werden dan zwart.
function doek(w, h, f, kleur = true) {
  let d; for (let i = 0; i < 3; i++) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); f(g, w, h); g.setTransform(1, 0, 0, 1, 0, 0); d = g.getImageData(0, 0, w, h).data; c.width = c.height = 0; if (d.some(x => x)) break; }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer), w, h); t.flipY = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (kleur) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }
// Hoogte = helderheid van een grijs plaatje; daaruit volgt de richting van het oppervlak.
function relief(c, kracht) {
  const w = c.width, h = c.height, d = c.data, H = new Float32Array(w * h);
  for (let i = 0; i < H.length; i++) H[i] = (d[4 * i] * .3 + d[4 * i + 1] * .59 + d[4 * i + 2] * .11) / 255;
  const p = (x, y) => H[((y + h) % h) * w + (x + w) % w];
  return doek(w, h, g => { const m = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (p(x + 1, y) - p(x - 1, y)) * kracht, dy = (p(x, y + 1) - p(x, y - 1)) * kracht, l = Math.hypot(dx, dy, 1), i = 4 * (y * w + x);
    m.data[i] = (-dx / l * .5 + .5) * 255; m.data[i + 1] = (dy / l * .5 + .5) * 255; m.data[i + 2] = (1 / l * .5 + .5) * 255; m.data[i + 3] = 255; } g.putImageData(m, 0, 0); }, false);
}
const spikkel = (g, w, h, R, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${R() < .5 ? '0,0,0' : '255,255,255'},${R() * a})`; const s = 1 + R() * 2; g.fillRect(R() * w, R() * h, s, s); } };
// Stenen tekenen: een keer in kleur en een keer als hoogte, met precies dezelfde vorm.
function stenen(w, voeg, lijst, kleur, zaad, korrel) {
  const teken = hoog => (g, W, H) => { const R = loting(zaad), S = loting(zaad + 1); g.fillStyle = hoog ? '#2a2a2a' : voeg; g.fillRect(0, 0, W, H); if (!hoog) spikkel(g, W, H, S, 9000, .25);
    for (const [x, y, b, h] of lijst) { const t = R(), u = R(), r = Math.min(3, h * .16); g.fillStyle = hoog ? `rgb(${[0, 0, 0].map(() => 175 + t * 55 | 0)})` : kleur(t, u); g.beginPath(); g.roundRect(x, y, b, h, r); g.fill(); if (!hoog) { g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + 1, y + 1, b - 2, 1.5); g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(x + 1, y + h - 2, b - 2, 1.5); } }
    spikkel(g, W, H, S, korrel, hoog ? .16 : .1); };
  const map = doek(w, w, teken(false)), hc = doek(w, w, teken(true), false); return { map, norm: relief(hc.image, 2.2) };
}
const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;
function steenPlaten() {
  const P = {};
  { const L = [], u = 32; for (let y = -4; y < 36; y++) for (let x = -4; x < 36; x++) { const k = ((x - y) % 4 + 4) % 4; if (k === 0) L.push([x * u + 1.5, y * u + 1.5, u * 2 - 3, u - 3]); else if (k === 3) L.push([x * u + 1.5, y * u + 1.5, u - 3, u * 2 - 3]); }
    P.klinkers = stenen(1024, '#4b3f38', L, (t, v) => hsl(8 + t * 12, 17 + v * 15, 31 + t * 15), 21, 14000); }
  { const L = [], u = 128; for (let y = 0; y < 8; y++) for (let x = -1; x < 8; x++) L.push([x * u + (y % 2) * 64 + 2, y * u + 2, u - 4, u - 4]); P.stoep = stenen(1024, '#5b5a55', L, (t, v) => hsl(42, 3 + v * 4, 55 + t * 9), 22, 26000); }
  { const L = []; for (let y = 0; y < 32; y++) for (let x = -1; x < 16; x++) L.push([x * 64 + (y % 2) * 32 + 1.5, y * 32 + 1.5, 61, 29]); P.parkeer = stenen(1024, '#343230', L, (t, v) => hsl(22, 3 + v * 5, 32 + t * 10), 23, 14000); }
  { // baksteen, halfsteensverband: 8 stenen van 22 cm breed, 28 lagen van 6,25 cm hoog
    const L = []; for (let y = 0; y < 28; y++) for (let x = -1; x < 8; x++) L.push([x * 128 + (y % 2) * 64 + 3, y * 1024 / 28 + 3.5, 122, 1024 / 28 - 6.5]); P.baksteen = stenen(1024, '#a49c90', L, (t, v) => hsl(15 + v * 7, 7 + v * 7, 68 + t * 13), 24, 30000); }
  { const korrels = hoog => (g, w) => { const R = loting(25); g.fillStyle = hoog ? '#777' : '#58595a'; g.fillRect(0, 0, w, w); for (let i = 0; i < 26000; i++) { const l = R(), s = 1 + R() * 2.6; g.fillStyle = hoog ? `rgba(255,255,255,${l * .6})` : hsl(35, 3, 28 + l * 17); g.beginPath(); g.arc(R() * w, R() * w, s, 0, 7); g.fill(); } }; P.asfalt = { map: doek(512, 512, korrels(false)), norm: relief(doek(512, 512, korrels(true), false).image, .8) }; }
  { const gras = hoog => (g, w) => { const R = loting(26); g.fillStyle = hoog ? '#333' : '#4a5c2e'; g.fillRect(0, 0, w, w); g.lineWidth = 1.6; for (let i = 0; i < 42000; i++) { const l = R(), x = R() * w, y = R() * w, a = R() * 6.3, n = 5 + R() * 9; g.strokeStyle = hoog ? `rgb(${[0, 0, 0].map(() => 60 + l * 190 | 0)})` : hsl(64 + R() * 30, 18 + R() * 20, 22 + l * 25); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * n, y + Math.sin(a) * n); g.stroke(); } }; P.groen = { map: doek(1024, 1024, gras(false)), norm: relief(doek(1024, 1024, gras(true), false).image, 1.1) }; }
  // Takje met blaadjes voor boomkronen, hagen en struiken.
  P.blad = doek(512, 512, (g, w) => { const R = loting(27); g.translate(w / 2, w / 2); for (let i = 0; i < 330; i++) { const a = R() * 6.28, r = Math.pow(R(), .62) * 226, d = r / 226; g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); g.rotate(a + (R() - .5) * 2.4); const n = 11 + R() * 9; g.fillStyle = hsl(74 + R() * 26, 26 + R() * 18, 28 + R() * 20 + d * 8); g.beginPath(); g.moveTo(-n, 0); g.quadraticCurveTo(-n * .2, -n * .72, n, 0); g.quadraticCurveTo(-n * .2, n * .72, -n, 0); g.fill(); g.strokeStyle = 'rgba(220,235,170,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-n, 0); g.lineTo(n, 0); g.stroke(); g.restore(); } });
  return P;
}

/* ---------- shaders ---------- */
const WERELD = 'cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz';
const RUIS = `
float pRnd(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float pRuis(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(pRnd(i), pRnd(i + vec2(1., 0.)), f.x), mix(pRnd(i + vec2(0., 1.)), pRnd(i + 1.), f.x), f.y); }
`, WOLK = `uniform sampler2D uWolk; float pWolk(vec2 p) { return texture2D(uWolk, p / 16.).r; }
`;
// Vlekkenpatroon vooraf berekend (sluit naadloos aan); een plaatje lezen is veel goedkoper dan het per pixel uitrekenen.
let wolkT; const wolk = () => wolkT ??= (() => { const N = 256, R = loting(77), d = new Uint8Array(N * N * 4), S = new Float32Array(N * N); for (const [c, k] of [[16, .55], [32, .28], [64, .17]]) { const G = Array.from({ length: c * c }, () => R()), g = t => t * t * (3 - 2 * t); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x * c / N, v = y * c / N, i = u | 0, j = v | 0, a = g(u - i), b = g(v - j), q = (m, n) => G[(n % c) * c + m % c]; S[y * N + x] += k * ((q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b); } } for (let i = 0; i < N * N; i++) { d[4 * i] = d[4 * i + 1] = d[4 * i + 2] = S[i] * 255; d[4 * i + 3] = 255; } const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; })();
let volg = 0;
function verf(m, f, voor = null) { const sleutel = 'proef' + (++volg); m.onBeforeCompile = (s, r) => { if (voor) voor(s, r); else NA.zetU(s); s.uniforms.uWolk = { value: wolk() }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + RUIS + WOLK); f(s); }; m.customProgramCacheKey = () => sleutel; m.needsUpdate = true; return m; }
const na = (s, haak, code) => { s.fragmentShader = s.fragmentShader.replace(`#include <${haak}>`, `#include <${haak}>\n${code}`); };
// Vlekken en slijtage over een groot oppervlak, zodat je het herhalen van het plaatje niet ziet.
const slijtage = (sterk, vuil = 0) => s => na(s, 'map_fragment', `{ vec3 pw = ${WERELD}; float a = pWolk(pw.xz * .23), b = pWolk(pw.xz * 1.7 + 9.); diffuseColor.rgb *= 1. + (a - .5) * ${sterk.toFixed(2)} + (b - .5) * ${(sterk * .5).toFixed(2)}; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .64, .55), smoothstep(.58, .78, b) * ${vuil.toFixed(2)}); }`);

// Gevel met echte diepte: de shader rekent uit wat je achter elk raam ziet. Zo kost een kozijn geen extra driehoeken.
function gevelMateriaal(P) {
  const m = new THREE.MeshStandardMaterial({ map: P.baksteen.map, normalMap: P.baksteen.norm, normalScale: new THREE.Vector2(.55, .55), vertexColors: true, side: THREE.DoubleSide, roughness: .9 });
  return verf(m, s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aBaai; varying vec4 vBaai;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBaai = aBaai;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vBaai; uniform float uRamen;
float pDoos(vec2 p, vec4 r, float w) { vec2 a = smoothstep(r.xy - w, r.xy + w, p), b = smoothstep(r.zw + w, r.zw - w, p); return a.x * a.y * b.x * b.y; }
vec3 pKamer(vec2 q, vec2 r, float br, float h, float zaad, out float dag) { // kamer van 3,6 m diep, met meubels als vlak op de achterwand
  float D = 3.6, tx = max(.01, r.x > 0. ? br - q.x : q.x) / max(abs(r.x), 1e-3), ty = max(.01, r.y > 0. ? h - q.y : q.y) / max(abs(r.y), 1e-3), t = min(D, min(tx, ty));
  vec3 wand = mix(vec3(.62, .57, .49), mix(vec3(.5, .56, .58), vec3(.7, .69, .65), step(.5, fract(zaad * 7.))), step(.35, zaad)), k = wand; vec2 e = q + r * t;
  if (t == ty) k = r.y > 0. ? vec3(.75) : vec3(.33, .24, .17); else if (t == D) { float x = e.x / br; k *= 1. - .55 * step(e.y, .85) * step(abs(x - .3 - .4 * fract(zaad * 31.)), .24); if (abs(x - .5) < .13 && abs(e.y - 1.6) < .26) k = mix(vec3(.25, .3, .35), vec3(.6, .35, .2), fract(zaad * 53.)); }
  dag = mix(1., .22, t / D); return k; }`);
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'float pGlas = 0., pVlak = 0.; vec3 pLicht = vec3(0.);\nvoid main() {');
    // vangnet: valt het steenplaatje of de kleur van de gevel weg, dan blijft de muur baksteenkleurig in plaats van zwart
    na(s, 'color_fragment', `if (!(dot(diffuseColor.rgb, vec3(1.)) > .002)) { vec3 st = sampledDiffuseColor.rgb; diffuseColor.rgb = dot(st, vec3(1.)) > .002 ? st * vec3(.5, .24, .16) : vec3(.25, .12, .08); }
{
 vec3 pw = ${WERELD}; vec3 nw = normalize(cross(dFdx(pw), dFdy(pw))); vec3 zicht = normalize(pw - cameraPosition); if (dot(nw, zicht) > 0.) nw = -nw;
 vec3 langs = normalize(cross(vec3(0., 1., 0.), nw)); float bw = abs(vBaai.z), H = 2.9, baai = floor(vBaai.x), laag = floor(vBaai.y);
 // vBaai.w is de kant waarop de gevel naar buiten kijkt; zo klopt links en rechts ook als de driehoek andersom ligt
 vec2 p = vec2(fract(vBaai.x) * bw, fract(vBaai.y) * H); float dz = max(.02, -dot(zicht, nw)), kant = sign(dFdx(vBaai.x) * dot(dFdx(pw), langs) + dFdy(vBaai.x) * dot(dFdy(pw), langs)); vec2 r = vec2(dot(zicht, langs) * kant, zicht.y) / dz;
 float fw = clamp(length(fwidth(vBaai.xy * vec2(bw, H))) * .5, .003, .25), ver = smoothstep(.05, .16, fw), t = mod(baai, 4.), even = step(mod(t, 2.), .5), huis = pRnd(vec2(floor(baai * .5), floor(vBaai.w))), muurnr = floor(vBaai.w), ruit = pRnd(vec2(baai + muurnr * 1.7, laag + 3.));
 float bruin = pWolk(vec2(dot(pw, langs) * .35, pw.y * .5)); diffuseColor.rgb *= .86 + .28 * bruin; 
 float voet = pw.y; diffuseColor.rgb *= mix(.68, 1., smoothstep(-.1, .55, voet)); if (laag == 0. && p.y < .22) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .19, .18), .8);
 vec4 deur = vec4(.07, .02, .39, .815) * vec4(bw, H, bw, H), raam = laag > .5 ? vec4(.14, .27, .84, .73) : even > .5 ? vec4(.48, .23, .91, .71) : vec4(.13, .2, .87, .76); raam *= vec4(bw, H, bw, H);
 bool isDeur = laag < .5 && even > .5 && p.x < bw * .435; vec4 R = isDeur ? deur : raam; bool open_ = bw > 1.6 && vBaai.y > 0.;
 vec3 kozijn = mix(vec3(.80, .79, .74), vec3(.66, .63, .55), step(.7, fract(muurnr * .37))), deurk = huis < .2 ? vec3(.05, .11, .16) : huis < .4 ? vec3(.24, .04, .04) : huis < .6 ? vec3(.05, .14, .09) : huis < .8 ? vec3(.36, .36, .35) : vec3(.2, .1, .05);
 float gat = open_ ? pDoos(p, R, fw) : 0.; pVlak = gat;
 // rollaag boven en vensterbank onder het raam
 if (open_) { float rol = pDoos(p, vec4(R.x - .05, R.w, R.z + .05, R.w + .2), fw) * (1. - gat); diffuseColor.rgb *= 1. - rol * (.12 + .18 * step(.8, fract(p.x / .062)) * (1. - ver)); if (!isDeur) { float bank = pDoos(p, vec4(R.x - .06, R.y - .07, R.z + .06, R.y), fw); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.27, .26, .25), bank * (1. - gat)); } }
 if (gat > .001) {
  float D = .13; vec2 q = p + r * D; vec3 k; float g = 0.; vec3 L = vec3(0.);
  if (q.x < R.x || q.x > R.z || q.y > R.w || q.y < R.y) { k = q.y < R.y ? vec3(.36, .35, .33) : diffuseColor.rgb * (q.y > R.w ? .42 : .62); }
  else {
   float rand = min(min(q.x - R.x, R.z - q.x), min(q.y - R.y, R.w - q.y)), br = R.z - R.x, b = isDeur ? .055 : .065; k = kozijn; float schaduw = mix(.55, 1., smoothstep(0., .32, R.w - q.y)) * mix(.72, 1., smoothstep(0., .14, min(q.x - R.x, R.z - q.x)));
   vec4 bin = vec4(R.x + b, R.y + b, R.z - b, R.w - b); 
   if (isDeur) { vec2 d = (q - R.xy) / (R.zw - R.xy); if (pDoos(q, bin, fw) > .5) { k = deurk * (1. - .35 * step(abs(abs(d.x - .5) - .33), .012) - .3 * step(abs(d.y - .42), .006)); if (abs(d.x - .5) < .3 && d.y > .55 && d.y < .88) g = 1.; if (abs(d.x - .86) < .035 && abs(d.y - .45) < .045) k = vec3(.55); if (abs(d.x - .5) < .14 && abs(d.y - .47) < .012) k = vec3(.5); } }
   else { g = pDoos(q, bin, fw); float n = br > 1.5 ? 2. : 1., w = (bin.z - bin.x) / n, x = mod(q.x - bin.x, w), klep = laag > .5 ? 1. : 0.; if (n > 1.5) g *= 1. - pDoos(vec2(abs(q.x - (bin.x + bin.z) * .5), 0.), vec4(-1., -1., .035, 1.), fw * .5); float half_ = step(q.x, (bin.x + bin.z) * .5); if (klep * half_ > .5) g *= smoothstep(.03, .05, min(min(x, w - x), min(q.y - bin.y, bin.w - q.y))); if (laag < .5) g *= 1. - step(abs(q.y - (bin.w - .42)), .028); }
   k *= schaduw;
   if (g > .01) { float dag, S = ruit; vec3 kam = isDeur ? vec3(.3) : pKamer(q, r, bw, 2.6, S, dag); if (isDeur) dag = .4; float gx = (q.x - bin.x) / (bin.z - bin.x), gy = (q.y - bin.y) / (bin.w - bin.y), gord = 0.; float br2 = .1 + .16 * fract(S * 17.);
     if (!isDeur) { if (S < .55) gord = max(step(gx, br2), step(1. - br2, gx)); if (S > .82) gord = 1.; if (S > .55 && S < .82) gord = step(1. - .5 * fract(S * 41.), gy); if (laag < .5 && S < .4) { float px = floor(gx * 5.) + S * 9., pl = pRnd(vec2(px, 2.)), gp = fract(gx * 5.) - .5, bl = length(vec2(gp * .85, (gy - .1 - pl * .06) * 2.6)) + .22 * pRuis(q * 38.); if (pl > .5 && gy < .05 && abs(gp) < .16) { kam = vec3(.35, .2, .13); dag = 1.; } else if (pl > .5 && bl < .36) { kam = vec3(.08, .13, .05); dag = 1.; } } }
     vec3 stof = mix(vec3(.72, .69, .62), vec3(.5, .53, .55), fract(S * 11.)) * (.78 + .22 * sin(q.x * 58.)); kam = mix(kam, stof, gord); dag = mix(dag, .8, gord);
     vec3 wit = vec3(1., .78, .5); float aan = step(pRnd(vec2(floor(baai * .5) + muurnr * 3., laag + 11.)), uRamen);
     L = kam * dag * .26 * (1. - uNacht) + kam * wit * aan * uNacht * mix(1.15, .7, gord); k = mix(k, vec3(.012), g); }
  }
  diffuseColor.rgb = mix(diffuseColor.rgb, k, gat); pGlas = g * gat; pLicht = L * pGlas; }
}`);
    na(s, 'roughnessmap_fragment', 'roughnessFactor = mix(roughnessFactor, mix(.55, .04, pGlas), pVlak);');
    na(s, 'normal_fragment_maps', '{ vec3 pn = nonPerturbedNormal; vec2 gz = floor(vBaai.xy * vec2(2., 1.)); pn = normalize(pn + (vec3(pRnd(gz), pRnd(gz + 5.), pRnd(gz + 9.)) - .5) * .035 * pGlas); normal = normalize(mix(normal, pn, pVlak)); }');
    na(s, 'emissivemap_fragment', 'totalEmissiveRadiance += pLicht;');
    na(s, 'lights_fragment_maps', 'radiance *= 1. + pGlas * 1.6;'); // dubbel glas spiegelt sterker
  });
}
// Bladeren laten zonlicht door: tegen de zon in worden ze lichter.
const doorlicht = (s, dun = true) => { na(s, 'normal_fragment_begin', 'normal = normalize(vNormal);' + (dun === false ? '' : '\n{ float ca = length(vViewPosition); if (ca < 9. && fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.067, .0058)))) > smoothstep(3.5, 9., ca)) discard; }'));
  na(s, 'lights_fragment_end', `#if NUM_DIR_LIGHTS > 0
 { float tegen = pow(max(0., dot(normalize(vViewPosition), -directionalLights[0].direction)), 3.); reflectedLight.directDiffuse += material.diffuseColor * vec3(.95, 1.15, .4) * directionalLights[0].color * (.05 + .22 * tegen); }
#endif`); };
// Water: laag boven de horizon spiegelt het de oever en de bomen, hoger de lucht.
const spiegel = s => na(s, 'lights_fragment_maps', `{ vec3 pw = ${WERELD}, R = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float rug = .13 + .16 * pWolk(vec2(atan(R.x, R.z) * 9., 2.)); float hemel = smoothstep(rug - .035, rug + .05, R.y); radiance *= mix(vec3(.13, .17, .10), vec3(.8), hemel); }`);
// Luchtfoto als ondergrond: ingebakken schaduw lichter maken en fijne structuur toevoegen.
const lichteFoto = P => s => { s.uniforms.uSteen = { value: P.parkeer.map }; s.uniforms.uGras = { value: P.groen.map }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uSteen, uGras;'); na(s, 'map_fragment', `{ vec3 pw = ${WERELD}; vec3 c = diffuseColor.rgb; float l = dot(c, vec3(.3, .59, .11)), d = smoothstep(.16, .02, l), gr = smoothstep(.0, .035, c.g - max(c.r, c.b) + .004); vec3 aarde = mix(vec3(.17, .165, .15), vec3(.12, .15, .07), smoothstep(.45, .6, pWolk(pw.xz * .4))); c = mix(c, aarde, d);
 // de foto geeft de kleur, een fijn plaatje geeft stenen of gras; verderop blijft de foto over
 float ver = smoothstep(70., 25., length(vViewPosition)); vec3 st = texture2D(uSteen, pw.xz / 3.2).rgb / .115, gs = texture2D(uGras, pw.xz / 3.4).rgb / vec3(.085, .105, .045); c *= mix(vec3(1.), clamp(mix(mix(vec3(1.), st, .75), mix(vec3(1.), gs, .8), gr), .25, 1.9), ver); diffuseColor.rgb = c; }`); };

/* ---------- vormen ---------- */
function kroon(soort, N, gr) { // bollen blad om een paar takken heen; elke soort heeft een eigen silhouet
  const L = loting(40 + soort * 7), P = [], Q = [], U = [], C = [], v = V3(0, 0, 0), n = V3(0, 0, 0), m = new THREE.Matrix4(), e = new THREE.Euler(), B = [], A = [9, 7, 11, 8][soort];
  for (let i = 0; i < A; i++) { const a = i * 2.4 + L(), y = -.62 + 1.3 * (i + .5) / A, w = [Math.sqrt(1 - y * y * .8), .85 - Math.abs(y + .15) * .55, .95 * Math.sqrt(1 - Math.max(0, y) ** 2), 1 - (y + .62) * .6][soort] * .55, r = [.42, .44, .36, .42][soort] * (.85 + L() * .35); B.push([Math.cos(a) * w, y * .86, Math.sin(a) * w, r]); }
  B.push([0, .05, 0, .5], [0, .55, 0, .36]);
  for (let i = 0; i < N; i++) { const b = B[i % B.length], t = L() * 6.283, y = L() * 1.9 - .9, q = Math.sqrt(Math.max(0, 1 - y * y)); n.set(q * Math.cos(t), y, q * Math.sin(t)); const o = V3(b[0], b[1], b[2]).addScaledVector(n, b[3] * (.72 + L() * .34)), s = (.13 + L() * .1) * gr; m.makeRotationFromEuler(e.set(L() * 6, L() * 6, L() * 6)); const licht = Math.min(1, .5 + .32 * Math.max(0, o.length() - .35) + .26 * (o.y * .5 + .5) + .12 * y), h = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const k of [0, 1, 2, 0, 2, 3]) { v.set(h[k][0] * s, h[k][1] * s, 0).applyMatrix4(m).add(o); P.push(v.x, v.y, v.z); v.copy(n).multiplyScalar(.75).addScaledVector(o, .5).normalize(); Q.push(v.x, v.y * .85 + .18, v.z); U.push((h[k][0] + 1) / 2, (h[k][1] + 1) / 2); C.push(licht, licht, licht); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', F32(P, 3)); g.setAttribute('normal', F32(Q, 3)); g.setAttribute('uv', F32(U, 2)); g.setAttribute('color', F32(C, 3)); return g; }
function stam() { // stam met takken; x en z zijn in stamdiktes, y loopt van 0 tot 1
  const P = [], tak = (a, b, r0, r1, n) => { for (let i = 0; i < n; i++) { const h = [i, i + 1].map(j => j / n * 6.283), p = (o, r, t) => [o[0] + Math.cos(t) * r, o[1], o[2] + Math.sin(t) * r], [A, B, C, D] = [p(a, r0, h[0]), p(a, r0, h[1]), p(b, r1, h[1]), p(b, r1, h[0])]; P.push(...A, ...D, ...C, ...A, ...C, ...B); } }, L = loting(61);
  tak([0, 0, 0], [0, .03, 0], 1.5, 1.08, 8); tak([0, .03, 0], [.25, .5, .1], 1.08, .74, 8); tak([.25, .5, .1], [0, 1, 0], .74, .2, 6);
  for (let i = 0; i < 6; i++) { const a = i * 2.4, y = .4 + i * .07, d = 5.5 + L() * 3, m = [Math.cos(a) * d * .55, y + .12, Math.sin(a) * d * .55]; tak([.2, y, .1], m, .42, .26, 5); tak(m, [Math.cos(a + .3) * d, y + .27, Math.sin(a + .3) * d], .26, .09, 4); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', F32(P, 3)); g.computeVertexNormals(); return g; }
function simpeleAuto() { // voor auto's verderop: 76 driehoeken in plaats van ruim 1200
  const D = (pts, b, y0) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: b, bevelEnabled: false }).translate(0, 0, -b / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > y0) p.setZ(i, p.getZ(i) * .84); g.computeVertexNormals(); return g; };
  const lak = D([[-2.1, .3], [2.08, .3], [2.08, .72], [1.0, .96], [.3, 1.42], [-1.2, 1.42], [-1.85, 1.02], [-2.1, .95]], 1.76, 1.1), glas = D([[1.06, .99], [.36, 1.4], [-1.24, 1.4], [-1.85, 1.05]], 1.9, 1.1), P = [];
  for (const x of [1.32, -1.3]) for (const z of [-.9, .9]) { const g = new THREE.CircleGeometry(.32, 8); if (z < 0) g.rotateY(Math.PI); g.translate(x, .32, z); P.push(...g.toNonIndexed().attributes.position.array); } const w = new THREE.BufferGeometry(); w.setAttribute('position', F32(P, 3)); w.computeVertexNormals(); return [lak, glas, w]; }

/* ---------- de stijl ---------- */
export function maakMooi(B, STRAAT, AUTOS) {
  const P = steenPlaten(), M = B.M, klok = (t, m) => { t.repeat.set(1 / m, 1 / m); return t; };
  const zet = (k, plaat, maat, nk, ruw, f) => { klok(plaat.map, maat); klok(plaat.norm, maat); Object.assign(M[k], { map: plaat.map, normalMap: plaat.norm, normalScale: new THREE.Vector2(nk, nk), roughness: ruw }); verf(M[k], f, NA.keerwand); };
  zet('klinkers', P.klinkers, 3.2, .8, .86, slijtage(.42, .5)); zet('stoep', P.stoep, 2.4, .5, .88, slijtage(.3, .45)); zet('parkeer', P.parkeer, 3.2, .7, .9, slijtage(.35, .5)); zet('asfalt', P.asfalt, 1.5, .3, .9, slijtage(.3, .2)); zet('groen', P.groen, 3.4, .8, .95, slijtage(.55, .35)); verf(M.fiets, slijtage(.25, .3), NA.keerwand);
  const oudGevel = M.gevel; M.gevel = gevelMateriaal(P); oudGevel.dispose(); Object.assign(M.muur, { map: P.baksteen.map, normalMap: P.baksteen.norm, normalScale: new THREE.Vector2(.55, .55), roughness: .9 }); verf(M.muur, s => na(s, 'map_fragment', `{ vec3 pw = ${WERELD}; diffuseColor.rgb *= (.84 + .32 * pWolk(vec2((pw.x + pw.z) * .3, pw.y * .45))) * mix(.66, 1., smoothstep(-.1, .6, pw.y)); }`)); klok(P.baksteen.map, 1.76); klok(P.baksteen.norm, 1.76);
  Object.assign(M.blad, { map: P.blad, alphaTest: .42, vertexColors: true, roughness: .72 }); verf(M.blad, doorlicht); M.stam.color.set('#5d5145');
  Object.assign(M.gracht, { roughness: .05, metalness: 0 }); M.gracht.color.set('#1b2620'); M.gracht.normalScale.set(.055, .055); verf(M.gracht, spiegel); const golf = M.gracht.normalMap.clone(); golf.repeat.set(1 / 7, 1 / 7); golf.needsUpdate = true; Object.assign(M.water, { roughness: .05, metalness: 0, normalMap: golf, normalScale: new THREE.Vector2(.05, .05) }); M.water.color.set('#1b2620'); verf(M.water, spiegel);
  M.rand.color.set('#8d8b85'); M.rand.roughness = .85; verf(M.rand, slijtage(.4, .5));

  // Lucht met wolken. De spiegelingen en het hemellicht gebruiken dezelfde lucht.
  const sm = B.sky.material; sm.fragmentShader = sm.fragmentShader.replace('void main() {', RUIS + 'float pFlarden(vec2 p) { return pRuis(p) * .5 + pRuis(p * 2.03 + 5.) * .26 + pRuis(p * 4.1 + 11.) * .14 + pRuis(p * 8.3 + 2.) * .07 + pRuis(p * 16.7) * .03; }\nvoid main() {').replace('gl_FragColor = vec4( retColor, 1.0 );', `
    if (direction.y > .015) { vec2 wp = direction.xz / (direction.y + .16) * 1.25; float d = pFlarden(wp + 3.7), schaal = smoothstep(.5, .74, d), dicht = smoothstep(.55, .9, pFlarden(wp + 3.7 - vSunDirection.xz * .16)); float zonh = smoothstep(-.06, .22, vSunDirection.y);
      vec3 wit = mix(vec3(.05, .055, .075), mix(vec3(1.5, .86, .6), vec3(1.55, 1.52, 1.46), smoothstep(.05, .35, vSunDirection.y)), zonh), grijs = mix(vec3(.02, .025, .04), vec3(.72, .77, .84), zonh); retColor = mix(retColor, mix(wit, grijs, dicht * .75), schaal * smoothstep(.015, .16, direction.y) * .88); }
    gl_FragColor = vec4( retColor, 1.0 );`); sm.needsUpdate = true;
  B.r.toneMapping = THREE.ACESFilmicToneMapping;
  const zetUur = B.zetUur.bind(B); B.zetUur = uur => { const nieuw = B.uur !== uur; zetUur(uur); if (!nieuw) return; const L = B.li; B.zon.intensity = L.zon * .95; B.lucht.intensity = L.lucht * 1.25; B.lucht.groundColor.lerp(new THREE.Color('#9a907c'), .5 * L.dag); B.s.environmentIntensity = L.omg * 1.5; B.r.toneMappingExposure = .6 + .55 * L.nacht; };

  const KR = [0, 1, 2, 3].map(i => kroon(i, 330, 1)), KV = [0, 1, 2, 3].map(i => kroon(i, 60, 2)), ST = stam(), SV = new THREE.CylinderGeometry(.35, 1, 1, 5, 1, true).translate(0, .5, 0), STRUIK = kroon(3, 48, 1.9), SA = simpeleAuto(); for (const g of [...KR, ...KV, ST, SV, STRUIK, ...SA]) g.userData.vast = true;
  const wielM = new THREE.MeshStandardMaterial({ color: '#1a1b1d', roughness: .8 }), glasM = new THREE.MeshStandardMaterial({ color: '#141a1e', roughness: .08, metalness: .3 }), schaduwM = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const struikM = verf(new THREE.MeshStandardMaterial({ map: P.blad, alphaTest: .42, vertexColors: true, roughness: .75, side: THREE.DoubleSide }), s => doorlicht(s, false)), muurM = new THREE.MeshStandardMaterial({ map: P.baksteen.map, normalMap: P.baksteen.norm, color: '#a8735c', roughness: .9, side: THREE.DoubleSide });
  const haagM = verf(new THREE.MeshStandardMaterial({ color: '#a3b478', map: P.groen.map, normalMap: P.groen.norm, roughness: .95 }), slijtage(.6)), houtM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 }), grindM = new THREE.MeshStandardMaterial({ map: P.asfalt.map, normalMap: P.asfalt.norm, color: '#d9cdb8', roughness: .95 });
  const STAND = { boom: 38, auto: 32, struik: 45 };
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), kk = new THREE.Color(), niks = new THREE.Matrix4().makeScale(0, 0, 0);
  const inst = (g, ge, ma, n, sch) => { const x = new THREE.InstancedMesh(ge, ma, n); x.castShadow = sch; x.receiveShadow = true; g.add(x); return x; };

  const muren = new Map();
  function gevels(g) { // maten in meters toevoegen, zodat stenen en kozijnen overal even groot zijn
    for (const x of g.children) { if (x.material !== M.gevel && x.material !== M.muur) continue; const ge = x.geometry, p = ge.attributes.position, u = ge.attributes.uv, isG = x.material === M.gevel, n = p.count, UV = new Float32Array(n * 2), BA = isG ? new Float32Array(n * 4) : null, no = ge.attributes.normal, h = isG ? 2.9 : 1;
      for (let i = 0; i < n; i += 3) { const nx = no.getX(i), nz = no.getZ(i), l = Math.hypot(nx, nz) || 1, tx = nz / l, tz = -nx / l, c = [0, 1, 2].map(j => (p.getX(i + j) + g.position.x) * tx + (p.getZ(i + j) + g.position.z) * tz), U = [0, 1, 2].map(j => u.getX(i + j) * 4); let bw = 3, best = 0, c0 = 0; for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const du = Math.abs(U[a] - U[b]); if (du > best) { best = du; bw = Math.abs(c[a] - c[b]) / du; c0 = c[a] - U[a] * (c[a] - c[b]) / (U[a] - U[b]); } }
        const vlak = Math.round((p.getX(i) + g.position.x) * nx / l + (p.getZ(i) + g.position.z) * nz / l), rij = muren.get(vlak) || muren.set(vlak, []).get(vlak); let zaad = rij.find(r => Math.abs(r[0] - c0) < .6)?.[1]; if (!zaad) rij.push([c0, zaad = Math.floor(loting(Math.round(vlak * 31 + c0 * 3) + 5000)() * 97) + .5]); const basis = Math.floor(Math.min(...c) / 200) * 176; for (let j = 0; j < 3; j++) { UV[2 * (i + j)] = c[j] - basis; UV[2 * (i + j) + 1] = p.getY(i + j); if (isG) { const o = 4 * (i + j); BA[o] = U[j]; BA[o + 1] = p.getY(i + j) / h; BA[o + 2] = bw; BA[o + 3] = zaad; } } }
      ge.setAttribute('uv', F32(UV, 2)); if (isG) ge.setAttribute('aBaai', F32(BA, 4)); } }

  // Een groep van gelijke dingen: dichtbij het mooie model, verderop het eenvoudige (of niets).
  const LEEG = { visible: true, castShadow: false };
  function groep(g, dicht, ver, M4, KL, straal, sch) { const n = M4.length, D = dicht.map(([ge, ma]) => { const x = inst(g, ge, ma, n, sch); x.count = 0; x.frustumCulled = false; return x; }), E = ver.map(([ge, ma]) => { const x = inst(g, ge, ma, n, false); M4.forEach((a, i) => x.setMatrixAt(i, a)); return x; }); for (const x of [D[0], E[0]]) if (x && KL) KL.forEach((c, i) => x.setColorAt(i, c)); return { D, E, M4, KL, straal, st: '' }; }
  function kiesDichtbij() { const c = B.c.position; for (const s of B.sub.values()) { if (!s.g || !s.groepen) continue; const X = s.g.position, x = c.x - X.x, z = c.z - X.z; for (const G of s.groepen) { const R = G.straal() , bij = []; if (s.d < R + 40) for (let i = 0; i < G.M4.length; i++) { const e = G.M4[i].elements; if ((e[12] - x) ** 2 + (e[14] - z) ** 2 < R * R) bij.push(i); } const st = bij.join(); if (st === G.st) continue; const oud = G.st ? G.st.split(',').map(Number) : [], S = new Set(bij); G.st = st;
    for (const y of G.E) { for (const i of oud) if (!S.has(i)) y.setMatrixAt(i, G.M4[i]); for (const i of bij) y.setMatrixAt(i, niks); y.instanceMatrix.needsUpdate = true; } G.D.forEach((y, j) => { bij.forEach((i, k) => { y.setMatrixAt(k, G.M4[i]); if (!j && G.KL) y.setColorAt(k, G.KL[i]); }); y.count = bij.length; y.visible = bij.length > 0; y.instanceMatrix.needsUpdate = true; if (!j && G.KL) y.instanceColor.needsUpdate = true; }); } } }

  function bomen(s, g) { const { q, e } = s, I = (r, T = Int16Array) => new T(e.raw, e.off + r[0], r[1]), T = I(q.bomen), Z = q.bz && I(q.bz), n = T.length / 5; for (const x of [s.hi, s.lo, s.st]) { g.remove(x); x.dispose(); } const L = loting(n + 3), per = [[], [], [], []], ST4 = [], v = V3(0, 0, 0), sc = V3(0, 0, 0);
    for (let i = 0; i < n; i++) { const [x, y, h, r, t] = [T[5 * i] / 100, T[5 * i + 1] / 100, T[5 * i + 2] / 10, T[5 * i + 3] / 10, T[5 * i + 4]], on = t ? h * .12 : h < 5 ? h * .3 : Math.min(3.4, h * .33), rr = Math.max(.9, Math.min(r, 5.5)), hh = (h - on) / 2, z0 = Z ? Z[i] / 100 : 0, a = L() * 6.28, w = Math.min(.27, .05 + h * .0135), f = .92 + L() * .18; q4.setFromAxisAngle(UP, a); per[t === 2 ? 1 : Math.floor(L() * 4)].push([m4.compose(v.set(x, on + hh + z0, -y), q4, sc.set(rr * f, hh * 1.06, rr * (2 - f))).clone(), kk.setHSL(.2 + L() * .05, .15 + L() * .2, t === 2 ? .5 : .66 + L() * .2).clone()]); ST4.push(m4.compose(v.set(x, z0, -y), q4, sc.set(w, on + hh * 1.1, w)).clone()); }
    per.forEach((l, k) => { if (l.length) s.groepen.push(groep(g, [[KR[k], M.blad]], [[KV[k], M.blad]], l.map(x => x[0]), l.map(x => x[1]), () => STAND.boom, true)); }); if (n) s.groepen.push(groep(g, [[ST, M.stam]], [[SV, M.stam]], ST4, null, () => STAND.boom, true)); s.hi = s.lo = s.st = LEEG; }

  // Geparkeerde auto's: alleen dichtbij met alle details, verderop een eenvoudig model.
  function parkeren(s, g) { if (!s.pk) return; const D = s.pk, n = D[0].count, H = [], K = []; for (let i = 0; i < n; i++) { const a = new THREE.Matrix4(), c = new THREE.Color(); D[0].getMatrixAt(i, a); D[0].getColorAt(i, c); H.push(a); K.push(c); } const vorm = D.map(x => [x.geometry, x.material]); D.forEach(x => { g.remove(x); x.dispose(); }); s.pk = null; if (!n) return;
    if (AUTOS) { const { lijst, loterij } = AUTOS, per = new Map(); H.forEach((a, i) => { const e = a.elements, wx = e[12] + g.position.x, wz = e[14] + g.position.z, L = loting(Math.abs(Math.round(wx * 7 + wz * 13)) + 11), ruim = !H.some((b, j) => j !== i && Math.hypot(b.elements[12] - e[12], b.elements[14] - e[14]) < 7); let M2; do M2 = loterij[Math.floor(L() * loterij.length)]; while (M2.l > 5 && !ruim); if (!per.has(M2)) per.set(M2, [[], []]); const P2 = per.get(M2); P2[0].push(a); P2[1].push(M2.kleuren[Math.floor(L() * M2.kleuren.length)]); });
      for (const M2 of lijst) { const P2 = per.get(M2); if (P2) s.groepen.push(groep(g, [[M2.dicht, M2.mat]], [[M2.ver, M2.matVer]], P2[0], P2[1], () => STAND.auto, true)); } }
    else s.groepen.push(groep(g, vorm, SA.map((ge, i) => [ge, [M.lak, glasM, wielM][i]]), H, K, () => STAND.auto, true));
    vlekken(g, H.map(a => { const e = a.elements, h = Math.atan2(-e[2], e[0]); return [e[12], e[13] + .02, e[14], h, 2.5, 1.25]; })); }
  function vlekken(g, L) { // zachte donkere vlek onder auto's
    const P = [], C = [], c = [0, 0, 0]; for (const [x, y, z, h, a, b] of L) { const co = Math.cos(h), si = Math.sin(h), pt = (u, v) => [x + u * co + v * si, y, z - u * si + v * co], bin = [[-.72, -.6], [.72, -.6], [.72, .6], [-.72, .6]].map(([u, v]) => pt(u * a, v * b)), bui = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => pt(u * a, v * b)), t = (p, w) => { P.push(...p); C.push(...c, w); }; for (const i of [0, 2, 1, 0, 3, 2]) t(bin[i], .62); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; t(bui[i], 0); t(bin[j], .62); t(bui[j], 0); t(bui[i], 0); t(bin[i], .62); t(bin[j], .62); } } if (!P.length) return; const ge = new THREE.BufferGeometry(); ge.setAttribute('position', F32(P, 3)); ge.setAttribute('color', F32(C, 4)); const x = new THREE.Mesh(ge, schaduwM); x.renderOrder = 1; g.add(x); }
  function stoeprand(s, g) { const { q, e } = s, I = r => new Int16Array(e.raw, e.off + r[0], r[1]), A = I(q.rand), Z = q.rz && I(q.rz), P = []; for (let i = 0; i < A.length; i += 4) { const [a, b, c, d] = [A[i] / 100, A[i + 1] / 100, A[i + 2] / 100, A[i + 3] / 100], z = Z ? Z[i / 2] / 100 : 0, y = Z ? Z[i / 2 + 1] / 100 : 0, l = Math.hypot(c - a, d - b); if (Math.abs(z - y) > 1.2 || l < .02) continue; const nx = -(d - b) / l * .07, ny = (c - a) / l * .07, H = .115; const p = (x, y2, zz, k, h) => [x + nx * k, zz + h, -(y2 + ny * k)]; for (const k of [-1, 1]) P.push(...p(a, b, z, k, 0), ...p(c, d, y, k, 0), ...p(c, d, y, k, H), ...p(a, b, z, k, 0), ...p(c, d, y, k, H), ...p(a, b, z, k, H)); P.push(...p(a, b, z, -1, H), ...p(c, d, y, -1, H), ...p(c, d, y, 1, H), ...p(a, b, z, -1, H), ...p(c, d, y, 1, H), ...p(a, b, z, 1, H)); } if (!P.length) return; const ge = new THREE.BufferGeometry(); ge.setAttribute('position', F32(P, 3)); ge.computeVertexNormals(); const n = ge.attributes.normal; const x = new THREE.Mesh(ge, M.rand); x.receiveShadow = true; g.add(x); }

  // Voortuinen: zoek de strook grond tussen gevel en stoep en richt die per huis anders in.
  function tuinen(s, g) {
    const { q, e } = s, [cx, cy] = q.c, I = (r, T = Int16Array) => new T(e.raw, e.off + r[0], r[1]), C = 4, N = 250 * C, R = new Uint8Array(N * N), vul = (ax, ay, bx, by, dx, dy, w) => { const k = v => Math.max(0, Math.min(N - 1, v)), f = v => (v + 125) * C; [ax, ay, bx, by, dx, dy] = [ax, ay, bx, by, dx, dy].map(f); const o = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax); if (Math.abs(o) < 1e-6) return; for (let y = k(Math.floor(Math.min(ay, by, dy))), y1 = k(Math.ceil(Math.max(ay, by, dy))); y <= y1; y++) for (let x = k(Math.floor(Math.min(ax, bx, dx))), x1 = k(Math.ceil(Math.max(ax, bx, dx))); x <= x1; x++) { const X = x + .5, Y = y + .5, a = ((bx - ax) * (Y - ay) - (by - ay) * (X - ax)) / o, b = ((dx - bx) * (Y - by) - (dy - by) * (X - bx)) / o, c = ((ax - dx) * (Y - dy) - (ay - dy) * (X - dx)) / o; if (a >= 0 && b >= 0 && c >= 0) R[y * N + x] = w; } };
    for (const [k, r] of Object.entries(q.v)) { const A = I(r[0]), T = I(r[1], r[2] ? Uint32Array : Uint16Array); for (let t = 0; t < T.length; t += 3) vul(...[0, 1, 2].flatMap(j => [A[2 * T[t + j]] / 100, A[2 * T[t + j] + 1] / 100]), k === 'groen' ? 3 : 1); }
    if (q.dak) { const A = I(q.dak[0]); for (let i = 0; i < A.length; i += 9) vul(A[i] / 100, A[i + 1] / 100, A[i + 3] / 100, A[i + 4] / 100, A[i + 6] / 100, A[i + 7] / 100, 2); }
    const cel = (x, y) => { const a = Math.floor((x + 125) * C), b = Math.floor((y + 125) * C); return a < 0 || b < 0 || a >= N || b >= N ? 9 : R[b * N + a]; };
    const grond = g.children.find(x => x.userData.terrein === 'grond'), ray = new THREE.Raycaster(), hoogte = (x, y) => { if (!grond) return 0; ray.set(V3(x + cx, 60, -(y + cy)), V3(0, -1, 0)); const h = ray.intersectObject(grond, false)[0]; return h ? h.point.y + .09 : 0; };
    const bak = { stoep: [[], []], groen: [[], []], grind: [[], []], haag: [[], []], muur: [[], []], hout: [[], []], ao: [[], []], oprit: [[], []] }, opAuto = [], plant = [], K = loting(Math.abs(Math.round(cx * 3 + cy))); const aantal = [0];
    const vlak4 = (b, a, c, d, f, uv) => { b[0].push(...a, ...c, ...d, ...a, ...d, ...f); for (const p of [a, c, d, a, d, f]) b[1].push(...(uv ? uv(p) : [p[0], -p[2]])); };
    if (!q.gevel || B.map) return; const A = I(q.gevel[0]), u = I(q.gevel[1]);
    for (let i = 0; i < A.length; i += 9) { const p = [0, 1, 2].map(j => [A[i + 3 * j] / 100, A[i + 3 * j + 1] / 100, A[i + 3 * j + 2] / 100, u[i / 3 + j] / 100]).sort((a, b) => a[2] - b[2]); if (Math.abs(p[0][2] - p[1][2]) > .5 || p[2][2] - p[0][2] < 2.2) continue; let [a, b] = p; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 4 || Math.abs(b[3] - a[3]) < 1.5 || Math.min(a[2], b[2]) > 1.2) continue; if (a[3] > b[3]) [a, b] = [b, a];
      const tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (!STRAAT.bij(mx + cx, my + cy)) continue; let nx = -ty, ny = tx; const bin = k => [.25, .5, .75].filter(f => cel(a[0] + tx * l * f + nx * k, a[1] + ty * l * f + ny * k) === 2).length; if (bin(.7) > bin(-.7)) { nx = -nx; ny = -ny; }
      const bl = l / (b[3] - a[3]), van = Math.ceil(a[3] / 2 - .01) * 2; const naar = (m, n, z) => [a[0] + tx * m + nx * n, z, -(a[1] + ty * m + ny * n)];
      for (let h = van; h + 2 <= b[3] + .02; h += 2) { const m0 = (h - a[3]) * bl, m1 = m0 + 2 * bl, B2 = m1 - m0, diep = m => { let d = .35; while (d < 10 && cel(a[0] + tx * m + nx * d, a[1] + ty * m + ny * d) === 0) d += .2; return [d, cel(a[0] + tx * m + nx * d, a[1] + ty * m + ny * d)]; }, met = [.12, .5, .88].map(f => diep(m0 + B2 * f)); if (met.some(([d, w]) => d < 1.1 || d > 9.5 || w !== 1)) continue; const D = Math.min(...met.map(q => q[0])) - .12; aantal[0]++;
        const zm = hoogte(...(p => [p[0], -p[2]])(naar(m0 + B2 / 2, Math.min(D, 1), 0))), z = zm + .035, soort = Math.floor(K() * 5), pad = m0 + bl * .23, pb = .62, vk = (b, x0, x1, y0, y1, dz = 0) => { if (x1 - x0 > .02 && y1 - y0 > .02) vlak4(b, naar(x0, y0, z + dz), naar(x1, y0, z + dz), naar(x1, y1, z + dz), naar(x0, y1, z + dz)); };
        const doos = (b, x0, x1, y0, y1, h0, h1, kl) => { const c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [naar(x, y, z + h0), naar(x, y, z + h1)]), n0 = b[0].length, zij = (P1, P2) => { const w = Math.hypot(P2[0][0] - P1[0][0], P2[0][2] - P1[0][2]), o = P1[0][0] + P1[0][2]; b[0].push(...P1[0], ...P2[0], ...P2[1], ...P1[0], ...P2[1], ...P1[1]); if (kl) for (let i = 0; i < 6; i++) b[1].push(...kl); else b[1].push(o, h0, o + w, h0, o + w, h1, o, h0, o + w, h1, o, h1); }; for (let i = 0; i < 4; i++) zij(c[i], c[(i + 1) % 4]); b[0].push(...c[0][1], ...c[1][1], ...c[2][1], ...c[0][1], ...c[2][1], ...c[3][1]); if (kl) for (let i = 0; i < 6; i++) b[1].push(...kl); else for (const p of [c[0], c[1], c[2], c[0], c[2], c[3]]) b[1].push(p[1][0], p[1][2]); };
        // diepe tuin: soms een oprit met een auto, naast het pad naar de deur
        const xo = m1 - 1.45, oprit = AUTOS && D > 4.9 && xo - 1.3 > pad + pb && K() < .55, me = oprit ? xo - 1.3 : m1; if (oprit) { vk(bak.oprit, me, m1, 0, D + .12); const kan = AUTOS.loterij.filter(a => a.l < D - .25), M2 = kan[Math.floor(K() * kan.length)]; if (M2) { const om = K() < .3 ? -1 : 1, p = naar(xo, .2 + M2.l / 2, z + .005); opAuto.push([M2, m4.makeRotationY(Math.atan2(-ny * om, -nx * om)).setPosition(...p).clone(), M2.kleuren[Math.floor(K() * M2.kleuren.length)]]); } }
        // vloer: gras, tegels of grind, met altijd een pad naar de deur
        const vloer = soort === 1 ? bak.stoep : soort === 3 ? bak.grind : bak.groen; vk(bak.stoep, pad - pb, pad + pb, 0, D + .12, .012); vk(vloer, m0, pad - pb, 0, D + .12); vk(vloer, pad + pb, me, 0, D + .12);
        const struik = (x, y, r, h2, t) => plant.push([naar(x, y, z + h2 * .42), r, h2, t]);
        // langs de stoep: haag, laag muurtje of hekje
        const rand = Math.floor(K() * 4), hg = .55 + K() * .5; if (rand < 2) for (const [x0, x1] of [[m0 + .05, pad - pb - .05], [pad + pb + .05, me - .05]]) { if (x1 - x0 < .35) continue; doos(bak.haag, x0, x1, D - .42, D - .02, 0, hg * .9); for (let x = x0 + .2; x < x1; x += .42) struik(x, D - .22, .4, hg * 1.2, 0); }
        else if (rand === 2) for (const [x0, x1] of [[m0, pad - pb], [pad + pb, me]]) doos(bak.muur, x0, x1, D - .2, D - .02, 0, .44); else for (const [x0, x1] of [[m0, pad - pb], [pad + pb, me]]) { for (const y of [.28, .62]) doos(bak.hout, x0, x1, D - .1, D - .06, y, y + .07, [.2, .19, .17]); for (let x = x0 + .05; x <= x1; x += 1.1) doos(bak.hout, x, x + .07, D - .12, D - .04, 0, .74, [.17, .16, .15]); }
        // erfscheiding met de buren
        if (K() < .6 && D > 1.8) { const hh = .5 + K() * .5; doos(bak.haag, m1 - .2, m1 + .14, .15, D - .45, 0, hh * .9); for (let y = .35; y < D - .5; y += .45) struik(m1 - .03, y, .34, hh * 1.25, 0); }
        // beplanting tegen de gevel en in het perk
        const n = soort === 1 ? 2 : 3 + Math.floor(K() * 4); for (let i = 0; i < n; i++) struik(pad + pb + .4 + K() * Math.max(.2, me - pad - pb - .9), .35 + K() * Math.max(.1, D - 1.3), .22 + K() * .3, .35 + K() * .65, 1 + Math.floor(K() * 4));
        if (soort === 1 || K() < .4) { doos(bak.hout, pad + pb + .15, pad + pb + .5, .1, .45, 0, .38, [.33, .17, .11]); struik(pad + pb + .33, .28, .27, .7, 1); }
        // zachte schaduw waar de gevel de grond raakt
        for (const [n0, n1, w0, w1] of [[0, .7, .5, 0]]) { const p0 = naar(m0, n0, z + .02), p1 = naar(m1, n0, z + .02), p2 = naar(m1, n1, z + .02), p3 = naar(m0, n1, z + .02); for (const [p, w] of [[p0, w0], [p1, w0], [p2, w1], [p0, w0], [p2, w1], [p3, w1]]) { bak.ao[0].push(...p); bak.ao[1].push(0, 0, 0, w); } } } }
    const voeg = (b, ma, n, sch) => { if (!b[0].length) return; const P2 = b[0]; const ge = new THREE.BufferGeometry(); ge.setAttribute('position', F32(P2, 3)); ge.setAttribute(n === 2 ? 'uv' : 'color', F32(b[1], n)); ge.computeVertexNormals(); const x = new THREE.Mesh(ge, ma); x.castShadow = sch; x.receiveShadow = true; g.add(x); return x; }, plat = x => { if (!x) return; const n = x.geometry.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); };
    for (const b of ['stoep', 'groen', 'grind', 'oprit']) { const P2 = bak[b][0], U2 = bak[b][1]; for (let i = 0; i < P2.length; i += 9) if ((P2[i + 3] - P2[i]) * (P2[i + 8] - P2[i + 2]) - (P2[i + 5] - P2[i + 2]) * (P2[i + 6] - P2[i]) > 0) { for (let j = 0; j < 3; j++) [P2[i + 3 + j], P2[i + 6 + j]] = [P2[i + 6 + j], P2[i + 3 + j]]; const o = i / 9 * 6; for (let j = 0; j < 2; j++) [U2[o + 2 + j], U2[o + 4 + j]] = [U2[o + 4 + j], U2[o + 2 + j]]; } }
    plat(voeg(bak.stoep, M.stoep, 2, false)); plat(voeg(bak.oprit, M.parkeer, 2, false)); plat(voeg(bak.groen, M.groen, 2, false)); plat(voeg(bak.grind, grindM, 2, false)); haagM.side = houtM.side = schaduwM.side = THREE.DoubleSide; voeg(bak.haag, haagM, 2, true); voeg(bak.muur, muurM, 2, true); voeg(bak.hout, houtM, 3, true); const ao = voeg(bak.ao, schaduwM, 4, false); if (ao) ao.renderOrder = 1;
    for (const M2 of AUTOS?.lijst || []) { const L = opAuto.filter(a => a[0] === M2); if (L.length) s.groepen.push(groep(g, [[M2.dicht, M2.mat]], [[M2.ver, M2.matVer]], L.map(a => a[1]), L.map(a => a[2]), () => STAND.auto, true)); } vlekken(g, opAuto.map(([M2, a]) => { const e = a.elements; return [e[12], e[13] + .012, e[14], Math.atan2(-e[2], e[0]), M2.l * .6, 1.2]; }));
    if (plant.length) { const kl = []; const H = plant.map(([p, r, h, t], i) => { q4.setFromAxisAngle(UP, i * 2.1); kl.push((t === 0 ? kk.setHSL(.24, .3, .56 + (i % 5) * .03) : t === 1 ? kk.setHSL(.22, .25, .8) : t === 2 ? kk.setHSL(.3, .2, .6) : t === 3 ? kk.setHSL(.4, .16, .72) : kk.setHSL(.16, .3, .8)).clone()); return m4.compose(V3(...p), q4, V3(r, h * .56, r)).clone(); }); s.groepen.push(groep(g, [[STRUIK, struikM]], [], H, kl, () => STAND.struik, false)); }
    s.tuinen = aantal[0]; }

  const bouw = B.bouw.bind(B); B.bouw = s => { const e = s.e; if (e.mg && !e.mooi) { e.mooi = true; verf(e.mg, lichteFoto(P), NA.keerwand); e.md.color.set('#cfcac2'); } bouw(s); const g = s.g; g.remove(...g.children.filter(x => x.material === M.rand)); s.groepen = []; gevels(g); bomen(s, g); parkeren(s, g); stoeprand(s, g); try { tuinen(s, g); } catch (x) { console.error('tuinen', x); } g.updateMatrixWorld(true); };
  // Rijdend verkeer: auto's krijgen een echt model, en alles wat rijdt krijgt een zachte schaduw op de grond.
  const vlekG = (() => { const P = [], C = [], N = 20; for (const [r0, r1, w0, w1] of [[0, .55, .6, .6], [.55, 1, .6, 0]]) for (let i = 0; i < N; i++) { const [a, b] = [i, i + 1].map(k => k / N * 6.2832), p = (t, r, w) => { P.push(Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** .6 * r, 0, -Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** .6 * r); C.push(0, 0, 0, w); }; p(a, r0, w0); p(a, r1, w1); p(b, r1, w1); p(a, r0, w0); p(b, r1, w1); p(b, r0, w0); } const ge = new THREE.BufferGeometry(); ge.setAttribute('position', F32(P, 3)); ge.setAttribute('color', F32(C, 4)); ge.userData.vast = true; return ge; })();
  const vlek = (g, l, b) => { const x = new THREE.Mesh(vlekG, schaduwM); x.scale.set(l, 1, b); x.position.y = .012; x.renderOrder = 1; g.add(x); };
  function nieuweAuto(g, id) { const [lak, glas, det, r0, r1, v0, a0, v1, a1, k0, k1] = g.children, lesauto = '' + lak.material.color.getHexString() === 'e8a200', kan = AUTOS.loterij.filter(a => a.l < 4.9), L = loting(('' + id).split('').reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7) & 0xffff), A2 = lesauto ? AUTOS.lijst.find(a => a.naam === 'hatchback') : kan[Math.floor(L() * kan.length)];
    const maak = (ge, ma) => { const m = ma.clone(); m.onBeforeCompile = ma.onBeforeCompile; m.customProgramCacheKey = ma.customProgramCacheKey; m.color.copy(lesauto ? lak.material.color : A2.kleuren[Math.floor(L() * A2.kleuren.length)]); const x = new THREE.Mesh(ge, m); x.castShadow = x.receiveShadow = true; g.add(x); return x; };
    for (const x of [lak, glas, det]) { g.remove(x); } const kl = L; const d = maak(A2.dicht, A2.mat), v = maak(A2.ver, A2.matVer); v.material.color.copy(d.material.color); g.userData.model = [d, v]; g.userData.kleur = kl;
    const { kop: K, achter: R } = A2; [r0, r1].forEach((x, i) => { x.position.set(R[0] - .005, R[1], (i ? -1 : 1) * R[2]); x.scale.set(.35, .6, .55); }); [k0, k1].forEach((x, i) => { x.position.set(K[0] - .01, K[1], (i ? -1 : 1) * K[2]); x.scale.set(.6, .5, .5); }); [[v0, 1, 0], [a0, 1, 1], [v1, -1, 0], [a1, -1, 1]].forEach(([x, z, na]) => { const q = na ? R : K; x.position.set(q[0] + (na ? -.005 : -.03), q[1] - (na ? .1 : .09), z * q[2]); x.scale.set(.3, .6, 1.3); });
    g.userData.kop = [K[0], K[1], K[2], 1]; const punt = (x, a, b, c) => { x.geometry.setAttribute('position', F32([a, b, c, a, b, -c], 3)); }; punt(g.userData.gl[0], K[0] + .08, K[1], K[2]); punt(g.userData.gl[1], R[0] - .08, R[1], R[2]); if (lesauto) for (const x of g.children) if (x.geometry?.type === 'BoxGeometry' && x.position.x === -.1) x.position.y += A2.h - lak.geometry.boundingBox.max.y; vlek(g, A2.l * .6, A2.b * .68); }
  const teken = B.teken.bind(B); B.teken = doel => { for (const [id, g] of B.auto) { if (!g.userData.vlek) { g.userData.vlek = true; const k = g.userData.kop; if (k?.[0] === 2.05 && AUTOS) { g.children[0].geometry.computeBoundingBox(); nieuweAuto(g, id); } else if (k?.[0] === .5) vlek(g, 1.05, .34); else if (!k && g.children.length && !g.userData.gl) vlek(g, .36, .34); } const m = g.userData.model; if (m) { const d = g.position.distanceTo(B.c.position) < STAND.auto * 1.2; m[0].visible = d; m[1].visible = !d; } } teken(doel); };
  const rond = B.rond.bind(B); B.rond = (x, y, a) => { const k = rond(x, y, a); kiesDichtbij(); return k; };
  for (const s of B.sub.values()) if (s.g) B.weg(s);
  const u = B.uur; if (u !== undefined) { B.uur = undefined; B.zetUur(u); }
  return { zuinig() { Object.assign(STAND, { boom: 18, auto: 16, struik: 22 }); const m = B.zon.shadow; m.mapSize.set(1024, 1024); m.map?.dispose(); m.map = null; } };
}

/* ---------- proefpagina ---------- */
async function begin() {
  const t = await wacht(() => window.__test?.beeld && window.__test.S.fase === 'menu' && window.__test), { net, beeld, S } = t, W = net.wegen.filter(w => w.n === HIER.naam);
  const STRAAT = { bij: (x, y) => W.some(w => w.x.some((a, i) => Math.hypot(a - x, w.y[i] - y) < 70)) };
  let zuinig = null; if (!OUD) { const autos = await laadAutos().catch(e => { console.warn('De nieuwe auto\'s laden niet; de gewone auto\'s blijven staan.', e); return null; }); zuinig = maakMooi(beeld, STRAAT, autos).zuinig; }
  S.soort = 'fiets'; S.keus = 'route'; const punt = (x, y) => W.map(w => [w, Math.min(...w.x.map((a, i) => Math.hypot(a - x, w.y[i] - y)))]).sort((a, b) => a[1] - b[1])[0][0];
  const start = punt(...HIER.van), eind = punt(...HIER.naar); let beste = null; for (const a of [0, 1]) for (const b of [0, 1]) { let q = null; try { q = net.route('fiets', start.i * 2 + a, eind.i * 2 + b, w => w.fi !== 0, false, 1500); } catch { } if (q && q.length > 2 && (!beste || q.length < beste.length)) beste = q; }
  if (beste) { S.route = { q: beste, m: beste.reduce((a, x) => a + net.wegen[x >> 1].L, 0), st: net.stappen(beste) }; S.eigen = true; } t.zet(...HIER.kijk, 0); t.scherm();
  document.getElementById('titel').textContent = 'Proefstraat ' + HIER.naam; document.title = `Proefstraat ${HIER.naam} | Oefenlab`; document.getElementById('intro').textContent = `Fiets door de ${HIER.naam}. Wissel met de knoppen hieronder van straat en van tekenstijl. Huizen, tuinen en auto's zijn een benadering, geen kopie van de echte straat.`;
  paneel(t, zuinig); window.__proef = { klaar: true, route: beste };
}
function paneel(t, zuinig) {
  const st = document.createElement('style'); st.textContent = '#proef{display:flex;flex-wrap:wrap;gap:6px;font-size:15px;margin:0 0 12px}#proef.rit{position:fixed;left:10px;top:122px;z-index:3;display:grid;justify-items:start;margin:0;max-width:min(330px,calc(100vw - 118px))}#proef:not(.rit) #proefmeter{display:none}#proef button,#proef a{min-height:44px;padding:8px 13px;background:#fff;color:#10233c;border-radius:8px;box-shadow:0 2px 10px #0004;font-size:15px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center}#proef a:focus-visible{outline:4px solid #ffc81f;outline-offset:2px}#proefmeter{background:#10233ce6;color:#fff;padding:7px 11px;border-radius:8px;line-height:1.3;font-variant-numeric:tabular-nums}'; document.head.append(st);
  const d = document.createElement('div'); d.id = 'proef'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Proefstraat'); const m = document.createElement('div'); m.id = 'proefmeter'; m.textContent = 'Snelheid meten…'; const a = document.createElement('a'); a.href = adres(SLEUTEL, !OUD); a.textContent = OUD ? 'Toon de nieuwe stijl' : 'Toon de oude stijl'; const k = document.createElement('button'); k.type = 'button'; const naam = () => { k.textContent = t.S.uur > 19 ? 'Maak het dag' : 'Maak het avond'; }; k.onclick = () => { t.S.uur = t.S.uur > 19 ? 13 : 20; document.getElementById('uur').value = t.S.uur; t.beeld.zetUur(t.S.uur); t.w?.zetTijd?.(t.S.dag, t.S.uur); naam(); }; naam(); const an = Object.keys(STRATEN).find(x => x !== SLEUTEL), n = document.createElement('a'); n.href = adres(an, OUD); n.textContent = 'Naar de ' + STRATEN[an].naam; d.append(m, a, k, n); bronnen(); const plek = () => { const f = t.S.fase, r = f !== 'menu'; d.hidden = r && f !== 'rit'; if (d.classList.contains('rit') !== r || !d.parentNode) { d.classList.toggle('rit', r); if (r) document.body.append(d); else document.getElementById('intro').after(d); naam(); } }; plek();
  const DPR = t.beeld.dpr; let D = [], vorig = 0, sinds = 0, traag = 0, isZuinig = false; const lus = nu => { requestAnimationFrame(lus); plek(); if (vorig && nu - vorig < 1000) D.push(nu - vorig); vorig = nu; if (nu - sinds < 2000 || D.length < 5) return; const g = D.reduce((x, y) => x + y) / D.length, s = D.sort((x, y) => x - y)[Math.floor(D.length * .95)], i = t.beeld.r.info.render, fps = Math.round(1000 / g); D = []; sinds = nu;
    if (zuinig && t.beeld.dpr > .71 && t.S.fase === 'rit') { traag = fps < 28 ? traag + 1 : 0; if (traag > 3) { if (!isZuinig) { isZuinig = true; zuinig(); } else { t.beeld.dpr = Math.max(.7, t.beeld.dpr * .82); t.beeld.r.setPixelRatio(t.beeld.dpr); t.beeld.maat(); } traag = 0; } }
    m.textContent = `${OUD ? 'Oude' : 'Nieuwe'} stijl${isZuinig ? ' (zuinig)' : ''}${t.beeld.dpr < DPR - .01 ? `, scherpte ${Math.round(t.beeld.dpr / DPR * 100)} %` : ''}: ${fps} beelden per seconde, traagste ${Math.round(1000 / s)}. ${(i.triangles / 1e6).toFixed(2).replace('.', ',')} miljoen driehoeken.`; }; requestAnimationFrame(lus);
}
const MAKERS = [["Ace '11 - Low Poly model", "Daniel Zhabotinsky", "055ff8a21b8d4d279debca089e2fafcd"], ["BMW 320i E90 Low Polly", "rifdanzz", "28f0bc2f0083417a8e521150529034d6"], ["Audi A4 B5.5 Avant", "Tomaso", "2f6aea1435bd4ad093146c019c8e0fb6"], ["Nouvelle Peugeot 208 - lowpoly", "Gruny", "3d4a1578573645de9a2915e93b7edcf7"], ["Volkswagen Passat", "I3D", "480c0793f02b43d78b0d0c4a0eb6acb6"], ["Fiat 500", "Invictus.Art.00", "60f3c33c126a49c28b1d1adb60008a58"], ["Nissan Micra", "Atlas", "7b23a6f6c4494647ae613963d21da89f"], ["Kiri '10 - Low poly model", "Daniel Zhabotinsky", "7fd6e15785fa4aa9bfd6e31eb7c97ba6"], ["Generic USA/EU Station wagon", "Anserkon", "c14f271c9d414b8e8d25e7cec3bb44f5"], ["Mercedes Sprinter Passenger", "kuwalol93", "d3029b62317c4956bd0a28140ffef83d"], ["Dacia Duster Low Poly", "solid3DDD", "ea275644cd634593b6a97eacf0ede405"], ["Lowpoly Generic SUV", "mk2design", "edc994ad28ed438cb365c0e0389ac177"]];
// Makers van de automodellen, zoals de licentie vraagt.
function bronnen() {
  if (OUD) return; const d = document.createElement('details'); d.id = 'proefbron'; d.innerHTML = '<summary>Makers van de auto\'s</summary><ul></ul><p>Licentie: <a href="https://creativecommons.org/licenses/by/4.0/deed.nl">CC BY 4.0</a>. De modellen zijn vereenvoudigd en overgeschilderd. De merken zijn niet betrokken bij deze site.</p>';
  for (const [n, maker, uid] of MAKERS) { const li = document.createElement('li'), a = document.createElement('a'); a.href = 'https://sketchfab.com/3d-models/' + uid; a.textContent = n; li.append(a, ' door ' + maker); d.querySelector('ul').append(li); }
  document.getElementById('proef')?.after(d) ?? document.getElementById('intro').after(d);
}
begin().catch(e => { console.error(e); });
