/* Animaties onder de hulpknoppen van Ontdekkers, Opstand en Republiek (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, wolk, pijl, rij, vink, kruis, maak, klem} = globalThis.SceneBeeld;
const BR = '#8a4826', BL = '#2f6db0', LB = '#e3b697', LL = '#a9c8ea', GEEL = '#ffd24d', GR = '#d5d0c6', WA = '#8fbfe0', KL = [BR, BL, '#9c8a63', '#5c8f4e', LB], grond = (y = 160) => L(8, y, 352, y, {d: 3}), aan = (x, i) => klem(x - i);

maak('or-peper', {naam: 'Een zakje snoep dat steeds duurder wordt', h: 190, scenes: [
  ['Een zakje snoep kost in de winkel 1 euro.', {n: 0}], ['Elk kind verkoopt het door en telt er een euro bij op.', {n: 2}], ['De laatste betaalt 5 euro.', {n: 4}], ['Hij gaat voortaan zelf naar de winkel. Dat is veel goedkoper.', {n: 4, z: 1}]],
teken: s => grond(150) + rij(5, i => mens({x: 40 + 70 * i, y: 150, k: KL[i]})) + G(1, R(30 + 70 * s.n, 62, 20, 24, {k: GEEL}) + T(40 + 70 * s.n, 50, `${Math.round(s.n) + 1} euro`, {m: 17})) + pijl(310, 174, 50, 174, {v: s.z || 0, r: BR, d: 4})});

maak('or-ver', {naam: 'Het zwembad ligt verder dan je denkt', h: 180, scenes: [
  ['Je denkt dat het zwembad hier vlakbij is.', {x: 0, a: 1, b: 0, d: 0}], ['In het echt is het vier keer zo ver.', {x: 0, a: 0, b: 1, d: 0}], ['Halverwege is je water op.', {x: 1, a: 0, b: 1, d: 0}], ['Gelukkig ligt daar een dorp. Dat had je niet verwacht.', {x: 1, a: 0, b: 1, d: 1}]],
teken: s => grond(140) + mens({x: 30 + 100 * s.x, y: 140, k: BL}) + G(s.a, R(92, 110, 44, 30, {k: WA}) + T(114, 100, 'bad?', {m: 15})) + G(s.b, R(296, 110, 48, 30, {k: WA}) + T(320, 100, 'bad', {m: 15})) + G(s.d, P('M160 140V112L176 98L192 112V140ZM196 140V112L212 98L228 112V140Z', {k: LB}) + T(194, 88, 'dorp', {m: 15})) + pijl(30, 164, 30 + 280 * (s.b > .5 ? 1 : .28), 164, {r: BR, d: 3})});

maak('or-ziekte', {naam: 'Een ziekte die voor iedereen nieuw is', h: 190, scenes: [
  ['Links kennen veel mensen de ziekte al. Rechts kent niemand haar.', {a: 0}], ['De ziekte komt. Links wordt een klein deel ziek.', {a: 1}], ['Rechts is niemand beschermd. Bijna iedereen wordt ziek.', {a: 2}]],
teken: s => grond(170) + L(180, 20, 180, 170, {r: GR, d: 2}) + T(90, 24, 'ziekte is bekend', {m: 15}) + T(270, 24, 'ziekte is nieuw', {m: 15}) + rij(4, i => { const z = i === 2 ? klem(s.a) : 0, y = klem(s.a - 1); return mens({x: 30 + 40 * i, y: 170, k: z > .5 ? GR : BL, m: .9}) + kruis(30 + 40 * i, 70, z) + mens({x: 210 + 40 * i, y: 170, k: y > .5 && i !== 1 ? GR : BR, m: .9}) + kruis(210 + 40 * i, 70, i !== 1 ? y : 0); })});

maak('or-fluister', {naam: 'Een zin doorfluisteren', h: 190, scenes: [
  ['Het eerste kind fluistert: de kat slaapt.', {n: 0, t: 0}], ['Het derde kind hoort: het gat gaapt.', {n: 2, t: 0}], ['Het laatste kind hoort: de jas past.', {n: 4, t: 0}], ['Wil je weten wat er echt gezegd is? Ga terug naar de eerste.', {n: 0, t: 1}]],
teken: s => grond(150) + rij(5, i => mens({x: 40 + 70 * i, y: 150, k: KL[i]})) + wolk(klem((40 + 70 * s.n - 78) / 204) * 204 + 78, 34, ['de kat slaapt', 'de kat gaapt', 'het gat gaapt', 'het gat past', 'de jas past'][Math.round(s.n)], {px: 40 + 70 * s.n, py: 74}) + pijl(310, 174, 50, 174, {v: s.t, r: BR, d: 4})});

maak('or-kopie', {naam: 'Overschrijven of kopiëren', h: 190, scenes: [
  ['Eén leerling schrijft over. De ander zet het apparaat klaar.', {a: 1, b: 0}], ['De schrijver heeft er nu twee. Het apparaat start net.', {a: 2, b: 1}], ['Kort daarna is de stapel uit het apparaat veel hoger.', {a: 3, b: 12}]],
teken: s => grond(160) + mens({x: 40, y: 160, k: BL, arm: [-12, 60]}) + rij(3, i => R(80, 148 - 12 * i, 50, 10, {k: '#fff', v: aan(s.a, i)})) + R(200, 100, 70, 60, {k: GR}) + R(208, 88, 54, 12, {k: LL}) + rij(12, i => R(284, 150 - 10 * i, 50, 9, {k: '#fff', v: aan(s.b, i), d: 1.4})) + T(90, 184, 'met de hand', {m: 15}) + T(270, 184, 'apparaat', {m: 15})});

maak('or-emmer', {naam: 'De druppel die de emmer laat overlopen', h: 200, scenes: [
  ['De emmer loopt langzaam vol: vervolging, duur brood, weinig inspraak.', {h: .6, d: 0, o: 0}], ['Hij is bijna vol. Dat zijn de oorzaken.', {h: .96, d: 0, o: 0}], ['Eén druppel komt erbij. Dat is de aanleiding.', {h: .96, d: 1, o: 0}], ['De emmer loopt over. Dat is het gevolg.', {h: 1, d: 0, o: 1}]],
teken: s => R(124, 176 - 100 * s.h, 112, 100 * s.h, {k: WA, r: false}) + P('M112 70L124 176H236L248 70', {d: 4}) + P('M180 22Q168 42 180 46Q192 42 180 22Z', {k: BL, v: s.d}) + G(s.o, P('M112 70Q98 80 100 170M248 70Q262 80 260 170', {r: WA, d: 9}) + P('M70 184H290', {r: WA, d: 9})) + T(180, 140, s.o > .5 ? 'gevolg' : 'oorzaken', {m: 16}) + T(252, 42, 'aanleiding', {m: 15, v: s.d})});

maak('or-straf', {naam: 'Harde straf maakt mensen boos', h: 190, scenes: [
  ['Een paar mensen protesteren.', {n: 1, s: 0}], ['De koning straft hard, ook mensen die niets deden.', {n: 1, s: 1}], ['Nu worden ook de anderen boos.', {n: 5, s: 0}]],
teken: s => grond() + mens({x: 50, y: 160, k: GEEL, arm: [-12, 12 + 70 * s.s]}) + P('M40 90l4 -12 6 8 6 -8 4 12Z', {k: GEEL}) + T(50, 60, 'koning', {m: 15}) + pijl(88, 116, 140, 116, {v: s.s, r: BR, d: 5}) + T(122, 100, 'straf', {v: s.s, m: 15}) + rij(5, i => { const b = aan(s.n, i); return mens({x: 170 + 40 * i, y: 160, k: b > .5 ? BR : GR, arm: [-12, 12 + 130 * b]}); })});

maak('or-bad', {naam: 'Een bootje in de badkuip', h: 190, scenes: [
  ['De badkuip is leeg. Het bootje staat vast op de bodem.', {h: 0}], ['Er komt water bij, maar nog te weinig.', {h: .25}], ['Nu staat er genoeg water. Het bootje drijft.', {h: .75}]],
teken: s => { const y = 156 - 84 * s.h, b = Math.min(150, y + 12); return R(64, y, 232, 156 - y, {k: WA, r: false}) + P('M50 60Q56 160 84 160H276Q304 160 310 60', {d: 4}) + P(`M${150 + 60 * klem(s.h - .3)} ${b - 16}h60l-10 16h-40Z`, {k: LB}) + P(`M${180 + 60 * klem(s.h - .3)} ${b - 16}v-36l22 30h-22`, {k: '#fff'}) + L(286, 30, 286, y, {r: WA, d: 7, v: s.h > .01 && s.h < .74 ? 1 : 0}) + P('M300 34H280V44', {d: 6}); }});

maak('or-aanvoerder', {naam: 'Een team kiest een nieuwe aanvoerder', h: 190, scenes: [
  ['De aanvoerder moet voor het team zorgen.', {a: 0, b: 0}], ['Hij doet het niet. Hij straft het team juist.', {a: 1, b: 0}], ['Het team zegt: jij bent onze aanvoerder niet meer.', {a: 1, b: 1}]],
teken: s => grond() + rij(4, i => mens({x: 40 + 40 * i, y: 160, k: BL, arm: [-12, 12 + 110 * s.b]})) + mens({x: 230 + 80 * s.b, y: 160, k: s.b > .5 ? GR : BR, arm: [-12 - 70 * s.a * (1 - s.b), 12]}) + T(230 + 70 * s.b, 60, 'aanvoerder', {m: 15}) + kruis(310, 34, s.b)});

maak('or-pizza', {naam: 'Zeven vrienden kiezen een pizza', h: 190, scenes: [
  ['Zeven vrienden kiezen samen één pizza.', {n: 0, z: 0}], ['Zes zeggen ja. Eén zegt nee. Het gaat niet door.', {n: 1, z: 0}], ['Ze praten verder en kiezen iets anders. Nu zegt iedereen ja.', {n: 1, z: 1}]],
teken: s => grond() + rij(7, i => { const x = 36 + 48 * i; return mens({x, y: 160, k: KL[i % 5], m: .9}) + (i === 4 ? kruis(x, 66, s.n * (1 - s.z)) + vink(x, 66, s.z) : vink(x, 66, s.n)); }) + C(180, 26, 18, {k: s.z > .5 ? '#d98a5a' : GEEL}) + L(180, 8, 180, 44) + L(162, 26, 198, 26)});

maak('or-eieren', {naam: 'Eieren in één mand of in tien mandjes', h: 200, scenes: [
  ['Links liggen tien eieren in één mand. Rechts ligt er één in elk mandje.', {v: 0}], ['Er valt één mand om.', {v: 1}], ['Links ben je alles kwijt. Rechts maar één ei.', {v: 1, t: 1}]],
teken: s => { const mand = (x, y, b) => P(`M${x - b} ${y - b * .7}L${x - b * .8} ${y}H${x + b * .8}L${x + b} ${y - b * .7}Z`, {k: '#c9a266'}); return L(170, 16, 170, 176, {r: GR}) + G(1 - s.v, rij(10, i => C(52 + 15 * (i % 5), 116 - 14 * Math.floor(i / 5), 8, {k: '#fff'})) + mand(82, 160, 56)) + G(s.v, P('M30 160L70 160L74 110L34 100Z', {k: '#c9a266'}) + rij(5, i => P(`M${84 + 16 * i} 160q6 -10 14 0Z`, {k: GEEL}))) + rij(10, i => { const x = 196 + 34 * (i % 5), y = 90 + 66 * Math.floor(i / 5); return i === 7 ? G(1 - s.v, C(x, y - 13, 7, {k: '#fff'}) + mand(x, y, 13)) + G(s.v, P(`M${x - 12} ${y}q8 -10 18 0Z`, {k: GEEL})) : C(x, y - 13, 7, {k: '#fff'}) + mand(x, y, 13); }) + T(82, 188, s.t ? '0 over' : '', {m: 17}) + T(264, 188, s.t ? '9 over' : '', {m: 17}); }});

maak('or-schuil', {naam: 'Een kerk verstopt achter een gewone gevel', h: 210, scenes: [
  ['Van buiten zie je een gewoon huis.', {o: 0}], ['Kijk eens door de muur. Op zolder zit een kerk.', {o: 1}], ['Zolang je er buiten niets van ziet, mag het.', {o: 0}]],
teken: s => P('M100 200V80H112V62H126V44H142V28H218V44H234V62H248V80H260V200Z', {k: LB, d: 3}) + G(1 - s.o, rij(3, i => R(122 + 44 * i, 92, 28, 34, {k: LL}))) + G(s.o, R(112, 62, 136, 72, {k: '#fff'}) + L(180, 70, 180, 98, {r: BR, d: 4}) + L(170, 80, 190, 80, {r: BR, d: 4}) + rij(4, i => mens({x: 130 + 34 * i, y: 132, k: KL[i], m: .5}))) + R(166, 156, 28, 44, {k: BR}) + R(120, 146, 30, 30, {k: LL}) + R(210, 146, 30, 30, {k: LL}) + L(40, 200, 320, 200, {d: 3}) + mens({x: 60, y: 200, k: BL, m: .9})});

maak('or-weeg', {naam: 'Een weegschaal met feiten', h: 200, scenes: [
  ['Leg links een feit dat de stelling steunt.', {l: 1, r: 0}], ['Leg rechts een feit dat haar tegenspreekt.', {l: 1, r: 1}], ['Zoek verder. Er is nog een feit tegen.', {l: 1, r: 2}], ['Pas nu geef je een oordeel: de stelling klopt maar voor een deel.', {l: 1, r: 2, o: 1}]],
teken: s => { const k = 14 * (s.r - s.l), yl = 60 - k, yr = 60 + k; return L(180, 40, 180, 180, {d: 5}) + L(130, 182, 230, 182, {d: 5}) + L(80, yl, 280, yr, {d: 5}) + P(`M40 ${yl + 60}H120L106 ${yl + 74}H54Z`, {k: GR}) + P(`M240 ${yr + 60}H320L306 ${yr + 74}H254Z`, {k: GR}) + L(80, yl, 44, yl + 60) + L(80, yl, 116, yl + 60) + L(280, yr, 244, yr + 60) + L(280, yr, 316, yr + 60) + R(64, yl + 38, 32, 22, {k: LL, v: s.l}) + R(248, yr + 38, 30, 22, {k: GEEL, v: klem(s.r)}) + R(282, yr + 38, 30, 22, {k: GEEL, v: klem(s.r - 1)}) + T(80, 26, 'steunt', {m: 15}) + T(280, 26, 'spreekt tegen', {m: 15}) + T(180, 26, 'deels', {m: 17, v: s.o || 0}); }});
