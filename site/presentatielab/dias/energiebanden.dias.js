/* Presentatie Energiebanden en halfgeleiders (natuurkunde, vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/energiebanden/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'energiebanden', vak: 'natuurkunde', titel: 'Energiebanden en halfgeleiders', jaren: [6], bank: 'energiebanden', toets: 'energiebanden',
  lab: ['../natuurkunde/energiebanden/index.html?tab=oefen', 'Oefen bij Energiebanden'],
  omschrijving: 'Van energieniveau naar band, geleiders en isolatoren, NTC en LDR, de pn-overgang, de led en de zonnecel. Met de bewegende beelden uit het lab.',
  niveaus: [['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'tellen' }, { id: 'banden' }, { id: 'soort' }, { id: 'ntcldr' }, { id: 'pn' }, { id: 'zonnecel' }],
  dias: [
    { ld: 'tellen', titel: 'Fotonen tellen', stap: true, punten: ['Eén foton: <b>E = h · f = h · c / λ</b>', 'Per seconde: <b>N = P / E</b>', 'Het zijn er zo veel dat je geen losse fotonen merkt.'],
      beeld: b('fh-fotonen', 'Een groene laser zendt miljoenen miljarden fotonen per seconde uit.', 'en-laser') },
    { ld: 'tellen', titel: 'Zo reken je', stap: true, tekst: 'Een laserpen zendt 1,0 mW uit aan licht van 620 nm. Hoeveel fotonen per seconde zijn dat?', som: [['E = 1240 / 620 = 2,00 eV', '', 'Met h · c = 1240 eV · nm.'], ['E = 2,00 · 1,60 · 10⁻¹⁹ = 3,20 · 10⁻¹⁹ J', '', 'Naar joule, want P is in J/s.'], ['N = 1,0 · 10⁻³ / 3,20 · 10⁻¹⁹ = 3,1 · 10¹⁵', '', 'Elke seconde.']] },
    { ld: 'tellen', bankvraag: 'bij2' },

    { ld: 'banden', titel: 'Van trede naar band', stap: true, punten: ['Eén atoom: <b>losse</b> niveaus.', 'Twee atomen: elk niveau splitst in <b>twee</b>.', 'N atomen: N niveaus, heel dicht bij elkaar.', 'Dat is een <b>energieband</b>.'],
      beeld: b('bn-veel-atomen', 'Er komt steeds één atoom bij. Elk niveau splitst verder, tot er een band ontstaat.', 'niveaus-erbij') },
    { ld: 'banden', titel: 'De gap', stap: true, punten: ['<b>Valentieband</b>: daar zitten de buitenste elektronen.', '<b>Geleidingsband</b>: de band erboven.', 'Ertussen: de <b>band-gap</b>, verboden voor elektronen.'],
      beeld: b('bn-dichter', 'Komen de atomen dichter bij elkaar, dan worden de banden breder en wordt de gap kleiner.', 'en-breder') },
    { ld: 'banden', titel: 'Vol is vast', stap: true, punten: ['Stroom: elektronen moeten kunnen <b>opschuiven</b>.', 'In een volle zaal kan niemand van stoel wisselen.', 'Een <b>volle</b> band geleidt dus niet.'],
      beeld: b('gh-geleider', 'In een half gevulde zaal kan iedereen opschuiven, in een volle zaal niemand.', 'en-stoelen') },
    { ld: 'banden', bankvraag: 'bij4' },

    { ld: 'soort', titel: 'Geleider, halfgeleider, isolator', stap: true, tabel: { kop: ['Soort', 'Banden', 'Voorbeeld'], rijen: [['geleider', 'band half vol, of overlap', 'natrium, magnesium'], ['halfgeleider', 'volle band, kleine gap', 'silicium (1,1 eV)'], ['isolator', 'volle band, grote gap', 'diamant (5,3 eV)']] } },
    { ld: 'soort', titel: 'Hoe hoog is het balkon?', stap: true, punten: ['Beneden is alles vol.', 'Diamant: het balkon is <b>veel te hoog</b>.', 'Silicium: warmte brengt er af en toe één boven.'],
      beeld: b('gh-halfgeleider', 'Bij dezelfde warmte haalt bij silicium af en toe een elektron de sprong, bij diamant niet.', 'en-driegaps') },
    { ld: 'soort', titel: 'Welk licht wordt opgenomen?', stap: true, punten: ['Een foton moet minstens de <b>gap</b> hebben.', 'Grootste golflengte: <b>λ = h · c / E<sub>gap</sub></b>', 'Glas: gap van 9 eV. Zichtbaar licht gaat er dus <b>door</b>.'],
      beeld: b('zl-zonnebrand', 'Een stof met een gap houdt alles tegen met een golflengte onder de grens.', 'en-grens') },
    { ld: 'soort', bankvraag: 'bij12' },

    { ld: 'ntcldr', titel: 'De NTC', stap: true, punten: ['Warmer: meer elektronen <b>over de gap</b>.', 'Meer vrije elektronen: de weerstand <b>daalt</b>.', 'Bij een metaal stijgt de weerstand juist.'],
      beeld: b('nl-ntc-warm', 'Wordt een NTC warmer, dan komen er veel meer elektronen over de gap.', 'en-ntc') },
    { ld: 'ntcldr', titel: 'De LDR', stap: true, punten: ['<b>Fotonen</b> brengen elektronen omhoog.', 'Meer licht: kleinere weerstand.', 'Het foton moet wel genoeg energie hebben.'],
      beeld: b('nl-ldr-licht', 'Fotonen vallen op een LDR en brengen elektronen naar de geleidingsband.') },
    { ld: 'ntcldr', titel: 'Zo ziet hij eruit', stap: true, punten: ['De kronkel is een dun laagje halfgeleider.', 'Zo valt er veel licht op.', 'Je vindt hem in buitenlampen en nachtlampjes.'],
      foto: { src: '../natuurkunde/sensoren-en-automaten/foto/ldr.webp', w: 560, h: 390, alt: 'Een LDR: een rond plaatje met een kronkelende baan en twee draden.', bron: 'Foto: Suyash Dwivedi, <a href="https://commons.wikimedia.org/wiki/File:25mm_light-dependent_resistor_(LDR)_(2).jpg">Wikimedia Commons</a>, CC BY-SA 4.0' } },
    { ld: 'ntcldr', bankvraag: 'bij7' },

    { ld: 'pn', titel: 'Een beetje vervuilen', stap: true, punten: ['<b>n-type</b>: fosfor erbij, een elektron <b>te veel</b>.', '<b>p-type</b>: boor erbij, een elektron te weinig: een <b>gat</b>.', 'Dit heet <b>doteren</b>.', 'Het stuk blijft neutraal.'],
      beeld: b('dt-fosfor', 'Een rooster van silicium met een fosforatoom. Het vijfde elektron komt los.') },
    { ld: 'pn', titel: 'De grenslaag', stap: true, punten: ['Leg p en n tegen elkaar.', 'Elektronen vullen gaten bij de grens.', 'Vaste ladingen blijven over en maken een <b>veld</b>.', 'Dat veld stopt het oversteken.'],
      beeld: b('pn-grenslaag', 'Een stuk p-type en een stuk n-type tegen elkaar. Bij de grens verdwijnen de losse ladingen.') },
    { ld: 'pn', titel: 'De diode', stap: true, punten: ['p aan de plus: de heuvel wordt <b>lager</b>, er loopt stroom.', 'p aan de min: de heuvel wordt <b>hoger</b>, bijna geen stroom.', 'Zo werkt een diode als eenrichtingsweg.'],
      beeld: b('pn-doorlaat', 'De grenslaag is een heuvel voor elektronen. De spanning maakt de heuvel lager of hoger.', 'pn-heuvel') },
    { ld: 'pn', bankvraag: 'bij10' },

    { ld: 'zonnecel', titel: 'De zonnecel', stap: true, punten: ['Een foton maakt een elektron en een gat.', 'Het <b>veld</b> in de grenslaag trekt ze uit elkaar.', 'Het elektron gaat door de draad terug: stroom.'],
      beeld: b('pn-zonnecel', 'Licht valt op een zonnecel. Het elektron gaat naar de n-kant, het gat naar de p-kant.') },
    { ld: 'zonnecel', titel: 'Waarom niet 100%?', stap: true, punten: ['Foton te klein: gaat er <b>door</b>.', 'Foton te groot: het extra deel wordt <b>warmte</b>.', 'Alleen de gap is bruikbaar.', 'Lagen stapelen helpt: grootste gap bovenop.'],
      beeld: b('zl-genoeg', 'Een blauw foton brengt een elektron hoog in de geleidingsband. Het zakt naar de onderkant van de band.', 'en-zakken') },
    { ld: 'zonnecel', titel: 'De led werkt andersom', stap: true, punten: ['Een elektron valt <b>over de gap</b> naar beneden.', 'De energie gaat weg als foton.', 'De gap bepaalt de <b>kleur</b>.'],
      beeld: b('zl-led', 'In een zonnecel gaat een elektron door licht omhoog. In een led valt het en komt er licht uit.', 'en-andersom') },
    { ld: 'zonnecel', titel: 'De constante van Planck meten', stap: true, punten: ['Een led gaat aan bij de <b>kniespanning</b> U<sub>k</sub>.', '<b>e · U<sub>k</sub> = h · f</b>', 'Zet U<sub>k</sub> uit tegen f: een rechte lijn.', '<b>h = richtingscoëfficiënt · e</b>'],
      beeld: b('fh-planck', 'De kniespanning tegen de frequentie geeft een rechte lijn door de oorsprong.', 'en-lijn') },
    { ld: 'zonnecel', bankvraag: 'bij11' },
  ]
});
})();
