/* Leesbeeld: een vel tekst en een paar kleine figuren voor de hulpanimaties van de leeslabs (LABSTIJL.md §7a, issue #2276).
   Werkt met gedeeld/scenebeeld.js. Gebruikt door lezen, taal-herkennen, tekstverbanden, verhalen-lezen en stijlfiguren-in-gedichten. */
import '../gedeeld/uitleghulp.js';
import '../gedeeld/scenebeeld.js';
const {INKT, GRIJS, R, L, C, P, G, rij} = window.SceneBeeld;
/* Een vel papier met grijze tekstregels. kleur: {regelnummer: kleur}. */
export const vel = (x, y, b, h, {regels = 5, kleur = {}, v = 1, k = '#fff'} = {}) => G(v, R(x, y, b, h, {k}) + rij(regels, i => {
  const ry = y + (i + 1) * h / (regels + 1);
  return L(x + 10, ry, x + b - (i % 3 === 2 ? 24 : 10), ry, {r: kleur[i] || GRIJS, d: 5});
}));
/* Een gezicht: mond van -1 (boos) tot 1 (blij). */
export const gezicht = (x, y, mond = 1, {m = 1, k = '#ffe08a', v = 1} = {}) => G(v, C(0, 0, 18, {k}) + C(-6, -4, 1.8, {k: INKT, r: false}) + C(6, -4, 1.8, {k: INKT, r: false}) + P(`M-8 ${6 - mond * 2}Q0 ${6 + mond * 6} 8 ${6 - mond * 2}`), `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${m})`);
export const huis = (x, y, {k = '#f0d9b8', dak = '#b05a3c', m = 1, licht = '#fff', v = 1} = {}) => G(v, R(-28, -40, 56, 40, {k, rx: 1}) + P('M-36 -40L0 -68L36 -40Z', {k: dak}) + R(-7, -22, 14, 22, {k: '#8a5a3c', rx: 1}) + R(-23, -32, 12, 12, {k: licht, rx: 1}) + R(11, -32, 12, 12, {k: licht, rx: 1}), `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${m})`);
