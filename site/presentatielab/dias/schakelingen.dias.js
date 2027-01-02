/* Presentatie Schakelingen (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'schakelingen-berekenen') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
var zak = function (stap, alt, hulp) { return { lab: '../techniek/instap-elektriciteit/index.html', stap: stap, alt: alt, hulp: hulp }; };
/* Acht symbolen in een raster; elk vak is 150 breed. */
var symbool = function (i, naam, tek) {
  return '<g transform="translate(' + (i % 4) * 150 + ' ' + Math.floor(i / 4) * 150 + ')">' + tek + '<text x="75" y="118" text-anchor="middle" class="klein">' + naam + '</text></g>';
};
var draad = function (a, c) { return '<path class="teken" d="M15 60H' + a + 'M' + c + ' 60H135"/>'; };
var rond = function (t) { return draad(50, 100) + '<circle class="teken" style="fill:none" cx="75" cy="60" r="25"/>' + t; };
var blok = draad(45, 105) + '<rect class="teken" style="fill:none" x="45" y="48" width="60" height="24"/>';
var symbolen = [
  ['batterij', draad(68, 80) + '<path class="teken" d="M68 35V85M80 47V73"/><path class="teken" d="M50 34h10M55 29v10M88 34h10"/>'],
  ['lampje', rond('<path class="teken" d="M57 42L93 78M93 42L57 78"/>')],
  ['schakelaar', draad(50, 100) + '<path class="teken" d="M50 60L96 36"/><circle cx="50" cy="60" r="4"/><circle cx="100" cy="60" r="4"/>'],
  ['weerstand', blok],
  ['stroommeter', rond('<text x="75" y="68" text-anchor="middle">A</text>')],
  ['spanningsmeter', rond('<text x="75" y="68" text-anchor="middle">V</text>')],
  ['LDR (licht)', blok + '<path class="teken" d="M52 16L66 40M66 40l-9 -5M66 40l1 -10M72 16L86 40M86 40l-9 -5M86 40l1 -10"/>'],
  ['NTC (warmte)', blok + '<path class="teken" d="M38 84h12L102 34"/><text x="118" y="38" class="klein" text-anchor="middle">−t°</text>']
];
PRESENTATIELAB.add({
  id: 'schakelingen', vak: 'natuurkunde', titel: 'Schakelingen', jaren: [2, 3, 4], bank: 'schakelingen', toets: 'schakelingen',
  lab: ['../natuurkunde/schakelingenlab/schakelingenlab.html', 'Bouw zelf schakelingen'],
  omschrijving: 'Symbolen en stroomkringen, serie en parallel, schakelaars, meten met volt en ampère, en sensoren. Met bewegende beelden uit de labs.',
  leerdoelen: [{ id: 'symbolen' }, { id: 'kring' }, { id: 'serieparallel' }, { id: 'schakelaars' }, { id: 'meten' }, { id: 'verdeling' }, { id: 'rekenen' }, { id: 'sensoren' }],
  dias: [
    { ld: 'symbolen', titel: 'Van zaklamp naar schema', stap: true, punten: ['Boven zie je een echte zaklamp.', 'Onder staat het <b>schakelschema</b>.', 'Een schema gebruikt vaste symbolen en rechte lijnen.'],
      beeld: zak('binnen', 'Een opengewerkte zaklamp met daaronder het schakelschema: batterij, schakelaar en lampje.') },
    { ld: 'symbolen', titel: 'Deze symbolen moet je kennen', figuur: { breed: true, viewBox: '0 0 600 280', alt: 'Symbolen van een batterij, lampje, schakelaar, weerstand, stroommeter, spanningsmeter, LDR en NTC.',
        svg: symbolen.map(function (s, i) { return symbool(i, s[0], s[1]); }).join('') }, punten: ['Batterij: de <b>lange</b> streep is de plus, de korte is de min.'] },
    { ld: 'symbolen', bankvraag: 'sc04' },

    { ld: 'kring', titel: 'De stroom gaat rond', stap: true, punten: ['Van de plus, door het lampje, terug naar de min.', 'Dat heet een <b>gesloten stroomkring</b>.', 'Is er ergens een gat? Dan loopt er <b>nergens</b> stroom.'],
      beeld: zak('kring', 'Een zaklamp en het schema ervan. Bolletjes laten zien dat de stroom rondgaat door het lampje.') },
    { ld: 'kring', titel: 'Een trein op een ronde baan', stap: true, punten: ['De batterij is de <b>motor</b>.', 'Het lampje is een station waar de trein langskomt.', 'Bij een gat in de baan staat alles stil.'],
      beeld: zak('kring', 'Een speelgoedtrein rijdt rondjes. Bij een gat in de baan staat hij stil.', 'ie-trein') },
    { ld: 'kring', titel: 'Geleider of isolator?', stap: true, punten: ['<b>Geleider</b>: laat stroom door. Alle metalen.', '<b>Isolator</b>: laat geen stroom door. Kunststof, glas, droog hout.', 'Een snoer heeft allebei nodig.'],
      beeld: zak('geleiders', 'Een kring met een batterij en een lampje. Om de beurt zit er een ander voorwerp in. Bij metaal brandt het lampje.') },
    { ld: 'kring', titel: 'Kortsluiting', stap: true, punten: ['De stroom gaat van + naar − <b>zonder door het lampje</b>.', 'Er is bijna geen weerstand: de stroom wordt heel groot.', 'Draden en batterij worden <b>heet</b>.'],
      beeld: b('kortsluiting', 'De stroom gaat door een lamp. Dan raken de draden elkaar en neemt bijna alle stroom de korte weg.', 'eh-kort', 'elektriciteit-in-huis') },
    { ld: 'kring', bankvraag: 'sc08' },

    { ld: 'serieparallel', titel: 'Serie: achter elkaar', stap: true, punten: ['Er is maar <b>één weg</b>.', 'Gaat één lampje kapot, dan gaat <b>alles</b> uit.', 'Meer lampjes erbij: ze branden zwakker.'],
      beeld: b('serie-stroom', 'Twee weerstanden achter elkaar in één kring.') },
    { ld: 'serieparallel', titel: 'Parallel: naast elkaar', stap: true, punten: ['Ieder lampje heeft een <b>eigen weg</b>.', 'Gaat één lampje kapot, dan blijft de rest <b>branden</b>.', 'Een koplamp en achterlicht staan parallel.'],
      beeld: zak('fiets', 'Een fiets met een accu, een koplamp en een achterlicht. In het schema staan de lampjes naast elkaar.') },
    { ld: 'serieparallel', bankvraag: 'sc11' },

    { ld: 'schakelaars', titel: 'De schakelaar', stap: true, punten: ['Staat hij <b>open</b>, dan zit er een gat in de kring.', 'De stroom stopt dan <b>overal tegelijk</b>.', 'Staat hij <b>dicht</b>, dan loopt er stroom.'],
      beeld: zak('schakelaar', 'De schakelaar van de zaklamp gaat open en dicht. Bij open gaat het lampje uit.') },
    { ld: 'schakelaars', titel: 'Twee schakelaars', stap: true, tabel: { kop: ['Schakelaars', 'Lamp brandt als', 'Voorbeeld'], rijen: [['in <b>serie</b>', 'A <b>én</b> B dicht zijn', 'magnetron: deur dicht én startknop'], ['<b>parallel</b>', 'A <b>óf</b> B dicht is', 'deurbel met twee knoppen']] } },
    { ld: 'schakelaars', bankvraag: 'sc14' },

    { ld: 'meten', titel: 'Meten met volt en ampère', stap: true, punten: ['<b>Stroommeter (A)</b>: in de kring, in <b>serie</b>.', '<b>Spanningsmeter (V)</b>: over het lampje heen, <b>parallel</b>.', 'Nooit een stroommeter over een lampje zetten: kortsluiting!'],
      beeld: zak('meten', 'Een kring met een batterij en een lampje. Eerst staat de spanningsmeter over het lampje, daarna de stroommeter in de kring.') },
    { ld: 'meten', titel: 'De glijbaan', stap: true, punten: ['Hoe <b>hoog</b> is de glijbaan? Dat is de spanning.', 'Hoeveel kinderen komen er <b>per seconde</b> langs? Dat is de stroomsterkte.'],
      beeld: zak('meten', 'Kinderen gaan van een glijbaan. De hoogte is de spanning, het aantal per seconde is de stroomsterkte.', 'ie-tellen') },
    { ld: 'meten', bankvraag: 'bij5' },

    { ld: 'verdeling', titel: 'Wat is overal gelijk?', stap: true, tabel: { kop: ['', 'Serie', 'Parallel'], rijen: [['<b>Stroomsterkte</b>', 'overal gelijk', 'wordt verdeeld'], ['<b>Spanning</b>', 'wordt verdeeld', 'overal gelijk']] } },
    { ld: 'verdeling', titel: 'De stroom splitst', stap: true, punten: ['Bij een knooppunt <b>splitst</b> de stroom.', 'Daarna komt hij weer samen.', 'Alles opgeteld is de stroom bij de batterij.'],
      beeld: b('parallel-stroom', 'Auto’s op een weg die splitst en weer samenkomt.', 'schakeling-wegen') },
    { ld: 'verdeling', titel: 'Batterijen achter elkaar', stap: true, punten: ['Eén staafbatterij geeft 1,5 V.', 'Twee achter elkaar: 1,5 + 1,5 = <b>3 V</b>.', 'Zit er één verkeerd om? Dan werkt die tegen: <b>0 V</b>.'],
      beeld: zak('cellen', 'Een zaklamp met twee batterijen. Eén batterij wordt omgedraaid en het lampje gaat uit.') },
    { ld: 'verdeling', bankvraag: 'sc23' },

    { ld: 'rekenen', titel: 'Twee formules', stap: true, som: [['R = U : I', '', 'weerstand = spanning : stroomsterkte'], ['P = U · I', '', 'vermogen = spanning × stroomsterkte']],
      na: 'U in volt (V), I in ampère (A), R in ohm (Ω), P in watt (W).' },
    { ld: 'rekenen', titel: 'Een lampje doorrekenen', stap: true, tekst: 'Een lampje brandt op 6,0 V. Er loopt 0,30 A door.', som: [['6,0 : 0,30 = 20 Ω', '', 'de weerstand'], ['6,0 · 0,30 = 1,8 W', '', 'het vermogen']],
      beeld: b('ohm', 'Een kring met een batterij en een weerstand van 20 ohm. De stroom is 0,3 ampère.') },
    { ld: 'rekenen', bankvraag: 'bij7' },

    { ld: 'sensoren', titel: 'De LDR en de NTC', stap: true, punten: ['<b>LDR</b>: meer licht, <b>kleinere</b> weerstand.', '<b>NTC</b>: warmer, <b>kleinere</b> weerstand.', 'Er loopt dan meer stroom.'],
      beeld: b('weerstand', 'Een LDR en een vaste weerstand in serie op 5 volt. Een balk laat zien hoe ze de spanning verdelen.', undefined, 'sensoren-en-automaten') },
    { ld: 'sensoren', titel: 'Zo ziet een LDR eruit', punten: ['De <b>kronkelende baan</b> is gevoelig voor licht.', 'Je vindt hem in een nachtlampje en een lantaarnpaal.'],
      foto: { src: '../natuurkunde/sensoren-en-automaten/foto/ldr.webp', w: 560, h: 390, alt: 'Een LDR: een rond plaatje met een kronkelende baan en twee draden.', bron: 'Foto: Suyash Dwivedi, <a href="https://commons.wikimedia.org/wiki/File:25mm_light-dependent_resistor_(LDR)_(2).jpg">Wikimedia Commons</a>, CC BY-SA 4.0' } },
    { ld: 'sensoren', titel: 'Het relais', stap: true, punten: ['Een <b>kleine</b> stroom gaat door een elektromagneet.', 'Die sluit het contact van een tweede kring.', 'Daar loopt een <b>grote</b> stroom.'],
      beeld: b('relais', 'Een relais met twee stroomkringen. De elektromagneet trekt het contact dicht en de lamp gaat branden.', undefined, 'magnetismelab') },
    { ld: 'sensoren', bankvraag: 'sc32' }
  ]
});
})();
