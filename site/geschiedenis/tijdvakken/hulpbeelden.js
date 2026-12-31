/* Animaties onder de hulpknoppen van De tien tijdvakken (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, wolk, kaartje, pijl, rij, vink, kruis, maak, klem, INKT} = globalThis.SceneBeeld;
const BR = '#8a4826', BL = '#2f6db0', LB = '#e3b697', LL = '#a9c8ea', GEEL = '#ffd24d', GR = '#d5d0c6', GN = '#8fb56c', grond = (y = 160) => L(8, y, 352, y, {d: 3}), aan = (x, i) => klem(x - i);

maak('tv-lade', {naam: 'Spullen in een kast met laden', h: 190, scenes: [
  ['Alles ligt door elkaar. Je vindt niets terug.', {u: 0, z: 0}], ['Je maakt laden met een naam erop.', {u: 0, z: 1}], ['Nu heeft elk ding een vaste plek.', {u: 1, z: 1}]],
teken: s => G(s.z, rij(3, i => R(200, 20 + 50 * i, 130, 44, {k: '#f4efe6'}) + T(290, 48 + 50 * i, ['Romeinen', 'ridders', 'stoom'][i], {m: 14}))) + rij(3, i => C([50, 120, 70][i] + ([220, 220, 220][i] - [50, 120, 70][i]) * s.u, [130, 90, 50][i] + (42 + 50 * i - [130, 90, 50][i]) * s.u, 13, {k: [BR, BL, GEEL][i]}))});

maak('tv-verdieping', {naam: 'Een flat met verdiepingen', h: 200, scenes: [
  ['Je bent nog nergens geweest. Je staat in het eerste jaar van je leven.', {n: 0}], ['Op je eerste verjaardag is één jaar voorbij. Je tweede levensjaar begint.', {n: 1}], ['Word je 16, dan begint je zeventiende levensjaar. Zo werkt het ook met eeuwen.', {n: 2}]],
teken: s => rij(3, i => R(40 + 100 * i, 80, 90, 50, {k: i < Math.round(s.n) ? GR : i === Math.round(s.n) ? LB : '#fff'}) + T(85 + 100 * i, 111, ['1e jaar', '2e jaar', '17e jaar'][i], {m: 15})) + T(236, 70, '…', {m: 20}) + mens({x: 85 + 100 * s.n, y: 184, k: BL, m: .9}) + T(180, 34, ['0 jaar oud', '1 jaar oud', '16 jaar oud'][Math.round(s.n)], {m: 18})});

maak('tv-trap', {naam: 'Een trap naar boven en naar de kelder', h: 200, scenes: [
  ['De begane grond is het begin van onze jaartelling.', {y: 0}], ['Na Christus ga je omhoog: 1, 2, 3 …', {y: 2}], ['Vóór Christus ga je de kelder in. Kelder 3 ligt dieper dan kelder 1.', {y: -3}]],
teken: s => rij(7, i => { const n = 3 - i; return R(110, 6 + 27 * i, 140, 25, {k: n > 0 ? LL : n < 0 ? LB : GEEL, d: 1.6}) + T(180, 24 + 27 * i, n === 0 ? 'begin' : n > 0 ? `${n}00` : `${-n}00 v.Chr.`, {m: 14}); }) + pijl(60, 100 - 27 * s.y, 104, 100 - 27 * s.y, {r: BR, d: 5})});

maak('tv-dag', {naam: 'De tijdvakken in één dag van 24 uur', h: 200, scenes: [
  ['Stel: de laatste 300.000 jaar is één dag. Het begint om middernacht.', {u: 0}], ['Tot half twaalf ’s avonds zijn er alleen jagers.', {u: .96}], ['De Romeinen komen pas in de laatste tien minuten.', {u: .993}], ['De televisie komt er in de laatste halve minuut bij.', {u: 1}]],
teken: s => C(180, 100, 84, {k: '#fdf9ef', d: 3}) + rij(12, i => L(180 + 74 * Math.sin(i * Math.PI / 6), 100 - 74 * Math.cos(i * Math.PI / 6), 180 + 82 * Math.sin(i * Math.PI / 6), 100 - 82 * Math.cos(i * Math.PI / 6))) + (s.u > .01 ? `<path d="M180 100L180 28A72 72 0 ${s.u > .5 ? 1 : 0} 1 ${(180 + 72 * Math.sin(Math.min(s.u, .999) * 2 * Math.PI)).toFixed(1)} ${(100 - 72 * Math.cos(Math.min(s.u, .999) * 2 * Math.PI)).toFixed(1)}Z" fill="${LB}"/>` : '') + L(180, 100, 180 + 72 * Math.sin(s.u * 2 * Math.PI), 100 - 72 * Math.cos(s.u * 2 * Math.PI), {r: BR, d: 4}) + T(180, 136, 'jagers', {m: 16, v: s.u > .5 ? 1 : 0})});

maak('tv-leen', {naam: 'Land lenen in ruil voor hulp', h: 190, scenes: [
  ['De koning heeft veel land, maar kan niet overal zijn.', {a: 0, b: 0, c: 0}], ['Hij leent een stuk land aan een heer.', {a: 1, b: 0, c: 0}], ['De heer belooft trouw en vecht voor de koning.', {a: 1, b: 1, c: 0}], ['Horige boeren doen het werk op het land.', {a: 1, b: 1, c: 1}]],
teken: s => mens({x: 60, y: 110, k: GEEL}) + P('M50 40l4 -10 6 8 6 -8 4 10Z', {k: GEEL}) + T(60, 132, 'koning') + mens({x: 290, y: 110, k: BL}) + T(290, 132, 'heer') + pijl(90, 62, 260, 62, {v: s.a, r: BR}) + T(175, 52, 'land te leen', {v: s.a, m: 14}) + pijl(260, 94, 90, 94, {v: s.b, r: BL}) + T(175, 116, 'trouw en soldaten', {v: s.b, m: 14}) + G(s.c, R(210, 140, 144, 44, {k: GN, r: false}) + rij(4, i => mens({x: 232 + 34 * i, y: 180, k: '#9c8a63', m: .5})))});

maak('tv-ruil', {naam: 'Van genoeg naar over', h: 190, scenes: [
  ['Een boer oogst precies genoeg voor zijn gezin.', {n: 3, m: 0}], ['Met betere ploegen oogst hij meer. Er blijft graan over.', {n: 7, m: 0}], ['Dat verkoopt hij. Rond de markt groeit een stad.', {n: 7, m: 1}]],
teken: s => grond() + mens({x: 40, y: 160, k: '#9c8a63'}) + rij(7, i => { const v = aan(s.n, i), weg = i > 2 ? s.m : 0; return R(72 + 24 * (i % 4) + 130 * weg, 138 - 26 * Math.floor(i / 4), 20, 22, {k: GEEL, v}); }) + G(s.m, rij(3, i => P(`M${214 + 46 * i} 90V56L${234 + 46 * i} 38L${254 + 46 * i} 56V90Z`, {k: LB})) + T(280, 26, 'stad'))});

maak('tv-ontdek', {naam: 'Iemand komt je kamer binnen', h: 190, scenes: [
  ['Jij woont al jaren in je kamer.', {x: -40, a: 0, b: 0}], ['Iemand doet de deur open en roept: ontdekt!', {x: 90, a: 1, b: 0}], ['Klopt dat? Voor hem is het nieuw. Jij was er al.', {x: 90, a: 0, b: 1}]],
teken: s => grond() + R(140, 40, 190, 120, {k: '#f4efe6'}) + R(280, 120, 44, 40, {k: LL}) + mens({x: 230, y: 160, k: BL}) + mens({x: s.x, y: 160, k: BR, arm: [-12, 12 + 70 * s.a]}) + wolk(90, 30, 'Ontdekt!', {px: 90, py: 78, v: s.a}) + wolk(236, 26, 'Ik woon hier al.', {px: 232, py: 78, v: s.b})});

maak('tv-macht', {naam: 'Wie beslist er?', h: 190, scenes: [
  ['In de meeste landen beslist één vorst.', {a: 0}], ['In de Republiek beslist een groepje rijke burgers.', {a: 1}], ['De meeste mensen mogen in allebei niets zeggen.', {a: 2}]],
teken: s => grond() + mens({x: 80, y: 120, k: GEEL, m: 1.2}) + T(80, 26, 'vorst') + rij(4, i => mens({x: 220 + 32 * i, y: 120, k: '#22242c'})) + T(268, 26, 'regenten') + G(klem(s.a - 1), rij(9, i => mens({x: 24 + 39 * i, y: 178, k: GR, m: .6}))) + T(180, 60, 'of', {v: s.a})});

maak('tv-vraag', {naam: 'Waarom eigenlijk?', h: 190, scenes: [
  ['Zo is het altijd geweest: één iemand krijgt de hele taart.', {a: 0, b: 0}], ['Iemand vraagt: waarom eigenlijk?', {a: 1, b: 0}], ['Als meer mensen dat vragen, wordt de macht bang.', {a: 1, b: 1}]],
teken: s => grond() + mens({x: 60, y: 160, k: GEEL}) + C(110, 130, 24, {k: LB}) + T(110, 136, 'alles', {m: 14}) + rij(5, i => mens({x: 180 + 38 * i, y: 160, k: BL, arm: [-12, 12 + 130 * (i === 1 ? s.a : s.b)]})) + wolk(230, 40, 'Waarom?', {px: 220, py: 78, v: s.a})});

maak('tv-stoom', {naam: 'Van huis naar fabriek', h: 190, scenes: [
  ['Eerst weven mensen thuis, met de hand.', {a: 0}], ['Eén stoommachine drijft veel machines tegelijk aan.', {a: 1}], ['Nu moet je naar de fabriek. De machine bepaalt het tempo.', {a: 2}]],
teken: s => grond() + G(1 - klem(s.a - 1) * .6, P('M20 160V96L62 66L104 96V160Z', {k: LB}) + R(36, 124, 26, 24, {k: '#fff'}) + rij(3, i => L(40 + 8 * i, 126, 40 + 8 * i, 146))) + G(klem(s.a), R(190, 90, 150, 70, {k: '#c4694a'}) + R(312, 40, 16, 50, {k: '#c4694a'}) + rij(4, i => C(212 + 34 * i, 126, 12, {k: '#fff'}) + L(212 + 34 * i, 114, 212 + 34 * i, 138)) + L(212, 114, 314, 114, {d: 3})) + mens({x: 84 + 74 * klem(s.a - 1), y: 160, k: BL, m: .9})});

maak('tv-was', {naam: 'Een wasmand vol kleren', h: 200, scenes: [
  ['Maandag gooi je een trui in de wasmand.', {n: 1}], ['Dinsdag komt er een shirt bovenop. Woensdag een broek.', {n: 3}], ['Wat ligt onderop? De trui van maandag. Onderop is het oudst.', {n: 3, p: 1}]],
teken: s => rij(3, i => R(130, 140 - 40 * i - 60 * (1 - aan(s.n, i)), 110, 34, {k: [LB, LL, GEEL][i], v: aan(s.n, i)}) + T(185, 163 - 40 * i - 60 * (1 - aan(s.n, i)), ['maandag', 'dinsdag', 'woensdag'][i], {v: aan(s.n, i)})) + P('M118 40L124 182H246L252 40', {d: 3}) + pijl(320, 158, 256, 158, {v: s.p || 0, r: BR}) + T(306, 140, 'oudst', {v: s.p || 0})});

maak('tv-koelkast', {naam: 'De nieuwste datum telt', h: 190, scenes: [
  ['In een tas zit een oude knikker van opa. Is de tas zo oud?', {a: 0, b: 0}], ['Er zit ook een kassabon van vorige week in.', {a: 1, b: 0}], ['Dus is de tas vorige week nog gebruikt. Het nieuwste ding telt.', {a: 1, b: 1}]],
teken: s => P('M100 70H260L250 176H110Z', {k: LB, d: 3}) + P('M140 70Q140 30 180 30T220 70', {d: 4}) + C(146, 140, 13, {k: BL}) + T(146, 170, 'knikker', {m: 14}) + G(s.a, R(196, 98, 34, 50, {k: '#fff'}) + rij(3, i => L(202, 110 + 10 * i, 224, 110 + 10 * i)) + T(212, 168, 'bon', {m: 14})) + (s.b > .5 ? vink(292, 120, 1, 1.4) : '')});

maak('tv-kamers', {naam: 'Twee klaslokalen op hetzelfde moment', h: 190, scenes: [
  ['Bij jullie is het derde uur geschiedenis.', {b: 0}], ['Op hetzelfde moment heeft de klas naast jullie gym.', {b: 1}], ['Wie alleen jullie lokaal beschrijft, vergeet de rest van de school.', {b: 1, c: 1}]],
teken: s => R(14, 40, 156, 120, {k: '#f4efe6'}) + rij(3, i => mens({x: 46 + 44 * i, y: 156, k: BL})) + T(92, 30, 'geschiedenis') + G(.15 + .85 * s.b, R(190, 40, 156, 120, {k: '#e4efdb'}) + rij(3, i => mens({x: 222 + 44 * i, y: 156, k: BR, arm: [-150, 150]})) + T(268, 30, 'gym')) + T(180, 182, 'hetzelfde uur', {v: s.c || 0})});
