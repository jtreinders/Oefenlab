/* Eiwitten in de cel — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { badAnimatie } from '../badkuip.js';

/* Animatie bij Aanmaak en afbraak: dezelfde badkuip als in Kringlopen, met een andere instelling (zie ../badkuip.js).
   Hier gaat er geen kraantje bij open, maar gaat de kraan dicht. De afvoer groeit mee met het peil: het peil halveert elke 5 minuten.
   Eigen getallen in liters en minuten, niet die van het lab of van de oefenvragen. */
badAnimatie('bad-halveren', { model: { begin: 80, vast: 0, halveer: 5, extra: 0, dicht: true, wissel: 10, stap: 5 } });

export const HULP = {
  /* ---------- Bouw van een eiwit ---------- */
  'b-primair': {
    snap: `<p>Zie een eiwit als een kralenketting. Er zijn twintig soorten kralen: de twintig aminozuren.</p>
<ul><li>De <b>primaire structuur</b> is alleen de volgorde van de kralen. Meer niet.</li>
<li>Over de vorm zegt ze nog niets. Die komt bij de volgende niveaus.</li></ul>
<p>De ketting heeft een begin en een eind. Je noemt de aminozuren altijd op vanaf het begin: het uiteinde met de vrije aminogroep.</p>
<p>Een <b>peptidebinding</b> is de sluiting tussen twee kralen. Het is een sterke binding. Ze breekt niet bij verwarmen. Alleen een enzym of een sterk zuur krijgt haar los.</p>
<p>De volgorde staat in het DNA. Elk eiwit heeft zijn eigen, vaste volgorde.</p>`,
    meer: `<p>Hoeveel verschillende ketens zijn er mogelijk? Voor elke plek is er keuze uit twintig aminozuren. Een keten van honderd aminozuren kan dus op 20 × 20 × 20 × … manieren, honderd keer achter elkaar. Dat getal is groter dan het aantal atomen in het heelal.</p>
<p>De natuur gebruikt daar maar een heel klein deel van.</p>
<p>Lang was niet duidelijk of een eiwit wel een vaste volgorde had. Frederick Sanger bepaalde begin jaren vijftig als eerste de volledige volgorde van een eiwit: insuline. Elk molecuul insuline bleek precies dezelfde volgorde te hebben. Hij kreeg daarvoor in 1958 de Nobelprijs.</p>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je hoe een ribosoom de aminozuren in de juiste volgorde aan elkaar zet.' }]
  },
  'b-secundair': {
    snap: `<p>Elk aminozuur heeft twee delen.</p>
<ul><li>Een deel dat bij alle twintig gelijk is. Aan elkaar gekoppeld vormen die delen de <b>ruggengraat</b> van de keten.</li>
<li>Een <b>restgroep</b> die bij elk aminozuur anders is. De restgroepen steken opzij uit.</li></ul>
<p>De secundaire structuur gaat alleen over de ruggengraat. Daarin komt steeds een NH-groep en een C=O-groep voor. De H is een beetje positief, de O een beetje negatief. Ze trekken elkaar aan: een waterstofbrug.</p>
<div class="tabelvak"><table><thead><tr><th>vorm</th><th>de bruggen zitten tussen</th><th>lijkt op</th></tr></thead><tbody>
<tr><td>alfahelix</td><td>plekken vlak na elkaar in hetzelfde stuk keten</td><td>een spiraalsnoer</td></tr>
<tr><td>bètaplaat</td><td>stukken keten die naast elkaar liggen</td><td>een harmonica van papier</td></tr></tbody></table></div>`,
    meer: `<p>De ruggengraat is overal gelijk. Elk eiwit kan dus in principe helices en platen vormen. Welke van de twee ergens ontstaat, hangt toch af van de restgroepen op die plek. Sommige passen goed in een helix, andere juist niet.</p>
<p>Je merkt het verschil aan materialen.</p>
<div class="tabelvak"><table><thead><tr><th>eiwit</th><th>vooral</th><th>eigenschap</th></tr></thead><tbody>
<tr><td>keratine in wol</td><td>alfahelix</td><td>rekbaar: de spiraal kan uittrekken en terugveren</td></tr>
<tr><td>eiwit in zijde</td><td>bètaplaat</td><td>sterk, maar bijna niet rekbaar: de keten is al gestrekt</td></tr></tbody></table></div>
<p>Een wollen trui rekt dus mee. Een zijden sjaal niet.</p>`
  },
  'b-tertiair': {
    snap: `<p>De secundaire en de tertiaire structuur worden vaak verward. Zet ze naast elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>secundair</th><th>tertiair</th></tr></thead><tbody>
<tr><td>welke delen doen het</td><td>de ruggengraat</td><td>de restgroepen</td></tr>
<tr><td>over welke afstand</td><td>een kort stuk keten</td><td>de hele keten</td></tr>
<tr><td>wat ontstaat</td><td>een plaatselijk patroon</td><td>de vorm van het hele molecuul</td></tr></tbody></table></div>
<p>Bij het vouwen komen aminozuren die in de keten ver van elkaar staan, naast elkaar te liggen. Nummer 12 kan de buurman worden van nummer 140.</p>
<p>De vorm volgt uit de volgorde. Dezelfde volgorde geeft steeds dezelfde vorm.</p>
<p>Wat restgroepen doen die water afstoten, ontdek je bij <i>Vrij proberen</i>.</p>`,
    meer: `<p>Zit alle informatie voor de vorm echt in de volgorde? Christian Anfinsen testte dat rond 1960 met een klein enzym.</p>
<ol><li>Hij voegde stoffen toe die het enzym helemaal ontvouwden. Het werkte niet meer.</li>
<li>Hij haalde die stoffen weer weg.</li>
<li>Het enzym vouwde vanzelf terug en werkte weer.</li></ol>
<p>Er was geen hulp bij nodig. De keten <i>weet</i> dus zelf hoe ze moet vouwen.</p>
<p>De vorm voorspellen uit de volgorde bleef daarna zestig jaar een onopgelost probleem. In 2020 lukte het met een computerprogramma dat had geleerd van alle bekende eiwitstructuren. Daarvoor is in 2024 de Nobelprijs voor scheikunde uitgereikt.</p>`,
    voorkennis: [{ stap: 'b-secundair', tekst: 'Stap: Secundaire structuur', waarom: 'Daar staat het verschil tussen de ruggengraat en de restgroepen.' }]
  },
  'b-bindingen': {
    snap: `<p>Er is één sterke binding en er zijn drie zwakke. Het verschil in sterkte is groot.</p>
<ul><li>Een <b>zwavelbrug</b> is een echte atoombinding, net als de bindingen in de keten zelf. Zie haar als een klinknagel.</li>
<li>De drie <b>zwakke</b> bindingen zijn elk makkelijk te verbreken. Zie ze als klittenband.</li></ul>
<p>Eén haakje klittenband houdt niets. Duizend haakjes samen houden een jas dicht. Zo is het in een eiwit ook: het zijn er heel veel, en samen houden ze de vorm vast.</p>
<p>Zwakke bindingen hebben een voordeel. Een eiwit kan er een beetje door bewegen. En een nadeel: bij verwarmen laten ze los.</p>
<p>Welke restgroepen welke binding vormen, zie je in het beeld en in Binas 67H.</p>`,
    meer: `<p>Zwavelbruggen komen niet in elk eiwit voor. Je vindt ze vooral in eiwitten die buiten de cel hun werk doen: hormonen, antistoffen, eiwitten in haar en huid.</p>
<p>Dat heeft een reden. In het grondplasma is de omgeving zo dat zwavelbruggen meteen weer worden verbroken. In het ER is dat niet zo. Daar kunnen ze ontstaan en blijven. Eiwitten die de cel uit gaan, komen langs het ER.</p>
<p>Buiten de cel zijn de omstandigheden minder constant dan binnen. Een paar klinknagels houden een eiwit daar langer heel.</p>
<p>Insuline is een voorbeeld. Het bestaat uit twee korte ketens. Twee zwavelbruggen houden ze aan elkaar.</p>`
  },
  'b-quaternair': {
    snap: `<p>Tot en met het derde niveau gaat het over één keten. Het vierde niveau gaat over meer ketens samen.</p>
<div class="tabelvak"><table><thead><tr><th>niveau</th><th>wat het beschrijft</th></tr></thead><tbody>
<tr><td>primair</td><td>de volgorde in één keten</td></tr>
<tr><td>secundair</td><td>plaatselijke patronen in één keten</td></tr>
<tr><td>tertiair</td><td>de vorm van één hele keten</td></tr>
<tr><td>quaternair</td><td>hoe twee of meer gevouwen ketens tegen elkaar liggen</td></tr></tbody></table></div>
<p>Elke keten vouwt eerst zelf. Daarna gaan de ketens samen. Dezelfde bindingen tussen restgroepen houden ze bij elkaar.</p>
<p>Niet elk eiwit heeft dit vierde niveau. Een eiwit van één keten houdt op bij het derde.</p>`,
    meer: `<p>Wat is het voordeel van meer ketens? De ketens kunnen elkaar beïnvloeden.</p>
<p>Hemoglobine laat dat zien. Bindt één keten een molecuul O₂, dan verandert ze een beetje van vorm. Ze duwt daarbij tegen haar buren. Die binden daardoor makkelijker O₂.</p>
<p>Het gevolg: in de longen laadt hemoglobine snel helemaal vol. In de weefsels geeft het ook makkelijk meer O₂ tegelijk af. Een eiwit van één keten kan dat niet.</p>
<p>Er is nog een voordeel. Met één klein gen kan een cel een groot bouwwerk maken, door veel exemplaren van dezelfde keten te stapelen. De mantel van een virus is zo opgebouwd.</p>`,
    voorkennis: [{ naar: '../ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar zie je hoe hemoglobine O₂ bindt en afgeeft.' }]
  },
  'b-collageen': {
    meer: `<p>Collageen is het meest voorkomende eiwit in je lichaam. Ongeveer een kwart van al je eiwit is collageen.</p>
<p>Na het maken van de keten bouwt een enzym een deel van de aminozuren om. Daardoor kunnen de drie ketens stevig om elkaar draaien. Dat enzym heeft vitamine C nodig.</p>
<p>Zonder vitamine C ontstaat zwak collageen. Het gevolg heet scheurbuik: bloedend tandvlees, tanden die loslaten, wonden die weer opengaan. Zeelieden kregen het vroeger op lange reizen zonder verse groente en fruit.</p>
<p>Verwarm je collageen in water, dan laten de drie ketens elkaar los. Dat is gelatine.</p>`
  },

  /* ---------- Goed en fout gevouwen ---------- */
  'v-vorm': {
    snap: `<p>Neem een enzym. Het substraat past in een holte: het actieve centrum. Die holte bestaat niet uit één stukje keten. Ze wordt gevormd door een paar aminozuren die in de keten ver van elkaar staan. Door het vouwen komen ze precies bij elkaar.</p>
<p>Vouwt de keten anders, dan liggen die aminozuren weer ver uit elkaar. De holte is weg. Alle aminozuren zijn er nog, maar het enzym doet niets.</p>
<p>Hetzelfde geldt voor andere eiwitten.</p>
<ul><li>Een receptor herkent een hormoon aan de vorm.</li>
<li>Een antistof herkent een ziekteverwekker aan de vorm.</li>
<li>Een eiwitpoort laat alleen door wat in de opening past.</li></ul>`,
    meer: `<p>De vorm van een eiwit is niet star. Een enzym is geen slot waar een sleutel in klikt. Het lijkt meer op een hand die zich om een bal sluit. Bij het binden van het substraat verandert het enzym een beetje van vorm. Daardoor komt het substraat onder spanning te staan en reageert het sneller.</p>
<p>Sommige eiwitten hebben zelfs stukken zonder vaste vorm. Dat is geen fout. Zo’n slap stuk kan zich om verschillende partners heen vouwen. Het komt veel voor bij eiwitten die signalen doorgeven of genen regelen.</p>
<p><i>Vorm bepaalt functie</i> blijft dus waar. Maar de vorm kan ook beweeglijk zijn.</p>`
  },
  'v-denatureren': {
    snap: `<p>Kijk welke bindingen het begeven.</p>
<div class="tabelvak"><table><thead><tr><th>binding</th><th>bij denatureren</th></tr></thead><tbody>
<tr><td>peptidebindingen in de keten</td><td>blijven heel</td></tr>
<tr><td>zwakke bindingen tussen restgroepen</td><td>laten los</td></tr></tbody></table></div>
<p>De keten blijft dus een keten. Ze verliest alleen haar opgevouwen vorm.</p>
<p>Hoe doet warmte dat? Bij een hogere temperatuur bewegen de atomen heftiger. De zwakke bindingen houden dat niet. Het eiwit schudt zichzelf los.</p>
<p>Een andere pH werkt anders. Dan verandert welke restgroepen een lading hebben. Bindingen die van die lading afhingen, vallen weg.</p>
<p>Schuif bij <i>Vrij proberen</i> de temperatuur omhoog en kijk bij welke waarde het misgaat.</p>`,
    meer: `<p>Elk eiwit heeft zijn eigen grenzen. Die passen bij de plek waar het werkt.</p>
<div class="tabelvak"><table><thead><tr><th>eiwit</th><th>werkt het best bij</th></tr></thead><tbody>
<tr><td>pepsine in de maag</td><td>pH 2</td></tr>
<tr><td>enzymen in het bloed</td><td>pH 7,4 en 37 °C</td></tr>
<tr><td>DNA-polymerase van een bacterie uit een hete bron</td><td>ruim 70 °C</td></tr></tbody></table></div>
<p>Pepsine verliest zijn vorm juist bij een neutrale pH. Zodra de maaginhoud in de darm komt, stopt het vanzelf.</p>
<p>Het enzym uit de hete bron is beroemd geworden. Onderzoekers gebruiken het om DNA te vermeerderen. Bij die techniek wordt het mengsel steeds verhit tot boven de 90 °C. Een gewoon enzym overleeft dat niet.</p>`,
    voorkennis: [{ stap: 'b-bindingen', tekst: 'Stap: Vier soorten bindingen', waarom: 'Daar staat welke bindingen de vorm van een eiwit vasthouden.' }]
  },
  'v-ei': {
    snap: `<p>Bij een ei gebeuren er twee dingen na elkaar.</p>
<ol><li><b>Ontvouwen.</b> De eiwitten in het eiwit verliezen hun vorm. Delen die eerst binnenin verstopt zaten, komen bloot te liggen.</li>
<li><b>Plakken.</b> Die blootgelegde delen hechten makkelijk aan elkaar. Niet binnen één keten, maar tussen verschillende ketens.</li></ol>
<p>Er ontstaat één groot netwerk van ketens. Het water zit daarin gevangen. Het ei is vast en wit.</p>
<p>Afkoelen brengt de oude vorm niet terug. De ketens zitten door elkaar, als een pan gekookte spaghetti die is afgekoeld. Elke keten zou eerst los moeten komen van de andere.</p>
<p>Denatureren van één los eiwit kan soms terug. Een netwerk niet.</p>`,
    meer: `<p>In de keuken denatureer je voortdurend eiwitten. Warmte is maar één van de manieren.</p>
<div class="tabelvak"><table><thead><tr><th>wat je doet</th><th>hoe het eiwit denatureert</th></tr></thead><tbody>
<tr><td>een ei koken</td><td>warmte</td></tr>
<tr><td>rauwe vis in limoensap leggen</td><td>zuur: de vis wordt wit en stevig zonder verhitten</td></tr>
<tr><td>eiwit stijf kloppen</td><td>de eiwitten ontvouwen op de grens van vocht en lucht en vormen een netwerk om de luchtbellen</td></tr></tbody></table></div>
<p>Eiwit en dooier bevatten verschillende eiwitten. Die verliezen hun vorm niet bij dezelfde temperatuur. Daarom kun je een ei koken met een vast wit en een zachte dooier.</p>`,
    voorkennis: [{ stap: 'v-denatureren', tekst: 'Stap: Denatureren', waarom: 'Daar staat wat er met de bindingen in een eiwit gebeurt bij verwarmen.' }]
  },
  'v-chaperonne': {
    snap: `<p>Het woord komt uit het Frans. Een chaperonne was vroeger een oudere dame die met een jong meisje meeging naar een feest. Ze zorgde dat het meisje geen verkeerde contacten kreeg.</p>
<p>Dat is ook wat dit eiwit doet. Een cel zit propvol eiwitten. Een nieuwe keten die nog niet is gevouwen, is kwetsbaar. De chaperonne begeleidt haar in die tijd.</p>
<p>Twee dingen om te onthouden.</p>
<ul><li>De chaperonne bepaalt de vorm niet. De informatie voor de vorm zit in de volgorde van de aminozuren.</li>
<li>Ze werkt in rondes: vastpakken, loslaten, opnieuw vastpakken. Elke ronde kost ATP.</li></ul>
<p>Bekijk in de animatie wat er met de keten gebeurt terwijl ze in de chaperonne zit.</p>`,
    meer: `<p>Niet elk eiwit heeft zo’n grote chaperonne nodig. Kleine eiwitten vouwen vaak vanzelf, binnen een fractie van een seconde. Veel andere redden het met kleinere helpers die alleen even een stuk keten vasthouden.</p>
<p>Chaperonnes doen meer dan nieuwe ketens begeleiden.</p>
<ul><li>Ze houden een keten gestrekt als die door een membraan moet. Een eiwit voor een mitochondrium gaat als draad naar binnen en wordt daar pas gevouwen.</li>
<li>Ze brengen een eiwit dat niet meer te redden is naar de afbraak.</li></ul>
<p>Een cel besteedt dus niet alleen energie aan het maken van eiwitten, maar ook aan het in vorm houden ervan.</p>`
  },
  'v-chaperonnefoto': {
    meer: `<p>De chaperonne in het model is een ton met een deksel. Ze is zelf opgebouwd uit eiwitketens.</p>
<ul><li>Elke ring bestaat uit zeven gelijke ketens.</li>
<li>Er liggen twee ringen op elkaar.</li>
<li>Het deksel bestaat uit nog eens zeven kleinere ketens.</li></ul>
<p>Eén ronde duurt ongeveer tien seconden en kost zeven ATP. Bij het sluiten van het deksel verandert de binnenwand. Ze wordt glad voor de keten. De keten laat de wand los en vouwt vrij in de holte.</p>
<p>Daarna gaat het deksel eraf. Is de keten goed gevouwen, dan vertrekt ze. Is ze dat niet, dan kan ze nog een ronde krijgen.</p>`
  },
  'v-klonteren': {
    snap: `<p>Een verkeerd gevouwen eiwit is meestal alleen onbruikbaar. De cel ruimt het op. Soms gaat het anders.</p>
<ol><li>Een keten vouwt zo dat er een plak stukje aan de buitenkant komt.</li>
<li>Op dat stukje past een tweede exemplaar van hetzelfde eiwit.</li>
<li>Daarop past een derde, en zo verder.</li></ol>
<p>De ketens stapelen zich op, als legoblokjes. Er groeit een lange, stijve draad.</p>
<p>Zo’n draad is een probleem.</p>
<ul><li>De opruimdienst van de cel krijgt hem niet meer klein.</li>
<li>Hij hoopt zich in jaren op, in of tussen de cellen.</li>
<li>Vooral zenuwcellen lijden eronder.</li></ul>`,
    meer: `<p>Ziekten door klonterende eiwitten komen vooral voor op hoge leeftijd. Daar zijn twee redenen voor.</p>
<ul><li>Met de jaren werken de chaperonnes en de afbraak minder goed. Er ontsnapt vaker een verkeerd gevouwen eiwit.</li>
<li>Zenuwcellen delen niet meer. Een cel die deelt, verdunt zijn afval over twee dochtercellen. Een zenuwcel moet er een leven lang mee doen.</li></ul>
<p>Het gaat niet alleen om de hersenen.</p>
<div class="tabelvak"><table><thead><tr><th>ziekte</th><th>waar het eiwit klontert</th></tr></thead><tbody>
<tr><td>ziekte van Alzheimer</td><td>in en tussen zenuwcellen in de hersenen</td></tr>
<tr><td>ziekte van Parkinson</td><td>in zenuwcellen die beweging regelen</td></tr>
<tr><td>diabetes type 2</td><td>bij de cellen die insuline maken</td></tr></tbody></table></div>`
  },
  'v-draden': {
    meer: `<p>Opvallend is dat heel verschillende eiwitten dezelfde soort draad kunnen vormen. In de draad liggen de ketens als bètaplaten op elkaar gestapeld, dwars op de lengte van de draad. Waterstofbruggen in de ruggengraat houden de stapel bij elkaar. Die zijn in elk eiwit mogelijk.</p>
<p>Zulke draden zijn niet altijd schadelijk. Sommige organismen maken ze met opzet.</p>
<ul><li>Bacteriën gebruiken ze als lijm om zich in een slijmlaag aan een oppervlak te hechten.</li>
<li>Klieren in je lichaam bewaren sommige hormonen in deze compacte vorm tot ze nodig zijn.</li></ul>
<p>Het verschil met een ziekte is de regie. Hier bepaalt de cel waar en wanneer de draden ontstaan.</p>`
  },

  /* ---------- De weg door de cel ---------- */
  'w-adres': {
    snap: `<p>Elk eiwit begint op een ribosoom in het grondplasma. Maar een cel heeft veel afdelingen. Hoe komt een eiwit op de goede plek?</p>
<p>Het werkt als de post. Het adres zit op het pakket zelf: een kort stukje van de keten, meestal aan het begin.</p>
<div class="tabelvak"><table><thead><tr><th>label</th><th>bestemming</th></tr></thead><tbody>
<tr><td>geen</td><td>het eiwit blijft waar het is gemaakt</td></tr>
<tr><td>label voor het ER</td><td>de route naar buiten, het membraan of een lysosoom</td></tr>
<tr><td>label voor de kern</td><td>de celkern</td></tr>
<tr><td>label voor het mitochondrium</td><td>een mitochondrium</td></tr></tbody></table></div>
<p>Het label is dus een deel van het eiwit. De volgorde van die aminozuren staat gewoon in het gen.</p>`,
    meer: `<p>Het idee dat eiwitten een ingebouwd adres hebben, komt van Günter Blobel. Hij kreeg er in 1999 de Nobelprijs voor.</p>
<p>De labels blijken bijna overal hetzelfde te werken. Een label voor het ER uit een menselijke cel wordt ook herkend in een gistcel, en andersom. Het systeem is dus heel oud. Het bestond al bij de gemeenschappelijke voorouder van gisten en mensen.</p>
<p>Dat heeft een praktisch nut. Je kunt een gistcel een menselijk eiwit laten maken en het de cel uit laten sturen. Het eiwit komt dan in de kweekvloeistof terecht en is makkelijk te oogsten. Een deel van de insuline voor mensen met diabetes wordt zo gemaakt.</p>`
  },
  'w-er': {
    snap: `<p>Waarom gaat de keten het ER in terwijl ze nog wordt gemaakt? Waarom niet daarna?</p>
<p>Een gevouwen eiwit is een dikke prop. Die past niet door een membraan. Een keten die nog niet is gevouwen, is een dunne draad. Die past door een nauwe poort.</p>
<p>De cel rijgt de draad dus naar binnen terwijl hij groeit. Daarvoor moet het ribosoom op tijd bij het ER zijn. Dat regelt het SHM: het herkent het label zodra dat uit het ribosoom steekt, en brengt het hele ribosoom naar een eiwitpoort in het ER.</p>
<p>Daardoor zitten er ribosomen op het ER. ER met ribosomen ziet er korrelig uit en heet <b>ruw ER</b>.</p>`,
    meer: `<p>Het binnenste van het ER hoort eigenlijk bij <i>buiten</i>. Dat klinkt vreemd, maar volg de route.</p>
<ol><li>Een eiwit komt in de holte van het ER.</li>
<li>Het gaat in een blaasje naar het golgisysteem, en in een blaasje verder.</li>
<li>Het blaasje versmelt met het celmembraan.</li>
<li>De inhoud ligt nu buiten de cel.</li></ol>
<p>Het eiwit is onderweg nergens een membraan gepasseerd. Sinds het ER zat het steeds aan dezelfde kant.</p>
<p>Voor een eiwit dat ín een membraan zit, geldt hetzelfde. Het deel dat in het ER naar binnen stak, steekt in het celmembraan naar buiten. De oriëntatie ligt dus al vast bij het maken.</p>`,
    voorkennis: [{ stap: 'w-adres', tekst: 'Stap: Een adres in de keten', waarom: 'Daar staat wat een adreslabel is.' }]
  },
  'w-golgi': {
    snap: `<p>In het ER gebeurt er meer dan alleen aankomen.</p>
<ul><li><b>Vouwen.</b> De keten krijgt haar vorm, met hulp van chaperonnes.</li>
<li><b>Versieren.</b> Enzymen zetten korte ketens van suikers aan veel eiwitten.</li>
<li><b>Controleren.</b> Alleen een goed gevouwen eiwit mag verder.</li></ul>
<p>Daarna moet het eiwit naar het golgisysteem. Het zwemt niet los door het grondplasma. Het reist verpakt.</p>
<ol><li>Een stukje van het ER-membraan stulpt uit, met de eiwitten erin.</li>
<li>Het snoert af tot een bolletje: een <b>blaasje</b>.</li>
<li>Het blaasje versmelt met het golgisysteem.</li></ol>
<p>Het eiwit blijft dus de hele weg binnen een membraan.</p>`,
    meer: `<p>Waar zijn die suikerketens goed voor?</p>
<ul><li>Ze helpen bij het vouwen en maken het eiwit beter oplosbaar.</li>
<li>Ze beschermen het eiwit tegen enzymen die eiwitten afbreken.</li>
<li>Ze werken als herkenningsteken aan de buitenkant van een cel.</li></ul>
<p>Van dat laatste ken je een voorbeeld: de bloedgroepen A, B, AB en 0. Het verschil tussen A en B is één suiker aan het uiteinde van een suikerketen op de rode bloedcel. Bij bloedgroep 0 ontbreekt die laatste suiker.</p>
<p>Het gen voor de bloedgroep codeert dus niet voor het herkenningsteken zelf. Het codeert voor het enzym dat de laatste suiker aanzet.</p>`,
    voorkennis: [{ naar: '../bloedgroepen/index.html', tekst: 'Bloedgroepen en transplantatie', waarom: 'Daar zie je wat het afweersysteem met die herkenningstekens doet.' }]
  },
  'w-sorteren': {
    snap: `<p>Het golgisysteem is een stapel platte zakjes van membraan. Zie het als het sorteercentrum van de post.</p>
<ol><li><b>Binnenkomst.</b> Blaasjes van het ER versmelten met de kant die naar het ER is gekeerd.</li>
<li><b>Afwerken.</b> De eiwitten schuiven van zakje naar zakje. In elk zakje zitten andere enzymen. Die knippen en plakken aan de suikerketens.</li>
<li><b>Sorteren.</b> Aan de andere kant krijgt elk eiwit een plek in een blaasje dat naar de juiste bestemming gaat.</li></ol>
<p>Het golgisysteem maakt zelf geen eiwitten. Het krijgt ze van het ER, maakt ze af en stuurt ze door.</p>`,
    meer: `<p>Hoe weet het golgisysteem waar een eiwit heen moet? Voor lysosomen is dat goed bekend.</p>
<p>Enzymen die in een lysosoom horen, krijgen in het golgisysteem een bijzonder merkje aan hun suikerketen. Aan de uitgang zitten receptoren die dat merkje herkennen. Ze verzamelen deze enzymen in blaasjes voor het lysosoom.</p>
<p>Bij een zeldzame erfelijke ziekte ontbreekt het enzym dat het merkje aanbrengt. De enzymen voor het lysosoom zijn dan in orde, maar ze worden niet herkend. Ze gaan met de gewone stroom mee en komen buiten de cel terecht.</p>
<p>De lysosomen blijven leeg. Afval hoopt zich op in de cel.</p>`
  },
  'w-golgicel': { geen: 'Kijkopdracht bij een foto. Er staat geen nieuw begrip in deze stap.' },
  'w-bestemmingen': {
    snap: `<p>Na het golgisysteem zijn er drie bestemmingen. Bij elke hoort een eigen soort eiwit.</p>
<div class="tabelvak"><table><thead><tr><th>bestemming</th><th>voorbeelden</th></tr></thead><tbody>
<tr><td>buiten de cel</td><td>hormonen, verteringsenzymen, antistoffen</td></tr>
<tr><td>het celmembraan</td><td>receptoren, pompen, eiwitpoorten</td></tr>
<tr><td>een lysosoom</td><td>enzymen die afval verteren</td></tr></tbody></table></div>
<p>Let op waar het eiwit in het blaasje zit.</p>
<ul><li>Een eiwit dat de cel uit moet, zit los <b>in</b> het blaasje.</li>
<li>Een eiwit voor het membraan zit vast <b>in de wand</b> van het blaasje.</li></ul>
<p>Dat verschil is er al sinds het ER.</p>`,
    meer: `<p>Een cel geeft eiwitten op twee manieren af.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>doorlopend</th><th>op commando</th></tr></thead><tbody>
<tr><td>wanneer</td><td>de hele tijd</td><td>pas na een signaal</td></tr>
<tr><td>de blaasjes</td><td>versmelten meteen met het membraan</td><td>wachten vlak onder het membraan</td></tr>
<tr><td>voorbeeld</td><td>collageen uit een bindweefselcel</td><td>insuline uit een bètacel</td></tr></tbody></table></div>
<p>Afgifte op commando is snel. De cel hoeft het eiwit niet meer te maken. Het ligt klaar.</p>
<p>Een bètacel bewaart duizenden blaasjes met insuline. Stijgt de glucoseconcentratie in het bloed, dan versmelt een deel ervan binnen een paar minuten met het membraan.</p>`,
    voorkennis: [{ stap: 'w-sorteren', tekst: 'Stap: Aanpassen en sorteren', waarom: 'Daar staat hoe het golgisysteem eiwitten naar de juiste blaasjes stuurt.' }]
  },
  'w-exocytose': {
    snap: `<p>De wand van een blaasje en het celmembraan zijn van hetzelfde materiaal: een dubbele laag van vetachtige moleculen. Raken ze elkaar op de juiste manier, dan vloeien ze samen tot één laag. Vergelijk het met twee zeepbellen die één worden.</p>
<p>Daarbij gebeuren twee dingen tegelijk.</p>
<ul><li>De <b>inhoud</b> van het blaasje komt buiten de cel.</li>
<li>De <b>wand</b> van het blaasje wordt een stukje celmembraan. De eiwitten die in die wand zaten, zitten nu in het celmembraan.</li></ul>
<p>Exocytose is dus niet alleen een manier om stoffen af te geven. Het is ook de manier waarop receptoren, pompen en poorten op hun plek komen.</p>`,
    meer: `<p>Een blaasje versmelt niet met elk membraan dat het tegenkomt. Op het blaasje en op het doelmembraan zitten eiwitten die bij elkaar passen. Ze grijpen in elkaar als de twee helften van een rits en trekken de membranen tegen elkaar aan.</p>
<p>De gifstof van de bacterie die botulisme veroorzaakt, knipt precies deze eiwitten door. Dat gebeurt in de uiteinden van zenuwcellen. De blaasjes met signaalstof kunnen dan niet meer versmelten. De spier krijgt geen signaal en verslapt.</p>
<p>In heel kleine hoeveelheden gebruiken artsen deze stof om spieren tijdelijk te ontspannen.</p>
<p>Voor het ontrafelen van het blaasjestransport is in 2013 een Nobelprijs uitgereikt.</p>`
  },

  /* ---------- Wat doen eiwitten? ---------- */
  'f-vervoeren': {
    snap: `<p>In een kleine cel komt een blaasje door toevallige beweging vanzelf wel ergens. In een grote cel niet. Een zenuwcel kan een uitloper hebben van een meter. Zonder vervoer zou een blaasje er jaren over doen.</p>
<p>Een motoreiwit lost dat op. Het heeft twee <i>voeten</i> en een staart.</p>
<ul><li>De voeten zetten om de beurt een stap op een microtubulus.</li>
<li>Aan de staart hangt de vracht: een blaasje of een organel.</li>
<li>Het eiwit loopt maar één kant op.</li></ul>
<p>Er zijn twee groepen motoreiwitten. De ene loopt naar de rand van de cel, de andere naar het midden. Zo is er verkeer in beide richtingen.</p>`,
    meer: `<p>Een motoreiwit legt ongeveer een duizendste millimeter per seconde af. Dat lijkt traag. Voor een eiwit is het hard lopen: het zet meer dan honderd stappen per seconde.</p>
<p>Reken het uit voor een zenuwcel met een uitloper van een meter, van je ruggenmerg naar je voet.</p>
<p class="uh-som">1 m = 1 000 000 duizendste mm → 1 000 000 seconden ≈ 12 dagen</p>
<p>Een blaasje dat in het cellichaam is gemaakt, is dus bijna twee weken onderweg naar het uiteinde.</p>
<p>Sommige virussen maken misbruik van dit vervoer. Het virus van een koortslip dringt een zenuwuiteinde in de huid binnen. Het lift mee met motoreiwitten naar de celkern, ver weg in het cellichaam.</p>`,
    voorkennis: [{ naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je hoe ATP een eiwit van vorm laat veranderen.' }]
  },
  'f-wegen': {
    snap: `<p>Het celskelet is geen star geraamte. Het is een netwerk van draden van eiwit. Er zijn drie soorten.</p>
<div class="tabelvak"><table><thead><tr><th>draad</th><th>eiwit</th><th>vooral voor</th></tr></thead><tbody>
<tr><td>microtubuli</td><td>tubuline</td><td>wegen voor het vervoer</td></tr>
<tr><td>actinefilamenten</td><td>actine</td><td>de vorm van de cel en beweging</td></tr>
<tr><td>intermediaire filamenten</td><td>onder andere keratine</td><td>trekvastheid</td></tr></tbody></table></div>
<p>Een microtubulus is een holle buis. Hij is opgebouwd uit heel veel losse tubuline-eiwitten, als een toren van blokjes.</p>
<p><b>Structuureiwit</b> betekent: een eiwit dat dient als bouwmateriaal. Het is geen enzym en vervoert zelf niets.</p>`,
    meer: `<p>Een microtubulus is nooit af. Aan één uiteinde komen er steeds blokjes tubuline bij. Dan slaat het plotseling om: de buis valt vanaf dat uiteinde in korte tijd uit elkaar. Even later begint de groei opnieuw.</p>
<p>Dat lijkt verspilling. Het heeft een functie. De cel tast zo voortdurend haar binnenste af. Een microtubulus die toevallig iets raakt wat vervoerd moet worden, wordt vastgehouden en blijft bestaan. De andere verdwijnen weer.</p>
<p>Zo kan een cel haar wegennet in een paar minuten ombouwen. Dat is nodig als ze van vorm verandert, zich verplaatst of gaat delen.</p>`
  },
  'f-membraan': {
    snap: `<p>Drie soorten eiwitten in een membraan, met elk een eigen taak.</p>
<div class="tabelvak"><table><thead><tr><th>eiwit</th><th>wat het doet</th><th>kost het ATP?</th></tr></thead><tbody>
<tr><td>eiwitpoort</td><td>laat een stof door, van veel naar weinig</td><td>nee</td></tr>
<tr><td>pomp</td><td>verplaatst een stof van weinig naar veel</td><td>ja</td></tr>
<tr><td>receptor</td><td>vangt een signaal op en geeft de boodschap door naar binnen</td><td>nee</td></tr></tbody></table></div>
<p>Bij een receptor gaat het signaal zelf vaak niet de cel in. Het bindt aan de buitenkant. De receptor verandert daardoor van vorm, en dat zet binnen iets in gang.</p>
<p>Al deze eiwitten worden gemaakt op het ER. Ze reizen mee in de wand van een blaasje.</p>`,
    meer: `<p>Een cel kan snel regelen hoeveel van een eiwit er in haar membraan zit, zonder nieuwe eiwitten te maken. Ze houdt een voorraad achter de hand in blaasjes.</p>
<p>Een voorbeeld: spiercellen en vetcellen nemen glucose op via een transporteiwit.</p>
<ol><li>In rust zit het grootste deel van die transporteiwitten in blaasjes in de cel. Ze doen daar niets.</li>
<li>Na een maaltijd stijgt de insulineconcentratie in het bloed.</li>
<li>Insuline bindt aan zijn receptor op de cel.</li>
<li>De blaasjes versmelten met het celmembraan.</li>
<li>Er zitten nu veel meer transporteiwitten in het membraan. De cel neemt meer glucose op.</li></ol>
<p>Dat gaat in minuten. Daalt de insuline, dan haalt de cel de transporteiwitten weer naar binnen.</p>`,
    voorkennis: [{ stap: 'w-exocytose', tekst: 'Stap: Exocytose', waarom: 'Daar staat hoe eiwitten uit de wand van een blaasje in het celmembraan komen.' }]
  },
  'f-stevigheid': {
    meer: `<p>Keratine is opgebouwd als een touw.</p>
<ol><li>Twee ketens met een alfahelix draaien om elkaar.</li>
<li>Zulke paren liggen in bundels naast elkaar.</li>
<li>Bundels vormen samen een dikke vezel.</li></ol>
<p>Tussen de ketens zitten zwavelbruggen. Hoe meer, hoe harder het materiaal.</p>
<div class="tabelvak"><table><thead><tr><th>materiaal</th><th>zwavelbruggen</th><th>eigenschap</th></tr></thead><tbody>
<tr><td>opperhuid</td><td>weinig</td><td>soepel</td></tr>
<tr><td>haar</td><td>meer</td><td>stevig, buigzaam</td></tr>
<tr><td>nagels, hoorn</td><td>veel</td><td>hard</td></tr></tbody></table></div>
<p>De geur van verbrand haar komt van al dat zwavel.</p>`
  },
  'f-mis': {
    snap: `<p>Een eiwit moet aan drie voorwaarden voldoen: de goede vorm, de goede plek en de goede hoeveelheid. Gaat één ervan mis, dan kan dat een ziekte geven.</p>
<div class="tabelvak"><table><thead><tr><th>wat is er mis</th><th>voorbeeld</th></tr></thead><tbody>
<tr><td>de vorm</td><td>hemoglobine dat bij sikkelcelziekte aan elkaar plakt</td></tr>
<tr><td>de plek</td><td>een enzym voor het lysosoom dat buiten de cel terechtkomt</td></tr>
<tr><td>de hoeveelheid</td><td>te weinig van het enzym lactase bij volwassenen die geen melk verdragen</td></tr></tbody></table></div>
<p>Het onderscheid is van belang voor een behandeling. Een eiwit op de verkeerde plek is zelf vaak in orde. Dan helpt het niet om er meer van te maken.</p>
<p>Speel bij <i>Vrij proberen</i> met de route en kijk waar een eiwit blijft steken.</p>`,
    meer: `<p>Een voorbeeld waarbij de oorzaak de behandeling bepaalde: de ziekte van Pompe. Ze is genoemd naar de Nederlandse arts die haar in 1932 beschreef.</p>
<p>Bij deze erfelijke ziekte ontbreekt een enzym in de lysosomen. Dat enzym breekt glycogeen af. Zonder het enzym hopen lysosomen zich vol met glycogeen. Vooral spiercellen gaan daaraan kapot.</p>
<p>De behandeling is in Rotterdam ontwikkeld. De patiënt krijgt het ontbrekende enzym via een infuus. Aan het enzym zit het merkje dat het golgisysteem normaal aanbrengt voor lysosomen. Cellen hebben receptoren voor dat merkje op hun buitenkant. Ze nemen het enzym op en brengen het naar hun lysosomen.</p>
<p>De ziekte is er niet mee genezen. Het infuus moet steeds worden herhaald.</p>`,
    voorkennis: [{ stap: 'w-sorteren', tekst: 'Stap: Aanpassen en sorteren', waarom: 'Bij Leg me meer uit staat daar hoe een enzym zijn merkje voor het lysosoom krijgt.' }]
  },

  /* ---------- Opruimen en onderzoeken ---------- */
  'o-ubiquitine': {
    snap: `<p>Een cel breekt voortdurend eiwitten af. Daar zijn drie redenen voor.</p>
<ul><li>Het eiwit is beschadigd of verkeerd gevouwen.</li>
<li>Het eiwit is niet meer nodig.</li>
<li>Het eiwit mag maar kort werken, zoals een signaal dat op tijd moet stoppen.</li></ul>
<p>Hoe weet de cel welke eiwitten weg moeten? Die krijgen een merkteken: ubiquitine. Dat is zelf een klein eiwit. De naam komt van een woord voor <i>overal aanwezig</i>.</p>
<p>Enzymen herkennen een eiwit dat weg moet en plakken er ubiquitine aan. Daarna nog een, en nog een. Pas een rij van een paar stuks is het sein: dit eiwit kan weg.</p>
<p>Zie het als de sticker op grofvuil.</p>`,
    meer: `<p>Het merken is heel precies. Een menselijke cel heeft honderden verschillende enzymen die ubiquitine aanbrengen. Elk herkent zijn eigen kleine groep eiwitten.</p>
<p>Zo kan de cel één soort eiwit op één moment laten verdwijnen. De celcyclus werkt daarmee. Om van de ene fase naar de volgende te gaan, moet een bepaald regeleiwit worden afgebroken. Zodra het is gemerkt en verdwenen, gaat de cel door. Terug kan niet meer: het eiwit is weg.</p>
<p>Afbraak is dus niet alleen opruimen. Het is ook een manier om processen één kant op te laten lopen.</p>
<p>Voor de ontdekking van dit systeem is in 2004 de Nobelprijs voor scheikunde uitgereikt.</p>`
  },
  'o-proteasoom': {
    snap: `<p>Een proteasoom is een ton van eiwit met aan elke kant een dop. Het werkt als een papierversnipperaar.</p>
<ol><li>De dop herkent de rij ubiquitine.</li>
<li>De dop haalt de ubiquitine eraf. Die wordt opnieuw gebruikt.</li>
<li>De dop trekt het eiwit uit elkaar tot een draad. Dat kost ATP.</li>
<li>De draad gaat de ton in.</li>
<li>Binnenin knippen enzymen de draad in korte stukjes.</li></ol>
<p>Andere enzymen in het grondplasma knippen de stukjes verder tot losse aminozuren. Daarvan maakt de cel nieuwe eiwitten.</p>
<p>Waarom een dichte ton? De knippende enzymen zitten aan de binnenkant. Zo komen ze niet bij eiwitten die moeten blijven.</p>`,
    meer: `<p>Niet alle stukjes worden verder afgebroken. Een deel krijgt een tweede taak, bij de afweer.</p>
<ol><li>Stukjes van acht tot tien aminozuren worden het ER in gebracht.</li>
<li>Daar komen ze op een eiwit te zitten dat hen vasthoudt als op een presenteerblaadje.</li>
<li>Dat eiwit reist naar het celmembraan en toont het stukje aan de buitenkant.</li>
<li>Witte bloedcellen komen langs en controleren wat er wordt getoond.</li></ol>
<p>Normaal zijn het stukjes van eigen eiwitten. Daar gebeurt niets mee. Maakt de cel eiwitten van een virus, dan verschijnen er ook stukjes van het virus. De witte bloedcel herkent ze als vreemd en doodt de cel.</p>
<p>Elke cel laat zo aan de buitenkant zien wat ze binnen maakt.</p>`,
    voorkennis: [{ stap: 'o-ubiquitine', tekst: 'Stap: Een merkteken', waarom: 'Daar staat hoe een eiwit het merkteken ubiquitine krijgt.' }]
  },
  'o-lysosoom': {
    snap: `<p>De cel heeft twee systemen voor afbraak. Ze doen verschillend werk.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>proteasoom</th><th>lysosoom</th></tr></thead><tbody>
<tr><td>bouw</td><td>een ton van eiwit</td><td>een blaasje met membraan</td></tr>
<tr><td>breekt af</td><td>losse eiwitten, één tegelijk</td><td>grote dingen: organellen, klonten, opgenomen bacteriën</td></tr>
<tr><td>herkent aan</td><td>ubiquitine</td><td>—</td></tr>
<tr><td>enzymen voor</td><td>eiwit</td><td>eiwit, vet, koolhydraat en DNA</td></tr></tbody></table></div>
<p>Hoe komt een versleten organel in een lysosoom? De cel legt er een dubbel membraan omheen, als een zak. Die zak versmelt met een lysosoom. De enzymen verteren de inhoud.</p>
<p>De bouwstenen gaan terug naar het grondplasma.</p>`,
    meer: `<p>Het opeten van eigen onderdelen heet autofagie. Dat betekent: zichzelf eten. Een cel doet het voortdurend een beetje, als onderhoud.</p>
<p>Bij honger doet ze het veel meer. Krijgt een cel te weinig voedingsstoffen, dan verteert ze delen van haar eigen grondplasma. De aminozuren die vrijkomen, gebruikt ze voor de eiwitten die ze echt nodig heeft.</p>
<p>Een pasgeboren zoogdier maakt daar gebruik van. Na de geboorte stopt de aanvoer via de navelstreng, en de melk komt pas later op gang. In die uren overbruggen de cellen het tekort met autofagie.</p>
<p>Voor de ontdekking van de genen die dit regelen, is in 2016 een Nobelprijs uitgereikt.</p>`
  },
  'o-balans': {
    snap: `<p>Zie het aantal moleculen van een eiwit als het water in een bad met de kraan open en de stop eruit.</p>
<ul><li>De <b>kraan</b> is de aanmaak.</li>
<li>De <b>afvoer</b> is de afbraak.</li>
<li>Het <b>waterpeil</b> is het aantal eiwitten.</li></ul>
<p>Kijk naar het bad. Eerst staat de kraan open, daarna gaat hij dicht. Bij dit bad stroomt er minder weg als het peil lager is. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="bad-halveren"></div>
<p>Stroomt er evenveel in als uit, dan blijft het peil gelijk. Toch wordt het water steeds ververst.</p>
<p>Gaat de kraan dicht, dan halveert het peil steeds in dezelfde tijd. Die tijd is de <b>halveringstijd</b>. Bij eiwitten gaat het net zo. Een voorbeeld: er zijn 1000 moleculen en de aanmaak stopt. De halveringstijd is 2 uur.</p>
<p class="uh-som">na 2 uur: 500 → na 4 uur: 250 → na 6 uur: 125</p>
<p>Een eiwit met een korte halveringstijd is snel weg als de kraan dichtgaat. Daarmee kan een cel dus snel bijsturen.</p>`,
    meer: `<p>De levensduur van eiwitten loopt enorm uiteen.</p>
<div class="tabelvak"><table><thead><tr><th>eiwit</th><th>bestaat ongeveer</th></tr></thead><tbody>
<tr><td>eiwitten die de celcyclus regelen</td><td>minuten</td></tr>
<tr><td>de meeste enzymen</td><td>uren tot dagen</td></tr>
<tr><td>hemoglobine</td><td>vier maanden, zo lang als de rode bloedcel</td></tr>
<tr><td>eiwitten in de ooglens</td><td>een heel leven</td></tr></tbody></table></div>
<p>De eiwitten in het midden van je ooglens zijn gemaakt voor je geboorte. De cellen daar hebben geen kern en geen ribosomen meer. Ze kunnen niets vervangen.</p>
<p>In de loop van tientallen jaren raken die eiwitten beschadigd en gaan ze klonteren. De lens wordt troebel. Dat is staar.</p>`
  },
  'o-gel': {
    snap: `<p>Een gel is een soort pudding met heel kleine poriën. Eiwitten worden erdoorheen getrokken met een elektrische spanning.</p>
<ol><li>De eiwitten worden eerst behandeld met een stof die ze ontvouwt en overal negatief maakt.</li>
<li>Ze komen bovenaan in de gel. Onderaan zit de pluspool.</li>
<li>Alle eiwitten gaan naar beneden. Kleine glippen makkelijk door de poriën. Grote blijven steeds haken.</li>
<li>Na een tijd gaat de spanning eraf. De eiwitten worden gekleurd.</li></ol>
<p>Elk streepje bevat eiwitten met dezelfde massa. De <b>ladder</b> is een mengsel van eiwitten met bekende massa. Daarmee lees je de massa van de andere streepjes af.</p>`,
    meer: `<p>Een streepje op een gel vertelt alleen de massa. Welk eiwit het is, weet je nog niet. Daarvoor is er een vervolg.</p>
<ol><li>De eiwitten worden uit de gel overgebracht op een dun vel. Het patroon van streepjes blijft gelijk.</li>
<li>Het vel gaat in een oplossing met antistoffen tegen het eiwit dat je zoekt. Een antistof bindt alleen aan dat ene eiwit.</li>
<li>Aan de antistof zit een stof die licht geeft of een kleur vormt.</li></ol>
<p>Alleen het streepje met het gezochte eiwit licht op. Hoe feller, hoe meer eiwit.</p>
<p>Zo is in één mengsel van duizenden eiwitten er één terug te vinden. Zo is jarenlang de uitslag van een hiv-test bevestigd.</p>`
  },
  'o-2d': {
    snap: `<p>Een eiwit heeft restgroepen die positief kunnen zijn en restgroepen die negatief kunnen zijn. Welke geladen zijn, hangt af van de pH.</p>
<ul><li>In een zure omgeving is het eiwit netto positief.</li>
<li>In een basische omgeving is het netto negatief.</li>
<li>Daartussen ligt één pH waarbij plus en min elkaar opheffen. Dat is het <b>iso-elektrisch punt</b>.</li></ul>
<p>Een voorbeeld: een eiwit heeft een iso-elektrisch punt van 6. Bij pH 4 is het positief en gaat het naar de minpool.</p>
<p>De eerste richting gebruikt een strook waarin de pH geleidelijk verloopt. Het eiwit beweegt tot het bij zijn eigen iso-elektrisch punt is. Daar heeft het geen lading meer en blijft het liggen.</p>
<p>Daarna wordt de strook op een gewone gel gelegd, voor de scheiding op massa.</p>`,
    meer: `<p>Met een 2D-gel zie je in één keer duizenden eiwitten uit een cel. Alle eiwitten van een cel samen heten het proteoom.</p>
<p>Het proteoom is groter dan je uit het aantal genen zou verwachten. Van één gen kunnen meer vlekken komen.</p>
<ul><li>Uit hetzelfde gen kunnen eiwitten van verschillende lengte ontstaan.</li>
<li>Een eiwit kan na het maken worden aangepast. Een fosfaatgroep erbij maakt het negatiever. De vlek schuift dan opzij, terwijl de massa bijna gelijk blijft.</li></ul>
<p>Dat laatste is nuttig. Veel eiwitten worden aan- of uitgezet met een fosfaatgroep. Op een 2D-gel zie je dus niet alleen welke eiwitten er zijn, maar ook in welke toestand.</p>`,
    voorkennis: [{ stap: 'o-gel', tekst: 'Stap: Scheiden op massa', waarom: 'Daar staat hoe een gewone gel eiwitten op massa scheidt.' }]
  },
  'o-2dfoto': { geen: 'Kijkopdracht bij een foto. Wat je ziet, staat in de tekst onder de foto.' },
  'o-massa': {
    snap: `<p>Het apparaat laat eiwitten een wedstrijd vliegen.</p>
<ol><li>De eiwitten krijgen een lading. Het zijn nu ionen.</li>
<li>Een elektrisch veld geeft ze allemaal dezelfde zet.</li>
<li>Ze vliegen door een lege buis naar een detector.</li>
<li>Het apparaat meet hoe lang elk ion erover doet.</li></ol>
<p>Geef een tennisbal en een bowlingbal dezelfde zet. De tennisbal schiet weg, de bowlingbal komt traag op gang. Zo is het hier ook: een licht ion vliegt snel, een zwaar ion langzaam.</p>
<p>Uit de vliegtijd rekent het apparaat de massa uit. Dat is veel nauwkeuriger dan aflezen op een gel.</p>`,
    meer: `<p>Met de massa van het hele eiwit weet je nog niet welk eiwit het is. Daarvoor is er een slimme omweg.</p>
<ol><li>Knip het eiwit met een enzym dat alleen na bepaalde aminozuren knipt. Er ontstaat een vaste set brokstukken.</li>
<li>Meet de massa van elk brokstuk.</li>
<li>Die reeks massa’s is een vingerafdruk van het eiwit.</li>
<li>Een computer kent van elk gen de volgorde. Hij rekent uit welke brokstukken elk eiwit zou geven en zoekt de vingerafdruk die past.</li></ol>
<p>Zo wordt een vlek op een gel in minuten een naam.</p>
<p>Lang dacht men dat grote moleculen als eiwitten niet heel konden vliegen. Voor de methoden waarmee dat wel lukt, is in 2002 een Nobelprijs uitgereikt.</p>`
  },

  vervolg: [
    { naar: '../spieren/index.html', tekst: 'Spieren', waarom: 'Daar zie je een motoreiwit aan het werk: myosine dat aan actine trekt.' },
    { naar: '../afweer/index.html', tekst: 'Afweer', waarom: 'Daar ga je verder met antistoffen en met de stukjes eiwit die een cel aan haar buitenkant toont.' },
    { naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Daar zie je wat receptoren doen met een signaal van buiten de cel.' }
  ]
};
