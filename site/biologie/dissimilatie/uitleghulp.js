/* Dissimilatie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { taxiAnimatie } from './nad-taxis.js';

/* Animatie bij NAD⁺ raakt op: taxi's die rondrijden tussen de glycolyse en het mitochondrium, en de rij die ontstaat als de
   zuurstof op is (zie ./nad-taxis.js). Zes taxi's, net als in het labbeeld bij deze stap. */
taxiAnimatie('nad-taxis');

export const HULP = {
  /* ---------- ATP: energie voor de cel ---------- */
  'a-waarvoor': {
    snap: `<p>Vergelijk brandstof met geld op een spaarrekening en ATP met kleingeld.</p>
<ul><li>Glucose en vet bevatten veel energie. Een eiwit kan er alleen niet direct mee betalen.</li>
<li>ATP is de munt die elk eiwit in de cel aanneemt.</li></ul>
<p>De cel wisselt daarom eerst brandstof om in ATP. Daarmee betaalt ze al haar werk.</p>
<div class="tabelvak"><table><thead><tr><th>soort werk</th><th>voorbeeld</th></tr></thead><tbody>
<tr><td>pompen</td><td>ionen door een membraan, tegen de concentratie in</td></tr>
<tr><td>bewegen</td><td>een spier die samentrekt</td></tr>
<tr><td>opbouwen</td><td>aminozuren koppelen tot een eiwit</td></tr></tbody></table></div>`,
    meer: `<p>ATP staat voor adenosinetrifosfaat. Het molecuul heeft drie delen.</p>
<ul><li>adenine, een base;</li>
<li>ribose, een suiker;</li>
<li>een staart van drie fosfaatgroepen.</li></ul>
<p>Adenine met ribose en één fosfaatgroep ken je al: dat is een nucleotide van RNA. ATP is dus een bouwsteen van RNA met twee extra fosfaatgroepen. De cel gebruikt hetzelfde molecuul voor twee doelen: als letter in RNA en als betaalmiddel.</p>
<p>ATP is niet de enige munt. Voor het maken van eiwitten gebruikt het ribosoom GTP. Dat is hetzelfde idee met de base guanine.</p>`
  },
  'a-adp': {
    snap: `<p>De namen zeggen hoeveel fosfaatgroepen er zijn. <i>Tri</i> is drie, <i>di</i> is twee.</p>
<p class="uh-som">ATP → ADP + fosfaat</p>
<p>De fosfaatgroep verdwijnt niet. Ze gaat over op een eiwit dat werk moet doen. Volg een pomp in het membraan.</p>
<ol><li>ATP geeft zijn buitenste fosfaatgroep aan de pomp.</li>
<li>Een fosfaatgroep is negatief geladen. Ze trekt en duwt aan delen van het eiwit.</li>
<li>De pomp klapt in een andere vorm. Dat is het werk: het ion gaat erdoor.</li>
<li>De fosfaatgroep laat los. De pomp veert terug.</li></ol>
<p>Het eiwit is daarna klaar voor de volgende ronde. Daarvoor is weer een ATP nodig.</p>`,
    meer: `<p>ATP kan zijn energie op meer manieren overdragen. Het gaat niet altijd via een fosfaatgroep op een eiwit.</p>
<div class="tabelvak"><table><thead><tr><th>manier</th><th>voorbeeld</th></tr></thead><tbody>
<tr><td>fosfaatgroep op een eiwit</td><td>een ionenpomp verandert van vorm</td></tr>
<tr><td>ATP bindt aan een eiwit en wordt daar gesplitst</td><td>de kop van myosine in een spier kantelt</td></tr>
<tr><td>fosfaatgroep op een andere stof</td><td>glucose wordt reactief aan het begin van de glycolyse</td></tr></tbody></table></div>
<p>De derde manier kom je in dit lab tegen bij de stap <i>Eerst betalen</i>. De tweede zie je in het lab Spieren.</p>`
  },
  'a-energie': {
    snap: `<p>Vaak hoor je: <i>de energie zit in de binding</i>. Dat klopt niet, en deze stap legt uit waarom.</p>
<p>Voor elke reactie geldt:</p>
<ul><li>een binding verbreken <b>kost</b> energie;</li>
<li>een binding vormen <b>levert</b> energie.</li></ul>
<p>Bij de reactie van ATP met water wordt er één binding verbroken. Er worden ook nieuwe bindingen gevormd. Het vormen levert meer op dan het verbreken kost. Het verschil komt vrij.</p>
<p>Waarom is dat verschil hier groot? De drie fosfaatgroepen zijn alle drie negatief geladen en zitten dicht op elkaar. Ze stoten elkaar af, als een ingedrukte veer. Na de splitsing zitten de ladingen verder van elkaar. Dat is een toestand met minder energie.</p>`,
    meer: `<p>Hoeveel energie het is, hangt af van de omstandigheden.</p>
<div class="tabelvak"><table><thead><tr><th>situatie</th><th>energie per mol ATP</th></tr></thead><tbody>
<tr><td>standaard, in een reageerbuis</td><td>ongeveer 30 kJ</td></tr>
<tr><td>in een levende cel</td><td>ongeveer 50 kJ</td></tr></tbody></table></div>
<p>Het verschil komt door de concentraties. Een cel houdt de concentratie ATP veel hoger dan die van ADP. De reactie is daardoor ver van haar evenwicht. Hoe verder een reactie van het evenwicht af is, hoe meer energie ze kan leveren.</p>
<p>Een cel waarin ATP en ADP in evenwicht zijn, kan geen werk meer doen. Zo’n cel is dood.</p>`
  },
  'a-opladen': {
    snap: `<p>ATP en ADP zijn één molecuul in twee toestanden. Vergelijk het met een oplaadbare batterij.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>toestand</th><th>wat er gebeurt</th></tr></thead><tbody>
<tr><td>ATP</td><td>vol</td><td>geeft een fosfaatgroep af en levert energie voor werk</td></tr>
<tr><td>ADP</td><td>leeg</td><td>krijgt een fosfaatgroep terug, met energie uit brandstof</td></tr></tbody></table></div>
<p>De cel maakt dus geen nieuwe moleculen. Ze laadt steeds dezelfde moleculen opnieuw op.</p>
<p><b>Dissimilatie</b> is de lader. Het is het afbreken van brandstof, zoals glucose, tot kleinere stoffen. De energie die daarbij vrijkomt, gebruikt de cel om van ADP en fosfaat weer ATP te maken.</p>`,
    meer: `<p>Er zijn drie manieren om ADP op te laden.</p>
<div class="tabelvak"><table><thead><tr><th>manier</th><th>hoe</th><th>waar</th></tr></thead><tbody>
<tr><td>direct</td><td>een enzym zet een fosfaatgroep van een andere stof over op ADP</td><td>glycolyse en citroenzuurcyclus</td></tr>
<tr><td>via een H⁺-gradiënt, met energie uit brandstof</td><td>H⁺ stroomt door ATP-synthase</td><td>mitochondrium</td></tr>
<tr><td>via een H⁺-gradiënt, met energie uit licht</td><td>H⁺ stroomt door ATP-synthase</td><td>bladgroenkorrel</td></tr></tbody></table></div>
<p>De tweede manier levert bij dieren verreweg het meeste ATP. Je komt haar tegen bij het onderdeel Ademhalingsketen. De derde zie je in het lab Fotosynthese van dichtbij.</p>`
  },
  'a-accu': {
    snap: `<p>Creatinefosfaat is een molecuul dat een fosfaatgroep klaar heeft liggen. Eén enzym zet die over op ADP.</p>
<p class="uh-som">creatinefosfaat + ADP → creatine + ATP</p>
<p>Dat is één stap. Er is geen zuurstof voor nodig en geen glucose. Daarom werkt het meteen, vanaf de eerste seconde.</p>
<p>Zie het als een powerbank naast je telefoon. Hij is snel, maar klein. Na korte tijd is hij leeg.</p>
<p>In rust loopt de reactie de andere kant op. Dan is er ATP over, en daarmee laadt de spier het creatine weer op.</p>`,
    meer: `<p>Creatine wordt in de spier langzaam omgezet in creatinine. Dat is een afvalstof. Het gaat met het bloed naar de nieren en verlaat het lichaam met de urine.</p>
<p>Daar hebben artsen iets aan. Een spier maakt elke dag ongeveer evenveel creatinine. De nieren filteren het uit het bloed en nemen het niet terug op. De concentratie in het bloed is daardoor een goede maat voor hoe goed de nieren filteren.</p>
<p>Stijgt het creatinine in het bloed, dan filteren de nieren minder. Het is een van de meest aangevraagde bepalingen in een ziekenhuis.</p>`,
    voorkennis: [{ stap: 'a-opladen', tekst: 'Stap: Opnieuw opladen', waarom: 'Daar staat hoe een cel van ADP weer ATP maakt.' }]
  },

  /* ---------- Glycolyse en gisting ---------- */
  'g-glycolyse': {
    snap: `<p>De naam zegt wat er gebeurt. <i>Glyco</i> betekent suiker, <i>lyse</i> betekent splitsen.</p>
<p class="uh-som">glucose (6 C) → 2 pyrodruivenzuur (elk 3 C)</p>
<p>Dat gaat niet in één keer, maar in tien kleine stappen. Elke stap heeft een eigen enzym. Al die enzymen zitten los in het grondplasma.</p>
<p>Twee dingen maken de glycolyse bijzonder.</p>
<ul><li>Ze heeft geen organel nodig. Elke cel kan het, ook een bacterie.</li>
<li>Ze heeft geen zuurstof nodig. Ze loopt met én zonder zuurstof op dezelfde manier.</li></ul>
<p>Wat er daarna met het pyrodruivenzuur gebeurt, hangt wel af van zuurstof.</p>`,
    meer: `<p>De glycolyse komt voor in bijna alle organismen: bacteriën, planten, schimmels en dieren. De stappen en de enzymen zijn vrijwel gelijk. Dat wijst op een gemeenschappelijke voorouder die het al kon.</p>
<p>Het is waarschijnlijk een van de oudste reactieketens van het leven. Er zijn twee aanwijzingen.</p>
<ul><li>De eerste twee miljard jaar zat er bijna geen zuurstof in de atmosfeer. Een route zonder zuurstof was toen de enige mogelijkheid.</li>
<li>De eerste cellen hadden geen organellen. De glycolyse heeft die ook niet nodig.</li></ul>
<p>De afbraak in het mitochondrium is er later bij gekomen, als uitbreiding achter de glycolyse.</p>`
  },
  'g-betalen': {
    snap: `<p>Waarom zou een cel ATP uitgeven om ATP te verdienen? Glucose is een stabiel molecuul. Het reageert niet vanzelf.</p>
<p>Een fosfaatgroep maakt de suiker onrustig. Er komen er twee op, één aan elk uiteinde.</p>
<ol><li>ATP geeft een fosfaatgroep aan glucose.</li>
<li>De suiker wordt een beetje omgebouwd.</li>
<li>Een tweede ATP geeft een fosfaatgroep aan het andere uiteinde.</li>
<li>De suiker breekt in het midden. Elke helft heeft drie C-atomen en één fosfaatgroep.</li></ol>
<p>Het is een investering, zoals lucifers kopen om een vuur aan te steken. Verderop komt er meer terug dan erin ging.</p>`,
    meer: `<p>De eerste fosfaatgroep heeft nog een tweede nut. Glucose komt de cel in via een transporteiwit, door diffusie. Dat kan in beide richtingen.</p>
<p>Glucose met een fosfaatgroep is geladen en past niet meer in dat transporteiwit. De suiker zit gevangen in de cel. De concentratie vrije glucose in de cel blijft daardoor laag, zodat er steeds nieuwe glucose naar binnen diffundeert.</p>
<p>Na het breken zijn de twee helften niet gelijk. Een enzym bouwt de ene helft om tot de andere. Vanaf dat punt lopen er per glucose twee gelijke moleculen door de rest van de glycolyse. Alles wat daarna gebeurt, telt dus dubbel.</p>`
  },
  'g-nad': {
    snap: `<p>Zie NAD⁺ als een taxi voor elektronen.</p>
<ul><li><b>NAD⁺</b> is de lege taxi.</li>
<li><b>NADH</b> is de taxi met passagiers: twee elektronen.</li></ul>
<p>Bij een stap van de glycolyse raakt de suiker elektronen kwijt. Die kunnen niet los door de cel zwerven. NAD⁺ vangt ze op.</p>
<p>Met de elektronen komt ook H⁺ mee. Eén H⁺ komt vast te zitten aan de taxi, de andere blijft los in de oplossing. Daarom schrijf je NADH,H⁺.</p>
<p>Die elektronen zijn veel waard. Er zit nog energie in. Verderop, in het mitochondrium, levert die energie ATP op.</p>
<p>Een cel heeft maar weinig taxi’s. Ze moeten dus steeds worden geleegd.</p>`,
    meer: `<p>Het lichaam maakt NAD⁺ uit vitamine B3. FAD, een tweede taxi die je verderop tegenkomt, wordt gemaakt uit vitamine B2.</p>
<p>Dat verklaart waarom je van een vitamine maar een paar milligram per dag nodig hebt. Een taxi raakt niet op. Hij wordt geladen, geleegd en opnieuw gebruikt, duizenden keren. Je hoeft alleen de moleculen aan te vullen die slijten.</p>
<p>Krijgt iemand langdurig te weinig vitamine B3, dan heeft hij te weinig NAD⁺. Vooral weefsels die veel energie gebruiken, lijden daaronder: de huid, de darmen en de hersenen. Die ziekte kwam vroeger veel voor in streken waar mensen bijna alleen maïs aten.</p>`
  },
  'g-winst': {
    snap: `<p>Maak de rekening op voor één molecuul glucose.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>ATP</th></tr></thead><tbody>
<tr><td>investering aan het begin</td><td>− 2</td></tr>
<tr><td>opbrengst: 2 per helft, er zijn twee helften</td><td>+ 4</td></tr>
<tr><td><b>netto</b></td><td><b>+ 2</b></td></tr></tbody></table></div>
<p><b>Netto</b> betekent: wat je overhoudt als je de kosten eraf haalt.</p>
<p>Daarnaast blijven er twee dingen over die nog waarde hebben.</p>
<ul><li>2 NADH: taxi’s vol elektronen.</li>
<li>2 pyrodruivenzuur: nog steeds brandstof, met drie C-atomen elk.</li></ul>
<p>Vergeet die twee niet. Ze bepalen wat er hierna gebeurt.</p>`,
    meer: `<p>De glycolyse haalt maar een klein deel van de energie uit glucose: nog geen tiende. De rest zit nog in het pyrodruivenzuur en in de elektronen van NADH.</p>
<p>Toch is de glycolyse waardevol, om een andere reden: ze is snel. Per seconde kan een spiercel met glycolyse meer ATP maken dan met haar mitochondriën.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>alleen glycolyse</th><th>volledige afbraak</th></tr></thead><tbody>
<tr><td>ATP per glucose</td><td>weinig</td><td>veel</td></tr>
<tr><td>ATP per seconde</td><td>veel</td><td>minder</td></tr></tbody></table></div>
<p>Zuinig en snel gaan niet samen. Welke van de twee een spier kiest, zie je bij het onderdeel Met en zonder zuurstof.</p>`,
    voorkennis: [{ stap: 'g-betalen', tekst: 'Stap: Eerst betalen', waarom: 'Daar staat waarom de glycolyse begint met twee ATP uitgeven.' }]
  },
  'g-vastlopen': {
    snap: `<p>Eén stap van de glycolyse kan alleen doorgaan als er een lege taxi is: NAD⁺.</p>
<p>Normaal gaat het zo.</p>
<ol><li>NAD⁺ neemt elektronen op en wordt NADH.</li>
<li>NADH brengt de elektronen naar het mitochondrium.</li>
<li>Daar gaan ze uiteindelijk naar zuurstof.</li>
<li>De taxi is leeg en gaat terug naar de glycolyse.</li></ol>
<p>Zonder zuurstof loopt stap 3 vast. Alle taxi’s staan vol te wachten. Er komt geen NAD⁺ meer terug.</p>
<p>Bekijk het in de animatie en let op het aantal lege taxi’s. Hier rijden er zes. Een echte cel heeft er veel meer, maar het gaat op dezelfde manier.</p>
<div data-uh-anim="nad-taxis"></div>
<p>De glycolyse stopt dan, ook als er nog volop glucose is. Het probleem is niet de brandstof. Het probleem is dat de elektronen nergens heen kunnen.</p>`,
    meer: `<p>NADH uit de glycolyse zit in het grondplasma. De ademhalingsketen zit in het binnenmembraan van het mitochondrium. NADH kan zelf niet door dat membraan.</p>
<p>De cel lost dat op met een pendeldienst.</p>
<ol><li>In het grondplasma geeft NADH zijn elektronen aan een kleine stof. Het is weer NAD⁺.</li>
<li>Die stof gaat het membraan door.</li>
<li>In het mitochondrium geeft ze de elektronen aan een taxi daar.</li></ol>
<p>Het zijn dus de elektronen die verhuizen, niet de taxi. Dat vervoer is niet gratis. Daarom noemt Binas bij de opbrengst van glucose twee getallen. Je komt dit weer tegen bij de stap <i>De opbrengst</i>.</p>`,
    voorkennis: [{ stap: 'g-nad', tekst: 'Stap: Elektronen opvangen', waarom: 'Daar staat wat NAD⁺ en NADH zijn.' }]
  },
  'g-melkzuur': {
    snap: `<p>De cel heeft een noodoplossing voor de volle taxi’s. Ze laat ze lossen bij het pyrodruivenzuur dat er toch al is.</p>
<p class="uh-som">pyrodruivenzuur + NADH → melkzuur + NAD⁺</p>
<p>Pyrodruivenzuur neemt de elektronen op en wordt melkzuur. De taxi is weer leeg. De glycolyse kan door.</p>
<p>Deze stap levert zelf geen ATP. Het ATP komt nog steeds uit de glycolyse. De stap houdt alleen de glycolyse aan de gang.</p>
<p>Glycolyse en deze stap samen heten <b>melkzuurgisting</b>. Er is geen zuurstof bij nodig. Er komt ook geen CO₂ bij vrij: melkzuur heeft nog steeds drie C-atomen.</p>`,
    meer: `<p>Melkzuurbacteriën leven van melkzuurgisting. Mensen gebruiken ze al duizenden jaren om voedsel te bewaren.</p>
<div class="tabelvak"><table><thead><tr><th>product</th><th>de bacteriën vergisten</th></tr></thead><tbody>
<tr><td>yoghurt</td><td>lactose uit melk</td></tr>
<tr><td>zuurkool</td><td>suikers uit witte kool</td></tr>
<tr><td>kuilgras voor koeien</td><td>suikers uit gras</td></tr></tbody></table></div>
<p>Het melkzuur verlaagt de pH. In een zure omgeving groeien de meeste bacteriën die bederf geven niet. De melkzuurbacteriën kunnen er zelf wel tegen.</p>
<p>In je spieren blijft melkzuur niet lang. Binnen ongeveer een uur na de inspanning is het weer verdwenen. Spierpijn een dag later komt er dus niet door.</p>`,
    voorkennis: [{ stap: 'g-vastlopen', tekst: 'Stap: NAD⁺ raakt op', waarom: 'Daar staat waarom de glycolyse zonder zuurstof vastloopt.' }]
  },
  'g-alcohol': {
    snap: `<p>Gist lost hetzelfde probleem op met één stap extra.</p>
<ol><li>Van pyrodruivenzuur (3 C) splitst CO₂ af. Er blijft ethanal over (2 C).</li>
<li>Ethanal neemt de elektronen van NADH op. Het wordt ethanol.</li>
<li>De taxi is weer leeg: NAD⁺.</li></ol>
<p>Let op de volgorde. Eerst gaat er een C-atoom af, dan pas komen de elektronen erbij.</p>
<p>Ethanol is de alcohol in bier en wijn. Het doel voor de gistcel is niet de alcohol. Het doel is hetzelfde als bij melkzuurgisting: de glycolyse aan de gang houden. De alcohol is afval.</p>`,
    meer: `<p>Ethanol is ook voor gist zelf giftig. Bij een gehalte van ongeveer veertien procent gaan de meeste gistcellen dood. Daarom wordt wijn niet sterker dan dat. Voor sterkere drank moet de alcohol worden geconcentreerd door te destilleren.</p>
<p>In je eigen lever loopt de tweede stap in omgekeerde richting.</p>
<p class="uh-som">ethanol → ethanal → azijnzuur</p>
<p>Het tussenproduct ethanal is giftiger dan ethanol zelf. Het geeft een deel van de klachten van een kater. Sommige mensen hebben een enzym dat ethanal traag afbreekt. Zij krijgen van weinig alcohol al een rood gezicht en hartkloppingen.</p>`,
    voorkennis: [{ stap: 'g-melkzuur', tekst: 'Stap: Melkzuurgisting', waarom: 'Daar staat hoe een cel NADH weer leeg maakt zonder zuurstof.' }]
  },
  'g-gist': {
    meer: `<p>Gist kan beide: met en zonder zuurstof leven. Brouwers maken daar gebruik van.</p>
<ol><li><b>Eerst met lucht.</b> De gist breekt suiker volledig af. Dat levert veel ATP. De cellen delen snel en er komt veel gist.</li>
<li><b>Dan het vat dicht.</b> De zuurstof raakt op. De gist schakelt over op alcoholische gisting.</li></ol>
<p>Louis Pasteur liet rond 1860 zien dat gisting het werk is van levende cellen. Tot dan dachten veel scheikundigen dat het een gewone chemische reactie was. Hij zag ook dat gist zonder lucht veel meer suiker verbruikt dan met lucht.</p>`
  },

  /* ---------- In het mitochondrium ---------- */
  'm-organel': {
    snap: `<p>Een mitochondrium heeft vier delen. Leer ze van buiten naar binnen.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>kenmerk</th></tr></thead><tbody>
<tr><td>buitenmembraan</td><td>glad, laat kleine moleculen door</td></tr>
<tr><td>ruimte tussen de membranen</td><td>smal</td></tr>
<tr><td>binnenmembraan</td><td>geplooid, laat bijna niets vanzelf door</td></tr>
<tr><td>matrix</td><td>vloeistof met veel enzymen</td></tr></tbody></table></div>
<p>Zoek de delen op in de foto. De dunne lijnen zijn de plooien van het binnenmembraan.</p>
<p>De glycolyse was buiten het mitochondrium, in het grondplasma. Alles wat nu komt, gebeurt binnenin. Let bij elke volgende stap op: is het de matrix of het binnenmembraan?</p>`,
    meer: `<p>Mitochondriën lijken op bacteriën. Dat is geen toeval.</p>
<ul><li>Ze hebben eigen DNA, in de vorm van een ring.</li>
<li>Ze hebben eigen ribosomen, die lijken op die van bacteriën.</li>
<li>Ze ontstaan alleen door deling van een bestaand mitochondrium.</li>
<li>Ze hebben twee membranen.</li></ul>
<p>De verklaring: ruim anderhalf miljard jaar geleden nam een cel een bacterie op die zuurstof kon gebruiken. De bacterie werd niet verteerd, maar bleef leven in de cel. Beide hadden er voordeel van. Dat heet de endosymbiosetheorie.</p>
<p>Je mitochondriën komen allemaal van je moeder. Ze zaten in de eicel.</p>`
  },
  'm-decarb': {
    snap: `<p>Het woord lijkt moeilijk, maar je kunt het ontleden. Een carboxylgroep is de groep COOH aan een zuur. <b>De</b>carboxylering is: die groep eraf halen. Hij komt vrij als CO₂.</p>
<p class="uh-som">pyrodruivenzuur (3 C) → CO₂ (1 C) + een stuk met 2 C</p>
<p>Tel de C-atomen: 3 = 1 + 2. Er gaat niets verloren.</p>
<p>Het stuk van twee C-atomen heet een acetylgroep. Het kan niet los blijven rondzwemmen. Het komt vast te zitten aan een drager: co-enzym A. Zie die drager als een handvat. Samen heten ze acetyl-CoA.</p>
<p>Bij deze stap ontstaat ook NADH. Dit gebeurt met elk van de twee moleculen pyrodruivenzuur.</p>`,
    meer: `<p>Acetyl-CoA is een kruispunt in de stofwisseling. Er komen wegen samen, en er vertrekken wegen.</p>
<ul><li><b>Het ontstaat uit:</b> koolhydraten, vetzuren en een deel van de aminozuren.</li>
<li><b>De cel maakt ervan:</b> CO₂ en ATP via de citroenzuurcyclus, of nieuwe vetzuren, of cholesterol.</li></ul>
<p>Is er meer brandstof dan de cel nodig heeft, dan gaat acetyl-CoA niet de cyclus in. De cel bouwt er vetzuren van. Zo wordt een overschot aan suiker omgezet in vet.</p>
<p>De omgekeerde weg bestaat bij dieren niet. Van acetyl-CoA kan een dier geen glucose maken.</p>`
  },
  'm-cyclusin': {
    snap: `<p>Tel weer de C-atomen.</p>
<p class="uh-som">2 C (van acetyl-CoA) + 4 C (oxaalazijnzuur) = 6 C (citroenzuur)</p>
<p>Co-enzym A laat hierbij los. Het handvat is weer vrij en haalt een volgende acetylgroep op.</p>
<p>Vergelijk de cyclus met een rotonde.</p>
<ul><li>De acetylgroep rijdt de rotonde op.</li>
<li>Onderweg verlaten C-atomen de rotonde als CO₂.</li>
<li>De rotonde zelf blijft liggen.</li></ul>
<p>Oxaalazijnzuur is de rotonde. Het neemt de acetylgroep op en wordt er later weer uit teruggevormd. Daarom heet het een cyclus en geen keten.</p>`,
    meer: `<p>De cyclus is in 1937 ontdekt door Hans Krebs. Hij werkte met fijngemalen borstspier van duiven. Dat weefsel verbruikt veel zuurstof.</p>
<p>Krebs voegde een kleine hoeveelheid van een stof uit de cyclus toe, bijvoorbeeld citroenzuur. Het weefsel ging daarna veel meer zuurstof verbruiken. Het was veel meer dan nodig om dat beetje citroenzuur te verbranden.</p>
<p>Zijn conclusie: de stof wordt niet opgebruikt. Ze helpt bij de afbraak van iets anders en komt daarna terug. Zo werkt een katalysator, en zo werkt een cyclus.</p>
<p>Krebs kreeg in 1953 de Nobelprijs. De cyclus heet daarom ook wel de krebscyclus.</p>`,
    voorkennis: [{ stap: 'm-decarb', tekst: 'Stap: Decarboxylering', waarom: 'Daar staat hoe acetyl-CoA ontstaat.' }]
  },
  'm-ronde': {
    snap: `<p>Volg eerst de C-atomen door één ronde.</p>
<p class="uh-som">6 C → 5 C + CO₂ → 4 C + CO₂ → ombouwen → oxaalazijnzuur (4 C)</p>
<p>Er gaan twee C-atomen in en er gaan er twee uit, als CO₂.</p>
<p>Kijk nu waar de energie blijft.</p>
<div class="tabelvak"><table><thead><tr><th>opbrengst van één ronde</th><th>wat het is</th></tr></thead><tbody>
<tr><td>1 ATP</td><td>direct bruikbaar</td></tr>
<tr><td>3 NADH en 1 FADH₂</td><td>taxi’s vol elektronen</td></tr></tbody></table></div>
<p>Het meeste zit dus in de taxi’s. De cyclus zelf maakt weinig ATP. Zijn eigenlijke product zijn de elektronen. Die leveren pas ATP op in de ademhalingsketen.</p>
<p>FADH₂ is een tweede soort taxi. Hij werkt net als NADH.</p>`,
    meer: `<p>De cyclus is niet alleen een afbraakroute. Het is ook een magazijn van bouwstoffen.</p>
<p>De tussenstoffen worden op verschillende plekken afgetapt.</p>
<ul><li>Van enkele tussenstoffen maakt de cel aminozuren.</li>
<li>Een andere tussenstof is het begin van heem, de groep in hemoglobine die O₂ bindt.</li></ul>
<p>Wie aftapt, moet ook aanvullen. Anders raakt het oxaalazijnzuur op en staat de rotonde stil. De cel vult daarom steeds tussenstoffen bij, onder andere uit pyrodruivenzuur.</p>
<p>De cyclus verbindt zo de afbraak van brandstof met de opbouw van nieuwe stoffen.</p>`
  },
  'm-koolstof': {
    snap: `<p>De brandstof is nu op: er is geen C-atoom van de glucose meer over. Toch is er nog bijna geen ATP gemaakt.</p>
<div class="tabelvak"><table><thead><tr><th>tot nu toe, per glucose</th><th>ATP</th></tr></thead><tbody>
<tr><td>glycolyse, netto</td><td>2</td></tr>
<tr><td>citroenzuurcyclus, twee rondes</td><td>2</td></tr></tbody></table></div>
<p>Waar is de energie dan? In de taxi’s. Bij elke stap waar CO₂ afsplitste, en bij een paar andere, zijn elektronen overgedragen op NAD⁺ of FAD.</p>
<p>De koolstof is dus weg, maar de energie nog niet. Die zit in de elektronen van NADH en FADH₂.</p>
<p>Tel zelf na waar de CO₂ vrijkomt bij <i>Vrij proberen</i>.</p>`,
    meer: `<p>Dit beantwoordt een vraag die veel mensen fout hebben. Iemand valt tien kilo vet af. Waar is dat vet gebleven?</p>
<p>Vaak gegeven antwoorden zijn: omgezet in energie, in warmte, of uitgezweet. Geen van drie klopt. Atomen verdwijnen niet.</p>
<p>De C-atomen van het vet zijn in CO₂ terechtgekomen. De H-atomen in water. Australische onderzoekers rekenden het na. Van de massa van het vet verlaat ruim vier vijfde het lichaam via de longen, als CO₂. De rest wordt water.</p>
<p>Je ademt je vet dus grotendeels uit. Sneller ademen helpt overigens niet. De cel moet het vet eerst afbreken.</p>`
  },

  /* ---------- Ademhalingsketen ---------- */
  'k-afgeven': {
    snap: `<p>Nu worden de taxi’s gelost. NADH en FADH₂ geven hun elektronen af aan het eerste eiwit van een rij in het binnenmembraan.</p>
<p>De rij werkt als mensen die emmers doorgeven bij een brand.</p>
<ul><li>Het eerste eiwit pakt de elektronen aan.</li>
<li>Het geeft ze door aan het volgende.</li>
<li>Elk volgend eiwit trekt iets harder aan elektronen dan het vorige. Daardoor gaan ze maar één kant op.</li></ul>
<p>Na het lossen zijn de taxi’s weer leeg: NAD⁺ en FAD. Ze gaan terug naar de citroenzuurcyclus en halen nieuwe elektronen op.</p>
<p>De keten heet een keten omdat de eiwitten elkaar de elektronen doorgeven, als schakels.</p>`,
    meer: `<p>De keten bestaat uit vier grote eiwitcomplexen. Ze zijn genummerd: I, II, III en IV. Daartussen bewegen twee kleine pendelaars.</p>
<ul><li>De ene is een vetachtig molecuul dat ín het membraan zwemt. Je kent het misschien van potjes in de drogist: co-enzym Q10.</li>
<li>De andere is een klein eiwit dat lángs het membraan schuift.</li></ul>
<p>In de complexen zitten atomen ijzer. Een ijzeratoom kan een elektron opnemen en weer afgeven. Daar draait de hele keten op.</p>
<p>IJzer heb je dus niet alleen nodig voor hemoglobine. Bij een tekort aan ijzer ben je ook moe doordat je mitochondriën minder goed werken.</p>`
  },
  'k-pompen': {
    snap: `<p>De elektronen gaan van eiwit naar eiwit als een bal die een trap af stuitert. Bij elke trede verliezen ze een beetje energie.</p>
<p>Die energie gaat niet verloren. Het eiwit gebruikt haar om H⁺ door het membraan te duwen: van de matrix naar de ruimte tussen de twee membranen.</p>
<p>Het binnenmembraan laat H⁺ niet vanzelf terug. Er komen er dus steeds meer aan de ene kant.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>hoeveelheid H⁺</th></tr></thead><tbody>
<tr><td>ruimte tussen de membranen</td><td>veel</td></tr>
<tr><td>matrix</td><td>weinig</td></tr></tbody></table></div>
<p>Dat verschil is de <b>gradiënt</b>. Vergelijk het met water achter een stuwdam. Het doet nog niets, maar er zit energie in opgeslagen.</p>`,
    meer: `<p>De gradiënt bestaat uit twee delen die dezelfde kant op werken.</p>
<ul><li><b>Concentratie.</b> Er is aan de ene kant meer H⁺ dan aan de andere.</li>
<li><b>Lading.</b> H⁺ is positief. De kant met veel H⁺ is dus positief geladen ten opzichte van de matrix.</li></ul>
<p>Beide duwen H⁺ terug naar de matrix. Samen heten ze de protonaandrijvende kracht.</p>
<p>Het idee dat een cel energie opslaat in een gradiënt van H⁺, kwam in 1961 van Peter Mitchell. Bijna niemand geloofde hem. Onderzoekers zochten naar een tussenstof met veel energie en vonden die niet. Die bestond ook niet. Mitchell kreeg in 1978 de Nobelprijs.</p>`,
    voorkennis: [{ stap: 'k-afgeven', tekst: 'Stap: Elektronen afgeven', waarom: 'Daar staat hoe de elektronen in de keten komen.' }]
  },
  'k-zuurstof': {
    snap: `<p>De elektronen moeten aan het eind van de keten ergens blijven. Zuurstof vangt ze op.</p>
<p>Wat gebeurt er zonder zuurstof? Denk aan een file.</p>
<ol><li>Het laatste eiwit kan zijn elektronen niet kwijt.</li>
<li>Het eiwit ervoor dan ook niet.</li>
<li>De hele keten staat vol en stil.</li>
<li>NADH kan niet meer lossen.</li></ol>
<p>Zuurstof is dus de afvoer van de keten. Zonder afvoer stroomt er niets.</p>
<p>Zuurstof komt pas hier in beeld, helemaal aan het eind. Het reageert niet met de glucose zelf. Het neemt alleen de elektronen op die van de glucose afkomstig zijn. Met H⁺ erbij wordt het water.</p>`,
    meer: `<p>Het water dat hier ontstaat, is echt water. Een mens maakt er ongeveer drie deciliter per dag van.</p>
<p>Voor sommige dieren is dat genoeg om van te leven.</p>
<ul><li>De kangoeroerat uit de woestijn van Noord-Amerika drinkt nooit. Hij eet droge zaden. Al zijn water komt uit de afbraak van zijn voedsel.</li>
<li>Een kameel bewaart vet in zijn bult, geen water. Bij de afbraak van vet komt veel water vrij.</li></ul>
<p>Dieren in de woestijn zijn vooral zuinig met wat ze verliezen. Hun nieren maken sterk geconcentreerde urine, en ze ademen weinig waterdamp uit.</p>`,
    voorkennis: [{ stap: 'k-pompen', tekst: 'Stap: Pompen', waarom: 'Daar staat wat de elektronen onderweg in de keten doen.' }]
  },
  'k-complex4': {
    meer: `<p>Complex IV heeft een lastige taak. Een molecuul O₂ moet meer elektronen opnemen voordat het water kan worden. Ze komen één voor één aan.</p>
<p>Een molecuul O₂ dat nog niet alle elektronen heeft, is gevaarlijk. Het is dan heel reactief en beschadigt eiwitten, vetten en DNA.</p>
<p>Complex IV houdt het O₂ daarom stevig vast tussen een atoom ijzer en een atoom koper. Het laat pas los als de reactie helemaal af is. Dan komt er alleen water vrij.</p>
<p>Elders in de keten ontsnapt er soms toch een elektron naar O₂. Cellen hebben enzymen die de reactieve deeltjes die dan ontstaan onschadelijk maken.</p>`
  },
  'k-synthase': {
    snap: `<p>Het water achter de stuwdam mag nu terugstromen, maar alleen door een turbine. Die turbine is ATP-synthase.</p>
<ol><li>H⁺ kan alleen via dit eiwit terug naar de matrix.</li>
<li>De stroom van H⁺ laat een deel van het eiwit draaien.</li>
<li>Door het draaien verandert de kop van vorm.</li>
<li>De kop duwt ADP en fosfaat tegen elkaar. Er ontstaat ATP.</li></ol>
<p>Zet de hele weg van de energie op een rij:</p>
<p class="uh-som">brandstof → elektronen in NADH → H⁺-gradiënt → draaiing → ATP</p>
<p>De naam is een samenvatting. <b>Oxidatief</b>: er gaan elektronen naar zuurstof. <b>Fosforylering</b>: er komt een fosfaatgroep aan ADP.</p>`,
    voorkennis: [{ stap: 'k-pompen', tekst: 'Stap: Pompen', waarom: 'Daar staat hoe de H⁺-gradiënt ontstaat.' }]
  },
  'k-draaiend': {
    meer: `<p>Dat ATP-synthase echt draait, is in 1997 zichtbaar gemaakt. Japanse onderzoekers zetten de kop van het eiwit vast op een glasplaatje. Aan de as maakten ze een lang draadje van eiwit vast, met een kleurstof die licht geeft. Onder de microscoop zagen ze het draadje ronddraaien.</p>
<p>Een paar getallen:</p>
<ul><li>ruim honderd omwentelingen per seconde;</li>
<li>drie ATP per omwenteling.</li></ul>
<p>Het eiwit kan ook achteruit. Is er veel ATP en geen gradiënt, dan splitst het ATP en pompt het H⁺ de andere kant op. Het is dus een motor die in twee richtingen werkt.</p>
<p>Voor het ontrafelen van dit mechanisme is in 1997 de Nobelprijs voor scheikunde uitgereikt.</p>`
  },
  'k-opbrengst': {
    snap: `<p>Drie getallen voor hetzelfde. Dat is verwarrend. Ze horen bij drie manieren van tellen.</p>
<div class="tabelvak"><table><thead><tr><th>getal</th><th>hoe geteld</th></tr></thead><tbody>
<tr><td>38</td><td>met de hele getallen uit Binas, zonder kosten</td></tr>
<tr><td>36</td><td>hetzelfde, maar met de kosten voor het vervoer van de elektronen uit het grondplasma</td></tr>
<tr><td>30 tot 32</td><td>met gemeten waarden per NADH en FADH₂. Die zijn lager dan de hele getallen</td></tr></tbody></table></div>
<p>De gemeten waarden zijn lager omdat de H⁺-gradiënt ook voor andere dingen wordt gebruikt, zoals het vervoer van stoffen door het binnenmembraan.</p>
<p>Voor een toets reken je met de getallen uit Binas, tenzij de vraag iets anders zegt. Lees dus goed wat er gegeven is.</p>`,
    meer: `<p>Hoe goed benut een cel de energie uit glucose? Bij volledige verbranding van één mol glucose komt ongeveer 2900 kJ vrij.</p>
<p>Reken met dertig ATP per glucose en ongeveer 50 kJ per mol ATP in de cel.</p>
<p class="uh-som">30 × 50 = 1500 kJ van de 2900 kJ</p>
<p>Ongeveer de helft komt dus in ATP terecht. De rest wordt warmte. Een benzinemotor zet nog geen derde van de energie uit de brandstof om in beweging.</p>
<p>Die warmte is voor ons geen verlies. Ze houdt je lichaam op temperatuur. Als je het koud hebt, ga je rillen: je spieren verbruiken ATP zonder dat je beweegt, alleen om de warmte.</p>`,
    voorkennis: [{ stap: 'g-vastlopen', tekst: 'Stap: NAD⁺ raakt op', waarom: 'Bij Leg me meer uit staat daar hoe de elektronen uit het grondplasma het mitochondrium in komen.' }]
  },

  /* ---------- Vet, eiwit en RQ ---------- */
  'v-glycogeen': {
    snap: `<p>Glycogeen is een lange, vertakte keten van duizenden glucosemoleculen. Waarom bewaart een cel geen losse glucose?</p>
<ul><li><b>Osmose.</b> Elk opgelost deeltje trekt water aan. Duizend losse glucosemoleculen trekken duizend keer zo hard als één molecuul glycogeen. Een cel vol losse glucose zou opzwellen.</li>
<li><b>Snelheid.</b> Door de vertakkingen heeft glycogeen heel veel uiteinden. Aan elk uiteinde kan een enzym tegelijk glucose losknippen.</li></ul>
<p>Er zijn twee voorraden met een eigen taak.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>bedoeld voor</th></tr></thead><tbody>
<tr><td>lever</td><td>het hele lichaam, via het bloed</td></tr>
<tr><td>spier</td><td>die spier zelf</td></tr></tbody></table></div>`,
    meer: `<p>Een spier kan zijn glycogeen niet delen met de rest van het lichaam. Bij de afbraak ontstaat glucose met een fosfaatgroep. Die kan de cel niet uit. De lever heeft een enzym dat de fosfaatgroep verwijdert. De spier heeft dat enzym niet.</p>
<p>De voorraad is beperkt. Een getrainde loper heeft genoeg glycogeen voor ongeveer anderhalf tot twee uur hard lopen. Daarna moet het lichaam bijna helemaal op vet draaien. Dat levert per seconde minder ATP.</p>
<p>Marathonlopers kennen dat moment, rond de dertig kilometer. Ze noemen het <i>de man met de hamer</i>. Het tempo zakt plotseling in.</p>`,
    voorkennis: [{ naar: '../vertering/index.html', tekst: 'Vertering, opname en lever', waarom: 'Daar zie je hoe de lever glucose opslaat en weer afgeeft aan het bloed.' }]
  },
  'v-vet': {
    snap: `<p>Waarom zit er in vet meer energie? Vergelijk de moleculen.</p>
<ul><li>In een koolhydraat zit aan bijna elk C-atoom al een O-atoom. Het is half verbrand.</li>
<li>In een vetzuur zitten aan de C-atomen bijna alleen H-atomen. Er valt nog alles te verbranden.</li></ul>
<p>Meer H aan de koolstof betekent meer elektronen voor de taxi’s, en dus meer ATP.</p>
<p>Er is nog een verschil. Glycogeen bindt veel water. Elke gram glycogeen neemt een paar gram water mee. Vet stoot water af en wordt droog opgeslagen.</p>
<p>Een voorraad vet is daardoor veel lichter dan een voorraad glycogeen met evenveel energie.</p>`,
    meer: `<p>Vet heeft ook nadelen als brandstof.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>koolhydraat</th><th>vet</th></tr></thead><tbody>
<tr><td>energie per gram</td><td>minder</td><td>meer</td></tr>
<tr><td>ATP per molecuul O₂</td><td>meer</td><td>minder</td></tr>
<tr><td>hoe snel beschikbaar</td><td>snel</td><td>traag</td></tr>
<tr><td>kan zonder zuurstof</td><td>ja</td><td>nee</td></tr></tbody></table></div>
<p>Vet is dus de beste brandstof om op te slaan, en koolhydraat de beste om hard op te werken.</p>
<p>Je lichaam mengt de twee. In rust en bij rustig bewegen verbrand je vooral vet. Hoe harder je werkt, hoe groter het aandeel koolhydraat. Bij een sprint is zuurstof de beperking, en dan telt hoeveel ATP je per O₂ krijgt.</p>`
  },
  'v-afbreken': {
    snap: `<p>Een vetmolecuul bestaat uit vier delen: één glycerol met daaraan drie vetzuren. Een enzym knipt ze eerst los. Daarna gaat elk deel zijn eigen weg.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>grootte</th><th>route</th></tr></thead><tbody>
<tr><td>glycerol</td><td>3 C</td><td>stapt halverwege de glycolyse in</td></tr>
<tr><td>vetzuur</td><td>lange keten, vaak 16 of 18 C</td><td>wordt in de matrix in stukjes geknipt</td></tr></tbody></table></div>
<p>Het knippen van een vetzuur begint aan één kant. Telkens gaan er twee C-atomen af. Die twee komen aan co-enzym A te zitten.</p>
<p>Een vetzuur met 18 C-atomen levert zo negen acetyl-CoA. Die gaan de citroenzuurcyclus in, net als acetyl-CoA uit glucose.</p>`,
    meer: `<p>De afbraak van vetzuren heet bèta-oxidatie. De naam komt van de plek waar de keten breekt: tussen het tweede en het derde C-atoom, geteld vanaf het uiteinde met de zuurgroep. Het tweede C-atoom heet in de scheikunde het bèta-atoom.</p>
<p>Een lang vetzuur kan niet zelf door het binnenmembraan van het mitochondrium. Het wordt eerst vastgemaakt aan een dragermolecuul: carnitine. Aan de binnenkant laat carnitine weer los en gaat terug voor het volgende vetzuur.</p>
<p>Die stap bepaalt hoe snel een cel vet kan verbranden. Het is een van de redenen dat vet trager beschikbaar is dan glucose.</p>`,
    voorkennis: [{ stap: 'm-decarb', tekst: 'Stap: Decarboxylering', waarom: 'Daar staat wat acetyl-CoA is en waar het heen gaat.' }]
  },
  'v-zuurstof': {
    snap: `<p>Vergelijk wat de eerste stappen van de afbraak direct opleveren.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>glucose (glycolyse)</th><th>vetzuur (knippen)</th></tr></thead><tbody>
<tr><td>ATP direct</td><td>ja</td><td>nee</td></tr>
<tr><td>volle taxi’s</td><td>NADH</td><td>NADH en FADH₂</td></tr>
<tr><td>noodoplossing om taxi’s te legen</td><td>gisting</td><td>bestaat niet</td></tr></tbody></table></div>
<p>Bij glucose kan de cel zonder zuurstof toch een beetje ATP maken. De glycolyse levert het direct, en gisting leegt de taxi’s.</p>
<p>Bij een vetzuur levert het knippen zelf geen ATP. Alles wat het oplevert, moet nog langs de ademhalingsketen. En die staat stil zonder zuurstof.</p>`,
    meer: `<p>Je hersenen gebruiken bijna geen vetzuren. Vetzuren komen slecht door de wand van de bloedvaten in de hersenen. De hersenen draaien op glucose: ruim honderd gram per dag.</p>
<p>Wat als iemand dagenlang niet eet? De voorraad glycogeen in de lever is na een dag op.</p>
<ol><li>De lever breekt vetzuren af tot acetyl-CoA.</li>
<li>Van acetyl-CoA maakt de lever kleine, oplosbare moleculen: ketonlichamen.</li>
<li>Die gaan met het bloed naar de hersenen.</li>
<li>Hersencellen maken er weer acetyl-CoA van.</li></ol>
<p>Zo kunnen de hersenen toch op vet draaien, via een omweg. Iemand die vast, kun je herkennen aan een zoetige geur van de adem: een van de ketonlichamen is aceton.</p>`,
    voorkennis: [{ stap: 'v-afbreken', tekst: 'Stap: Vet afbreken', waarom: 'Daar staat hoe een vetzuur in stukjes van twee C-atomen wordt geknipt.' }]
  },
  'v-eiwit': {
    snap: `<p>Een aminozuur heeft twee delen: een skelet van C-atomen en een groep met stikstof, de NH₂-groep. Koolhydraten en vetten hebben geen stikstof. Dat maakt eiwit als brandstof anders.</p>
<ol><li>De NH₂-groep gaat eraf. Er ontstaat ammoniak. Dat is giftig.</li>
<li>De lever maakt van ammoniak het veel minder giftige ureum.</li>
<li>Ureum gaat met het bloed naar de nieren en verlaat het lichaam met de urine.</li>
<li>Het skelet van C-atomen blijft over. Het wordt omgebouwd tot pyrodruivenzuur, acetyl-CoA of een stof uit de citroenzuurcyclus.</li></ol>
<p>Het lichaam heeft geen voorraad eiwit om te verbranden. Het gebruikt aminozuren als brandstof als je er meer eet dan je nodig hebt, of bij langdurig vasten.</p>`,
    meer: `<p>Niet elk dier maakt ureum. Wat een dier met zijn stikstof doet, hangt af van hoeveel water het heeft.</p>
<div class="tabelvak"><table><thead><tr><th>dier</th><th>afvalstof</th><th>water nodig</th></tr></thead><tbody>
<tr><td>de meeste vissen</td><td>ammoniak</td><td>heel veel</td></tr>
<tr><td>zoogdieren</td><td>ureum</td><td>matig</td></tr>
<tr><td>vogels en veel reptielen</td><td>urinezuur</td><td>bijna geen</td></tr></tbody></table></div>
<p>Een vis loost ammoniak direct in het water om hem heen. Het wordt meteen verdund.</p>
<p>Urinezuur lost slecht op. Het verlaat het lichaam als een witte pasta. Dat is het witte deel van vogelpoep. Voor een dier in een ei is dat de enige mogelijkheid: het afval moet in het ei blijven zonder het embryo te vergiftigen.</p>`,
    voorkennis: [{ naar: '../nieren/index.html', tekst: 'Nieren', waarom: 'Daar zie je hoe ureum uit het bloed wordt gefilterd.' }]
  },
  'v-rq': {
    snap: `<p>Het RQ is een deling.</p>
<p class="uh-som">RQ = aantal CO₂ dat ontstaat : aantal O₂ dat wordt gebruikt</p>
<p>Voor glucose lees je het af uit de reactievergelijking.</p>
<p class="uh-som">C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O<br>RQ = 6 : 6 = 1</p>
<p>In vet zit weinig zuurstof in het molecuul zelf. Er is dus meer O₂ van buiten nodig. Een voorbeeld met het vetzuur palmitinezuur:</p>
<p class="uh-som">C₁₆H₃₂O₂ + 23 O₂ → 16 CO₂ + 16 H₂O<br>RQ = 16 : 23 = 0,70</p>
<p>Meet je bij iemand hoeveel O₂ hij opneemt en hoeveel CO₂ hij afgeeft, dan weet je dus welke brandstof hij vooral gebruikt.</p>`,
    meer: `<p>Bij een inspanningstest ademt een sporter door een masker. Een apparaat meet de O₂ en CO₂ in de uitgeademde lucht en rekent steeds het RQ uit.</p>
<div class="tabelvak"><table><thead><tr><th>situatie</th><th>RQ ongeveer</th><th>brandstof</th></tr></thead><tbody>
<tr><td>rust</td><td>0,8</td><td>een mengsel, vooral vet</td></tr>
<tr><td>stevige inspanning</td><td>tegen de 1</td><td>vooral koolhydraat</td></tr>
<tr><td>maximale inspanning</td><td>boven de 1</td><td></td></tr></tbody></table></div>
<p>Boven de 1 lijkt onmogelijk voor een brandstof. De verklaring: bij maximale inspanning komt er veel melkzuur in het bloed. Het bloed vangt het zuur op, en daarbij komt extra CO₂ vrij. Die adem je uit bovenop de CO₂ van de verbranding.</p>
<p>Trainers gebruiken dit punt om te bepalen hoe zwaar iemand kan trainen.</p>`
  },

  /* ---------- Met en zonder zuurstof ---------- */
  's-start': {
    snap: `<p>Een spier heeft drie manieren om ATP te maken. Ze verschillen in hoe snel ze op gang komen en hoe lang ze het volhouden.</p>
<div class="tabelvak"><table><thead><tr><th>bron</th><th>op gang</th><th>houdt het vol</th></tr></thead><tbody>
<tr><td>fosfaataccu</td><td>direct</td><td>heel kort</td></tr>
<tr><td>melkzuurgisting</td><td>binnen seconden</td><td>kort</td></tr>
<tr><td>aerobe dissimilatie</td><td>traag</td><td>uren</td></tr></tbody></table></div>
<p>De eerste twee hebben geen zuurstof nodig. De derde wel.</p>
<p>De drie lossen elkaar niet af zoals lopers in een estafette. Ze werken tegelijk. Alleen het aandeel van elk verandert.</p>
<p>Kijk in het beeld welke bron op elk moment het grootste deel levert.</p>`,
    meer: `<p>Na een sprint sta je nog minutenlang te hijgen. Je spieren doen niets meer, maar je neemt veel meer zuurstof op dan in rust. Waarom?</p>
<p>Tijdens de sprint heeft je lichaam geleend. Nu betaalt het terug.</p>
<ul><li>De fosfaataccu wordt opgeladen. Dat kost ATP.</li>
<li>Het melkzuur wordt opgeruimd.</li>
<li>De zuurstof die in de spieren was opgeslagen, wordt aangevuld.</li>
<li>Je hart en ademspieren werken nog harder dan in rust.</li></ul>
<p>Die extra zuurstof na afloop heet de zuurstofschuld. Hoe zwaarder de inspanning was, hoe langer het terugbetalen duurt.</p>`,
    voorkennis: [{ stap: 'a-accu', tekst: 'Stap: De fosfaataccu', waarom: 'Daar staat hoe creatinefosfaat ATP levert.' }]
  },
  's-daarna': {
    snap: `<p>Waarom komt de aerobe dissimilatie zo traag op gang? De mitochondriën staan klaar. Het probleem is de aanvoer van zuurstof.</p>
<p>Zuurstof legt een lange weg af:</p>
<p class="uh-som">longen → bloed → hart → slagaders → haarvaten → spiercel → mitochondrium</p>
<p>Bij een start moet die hele keten op toeren komen.</p>
<ul><li>Je gaat sneller en dieper ademen.</li>
<li>Je hart gaat sneller slaan en pompt per slag meer bloed weg.</li>
<li>De bloedvaten in de werkende spieren gaan wijder open.</li></ul>
<p>Dat duurt tientallen seconden. Daarna is er genoeg zuurstof en neemt de aerobe dissimilatie het over. Die kan het urenlang volhouden, zolang er brandstof is.</p>`,
    meer: `<p>Duurtraining verandert de hele aanvoerlijn. Na weken tot maanden trainen is er het volgende veranderd.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>aanpassing</th></tr></thead><tbody>
<tr><td>hart</td><td>pompt per slag meer bloed weg</td></tr>
<tr><td>bloed</td><td>meer volume</td></tr>
<tr><td>spier</td><td>meer haarvaten rond elke spiervezel</td></tr>
<tr><td>spiercel</td><td>meer en grotere mitochondriën</td></tr></tbody></table></div>
<p>Het gevolg is dubbel. De aerobe dissimilatie komt sneller op gang, en ze kan per seconde meer ATP leveren. Een getrainde sporter hoeft bij hetzelfde tempo dus minder anaeroob bij te springen.</p>
<p>Deze aanpassingen verdwijnen weer als iemand een tijd stopt met trainen.</p>`,
    voorkennis: [{ naar: '../hart-en-bloeddruk/index.html', tekst: 'Hart en bloeddruk', waarom: 'Daar zie je hoe het hart bij inspanning meer bloed gaat rondpompen.' }]
  },
  's-sprint': {
    snap: `<p>Zie het als vraag en aanbod.</p>
<ul><li><b>Vraag:</b> hoeveel ATP de spier per seconde nodig heeft. Die hangt af van hoe hard je werkt.</li>
<li><b>Aanbod met zuurstof:</b> hoeveel ATP de mitochondriën per seconde kunnen leveren. Daar zit een maximum aan. Je hart en longen kunnen maar een bepaalde hoeveelheid zuurstof aanvoeren.</li></ul>
<p>Een voorbeeld met verzonnen eenheden. De spier vraagt 500. De mitochondriën leveren hoogstens 300.</p>
<p class="uh-som">500 − 300 = 200</p>
<p>Die 200 moet ergens anders vandaan komen: uit de fosfaataccu en de melkzuurgisting.</p>
<p>Dat houd je niet lang vol. De accu raakt leeg en het melkzuur hoopt zich op.</p>`,
    meer: `<p>Niet elke spiervezel is even goed in sprinten. Er zijn twee hoofdtypen. Je vindt ze in Binas 90B.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>langzame vezels</th><th>snelle vezels</th></tr></thead><tbody>
<tr><td>mitochondriën</td><td>veel</td><td>weinig</td></tr>
<tr><td>kleur</td><td>rood</td><td>licht</td></tr>
<tr><td>vooral</td><td>aeroob</td><td>anaeroob</td></tr>
<tr><td>vermoeid</td><td>laat</td><td>snel</td></tr></tbody></table></div>
<p>Je ziet het verschil op je bord. De poot van een kip is donker vlees: de kip staat en loopt de hele dag. De borst is licht vlees: een kip vliegt zelden, en dan maar kort.</p>
<p>Elk mens heeft een mengsel van beide typen. De verhouding is voor een groot deel aangeboren. Meer hierover vind je in het lab Spieren.</p>`
  },
  's-lever': {
    snap: `<p>Melkzuur is geen afval. Er zit nog bijna alle energie van de glucose in. Het lichaam gooit het daarom niet weg.</p>
<p>Volg de route.</p>
<ol><li>De spier maakt melkzuur en geeft het af aan het bloed.</li>
<li>Het bloed brengt het naar de lever.</li>
<li>De lever bouwt er weer glucose van. Daarvoor heeft de lever wel zuurstof en ATP nodig.</li>
<li>De glucose gaat met het bloed terug naar de spier, of wordt glycogeen.</li></ol>
<p>Het is dus een kringloop tussen spier en lever. De spier leent tijdens de inspanning. De lever lost de lening later af, als er weer zuurstof genoeg is.</p>`,
    meer: `<p>De lever is niet de enige afnemer. Je hart gebruikt graag melkzuur als brandstof.</p>
<p>Hartspiercellen zitten vol mitochondriën en krijgen altijd veel zuurstof. Ze zetten melkzuur weer om in pyrodruivenzuur en breken dat volledig af.</p>
<p>Tijdens een zware inspanning draait het hart dus voor een deel op het melkzuur dat de beenspieren maken. Ook rustende spieren en spiervezels van het langzame type nemen melkzuur op en verbranden het.</p>
<p>Melkzuur is zo een manier om brandstof te verplaatsen: van cellen die te weinig zuurstof hebben naar cellen die genoeg hebben.</p>`,
    voorkennis: [{ stap: 'g-melkzuur', tekst: 'Stap: Melkzuurgisting', waarom: 'Daar staat hoe en waarom een spiercel melkzuur maakt.' }]
  },
  's-zeeolifant': {
    meer: `<p>Een duikend zoogdier neemt zijn zuurstof mee. Niet in de longen: die worden op diepte platgedrukt. De voorraad zit in het bloed en in de spieren.</p>
<ul><li>Het dier heeft veel bloed, met veel hemoglobine.</li>
<li>In de spieren zit veel myoglobine. Daardoor is het vlees bijna zwart.</li></ul>
<p>Tijdens de duik bezuinigt het lichaam. Dat heet de duikreflex.</p>
<ul><li>Het hart gaat veel langzamer slaan.</li>
<li>De bloedvaten naar spieren, huid en darmen gaan dicht.</li>
<li>Het bloed met zuurstof gaat vooral naar de hersenen en het hart.</li></ul>
<p>Mensen hebben dezelfde reflex, maar zwak. Houd je je gezicht in koud water, dan gaat je hart langzamer slaan.</p>`
  },

  vervolg: [
    { naar: '../spieren/index.html', tekst: 'Spieren', waarom: 'Daar zie je waarvoor een spiervezel al dat ATP gebruikt.' },
    { naar: '../fotosynthese-vwo/index.html', tekst: 'Fotosynthese van dichtbij', waarom: 'Daar maakt een bladgroenkorrel ATP op dezelfde manier: met een H⁺-gradiënt en ATP-synthase.' },
    { naar: '../ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar zie je hoe de zuurstof voor de ademhalingsketen bij je cellen komt.' }
  ]
};
