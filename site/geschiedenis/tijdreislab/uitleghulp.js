/* Hulpteksten bij Uitleg van Grenzen door de tijd (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in lessons in oefenen.js; lab.js zet de knoppen neer. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

const vlak = (d, k, o = {}) => P(d, {k, d: 2, ...o});
maak('gt-klassenfoto', {naam: 'Twee klassenfoto’s van dezelfde groep. In de tussentijd is er veel gebeurd.', h: 190,
  scenes: [
    ['Een klassenfoto in september. Er staan vier kinderen op.', {}],
    ['Een foto in juni: weer vier kinderen. Dus er is niets veranderd?', {b: 1}],
    ['Jawel. Eén kind is verhuisd en er kwam een ander kind bij. Dat gebeurde tussen de foto’s.', {c: 1}],
    ['Een historische kaart is ook zo’n foto. Wat er <b>tussen</b> twee kaarten gebeurde, zie je niet.', {d: 1}]
  ], teken: s => { const f = (x, t, laatste, v = 1) => G(v, R(x, 34, 136, 104, {k: '#fdf6e3', d: 3}) + rij(4, i => mens({x: x + 22 + i * 31, y: 130, m: .85, k: i === 3 ? laatste : [BLAUW, '#5c7f52', GEEL][i]})) + T(x + 68, 160, t)); return f(14, 'september', FOUT) + f(210, 'juni', '#7a4d7c', s.b || 0) + (s.c ? L(154, 86, 206, 86, {s: 1, v: s.c}) + T(180, 76, '?', {m: 24, k: ORANJE, v: s.c}) : '') + (s.d ? kaartje(180, 18, 'kaart van een jaar = foto', {k: GEEL, v: s.d}) : ''); }});
maak('gt-grens', {naam: 'Een grenslijn op de kaart en dezelfde grens in het echt: soldaten, maar ook een markt.', h: 190,
  scenes: [
    ['Op de kaart is een grens een dunne lijn. Links binnen, rechts buiten.', {k: 1}],
    ['In het echt was het een strook langs de rivier. Met torens en soldaten.', {k: 0, a: 1}],
    ['Maar ook met boten en een markt. Mensen van beide kanten kochten er spullen.', {b: 1}],
    ['De lijn op de kaart is dus een korte samenvatting van een drukke plek.', {c: 1}]
  ], teken: s => { const e = 1 - s.k; return R(0, 0, 360, 190, {k: '#e6eed9', r: false, rx: 0}) + R(0, 0, 180, 190, {k: '#f0cfc0', r: false, rx: 0, v: .8}) + (e > .02 ? P('M168 0Q196 60 172 100T184 190', {r: '#7fb0d6', d: 34, v: e}) : '') + (s.k > .02 ? L(180, 0, 180, 190, {r: FOUT, d: 4, v: s.k}) : '') + T(60, 24, 'binnen het rijk', {m: 14}) + T(300, 24, 'erbuiten', {m: 14}) + (s.a ? G(s.a, R(100, 74, 28, 62, {k: '#b98a5e'}) + P('M94 74L114 52L134 74Z', {k: '#8a5a3c'}) + mens({x: 74, y: 138, m: .8, k: FOUT})) : '') + (s.b ? G(s.b, P('M158 124h40l-8 14h-24z', {k: '#8a5a3c'}) + L(178, 124, 178, 100) + P('M178 100l14 18h-14z', {k: '#fff'}) + mens({x: 250, y: 150, m: .8, k: '#5c7f52', arm: [-10, 70]}) + mens({x: 312, y: 150, m: .8, k: BLAUW, arm: [-70, 10]}) + R(266, 126, 32, 24, {k: '#c98a5a'}) + T(281, 172, 'markt', {m: 14})) : '') + (s.c ? L(180, 0, 180, 190, {r: FOUT, d: 4, s: 1, v: s.c}) : ''); }});
maak('gt-overtrek', {naam: 'Een oude tekening op doorzichtig papier wordt over een nieuwe gelegd.', h: 190,
  scenes: [
    ['Twee tekeningen van dezelfde tuin: vorig jaar en nu. Zoek de verschillen.', {x: 0}],
    ['Naast elkaar is dat lastig. Trek de oude tuin over op doorzichtig papier.', {x: 0, l: 1}],
    ['Schuif de lijnen over de nieuwe tuin. De vijver stak vroeger verder uit.', {x: 1}],
    ['De <b>streeplijn</b> op de kaart is zo’n overtrek van het oude jaar.', {x: 1, n: 1}]
  ], teken: s => { const nu = 206 - 78 * s.x, oud = 20 + 108 * s.x; return G(1, R(0, 0, 130, 120, {k: '#dfeed4'}) + vlak('M26 40Q60 22 72 52T58 96Q22 98 26 40Z', '#8fbfe0') + R(90, 16, 28, 28, {k: '#b05a3c'}), `translate(${n1(nu)} 34)`) + T(nu + 65, 174, 'nu') + G(1, (s.l ? '' : R(0, 0, 130, 120, {k: '#dfeed4'})) + vlak('M20 40Q60 10 100 56T64 108Q14 104 20 40Z', s.l ? 'none' : '#8fbfe0', {r: ORANJE, s: s.l ? 1 : 0, d: 3}), `translate(${n1(oud)} 34)`) + T(oud + 65, 24, 'vorig jaar', {k: ORANJE}) + (s.n ? kaartje(310, 90, 'overtrek', {k: GEEL, v: s.n, m: 14}) : ''); }});
maak('gt-los', {naam: 'Een schoolplein waarvan een stuk los ligt, aan de andere kant van de straat.', h: 180,
  scenes: [
    ['Een school heeft twee stukken plein aan elkaar.', {s: 0}],
    ['Er komt een straat dwars doorheen. Die straat is van iemand anders.', {s: 1}],
    ['Het rechterstuk hoort nog steeds bij de school. Maar je moet eerst de straat over.', {p: 1}],
    ['Zo lag Oost-Pruisen los van Duitsland, met Pools gebied ertussen.', {n: 1}]
  ], teken: s => R(20, 30, 320, 120, {k: '#bcd0ea'}) + (s.s ? R(188, 22, 62, 136, {k: '#f8dcc2', rx: 0, v: s.s}) : '') + (s.n > .5 ? T(104, 60, 'Duitsland', {halo: false}) + T(219, 60, 'Polen', {halo: false}) + T(295, 54, 'Oost-', {m: 14, halo: false}) + T(295, 70, 'Pruisen', {m: 14, halo: false}) : T(104, 60, 'school', {halo: false}) + (s.s > .5 ? T(219, 60, 'straat', {halo: false}) + T(295, 60, 'school', {halo: false}) : '')) + mens({x: 104 + (s.p ? 190 * s.p : 0), y: 142, m: .9, k: ORANJE})});
maak('gt-flat', {naam: 'Vier gezinnen in een flat maken samen afspraken, maar houden hun eigen voordeur.', h: 190,
  scenes: [
    ['Vier gezinnen in één gebouw. Ieder heeft een eigen voordeur en eigen regels.', {}],
    ['Samen spreken ze dingen af: over de tuin, de hal en de fietsen.', {a: 1}],
    ['Achter de eigen deur beslissen ze nog steeds zelf.', {b: 1}],
    ['Zo werkt de <b>Europese Unie</b>: gedeelde regels, maar aparte landen met eigen grenzen.', {c: 1}]
  ], teken: s => rij(4, i => { const x = 30 + (i % 2) * 90, y = 30 + Math.floor(i / 2) * 66; return R(x, y, 90, 66, {k: ['#cfe0f3', '#fdf0c4', '#e2f3e8', '#f6d9c8'][i], d: s.c ? 3.5 : 2}) + R(x + 58, y + 26, 22, 40, {k: '#8a5a3c'}) + mens({x: x + 26, y: y + 63, m: .72, k: [BLAUW, '#7a4d7c', '#5c7f52', FOUT][i]}) + (s.b ? C(x + 75, y + 48, 3.5, {k: GEEL, v: s.b, d: 1}) : ''); }) + (s.a ? kaartje(284, 60, 'samen: tuin, hal', {k: GEEL, v: s.a, m: 14}) + pijl(284, 78, 226, 96, {r: ORANJE, v: s.a}) : '') + (s.b ? kaartje(284, 128, 'zelf: binnen', {v: s.b, m: 14}) : '') + (s.c ? T(120, 182, 'landen blijven aparte landen', {v: s.c, m: 14}) : '')});
maak('gt-club', {naam: 'Een groepje begint een eigen voetbalclub. Jaren later zegt de oude club: jullie zijn een echte club.', h: 190,
  scenes: [
    ['Een groepje stapt uit de club. Ze gaan voor zichzelf spelen.', {x: 1}],
    ['Ze kiezen een eigen bestuur en een eigen shirt. Dat gaat jaren goed.', {v: 1}],
    ['Maar de oude club blijft roepen: ‘Jullie horen bij ons!’', {r: 1}],
    ['Pas veel later zegt de oude club: ‘Goed, jullie zijn een eigen club.’ Dat is <b>erkennen</b>.', {r: 0, e: 1}]
  ], teken: s => T(80, 184, 'oude club') + rij(4, i => mens({x: 34 + i * 30, y: 166, m: .9, k: BLAUW, arm: s.r && i === 3 ? [-10, 90] : [-10, 10]})) + rij(3, i => mens({x: 170 + i * 30 + 70 * s.x, y: 166, m: .9, k: s.v > .5 ? ORANJE : BLAUW})) + (s.v ? L(222, 60, 222, 166, {d: 4, v: s.v}) + P('M222 60h44l-10 12l10 12h-44z', {k: ORANJE, v: s.v}) + T(288, 184, 'nieuwe club', {v: s.v}) : '') + (s.r ? wolk(118, 60, 'Jullie horen bij ons!', {px: 122, py: 102, v: s.r}) : '') + (s.e ? wolk(110, 60, ['Goed, jullie zijn', 'een eigen club.'], {px: 122, py: 102, v: s.e}) + vink(330, 72, s.e) : '')});
maak('gt-drone', {naam: 'Een foto van een camera die steeds hoger vliegt.', h: 190,
  scenes: [
    ['Een drone hangt vlak boven je straat. Je ziet je eigen voordeur.', {z: 0}],
    ['Hij gaat hoger. Nu zie je de hele wijk, maar de deur niet meer.', {z: 1}],
    ['Nog hoger: de stad is een vlekje. Je ziet wel de kust en de zee.', {z: 2}],
    ['Veel gebied betekent weinig details. Je kiest dus de kaart die bij je vraag past.', {n: 1}]
  ], teken: s => { const f = Math.pow(4.2, -s.z), huis = (x, y, k) => G(1, R(-16, -10, 32, 24, {k, d: 2}) + P('M-20 -10L0 -28L20 -10Z', {k: '#8a5a3c', d: 2}) + R(-4, 0, 9, 14, {k: BLAUW, d: 1}), `translate(${x} ${y})`); return R(90, 8, 180, 156, {k: '#dfeed4', rx: 4, d: 4}) + `<svg x="92" y="10" width="176" height="152" viewBox="-88 -76 176 152">` + G(1, P('M420 -2000Q300 -300 520 0T400 2000H3000V-2000Z', {k: '#8fbfe0', d: 12}) + L(-400, 40, 400, 40, {r: '#b9bfca', d: 18}) + (f > .02 ? rij(49, i => { const a = i % 7 - 3, b = Math.floor(i / 7) - 3; return huis(a * 62, b * 84 + 12, ['#f0d9b8', '#f6d9c8', '#fdf0c4'][(i * 5) % 3]); }) : ''), `scale(${(2.6 * f).toFixed(4)})`) + '</svg>' + T(180, 184, ['jouw straat', 'jouw wijk', 'stad en kust'][Math.round(s.z)]) + (s.n ? T(45, 70, 'veel', {v: s.n}) + T(45, 90, 'land', {v: s.n}) + T(315, 70, 'weinig', {v: s.n}) + T(315, 90, 'details', {v: s.n}) : ''); }});

export const HULP = {
  'gt-legenda': {geen: 'Vaste volgorde: titel, jaartal, legenda en schaal; de kaart staat ernaast.'},
  'gt-peiljaar': {snap: tekst('gt-klassenfoto', 'Een peiljaar is het jaar van de <strong>foto</strong>. De kaart laat alleen dat ene moment zien.', 'Zie je op twee kaarten iets anders? Dan weet je dat er in de tussentijd iets veranderde. Niet wanneer precies, en ook niet waarom. Daar heb je andere bronnen voor nodig.')},
  'gt-limes': {snap: tekst('gt-grens', 'Denk bij een Romeinse grens niet aan een <strong>muur of een hek</strong>. Hier was de rivier de grens, met daarlangs een weg, forten en wachttorens.', 'Mensen konden er langs, maar de Romeinen hielden in de gaten wie er overstak en wat er werd verkocht.')},
  'gt-republiek': {snap: tekst('gt-club', '<strong>Erkennen</strong> is iets anders dan beginnen. De Republiek bestuurde zichzelf al tientallen jaren, terwijl Spanje bleef vechten.', 'In 1648 zei ook Spanje: dit is een eigen land. Vanaf dat moment was het geen ruzie meer, maar een afspraak op papier.')},
  'gt-vergelijken': {snap: tekst('gt-overtrek', 'Twee kaarten in één beeld: dat is even wennen. Lees ze <strong>na elkaar</strong>. Kijk eerst alleen naar de kleur: dat is het ene jaar.', 'Volg daarna met je vinger de streeplijn: dat is het andere jaar. Waar ze niet op elkaar liggen, is iets veranderd.')},
  'gt-interbellum': {snap: tekst('gt-los', 'Hoe kan een stuk land los liggen en er toch bij horen? Een land is geen puzzelstuk. Het gaat om <strong>wie er bestuurt</strong>, niet of alles aan elkaar vast zit.', 'Zulke stukken bestaan nog steeds. Alaska hoort bij de Verenigde Staten, maar Canada ligt ertussen.')},
  'gt-eu': {snap: tekst('gt-flat', 'De Europese Unie is <strong>geen nieuw land</strong>. Je ziet haar dus niet als één gekleurd vlak.', 'Denk aan een flat. De bewoners regelen samen wat van iedereen is. Toch heeft elk gezin een eigen huis en een eigen sleutel.')},
  'gt-schaal': { voorkennis: [{ naar: '../../aardrijkskunde/kaarten-lezen/index.html', tekst: 'Kaarten lezen', waarom: 'Daar oefen je met de schaal van een kaart.' }],snap: tekst('gt-drone', 'Hoe <strong>hoger</strong> je hangt, hoe meer land je ziet. En hoe kleiner alles wordt.', 'Een wereldkaart is van heel hoog gemaakt. Je ziet de hele zeereis, maar geen haven of straat. Wil je die zien, dan heb je een kaart van dichterbij nodig.')},
  vervolg: [{naar: '../handelslab/index.html', tekst: 'Handelsroutes', waarom: 'Je hebt de route naar Java gezien. Daar volg je wat er over die route ging en wie de macht had.'}, {naar: '../industriele-revolutie/index.html', tekst: 'Industriële revolutie', waarom: 'Na 1815 veranderde niet alleen de kaart, maar ook het werk.'}]
};
