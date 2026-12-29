/* Hulpteksten bij Uitleg, per onderwerp: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Vier vaste plekken per onderwerp (PLEKKEN). Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../gedeeld/taalbeeld.js';

export const PLEKKEN = ['wat', 'stappen', 'niveau', 'herken'];
const vast = geen({ stappen: 'Dit is zelf al een voorbeeld in kleine stappen, met de zin ernaast.', niveau: 'Elk voorbeeld klapt open met de reden erbij; daaronder staat een controlevraag met uitleg.' });

export const HULP = {
  zn: { ...vast,
    wat: {
      snap: P('Loop in gedachten door je kamer en plak overal een briefje op: <i>stoel, raam, lamp</i>. Elk woord op zo’n briefje is een zelfstandig naamwoord. Je kunt er <b>de</b>, <b>het</b> of <b>een</b> voor zetten.', 'Er zijn ook dingen die je niet kunt aanraken: <i>de honger, het idee, een droom</i>. Daar past ook een lidwoord voor. Dus die horen erbij.')
        + anim('gl-zn-briefje', 'Op een stoel en een raam past een briefje met een lidwoord. Op een droom ook.', [
          ['Plak een briefje op elk ding.', { ...Z(45, 'stoel*2 raam*2', { x: 180 }), a: ['stoel', 110, 180, { z: 1.4 }], b: ['raam', 250, 180, { z: 1.4 }] }],
          ['Past de, het of een ervoor? Ja.', { ...Z(45, 'l1:de*3 stoel*2 l2:het*3 raam*2'), a: ['stoel', 110, 180, { z: 1.4 }], b: ['raam', 250, 180, { z: 1.4 }] }],
          ['Een droom kun je niet pakken. Toch past er een lidwoord voor.', { ...Z(45, 'l1:de*3 droom*2'), a: ['bed', 180, 182, { z: 1.5 }], m: ['maan', 290, 110] }]
        ])
    },
    herken: {
      snap: P('Alle honden samen heten <i>hond</i>. Dat woord past op de hele soort: een <b>soortnaam</b>. Maar jouw hond heet <i>Bello</i>. Dat is zijn eigen naam: een <b>eigennaam</b>.', 'Voor een eigennaam zet je meestal geen <i>de</i> of <i>het</i>. Toch is het een zelfstandig naamwoord. Vergeet namen van mensen, plaatsen en landen dus niet.')
        + anim('gl-zn-bello', 'Drie honden zijn allemaal hond. Eén van hen heet Bello.', [
          ['Drie keer een hond: een soortnaam.', { ...Z(45, 'hond*2'), a: ['hond', 90, 182], b: ['hond', 180, 182], c: ['hond', 270, 182] }],
          ['Maar één hond heet Bello: een eigennaam.', { ...Z(45, 'hond*2 Bello*3'), a: ['hond', 90, 182], b: ['hond', 180, 182], c: ['hond', 270, 182], k: ['kring', 180, 165, { b: 74, h: 62 }] }],
          ['Allebei zijn het zelfstandige naamwoorden.', { ...Z(45, 'hond*2 Bello*3'), a: ['hond', 90, 182], b: ['hond', 180, 182], c: ['hond', 270, 182], k: ['vink', 180, 105] }]
        ])
    },
    vervolg: [{ naar: 'lidwoord.html?tab=uitleg', tekst: 'Lidwoord', waarom: 'Het woord dat vaak voor een zelfstandig naamwoord staat.' }, { naar: 'bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Het woord dat iets over een zelfstandig naamwoord vertelt.' }]
  },
  lw: { ...vast,
    wat: { voorkennis: [{ naar: 'zelfstandig-naamwoord.html?tab=uitleg', tekst: 'Zelfstandig naamwoord', waarom: 'Bij dat woord hoort het lidwoord.' }],
      snap: P('Je staat bij een mand vol appels. <i>Pak <b>een</b> appel</i>: het maakt niet uit welke. Dat is <b>onbepaald</b>.', '<i>Pak <b>de</b> appel die bovenop ligt</i>: nu weet je precies welke. Dat is <b>bepaald</b>. <i>Het</i> werkt net zo als <i>de</i>, maar hoort bij andere woorden: <i>het ei</i>.')
        + anim('gl-lw-appel', 'Een appel kan elke appel zijn. De appel is er precies één.', [
          ['Een rij appels.', { ...Z(45, 'l:…*g appel*2'), a: ['appel', 90, 180, { z: 1.2 }], b: ['appel', 150, 180, { z: 1.2 }], c: ['appel', 210, 180, { z: 1.2 }], d: ['appel', 270, 180, { z: 1.2 }] }],
          ['Een appel: het maakt niet uit welke.', { ...Z(45, 'l:een*4 appel*2'), a: ['appel', 90, 180, { z: 1.2 }], b: ['appel', 150, 180, { z: 1.2 }], c: ['appel', 210, 180, { z: 1.2 }], d: ['appel', 270, 180, { z: 1.2 }], k: ['kader', 180, 160, { b: 250, h: 62, streep: 1 }] }],
          ['De appel: precies die ene.', { ...Z(45, 'l:de*3 appel*2'), a: ['appel', 90, 180, { z: 1.2 }], b: ['appel', 150, 180, { z: 1.2 }], c: ['appel', 210, 180, { z: 1.2 }], d: ['appel', 270, 180, { z: 1.2 }], k: ['kring', 210, 160, { b: 56, h: 60 }] }]
        ])
    },
    herken: {
      snap: P('Zie je <i>het</i>? Kijk dan wat erbij hoort. <i><b>Het</b> huis</i>: huis is een ding. Dus <i>het</i> is hier een lidwoord.', '<i><b>Het</b> sneeuwt</i>: sneeuwt is geen ding, maar iets wat gebeurt. Je kunt niet zeggen <i>twee sneeuwt</i>. Hier is <i>het</i> een voornaamwoord. Dat klik je niet aan.')
        + anim('gl-lw-het', 'Bij het huis is het een lidwoord, bij het sneeuwt niet.', [
          ['Het … Is dit een lidwoord? Kijk verder.', { ...Z(45, 'het*3 x:…*g'), v: ['vraag', 180, 160, { z: 1.4 }] }],
          ['Het huis. Een huis is een ding: lidwoord.', { ...Z(45, 'het*3 x:huis*2'), h: ['huis', 180, 182, { z: 1.7 }], k: ['vink', 270, 150] }],
          ['Het sneeuwt. Dat is geen ding: geen lidwoord.', { ...Z(45, 'het*5 x:sneeuwt'), s: ['wolk', 180, 130, { z: 1.4 }], w: ['sneeuw', 180, 184], k: ['kruis', 270, 150] }]
        ])
    },
    vervolg: [{ naar: '../spelling/de-het.html?tab=uitleg', tekst: 'De- en het-woorden', waarom: 'Daar leer je wanneer het de is en wanneer het.' }]
  },
  bn: { ...vast,
    wat: { voorkennis: [{ naar: 'zelfstandig-naamwoord.html?tab=uitleg', tekst: 'Zelfstandig naamwoord', waarom: 'Over dat woord vertelt het bijvoeglijk naamwoord iets.' }],
      snap: P('Iemand zegt: <i>een auto</i>. Je ziet nog niet veel voor je. Nu zegt hij: <i>een <b>rode</b> auto</i>. En dan: <i>een <b>kleine rode</b> auto</i>. Bij elk woord wordt het plaatje duidelijker.', 'De woorden die het plaatje inkleuren, zijn bijvoeglijke naamwoorden. Haal je ze weg, dan blijft de auto over.')
        + anim('gl-bn-auto', 'Een auto wordt een rode auto en dan een kleine rode auto.', [
          ['Een auto. Wat voor auto?', { ...Z(45, 'een auto*3'), a: ['auto', 180, 182, { z: 2.2, k: 0 }] }],
          ['Een rode auto. Nu weet je de kleur.', { ...Z(45, 'een rode*2 auto*3'), a: ['auto', 180, 182, { z: 2.2 }] }],
          ['Een kleine rode auto. En hoe groot hij is.', { ...Z(45, 'een kleine*2 rode*2 auto*3'), a: ['auto', 180, 182, { z: 1 }] }]
        ])
    },
    herken: {
      snap: P('Vraag: over welk woord gaat het? <i>Een <b>mooie</b> vogel</i>: mooi gaat over de <b>vogel</b>, een ding. Dat is een bijvoeglijk naamwoord.', '<i>De vogel zingt <b>mooi</b></i>: nu gaat mooi over het <b>zingen</b>. Misschien is de vogel zelf wel lelijk. Dat is een bijwoord en dat klik je niet aan.')
        + anim('gl-bn-vogel', 'Mooie gaat over de vogel, mooi gaat over het zingen.', [
          ['Een mooie vogel. Mooi gaat over de vogel.', { ...Z(45, 'een mooie*2 vogel*3'), a: ['vogel', 180, 175, { z: 1.6 }], k: ['kring', 180, 155, { b: 90, h: 76 }] }],
          ['De vogel zingt mooi. Mooi gaat over het zingen.', { ...Z(45, 'een:de vogel*3 zingt mooi*5'), a: ['vogel', 150, 175, { z: 1.6 }], g: ['geluid', 230, 160], k: ['kring', 230, 155, { b: 60, h: 76 }] }],
          ['Over een ding? Bijvoeglijk naamwoord. Anders niet.', { ...Z(45, 'mooie*2 vogel*3'), a: ['vogel', 180, 175, { z: 1.6 }], v: ['vink', 270, 150] }]
        ])
    },
    vervolg: [{ naar: '../spelling/bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord spellen', waarom: 'Daar leer je wanneer er een -e achter komt.' }]
  },
  vn: { ...vast,
    wat: { voorkennis: [{ naar: 'zelfstandig-naamwoord.html?tab=uitleg', tekst: 'Zelfstandig naamwoord', waarom: 'Daarvoor valt een voornaamwoord vaak in.' }],
      snap: P('Een voornaamwoord is een <b>invaller</b>. <i>Tom roept de hond. Tom aait de hond.</i> Dat klinkt raar, want je zegt alles dubbel. Laat invallers meedoen: <i><b>Hij</b> aait <b>hem</b>.</i>', 'Hij valt in voor Tom. Hem valt in voor de hond. Je noemt ze niet meer, maar je weet toch wie het zijn.')
        + anim('gl-vn-invaller', 'Hij valt in voor Tom en hem valt in voor de hond.', [
          ['Tom aait de hond.', { ...Z(45, 'a:Tom*3 aait b:de_hond*2'), p: ['pop', 130, 184, { wijst: 1 }], h: ['hond', 215, 184] }],
          ['Hij valt in voor Tom.', { ...Z(45, 'a:hij*3 aait b:de_hond*2'), p: ['pop', 130, 184, { wijst: 1 }], h: ['hond', 215, 184], k: ['kring', 130, 162, { b: 60, h: 66 }] }],
          ['Hem valt in voor de hond.', { ...Z(45, 'a:hij*3 aait b:hem*2'), p: ['pop', 130, 184, { wijst: 1 }], h: ['hond', 215, 184], k: ['kring', 215, 166, { b: 74, h: 60 }] }]
        ])
    },
    herken: {
      snap: P('Sommige woorden hebben twee banen. Kijk wat erachter staat. <i><b>Jullie</b> tas</i>: er staat een ding achter. Van wie is de tas? Van jullie. Dat is <b>bezittelijk</b>.', '<i>Ik bel <b>jullie</b></i>: er staat niets achter. Jullie zijn gewoon de mensen die ik bel. Dat is <b>persoonlijk</b>.')
        + anim('gl-vn-jullie', 'Jullie tas is bezittelijk, ik bel jullie is persoonlijk.', [
          ['Jullie … Welke soort is het? Kijk erachter.', { ...Z(45, 'jullie*2 x:…*g'), p: ['pop', 150, 184, { k: 4 }], q: ['pop', 200, 184, { k: 6 }] }],
          ['Jullie tas. Van wie? Bezittelijk.', { ...Z(45, 'jullie*2 x:tas'), p: ['pop', 130, 184, { k: 4 }], q: ['pop', 180, 184, { k: 6 }], t: ['tas', 245, 184, { z: 1.2 }] }],
          ['Ik bel jullie. Er staat niets achter: persoonlijk.', { ...Z(45, 'ik bel jullie*3'), p: ['pop', 210, 184, { k: 4 }], q: ['pop', 260, 184, { k: 6 }], r: ['pop', 90, 184], t: ['telefoon', 130, 170] }]
        ])
    },
    vervolg: [{ naar: '../spelling/aanwijzend-vragend.html?tab=uitleg', tekst: 'Aanwijzend en vragend voornaamwoord', waarom: 'Daar oefen je twee soorten apart.' }, { naar: '../spelling/betrekkelijk-voornaamwoord.html?tab=uitleg', tekst: 'Betrekkelijk voornaamwoord', waarom: 'Daar leer je die en dat aan het begin van een bijzin.' }]
  },
  ww: { ...vast,
    wat: {
      snap: P('Een werkwoord kan <b>tijdreizen</b>. <i>Nu gooi ik. Gisteren gooi<b>de</b> ik.</i> Het woord krijgt een andere vorm als de tijd verandert.', 'Probeer dat eens met <i>lamp</i>: <i>nu lamp ik, gisteren lampte ik</i>. Dat klinkt raar. Lamp is dus geen werkwoord. Ook <i>zijn</i> en <i>hebben</i> kunnen tijdreizen: <i>ik ben, ik was</i>.')
        + anim('gl-ww-tijd', 'Gooi wordt gisteren gooide. Lamp kan dat niet.', [
          ['Nu: ik gooi.', { ...Z(45, 'nu*5 gooi*2 ik'), p: ['pop', 130, 184, { wijst: 1 }], b: ['bal', 230, 140, { z: 1.2 }] }],
          ['Gisteren: ik gooide. Het woord verandert mee.', { ...Z(45, 'nu:gisteren*5 gooi*2 +de*4 ik'), p: ['pop', 130, 184], b: ['bal', 280, 184, { z: 1.2 }] }],
          ['Gisteren lampte ik? Nee: geen werkwoord.', { ...Z(45, 'nu:gisteren*5 gooi:lamp +de:te*4 ik'), l: ['lamp', 160, 182, { z: 1.4 }], k: ['kruis', 230, 150] }]
        ])
    },
    herken: {
      snap: P('Vaak staan er twee werkwoorden in een zin, als <b>boekensteunen</b>. Eén staat vooraan, de ander helemaal achteraan. Alles ertussen is het boekenrijtje. <i>Lisa <b>heeft</b> haar bal <b>gegooid</b>.</i>', 'Heb je er één gevonden? Stop dan niet. Kijk altijd nog even naar het <b>laatste woord</b> van de zin.')
        + anim('gl-ww-steun', 'Heeft en gegooid staan als boekensteunen om de rest van de zin.', [
          ['Eén werkwoord vind je snel: heeft.', { ...Z(45, 'Lisa heeft*2 haar_bal …*g'), p: ['pop', 120, 184, { k: 6 }], b: ['bal', 170, 184, { z: 1.2 }] }],
          ['Kijk nu helemaal achteraan.', { ...Z(45, 'Lisa heeft*2 haar_bal …*g'), p: ['pop', 120, 184, { k: 6 }], b: ['bal', 170, 184, { z: 1.2 }], q: ['pijl', 150, 95, { dx: 110, dy: 0 }] }],
          ['Daar staat nummer twee: gegooid.', { ...Z(45, 'Lisa heeft*2 haar_bal …:gegooid*2'), p: ['pop', 120, 184, { k: 6, arm: 1 }], b: ['bal', 270, 150, { z: 1.2 }] }]
        ])
    },
    vervolg: [{ naar: 'persoonsvorm.html?tab=uitleg', tekst: 'Persoonsvorm', waarom: 'Het ene werkwoord dat met het onderwerp meedoet.' }, { naar: '../spelling/soorten-werkwoorden.html?tab=uitleg', tekst: 'Soorten werkwoorden', waarom: 'Hulpwerkwoord, koppelwerkwoord en zelfstandig werkwoord.' }]
  },
  vz: { ...vast,
    wat: { voorkennis: [{ naar: 'zelfstandig-naamwoord.html?tab=uitleg', tekst: 'Zelfstandig naamwoord', waarom: 'Voor dat woord staat vaak een voorzetsel.' }],
      snap: P('Neem een kat en een doos. Waar is de kat? <i><b>Op</b> de doos, <b>naast</b> de doos, <b>achter</b> de doos.</i> De kat en de doos blijven hetzelfde. Alleen dat ene kleine woord vertelt waar ze is.', 'Dat kleine woord is het voorzetsel. Het staat vóór <i>de doos</i>. Je kunt het onthouden aan de naam: je <b>zet</b> het er<b>voor</b>.')
        + anim('gl-vz-doos', 'De kat zit op, naast en bij de doos. Alleen het voorzetsel verandert.', [
          ['De kat zit op de doos.', { ...Z(45, 'de_kat zit x:op*2 de_doos*3'), d: ['doos', 180, 184, { z: 1.4, dicht: 1 }], k: ['kat', 180, 134] }],
          ['De kat zit naast de doos.', { ...Z(45, 'de_kat zit x:naast*2 de_doos*3'), d: ['doos', 180, 184, { z: 1.4, dicht: 1 }], k: ['kat', 260, 184] }],
          ['De kat loopt naar de doos: een richting.', { ...Z(45, 'de_kat zit:loopt x:naar*2 de_doos*3'), d: ['doos', 180, 184, { z: 1.4, dicht: 1 }], k: ['kat', 80, 184], p: ['pijl', 105, 145, { dx: 40, dy: 0 }] }]
        ])
    },
    herken: {
      snap: P('Staat <i>op</i> achteraan? Plak het dan eens aan het werkwoord. <i>Ik eet de peer <b>op</b></i>: op + eten = <b>opeten</b>. Dat bestaat! Hier hoort <i>op</i> dus bij het werkwoord. Het is geen voorzetsel.', '<i>De peer ligt <b>op</b> tafel</i>: er staat iets achter, <i>tafel</i>. Dan is <i>op</i> wel een voorzetsel.')
        + anim('gl-vz-op', 'Bij opeten hoort op bij het werkwoord. Op tafel is wel een voorzetsel.', [
          ['De peer ligt op tafel: een voorzetsel.', { ...Z(45, 'de_peer ligt op*2 tafel*3'), b: ['tafel', 180, 184, { z: 1.3 }], p: ['peer', 180, 153] }],
          ['Ik eet de peer op. Er staat niets achter op.', { ...Z(45, 'ik eet*4 de_peer op*4'), a: ['pop', 140, 184, { wijst: 1 }], p: ['peer', 185, 165] }],
          ['Op hoort bij eet: opeten. Geen voorzetsel.', { ...Z(45, 'op*4 +eet:eten*4'), a: ['pop', 140, 184, { arm: 1 }], k: ['kruis', 230, 150] }]
        ])
    },
    vervolg: [{ naar: '../spelling/bijvoeglijke-bepaling.html?tab=uitleg', tekst: 'Bijvoeglijke bepaling', waarom: 'Die begint vaak met een voorzetsel.' }]
  },
  tw: { ...vast,
    wat: { voorkennis: [{ naar: 'zelfstandig-naamwoord.html?tab=uitleg', tekst: 'Zelfstandig naamwoord', waarom: 'Het telwoord zegt hoeveel er daarvan zijn.' }],
      snap: P('Er staan vier honden op een rij. Tel ze allemaal: <b>vier</b>. Dat zegt <b>hoeveel</b> het er zijn. Vier is een hoofdtelwoord.', 'Wijs nu één hond aan: de <b>derde</b>. Dat zegt welke plaats hij heeft in de <b>rang</b>orde. Derde is een rangtelwoord. Bij een hoofdtelwoord tel je de groep, bij een rangtelwoord wijs je er één aan.')
        + anim('gl-tw-rij', 'Vier telt de hele rij. Derde wijst er één aan.', [
          ['Honden op een rij.', { ...Z(45, 'x:…*g h:honden'), a: ['hond', 70, 182, { z: .9 }], b: ['hond', 143, 182, { z: .9 }], c: ['hond', 216, 182, { z: .9 }], d: ['hond', 289, 182, { z: .9 }] }],
          ['Hoeveel? Vier. Je telt de hele rij.', { ...Z(45, 'x:vier*2 h:honden'), a: ['hond', 70, 182, { z: .9 }], b: ['hond', 143, 182, { z: .9 }], c: ['hond', 216, 182, { z: .9 }], d: ['hond', 289, 182, { z: .9 }], k: ['kader', 180, 162, { b: 310, h: 62, streep: 1 }] }],
          ['De hoeveelste? De derde. Je wijst er één aan.', { ...Z(45, 'de x:derde*3 h:hond'), a: ['hond', 70, 182, { z: .9 }], b: ['hond', 143, 182, { z: .9 }], c: ['hond', 216, 182, { z: .9 }], d: ['hond', 289, 182, { z: .9 }], k: ['kring', 216, 164, { b: 74, h: 62 }] }]
        ])
    },
    herken: {
      snap: P('Kun je het getal opschrijven? <i>Vijf munten</i>: ja, 5. Dat is <b>bepaald</b>. <i>Enkele munten</i>: zijn dat er 3, 4 of 6? Dat weet je niet. Dat is <b>onbepaald</b>.', 'Ook zonder precies getal is het een telwoord. Je kunt namelijk nog steeds vragen: <i>hoeveel munten?</i>')
        + anim('gl-tw-munt', 'Vijf munten kun je precies tellen, enkele munten niet.', [
          ['Vijf munten. Je kunt het getal opschrijven.', { ...Z(45, 'x:vijf*2 munten'), ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ['m' + i, ['munt', 80 + i * 50, 180]])), v: ['vink', 330, 160] }],
          ['Enkele munten. Hoeveel precies?', { ...Z(45, 'x:enkele*4 munten'), t: ['tas', 180, 184, { z: 1.6 }], v: ['vraag', 250, 150] }],
          ['Hoeveel? Allebei geven ze antwoord: telwoorden.', { ...Z(45, 'vijf*2 en*t x:enkele*4'), ...Object.fromEntries([0, 1, 2].map(i => ['m' + i, ['munt', 130 + i * 50, 180]])), v: ['vink', 300, 160] }]
        ])
    },
    vervolg: [{ naar: 'lidwoord.html?tab=uitleg', tekst: 'Lidwoord', waarom: 'Daar zie je het verschil tussen een en één.' }]
  },
  vg: { ...vast,
    wat: { voorkennis: [{ naar: 'persoonsvorm.html?tab=uitleg', tekst: 'Persoonsvorm', waarom: 'Daarmee zie je hoeveel zinnen het voegwoord verbindt.' }],
      snap: P('Een voegwoord is <b>lijm</b>. Je hebt twee losse stukken: <i>de peer</i> en <i>de appel</i>. Met <b>en</b> plak je ze aan elkaar. Met <b>of</b> ook, maar dan moet je kiezen.', 'Haal je de lijm weg, dan vallen de stukken uit elkaar. Zo vind je het voegwoord: zoek de twee stukken en kijk wat ertussen zit.')
        + anim('gl-vg-lijm', 'En en of plakken peer en appel aan elkaar.', [
          ['Twee losse stukken.', { ...Z(45, 'peer x:…*g appel'), a: ['peer', 110, 182, { z: 1.5 }], b: ['appel', 250, 182, { z: 1.5 }], l: ['lijm', 180, 180] }],
          ['En plakt ze vast: allebei.', { ...Z(45, 'peer x:en*2 appel'), a: ['peer', 155, 182, { z: 1.5 }], b: ['appel', 205, 182, { z: 1.5 }] }],
          ['Of plakt ook, maar dan kies je.', { ...Z(45, 'peer x:of*4 appel'), a: ['peer', 125, 182, { z: 1.5 }], b: ['appel', 235, 182, { z: 1.5 }], v: ['vraag', 180, 155] }]
        ])
    },
    herken: {
      meer: P('Er zijn twee soorten lijm. Kijk waar het werkwoord blijft. <i>Ik blijf binnen, <b>want</b> het regent hard.</i> Na <i>want</i> verandert er niets. Dat is <b>nevenschikkend</b>: twee gelijke zinnen.', '<i>Ik blijf binnen, <b>omdat</b> het hard regent.</i> Nu schuift <i>regent</i> naar achteren. Dat is <b>onderschikkend</b>: er begint een bijzin.')
        + anim('gl-vg-want', 'Na omdat schuift het werkwoord naar het eind van de zin.', [
          ['Want: regent blijft op zijn plek.', { ...Z(45, 'x:want*2 het regent*3 hard'), r: ['regen', 110, 184, { z: 1.4 }], h: ['huis', 260, 184, { z: 1.4 }] }],
          ['Omdat: kijk wat regent doet.', { ...Z(45, 'x:omdat*4 het regent*3 hard'), r: ['regen', 110, 184, { z: 1.4 }], h: ['huis', 260, 184, { z: 1.4 }] }],
          ['Regent schuift naar het eind: een bijzin.', { ...Z(45, 'x:omdat*4 het hard regent*3'), r: ['regen', 110, 184, { z: 1.4 }], h: ['huis', 260, 184, { z: 1.4 }] }]
        ])
    },
    vervolg: [{ naar: '../spelling/samengestelde-zin.html?tab=uitleg', tekst: 'Samengestelde zin', waarom: 'Daar plak je hele zinnen aan elkaar.' }]
  },
  pv: { ...vast,
    wat: { voorkennis: [{ naar: 'werkwoord.html?tab=uitleg', tekst: 'Werkwoord', waarom: 'De persoonsvorm is een werkwoord. Daar leer je dat herkennen.' }],
      snap: P('Zet de hele zin een dag terug. Eén woord moet dan mee veranderen. <i>Noor <b>gaat</b> vroeg slapen</i> wordt <i>Noor <b>ging</b> vroeg slapen</i>.', 'Kijk goed: <i>slapen</i> is ook een werkwoord, maar het blijft hetzelfde. Dus <i>slapen</i> is niet de persoonsvorm. <i>Gaat</i> wel, want dat is het enige woord dat beweegt.')
        + anim('gl-pv-gisteren', 'Gaat wordt ging. Slapen blijft hetzelfde.', [
          ['Vandaag: Noor gaat vroeg slapen.', { ...Z(45, 'Noor g:gaat*5 vroeg slapen*5'), p: ['pop', 110, 184, { k: 6 }], b: ['bed', 230, 184, { z: 1.5 }] }],
          ['Gisteren. Eén woord verandert: ging.', { ...Z(45, 'Noor g:ging*2 vroeg slapen*5'), p: ['pop', 110, 184, { k: 6 }], b: ['bed', 230, 184, { z: 1.5 }], m: ['maan', 320, 110] }],
          ['Slapen bleef gelijk. Dus ging is de persoonsvorm.', { ...Z(45, 'Noor g:ging*2 vroeg slapen'), p: ['pop', 110, 184, { k: 6 }], b: ['bed', 230, 184, { z: 1.5 }], m: ['maan', 320, 110], q: ['pijl', 110, 115, { dx: 0, dy: -45 }] }]
        ])
    },
    herken: {
      snap: P('Doe alsof je het niet zeker weet en maak er een vraag van. Je mag geen woorden toevoegen. <i>Mira zoekt de sleutel.</i> Wordt: <i><b>Zoekt</b> Mira de sleutel?</i>', 'Eén woord springt naar voren. Dat is de persoonsvorm. Pas op: begin de vraag niet met <i>wie</i> of <i>wat</i>. Je moet er ja of nee op kunnen antwoorden.')
        + anim('gl-pv-vraag', 'In de vraag springt zoekt naar voren.', [
          ['Een gewone zin.', { ...Z(45, 'Mira zoekt*5 de_sleutel'), p: ['pop', 130, 184, { k: 6 }], s: ['sleutel', 240, 180, { z: 1.3 }] }],
          ['Een ja/nee-vraag: zoekt springt naar voren.', { ...Z(45, 'zoekt*2 Mira de_sleutel +?*t'), p: ['pop', 130, 184, { k: 6 }], s: ['sleutel', 240, 180, { z: 1.3 }], v: ['vraag', 185, 125] }],
          ['Zoekt is de persoonsvorm.', { ...Z(45, 'zoekt*2 Mira de_sleutel +?*t'), p: ['pop', 130, 184, { k: 6, arm: 1 }], s: ['sleutel', 170, 145, { z: 1.3 }], v: ['vink', 270, 150] }]
        ])
    },
    vervolg: [{ naar: 'werkwoordelijk-gezegde.html?tab=uitleg', tekst: 'Werkwoordelijk gezegde', waarom: 'De persoonsvorm met alle andere werkwoorden erbij.' }, { naar: '../spelling/pv-tegenwoordige-tijd.html?tab=uitleg', tekst: 'Persoonsvorm: tegenwoordige tijd', waarom: 'Daar leer je hoe je hem schrijft.' }]
  },
  wg: { ...vast,
    wat: { voorkennis: [{ naar: 'persoonsvorm.html?tab=uitleg', tekst: 'Persoonsvorm', waarom: 'De persoonsvorm hoort altijd bij het gezegde.' }],
      snap: P('Zie de werkwoorden als een <b>team</b>. De persoonsvorm is de aanvoerder. Is hij de enige? Dan is hij het hele team. <i>Bas leest.</i>', 'Vaak doen er meer mee. <i>Bas zal de brief lezen.</i> De aanvoerder is <i>zal</i>, maar <i>lezen</i> speelt ook mee. Het gezegde is het hele team: <b>zal lezen</b>. <i>De brief</i> is geen werkwoord en speelt niet mee.')
        + anim('gl-wg-team', 'Zal en lezen vormen samen het gezegde.', [
          ['Zal is de persoonsvorm: de aanvoerder.', { ...Z(45, 'Bas zal*2 de_brief lezen'), p: ['pop', 130, 184], b: ['brief', 220, 180, { z: 1.4 }] }],
          ['Lezen is ook een werkwoord. Het speelt mee.', { ...Z(45, 'Bas zal*2 de_brief lezen*2'), p: ['pop', 130, 184], b: ['brief', 220, 180, { z: 1.4 }] }],
          ['Samen zijn ze het gezegde: zal lezen.', { ...Z(45, 'zal*2 lezen*2'), p: ['pop', 130, 184, { arm: 1 }], b: ['brief', 220, 180, { z: 1.4 }], k: ['vink', 290, 150] }]
        ])
    },
    herken: {
      snap: P('Sommige werkwoorden breken in tweeën. Neem <i>uitdoen</i>. In een zin wordt dat: <i>Bas <b>doet</b> zijn jas <b>uit</b>.</i> Het stukje <i>uit</i> vliegt naar het einde.', 'Het hoort nog steeds bij het werkwoord, dus het telt mee: <b>doet uit</b>. Staat er een klein woordje achteraan? Probeer of je het weer kunt vastplakken.')
        + anim('gl-wg-jas', 'Uitdoen breekt in doet en uit. Samen zijn ze het gezegde.', [
          ['Het werkwoord is uitdoen: één woord.', { ...Z(45, 'uit*4 +doet:doen*2'), p: ['pop', 150, 184], j: ['jas', 215, 178, { z: 1.2 }] }],
          ['In de zin breekt het. Uit gaat naar achteren.', { ...Z(45, 'Bas doet*2 zijn_jas uit*4'), p: ['pop', 150, 184], j: ['jas', 215, 178, { z: 1.2 }] }],
          ['Neem allebei de delen mee: doet uit.', { ...Z(45, 'doet*2 uit*4'), p: ['pop', 150, 184, { arm: 1 }], j: ['jas', 245, 178, { z: 1.2 }], k: ['vink', 300, 140] }]
        ])
    },
    vervolg: [{ naar: '../spelling/naamwoordelijk-gezegde.html?tab=uitleg', tekst: 'Naamwoordelijk gezegde', waarom: 'De andere soort gezegde, met is, wordt of blijft.' }]
  },
  og: { ...vast,
    wat: { voorkennis: [{ naar: 'persoonsvorm.html?tab=uitleg', tekst: 'Persoonsvorm', waarom: 'Met de persoonsvorm vind je het onderwerp.' }],
      snap: P('Zie de zin als een filmpje. Wie of wat is er bezig? <i>De kat jaagt op een muis.</i> Vraag: <b>wie jaagt?</b> De kat. Dus <i>de kat</i> is het onderwerp.', 'De muis zit ook in het filmpje, maar die jaagt niet. Stel de vraag altijd met het <b>gezegde</b> erin. Dan kom je vanzelf bij de goede uit.')
        + anim('gl-og-kat', 'De kat jaagt, dus de kat is het onderwerp.', [
          ['De kat jaagt op een muis.', { ...Z(45, 'de_kat jaagt op_een_muis'), k: ['kat', 110, 184, { z: 1.2 }], m: ['muis', 250, 184, { flip: 1 }] }],
          ['Wie jaagt? Zoek wie het doet.', { ...Z(45, 'de_kat jaagt*2 op_een_muis'), k: ['kat', 150, 184, { z: 1.2 }], m: ['muis', 290, 184, { flip: 1 }], v: ['vraag', 150, 115] }],
          ['De kat. Dat is het onderwerp.', { ...Z(45, 'de_kat*3 jaagt*2 op_een_muis'), k: ['kat', 150, 184, { z: 1.2 }], m: ['muis', 290, 184, { flip: 1 }], q: ['kring', 150, 162, { b: 84, h: 72 }] }]
        ])
    },
    herken: {
      snap: P('Het onderwerp staat niet altijd vooraan. <i>Op de mat slaapt een kat.</i> Maak er meer van: <i>Op de mat slap<b>en</b> twee katt<b>en</b>.</i> De persoonsvorm verandert mee. Dus <i>een kat</i> is het onderwerp.', 'Probeer het met de mat: <i>Op de matten slaapt een kat.</i> De persoonsvorm blijft gelijk. De mat is dus niet het onderwerp.')
        + anim('gl-og-mat', 'Met twee katten wordt slaapt slapen.', [
          ['Op de mat slaapt een kat. Wat is het onderwerp?', { ...Z(45, 'op_de_mat s:slaapt*2 k:een_kat'), m: ['kader', 180, 184, { b: 160, h: 12 }], a: ['kat', 150, 176] }],
          ['Twee katten: slaapt wordt slapen.', { ...Z(45, 'op_de_mat s:slapen*2 k:twee_katten*3'), m: ['kader', 180, 184, { b: 160, h: 12 }], a: ['kat', 150, 176], b: ['kat', 215, 176] }],
          ['Twee matten, één kat: slaapt blijft gelijk.', { ...Z(45, 'op_de_mat:op_de_matten s:slaapt*2 k:een_kat*3'), m: ['kader', 110, 184, { b: 110, h: 12 }], n: ['kader', 250, 184, { b: 110, h: 12 }], a: ['kat', 110, 176] }]
        ]),
      meer: P('Kan een zin zonder onderwerp? Bijna. <i>Doe de deur dicht!</i> Wie moet dat doen? <b>Jij.</b> Maar dat woord staat er niet.', 'Bij een opdracht laat je het onderwerp weg, want je praat al tegen die persoon. Dat heet de <b>gebiedende wijs</b>. In andere gewone zinnen is er altijd wel een onderwerp te vinden.')
        + anim('gl-og-deur', 'Bij doe de deur dicht is het onderwerp jij weggelaten.', [
          ['Doe de deur dicht!', { ...Z(45, 'doe*2 de_deur dicht'), p: ['pop', 130, 184, { wijst: 1 }], d: ['deur', 250, 184, { z: 1.3, open: 1 }] }],
          ['Wie moet dat doen? Jij. Dat zeg je niet.', { ...Z(45, 'doe*2 jij*g de_deur dicht'), p: ['pop', 130, 184, { wijst: 1 }], d: ['deur', 250, 184, { z: 1.3, open: 1 }], v: ['vraag', 60, 160] }],
          ['Het onderwerp is weggelaten: gebiedende wijs.', { ...Z(45, 'doe*2 de_deur dicht'), p: ['pop', 130, 184], d: ['deur', 250, 184, { z: 1.3 }], v: ['vink', 60, 160] }]
        ])
    },
    vervolg: [{ naar: 'lijdend-voorwerp.html?tab=uitleg', tekst: 'Lijdend voorwerp', waarom: 'De volgende stap als je onderwerp en gezegde hebt.' }, { naar: '../spelling/gebiedende-wijs.html?tab=uitleg', tekst: 'Gebiedende wijs', waarom: 'Zinnen zonder onderwerp.' }]
  },
  lv: { ...vast,
    wat: { voorkennis: [{ naar: 'onderwerp.html?tab=uitleg', tekst: 'Onderwerp', waarom: 'Dat heb je nodig voor de vraag naar het lijdend voorwerp.' }],
      snap: P('Teken een pijl in de zin. <i>Het meisje opent de doos.</i> De pijl begint bij wie het <b>doet</b>: het meisje. Hij eindigt bij wat er <b>iets mee gebeurt</b>: de doos gaat open.', 'Het begin van de pijl is het onderwerp. Het einde is het lijdend voorwerp. <i>Lijdend</i> betekent hier niet dat het pijn doet. De doos ondergaat gewoon wat het meisje doet.')
        + anim('gl-lv-pijl', 'De pijl loopt van het meisje naar de doos, en de doos gaat open.', [
          ['Het meisje doet iets: het onderwerp.', { ...Z(45, 'het_meisje*3 opent de_doos'), p: ['pop', 100, 184, { k: 6 }], d: ['doos', 260, 184, { z: 1.3, dicht: 1 }] }],
          ['De handeling gaat naar de doos.', { ...Z(45, 'het_meisje*3 opent*5 de_doos'), p: ['pop', 100, 184, { k: 6, wijst: 1 }], d: ['doos', 260, 184, { z: 1.3, dicht: 1 }], q: ['pijl', 135, 150, { dx: 85, dy: 0 }] }],
          ['De doos gaat open: het lijdend voorwerp.', { ...Z(45, 'het_meisje*3 opent*5 de_doos*2'), p: ['pop', 100, 184, { k: 6, wijst: 1 }], d: ['doos', 260, 184, { z: 1.3 }], q: ['pijl', 135, 150, { dx: 85, dy: 0 }] }]
        ])
    },
    herken: {
      snap: P('Er komt niet altijd een antwoord. <i>De vis zwemt in het water.</i> Vraag: <i>wie of wat zwemt de vis?</i> Dat klinkt raar. Er is dus <b>geen</b> lijdend voorwerp.', 'Wat doet <i>in het water</i> dan? Dat geeft antwoord op <b>waar</b>. Let op het vraagwoord: past <i>waar, wanneer</i> of <i>hoe</i>, dan is het geen lijdend voorwerp.')
        + anim('gl-lv-vis', 'In het water zegt waar. De zin heeft geen lijdend voorwerp.', [
          ['De vis zwemt in het water.', { ...Z(45, 'de_vis*3 zwemt in_het_water'), v: ['vis', 180, 165, { z: 1.5 }], w: ['kader', 180, 155, { b: 240, h: 70 }] }],
          ['Wie of wat zwemt de vis? Geen antwoord.', { ...Z(45, 'de_vis*3 zwemt in_het_water'), v: ['vis', 180, 165, { z: 1.5 }], w: ['kader', 180, 155, { b: 240, h: 70 }], k: ['kruis', 325, 155] }],
          ['In het water zegt waar. Geen lijdend voorwerp.', { ...Z(45, 'de_vis*3 zwemt in_het_water*4'), v: ['vis', 130, 165, { z: 1.5 }], w: ['kader', 180, 155, { b: 240, h: 70 }] }]
        ])
    },
    vervolg: [{ naar: 'meewerkend-voorwerp.html?tab=uitleg', tekst: 'Meewerkend voorwerp', waarom: 'Wie krijgt het lijdend voorwerp?' }, { naar: '../spelling/bijvoeglijke-bepaling.html?tab=uitleg', tekst: 'Bijvoeglijke bepaling', waarom: 'Een stukje dat bij een ander zinsdeel hoort.' }]
  },
  mv: { ...vast,
    wat: { voorkennis: [{ naar: 'lijdend-voorwerp.html?tab=uitleg', tekst: 'Lijdend voorwerp', waarom: 'Dat zoek je eerst, voordat je naar het meewerkend voorwerp vraagt.' }],
      snap: P('Denk aan een cadeau. Er is een <b>gever</b>, een <b>cadeau</b> en een <b>krijger</b>. <i>Bas geeft oma een taart.</i> Bas geeft: onderwerp. De taart wordt gegeven: lijdend voorwerp.', 'Oma krijgt hem: <b>meewerkend voorwerp</b>. Dat werkt ook bij vertellen of sturen. Dan is het cadeau een verhaal of een kaart.')
        + anim('gl-mv-taart', 'Bas geeft, de taart gaat naar oma, en oma krijgt hem.', [
          ['Bas geeft: het onderwerp.', { ...Z(45, 'Bas*3 geeft oma een_taart'), p: ['pop', 90, 184, { wijst: 1 }], t: ['taart', 140, 184], o: ['pop', 280, 184, { k: 5 }] }],
          ['De taart wordt gegeven: lijdend voorwerp.', { ...Z(45, 'Bas*3 geeft oma een_taart*2'), p: ['pop', 90, 184, { wijst: 1 }], t: ['taart', 185, 184], o: ['pop', 280, 184, { k: 5 }] }],
          ['Oma krijgt hem: meewerkend voorwerp.', { ...Z(45, 'Bas*3 geeft oma*4 een_taart*2'), p: ['pop', 90, 184], t: ['taart', 235, 184], o: ['pop', 280, 184, { k: 5, arm: 1 }] }]
        ])
    },
    herken: {
      snap: P('Test met <b>aan</b>. <i>Bas geeft <b>aan</b> oma een taart.</i> Dat klinkt goed. Dus <i>oma</i> is het meewerkend voorwerp.', 'Nu een valstrik: <i>Oma krijgt een taart.</i> Oma krijgt iets, maar <i><b>aan</b> oma krijgt een taart</i> kan niet. Hier is oma het <b>onderwerp</b>. Krijgen alleen is dus niet genoeg: doe altijd de aan-proef.')
        + anim('gl-mv-aan', 'Aan oma past bij geeft, maar niet bij krijgt.', [
          ['Zet aan ervoor. Dat klinkt goed.', { ...Z(45, 'Bas geeft aan*5 oma*4 een_taart'), p: ['pop', 90, 184, { wijst: 1 }], t: ['taart', 185, 184], o: ['pop', 280, 184, { k: 5 }], v: ['vink', 180, 115] }],
          ['Oma krijgt een taart. Past aan ervoor?', { ...Z(45, 'aan*5 oma*4 krijgt een_taart'), t: ['taart', 185, 184], o: ['pop', 230, 184, { k: 5, arm: 1 }], v: ['kruis', 180, 115] }],
          ['Nee. Hier is oma het onderwerp.', { ...Z(45, 'oma*3 krijgt een_taart'), t: ['taart', 185, 184], o: ['pop', 230, 184, { k: 5, arm: 1 }] }]
        ])
    },
    vervolg: [{ naar: '../spelling/bijvoeglijke-bepaling.html?tab=uitleg', tekst: 'Bijvoeglijke bepaling', waarom: 'Daar ontleed je binnen een zinsdeel.' }]
  }
};
