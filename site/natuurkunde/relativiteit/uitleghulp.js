/* Relativiteit — hulpteksten bij de uitlegstappen (proef, issue #2233).
   Sleutel = de vaste stap-ID uit REEKSEN in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import './hulpbeelden.js';
import '../../gedeeld/uitleghulp.js';
import { gelijktijdigAnimatie } from './gelijktijdigheid.js';

export const HULP = {
  /* ---------- Klassiek relatief ---------- */
  'kl-geen-absolute-snelheid': {
    snap: `<p>Je denkt misschien: de trein beweegt toch <b>echt</b>, en het perron staat <b>echt</b> stil?</p>
<p>Denk aan een vliegtuig. Het vliegt 900 km/h, maar je schenkt gewoon een beker vol. Het drinken valt recht naar beneden. Zonder raam weet je niet of je vliegt of op de grond staat.</p>
<p>Ook het perron staat niet stil. De aarde draait met 30 km/s om de zon, en daar merk je niets van. Je kunt dus alleen zeggen hoe snel iets gaat <b>ten opzichte van</b> iets anders: de trein ten opzichte van het perron, de aarde ten opzichte van de zon.</p>
<div data-uh-anim="rl-vliegtuig"></div>`
  },
  'kl-relativiteitsbeginsel': {
    snap: `<p>De bal valt recht, of in een boog. Wie heeft gelijk? Allebei.</p>
<ol><li>De bal rijdt met de trein mee. Hij heeft dus al een snelheid naar voren.</li>
<li>In de trein zie je die snelheid niet, want jij rijdt even hard mee. Je ziet alleen het vallen.</li>
<li>Op het perron zie je het vallen én de snelheid naar voren. Samen geeft dat een boog.</li></ol>
<p>De <b>baan</b> verschilt per waarnemer. De <b>natuurwet</b> niet: voor allebei valt de bal met dezelfde versnelling en komt hij op hetzelfde moment op de vloer.</p>
<div data-uh-anim="rl-boog"></div>`,
    meer: `<p>Een waarnemer die met constante snelheid in een rechte lijn beweegt, heet een <b>inertiaalstelsel</b>. Alleen daarvoor geldt het relativiteitsbeginsel.</p>
<p>Trekt de trein op, dan rolt een bal op de vloer vanzelf naar achteren, zonder dat er een kracht op werkt. In een versnellend stelsel lijken de natuurwetten dus anders. Daaraan merk je dat je versnelt.</p>
<div data-uh-anim="rl-optrekken"></div>`
  },
  'kl-galileitransformatie': {
    snap: `<p>De formule zegt in woorden: <b>mijn afstand tot het voorwerp = jouw afstand, min het stuk dat ik zelf al heb afgelegd.</b></p>
<p>Een voorbeeld met andere getallen. De agent staat stil bij x = 0. Na 2 s is de Audi bij x = 100 m. De Bentley rijdt 20 m/s en is dan zelf bij 20 × 2 = 40 m.</p>
<p class="uh-som">x' = x − u·t = 100 − 20 × 2 = 60 m</p>
<p>De Audi rijdt dus 60 m vóór de Bentley. En <b>t' = t</b> betekent: de horloges van de agent en de bestuurder lopen gelijk. Dat lijkt vanzelfsprekend. Verderop blijkt dat het niet klopt bij hoge snelheden.</p>
<div data-uh-anim="rl-afstand"></div>`,
    meer: `<p>Uit de galileitransformatie volgt de gewone optelregel voor snelheden: <b>v' = v − u</b>. Rijdt de Audi 30 m/s en de Bentley 18 m/s, dan ziet de bestuurder van de Bentley de Audi met 12 m/s wegrijden.</p>
<p>Deze regel werkt voor auto's, ballen en geluid. Voor licht werkt hij niet: daar begint de relativiteitstheorie.</p>
<div data-uh-anim="rl-optellen"></div>`
  },
  'kl-versnelling-absoluut': {
    snap: `<p>Het verschil tussen snelheid en versnelling voel je in een lift. Onderweg, met constante snelheid, merk je niets. Alleen bij het starten en stoppen voel je je even zwaarder of lichter.</p>
<p>Waarom zijn waarnemers het over versnelling wél eens? De agent en de bestuurder verschillen een vaste snelheid u van elkaar. Wordt een auto 5 m/s sneller, dan zien ze allebei dezelfde toename van 5 m/s. De vaste snelheid u valt weg als je naar een <b>verandering</b> kijkt.</p>
<p>Dit geldt in de klassieke natuurkunde. In de laatste reeks zie je wat er bij hoge snelheden verandert.</p>
<div data-uh-anim="rl-lift"></div>`
  },

  /* ---------- De lichtsnelheid ---------- */
  'c-kogels': { geen: 'De stap is zelf al een alledaags rekenvoorbeeld (500 + 300 = 800 m/s) en gebruikt de optelregel uit de vorige reeks.' },
  'c-golven-medium': {
    snap: `<p>Hier lopen twee snelheden makkelijk door elkaar: die van de <b>bron</b> en die van de <b>waarnemer</b>.</p>
<ul><li><b>De bron beweegt.</b> Geluid gaat 340 m/s door de lucht. Een rijdende ambulance duwt het geluid niet harder weg: de lucht bepaalt de snelheid.</li>
<li><b>De waarnemer beweegt.</b> Fiets je met 10 m/s tegen het geluid in, dan komt het met 340 + 10 = 350 m/s op je af. Fiets je ervan weg, dan haalt het je in met 330 m/s.</li></ul>
<p>Uit dat verschil kun je dus afleiden hoe snel je zelf door de lucht beweegt.</p>
<div data-uh-anim="rl-geluid"></div>`
  },
  'c-licht': {
    snap: `<p>Dit voelt onlogisch, en dat is het in het dagelijks leven ook. Een voorbeeld.</p>
<p>Een ruimteschip vliegt met de helft van de lichtsnelheid naar je toe en zendt een lichtflits uit. Met de regel van de kogels verwacht je 1,5·c. Met de regel van het geluid verwacht je dat de piloot zelf 0,5·c meet. In werkelijkheid meten jij en de piloot allebei precies <b>c</b>.</p>
<p>Je kunt dit niet uit je ervaring beredeneren. Je ervaring komt van snelheden die heel klein zijn vergeleken met c. Het is een <b>meetresultaat</b>, en de rest van de theorie laat zien wat daaruit volgt.</p>
<div data-uh-anim="rl-schip"></div>`,
    meer: `<p>Maxwell beschreef rond 1865 licht als een golf van elektrische en magnetische velden. Uit zijn vergelijkingen volgt de snelheid van die golf uit twee natuurconstanten: <b>c = 1/√(ε₀·μ₀)</b>. Die constanten meet je met een condensator en een spoel.</p>
<p>In de formule staat geen snelheid van een bron of een waarnemer. De vraag was dus: 300 000 km/s ten opzichte van wát? Natuurkundigen bedachten daarvoor de ether. Einstein gaf een ander antwoord: ten opzichte van iedereen.</p>
<div data-uh-anim="rl-maxwell"></div>`
  },
  'c-michelson-morley': {
    snap: `<p>Vergelijk het met twee even snelle zwemmers in een rivier. De een zwemt naar de overkant en terug. De ander zwemt even ver stroomopwaarts en terug. Door de stroming zijn ze <b>niet</b> tegelijk terug.</p>
<p>De ether zou voor licht de stromende rivier zijn, omdat de aarde erdoorheen beweegt. Michelson en Morley stuurden licht langs twee armen die haaks op elkaar staan. De twee bundels zouden dan niet tegelijk terugkomen.</p>
<p>Draai je de opstelling, dan wisselen de armen van rol en moet het patroon van lichte en donkere strepen verschuiven. Er verschoof niets. Er is dus geen stroming: geen ether.</p>
<div data-uh-anim="rl-michelson"></div>`,
    meer: `<p>Het verwachte effect was heel klein. De aarde beweegt met 30 km/s, dat is 0,0001·c. Het tijdverschil hangt af van v²/c² = 10⁻⁸.</p>
<p>Met interferentie is zo'n klein verschil toch te meten, omdat je een verschuiving van een fractie van een golflengte kunt zien. Michelson en Morley verwachtten een verschuiving van ongeveer 0,4 streep. Ze maten hoogstens ongeveer 0,02 streep. Latere, veel nauwkeurigere proeven gaven steeds hetzelfde: geen effect.</p>
<div data-uh-anim="rl-streep"></div>`
  },
  'c-twee-postulaten': {
    snap: `<p>Een <b>postulaat</b> is een uitgangspunt. Je bewijst het niet, je neemt het aan. Daarna kijk je of alles wat eruit volgt, klopt met metingen.</p>
<p>De twee postulaten lijken elkaar tegen te spreken. Als alle natuurwetten voor iedereen gelijk zijn, verwacht je ook de gewone optelregel voor snelheden. Dan kan licht niet voor iedereen even snel gaan.</p>
<p>Einstein zag de uitweg. Snelheid is afstand gedeeld door tijd. Als de snelheid van licht voor iedereen gelijk is, moeten <b>afstand en tijd</b> per waarnemer verschillen. Dat zie je in de volgende reeks.</p>
<div data-uh-anim="rl-postulaten"></div>`
  },

  /* ---------- Tijdrek en lengtekrimp ---------- */
  'tr-lichtklok': {
    snap: `<ol><li><b>De klok staat stil.</b> Het licht gaat recht omhoog en omlaag. Eén tik duurt: afstand gedeeld door c.</li>
<li><b>De klok rijdt voorbij.</b> Terwijl het licht onderweg is, schuiven de spiegels op. Vanaf het perron gezien moet het licht schuin omhoog. Die weg is langer.</li>
<li><b>Klassiek</b> zou je zeggen: het licht krijgt de snelheid van de klok mee en gaat schuin dus sneller. De tik duurt dan even lang.</li>
<li><b>Maar licht gaat voor iedereen met c.</b> Een langere weg met dezelfde snelheid kost meer tijd.</li></ol>
<p>Vanaf het perron gezien tikt de rijdende klok dus langzamer.</p>
<div data-uh-anim="rl-lichtklok"></div>`,
    meer: `<p>Het effect is wederzijds. Voor de reiziger staat zijn eigen klok stil en rijdt het perron voorbij. Hij ziet dus de klok op het perron langzamer lopen.</p>
<p>Dat lijkt een tegenspraak: wie loopt er nu echt achter? Om twee klokken op verschillende plaatsen te vergelijken, moet je ze <b>tegelijk</b> aflezen. De twee waarnemers zijn het er niet over eens wat 'tegelijk' is.</p>
<div data-uh-anim="rl-wederzijds"></div>`,
    voorkennis: [{ stap: 'c-licht', tekst: 'Stap: Licht', waarom: 'De lichtklok werkt alleen als je weet dat iedere waarnemer dezelfde lichtsnelheid meet.' }]
  },
  'tr-gammafactor': {
    snap: `<p>Waar komt die wortel vandaan? Kijk naar de driehoek die het licht maakt.</p>
<div data-uh-anim="lichtklok-driehoek"></div>
<p>Δt is de tijd van een tik voor wie met de klok meerijdt. Δt' is de tijd van dezelfde tik vanaf het perron.</p>
<p class="uh-som">(c·Δt')² = (v·Δt')² + (c·Δt)²<br>Δt'²·(c² − v²) = c²·Δt²<br>Δt' = Δt / √(1 − v²/c²) = γ·Δt</p>
<p>Een voorbeeld: bij v = 0,6·c is v²/c² = 0,36. Dan is 1 − 0,36 = 0,64 en √0,64 = 0,8. Dus γ = 1/0,8 = 1,25.</p>`,
    meer: `<p>Waarom merk je er in het dagelijks leven niets van? Voor kleine snelheden geldt γ ≈ 1 + v²/(2c²). Bij 100 km/h is dat 1,000 000 000 000 004. Na een rit van een uur loopt je horloge ongeveer 0,000 000 000 015 s achter.</p>
<p>Met heel nauwkeurige klokken tel je het wel. De klokken in gps-satellieten lopen door hun snelheid van 3,9 km/s ongeveer 7 microseconden per dag achter. Het navigatiesysteem rekent daarmee. Doet het dat niet, dan zit je plaats na een dag kilometers fout.</p>
<div data-uh-anim="rl-gps"></div>`,
    voorkennis: [{ naar: '../../wiskunde/pythagoraslab.html?tab=uitleg', tekst: 'Stelling van Pythagoras', waarom: 'De afleiding gebruikt a² + b² = c² in een rechthoekige driehoek.' }]
  },
  'tr-alle-klokken': {
    snap: `<p>Dit is een redenering in stappen. Stel dat het <b>niet</b> waar is.</p>
<ol><li>Stel: alleen de lichtklok loopt in een rijdende trein langzamer. Je horloge loopt gewoon door.</li>
<li>Je legt de lichtklok en je horloge naast elkaar, in een trein zonder ramen.</li>
<li>Lopen ze na een tijd niet meer gelijk, dan weet je dat je beweegt. Je kunt zelfs uitrekenen hoe snel.</li>
<li>Dat mag niet volgens het relativiteitsbeginsel: binnen in de trein kun je een constante snelheid niet meten.</li></ol>
<p>De aanname klopt dus niet. Alles wat tijd meet, loopt even veel langzamer. Het ligt niet aan de klok: het is de <b>tijd zelf</b>.</p>
<div data-uh-anim="rl-klokken"></div>`,
    meer: `<p>Dit is gemeten met gewone klokken. In 1971 vlogen Hafele en Keating met atoomklokken in lijnvliegtuigen de wereld rond, één keer naar het oosten en één keer naar het westen. Daarna vergeleken ze die met klokken die op de grond waren gebleven.</p>
<p>De verschillen waren tientallen tot honderden nanoseconden. Ze klopten met de voorspelling van de relativiteitstheorie. In die voorspelling zit ook het effect van de zwaartekracht op de tijd.</p>
<div data-uh-anim="rl-hafele"></div>`
  },
  'tr-muonen': {
    snap: `<p>'Ze leven langer' is verwarrend. Het muon zelf merkt niets: zijn eigen klok loopt gewoon.</p>
<ol><li>Een muon dat stilstaat, vervalt gemiddeld na een paar miljoenste seconde.</li>
<li>Zelfs met bijna de lichtsnelheid kom je in die tijd nog geen kilometer ver. De muonen ontstaan op 10 km hoogte.</li>
<li>Vanaf de aarde gezien loopt de klok van het muon γ keer zo langzaam. Bij 0,98·c is γ ongeveer 5.</li>
<li>Gemeten met onze klokken duurt het dus vijf keer zo lang voor het muon vervalt. In die tijd komt het vijf keer zo ver.</li></ol>
<p>Daardoor meten we op de grond veel meer muonen dan zonder tijdrek kan.</p>
<div data-uh-anim="rl-muonen"></div>`,
    voorkennis: [{ stap: 'tr-gammafactor', tekst: 'Stap: De gammafactor', waarom: 'Daar zie je hoe je γ uitrekent bij een snelheid.' }]
  },
  'tr-lengtekrimp': {
    snap: `<p>Wie meet wat korter? Onthoud: <b>wat ten opzichte van jou beweegt, is voor jou korter.</b></p>
<ul><li>Voor ons beweegt het muon. De atmosfeer staat stil en is 10 km dik.</li>
<li>Voor het muon staat het muon stil en komt de atmosfeer aanvliegen. Bij γ ≈ 5 is die voor het muon nog maar 10 / 5 = 2 km dik.</li></ul>
<p>Beide verhalen geven dezelfde uitkomst: het muon haalt de grond. Wij zeggen: door tijdrek. Het muon zegt: door lengtekrimp.</p>
<p>De krimp is er alleen in de bewegingsrichting. Het voorwerp wordt ook niet samengedrukt: het gaat om wat een waarnemer meet.</p>
<div data-uh-anim="rl-krimp"></div>`,
    meer: `<p>Lengtekrimp volgt uit hoe je een lengte meet. Van een bewegend voorwerp moet je de voorkant en de achterkant <b>op hetzelfde moment</b> aflezen. Anders is het voorwerp tussen de twee metingen opgeschoven.</p>
<p>Twee waarnemers die ten opzichte van elkaar bewegen, zijn het niet eens over wat 'op hetzelfde moment' is. Daarom vinden ze een andere lengte.</p>
<div data-uh-anim="rl-meten"></div>`,
    voorkennis: [{ stap: 'rt-gelijktijdigheid', tekst: 'Stap: Gelijktijdigheid is relatief', waarom: 'Daar zie je in een diagram waarom twee waarnemers het niet eens zijn over tegelijk.' }]
  },

  /* ---------- Ruimtetijd ---------- */
  'rt-diagram': {
    snap: `<p>Het lijkt op een plaats-tijddiagram, maar de assen zijn verwisseld: de <b>tijd</b> staat hier verticaal.</p>
<ul><li>Elk punt is een <b>gebeurtenis</b>: iets op één plaats en één tijdstip.</li>
<li>Wie stilstaat, blijft op dezelfde x. Dat geeft een verticale lijn.</li>
<li>Wie beweegt, krijgt een schuine lijn. Hoe sneller, hoe platter de lijn.</li>
<li>Licht legt 1 lichtseconde per seconde af. Met deze eenheden is dat precies 45°.</li></ul>
<p>Niets gaat sneller dan licht. Geen enkele baan ligt dus platter dan 45°.</p>
<div data-uh-anim="rl-diagram"></div>`
  },
  'rt-galilei-klopt-niet': {
    snap: `<ol><li>Bij galilei geldt t' = t. Alle gebeurtenissen op één horizontale lijn zijn voor A én voor B gelijktijdig. De x'-as blijft dus horizontaal.</li>
<li>De t'-as is de baan van B. Die kantelt naar de lichtlijn toe.</li>
<li>De gele lichtlijn ligt dan dichter bij de t'-as dan bij de x'-as.</li>
<li>Voor B legt het licht in een seconde dus minder dan een lichtseconde af. B zou c − u meten.</li></ol>
<p>Dat is in strijd met het tweede postulaat. De galileitransformatie kan dus niet kloppen voor licht.</p>
<div data-uh-anim="rl-galileifout"></div>`
  },
  'rt-assen-einstein': {
    snap: `<p><b>Waarom kantelt de x'-as ook?</b> De x'-as bestaat uit alle gebeurtenissen die voor B op t' = 0 plaatsvinden. Voor B zijn die gelijktijdig, voor A niet. Daarom loopt de as voor A schuin.</p>
<p><b>Zo lees je af in een scheef rooster:</b></p>
<ol><li>Ga vanaf ★ evenwijdig aan de x'-as naar de t'-as. Daar lees je <b>t'</b> af.</li>
<li>Ga vanaf ★ evenwijdig aan de t'-as naar de x'-as. Daar lees je <b>x'</b> af.</li></ol>
<p>Lees niet af met horizontale en verticale lijnen. Dan krijg je de x en t van A.</p>
<div data-uh-anim="rl-aflezen"></div>`,
    meer: `<p>De streepjes op de groene assen staan verder uit elkaar dan op de zwarte. Je mag dus niet met een liniaal langs een groene as meten.</p>
<p>Wat voor beide waarnemers wél gelijk is, is het <b>interval</b>: s² = (c·t)² − x². Met c = 1 is dat t² − x². Reken het na voor een gebeurtenis: A en B vinden andere waarden voor x en t, maar dezelfde t² − x².</p>
<div data-uh-anim="rl-interval"></div>`
  },
  'rt-gelijktijdigheid': {
    snap: `<p>Een gedachteproef. Midden in een rijdende wagon gaat een lamp aan. Bekijk het twee keer.</p>
<div data-uh-anim="gelijktijdig-wagon"></div>
<ul><li><b>Voor de reiziger</b> staat de wagon stil. Het licht moet naar voren en naar achteren even ver. Het komt tegelijk aan bij beide wanden.</li>
<li><b>Vanaf het perron</b> rijdt de achterwand het licht tegemoet. De voorwand rijdt ervoor weg. Het licht gaat naar beide kanten met c. Het komt dus eerst bij de achterwand aan.</li></ul>
<p>Niemand vergist zich. 'Tegelijk' hangt af van de waarnemer.</p>
<p>De getallen zijn een voorbeeld: een wagon van 24 m die met 0,6·c rijdt. Een ns is een miljardste seconde. Vanaf het perron is de wagon korter: dat is de lengtekrimp.</p>`,
    meer: `<p>Kan het gevolg dan vóór de oorzaak komen? Nee. De volgorde van twee gebeurtenissen kan alleen omdraaien als ze zo ver uit elkaar liggen dat zelfs licht niet op tijd van de ene naar de andere kan komen. In het diagram ligt hun verbindingslijn dan platter dan 45°.</p>
<p>Zulke gebeurtenissen kunnen elkaar niet beïnvloeden. Kan een signaal wel van de ene naar de andere, dan is iedere waarnemer het eens over wat eerst kwam.</p>
<div data-uh-anim="rl-oorzaak"></div>`
  },
  'rt-lorentz': {
    snap: `<p>Leg de formules naast die van galilei.</p>
<ul><li><b>x' = γ(x − β·t)</b>: hetzelfde als x' = x − u·t, maar dan keer γ.</li>
<li><b>t' = γ(t − β·x)</b>: de tijd van B hangt nu ook af van de <b>plaats</b>. Dat is de relatieve gelijktijdigheid in een formule.</li></ul>
<p>Een voorbeeld met β = 0,6, dus γ = 1,25. Een gebeurtenis ligt voor A bij x = 2 ls en t = 4 s.</p>
<p class="uh-som">x' = 1,25 × (2 − 0,6 × 4) = 1,25 × −0,4 = −0,5 ls<br>t' = 1,25 × (4 − 0,6 × 2) = 1,25 × 2,8 = 3,5 s</p>
<p>Voor B gebeurt het dus 0,5 lichtseconde achter hem, na 3,5 s.</p>
<div data-uh-anim="rl-lorentz"></div>`,
    meer: `<p>Controleer zelf dat licht voor B ook met c gaat. Voor een lichtpuls geldt bij A: x = t (met c = 1). Vul dat in:</p>
<p class="uh-som">x' = γ(t − β·t) = γ(1 − β)·t<br>t' = γ(t − β·t) = γ(1 − β)·t</p>
<p>Dus x' = t'. Ook voor B legt het licht 1 lichtseconde per seconde af. De lorentztransformatie is precies de transformatie die de lichtsnelheid voor iedereen gelijk houdt.</p>
<div data-uh-anim="rl-lichtlijn"></div>`
  },

  /* ---------- Magnetisme, massa en licht ---------- */
  'mm-magnetisme-relatief': { voorkennis: [{ naar: '../magnetische-velden/index.html', tekst: 'Magnetische velden', waarom: 'Daar leer je wat een magnetisch veld doet met een stroomdraad en een geladen deeltje.' }],
    snap: `<p>Dit is de beschrijving die je kent uit de elektriciteitsleer.</p>
<ol><li>Door de draad loopt stroom. Een stroom maakt een magnetisch veld om de draad.</li>
<li>Het losse elektron <b>beweegt</b> door dat veld.</li>
<li>Op een lading die door een magnetisch veld beweegt, werkt de <b>lorentzkracht</b>. Hier wijst die naar de draad.</li></ol>
<p>Let op de voorwaarde in stap 3: de lading moet bewegen. Staat het elektron stil, dan is er geen lorentzkracht. Dat is het probleem van de volgende stap.</p>
<div data-uh-anim="rl-draad"></div>`
  },
  'mm-vanuit-elektron': {
    snap: `<ol><li><b>Vanuit de draad gezien</b> zitten er per meter evenveel positieve ionen als elektronen. De draad is neutraal.</li>
<li><b>Stap over naar het losse elektron.</b> De elektronen in de draad bewegen even snel mee. Voor het losse elektron staan ze stil.</li>
<li>De positieve ionen bewegen nu naar achteren. Bewegende dingen zijn korter: de ionen staan <b>dichter op elkaar</b>.</li>
<li>De elektronen in de draad staan nu stil en staan juist <b>verder uit elkaar</b> dan vanuit de draad gezien.</li>
<li>Per meter is er dus meer positieve dan negatieve lading. De draad trekt het elektron aan.</li></ol>
<p>De kracht is dezelfde. Alleen de naam verschilt: magnetisch voor de een, elektrisch voor de ander.</p>
<div data-uh-anim="rl-meebewegen"></div>`,
    meer: `<p>Elektronen in een stroomdraad bewegen heel langzaam: ongeveer een tiende millimeter per seconde. De gammafactor wijkt dan pas rond de 25e decimaal af van 1.</p>
<p>Toch merk je het effect, als magnetische kracht. Dat komt doordat een draad enorm veel ladingen bevat: ongeveer 10²³ vrije elektronen per kubieke centimeter. En de elektrische kracht is heel sterk. Een onvoorstelbaar klein verschil per lading telt zo op tot een meetbare kracht.</p>
<div data-uh-anim="rl-slak"></div>`,
    voorkennis: [{ stap: 'tr-lengtekrimp', tekst: 'Stap: Lengtekrimp', waarom: 'Deze stap gebruikt dat iets wat beweegt, korter is in de bewegingsrichting.' }]
  },
  'mm-massa-groeit': {
    snap: `<p>Waarom kun je niet gewoon blijven versnellen tot voorbij c?</p>
<ol><li>Een constante kracht geeft elke seconde evenveel <b>impuls</b> erbij: p = F·t. De impuls groeit dus gewoon door.</li>
<li>Klassiek is p = m·v. Dan groeit de snelheid ook gewoon door, tot boven c.</li>
<li>In de relativiteitstheorie is p = γ·m·v. Dicht bij c groeit vooral γ, en bijna niet meer v.</li></ol>
<p>Een voorbeeld: van 0,90·c naar 0,99·c gaat de snelheid met 10 % omhoog. De impuls wordt ruim drie keer zo groot. Het deeltje gedraagt zich alsof het steeds zwaarder wordt.</p>
<div data-uh-anim="rl-impuls"></div>`
  },
  'mm-energie': {
    snap: `<p>Er staan drie energieën door elkaar. Zet ze op een rij.</p>
<table><tbody><tr><th>rustenergie</th><td>m·c²</td><td>heeft een deeltje ook als het stilstaat</td></tr>
<tr><th>totale energie</th><td>γ·m·c²</td><td>rustenergie plus bewegingsenergie</td></tr>
<tr><th>kinetische energie</th><td>(γ − 1)·m·c²</td><td>het verschil tussen die twee</td></tr></tbody></table>
<p>Een voorbeeld: bij v = 0,6·c is γ = 1,25. De kinetische energie is dan 0,25·m·c². De klassieke formule geeft ½·m·(0,6·c)² = 0,18·m·c². Dat is te weinig. Bij lage snelheden is het verschil niet te merken.</p>
<div data-uh-anim="rl-energie"></div>`,
    meer: `<p>Rustenergie betekent dat massa een vorm van energie is. Bij kernreacties zie je dat terug: na een kernsplijting of kernfusie hebben de deeltjes samen iets minder massa dan ervoor. Het verschil is vrijgekomen als energie: E = Δm·c².</p>
<p>Omdat c² zo groot is, levert weinig massa veel energie. De zon straalt elke seconde ongeveer 4 miljoen ton massa weg als licht.</p>
<div data-uh-anim="rl-massa"></div>`
  },
  'mm-fotonen': {
    snap: `<p>Waarom kost het 'oneindig veel' energie? Kijk hoe γ groeit als je steeds dichter bij c komt.</p>
<table><thead><tr><th>snelheid</th><th>γ</th></tr></thead><tbody>
<tr><td>0,9·c</td><td>2,3</td></tr><tr><td>0,99·c</td><td>7,1</td></tr><tr><td>0,999·c</td><td>22</td></tr><tr><td>0,9999·c</td><td>71</td></tr></tbody></table>
<p>Elke 9 erbij maakt γ ruim drie keer zo groot. De energie γ·m·c² groeit mee. Je komt steeds dichter bij c, maar er is geen eindige hoeveelheid energie waarmee je c bereikt.</p>
<div data-uh-anim="rl-negens"></div>`,
    meer: `<p>Een foton heeft geen rustmassa, maar wel energie en impuls. Daarvoor geldt <b>E = p·c</b>.</p>
<p>Voor alle deeltjes samen geldt: <b>E² = (p·c)² + (m·c²)²</b>. Vul je m = 0 in, dan krijg je de formule voor het foton. Vul je p = 0 in, dan krijg je de rustenergie E = m·c².</p>
<p>Doordat licht impuls heeft, oefent het een kleine druk uit. Een zonnezeil gebruikt die druk om een ruimtesonde voort te duwen.</p>
<div data-uh-anim="rl-zonnezeil"></div>`
  },

  vervolg: [
    { naar: '../kern-deeltjesprocessen/index.html', tekst: 'Kern- en deeltjesprocessen', waarom: 'Daar reken je met E = m·c² aan het massaverschil bij kernreacties.' },
    { naar: '../quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Daar ga je verder met fotonen: licht als deeltje met energie.' }
  ]
};

/* ---------- animatie: de driehoek van de lichtklok (bij De gammafactor) ----------
   Vereenvoudigd: één heenweg van het licht (een halve tik), getekend voor v ≈ 0,8·c. Het lichtpuntje gaat in beide
   delen even snel over het scherm: dat is het tweede postulaat. */
const INKT = '#16233b', VAK = '#c2410c', LICHT = '#f0b41e', GRIJS = '#5b6578';
const deel = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const spiegels = x => `<rect x="${x - 22}" y="34" width="44" height="6" fill="${INKT}"/><rect x="${x - 22}" y="200" width="44" height="6" fill="${INKT}"/>`;
const tekst = (x, y, s, kleur = INKT, anker = 'middle') => `<text x="${x}" y="${y}" font-size="16" font-weight="700" fill="${kleur}" text-anchor="${anker}" font-family="inherit">${s}</text>`;
window.UitlegHulp.animaties['lichtklok-driehoek'] = {
  duur: 14000, fasen: 5, naam: 'Een lichtklok die stilstaat en een lichtklok die beweegt. Het licht tekent een rechthoekige driehoek.',
  teken(t) {
    const a = deel(t, 0.04, 0.20), b = deel(t, 0.28, 0.536);           // a: recht omhoog, b: schuin (even snel over het scherm)
    const kx = 120 + 200 * b;                                           // plaats van de bewegende klok
    const lab = [deel(t, 0.58, 0.62), deel(t, 0.68, 0.72), deel(t, 0.78, 0.82), deel(t, 0.9, 0.94)];
    let s = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg">`;
    /* stilstaande klok links */
    s += spiegels(50) + `<line x1="50" y1="200" x2="50" y2="${200 - 160 * a}" stroke="${LICHT}" stroke-width="4"/>`;
    if (a < 1) s += `<circle cx="50" cy="${200 - 160 * a}" r="6" fill="${LICHT}" stroke="${INKT}" stroke-width="1.5"/>`;
    if (a >= 1) s += tekst(50, 228, 'c·Δt') + tekst(50, 24, 'staat stil', GRIJS);
    /* bewegende klok */
    if (t >= 0.24) {
      s += `<g opacity=".25">${spiegels(120)}</g>` + spiegels(kx);
      s += `<line x1="120" y1="200" x2="${120 + 200 * b}" y2="${200 - 160 * b}" stroke="${VAK}" stroke-width="4"/>`;
      if (b < 1) s += `<circle cx="${120 + 200 * b}" cy="${200 - 160 * b}" r="6" fill="${LICHT}" stroke="${INKT}" stroke-width="1.5"/>`;
      if (b > 0) s += `<line x1="120" y1="214" x2="${kx}" y2="214" stroke="${INKT}" stroke-width="2" stroke-dasharray="5 4"/>`;
      if (t < 0.58) s += tekst(kx, 24, 'beweegt →', GRIJS);
    }
    if (lab[0] > 0) s += tekst(220, 234, "v·Δt'");
    if (lab[1] > 0) s += `<line x1="320" y1="200" x2="320" y2="40" stroke="${INKT}" stroke-width="2" stroke-dasharray="5 4"/>` + tekst(328, 124, 'c·Δt', INKT, 'start');
    if (lab[2] > 0) s += tekst(206, 108, "c·Δt'", VAK, 'end');
    if (lab[3] > 0) s += `<path d="M306 200v-14h14" fill="none" stroke="${INKT}" stroke-width="2"/>`;
    s += '</svg>';
    const zin = t < 0.24 ? 'De klok staat stil. Het licht gaat recht omhoog. De weg is c·Δt.'
      : t < 0.58 ? 'De klok beweegt naar rechts. Het licht gaat even snel, maar moet schuin omhoog. Die weg is langer.'
      : t < 0.9 ? "In de tijd Δt' schuift de klok v·Δt' op. Het licht legt de schuine zijde c·Δt' af. De hoogte is nog steeds c·Δt."
      : "Een rechthoekige driehoek: (c·Δt')² = (v·Δt')² + (c·Δt)². Getekend is één heenweg, bij ongeveer 0,8·c.";
    return { svg: s, tekst: zin };
  }
};

/* ---------- animatie: de lamp midden in de wagon (bij Gelijktijdigheid is relatief) ----------
   Het rekenmodel en de tekening staan in gelijktijdigheid.js; de tijden zijn vastgelegd in bronnen/tests/gelijktijdigheid.test.mjs. */
gelijktijdigAnimatie('gelijktijdig-wagon');
