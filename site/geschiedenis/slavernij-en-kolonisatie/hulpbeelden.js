/* Animaties onder de hulpknoppen van Slavernij en kolonisatie (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. Sober: geen mensen in dwang in beeld. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, pijl, rij, maak, klem} = globalThis.SceneBeeld;
const BR = '#8a4826', BL = '#2f6db0', LB = '#e3b697', LL = '#a9c8ea', GEEL = '#ffd24d', GR = '#d5d0c6', GN = '#8fb56c', PA = '#f6f1e5';
const eiland = (x, y, b, k) => P(`M${x - b} ${y}Q${x - b * .7} ${y - 22} ${x} ${y - 20}T${x + b} ${y}Z`, {k});

maak('sk-baas', {naam: 'Wie beslist er in een kolonie en in een handelspost?', h: 190, scenes: [
  ['Eerst beslissen de bewoners zelf over hun land.', {v: 0, a: 0, b: 0}], ['In een kolonie beslist een land van ver weg. De bewoners wordt niets gevraagd.', {v: 1, a: 1, b: 0}], ['In een handelspost blijft het land zelf de baas. De handelaren zijn gast.', {v: 1, a: 0, b: 1}]],
teken: s => R(0, 0, 360, 190, {k: '#dcebf0', r: false, rx: 0}) + eiland(66, 90, 56, LL) + T(66, 112, 'Nederland') + eiland(266, 130, 84, PA) + rij(3, i => mens({x: 226 + 40 * i, y: 126, k: GN, m: .5})) + T(266, 154, 'bewoners') + pijl(122, 74, 190, 92, {v: s.a, r: BR, d: 5}) + T(176, 62, 'regels', {v: s.a}) + pijl(190, 92, 122, 74, {v: s.b, r: BL, d: 5}) + T(176, 62, 'regels', {v: s.b})});

maak('sk-monopolie', {naam: 'Eén verkoper bepaalt de prijs', h: 190, scenes: [
  ['Drie kooplieden verkopen kaneel. Is de een te duur, dan ga je naar de ander.', {n: 0, p: 0}], ['Een bedrijf jaagt de anderen weg.', {n: 1, p: 0}], ['Nu is er één verkoper over. Die kan veel meer vragen.', {n: 1, p: 1}]],
teken: s => L(8, 150, 352, 150, {d: 3}) + rij(3, i => G(i === 1 ? 1 : 1 - s.n, R(30 + 110 * i, 92, 80, 58, {k: i === 1 ? LB : PA}) + P(`M${24 + 110 * i} 92L${36 + 110 * i} 66H${104 + 110 * i}L${116 + 110 * i} 92Z`, {k: i === 1 ? BR : LL}) + (i === 1 ? '' : T(70 + 110 * i, 127, 'prijs 2')))) + T(180, 127, s.p > .5 ? 'prijs 10' : 'prijs 2', {m: s.p > .5 ? 18 : 15}) + T(180, 178, s.p > .5 ? 'monopolie' : '', {k: BR, m: 17})});

maak('sk-routes', {naam: 'Drie routes op een eenvoudige kaart', h: 210, scenes: [
  ['Van Nederland naar West-Afrika gaan stoffen, ijzer, drank en wapens.', {a: 1, b: 0, c: 0}], ['Van West-Afrika naar Amerika zijn mensen aan boord. Zij worden gedwongen.', {a: 1, b: 1, c: 0}], ['Van Amerika naar Nederland gaan suiker, koffie en tabak.', {a: 1, b: 1, c: 1}]],
teken: s => R(0, 0, 360, 210, {k: '#dcebf0', r: false, rx: 0}) + eiland(270, 48, 60, LL) + T(270, 66, 'Nederland') + eiland(286, 170, 62, PA) + T(286, 190, 'West-Afrika') + eiland(70, 150, 60, PA) + T(70, 170, 'Amerika') + pijl(290, 76, 292, 144, {groei: s.a, v: s.a, r: BL, d: 4}) + T(284, 116, 'spullen', {a: 'end', v: s.a}) + pijl(222, 164, 136, 154, {groei: s.b, v: s.b, r: BR, d: 5}) + T(180, 184, 'mensen', {v: s.b, k: BR, m: 16}) + pijl(98, 122, 206, 50, {groei: s.c, v: s.c, r: BL, d: 4}) + T(126, 72, 'suiker', {v: s.c})});

maak('sk-suiker', {naam: 'De weg van het suikerriet over de plantage', h: 170, scenes: [
  ['Op het veld kappen mensen het riet.', {x: 0}], ['In de molen persen rollen het sap eruit.', {x: 1}], ['In het kookhuis wordt het sap gekookt tot suiker.', {x: 2}], ['Vaten suiker gaan met de boot weg.', {x: 3}]],
teken: s => rij(4, i => R(8 + 88 * i, 60, 80, 56, {k: [GN, LB, GEEL, LL][i], d: Math.round(s.x) === i ? 4 : 2}) + T(48 + 88 * i, 94, ['veld', 'molen', 'kookhuis', 'rivier'][i], {m: 16})) + pijl(48 + 88 * s.x, 20, 48 + 88 * s.x, 54, {r: BR, d: 5}) + T(Math.max(40, Math.min(310, 48 + 88 * s.x)), 142, ['riet', 'sap', 'suiker', 'vaten'][Math.round(s.x)], {m: 17, k: BR})});

maak('sk-kader', {naam: 'Een kader om een deel van de plantage', h: 200, scenes: [
  ['De schilder kiest een klein stukje: bomen en lucht.', {u: 0}], ['Maak het kader groter. Dan zie je het huis en de molen.', {u: .5}], ['Nog groter. Nu zie je ook de huizen van de tot slaaf gemaakte mensen.', {u: 1}]],
teken: s => { const b = 90 + 256 * s.u, x = 8; return R(0, 0, 360, 200, {k: '#e7efda', r: false, rx: 0}) + rij(2, i => L(34 + 36 * i, 150, 34 + 36 * i, 100, {d: 6, r: '#7a5a35'}) + C(34 + 36 * i, 88, 20, {k: GN})) + R(120, 96, 60, 54, {k: LB}) + P('M114 96L150 70L186 96Z', {k: BR}) + T(150, 128, 'huis', {m: 14}) + rij(4, i => R(212 + 34 * i, 122, 26, 28, {k: PA}) + P(`M${208 + 34 * i} 122L${225 + 34 * i} 104L${242 + 34 * i} 122Z`, {k: '#a98a55'})) + R(x + b, 0, 360 - x - b, 200, {k: '#4a5568', r: false, rx: 0, v: .82}) + R(x, 30, b, 144, {k: 'none', r: BR, d: 5}); }});

maak('sk-bos', {naam: 'Waarom het leger de marrons niet versloeg', h: 200, scenes: [
  ['De dorpen lagen diep in het bos, achter moerassen.', {l: 0, w: 0, v: 0}], ['Het leger kende de weg niet. Soldaten werden ziek en moe.', {l: 1, w: 0, v: 0}], ['Marrons kenden elk pad. Zij verplaatsten hun dorp als dat nodig was.', {l: .3, w: 1, v: 0}], ['De kolonie sloot vrede. De marrons bleven vrij.', {l: 0, w: 1, v: 1}]],
teken: s => R(0, 0, 360, 200, {k: '#dfead0', r: false, rx: 0}) + R(0, 0, 70, 200, {k: PA, r: false, rx: 0}) + T(36, 186, 'kolonie', {m: 14}) + rij(16, i => C(112 + 34 * (i % 8), 44 + 104 * Math.floor(i / 8) + 10 * (i % 2), 18, {k: GN, d: 1.4})) + G(1, R(-13, -10, 26, 20, {k: '#c9a57a'}) + P('M-18 -10L0 -26L18 -10Z', {k: '#a98a55'}), `translate(${220 + 90 * s.w} 106)`) + pijl(56, 104, 60 + 100 * s.l, 104, {r: BR, d: 5, v: klem(s.l * 3)}) + T(200, 186, 'vrede in 1760', {v: s.v, k: '#17703f', m: 18})});

maak('sk-nieuws', {naam: 'Tijdlijn van opstanden rond 1800', h: 180, scenes: [
  ['1791: op Haïti begint een grote opstand.', {n: 1}], ['1794: Frankrijk schaft de slavernij af.', {n: 2}], ['1795: Tula hoort dat en eist op Curaçao ook vrijheid.', {n: 3}], ['1804: Haïti is een vrij land.', {n: 4}]],
teken: s => L(16, 100, 344, 100, {d: 3}) + rij(4, i => { const x = [40, 122, 172, 320][i], v = klem(s.n - i); return C(x, 100, 9, {k: i === 2 ? BR : GEEL, v}) + T(x, i % 2 ? 82 : 132, ['1791', '1794', '1795', '1804'][i], {v, m: 16}) + T(x, i % 2 ? 62 : 154, ['Haïti', 'Frankrijk', 'Curaçao', 'vrij'][i], {v, m: 15, k: BR}); })});

maak('sk-geld', {naam: 'Wie kreeg geld bij de afschaffing?', h: 190, scenes: [
  ['De staat heeft geld klaarliggen voor de afschaffing.', {a: 0, b: 0}], ['Elke eigenaar in Suriname krijgt 300 gulden per persoon die vrijkomt.', {a: 1, b: 0}], ['De mensen die vrijkomen, krijgen niets.', {a: 1, b: 1}]],
teken: s => R(130, 14, 100, 40, {k: LL}) + T(180, 40, 'de staat', {m: 16}) + R(16, 116, 130, 44, {k: LB}) + T(81, 143, 'eigenaren', {m: 16}) + R(214, 116, 130, 44, {k: '#fff'}) + T(279, 143, 'vrijgemaakten', {m: 16}) + pijl(156, 60, 92, 110, {groei: s.a, v: s.a, r: BR, d: 5}) + T(84, 82, '12 miljoen', {v: s.a}) + pijl(204, 60, 268, 110, {v: s.b, r: '#8b95a5', s: true}) + T(290, 82, '0 gulden', {v: s.b, m: 17})});
