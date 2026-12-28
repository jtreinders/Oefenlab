/* Kern- en deeltjesprocessen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import './hulpbeelden.js';
import '../../gedeeld/uitleghulp.js';
import { annihilatieAnimatie } from './annihilatie.js';

export const HULP = {
  /* ---------- Deeltjes zien ---------- */
  'dz-bellenvat': {
    snap: `<p>Een deeltje zelf kun je niet zien. Het is veel te klein. Je ziet alleen wat het achterlaat.</p>
<p>Vergelijk het met een vliegtuig hoog in de lucht. Het vliegtuig is een stipje, maar de witte streep erachter zie je goed.</p>
<ol><li>Een geladen deeltje vliegt door de vloeistof.</li>
<li>Zijn lading trekt of duwt aan de elektronen van de atomen waar het langs komt. Sommige elektronen worden losgerukt. Het atoom is dan een ion. Dat is <b>ioniseren</b>.</li>
<li>De vloeistof staat op het punt te gaan koken. Bij elk ion ontstaat een belletje.</li>
<li>De rij belletjes is het spoor.</li></ol>
<p>Een deeltje zonder lading trekt nergens aan. Er ontstaan geen ionen en dus geen belletjes.</p>
<div data-uh-anim="kd-streep"></div>`,
    meer: `<p>Elk ion dat het deeltje maakt, kost het een beetje energie. Het deeltje gaat dus steeds langzamer. Dat zie je in het spoor.</p>
<ul><li>In een magneetveld is de baan een cirkel. Een langzamer deeltje maakt een kleinere cirkel. Het spoor wordt daardoor een spiraal naar binnen.</li>
<li>Een langzaam deeltje blijft langer in de buurt van elk atoom. Het maakt meer ionen per centimeter. Het spoor wordt naar het eind toe dikker.</li></ul>
<p>Een onderzoeker leest dus veel af aan een foto: de kromming, de dikte en de lengte van een spoor. Daarmee is vaak te bepalen welk deeltje het was.</p>
<p>Bij Vrij proberen kun je het energieverlies aan- en uitzetten.</p>
<div data-uh-anim="kd-spiraal"></div>`
  },
  'dz-lorentzkracht': {
    snap: `<p>“Loodrecht op de snelheid” betekent: de kracht duwt opzij. Ze duwt niet naar voren en niet naar achteren.</p>
<ul><li>Een kracht naar voren maakt iets sneller.</li>
<li>Een kracht naar achteren maakt iets langzamer.</li>
<li>Een kracht opzij verandert alleen de <b>richting</b>.</li></ul>
<p>Het deeltje gaat dus even hard door, maar maakt een bocht. De kracht draait mee en blijft opzij duwen. Zo ontstaat een cirkel. Een steen die je aan een touw rondslingert, doet hetzelfde.</p>
<p><b>De linkerhandregel:</b> vang de veldlijnen op in je handpalm en wijs met je vingers in de richting van de stroom. Je duim wijst de kracht aan. Let op bij een negatief deeltje: de stroomrichting is dan tegengesteld aan de beweging.</p>
<div data-uh-anim="kd-opzij"></div>`,
    meer: `<p>Omdat de lorentzkracht altijd loodrecht op de beweging staat, verricht ze geen arbeid. Ze kan een deeltje dus niet sneller of langzamer maken.</p>
<p>Dat verklaart de taakverdeling in een versneller.</p>
<div class="tabelvak"><table><thead><tr><th>veld</th><th>wat het doet</th></tr></thead><tbody>
<tr><td>elektrisch veld</td><td>versnellen: het geeft energie</td></tr>
<tr><td>magnetisch veld</td><td>sturen: het buigt de baan</td></tr></tbody></table></div>
<p>Beweegt een deeltje precies langs de veldlijnen, dan is er geen lorentzkracht. Beweegt het schuin, dan draait het rondjes en schuift het tegelijk op langs de veldlijn. De baan is een kurkentrekker.</p>
<p>Zo vangt het magneetveld van de aarde geladen deeltjes van de zon in. Ze spiralen naar de polen en veroorzaken daar het poollicht.</p>
<div data-uh-anim="kd-kurkentrekker"></div>`
  },
  'dz-straal': {
    snap: `<p>De formule lees je zo:</p>
<ul><li>Een zwaarder of sneller deeltje is moeilijker af te buigen. De cirkel wordt <b>groter</b>.</li>
<li>Een sterker veld of een grotere lading buigt harder. De cirkel wordt <b>kleiner</b>.</li></ul>
<p>Een voorbeeld: een proton met een snelheid van 3,0 × 10⁶ m/s in een veld van 0,50 T.</p>
<p class="uh-som">r = m·v/(B·q) = 1,673 × 10⁻²⁷ × 3,0 × 10⁶ : (0,50 × 1,602 × 10⁻¹⁹) = 0,063 m</p>
<p>Dat is een cirkel met een straal van 6,3 cm.</p>
<p>Je kunt de formule ook andersom gebruiken. Meet de straal op een foto. Ken je het veld en het soort deeltje, dan volgt de snelheid.</p>
<div data-uh-anim="kd-straal"></div>`,
    meer: `<p>Kijk nog eens naar de formule. Boven de streep staat m·v. Dat is de <b>impuls</b> van het deeltje.</p>
<p class="uh-som">p = m·v = B·q·r</p>
<p>De straal van een spoor geeft dus eigenlijk de impuls. Dat is handig, want deze vorm blijft ook kloppen bij snelheden dicht bij de lichtsnelheid. De formule ½·m·v² voor de energie doet dat niet.</p>
<p>Hetzelfde principe zit in een massaspectrometer. Daarin gaan ionen met dezelfde snelheid en lading door een magneetveld. Zware ionen maken een grotere bocht dan lichte. Ze komen op een andere plek op de detector terecht. Zo scheid je isotopen van elkaar.</p>
<div data-uh-anim="kd-massaspectrometer"></div>`
  },
  'dz-paarproductie': {
    snap: `<p>Op de foto lijkt er iets uit het niets te ontstaan: twee sporen die op één punt beginnen, in de vorm van een V.</p>
<ol><li>Het foton komt aan. Het heeft geen lading en laat dus geen spoor achter.</li>
<li>Vlak bij een kern verdwijnt het foton. Er ontstaan twee deeltjes.</li>
<li>Die twee hebben wel lading. Vanaf dat punt zie je sporen.</li></ol>
<p>De twee sporen krommen elk een andere kant op. Daaraan zie je dat de ladingen tegengesteld zijn.</p>
<p>De energie van het foton is omgezet in de massa van de twee deeltjes. Het foton moet daarvoor genoeg energie hebben: minstens twee keer 0,511 MeV. Wat het meer heeft, krijgen de deeltjes mee als bewegingsenergie.</p>
<div data-uh-anim="kd-paar"></div>`,
    meer: `<p>Het omgekeerde bestaat ook. Komt een positron een elektron tegen, dan verdwijnen ze allebei. Hun massa wordt omgezet in fotonen. Dat heet <b>annihilatie</b>.</p>
<p>Een ziekenhuis gebruikt dat bij een PET-scan.</p>
<ol><li>De patiënt krijgt een stof ingespoten die positronen uitzendt.</li>
<li>Een positron komt in het lichaam binnen een millimeter een elektron tegen.</li>
<li>Er ontstaan twee fotonen van elk 0,511 MeV. Ze vliegen in tegengestelde richting weg.</li>
<li>Een ring van detectoren om de patiënt vangt de twee fotonen tegelijk op.</li></ol>
<p>De plek van de annihilatie ligt op de lijn tussen die twee detectoren. Uit miljoenen van zulke lijnen rekent een computer een beeld uit.</p>
<div data-uh-anim="kd-pet"></div>`
  },
  'dz-detectoren': {
    snap: `<p>Een moderne detector is opgebouwd als een ui, in lagen rond het botsingspunt. Elke laag meet iets anders.</p>
<div class="tabelvak"><table><thead><tr><th>laag</th><th>meet</th><th>hoe?</th></tr></thead><tbody>
<tr><td>spoorkamer (binnenin)</td><td>baan</td><td>een rij signaaltjes langs de baan</td></tr>
<tr><td>calorimeter (midden)</td><td>energie</td><td>het deeltje stopt en geeft alles af</td></tr>
<tr><td>muonkamer (buiten)</td><td>muon</td><td>alleen muonen komen zo ver</td></tr></tbody></table></div>
<p>In de spoorkamer staat een magneetveld. De baan is daar krom. Uit de kromming volgen de lading en de impuls, net als in het bellenvat.</p>
<p>Door de metingen van alle lagen te combineren weet je welk deeltje het was.</p>
<div data-uh-anim="kd-ui"></div>`,
    meer: `<p>Een bellenvat maakte een paar foto’s per seconde. Mensen bekeken die foto’s één voor één. Bij een moderne versneller kan dat niet meer.</p>
<p>In de LHC kruisen de bundels elkaar veertig miljoen keer per seconde. Alles opslaan is onmogelijk. En bijna alle botsingen zijn gewone botsingen die al lang begrepen zijn.</p>
<p>Daarom heeft elke detector een <b>trigger</b>: snelle elektronica die binnen een fractie van een seconde beslist of een botsing interessant is.</p>
<ul><li>Is er een deeltje met heel veel energie?</li>
<li>Is er een muon?</li>
<li>Ontbreekt er energie?</li></ul>
<p>Van de miljoenen botsingen per seconde worden er ongeveer duizend bewaard. De rest is voorgoed weg. Een fout in de trigger kan dus een ontdekking kosten.</p>
<div data-uh-anim="kd-trigger"></div>`
  },

  /* ---------- Versnellers en kosmische straling ---------- */
  'vk-kosmisch': {
    snap: `<p>Denk aan de eerste stoot bij biljart: één snelle bal knalt op een groep ballen, en ze vliegen alle kanten op.</p>
<ol><li>Een proton uit de ruimte komt met enorme energie de dampkring binnen.</li>
<li>Op vijftien tot twintig kilometer hoogte botst het op de kern van een stikstof- of zuurstofatoom.</li>
<li>Bij die botsing ontstaan nieuwe deeltjes. De energie van het proton wordt omgezet in massa.</li>
<li>Die nieuwe deeltjes botsen zelf ook weer, of vallen uit elkaar. Het worden er steeds meer.</li></ol>
<p>Zo ontstaat uit één deeltje een hele regen. Een deel haalt de grond.</p>
<p>Je merkt er niets van, maar elke seconde gaan er zulke deeltjes door je lichaam.</p>
<div data-uh-anim="kd-regen"></div>`,
    meer: `<p>Op zeeniveau bestaat de regen vooral uit muonen. Door elke vierkante centimeter gaat er ongeveer één per minuut.</p>
<p>Dat is vreemd. Een muon valt gemiddeld al na 2,2 miljoenste seconde uit elkaar. Zelfs met bijna de lichtsnelheid kom je in die tijd maar ongeveer 660 meter ver. De muonen ontstaan op vijftien kilometer hoogte. Ze zouden de grond nooit moeten halen.</p>
<p>Toch halen ze die. De verklaring komt uit de relativiteitstheorie. Voor een deeltje dat zo snel gaat, loopt de tijd langzamer, gezien vanaf de aarde. Het muon leeft voor ons veel langer dan 2,2 miljoenste seconde.</p>
<p>De muonen op de grond zijn een dagelijks bewijs dat tijdrek bestaat.</p>
<div data-uh-anim="kd-muon"></div>`,
    voorkennis: [{ naar: '../relativiteit/index.html', tekst: 'Relativiteit', waarom: 'Daar reken je uit hoeveel langer een snel muon leeft.' }]
  },
  'vk-linac': {
    snap: `<p>Denk aan iemand op een schommel die je steeds op het goede moment een duwtje geeft.</p>
<ul><li><b>In een spleet</b> staat een spanning U tussen twee buizen. Het deeltje wordt daar versneld en krijgt een energie q·U erbij.</li>
<li><b>In een buis</b> is geen veld. Het deeltje vliegt er met constante snelheid doorheen.</li></ul>
<p>Terwijl het deeltje in de buis zit, keert de spanning om. Bij de volgende spleet staat ze daardoor weer goed om te versnellen.</p>
<p>Een voorbeeld: een proton gaat door 5 spleten met elk 200 kV. Het krijgt 5 × 200 keV = 1000 keV, dus 1,0 MeV.</p>
<p>Het omkeren van de spanning duurt steeds even lang. Een sneller deeltje legt in die tijd meer af. Daarom is elke buis langer dan de vorige.</p>
<div data-uh-anim="kd-linac"></div>`,
    meer: `<p>De buizen worden niet eindeloos langer. Bij hoge energie nadert de snelheid de lichtsnelheid. Daarna stijgt ze bijna niet meer, hoeveel energie je er ook bij doet. Vanaf dat punt zijn alle buizen even lang.</p>
<p>Bij elektronen gebeurt dat al na de eerste meters. Bij protonen duurt het veel langer, omdat ze bijna tweeduizend keer zo zwaar zijn.</p>
<p>De langste lineaire versneller staat in Californië en is drie kilometer lang. Wil je meer energie, dan moet de versneller langer, of moet de spanning per meter omhoog. Aan dat laatste zit een grens: bij een te sterk veld slaat er een vonk over.</p>
<p>Ziekenhuizen gebruiken kleine lineaire versnellers van ongeveer een meter voor bestraling.</p>
<div data-uh-anim="kd-grenssnelheid"></div>`
  },
  'vk-klassiek': {
    snap: `<p>Reken het zelf na met een ander getal: een elektron dat door 1,0 MV is versneld.</p>
<ol><li>De energie: E<sub>k</sub> = q·U = 1,602 × 10⁻¹⁹ × 1,0 × 10⁶ = 1,6 × 10⁻¹³ J.</li>
<li>Maak v vrij uit E<sub>k</sub> = ½·m·v²: v = √(2·E<sub>k</sub>/m).</li>
<li>Invullen: v = √(2 × 1,6 × 10⁻¹³ : 9,11 × 10⁻³¹) = 5,9 × 10⁸ m/s.</li></ol>
<p>De lichtsnelheid is 3,0 × 10⁸ m/s. De uitkomst is bijna twee keer zo groot. Dat kan niet.</p>
<p>De som is goed gerekend. De formule is hier niet meer geldig. In het echt kruipt de snelheid steeds dichter naar de lichtsnelheid, zonder die te halen. De energie blijft wel gewoon stijgen.</p>
<div data-uh-anim="kd-tegrote-snelheid"></div>`,
    meer: `<p>Wanneer mag je nog klassiek rekenen? Vergelijk de bewegingsenergie met de <b>rustenergie</b> m·c² van het deeltje.</p>
<div class="tabelvak"><table><thead><tr><th>deeltje</th><th>rustenergie</th></tr></thead><tbody>
<tr><td>elektron</td><td>0,511 MeV</td></tr>
<tr><td>proton</td><td>938 MeV</td></tr></tbody></table></div>
<p>Is de bewegingsenergie veel kleiner dan de rustenergie, zeg minder dan een paar procent, dan is ½·m·v² goed genoeg.</p>
<p>Een elektron zit al bij een paar tienduizend volt aan die grens. Een proton pas bij tientallen miljoenen volt. Dat komt doordat een proton zo veel zwaarder is.</p>
<p>In een oude beeldbuis werden elektronen met ongeveer 25 kV versneld. Zelfs daar moest de ontwerper al een kleine correctie maken.</p>
<div data-uh-anim="kd-rustenergie"></div>`,
    voorkennis: [{ naar: '../relativiteit/index.html', tekst: 'Relativiteit', waarom: 'Daar zie je welke formules je bij hoge snelheden gebruikt.' }]
  },
  'vk-circulair': {
    snap: `<p>Vergelijk een sprintbaan met een atletiekbaan. Op een sprintbaan kom je elk stuk één keer tegen. Op een ronde baan kom je steeds opnieuw langs hetzelfde punt.</p>
<p>In een lineaire versneller gaat een deeltje één keer door elke spleet. In een ring komt het miljoenen keren langs dezelfde versnelstukken. Elke keer krijgt het er energie bij.</p>
<div class="tabelvak"><table><thead><tr><th>onderdeel</th><th>taak</th></tr></thead><tbody>
<tr><td>versnelstukken (elektrisch veld)</td><td>energie geven</td></tr>
<tr><td>magneten</td><td>de bocht maken, met de lorentzkracht</td></tr></tbody></table></div>
<p>Kijk naar r = m·v/(B·q). De ring heeft een vaste straal. Wordt het deeltje sneller, dan moet het veld B mee omhoog. Anders vliegt het deeltje uit de bocht.</p>
<div data-uh-anim="kd-ring"></div>`,
    meer: `<p>Een ring heeft twee grenzen.</p>
<p><b>De magneten.</b> Hoe meer energie, hoe sterker het veld moet zijn om het deeltje in de bocht te houden. De magneten van de LHC halen ruim 8 tesla. Dat lukt alleen met supergeleidende spoelen, gekoeld tot −271 °C. Sterker kan nu niet. Voor meer energie is dan een grotere ring nodig.</p>
<p><b>Straling.</b> Een geladen deeltje dat een bocht maakt, zendt straling uit en verliest daarmee energie. Bij lichte deeltjes is dat verlies enorm. Daarom versnelt de LHC protonen en geen elektronen.</p>
<p>Dat verlies is ook nuttig te maken. Er zijn ringen die speciaal gebouwd zijn om elektronen te laten stralen. Het felle röntgenlicht gebruiken onderzoekers om de bouw van eiwitten en materialen te bepalen.</p>
<div data-uh-anim="kd-ringgrens"></div>`
  },
  'vk-kernkracht': {
    snap: `<p>In een kern werken twee krachten tegen elkaar in.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>coulombkracht</th><th>kernkracht</th></tr></thead><tbody>
<tr><td>werkt tussen</td><td>protonen onderling</td><td>alle nucleonen</td></tr>
<tr><td>richting</td><td>duwt uit elkaar</td><td>trekt naar elkaar</td></tr>
<tr><td>bereik</td><td>groot</td><td>alleen naar de naaste buren</td></tr></tbody></table></div>
<p>Vergelijk de kernkracht met klittenband. Het houdt heel stevig vast, maar alleen als de twee kanten elkaar raken. Een millimeter ertussen en het doet niets.</p>
<p>Een <b>nucleon</b> is een kerndeeltje: een proton of een neutron. De kernkracht maakt tussen die twee geen verschil. Ook twee neutronen trekken elkaar aan.</p>
<div data-uh-anim="kd-klittenband"></div>`,
    meer: `<p>Het korte bereik verklaart waarom heel grote kernen niet stabiel zijn.</p>
<ul><li>De kernkracht voelt een nucleon alleen van zijn directe buren. Dat aantal is beperkt, hoe groot de kern ook is.</li>
<li>De afstoting voelt een proton van <b>alle</b> andere protonen in de kern, ook van die aan de overkant.</li></ul>
<p>Komt er een proton bij, dan groeit de totale afstoting dus sneller dan de totale aantrekking.</p>
<p>Een zware kern heeft daarom extra neutronen nodig. Die helpen mee met de kernkracht en stoten niemand af. Lood-208 heeft 82 protonen en 126 neutronen.</p>
<p>Boven 82 protonen helpt ook dat niet meer genoeg. Alle zwaardere kernen zijn radioactief.</p>
<div data-uh-anim="kd-buren"></div>`
  },

  /* ---------- Massa en energie ---------- */
  'me-massadefect': {
    snap: `<p>Een massadefect vind je door te wegen: tel de massa vóór de reactie en de massa erna, en trek ze van elkaar af.</p>
<p>Een voorbeeld met een ander verval: polonium-210 vervalt tot lood-206 en een heliumkern.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>atoommassa (u)</th></tr></thead><tbody>
<tr><td>voor: Po-210</td><td>209,98287</td></tr>
<tr><td>na: Pb-206</td><td>205,97446</td></tr>
<tr><td>na: He-4</td><td>4,00260</td></tr>
<tr><td>na, samen</td><td>209,97706</td></tr></tbody></table></div>
<p class="uh-som">massadefect = 209,98287 − 209,97706 = 0,00581 u</p>
<p>Waarom mag je atoommassa’s gebruiken? Tel de elektronen. Links 84. Rechts 82 + 2 = 84. Ze vallen tegen elkaar weg.</p>
<p>Reken met alle decimalen. Het verschil zit pas in het derde cijfer achter de komma.</p>
<div data-uh-anim="kd-wegen"></div>`,
    meer: `<p>Het massadefect is klein. In het voorbeeld is het 0,006 u op 210 u. Dat is ongeveer drie duizendste procent. Toch is het goed te meten.</p>
<p>Geldt het ook voor een chemische reactie, zoals het verbranden van aardgas? Ja. Ook daar komt energie vrij, en ook daar is de massa na afloop iets kleiner.</p>
<p>Alleen is de energie per atoom bij een chemische reactie ongeveer een miljoen keer zo klein als bij een kernreactie. Het massadefect is dan ook een miljoen keer zo klein. Geen weegschaal kan dat meten.</p>
<p>Daarom werkt de wet van behoud van massa in de scheikunde prima. Ze klopt niet precies. Ze klopt op tien cijfers achter de komma.</p>
<div data-uh-anim="kd-aardgas"></div>`
  },
  'me-emc2': {
    snap: `<p>Massa en energie zijn twee maten voor hetzelfde. Je kunt de ene omrekenen in de andere, zoals euro’s in dollars. De wisselkoers is c².</p>
<p>Voor kernen gebruik je een kortere weg. Je hoeft niet via kilogram en joule:</p>
<p class="uh-som">1 u komt overeen met 931,49 MeV</p>
<p>Een voorbeeld: een massadefect van 0,00581 u.</p>
<p class="uh-som">E = 0,00581 × 931,49 = 5,41 MeV</p>
<p>Waarom krijgt het alfadeeltje bijna alles? Denk aan een geweer en een kogel. Bij het schot krijgen ze dezelfde impuls, in tegengestelde richting. De lichte kogel krijgt daarbij veel meer snelheid en veel meer energie dan het zware geweer.</p>
<div data-uh-anim="kd-geweer"></div>`,
    meer: `<p>De verdeling van de energie kun je uitrekenen. De kern lag stil, dus de totale impuls is nul. Na het verval hebben het alfadeeltje en de dochterkern een even grote impuls, in tegengestelde richting.</p>
<p>Met E<sub>k</sub> = p²/(2·m) volgt dan: het lichtste deeltje krijgt het grootste deel van de energie. De verhouding is omgekeerd aan die van de massa’s.</p>
<p class="uh-som">E<sub>alfa</sub> = E<sub>totaal</sub> × m<sub>dochter</sub> : (m<sub>dochter</sub> + m<sub>alfa</sub>)</p>
<p>Controleer het met de getallen uit de stap. De dochterkern heeft massagetal 229 en het alfadeeltje 4:</p>
<p class="uh-som">4,9 × 229 : 233 ≈ 4,8 MeV</p>
<p>Dat klopt met wat er gemeten wordt.</p>
<div data-uh-anim="kd-verdeling"></div>`,
    voorkennis: [{ naar: '../impuls-botsingen/index.html', tekst: 'Impuls en botsingen', waarom: 'Daar oefen je met behoud van impuls als iets uit elkaar vliegt.' }]
  },
  'me-bindingsenergie': {
    snap: `<p>Twee magneten die aan elkaar zitten, trek je niet zomaar los. Dat kost energie. Bij een kern is dat net zo.</p>
<p>De energie die je erin stopt om de kern uit elkaar te halen, is daarna niet weg. Ze zit in de losse deeltjes, als extra massa. Daarom zijn de losse deeltjes samen zwaarder dan de kern.</p>
<p>Een voorbeeld: stikstof-14, met 7 protonen en 7 neutronen.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>massa (u)</th></tr></thead><tbody>
<tr><td>7 protonen en 7 neutronen, los</td><td>14,11159</td></tr>
<tr><td>de kern (atoommassa min 7 elektronen)</td><td>13,99923</td></tr>
<tr><td>verschil</td><td>0,11236</td></tr></tbody></table></div>
<p class="uh-som">bindingsenergie = 0,11236 × 931,49 = 104,7 MeV</p>
<div data-uh-anim="kd-magneten"></div>`,
    meer: `<p>Het woord bindingsenergie is verwarrend. Het klinkt als energie die de kern <b>heeft</b>. Het is juist energie die de kern <b>mist</b>.</p>
<p>Vergelijk het met een kuil. Een knikker op de bodem heeft minder energie dan een knikker op de rand. Hoe dieper de kuil, hoe meer je moet toevoegen om hem eruit te krijgen. De diepte van de kuil is de bindingsenergie.</p>
<ul><li>Een grote bindingsenergie betekent een diepe kuil: een stabiele kern.</li>
<li>Bij het <b>vormen</b> van een kern uit losse deeltjes komt de bindingsenergie vrij.</li>
<li>Bij het <b>uit elkaar halen</b> moet je haar toevoeren.</li></ul>
<p>In de scheikunde is het net zo. Ook bij het vormen van een binding tussen atomen komt energie vrij.</p>
<div data-uh-anim="kd-kuil"></div>`
  },
  'me-per-nucleon': {
    snap: `<p>Waarom deel je door het aantal nucleonen?</p>
<p>Een grote kern heeft vanzelf een grotere totale bindingsenergie. Er zitten gewoon meer deeltjes in. Dat zegt niets over hoe stevig elk deeltje vastzit.</p>
<p>Vergelijk het met prijzen in de winkel. Een grote zak kost meer dan een kleine. Wil je eerlijk vergelijken, dan kijk je naar de prijs per kilo.</p>
<p>De bindingsenergie per nucleon is de “prijs per kilo” van een kern.</p>
<p>Zo lees je de grafiek:</p>
<ul><li>Hoe <b>hoger</b> een kern ligt, hoe steviger elk nucleon vastzit.</li>
<li>De top ligt bij ijzer. Dat zijn de stabielste kernen.</li>
<li>Links en rechts van de top liggen de kernen lager.</li></ul>
<div data-uh-anim="kd-perkilo"></div>`,
    meer: `<p>Waarom heeft de grafiek deze vorm? De twee krachten in de kern verklaren het.</p>
<p><b>Links stijgt de grafiek.</b> In een kleine kern zitten bijna alle nucleonen aan de buitenkant. Ze hebben weinig buren en zitten dus niet zo stevig vast. In een grotere kern zitten er meer binnenin, met buren aan alle kanten.</p>
<p><b>Rechts daalt de grafiek.</b> In een grote kern zitten veel protonen. Die stoten elkaar allemaal af. Dat maakt de binding per nucleon weer zwakker.</p>
<p>Bij ijzer zijn die twee effecten in balans.</p>
<p>Er is één opvallende piek links: helium-4. Twee protonen en twee neutronen vormen samen een bijzonder stevig geheel. Dat verklaart waarom zware kernen juist alfadeeltjes uitzenden.</p>
<div data-uh-anim="kd-grafiekvorm"></div>`
  },
  'me-splijting-fusie': {
    snap: `<p>Splijting en fusie lijken tegengesteld. Toch leveren ze allebei energie. De grafiek laat zien waarom.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>begin</th><th>wat je doet</th></tr></thead><tbody>
<tr><td>fusie</td><td>links van de top: lichte kernen</td><td>samenvoegen, naar rechts</td></tr>
<tr><td>splijting</td><td>rechts van de top: zware kernen</td><td>in stukken breken, naar links</td></tr></tbody></table></div>
<p>In beide gevallen ga je richting de top. Je eindigt hoger dan je begon.</p>
<p>Hoger betekent: de nucleonen zitten steviger vast. Ze hebben dan minder energie, en dus minder massa. Het verschil komt vrij.</p>
<p>Voorbij de top werkt het niet meer. IJzer splijten of fuseren kost energie.</p>
<div data-uh-anim="kd-naardetop"></div>`,
    meer: `<p>Als fusie energie oplevert, waarom is een fusiecentrale dan zo moeilijk te bouwen?</p>
<p>Twee kernen moeten elkaar bijna raken voordat de kernkracht het overneemt. Maar beide kernen zijn positief. Ze stoten elkaar af, en hoe dichterbij, hoe harder.</p>
<p>Alleen kernen die heel snel op elkaar afkomen, halen het. Dat vraagt een temperatuur van meer dan honderd miljoen graden. Geen materiaal kan dat vasthouden. Daarom houdt een reactor het hete gas met magneetvelden vrij van de wand.</p>
<p>Bij splijting speelt dit niet. Daar begint het met een neutron. Een neutron heeft geen lading en wordt dus niet afgestoten. Het kan zonder moeite een kern binnengaan.</p>
<div data-uh-anim="kd-fusiehitte"></div>`,
    voorkennis: [{ naar: '../kernsplijting-kernfusie/index.html', tekst: 'Kernsplijting en kernfusie', waarom: 'Daar zie je stap voor stap wat er bij een splijting en bij een fusie gebeurt.' }]
  },

  /* ---------- Behoudswetten ---------- */
  'bw-legosteentjes': {
    snap: `<p>Haal je een fiets uit elkaar, dan vind je de onderdelen die er al in zaten. Bij deeltjes werkt dat niet zo.</p>
<p>Bij bètamin-verval komen een proton en een elektron tevoorschijn. Je zou denken dat die al in het neutron zaten. Dat is niet zo. Ze <b>ontstaan</b> op het moment van het verval.</p>
<p>Vergelijk het met een lamp. Doe je hem aan, dan komt er licht uit. Dat licht zat niet in de lamp opgeslagen. Het wordt op dat moment gemaakt, uit energie.</p>
<p>Als deeltjes kunnen ontstaan en verdwijnen, wat mag er dan wel en niet? Daar zijn boekhoudregels voor. Je telt bepaalde grootheden vóór en na het proces. Die moeten gelijk zijn. Dat zijn de behoudswetten.</p>
<div data-uh-anim="kd-lamp"></div>`,
    meer: `<p>Rond 1930 dachten natuurkundigen nog dat er elektronen in de kern zaten. Dat leek logisch: bij bètaverval komen ze eruit.</p>
<p>Er klopte iets niet. Een elektron is een golf. Sluit je zo’n golf op in een heel kleine ruimte, dan moet de golflengte heel klein zijn. Een kleine golflengte betekent een grote impuls en dus veel energie.</p>
<p>Een kern is honderdduizend keer zo klein als een atoom. Een elektron dat daarin opgesloten zit, zou veel meer energie hebben dan de kern kan vasthouden. Het zou meteen ontsnappen.</p>
<p>In 1932 werd het neutron ontdekt. Daarmee was het probleem opgelost: een kern bestaat uit protonen en neutronen, zonder elektronen.</p>
<div data-uh-anim="kd-opsluiten"></div>`
  },
  'bw-baryongetal': {
    snap: `<p>Een behoudswet controleer je met een tabel: tel links, tel rechts, en vergelijk.</p>
<p><b>Het echte verval:</b> een neutron wordt een proton, een elektron en een antineutrino.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>voor</th><th>na</th></tr></thead><tbody>
<tr><td>lading</td><td>0</td><td>+1 − 1 + 0 = 0</td></tr>
<tr><td>baryongetal</td><td>1</td><td>1 + 0 + 0 = 1</td></tr></tbody></table></div>
<p>Beide kloppen.</p>
<p><b>Het verzonnen verval:</b> een neutron wordt een elektron en een positron.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>voor</th><th>na</th></tr></thead><tbody>
<tr><td>lading</td><td>0</td><td>−1 + 1 = 0</td></tr>
<tr><td>baryongetal</td><td>1</td><td>0 + 0 = 0</td></tr></tbody></table></div>
<p>De lading klopt, het baryongetal niet. Eén regel die niet klopt, is genoeg: het proces bestaat niet.</p>
<div data-uh-anim="kd-telling"></div>`,
    meer: `<p>Antideeltjes hebben een tegengesteld baryongetal. Een antiproton heeft B = −1.</p>
<p>Daardoor kan er uit energie wel een proton ontstaan, maar alleen samen met een antiproton. Samen is het baryongetal dan 1 − 1 = 0, net als ervoor. In versnellers gebeurt dat de hele tijd.</p>
<p>Het behoud van baryongetal heeft een groot gevolg. Het proton is het lichtste deeltje met B = 1. Het kan dus nergens in vervallen: elk lichter deeltje heeft B = 0.</p>
<p>Daarom is gewone materie stabiel. Natuurkundigen zoeken al tientallen jaren naar een proton dat toch vervalt, in enorme tanks met water diep onder de grond. Er is er nog nooit één gezien.</p>
<div data-uh-anim="kd-antiproton"></div>`
  },
  'bw-leptongetal': {
    snap: `<p>Er zijn twee aanwijzingen dat er een derde deeltje moet zijn.</p>
<p><b>Aanwijzing 1: de energie.</b> Ontstaan er bij een verval twee deeltjes, dan ligt vast hoe de energie verdeeld wordt. Elk deeltje krijgt steeds hetzelfde deel. Bij bètaverval is dat niet zo. Het ene elektron krijgt veel energie, het andere weinig. Er moet dus een derde deeltje zijn dat de rest meeneemt.</p>
<p><b>Aanwijzing 2: het leptongetal.</b></p>
<div class="tabelvak"><table><thead><tr><th></th><th>voor</th><th>na, zonder derde deeltje</th></tr></thead><tbody>
<tr><td>leptongetal</td><td>0</td><td>0 + 1 = 1</td></tr></tbody></table></div>
<p>Dat klopt niet. Er moet iets bij met leptongetal −1 en lading 0. Dat is het antineutrino.</p>
<div data-uh-anim="kd-derde"></div>`,
    meer: `<p>Wolfgang Pauli bedacht het neutrino in 1930, alleen om de energie te laten kloppen. Hij was er zelf niet gelukkig mee. Hij had een deeltje voorspeld dat volgens hem misschien nooit te meten zou zijn.</p>
<p>Een neutrino heeft geen lading en bijna geen massa. Het reageert bijna nergens mee. Van de zon gaan er elke seconde miljarden door je duimnagel. Ze vliegen dwars door de aarde zonder iets te raken.</p>
<p>In 1956 lukte het toch. Twee onderzoekers zetten een detector naast een kernreactor, een enorme bron van antineutrino’s. Een paar keer per uur gaf er één een signaal.</p>
<p>Later bleek dat het elektron, het muon en het tau elk een eigen neutrino hebben. Het leptongetal tel je voor elke familie apart.</p>
<div data-uh-anim="kd-neutrino"></div>`
  },
  'bw-impuls': {
    snap: `<p>Hier gaat het om twee regels tegelijk: behoud van energie en behoud van impuls.</p>
<p>Kijk naar het proces vanuit een handig standpunt: je beweegt mee met het midden tussen het elektron en het positron.</p>
<ul><li><b>Na het proces.</b> De twee deeltjes vliegen even hard van je weg, elk een andere kant op. Hun impulsen heffen elkaar op. De totale impuls is nul.</li>
<li><b>Voor het proces.</b> Er is één foton. Een foton staat nooit stil en heeft altijd impuls. De totale impuls is niet nul.</li></ul>
<p>Voor en na zijn niet gelijk. Het proces kan dus niet.</p>
<p>Is er een kern in de buurt, dan lukt het wel. De kern krijgt een duwtje en neemt de impuls op die over is.</p>
<div data-uh-anim="kd-foton-impuls"></div>`,
    meer: `<p>Dezelfde redenering werkt bij het omgekeerde proces.</p>
<p>Een elektron en een positron die bijna stilstaan, komen bij elkaar en verdwijnen. Kan er dan één foton ontstaan?</p>
<ul><li>Voor: de totale impuls is nul.</li>
<li>Na: één foton heeft altijd impuls.</li></ul>
<p>Dat kan dus niet. Er ontstaan minstens <b>twee</b> fotonen. Ze vliegen precies tegen elkaar in weg, zodat hun impulsen elkaar opheffen. Elk krijgt de helft van de energie: 0,511 MeV.</p>
<p>Bekijk het in beeld. Je beweegt weer mee met het midden tussen de twee deeltjes.</p>
<div data-uh-anim="annihilatie-impuls"></div>
<p>De getallen zijn een voorbeeld. Hier bewegen de deeltjes wél, elk met 0,6·c. Daardoor hebben zij en de fotonen meer energie dan 0,511 MeV. De impuls staat in MeV/c: bij een foton is dat zijn energie gedeeld door c.</p>
<p>Een PET-scanner gebruikt die twee fotonen. Ze komen tegelijk aan bij twee detectoren die tegenover elkaar staan. De plek waar ze ontstonden, ligt op de lijn daartussen.</p>`
  },
  'bw-omkeren': {
    snap: `<p>Omkeren is de film achteruit afspelen. Wat rechts van de pijl stond, komt links. Wat links stond, komt rechts. De deeltjes zelf blijven precies dezelfde: er verandert geen deeltje in een antideeltje.</p>
<p>Een voorbeeld met een ander proces. Een proton en een neutron smelten samen tot een deuteriumkern. Daarbij komt een foton vrij:</p>
<p class="uh-som">p + n → d + γ</p>
<p>Omgekeerd wordt dat:</p>
<p class="uh-som">d + γ → p + n</p>
<p>Een foton slaat de deuteriumkern uit elkaar.</p>
<p>De behoudswetten hoef je niet opnieuw te controleren. Klopten lading, baryongetal en leptongetal de ene kant op, dan kloppen ze de andere kant op ook. Je hebt alleen links en rechts verwisseld.</p>
<div data-uh-anim="kd-achteruit"></div>`,
    meer: `<p>Dat een proces omgekeerd <b>kan</b>, betekent niet dat het even vaak gebeurt. Twee dingen maken het verschil.</p>
<p><b>Energie.</b> Bij het samensmelten van een proton en een neutron komt 2,2 MeV vrij. Voor het omgekeerde moet het foton dus minstens 2,2 MeV meebrengen. Een foton met minder energie doet niets.</p>
<p><b>Elkaar vinden.</b> Een deeltje dat vervalt, doet dat in zijn eentje. Voor het omgekeerde moeten alle deeltjes tegelijk op dezelfde plek zijn. Bij twee deeltjes lukt dat nog. Bij drie deeltjes, waarvan één een antineutrino dat bijna nergens op reageert, gebeurt het in de praktijk vrijwel nooit.</p>
<p>Daarom zie je in de natuur wel bètamin-verval, maar niet het zuivere omgekeerde daarvan. Een proton en een elektron worden wel op een andere manier een neutron. Dat zie je in de volgende stap.</p>
<div data-uh-anim="kd-drempel"></div>`,
    voorkennis: [{ stap: 'bw-leptongetal', tekst: 'Leptongetal en het neutrino', waarom: 'Daar staat waarom er bij bètaverval een antineutrino ontstaat.' }]
  },
  'bw-kruising': {
    snap: `<p>Kruisen gaat in drie handelingen.</p>
<ol><li>Kies één deeltje.</li>
<li>Zet het aan de andere kant van de pijl.</li>
<li>Vervang het door zijn antideeltje.</li></ol>
<p>Een voorbeeld met een ander proces. Een neutron vangt een neutrino: n + ν<sub>e</sub> → p + e⁻. Breng het neutrino naar rechts. Het wordt een antineutrino:</p>
<p class="uh-som">n → p + e⁻ + ν̄<sub>e</sub></p>
<p>Dat is bètamin-verval.</p>
<p>Waarom het antideeltje? Denk aan de boekhouding. Haal je links een leptongetal van +1 weg, dan moet er rechts −1 bij om het verschil gelijk te houden. Een antideeltje heeft precies die tegengestelde getallen.</p>
<p>Controleer na het kruisen altijd de lading, het baryongetal en het leptongetal.</p>
<div data-uh-anim="kd-oversteken"></div>`,
    meer: `<p>Kruisen vertelt welke processen aan de behoudswetten voldoen. Het zegt nog niet of er genoeg energie is.</p>
<p>Neem bètaplus-verval. Een neutron is iets zwaarder dan een proton. Een los proton kan dus nooit een neutron worden en ook nog een positron maken. Daar is massa voor nodig die het niet heeft.</p>
<p>In een kern ligt dat anders. Daar telt de energie van de hele kern. Is de nieuwe kern steviger gebonden dan de oude, dan komt er energie vrij. Is dat genoeg voor het extra neutron en het positron, dan vindt het verval plaats.</p>
<p>Zulke kernen worden gebruikt in het ziekenhuis. Fluor-18 zendt positronen uit en is de meest gebruikte stof voor een PET-scan.</p>
<div data-uh-anim="kd-losproton"></div>`
  },

  /* ---------- Het standaardmodel ---------- */
  'sm-quarks': {
    snap: `<p>Tel de ladingen van de quarks bij elkaar op. Dan moet de lading van het deeltje eruit komen.</p>
<div class="tabelvak"><table><thead><tr><th>deeltje</th><th>quarks</th><th>lading</th></tr></thead><tbody>
<tr><td>proton</td><td>u, u, d</td><td>⅔ + ⅔ − ⅓ = +1</td></tr>
<tr><td>neutron</td><td>u, d, d</td><td>⅔ − ⅓ − ⅓ = 0</td></tr></tbody></table></div>
<p>Het klopt precies.</p>
<p><b>Elementair</b> betekent: niet opgebouwd uit iets kleiners. Een atoom is niet elementair, want het bestaat uit een kern en elektronen. Een kern is het niet, want hij bestaat uit protonen en neutronen. En die bestaan weer uit quarks.</p>
<p>Voor zover we nu weten, houdt het bij quarks op. Het elektron is ook elementair.</p>
<div data-uh-anim="kd-quarks"></div>`,
    meer: `<p>Hoe weet je dat er iets in een proton zit? Op dezelfde manier als Rutherford de atoomkern vond: door erop te schieten.</p>
<p>Rond 1968 schoten onderzoekers in Californië elektronen met hoge energie op protonen. Was een proton een egaal bolletje, dan zouden de elektronen maar een klein beetje afbuigen. Maar soms ketsten ze onder een grote hoek terug. In het proton moesten dus kleine, harde puntjes zitten.</p>
<p>Nog iets opvallends. De drie quarks in een proton zijn samen goed voor maar ongeveer één procent van zijn massa. De rest is de energie van de beweging van de quarks en van het veld dat ze bij elkaar houdt. Volgens E = m·c² telt die energie mee als massa.</p>
<div data-uh-anim="kd-beschieten"></div>`
  },
  'sm-kleur': {
    snap: `<p>Het woord kleur is hier alleen een naam. Het heeft niets te maken met licht of met wat je ziet. Quarks zijn niet echt rood of blauw.</p>
<p>Kleurlading is een soort lading, net als elektrische lading. Het verschil: van elektrische lading zijn er twee soorten, plus en min. Van kleurlading zijn er drie.</p>
<p>De naam is gekozen om één regel makkelijk te onthouden. Bij licht geven rood, groen en blauw samen wit. Bij quarks geldt: alleen “witte” combinaties bestaan als los deeltje.</p>
<div class="tabelvak"><table><thead><tr><th>deeltje</th><th>bestaat uit</th><th>waarom kleurloos?</th></tr></thead><tbody>
<tr><td>baryon</td><td>drie quarks</td><td>rood + groen + blauw</td></tr>
<tr><td>meson</td><td>een quark en een antiquark</td><td>een kleur + de antikleur ervan</td></tr></tbody></table></div>
<div data-uh-anim="kd-wit"></div>`,
    meer: `<p>Niemand heeft ooit een losse quark gezien. Dat komt door een vreemde eigenschap van de sterke kracht.</p>
<p>De meeste krachten worden zwakker als de afstand groter wordt. De kracht tussen twee quarks doet dat niet. Ze gedraagt zich als een elastiek: trek je de quarks uit elkaar, dan blijft de kracht even groot.</p>
<p>Je stopt er dus steeds meer energie in. Op een bepaald moment is dat genoeg om een nieuw quark en een nieuw antiquark te maken. Het elastiek breekt, en aan elk los eind zit meteen een nieuw deeltje.</p>
<p>Het resultaat: je hebt twee kleurloze deeltjes, en nog steeds geen losse quark.</p>
<p>In een detector zie je daardoor geen quarks, maar bundels van gewone deeltjes die samen één kant op vliegen.</p>
<div data-uh-anim="kd-elastiek"></div>`
  },
  'sm-wisselwerking': {
    snap: `<p>Hoe kan een deeltje een kracht “overbrengen”? Denk aan twee schaatsers op het ijs die een zware bal naar elkaar gooien.</p>
<ul><li>Wie gooit, krijgt een zetje naar achteren.</li>
<li>Wie vangt, krijgt ook een zetje naar achteren.</li></ul>
<p>Ze drijven uit elkaar, zonder elkaar aan te raken. De bal heeft de kracht overgebracht.</p>
<p>Bij deeltjes is de bal een wisselwerkingsdeeltje. Elke kracht heeft zijn eigen soort.</p>
<div class="tabelvak"><table><thead><tr><th>kracht</th><th>deeltje</th><th>werkt op</th></tr></thead><tbody>
<tr><td>elektro­magnetisch</td><td>foton</td><td>deeltjes met lading</td></tr>
<tr><td>sterk</td><td>gluon</td><td>deeltjes met kleur</td></tr>
<tr><td>zwak</td><td>W, Z</td><td>quarks en leptonen</td></tr></tbody></table></div>
<p>Het beeld van de schaatsers verklaart alleen afstoten. Voor aantrekken is het een hulpmiddel om het idee te onthouden.</p>
<div data-uh-anim="kd-schaatsers"></div>`,
    meer: `<p>Waarom heet de zwakke kracht zwak, en waarom werkt ze alleen op heel korte afstand? Het antwoord zit in de massa van het deeltje dat de kracht overbrengt.</p>
<div class="tabelvak"><table><thead><tr><th>deeltje</th><th>massa</th><th>bereik van de kracht</th></tr></thead><tbody>
<tr><td>foton</td><td>geen</td><td>onbeperkt</td></tr>
<tr><td>W en Z</td><td>ongeveer 90 keer een proton</td><td>veel kleiner dan een proton</td></tr></tbody></table></div>
<p>Om een zwaar deeltje te maken is veel energie nodig. Die is er meestal niet. De natuur kan die energie heel even “lenen”, maar hoe meer er geleend wordt, hoe korter het mag duren. Een W-deeltje bestaat daardoor zo kort dat het bijna nergens komt.</p>
<p>De zwaartekracht ontbreekt in dit rijtje. Een deeltje dat haar overbrengt, is nog nooit gevonden.</p>
<div data-uh-anim="kd-bereik"></div>`
  },
  'sm-generaties': {
    snap: `<p>Alle bouwstenen van de materie passen in één tabel met drie rijen.</p>
<div class="tabelvak"><table><thead><tr><th>generatie</th><th>quarks</th><th>leptonen</th></tr></thead><tbody>
<tr><td>1</td><td>up, down</td><td>elektron, elektronneutrino</td></tr>
<tr><td>2</td><td>charm, strange</td><td>muon, muonneutrino</td></tr>
<tr><td>3</td><td>top, bottom</td><td>tau, tauneutrino</td></tr></tbody></table></div>
<p>Elke rij is een kopie van de rij erboven, met dezelfde ladingen. Alleen zijn de deeltjes zwaarder.</p>
<p>Alles om je heen bestaat uit de eerste generatie: up-quarks, down-quarks en elektronen.</p>
<p>De deeltjes uit de tweede en derde generatie bestaan maar heel kort. Ze vallen uit elkaar tot lichtere deeltjes. Je vindt ze in kosmische straling en in versnellers.</p>
<div data-uh-anim="kd-generaties"></div>`,
    meer: `<p>Waarom zijn er precies drie generaties? Niemand weet het. Het standaardmodel beschrijft dat het er drie zijn. Het verklaart het niet.</p>
<p>Dat het er niet meer zijn, is wel gemeten. Rond 1990 maakten onderzoekers bij CERN miljoenen Z-deeltjes. Een Z-deeltje kan uit elkaar vallen in een neutrino en een antineutrino, van elke soort die bestaat. Hoe meer soorten neutrino’s er zijn, hoe sneller het Z-deeltje vervalt.</p>
<p>Uit de gemeten snelheid volgde het aantal soorten lichte neutrino’s: drie. Een vierde generatie met een licht neutrino is daarmee uitgesloten.</p>
<p>Toen het muon in 1936 werd ontdekt, vroeg een bekende natuurkundige: “Wie heeft dát besteld?” Die vraag is nog altijd niet beantwoord.</p>
<div data-uh-anim="kd-drie"></div>`
  },
  'sm-feynman': {
    snap: `<p>Lees een feynmandiagram als een stripverhaal van onder naar boven. Onderaan staat wat erin gaat. Bovenaan staat wat eruit komt.</p>
<ol><li>Onderaan: een neutron. Dat zijn drie quarks: u, d en d.</li>
<li>Eén d-quark zendt een W⁻-deeltje uit. Het wordt daarbij een u-quark.</li>
<li>De andere twee quarks doen niets. Ze lopen recht omhoog.</li>
<li>Bovenaan staan nu u, u en d. Dat is een proton.</li>
<li>Het W⁻-deeltje valt uit elkaar in een elektron en een antineutrino.</li></ol>
<p>Controleer de lading bij stap 2. Het d-quark had −⅓. Het u-quark heeft +⅔. Het verschil is −1. Dat is precies de lading van het W⁻-deeltje.</p>
<div data-uh-anim="kd-strip"></div>`,
    meer: `<p>Een punt waar lijnen samenkomen heet een <b>vertex</b>. Bij elke vertex moeten de behoudswetten kloppen: lading, baryongetal en leptongetal. Een diagram is dus meer dan een tekening. Het is een controle.</p>
<p>Het W-deeltje in dit diagram is bijzonder. Een W-deeltje heeft een massa van ongeveer 80 000 MeV. Bij het verval van een neutron komt minder dan 1 MeV vrij. Er is dus lang niet genoeg energie om een echt W-deeltje te maken.</p>
<p>Het W-deeltje in het diagram bestaat daarom maar onmeetbaar kort. Zo’n deeltje heet <b>virtueel</b>. Je kunt het nooit rechtstreeks meten.</p>
<p>Omdat het W-deeltje zo zwaar is, gebeurt dit proces zelden. Een los neutron leeft gemiddeld een kwartier. Voor een deeltje is dat heel lang.</p>
<div data-uh-anim="kd-virtueel"></div>`
  },

  vervolg: [
    { naar: '../relativiteit/index.html', tekst: 'Relativiteit', waarom: 'Daar reken je met deeltjes die bijna de lichtsnelheid hebben.' },
    { naar: '../kernsplijting-kernfusie/index.html', tekst: 'Kernsplijting en kernfusie', waarom: 'Daar zie je hoe een kerncentrale en een fusiereactor de bindingsenergie gebruiken.' },
    { naar: '../quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Daar ga je verder met deeltjes die zich als golven gedragen.' }
  ]
};

/* ---------- animatie: een elektron en een positron vernietigen elkaar (bij Impuls) ----------
   Het rekenmodel en de tekening staan in annihilatie.js; de impulsen zijn vastgelegd in bronnen/kern-deeltjesprocessen/tests/annihilatie.test.mjs. */
annihilatieAnimatie('annihilatie-impuls');
