/* Cellenlab – uitleg per onderwerp (onderbouw vmbo-basis t/m havo/vwo, leerjaar 1). Eigen teksten.
   Op de site staan bewust geen methodenamen of hoofdstuknummers.
   fig = naam van een tekening of foto (zie cellen-app.js, toonFig); opt = opties voor die tekening.
   th: true = extra stof (vmbo-t, havo, vwo). */
window.UITLEG = [
{
  id: 'inzoomen', kort: 'Inzoomen', titel: 'Van organisme tot cel',
  leerdoelen: ['uitleggen dat alle organismen uit cellen bestaan.', 'de niveaus organisme, orgaanstelsel, orgaan, weefsel en cel in de goede volgorde zetten.', 'uitleggen wat een orgaan en een weefsel zijn.', 'uitleggen wat eencellige en meercellige organismen zijn.'],
  stappen: [
    {titel: 'Alles wat leeft, bestaat uit cellen', fig: 'foto', opt: {src: 'hooke-kurk', alt: 'Tekening van Robert Hooke uit 1665: dunne plakjes kurk vol kleine kamertjes.', bij: 'Kurk onder de microscoop, getekend door Robert Hooke in 1665.'},
      tekst: '<p>Een levend wezen heet in de biologie een <b>organisme</b>. Elk organisme bestaat uit <b>cellen</b>. Een cel is het kleinste deeltje dat leeft.</p><p>Cellen zijn zo klein dat je ze niet met het blote oog ziet. Je hebt een microscoop nodig.</p><p>In 1665 bekeek Robert Hooke een dun plakje kurk. Hij zag allemaal kamertjes. Hij noemde ze cellen. Kort daarna verbeterde Antoni van Leeuwenhoek uit Delft de microscoop. Hij zag als eerste kleine levende wezentjes in een druppel water.</p>'},
    {titel: 'Van groot naar klein', fig: 'inzoom', opt: {soort: 'mens', n: 0},
      tekst: '<p>Je kunt een organisme van steeds dichterbij bekijken. Dat heet <b>inzoomen</b>.</p><ul><li><b>Organisme</b>: het hele levende wezen, bijvoorbeeld jij.</li><li><b>Orgaanstelsel</b>: organen die samenwerken, bijvoorbeeld je verteringsstelsel.</li><li><b>Orgaan</b>: een deel met een eigen taak, bijvoorbeeld je maag.</li><li><b>Weefsel</b>: een groep cellen met dezelfde bouw en taak.</li><li><b>Cel</b>: het kleinste levende deeltje.</li></ul><p class="kader">Klik in Vrij proberen op <i>Inzoomen</i> en zoom zelf in.</p>'},
    {titel: 'Orgaanstelsel en orgaan', fig: 'inzoom', opt: {soort: 'mens', n: 1},
      tekst: '<p>Je verteringsstelsel bestaat uit je mond, slokdarm, maag, lever en darmen. Samen verteren ze je voedsel.</p><p>Andere orgaanstelsels zijn bijvoorbeeld je ademhalingsstelsel, je bloedvatenstelsel en je zenuwstelsel.</p><p>Elk <b>orgaan</b> heeft een eigen taak. Je maag kneedt je eten en begint met verteren. Je hart pompt bloed rond. Je longen nemen zuurstof op.</p>'},
    {titel: 'Weefsel en cel', fig: 'inzoom', opt: {soort: 'mens', n: 3},
      tekst: '<p>Een orgaan bestaat uit verschillende <b>weefsels</b>. Een weefsel is een groep cellen met dezelfde bouw en dezelfde taak.</p><p>De binnenkant van je maag is bekleed met een laag cellen die slijm maken. Dat slijm beschermt de maagwand tegen het maagzuur.</p><p>Voorbeelden van weefsels zijn spierweefsel, zenuwweefsel, botweefsel en bloed.</p>'},
    {titel: 'Ook planten bestaan uit cellen', fig: 'inzoom', opt: {soort: 'plant', n: 2},
      tekst: '<p>Een plant heeft ook organen: wortels, een stengel, bladeren en bloemen.</p><p>Een blad bestaat uit weefsels. In het weefsel op deze tekening liggen cellen met veel groene <b>bladgroenkorrels</b>. Daarmee maakt de plant voedsel met behulp van zonlicht.</p>'},
    {titel: 'Eencellig en meercellig', fig: 'foto', opt: {src: 'pantoffeldiertje', alt: 'Pantoffeldiertjes onder de microscoop: langwerpige, doorzichtige eencellige diertjes.', bij: 'Pantoffeldiertjes: elk diertje is één cel.'},
      tekst: '<p>Jij bestaat uit miljarden cellen. Je bent een <b>meercellig</b> organisme.</p><p>Sommige organismen bestaan uit maar één cel. Dat zijn <b>eencellige</b> organismen. Die ene cel doet alles: eten, bewegen, groeien en zich voortplanten.</p><p>Voorbeelden: een pantoffeldiertje, een bacterie en gist.</p>'}
  ]
},
{
  id: 'cel', kort: 'Delen van een cel', titel: 'Delen van een cel',
  leerdoelen: ['de delen van een dierlijke cel en een plantencel herkennen in een tekening.', 'de functie van celmembraan, cytoplasma, celkern, celwand, vacuole en bladgroenkorrels benoemen.', 'vertellen wat zetmeelkorrels en kleurstofkorrels zijn (vmbo-kader en hoger).', 'drie verschillen noemen tussen een plantencel en een dierlijke cel.'],
  stappen: [
    {titel: 'Een dierlijke cel', fig: 'diercel',
      tekst: '<p>Elke dierlijke cel heeft drie delen:</p><ul><li>Het <b>celmembraan</b>: een dun vliesje om de cel. Het regelt welke stoffen de cel in en uit gaan.</li><li>Het <b>cytoplasma</b>: het vocht in de cel. De andere delen drijven erin.</li><li>De <b>celkern</b>: regelt wat er in de cel gebeurt. In de kern zit het DNA.</li></ul><p class="kader">Klik in de tekening op een deel.</p>'},
    {titel: 'Een plantencel', fig: 'plantcel',
      tekst: '<p>Een plantencel heeft ook een celmembraan, cytoplasma en een celkern. In de getekende groene plantencel zie je nog drie delen:</p><ul><li>De <b>celwand</b>: een stevige laag om het celmembraan. Hij geeft de cel stevigheid.</li><li>De <b>vacuole</b>: een blaasje met water en opgeloste stoffen. Een volle vacuole duwt tegen de celwand.</li><li><b>Bladgroenkorrels</b>: daarmee maakt de plant glucose en zuurstof uit koolstofdioxide en water, met energie uit zonlicht.</li></ul>'},
    {titel: 'Drie verschillen', fig: 'vergelijk',
      tekst: '<p>Vergeleken met een dierlijke cel herken je een typische plantencel aan:</p><ul><li>een <b>celwand</b>,</li><li>een grote <b>vacuole</b>,</li><li><b>bladgroenkorrels</b> in cellen die aan fotosynthese doen.</li></ul><p><b>Niet elke plantencel heeft bladgroenkorrels.</b> In de ondergrondse bol van een ui liggen bijvoorbeeld plantencellen zonder bladgroenkorrels. Die cellen hebben wel een celwand.</p><p>Een plantencel houdt door de stevige celwand beter zijn vorm.</p>'},
    {titel: 'Zetmeelkorrels en kleurstofkorrels', fig: 'korrels',
      tekst: '<p>Sommige plantencellen hebben nog andere korrels:</p><ul><li><b>Zetmeelkorrels</b>: daarin slaat de plant zetmeel op, als voorraad voedsel. Een aardappel zit vol cellen met zetmeelkorrels.</li><li><b>Kleurstofkorrels</b>: daarin zit kleurstof. Ze geven veel bloemen en vruchten hun kleur, zoals het oranje van een wortel (peen) en het rood van een tomaat.</li></ul><p>Bij een rode ui is het anders: daar zit de rode kleurstof opgelost in de vacuole.</p><p class="kader">Klik in de tekening op de korrels.</p>'},
    {titel: 'Echte cellen onder de microscoop', fig: 'fotopaar', opt: {fotos: [
      {titel: 'Rode ui (bol)', src: 'rode-ui', alt: 'Roze uiencellen met lichte, hoekige celwanden en zonder groene korrels.', bij: 'Celwanden: lichte randen. Geen bladgroenkorrels. De roze kleurstof zit in de vacuole. Schaalstreep: 200 µm (0,2 mm).'},
      {titel: 'Waterpest (blad)', src: 'veld-waterpest', alt: 'Waterpestbladcellen met langwerpige celwanden en veel kleine geelgroene bladgroenkorrels.', bij: 'Celwanden: lijnen tussen de cellen. Bladgroenkorrels: de vele kleine geelgroene korrels. Uitsnede, niet op dezelfde schaal als de ui.'}
    ]}, tekst: '<p>Vergelijk de twee echte microscoopfoto’s. De lichte randen in de uienrok en de lijnen tussen de waterpestcellen zijn <b>celwanden</b>. De celwanden zijn herkenbaar in beide plantweefsels, ook al is de kleur anders.</p><p>De uienrok is deel van een ondergrondse voorraadbol. Deze cellen hebben geen bladgroenkorrels. In het groene blad van waterpest zie je juist veel <b>bladgroenkorrels</b>: daar vindt fotosynthese plaats.</p><p>Zie je geen bladgroenkorrels? Dan kan het nog steeds een plantencel zijn.</p><details class="vraagje"><summary>Controlevraag: welk celdeel zie je op beide foto’s?</summary><p><b>Antwoord: de celwand.</b> Kijk naar de begrenzing van de vakjes. Bladgroenkorrels zie je alleen bij de waterpest, niet in de cellen van deze uienrok.</p></details><p>Wangslijmvliescellen zijn dierlijke cellen. Die zie je in Vrij proberen bij <i>Door de microscoop</i>.</p>'},
    {titel: 'Mitochondriën', th: true, fig: 'diercel', opt: {extra: true},
      tekst: '<p>In bijna elke cel zitten veel <b>mitochondriën</b>. Daar maakt de cel energie vrij uit glucose. Dat heet verbranding. Daarbij is zuurstof nodig.</p><p>Cellen die veel energie gebruiken, zoals spiercellen, hebben veel mitochondriën. Planten- en dierlijke cellen hebben ze allebei.</p><p>Delen van een cel met een eigen taak heten <b>organellen</b>. De celkern, de mitochondriën en de bladgroenkorrels zijn organellen.</p>'}
  ]
},
{
  id: 'microscoop', kort: 'Microscoop', titel: 'Werken met een microscoop',
  leerdoelen: ['het verschil uitleggen tussen een loep, een lichtmicroscoop en een elektronenmicroscoop.', 'de onderdelen van een microscoop en hun functie benoemen.', 'de totale vergroting van een microscoop uitrekenen.', 'uitleggen hoe je een preparaat maakt en hoe je scherpstelt.'],
  stappen: [
    {titel: 'Beter kijken', fig: 'grootte', opt: {kies: 'wangcel'},
      tekst: '<ul><li>Met een <b>loep</b> bekijk je kleine dingen die je ook met het blote oog ziet, zoals een mier of een haar. Een loep vergroot ongeveer 10 keer.</li><li>Met een <b>lichtmicroscoop</b> zie je cellen. Schoolmicroscopen vergroten meestal tot 400 keer.</li><li>Met een <b>elektronenmicroscoop</b> zie je nog veel kleinere dingen, zoals een virus. Hij vergroot meer dan 100 000 keer.</li></ul><p>Op de schaal zie je wat je met elk hulpmiddel kunt zien.</p>'},
    {titel: 'De onderdelen', fig: 'microscoop',
      tekst: '<p>Het licht van de <b>lamp</b> gaat door het <b>diafragma</b>, door het preparaat op de <b>tafel</b>, door het <b>objectief</b>, de <b>tubus</b> en het <b>oculair</b> naar je oog.</p><p>Met de <b>revolver</b> kies je een ander objectief. Met de <b>macroschroef</b> en de <b>microschroef</b> stel je scherp. Twee <b>klemmen</b> houden het preparaat op de tafel.</p><p class="kader">Klik op een onderdeel op de foto.</p>'},
    {titel: 'De vergroting uitrekenen', fig: 'foto', opt: {src: 'rode-ui', alt: 'Cellen van een rode ui onder de microscoop.', bij: 'Cellen van een rode ui.'},
      tekst: '<p>Het oculair en het objectief vergroten allebei. De <b>totale vergroting</b> reken je zo uit:</p><p class="kader"><b>vergroting oculair × vergroting objectief</b></p><p>Voorbeeld: het oculair vergroot 10×. Het objectief vergroot 40×. De totale vergroting is 10 × 40 = 400×.</p><p>Op het oculair en de objectieven staat hoeveel ze vergroten.</p>'},
    {titel: 'Een preparaat maken', fig: 'foto', opt: {src: 'wangslijmvlies', alt: 'Een wangslijmvliescel, blauw gekleurd, met een donkere celkern.', bij: 'Een cel van het wangslijmvlies, gekleurd met een blauwe kleurstof.'},
      tekst: '<p>Wat je onder de microscoop bekijkt, heet een <b>preparaat</b>.</p><ol><li>Leg het materiaal op een <b>objectglaasje</b>. Het moet heel dun zijn, want het licht moet erdoorheen.</li><li>Doe er een druppel water op.</li><li>Laat een <b>dekglaasje</b> schuin zakken. Zo krijg je geen luchtbellen.</li></ol><p>Soms doe je er een <b>kleurstof</b> bij, bijvoorbeeld methyleenblauw. Dan zie je de celkern beter.</p>'},
    {titel: 'Scherpstellen', fig: 'microscoop',
      tekst: '<ol><li>Begin met het <b>kleinste objectief</b> (4×).</li><li>Draai met de <b>macroschroef</b> het objectief dicht bij het preparaat. Kijk daarbij van opzij.</li><li>Kijk door het oculair. Draai het objectief langzaam omhoog tot het beeld scherp is.</li><li>Stel met de <b>microschroef</b> precies scherp.</li><li>Wil je meer vergroten? Draai de revolver naar een groter objectief en stel alleen nog scherp met de microschroef.</li></ol><p class="kader">Probeer het zelf in Vrij proberen bij <i>Door de microscoop</i>.</p>'}
  ]
},
{
  id: 'klein', kort: 'Kleinste organismen', titel: 'De kleinste organismen',
  leerdoelen: ['voorbeelden noemen van bacteriën, schimmels en eencellige organismen.', 'uitleggen dat een bacterie geen celkern heeft.', 'uitleggen dat een virus geen cel is en zich alleen in een cel kan vermeerderen.', 'de grootte van cellen, bacteriën en virussen met elkaar vergelijken.'],
  stappen: [
    {titel: 'Bacteriën', fig: 'foto', opt: {src: 'bacterie-ecoli', alt: 'Staafvormige bacteriën onder een elektronenmicroscoop, achteraf gekleurd.', bij: 'Bacteriën (E. coli) onder een elektronenmicroscoop, achteraf gekleurd. Het streepje is 1 µm.'},
      tekst: '<p><b>Bacteriën</b> zijn eencellige organismen. Ze zijn veel kleiner dan jouw cellen. Ze hebben de vorm van staafjes, bolletjes of spiraaltjes.</p><p>Bacteriën leven overal: in de bodem, in water, op je huid en in je darmen. De meeste zijn nuttig. Ze helpen bij het verteren en bij het maken van yoghurt en kaas.</p><p>Sommige bacteriën maken je ziek. Tegen bacteriën helpt een <b>antibioticum</b>.</p>'},
    {titel: 'Zo is een bacterie gebouwd', fig: 'bacterie',
      tekst: '<p>Een bacterie heeft een celwand, een celmembraan en cytoplasma.</p><p>Een bacterie heeft <b>geen celkern</b>. Het DNA ligt los in het cytoplasma.</p><p>Sommige bacteriën hebben een <b>zweepdraad</b>. Daarmee zwemmen ze vooruit.</p>'},
    {titel: 'Schimmels', fig: 'foto', opt: {src: 'schimmel-penicillium', detail: true, alt: 'Penicilliumschimmel onder de microscoop: draden met aan het eind trosjes kleine bolletjes, blauw gekleurd.', bij: 'De schimmel Penicillium onder de microscoop. De bolletjes zijn sporen.'},
      tekst: '<p>De meeste <b>schimmels</b> bestaan uit lange, dunne <b>schimmeldraden</b>. Aan de draden groeien <b>sporen</b>. Met sporen verspreidt een schimmel zich. Een paddenstoel groeit uit schimmeldraden.</p><p><b>Gist</b> is een eencellige schimmel. Bakkers gebruiken gist om brood te laten rijzen.</p><p>Uit de schimmel Penicillium werd het eerste antibioticum gemaakt: penicilline.</p>'},
    {titel: 'Eencellige diertjes en algen', fig: 'foto', opt: {src: 'pantoffeldiertje', alt: 'Pantoffeldiertjes onder de microscoop.', bij: 'Pantoffeldiertjes. Ze zijn ongeveer 0,25 mm lang.'},
      tekst: '<p>In een druppel slootwater leven veel eencellige organismen. Het <b>pantoffeldiertje</b> is er een. Het zwemt met korte haartjes en eet bacteriën.</p><p>Er zijn ook eencellige <b>algen</b>. Die hebben bladgroenkorrels. Het groene laagje op een boomstam bestaat vaak uit eencellige algen.</p><p>Eencellige organismen planten zich voort door te delen: uit één cel worden er twee.</p>'},
    {titel: 'Virussen', fig: 'foto', opt: {src: 'virus-corona', alt: 'Ronde coronavirussen (oranje) bij een cel, gezien met een elektronenmicroscoop en achteraf gekleurd.', bij: 'Coronavirussen (oranje) bij een cel, onder een elektronenmicroscoop. Achteraf gekleurd.'},
      tekst: '<p>Een <b>virus</b> is geen cel. Het is een klein pakketje DNA (of RNA) met een laagje eiwit eromheen. Een virus eet niet en groeit niet.</p><p>Een virus kan zich alleen <b>in een cel</b> vermeerderen. Het dringt een cel binnen. De cel maakt dan nieuwe virussen. Vaak gaat de cel daarbij kapot. Zo maakt een virus je ziek.</p><p>Voorbeelden: verkoudheid, griep en corona. Een antibioticum helpt niet tegen een virus. Een vaccinatie kan je wel beschermen.</p>'},
    {titel: 'Hoe groot?', fig: 'grootte', opt: {kies: 'bacterie'},
      tekst: '<p>Cellen en bacteriën meet je in <b>micrometer</b> (µm). 1 millimeter = 1000 micrometer.</p><ul><li>Een cel van je wangslijmvlies: ongeveer 60 µm.</li><li>Een bacterie: ongeveer 2 µm.</li><li>Een virus: ongeveer 0,1 µm.</li></ul><p>Een bacterie zie je met een lichtmicroscoop als een stipje. Een virus zie je alleen met een elektronenmicroscoop.</p>'}
  ]
},
{
  id: 'kern', kort: 'Celkern en celdeling', titel: 'Celkern en celdeling', th: true,
  leerdoelen: ['de functie van de celkern en van DNA uitleggen.', 'uitleggen wat chromosomen zijn.', 'uitleggen hoe een cel zich deelt.', 'uitleggen dat een organisme groeit door celdeling en dat cellen zich specialiseren.'],
  stappen: [
    {titel: 'DNA: de handleiding van de cel', th: true, fig: 'diercel', opt: {extra: true},
      tekst: '<p>In de celkern zit <b>DNA</b>. DNA is een heel lange, dunne draad. In het DNA staan instructies: wat de cel moet maken en doen. Het is een soort handleiding.</p><p>Het DNA bepaalt voor een groot deel je <b>erfelijke eigenschappen</b>, zoals de kleur van je ogen. Je krijgt de helft van je DNA van je moeder en de helft van je vader.</p><p>Al jouw cellen hebben hetzelfde DNA.</p>'},
    {titel: 'Chromosomen', th: true, fig: 'foto', opt: {src: 'chromosomen', detail: true, alt: 'Schema van de 46 chromosomen van een mens, in paren op een rij gezet.', bij: 'De chromosomen van een mens, in paren gezet. Afbeelding: NHGRI.'},
      tekst: '<p>DNA is samen met eiwitten verpakt in <b>chromosomen</b>. Vlak voordat een cel deelt, worden die veel compacter. Je kunt ze dan als dikke draadjes onder een microscoop zien.</p><p>In de meeste menselijke lichaamscellen met een kern zitten <b>46 chromosomen</b>: 23 paren. Van elk paar komt er één van je vader en één van je moeder. Kijk naar het detail van paar 1 en 2: elk paar bestaat uit twee chromosomen.</p>'},
    {titel: 'Een cel deelt', th: true, fig: 'deling', opt: {f: 0, speel: true},
      tekst: '<ol><li>De cel groeit.</li><li>De cel maakt een kopie van al het DNA. Het DNA rolt op: je ziet chromosomen.</li><li>De chromosomen gaan in het midden liggen.</li><li>De twee helften van elk chromosoom gaan naar een andere kant.</li><li>De cel deelt in tweeën. Elke nieuwe cel heeft precies hetzelfde DNA.</li></ol><p>Deze deling heet <b>celdeling</b>.</p>'},
    {titel: 'Celdeling in een worteltop', th: true, fig: 'foto', opt: {src: 'celdeling-ui', alt: 'Cellen uit de worteltop van een ui, met blauw gekleurde kernen. In sommige cellen zie je chromosomen.', bij: 'Cellen in de worteltop van een ui, gekleurd. In een paar cellen zie je de chromosomen.'},
      tekst: '<p>In het topje van een wortel delen cellen heel vaak. Daardoor groeit de wortel.</p><p>Kijk goed naar de foto. In de meeste cellen zie je een ronde kern. In een paar cellen zie je donkere draadjes of streepjes: daar zijn de chromosomen zichtbaar. Die cellen zijn aan het delen.</p>'},
    {titel: 'Groeien en specialiseren', th: true, fig: 'inzoom', opt: {soort: 'mens', n: 3},
      tekst: '<p>Je bent begonnen als één cel: een bevruchte eicel. Door celdeling ontstonden er steeds meer cellen. Zo groei je.</p><p>Daarna krijgen cellen een eigen bouw en taak. Dat heet <b>specialiseren</b>. Zo ontstaan spiercellen, zenuwcellen en rode bloedcellen.</p><p>Al die cellen hebben hetzelfde DNA. Maar een spiercel gebruikt andere instructies uit het DNA dan een zenuwcel.</p>'}
  ]
}
];
