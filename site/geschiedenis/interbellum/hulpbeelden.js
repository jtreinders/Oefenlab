/* Animaties onder de hulpknoppen van Interbellum en nazi-Duitsland (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js.
   Bij de vervolging van Joden staat met opzet geen animatie. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, wolk, kaartje, pijl, rij, vink, kruis, maak, klem, INKT} = globalThis.SceneBeeld;
const BR = '#8a4826', BL = '#2f6db0', LB = '#e3b697', LL = '#a9c8ea', GEEL = '#ffd24d', GR = '#d5d0c6', grond = (y = 160) => L(8, y, 352, y, {d: 3}), aan = (x, i) => klem(x - i);

maak('ib-straf', {naam: 'Winnaars bepalen de straf voor de verliezer', h: 190, scenes: [
  ['De winnaars zitten aan tafel. De verliezer staat buiten.', {n: 0, b: 0}],
  ['Zij schrijven de straf op.', {n: 4, b: 0}],
  ['De verliezer moet tekenen en blijft boos.', {n: 4, b: 1}]],
teken: s => grond() + rij(3, i => mens({x: 40 + 38 * i, y: 160, k: BL})) + R(150, 30, 90, 110) + rij(4, i => L(164, 52 + 22 * i, 164 + 62 * aan(s.n, i), 52 + 22 * i, {r: BR, d: 4, v: aan(s.n, i)})) + mens({x: 310, y: 160, k: BR, arm: [-12 - 50 * s.b, 12]}) + wolk(286, 40, 'Niet eerlijk!', {px: 308, py: 78, v: s.b})});

maak('ib-puzzel', {naam: 'Van drie grote stukken naar meer kleine', h: 190, scenes: [
  ['In 1914 liggen hier drie grote rijken.', {u: 0}],
  ['Na de oorlog vallen er stukken af.', {u: .5}],
  ['Daarvan komen nieuwe landen in het midden.', {u: 1}]],
teken: s => R(20, 30, 150 - 40 * s.u, 60, {k: LB}) + R(20, 96, 150 - 60 * s.u, 60, {k: GR}) + R(176 + 60 * s.u, 30, 164 - 60 * s.u, 126, {k: LL}) + T(70, 66, 'Duitsland') + T(56, 122, s.u > .5 ? 'rest' : 'Oostenrijk-', {m: 14}) + (s.u > .5 ? '' : T(66, 140, 'Hongarije', {m: 14})) + T(290, 98, 'Rusland') + G(s.u, R(116, 30, 114, 60, {k: GEEL}) + T(173, 66, 'Polen') + R(96, 96, 134, 60, {k: GEEL}) + T(163, 122, 'andere', {m: 14}) + T(163, 140, 'nieuwe landen', {m: 14})) + T(180, 182, s.u > .5 ? '1923' : '1914', {m: 17})});

maak('ib-strook', {naam: 'Een veilige strook tussen twee buren', h: 190, scenes: [
  ['Twee buren hebben gevochten.', {s: 0, x: 292}],
  ['Tussen hen komt een strook waar niemand een stok mag hebben.', {s: 1, x: 292}],
  ['Staat daar toch iemand met een stok, dan ben je gewaarschuwd.', {s: 1, x: 190}]],
teken: s => grond() + G(s.s, R(130, 150, 100, 20, {k: '#cfe0c0'}) + T(180, 186, 'geen wapens')) + mens({x: 60, y: 160, k: BL}) + mens({x: s.x, y: 160, k: BR, arm: [-70, 12]}) + L(s.x - 24, 138, s.x - 34, 98, {r: BR, d: 5}) + G(s.s * (s.x < 230 ? 1 : 0), T(180, 50, '!', {m: 40, k: BR}))});

maak('ib-kring', {naam: 'Een kring met afspraken', h: 190, scenes: [
  ['Bij ruzie praten we eerst. Dat is de afspraak.', {n: 1, w: 0, r: 0}],
  ['Maar de sterkste doet niet mee.', {n: 1, w: 1, r: 0}],
  ['En niemand kan ingrijpen als iemand toch vecht.', {n: 1, w: 1, r: 1}]],
teken: s => grond() + rij(5, i => mens({x: 40 + 44 * i, y: 160, k: i === 4 && s.r > .5 ? BR : BL, arm: i === 4 ? [-12 - 80 * s.r, 12] : [-12, 12]})) + mens({x: 312, y: 160, m: 1.25, k: GEEL, v: .35 + .65 * s.w}) + wolk(110, 40, 'Eerst praten.', {px: 110, py: 76, v: 1 - s.r}) + wolk(300, 30, 'Zonder mij.', {px: 312, py: 58, v: s.w}) + T(150, 60, 'Stop! Maar wie luistert?', {v: s.r, m: 14})});

maak('ib-raad', {naam: 'Kiezers, raad en leiding', h: 190, scenes: [
  ['De klas kiest een raad.', {a: 1, b: 0, c: 0}],
  ['De raad controleert de leiding.', {a: 1, b: 1, c: 0}],
  ['Zonder steun van de raad moet de leiding weg.', {a: 1, b: 1, c: 1}]],
teken: s => grond() + rij(4, i => mens({x: 26 + 26 * i, y: 160, k: BL, m: .8, arm: [-12, 160]})) + rij(2, i => mens({x: 176 + 26 * i, y: 160, k: BR})) + mens({x: 300 + 34 * s.c, y: 160, k: GEEL, v: 1 - .6 * s.c}) + pijl(118, 90, 160, 90, {v: s.a}) + pijl(216, 90, 280, 90, {v: s.b}) + T(66, 182, 'klas') + T(190, 182, 'raad') + T(306, 182, 'leiding')});

maak('ib-trainer', {naam: 'Een trainer geeft een ander de schuld', h: 190, scenes: [
  ['De ploeg verliest met 5-0.', {a: 0, b: 0}],
  ['De trainer geeft iemand anders de schuld.', {a: 1, b: 0}],
  ['De stand blijft 5-0. Het verhaal klopt dus niet.', {a: 1, b: 1}]],
teken: s => grond() + R(140, 16, 80, 44, {k: INKT}) + T(180, 47, '5 - 0', {m: 24, k: '#fff', halo: false}) + mens({x: 90, y: 160, k: BR, arm: [-12, 12 + 70 * s.a]}) + mens({x: 280, y: 160, k: BL}) + wolk(84, 48, 'Hij was het!', {px: 90, py: 78, v: s.a * (1 - s.b)}) + (s.b > .5 ? kruis(84, 48, 1, 1.4) : '') + T(280, 184, 'terreinknecht', {m: 14}) + T(90, 184, 'trainer', {m: 14})});

maak('ib-koek', {naam: 'Meer muntjes, evenveel koeken', h: 190, scenes: [
  ['Tien muntjes per leerling. Een koek kost één munt.', {n: 5, p: 0}],
  ['Iedereen krijgt er heel veel muntjes bij.', {n: 48, p: 0}],
  ['Er zijn nog evenveel koeken. Nu kost een koek honderd munten.', {n: 48, p: 1}]],
teken: s => rij(48, i => i < s.n ? C(26 + 17 * (i % 8), 150 - 20 * Math.floor(i / 8), 7.5, {k: GEEL, d: 1.6}) : '') + rij(3, i => C(230 + 44 * i, 110, 18, {k: '#d9a35c'}) + rij(3, j => C(224 + 44 * i + 6 * j, 106 + 5 * (j % 2), 2, {k: INKT}))) + kaartje(274, 158, s.p > .5 ? '100 munten' : '1 munt', {k: s.p > .5 ? LB : '#fff', m: 17})});

maak('ib-deur', {naam: 'Twee manieren om binnen te komen', h: 190, scenes: [
  ['1923: hij probeert met geweld binnen te komen.', {x: 100, o: 0}],
  ['Dat mislukt. Hij gaat naar de gevangenis.', {x: 40, o: 0}],
  ['Daarna kiest hij de gewone deur: verkiezingen. Zijn doel is nog hetzelfde.', {x: 214, o: 1}]],
teken: s => grond() + P('M150 160V60L230 24L310 60V160Z', {k: '#f4efe6', d: 3}) + T(230, 58, 'macht', {m: 17}) + R(204, 100, 52, 60, {k: s.o > .5 ? GEEL : GR}) + L(150, 100, 150, 140, {d: 7, r: BR}) + mens({x: s.x, y: 160, k: BR, arm: [-12, 12 + 70 * (1 - s.o)]}) + G(1 - s.o, s.x < 70 ? rij(4, i => L(18 + 15 * i, 74, 18 + 15 * i, 160, {d: 3})) : '') + T(230, 90, 'verkiezingen', {v: s.o, m: 14})});

maak('ib-rondje', {naam: 'Geld gaat in een rondje', h: 200, scenes: [
  ['De Verenigde Staten lenen geld aan Duitsland.', {n: 1, x: 0}],
  ['Duitsland betaalt Frankrijk en Groot-Brittannië.', {n: 2, x: 0}],
  ['Die betalen hun schuld aan de Verenigde Staten.', {n: 3, x: 0}],
  ['Stopt de lening, dan stopt alles.', {n: 3, x: 1}]],
teken: s => kaartje(180, 28, 'Verenigde Staten', {k: GEEL, b: 150}) + kaartje(284, 160, 'Duitsland', {k: LB, b: 110}) + kaartje(80, 160, 'Fr. en Brit.', {k: LL, b: 110}) + pijl(220, 46, 278, 138, {groei: aan(s.n, 0), v: 1 - .75 * s.x}) + pijl(224, 160, 142, 160, {groei: aan(s.n, 1), v: 1 - .75 * s.x}) + pijl(84, 138, 142, 46, {groei: aan(s.n, 2), v: 1 - .75 * s.x}) + (s.x > .5 ? kruis(249, 92, 1, 1.3) : '')});

maak('ib-plaatjes', {naam: 'De prijs van een plaatje stijgt en stort in', h: 190, scenes: [
  ['De prijs stijgt. Iedereen wil plaatjes kopen, ook met geleend geld.', {n: 5, t: 0}],
  ['Dan wil een groepje verkopen.', {n: 6, t: 0}],
  ['Iedereen verkoopt tegelijk. De prijs stort in, maar de schuld blijft.', {n: 8, t: 1}]],
teken: s => { const p = [[40, 140], [80, 126], [120, 108], [160, 84], [200, 56], [230, 38], [250, 60], [280, 120], [320, 150]], m = Math.floor(s.n), f = s.n - m, q = p.slice(0, m + 1); if (p[m + 1]) q.push([p[m][0] + f * (p[m + 1][0] - p[m][0]), p[m][1] + f * (p[m + 1][1] - p[m][1])]); return L(30, 20, 30, 164) + L(30, 164, 340, 164) + T(62, 30, 'prijs') + P('M' + q.map(x => x.map(z => z.toFixed(1)).join(' ')).join('L'), {r: BR, d: 5}) + C(...q.at(-1), 7, {k: GEEL}) + T(290, 80, 'schuld blijft', {v: s.t}); }});

maak('ib-brug', {naam: 'Vertrouwen als een brug', h: 190, scenes: [
  ['Met werk en eten vertrouwen mensen de democratie.', {n: 0, w: 0}],
  ['Er komen steeds meer werklozen. De brug wordt zwakker.', {n: 3, w: .5}],
  ['Sommigen zoeken een andere weg en geloven grote beloften.', {n: 5, w: 1}]],
teken: s => P(`M20 110Q180 ${110 + 46 * s.w} 340 110`, {r: BR, d: 9 - 5 * s.w}) + T(180, 176, 'vertrouwen in de democratie') + rij(5, i => { const x = 70 + 54 * i, y = 106 + 46 * s.w * (1 - ((x - 180) / 160) ** 2) * .5; return mens({x, y, m: .75, k: i < s.n ? GR : BL}); }) + wolk(262, 24, 'Ik los alles op!', {px: 330, py: 60, v: s.w})});

maak('ib-zondebok', {naam: 'Een groep krijgt zonder bewijs de schuld', h: 190, scenes: [
  ['Er is iets kapot. Niemand weet hoe het komt.', {w: 0, e: 0}],
  ['Zonder bewijs wijst iemand naar één persoon.', {w: 1, e: 0}],
  ['De echte oorzaak is iets anders. Maar daar kijkt nu niemand naar.', {w: 1, e: 1}]],
teken: s => grond() + rij(3, i => mens({x: 40 + 40 * i, y: 160, k: BR, arm: [-12, 12 + 70 * s.w]})) + mens({x: 300, y: 160, k: BL}) + P('M176 160l6 -30h26l6 30z', {k: GR}) + P('M195 130l-6 12l9 6l-7 12', {r: INKT, d: 2}) + G(s.e, T(195, 104, 'crisis', {m: 17}) + pijl(195, 110, 195, 126)) + T(195, 182, '?', {v: 1 - s.w, m: 18}) + wolk(96, 36, 'Zijn schuld!', {px: 110, py: 76, v: s.w * (1 - s.e)})});

maak('ib-stoel', {naam: 'Een tafel verliest poot na poot', h: 190, scenes: [
  ['Deze tafel staat stevig.', {n: 0, z: 0}],
  ['Eén poot weg. Het lijkt nog mee te vallen.', {n: 1, z: .1}],
  ['Weer een poot weg. Hij wordt scheef.', {n: 2, z: .35}],
  ['Nu ligt alles op de grond.', {n: 5, z: 1}]],
teken: s => grond() + rij(5, i => { const v = 1 - aan(s.n, i), x = [290, 235, 180, 125, 70][i]; return R(x - 7, 74, 14, 86, {k: LB, v}); }) + G(1, R(44, -8, 272, 16, {k: LL}) + T(180, -18, 'vrijheid', {m: 18}), `translate(0 ${66 + 86 * s.z}) rotate(${s.z < .9 ? 14 * s.z : 0} 60 0)`)});

maak('ib-stil', {naam: 'Mensen worden stil van angst', h: 190, scenes: [
  ['Mensen zeggen wat ze vinden.', {v: 1, w: 1}],
  ['Eén van hen wordt opgepakt.', {v: .3, w: 0}],
  ['Nu houdt iedereen zijn mond.', {v: 0, w: 0}]],
teken: s => grond() + rij(5, i => mens({x: 50 + 65 * i, y: 160, k: BL, v: i === 2 ? s.w : 1}) + (i === 2 ? '' : wolk(50 + 65 * i, 44, '...', {px: 50 + 65 * i, py: 76, v: s.v}))) + wolk(180, 44, 'Nee!', {px: 180, py: 76, v: s.w}) + R(160, 78, 40, 82, {k: 'none', s: true, v: 1 - s.w})});

maak('ib-kanaal', {naam: 'Vijf schermen, waarvan er één overblijft', h: 180, scenes: [
  ['Je kunt kiezen uit vijf kanalen.', {n: 0, z: 0}],
  ['Vier worden uitgezet. Dat is censuur.', {n: 4, z: 0}],
  ['Het laatste zegt steeds hetzelfde. Dat is propaganda.', {n: 4, z: 1}]],
teken: s => rij(5, i => { const uit = aan(s.n, i), x = 14 + 68 * i; return R(x, 50, 58, 46, {k: i === 4 ? GEEL : uit > .5 ? '#5b6472' : LL}) + L(x + 14, 104, x + 44, 104, {d: 4}) + (i === 4 ? '' : T(x + 29, 79, uit > .5 ? 'uit' : 'aan', {m: 14, k: uit > .5 ? '#fff' : INKT, halo: false})); }) + T(315, 79, 'aan', {m: 14, halo: false}) + G(s.z, wolk(200, 145, 'De leider heeft altijd gelijk!', {px: 306, py: 108}))});

maak('ib-fabriek', {naam: 'Een fabriek gaat van fietsen naar tanks', h: 190, scenes: [
  ['De fabriek staat stil. Er is geen werk.', {w: 0, t: 0}],
  ['Er komen opdrachten voor tanks. Er is weer werk.', {w: 1, t: .5}],
  ['Maar waar zijn al die tanks voor?', {w: 1, t: 1}]],
teken: s => grond() + P('M20 160V80L56 58V80L92 58V80L128 58V160Z', {k: LB}) + rij(3, i => mens({x: 150 + 22 * i, y: 160, m: .7, k: BL, v: .25 + .75 * s.w})) + rij(3, i => { const x = 232 + 40 * i, v = aan(s.t * 3, i); return P(`M${x} 160q-6 -14 4 -14h24q10 0 4 14zM${x + 8} 146v-9h12v9M${x + 20} 141h16`, {k: GR, v}); }) + T(270, 90, '?', {v: s.t > .9 ? 1 : 0, m: 40, k: BR})});

maak('ib-koekje', {naam: 'Iemand pakt steeds meer koekjes', h: 190, scenes: [
  ['Hij pakt één koekje. Jij zegt niets.', {n: 1}],
  ['Hij pakt er nog twee. Je hoopt dat het nu stopt.', {n: 3}],
  ['Hij gaat door. Want hij merkte dat het mag.', {n: 5}]],
teken: s => grond() + mens({x: 50, y: 160, k: BL}) + mens({x: 310, y: 160, k: BR, arm: [-70, 12]}) + P('M110 128h84l-10 12h-64z', {k: '#fff'}) + rij(5, i => { const u = aan(s.n, i); return C(122 + 15 * i + (232 + 12 * i - 122 - 15 * i) * u, 121 + 26 * u, 7, {k: '#d9a35c', d: 1.6}); }) + wolk(64, 40, 'Laat maar...', {px: 52, py: 78, v: s.n < 4 ? 1 : 0}) + wolk(64, 40, 'Stop!', {px: 52, py: 78, v: s.n > 4.5 ? 1 : 0})});

maak('ib-grond', {naam: 'De grond krijgt een nieuwe baas', h: 190, scenes: [
  ['Eén man heeft alle grond. De anderen werken voor hem.', {a: 1, b: 0, c: 0}],
  ['Het idee: iedereen krijgt een gelijk deel.', {a: 0, b: 1, c: 0}],
  ['In het echt besliste de partij over alle grond.', {a: 0, b: 0, c: 1}]],
teken: s => rij(4, i => R(20 + 82 * i, 130, 74, 40, {k: s.b > .5 ? [LL, LB, GEEL, '#dfe9f5'][i] : '#cfe0c0'}) + mens({x: 57 + 82 * i, y: 150, k: BL, m: .75})) + mens({x: 180, y: 74, k: BR, m: .8, v: s.a}) + G(s.c, kaartje(180, 40, 'de partij', {k: LB, m: 18, h: 40, b: 130})) + rij(4, i => pijl(180, 64 + 14 * s.a, 57 + 82 * i, 88, {v: Math.max(s.a, s.c), d: 2})) + T(180, 60, 'ieder een deel', {v: s.b, m: 17})});

maak('ib-spijkers', {naam: 'Het plan bepaalt wat er wordt gemaakt', h: 190, scenes: [
  ['Een kantoor bepaalt: maak spijkers.', {n: 0, v: 0}],
  ['De fabriek maakt precies wat er in het plan staat.', {n: 30, v: 0}],
  ['Maar de mensen hadden schoenen nodig.', {n: 30, v: 1}]],
teken: s => grond() + R(16, 20, 84, 60, {k: '#fffdf6'}) + T(58, 42, 'plan', {m: 16}) + T(58, 64, 'spijkers', {m: 14}) + pijl(58, 86, 58, 112) + P('M20 160V120L46 104V120L72 104V120L98 104V160Z', {k: LB}) + rij(30, i => i < s.n ? P(`M${120 + 11 * (i % 10)} ${154 - 22 * Math.floor(i / 10)}v-14m-3 0h6`, {d: 2}) : '') + mens({x: 300, y: 160, k: BL}) + wolk(284, 42, 'En schoenen?', {px: 298, py: 78, v: s.v})});

maak('ib-weg', {naam: 'Op een foto verdwijnen steeds meer mensen', h: 190, scenes: [
  ['Vijf mensen op een foto.', {n: 0}],
  ['Eén valt in ongenade. Hij wordt van de foto gehaald.', {n: 1}],
  ['Daarna nog meer. Iedereen kan de volgende zijn.', {n: 4}]],
teken: s => R(40, 24, 280, 130, {k: '#f1eeea', d: 4}) + rij(5, i => { const o = [3, 0, 9, 1, 2][i]; return mens({x: 76 + 52 * i, y: 144, k: i === 2 ? BR : BL, v: i === 2 ? 1 : 1 - aan(s.n, o)}); }) + T(180, 180, `nog ${5 - Math.round(s.n)} op de foto`)});

maak('ib-totaal', {naam: 'De staat zit overal in', h: 190, scenes: [
  ['School, werk, sport en thuis: elk een eigen plek.', {n: 0}],
  ['De staat neemt school en werk over.', {n: 2}],
  ['Dan ook sport en thuis. Er blijft geen vrije plek over.', {n: 4}]],
teken: s => ['school', 'werk', 'sport', 'thuis'].map((t, i) => { const x = 16 + 84 * i, v = aan(s.n, i); return R(x, 66, 76, 80, {k: v > .5 ? LB : '#fff'}) + P(`M${x - 4} 66L${x + 38} 36L${x + 80} 66Z`, {k: v > .5 ? BR : LL}) + T(x + 38, 100, t) + T(x + 38, 128, 'staat', {v, m: 14, k: BR}); }).join('')});

maak('ib-rij', {naam: 'In de rij voor een stempel', h: 190, scenes: [
  ['Vandaag sta je in de rij.', {x: 0, n: 1}],
  ['Je krijgt een stempel op je kaart.', {x: 60, n: 2}],
  ['Morgen sta je er weer. En overmorgen ook.', {x: 0, n: 6}]],
teken: s => grond() + rij(5, i => mens({x: 30 + 38 * i + s.x * .3, y: 160, k: i === 4 ? BR : BL})) + R(232, 126, 56, 34, {k: GR}) + mens({x: 262, y: 128, k: GEEL, m: .8}) + R(296, 20, 58, 92, {k: '#fffdf6'}) + rij(6, i => i < Math.round(s.n) ? C(312 + 26 * (i % 2), 40 + 26 * Math.floor(i / 2), 8, {k: 'none', r: BR, d: 3}) : '')});

maak('ib-sloot', {naam: 'Een sloot graven met scheppen', h: 190, scenes: [
  ['Een machine graaft een sloot in één dag.', {m: 1, d: 0, u: 0}],
  ['Toch graven de mannen met de hand.', {m: 0, d: 3, u: .4}],
  ['Het doel was ook: werken voor je steun.', {m: 0, d: 7, u: 1}]],
teken: s => P(`M8 130H60V${130 + 40 * Math.max(s.u, 0)}H${60 + 230 * s.u + 1}V130H352V188H8Z`, {k: '#c9a983'}) + G(s.m, R(190, 86, 60, 30, {k: GEEL}) + C(204, 122, 9, {k: GR}) + C(238, 122, 9, {k: GR}) + P('M190 92L150 60L130 104', {d: 5})) + G(1 - s.m, rij(4, i => mens({x: 110 + 62 * i, y: 130 + (102 + 62 * i < 60 + 230 * s.u ? 40 * s.u : 0), k: BL, m: .85, arm: [30, 50], buk: 16}))) + T(180, 30, s.d < 1 ? '1 dag' : `dag ${Math.round(s.d)}`, {m: 18})});

maak('ib-spiraal', {naam: 'Iedereen geeft minder uit', h: 200, scenes: [
  ['Mensen krijgen minder loon.', {n: 1}],
  ['Dus kopen ze minder.', {n: 2}],
  ['Winkels en fabrieken verkopen minder.', {n: 3}],
  ['Er worden mensen ontslagen. En dan begint het opnieuw.', {n: 4}]],
teken: s => [['minder loon', 180, 26], ['minder kopen', 290, 96], ['minder verkoop', 180, 168], ['ontslag', 66, 96]].map(([t, x, y], i) => kaartje(x, y, t, {k: i % 2 ? LL : LB, b: 126, h: 34, v: .25 + .75 * aan(s.n, i)})).join('') + pijl(246, 36, 288, 74, {groei: aan(s.n, 1)}) + pijl(288, 118, 246, 158, {groei: aan(s.n, 2)}) + pijl(114, 158, 70, 118, {groei: aan(s.n, 3)}) + pijl(70, 74, 114, 36, {v: s.n > 3.6 ? 1 : 0})});

maak('ib-spiegel', {naam: 'Van proteststem naar bezwaar', h: 190, scenes: [
  ['In 1935 stemmen boze mensen op een nieuwe partij.', {n: 8, w: 0}],
  ['Daarna zien ze beter waar die partij voor staat.', {n: 8, w: 1}],
  ['De helft stemt weer op een andere partij.', {n: 4, w: 1}]],
teken: s => grond() + rij(8, i => mens({x: 30 + 43 * i, y: 160, k: i < Math.round(s.n) ? BR : BL})) + G(1 - s.w, wolk(180, 40, 'Het moet anders!', {px: 160, py: 76})) + G(s.w, T(80, 36, 'geweld') + T(180, 36, 'steun aan Hitler') + T(290, 36, 'jodenhaat')) + T(180, 184, `${Math.round(s.n)} van de 100 kiezers`, {m: 14})});

maak('ib-stembus', {naam: 'Gekozen worden en zelf stemmen', h: 190, scenes: [
  ['1917: een vrouw mag gekozen worden. Dat is passief kiesrecht.', {p: 1, a: 0}],
  ['Maar zelf stemmen mag zij nog niet.', {p: 1, a: 0, k: 1}],
  ['1919: nu mag zij ook stemmen. Dat is actief kiesrecht.', {p: 1, a: 1, k: 0}]],
teken: s => grond() + mens({x: 80, y: 160, k: BR, haar: '#4a3426'}) + kaartje(80, 40, 'mag gekozen worden', {m: 14, k: LL}) + (s.p ? vink(80, 66) : '') + mens({x: 226, y: 160, k: BR, arm: [-12, 12 + 70 * s.a]}) + kaartje(270, 40, 'mag stemmen', {m: 14, k: LB}) + (s.a > .5 ? vink(270, 66) : s.k > .5 ? kruis(270, 66) : '') + R(256, 118, 60, 42, {k: GR}) + L(272, 122, 300, 122, {d: 4}) + (s.a > .1 ? R(278, 96 + 16 * s.a, 18, 14, {k: '#fff', v: s.a}) : '')});
