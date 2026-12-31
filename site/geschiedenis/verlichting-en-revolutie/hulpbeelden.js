/* Animaties onder de hulpknoppen van Verlichting en Franse Revolutie (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, wolk, pijl, rij, vink, kruis, maak, klem} = globalThis.SceneBeeld;
const BR = '#8a4826', BL = '#2f6db0', LB = '#e3b697', LL = '#a9c8ea', GEEL = '#ffd24d', GR = '#d5d0c6', GN = '#8fb56c', grond = (y = 160) => L(8, y, 352, y, {d: 3}), aan = (x, i) => klem(x - i);

maak('vr-spel', {naam: 'Eén leerling met drie rollen', h: 190, scenes: [
  ['Een leerling maakt de regels van het spel.', {a: 1, b: 0, c: 0, d: 0}], ['Hij speelt zelf ook mee.', {a: 1, b: 1, c: 0, d: 0}], ['En hij is ook nog scheidsrechter.', {a: 1, b: 1, c: 1, d: 0}], ['Nu kan niemand hem tegenhouden.', {a: 1, b: 1, c: 1, d: 1}]],
teken: s => grond() + mens({x: 110, y: 160, k: BR, m: 1.2, arm: [-150, 150]}) + rij(3, i => mens({x: 230 + 44 * i, y: 160, k: LL, m: .9})) + [['regels', 30, s.a], ['speler', 58, s.b], ['scheids', 86, s.c]].map(([t, y, v], i) => G(v, R(14, y - 18, 70, 24, {k: [LL, GEEL, LB][i]}) + T(49, y, t, {m: 14, halo: false}))).join('') + wolk(262, 34, 'Dat is niet eerlijk!', {px: 236, py: 82, v: s.d})});

maak('vr-rekening', {naam: 'Drie mensen en één rekening', h: 190, scenes: [
  ['Drie mensen zitten aan tafel.', {e: 0, r: 0}], ['Twee eten het meest.', {e: 1, r: 0}], ['De derde krijgt de hele rekening.', {e: 1, r: 1}]],
teken: s => rij(3, i => mens({x: 70 + 110 * i, y: 150, k: ['#7d4b94', BL, '#b0703c'][i]})) + R(20, 116, 320, 16, {k: LB}) + L(40, 132, 40, 180, {d: 4}) + L(320, 132, 320, 180, {d: 4}) + rij(3, i => { const n = i < 2 ? 4 : 1; return rij(n, k => C(48 + 110 * i + 15 * k, 108, 7, {k: GEEL, v: s.e})); }) + G(s.r, R(262 - 90 * (1 - s.r), 22, 62, 46) + T(293 - 90 * (1 - s.r), 40, 'alles', {m: 14}) + T(293 - 90 * (1 - s.r), 58, 'betalen', {m: 14})) + pijl(290, 70, 290, 84, {v: s.r, r: BR})});

maak('vr-brood', {naam: 'Tien munten zakgeld', h: 180, scenes: [
  ['Je hebt tien munten. Je lunch kost er vijf.', {n: 5}], ['De prijs gaat omhoog naar zeven.', {n: 7}], ['Nu kost de lunch negen munten. Er blijft er één over.', {n: 9}]],
teken: s => rij(10, i => C(44 + 30 * i, 60, 13, {k: GEEL}) + C(44 + 30 * i, 60, 13, {k: '#c98d4f', v: aan(s.n, i)})) + T(30 + 15 * s.n, 104, 'lunch', {m: 16, k: BR}) + L(32, 84, 28 + 30 * s.n, 84, {r: BR, d: 3}) + T(180, 150, `over: ${10 - Math.round(s.n)}`, {m: 20})});

maak('vr-lamp', {naam: 'Een lamp in een donkere kamer', h: 190, scenes: [
  ['In het donker vertelt iemand: daar zit een monster!', {l: 0, w: 1}], ['Je doet zelf het licht aan.', {l: 1, w: 0}], ['Het is een stoel met een jas. Nu weet je het zelf.', {l: 1, w: 0, v: 1}]],
teken: s => R(8, 8, 344, 166, {k: '#fdf3cf'}) + R(236, 110, 46, 10, {k: LB}) + L(240, 120, 240, 160, {d: 4}) + L(278, 120, 278, 160, {d: 4}) + L(280, 62, 280, 112, {d: 4}) + P('M262 66Q280 48 298 66L302 116H258Z', {k: BL}) + mens({x: 70, y: 162, k: BR}) + mens({x: 130, y: 162, k: GN, arm: [-12, 12 + 140 * s.l]}) + L(150, 8, 150, 28) + `<rect x="9" y="9" width="342" height="164" rx="4" fill="#16233b" opacity="${(.78 * (1 - s.l)).toFixed(2)}"/>` + C(150, 38, 10, {k: s.l > .5 ? GEEL : GR}) + wolk(96, 32, 'Een monster!', {px: 76, py: 82, v: s.w}) + (s.v > .5 ? vink(322, 40, 1, 1.4) : '')});

maak('vr-taart', {naam: 'Snijden en kiezen', h: 190, scenes: [
  ['Eén kind snijdt de taart en kiest ook. Het pakt het grootste stuk.', {a: 0}], ['Nieuwe regel: de één snijdt, de ander kiest.', {a: 1}], ['Nu snijdt het eerste kind vanzelf in gelijke stukken.', {a: 2}]],
teken: s => { const u = klem(s.a - 1), h = (300 - 120 * u) * Math.PI / 180, x = 180 + 48 * Math.sin(h), y = 100 - 48 * Math.cos(h); return grond(172) + mens({x: 66, y: 172, k: BR}) + mens({x: 294, y: 172, k: BL, v: .25 + .75 * klem(s.a)}) + C(180, 100, 48, {k: LB}) + `<path d="M180 100V52A48 48 0 ${h > Math.PI ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z" fill="${GEEL}" stroke="#16233b" stroke-width="2"/>` + T(66, 74, s.a < .5 ? 'snijdt + kiest' : 'snijdt', {m: 14}) + T(294, 74, 'kiest', {m: 14, v: klem(s.a)}); }});

maak('vr-doorgeven', {naam: 'Een kaars die licht doorgeeft', h: 180, scenes: [
  ['Eén kaars brandt. De rest is donker.', {n: 1}], ['Hij steekt twee andere kaarsen aan.', {n: 3}], ['Die geven het licht weer door. Zo verspreidt een idee zich.', {n: 9}]],
teken: s => rij(9, i => { const q = [4, 3, 5, 2, 6, 1, 7, 0, 8].indexOf(i), v = aan(s.n, q), x = 36 + 36 * i; return C(x, 66, 26, {k: '#fdf0b8', r: false, v: v * .9}) + R(x - 7, 84, 14, 64, {k: '#fff'}) + P(`M${x} 82Q${x - 9} 70 ${x} 54Q${x + 9} 70 ${x} 82Z`, {k: '#e8833a', v}); }) + grond(150)});

maak('vr-stem', {naam: 'Stemmen per klas of per leerling', h: 200, scenes: [
  ['Klas A en B zijn klein. Klas C is groot. C wil een schoolfeest.', {s: 0, h: 0}], ['Elke klas krijgt één stem. A en B zeggen nee: 2 tegen 1.', {s: 1, h: 0}], ['Tel nu alle leerlingen: 6 tegen, 12 voor. C wint.', {s: 0, h: 1}]],
teken: s => [[20, 3, 'A'], [100, 3, 'B'], [180, 12, 'C']].map(([x, n, t], i) => R(x, 40, i < 2 ? 68 : 160, 92, {k: '#f4efe6'}) + T(x + (i < 2 ? 34 : 80), 30, 'klas ' + t, {m: 15}) + rij(n, k => mens({x: x + 16 + (i < 2 ? 18 : 26) * (k % 6), y: 86 + 40 * Math.floor(k / 6), k: i < 2 ? BR : BL, m: .42}))).join('') + G(s.s, kruis(54, 156) + kruis(134, 156) + vink(260, 156) + T(180, 190, '2 tegen 1: geen feest', {m: 16})) + G(s.h, T(94, 162, '6 tegen', {m: 16}) + T(260, 162, '12 voor', {m: 16}) + T(180, 190, 'wel feest', {m: 16}))});

maak('vr-emmer', {naam: 'Een emmer die overloopt', h: 200, scenes: [
  ['De emmer wordt langzaam vol. Dat zijn de oorzaken.', {w: .55, d: 0, o: 0}], ['Hij is tot de rand gevuld. Er gebeurt nog niets.', {w: 1, d: 0, o: 0}], ['Eén druppel valt. Dat is de aanleiding.', {w: 1, d: 1, o: 0}], ['De emmer loopt over. Dat is het gevolg.', {w: 1, d: 1, o: 1}]],
teken: s => { const y = 166 - 94 * s.w, r = 40 + 20 * s.w; return grond(170) + P(`M${180 - r} ${y}H${180 + r}L220 168H140Z`, {k: '#7fb3dc', r: false}) + P('M118 70L140 168H220L242 70', {d: 4}) + (s.d > .02 && s.o < .1 ? P(`M180 ${20 + 40 * s.d}q-8 12 0 16q8 -4 0 -16Z`, {k: BL}) : '') + G(s.o, P('M120 70Q104 80 108 168M240 70Q256 80 252 168', {r: BL, d: 6}) + P('M70 170Q110 158 150 170ZM210 170Q250 158 290 170Z', {k: '#7fb3dc', r: BL})) + T(300, 60, 'aanleiding', {v: s.d, k: BR, m: 16}) + T(180, 192, 'oorzaken', {m: 16, k: BR}); }});

maak('vr-angst', {naam: 'Steeds meer sloten op de deur', h: 190, scenes: [
  ['Je bent bang voor een dief. Je doet de deur op slot.', {n: 1}], ['Dan vertrouw je de buren niet meer. Nog een slot.', {n: 2}], ['Ten slotte vertrouw je ook je vrienden niet. Je zit alleen.', {n: 3}]],
teken: s => grond(172) + R(140, 30, 80, 142, {k: LB}) + rij(3, i => G(aan(s.n, i), R(196, 52 + 38 * i, 30, 20, {k: GEEL}) + P(`M203 ${52 + 38 * i}v-7q8 -9 16 0v7`, {d: 3}))) + mens({x: 80, y: 172, k: BR}) + [[262, GR, 'dief?'], [298, LL, 'buur?'], [334, GN, 'vriend?']].map(([x, k, t], i) => mens({x, y: 172, k, m: .9, v: aan(s.n, i)}) + T(x, 92 - 18 * (i % 2), t, {m: 14, v: aan(s.n, i)})).join('')});

maak('vr-bord', {naam: 'Een bord bij het zwembad', h: 190, scenes: [
  ['Op het bord staat: iedereen welkom.', {a: 0, b: 0}], ['Bij de deur blijken er regels te zijn. Niet iedereen mag erin.', {a: 1, b: 0}], ['De mensen buiten wijzen naar het bord: jullie hebben het beloofd!', {a: 1, b: 1}]],
teken: s => grond(172) + R(210, 60, 136, 112, {k: '#dcebf0'}) + R(222, 74, 112, 28) + T(278, 94, 'iedereen welkom', {m: 14, halo: false}) + R(222, 112, 40, 60, {k: '#7d8a99'}) + mens({x: 300, y: 172, k: BL, m: .8, v: s.a}) + rij(4, i => mens({x: 30 + 38 * i, y: 172, k: [BR, GEEL, GN, LB][i], arm: [-12, 12 + 88 * s.b], m: .95})) + rij(3, i => kruis(34 + 50 * i, 72, s.a * (1 - s.b))) + wolk(92, 40, 'Beloofd is beloofd!', {px: 80, py: 86, v: s.b})});

maak('vr-rust', {naam: 'Een klas die stil wordt', h: 190, scenes: [
  ['De klas is wekenlang onrustig.', {o: 1, n: 0}], ['Eén sterke leerling zegt: ik regel het wel.', {o: 1, n: 1}], ['Het is stil. Maar nu mag niemand nog iets zeggen.', {o: 0, n: 1}]],
teken: s => grond(172) + rij(5, i => mens({x: 150 + 42 * i, y: 172, k: [LL, GN, LB, GEEL, GR][i], arm: [-12 - 120 * s.o, 12 + 120 * s.o], m: .9})) + mens({x: 56, y: 172, k: '#22406e', m: 1.2, v: s.n}) + P('M36 78Q44 62 56 62T76 78Q56 72 36 78Z', {k: '#2b2f3a', v: s.n}) + rij(5, i => T(150 + 42 * i, 76 - 10 * (i % 2), '!', {m: 22, k: BR, v: s.o})) + wolk(110, 28, 'Ik regel het wel.', {px: 66, py: 66, v: s.n * s.o}) + T(236, 66, 'stil …', {m: 18, v: 1 - s.o})});

maak('vr-boom', {naam: 'Wortels en takken', h: 210, scenes: [
  ['Onder de grond groeien wortels: de ideeën van toen.', {w: 1, t: 0}], ['Daaruit groeit een stam.', {w: 1, t: .5}], ['De takken zijn van nu: grondwet, rechter en vrije kranten.', {w: 1, t: 1}]],
teken: s => R(8, 140, 344, 62, {k: '#e6d3b5', r: false}) + grond(140) + P('M180 140Q150 160 96 164M180 140Q184 166 180 186M180 140Q212 160 264 164', {r: '#8a5b33', d: 6}) + T(86, 190, 'vrijheid', {m: 15}) + T(276, 190, 'gelijkheid', {m: 15}) + L(180, 140, 180, 140 - 76 * klem(2 * s.t), {r: '#8a5b33', d: 13}) + G(klem(2 * s.t - 1), P('M180 78L96 52M180 70V34M180 78L264 52', {r: '#8a5b33', d: 7}) + [[80, 46, 'grondwet'], [180, 26, 'rechter'], [280, 46, 'vrije krant']].map(([x, y, t]) => R(x - 46, y - 16, 92, 30, {k: '#cfe3bd', rx: 14}) + T(x, y + 5, t, {m: 15, halo: false})).join(''))});
