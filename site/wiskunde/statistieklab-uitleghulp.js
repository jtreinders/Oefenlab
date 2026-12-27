/* Hulpteksten bij Uitleg van Statistiek (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a), met tien animaties (uitlegbeeld.js).
   Stap-ID's: WALKS in statistieklab.html. Oefenen trekt willekeurige getallen; de voorbeelden hier zijn eigen situaties.
   Getest in bronnen/tests/uitleghulp-wiskunde.test.mjs */
(function () {
  const { maak, zet, T, L, V, R, C, pijl, lijnpad, punt, mens, pk, rij, nl, klem, BRUIN, VAK, INKT } = globalThis.WisBeeld;
  const anim = n => `<div data-uh-anim="${n}"></div>`, lerp = (a, b, u) => a + (b - a) * u;
  const BEELD = 'het beeld laat dit zien', EEN = 'één duidelijke handeling', NOEMT = 'legt één woord uit; het beeld wijst het aan', WACHT = 'wacht op JT: twijfelpunt in de gewone uitleg (#2516)';

  /* Dezelfde staven 48 en 52, met een as vanaf 0 en met een as vanaf 46. */
  zet('st-as', maak({ naam: 'Twee staven van 48 en 52 op een as die eerst bij 0 begint en daarna bij 46', hoog: 214, scenes: [
    ['Merk A kreeg 48 stemmen, merk B 52. De as begint bij 0. Je ziet: bijna gelijk.', { lo: 0, hi: 60 }],
    ['Nu begint de as bij 46. De getallen zijn hetzelfde, maar B lijkt opeens drie keer zo groot.', { lo: 46, hi: 54 }],
    ['Kijk dus altijd eerst waar de as begint. Reclames gebruiken deze truc graag.', { lo: 46, hi: 54 }]],
  teken: (s, i) => { const Y = 176, H = 144, y = v => Y - H * (v - s.lo) / (s.hi - s.lo); return L(80, Y, 320, Y) + L(80, Y, 80, 26) + [[130, 48, 1, 'A'], [230, 52, 2, 'B']].map(([x, v, k, n]) => R(x, y(v), 56, Y - y(v), { k }) + T(x + 28, y(v) - 8, v) + T(x + 28, Y + 24, n, { m: 18 })).join('') + T(68, Y + 6, Math.round(s.lo), { a: 'end', k: i === 0 ? INKT : '#c2410c' }) + T(68, 34, Math.round(s.hi), { a: 'end' }) + (i === 2 ? C(58, Y, 20, { k: 'none', r: '#c2410c', d: 3 }) : ''); } }));

  /* Ladekast: 31, 27, 35 en 22 gaan in de la van hun tiental; op het kaartje blijft alleen het laatste cijfer staan. */
  const LA = [[31, 1, 0], [27, 0, 1], [35, 1, 1], [22, 0, 0]]; globalThis.ST_LADEN = LA;   // getal, la (0 = twintig, 1 = dertig), plek in de la
  zet('st-laden', maak({ naam: 'Vier kaartjes met getallen vallen in de lade van hun tiental; daarna blijft alleen het laatste cijfer staan', hoog: 214, scenes: [
    ['Vier leeftijden op kaartjes. En een kast met een la voor elk tiental.', { v: 0, o: 1 }],
    ['Leg elk kaartje in zijn la: 22 en 27 bij de 2, en 31 en 35 bij de 3. Van klein naar groot.', { v: 1 }],
    ['De 2 of 3 staat al op de la. Op het kaartje is het laatste cijfer dus genoeg: 2 | 2 7 en 3 | 1 5.', { o: 0 }]],
  teken: s => [0, 1].map(j => R(40, 88 + j * 62, 280, 52, { k: 'licht' }) + T(66, 121 + j * 62, j + 2, { m: 24, k: VAK }) + L(92, 88 + j * 62, 92, 140 + j * 62)).join('') + LA.map(([g, l, p], i) => { const x = lerp(75 + i * 70, 132 + p * 64, s.v), y = lerp(38, 114 + l * 62, s.v); return R(x - 24, y - 18, 48, 36, { k: 2 }) + `<g>${T(x - 6, y + 7, Math.floor(g / 10), { m: 20, o: s.o })}${T(x + 7, y + 7, g % 10, { m: 20 })}</g>`; }).join('') }));

  /* Temperatuur: gemeten om 12 uur, en wat er tussendoor echt gebeurde. */
  const NA = { t: [14, 17, 13], dal: 9 }; NA.lijn = d => { const j = Math.min(1, Math.floor(d)); return lerp(NA.t[j], NA.t[j + 1], d - j); }; NA.echt = d => NA.lijn(d) - NA.dal * (1 - Math.cos(2 * Math.PI * d)) / 2; globalThis.ST_NACHT = NA;
  zet('st-nacht', maak({ naam: 'Drie metingen om 12 uur worden verbonden met een rechte lijn; daarna verschijnt de echte temperatuur met twee koude nachten', hoog: 214, scenes: [
    ['Drie metingen, elke dag om 12 uur.', { a: 0, b: 0 }],
    ['Verbind je ze, dan lijkt het om middernacht tussen maandag en dinsdag 15,5 °C.', { a: 1 }],
    ['In het echt koelde het ’s nachts flink af. Dat zie je niet, want toen is er niet gemeten.', { b: 1 }]],
  teken: (s, i) => { const x = d => 70 + 125 * d, y = t => 178 - 8 * t, pad = (g, u) => lijnpad(Array.from({ length: 61 }, (_, j) => j / 30 * u).map(d => [x(d), y(g(d))])); return [0, 5, 10, 15].map(t => L(56, y(t), 334, y(t), { k: '#d5dbe5', d: 1 }) + T(48, y(t) + 5, t, { m: 14, a: 'end' })).join('') + (s.a ? pad(NA.lijn, s.a).replace(INKT, VAK) : '') + (s.b ? pad(NA.echt, s.b).replace(INKT, '#c2410c') : '') + NA.t.map((t, d) => C(x(d), y(t), 6, { k: 2 }) + T(x(d), 204, ['ma', 'di', 'wo'][d])).join('') + (i === 2 && s.b > .95 ? T(x(.5), y(NA.echt(.5)) + 22, 'nacht', { m: 14, k: '#c2410c' }) + T(x(1.5), y(NA.echt(1.5)) + 22, 'nacht', { m: 14, k: '#c2410c' }) : ''); } }));

  /* Taart in 100 dunne puntjes: elk puntje is 1% en 3,6°. */
  zet('st-honderd', maak({ naam: 'Een taart in honderd dunne puntjes; eerst één puntje en daarna 35 puntjes gekleurd', hoog: 220, scenes: [
    ['Snijd een taart in 100 even dunne puntjes. Samen is het de hele cirkel: 100% en 360°.', { n: 0 }],
    ['Eén puntje is 1%. Dat is 360 : 100 = 3,6°.', { n: 1 }],
    ['35% is 35 van die puntjes. Dus 35 × 3,6 = 126°.', { n: 35 }]],
  teken: s => { const n = Math.floor(s.n + 1e-9); return C(130, 110, 96, { k: 'licht' }) + rij(n, j => punt(130, 110, 96, 90 - 3.6 * (j + 1), 90 - 3.6 * j, { k: 1, r: false })) + rij(100, j => L(130, 110, ...pk(130, 110, 96, 3.6 * j), { k: '#4f5a6e', d: .6 })) + C(130, 110, 96, { k: 'none' }) + T(292, 96, `${n}%`, { m: 22, k: VAK }) + T(292, 130, `${nl(3.6 * n, n % 5 ? 1 : 0)}°`, { m: 22, k: BRUIN }); } }));

  /* Eerlijk delen: 2, 9, 4 en 5 snoepjes op één hoop en dan in vier gelijke stapels. */
  const DE = [2, 9, 4, 5]; globalThis.ST_DELEN = DE;
  zet('st-delen', maak({ naam: 'Vier stapels snoep gaan op één hoop en worden daarna eerlijk verdeeld', hoog: 210, scenes: [
    ['Vier kinderen hebben 2, 9, 4 en 5 snoepjes. Dat is niet eerlijk.', {}],
    ['Leg alles op één hoop: 2 + 9 + 4 + 5 = 20 snoepjes. Dat is optellen.', {}],
    ['Deel de hoop uit aan de vier kinderen: 20 : 4 = 5 voor ieder. Dat is het gemiddelde.', {}]],
  teken: (_, i, u) => { const plek = f => { const p = []; if (f === 0) DE.forEach((n, k) => { for (let j = 0; j < n; j++) p.push([60 + k * 80, 160 - j * 16]); }); else for (let q = 0; q < 20; q++) p.push(f === 1 ? [108 + q % 10 * 16, 120 - Math.floor(q / 10) * 16] : [60 + q % 4 * 80, 160 - Math.floor(q / 4) * 16]); return p; }, a = plek(Math.max(0, i - 1)), b = plek(i); return L(20, 170, 340, 170, { k: '#8a94a6' }) + b.map((q, j) => C(lerp(a[j][0], q[0], u), lerp(a[j][1], q[1], u), 7.5, { k: 2, d: 1.5 })).join('') + (i === 1 ? T(180, 160, '20 samen') : DE.map((n, k) => T(60 + k * 80, 194, i ? 5 : n, { m: 18 })).join('')); } }));

  /* Waarde × aantal uitpakken: elke waarde staat er zo vaak als de frequentie (of de weging) zegt. */
  function uitpakken(sleutel, naam, rijen, zinnen, kop) {
    zet(sleutel, maak({ naam, hoog: 190, scenes: zinnen.map(z => [z, {}]), teken: (_, i, u) => { let n = 0; const tot = rijen.reduce((q, r) => q + r[1], 0); return rijen.map(([w, a], k) => { const y = 34 + k * 44; let uit = T(64, y + 7, `${a} ×`, { m: 20, a: 'start', k: BRUIN }); for (let j = 0; j < a; j++) { const plek = n++, x0 = 132 + j * 44, x1 = 180 + (plek - (tot - 1) / 2) * 44, v = i === 2 ? u : 0, o = i === 0 ? (j ? 0 : 1) : i === 1 ? klem(j ? u * a - j + 1 : 1) : 1; if (o > .02) uit += `<g opacity="${o.toFixed(2)}">${R(lerp(x0, x1, v) - 18, lerp(y, 140, v) - 18, 36, 36, { k: k ? 2 : 1 })}${T(lerp(x0, x1, v), lerp(y, 140, v) + 7, w, { m: 20 })}</g>`; } return uit; }).join('') + T(180, 184, i === 2 ? kop : '', { m: 16 }); } }));
  }
  uitpakken('st-zakjes', 'Zakjes knikkers worden uitgepakt: drie zakjes van 2 en twee zakjes van 5', [[2, 3], [5, 2]], ['Drie zakjes met 2 knikkers en twee zakjes met 5 knikkers.', 'Schrijf ze allemaal uit: 2, 2, 2 en 5, 5. Zo vaak komt elk getal voor.', 'Tel op: 2 + 2 + 2 + 5 + 5 = 16. Sneller: 3 × 2 + 2 × 5 = 16.'], '3 × 2 + 2 × 5 = 16');
  uitpakken('st-weging', 'Een 8 met weging 3 en een 4 met weging 1 worden vier losse cijfers', [[8, 3], [4, 1]], ['Een 8 met weging 3 en een 4 met weging 1.', 'De 8 telt drie keer mee. Schrijf hem dus drie keer op.', 'Nu heb je vier cijfers: 8 + 8 + 8 + 4 = 28, en 28 : 4 = 7. Delen door 2 zou niet kloppen.'], '28 : 4 = 7');

  /* Vijf kinderen op volgorde van lengte; het middelste kind is de mediaan. */
  const LE = [150, 172, 145, 180, 158]; globalThis.ST_LENGTE = LE;
  zet('st-lengte', maak({ naam: 'Vijf kinderen gaan op volgorde van lengte staan; het middelste kind stapt naar voren', hoog: 226, scenes: [
    ['Vijf kinderen staan door elkaar. In het midden staat nu toevallig de kleinste.', { v: 0, s: 0 }],
    ['Zet ze op volgorde van lengte, van klein naar groot.', { v: 1 }],
    ['Nu stapt het middelste kind naar voren: 158 cm. Er zijn er twee kleiner en twee groter. Dat is de mediaan.', { s: 1 }]],
  teken: s => { const V0 = LE.map((l, i) => i), op = LE.slice().sort((a, b) => a - b); return LE.map((l, i) => { const j = op.indexOf(l), m = j === 2 ? s.s : 0, x = 60 + 60 * lerp(V0[i], j, s.v), y = 176 + 18 * m, h = (l - 120) * 1.9; return C(x, y - h - 10, 10, { k: j === 2 && s.s > .5 ? 2 : 1 }) + V([[x - 11, y], [x - 11, y - h + 4], [x + 11, y - h + 4], [x + 11, y]], { k: j === 2 && s.s > .5 ? 2 : 1 }) + T(x, y + 20, l, { m: 15 }); }).join(''); } }));

  /* Zakgeld 5, 6, 6 en 8 euro; dan komt er iemand met 95 euro bij. */
  const ZG = { voor: [5, 6, 6, 8], na: [5, 6, 6, 8, 95] }; globalThis.ST_ZAKGELD = ZG;
  zet('st-zakgeld', maak({ naam: 'Zakgeld op een getallenlijn: een uitschieter van 95 euro trekt het gemiddelde mee, de mediaan niet', hoog: 176, scenes: [
    ['Vier vrienden krijgen 5, 6, 6 en 8 euro zakgeld. Het gemiddelde is 6,25 en de mediaan is 6.', { g: 6.25, n: 0 }],
    ['Er komt iemand bij die 95 euro krijgt. Het gemiddelde springt naar 24 euro!', { g: 24, n: 1 }],
    ['Niemand krijgt ongeveer 24 euro. De mediaan is nog steeds 6. Die past hier veel beter.', { g: 24, n: 1 }]],
  teken: s => { const x = v => 24 + 3.2 * v, Y = 92; return L(x(0), Y, x(100), Y) + rij(6, j => L(x(j * 20), Y - 5, x(j * 20), Y + 5) + T(x(j * 20), Y + 23, j * 20, { m: 14 })) + ZG.na.map((v, i) => { const h = ZG.na.slice(0, i).filter(w => Math.abs(w - v) < 3).length; return i < 4 || s.n ? C(x(v), Y - 10 - h * 13 - (i === 4 ? 60 * (1 - s.n) : 0), 6, { k: 1, d: 1.5 }) : ''; }).join('') + V([[x(s.g), Y + 30], [x(s.g) - 10, Y + 48], [x(s.g) + 10, Y + 48]], { k: 2 }) + T(x(s.g) + 16, Y + 47, `gemiddelde ${nl(s.g, s.g < 6.3 ? 2 : 0)}`, { a: 'start', k: BRUIN }) + V([[x(6) - 9, 14], [x(6) + 9, 14], [x(6), 30]], { k: 1 }) + T(x(6) + 16, 28, 'mediaan 6', { a: 'start', k: VAK }); } }));

  /* Boxplot als elastiek: in elk stuk blijven vijf kinderen, ook als het stuk langer wordt. */
  const EL = { voor: [4, 9, 14, 19, 24], na: [2, 9, 12, 16, 29] }; globalThis.ST_ELASTIEK = EL;
  zet('st-elastiek', maak({ naam: 'Een boxplot rekt uit als een elastiek; in elk van de vier stukken blijven vijf stippen', hoog: 190, scenes: [
    ['Twintig kinderen, in vier groepen van vijf. Elk stuk van de boxplot is één groep: 25%.', { ...Object.fromEntries(EL.voor.map((v, i) => ['b' + i, v])) }],
    ['Rek het laatste stuk uit, zoals een elastiek. De kinderen gaan verder uit elkaar staan.', { ...Object.fromEntries(EL.na.map((v, i) => ['b' + i, v])) }],
    ['Een lang stuk heeft dus niet méér kinderen. Het zijn er nog steeds vijf, alleen verder verspreid.', {}]],
  teken: (s, i) => { const b = [s.b0, s.b1, s.b2, s.b3, s.b4], x = v => 20 + 10.8 * v, Y = 110; return rij(20, j => { const g = Math.floor(j / 5), q = (j % 5 + .5) / 5; return C(x(lerp(b[g], b[g + 1], q)), 52, 5, { k: g % 2 ? 2 : 1, d: 1.3 }); }) + L(x(b[0]), Y, x(b[1]), Y, { d: 3 }) + L(x(b[3]), Y, x(b[4]), Y, { d: 3 }) + R(x(b[1]), Y - 24, x(b[3]) - x(b[1]), 48, { k: 'licht', d: 3 }) + L(x(b[2]), Y - 24, x(b[2]), Y + 24, { d: 3 }) + L(x(b[0]), Y - 12, x(b[0]), Y + 12, { d: 3 }) + L(x(b[4]), Y - 12, x(b[4]), Y + 12, { d: 3 }) + (i === 1 ? '' : [0, 1, 2, 3].map(g => T(x((b[g] + b[g + 1]) / 2), 32, '5', { m: 17, k: g % 2 ? BRUIN : VAK })).join('')) + T(180, 174, 'elk stuk: 5 van de 20 = 25%', { m: 15 }); } }));

  globalThis.HULP_STATISTIEK = {
    'aflezen-legenda': { geen: BEELD }, 'aflezen-as': { geen: 'het voorbeeld doet voor hoe je tussen twee lijnen afleest' }, 'aflezen-vergelijk': { geen: 'één duidelijke som' },
    'staaf-as': {
      meer: `<p>Waarom begin je bij 0? Met een andere as kun je mensen <b>voor de gek houden</b>, zonder één getal te veranderen. Begint de as ergens halverwege, dan zie je van elke staaf alleen het <b>topje</b>. Een klein verschil lijkt dan heel groot.</p>${anim('st-as')}`
    },
    'staaf-staven': { geen: BEELD }, 'staaf-af': { geen: BEELD },
    'histo-turven': { geen: BEELD }, 'histo-frequentie': { geen: NOEMT }, 'histo-histogram': { snap: '<p>Waarom staan de staven nu tegen elkaar? Bij een staafdiagram staan er <b>losse soorten</b> op de as: hond, kat, vis. Daar zit ruimte tussen.</p><p>Bij een histogram staan er <b>getallen</b> op de as die op elkaar aansluiten. Na 0 tot 2 minuten komt meteen 2 tot 4 minuten. Er zit niets tussen, dus de staven raken elkaar.</p>' },
    'steel-wat': {
      snap: `<p>Zie de steel als een <b>kast met laden</b>. Elke la is voor één tiental. Je hoeft het tiental niet steeds opnieuw op te schrijven, want dat staat al op de la.</p>${anim('st-laden')}`
    },
    'steel-aflezen': {
      snap: `<p>Elk cijfer rechts is <b>één persoon</b>. Ook een 0 telt mee, en een dubbel cijfer telt twee keer.</p>
<p class="uh-som">7 | 0 2 2 betekent: 70, 72 en 72. Dat zijn drie mensen.</p>`
    },
    'lijn-punten': { geen: EEN },
    'lijn-verbind': {
      meer: `<p>De punten heb je gemeten. De lijn ertussen heb je <b>bedacht</b>. Hij helpt je om te zien of het stijgt of daalt. Maar wat er tussen twee metingen gebeurde, weet je niet.</p>${anim('st-nacht')}`
    },
    'cirkel-procent': {
      meer: `<p>Tel de vijf percentages van de bibliotheek maar eens op. Je komt uit op <b>99,9%</b>. Is dat fout?</p>
<p>Nee. Je hebt elk percentage afgerond. Al die kleine beetjes samen maken soms 0,1 verschil. Daarom staat er in de krant ook wel eens: <i>door afronding tellen de percentages niet op tot 100</i>.</p>`
    },
    'cirkel-hoek': {
      snap: `<p>Waar komt die <b>3,6</b> vandaan? Denk aan een taart. De hele taart is 100%, en ook 360°. Snijd hem in 100 dunne puntjes. Hoeveel graden is er één?</p>${anim('st-honderd')}`
    },
    'cirkel-sector': { geen: BEELD },
    'gem-optellen': { geen: 'waarom je optelt, staat bij de volgende stap' },
    'gem-delen': {
      snap: `<p>Waarom optellen en dan delen? Het gemiddelde is <b>eerlijk verdelen</b>. Alles gaat op één hoop. Daarna krijgt iedereen evenveel. Het kan dus best dat niemand eerst al het gemiddelde had.</p>${anim('st-delen')}`
    },
    'gem-negatief': {
      snap: `<p>Tel in twee groepen. Neem eerst alle getallen met een min samen. Dan de rest.</p>
<p class="uh-som">−3, 5, −9 en 1: de minnen zijn samen −12, de rest is 6. Dus −12 + 6 = −6, en −6 : 4 = −1,5.</p>`,
      voorkennis: [{ naar: '../rekenen/negatieve-getallen.html', tekst: 'Negatieve getallen', waarom: 'Daar oefen je met optellen onder nul.' }]
    },
    'gewogen-tabel': { geen: 'legt één woord uit, met voorbeelden' },
    'gewogen-keer': {
      snap: `<p>Waarom doe je keer de frequentie? In de tabel staat elk getal maar <b>één keer</b>, om ruimte te sparen. In het echt komt het vaker voor. Pak de tabel weer uit.</p>${anim('st-zakjes')}`
    },
    'gewogen-deel': {
      snap: `<p>Bij cijfers met een <b>weging</b> gaat het vaak mis bij het delen. Schrijf elk cijfer zo vaak op als de weging zegt. Tel dan hoeveel cijfers er staan. Daar deel je door.</p>${anim('st-weging')}`
    },
    'mediaan-volgorde': {
      snap: `<p>Waarom eerst op volgorde? Anders is het middelste getal <b>toeval</b>. Denk aan een groepsfoto: pas als iedereen op lengte staat, zegt de middelste iets.</p>${anim('st-lengte')}`
    },
    'mediaan-midden': {
      meer: `<p>Gemiddelde en mediaan lijken op elkaar. Tot er één heel <b>ander</b> getal bij komt. Zo'n getal heet een <b>uitschieter</b>. Dan zie je waarom je ze allebei nodig hebt.</p>${anim('st-zakgeld')}`
    },
    'modus': {
      snap: `<p>De modus is wat het meest <b>in de mode</b> is. Het is het getal zelf, niet hoe vaak het voorkomt.</p>
<p class="uh-som">Schoenmaten 38, 41, 41, 41, 43: de modus is 41, en niet 3.</p>`
    },
    'box-kwartielen': {
      snap: `<p>Een <b>kwart</b> is een vierde deel. Je deelt de rij twee keer doormidden. Eerst zoek je het midden van alles: de mediaan. Daarna zoek je het midden van elke helft. Dat zijn Q1 en Q3.</p>
<p class="uh-som">2, 4, 5, 8, 9, 13, 14: mediaan 8. Links 2, 4, 5: Q1 = 4. Rechts 9, 13, 14: Q3 = 13.</p>`
    },
    'box-plot': { geen: BEELD },
    'box-kwart': {
      snap: `<p>Zitten er in een <b>lang</b> stuk meer mensen dan in een kort stuk? Nee! Dat is de grootste valkuil bij een boxplot. Zie elk stuk als een elastiek met evenveel stippen erop.</p>${anim('st-elastiek')}`
    },
    'klas-waarom': { geen: NOEMT }, 'klas-grens': { geen: 'de stap legt de grens al uit met voorbeelden' }, 'klas-modaal': { geen: NOEMT },
    'teken-vijf': { geen: 'de vijf getallen staan bij Boxplot; daar staat de hulp' }, 'teken-lijn': { geen: EEN }, 'teken-doos': { geen: EEN },
    'fout-sorteren': { geen: 'fout en goed staan naast elkaar' }, 'fout-even': { geen: 'fout en goed staan naast elkaar' }, 'fout-spreiding': { geen: 'fout en goed staan naast elkaar' },
    vervolg: [
      { naar: 'kanslab/index.html', tekst: 'Kans', waarom: 'Daar voorspel je uitkomsten in plaats van ze achteraf te tellen.' },
      { naar: 'procentenlab/index.html', tekst: 'Procenten', waarom: 'Daar reken je verder met percentages uit tabellen en diagrammen.' }]
  };
})();
