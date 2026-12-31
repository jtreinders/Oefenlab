/* Animaties onder de hulpknoppen van Eerste Wereldoorlog (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
const {T, P, L, R, C, G, mens, wolk, kaartje, pijl, rij, vink, kruis, maak, INKT} = globalThis.SceneBeeld;
const BR = '#8a4826', BL = '#2f6db0', LB = '#e3b697', LL = '#a9c8ea', GEEL = '#ffd24d', GR = '#d5d0c6', grond = (y = 160) => L(8, y, 352, y, {d: 3});
const hond = (x, y, k) => G(1, P('M-12 0V-10H8V0M-10 -10L-15 -17M8 -10L10 -18L18 -16L17 -11L8 -9', {k, d: 2.2}), `translate(${x} ${y})`);

maak('wo-beker', {naam: 'Een klas met oude ruzie en een beker die omvalt', h: 190, scenes: [
  ['Deze klas heeft al weken ruzie. Dat is de oorzaak.', {o: 1, b: 0, r: 0}],
  ['Nu valt er een beker om. Dat is de aanleiding.', {o: .25, b: 1, r: 0}],
  ['Iedereen begint te schreeuwen. Zonder de oude ruzie was dat niet gebeurd.', {o: 1, b: 1, r: 1}]],
teken: s => grond() + rij(4, i => mens({x: [50, 110, 250, 310][i], y: 160, k: i < 2 ? BR : BL, arm: i < 2 ? [-12, 12 + 70 * s.r] : [-12 - 70 * s.r, 12]})) + G(s.o, kaartje(80, 40, 'boos') + kaartje(280, 40, 'boos')) + R(150, 128, 60, 6, {k: GR}) + L(158, 134, 158, 160) + L(202, 134, 202, 160) + G(1, R(-7, -18, 14, 18, {k: GEEL, rx: 2}), `translate(180 127) rotate(${88 * s.b})`) + T(180, 184, s.r > .5 ? 'ruzie!' : s.b > .5 ? 'aanleiding' : 'oorzaak')});

maak('wo-honden', {naam: 'Twee buren nemen om de beurt een hond erbij', h: 190, scenes: [
  ['De ene buur koopt een hond.', {a: 1, b: 0}],
  ['De ander neemt er twee.', {a: 1, b: 2}],
  ['De eerste neemt er nog twee bij.', {a: 3, b: 2}],
  ['Zo gaat het door. Niemand voelt zich veiliger.', {a: 5, b: 5}]],
teken: s => grond() + L(180, 110, 180, 160, {d: 5}) + mens({x: 26, y: 160, k: BL}) + mens({x: 334, y: 160, k: BR}) + rij(5, i => (i < Math.round(s.a) ? hond(60 + 24 * (i % 5), 160 - 26 * (i % 2), LL) : '') + (i < Math.round(s.b) ? hond(204 + 24 * (i % 5), 160 - 26 * (i % 2), LB) : '')) + T(90, 40, `${Math.round(s.a)} ${Math.round(s.a) === 1 ? 'hond' : 'honden'}`, {m: 17}) + T(270, 40, `${Math.round(s.b)} honden`, {m: 17})});

maak('wo-clubs', {naam: 'Twee groepen fans', h: 190, scenes: [
  ['Trots zijn op je eigen club is prima.', {a: 1, b: 0, c: 0}],
  ['Maar nu zegt iemand: zij zijn allemaal slecht. Dat is een vijandbeeld.', {a: 0, b: 1, c: 0}],
  ['In het echt is iedereen in die groep anders.', {a: 0, b: 0, c: 1}]],
teken: s => grond() + rij(3, i => mens({x: 40 + 46 * i, y: 160, k: BL, arm: [-12, 12 + 120 * s.a]})) + rij(3, i => mens({x: 228 + 46 * i, y: 160, k: BR})) + G(s.a, wolk(86, 40, 'Hup, wij!', {px: 86, py: 76})) + G(s.b, wolk(130, 34, 'Zij zijn allemaal slecht!', {px: 100, py: 76}) + R(204, 70, 142, 94, {k: 'none', s: true})) + G(s.c, T(228, 66, 'aardig') + T(274, 48, 'druk') + T(320, 66, 'verlegen'))});

maak('wo-bord', {naam: 'Een bordspel waarvan bijna alle vakjes al verkocht zijn', h: 190, scenes: [
  ['Twee spelers kopen bijna alle vakjes.', {n: 14, d: 0, r: 0}],
  ['Een derde speler komt later. Er is bijna niets over.', {n: 14, d: 1, r: 0}],
  ['Nu wil hij vakjes van een ander. Dat geeft ruzie.', {n: 14, d: 2, r: 1}]],
teken: s => rij(16, i => { const x = 30 + 38 * (i % 4), y = 16 + 38 * Math.floor(i / 4); return R(x, y, 36, 36, {k: i < 14 ? (i % 3 ? LL : '#dfe9f5') : i - 14 < s.d - .5 ? LB : '#fff', rx: 3}); }) + mens({x: 280, y: 170, k: BR, arm: [-14 - 70 * s.r, 14], v: s.d > .3 ? 1 : 0}) + G(s.r, wolk(275, 40, 'Ik wil er meer!', {px: 280, py: 84}))});

maak('wo-touw', {naam: 'Drie vrienden aan één touw', h: 190, scenes: [
  ['Deze drie zitten aan elkaar vast. Ze helpen elkaar.', {x: 0}],
  ['Eén van hen krijgt ruzie en loopt naar voren.', {x: .5}],
  ['Het touw trekt de anderen mee.', {x: 1}]],
teken: s => { const a = 170 + 100 * s.x, b = 110 + 100 * Math.max(0, s.x * 1.4 - .4), c = 50 + 100 * Math.max(0, s.x * 1.6 - .6); return grond() + P(`M${c} 124Q${(c + b) / 2} ${140 - 14 * s.x} ${b} 124Q${(a + b) / 2} ${140 - 14 * s.x} ${a} 124`, {r: BR, d: 4}) + [c, b, a].map((x, i) => mens({x, y: 160, k: BL, arm: i === 2 ? [-12, 12 + 60 * s.x] : [-12, 12]})).join('') + mens({x: 328, y: 160, k: BR, arm: [-12 - 60 * s.x, 12]}); }});

maak('wo-eisen', {naam: 'Een brief met eisen', h: 190, scenes: [
  ['Eén man schoot. Maar Oostenrijk-Hongarije gaf een heel land de schuld.', {p: 0, v: 0}],
  ['Servië kreeg een lijst met zware eisen.', {p: 1, v: 0}],
  ['Servië zei bijna overal ja op, maar niet op alles. Toen begon de oorlog.', {p: 1, v: 1}]],
teken: s => grond() + mens({x: 50, y: 160, k: BR, arm: [-12, 12 + 60 * s.p]}) + mens({x: 310, y: 160, k: BL}) + T(78, 184, 'Oostenrijk-Hongarije', {m: 14}) + T(310, 184, 'Servië', {m: 14}) + G(s.p, R(130, 20, 100, 126, {k: '#fffdf6'}) + T(180, 42, 'eisen') + rij(5, i => L(146, 60 + 18 * i, 200, 60 + 18 * i, {r: '#6b6257'}))) + G(s.v, rij(5, i => i < 4 ? vink(216, 58 + 18 * i, 1, .7) : kruis(216, 58 + 18 * i, 1, .7)))});

maak('wo-domino', {naam: 'Dominostenen met namen van landen vallen om', h: 190, scenes: [
  ['Elke steen is een land. Ze staan dicht bij elkaar.', {n: 0}],
  ['Oostenrijk-Hongarije valt Servië aan.', {n: 1}],
  ['Rusland helpt Servië. Duitsland helpt Oostenrijk-Hongarije.', {n: 3}],
  ['Frankrijk en Groot-Brittannië volgen. Nu is het een grote oorlog.', {n: 5}]],
teken: s => grond(140) + ['O-H', 'RUS', 'DUI', 'FRA', 'GB'].map((t, i) => G(1, R(-9, -80, 18, 80, {k: [LB, LL, LB, LL, LL][i]}), `translate(${46 + 57 * i} 140) rotate(${54 * Math.max(0, Math.min(1, s.n - i))})`) + T(46 + 57 * i, 164, t)).join('')});

maak('wo-lijst', {naam: 'Een foto met een lijst eromheen laat niet alles zien', h: 190, scenes: [
  ['Op de foto lacht iedereen.', {u: 0}],
  ['Maar wat staat er naast de lijst?', {u: .5}],
  ['Ook mensen die bang of verdrietig zijn. Die staan niet op de foto.', {u: 1}]],
teken: s => grond() + rij(2, i => mens({x: 150 + 60 * i, y: 160, k: BL, arm: [-140, 140]})) + mens({x: 50, y: 160, k: BR, buk: 14, v: s.u}) + mens({x: 306, y: 160, k: BR, buk: -14, v: s.u}) + R(110, 50, 140, 116, {k: 'none', d: 6, r: INKT}) + T(180, 36, 'foto in de krant') + T(50, 60, 'bang', {v: s.u}) + T(306, 60, 'verdrietig', {v: s.u})});

maak('wo-twee', {naam: 'Een persoon tussen twee tegenstanders', h: 190, scenes: [
  ['Links staat een snelle tegenstander. Rechts is de ander nog niet klaar.', {x: 180, r: 320}],
  ['Eerst naar links. Dat moet heel snel.', {x: 110, r: 312}],
  ['Maar het duurt te lang. Rechts komt er al aan.', {x: 110, r: 190}]],
teken: s => grond() + mens({x: 60, y: 160, k: BL, arm: [-12, 60]}) + mens({x: s.x, y: 160, k: BR, arm: [-70, 40], been: [-20, 20]}) + mens({x: s.r, y: 160, k: BL, arm: [-50, 12], been: [-16, 16]}) + T(60, 184, 'Frankrijk') + T(s.r, 184, 'Rusland') + T(s.x < 170 ? 118 : s.x, 62, 'Duitsland')});

maak('wo-veld', {naam: 'Rennen over een open veld', h: 190, scenes: [
  ['Hier in de kuil ben je beschermd.', {x: 40, y: 178}],
  ['Op het open veld ziet iedereen je.', {x: 140, y: 146}],
  ['Het prikkeldraad houdt je tegen. Aan de overkant zit de ander veilig in een kuil.', {x: 206, y: 146}]],
teken: s => P('M0 146H20V180H62V146H298V180H340V146H360V190H0Z', {k: '#c9a983', d: 2.5}) + mens({x: 319, y: 178, k: BR, m: .8, arm: [-80, -60]}) + mens({x: s.x, y: s.y, k: BL, m: .8, arm: [-30, 40], been: s.x > 60 ? [-24, 24] : [-9, 9]}) + rij(4, i => C(232 + 14 * i, 134, 10, {k: 'none', d: 1.6})) + pijl(290, 128, 268 , 128, {v: s.x > 100 ? 1 : 0, d: 2.5})});

maak('wo-antwoord', {naam: 'Elk wapen krijgt een antwoord', h: 190, scenes: [
  ['Een mitrailleur houdt soldaten tegen.', {n: 1}],
  ['Het antwoord is een tank van staal.', {n: 2}],
  ['Gas zakt in de loopgraaf.', {n: 3}],
  ['Het antwoord is een gasmasker. Zo gaat het steeds verder.', {n: 4}]],
teken: s => [['mitrailleur', LB, 90, 50], ['tank', LL, 270, 50], ['gifgas', LB, 90, 130], ['gasmasker', LL, 270, 130]].map(([t, k, x, y], i) => kaartje(x, y, t, {k, b: 120, h: 42, m: 17, v: Math.max(0, Math.min(1, s.n - i))})).join('') + pijl(154, 50, 206, 50, {groei: Math.max(0, Math.min(1, s.n - 1))}) + pijl(154, 130, 206, 130, {groei: Math.max(0, Math.min(1, s.n - 3))})});

maak('wo-reclame', {naam: 'Een affiche en wat het weglaat', h: 190, scenes: [
  ['Dit affiche laat alleen iets moois zien.', {u: 0, v: 0}],
  ['Vraag: wat laat het weg?', {u: 1, v: 0}],
  ['Achter het affiche zit wat je niet te zien krijgt.', {u: 1, v: 1}]],
teken: s => G(s.v, R(190, 20, 150, 146, {k: '#f1eeea'}) + T(265, 60, 'modder') + T(265, 90, 'honger') + T(265, 120, 'gewonden') + T(265, 150, 'heimwee')) + R(30, 20, 150, 146, {k: '#fff7dc', d: 3}) + mens({x: 105, y: 142, k: BL, arm: [-12, 140]}) + T(105, 44, 'Word een held!') + G(s.u * (1 - s.v), T(265, 104, '?', {m: 60, k: BR}))});

maak('wo-achter', {naam: 'Achter één soldaat staan veel mensen die voor hem werken', h: 190, scenes: [
  ['Eén soldaat aan het front.', {n: 0}],
  ['Achter hem staan mensen die granaten en kleren maken.', {n: 3}],
  ['En mensen die eten verbouwen, treinen rijden en gewonden verzorgen.', {n: 6}]],
teken: s => grond() + mens({x: 322, y: 160, k: BL}) + T(322, 184, 'soldaat', {m: 14}) + ['fabriek', 'kleding', 'boer', 'trein', 'zorg', 'krant'].map((t, i) => { const v = Math.max(0, Math.min(1, s.n - i)); return mens({x: 270 - 47 * i, y: 160, k: BR, v}) + T(270 - 47 * i, i % 2 ? 184 : 66, t, {m: 14, v}); }).join('')});

maak('wo-trekken', {naam: 'Touwtrekken tussen twee ploegen', h: 190, scenes: [
  ['Twee ploegen trekken even hard.', {r: 1, u: 0, x: 0}],
  ['Rusland stapt eruit. Dat is een probleem voor de Geallieerden.', {r: 0, u: 0, x: 16}],
  ['De Verenigde Staten komen erbij, met verse krachten.', {r: 0, u: 1, x: -26}]],
teken: s => grond() + L(20, 122, 340, 122, {r: '#8a6a3a', d: 5}) + P(`M${180 + s.x} 122v22l-9 -5`, {r: BR, d: 3}) + rij(2, i => mens({x: 92 + 40 * i + s.x, y: 160, k: BL, arm: [60, 70], buk: -14})) + mens({x: 52 + s.x, y: 160, k: LL, arm: [60, 70], buk: -14, v: s.r}) + mens({x: 52 + s.x, y: 160, k: GEEL, arm: [60, 70], buk: -20, m: 1.15, v: s.u}) + rij(3, i => mens({x: 228 + 40 * i + s.x, y: 160, k: BR, arm: [-70, -60], buk: 14})) + T(52, 50, 'Rusland', {v: s.r}) + T(70, 50, 'Verenigde Staten', {v: s.u}) + T(100, 184, 'Geallieerden') + T(264, 184, 'Centralen')});

maak('wo-pauze', {naam: 'Eerst een wapenstilstand, daarna een vredesverdrag', h: 190, scenes: [
  ['11 november 1918: het schieten stopt. Dat is de wapenstilstand.', {a: 1, b: 0}],
  ['Daarna gaan de landen overleggen.', {a: 1, b: .3}],
  ['28 juni 1919: het contract is klaar. Dat is de vrede.', {a: 1, b: 1}]],
teken: s => G(s.a, R(30, 34, 120, 100, {k: LL}) + R(68, 56, 14, 56, {k: INKT, rx: 2}) + R(98, 56, 14, 56, {k: INKT, rx: 2}) + T(90, 160, 'wapenstilstand')) + pijl(158, 84, 200, 84) + G(s.b, R(212, 24, 116, 116, {k: '#fffdf6'}) + T(270, 48, 'verdrag') + rij(3, i => L(228, 66 + 16 * i, 312, 66 + 16 * i, {r: '#6b6257'})) + P('M270 128q8 -14 14 -2t14 -4', {r: BR, d: 3}) + T(270, 164, 'vrede'))});

maak('wo-midden', {naam: 'Iemand tussen twee ruziemakers', h: 190, scenes: [
  ['Twee vrienden hebben ruzie. Allebei vragen ze jou om hulp.', {n: 0, h: 0}],
  ['Jij zegt: ik doe niet mee.', {n: 1, h: 0}],
  ['Maar je let wel op dat niemand jouw kamer binnenkomt.', {n: 1, h: 1}]],
teken: s => grond() + mens({x: 50, y: 160, k: BL, arm: [-12, 70]}) + mens({x: 310, y: 160, k: BR, arm: [-70, 12]}) + mens({x: 180, y: 160, k: GEEL, arm: [-12 - 60 * s.h, 12 + 60 * s.h]}) + wolk(60, 38, 'Help mij!', {px: 52, py: 76, v: 1 - s.n}) + wolk(300, 38, 'Help mij!', {px: 308, py: 76, v: 1 - s.n}) + wolk(180, 38, 'Ik ben neutraal.', {px: 180, py: 76, v: s.n}) + G(s.h, R(120, 96, 120, 64, {k: 'none', r: INKT, s: true, d: 3}))});

maak('wo-zes', {naam: 'Zes inwoners en één vluchteling', h: 180, scenes: [
  ['Zes mensen in Nederland.', {x: 400}],
  ['Er komt één vluchteling bij.', {x: 318}],
  ['In een heel land was dat ongeveer een miljoen mensen.', {x: 318, t: 1}]],
teken: s => grond(150) + rij(6, i => mens({x: 34 + 42 * i, y: 150, k: BL})) + mens({x: s.x, y: 150, k: BR, arm: [-12, 20]}) + (s.x < 390 ? R(s.x + 10, 124, 22, 16, {k: LB}) : '') + T(140, 172, '6 miljoen inwoners', {v: s.t || 0}) + T(300, 60, '1 miljoen', {v: s.t || 0})});

maak('wo-ton', {naam: 'Een ton zonder bodem tussen de draden', h: 190, scenes: [
  ['Op deze draden staat 2000 volt. Aanraken is dodelijk.', {u: 0, x: 40}],
  ['Sommige mensen schoven een houten ton tussen de draden.', {u: 1, x: 90}],
  ['Hout geleidt bijna geen stroom. Zo kropen ze naar de andere kant.', {u: 1, x: 318}]],
teken: s => grond() + [180].map(x => L(x - 34, 34, x - 34, 160, {d: 5}) + L(x + 34, 34, x + 34, 160, {d: 5}) + rij(5, i => 46 + 24 * i > 104 && s.u > .5 ? '' : L(x - 34, 46 + 24 * i, x + 34, 46 + 24 * i, {r: BR, d: 2.5}))).join('') + G(s.u, C(180, 134, 25, {k: '#d9b98a', d: 4}) + C(180, 134, 18, {k: '#fff'})) + (s.x > 120 && s.x < 270 ? '' : mens({x: s.x, y: 160, k: BL, m: .8})) + P('M172 12l12 -6l-4 9l10 -1l-16 14l5 -11z', {k: GEEL, d: 1.6})});

maak('wo-taart', {naam: 'Een taart eerlijk verdelen met kaartjes', h: 190, scenes: [
  ['Er is te weinig voor iedereen om zoveel te pakken als hij wil.', {b: 0, s: 0}],
  ['Iedereen krijgt één kaartje.', {b: 1, s: 0}],
  ['Eén kaartje is goed voor één stuk. Zo krijgt iedereen iets.', {b: 1, s: 1}]],
teken: s => grond() + rij(6, i => mens({x: 40 + 56 * i, y: 160, k: BR, m: .85, arm: [-12, 12]}) + kaartje(40 + 56 * i, 178, 'bon', {m: 14, k: GEEL, v: s.b, h: 20})) + rij(6, i => { const a = i * Math.PI / 3, x = 180 + (40 + 56 * i - 180) * s.s, y = 48 + 30 * s.s; return P(`M${x} ${y}L${(x + 34 * Math.cos(a)).toFixed(1)} ${(y + 34 * Math.sin(a)).toFixed(1)}A34 34 0 0 1 ${(x + 34 * Math.cos(a + Math.PI / 3)).toFixed(1)} ${(y + 34 * Math.sin(a + Math.PI / 3)).toFixed(1)}Z`, {k: '#f3d9a8'}); })});

maak('wo-ruil', {naam: 'Twee groepen ruilen', h: 190, scenes: [
  ['De ene groep wil geld voor eigen scholen. De andere wil stemrecht voor alle mannen.', {u: 0}],
  ['Alleen krijgt geen van beide genoeg stemmen in het parlement.', {u: .3}],
  ['Dus steunen ze elkaar. Allebei krijgen ze wat ze willen.', {u: 1}]],
teken: s => grond() + mens({x: 60, y: 160, k: BL, arm: [-12, 12 + 70 * s.u]}) + mens({x: 300, y: 160, k: BR, arm: [-12 - 70 * s.u, 12]}) + kaartje(100, 40, 'geld voor scholen', {k: LL, m: 14}) + kaartje(262, 40, 'mannen stemmen', {k: LB, m: 14}) + T(180, 130, '1917', {v: s.u, m: 24, k: BR}) + (s.u > .8 ? vink(100, 66) + vink(262, 66) : '')});
