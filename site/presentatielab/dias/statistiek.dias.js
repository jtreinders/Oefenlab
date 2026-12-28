/* Presentatie Statistiek (wiskunde).
   De leerdoelen en de uitleg volgen het Statistieklab (wiskunde/statistieklab.html).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/statistiek.vragen.js).
   Procenten staan in het Procentenlab. Uitleg over de opbouw: LEESMIJ.txt. */
(function () {
var LAB = '../wiskunde/statistieklab.html';
var KAAL = 'header.top,details.docent';
var vrij = function (soort, titel) { return { src: LAB + '?tab=vrij&soort=' + soort, kaal: KAAL, titel: titel, h: 600, open: LAB + '?tab=vrij&soort=' + soort, breed: true }; };

/* ---------- tekenhulpjes ---------- */
var r1 = function (n) { return Math.round(n * 10) / 10; };
var nl = function (n) { return String(n).replace('.', ','); };
var GRID = 'stroke:var(--ol-line);stroke-width:1';
function t(x, y, s, anker, extra) { return '<text class="klein" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anker || 'middle') + '"' + (extra || '') + '>' + s + '</text>'; }
/* Staafdiagram of histogram. */
function staaf(cats, vals, ymax, stap, titel, ylab, histo) {
  var L = 70, T = 40, W = 430, H = 230, n = cats.length, slot = W / n, bw = histo ? slot : slot * .56, s = t(L + W / 2, 22, titel, 'middle', ' style="font-weight:700"'), v, y, x, i;
  for (v = 0; v <= ymax; v += stap) { y = T + H - v / ymax * H; s += '<line x1="' + L + '" y1="' + r1(y) + '" x2="' + (L + W) + '" y2="' + r1(y) + '" style="' + GRID + '"/>' + t(L - 8, y + 6, nl(v), 'end'); }
  for (i = 0; i < n; i++) { y = T + H - vals[i] / ymax * H; x = L + i * slot + (slot - bw) / 2;
    s += '<rect class="vlak" x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(bw) + '" height="' + r1(T + H - y) + '"/>' + t(L + i * slot + slot / 2, T + H + 24, cats[i]); }
  s += '<line class="lijn" x1="' + L + '" y1="' + (T - 6) + '" x2="' + L + '" y2="' + (T + H) + '"/><line class="lijn" x1="' + L + '" y1="' + (T + H) + '" x2="' + (L + W + 6) + '" y2="' + (T + H) + '"/>';
  if (ylab) s += '<text class="klein" text-anchor="middle" transform="translate(18 ' + (T + H / 2) + ') rotate(-90)">' + ylab + '</text>';
  return { viewBox: '0 0 520 320', svg: s, alt: (histo ? 'Histogram' : 'Staafdiagram') + ': ' + titel + '. ' + cats.map(function (c, k) { return c + ' ' + vals[k]; }).join(', ') };
}
var KLEUR = ['#bfdbfe', '#fde68a', '#bbf7d0', '#fecaca', '#ddd6fe'];
/* Cirkeldiagram met percentages en legenda. */
function cirkel(cats, hoeken, pct, titel) {
  var cx = 150, cy = 170, r = 120, cum = 0, s = t(260, 24, titel, 'middle', ' style="font-weight:700"');
  var p = function (g, rr) { return [cx + (rr || r) * Math.sin(g * Math.PI / 180), cy - (rr || r) * Math.cos(g * Math.PI / 180)]; };
  hoeken.forEach(function (h, i) { var a = p(cum), b = p(cum + h), m = p(cum + h / 2, r * .62);
    s += '<path d="M' + cx + ' ' + cy + ' L' + r1(a[0]) + ' ' + r1(a[1]) + ' A' + r + ' ' + r + ' 0 ' + (h > 180 ? 1 : 0) + ' 1 ' + r1(b[0]) + ' ' + r1(b[1]) + ' Z" style="fill:' + KLEUR[i] + ';stroke:var(--ol-ink);stroke-width:1.5"/>';
    if (h >= 18) s += t(m[0], m[1] + 6, nl(pct[i]) + '%', 'middle', ' style="font-weight:700"');
    cum += h; });
  cats.forEach(function (c, i) { var y = 70 + i * 32; s += '<rect x="300" y="' + (y - 16) + '" width="20" height="20" style="fill:' + KLEUR[i] + ';stroke:var(--ol-ink)"/>' + t(330, y, c, 'start'); });
  return { viewBox: '0 0 520 310', svg: s, alt: 'Cirkeldiagram: ' + titel + '. ' + cats.map(function (c, k) { return c + ' ' + nl(pct[k]) + '%'; }).join(', ') };
}
/* Beelddiagram met poppetjes. */
function pop(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><circle cx="11" cy="6" r="6" style="fill:var(--vak)"/><path d="M2 30 L2 18 Q2 13 7 13 L15 13 Q20 13 20 18 L20 30 Z" style="fill:var(--vak)"/></g>'; }
function beeld(cats, vals, per, wat, titel) {
  var s = t(260, 22, titel, 'middle', ' style="font-weight:700"');
  cats.forEach(function (c, i) { var y = 44 + i * 46, n = vals[i] / per, k;
    s += t(90, y + 22, c, 'end');
    for (k = 0; k < Math.floor(n); k++) s += pop(104 + k * 28, y);
    if (n % 1) s += '<svg x="' + (104 + Math.floor(n) * 28) + '" y="' + y + '" width="11" height="32" overflow="hidden">' + pop(0, 0) + '</svg>'; });
  var ly = 44 + cats.length * 46 + 6;
  s += pop(104, ly) + t(134, ly + 22, '= ' + per + ' ' + wat, 'start');
  return { viewBox: '0 0 520 ' + (ly + 44), svg: s, alt: 'Beelddiagram: ' + titel + '. Eén poppetje is ' + per + ' ' + wat + '.' };
}
/* Turflijst. */
function turven(cats, freq, titel) {
  var s = t(260, 22, titel, 'middle', ' style="font-weight:700"');
  cats.forEach(function (c, i) { var y = 46 + i * 44, n = freq[i], g, m, k;
    s += t(70, y + 20, c, 'end');
    for (g = 0; g < Math.ceil(n / 5); g++) { m = Math.min(5, n - g * 5);
      for (k = 0; k < Math.min(4, m); k++) s += '<line x1="' + (90 + g * 46 + k * 9) + '" y1="' + y + '" x2="' + (90 + g * 46 + k * 9) + '" y2="' + (y + 26) + '" style="stroke:var(--ol-ink);stroke-width:2.5"/>';
      if (m === 5) s += '<line x1="' + (85 + g * 46) + '" y1="' + (y + 20) + '" x2="' + (122 + g * 46) + '" y2="' + (y + 6) + '" style="stroke:var(--ol-ink);stroke-width:2.5"/>'; }
    s += t(470, y + 20, String(freq[i]), 'end', ' style="font-weight:700"'); });
  return { viewBox: '0 0 520 ' + (46 + cats.length * 44 + 10), svg: s, alt: 'Turflijst: ' + titel + '. ' + cats.map(function (c, k) { return c + ' ' + freq[k]; }).join(', ') };
}
/* Steelbladdiagram. */
function steelblad(stammen, bladen, titel, voorbeeld) {
  var s = t(260, 22, titel, 'middle', ' style="font-weight:700"'), x0 = 150, y0 = 44, rh = 40;
  stammen.forEach(function (st, i) { var y = y0 + i * rh; s += t(x0 - 18, y + 28, String(st), 'end', ' style="font-size:24px;font-weight:700"');
    bladen[i].forEach(function (b, k) { s += t(x0 + 20 + k * 28, y + 28, String(b), 'start', ' style="font-size:24px;font-weight:700"'); }); });
  var yb = y0 + stammen.length * rh + 8;
  s += '<line class="lijn" x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + yb + '"/><line class="lijn" x1="' + (x0 - 70) + '" y1="' + y0 + '" x2="' + (x0 + 300) + '" y2="' + y0 + '"/><line class="lijn" x1="' + (x0 - 70) + '" y1="' + yb + '" x2="' + (x0 + 300) + '" y2="' + yb + '"/>';
  s += t(x0 - 10, yb + 24, 'tientallen', 'end') + t(x0 + 12, yb + 24, 'eenheden', 'start') + t(x0, yb + 56, voorbeeld, 'start');
  return { viewBox: '0 0 520 ' + (yb + 70), svg: s, alt: 'Steelbladdiagram: ' + titel + '. ' + voorbeeld };
}
/* Getallen als kaartjes; aan = indexen die oplichten. */
function kaartjes(getallen, aan, titel) {
  var w = 56, gap = 8, x0 = (520 - (getallen.length * w + (getallen.length - 1) * gap)) / 2, s = t(260, 22, titel, 'middle', ' style="font-weight:700"');
  getallen.forEach(function (g, i) { var x = x0 + i * (w + gap);
    s += '<rect x="' + r1(x) + '" y="44" width="' + w + '" height="52" rx="9" class="' + ((aan || []).indexOf(i) >= 0 ? 'vlak' : 'weg') + '"/>' + t(x + w / 2, 79, nl(g), 'middle', ' style="font-size:24px;font-weight:700"') + t(x + w / 2, 116, String(i + 1)); });
  return { viewBox: '0 0 520 130', svg: s, alt: titel + ': ' + getallen.join(', '), breed: true };
}

/* ---------- gegevens (verzonnen) ---------- */
var VERVOER = ['fiets', 'bus', 'auto', 'lopend'], VV = [18, 7, 4, 9];
var BIB = ['di', 'wo', 'do', 'vr', 'za'], BIBA = [197, 83, 158, 121, 41];
var BIBP = BIBA.map(function (a) { return r1(a / 600 * 100); }), BIBH = BIBP.map(function (p) { return Math.round(p * 3.6); });
var F = {
  beeld: beeld(['klas 1', 'klas 2', 'klas 3', 'klas 4'], [45, 60, 35, 50], 10, 'leerlingen', 'Leerlingen per jaarlaag'),
  staaf: staaf(VERVOER, VV, 20, 2, 'Vervoer naar school', 'aantal leerlingen'),
  staafLeeg: staaf(VERVOER, [0, 0, 0, 0], 20, 2, 'Vervoer naar school', 'aantal leerlingen'),
  turf: turven(['ma', 'di', 'wo', 'do'], [14, 20, 13, 8], 'Fietsers in de Dorpsstraat'),
  histo: staaf(['ma', 'di', 'wo', 'do'], [14, 20, 13, 8], 20, 5, 'Fietsers in de Dorpsstraat', 'frequentie', true),
  steelmaak: steelblad([1, 2, 3], [[4, 9], [1, 3, 8], [0, 2]], 'Minuten reistijd naar school', '1 | 4 betekent 14 minuten'),
  steelblad: steelblad([1, 2, 3, 4], [[2, 5, 7], [0, 3, 3, 6, 8, 9], [1, 4, 4, 4, 7], [2, 6]], 'Leeftijd van de leden van een tennisclub', '2 | 3 betekent 23 jaar'),
  cirkel: cirkel(BIB, BIBH, BIBP, 'Bezoekers van de bibliotheek (600)'),
  med: kaartjes([4, 5, 6, 6, 7, 8, 9], [3], 'Op volgorde: het middelste getal'),
  medEven: kaartjes([3, 5, 5, 7, 8, 9], [2, 3], 'Een even aantal: twee middelste getallen')
};

PRESENTATIELAB.add({
  id: 'statistiek', vak: 'wiskunde', titel: 'Statistiek', jaren: [2, 3], toets: 'statistiek',
  omschrijving: 'Diagrammen aflezen en tekenen (staaf, histogram, steelblad, lijn, cirkel), gemiddelde, gewogen gemiddelde, mediaan en modus, kwartielen, boxplot en klassen. Met diagrammen die je op het bord kunt veranderen.',
  leerdoelen: [
    { id: 'aflezen',   t: 'Je kunt een beelddiagram, staafdiagram, lijndiagram en cirkeldiagram aflezen.', lab: [LAB + '?tab=oefen', 'Oefen in: Statistiek'] },
    { id: 'staaf',     t: 'Je kunt een staafdiagram tekenen.' },
    { id: 'histo',     t: 'Je kunt een frequentietabel maken en een histogram tekenen.' },
    { id: 'steelblad', t: 'Je kunt een steelbladdiagram aflezen.' },
    { id: 'lijn',      t: 'Je kunt een lijndiagram tekenen.' },
    { id: 'cirkel',    t: 'Je kunt een cirkeldiagram tekenen.' },
    { id: 'gemiddelde', t: 'Je kunt het gemiddelde berekenen.' },
    { id: 'gewogen',   t: 'Je kunt het gewogen gemiddelde en het gemiddelde uit een frequentietabel berekenen.' },
    { id: 'medmod',    t: 'Je kunt de mediaan en de modus bepalen.' },
    { id: 'kwartiel',  t: 'Je kunt kwartielen, kwartielafstand en spreidingsbreedte bepalen.' },
    { id: 'boxplot',   t: 'Je kunt een boxplot aflezen.' },
    { id: 'klassen',   t: 'Je kunt werken met een klassenindeling.' },
    { id: 'steelmaak', t: 'Je kunt een steelbladdiagram maken.', lab: [LAB + '?tab=oefen', 'Oefen in: Statistiek'] }
  ],
  dias: [
    /* ---------- aflezen ---------- */
    { ld: 'aflezen', titel: 'Beelddiagram', stap: true,
      punten: ['In een <b>beelddiagram</b> staat elk plaatje voor een vast aantal.', 'Dat staat in de <b>legenda</b>: hier is één poppetje 10 leerlingen.', 'Een half poppetje is de helft: 5 leerlingen.', 'Klas 1 heeft 4,5 poppetjes: 45 leerlingen.'],
      figuur: F.beeld },
    { ld: 'aflezen', titel: 'Staafdiagram aflezen', stap: true,
      punten: ['Kijk eerst hoe groot één stap op de as is. Hier is dat 2.', 'Ga bij een staaf recht naar links en lees de as af.', 'Met de bus: 7 leerlingen. De staaf eindigt tussen 6 en 8.'],
      figuur: F.staaf },
    { ld: 'aflezen', titel: 'Bereken',
      vraag: ['Hoeveel leerlingen komen meer op de fiets dan lopend?', 'Fiets 18, lopend 9. 18 − 9 = 9 leerlingen meer.'] },

    /* ---------- staafdiagram ---------- */
    { ld: 'staaf', titel: 'Staafdiagram tekenen', stap: true,
      punten: ['De tabel: fiets 18, bus 7, auto 4, lopend 9.', 'Kies de verdeling van de as: begin bij 0, neem gelijke stappen en zorg dat de hoogste waarde past.', 'Teken voor elke soort een staaf. Alle staven zijn even breed, met ruimte ertussen.', 'Zet er een titel boven en schrijf bij de as wat je telt.'],
      figuur: F.staaf },
    { ld: 'staaf', titel: 'Welke verdeling?',
      vraag: ['De hoogste waarde in de tabel is 18. Kies je stappen van 1, 2 of 10?', 'Stappen van 2, van 0 tot 20. Met stappen van 1 heb je 18 lijnen nodig; met stappen van 10 kun je 7 niet goed aflezen.'] },
    { ld: 'staaf', titel: 'Zelf proberen',
      tekst: 'Verander de getallen of sleep de staven. Zet ook het gemiddelde aan.',
      live: vrij('staaf', 'Vrij proberen: staafdiagram') },

    /* ---------- histogram ---------- */
    { ld: 'histo', titel: 'Turven en frequentie', stap: true,
      punten: ['Bij <b>turven</b> zet je voor elke keer een streepje.', 'Het vijfde streepje zet je schuin door de andere vier.', 'Het aantal streepjes is de <b>frequentie</b>: hoe vaak iets voorkomt.'],
      figuur: F.turf },
    { ld: 'histo', titel: 'Histogram', stap: true,
      punten: ['De frequentietabel: ma 14, di 20, wo 13, do 8.', 'Een <b>histogram</b> is een staafdiagram bij een frequentietabel.', 'De staven staan <b>tegen elkaar</b> aan.'],
      figuur: F.histo },
    { ld: 'histo', titel: 'Wat is het verschil?',
      vraag: ['Wat is het verschil tussen een staafdiagram en een histogram?', 'Bij een histogram staan de staven tegen elkaar aan. Je gebruikt het bij een frequentietabel.'] },

    /* ---------- steelblad ---------- */
    { ld: 'steelblad', titel: 'Steelbladdiagram', stap: true,
      punten: ['Links van de streep staan de <b>tientallen</b>: de steel.', 'Rechts staan de <b>eenheden</b>: de bladeren.', '2 | 3 betekent 23. De bladeren staan op volgorde.'],
      figuur: F.steelblad },
    { ld: 'steelblad', titel: 'Lees af',
      vraag: ['Hoe oud is het jongste lid? Hoeveel leden zijn er?', 'Het jongste lid is 12 jaar. Tel alle bladeren: 3 + 6 + 5 + 2 = 16 leden.'] },

    /* ---------- lijndiagram ---------- */
    { ld: 'lijn', titel: 'Lijndiagram', stap: true,
      punten: ['Een <b>lijndiagram</b> laat zien hoe iets verandert in de tijd.', 'Zet bij elk tijdstip een punt op de goede hoogte.', 'Verbind de punten met rechte lijnstukken.'],
      grafiek: { x: [0, 6], y: [0, 20], dx: 1, dy: 5, xnaam: 'dag (1 = ma)', ynaam: 'temperatuur (°C)', alt: 'Lijndiagram van de temperatuur om 12 uur: ma 10, di 13, wo 15, do 16, vr 13, za 18 graden.',
        lijnen: [{ naam: 'temperatuur', punten: [[1, 10], [2, 13], [3, 15], [4, 16], [5, 13], [6, 18]], stippen: true }] } },
    { ld: 'lijn', titel: 'Lees af',
      vraag: ['Op welke dag daalt de temperatuur? Hoeveel graden?', 'Van donderdag (16 °C) naar vrijdag (13 °C): 3 graden.'] },
    { ld: 'lijn', titel: 'Zelf proberen',
      tekst: 'Sleep de punten en kijk hoe de lijn verandert.',
      live: vrij('lijn', 'Vrij proberen: lijndiagram') },

    /* ---------- cirkeldiagram ---------- */
    { ld: 'cirkel', titel: 'Cirkeldiagram in drie stappen', stap: true,
      tabel: { kop: ['dag', 'aantal', '%', 'hoek'], rijen: BIB.map(function (d, i) { return [d, BIBA[i], nl(BIBP[i]) + '%', BIBH[i] + '°']; }) },
      na: '1. percentage = aantal : 600 × 100%, op één decimaal. 2. hoek = percentage × 3,6, op hele graden. 3. Teken de sectoren vanaf boven, met de klok mee.' },
    { ld: 'cirkel', titel: 'Maak het af', stap: true,
      punten: ['Zet er een <b>legenda</b> bij.', 'Zet de <b>percentages</b> in de sectoren.', 'Geef het een <b>titel</b> en noem het <b>totaal</b>.'],
      figuur: F.cirkel },
    { ld: 'cirkel', titel: 'Bereken',
      vraag: ['Van 40 leerlingen komen er 14 op de fiets. Hoe groot wordt die sector?', '14 : 40 × 100% = 35%. 35 × 3,6 = 126°.'] },
    { ld: 'cirkel', titel: 'Zelf proberen',
      tekst: 'Verander de aantallen. De tabel eronder laat het percentage en de hoek zien.',
      live: vrij('cirkel', 'Vrij proberen: cirkeldiagram') },

    /* ---------- gemiddelde ---------- */
    { ld: 'gemiddelde', titel: 'Gemiddelde', stap: true,
      som: [['8 + 5 + 7 + 9 + 6 = 35', '', 'Tel alles op.'], ['35 : 5 = 7', '', 'Deel door het aantal getallen.']],
      regel: 'gemiddelde = som : aantal' },
    { ld: 'gemiddelde', titel: 'Met negatieve getallen', stap: true,
      som: [['−7 + (−5) + 4 + (−8) + 6', '', 'Let op de mintekens.'], ['= −10', '', 'Gebruik de (−)-toets.'], ['−10 : 5 = −2', '', '']] },
    { ld: 'gemiddelde', titel: 'Bereken',
      vraag: ['Bereken het gemiddelde van 12, 15, 9, 20 en 14. Rond af op één decimaal.', '12 + 15 + 9 + 20 + 14 = 70. 70 : 5 = 14,0.'] },

    /* ---------- gewogen ---------- */
    { ld: 'gewogen', titel: 'Gemiddelde uit een frequentietabel', stap: true,
      tabel: { kop: ['dieren', 'freq.', 'dieren × freq.'], rijen: [[0, 3, 0], [1, 8, 8], [2, 6, 12], [3, 2, 6], [4, 1, 4], ['totaal', 20, 30]] },
      na: 'Hoeveel huisdieren hebben 20 leerlingen? Doe elke waarde keer de frequentie en tel op: 30. Deel door het totaal aantal leerlingen: 30 : 20 = 1,5.' },
    { ld: 'gewogen', titel: 'Gewogen gemiddelde', stap: true,
      tekst: 'Cijfers 6,5 en 7,0 tellen één keer, 5,5 telt twee keer.',
      som: [['6,5 + 7,0 + 2 × 5,5', '', ''], ['= 24,5', '', ''], ['1 + 1 + 2 = 4', '', 'som van de wegingen'], ['24,5 : 4 ≈ 6,1', '', '']] },
    { ld: 'gewogen', titel: 'Bereken',
      vraag: ['Je haalt een 8 (weging 1) en een 5 (weging 3). Wat is je gemiddelde?', '8 × 1 + 5 × 3 = 23. 1 + 3 = 4. 23 : 4 = 5,75 ≈ 5,8.'] },

    /* ---------- mediaan en modus ---------- */
    { ld: 'medmod', titel: 'Mediaan', stap: true,
      punten: ['De <b>mediaan</b> is het middelste getal.', 'Zet de getallen eerst op volgorde.', 'Bij 7 getallen staat het middelste op plaats 4: de mediaan is 6.'],
      figuur: F.med },
    { ld: 'medmod', titel: 'Even aantal en modus', stap: true,
      punten: ['Bij een even aantal zijn er twee middelste getallen. De mediaan ligt er precies tussen: (5 + 7) : 2 = 6.', 'De <b>modus</b> is het getal dat het vaakst voorkomt: hier 5.', 'Komt elk getal één keer voor? Dan is er geen modus.'],
      figuur: F.medEven },
    { ld: 'medmod', titel: 'Bereken',
      vraag: ['Bepaal de mediaan en de modus van 7, 3, 9, 7, 5, 8, 7, 4.', 'Op volgorde: 3, 4, 5, 7, 7, 7, 8, 9. Mediaan: (7 + 7) : 2 = 7. Modus: 7.'],
      lab: [LAB + '?tab=oefen', 'Oefen dit in: Statistiek'] },

    /* ---------- kwartielen ---------- */
    { ld: 'kwartiel', titel: 'Kwartielen', stap: true,
      tekst: 'Waarnemingen op volgorde: 12, 18, 24, 27, 31, 35, 40, 44, 57.',
      punten: ['De mediaan is het middelste getal: <b>31</b>.', 'Q1 is de mediaan van de onderste helft (12, 18, 24, 27): (18 + 24) : 2 = <b>21</b>.', 'Q3 is de mediaan van de bovenste helft (35, 40, 44, 57): (40 + 44) : 2 = <b>42</b>.'],
      regel: 'Bij een oneven aantal doet de mediaan zelf niet mee in de helften.' },
    { ld: 'kwartiel', titel: 'Spreiding',
      punten: ['<b>Spreidingsbreedte</b> = grootste − kleinste = 57 − 12 = 45.', '<b>Kwartielafstand</b> = Q3 − Q1 = 42 − 21 = 21.', 'De kwartielafstand let niet op uitschieters. Daarom is hij vaak eerlijker.'],
      vraag: ['Bepaal Q1, Q3 en de kwartielafstand van 5, 8, 9, 12, 14, 15, 20.', 'Mediaan 12. Onderste helft 5, 8, 9: Q1 = 8. Bovenste helft 14, 15, 20: Q3 = 15. Kwartielafstand 7.'] },

    /* ---------- boxplot ---------- */
    { ld: 'boxplot', titel: 'De boxplot', stap: true,
      punten: ['Een boxplot tekent de vijfgetallensamenvatting: minimum, Q1, mediaan, Q3 en maximum.', 'In de doos (van Q1 tot Q3) ligt de middelste helft van de waarnemingen.', 'Elke snorhaar en elk deel van de doos bevat ongeveer een kwart.'],
      figuur: { viewBox: '0 0 540 200', svg: '<line class="lijn" x1="40.0" y1="150" x2="40.0" y2="158"/><text class="klein" x="40.0" y="180" text-anchor="middle">0</text><line class="lijn" x1="116.7" y1="150" x2="116.7" y2="158"/><text class="klein" x="116.7" y="180" text-anchor="middle">10</text><line class="lijn" x1="193.3" y1="150" x2="193.3" y2="158"/><text class="klein" x="193.3" y="180" text-anchor="middle">20</text><line class="lijn" x1="270.0" y1="150" x2="270.0" y2="158"/><text class="klein" x="270.0" y="180" text-anchor="middle">30</text><line class="lijn" x1="346.7" y1="150" x2="346.7" y2="158"/><text class="klein" x="346.7" y="180" text-anchor="middle">40</text><line class="lijn" x1="423.3" y1="150" x2="423.3" y2="158"/><text class="klein" x="423.3" y="180" text-anchor="middle">50</text><line class="lijn" x1="500.0" y1="150" x2="500.0" y2="158"/><text class="klein" x="500.0" y="180" text-anchor="middle">60</text><line class="lijn" x1="40" y1="150" x2="500" y2="150"/><line class="dik" x1="132.0" y1="80" x2="224.0" y2="80"/><line class="dik" x1="346.7" y1="80" x2="477.0" y2="80"/><rect class="vlak" x="224.0" y="50" width="122.7" height="60"/><line class="dik" x1="277.7" y1="50" x2="277.7" y2="110"/><line class="lijn" x1="132.0" y1="68" x2="132.0" y2="92"/><line class="lijn" x1="477.0" y1="68" x2="477.0" y2="92"/><text class="klein" x="132.0" y="36" text-anchor="middle">min</text><text class="klein" x="224.0" y="36" text-anchor="middle">Q1</text><text class="klein" x="277.7" y="36" text-anchor="middle">mediaan</text><text class="klein" x="346.7" y="36" text-anchor="middle">Q3</text><text class="klein" x="477.0" y="36" text-anchor="middle">max</text>', alt: 'Boxplot op een getallenlijn van 0 tot 60: minimum 12, Q1 24, mediaan 31, Q3 40, maximum 57.' } },
    { ld: 'boxplot', titel: 'Aflezen',
      vraag: ['Lees uit de boxplot de kwartielafstand en de spreidingsbreedte af. Hoeveel procent ligt boven 40?', 'Kwartielafstand 40 − 24 = 16. Spreidingsbreedte 57 − 12 = 45. Boven Q3 = 40 ligt ongeveer 25%.'],
      figuur: { viewBox: '0 0 540 200', svg: '<line class="lijn" x1="40.0" y1="150" x2="40.0" y2="158"/><text class="klein" x="40.0" y="180" text-anchor="middle">0</text><line class="lijn" x1="116.7" y1="150" x2="116.7" y2="158"/><text class="klein" x="116.7" y="180" text-anchor="middle">10</text><line class="lijn" x1="193.3" y1="150" x2="193.3" y2="158"/><text class="klein" x="193.3" y="180" text-anchor="middle">20</text><line class="lijn" x1="270.0" y1="150" x2="270.0" y2="158"/><text class="klein" x="270.0" y="180" text-anchor="middle">30</text><line class="lijn" x1="346.7" y1="150" x2="346.7" y2="158"/><text class="klein" x="346.7" y="180" text-anchor="middle">40</text><line class="lijn" x1="423.3" y1="150" x2="423.3" y2="158"/><text class="klein" x="423.3" y="180" text-anchor="middle">50</text><line class="lijn" x1="500.0" y1="150" x2="500.0" y2="158"/><text class="klein" x="500.0" y="180" text-anchor="middle">60</text><line class="lijn" x1="40" y1="150" x2="500" y2="150"/><line class="dik" x1="132.0" y1="80" x2="224.0" y2="80"/><line class="dik" x1="346.7" y1="80" x2="477.0" y2="80"/><rect class="vlak" x="224.0" y="50" width="122.7" height="60"/><line class="dik" x1="277.7" y1="50" x2="277.7" y2="110"/><line class="lijn" x1="132.0" y1="68" x2="132.0" y2="92"/><line class="lijn" x1="477.0" y1="68" x2="477.0" y2="92"/><text class="klein" x="132.0" y="36" text-anchor="middle">min</text><text class="klein" x="224.0" y="36" text-anchor="middle">Q1</text><text class="klein" x="277.7" y="36" text-anchor="middle">mediaan</text><text class="klein" x="346.7" y="36" text-anchor="middle">Q3</text><text class="klein" x="477.0" y="36" text-anchor="middle">max</text>', alt: 'Boxplot op een getallenlijn van 0 tot 60: minimum 12, Q1 24, mediaan 31, Q3 40, maximum 57.' } },

    /* ---------- klassen ---------- */
    { ld: 'klassen', titel: 'Klassenindeling', stap: true,
      tabel: { kop: ['lengte (cm)', 'frequentie', 'klassenmidden'], rijen: [['150 – < 160', 4, 155], ['160 – < 170', 11, 165], ['170 – < 180', 9, 175], ['180 – < 190', 3, 185]] },
      punten: ['Alle klassen zijn even breed: 10 cm.', '160 – < 170 betekent: van 160 tot 170, maar 170 zelf hoort bij de volgende klasse.', 'Het <b>klassenmidden</b> is het midden van een klasse: (160 + 170) : 2 = 165.'] },
    { ld: 'klassen', titel: 'Bereken',
      vraag: ['Schat met de klassenmiddens de gemiddelde lengte uit de tabel.', '(4 × 155 + 11 × 165 + 9 × 175 + 3 × 185) : 27 = 4565 : 27 ≈ 169,1 cm.'],
      lab: [LAB + '?tab=oefen', 'Oefen dit in: Statistiek'] },

    /* ---------- steelbladdiagram maken ---------- */
    { ld: 'steelmaak', titel: 'Een steelbladdiagram maken', stap: true,
      tekst: 'Reistijden in minuten: 23, 14, 32, 28, 19, 21, 30.',
      punten: ['Zet de tientallen onder elkaar als steel: 1, 2, 3.', 'Schrijf achter elke steel de eenheden: 1 | 4 9.', 'Zet de bladeren op volgorde: 2 | 1 3 8 en 3 | 0 2.', 'Tel na: 2 + 3 + 2 = 7 getallen. Dat klopt.'],
      figuur: F.steelmaak },
    { ld: 'steelmaak', titel: 'Nu jij',
      vraag: ['Maak een steelbladdiagram van 41, 35, 52, 38, 44, 35, 50.', '3 | 5 5 8<br>4 | 1 4<br>5 | 0 2<br>Schrijf 35 twee keer op: het getal komt twee keer voor.'] }
  ]
});
})();
