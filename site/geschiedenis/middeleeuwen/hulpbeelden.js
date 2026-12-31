/* Animaties onder de hulpknoppen van Middeleeuwen (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, wolk, kaartje, pijl, rij, vink, kruis, maak, klem} = globalThis.SceneBeeld;
const BR = '#8a4826', BL = '#2f6db0', LB = '#e3b697', LL = '#a9c8ea', GEEL = '#ffd24d', GR = '#d5d0c6', GN = '#8fb56c', grond = (y = 160) => L(8, y, 352, y, {d: 3}), aan = (x, i) => klem(x - i);

maak('me-kamer', {naam: 'Een kamer huren met werk', h: 190, scenes: [
  ['Je mag gratis in een huis wonen, met een stuk tuin.', {a: 0, b: 0}], ['Je betaalt niet met geld, maar met werk. Drie dagen per week werk je voor de eigenaar.', {a: 1, b: 0}], ['Ophouden mag niet en verhuizen ook niet. Zo leefde een horige.', {a: 1, b: 1}]],
teken: s => grond() + P('M30 160V104L70 72L110 104V160Z', {k: LB}) + R(60, 126, 20, 34, {k: '#fff'}) + R(120, 146, 56, 14, {k: GN}) + mens({x: 146 + 110 * s.a, y: 160, k: BL, arm: [-12, 12 + 60 * s.a]}) + G(s.a, R(284, 146, 66, 14, {k: GEEL}) + T(306, 60, ['ma', 'di', 'wo'].join(' · '), {m: 16}) + T(306, 82, 'voor de heer', {m: 14})) + G(s.b, R(196, 20, 8, 140, {k: BR}) + wolk(80, 30, 'Niet weggaan!', {px: 60, py: 74}))});

maak('me-pizza', {naam: 'Een pizza die je moet delen', h: 200, scenes: [
  ['Je hebt een pizza van acht punten. Lekker!', {n: 0}], ['Drie punten moet je bewaren, anders is er morgen niets.', {n: 3}], ['Eén punt is voor de kerk en één voor de heer.', {n: 5}], ['Er blijven drie punten over. Daar moet je hele gezin van eten.', {n: 5, t: 1}]],
teken: s => rij(8, i => { const a = i * Math.PI / 4, b = a + Math.PI / 4, weg = aan(s.n, i), d = 26 * weg, m = (a + b) / 2, x = 180 + d * Math.sin(m), y = 100 - d * Math.cos(m); return P(`M${x} ${y}L${x + 66 * Math.sin(a)} ${y - 66 * Math.cos(a)}A66 66 0 0 1 ${x + 66 * Math.sin(b)} ${y - 66 * Math.cos(b)}Z`, {k: weg > .5 ? i < 3 ? '#c9b27a' : i === 3 ? LL : '#d3a0a0' : GEEL}); }) + T(312, 54, 'bewaren', {v: aan(s.n, 1)}) + T(236, 194, 'kerk', {v: aan(s.n, 3)}) + T(118, 194, 'heer', {v: aan(s.n, 4)}) + T(48, 90, 'voor jullie', {v: s.t || 0})});

maak('me-fiets', {naam: 'Een geleende fiets', h: 190, scenes: [
  ['Je leent je fiets uit aan een vriend. Hij helpt jou in ruil.', {x: 0, j: 0, t: 0}], ['Jaren later rijdt zijn broertje erop. Niemand vraagt het nog aan jou.', {x: 1, j: 1, t: 0}], ['Je wilt hem terug. Maar zij zeggen: deze fiets is van ons!', {x: 1, j: 1, t: 1}]],
teken: s => { const f = 150 + 70 * s.x; return grond() + mens({x: 50, y: 160, k: GEEL}) + T(50, 60, 'jij') + G(1, C(0, -16, 16) + C(52, -16, 16) + P('M0 -16L18 -42H42L52 -16M18 -42L28 -16L42 -42M28 -16H0M14 -48H24M42 -42L40 -54H50', {r: BR, d: 3}), `translate(${f} 160)`) + mens({x: 320, y: 160, k: BL, m: 1 - .25 * s.j}) + wolk(262, 40, 'Van ons!', {px: 312, py: 92, v: s.t}); }});

maak('me-over', {naam: 'Wie weet er van jou?', h: 190, scenes: [
  ['De baas geeft een opdracht aan de chef.', {a: 1, b: 0, c: 0}], ['De chef geeft een opdracht aan jou.', {a: 1, b: 1, c: 0}], ['Jij luistert naar de chef. De baas ken je niet eens.', {a: 0, b: 0, c: 1}]],
teken: s => grond() + ['baas', 'chef', 'jij'].map((t, i) => mens({x: 60 + 120 * i, y: 160, k: [GEEL, BL, GN][i]}) + T(60 + 120 * i, 182, t)).join('') + pijl(80, 60, 160, 60, {v: s.a, r: BR}) + pijl(200, 60, 280, 60, {v: s.b, r: BR}) + pijl(280, 100, 206, 100, {v: s.c, r: BL}) + G(s.c, vink(240, 80) + P('M60 66Q180 -10 300 66', {s: true}) + kruis(180, 28))});

maak('me-schrijf', {naam: 'Een boek overschrijven', h: 190, scenes: [
  ['Er is één boek. Jij wilt het ook hebben.', {n: 0, z: 0}], ['Een monnik schrijft het letter voor letter over.', {n: 5, z: 0}], ['Na maanden is het af. Nu zijn er twee.', {n: 8, z: 1}], ['Brandt het eerste boek af, dan is de tekst er nog.', {n: 8, z: 2}]],
teken: s => { const v = klem(s.z - 1); return G(1 - .75 * v, R(30, 40, 100, 120, {k: LB}) + rij(8, i => L(44, 58 + 12 * i, 116, 58 + 12 * i))) + G(v, P('M80 154Q40 130 66 96Q70 116 82 84Q104 112 100 126Q112 118 110 106Q128 140 80 154Z', {k: '#f08a2c'})) + R(220, 40, 100, 120, {k: '#f6ead0'}) + rij(8, i => L(234, 58 + 12 * i, 234 + 72 * aan(s.n, i), 58 + 12 * i, {v: aan(s.n, i)})) + (s.n < 7.9 ? L(238 + 60 * (s.n % 1), 58 + 12 * Math.floor(s.n), 262 + 60 * (s.n % 1), 26 + 12 * Math.floor(s.n), {r: BR, d: 4}) : '') + pijl(142, 100, 208, 100, {r: BL}) + (v > .5 ? vink(270, 176, 1) : ''); }});

maak('me-doorgeef', {naam: 'Kennis doorgeven', h: 190, scenes: [
  ['Een Griek schrijft een boek.', {x: 0}], ['Eeuwen later vertaalt een geleerde in Bagdad het in het Arabisch. Hij schrijft er nieuwe ideeën bij.', {x: 1}], ['In Spanje wordt het vertaald in het Latijn. Nu kan West-Europa het lezen.', {x: 2}]],
teken: s => grond(140) + ['Athene', 'Bagdad', 'Spanje'].map((t, i) => mens({x: 60 + 120 * i, y: 140, k: [LL, GN, LB][i]}) + T(60 + 120 * i, 164, t)).join('') + R(44 + 120 * s.x, 34, 34 + 6 * s.x, 26, {k: GEEL}) + L(61 + 123 * s.x, 34, 61 + 123 * s.x, 60) + T(180, 24, ['Grieks', 'Arabisch', 'Latijn'][Math.round(s.x)], {m: 16})});

maak('me-tuin', {naam: 'Drie tuintjes', h: 190, scenes: [
  ['Plant je elk jaar op dezelfde plek, dan raakt de grond op.', {j: 0, t: 0}], ['Daarom laat je één tuintje rusten. Dieren zorgen voor mest.', {j: 0, t: 1}], ['Volgend jaar rust een ander tuintje.', {j: 1, t: 1}], ['En het jaar daarna het derde. Zo krijgt elk stuk zijn rust.', {j: 2, t: 1}]],
teken: s => rij(3, i => { const rust = s.t > .5 && i === 2 - Math.round(s.j); return R(20 + 112 * i, 40, 100, 96, {k: rust ? '#b9a07c' : s.t < .5 ? '#d8d3b8' : GN}) + (rust ? T(70 + 112 * i, 94, 'rust', {m: 17}) : rij(4, k => P(`M${36 + 112 * i + 22 * k} 120v${s.t < .5 ? -18 : -46}m0 12l-6 -8m6 8l6 -8`, {d: 2.5}))); }) + T(180, 166, s.t < .5 ? 'arme grond, kleine planten' : `jaar ${Math.round(s.j) + 1}`, {m: 16})});

maak('me-deal', {naam: 'Een deal tussen heer en stad', h: 190, scenes: [
  ['De heer heeft geld nodig. De stad wil zelf beslissen.', {a: 0, b: 0}], ['De stad betaalt de heer.', {a: 1, b: 0}], ['De heer geeft een oorkonde met rechten. Allebei zijn ze blij.', {a: 1, b: 1}]],
teken: s => grond() + mens({x: 50, y: 160, k: GEEL}) + T(50, 182, 'heer') + mens({x: 310, y: 160, k: BL}) + T(310, 182, 'stad') + rij(3, i => C(290 - 208 * s.a + 14 * i, 120 - 6 * i, 9, {k: GEEL})) + G(1, R(-22, -26, 44, 52, {k: '#f6ead0'}) + rij(3, i => L(-13, -14 + 9 * i, 13, -14 + 9 * i)) + C(0, 20, 7, {k: '#b3432f'}), `translate(${84 + 186 * s.b} 62)`)});

maak('me-reis', {naam: 'Samen reizen', h: 190, scenes: [
  ['Eén koopman met een volle kar is makkelijk te beroven.', {n: 1, r: 1}], ['Reizen er vijf samen, dan durven rovers niet meer.', {n: 5, r: 0}], ['Samen kun je ook betere afspraken maken met een stad.', {n: 5, r: 0, w: 1}]],
teken: s => grond() + rij(5, i => mens({x: 50 + 34 * i, y: 160, k: BL, v: i ? aan(s.n, i) : 1})) + mens({x: 280 + 100 * (1 - s.r), y: 160, k: '#3a3f4c', arm: [-20, -100], v: s.r}) + T(280, 66, 'rover', {v: s.r}) + wolk(260, 50, ['Wij zijn met vijf.', 'Geef korting!'], {px: 200, py: 84, v: s.w || 0})});

maak('me-stoel', {naam: 'Weinig bakkers, veel bakkerijen', h: 190, scenes: [
  ['Drie bakkerijen zoeken een hulp. Er zijn zes mensen. Het loon is laag.', {n: 6, m: 1}], ['Stel, er zijn nog maar twee mensen over.', {n: 2, m: 1}], ['Nu bieden de bakkers tegen elkaar op.', {n: 2, m: 3}]],
teken: s => grond() + rij(3, i => R(20 + 116 * i, 14, 88, 46, {k: LB}) + T(64 + 116 * i, 42, 'bakker')) + rij(6, i => mens({x: 40 + 56 * i, y: 160, k: BL, m: .8, v: i < 2 ? 1 : aan(s.n, i)})) + rij(3, i => rij(3, k => C(44 + 116 * i + 20 * k, 76, 8, {k: GEEL, v: k ? aan(s.m, k) : 1})))});

maak('me-kiezen', {naam: 'Twee bazen, één aanvoerder', h: 190, scenes: [
  ['Wie kiest de aanvoerder van het team? De trainer zegt: ik.', {a: 1, b: 0}], ['De voorzitter betaalt alles en zegt ook: ik!', {a: 1, b: 1}], ['Afspraak: de trainer kiest, de voorzitter geeft de sleutels.', {a: 0, b: 0, c: 1}]],
teken: s => grond() + mens({x: 60, y: 160, k: BL}) + mens({x: 300, y: 160, k: GEEL}) + mens({x: 180, y: 160, k: GN}) + T(60, 182, 'trainer') + T(180, 182, 'aanvoerder') + T(300, 182, 'voorzitter') + wolk(64, 40, 'Ik kies!', {px: 60, py: 78, v: s.a}) + wolk(296, 40, 'Ik kies!', {px: 300, py: 78, v: s.b}) + G(s.c || 0, vink(180, 60, 1, 1.4) + pijl(84, 100, 156, 100, {r: BR}) + pijl(276, 100, 204, 100, {r: BR}))});

maak('me-foto', {naam: 'Een vakantiefoto', h: 190, scenes: [
  ['Je zet één foto van je vakantie online: zon en zee.', {a: 0}], ['De regen, de file en de ruzie staan er niet op.', {a: 1}], ['De foto is echt, maar hij laat niet alles zien. Zo is het met elke bron.', {a: 2}]],
teken: s => R(110, 20, 140, 110, {k: LL, d: 4}) + C(220, 48, 13, {k: GEEL}) + P('M112 100Q145 88 180 100T248 100V128H112Z', {k: '#5f93b5'}) + G(klem(s.a), kaartje(52, 60, 'regen') + kaartje(52, 104, 'file') + kaartje(310, 80, 'ruzie')) + T(180, 166, 'Wat staat er niet op?', {v: klem(s.a - 1), m: 17})});
