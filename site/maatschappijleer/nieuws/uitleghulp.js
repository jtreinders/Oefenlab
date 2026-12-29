/* Hulpteksten bij Uitleg van Nieuws en desinformatie (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in WALK in index.html. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('nw-opzet', {naam: 'Twee mensen geven hetzelfde foute bericht door. De een per ongeluk, de ander expres.', h: 190,
  scenes: [
    ['Twee mensen sturen hetzelfde bericht door: ‘Morgen is de kermis gratis.’ Het klopt niet.', {}],
    ['Links iemand die het echt gelooft. Dat is <b>mis</b>informatie.', {a: 1}],
    ['Rechts iemand die weet dat het onzin is. Dat is <b>des</b>informatie.', {b: 1}],
    ['Aan het bericht zelf zie je geen verschil. Het verschil zit in het hoofd van de afzender.', {c: 1}]
  ], teken: s => [80, 240].map((x, i) => mens({x, y: 164, k: i ? '#7a4d7c' : BLAUW, arm: [-10, 70]}) + kaartje(x + 40, 128, 'kermis gratis', {k: s.c ? GEEL : '#fff', m: 14})).join('') + (s.a ? wolk(82, 40, ['Leuk!', 'Dat is waar.'], {px: 80, py: 82, v: s.a}) + T(80, 184, 'per ongeluk', {v: s.a}) : '') + (s.b ? wolk(262, 40, ['Niet waar,', 'maar wel grappig.'], {px: 240, py: 82, v: s.b}) + T(240, 184, 'met opzet', {v: s.b}) : '')});
maak('nw-delen', {naam: 'Een saai en een schokkend bericht worden doorgegeven.', h: 190,
  scenes: [
    ['Twee berichten beginnen allebei bij één persoon.', {n: 0}],
    ['Boven: ‘De bus rijdt op tijd.’ Eén vriend deelt het, daarna niemand meer.', {n: 1}],
    ['Onder: ‘Bus vol slangen!’ Iedereen schrikt en stuurt het door.', {n: 2}],
    ['Na een paar rondes is het vreemde bericht overal. Niet omdat het waar is, maar omdat het <b>verrast</b>.', {n: 3}]
  ], teken: s => { const b = (y, ronden, k, t) => T(14, y - 32, t, {a: 'start', m: 14}) + ronden.map((aant, r) => rij(aant, i => { const v = Math.max(0, Math.min(1, s.n - r + 1)), yy = y + (i - (aant - 1) / 2) * 12; return C(40 + r * 90, yy, 6, {k, v, d: 1.5}) + (r && v ? L(48 + (r - 1) * 90, y + (Math.floor(i * ronden[r - 1] / aant) - (ronden[r - 1] - 1) / 2) * 12, 32 + r * 90, yy, {d: 1.2, r: '#8791a5', v}) : ''); })).join(''); return b(52, [1, 1, 0, 0], '#a9bdd4', 'De bus rijdt op tijd.') + b(134, [1, 3, 6, 9], ORANJE, 'Bus vol slangen!'); }});
maak('nw-bubbel', {naam: 'Een telefoon laat steeds meer van hetzelfde zien.', h: 190,
  scenes: [
    ['Je feed begint gemengd: sport, muziek, dieren en nieuws.', {n: 0}],
    ['Je tikt op een kattenfilmpje. Het algoritme onthoudt dat.', {n: 0, t: 1}],
    ['De volgende keer staan er meer katten. Je tikt weer.', {n: 2, t: 1}],
    ['Na een tijd zie je bijna alleen katten. De rest bestaat nog, maar jij ziet het niet meer.', {n: 4, t: 0, u: 1}]
  ], teken: s => { const soort = [['kat', '#f3b27a'], ['sport', '#bfe5c8'], ['muziek', '#cfe0f3'], ['nieuws', '#fdf0c4'], ['dans', '#e7cfe6']]; return R(120, 6, 120, 178, {k: '#3a4257', rx: 12}) + R(128, 16, 104, 156, {k: '#fff', rx: 3}) + soort.map((x, i) => { const [n, k] = i && s.n >= i - .01 ? soort[0] : x; return R(134, 21 + i * 30, 92, 26, {k, rx: 3}) + T(180, 39 + i * 30, n, {m: 14, halo: false}); }).join('') + (s.t ? P('M262 62L232 36', {r: HUID, d: 11, v: s.t}) + C(230, 34, 9, {k: 'none', r: ORANJE, v: s.t}) : '') + (s.u ? soort.slice(1).map(([n, k], i) => kaartje([52, 308, 52, 308][i], 60 + Math.floor(i / 2) * 70, n, {k, v: s.u * .8, m: 14})).join('') : ''); }});
maak('nw-buren', {naam: 'Iemand vertelt een verhaal. Je vraagt het na bij de buren in plaats van bij die persoon.', h: 190,
  scenes: [
    ['Een onbekende roept: ‘Het zwembad is gesloten!’ Klopt dat?', {a: 1}],
    ['Je kunt de persoon heel goed bekijken. Nette jas, serieus gezicht. Daar word je niet wijzer van.', {a: 1, l: 1}],
    ['Slimmer: vraag het aan <b>anderen</b> die het kunnen weten.', {l: 0, b: 1}],
    ['Online is dat een nieuw tabblad openen en zoeken. Niet dieper in het bericht zelf duiken.', {c: 1}]
  ], teken: s => mens({x: 60, y: 176, k: '#7a4d7c', arm: [-10, 100]}) + (s.a ? wolk(82, 38, ['Zwembad', 'gesloten!'], {px: 66, py: 92, v: s.a}) : '') + mens({x: 156, y: 176, k: ORANJE, kijk: s.b ? 1 : -1}) + (s.l ? C(100, 112, 18, {k: 'none', d: 4, v: s.l}) + L(114, 126, 132, 142, {d: 5, v: s.l}) : '') + (s.b ? mens({x: 262, y: 176, k: '#5c7f52', v: s.b}) + mens({x: 324, y: 176, k: BLAUW, v: s.b}) + wolk(232, 46, 'Ik was er net.', {px: 258, py: 94, v: s.b}) + pijl(178, 128, 236, 128, {r: GOED, d: 4, v: s.b}) + wolk(314, 80, 'Open!', {px: 322, py: 96, v: s.b}) : '') + (s.c ? kaartje(158, 80, 'andere bron', {k: GEEL, v: s.c, m: 14}) : '')});
maak('nw-drempel', {naam: 'Een verkeersdrempel remt alle auto’s, ook de ambulance.', h: 180,
  scenes: [
    ['In een straat rijden ze te hard. Er komt een drempel.', {x: 0}],
    ['De hardrijder moet nu remmen. Dat is de bedoeling.', {x: 1}],
    ['Maar de ambulance moet ook over de drempel. Die is nu later.', {x: 1, y: 1}],
    ['Zo is het ook online: een rem op onzin remt ook <b>belangrijk nieuws</b>.', {z: 1}]
  ], teken: s => { const auto = (x, k, t) => G(1, R(-32, -26, 64, 22, {k, rx: 5}) + P('M-18 -26l8 -14h22l8 14z', {k: '#dce9f5'}) + C(-18, -3, 7, {k: INKT}) + C(18, -3, 7, {k: INKT}) + (t ? T(0, t === '✚' ? -10 : -50, t, {m: 14}) : ''), `translate(${n1(x)} 130)`); return R(0, 130, 360, 50, {k: '#b9bfca', r: false, rx: 0}) + P('M206 130q22 -20 44 0z', {k: GEEL}) + auto(50 + 116 * s.x + 146 * (s.y || 0), '#d9695f', s.z ? 'onzin' : '') + (s.y ? G(s.y, auto(40 + 100 * s.y, '#fff', s.z ? 'nieuws' : '✚')) : '') + (s.x > .8 && !(s.y > .3) ? T(166, 76, 'remmen!', {v: s.x}) : '') + (s.y > .8 && !s.z ? T(140, 76, 'ook remmen', {v: s.y, k: FOUT}) : '') + (s.z ? T(228, 156, 'maatregel', {v: s.z, halo: false}) : ''); }});

export const HULP = {
  'nw-soorten': {snap: tekst('nw-opzet', 'De woorden lijken op elkaar. Let op het begin: <strong>mis</strong> van vergissing, <strong>des</strong> van opzet.', 'Je ziet het verschil niet aan het bericht. Je moet weten wat de afzender wilde. Weet je dat niet, noem het dan onjuiste informatie.')},
  'nw-netwerk': {geen: 'Het netwerk staat ernaast en beweegt mee.'},
  'nw-emotie': {snap: tekst('nw-delen', 'Waarom wint een vreemd bericht het van een gewoon bericht? Denk aan wat jij thuis vertelt. Niet: <strong>de bus was op tijd</strong>. Wel iets waar je van schrikt.', 'Iets wat verzonnen is, kan makkelijker verrassend zijn dan iets wat echt gebeurt.')},
  'nw-algoritme': {snap: tekst('nw-bubbel', 'Een algoritme is een <strong>vast rijtje regels</strong>. Het weet niet of iets waar is. Het telt waar jij op tikt en laat daar meer van zien.', 'Zo schuift je feed langzaam op. Je kiest het niet expres en je merkt het vaak niet.'), meer: '<p>Hoe sterk is zo’n bubbel echt? Onderzoekers vinden dat hij vaak <strong>kleiner</strong> is dan mensen denken. De meeste mensen halen hun nieuws op meer plekken: online, op tv, via school en van vrienden.</p><p>Dat maakt de regels van een platform niet onbelangrijk. Ze bepalen nog steeds wat je het eerst ziet.</p>'},
  'nw-broncontrole': { voorkennis: [{ naar: '../../nederlands/spelling/bronnen-en-reclame.html', tekst: 'Bronnen en reclame', waarom: 'Daar leer je stap voor stap een bron controleren.' }],snap: tekst('nw-buren', 'Lateraal betekent <strong>zijwaarts</strong>. Je kijkt niet dieper in het bericht, maar opzij: naar wat anderen zeggen.', 'Een nepbericht kan er heel netjes uitzien. Aan de buitenkant kun je het dus vaak niet zien. Een tweede bron die er los van staat, helpt meer.')},
  'nw-maatregelen': {snap: tekst('nw-drempel', 'Waarom doen platforms niet gewoon alles tegelijk? Omdat een rem <strong>geen verschil ziet</strong> tussen onzin en belangrijk nieuws.', 'Een drempel in de straat houdt ook de ambulance op. Bij elke maatregel weeg je dus af wat je wint en wat je verliest.')},
  'nw-belang': {geen: 'Afsluitende stap zonder nieuwe moeilijkheid.'},
  vervolg: [{naar: '../verkiezingen/index.html', tekst: 'Verkiezingen', waarom: 'Je weet nu hoe nieuws rondgaat. Daar zie je hoe partijen kiezers proberen te overtuigen.'}]
};
