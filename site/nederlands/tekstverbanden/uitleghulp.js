/* Hulpteksten bij Uitleg van Tekstverbanden (LABSTIJL.md §7a, issue #2276). De stap-ID's staan bij `uid` in dias() in tv.js. */
import {vel} from '../leesbeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('tv-borden', {naam: 'Een fietser op een weg met borden. Elk bord is een signaalwoord.', h: 180,
  scenes: [
    ['Een signaalwoord is een verkeersbord. Het zegt wat er na de bocht komt.', {x: 40, y: 140}],
    ['<b>Ook</b>: je gaat rechtdoor. Er komt nog zoiets bij.', {x: 140, y: 140}],
    ['<b>Maar</b>: scherpe bocht. Nu komt het tegenovergestelde.', {x: 235, y: 140}],
    ['Zie je het bord op tijd, dan weet je al waar de zin heen gaat.', {x: 262, y: 52}]
  ], teken: s => P('M0 140H240Q262 140 262 118V0', {r: '#c9d0da', d: 34}) + P('M0 140H240Q262 140 262 118V0', {r: '#fff', d: 2, s: 1})
      + L(110, 112, 110, 74, {d: 4}) + kaartje(110, 58, 'ook', {k: '#cfe0f3'}) + pijl(94, 90, 126, 90, {r: BLAUW, d: 3}) + L(318, 172, 318, 120, {d: 4}) + kaartje(318, 104, 'maar', {k: '#f6d9c8'})
      + G(1, C(-10, 6, 7, {k: '#fff'}) + C(10, 6, 7, {k: '#fff'}) + L(-10, 6, 0, -4) + L(10, 6, 0, -4) + C(0, -16, 6, {k: HUID}) + L(0, -10, 0, -4, {r: ORANJE, d: 6}), `translate(${n1(s.x)} ${n1(s.y)}) rotate(${s.y < 139 ? n1((139 - s.y) / 87 * -90) : 0})`)});
maak('tv-domino', {naam: 'Omvallende dominostenen naast iemand die een keuze maakt.', h: 200,
  scenes: [
    ['Een bal rolt tegen de eerste steen.', {b: 44, d: 0}],
    ['De stenen vallen vanzelf. Niemand kiest dat. Dit is <b>oorzaak en gevolg</b>.', {b: 56, d: 1}],
    ['Nu kiest iemand: thee of cola?', {k: 1}],
    ['‘Ik neem thee, <b>want</b> ik wil straks slapen.’ Hier is een mens die kiest: een <b>reden</b>.', {t: 1}]
  ], teken: (s, nu) => L(6, 180, 178, 180) + C(n1(s.b - 24), 168, 11, {k: ORANJE}) + rij(5, i => { const a = Math.max(0, Math.min(1, s.d * 1.8 - i * .2)) * (i === 4 ? 88 : 66); return `<g transform="rotate(${n1(a)} ${54 + i * 17} 180)">` + R(45 + i * 17, 134, 9, 46, {k: '#fff', rx: 2}) + '</g>'; }) + T(94, 36, 'gebeurt vanzelf')
      + L(186, 16, 186, 190, {r: GRIJS}) + T(274, 36, 'iemand kiest') + (s.k ? G(s.k, R(204, 158, 24, 24, {k: '#e8c78f'}) + P('M228 162q10 8 0 16') + R(322, 146, 22, 36, {k: '#7a3b2e'}) + T(216, 198, 'thee', {m: 14}) + T(333, 198, 'cola', {m: 14})) + mens({x: 274, y: 184, v: s.k, k: ORANJE, arm: s.t ? [-75, -75] : [-10, 10]}) + (s.t ? wolk(274, 70, 'want ik wil slapen', {px: 274, py: 98, v: s.t, m: 14}) : '') : '')});
maak('tv-ladder', {naam: 'Iemand wil bij een appel en gebruikt een ladder.', h: 200,
  scenes: [
    ['Het <b>doel</b>: de appel plukken. Die hangt te hoog.', {l: -90, o: 0}],
    ['Het <b>middel</b>: een ladder. Je zet hem neer.', {l: 0, m: 1}],
    ['Je klimt <b>om</b> de appel <b>te</b> plukken. Het middel brengt je bij het doel.', {o: 1}]
  ], teken: s => { const o = s.o; return L(10, 190, 350, 190) + P('M300 190Q292 120 300 60', {r: '#8a5a3c', d: 16}) + C(290, 50, 46, {k: '#a7cfae'}) + (o < .95 ? C(238, 58, 9, {k: '#d9463b'}) : '')
      + G(1, L(-14, 0, -4, -110, {d: 4, r: '#8a5a3c'}) + L(14, 0, 6, -110, {d: 4, r: '#8a5a3c'}) + rij(5, i => L(-12 + i * 2, -14 - i * 20, 12 - i * 1.5, -14 - i * 20, {d: 3, r: '#8a5a3c'})), `translate(${n1(214 + s.l)} 190)`)
      + mens({x: 150 + 62 * o, y: 190 - 62 * o, arm: o > .3 ? [30, 150] : [-10, 12 + 60 * o], k: ORANJE}) + (o >= .95 ? C(226, 58, 9, {k: '#d9463b'}) : '') + kaartje(286, 22, 'doel', {k: GEEL}) + (s.m ? kaartje(214 + s.l, 172, 'middel', {v: s.m, k: '#cfe0f3'}) : ''); }});
maak('tv-sporen', {naam: 'Een speurder ziet aanwijzingen en trekt een conclusie.', h: 190,
  scenes: [
    ['Je ziet een natte paraplu bij de deur.', {a: 1}],
    ['En er staan natte voetstappen op de vloer.', {b: 1}],
    ['<b>Dus</b> heeft het geregend. Dat zag je niet: je bedacht het zelf.', {c: 1}]
  ], teken: s => L(10, 176, 350, 176) + G(s.a, P('M40 120Q60 82 80 120Z', {k: BLAUW}) + L(60, 118, 60, 166) + P('M60 166q0 8 8 6') + rij(3, i => P(`M${44 + i * 16} 128q-4 8 0 10q5 -2 0 -10z`, {k: '#8fc1ea', d: 1}))) + (s.b ? G(s.b, rij(4, i => P(`M${104 + i * 26} ${164 + (i % 2) * 6}h14`, {r: '#8fc1ea', d: 6}))) : '')
      + mens({x: 262, y: 176, arm: [-10, s.c ? 150 : 14], k: ORANJE}) + (s.c ? wolk(262, 50, 'Dus: regen!', {px: 262, py: 92, v: s.c, k: '#e2f3e8'}) + pijl(90, 100, 196, 60, {v: s.c, r: GOED}) : '')});
maak('tv-rugzak', {naam: 'Een briefje waarvan je zinnen weglaat, om te zien of de boodschap blijft.', h: 190,
  scenes: [
    ['Een briefje van je moeder. Wat is de hoofdzaak?', {a: 1, b: 1}],
    ['Haal de zon en de riem weg. Snap je het nog? Ja. Dat zijn <b>bijzaken</b>.', {a: 0}],
    ['Haal weg: ‘Laat de hond uit.’ Nu weet je niet meer wat je moet doen.', {b: 0}],
    ['Die zin moet terug. Dat is de <b>hoofdzaak</b>.', {b: 1, g: 1}]
  ], teken: s => { const r = (y, t, v, k) => R(60, y, 240, 32, {k, d: 1.5, s: v < .5}) + T(180, y + 21, t, {halo: false, v}); return R(40, 12, 280, 166, {k: '#fffbe8'}) + r(30, 'De zon schijnt lekker.', s.a, '#fff') + r(76, 'Laat de hond uit.', s.b, s.g ? '#bfe5c8' : '#fff') + r(122, 'Zijn riem is blauw.', s.a, '#fff') + (s.g ? vink(300, 92, s.g) : ''); }});

export const HULP = {
  'tv-wat': {snap: tekst('tv-borden', 'Je hoeft de tabel niet uit je hoofd te leren. Zie een signaalwoord als een <strong>verkeersbord</strong>: het zegt vooraf welke kant de tekst op gaat.', 'Lees je <i>maar</i>, dan verwacht je iets tegenovergestelds. Lees je <i>ook</i>, dan komt er nog zoiets bij. Zo lees je sneller.')},
  'tv-chronologisch': {geen: 'Eén duidelijk begrip; het signaalwoord is gemarkeerd.'},
  'tv-opsommend': {geen: 'Eén duidelijk begrip; het signaalwoord is gemarkeerd.'},
  'tv-tegenstellend': {geen: 'Eén duidelijk begrip; het bord met maar staat bij de eerste stap.'},
  'tv-vergelijkend': {geen: 'Eén duidelijk begrip; het signaalwoord is gemarkeerd.'},
  'tv-toelichtend': {geen: 'Eén duidelijk begrip; het signaalwoord is gemarkeerd.'},
  'tv-oorzakelijk': {snap: tekst('tv-domino', 'Oorzaak en reden zeggen allebei waarom. Zoek een <strong>mens die kiest</strong>.', 'Vallende dominostenen kiezen niets: dat gebeurt vanzelf, dus oorzaak en gevolg. Iemand die thee neemt, had ook cola kunnen nemen. Die heeft een reden.')},
  'tv-redengevend': {geen: 'De vergelijking met de dominostenen staat bij het oorzakelijke verband.'},
  'tv-doel-middel': {snap: tekst('tv-ladder', 'Vraag: wat wil iemand <strong>bereiken</strong>? Dat is het doel. Wat <strong>gebruikt</strong> of doet hij daarvoor? Dat is het middel.', 'Een reden kijkt vaak terug: iets is al zo. Een doel ligt nog vóór je. Je kunt er ‘met de bedoeling om’ tussen zetten.')},
  'tv-concluderend': {snap: tekst('tv-sporen', 'Bij een conclusie denk je als een <strong>speurder</strong>. Je ziet aanwijzingen en bedenkt zelf wat er gebeurd is.', 'Let op de richting. De regen maakt de paraplu nat: dat is oorzaak en gevolg. Jij ziet de natte paraplu en besluit dat het regende: dat is een conclusie.')},
  'tv-samenvattend': {geen: 'Eén duidelijk begrip; het signaalwoord is gemarkeerd.'},
  'tv-hoofdzaken': { voorkennis: [{ naar: '../lezen/index.html', tekst: 'Teksten lezen', waarom: 'Daar zoek je de hoofdgedachte van een tekst.' }],snap: tekst('tv-rugzak', 'Doe de <strong>weglaat-test</strong>. Streep één zin door en lees de rest. Weet je nog steeds wat je moet weten of doen? Dan was het een bijzaak.', 'Mis je nu het belangrijkste, dan heb je de hoofdzaak te pakken. Een leuk detail blijft een bijzaak.')},
  vervolg: [{ naar: '../schematisch-samenvatten/index.html', tekst: 'Schematisch samenvatten', waarom: 'Je kent nu verbanden en hoofdzaken. Daar zet je die in een schema.' }]
};
