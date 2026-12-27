/* Spectroscopie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js.
   De voorbeelden zijn stoffen die niet in de lijst van het lab staan: zo verklapt de hulp geen antwoord uit Oefenen. */
import { splitsAnimatie } from './splitsing.js';

/* Animatie bij de n+1-regel. Het rekenmodel en de tekening staan in splitsing.js; de verhoudingen zijn
   vastgelegd in bronnen/tests/splitsing-nmr.test.mjs. */
splitsAnimatie('buren-splitsen');

export const HULP = {
  'sp-nmr': {
    snap: `<p>Je ziet de kern zelf niet. Je ziet alleen bij welke frequentie hij radiogolven opneemt. Loop het zo na:</p>
<ol><li>Rond elke H-kern zitten elektronen. Die schermen het magneetveld een beetje af.</li>
<li>Veel elektronen om de kern: de kern voelt een zwakker veld. Het signaal komt <b>rechts</b>, bij lage ppm.</li>
<li>Weinig elektronen om de kern: de kern voelt een sterker veld. Het signaal komt <b>links</b>, bij hoge ppm.</li></ol>
<p>Uit één spectrum lees je vier dingen af: hoeveel signalen er zijn, waar ze liggen, hoe groot ze zijn en in hoeveel pieken ze splitsen. De volgende stappen nemen ze één voor één.</p>`,
    meer: `<p><b>Waarom ppm en geen hertz?</b> Het verschil in frequentie met TMS hangt af van het apparaat. Een sterkere magneet geeft een groter verschil. Daarom deel je door de werkfrequentie van het apparaat.</p>
<p class="uh-som">Apparaat van 300 MHz: het signaal ligt 600 Hz van TMS. 600 Hz : 300 MHz = 2,0 ppm.<br>Apparaat van 500 MHz: hetzelfde H-atoom ligt 1000 Hz van TMS. 1000 Hz : 500 MHz = 2,0 ppm.</p>
<p>Zo geeft elk apparaat dezelfde δ. ppm betekent <i>parts per million</i>: miljoenste delen.</p>
<p>TMS, Si(CH₃)₄, is een handige nulstreep. De twaalf H-atomen zijn gelijkwaardig en sterk afgeschermd. Ze geven één scherp signaal, rechts van bijna alle andere.</p>`
  },
  'sp-gelijkwaardig': {
    snap: `<p>Twijfel je of twee H-atomen gelijkwaardig zijn? Doe dan deze proef in gedachten: vervang er één door Cl en kijk welke stof je krijgt.</p>
<p>Voorbeeld: propaan, CH₃–CH₂–CH₃.</p>
<ul><li>Een H van de linker CH₃ vervangen geeft 1-chloorpropaan. Een H van de rechter CH₃ ook. Dezelfde stof, dus die zes H-atomen zijn gelijkwaardig.</li>
<li>Een H van de middelste CH₂ vervangen geeft 2-chloorpropaan. Een andere stof, dus dit is een andere soort H.</li></ul>
<p>Propaan heeft acht H-atomen, maar twee soorten: twee signalen.</p>
<p>De drie H-atomen van één CH₃-groep zijn altijd gelijkwaardig. De groep draait zo snel dat ze voortdurend van plek wisselen.</p>`,
    meer: `<p>Symmetrie kan het aantal signalen sterk verkleinen. Cyclohexaan heeft twaalf H-atomen en geeft bij kamertemperatuur één signaal. De ring klapt zo snel om dat het apparaat alleen een gemiddelde ziet.</p>
<p>Er is één geval waarmee dit lab niet rekent. De twee H-atomen van een CH₂-groep naast een stereocentrum zijn <b>niet</b> gelijkwaardig. Vervang je de ene of de andere door Cl, dan krijg je twee diastereomeren. Zulke H-atomen heten diastereotoop. Ze kunnen elk een eigen signaal geven en splitsen elkaar dan ook.</p>`,
    voorkennis: [{ naar: '../stereolab/index.html', tekst: 'Stereochemie', waarom: 'Daar oefen je met spiegelvlakken in een molecuul. Een spiegelvlak maakt H-atomen gelijkwaardig.' }]
  },
  'sp-integratie': {
    snap: `<p>De integratie geeft een <b>verhouding</b>. Met de molecuulformule maak je er echte aantallen van:</p>
<ol><li>Tel de getallen van de verhouding op.</li>
<li>Deel het aantal H-atomen uit de formule door die som.</li>
<li>Vermenigvuldig elk getal van de verhouding met de uitkomst.</li></ol>
<p>Voorbeeld: 3,3-dimethylbutaan-2-on, CH₃COC(CH₃)₃, met formule C₆H₁₂O. De integratie is 3 : 1.</p>
<p class="uh-som">3 + 1 = 4 &nbsp;·&nbsp; 12 H : 4 = 3 &nbsp;·&nbsp; dus 9 H en 3 H</p>
<p>De 9 H zijn de drie CH₃-groepen aan één C-atoom (rond 1,1 ppm). De 3 H zijn de CH₃ naast C=O (rond 2,1 ppm).</p>
<p>Dit lab noemt de verhouding steeds <b>van rechts naar links</b> in het spectrum: van lage naar hoge ppm.</p>`,
    meer: `<p>Een echt apparaat tekent de integratie als een <b>trapje</b> over het spectrum. Bij elk signaal gaat de lijn een stuk omhoog. De hoogte van die trede is de oppervlakte van het signaal.</p>
<p>Je meet dus nooit precies hele getallen. Je vindt bijvoorbeeld 2,9 : 9,2 en rondt af naar 3 : 9. Een afwijking van ongeveer tien procent is gewoon.</p>
<p>H-atomen aan O geven vaak een breed, laag signaal. Daar is de integratie het minst betrouwbaar.</p>`
  },
  'sp-ligging': {
    snap: `<p>Bouw het op in drie denkstappen:</p>
<ol><li>Elektronen om een H-kern schermen het magneetveld af.</li>
<li>Een elektronegatief atoom in de buurt trekt die elektronen een stukje weg.</li>
<li>Minder afscherming betekent: hogere ppm, dus verder naar links.</li></ol>
<p>Het effect neemt snel af met de afstand. Alleen het atoom op het <b>eigen</b> C-atoom telt echt mee. Daarom vraagt de tabel steeds: wat zit er aan het C-atoom van deze H?</p>
<p>Voorbeeld: in 1-chloorbutaan ligt de CH₂ aan Cl bij ongeveer 3,5 ppm. De CH₃ aan het andere eind merkt niets meer van Cl en ligt bij 0,9 ppm, net als in een gewoon alkaan.</p>`,
    meer: `<p><b>Het effect telt op.</b> Meer elektronegatieve atomen aan hetzelfde C-atoom geven een hogere ppm: CH₃Cl 3,1 ppm, CH₂Cl₂ 5,3 ppm en CHCl₃ 7,3 ppm.</p>
<p><b>Niet alles is elektronegativiteit.</b> De H-atomen aan een benzeenring liggen bij 6,5–8 ppm, veel hoger dan je van een C-atoom zou verwachten. In het magneetveld gaan de π-elektronen van de ring rondlopen: de <b>ringstroom</b>. Die stroom maakt zelf een klein magneetveld. Buiten de ring, waar de H-atomen zitten, versterkt dat het grote veld. De H-kernen voelen dus een sterker veld.</p>
<p>Bij een aldehyde werken twee dingen samen: het veld van de π-elektronen van C=O en het zuigende O-atoom. Daarom ligt die H zo hoog.</p>`
  },
  'sp-splitsing': {
    snap: `<p>Kijk vanuit één H-atoom naar zijn buren. Elke buur-H is een magneetje dat met het grote veld mee kan staan of ertegenin.</p>
<ul><li><b>Eén buur:</b> twee mogelijkheden (mee of tegen). Twee even grote pieken.</li>
<li><b>Twee buren:</b> mee-mee, mee-tegen, tegen-mee, tegen-tegen. De twee middelste geven hetzelfde veld. Drie pieken, 1 : 2 : 1.</li></ul>
<div data-uh-anim="buren-splitsen"></div>
<p>Voorbeeld: 1,1-dichloorethaan, CH₃–CHCl₂. De CH₃ heeft één buur: een doublet. De CH heeft drie buren: een kwartet.</p>
<p>Let op: je telt de H-atomen op het <b>buur</b>-C-atoom, niet die van de groep zelf.</p>`,
    meer: `<p>De afstand tussen twee pieken van één signaal heet de <b>koppelingsconstante J</b>. Je geeft haar in hertz. Voor H-atomen op twee naburige C-atomen in een keten die vrij kan draaien is J ongeveer 6 tot 8 Hz.</p>
<p>Twee dingen maken J bruikbaar:</p>
<ul><li>J is <b>wederzijds</b>. Splitst A het signaal van B met 7 Hz, dan splitst B dat van A ook met 7 Hz. Zo vind je welke signalen bij buren horen.</li>
<li>J hangt <b>niet</b> af van de sterkte van de magneet. De verschuiving in hertz wel. Op een sterker apparaat liggen de signalen dus verder uit elkaar, terwijl de pieken binnen een signaal even dicht bij elkaar blijven. Het spectrum wordt overzichtelijker.</li></ul>`
  },
  'sp-geen-splitsing': {
    snap: `<p>Bij elk van de drie gevallen een voorbeeld:</p>
<ul><li><b>Gelijkwaardig.</b> In 1,2-dichloorethaan, Cl–CH₂–CH₂–Cl, zijn de vier H-atomen gelijkwaardig. Ze zijn buren, maar je ziet één singlet.</li>
<li><b>Te ver weg.</b> In methoxyethaan, CH₃–O–CH₂–CH₃, zit er een O tussen de CH₃ links en de CH₂. Er zit geen H op een buur-C-atoom: die CH₃ is een singlet.</li>
<li><b>H aan O.</b> In methanol, CH₃–OH, springt de H van O–H voortdurend over naar een ander molecuul. De CH₃ ziet daardoor geen vaste buur. Je ziet twee singlets; dat van O–H is breed.</li></ul>
<p>De vuistregel: splitsing zie je tussen <b>verschillende</b> H-atomen op <b>naburige C-atomen</b>.</p>`,
    meer: `<p>Het uitwisselen van de H aan O kun je gebruiken en ook stilzetten.</p>
<ul><li><b>Schudden met D₂O.</b> Voeg een druppel zwaar water toe. De H van O–H wisselt met D. Deuterium geeft geen signaal in een ¹H-spectrum, dus het O–H-signaal verdwijnt. Zo bewijs je welk signaal bij O–H hoort.</li>
<li><b>Heel zuiver of heel koud.</b> In een zeer droog, zuurvrij monster gaat de uitwisseling langzaam. Dan koppelt de H van O–H wél met de H-atomen op het C-atoom ernaast, en krijgt ook dat signaal extra pieken.</li></ul>
<p>Dezelfde uitwisseling maakt het signaal breed: de H zit steeds even in een iets andere omgeving.</p>`
  },
  'sp-benadering': {
    snap: `<p>De n+1-regel geldt eigenlijk alleen voor buren die allemaal <b>gelijkwaardig</b> zijn. Zijn er twee soorten buren, dan splits je in twee rondes:</p>
<ol><li>De drie H-atomen van de CH₃ splitsen het signaal in 3 + 1 = 4 pieken.</li>
<li>De twee H-atomen van de andere CH₂ splitsen elk van die pieken nog eens in 2 + 1 = 3.</li></ol>
<p class="uh-som">4 × 3 = 12 pieken</p>
<p>Zijn de twee koppelingen even groot, dan vallen veel van die twaalf pieken op elkaar. Er blijven er zes over: precies wat n + 1 = 5 + 1 voorspelt. In een keten die vrij draait zijn de koppelingen bijna gelijk. Daarom werkt de regel daar goed genoeg.</p>`,
    meer: `<p>Zijn de koppelingen duidelijk <b>verschillend</b>, dan zie je de twee rondes los van elkaar. Dat gebeurt bij H-atomen aan een C=C-binding, want die binding draait niet.</p>
<p>Een H aan C=C koppelt met een H aan de overkant met ongeveer 12–18 Hz (trans) of 6–12 Hz (cis). Heeft één H twee verschillende buren, bijvoorbeeld één trans en één cis, dan krijg je eerst twee pieken ver uit elkaar, en elk daarvan splitst in twee pieken dichter bij elkaar. Dat zijn vier even hoge pieken: een <b>doublet van doubletten</b>.</p>
<p>Een triplet herken je aan 1 : 2 : 1. Vier even hoge pieken zijn dus nooit een gewoon kwartet (1 : 3 : 3 : 1).</p>`,
    voorkennis: [{ stap: 'sp-splitsing', tekst: 'Splitsing: de n+1-regel', waarom: 'Daar zie je hoe elke buur een lijn in tweeën splitst en waarom lijnen samenvallen.' }]
  },
  'sp-ir': {
    snap: `<p>Zie een binding als twee atomen met een veer ertussen. In het model rechts zie je de binding trillen. Hoe snel zo’n veer trilt, hangt af van twee dingen:</p>
<ul><li><b>Hoe sterk de binding is.</b> Sterker betekent sneller trillen, dus een hoger golfgetal. C≡C ligt bij 2100–2260 cm⁻¹, C=C bij 1640–1680 cm⁻¹.</li>
<li><b>Hoe zwaar de atomen zijn.</b> Lichter betekent sneller. Een binding met het lichte H-atoom (C–H, O–H) ligt daarom helemaal links, boven 2800 cm⁻¹.</li></ul>
<p>Het spectrum laat zien hoeveel straling er <b>door</b> het monster komt. Waar de stof absorbeert, komt er minder door. Daarom wijst een band naar beneden: een dal.</p>`,
    meer: `<p>Het golfgetal is het aantal golven per centimeter: 1 gedeeld door de golflengte. Het is recht evenredig met de frequentie en dus met de energie.</p>
<p class="uh-som">C=O van een keton: 1715 cm⁻¹<br>golflengte = 1 : 1715 cm = 5,83 µm<br>frequentie = 3,00 · 10¹⁰ cm/s × 1715 cm⁻¹ = 5,1 · 10¹³ Hz</p>
<p>Die binding trilt dus ongeveer 51 biljoen keer per seconde.</p>
<p><b>Niet elke trilling zie je.</b> Een binding absorbeert alleen als de trilling de ladingsverdeling (het dipoolmoment) verandert. De C≡C in het symmetrische but-2-yn geeft daarom geen band. Om dezelfde reden absorberen N₂ en O₂ uit de lucht niet. CO₂ en waterdamp doen dat wel.</p>`
  },
  'sp-ir-banden': {
    snap: `<p>Lees een IR-spectrum in een vaste volgorde. Je hoeft maar op twee plekken te kijken.</p>
<ol><li><b>Rond 1700 cm⁻¹:</b> staat daar een sterke, scherpe band? Dan is er een C=O.</li>
<li><b>Tussen 2500 en 3650 cm⁻¹:</b> staat daar een brede band? Dan is er een O–H. Ligt hij boven 3400, dan is het een alcohol.</li>
<li><b>Allebei, en loopt de brede band van 2500 tot 3100 cm⁻¹,</b> over de C–H-banden heen? Dan is het een carbonzuur.</li></ol>
<p>Geen van beide: dan is het geen alcohol, zuur, aldehyde, keton of ester.</p>
<p>De precieze plek van C=O (1710, 1715, 1730 of 1735) gebruik je pas daarna, en altijd samen met de rest. Tien cm⁻¹ verschil is te weinig om er alleen op te vertrouwen.</p>`,
    meer: `<p><b>Waarom is O–H breed?</b> O–H-groepen vormen waterstofbruggen. Elke brug is net iets korter of langer. Een sterke brug verzwakt de O–H-binding een beetje, dus die trilt iets langzamer. Al die net verschillende bindingen samen geven één brede band. Carbonzuren vormen paren met twee waterstofbruggen: daar is de band het breedst.</p>
<p><b>Waarom verlaagt conjugatie het golfgetal?</b> Zit C=O naast een benzeenring of een C=C, dan zijn de π-elektronen over meer atomen verdeeld. De C=O-binding krijgt een beetje het karakter van een enkele binding. Een zwakkere veer trilt langzamer: 20 tot 30 cm⁻¹ lager.</p>`,
    voorkennis: [{ stap: 'sp-ir', tekst: 'Wat meet IR?', waarom: 'Daar staat waarom een sterkere binding een hoger golfgetal geeft.' }]
  },
  'sp-samen': {
    snap: `<p>Werk altijd in dezelfde volgorde. Voorbeeld: twee stoffen met de formule C₂H₄Cl₂.</p>
<ol><li><b>Schrijf de mogelijke structuren op.</b> 1,1-dichloorethaan (CH₃–CHCl₂) en 1,2-dichloorethaan (Cl–CH₂–CH₂–Cl).</li>
<li><b>Tel per structuur de signalen.</b> De eerste heeft twee soorten H, de tweede één.</li>
<li><b>Voorspel integratie en splitsing.</b> De eerste: 3 H als doublet en 1 H als kwartet. De tweede: 4 H als singlet.</li>
<li><b>Vergelijk met het gemeten spectrum.</b> Eén singlet? Dan is het 1,2-dichloorethaan.</li></ol>
<p>IR helpt hier niet: beide stoffen hebben dezelfde bindingen. Dat is vaak zo bij isomeren. IR zegt welke groepen er zijn, NMR hoe ze aan elkaar zitten.</p>`,
    meer: `<p>Uit de molecuulformule haal je nog iets vóór je naar een spectrum kijkt: het aantal ringen en dubbele bindingen samen. Dat heet de <b>onverzadigingsgraad</b>.</p>
<p class="uh-som">onverzadigingsgraad = (2 · C + 2 − H) : 2<br>C₄H₈O₂: (2 · 4 + 2 − 8) : 2 = 1</p>
<p>Eén dus: dat is de C=O van de ester. Er is geen ring en geen C=C.</p>
<p>Zuurstof tel je niet mee. Een halogeen tel je als een H. Een benzeenring telt voor vier: één ring en drie dubbele bindingen. Kom je op vier of meer en zie je signalen bij 6,5–8 ppm, denk dan aan een aromaat.</p>`
  },
  vervolg: [
    { naar: '../../scheikunde/analyse/index.html', tekst: 'Analysetechnieken', waarom: 'Massaspectrometrie en chromatografie: twee andere manieren om een stof te herkennen.' },
    { naar: '../../natuurkunde/spectrumlab/index.html', tekst: 'Spectrum van waterstof', waarom: 'Ook daar neemt een deeltje alleen straling op met precies de goede energie.' },
    { naar: '../aromatische-substitutie/index.html', tekst: 'Aromatische substitutie', waarom: 'Daar zie je waar de π-elektronen vandaan komen die de ringstroom geven.' }
  ]
};
