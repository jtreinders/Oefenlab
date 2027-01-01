/* Animaties onder de hulpknoppen van Argumenteren (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {maak, T, L, R, C, G, P, pijl, mens, wolk, vink, kruis, rij, INKT} = globalThis.SceneBeeld;
const VAK = '#9f1239', ORANJE = '#f4b03c', GRIJS = '#6b7280', ZACHT = '#fce7ec', BLAUW = '#cfe0f5', grond = y => L(10, y, 350, y, {d: 2.5});

maak('ar-nagaan', {naam: 'Twee kinderen proeven soep: de temperatuur kun je meten, lekker niet', h: 210, scenes: [
  ['Twee mensen eten dezelfde soep.', {t: 0, m: 0}],
  ['De soep is 60 graden. Dat meet je. De thermometer zegt tegen iedereen hetzelfde.', {t: 1, m: 0}],
  ['De soep is lekker. Dat vindt de een wel en de ander niet. Het is een mening.', {t: .25, m: 1}]],
  teken: s => grond(180) + mens({x: 50, y: 180, k: VAK}) + mens({x: 310, y: 180, k: GRIJS}) + P('M130 140h100q-6 40 -50 40t-50 -40z', {k: ORANJE}) + R(174, 142 - 76 * s.t, 12, 76 * s.t, {k: '#fff', rx: 6, v: s.t}) + R(177, 150 - 50 * s.t, 6, 50 * s.t, {k: VAK, r: false, rx: 3, v: s.t}) + T(222, 92, '60 °C', {v: s.t, m: 17}) + wolk(66, 40, ['Lekker!'], {px: 54, py: 92, v: s.m}) + wolk(290, 40, ['Vies!'], {px: 306, py: 92, v: s.m})});
maak('ar-tafel', {naam: 'Een tafelblad met poten: zonder poten ligt het op de grond', h: 210, scenes: [
  ['Het blad is het standpunt. Zonder poten ligt het op de grond.', {y: 170, a: 0, b: 0}],
  ['Eén argument is één poot. Het blad komt omhoog, maar staat wankel.', {y: 84, a: 1, b: 0}],
  ['Met meer goede argumenten staat het standpunt steviger.', {y: 84, a: 1, b: 1}]],
  teken: s => grond(184) + G(s.a, R(172, 98, 16, 86, {k: ORANJE, rx: 1})) + G(s.b, R(92, 98, 16, 86, {k: ORANJE, rx: 1}) + R(252, 98, 16, 86, {k: ORANJE, rx: 1})) + R(70, s.y, 220, 14, {k: VAK, rx: 2}) + T(180, s.y - 10, 'standpunt') + T(180, 204, 'argumenten', {v: s.a})});
maak('ar-want', {naam: 'Het stuk na want is het argument, het stuk na dus is het standpunt', h: 170, scenes: [
  ['Ik blijf thuis, want ik ben ziek. Na ‘want’ staat het argument.', {x: 0, w: 1, d: 0}],
  ['Draai de stukken om. Nu heb je een ander woord nodig.', {x: 1, w: 0, d: 0}],
  ['Ik ben ziek, dus ik blijf thuis. Na ‘dus’ staat het standpunt.', {x: 1, w: 0, d: 1}]],
  teken: s => R(14 + 206 * s.x, 64 - 46 * Math.sin(Math.PI * s.x), 126, 44, {k: ZACHT, r: VAK}) + T(77 + 206 * s.x, 91 - 46 * Math.sin(Math.PI * s.x), 'ik blijf thuis', {halo: false}) + R(220 - 206 * s.x, 64 + 46 * Math.sin(Math.PI * s.x), 126, 44, {k: '#fdf0d5', r: '#b7791f'}) + T(283 - 206 * s.x, 91 + 46 * Math.sin(Math.PI * s.x), 'ik ben ziek', {halo: false}) + T(180, 92, 'want', {v: s.w, m: 18}) + T(180, 92, 'dus', {v: s.d, m: 18})});
maak('ar-bal', {naam: 'Een bal heen en weer over een net: argument, tegenargument, weerlegging', h: 200, scenes: [
  ['Denk aan tennis. De een slaat een argument over het net.', {x: 70, n: 0}],
  ['De ander slaat terug: dat is een tegenargument.', {x: 290, n: 1}],
  ['De eerste slaat de bal weer terug: dat is een weerlegging.', {x: 70, n: 2}]],
  teken: (s, nu) => { const u = nu.fase === 0 ? 0 : nu.u, h = 46 * Math.sin(Math.PI * u); return grond(170) + mens({x: 40, y: 170, k: VAK, arm: [-10, 100]}) + mens({x: 320, y: 170, k: GRIJS, arm: [-100, 10]}) + L(180, 110, 180, 170, {d: 4}) + C(s.x, 112 - h, 9, {k: ORANJE}) + T(180, 192, ['argument', 'tegenargument', 'weerlegging'][nu.fase], {m: 17}); }});
maak('ar-belang', {naam: 'Een verkoper en een buurvrouw geven advies over een telefoon', h: 210, scenes: [
  ['Is je telefoon echt te oud? De verkoper zegt ja.', {a: 1, g: 0, b: 0}],
  ['Maar de verkoper verdient geld als jij een nieuwe koopt. Dat is een belang.', {a: 1, g: 1, b: 0}],
  ['Vraag het ook aan iemand die er niets aan verdient.', {a: .3, g: .3, b: 1}]],
  teken: s => grond(180) + mens({x: 180, y: 180, k: VAK}) + T(180, 200, 'jij') + G(s.a, mens({x: 60, y: 180, k: GRIJS}) + T(60, 200, 'verkoper')) + wolk(86, 40, ['Koop een nieuwe!'], {px: 62, py: 92, v: s.a}) + G(s.g, rij(3, i => C(104, 168 - i * 12, 11, {k: ORANJE}) + T(104, 173 - i * 12, '€', {m: 14, halo: false}))) + G(s.b, mens({x: 300, y: 180, k: '#215f9c'}) + T(300, 200, 'buurvrouw')) + wolk(270, 40, ['Hij werkt nog goed.'], {px: 298, py: 92, v: s.b})});
maak('ar-uitsnede', {naam: 'Een lijst om een deel van een plein: wat je niet ziet valt buiten de lijst', h: 200, scenes: [
  ['Op een plein spelen kinderen. In een hoek ligt afval.', {x: 10, b: 340, k: 0}],
  ['Kiest iemand deze uitsnede? Dan lijkt het plein vies.', {x: 232, b: 118, k: 1}],
  ['Met een andere uitsnede lijkt het plein gezellig. Zo werkt framing ook met woorden.', {x: 10, b: 200, k: 1}]],
  teken: s => grond(160) + mens({x: 44, y: 160, k: VAK, arm: [-120, 120]}) + mens({x: 104, y: 160, k: '#215f9c', arm: [-100, 130]}) + C(148, 110, 9, {k: ORANJE}) + mens({x: 184, y: 160, k: VAK, arm: [-120, 60]}) + P('M262 160l8 -26l16 6l6 -14l22 10l4 24z', {k: GRIJS}) + P('M318 160l4 -12h10l4 12z', {k: BLAUW}) + R(10, 30, Math.max(0, s.x - 10), 138, {k: '#fff', r: false, v: .85 * s.k}) + R(s.x + s.b, 30, Math.max(0, 350 - s.x - s.b), 138, {k: '#fff', r: false, v: .85 * s.k}) + R(s.x, 30, s.b, 138, {k: 'none', r: VAK, d: 5}) + T(s.x + s.b / 2, 190, 'dit krijg je te zien')});
maak('ar-sloten', {naam: 'Een kluis met twee sloten gaat alleen open met twee sleutels', h: 200, scenes: [
  ['Deze kluis heeft twee sloten. Met één sleutel blijft hij dicht.', {a: 1, b: 0, o: 0}],
  ['Zo werken afhankelijke argumenten ook: één is niet genoeg.', {a: 1, b: 0, o: 0}],
  ['Met allebei de sleutels gaat de kluis open.', {a: 1, b: 1, o: 1}]],
  teken: s => grond(170) + R(120, 40, 120, 130, {k: BLAUW}) + R(132, 52, 96 * (1 - .75 * s.o), 106, {k: '#fff'}) + G(1 - s.o, C(165, 105, 10, {k: GRIJS}) + C(198, 105, 10, {k: GRIJS})) + T(190, 110, 'open', {v: s.o}) + [[s.a, 60, 1], [s.b, 300, -1]].map(([v, x, r]) => G(v, C(x - 14 * r, 105, 12, {k: ORANJE}) + L(x - 2 * r, 105, x + 32 * r, 105, {r: '#b7791f', d: 6}) + L(x + 26 * r, 105, x + 26 * r, 116, {r: '#b7791f', d: 5}))).join('') + T(60, 142, 'argument 1') + T(300, 142, 'argument 2', {v: s.b})});
maak('ar-toren', {naam: 'Een toren van drie blokken: haal het onderste weg en alles valt', h: 210, scenes: [
  ['Het subargument ligt onder het argument. Daarbovenop ligt het standpunt.', {u: 1, d: 0}],
  ['Haal nu het onderste blok weg.', {u: 0, d: 0}],
  ['Alles erboven zakt mee. Controleer bij deze structuur dus eerst de onderste stap.', {u: 0, d: 1}]],
  teken: s => grond(186) + G(s.u, R(100 + 120 * (1 - s.u), 134, 160, 50, {k: '#fdf0d5', r: '#b7791f'}) + T(180 + 120 * (1 - s.u), 164, 'subargument', {halo: false})) + G(1, R(100, 82, 160, 50, {k: ORANJE}) + T(180, 112, 'argument', {halo: false}) + R(90, 30, 180, 50, {k: ZACHT, r: VAK, d: 3}) + T(180, 60, 'standpunt', {halo: false}), `translate(0 ${Math.round(52 * s.d)})`)});
maak('ar-haan', {naam: 'Een haan kraait en daarna komt de zon op', h: 200, scenes: [
  ['De haan kraait.', {z: 0, h: 1, k: 0}],
  ['Daarna komt de zon op. Komt dat door de haan?', {z: 1, h: 0, k: 0}],
  ['Nee. Zonder haan komt de zon ook op. Na elkaar is niet hetzelfde als door elkaar.', {z: 1, h: 0, k: 1}]],
  teken: s => C(270, 170 - 90 * s.z, 30, {k: '#ffd24d'}) + R(0, 170, 360, 30, {k: '#fff', r: false}) + grond(170) + G(1 - .75 * s.k, P('M62 142q0 -28 26 -24l8 -22q16 -6 18 10q6 44 -24 46h-16q-26 2 -34 -36q12 8 22 26z', {k: VAK}) + P('M96 94q2 -12 8 -6q4 -10 10 0q6 -2 2 8', {k: '#b3261e', d: 1.5}) + P('M115 104l12 4l-12 5z', {k: ORANJE}) + C(107, 103, 2.4, {k: INKT}) + L(82, 152, 82, 170, {d: 3}) + L(94, 152, 94, 170, {d: 3})) + wolk(190, 46, ['Kukeleku!'], {px: 130, py: 98, v: s.h}) + kruis(88, 126, s.k, 1.8)});
maak('ar-stropop', {naam: 'Iemand valt een pop van stro aan in plaats van de echte tegenstander', h: 210, scenes: [
  ['Jij zegt: iets minder huiswerk, graag.', {p: 0, x: 300, w: 1}],
  ['De ander maakt er iets anders van: nooit meer huiswerk. Dat is een pop van stro.', {p: 1, x: 300, w: 0}],
  ['De pop omduwen is makkelijk. Maar jij staat er nog, en jouw argument ook.', {p: 1, x: 236, w: 0, v: 1}]],
  teken: s => grond(180) + mens({x: 50, y: 180, k: VAK}) + T(50, 200, 'jij') + mens({x: s.x, y: 180, k: GRIJS, arm: [-90 * s.p, 12]}) + T(s.x, 200, 'de ander') + wolk(102, 40, ['Iets minder huiswerk.'], {px: 56, py: 92, v: s.w}) + G(s.p, L(0, 0, 0, -74, {r: '#b7791f', d: 9}) + L(-24, -50, 24, -50, {r: '#b7791f', d: 8}) + C(0, -84, 13, {k: '#fdf0d5', r: '#b7791f'}), `translate(160 180) rotate(${Math.round(-72 * (s.v || 0))})`) + T(200, 62, 'nooit meer huiswerk', {v: s.p})});
maak('ar-zwanen', {naam: 'Vier witte zwanen en dan een zwarte', h: 180, scenes: [
  ['Je ziet één witte zwaan. Zijn alle zwanen wit? Dat weet je nog niet.', {n: 1, z: 0}],
  ['Je ziet er vier. Dat zegt al meer. Maar het blijft een klein groepje.', {n: 4, z: 0}],
  ['Dan zwemt er een zwarte voorbij. ‘Alle zwanen zijn wit’ klopt niet.', {n: 4, z: 1}]],
  teken: s => L(10, 130, 350, 130, {r: '#215f9c', d: 3}) + rij(5, i => G(i < 4 ? Math.max(0, Math.min(1, s.n - i)) : s.z, P('M0 0q8 22 34 18q18 -4 20 -20q-14 8 -30 -2q-10 -8 -8 -22q2 -14 -8 -14q-8 0 -12 8l8 2q2 14 -4 30z', {k: i < 4 ? '#fff' : INKT, r: i < 4 ? INKT : VAK}), `translate(${18 + i * 68} 112)`))});
maak('ar-derde', {naam: 'Een wegwijzer met twee borden, en een derde pad dat niemand noemt', h: 200, scenes: [
  ['Iemand zegt: je kunt alleen naar links of naar rechts.', {d: 0}],
  ['Kijk eens goed om je heen. Is dat echt zo?', {d: .2}],
  ['Er is ook een derde weg. Noem die, en het valse dilemma is weg.', {d: 1}]],
  teken: s => P('M150 190L40 90L74 74L180 158L286 74L320 90L210 190Z', {k: '#eef1f5'}) + G(s.d, P('M166 146L170 50H190L194 146Z', {k: '#fdf0d5', r: '#b7791f'}) + T(180, 40, 'weg 3', {m: 17}) + vink(216, 34, s.d > .9 ? 1 : 0)) + T(52, 66, 'weg 1', {m: 17}) + T(308, 66, 'weg 2', {m: 17}) + mens({x: 180, y: 192, m: .8, k: VAK})});
