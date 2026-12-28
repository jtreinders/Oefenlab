/* Meetkundig construeren: hulpteksten bij de uitlegstappen (uitrol #2276, ronde 16; regels in LABSTIJL.md §7a), met dertien animaties.
   Sleutel = de vaste stap-ID uit WALK in app.js. ES-module; de knoppen komen uit gedeeld/uitleghulp.js, de tekenhulp uit wiskunde/uitlegbeeld.js.
   Getest in bronnen/tests/uitleghulp-ronde-16.test.mjs */
import '../../gedeeld/uitleghulp.js';
import '../uitlegbeeld.js';
const { maak, zet, T, L, V, R, C, lijnpad, boog, haak, pijl, draai, mens, rij, nl, klem, glad, VAK, BRUIN, INKT } = globalThis.WisBeeld;
export const MODEL = {};
const M = MODEL, ROOD = '#c2410c', GRIJS = '#8a94a6', tus = (a, b, u) => a + (b - a) * u, d2 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), rad = g => g * Math.PI / 180;
const ring = (x, y, r, o = {}) => C(x, y, r, { k: 'none', r: VAK, d: 2.5, ...o }), stip = (p, k = 2) => C(p[0], p[1], 6, { k }), naam = (p, t, dx = 0, dy = -12, o = {}) => T(p[0] + dx, p[1] + dy, t, o);
const pols = (p, o = {}) => lijnpad([...p, p[0]], { d: 3, ...o });
const huis = (x, y, k = 1) => R(x - 15, y - 20, 30, 22, { k }) + V([[x - 20, y - 20], [x + 20, y - 20], [x, y - 38]], { k: 2 }) + R(x - 4, y - 11, 8, 13, { k: 'licht', d: 1.5 });

/* Touw om een paal: alle punten op dezelfde afstand. */
zet('mc-touw', maak({ naam: 'Een stokje aan een strak touw om een paaltje tekent een cirkel in het zand', hoog: 210, scenes: [
  ['Een passer is als een paaltje met een touw. Aan het eind van het touw zit een stokje.', { a: 0 }],
  ['Loop met een strak touw om het paaltje heen. Het stokje trekt een boog in het zand.', { a: 150 }],
  ['Rond! Het touw was steeds even lang. Elk punt van de cirkel ligt dus even ver van het paaltje.', { a: 360 }]],
  teken: s => { const m = [180, 104], r = 82, p = [m[0] + r * Math.cos(rad(s.a)), m[1] - r * Math.sin(rad(s.a))], q = Array.from({ length: 61 }, (_, i) => { const h = rad(s.a * i / 60); return [m[0] + r * Math.cos(h), m[1] - r * Math.sin(h)]; }); return R(20, 4, 320, 200, { k: '#f7ecd4', r: false }) + lijnpad(q, { k: VAK, d: 4 }) + L(...m, ...p, { k: BRUIN, d: 3 }) + C(...m, 9, { k: BRUIN }) + L(...p, p[0] + 7, p[1] - 22, { d: 5 }) + T(m[0] + 4, m[1] + 30, 'paaltje', { m: 15 }); } }));

/* Een zwemmer 60 m uit de kant: de rechte weg is het kortst. */
M.zwem = { h: 60, d: v => Math.hypot(60, v) };
zet('mc-kant', maak({ naam: 'Een zwemmer zoekt de kortste weg naar de kant', hoog: 210, scenes: [
  ['Je zwemt 60 meter uit de kant. Zwem je schuin, dan is het hier 100 meter.', { v: 80 }],
  ['Minder schuin is korter: 75 meter.', { v: 45 }],
  ['Recht op de kant af is het kortst: 60 meter. Die weg staat loodrecht op de kant. Dat is de afstand.', { v: 0 }]],
  teken: s => { const k = 1.8, p = [190, 152], q = [190 - s.v * k, 152 - 60 * k]; return R(0, 44, 360, 140, { k: '#cfe6fa', r: false }) + R(0, 14, 360, 30, { k: '#f2dfb2', r: false }) + L(0, 44, 360, 44, { d: 4 }) + T(330, 35, 'kant', { m: 15 }) + L(...p, ...q, { k: ROOD, d: 4 }) + (s.v < .5 ? haak([q[0] + 40, q[1]], q, p, 14) : '') + C(...p, 9, { k: 2 }) + lijnpad([[166, 168], [176, 163], [186, 168], [196, 163], [206, 168], [216, 163]], { k: '#fff', d: 3 }) + T(278, 120, Math.round(M.zwem.d(s.v)) + ' m', { m: 24, k: ROOD }); } }));

/* Passeropening kleiner en groter dan de helft van AB. */
M.opening = { ab: 130, helft: 65, r: [45, 65, 95] };
zet('mc-opening', maak({ naam: 'Twee cirkels groeien tot ze elkaar raken en daarna in twee punten snijden', hoog: 224, scenes: [
  ['De opening is kleiner dan de helft van AB. De bogen komen niet bij elkaar.', { r: 45 }],
  ['Precies de helft: ze raken elkaar in één punt. Door één punt kun je nog alle kanten op.', { r: 65 }],
  ['Meer dan de helft: twee snijpunten. Daar past precies één lijn door.', { r: 95 }]],
  teken: s => { const a = [115, 112], b = [245, 112], h = s.r > 65 ? Math.sqrt(s.r ** 2 - 65 ** 2) : 0; return L(...a, ...b, { d: 3 }) + ring(...a, s.r) + ring(...b, s.r, { r: BRUIN }) + (s.r > 85 ? L(180, 112 - h - 22, 180, 112 + h + 22, { k: ROOD, d: 4 }) : '') + (s.r > 64.9 ? stip([180, 112 - h]) + stip([180, 112 + h]) : '') + C(...a, 5, { k: INKT }) + C(...b, 5, { k: INKT }) + naam(a, 'A', -14, 6) + naam(b, 'B', 14, 6); } }));

/* Twee vrienden en een ontmoetingsplek op de middelloodlijn. */
M.vrienden = { a: [70, 116], b: [290, 116] };
zet('mc-even', maak({ naam: 'Een ijscokar rijdt over de middelloodlijn; de wegen naar twee huizen blijven even lang', hoog: 226, scenes: [
  ['Twee vrienden wonen in A en B. Een ijscokar staat in het midden. Voor allebei is het even ver.', { y: 116 }],
  ['Hij rijdt recht omhoog. De twee wegen worden langer, maar blijven even lang.', { y: 36 }],
  ['Ook onder de weg klopt het. Overal op deze lijn is het eerlijk.', { y: 176 }],
  ['Gaat de kar van de lijn af, dan is het voor de een verder dan voor de ander.', { y: 60, x: 60 }]],
  teken: s => { const a = M.vrienden.a, b = M.vrienden.b, p = [180 + (s.x || 0), s.y], m = q => nl(d2(p, q) / 20, 1) + ' km', g = Math.abs(d2(p, a) - d2(p, b)) < .5; return L(180, 6, 180, 200, { k: VAK, s: 1, d: 3 }) + L(...a, ...p, { k: ROOD, d: 4 }) + L(...b, ...p, { k: ROOD, d: 4 }) + huis(a[0], a[1] + 18) + huis(b[0], b[1] + 18) + naam(a, 'A', -34, 14) + naam(b, 'B', 34, 14) + R(p[0] - 15, p[1] - 12, 30, 22, { k: 3 }) + C(p[0] - 8, p[1] + 12, 5, { k: INKT }) + C(p[0] + 8, p[1] + 12, 5, { k: INKT }) + T(70, 220, m(a), { k: ROOD }) + T(290, 220, m(b), { k: ROOD }) + T(180, 220, g ? 'even ver' : 'niet even ver', { m: 16 }); } }));

/* Een hoek dubbelvouwen. */
zet('mc-vouw', maak({ naam: 'Een papieren hoek wordt dubbelgevouwen; de vouw deelt de hoek in twee gelijke delen', hoog: 206, scenes: [
  ['Knip een hoek van papier uit. Hij is hier 70°.', { v: 0, l: 0 }],
  ['Vouw het ene been precies op het andere.', { v: 1 }],
  ['Vouw weer open. De vouw loopt door het hoekpunt en maakt twee hoeken van 35°. Dat is de bissectrice.', { v: 0, l: 1 }]],
  teken: s => { const a = [60, 176], r = 230, p = g => [a[0] + r * Math.cos(rad(g)), a[1] - r * Math.sin(rad(g))], waaier = (g1, g2) => [a, ...Array.from({ length: 13 }, (_, i) => p(g1 + (g2 - g1) * i / 12))], c = Math.cos(Math.PI * s.v), vouw = waaier(35, 70).map(q => { const u = [Math.cos(rad(35)), -Math.sin(rad(35))], w = [q[0] - a[0], q[1] - a[1]], t = w[0] * u[0] + w[1] * u[1], n = [w[0] - t * u[0], w[1] - t * u[1]]; return [a[0] + t * u[0] + n[0] * c, a[1] + t * u[1] + n[1] * c]; });
    return `<g transform="translate(14 34) scale(.8)">${V(waaier(0, 35), { k: 1, r: false }) + V(vouw, { k: c < 0 ? 2 : 1, r: s.v > .02 ? INKT : false }) + lijnpad([...waaier(0, 35), ...(s.v > .02 ? [a] : [])], { d: 3 }) + (s.v < .02 ? lijnpad([...waaier(35, 70).slice(1), a], { d: 3 }) : '') + (s.l > 0 ? L(...a, ...p(35), { k: ROOD, d: 4, o: s.l }) : '')}</g>` + (s.l > .5 ? T(186, 148, '35°') + T(132, 90, '35°') : s.v < .02 && s.l < .02 ? T(150, 120, '70°') : ''); } }));

/* Bal tussen twee planken. */
M.bal = { half: 30, r: x => x * Math.sin(rad(30)) };
zet('mc-bal', maak({ naam: 'Een bal tussen twee planken wordt groter en blijft beide planken raken', hoog: 226, scenes: [
  ['Leg een kleine bal in een hoek tussen twee planken. Hij raakt ze allebei.', { x: 80 }],
  ['Neem een grotere bal. Hij raakt weer allebei de planken. Zijn midden ligt verder van de hoek.', { x: 150 }],
  ['Nog groter. Alle middens liggen op één lijn: de bissectrice. De straal is de afstand tot elke plank.', { x: 205 }]],
  teken: s => { const a = [24, 113], p = (x, g) => [a[0] + x * Math.cos(rad(g)), a[1] - x * Math.sin(rad(g))], m = p(s.x, 0), r = M.bal.r(s.x), t = s.x * Math.cos(rad(30)), v = [p(t, 30), p(t, -30)]; return L(...a, 350, 113, { k: VAK, s: 1, d: 3 }) + L(...a, ...p(214, 30), { k: BRUIN, d: 7 }) + L(...a, ...p(214, -30), { k: BRUIN, d: 7 }) + C(...m, r, { k: 'licht', d: 3 }) + v.map((q, i) => L(...m, ...q, { k: ROOD, d: 3 }) + haak(m, q, a, Math.min(12, r / 3))).join('') + stip(m); } }));

/* Een zendmast even ver van drie dorpen. */
const D3 = [[96, 170], [264, 170], [212, 40]];
const omg = ([a, b, c]) => { const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])), q = p => p[0] ** 2 + p[1] ** 2, m = [(q(a) * (b[1] - c[1]) + q(b) * (c[1] - a[1]) + q(c) * (a[1] - b[1])) / d, (q(a) * (c[0] - b[0]) + q(b) * (a[0] - c[0]) + q(c) * (b[0] - a[0])) / d]; return { m, r: d2(m, a) }; };
M.mast = { punten: D3, ...omg(D3) };
zet('mc-mast', maak({ naam: 'Het bereik van een zendmast groeit tot het drie dorpen tegelijk raakt', hoog: 226, scenes: [
  ['Drie dorpen willen samen één zendmast. Hij moet even ver van alle drie komen: in M.', { r: 0 }],
  ['Zet de mast aan. Het bereik groeit als een cirkel.', { r: .6 }],
  ['Alle drie de dorpen krijgen op hetzelfde moment bereik. Dat is de omgeschreven cirkel.', { r: 1 }]],
  teken: s => { const { m, r } = M.mast; return C(...m, Math.max(.5, r * s.r), { k: 'licht', r: VAK, d: 3 }) + pols(D3, { k: GRIJS, d: 2 }) + (s.r > .98 ? D3.map(p => L(...m, ...p, { k: ROOD, s: 1, d: 2.5 })).join('') : '') + D3.map((p, i) => `<g transform="translate(${p[0]} ${p[1] + 5}) scale(.7)">${huis(0, 0)}</g>` + naam(p, 'ABC'[i], [-26, 26, 26][i], 8)).join('') + L(m[0] - 9, m[1] + 14, m[0], m[1] - 18, { d: 3 }) + L(m[0] + 9, m[1] + 14, m[0], m[1] - 18, { d: 3 }) + C(m[0], m[1] - 18, 4, { k: 2 }) + naam(m, 'M', 20, 12); } }));

/* C zakt: de driehoek wordt stomp en M schuift naar buiten. */
M.stomp = { a: [90, 116], b: [270, 116], c: [[150, 6], [144, 116 - Math.sqrt(54 * 126)], [130, 66]] };
zet('mc-stomp', maak({ naam: 'Hoekpunt C zakt; het middelpunt M schuift van binnen naar buiten de driehoek', hoog: 250, scenes: [
  ['Een scherpe driehoek: alle hoeken zijn kleiner dan 90°. M ligt binnen de driehoek.', { x: 150, y: 16 }],
  ['C zakt tot de hoek precies 90° is. M ligt nu midden op de zijde AB.', { x: 144, y: M.stomp.c[1][1] }],
  ['C zakt verder: de hoek wordt stomp. M schuift naar buiten. Toch ligt M nog even ver van A, B en C.', { x: 130, y: 60 }]],
  teken: s => { const t = [M.stomp.a, M.stomp.b, [s.x, s.y]], o = omg(t); return `<g transform="translate(26 16) scale(.86)">${ring(...o.m, o.r) + V(t, { k: 'licht', d: 3 }) + t.map(p => L(...o.m, ...p, { k: ROOD, s: 1, d: 2.5 })).join('') + stip(o.m) + t.map((p, i) => naam(p, 'ABC'[i], [-16, 16, -4][i], [6, 6, -10][i], { m: 19 })).join('') + naam(o.m, 'M', 18, 18, { m: 19 })}</g>`; } }));

/* Ballon in een driehoek. */
const ink = ([a, b, c]) => { const A = d2(b, c), B = d2(a, c), Q = d2(a, b), p = A + B + Q, m = [(A * a[0] + B * b[0] + Q * c[0]) / p, (A * a[1] + B * b[1] + Q * c[1]) / p], opp = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2; return { m, r: 2 * opp / p }; };
const voet = (p, a, b) => { const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / d2(a, b) ** 2; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
const DI = [[40, 190], [320, 190], [130, 24]]; M.ballon = { punten: DI, ...ink(DI) };
zet('mc-ballon', maak({ naam: 'Een ballon groeit in een driehoek tot hij alle drie de zijden raakt', hoog: 214, scenes: [
  ['Zet een kleine ballon in punt I. Daar komen de bissectrices samen.', { r: .15 }],
  ['Blaas hem op. Hij komt overal even snel dichter bij de zijden.', { r: .65 }],
  ['Hij raakt alle drie de zijden tegelijk. Groter kan niet. Dit is de ingeschreven cirkel.', { r: 1 }]],
  teken: s => { const { m, r } = M.ballon; return V(DI, { k: 'licht', d: 4 }) + DI.map(p => L(...p, ...m, { k: GRIJS, s: 1, d: 2 })).join('') + C(...m, r * s.r, { k: 3, d: 3, o: .85 }) + (s.r > .97 ? [0, 1, 2].map(i => { const v = voet(m, DI[i], DI[(i + 1) % 3]); return L(...m, ...v, { k: ROOD, d: 3 }) + C(...v, 5, { k: 2 }); }).join('') : '') + stip(m) + naam(m, 'I', 12, -8); } }));

/* Zwaartelijn: het midden zoeken en de driehoek op een liniaal laten rusten. */
M.zwaar = { t: [[60, 176], [300, 176], [120, 26]] }; M.zwaar.m = [180, 176]; M.zwaar.z = [160, 126];
zet('mc-liniaal', maak({ naam: 'Een kartonnen driehoek ligt op de rand van een liniaal precies langs de zwaartelijn', hoog: 214, scenes: [
  ['Een driehoek van karton. Zoek het midden van de zijde tegenover C.', { l: 0, k: 0 }],
  ['Trek de lijn van C naar dat midden: de zwaartelijn. Links en rechts ligt nu evenveel karton.', { l: 1 }],
  ['Leg de rand van een liniaal onder die lijn. De driehoek blijft in evenwicht liggen.', { k: 1 }]],
  teken: s => { const [a, b, c] = M.zwaar.t, m = M.zwaar.m, u = [(m[0] - c[0]) / d2(c, m), (m[1] - c[1]) / d2(c, m)], e = [c[0] - 20 * u[0], c[1] - 20 * u[1]], f = [m[0] + 26 * u[0], m[1] + 26 * u[1]]; return (s.k > 0 ? L(...e, ...f, { k: BRUIN, d: 16, o: s.k }) : '') + V([a, m, c], { k: 1, r: false }) + V([m, b, c], { k: s.l > .5 ? 2 : 1, r: false }) + pols([a, b, c]) + (s.l > 0 ? L(...c, tus(c[0], m[0], s.l), tus(c[1], m[1], s.l), { k: ROOD, d: 4 }) : '') + [[(a[0] + m[0]) / 2], [(m[0] + b[0]) / 2]].map(([x]) => L(x - 3, 168, x - 3, 184, { d: 2.5 }) + L(x + 3, 168, x + 3, 184, { d: 2.5 })).join('') + stip(m) + naam(a, 'A', -14, 8) + naam(b, 'B', 14, 8) + naam(c, 'C', -20, 6) + (s.l > .9 && s.k < .1 ? T(292, 70, 'evenveel', { m: 16 }) + T(292, 90, 'karton', { m: 16 }) : ''); } }));

/* Meer: draaien om het zwaartepunt op een potloodpunt; zwaartepunt op 2/3. */
zet('mc-potlood', maak({ naam: 'Drie zwaartelijnen gaan door één punt; daar balanceert de driehoek op een potlood', hoog: 214, scenes: [
  ['Teken alle drie de zwaartelijnen. Ze gaan door één punt Z: het zwaartepunt.', { u: 0 }],
  ['Z deelt elke zwaartelijn in 2 stukken en 1 stuk. Het lange stuk zit aan de kant van het hoekpunt.', { u: 1 }],
  ['Zet je potlood precies onder Z. De driehoek balanceert op één punt.', { u: 2 }]],
  teken: s => { const t = M.zwaar.t, z = M.zwaar.z, mid = i => { const p = t[(i + 1) % 3], q = t[(i + 2) % 3]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }, o = klem(s.u - 1), a = 1 - o;
    return (a > 0 ? `<g opacity="${a}">${V(t, { k: 'licht', d: 3 }) + [0, 1, 2].map(i => L(...t[i], ...mid(i), { k: VAK, d: 3 })).join('') + (s.u > .5 ? L(...t[2], ...z, { k: ROOD, d: 5 }) + L(...z, ...mid(2), { k: BRUIN, d: 5 }) + T(150, 78, '2', { k: ROOD, m: 20, a: 'start' }) + T(180, 156, '1', { k: BRUIN, m: 20, a: 'start' }) : '') + stip(z) + naam(z, 'Z', -18, 8)}</g>` : '')
      + (o > 0 ? `<g opacity="${o}">${V([[60, 92], [300, 92], [226, 74], [140, 74]], { k: 1 }) + V([[174, 118], [186, 118], [180, 93]], { k: '#f2dfb2' }) + R(174, 118, 12, 84, { k: 2 }) + T(262, 150, 'potlood', { m: 15 })}</g>` : ''); } }));

/* Schietlood en verlengde. */
M.lood = { a: [130, 176], b: [300, 176], c: [[200, 40], [60, 40]] };
zet('mc-lood', maak({ naam: 'Een schietlood hangt aan het hoekpunt C en valt eerst op de zijde en later ernaast', hoog: 220, scenes: [
  ['Hang een touwtje met een gewichtje aan C. Het hangt recht naar beneden: dat is de hoogtelijn op AB.', { x: 200, v: 0 }],
  ['Schuif C naar links. De hoek bij A wordt stomp. Het touwtje hangt nu naast de driehoek.', { x: 60 }],
  ['Maak de zijde AB langer naar links. Op dat verlengde staat de hoogtelijn loodrecht.', { v: 1 }]],
  teken: s => { const { a, b } = M.lood, c = [s.x, 40], buiten = s.x < a[0], eind = [s.x, 170]; return (s.v > 0 ? L(...a, tus(a[0], 24, s.v), 176, { k: BRUIN, s: 1, d: 3 }) : '') + V([a, b, c], { k: 1, o: .85 }) + L(...c, ...eind, { k: ROOD, d: 3 }) + V([[s.x - 7, 156], [s.x + 7, 156], [s.x, 174]], { k: ROOD }) + (!buiten || s.v > .9 ? haak(c, [s.x, 176], [s.x + 40, 176], 13) : '') + naam(a, 'A', 0, 22) + naam(b, 'B', 0, 22) + naam(c, 'C', 0, -12) + (s.v > .9 ? T(66, 212, 'verlengde', { m: 15, k: BRUIN }) : ''); } }));

/* Ruit: waarom de constructie van de bissectrice klopt. */
M.ruit = { a: [50, 118], r: 110, half: 32 };
zet('mc-ruit', maak({ naam: 'Vier even lange stokjes vormen een ruit; de diagonaal deelt de hoek doormidden', hoog: 230, scenes: [
  ['Met de eerste boog zet je op beide benen dezelfde lengte af.', { u: 0, l: 0 }],
  ['Met dezelfde opening kom je vanuit die twee punten samen in S. Je hebt vier even lange stukken: een ruit.', { u: 1 }],
  ['Een ruit is symmetrisch. Klap hem om de diagonaal: de helften passen op elkaar. De lijn AS deelt de hoek dus precies doormidden.', { l: 1 }]],
  teken: s => { const { a, r, half } = M.ruit, p = g => [a[0] + r * Math.cos(rad(g)), a[1] - r * Math.sin(rad(g))], b = p(half), d = p(-half), S = [a[0] + 2 * r * Math.cos(rad(half)), a[1]], v = (q, g) => [a[0] + 1.9 * r * Math.cos(rad(g)), a[1] - 1.9 * r * Math.sin(rad(g))]; return L(...a, ...v(b, half), { d: 2.5 }) + L(...a, ...v(d, -half), { d: 2.5 }) + (s.l > 0 ? V([a, b, S], { k: 1, o: s.l * .8 }) + V([a, d, S], { k: 2, o: s.l * .8 }) : '') + L(...a, ...b, { k: VAK, d: 6 }) + L(...a, ...d, { k: VAK, d: 6 }) + (s.u > 0 ? [b, d].map(q => L(...q, tus(q[0], S[0], s.u), tus(q[1], S[1], s.u), { k: VAK, d: 6 })).join('') : '') + (s.l > 0 ? L(...a, ...S, { k: ROOD, d: 4, o: s.l }) : '') + stip(a) + stip(b) + stip(d) + (s.u > .95 ? stip(S) + naam(S, 'S', 18, 6) : '') + naam(a, 'A', -18, 6); } }));

export const HULP = {
  construeren: { snap: '<p>Waarom een passer en geen meetlat? Een passer bewaart één <b>afstand</b>. Alles wat hij tekent, ligt precies even ver van de punt.</p><div data-uh-anim="mc-touw"></div><p>Aflezen op een meetlat is altijd een beetje geschat. Met een passer neem je een lengte over zonder te lezen.</p>' },
  afstand: { snap: '<p>Van een punt naar een lijn kun je op veel manieren. Met <b>afstand</b> bedoelen we altijd de kortste weg. Denk aan zwemmen naar de kant.</p><div data-uh-anim="mc-kant"></div><p>De kortste weg herken je aan de rechte hoek van 90° met de lijn.</p>' },
  middelloodlijn: { snap: '<p>Waarom moet de opening <b>meer dan de helft van AB</b> zijn? Kijk wat er gebeurt als je te klein begint.</p><div data-uh-anim="mc-opening"></div><p>De precieze opening maakt niet uit. Als hij maar groot genoeg is, en bij A en B hetzelfde.</p>' },
  'even-ver-punten': { snap: '<p>Een <b>meetkundige plaats</b> is een verzameling: alle punten die aan één eis voldoen. Hier is de eis: even ver van A als van B.</p><div data-uh-anim="mc-even"></div><p>Zoek je een plek die eerlijk is voor twee mensen? Dan zoek je dus op de middelloodlijn.</p>' },
  bissectrice: {
    snap: '<p>Een <b>bissectrice</b> is een vouwlijn. Leg de twee benen van een papieren hoek op elkaar en strijk de vouw glad.</p><div data-uh-anim="mc-vouw"></div><p>Op papier in je schrift kun je niet vouwen. Daarom vind je dezelfde lijn met de passer.</p>',
    meer: '<p>Waarom werkt het met de passer? De bogen maken ongemerkt een <b>ruit</b>: een vierhoek met vier gelijke zijden.</p><div data-uh-anim="mc-ruit"></div><p>Je mag voor de laatste twee bogen ook een andere opening nemen. Dan krijg je een vlieger. Die is ook symmetrisch, dus de lijn blijft goed.</p>'
  },
  'even-ver-lijnen': { snap: '<p>Hoe ver ligt een punt van een lijn? Dat meet je loodrecht. Een <b>bal</b> doet dat vanzelf: van zijn midden tot de plank is precies de straal.</p><div data-uh-anim="mc-bal"></div><p>De middens van alle ballen die beide benen raken, vormen samen de bissectrice.</p>' },
  omgeschreven: {
    snap: '<p>Je zoekt één plek die even ver van <b>drie punten</b> ligt. De ene middelloodlijn regelt A en B, de andere regelt B en C. Waar ze snijden, klopt het voor alle drie.</p><div data-uh-anim="mc-mast"></div><p>De derde middelloodlijn heb je niet nodig. Die gaat vanzelf ook door M.</p>',
    meer: '<p>Waar ligt M? Dat hangt af van de <b>grootste hoek</b> van de driehoek. Kijk wat er met M gebeurt als hoekpunt C zakt.</p><div data-uh-anim="mc-stomp"></div><p>Bij een rechthoekige driehoek ligt M midden op de langste zijde. Dat heet de stelling van Thales.</p>'
  },
  ingeschreven: { snap: '<p>Nu gaat het om de <b>zijden</b>, niet om de hoekpunten. Je zoekt de plek waar de grootste ballon past die nog net in de driehoek kan.</p><div data-uh-anim="mc-ballon"></div><p>Hoekpunten: gebruik middelloodlijnen. Zijden: gebruik bissectrices.</p>' },
  zwaartelijn: {
    snap: '<p>De naam zegt het al: langs een <b>zwaartelijn</b> is het gewicht eerlijk verdeeld. Je kunt het zelf proberen met een driehoek van karton.</p><div data-uh-anim="mc-liniaal"></div><p>Het gaat dus om het midden van de zijde. Een rechte hoek hoeft er niet te zijn.</p>',
    meer: '<p>Eén zwaartelijn balanceert op een rand. Met drie zwaartelijnen vind je zelfs één <b>punt</b> waarop de driehoek blijft liggen.</p><div data-uh-anim="mc-potlood"></div><p>Zo vind je het zwaartepunt van elke driehoek. Bij andere vormen werkt deze regel niet, daar zoek je het bijvoorbeeld met een touwtje en een gewichtje.</p>'
  },
  hoogtelijn: { snap: '<p>Een <b>hoogtelijn</b> is een schietlood: een touwtje met een gewichtje dat recht naar beneden hangt. Soms hangt het naast de driehoek.</p><div data-uh-anim="mc-lood"></div><p>Dat is geen fout. De hoogte van een scheve toren meet je ook recht naar beneden, naast de toren.</p>' },
  vervolg: [
    { naar: '../geodriehoek.html', tekst: 'Geodriehoek', waarom: 'Daar oefen je hoeken meten en loodlijnen tekenen.' },
    { naar: '../vlakke-figuren/index.html', tekst: 'Vlakke figuren', waarom: 'Daar zie je welke eigenschappen een ruit, een vlieger en een driehoek hebben.' },
    { naar: '../oppervlaktelab.html', tekst: 'Oppervlakte', waarom: 'Daar gebruik je de hoogte om de oppervlakte van een driehoek uit te rekenen.' }]
};
