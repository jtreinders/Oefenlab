/* Animaties onder de hulpknoppen van Stemrecht en grondwet (LABSTIJL.md §7a). Bouwstenen: gedeeld/scenebeeld.js. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {maak, T, L, R, C, G, P, pijl, mens, wolk, kaartje, vink, kruis, rij, INKT} = globalThis.SceneBeeld;
const VAK = '#8a4826', ORANJE = '#f4b03c', GRIJS = '#6b7280', ZACHT = '#f6ebe2', grond = y => L(10, y, 350, y, {d: 2.5});

maak('sg-elftal', {naam: 'Een elftal: eerst beslist de voorzitter alles, daarna moet de trainer uitleg geven aan de leden', h: 200, scenes: [
  ['Een club. De voorzitter kiest zelf de trainer. De leden hebben niets te zeggen.', {a: 0, l: .35}],
  ['Nieuwe regel: de trainer moet de leden uitleggen wat hij doet.', {a: 1, l: 1}],
  ['De leden zijn het er niet mee eens. Zij kunnen de trainer nu tegenhouden.', {a: 1, l: 1, n: 1}]],
  teken: s => grond(170) + mens({x: 50, y: 170, k: VAK}) + mens({x: 160, y: 170, k: GRIJS}) + G(s.l, rij(3, i => mens({x: 262 + i * 34, y: 170, m: .85, k: ORANJE}))) + T(50, 190, 'voorzitter') + T(160, 190, 'trainer') + T(296, 190, 'leden')
    + pijl(72, 118, 134, 118, {v: 1 - s.a}) + pijl(184, 118, 240, 118, {v: s.a, r: VAK}) + wolk(170, 40, ['Dit is mijn plan.'], {px: 162, py: 82, v: s.a * (1 - (s.n || 0))}) + wolk(256, 40, ['Wij willen dit niet.'], {px: 290, py: 92, v: s.n || 0})});
maak('sg-uitje', {naam: 'Een klas kiest een uitje, maar alleen wie tien euro betaalt mag stemmen', h: 200, scenes: [
  ['Een klas kiest een uitje. Er zijn tien leerlingen.', {b: 0, u: 0}],
  ['Regel: alleen wie 10 euro betaalt, mag stemmen. Eén leerling kan dat.', {b: 1, u: 0}],
  ['Die ene leerling kiest voor de hele klas. Zo werkte censuskiesrecht.', {b: 1, u: 1}]],
  teken: s => grond(170) + rij(10, i => G(i === 3 ? 1 : 1 - .65 * s.b, mens({x: 30 + i * 33, y: 170, m: .8, k: i === 3 ? VAK : GRIJS}))) + G(s.b, C(129, 88, 11, {k: ORANJE}) + T(129, 93, '10', {m: 14, halo: false})) + wolk(150, 38, ['Wij gaan naar mijn uitje!'], {px: 131, py: 74, v: s.u})});
maak('sg-dagboek', {naam: 'Een dagboek waar ouders afblijven en een maaltijd waar ouders voor zorgen', h: 210, scenes: [
  ['Jouw dagboek: je ouders moeten ervan afblijven.', {x: 90, m: 0, d: 1}],
  ['Zij komen dichterbij en lezen toch niet. Zo werkt een klassiek grondrecht: de overheid blijft op afstand.', {x: 150, m: 0, d: 1}],
  ['Jouw eten: daar moeten je ouders juist voor zorgen. Zo werkt een sociaal grondrecht.', {x: 180, m: 1, d: 0}]],
  teken: s => grond(180) + mens({x: s.x, y: 180, k: GRIJS, arm: [-10, 20 + 45 * s.m]}) + mens({x: 306, y: 180, m: .9, k: VAK}) + T(s.x, 200, 'ouder') + T(306, 200, 'jij')
    + G(s.d, R(226, 100, 34, 44, {k: VAK, rx: 2}) + R(231, 108, 24, 12, {k: '#fff', rx: 1}) + L(212, 74, 212, 176, {r: ORANJE, d: 5, s: true}) + T(243, 90, 'dagboek')) + G(s.m, C(236, 122, 20, {}) + C(236, 122, 11, {k: ORANJE}) + T(236, 90, 'eten'))});
maak('sg-scheids', {naam: 'Een voetballer die ook scheidsrechter is en de spelregels maakt', h: 200, scenes: [
  ['Een speler maakt een overtreding. De scheidsrechter hoort bij geen van beide teams.', {s: 1, w: 0}],
  ['Stel: de speler is zelf ook scheidsrechter. Hij geeft nooit een straf aan zichzelf.', {s: 0, w: 1}],
  ['En hij mag ook nog de regels veranderen. De tegenstander kan nooit winnen.', {s: 0, w: 2}]],
  teken: (s, nu) => grond(170) + mens({x: 90, y: 170, k: VAK, arm: [-20, 60 - 30 * s.s]}) + mens({x: 280, y: 170, k: ORANJE}) + G(s.s, mens({x: 180, y: 170, k: INKT, arm: [-10, 160]}) + T(180, 190, 'scheidsrechter')) + T(90, 190, s.s > .5 ? 'speler' : 'speler én baas') + T(290, 190, 'speler')
    + (nu.fase === 1 ? wolk(120, 40, ['Geen overtreding!'], {px: 92, py: 82, v: Math.min(1, s.w)}) : nu.fase === 2 ? wolk(150, 40, ['Mijn doelpunten tellen dubbel!'], {px: 92, py: 82}) : wolk(180, 38, ['Overtreding!'], {px: 180, py: 80, v: s.s}))});
maak('sg-groeneweg', {naam: 'Suze Groeneweg gaat in 1918 naar de Tweede Kamer, maar mag zelf niet stemmen', h: 200, scenes: [
  ['1918. Suze Groeneweg staat op de lijst van de SDAP, de partij van de arbeiders.', {x: 60, k: 0, z: 0}],
  ['Naar de stembus mag zij niet. Zij heeft geen actief kiesrecht.', {x: 110, k: 1, z: 0}],
  ['Zij wordt wel gekozen: het eerste vrouwelijke Kamerlid. Zij heeft passief kiesrecht.', {x: 286, k: 0, z: 1}]],
  teken: s => grond(170) + R(150, 128, 54, 42, {k: ZACHT}) + T(177, 154, 'bus', {halo: false}) + R(248, 96, 98, 74, {k: ZACHT}) + P('M242 96L297 66L352 96Z', {k: ORANJE}) + T(297, 190, 'Tweede Kamer') + T(177, 190, 'stembus') + mens({x: s.x, y: 170, k: VAK}) + P(`M${s.x - 6} 138L${s.x - 15} 164H${s.x + 15}L${s.x + 6} 138Z`, {k: VAK, d: 1.5}) + C(s.x - 9, 100, 4.5, {k: '#4a3426', r: false}) + kruis(177, 108, s.k) + vink(320, 112, s.z)});
maak('sg-klassenraad', {naam: 'Klassen kiezen een leerlingenraad, en die raad kiest twee leerlingen voor het bestuur', h: 200, scenes: [
  ['De leerlingen van een school kiezen een leerlingenraad.', {a: 1, b: 0}],
  ['Die raad kiest daarna twee leerlingen voor het schoolbestuur.', {a: 1, b: 1}],
  ['De leerlingen kozen het bestuur dus niet zelf. Dat is kiezen in twee stappen: getrapt.', {a: .3, b: .3, c: 1}]],
  teken: s => rij(6, i => C(28 + (i % 3) * 26, 80 + Math.floor(i / 3) * 34, 10, {k: GRIJS})) + rij(4, i => C(166 + (i % 2) * 28, 82 + Math.floor(i / 2) * 30, 10, {k: ORANJE})) + rij(2, i => C(312, 82 + i * 30, 10, {k: VAK})) + T(54, 150, 'leerlingen') + T(180, 150, 'raad') + T(312, 150, 'bestuur')
    + pijl(98, 97, 146, 97, {v: s.a}) + pijl(212, 97, 292, 97, {v: s.b}) + G(s.c || 0, P('M54 56Q180 6 306 60', {s: true, r: VAK}) + kruis(180, 32))});
maak('sg-taart', {naam: 'Een taart verdelen: de winnaar krijgt alles, of ieder krijgt een deel naar het aantal stemmen', h: 210, scenes: [
  ['Tien kinderen kiezen een taart. Zes willen appel, vier willen kers.', {w: 0, e: 0}],
  ['De winnaar krijgt alles: alleen appeltaart. De vier stemmen voor kers tellen niet mee. Zo werkt één district.', {w: 1, e: 0}],
  ['Verdelen naar het aantal stemmen: zes stukken appel en vier stukken kers. Dat is evenredig.', {w: 0, e: 1}]],
  teken: s => rij(10, i => mens({x: 26 + i * 34, y: 90, m: .7, k: i < 6 ? VAK : ORANJE})) + T(110, 112, 'appel: 6') + T(264, 112, 'kers: 4') + G(s.w, rij(10, i => R(22 + i * 32, 136, 28, 34, {k: VAK})) + T(180, 194, 'alles appel')) + G(s.e, rij(10, i => R(22 + i * 32, 136, 28, 34, {k: i < 6 ? VAK : ORANJE})) + T(180, 194, '6 appel en 4 kers'))});
maak('sg-baan', {naam: 'De koning geeft een minister een baan en kan die weer afpakken', h: 200, scenes: [
  ['De koning geeft iemand een baan: minister.', {x: 180, w: 0, v: 1}],
  ['De minister is het niet eens met de koning.', {x: 236, w: 1, v: 1}],
  ['De koning pakt de baan weer af. Daarom doen ministers meestal wat hij wil.', {x: 100, w: 0, v: .35}]],
  teken: s => grond(170) + mens({x: 60, y: 170, k: VAK, arm: [-12, 70]}) + P('M50 92L48 76L55 83L60 73L65 83L72 76L70 92Z', {k: ORANJE, d: 1.5}) + G(s.v, mens({x: 290, y: 170, k: GRIJS})) + T(60, 190, 'koning') + T(290, 190, 'minister') + kaartje(s.x, 124, 'baan', {k: ZACHT, r: VAK}) + wolk(262, 38, ['Ik wil het anders.'], {px: 288, py: 80, v: s.w})});
maak('sg-rede', {naam: 'De koning leest een tekst voor, de minister heeft die gemaakt en krijgt de vragen', h: 200, scenes: [
  ['De minister schrijft de tekst.', {x: 180, k: 0}],
  ['De koning leest de tekst voor.', {x: 74, k: 0}],
  ['De Kamer is het er niet mee eens. Zij stelt vragen aan de minister, niet aan de koning.', {x: 74, k: 1}]],
  teken: s => grond(170) + mens({x: 50, y: 170, k: VAK}) + P('M40 92L38 76L45 83L50 73L55 83L62 76L60 92Z', {k: ORANJE, d: 1.5}) + mens({x: 156, y: 170, k: GRIJS}) + mens({x: 306, y: 170, k: ORANJE}) + R(s.x, 116, 22, 28, {rx: 1}) + L(s.x + 5, 124, s.x + 17, 124) + L(s.x + 5, 132, s.x + 17, 132) + T(50, 190, 'koning') + T(156, 190, 'minister') + T(306, 190, 'Kamerlid') + pijl(284, 118, 186, 118, {v: s.k, r: VAK}) + wolk(262, 38, ['Waarom doet u dit?'], {px: 304, py: 82, v: s.k})});
maak('sg-amendement', {naam: 'Een wetsvoorstel wordt veranderd, daarna onderzoekt de Kamer wat er misging', h: 200, scenes: [
  ['Een minister stelt voor: de school begint om 8 uur.', {a: 0, o: 0}],
  ['Amendement: de Kamer verandert het voorstel in 9 uur.', {a: 1, o: 0}],
  ['Enquête: er ging iets mis. De Kamer verhoort mensen en zoekt uit hoe dat kwam.', {a: 1, o: 1}]],
  teken: s => G(1 - s.o, R(110, 30, 140, 140, {rx: 3}) + T(180, 62, 'Voorstel', {m: 18}) + T(180, 92, 'School begint om', {m: 15}) + T(180, 130, '8 uur', {m: 20, v: 1 - .6 * s.a}) + L(154, 124, 154 + 52 * s.a, 124, {r: VAK, d: 4, v: s.a}) + T(180, 158, '9 uur', {m: 20, k: VAK, v: s.a})) + G(s.o, grond(170) + mens({x: 80, y: 170, k: ORANJE}) + mens({x: 280, y: 170, k: GRIJS}) + T(80, 190, 'Kamerlid') + T(280, 190, 'getuige') + wolk(120, 38, ['Wat is er gebeurd?'], {px: 82, py: 82}) + C(180, 120, 17, {d: 4}) + L(192, 133, 206, 150, {d: 6}))});
maak('sg-elf', {naam: 'Honderd volwassenen: vijftig mannen en vijftig vrouwen, waarvan vijf mannen mogen stemmen', h: 210, scenes: [
  ['Neem 100 volwassenen: 50 mannen en 50 vrouwen.', {k: 0, v: 0}],
  ['Van de 50 mannen mogen er ongeveer 5 stemmen. Dat is 11 procent van de mannen.', {k: 1, v: 0}],
  ['Van de 50 vrouwen mag niemand stemmen. Samen zijn dat 5 van de 100 volwassenen.', {k: 1, v: 1}]],
  teken: s => rij(50, i => { const x = 18 + (i % 10) * 16, y = 52 + Math.floor(i / 10) * 24; return C(x, y, 6, {d: 1.4}) + (i < 5 ? C(x, y, 6, {k: VAK, d: 1.4, v: s.k}) : '') + C(x + 180, y, 6, {d: 1.4}); }) + T(90, 28, '50 mannen') + T(270, 28, '50 vrouwen') + T(90, 192, '5 stemmen', {v: s.k, k: VAK, m: 17}) + T(270, 192, '0 stemmen', {v: s.v, k: VAK, m: 17})});
maak('sg-rubber', {naam: 'Een rubberen band om mensen heen rekt uit, zodat er meer mensen binnen vallen', h: 200, scenes: [
  ['Een club laat alleen ‘geschikte’ mensen toe. Wie is dat? Eerst past er één.', {b: 26}],
  ['Je legt het woord ruimer uit. De regel rekt mee: nu passen er drie.', {b: 74}],
  ['Nog ruimer: vijf. De regel is hetzelfde, maar de uitleg verandert.', {b: 122}]],
  teken: s => grond(170) + rij(7, i => mens({x: 42 + i * 46, y: 170, m: .9, k: Math.abs(i - 3) * 46 < s.b ? VAK : '#b8c2d0'})) + P(`M${180 - s.b} 130a${s.b} 56 0 1 0 ${2 * s.b} 0a${s.b} 56 0 1 0 ${-2 * s.b} 0`, {r: ORANJE, d: 6}) + T(180, 48, 'geschikt', {m: 18})});
maak('sg-wijken', {naam: 'Vijf districten: stemmen gelijk verdeeld geven nul zetels, stemmen bij elkaar geven twee zetels', h: 200, scenes: [
  ['Vijf districten met elk vijf kiezers. Partij A heeft tien stemmen, overal twee.', {t: 0}],
  ['Twee van de vijf is steeds te weinig. Partij A wint nergens: 0 zetels.', {t: 0, r: 1}],
  ['Nu wonen de tien kiezers bij elkaar. Partij A wint twee districten: 2 zetels.', {t: 1, r: 1}]],
  teken: s => rij(5, d => { const x = 6 + d * 71, a = s.t > .5 ? (d < 2 ? 5 : 0) : 2; return R(x, 40, 64, 96) + rij(5, i => { const px = x + 14 + (i % 3) * 18, py = 62 + Math.floor(i / 3) * 24; return i < a ? R(px - 7, py - 7, 14, 14, {k: VAK, rx: 1}) : C(px, py, 7, {k: ORANJE}); }) + T(x + 32, 126, a > 2 ? 'A wint' : 'B wint', {v: s.r || 0, halo: false}); }) + T(180, 26, 'A: 10 van de 25 stemmen') + T(180, 172, s.t > .5 ? 'A krijgt 2 zetels' : 'A krijgt 0 zetels', {m: 19, k: VAK, v: s.r || 0})});
maak('sg-actief', {naam: 'Actief: jij stemt op een ander. Passief: anderen stemmen op jou', h: 200, scenes: [
  ['Actief kiesrecht: jij doet iets. Jij stemt.', {a: 1, p: 0}],
  ['Passief kiesrecht: jij wordt gekozen. Anderen stemmen op jou.', {a: 0, p: 1}],
  ['Vrouwen kregen eerst passief kiesrecht (1917) en daarna actief kiesrecht (1919).', {a: 1, p: 1}]],
  teken: s => grond(170) + mens({x: 180, y: 170, k: VAK}) + T(180, 190, 'jij') + G(s.a, R(278, 124, 60, 46, {k: ZACHT}) + T(308, 152, 'bus', {halo: false}) + T(308, 190, 'actief')) + pijl(204, 126, 268, 126, {v: s.a, r: VAK, d: 4}) + G(s.p, rij(3, i => mens({x: 26 + i * 32, y: 170, m: .85, k: GRIJS})) + T(58, 190, 'passief')) + pijl(112, 126, 156, 126, {v: s.p, r: VAK, d: 4})});
maak('sg-gelijk', {naam: 'Twee mensen die even goed kunnen koken solliciteren, en één krijgt nee om een geloof', h: 200, scenes: [
  ['Twee mensen willen kok worden. Zij hebben hetzelfde diploma.', {n: 0, g: 0}],
  ['Eén wordt afgewezen vanwege een geloof. Dat is discriminatie en dus verboden.', {n: 1, g: 0}],
  ['Het zijn gelijke gevallen. Beiden moeten dezelfde kans krijgen.', {n: 0, g: 1}]],
  teken: s => grond(170) + mens({x: 90, y: 170, k: VAK}) + mens({x: 270, y: 170, k: ORANJE}) + kaartje(90, 66, 'diploma kok') + kaartje(270, 66, 'diploma kok') + T(180, 130, '=', {m: 34, v: s.g}) + vink(140, 120, Math.max(s.n, s.g)) + kruis(220, 120, s.n) + vink(220, 120, s.g)});
maak('sg-fiets', {naam: 'Bellen op de fiets: de wet wordt gemaakt, een agent geeft een boete, de rechter oordeelt', h: 200, scenes: [
  ['De regering en de Kamers maken een regel: niet bellen op de fiets.', {w: 1, b: 0, r: 0}],
  ['Een agent voert de regel uit. Hij geeft een fietser een boete.', {w: .35, b: 1, r: 0}],
  ['De fietser is het er niet mee eens. De rechter oordeelt.', {w: .35, b: .35, r: 1}]],
  teken: s => G(s.w, R(26, 60, 70, 86, {rx: 2}) + rij(4, i => L(38, 78 + i * 15, 84, 78 + i * 15, {r: VAK, d: 3})) + T(61, 176, 'maken')) + G(s.b, mens({x: 180, y: 146, k: '#3d4d68', arm: [-12, 80]}) + R(203, 84, 20, 24, {k: ORANJE, rx: 1}) + T(180, 176, 'uitvoeren')) + G(s.r, L(298, 64, 298, 140, {d: 5}) + L(276, 144, 320, 144, {d: 5}) + L(262, 76, 334, 76, {d: 4}) + P('M246 108h32q-16 20 -32 0zM246 108L262 76L278 108M318 108h32q-16 20 -32 0zM318 108L334 76L350 108', {k: ORANJE}) + T(298, 176, 'oordelen')) + pijl(106, 40, 150, 40, {v: s.b}) + pijl(216, 40, 262, 40, {v: s.r})});
