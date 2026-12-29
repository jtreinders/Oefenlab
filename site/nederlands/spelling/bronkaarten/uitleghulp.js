/* Hulpteksten bij Uitleg van Bronnen en reclame (LABSTIJL.md §7a, issue #2276). De stap-ID is het derde veld van elke stap in `uitleg` in bronnen-en-reclame-bronnen.js. */
import '../../../gedeeld/uitleghulp.js';
import '../../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('br-kopie', {naam: 'Tien websites schrijven hetzelfde over, allemaal van één bericht.', h: 190,
  scenes: [
    ['Vier websites zeggen hetzelfde. Dan is het vast waar?', {}],
    ['Kijk waar ze het vandaan hebben. Ze schreven alle vier één bericht over.', {p: 1}],
    ['Dat is dus maar één bron. Zoek er een die het zelf heeft onderzocht.', {z: 1}]
  ], teken: s => rij(4, i => { const x = 22 + i * 58; return R(x, 30, 46, 40, {k: '#cfe0f3'}) + R(x, 30, 46, 9, {k: BLAUW, rx: 2}) + L(x + 8, 50, x + 38, 50, {r: '#fff', d: 4}) + L(x + 8, 60, x + 30, 60, {r: '#fff', d: 4}) + (s.p ? pijl(125, 132, x + 23, 76, {r: ORANJE, v: s.p}) : ''); })
      + (s.p ? kaartje(125, 148, 'één bericht', {k: '#f6d9c8', v: s.p}) : '') + (s.z ? G(s.z, mens({x: 312, y: 180, k: '#5c7f52', arm: [-10, 130]}) + C(292, 96, 13, {k: '#e8f4ff', d: 3}) + L(301, 106, 310, 116, {d: 5}) + T(306, 60, 'zelf', {m: 14}) + T(306, 76, 'onderzocht', {m: 14})) + vink(346, 100, s.z) : '')});
maak('br-briefje', {naam: 'Een briefje op de deur van een bakker blijft dagen hangen.', h: 190,
  scenes: [
    ['Maandag. De bakker hangt een briefje op: ‘Vandaag dicht.’ Dat klopt.', {d: 0}],
    ['Dinsdag. Het briefje hangt er nog. De winkel is gewoon open.', {d: 1}],
    ['Het briefje loog niet. Het ging alleen over een <b>andere dag</b>.', {k: 1}],
    ['Staat de dag erbij, dan vergis je je niet. Zoek die dus altijd op.', {g: 1}]
  ], teken: (s, nu) => R(20, 24, 150, 160, {k: '#f0d9b8', rx: 2}) + P('M14 24H176L166 52H24Z', {k: '#b05a3c'}) + T(95, 44, 'bakker', {halo: false, k: '#fff'}) + R(60, 74, 70, 110, {k: s.d > .5 ? '#fff4c2' : '#8b95a5', rx: 2}) + kaartje(95, 104, s.g > .5 ? 'ma dicht' : 'vandaag dicht', {k: '#fff', m: 14, b: 104})
      + R(224, 40, 86, 84, {k: '#fff'}) + R(224, 40, 86, 22, {k: FOUT, rx: 3}) + T(267, 100, nu.fase === 0 ? 'ma' : 'di', {m: 26, halo: false}) + (s.d > .5 ? mens({x: 152, y: 186, m: .9, k: ORANJE, arm: [-10, 20], v: s.d}) : '') + (s.k ? T(267, 150, 'briefje: ma', {v: s.k}) + (s.g ? vink(267, 172, s.g) : kruis(267, 172, s.k, .9)) : '')});
maak('br-geld', {naam: 'Een verkoper prijst zijn eigen fiets. Een buurvrouw heeft er niets aan.', h: 190,
  scenes: [
    ['Een fietsenmaker zegt: ‘Mijn fietsen zijn de sterkste.’ Klopt dat?', {}],
    ['Volg het geld. Als jij koopt, verdient hij eraan. Dat is zijn <b>belang</b>.', {g: 1}],
    ['Een test van honderd fietsen, door iemand die er geen verkoopt. Die wint er niets mee.', {t: 1}],
    ['Een belang betekent niet dat iemand liegt. Het betekent: controleer het elders.', {c: 1}]
  ], teken: s => mens({x: 60, y: 180, k: ORANJE, arm: [-10, 70]}) + wolk(92, 56, 'De sterkste!', {px: 66, py: 98}) + G(1, C(-22, 0, 15, {k: 'none'}) + C(22, 0, 15, {k: 'none'}) + P('M-22 0L-6 -22H14L22 0M-6 -22L4 0H-22M14 -22L12 -30h8M-10 -28h8', {r: BLAUW, d: 3}), 'translate(134 164)')
      + (s.g ? P('M190 120Q140 88 84 122', {r: GOED, d: 3, s: 1, v: s.g}) + C(150, 102, 9, {k: GEEL, v: s.g}) + T(150, 107, '€', {m: 14, halo: false, v: s.g}) : '') + mens({x: 206, y: 180, k: BLAUW}) + (s.t ? mens({x: 310, y: 180, k: '#5c7f52', arm: [-10, -70], v: s.t}) + R(258, 90, 34, 42, {v: s.t}) + rij(3, i => L(264, 100 + i * 11, 286, 100 + i * 11, {r: GRIJS, d: 4, v: s.t})) + T(306, 76, 'test', {v: s.t}) : '') + (s.c ? pijl(222, 128, 252, 114, {r: GOED, v: s.c}) + vink(240, 98, s.c) : '')});
maak('br-maatbeker', {naam: 'Iedereen meet hetzelfde, maar niet iedereen proeft hetzelfde.', h: 190,
  scenes: [
    ['Op een pak sap staat: 1 liter. Giet het in een maatbeker.', {w: .1}],
    ['Precies tot het streepje. Wie het ook meet: 1 liter. Dit kun je <b>controleren</b>.', {w: 1}],
    ['Op het pak staat ook: ‘overheerlijk’. Welke maatbeker pak je daarvoor?', {o: 1}],
    ['Die is er niet. De een lust het, de ander niet. Dit is een <b>mening</b>.', {q: 1}]
  ], teken: s => R(24, 60, 54, 100, {k: '#f8c56a'}) + T(51, 104, 'sap', {halo: false}) + P('M110 60H176V160H110Z', {k: '#fff'}) + R(112, 158 - 74 * s.w, 62, 74 * s.w, {k: '#f8b23f', r: false, rx: 0}) + L(160, 84, 176, 84) + L(166, 121, 176, 121) + T(143, 52, '1 liter') + (s.w > .95 ? vink(143, 180, 1, .9) : '')
      + (s.o ? L(196, 20, 196, 180, {r: GRIJS}) + kaartje(278, 44, 'overheerlijk', {v: s.o, k: GEEL}) + mens({x: 236, y: 180, k: BLAUW, v: s.o}) + mens({x: 318, y: 180, k: ORANJE, v: s.o}) + (s.q ? T(236, 92, 'Lekker!', {v: s.q, m: 14}) + T(318, 92, 'Bah!', {v: s.q, m: 14}) : '') : '')});

export const HULP = {
  'br-maker': {snap: tekst('br-kopie', 'Zie je hetzelfde bericht op vier plekken? Dan hoeven dat geen vier bronnen te zijn. Websites schrijven vaak <strong>van elkaar over</strong>.', 'Zoek waar het bericht begon. Vraag dan: weet deze maker het zelf, of heeft hij het van een ander?')},
  'br-datum': {snap: tekst('br-briefje', 'Er zijn <strong>twee data</strong>: wanneer iemand het schreef, en voor welke dag het geldt. Die hoeven niet gelijk te zijn.', 'Denk aan een briefje op een winkeldeur. Het was waar toen het werd opgehangen. Een dag later klopt het niet meer.')},
  'br-belang': { voorkennis: [{ naar: '../lezen/index.html', tekst: 'Teksten lezen', waarom: 'Daar leer je waarom iemand een tekst schrijft.' }],snap: tekst('br-geld', '<strong>Volg het geld.</strong> Wie verdient eraan als jij dit gelooft? Is dat de schrijver zelf, dan heeft hij een belang.', 'Hij hoeft niet te liegen. Hij vertelt wel vooral wat goed is. De nadelen moet je ergens anders zoeken.')},
  'br-controleren': {snap: tekst('br-maatbeker', 'Zoek in gedachten een <strong>meetding</strong>: een maatbeker, een weegschaal, een klok. Bestaat er een die het antwoord geeft? Dan kun je de bewering controleren.', 'Voor een woord als <i>overheerlijk</i> bestaat zo’n ding niet. Dat blijft een mening, ook als jij het ermee eens bent.')},
  vervolg: [{naar: '../taal-herkennen/index.html', tekst: 'Taal herkennen', waarom: 'Je kunt een bron nu controleren. Daar oefen je met feiten, meningen en argumenten.'}]
};
