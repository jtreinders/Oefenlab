/* Animaties onder de hulpknoppen van Mayonaise, room en schuim (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, wolk, pijl, rij, maak, INKT, BLAUW, ORANJE, GRIJS} = globalThis.SceneBeeld;
const OLIE = '#f3c64b', nat = i => (Math.sin(i * 127.1 + 11.7) * 43758.5453 % 1 + 1) % 1;

maak('em-plein', {naam: 'Een groep die elkaars handen vasthoudt duwt de rest weg', h: 180, scenes: [
  ['Blauw is water, geel is olie. Ze staan door elkaar.', {u: 0}],
  ['De blauwe groep pakt elkaars handen.', {u: .5}],
  ['Geel hoort er niet bij en komt vanzelf bij elkaar te staan.', {u: 1}]],
teken: s => { const b = [40, 130, 175, 265], g = [85, 220, 310], bx = [50, 92, 134, 176], gx = [246, 282, 318]; const p = Math.max(0, s.u * 2 - 1); return L(10, 150, 350, 150, {d: 3}) + b.map((x, i) => mens({x: x + (bx[i] - x) * s.u, y: 150, k: BLAUW, arm: [-12 - 48 * p, 12 + 48 * p]})).join('') + g.map((x, i) => mens({x: x + (gx[i] - x) * s.u, y: 150, k: '#e0a81c'})).join('') + T(113, 172, 'water', {v: p}) + T(282, 172, 'olie', {v: p}); }});

maak('em-glas', {naam: 'Licht door een ruit en op glasscherven', h: 180, scenes: [
  ['Licht gaat recht door een schone ruit. Je kijkt erdoorheen.', {k: 0}],
  ['Sla het glas in stukjes.', {k: .6}],
  ['Elk stukje kaatst het licht een andere kant op. Het hoopje lijkt wit.', {k: 1}]],
teken: s => (s.k < .5 ? R(166, 20, 26, 140, {k: '#d9ebfb'}) + rij(4, i => pijl(30, 46 + 28 * i, 330, 46 + 28 * i, {r: '#e0a81c'})) : rij(22, i => { const x = 180 + (nat(i) - .5) * 130, y = 154 - (65 - Math.abs(x - 180)) * nat(i + 40) * 1.1; return P(`M${x.toFixed(1)} ${(y - 9).toFixed(1)}l9 14l-17 2z`, {k: '#f5fafe', d: 1.3}); }) + rij(3, i => pijl(24, 76 + 26 * i, 118, 98 + 16 * i, {r: '#e0a81c'})) + rij(5, i => { const h = -.35 - i * .56; return pijl(180 + 70 * Math.cos(h), 100 + 45 * Math.sin(h), 180 + 122 * Math.cos(h), 100 + 88 * Math.sin(h), {r: '#e0a81c', v: s.k > .9 ? 1 : 0}); })) + L(20, 162, 340, 162, {d: 3})});

maak('em-tolk', {naam: 'Een tolk tussen twee mensen', h: 190, scenes: [
  ['Deze twee verstaan elkaar niet.', {t: 0, a: 1}],
  ['Een tolk gaat ertussen staan. Die spreekt beide talen.', {t: 1, a: 0}],
  ['Een emulgator past zo aan één kant bij water en aan de andere kant bij olie.', {t: 1, a: 0, n: 1}]],
teken: s => L(10, 160, 350, 160, {d: 3}) + mens({x: 80, y: 160, k: BLAUW, arm: [-10, 12 + 50 * s.t]}) + mens({x: 280, y: 160, k: '#e0a81c', arm: [-12 - 50 * s.t, 10]}) + (s.t > .03 ? mens({x: 180, y: 160 , k: '#d9472b', arm: [-64, 64], v: s.t}) : '') + wolk(100, 42, '???', {px: 84, py: 76, v: s.a}) + wolk(260, 42, '!!!', {px: 276, py: 76, v: s.a}) + T(80, 182, 'water') + T(280, 182, 'olie') + T(180, 60, 'emulgator', {v: s.n || 0})});

maak('em-ballenbak', {naam: 'Een ballenbak die steeds voller wordt', h: 190, scenes: [
  ['In een bak met weinig ballen loop je makkelijk.', {n: 7, x: 90}],
  ['Met meer ballen gaat het langzamer.', {n: 20, x: 190}],
  ['Een volle bak zit vast. Je kunt geen kant op.', {n: 44, x: 200}]],
teken: s => mens({x: s.x, y: 164, k: BLAUW, arm: [-40, 40], been: [-14, 14]}) + rij(44, i => i >= Math.round(s.n) ? '' : C(38 + 28.5 * (i % 11) + (Math.floor(i / 11) % 2 ? 0 : 0), 151 - 25 * Math.floor(i / 11), 13.5, {k: OLIE, d: 1.5, v: .93})) + P('M22 50V166H338V50', {d: 4})});

maak('em-inpakken', {naam: 'Doosjes inpakken: rustig of alles tegelijk', h: 190, scenes: [
  ['De doosjes komen één voor één. Elk doosje krijgt papier.', {a: 1, b: 0, c: 0}],
  ['Komen ze allemaal tegelijk, dan blijven er veel kaal.', {a: 0, b: 1, c: 0}],
  ['Kale oliedruppels vloeien samen. De saus schift.', {a: 0, b: 0, c: 1}]],
teken: s => mens({x: 60, y: 160, k: '#d9472b', arm: [50, 80]}) + L(10, 161, 350, 161, {d: 3}) + G(s.a, rij(4, i => R(110 + 60 * i, 124, 36, 36, {k: '#f2a3a0'}) + L(128 + 60 * i, 124, 128 + 60 * i, 160, {r: '#d9472b', d: 3}) + L(110 + 60 * i, 142, 146 + 60 * i, 142, {r: '#d9472b', d: 3}))) + G(s.b, rij(12, i => R(108 + 44 * (i % 5) + 16 * (Math.floor(i / 5) % 2), 124 - 38 * Math.floor(i / 5), 36, 36, {k: i % 4 ? '#e9dcc0' : '#f2a3a0'}))) + G(s.c, C(180, 118, 40, {k: OLIE}) + C(270, 128, 32, {k: OLIE}))});

maak('em-eilanden', {naam: 'Eilanden in zee en meren op het land', h: 190, scenes: [
  ['Eilanden in zee: het water is overal om het land heen.', {a: 1, b: .15}],
  ['Meren op het land: nu is het land overal om het water heen.', {a: .15, b: 1}],
  ['Links lijkt op melk, vet in water. Rechts lijkt op boter, water in vet.', {a: 1, b: 1, n: 1}]],
teken: s => [[14, '#9cc8ee', OLIE, s.a, 'melk'], [188, OLIE, '#9cc8ee', s.b, 'boter']].map(([x, u, k, v, n]) => G(v, R(x, 14, 158, 140, {k: u, rx: 8}) + [[34, 38, 17], [88, 32, 12], [126, 58, 18], [56, 82, 21], [112, 108, 16], [26, 116, 13], [78, 122, 9]].map(([a, b, r]) => C(x + a, 14 + b, r, {k, d: 1.6})).join('')) + T(x + 79, 178, n, {v: s.n || 0})).join('')});

maak('em-muur', {naam: 'Een muurtje om een ruimte metselen', h: 190, scenes: [
  ['Losse stenen houden niets vast.', {n: 0, k: 0}],
  ['Zet ze om een ruimte heen.', {n: 1, k: 0}],
  ['Plak ze aan elkaar. Nu blijft de ruimte open, net als een luchtbel in slagroom.', {n: 1, k: 1}]],
teken: s => rij(14, i => { const h = i * Math.PI / 7, x0 = 26 + 306 * nat(i), y0 = 130 + 38 * nat(i + 9), x = x0 + (180 + 66 * Math.cos(h) - x0) * s.n, y = y0 + (94 + 66 * Math.sin(h) - y0) * s.n; return C(x, y, 15.5, {k: '#f7dd8c', r: s.k > .5 ? '#a9852f' : INKT, d: 2 + 2 * s.k}); }) + T(180, 99, 'lucht', {v: s.n, m: 17})});

maak('em-sneeuw', {naam: 'Drie soorten sneeuw', h: 190, scenes: [
  ['Droge poedersneeuw plakt niet. Hij valt uit elkaar.', {a: 1, b: 0, c: 0}],
  ['Sneeuw die een beetje smelt plakt goed. Je maakt er een bal van.', {a: 0, b: 1, c: 0}],
  ['Water plakt niet meer. Te warm vet doet dat ook niet.', {a: 0, b: 0, c: 1}]],
teken: s => L(20, 160, 340, 160, {d: 3}) + G(s.a, rij(26, i => C(180 + (nat(i) - .5) * 220, 152 - 66 * nat(i + 30) * nat(i + 5), 5, {k: '#fff', d: 1.2}))) + G(s.b, C(180, 116, 43, {k: '#fff'}) + rij(9, i => C(180 + (nat(i) - .5) * 52, 116 + (nat(i + 20) - .5) * 52, 4, {k: '#dbe9f6', r: false}))) + G(s.c, P('M60 159Q100 138 180 140T300 159Z', {k: '#9cc8ee', r: BLAUW})) + T(180, 34, 'te koud', {v: s.a, m: 17}) + T(180, 34, 'precies goed', {v: s.b, m: 17, k: '#17703f'}) + T(180, 34, 'te warm', {v: s.c, m: 17})});

maak('em-etiket', {naam: 'Een etiket lezen', h: 200, scenes: [
  ['Op het etiket staan water en olie. Die mengen niet vanzelf.', {y: 62, k: 0}],
  ['Zoek de stof die ze bij elkaar houdt.', {y: 130, k: .5}],
  ['Gevonden: lecithine is de emulgator.', {y: 130, k: 1}]],
teken: s => R(90, 14, 180, 172, {k: '#fffdf6', rx: 8}) + T(180, 40, 'ingrediënten') + ['water', 'zonnebloemolie', 'azijn', 'lecithine (E322)', 'zout'].map((t, i) => T(180, 68 + 26 * i, t, {k: i === 3 && s.k > .8 ? '#b3261e' : INKT})).join('') + R(100, s.y + 1 - (s.y < 100 ? 12 : 0), 160, s.y < 100 ? 54 : 24, {k: 'none', r: '#d9472b', d: 3})});
