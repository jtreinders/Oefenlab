/* Animaties onder de hulpknoppen van Bruin bakken (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, pijl, mens, rij, vink, kruis, maak, INKT, BLAUW, ORANJE, HUID, GRIJS} = globalThis.SceneBeeld;
const druppel = (x, y, m = 1, v = 1) => P(`M${x} ${y - 10 * m}q${8 * m} ${11 * m} 0 ${16 * m}q${-8 * m} ${-5 * m} 0 ${-16 * m}z`, {k: '#6aa5e0', r: BLAUW, d: 1.5, v});
const damp = (x, y, v) => P(`M${x} ${y}q-6 -7 0 -14t0 -14`, {r: '#8b95a5', d: 3, v});

maak('bb-dans', {naam: 'Twee groepen dansers vormen paren', h: 180, scenes: [
  ['Links staan de suikers. Rechts staan de aminozuren.', {u: 0, v: 0}],
  ['Elke suiker pakt een aminozuur. Zo beginnen de reacties.', {u: 1, v: 0}],
  ['Uit elk paar ontstaan nieuwe stoffen: geur, smaak en kleur.', {u: 1, v: 1}]],
teken: s => rij(3, i => { const m = 70 + 110 * i, a = 40 + 42 * i, b = 236 + 42 * i, xa = a + (m - 19 - a) * s.u, xb = b + (m + 19 - b) * s.u; return mens({x: xa, y: 150, k: '#e58a2f', arm: [-10, 12 + 78 * s.u]}) + mens({x: xb, y: 150, k: BLAUW, arm: [-12 - 78 * s.u, 10]}) + C(m, 44, 8, {k: '#f2b632', v: s.v}) + C(m + 20, 30, 6, {k: '#f2b632', v: s.v}) + C(m - 20, 34, 10, {k: '#8a4b1c', v: s.v}); }) + L(10, 151, 350, 151, {d: 3}) + T(82, 172, 'suiker', {v: 1 - s.u}) + T(278, 172, 'aminozuur', {v: 1 - s.u})});

maak('bb-geur', {naam: 'Geur verspreidt zich vanuit een pan', h: 180, scenes: [
  ['In de pan zitten kleine en grote stoffen.', {u: 0}],
  ['De kleine stoffen verdampen en vliegen weg.', {u: .55}],
  ['Ze komen in je neus. De grote bruine stoffen blijven in de pan.', {u: 1}]],
teken: s => P('M20 110H140V140Q140 150 130 150H30Q20 150 20 140Z', {k: GRIJS}) + rij(4, i => C(38 + 27 * i, 134, 10, {k: '#8a4b1c'})) + rij(7, i => { const x0 = 34 + 15 * i, y0 = 116; return C(x0 + (298 - x0) * s.u * (.75 + .035 * i), y0 - Math.sin(Math.PI * Math.min(1, s.u)) * (30 + 9 * (i % 4)) - 38 * s.u + 5 * (i % 3), 5, {k: '#f2b632', d: 1.4}); }) + P('M330 40q-24 2 -26 26l-12 18q-2 6 8 6q-2 22 22 20l4 34', {k: HUID})});

maak('bb-handdoek', {naam: 'Een natte en een droge handdoek in de zon', h: 190, scenes: [
  ['Twee handdoeken hangen in de zon. De linker is nat, de rechter droog.', {nat: 1, a: .25, b: .25}],
  ['De droge wordt snel heet. De natte blijft koel, want het water verdampt.', {nat: .5, a: .3, b: .85}],
  ['Pas als de linker droog is, wordt hij ook heet.', {nat: 0, a: .85, b: .85}]],
teken: s => C(180, 30, 17, {k: '#ffd24d'}) + rij(8, i => L(180 + 23 * Math.cos(i * .785), 30 + 23 * Math.sin(i * .785), 180 + 30 * Math.cos(i * .785), 30 + 30 * Math.sin(i * .785), {r: '#d99a1c'})) + L(14, 62, 346, 62, {d: 3}) + [[36, s.a, s.nat], [220, s.b, 0]].map(([x, h, n]) => R(x, 62, 74, 92, {k: n > .1 ? '#a9c8ea' : '#f3dcc0', rx: 2}) + rij(4, i => druppel(x + 14 + 16 * i, 100 + 18 * (i % 2), .8, n)) + rij(3, i => damp(x + 16 + 22 * i, 56, n)) + R(x + 88, 66, 13, 84, {rx: 6}) + R(x + 91, 146 - 74 * h, 7, 74 * h, {k: '#d9472b', r: false})).join('') + T(73, 176, 'nat', {v: Math.max(0, 2 * s.nat - 1)}) + T(73, 176, 'droog', {v: Math.max(0, 1 - 2 * s.nat)}) + T(257, 176, 'droog')});

maak('bb-deppen', {naam: 'Vlees droogdeppen met keukenpapier', h: 180, scenes: [
  ['Op het vlees liggen druppels water.', {d: 1, y: 14, k: 0}],
  ['Keukenpapier zuigt de druppels in een paar tellen op.', {d: .1, y: 66, k: .4}],
  ['Het vlees is droog. In de pan wordt het nu snel bruin.', {d: 0, y: -40, k: 1}]],
teken: s => P('M80 100Q90 84 130 86T250 84Q290 88 284 118T230 142T110 140T80 100Z', {k: s.k > .8 ? '#9a5a2c' : '#d58b80'}) + rij(8, i => druppel(108 + 21 * i, 104 + 14 * (i % 2), .9, s.d)) + (s.y > -30 ? R(90, s.y, 180, 26, {k: '#fff', rx: 3}) + rij(6, i => C(112 + 28 * i, s.y + 13, 5, {k: '#6aa5e0', r: false, v: s.k})) : '') + rij(3, i => damp(140 + 40 * i, 80, s.k > .8 ? (s.k - .8) * 5 : 0))});

maak('bb-mandje', {naam: 'Water loopt door een mandje heen', h: 190, scenes: [
  ['Giet water in een plastic zak. Het blijft erin.', {z: 1, m: 0, w: .2}],
  ['Giet water in een mandje. Het loopt er meteen uit.', {z: 0, m: 1, w: .6}],
  ['Een korst lijkt op het mandje. Vocht gaat er gewoon doorheen.', {z: 0, m: 1, w: 1}]],
teken: s => P('M120 50Q104 150 130 158H230Q256 150 240 50Z', {k: '#eaf2fb', v: s.z}) + P('M112 100Q112 152 130 157H230Q248 152 247 100Z', {k: '#9cc2ea', r: BLAUW, v: s.z}) + P('M104 70H256L236 142H124Z', {k: '#e6c48f', v: s.m}) + rij(5, i => L(128 + 26 * i, 72, 136 + 22 * i, 140, {r: '#8a5a1c', v: s.m})) + rij(3, i => L(110 + 5 * i, 88 + 18 * i, 250 - 5 * i, 88 + 18 * i, {r: '#8a5a1c', v: s.m})) + rij(5, i => druppel(136 + 22 * i, 158 + 10 * (i % 2) + 6 * s.w, .9, s.m)) + rij(3, i => druppel(160 + 20 * i, 30 + 8 * (i % 2), 1))});

maak('bb-klontje', {naam: 'Een suikerklontje smelt en wordt bruin', h: 180, scenes: [
  ['Een suikerklontje in een hete pan is eerst wit en hard.', {p: 0, a: 1, b: 0, c: 0}],
  ['Dan smelt het tot stroop en kleurt het goud.', {p: 1, a: 0, b: 1, c: 0}],
  ['Bak je door, dan wordt het bruin en daarna zwart en bitter.', {p: 1, a: 0, b: 0, c: 1}]],
teken: s => P('M50 116H290V142Q290 150 280 150H60Q50 150 50 142Z', {k: GRIJS}) + L(290, 124, 346, 112, {d: 8}) + R(150, 76, 40, 40, {k: '#fff', rx: 3, v: s.a}) + P(`M${150 - 70 * s.p} 116Q170 ${100 - 6 * s.p} ${190 + 70 * s.p} 116Z`, {k: '#e8ac3c', v: s.b}) + P(`M${150 - 70 * s.p} 116Q170 ${100 - 6 * s.p} ${190 + 70 * s.p} 116Z`, {k: '#3a1f10', v: s.c}) + rij(4, i => damp(110 + 40 * i, 92, s.c)) + rij(5, i => P(`M${90 + 40 * i} 176q-9 -9 0 -20q9 11 0 20z`, {k: '#f08a3c', r: ORANJE, d: 1.4}))});

maak('bb-want', {naam: 'Een want uittrekken om iets te kunnen pakken', h: 180, scenes: [
  ['In zuur zit er een H⁺ op het aminozuur, als een want om een hand.', {w: 0, s: 0}],
  ['Een base trekt de H⁺ eraf. De hand is nu vrij.', {w: 1, s: .2}],
  ['Nu kan het aminozuur de suiker vastpakken.', {w: 1, s: 1}]],
teken: s => R(20, 70, 96, 40, {k: '#7fb2ea', rx: 10}) + T(68, 95, 'aminozuur', {m: 14}) + P('M116 80H146q16 -14 20 -4q2 6 -8 10q18 0 14 10q-4 10 -26 6H116', {k: HUID}) + P('M124 68H150q32 -10 36 20q-2 28 -36 20H124Z', {k: '#d9472b', v: Math.max(0, 1 - 1.2 * s.w)}) + T(152, 95, 'H⁺', {k: '#fff', halo: false, v: Math.max(0, 1 - 1.4 * s.w)}) + C(152 + 40 * s.w, 90 - 56 * s.w, 16, {k: '#d9472b', v: Math.min(1, 2 * s.w)}) + T(152 + 40 * s.w, 95 - 56 * s.w, 'H⁺', {k: '#fff', halo: false, v: Math.min(1, 2 * s.w)}) + P(`M${rij(6, i => `${i ? 'L' : ''}${(300 - 104 * s.s + 30 * Math.cos(i * Math.PI / 3)).toFixed(1)} ${(92 + 30 * Math.sin(i * Math.PI / 3)).toFixed(1)}`)}Z`, {k: '#fff'}) + T(300 - 104 * s.s, 97, 'suiker', {m: 14})});

maak('bb-licht', {naam: 'Friet wordt bruiner en de meter loopt op', h: 190, scenes: [
  ['De friet is goudgeel. Dit is het moment om te stoppen.', {b: 0, m: .2}],
  ['Bak je door, dan wordt de friet bruin. Er komt acrylamide bij.', {b: 1, m: .6}],
  ['Donkere friet heeft het meeste acrylamide. Je haalt het er niet meer uit.', {b: 2, m: .95}]],
teken: s => rij(6, i => P(`M${50 + 26 * i} 60L${62 + 26 * i} 60L${66 + 21 * i} 140L${56 + 21 * i} 140Z`, {k: s.b < .5 ? '#f0c05a' : s.b < 1.5 ? '#a9642a' : '#4a2812'})) + P('M40 104H212L194 170H58Z', {k: '#d9472b'}) + R(280, 30, 34, 140, {rx: 8}) + R(283, 167 - 134 * s.m, 28, 134 * s.m, {k: s.m < .4 ? '#e7b94b' : s.m < .8 ? '#d9772b' : '#b3261e', r: false}) + T(297, 186, 'acrylamide', {m: 14}) + vink(232, 60, s.b < .4 ? 1 - 2 * s.b : 0) + kruis(232, 60, s.b > 1.5 ? (s.b - 1.5) * 2 : 0)});
