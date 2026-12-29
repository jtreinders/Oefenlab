/* Animaties onder de hulpknoppen van Rijzen (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, pijl, mens, rij, maak, INKT, BLAUW, ORANJE, HUID, GRIJS} = globalThis.SceneBeeld;
const GAS = '#3b4658', gas = (x, y, v = 1, m = 1) => G(v, C(-9, 0, 6, {k: '#d9472b', d: 1.5}) + C(9, 0, 6, {k: '#d9472b', d: 1.5}) + C(0, 0, 7, {k: GAS, d: 1.5}), `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${m})`);
const ballon = (x, y, r, k = '#e48fb4') => P(`M${x - 5} ${y}Q${x - r * 1.05} ${y - r * .8} ${x - r} ${y - r * 1.4}A${r} ${r * 1.05} 0 1 1 ${x + r} ${y - r * 1.4}Q${x + r * 1.05} ${y - r * .8} ${x + 5} ${y}Z`, {k}) + P(`M${x - 5} ${y}h10l-3 8h-4z`, {k});

maak('rz-rietje', {naam: 'Blazen in water en in sop', h: 190, scenes: [
  ['Blaas in gewoon water. De bellen knappen meteen.', {b: 1, s: 0}],
  ['Doe er afwasmiddel bij en blaas weer.', {b: 1, s: .35}],
  ['Nu blijven de bellen staan. Er is iets dat het gas vasthoudt.', {b: 1, s: 1}]],
teken: s => P('M110 100V166Q110 174 118 174H232Q240 174 240 166V100', {k: '#d9ebfb'}) + rij(15, i => C(122 + (i % 5) * 26 + (i % 2) * 5, 94 - Math.floor(i / 5) * 19 * Math.min(1, s.s * 1.4), 13, {k: '#fff', v: Math.min(1, Math.max(0, s.s * 3 - Math.floor(i / 5) * .8))})) + rij(4, i => C(170 + 10 * (i % 2), 160 - 18 * i, 6, {k: '#fff', d: 1.5})) + P('M176 164L214 20', {r: '#d9472b', d: 7}) + P('M110 60V166Q110 174 118 174H232Q240 174 240 166V60', {})});

maak('rz-fabriek', {naam: 'Een gistcel als fabriekje', h: 180, scenes: [
  ['Links komt suiker de fabriek binnen.', {a: 0, b: 0}],
  ['Binnen maakt de gistcel er andere stoffen van.', {a: 1, b: 0}],
  ['Rechts komen gas en alcohol naar buiten.', {a: 1, b: 1}]],
teken: s => [0, 1].map(k => { const x = 40 + 100 * s.a + 10 * k, y = 76 + 44 * k; return P(`M${rij(6, i => `${i ? 'L' : ''}${(x + 14 * Math.cos(i * Math.PI / 3)).toFixed(1)} ${(y + 14 * Math.sin(i * Math.PI / 3)).toFixed(1)}`)}Z`, {k: '#fff', v: 1 - Math.max(0, s.a - .6) * 2.5}); }).join('') + P('M120 60V148H240V60L210 40V60L180 40V60L150 40V60Z', {k: '#f0d79a'}) + T(180, 112, 'gistcel') + gas(240 + 70 * s.b, 70, s.b) + gas(230 + 60 * s.b, 96, s.b) + rij(2, i => R(228 + 60 * s.b, 114 + 20 * i, 34, 14, {k: '#7fc29b', rx: 7, v: s.b})) + T(46, 160, 'suiker') + T(306, 48, 'gas', {v: s.b}) + T(306, 166, 'alcohol', {v: s.b})});

maak('rz-sporter', {naam: 'Een sporter bij drie temperaturen', h: 190, scenes: [
  ['In de kou beweegt de sporter langzaam.', {x: 70, T: .15, a: 10, l: 0}],
  ['Bij een prettige temperatuur gaat het snel.', {x: 180, T: .55, a: 50, l: 0}],
  ['In grote hitte valt hij om. Zo gaat het ook met gist.', {x: 270, T: .95, a: 10, l: 1}]],
teken: s => L(10, 160, 300, 160, {d: 3}) + (s.l < .5 ? mens({x: s.x, y: 160, arm: [-s.a, s.a], been: [-s.a * .7, s.a * .7], k: s.T < .35 ? BLAUW : '#17703f'}) : G(1, mens({x: 0, y: 0, arm: [-10, 20], been: [-6, 6], k: ORANJE}), `translate(${(s.x + 14).toFixed(1)} 152) rotate(-84)`)) + R(322, 30, 20, 130, {rx: 10}) + R(325, 157 - 122 * s.T, 14, 122 * s.T, {k: '#d9472b', r: false, rx: 7}) + rij(4, i => T(50 + 34 * i, 40 + 14 * (i % 2), '*', {m: 28, k: '#6aa5e0', v: s.T < .4 ? 1 - s.T * 2.5 : 0}))});

maak('rz-net', {naam: 'Losse touwtjes worden een net', h: 180, scenes: [
  ['Losse touwtjes houden een bal niet tegen. Hij valt erdoor.', {n: 0, y: 150}],
  ['Knoop de touwtjes aan elkaar.', {n: 1, y: 24}],
  ['Het net houdt de bal vast. Gluten houdt zo een gasbel vast.', {n: 1, y: 84}]],
teken: s => rij(7, i => { const z = 26 * Math.sin(Math.PI * (i + .5) / 7) * s.n; return L(60 + 40 * i + 8 * (1 - s.n), 84 + z + 20 * (1 - s.n) * (i % 2), 82 + 40 * i + 10 * s.n, 104 + z - 18 * (1 - s.n) * ((i + 1) % 2), {r: '#8a5a1c', d: 4}) + L(60 + 40 * i + 6 * (1 - s.n), 104 + z + 14 * (1 - s.n) * (i % 3), 84 + 40 * i + 12 * s.n, 84 + z + 12 * (1 - s.n) * (i % 2), {r: '#8a5a1c', d: 4}); }) + C(200, s.y, 19, {k: '#fff'}) + T(200, s.y + 5, 'gas', {m: 14}) + L(44, 40, 44, 160, {d: 5}) + L(350, 40, 350, 160, {d: 5})});

maak('rz-ballon', {naam: 'Een ballon te ver opblazen', h: 200, scenes: [
  ['Een ballon met een beetje lucht is klein en stevig.', {r: 20, k: 0}],
  ['Met meer lucht wordt hij groot. Het rubber wordt dunner.', {r: 54, k: 0}],
  ['Blaas je nog verder, dan knapt hij. Het gas is weg.', {r: 58, k: 1}]],
teken: s => s.k < .5 ? ballon(180, 176, s.r) : rij(9, i => P(`M${180 + 34 * Math.cos(i * .7)} ${100 + 34 * Math.sin(i * .7)}l${(24 * Math.cos(i * .7)).toFixed(1)} ${(24 * Math.sin(i * .7)).toFixed(1)}`, {r: '#e48fb4', d: 9})) + T(180, 106, 'knap!', {m: 18})});

maak('rz-deur', {naam: 'Water opent de deur tussen zuur en base', h: 190, scenes: [
  ['In droog bakpoeder zitten zuur en base naast elkaar, maar ze kunnen niet reageren.', {o: 0, x: 0, g: 0}],
  ['Water zet de deur open.', {o: 1, x: .4, g: 0}],
  ['Ze komen bij elkaar en er ontstaat gas.', {o: 1, x: 1, g: 1}]],
teken: s => L(10, 160, 350, 160, {d: 3}) + mens({x: 80 + 72 * s.x, y: 160, k: '#d9472b', arm: [-10, 20 + 60 * s.x]}) + mens({x: 280 - 72 * s.x, y: 160, k: BLAUW, arm: [-20 - 60 * s.x, 10]}) + T(80 + 72 * s.x, 180, 'zuur') + T(280 - 72 * s.x, 180, 'base') + R(174, 60 - 60 * s.o, 12, 100, {k: '#c9a26a', v: 1 - s.o}) + rij(5, i => P(`M${140 + 20 * i} 14q8 11 0 16q-8 -5 0 -16z`, {k: '#6aa5e0', r: BLAUW, d: 1.5, v: s.o * (1 - s.g)})) + gas(160, 50 - 6 * s.g, s.g) + gas(206, 62 - 20 * s.g, s.g) + gas(182, 34 - 10 * s.g, s.g)});

maak('rz-warm', {naam: 'Een ballon in koud en in warm water', h: 190, scenes: [
  ['Een half opgeblazen ballon ligt in koud water.', {r: 24, T: 0}],
  ['Maak het water warm. De ballon zet uit.', {r: 32, T: .6}],
  ['Er is geen lucht bij gekomen. Warm gas neemt meer ruimte in.', {r: 38, T: 1}]],
teken: s => P('M90 70V156Q90 168 102 168H258Q270 168 270 156V70', {k: s.T < .5 ? '#d3e6fa' : '#fbdcc8'}) + ballon(180, 158, s.r) + P('M90 40V156Q90 168 102 168H258Q270 168 270 156V40', {}) + rij(4, i => P(`M${115 + 42 * i} 36q-6 -7 0 -13t0 -13`, {r: '#8b95a5', d: 3, v: s.T})) + T(316, 116, s.T < .5 ? 'koud' : 'warm', {k: s.T < .5 ? BLAUW : ORANJE, m: 17})});

maak('rz-popcorn', {naam: 'Een maiskorrel poft door waterdamp', h: 180, scenes: [
  ['In een maiskorrel zit een druppel water.', {w: 1, p: 0, d: 0}],
  ['In de hete pan wordt het water damp. De druk wordt groter.', {w: .4, p: 0, d: 1}],
  ['De damp blaast de korrel op: popcorn.', {w: 0, p: 1, d: 0}]],
teken: s => P('M50 136H290V150Q290 158 280 158H60Q50 158 50 150Z', {k: GRIJS}) + L(290, 142, 346, 130, {d: 8}) + (s.p < .5 ? P('M170 62Q206 86 196 118Q170 136 144 118Q134 86 170 62Z', {k: '#f2b632'}) + P('M170 86q14 18 0 27q-14 -9 0 -27z', {k: '#6aa5e0', r: BLAUW, v: s.w}) + rij(4, i => pijl(170 + 9 * Math.cos(i * 1.57 + .8), 98 + 9 * Math.sin(i * 1.57 + .8), 170 + 25 * Math.cos(i * 1.57 + .8), 98 + 25 * Math.sin(i * 1.57 + .8), {v: s.d, r: '#c2410c'})) : rij(6, i => C(170 + 25 * Math.cos(i * 1.05), 84 + 22 * Math.sin(i * 1.05), 21, {k: '#fffbe9'})) + C(170, 84, 22, {k: '#fffbe9', r: false}) + C(170, 112, 7, {k: '#d99a1c'})) + rij(5, i => P(`M${90 + 40 * i} 178q-8 -7 0 -16q8 9 0 16z`, {k: '#f08a3c', r: ORANJE, d: 1.4}))});
