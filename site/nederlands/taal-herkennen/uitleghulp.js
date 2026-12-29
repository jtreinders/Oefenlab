/* Hulpteksten bij Uitleg van Taal herkennen (LABSTIJL.md §7a, issue #2276). De stap-ID's staan bij `uid` in dias() in taal.js. */
import {gezicht} from '../leesbeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('th-ijs', {naam: 'Het ijs breken: eerst op een vijver, dan in een stille groep mensen.', h: 200,
  scenes: [
    ['‘Hij breekt het ijs.’ Letterlijk: hij hakt een gat in de vijver.', {l: 1, h: 60}],
    ['Nu een feestje. Niemand kent elkaar, niemand zegt iets. Er is geen ijs te zien.', {l: 0, f: 1}],
    ['Iemand maakt een grap. Iedereen lacht en gaat praten.', {g: 1}],
    ['Hij brak het ijs. Er brak niets echt. Het <b>beeld</b> past: iets hards en kouds is weg.', {b: 1}]
  ], teken: (s, nu) => G(s.l, R(20, 140, 320, 50, {k: '#cfe6f5', rx: 20}) + P('M200 140L214 152L206 166L226 176M214 152L236 148', {r: '#5b89ad'}) + mens({x: 150, y: 150, k: ORANJE, arm: [60 + 40 * Math.sin(nu.t * 60), 70 + 40 * Math.sin(nu.t * 60)]}) + L(176, 128, 206, 146, {d: 4, r: '#8a5a3c'}))
      + G(s.f || 0, rij(4, i => mens({x: 60 + i * 80, y: 190, k: [BLAUW, ORANJE, '#5c7f52', '#8a5b8f'][i], arm: s.g > .5 ? [-30, 40] : [-6, 6]})) + (s.g ? wolk(140, 76, 'Haha!', {px: 140, py: 106, v: s.g}) + wolk(300, 76, 'Leuk!', {px: 300, py: 106, v: s.g}) : rij(4, i => T(60 + i * 80, 100, '…', {m: 20}))) + (s.b ? kaartje(180, 26, 'ijs = de stille spanning', {v: s.b, k: GEEL}) : ''))});
maak('th-blok', {naam: 'Een spreekwoord blijft één vast blok. Een uitdrukking verandert mee met de zin.', h: 200,
  scenes: [
    ['Een spreekwoord is een vast blok. Je zegt het in zijn geheel.', {a: 1}],
    ['Een uitdrukking is maar een stuk van een zin: <i>op eieren lopen</i>. Wie loopt er? Dat staat er niet bij.', {b: 1}],
    ['Je zet haar in je eigen zin. Er komt een persoon bij …', {c: 1}],
    ['… en het werkwoord verandert mee: loopt, liep, gelopen.', {c: 2}]
  ], teken: (s, nu) => T(180, 22, 'spreekwoord') + R(30, 34, 300, 40, {k: '#cfe0f3', d: 3}) + T(180, 60, 'Oefening baart kunst.', {halo: false})
      + (s.b ? T(180, 110, 'uitdrukking', {v: s.b}) + (nu.fase < 2 ? kaartje(180, 140, 'op eieren lopen', {k: '#f6d9c8', v: s.b}) : kaartje(60, 140, nu.fase === 2 ? 'Papa' : 'Wij', {}) + kaartje(136, 140, nu.fase === 2 ? 'loopt' : 'liepen', {k: '#f6d9c8'}) + kaartje(236, 140, 'op eieren', {k: '#f6d9c8'}) + T(180, 182, 'heel voorzichtig zijn')) : '')});
maak('th-kleding', {naam: 'Dezelfde persoon in een trui en in een net pak, met een andere groet.', h: 200,
  scenes: [
    ['Bij vrienden draag je iets makkelijks. Je zegt: ‘Hoi, kom je ook?’', {n: 0}],
    ['Voor een gesprek met een directeur trek je iets nets aan.', {n: 1}],
    ['Je taal gaat mee: ‘Goedemiddag, hebt u even tijd?’', {t: 1}],
    ['Jij bent dezelfde. Alleen je kleren en je woorden passen bij de ander.', {}]
  ], teken: (s, nu) => { const n = s.n; return mens({x: 90, y: 190, m: 1.5, k: n > .5 ? '#2b3550' : ORANJE, arm: n > .5 ? [-6, 8] : [-20, 60]}) + (n > .5 ? P('M87 107L90 104L93 107L91 130L90 133L89 130Z', {k: FOUT, r: false}) : '')
      + mens({x: 290, y: 190, m: 1.5, k: n > .5 ? '#6b7280' : BLAUW, arm: n > .5 ? [-8, 8] : [-50, 20], haar: n > .5 ? '#9aa1ad' : '#4a3426'})
      + (n < .5 ? wolk(150, 40, 'Hoi, kom je ook?', {px: 104, py: 76}) : s.t ? wolk(170, 36, ['Goedemiddag,', 'hebt u even tijd?'], {px: 106, py: 76, v: s.t}) : ''); }});
maak('th-meetlint', {naam: 'Een toren die je kunt meten, en twee mensen die er iets anders van vinden.', h: 200,
  scenes: [
    ['‘De toren is 40 meter hoog.’ Klopt dat?', {}],
    ['Meet het na. Iedereen krijgt hetzelfde antwoord. Dit is een <b>feit</b>.', {m: 1}],
    ['‘De toren is mooi.’ Leg het meetlint er maar naast: dat helpt niet.', {m: 0, o: 1}],
    ['De een vindt van wel, de ander van niet. Dit is een <b>mening</b>.', {q: 1}]
  ], teken: s => (s.o && !s.q ? L(218, 190, 218, 40, {r: ORANJE, d: 5, v: s.o}) + T(218, 30, '?', {m: 18, v: s.o}) : '') + R(156, 40, 48, 150, {k: '#e2c9a4', rx: 1}) + P('M148 40L180 8L212 40Z', {k: '#8c5a48'}) + R(172, 60, 16, 22, {k: '#fff', rx: 8}) + R(172, 160, 16, 30, {k: '#8a5a3c', rx: 1})
      + (s.m ? L(226, 190, 226, 190 - 150 * s.m, {r: ORANJE, d: 5}) + rij(5, i => L(220, 190 - i * 37.5 * s.m, 232, 190 - i * 37.5 * s.m, {})) + kaartje(284, 100, '40 meter', {v: s.m, k: '#cfe0f3'}) + vink(284, 70, s.m) : '')
      + (s.o ? gezicht(80, 110, s.q ? s.q : 0, {m: 1.4, v: s.o}) + gezicht(284, 110, s.q ? -s.q : 0, {m: 1.4, v: s.o}) + (s.q ? T(80, 70, 'Mooi!', {v: s.q}) + T(284, 70, 'Lelijk!', {v: s.q}) : '') : '')});
maak('th-twee-vragen', {naam: 'Twee vragen achter elkaar: kun je het controleren, en klopt het?', h: 210,
  scenes: [
    ['‘Een spin heeft zes poten.’ Vraag 1: kun je dat controleren?', {}],
    ['Ja, je kunt tellen. Dus het is geen mening, maar een <b>feitelijke bewering</b>.', {a: 1}],
    ['Vraag 2: klopt het? Tel maar: acht poten.', {n: 8}],
    ['Het klopt niet. Het is dus geen feit. Het blijft wel een feitelijke bewering.', {c: 1}]
  ].map(([z, s], i) => [z, i ? s : {n: 0}]), teken: s => {
    const pt = [[-1, -30], [-1, -12], [-1, 8], [-1, 28], [1, -30], [1, -12], [1, 8], [1, 28]];
    return pt.map(([k, h], i) => { const x = 90 + k * 22, kx = 90 + k * 46, ky = 96 + h * 1.1 - 14, ex = 90 + k * 64, ey = 100 + h * 1.6 + 12; const aan = s.n > i + .5; return P(`M${x} ${100 + h * .4}L${kx} ${n1(ky)}L${ex} ${n1(ey)}`, {d: 4, r: aan ? ORANJE : INKT}) + (aan ? T(ex + k * 8, ey + 14, i + 1, {m: 14}) : ''); }).join('') + C(90, 108, 26, {k: '#5b4a42'}) + C(90, 78, 13, {k: '#5b4a42'}) + C(85, 74, 2.5, {k: '#fff', r: false}) + C(95, 74, 2.5, {k: '#fff', r: false})
      + T(268, 44, '1. Te controleren?') + (s.a ? kaartje(268, 70, 'ja: bewering', {k: '#cfe0f3', v: s.a}) : '') + T(268, 122, '2. Klopt het?') + (s.c ? kaartje(268, 148, 'nee: geen feit', {k: '#f6d9c8', v: s.c}) : '');
  }});
maak('th-tafel', {naam: 'Een tafel: het blad is het standpunt, de poten zijn de argumenten.', h: 200,
  scenes: [
    ['Het standpunt is het tafelblad: ‘We moeten een schooltuin krijgen.’', {}],
    ['Zonder poten valt het. Waarom zouden we dat vinden?', {v: 1}],
    ['Argumenten zijn de poten: <i>want</i> je leert er veel, <i>want</i> er komt groen bij.', {v: 0, p: 1}],
    ['‘Tulpen zijn lelijk’ is ook een mening. Maar die draagt niets: het is een losse stok.', {l: 1}]
  ], teken: s => { const y = 60 + (s.v || 0) * 100; return (s.p ? R(76, 74, 14, 110 * s.p, {k: '#b98a5e'}) + R(230, 74, 14, 110 * s.p, {k: '#b98a5e'}) + T(98, 134, 'je leert veel', {a: 'start', v: s.p, m: 14}) + T(222, 164, 'meer groen', {a: 'end', v: s.p, m: 14}) : '')
      + `<g transform="rotate(${n1((s.v || 0) * 5)} 160 ${n1(y)})">` + R(40, y - 16, 240, 30, {k: '#e2b48a'}) + T(160, y + 5, 'Er moet een schooltuin komen.', {m: 14, halo: false}) + '</g>'
      + (s.l ? G(s.l, R(312, 84, 14, 100, {k: '#d8b0a0'}), 'rotate(8 319 134)') + T(352, 28, 'Tulpen zijn lelijk', {a: 'end', v: s.l, m: 14}) + kruis(330, 60, s.l) : ''); }});

export const HULP = {
  'th-figuurlijk': {snap: tekst('th-ijs', 'Neem <i>het ijs breken</i>. Probeer het je eerst <strong>echt</strong> voor te stellen: iemand hakt in het ijs. Past dat bij een feestje? Nee.', 'Dan zijn de woorden een beeld. Vraag je af wat er in het echt gebeurt dat erop lijkt: de stille spanning in de groep verdwijnt.')},
  'th-letterlijk': {geen: 'Het verschil met figuurlijk staat bij de hulp van de vorige stap.'},
  'th-spreekwoord': {snap: tekst('th-blok', 'Probeer of je er een <strong>persoon</strong> in kunt zetten. Lukt dat, zoals bij <i>papa loopt op eieren</i>, dan is het een uitdrukking.', 'Een spreekwoord laat dat niet toe. Het is een kant-en-klare zin met een les, en er verandert geen woord aan.')},
  'th-formeel': {snap: tekst('th-kleding', 'Taal is een beetje als <strong>kleding</strong>. Op een feestje draag je iets anders dan bij een sollicitatie. Geen van beide is fout, het moet alleen passen.', 'Vraag dus eerst: wie gaat dit lezen? Pas daarna kies je de aanhef, <i>u</i> of <i>je</i>, en de groet.')},
  'th-feit': {snap: tekst('th-meetlint', 'Doe de <strong>meetlint-test</strong>. Kun je iets meten, tellen of opzoeken, en krijgt iedereen dan hetzelfde antwoord? Dan is het een feitelijke bewering.', 'Kunnen twee mensen het allebei anders zien en toch geen ongelijk hebben? Dan is het een mening.')},
  'th-onjuist': {snap: tekst('th-twee-vragen', 'Veel leerlingen denken: niet waar, dus een mening. Dat is niet zo. Stel altijd <strong>twee vragen</strong>, en in deze volgorde.', 'Eerst: kun je het controleren? Zo ja, dan is het geen mening. Pas daarna: klopt het ook? Zo nee, dan is het een onjuiste bewering.')},
  'th-betoog': { voorkennis: [{ naar: '../lezen/index.html', tekst: 'Teksten lezen', waarom: 'Daar leer je waarom iemand een tekst schrijft.' }],snap: tekst('th-tafel', 'Zie een betoog als een <strong>tafel</strong>. Het blad is wat de schrijver wil: het standpunt. De poten houden het blad omhoog: de argumenten.', 'Twijfel je over een zin? Zet hem met <i>want</i> achter het standpunt. Klinkt dat logisch, dan is het een poot. Anders is het een losse mening.')},
  vervolg: [{ naar: '../tekstverbanden/index.html', tekst: 'Tekstverbanden', waarom: 'Je herkent nu argumenten. Daar leer je de signaalwoorden die erbij horen.' }, { naar: '../spelling/beeldspraak.html?tab=uitleg', tekst: 'Beeldspraak', waarom: 'Daar ga je verder met figuurlijke taal.' }]
};
