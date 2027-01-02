// Auto's van verschillende merken en modellen voor het mooie beeld (stijl.js). Makers en licenties staan in autos/bronnen.csv en in het menu bij Bronnen.
// Elk model heeft twee detailniveaus en een plaatje. De doorzichtigheid in dat plaatje zegt welke delen gelakt zijn.
import * as THREE from 'three';
import { zetU } from './nacht.js';

// naam, lakkleuren en hoe vaak het model voorkomt
const KLEUR = ['#a9adb0', '#1b1d20', '#e9e9e6', '#5d6265', '#22395a', '#7c8286', '#701c1e', '#d9dadb', '#2b3033', '#3c5a78'];
export const SOORTEN = { hatchback: [4, KLEUR], 'peugeot-208': [4, [...KLEUR, '#c98a1b']], micra: [2, [...KLEUR, '#1f4a38']], duster: [2, [...KLEUR, '#a8561d']], 'passat-variant': [3, KLEUR], 'audi-a4': [3, KLEUR], sedan: [2, KLEUR], 'bmw-320i': [2, KLEUR], 'passat-sedan': [2, KLEUR], suv: [3, KLEUR], 'fiat-500': [1, ['#e6dcb4', '#8fb3b0', '#9b2422', '#e9e9e6']], sprinter: [1, ['#e9e9e6', '#e9e9e6', '#8b9094', '#27425f']] };

export function autoMateriaal(map, kleur = '#fff') {
  const m = new THREE.MeshStandardMaterial({ map, color: kleur, roughness: .5, metalness: .05, side: THREE.DoubleSide });
  m.onBeforeCompile = s => {
    zetU(s); // lantaarnlicht in de avond
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGlas; varying float vGlas;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlas = aGlas;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlas; float lak = 0.;')
      .replace('#include <map_fragment>', 'vec4 plaat = texture2D(map, vMapUv); lak = clamp((1. - plaat.a) * 7., 0., 1.); vec3 kl = diffuse;\n#if defined(USE_INSTANCING_COLOR) || defined(USE_COLOR)\nkl *= vColor;\n#endif\ndiffuseColor = vec4(mix(mix(plaat.rgb, plaat.rgb * 1.25 * kl, lak), vGlas > 1.5 ? vec3(.8, .55, .03) : vec3(.012, .016, .018), step(.5, vGlas)), 1.);')
      .replace('#include <color_fragment>', '').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(mix(.55, .24, lak), vGlas > 1.5 ? .5 : .05, step(.5, vGlas));');
  };
  m.customProgramCacheKey = () => 'proefauto'; return m;
}
// Gele plaat zonder tekens, voor en achter.
function kenteken(g, plaat) {
  const P = [...g.attributes.position.array], U = [...g.attributes.uv.array], N = [...g.attributes.normal.array], G = [...g.attributes.aGlas.array], I = [...g.index.array];
  plaat.forEach(([x, y], k) => { const s = k ? -1 : 1, n = P.length / 3; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x + s * .012, y + b * .055, a * .26); U.push(0, 0); N.push(s * 127, 0, 0, 0); G.push(2); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); });
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(U), 2, true)); q.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(N), 4, true)); q.setAttribute('aGlas', new THREE.Float32BufferAttribute(G, 1)); q.setIndex(new THREE.BufferAttribute(new Uint16Array(I), 1)); q.userData.vast = true; return q;
}
const haal = async (u, als) => { for (let i = 0; ; i++) { try { const r = await fetch(u); if (r.ok && !/html/.test(r.headers.get('content-type') || '')) return await r[als](); throw new Error(u + ' ' + r.status); } catch (e) { if (i > 2) throw e; await new Promise(k => setTimeout(k, 900 * (i + 1))); } } };
async function laadEen(naam, info) {
  const u = k => new URL(`./autos/${naam}.${k}`, import.meta.url), plaat = async (k, ani) => { const map = new THREE.Texture(await createImageBitmap(await haal(new URL(`./autos/${naam}${k}.webp`, import.meta.url), 'blob'), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })); map.flipY = false; map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = ani; map.needsUpdate = true; return map; }, [b, map, mapVer] = await Promise.all([haal(u('bin'), 'arrayBuffer'), plaat('', 4), plaat('-ver', 1)]);
  let o = 0; const lagen = info.lagen.map(([n, k]) => { const neem = (T, a, s) => { const x = new T(b, o, a); o += Math.ceil(x.byteLength / 4) * 4; return x; }, P = neem(Int16Array, n * 3), U = neem(Uint16Array, n * 2), N = neem(Int8Array, n * 4), I = neem(Uint16Array, k), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(P, x => x / 1000), 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2, true));
    g.setAttribute('normal', new THREE.BufferAttribute(Int8Array.from({ length: n * 4 }, (_, i) => i % 4 < 3 ? N[i] : 0), 4, true)); g.setAttribute('aGlas', new THREE.BufferAttribute(Float32Array.from({ length: n }, (_, i) => N[4 * i + 3]), 1)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.userData.vast = true; return g; });
  lagen[0] = kenteken(lagen[0], info.plaat);
  return { naam, ...info, map, dicht: lagen[0], ver: lagen[1], mat: autoMateriaal(map), matVer: autoMateriaal(mapVer), kleuren: SOORTEN[naam][1].map(c => new THREE.Color(c)) };
}
export async function laadAutos() { const I = await haal(new URL('./autos/autos.json', import.meta.url), 'json'), L = await Promise.all(Object.keys(SOORTEN).map(n => laadEen(n, I[n]))); return { lijst: L, loterij: L.flatMap(a => Array(SOORTEN[a.naam][0]).fill(a)) }; }
