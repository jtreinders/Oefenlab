/* Hulpteksten bij Uitleg van Bestuurslagen (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in WALK in index.html. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

const fiets = (x, y, m = 1) => G(1, C(-15, 0, 9, {k: '#fff'}) + C(15, 0, 9, {k: '#fff'}) + P('M-15 0L-4 -14H10L15 0M-4 -14L2 0H-15', {r: ORANJE, d: 3}) + C(0, -34, 6, {k: HUID}) + L(-3, -16, 0, -28, {r: BLAUW, d: 7}) + L(0, -26, 9, -18, {r: HUID, d: 4}), `translate(${n1(x)} ${n1(y)}) scale(${m})`);
maak('bl-uitzoomen', {naam: 'Je zoomt uit van je straat naar Europa.', h: 200,
  scenes: [
    ['Je straat. Een losse stoeptegel? Dat is iets voor de <b>gemeente</b>.', {z: 0}],
    ['Zoom uit. Een weg tussen twee steden: vaak de <b>provincie</b>.', {z: 1}],
    ['Verder uit: heel Nederland. Het leger en de AOW regelt het <b>Rijk</b>.', {z: 2}],
    ['Nog verder: Europa. Afspraken tussen landen maakt de <b>Europese Unie</b>.', {z: 3}]
  ], teken: s => { const lagen = [['straat', '#f6d9c8', 26], ['provincie', '#fdf0c4', 62], ['Nederland', '#d9ecd9', 150], ['Europa', '#cfe0f3', 380]], m = 1 / Math.pow(2.42, s.z) * 3.1; return R(0, 0, 360, 200, {k: '#cfe0f3', r: false, rx: 0}) + lagen.slice().reverse().map(([n, k, r]) => r * m > 6 && r * m < 900 ? C(180, 100, r * m, {k}) : '').join('') + G(1, '', '') + (s.z < 1.4 ? fiets(180, 112, m / 3.1 * 1.4) : C(180, 100, 4, {k: ORANJE})) + T(180, 190, ['jouw straat', 'jouw provincie', 'heel Nederland', 'Europa'][Math.round(s.z)], {m: 17}); }});
maak('bl-polder', {naam: 'Een polder ligt lager dan de zee. Zonder gemaal loopt hij vol.', h: 180,
  scenes: [
    ['Links de zee, rechts het land. Het land ligt lager. Een dijk houdt het water tegen.', {w: 4}],
    ['Het regent. Het water kan niet weg, want de zee ligt hoger.', {w: 34, r: 1}],
    ['Een gemaal pompt het omhoog, over de dijk.', {w: 4, r: 0, p: 1}],
    ['Water stopt niet bij een gemeentegrens. Daarom is er een aparte laag: het <b>waterschap</b>.', {g: 1}]
  ], teken: (s, nu) => R(0, 70, 120, 110, {k: '#7fb0d6', r: false, rx: 0}) + P('M80 180L118 50H150L190 146H360V180Z', {k: '#b9a27e'}) + (s.w > 5 ? R(190, 146 - s.w, 170, s.w, {k: '#7fb0d6', r: false, rx: 0, v: .9}) : R(190, 142, 170, 4, {k: '#7fb0d6', r: false, rx: 0})) + P('M236 146v-30l20 -16l20 16v30z', {k: '#f0d9b8'}) + P('M306 146v-30l20 -16l20 16v30z', {k: '#f0d9b8'}) + T(42, 62, 'zee') + T(270, 170, 'land', {halo: false}) + (s.r ? rij(9, i => L(200 + i * 18, 24 + (i % 3) * 8, 196 + i * 18, 38 + (i % 3) * 8, {r: '#4f86b8', d: 3, v: s.r})) : '') + (s.p ? P('M204 140Q190 30 134 34Q100 36 96 66', {r: BLAUW, d: 7, v: s.p}) + pijl(110, 42, 96, 66, {r: BLAUW, d: 5, v: s.p}) : '') + (s.g ? L(290, 44, 290, 178, {r: FOUT, s: 1, d: 3, v: s.g}) + T(290, 36, 'gemeentegrens', {k: FOUT, v: s.g, m: 14}) : '')});
maak('bl-twee-stappen', {naam: 'Jij stemt op Provinciale Staten, en die stemmen op de Eerste Kamer.', h: 180,
  scenes: [
    ['Jij brengt je stem uit voor <b>Provinciale Staten</b>.', {a: 1}],
    ['De gekozen Statenleden stemmen daarna zelf: voor de <b>Eerste Kamer</b>.', {b: 1}],
    ['Jij kiest de Eerste Kamer dus wel, maar via een tussenstap. Dat heet <b>indirect</b>.', {c: 1}]
  ], teken: s => rij(6, i => mens({x: 26 + (i % 3) * 26, y: 90 + Math.floor(i / 3) * 74, m: .75, k: i === 4 ? ORANJE : '#8fa6bf'})) + T(118, 158, 'kiezers', {m: 14}) + (s.a ? pijl(100, 96, 146, 96, {r: ORANJE, d: 5, groei: s.a}) + rij(3, i => mens({x: 168 + i * 20, y: 128, m: .8, k: '#5c7f52', v: s.a})) + T(186, 152, 'Provinciale', {m: 14, v: s.a}) + T(186, 168, 'Staten', {m: 14, v: s.a}) : '') + (s.b ? pijl(230, 96, 276, 96, {r: '#5c7f52', d: 5, groei: s.b}) + rij(2, i => mens({x: 304 + i * 24, y: 128, m: .8, k: '#7a4d7c', v: s.b})) + T(316, 152, 'Eerste', {m: 14, v: s.b}) + T(316, 168, 'Kamer', {m: 14, v: s.b}) : '') + (s.c ? P('M60 28Q180 -14 312 48', {r: FOUT, s: 1, d: 3, v: s.c}) + kaartje(186, 18, 'niet rechtstreeks', {v: s.c}) : '')});
maak('bl-stekker', {naam: 'Drie landen met verschillende stekkers krijgen één afspraak.', h: 180,
  scenes: [
    ['Stel dat elk land een eigen oplader voorschrijft. Op reis past er niets.', {k: 1}],
    ['De landen spreken één vorm af. Dat doen ze samen, in de <b>Europese Unie</b>.', {k: 0, g: 1}],
    ['Nu werkt je oplader overal, en een fabriek hoeft maar één soort te maken.', {v: 1}]
  ], teken: s => ['Nederland', 'Spanje', 'Polen'].map((n, i) => { const x = 62 + i * 118, rx = s.g > .5 ? 10 : [2, 10, 0][i], w = s.g > .5 ? 40 : [44, 28, 22][i], h = s.g > .5 ? 18 : [16, 28, 22][i]; return R(x - 48, 34, 96, 104, {k: ['#fdf0c4', '#f6d9c8', '#e2f3e8'][i]}) + T(x, 24, n) + R(x - w / 2, 62 - h / 2 + 8, w, h, {k: '#3a4257', rx}) + P(`M${x} 132V108`, {d: 5}) + R(x - 20, 88, 40, 18, {k: '#fff', rx: 10}) + (s.k > .5 ? (i ? kruis(x + 34, 120, s.k) : '') : s.v ? vink(x + 34, 120, s.v) : ''); }).join('') + (s.g ? kaartje(180, 162, 'één afspraak', {k: GEEL, v: s.g}) : '')});
maak('bl-club', {naam: 'Een sportclub met leden, een bestuur en een voorzitter die is aangesteld.', h: 200,
  scenes: [
    ['Denk aan een grote club. De leden kiezen een ledenraad.', {a: 1}],
    ['Het <b>bestuur</b> doet het werk: het huurt het veld en betaalt de rekening.', {b: 1}],
    ['De <b>raad</b> beslist over de regels en vraagt: ‘Waarom kost dat zoveel?’ Hij controleert.', {c: 1}],
    ['De <b>voorzitter</b> is hier niet gekozen, maar aangesteld. Zo werkt het ook met de burgemeester.', {d: 1}]
  ], teken: s => T(82, 22, 'raad') + rij(5, i => mens({x: 34 + i * 24, y: 104 + (i % 2) * 8, m: .85, k: '#5c7f52', arm: s.c && i === 2 ? [-10, 130] : [-10, 10]})) + (s.b ? T(286, 22, 'bestuur', {v: s.b}) + rij(2, i => mens({x: 264 + i * 34, y: 108, m: .85, k: ORANJE, v: s.b, arm: [-10, 60]})) : '') + (s.c ? pijl(158, 76, 236, 76, {r: GOED, d: 4, v: s.c}) + T(197, 64, 'controleert', {m: 14, k: GOED, v: s.c}) : '') + rij(8, i => mens({x: 20 + i * 18, y: 190, m: .55, k: '#8fa6bf'})) + T(196, 180, 'leden', {m: 14}) + pijl(82, 142, 82, 122, {r: '#5c7f52', d: 4}) + (s.d ? mens({x: 330, y: 190, k: '#7a4d7c', v: s.d, m: .9}) + P('M322 128q8 12 16 0', {r: GEEL, d: 4, v: s.d}) + T(276, 180, 'benoemd', {m: 14, v: s.d}) : '')});

export const HULP = {
  'bl-vijf': {snap: tekst('bl-uitzoomen', 'Vraag bij elk onderwerp: <strong>hoe groot is het gebied</strong> waar het over gaat? Een stoeptegel is klein: gemeente. Een leger is voor het hele land: Rijk.', 'Het waterschap past niet helemaal in dat rijtje. Dat kijkt alleen naar water. Meer daarover zie je twee stappen verder.')},
  'bl-gemeente': {geen: 'Opsomming met voorbeelden; het gebouw licht op in het schema.'},
  'bl-waterschap': {snap: tekst('bl-polder', 'Waarom doet de gemeente dit niet gewoon? Omdat <strong>water geen grenzen kent</strong>. Pompt de ene gemeente haar water weg, dan staat de buurgemeente blank.', 'Daarom is er één club die naar het water in het hele gebied kijkt. Waterschappen zijn zelfs ouder dan het land Nederland.')},
  'bl-provincie': {geen: 'Opsomming met voorbeelden; het gebouw licht op in het schema.'},
  'bl-eerste-kamer': {snap: tekst('bl-twee-stappen', 'Je stemt nooit zelf voor de Eerste Kamer. Toch telt je stem mee, met <strong>één tussenstap</strong>.', 'Jij kiest de Statenleden. Zij kiezen daarna de Eerste Kamer. Vergelijk het met een klas die een vertegenwoordiger kiest, waarna alle vertegenwoordigers samen een voorzitter kiezen.')},
  'bl-rijk': {geen: 'Opsomming met voorbeelden; het gebouw licht op in het schema.'},
  'bl-eu': {snap: tekst('bl-stekker', 'Waarom zou Europa zich met een product bemoeien? Omdat spullen de <strong>grens over gaan</strong>. Heeft elk land andere regels, dan past er niets op elkaar.', 'Bij opladers is dat echt zo gegaan: nieuwe telefoons in de EU hebben nu allemaal dezelfde aansluiting.')},
  'bl-gekozen': { voorkennis: [{ naar: '../zetels-verdelen/index.html', tekst: 'Zetels verdelen', waarom: 'Daar zie je hoe stemmen zetels worden.' }],snap: tekst('bl-club', 'Haal twee rollen uit elkaar. De een <strong>beslist en controleert</strong>: dat zijn de mensen die jij kiest. De ander <strong>voert uit</strong>: het bestuur.', 'Als het bestuur zichzelf zou controleren, ziet niemand de fouten. Daarom zijn het twee groepen.')},
  'bl-schoolroute': {geen: 'Uitgewerkt voorbeeld met een eigen kaart.'},
  vervolg: [{naar: '../gemeente/index.html', tekst: 'De gemeente', waarom: 'Je weet nu wie wat doet. Daar maak je zelf de begroting van een gemeente.'}, {naar: '../wetgeving/index.html', tekst: 'Hoe een wet ontstaat', waarom: 'Daar volg je een wet langs de Tweede en de Eerste Kamer.'}]
};
