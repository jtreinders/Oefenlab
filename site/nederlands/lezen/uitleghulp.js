/* Hulpteksten bij Uitleg van Teksten lezen (LABSTIJL.md §7a, issue #2276). De stap-ID's staan bij `uid` in dias() in lezen.js. */
import {vel, gezicht} from '../leesbeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, GRIJS, GEEL, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('lz-inzoomen', {naam: 'Je kijkt eerst van ver naar een stad en komt steeds dichterbij.', h: 190,
  scenes: [
    ['Van ver zie je alleen: dit is een stad. Zo ver sta je bij <b>oriënterend</b> lezen.', {z: 1}],
    ['Iets dichterbij zie je de wijken: oud, nieuw, haven. Dat is <b>globaal</b> lezen.', {z: 1.7}],
    ['Nu loop je door de straat en zie je elk huis. Dat is <b>precies</b> lezen.', {z: 3.4}],
    ['Terug naar huis vertel je kort hoe de stad was. Dat is de <b>afronding</b>.', {z: 1, w: 1}]
  ], teken: (s, nu) => {
    const huizen = [[-70, 0, '#e2b48a'], [-54, 4, '#d99a7c'], [-60, -14, '#e2b48a'], [-14, -2, '#9db9d8'], [4, 4, '#b7cfe6'], [-4, -16, '#9db9d8'], [50, 0, '#a7cfae'], [68, 5, '#8dbf98'], [58, -14, '#a7cfae']];
    return R(0, 0, 360, 190, {k: '#eef4fa', r: false, rx: 0}) + `<g transform="translate(180 100) scale(${s.z.toFixed(2)})">` + R(-92, -30, 184, 46, {k: '#dfe6d3', r: false, rx: 14}) + huizen.map(([x, y, k]) => R(x - 6, y - 8, 12, 11, {k, rx: 1, d: .8}) + P(`M${x - 8} ${y - 8}L${x} ${y - 14}L${x + 8} ${y - 8}Z`, {k: '#7c4a3a', d: .8})).join('') + '</g>'
      + (nu.fase === 1 ? T(62, 44, 'oud') + T(180, 34, 'nieuw') + T(292, 44, 'haven') : '') + (s.w ? wolk(180, 34, 'Een drukke havenstad.', {v: nu.fase === 3 ? nu.u : 0, py: 78}) : '');
  }});
maak('lz-paraplu', {naam: 'Een paraplu met de kernzin erop, en daaronder de andere zinnen.', h: 215,
  scenes: [
    ['Dit zijn drie losse zinnen uit één alinea.', {p: 0, a: 1, b: 1}],
    ['Deze zin is breed: de andere twee passen eronder. Dat is de <b>kernzin</b>.', {p: 1}],
    ['Een speurhond is een voorbeeld van zo’n hulp. Een blindengeleidehond ook.', {o: 1}],
    ['Andersom lukt niet. Onder ‘speurhond’ past de blindengeleidehond niet.', {p: 0, o: 0, x: 1}]
  ], teken: s => {
    const y = 48;
    return P(`M20 ${y + 40}Q30 6 180 6Q330 6 340 ${y + 40}Z`, {k: '#cfe0f3', v: s.p}) + L(180, y + 40, 180, 200, {v: s.p, d: 4})
      + kaartje(180, 56, 'Honden helpen mensen.', {r: s.p > .5 ? GOED : INKT, d: s.p > .5 ? 3 : 2})
      + (s.x ? P('M12 150Q14 92 92 92Q170 92 172 150Z', {k: '#f6d9c8', v: s.x}) : '')
      + kaartje(92, 128, 'Een speurhond', {v: 1}) + T(92, 158, 'zoekt vermisten') + kaartje(268, 128, 'Een geleidehond', {}) + T(268, 158, 'wijst de weg')
      + (s.o ? pijl(140, 72, 100, 108, {v: s.o, r: GOED}) + pijl(220, 72, 260, 108, {v: s.o, r: GOED}) : '') + (s.x ? kruis(268, 188, s.x) : '');
  }});
maak('lz-onderwerp-zin', {naam: 'Twee mensen praten over een film: eerst waarover, dan wat de film erover zegt.', h: 190,
  scenes: [
    ['‘Waar gaat die film over?’ ‘Over pinguïns.’ Dat is het <b>onderwerp</b>.', {a: 1}],
    ['‘En wat vertelt de film daarover?’ Nu heb je meer nodig dan één woord.', {v: 1}],
    ['‘Pinguïns blijven warm doordat ze dicht bij elkaar staan.’ Dat is de <b>hoofdgedachte</b>.', {h: 1, a: 0}]
  ], teken: s => mens({x: 50, y: 182, k: ORANJE, arm: [-15, 35]}) + mens({x: 310, y: 182, arm: [-35, 15]})
      + (s.v ? wolk(90, 76, 'En dan?', {px: 60, py: 100, v: s.v * (1 - (s.h || 0))}) : wolk(96, 76, 'Waarover?', {px: 60, py: 100}))
      + wolk(262, 56, 'pinguïns', {px: 304, py: 98, v: s.a}) + (s.h ? wolk(200, 48, ['Pinguïns blijven warm', 'doordat ze dicht bij', 'elkaar staan.'], {px: 302, py: 100, v: s.h, k: '#e2f3e8'}) : '')});
maak('lz-deken', {naam: 'Een deken over drie bedden: te klein, te groot en precies goed.', h: 190,
  scenes: [
    ['Drie alinea’s liggen naast elkaar: slaap, eten en sporten. De hoofdgedachte is de deken.', {x: 20, b: 0}],
    ['‘Slaap is gezond’ bedekt er maar één. Te smal.', {b: 100, v: 1}],
    ['‘Het leven is mooi’ gaat ver over de rand. Te breed: dat staat nergens.', {x: -40, b: 440, v: 0}],
    ['‘Slaap, eten en sporten houden je fit’ past precies.', {x: 20, b: 320, g: 1}]
  ], teken: (s, nu) => rij(3, i => vel(24 + i * 108, 62, 96, 96, {regels: 4}) + T(72 + i * 108, 180, ['slaap', 'eten', 'sporten'][i]))
      + (s.b > 2 ? R(s.x, 84, s.b, 62, {k: ['', '#f6c9a8', '#f6c9a8', '#bfe5c8'][nu.fase] || '#fff', v: .92}) : '')
      + (nu.fase === 1 ? T(70, 120, 'te smal', {halo: false, v: nu.u}) : nu.fase === 2 ? T(180, 120, 'te breed', {halo: false, v: nu.u}) : nu.fase === 3 ? T(180, 120, 'past', {halo: false, v: nu.u}) + vink(180, 40, nu.u) : '') });
maak('lz-puzzel', {naam: 'Een puzzel met een gat: de stukken eromheen geven de vorm van het ontbrekende woord.', h: 190,
  scenes: [
    ['Lies was ▢ : ze wilde alles meteen weten. Je kent één woord niet.', {}],
    ['Lees wat eromheen staat. Dat zijn de puzzelstukken die je al hebt.', {r: 1}],
    ['Bedenk wat er past: iemand die alles wil weten.', {w: 1}],
    ['Vul het in en lees de zin opnieuw. Klopt hij? Dan heb je goed geraden.', {i: 1}]
  ], teken: s => {
    const st = (x, y, t, k, v = 1) => R(x, y, 104, 46, {k, v, rx: 8}) + T(x + 52, y + 29, t, {halo: false, v});
    const k = s.r ? '#cfe0f3' : '#fff', w = s.w || 0, i = s.i || 0;
    return st(14, 20, 'Lies was', k) + R(128, 20, 104, 46, {k: '#fff', s: 1, rx: 8}) + T(180, 50, '?', {m: 22, v: 1 - i}) + st(14, 76, 'ze wilde', k) + st(128, 76, 'alles', k) + st(242, 76, 'weten', k)
      + (w ? R(242 - 114 * i, 134 - 114 * i, 104, 46, {k: GEEL, v: w, rx: 8}) + T(294 - 114 * i, 163 - 114 * i, 'benieuwd', {halo: false, v: w}) : '') + (i ? vink(300, 43, i) : '');
  }});
maak('lz-wip', {naam: 'Een wip met aan elke kant een woord. In het midden staat maar.', h: 180,
  scenes: [
    ['‘Vroeger was de straat druk, maar nu is hij verlaten.’ Je kent <i>verlaten</i> niet.', {h: 0}],
    ['<b>Maar</b> is het draaipunt van een wip. Druk staat aan de ene kant.', {h: 12, m: 1}],
    ['Verlaten staat dus aan de andere kant: het tegenovergestelde van druk.', {h: -12, o: 1}]
  ], teken: s => P('M146 162L180 104L214 162Z', {k: GEEL}) + T(180, 154, 'maar', {halo: false, m: 14})
      + `<g transform="rotate(${(-s.h).toFixed(1)} 180 102)">` + R(40, 98, 280, 8, {k: '#b98a5e'}) + kaartje(84, 80, 'druk', {k: s.m ? '#cfe0f3' : '#fff'}) + kaartje(276, 80, 'verlaten', {k: s.o ? '#f6d9c8' : '#fff'}) + '</g>'
      + (s.o ? T(276, 170, 'dus: heel stil', {v: s.o, k: GOED}) : '')});
maak('lz-hoofd-benen', {naam: 'Dezelfde persoon na twee teksten: de ene verandert de mening, de andere zorgt voor een actie.', h: 200,
  scenes: [
    ['Twee teksten over hetzelfde asiel. Wat gebeurt er met de lezer?', {}],
    ['Tekst 1 geeft redenen: ‘Een asielhond is een goede keus, want …’ De lezer <b>denkt</b> er nu anders over.', {d: 1}],
    ['Tekst 2 zegt: ‘Kom zaterdag helpen!’ De lezer <b>gaat</b> erheen.', {g: 1, x: 300}]
  ].map(([z, s], i) => [z, i ? s : {x: 210}]), teken: (s, nu) => {
    const loop = nu.fase === 2 && nu.u < 1 ? Math.sin(nu.u * 14) * 24 : 9;
    return vel(14, 60, 70, 90, {kleur: s.d && !s.g ? {1: BLAUW, 2: BLAUW} : {}}) + T(49, 50, 'tekst 1') + mens({x: 120, y: 190, arm: s.d ? [-10, 150] : [-10, 12], k: BLAUW})
      + (s.d ? wolk(134, 66, ['O ja,', 'dat klopt'], {px: 124, py: 100, v: s.d, k: '#dbe8f7', m: 14}) : '')
      + L(182, 20, 182, 190, {r: GRIJS}) + vel(196, 60, 60, 90, {kleur: s.g ? {2: ORANJE} : {}}) + T(226, 50, 'tekst 2')
      + mens({x: s.g ? s.x - 20 : 280, y: 190, k: ORANJE, been: [-loop, loop], arm: [loop, -loop]}) + (s.g ? pijl(300, 176, 350, 176, {v: s.g, r: ORANJE}) : '');
  }});

export const HULP = {
  'lz-plan': {snap: tekst('lz-inzoomen', 'Waarom lees je dezelfde tekst een paar keer? Vergelijk het met een <strong>stad</strong> die je niet kent. Kijk je meteen naar één voordeur, dan weet je niet waar je bent.', 'Eerst van ver kijken, dan steeds dichterbij. Zo weet je bij elke zin al waar hij bij hoort.')},
  'lz-orient': {geen: 'Eén korte handeling; de tekst ernaast laat precies het stuk zien dat je leest.'},
  'lz-globaal': {geen: 'De eerste en laatste zinnen zijn in de tekst ernaast gemarkeerd.'},
  'lz-precies': {snap: tekst('lz-paraplu', 'De kernzin is niet altijd de mooiste of de eerste zin. Zie hem als een <strong>paraplu</strong>: de andere zinnen van de alinea passen eronder.', 'Vraag bij elke zin: zijn de andere zinnen hier een voorbeeld of uitleg van? Dan heb je de kernzin.')},
  'lz-afronding': {geen: 'De volgende vier stappen werken dit uit met een kort voorbeeld.'},
  'lz-onderwerp': {geen: 'Eén begrip met een voorbeeld. Het verschil met de hoofdgedachte komt twee stappen later.'},
  'lz-kern': {geen: 'Voorbeeld bij de kernzin; de hulp staat bij Precies lezen.'},
  'lz-hoofd': {snap: tekst('lz-onderwerp-zin', 'Het onderwerp en de hoofdgedachte lijken op elkaar. Stel dat een vriend vraagt naar een film. Eerst zeg je <strong>waarover</strong> hij gaat. Dat is het onderwerp, in een paar woorden.', 'Daarna vertel je wat de film daarover <strong>zegt</strong>. Dat is de hoofdgedachte: altijd een hele zin.')},
  'lz-controle': {snap: tekst('lz-deken', 'Een zin kan wáár zijn en toch niet de hoofdgedachte. Leg hem als een <strong>deken</strong> over alle alinea’s.', 'Bedekt hij er maar één? Dan is hij te smal. Steekt hij ver uit, omdat hij iets zegt wat niet in de tekst staat? Dan is hij te breed.')},
  'lz-raad-synoniem': {snap: tekst('lz-puzzel', 'Je hoeft een moeilijk woord niet te kennen. Zie de zin als een <strong>puzzel</strong> met één gat. De woorden eromheen laten zien welke vorm erin past.', 'Vul een woord in dat je wel kent en lees de zin nog eens. Klopt de zin nog, dan zit je dichtbij.')},
  'lz-raad-omschrijving': {geen: 'Zelfde aanpak als bij het synoniem; de aanwijzing is gemarkeerd.'},
  'lz-raad-voorbeeld': {geen: 'Zelfde aanpak als bij het synoniem; de aanwijzing is gemarkeerd.'},
  'lz-raad-tegenstelling': {snap: tekst('lz-wip', 'Hier staat de betekenis er niet. Je leest juist het <strong>omgekeerde</strong>. Denk aan een wip met <i>maar</i> als draaipunt.', 'Zoek eerst het woord dat je wel kent. Draai dat om. Dan heb je ongeveer de betekenis van het moeilijke woord.')},
  'lz-doel-informeren': {geen: 'Duidelijk doel met een voorbeeldtekst ernaast.'},
  'lz-doel-instrueren': {geen: 'Duidelijk doel met een voorbeeldtekst ernaast.'},
  'lz-doel-overtuigen': {geen: 'Het verschil met activeren staat bij de hulp van die stap.'},
  'lz-doel-amuseren': {geen: 'Duidelijk doel met een voorbeeldtekst ernaast.'},
  'lz-doel-activeren': {snap: tekst('lz-hoofd-benen', 'Overtuigen en activeren lijken op elkaar. Kijk wat er met de lezer moet gebeuren.', 'Moet er iets in zijn <strong>hoofd</strong> veranderen, zijn mening? Dan is het overtuigen. Moet hij zijn <strong>benen</strong> gebruiken: komen, kopen, meedoen? Dan is het activeren.')},
  vervolg: [{naar: '../taal-herkennen/index.html', tekst: 'Taal herkennen', waarom: 'Je weet nu waarom iemand schrijft. Daar leer je feiten, meningen en argumenten herkennen.'}, {naar: '../tekstverbanden/index.html', tekst: 'Tekstverbanden', waarom: 'Daar zie je hoe zinnen en alinea’s samenhangen.'}]
};
