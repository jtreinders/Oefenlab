/* Animaties onder de hulpknoppen van Jagers, boeren en oudheid (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, pijl, rij, vink, kruis, maak} = globalThis.SceneBeeld;
const BR = '#8a4826', BL = '#2f6db0', LB = '#e3b697', LL = '#a9c8ea', GEEL = '#ffd24d', GR = '#d5d0c6', GN = '#8fb56c', grond = (y = 160) => L(8, y, 352, y, {d: 3});

maak('jb-koelkast', {naam: 'Een koelkast die leeg raakt', h: 190, scenes: [
  ['De koelkast is vol. Je hoeft nergens heen.', {n: 6}], ['Na een paar dagen is hij bijna leeg.', {n: 1}], ['Nu moet je ergens anders eten zoeken.', {n: 0, w: 1}]],
teken: s => grond(170) + R(40, 30, 110, 138, {k: LL}) + L(40, 98, 150, 98) + rij(6, i => i < Math.round(s.n) ? C(62 + 32 * (i % 3), i < 3 ? 80 : 150, 11, {k: [GN, GEEL, LB][i % 3]}) : '') + mens({x: 200 + 100 * (s.w || 0), y: 168, k: BR}) + G(s.w || 0, T(280, 60, 'weg!', {m: 18}))});

maak('jb-zaai', {naam: 'Een zak graan verdelen', h: 190, scenes: [
  ['Dit is de oogst: acht zakken graan.', {u: 0}], ['Zes zakken eet je op. Twee leg je apart.', {u: 1}], ['Je zaait die twee. Volgend jaar heb je weer acht zakken.', {u: 1, v: 1}]],
teken: s => rij(8, i => { const apart = i > 5, x = 40 + 38 * (i % 4) + (apart ? 110 * s.u : 0), y = 40 + 50 * Math.floor(i / 4); return G(s.v && !apart ? .25 : 1, R(x, y, 30, 38, {k: apart ? GN : GEEL})); }) + T(110, 170, s.u ? 'eten' : 'oogst', {m: 17}) + G(s.u, T(278, 170, 'zaaien', {m: 17})) + G(s.v || 0, pijl(290, 80, 290, 34, {k: BR}) + T(290, 24, '8 nieuwe', {m: 16}))});

maak('jb-emmer', {naam: 'Een rivier die over de akker stroomt', h: 190, scenes: [
  ['De akker is droog.', {w: 0, s: 0}], ['De rivier stroomt over. Er zit modder in het water.', {w: 1, s: 0}], ['Het water zakt. De modder blijft liggen. Nu groeit er graan.', {w: 0, s: 1}]],
teken: s => R(0, 120, 360, 70, {k: LB}) + P('M130 120L150 175H210L230 120Z', {k: '#fff'}) + R(150 - 150 * s.w, 140 - 32 * s.w, 60 + 300 * s.w, 34 + 12 * s.w, {k: LL}) + G(s.s, L(8, 118, 128, 118, {d: 8, k: '#5a3a20'}) + L(232, 118, 352, 118, {d: 8, k: '#5a3a20'}) + rij(8, i => { const x = i < 4 ? 24 + 28 * i : 248 + 28 * (i - 4); return L(x, 114, x, 80, {k: '#5c8f4e', d: 3}) + C(x, 74, 7, {k: GEEL}); }))});

maak('jb-kladblok', {naam: 'Van onthouden naar opschrijven', h: 190, scenes: [
  ['Drie zakken kun je onthouden.', {n: 3}], ['Maar wat als het er heel veel zijn, van veel boeren?', {n: 24}], ['Dan zet je streepjes in klei. Zo begon het schrift.', {n: 24, k: 1}]],
teken: s => rij(24, i => i < Math.round(s.n) ? R(16 + 24 * (i % 8), 40 + 34 * Math.floor(i / 8), 18, 26, {k: GEEL}) : '') + mens({x: 250, y: 176, k: BL}) + G(s.k || 0, R(282, 60, 70, 80, {k: LB}) + rij(8, i => L(294 + 14 * (i % 4), 76 + 30 * Math.floor(i / 4), 294 + 14 * (i % 4), 92 + 30 * Math.floor(i / 4), {d: 3})))});

maak('jb-klas', {naam: 'Een klas die stemt', h: 190, scenes: [
  ['De klas gaat stemmen over de schoolreis.', {u: 0}], ['Alleen wie een blauwe trui draagt, mag meedoen.', {u: 1}], ['Beslist nu de hele klas? Nee, maar een klein deel.', {u: 1, q: 1}]],
teken: s => grond(168) + rij(7, i => G(i === 1 || !s.u ? 1 : 1 - .75 * s.u, mens({x: 36 + 48 * i, y: 166, k: i === 1 ? BL : [LB, GN, GEEL][i % 3]}))) + G(s.u, vink(84, 60)) + G(s.q || 0, T(230, 50, '1 van de 7', {m: 20}))});

maak('jb-macht', {naam: 'Een weegschaal van macht', h: 190, scenes: [
  ['Bij een koning heeft één man alle macht.', {a: 1, b: 0}], ['In de republiek delen twee consuls de leiding, met de senaat erbij.', {a: .5, b: 1}], ['Bij een keizer ligt de macht weer bij één man.', {a: 1, b: 0}]],
teken: s => grond(168) + mens({x: 100, y: 166, k: '#8f5a9e'}) + R(70, 20, 60, 90 * s.a, {k: GEEL}) + G(s.b, mens({x: 190, y: 166, k: '#8f5a9e'}) + R(160, 20, 60, 45, {k: GEEL})) + G(.3 + .7 * s.b, rij(4, i => mens({x: 250 + 26 * i, y: 166, k: GR, m: .7}))) + T(290, 40, 'hoe geler, hoe', {m: 14}) + T(290, 60, 'meer macht', {m: 14})});

maak('jb-mode', {naam: 'Gewoonten overnemen', h: 190, scenes: [
  ['Iemand komt met iets nieuws in de klas.', {n: 1}], ['Een paar anderen doen het na.', {n: 3}], ['Na een tijd vindt bijna iedereen het gewoon.', {n: 6}]],
teken: s => grond(168) + rij(7, i => mens({x: 36 + 48 * i, y: 166, k: i < Math.round(s.n) ? BR : GR}))});

maak('jb-boom', {naam: 'Drie takken aan één stam', h: 200, scenes: [
  ['Eerst is er het jodendom.', {b: 0, c: 0}], ['Daaruit komt het christendom voort.', {b: 1, c: 0}], ['Later ontstaat de islam. Ook die vertelt over Abraham.', {b: 1, c: 1}]],
teken: s => L(180, 190, 180, 40, {d: 8, k: BR}) + T(180, 28, 'jodendom', {m: 16}) + G(s.b, L(180, 130, 80, 70, {d: 6, k: BR}) + T(80, 58, 'christendom', {m: 16})) + G(s.c, L(180, 150, 285, 90, {d: 6, k: BR}) + T(285, 78, 'islam', {m: 16}))});
