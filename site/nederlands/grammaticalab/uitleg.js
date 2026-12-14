// Grammaticalab — vakinhoud: onderwerpen, uitleg, voorbeeldzinnen en de stappen die het beeld laat zien.
// Eigen tekst en eigen voorbeelden. De stappenplannen volgen de gangbare schoolgrammatica
// (tijdproef, "wie of wat + gezegde", "aan of voor ervoor denken").

// Woordsoortcodes in een zin: z = zelfstandig naamwoord (soortnaam), l = lidwoord, b = bijvoeglijk naamwoord,
// e = eigennaam (subtype van zelfstandig naamwoord, naast z = soortnaam), v = voornaamwoord, w = werkwoord, d = bijwoord of ander woord, p = voorzetsel, c = voegwoord,
// t = telwoord, i = tussenwerpsel, . = leesteken.
export const VNSOORT = { p: 'persoonlijk', b: 'bezittelijk', r: 'wederkerend', g: 'wederkerig', a: 'aanwijzend', t: 'betrekkelijk', v: 'vragend', o: 'onbepaald' };

export const ONDERWERPEN = [
  { id: 'zn', naam: 'Zelfstandig naamwoord', groep: 'Woordsoorten', kort: 'zn', soort: 'woordsoort',
    vraag: 'Klik alle zelfstandige naamwoorden aan.',
    def: 'Een zelfstandig naamwoord noemt een mens, dier, ding, plaats of begrip. Er zijn twee soorten: een <b>soortnaam</b> (<i>fiets</i>, <i>hond</i>) en een <b>eigennaam</b> (<i>Emma</i>, <i>Groningen</i>). Beide zijn zelfstandige naamwoorden.',
    stappen: [
      'Zoek eerst de soortnamen: woorden waar je <b>de</b>, <b>het</b> of <b>een</b> voor kunt zetten.',
      'Twijfel je? Zet er <b>die</b> of <b>dat</b> voor, of maak er een meervoud of verkleinwoord van.',
      'Zoek ook de eigennamen: de naam van één bepaalde persoon, plaats of land. Die klik je ook aan. Een eigennaam heeft meestal geen lidwoord.'
    ],
    letop: [
      'Een hoofdletter alleen is geen bewijs: aan het begin van een zin begint elk woord met een hoofdletter, en <i>Nederlandse</i> is een bijvoeglijk naamwoord.',
      'Klik alleen het zelfstandig naamwoord zelf aan, niet het lidwoord of het bijvoeglijk naamwoord ervoor.',
      'Een werkwoord kan een zelfstandig naamwoord worden: <i>het zwemmen</i>, <i>dat lezen</i>.',
      'Niet elk zelfstandig naamwoord heeft een meervoud: <i>melk</i>, <i>geluk</i>.'
    ],
    hint: ['Voor welke woorden kun je de, het of een zetten? Denk ook aan namen van personen en plaatsen.', 'Zelfstandige naamwoorden noemen iemand of iets: een persoon, dier, ding, plaats of begrip. Eigennamen horen erbij.'] },
  { id: 'lw', naam: 'Lidwoord', groep: 'Woordsoorten', kort: 'lw', soort: 'woordsoort',
    vraag: 'Klik alle lidwoorden aan.',
    def: 'Er zijn drie lidwoorden: <b>de</b>, <b>het</b> en <b>een</b>. Ze staan voor een zelfstandig naamwoord. De en het zijn bepaalde lidwoorden; een is een onbepaald lidwoord.',
    stappen: [
      'Zoek eerst de zelfstandige naamwoorden.',
      'Kijk of er <b>de</b>, <b>het</b> of <b>een</b> bij hoort. Er kan een bijvoeglijk naamwoord tussen staan: <i>het oude huis</i>.',
      'Klik alleen de lidwoorden aan.'
    ],
    letop: [
      '<i>Het</i> is niet altijd een lidwoord. In <i>Het regent</i> hoort het niet bij een zelfstandig naamwoord. Dan is het een voornaamwoord.',
      '<i>Mijn</i>, <i>deze</i> en <i>die</i> zijn geen lidwoorden, maar voornaamwoorden.',
      '<i>Eén</i> met streepjes is een telwoord, geen lidwoord.'
    ],
    hint: ['Zoek de, het en een.', 'Hoort het woord bij een zelfstandig naamwoord? Dan is het een lidwoord.'] },
  { id: 'bn', naam: 'Bijvoeglijk naamwoord', groep: 'Woordsoorten', kort: 'bn', soort: 'woordsoort',
    vraag: 'Klik alle bijvoeglijke naamwoorden aan.',
    def: 'Een bijvoeglijk naamwoord zegt iets over hoe iemand of iets is: <i>een <b>grote</b> hond</i>, <i>de <b>rode</b> bel</i>.',
    stappen: [
      'Zoek de zelfstandige naamwoorden.',
      'Kijk welk woord iets zegt over hoe dat ding of die persoon is. Vaak staat het tussen het lidwoord en het zelfstandig naamwoord.',
      'Controleer: kun je vragen <i>hoe is de …?</i> Dan is het een bijvoeglijk naamwoord.'
    ],
    letop: [
      'Een bijvoeglijk naamwoord kan ook na <i>is</i> of <i>zijn</i> staan: <i>De soep is <b>heet</b></i>.',
      'Zegt het woord iets over het werkwoord, dan is het een bijwoord: <i>Hij fietst <b>snel</b></i>.',
      'Woorden als <i>heel</i>, <i>erg</i> en <i>zeer</i> zijn bijwoorden: <i>een <b>heel</b> grote hond</i>.',
      'In de oefeningen staan de bijvoeglijke naamwoorden altijd vóór een zelfstandig naamwoord.'
    ],
    hint: ['Zoek eerst de zelfstandige naamwoorden.', 'Welk woord zegt hoe dat ding of die persoon is?'] },
  { id: 'vn', naam: 'Voornaamwoord', groep: 'Woordsoorten', kort: 'vn', soort: 'woordsoort',
    vraag: 'Klik alle voornaamwoorden aan.',
    def: 'Een voornaamwoord staat in de plaats van een zelfstandig naamwoord, of wijst iets aan. Er zijn verschillende soorten.',
    stappen: [
      '<b>Persoonlijk</b>: ik, jij, je, hij, zij, ze, het, wij, we, jullie, u, me, mij, hem, haar, ons, hen, hun.',
      '<b>Bezittelijk</b>: mijn, jouw, je, zijn, haar, ons, onze, jullie, hun, uw.',
      '<b>Aanwijzend</b>: deze, die, dit, dat. <b>Vragend</b>: wie, wat, welke.',
      '<b>Wederkerend</b>: zich, me, je, ons. <b>Wederkerig</b>: elkaar. <b>Onbepaald</b>: iemand, niemand, iets, niets, alles, iedereen, elk, ieder, alle, sommige, men.'
    ],
    letop: [
      'Hetzelfde woord kan verschillend zijn. In <i><b>haar</b> fiets</i> is haar bezittelijk; in <i>Ik zie <b>haar</b></i> is het persoonlijk.',
      '<i>De</i>, <i>het</i> en <i>een</i> voor een zelfstandig naamwoord zijn lidwoorden, geen voornaamwoorden.'
    ],
    hint: ['Zoek woorden die naar iemand of iets verwijzen zonder het te noemen: ik, hem, mijn, dit, wie, iemand.', 'Kijk ook naar woorden voor een zelfstandig naamwoord die geen lidwoord zijn: mijn, deze, elke.'] },
  { id: 'ww', naam: 'Werkwoord', groep: 'Woordsoorten', kort: 'ww', soort: 'woordsoort',
    vraag: 'Klik alle werkwoorden aan.',
    def: 'Een werkwoord zegt wat iemand doet of wat er gebeurt: <i>lopen</i>, <i>denken</i>, <i>regenen</i>. Een werkwoord kun je <b>vervoegen</b>: je kunt er verschillende vormen van maken. <i>Bouwen</i>: bouw, bouwt, bouwde, gebouwd.',
    stappen: [
      'Zoek eerst de persoonsvorm: zet de zin in een andere tijd. Het werkwoord dat verandert, is een werkwoord.',
      'Zoek daarna de andere werkwoorden. Ze staan vaak achteraan: een hele werkwoord (<i>gaan zwemmen</i>) of een voltooid deelwoord (<i>heeft gebakken</i>).',
      'Twijfel je? Probeer het woord te vervoegen: ik …, hij …, gisteren … . Lukt dat? Dan is het een werkwoord.'
    ],
    letop: [
      'Ook <i>hebben</i>, <i>zijn</i>, <i>worden</i>, <i>zullen</i>, <i>kunnen</i>, <i>willen</i> en <i>moeten</i> zijn werkwoorden.',
      'Staat er <i>het</i> of <i>dat</i> voor, dan is het geen werkwoord meer maar een zelfstandig naamwoord: <i>het zwemmen</i>.',
      '<i>Zijn</i> en <i>haar</i> kunnen ook voornaamwoorden zijn: <i>zijn fiets</i>, <i>haar tas</i>.',
      '<i>Te</i> voor een werkwoord is zelf geen werkwoord.'
    ],
    hint: ['Zet de zin in een andere tijd. Welke woorden veranderen? Kijk ook achteraan in de zin.', 'Welke woorden kun je vervoegen: ik …, hij …, gisteren …?'] },
  { id: 'vz', naam: 'Voorzetsel', groep: 'Woordsoorten', kort: 'vz', soort: 'woordsoort',
    vraag: 'Klik alle voorzetsels aan.',
    def: 'Een voorzetsel staat vóór een woordgroep en geeft vaak een <b>plaats</b>, <b>richting</b> of <b>tijd</b> aan: <i><b>in</b> de tas</i>, <i><b>naar</b> school</i>, <i><b>na</b> de les</i>. Andere voorzetsels: met, van, voor, op, onder, door, over, zonder, bij, tot.',
    stappen: [
      'Zoek woordgroepen met een zelfstandig naamwoord of voornaamwoord: <i>de tafel</i>, <i>school</i>, <i>mij</i>.',
      'Kijk welk woord ervoor staat en iets zegt over plaats, richting, tijd of hoe: <i>op</i> de tafel, <i>naar</i> school, <i>met</i> mij.',
      'Controleer met de doosproef: kun je het woord gebruiken in <i>De kat zit … de doos</i>? Veel voorzetsels passen daar (in, op, onder, naast, achter).'
    ],
    letop: [
      'Niet elk voorzetsel past in de doosproef: <i>van</i>, <i>met</i>, <i>over</i> en <i>tijdens</i> zijn ook voorzetsels.',
      'In <i>Hij belt zijn moeder op</i> hoort <i>op</i> bij het werkwoord opbellen. Dan is het geen voorzetsel. Zulke zinnen staan niet in de oefeningen.',
      'Een voorzetsel staat bijna altijd vóór een woordgroep. In de oefeningen staat er altijd een woordgroep achter.'
    ],
    hint: ['Zoek een woord vóór een woordgroep: in, op, naar, met, van, voor, na …', 'Zegt het woord iets over waar, waarheen, wanneer of met wie?'] },
  { id: 'tw', naam: 'Telwoord', groep: 'Woordsoorten', kort: 'tw', soort: 'woordsoort',
    vraag: 'Klik alle telwoorden aan.',
    def: 'Een telwoord zegt <b>hoeveel</b> het is of <b>de hoeveelste</b>. Een <b>hoofdtelwoord</b> noemt een aantal: <i>twee</i>, <i>tien</i>, <i>veel</i>, <i>weinig</i>. Een <b>rangtelwoord</b> noemt een plaats in een rij: <i>eerste</i>, <i>tweede</i>, <i>tiende</i>. <b>Bepaald</b>: je weet precies hoeveel (<i>drie</i>, <i>derde</i>). <b>Onbepaald</b>: je weet het niet precies (<i>veel</i>, <i>enkele</i>, <i>de meeste</i>).',
    stappen: [
      'Zoek woorden die een aantal noemen: een getal (<i>twee</i>, <i>vijftig</i>) of een woord als <i>veel</i>, <i>weinig</i>, <i>enkele</i>, <i>de meeste</i>.',
      'Zoek woorden die een plaats in een rij noemen: <i>eerste</i>, <i>tweede</i>, <i>derde</i>.',
      'Controleer: kun je vragen <i>hoeveel?</i> of <i>de hoeveelste?</i> Dan is het een telwoord.'
    ],
    letop: [
      '<i>Een</i> is meestal een lidwoord: <i>een fiets</i>. Als getal schrijf je <i>één</i>: <i>Ik heb één fiets.</i> Zinnen met de twijfelvorm <i>een</i> staan niet in de oefeningen.',
      '<i>Veel</i> en <i>weinig</i> zijn telwoorden als er een zelfstandig naamwoord achter staat: <i>veel mensen</i>. In <i>Hij leest veel</i> is <i>veel</i> een bijwoord.',
      '<i>Laatste</i> en <i>volgende</i> zijn geen telwoorden, maar bijvoeglijke naamwoorden.'
    ],
    hint: ['Zoek een getal of een woord als veel, weinig, enkele of eerste.', 'Kun je vragen: hoeveel? of de hoeveelste?'] },
  { id: 'vg', naam: 'Voegwoord', groep: 'Woordsoorten', kort: 'vg', soort: 'woordsoort',
    vraag: 'Klik alle voegwoorden aan.',
    def: 'Een voegwoord <b>verbindt</b> woorden, woordgroepen of zinnen: <i>Tom <b>en</b> Sara</i>, <i>thee <b>of</b> koffie</i>, <i>klein <b>maar</b> sterk</i>, <i>groter <b>dan</b> ik</i>. <b>Nevenschikkende</b> voegwoorden (en, of, maar, want) verbinden gelijke delen. <b>Onderschikkende</b> voegwoorden (omdat, als, dat, terwijl, toen) beginnen een bijzin.',
    stappen: [
      'Zoek woorden die twee delen aan elkaar koppelen: <i>en</i>, <i>of</i>, <i>maar</i>, <i>noch</i>.',
      'Kijk ook naar <i>dan</i> bij een vergelijking: <i>groter <b>dan</b> ik</i>.',
      'Controleer: wat staat er links en rechts van het woord? Zijn dat twee delen die bij elkaar horen? Dan is het een voegwoord.'
    ],
    letop: [
      'Een voegwoord kan ook vooraan staan: <i><b>Maar</b> ik wil niet.</i>',
      'In <i>Kom <b>maar</b> binnen</i> is <i>maar</i> een bijwoord: het verbindt niets.',
      'In de oefenzinnen staan geen bijzinnen. De onderschikkende voegwoorden (omdat, als, dat) oefen je bij de samengestelde zin.'
    ],
    hint: ['Zoek een woord dat twee delen verbindt: en, of, maar, noch, dan.', 'Wat staat er links en rechts van het woord?'] },
  { id: 'pv', naam: 'Persoonsvorm', groep: 'Zinsdelen', kort: 'pv', soort: 'zinsdeel',
    vraag: 'Klik de persoonsvorm aan.',
    def: 'De persoonsvorm is het werkwoord dat verandert als je de tijd of het onderwerp verandert. Elke zin heeft één persoonsvorm.',
    stappen: [
      '<b>Tijdproef:</b> zet de zin in een andere tijd (nu ↔ vroeger). Het werkwoord dat verandert, is de persoonsvorm.',
      '<b>Getalproef:</b> maak het onderwerp enkelvoud of meervoud. Het werkwoord dat meeverandert, is de persoonsvorm.',
      '<b>Vraagproef:</b> maak er een ja/nee-vraag van. De persoonsvorm komt vooraan.'
    ],
    letop: [
      'In een gewone zin staat de persoonsvorm op de tweede plaats. In een vraag staat hij vaak vooraan.',
      'Staan er meer werkwoorden in de zin? Er is er maar één de persoonsvorm.'
    ],
    hint: ['Zet de zin in een andere tijd. Welk werkwoord verandert?', 'In een gewone zin staat de persoonsvorm op de tweede plaats. In een vraag vaak vooraan.'] },
  { id: 'wg', naam: 'Werkwoordelijk gezegde', groep: 'Zinsdelen', kort: 'wg', soort: 'zinsdeel',
    vraag: 'Klik het hele werkwoordelijk gezegde aan.',
    def: 'Het werkwoordelijk gezegde zegt wat het onderwerp doet. Het bestaat uit alle werkwoorden in de zin, samen met de persoonsvorm.',
    stappen: [
      'Zoek de persoonsvorm.',
      'Zoek de andere werkwoorden in de zin.',
      'Kijk of er nog iets bij hoort: een los deel van het werkwoord (<i>belt … <b>op</b></i>), <b>te</b> voor een werkwoord, of <b>zich</b>, <b>me</b>, <b>ons</b> bij een werkwoord als <i>zich haasten</i>.'
    ],
    letop: [
      'Bij een zin met <i>is</i> of <i>wordt</i> en een eigenschap (<i>Zij is moe</i>) heb je een naamwoordelijk gezegde. Die zinnen oefen je hier niet.',
      'Een vaste uitdrukking hoort helemaal bij het gezegde: <i>de benen nemen</i>. Die zinnen oefen je hier niet.'
    ],
    hint: ['Zoek eerst de persoonsvorm. Zoek daarna de andere werkwoorden.', 'Hoort er nog een los deel bij, zoals op, uit, af of mee? Of te, of zich?'] },
  { id: 'og', naam: 'Onderwerp', groep: 'Zinsdelen', kort: 'ond', soort: 'zinsdeel',
    vraag: 'Klik het hele onderwerp aan.',
    def: 'Het onderwerp is wie of wat iets doet in de zin. Het onderwerp en de persoonsvorm horen bij elkaar.',
    stappen: [
      'Zoek het werkwoordelijk gezegde.',
      'Vraag: <b>wie of wat</b> + gezegde? Het antwoord is het onderwerp.',
      'Controleer met de getalproef: maak het onderwerp meervoud of enkelvoud. De persoonsvorm verandert mee.'
    ],
    letop: [
      'Het onderwerp staat vlak voor of vlak na de persoonsvorm.',
      'Het onderwerp kan uit één woord bestaan (<i>ik</i>) of uit een groep woorden (<i>mijn oudste broer</i>). Klik de hele groep aan.'
    ],
    hint: ['Vraag: wie of wat + gezegde?', 'Het onderwerp staat vlak voor of vlak na de persoonsvorm.'] },
  { id: 'lv', naam: 'Lijdend voorwerp', groep: 'Zinsdelen', kort: 'lv', soort: 'zinsdeel',
    vraag: 'Klik het lijdend voorwerp aan.', geen: 'Staat het er niet? Klik op <b>Er is geen lijdend voorwerp</b>.',
    def: 'Het lijdend voorwerp is wie of wat de handeling ondergaat. Bij <i>iemand iets geven</i> is <i>iets</i> het lijdend voorwerp.',
    stappen: [
      'Zoek het werkwoordelijk gezegde en het onderwerp.',
      'Vraag: <b>wie of wat</b> + gezegde + onderwerp? Het antwoord is het lijdend voorwerp.',
      'Komt er geen antwoord? Dan is er geen lijdend voorwerp.'
    ],
    letop: [
      'Een tijd (<i>de hele dag</i>) of een plaats (<i>in de keuken</i>) is geen lijdend voorwerp.',
      'Niet elke zin heeft een lijdend voorwerp: <i>De hond slaapt.</i>'
    ],
    hint: ['Vraag: wie of wat + gezegde + onderwerp?', 'Kun je zeggen: iemand iets …? Dat iets is het lijdend voorwerp.'] },
  { id: 'mv', naam: 'Meewerkend voorwerp', groep: 'Zinsdelen', kort: 'mv', soort: 'zinsdeel',
    vraag: 'Klik het meewerkend voorwerp aan.', geen: 'Staat het er niet? Klik op <b>Er is geen meewerkend voorwerp</b>.',
    def: 'Het meewerkend voorwerp is wie iets krijgt of ontvangt. Je kunt er <b>aan</b> of <b>voor</b> voor denken: <i>Ik geef (aan) mijn moeder bloemen.</i>',
    stappen: [
      'Zoek eerst het gezegde, het onderwerp en het lijdend voorwerp.',
      'Kijk of er nog iemand is die iets krijgt.',
      'Kun je er <b>aan</b> of <b>voor</b> voor zetten? Dan is het het meewerkend voorwerp.'
    ],
    letop: [
      'Een zin met een meewerkend voorwerp heeft bijna altijd ook een lijdend voorwerp.',
      'Staat <i>aan</i> er al echt: <i>Ik geef bloemen aan mijn moeder</i>? Dan hoort <i>aan</i> bij het meewerkend voorwerp. Die zinnen oefen je hier niet.'
    ],
    hint: ['Wie krijgt iets? Kun je aan of voor ervoor zetten?', 'Zoek eerst het lijdend voorwerp: wat wordt er gegeven, verteld of gestuurd?'] }
];
export const PER_ID = Object.fromEntries(ONDERWERPEN.map(o => [o.id, o]));

// Eigen voorbeeldzinnen voor Uitleg. p = woordsoorten per woord, y = soorten voornaamwoord (index + letter).
const v = (zin, p, rest = {}) => ({ zin, p, ...rest });
export const VOORBEELDEN = {
  pv: [
    v('Mijn zus fietst elke dag naar school.', 'vzwvzpz.', { y: '0b3o', v: 2, w: [2], o: [0, 1], tijd: 'Mijn zus fietste elke dag naar school.' }),
    v('Vandaag gaan wij naar de film.', 'dwvplz.', { y: '2p', v: 1, w: [1], o: [2], tijd: 'Vandaag gingen wij naar de film.' }),
    v('Heeft de bakker het brood al gebakken?', 'wlzlzdw.', { v: 0, w: [0, 6], o: [1, 2], l: [3, 4], tijd: 'Had de bakker het brood al gebakken?' })
  ],
  wg: [
    v('De kat heeft de hele nacht geslapen.', 'lzwlbzw.', { v: 2, w: [2, 6], o: [0, 1] }),
    v('Jasper belt zijn oma vanavond op.', 'zwvzdd.', { y: '2b', v: 1, w: [1, 5], o: [0], l: [2, 3] }),
    v('Ik zit te wachten.', 'vwdw.', { y: '0p', v: 1, w: [1, 2, 3], o: [0] })
  ],
  og: [
    v('De leerlingen maken een toets.', 'lzwlz.', { v: 2, w: [2], o: [0, 1], l: [3, 4], getal: 'De leerling maakt een toets.' }),
    v('Gisteren heeft mijn broer een taart gebakken.', 'dwvzlzw.', { y: '2b', v: 1, w: [1, 6], o: [2, 3], l: [4, 5], getal: 'Gisteren hebben mijn broers een taart gebakken.' }),
    v('Lopen jullie mee naar huis?', 'wvdpz.', { y: '1p', v: 0, w: [0, 2], o: [1], getal: 'Loop jij mee naar huis?' })
  ],
  lv: [
    v('Sanne eet een appel.', 'zwlz.', { v: 1, w: [1], o: [0], l: [2, 3] }),
    v('Wij hebben de film al gezien.', 'vwlzdw.', { y: '0p', v: 1, w: [1, 5], o: [0], l: [2, 3] }),
    v('De hond slaapt in zijn mand.', 'lzwpvz.', { y: '4b', v: 2, w: [2], o: [0, 1], l: [] })
  ],
  mv: [
    v('Ik geef mijn moeder een bos bloemen.', 'vwvzlzz.', { y: '0p2b', v: 1, w: [1], o: [0], l: [4, 5, 6], m: [2, 3] }),
    v('De juf heeft ons een verhaal verteld.', 'lzwvlzw.', { y: '3p', v: 2, w: [2, 6], o: [0, 1], l: [4, 5], m: [3] }),
    v('Tim stuurt een berichtje.', 'zwlz.', { v: 1, w: [1], o: [0], l: [2, 3], m: [] })
  ],
  zn: [
    v('De boer melkt elke ochtend zijn koeien.', 'lzwvzvz.', { y: '3o5b' }),
    v('Emma koopt een fiets in de winkel.', 'ewlzplz.'),
    v('Het zwemmen kost veel energie.', 'lzwtz.')
  ],
  lw: [
    v('De jongen leest een boek.', 'lzwlz.'),
    v('Het oude huis staat aan de rand van het dorp.', 'lbzwplzplz.'),
    v('Het regent al een uur.', 'vwdlz.', { y: '0p' })
  ],
  bn: [
    v('Een grote hond blaft.', 'lbzw.'),
    v('Mijn nieuwe fiets heeft een rode bel.', 'vbzwlbz.', { y: '0b' }),
    v('De soep is heet.', 'lzwb.')
  ],
  ww: [
    v('Mijn broer heeft een taart gebakken.', 'vzwlzw.', { y: '0b', v: 2 }),
    v('Wij willen morgen gaan zwemmen.', 'vwdww.', { y: '0p', v: 1 }),
    v('Het zwemmen kost veel tijd.', 'lzwtz.', { v: 2 })
  ],
  vz: [
    v('De kat springt op de tafel.', 'lzwplz.'),
    v('Na school fiets ik met Sara naar huis.', 'pzwvpepz.', { y: '3p' }),
    v('Jasper belt zijn oma vanavond op.', 'zwvzdd.', { y: '2b' })
  ],
  tw: [
    v('Ik heb twee broers en één zus.', 'vwtzctz.', { y: '0p' }),
    v('Veel mensen kwamen naar de eerste wedstrijd.', 'tzwpltz.'),
    v('De meeste kinderen fietsen naar school.', 'ltzwpz.')
  ],
  vg: [
    v('Tom en Sara drinken thee of koffie.', 'ecewzcz.'),
    v('Mijn broer is groter dan ik.', 'vzwbcv.', { y: '0b5p' }),
    v('Maar ik wil niet.', 'cvwd.', { y: '1p' })
  ],
  vn: [
    v('Hij geeft haar zijn telefoon.', 'vwvvz.', { y: '0p2p3b' }),
    v('Wie heeft dit gemaakt?', 'vwvw.', { y: '0v2a' }),
    v('Iedereen vergist zich weleens.', 'vwvd.', { y: '0o2r' })
  ]
};

// ---------- zinnen omzetten naar één vorm ----------
export function tokens(tekst) {
  // "Ik zie je." -> ["Ik","zie","je","."]
  return tekst.replace(/([.?!])$/, ' $1').split(' ');
}
export function maakZin(r) {
  const t = Array.isArray(r.t) ? r.t : (r.t ? r.t.split('|') : tokens(r.zin));
  const y = {};
  for (const [, i, c] of (r.y || '').matchAll(/(\d+)([a-z])/g)) y[+i] = c;
  return { t, p: [...r.p], y, v: r.v, w: r.w || [], o: r.o || [], l: r.l, m: r.m, k: r.k ? new Set(r.k.split(' ')) : null,
    n: !!r.n, b: r.b || '', tijd: r.tijd, getal: r.getal, id: r.t ? (typeof r.t === 'string' ? r.t : r.t.join('|')) : r.zin };
}
export function antwoord(s, doel) {
  switch (doel) {
    case 'pv': return [s.v];
    case 'wg': return s.w;
    case 'og': return s.o;
    case 'lv': return s.l || [];
    case 'mv': return s.m || [];
    default: { const c = { zn: 'ze', lw: 'l', bn: 'b', vn: 'v', ww: 'w', vz: 'p', tw: 't', vg: 'c' }[doel]; return s.p.map((x, i) => c.includes(x) ? i : -1).filter(i => i >= 0); }
  }
}
export const woorden = (s, ids) => [...ids].sort((a, b) => a - b).map(i => s.t[i]).join(' ');
const klein = (s, ids) => ids.map(i => (i === 0 && s.p[i] !== 'z' && s.p[i] !== 'e') ? s.t[i].toLowerCase() : s.t[i]);

// Vraagzinnen voor onderwerp, lijdend voorwerp en meewerkend voorwerp, gemaakt uit de zin zelf.
const PERSOON12 = new Set(['ik', 'jij', 'je', 'wij', 'we', 'jullie', 'u', 'gij']);
export function vraagOnderwerp(s) {
  const gez = klein(s, [...s.w].sort((a, b) => a - b)).join(' ');
  // Bij ik/jij/wij past "wie of wat + gezegde" niet goed ("wie geef?"). Vraag dan wie het doet.
  if (s.o.length === 1 && PERSOON12.has(s.t[s.o[0]].toLowerCase())) return `Wie doet dit: ‘${gez}’?`;
  return `Wie of wat ${gez}?`;
}
export const kleinWoorden = (s, ids) => klein(s, [...ids].sort((a, b) => a - b)).join(' ');
function gezegdeMet(s, midden) {
  const pv = klein(s, [s.v]).join(' '), rest = [...s.w].filter(i => i !== s.v).sort((a, b) => a - b);
  return [pv, ...midden, ...klein(s, rest)].filter(Boolean).join(' ');
}
export function vraagLv(s) { return `Wie of wat ${gezegdeMet(s, [klein(s, s.o).join(' ')])}?`; }
export function vraagMv(s) { return `Aan of voor wie ${gezegdeMet(s, [klein(s, s.o).join(' '), klein(s, s.l || []).join(' ')])}?`; }

// Volgorde van de stappen per onderwerp (met de meeste hulp).
export const ROUTE = { pv: ['pv'], wg: ['pv', 'wg'], og: ['wg', 'og'], lv: ['wg', 'og', 'lv'], mv: ['wg', 'og', 'lv', 'mv'],
  zn: ['zn'], lw: ['zn', 'lw'], bn: ['zn', 'bn'], vn: ['vn'], ww: ['ww'], vz: ['vz'], tw: ['tw'], vg: ['vg'] };

// Soort telwoord: hoofd- of rangtelwoord, bepaald of onbepaald.
// Ook samengestelde rangtelwoorden: zestiende, achttiende, eenentwintigste, veertigste, honderdeerste …
const RANG = /^[a-zë]*(eerste|tweede|derde|vierde|vijfde|zesde|zevende|achtste|negende|tiende|elfde|twaalfde|tigste|honderdste|duizendste|miljoenste)$/i;
const ONBEPAALD = /^(veel|vele|weinig|weinige|enkele|meeste|zoveel|hoeveel|talloze|verscheidene|sommige)$/i;
export const twSoort = w => RANG.test(w) ? 'bepaald rangtelwoord' : ONBEPAALD.test(w) ? 'onbepaald hoofdtelwoord' : 'bepaald hoofdtelwoord';

// Subtype van een zelfstandig naamwoord: e = eigennaam, z = soortnaam.
export const SUBTYPE = { e: 'eigennaam', z: 'soortnaam' };
export const subtype = (s, i) => SUBTYPE[s.p[i]] || '';
// "Emma: eigennaam (zelfstandig naamwoord) · fiets: soortnaam"
export function subtypeLijst(s, ids) {
  return ids.map(i => `<b>${s.t[i]}</b>: ${s.p[i] === 'e' ? 'eigennaam (zelfstandig naamwoord)' : 'soortnaam'}`).join(' · ');
}

// Uitleg bij een antwoord, voor deze ene zin.
export function waarom(s, doel) {
  const a = antwoord(s, doel), lijst = woorden(s, a);
  switch (doel) {
    case 'pv': return `<b>${lijst}</b> is de persoonsvorm. Zet je de zin in een andere tijd, dan verandert dit werkwoord.`;
    case 'wg': return `Het werkwoordelijk gezegde is <b>${lijst}</b>: alle werkwoorden van de zin samen${a.some(i => s.p[i] !== 'w') ? ', met het deel dat erbij hoort' : ''}.`;
    case 'og': return `Vraag: <i>${vraagOnderwerp(s)}</i> Antwoord: <b>${kleinWoorden(s, a)}</b>. Dat is het onderwerp.`;
    case 'lv': return a.length ? `Vraag: <i>${vraagLv(s)}</i> Antwoord: <b>${kleinWoorden(s, a)}</b>. Dat is het lijdend voorwerp.`
      : `Vraag: <i>${vraagLv(s)}</i> Daar komt in deze zin geen antwoord op. Er is <b>geen lijdend voorwerp</b>.`;
    case 'mv': return a.length ? `Je kunt er <i>aan</i> of <i>voor</i> voor zetten: <i>aan ${lijst}</i>. <b>${lijst}</b> krijgt iets: dat is het meewerkend voorwerp.`
      : `Niemand in deze zin krijgt iets. Er is <b>geen meewerkend voorwerp</b>.`;
    case 'zn': return `Zelfstandige naamwoorden: <b>${a.map(i => s.t[i]).join(', ')}</b>. ${subtypeLijst(s, a)}.`;
    case 'lw': return a.length ? `Lidwoorden: <b>${a.map(i => s.t[i]).join(', ')}</b>.` : 'Er staat geen lidwoord in deze zin.';
    case 'bn': return `Bijvoeglijke naamwoorden: <b>${a.map(i => s.t[i]).join(', ')}</b>. Ze zeggen hoe iets of iemand is.`;
    case 'ww': return `Werkwoorden: <b>${a.map(i => s.t[i]).join(', ')}</b>. Je kunt ze vervoegen: in een andere tijd of bij een ander onderwerp zetten.`;
    case 'vz': return !a.length ? 'In deze zin staat geen voorzetsel.' : `Voorzetsels: <b>${a.map(i => s.t[i]).join(', ')}</b>. Ze staan vóór een woordgroep en zeggen vaak iets over plaats, richting of tijd.`;
    case 'tw': return `Telwoorden: ${a.map(i => `<b>${s.t[i]}</b> (${twSoort(s.t[i])})`).join(', ')}.`;
    case 'vg': return `Voegwoorden: <b>${a.map(i => s.t[i]).join(', ')}</b>. Ze verbinden twee woorden, woordgroepen of delen van de zin.`;
    case 'vn': return `Voornaamwoorden: ${a.map(i => `<b>${s.t[i]}</b>${s.y[i] ? ` (${VNSOORT[s.y[i]]})` : ''}`).join(', ')}.`;
  }
  return '';
}

// Stap voor stap: wat het beeld per stap laat zien. markeer = { rol: [indexen] }.
export function stappen(s, doel) {
  const ww = s.p.map((x, i) => x === 'w' ? i : -1).filter(i => i >= 0);
  const st = [];
  const pvStap = () => st.push({ titel: 'Zoek de persoonsvorm', tekst: s.tijd
      ? `Zet de zin in een andere tijd: <i>${s.tijd}</i> Het werkwoord dat verandert, is de persoonsvorm: <b>${s.t[s.v]}</b>.`
      : `Zet de zin in een andere tijd. Het werkwoord dat verandert, is de persoonsvorm: <b>${s.t[s.v]}</b>.`, markeer: { pv: [s.v] } });
  const wgStap = () => st.push({ titel: 'Zoek het werkwoordelijk gezegde', tekst: `Zoek alle werkwoorden en wat erbij hoort. Samen met de persoonsvorm vormen ze het gezegde: <b>${woorden(s, s.w)}</b>.`, markeer: { pv: [s.v], wg: s.w } });
  const ondStap = () => st.push({ titel: 'Zoek het onderwerp', tekst: `Vraag: <i>${vraagOnderwerp(s)}</i> Het antwoord is <b>${kleinWoorden(s, s.o)}</b>.${s.getal ? ` Controle met de getalproef: <i>${s.getal}</i> De persoonsvorm verandert mee.` : ''}`, markeer: { wg: s.w, og: s.o } });
  const lvStap = () => st.push({ titel: 'Zoek het lijdend voorwerp', tekst: (s.l || []).length
      ? `Vraag: <i>${vraagLv(s)}</i> Het antwoord is <b>${kleinWoorden(s, s.l)}</b>. Dat is het lijdend voorwerp.`
      : `Vraag: <i>${vraagLv(s)}</i> Daar komt geen antwoord op. Deze zin heeft geen lijdend voorwerp.`, markeer: { wg: s.w, og: s.o, lv: s.l || [] } });
  switch (doel) {
    case 'pv':
      st.push({ titel: 'Zoek de werkwoorden', tekst: `In deze zin ${ww.length === 1 ? 'staat één werkwoord' : `staan ${ww.length} werkwoorden`}: <b>${ww.map(i => s.t[i]).join(', ')}</b>.`, markeer: { ww } });
      pvStap();
      st.push({ titel: 'Controleer', tekst: s.v === 0 ? (s.t[s.t.length - 1] === '?' ? 'Dit is een vraag. De persoonsvorm staat vooraan.' : 'Dit is een opdracht. De persoonsvorm staat vooraan.') : 'De persoonsvorm staat direct na het eerste zinsdeel: op de tweede plaats, zoals in een gewone zin.', markeer: { pv: [s.v] } });
      break;
    case 'wg': pvStap(); wgStap(); break;
    case 'og': pvStap(); wgStap(); ondStap(); break;
    case 'lv': wgStap(); ondStap(); lvStap(); break;
    case 'mv': wgStap(); ondStap(); lvStap();
      st.push({ titel: 'Zoek het meewerkend voorwerp', tekst: (s.m || []).length
        ? `Wie krijgt iets? Vraag: <i>${vraagMv(s)}</i> Het antwoord is <b>${woorden(s, s.m)}</b>. Daar kun je aan of voor voor zetten.`
        : 'Krijgt er iemand iets? Nee. Deze zin heeft geen meewerkend voorwerp.', markeer: { wg: s.w, og: s.o, lv: s.l || [], mv: s.m || [] } });
      break;
    case 'zn': {
      const z = antwoord(s, 'zn');
      const soort = z.filter(i => s.p[i] === 'z'), eigen = z.filter(i => s.p[i] === 'e');
      if (soort.length) st.push({ titel: 'Zoek de soortnamen', tekst: `Zet er de, het of een voor: dat kan bij <b>${soort.map(i => s.t[i]).join(', ')}</b>. Dat zijn soortnamen.`, markeer: { zn: soort } });
      if (eigen.length) st.push({ titel: 'Zoek de eigennamen', tekst: `<b>${eigen.map(i => s.t[i]).join(', ')}</b> ${eigen.length === 1 ? 'is de naam' : 'zijn de namen'} van één bepaalde persoon, plaats of land: ${eigen.length === 1 ? 'een eigennaam' : 'eigennamen'}. ${eigen.length === 1 ? 'Die is' : 'Die zijn'} ook ${eigen.length === 1 ? 'een zelfstandig naamwoord' : 'zelfstandige naamwoorden'}.`, markeer: { zn: z }, soorten: true });
      st.push({ titel: 'Controleer', tekst: `Alle zelfstandige naamwoorden: ${subtypeLijst(s, z)}. Twijfel je bij een soortnaam? Zet er <i>die</i> of <i>dat</i> voor, of maak er een meervoud of verkleinwoord van.`, markeer: { zn: z }, soorten: true });
      break; }
    case 'lw': {
      st.push({ titel: 'Zoek de zelfstandige naamwoorden', tekst: `De zelfstandige naamwoorden zijn: <b>${antwoord(s, 'zn').map(i => s.t[i]).join(', ')}</b>.`, markeer: { zn: antwoord(s, 'zn') } });
      const l = antwoord(s, 'lw');
      st.push({ titel: 'Zoek de lidwoorden', tekst: l.length ? `Kijk wat ervoor staat: <b>${l.map(i => s.t[i]).join(', ')}</b>. Dat zijn de lidwoorden.${s.p.some((x, i) => x === 'v' && /^het$/i.test(s.t[i])) ? ' Let op: het woord <i>het</i> dat niet bij een zelfstandig naamwoord hoort, is hier een voornaamwoord.' : ''}` : 'Er staat geen de, het of een voor de zelfstandige naamwoorden.', markeer: { zn: antwoord(s, 'zn'), lw: l } });
      break; }
    case 'bn': {
      st.push({ titel: 'Zoek de zelfstandige naamwoorden', tekst: `De zelfstandige naamwoorden zijn: <b>${antwoord(s, 'zn').map(i => s.t[i]).join(', ')}</b>.`, markeer: { zn: antwoord(s, 'zn') } });
      const b = antwoord(s, 'bn');
      st.push({ titel: 'Welk woord zegt hoe het is?', tekst: `<b>${b.map(i => s.t[i]).join(', ')}</b> ${b.length === 1 ? 'zegt' : 'zeggen'} hoe iets of iemand is. ${b.length === 1 ? 'Dat is een bijvoeglijk naamwoord' : 'Dat zijn bijvoeglijke naamwoorden'}.`, markeer: { zn: antwoord(s, 'zn'), bn: b } });
      break; }
    case 'ww': {
      const a = antwoord(s, 'ww');
      if (Number.isInteger(s.v) && a.includes(s.v)) st.push({ titel: 'Zoek de persoonsvorm', tekst: `Zet de zin in een andere tijd. Het werkwoord dat verandert, is de persoonsvorm: <b>${s.t[s.v]}</b>. Dat is altijd een werkwoord.`, markeer: { ww: [s.v] } });
      const rest = a.filter(i => i !== s.v);
      st.push({ titel: rest.length ? 'Zoek de andere werkwoorden' : 'Zijn er meer werkwoorden?', tekst: rest.length ? `Kijk ook achteraan in de zin. <b>${rest.map(i => s.t[i]).join(', ')}</b> ${rest.length === 1 ? 'is ook een werkwoord' : 'zijn ook werkwoorden'}: je kunt ${rest.length === 1 ? 'het' : 'ze'} vervoegen.` : 'In deze zin staat geen ander werkwoord.', markeer: { ww: a } });
      const znWw = s.t.map((w, i) => i > 0 && s.p[i] === 'z' && /en$/.test(w) && /^(het|dat|dit)$/i.test(s.t[i - 1]) ? i : -1).filter(i => i >= 0);
      if (znWw.length) st.push({ titel: 'Let op', tekst: `<b>${znWw.map(i => s.t[i]).join(', ')}</b> staat na <i>${s.t[znWw[0] - 1].toLowerCase()}</i>. Hier is het geen werkwoord, maar een zelfstandig naamwoord.`, markeer: { ww: a, zn: znWw } });
      break; }
    case 'vz': {
      const a = antwoord(s, 'vz');
      if (!a.length) { st.push({ titel: 'Zoek de voorzetsels', tekst: 'In deze zin staat geen voorzetsel. Geen enkel woord staat vóór een woordgroep en zegt iets over plaats, richting of tijd. Een woord achteraan dat bij het werkwoord hoort (opbellen: belt … op) is geen voorzetsel.', markeer: {} }); break; }
      st.push({ titel: 'Zoek de voorzetsels', tekst: `Kijk welk woord vóór een woordgroep staat en iets zegt over plaats, richting, tijd of met wie: <b>${a.map(i => s.t[i]).join(', ')}</b>.`, markeer: { vz: a } });
      const groep = i => { const w = [s.t[i]]; for (let j = i + 1; j < s.t.length && j <= i + 4 && 'lbvtzed'.includes(s.p[j]); j++) { w.push(s.t[j]); if ('zev'.includes(s.p[j])) break; } return w.join(' '); };
      st.push({ titel: 'Controleer', tekst: `Achter elk voorzetsel staat een woordgroep: ${a.map(i => `<i>${groep(i)}</i>`).join(', ')}.`, markeer: { vz: a } });
      break; }
    case 'tw': {
      const a = antwoord(s, 'tw');
      st.push({ titel: 'Zoek de telwoorden', tekst: `Welke woorden zeggen hoeveel het is of de hoeveelste? <b>${a.map(i => s.t[i]).join(', ')}</b>.`, markeer: { tw: a } });
      st.push({ titel: 'Welke soort?', tekst: a.map(i => `<b>${s.t[i]}</b>: ${twSoort(s.t[i])}`).join(' · '), markeer: { tw: a } });
      break; }
    case 'vg': {
      const a = antwoord(s, 'vg');
      st.push({ titel: 'Zoek de voegwoorden', tekst: `Welke woorden koppelen twee delen aan elkaar? <b>${a.map(i => s.t[i]).join(', ')}</b>.`, markeer: { vg: a } });
      const rechts = i => { const w = []; for (let j = i + 1; j < s.t.length && s.p[j] !== '.'; j++) { w.push(s.t[j]); if (!'lbtv'.includes(s.p[j])) break; } return w.join(' '); };
      const kant = i => `<i>${s.t[i - 1]}</i> en <i>${rechts(i)}</i>`;
      st.push({ titel: 'Controleer', tekst: a.map(i => i > 0 ? `<b>${s.t[i]}</b> verbindt ${kant(i)}.` : `<b>${s.t[i]}</b> staat vooraan en verbindt deze zin met de zin ervoor.`).join(' '), markeer: { vg: a } });
      break; }
    case 'vn': {
      const a = antwoord(s, 'vn');
      st.push({ titel: 'Zoek de voornaamwoorden', tekst: `Deze woorden verwijzen naar iemand of iets zonder het te noemen: ${a.map(i => `<b>${s.t[i]}</b>`).join(', ')}.`, markeer: { vn: a } });
      st.push({ titel: 'Welke soort?', tekst: a.map(i => `<b>${s.t[i]}</b>: ${VNSOORT[s.y[i]] || 'voornaamwoord'}`).join(' · '), markeer: { vn: a }, soorten: true });
      break; }
  }
  return st;
}
