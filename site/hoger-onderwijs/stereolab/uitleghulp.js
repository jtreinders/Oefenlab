/* Stereochemie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. De tekst van een stap wisselt met het gekozen voorbeeld; de hulp hoort daarom bij de stap
   en niet bij één molecuul. Eigen voorbeelden komen niet uit de lijst MOLECULEN in kern.js, tenzij de stap ze zelf noemt.
   R, S, E en Z zijn nagerekend met RDKit (bronnen/stereolab/controleer-hulpteksten.py). */
import { glasAnimatie } from './glasplaat.js';

glasAnimatie('glasplaat');

export const HULP = {
  'st-hand': { voorkennis: [{ naar: '../../scheikunde/naamgeving/index.html', tekst: 'Organische naamgeving', waarom: 'Daar leer je wat isomeren zijn.' }],
    snap: `<p>Doe de proef in vaste stappen:</p>
<ol><li>Maak het spiegelbeeld.</li><li>Draai dat spiegelbeeld in de ruimte. Alles mag, behalve een binding breken of opnieuw spiegelen.</li><li>Kijk of elk atoom op een gelijk atoom valt.</li></ol>
<p>Lukt het op één manier, dan zijn molecuul en spiegelbeeld hetzelfde: niet chiraal.</p>
<p>Neem CH₂BrCl. Leg Br op Br en Cl op Cl. Dan blijven er twee plekken over, en daar horen twee H-atomen. Die zijn gelijk, dus het past altijd. Zitten er op die twee plekken <b>verschillende</b> atomen, dan staan ze in het spiegelbeeld precies verkeerd om.</p>`,
    meer: `<p>Er is een snellere test. Heeft het molecuul in één van zijn standen een <b>spiegelvlak</b>, dan is het niet chiraal. Het vlak verdeelt het molecuul in twee helften die elkaars spiegelbeeld zijn. Bij CH₂BrCl ligt dat vlak door Br, C en Cl, met aan elke kant één H.</p>
<p>Chiraliteit heeft niet altijd een C-atoom met vier verschillende groepen nodig. Een spiraal is ook links- of rechtsdraaiend. Denk aan de dubbele helix van DNA. Er bestaan ook moleculen met twee ringstelsels die door ruimtegebrek niet langs elkaar kunnen draaien. Die zijn chiraal door hun gedraaide vorm.</p>`
  },
  'st-centrum': {
    snap: `<p>Streep eerst weg wat nooit kan:</p>
<ul><li>CH₃ en CH₂: die hebben twee of drie gelijke H-atomen.</li><li>C met een dubbele of drievoudige binding: die heeft geen vier groepen.</li></ul>
<p>Bekijk daarna elk C-atoom dat overblijft. Vergelijk de <b>hele</b> groep, niet alleen het eerste atoom.</p>
<p>Neem 3-methylheptaan. Aan C3 zitten H, CH₃, CH₂CH₃ en CH₂CH₂CH₂CH₃. Drie groepen beginnen met C, maar ze zijn alle drie verschillend. Dus: ja.</p>
<p>In 4-methylheptaan zitten aan C4 twee gelijke propylgroepen. Dus: nee.</p>`,
    meer: `<p>De woorden <i>stereocentrum</i> en <i>chiraliteitscentrum</i> betekenen niet precies hetzelfde. Bij een stereocentrum geeft het verwisselen van twee groepen een andere stereo-isomeer. Dat geldt ook voor de C-atomen van een dubbele binding die E of Z kan zijn. Daar zitten maar drie groepen aan. Het zijn stereocentra, maar geen chiraliteitscentra.</p>
<p>Andere atomen kunnen het ook. In een sulfoxide heeft zwavel drie verschillende groepen en een vrij elektronenpaar. Zo'n S-atoom is een chiraliteitscentrum. De maagzuurremmer esomeprazol is één van de twee spiegelbeelden van zo'n stof.</p>`,
    voorkennis: [{ stap: 'st-hand', tekst: 'Stap: Links en rechts', waarom: 'Daar staat waarom twee gelijke groepen de chiraliteit opheffen.' }]
  },
  'st-spiegel': {
    snap: `<p>Vraag steeds: is waar ik mee meet zelf links of rechts?</p>
<div class="tabelvak"><table><thead><tr><th>meten met</th><th>verschil tussen de twee?</th></tr></thead><tbody>
<tr><td>een thermometer</td><td>nee</td></tr><tr><td>water of ethanol</td><td>nee</td></tr><tr><td>gepolariseerd licht</td><td>ja: evenveel, andere kant op</td></tr><tr><td>een receptor in je neus</td><td>vaak wel</td></tr></tbody></table></div>
<p>Vergelijk het met handen. Een bal past in beide handen even goed. Een rechterhandschoen niet: die is zelf ook rechts.</p>
<p>Een bekend voorbeeld is carvon. De ene vorm ruikt naar kruizemunt, de andere naar karwij. Kookpunt en dichtheid zijn gelijk.</p>`,
    meer: `<p>Een mengsel van evenveel van beide enantiomeren heet een <b>racemaat</b>. De draaiingen heffen elkaar op: je meet 0. Dat is dus iets anders dan een stof die niet chiraal is.</p>
<p>Is het mengsel niet gelijk verdeeld, dan vertelt de draaiing hoe scheef het is. Stel: de zuivere stof geeft +20° en jouw monster geeft onder dezelfde omstandigheden +12°. De <b>enantiomere overmaat</b> (<i>ee</i>) is dan 12/20 = 60 %.</p>
<p>Dat betekent niet 60 % van de ene vorm. Het verschil tussen beide is 60 %: 80 % van de ene en 20 % van de andere.</p>`,
    voorkennis: [{ stap: 'st-hand', tekst: 'Stap: Links en rechts', waarom: 'Daar staat wat een spiegelbeeld van een molecuul is.' }]
  },
  'st-atoomnummer': {
    snap: `<p>Kijk alleen naar het <b>eerste</b> atoom van elke groep. De rest van de groep telt nog niet mee, hoe groot die ook is.</p>
<p>Een centrum heeft deze vier groepen: C(CH₃)₃, H, F en Cl.</p>
<div class="tabelvak"><table><thead><tr><th>groep</th><th>eerste atoom</th><th>prioriteit</th></tr></thead><tbody>
<tr><td>Cl</td><td>Cl (17)</td><td>1</td></tr><tr><td>F</td><td>F (9)</td><td>2</td></tr><tr><td>C(CH₃)₃</td><td>C (6)</td><td>3</td></tr><tr><td>H</td><td>H (1)</td><td>4</td></tr></tbody></table></div>
<p>De groep C(CH₃)₃ is veel zwaarder en groter dan F. Toch wint F. Het atoomnummer van het eerste atoom beslist, niet de massa van de groep.</p>`,
    meer: `<p>De volgorde is een afspraak. Ze zegt niets over hoe sterk of hoe reactief een groep is. Het doel is alleen dat iedereen op de wereld bij hetzelfde molecuul dezelfde letter opschrijft. Robert Cahn, Christopher Ingold en Vladimir Prelog maakten die afspraak in de jaren vijftig en zestig.</p>
<p>Heeft een atoom geen vierde groep maar een vrij elektronenpaar, zoals S in een sulfoxide, dan krijgt dat elektronenpaar atoomnummer 0. Het staat dus altijd op plek 4, nog na H.</p>`,
    voorkennis: [{ stap: 'st-centrum', tekst: 'Stap: Het stereocentrum', waarom: 'Daar staat hoe je de vier groepen vindt.' }]
  },
  'st-gelijk': {
    snap: `<p>Zet bij elke groep de drie atomen op die aan het eerste C-atoom zitten. Het centrum zelf telt niet mee. Vergelijk ze dan als woorden in een woordenboek: eerst de eerste letter, dan de tweede.</p>
<p>CH₂Cl tegen C(CH₃)₃:</p>
<p class="uh-som">CH₂Cl: (Cl, H, H)<br>C(CH₃)₃: (C, C, C)</p>
<p>De eerste letter is Cl tegen C. Cl wint, dus <b>CH₂Cl</b> wint. Het is niet belangrijk dat er daarna H en H staat.</p>
<p>Zet elke set altijd van hoog naar laag. Anders vergelijk je de verkeerde atomen met elkaar.</p>`,
    meer: `<p>Je werkt laag voor laag naar buiten. Een verschil <b>dichtbij</b> gaat altijd voor een verschil verderop. Vergelijk CH(CH₃)₂ met CH₂CH₂Br:</p>
<p class="uh-som">CH(CH₃)₂: (C, C, H)<br>CH₂CH₂Br: (C, H, H)</p>
<p>In deze laag wint CH(CH₃)₂ al. Aan broom kom je niet meer toe.</p>
<p>Vergelijk je CH₂CH₂CH₃ met CH₂CH₂Cl, dan is deze laag gelijk: twee keer (C, H, H). Pas een laag verder staat (C, H, H) tegen (Cl, H, H). Nu wint CH₂CH₂Cl.</p>`,
    voorkennis: [{ stap: 'st-atoomnummer', tekst: 'Stap: Prioriteit: het atoomnummer', waarom: 'Die regel gebruik je hier een laag verder.' }]
  },
  'st-dubbel': {
    snap: `<p>Schrijf een dubbele binding uit als twee enkele. Een drievoudige wordt er drie.</p>
<p>Vergelijk C≡N met CH₂OH:</p>
<ol><li>In C≡N zit C met drie bindingen aan N. Tel N dus drie keer: (N, N, N).</li><li>In CH₂OH zit C aan O, H en H: (O, H, H).</li><li>Vergelijk het eerste atoom: O (8) tegen N (7). O wint.</li></ol>
<p><b>CH₂OH</b> gaat dus voor C≡N. Drie keer N is niet meer dan één keer O. Het eerste verschil beslist.</p>
<p>De extra atomen bestaan niet echt. Je zet ze er alleen voor het vergelijken bij.</p>`,
    meer: `<p>Een benzeenring behandel je net zo. Teken de ring met om en om dubbele bindingen. Het C-atoom dat vastzit aan het centrum heeft twee C-buren en één daarvan dubbel. De set is dus (C, C, C).</p>
<p>C(CH₃)₃ heeft ook (C, C, C). Nu moet je een laag verder. Vergelijk de takken, de hoogste eerst:</p>
<ul><li>In de ring heeft het volgende C-atoom (C, C, H).</li><li>In C(CH₃)₃ heeft het volgende C-atoom (H, H, H).</li></ul>
<p>De benzeenring wint. Het duplicaatatoom in de ring heeft zelf geen buren, dus dat komt als laatste aan de beurt.</p>`,
    voorkennis: [{ stap: 'st-gelijk', tekst: 'Stap: Gelijk? Vergelijk de volgende atomen', waarom: 'Daar staat hoe je twee sets vergelijkt.' }]
  },
  'st-rs': {
    snap: `<p>Waarom moet groep 4 van je af wijzen? Denk aan een glasplaat met 1, 2 en 3 erop. Loop je eromheen, dan zie je dezelfde route de andere kant op gaan.</p>
<div data-uh-anim="glasplaat"></div>
<p>De draairichting hangt dus af van waar je staat. Daarom is afgesproken: iedereen kijkt met 4 aan de achterkant.</p>
<p>Gebruik steeds dezelfde volgorde: eerst de prioriteiten, dan de goede kijkrichting, dan pas aflezen.</p>`,
    meer: `<p>R en S zijn alleen namen. Verandert er een groep, dan kan de letter veranderen terwijl alles op zijn plek blijft.</p>
<p>Vergelijk de aminozuren serine en cysteïne. Vervang de O in CH₂OH door S en je hebt cysteïne. De vier groepen staan nog precies zo in de ruimte. Maar CH₂OH staat ná COOH en CH₂SH staat ervóór. Twee nummers wisselen, dus de letter draait om.</p>
<p>Andersom bestaat ook: een groep klapt om en de letter blijft gelijk. Zeg dus nooit alleen op grond van de letters dat een reactie de ruimtelijke bouw heeft omgekeerd.</p>`,
    voorkennis: [{ stap: 'st-atoomnummer', tekst: 'Stap: Prioriteit: het atoomnummer', waarom: 'Zonder goede nummers klopt de letter niet.' }]
  },
  'st-wig': {
    snap: `<p>Zoek in de tekening eerst alleen groep 4. Kijk op wat voor lijn die staat.</p>
<div class="tabelvak"><table><thead><tr><th>groep 4 staat op</th><th>wat doe je?</th></tr></thead><tbody>
<tr><td>een streep</td><td>aflezen, klaar</td></tr><tr><td>een wig</td><td>aflezen en omdraaien</td></tr><tr><td>een gewone lijn</td><td>eerst wisselen met de groep op de streep, dan aflezen en omdraaien</td></tr></tbody></table></div>
<p>Omdraaien mag, omdat je bij een wig van de verkeerde kant kijkt. In de animatie zie je dat:</p>
<div data-uh-anim="glasplaat"></div>`,
    meer: `<p>De wisseltruc steunt op een vaste regel. Verwissel je twee groepen aan een chiraliteitscentrum, dan krijg je het andere spiegelbeeld. Verwissel je er daarna nog twee, dan ben je terug.</p>
<ul><li>Een oneven aantal wissels: de andere configuratie.</li><li>Een even aantal wissels: dezelfde configuratie.</li></ul>
<p>Zo vergelijk je ook twee tekeningen van hetzelfde centrum. Tel hoeveel wissels je nodig hebt om van de ene naar de andere te komen. Even betekent: hetzelfde. Je hoeft dan niet eens R of S te bepalen.</p>`,
    voorkennis: [{ stap: 'st-rs', tekst: 'Stap: R of S', waarom: 'Daar staat waarom groep 4 van je af moet wijzen.' }]
  },
  'st-twee': {
    snap: `<p>Schrijf de codes van alle stereocentra op en vergelijk ze plek voor plek. Dat werkt ook bij drie of meer.</p>
<ul><li><b>Allemaal omgedraaid:</b> enantiomeren. Zoals (R,S,S) en (S,R,R).</li><li><b>Maar een deel omgedraaid:</b> diastereomeren. Zoals (R,S,S) en (R,R,S).</li><li><b>Geen omgedraaid:</b> dezelfde stof.</li></ul>
<p>Er is één valkuil. Zitten aan beide centra dezelfde vier groepen, zoals in hexaan-3,4-diol, dan is (R,S) hetzelfde als (S,R). Draai het molecuul om en je leest de code andersom. Dat is de mesovorm. Er zijn dan drie stereo-isomeren: (R,R), (S,S) en (R,S).</p>`,
    meer: `<p>Het verschil tussen enantiomeren en diastereomeren is heel praktisch. Diastereomeren hebben een ander smeltpunt en een andere oplosbaarheid. Je kunt ze dus gewoon scheiden. Enantiomeren niet.</p>
<p>Daarom gebruiken chemici een omweg. Ze laten een mengsel van een R- en een S-zuur reageren met één zuivere R-base. Er ontstaan twee zouten: (R,R) en (S,R). Dat zijn diastereomeren. Je scheidt ze door te kristalliseren en haalt de base er daarna weer af.</p>
<p>Het aantal loopt snel op. Cholesterol heeft 8 stereocentra: hoogstens 2⁸ = 256 stereo-isomeren. Je lichaam maakt er precies één.</p>`,
    voorkennis: [{ stap: 'st-spiegel', tekst: 'Stap: Spiegelbeeldisomeren', waarom: 'Daar staat welke eigenschappen enantiomeren gelijk hebben.' }]
  },
  'st-fischer': {
    snap: `<p>Een Fischerprojectie is een platgedrukte tekening. Zet haar in gedachten weer rechtop:</p>
<ol><li>Neem één kruispunt. Daar zit een C-atoom, ook al staat er geen letter.</li><li>De lijnen links en rechts komen naar je toe, als twee armen die je willen pakken.</li><li>De lijnen boven en onder wijzen van je af.</li></ol>
<p>H staat meestal links of rechts. Groep 4 wijst dan naar je toe. Je leest dus af en draait om, net als bij een wig.</p>
<p>D en L is een andere vraag. Daarvoor kijk je alleen of de OH of NH₂ rechts of links staat. Prioriteiten heb je dan niet nodig.</p>`,
    meer: `<p>Met een Fischerprojectie mag je niet alles doen. Draai je haar 180° in het vlak van het papier, dan blijven de horizontale lijnen horizontaal. Dat mag.</p>
<p>Draai je haar 90°, dan worden de horizontale lijnen verticaal. Wat naar je toe wees, wijst nu volgens de afspraak van je af. Je hebt dan het <b>andere spiegelbeeld</b> getekend. Uit het papier omhoog halen en omklappen mag om dezelfde reden ook niet.</p>
<p>Emil Fischer bedacht deze notatie rond 1891 voor suikers. Daarin zitten veel stereocentra op een rij, en met wiggen wordt dat al snel onleesbaar.</p>`,
    voorkennis: [{ stap: 'st-wig', tekst: 'Stap: De wig-streeptekening', waarom: 'Daar staat wanneer je het antwoord omdraait.' }]
  },
  vervolg: [
    { naar: '../conformaties/index.html', tekst: 'Conformaties', waarom: 'Wat er verandert als een molecuul alleen om een binding draait.' },
    { naar: '../reactiemechanismen/index.html', tekst: 'Substitutie en eliminatie', waarom: 'Daar zie je reacties die de ruimtelijke bouw omkeren.' }
  ]
};
