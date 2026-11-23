/* Ademhalingslab – uitleg per onderwerp (onderbouw vmbo-kgt t/m havo). Op de site staan bewust geen methodenamen of hoofdstuknummers.
   Eigen teksten. fig = naam van een tekening (TK.fig) of 'plaat' (het ademhalingsstelsel); opt = opties voor die tekening.
   Lichaamstemperatuur zit hier nog niet in. */
window.UITLEG = [
{
  id: 'waarom', kort: 'Waarom adem je?', titel: 'Waarom adem je?',
  leerdoelen: ['de functie van het ademhalingsstelsel benoemen.', 'uitleggen hoe ademhaling, vertering en bloedsomloop samenwerken.', 'uitleggen dat planten de zuurstof maken die je inademt.', 'het belang van gezonde longen benoemen.'],
  stappen: [
    {titel: 'Ademen doe je altijd', fig: 'plaat', opt: {via: 'neus'},
      tekst: '<p>Je ademt dag en nacht, zonder erbij na te denken. Zonder ademhaling kun je maar een paar minuten leven.</p><p>Bij elke ademhaling neem je <b>zuurstof</b> op uit de lucht. Je ademt <b>koolstofdioxide</b> uit.</p><p>Alle organen die je nodig hebt om adem te halen, vormen samen het <b>ademhalingsstelsel</b>: je neus en mond, je keelholte, je luchtpijp en je longen.</p><p class="kader">Probeer zelf: tel een minuut lang hoe vaak je ademhaalt. Doe het daarna na tien kniebuigingen nog een keer.</p>'},
    {titel: 'Drie stelsels werken samen', fig: 'stelsels',
      tekst: '<ul><li>Via je <b>ademhalingsstelsel</b> komt zuurstof uit de longen in je bloed.</li><li>Via je <b>verteringsstelsel</b> komt glucose uit je darmen in je bloed.</li><li>Je <b>bloedvatenstelsel</b> brengt zuurstof en glucose naar al je cellen.</li></ul><p>In je cellen gebruik je zuurstof en glucose bij de <b>verbranding</b>. Daarbij komt energie vrij. De afvalstof koolstofdioxide gaat met het bloed terug naar je longen. Daar adem je het uit.</p>'},
    {titel: 'Zuurstof komt van planten', fig: 'kringloop',
      tekst: '<p>Zuurstof ontstaat niet vanzelf in de lucht. Groene planten maken het, bij de <b>fotosynthese</b>.</p><p>Bij de fotosynthese nemen planten koolstofdioxide uit de lucht op. Met energie uit zonlicht maken ze er <b>glucose</b> en <b>zuurstof</b> van. De zuurstof geven ze af aan de lucht. Jij ademt die zuurstof in.</p>'},
    {titel: 'Gezonde longen', fig: 'longziek', opt: {toestand: 'gezond'},
      tekst: '<p>Met gezonde longen neem je veel zuurstof op in je bloed. Zieke longen kunnen dat minder goed. Je bent dan sneller moe en buiten adem.</p><p>Je houdt je longen gezond door te bewegen en te sporten, door niet te roken en door zo veel mogelijk schone lucht in te ademen.</p>'}
  ]
},
{
  id: 'ademhalen', kort: 'Ademhalen', titel: 'Ademhalen',
  leerdoelen: ['de onderdelen van het ademhalingsstelsel en hun functie benoemen.', 'uitleggen waarom je beter door je neus kunt ademen dan door je mond.', 'uitleggen hoe je ademhaalt en het verschil tussen borst- en buikademhaling benoemen.', 'benoemen hoe je ademhaling geregeld wordt: waar het ademcentrum zit en wat de prikkel is.'],
  stappen: [
    {titel: 'De weg van de lucht', fig: 'plaat', opt: {via: 'neus', hl: ['neusholte', 'keelholte', 'luchtpijp', 'bronchien', 'longen', 'longblaasjes']},
      tekst: '<p>Als je inademt, legt de lucht deze weg af:</p><ol style="padding-left:1.3em;max-width:68ch"><li><b>neusholte</b> (of mondholte)</li><li><b>keelholte</b></li><li><b>luchtpijp</b></li><li>twee <b>bronchiën</b>, die zich steeds verder vertakken</li><li><b>longblaasjes</b></li></ol><p>Bij het uitademen gaat de lucht dezelfde weg terug.</p><p class="kader">De rode stipjes stellen zuurstof voor, de grijze koolstofdioxide.</p>'},
    {titel: 'Zo ziet het er echt uit', fig: 'anatomie',
      tekst: '<p>Deze tekening lijkt meer op het echte ademhalingsstelsel. Klik op een punt voor uitleg.</p><p>Je ziet ook twee delen die je in het schema niet ziet:</p><ul><li>Het <b>strotklepje</b> gaat over de luchtpijp als je slikt. Zo komt je eten in de slokdarm en niet in je luchtpijp.</li><li>In het <b>strottenhoofd</b> zitten je stembanden. Daarmee praat je.</li></ul><p>Rechtsboven zie je longblaasjes vergroot, met een netje van <b>haarvaten</b> eromheen.</p><p class="kader">Tip: in Vrij proberen kun je kiezen voor <b>3D-luchtwegen</b>. Daar draai je zelf om de luchtpijp, de bronchiën en de longkwabben heen.</p>'},
    {titel: 'Adem door je neus', fig: 'neus',
      tekst: '<p>Je kunt door je neus en door je mond ademen. Door je neus is beter:</p><ul><li>De lucht wordt <b>schoner</b>. Neushaartjes en het <b>neusslijmvlies</b> houden stof en ziekteverwekkers tegen. In het slijmvlies zitten slijmcellen en <b>trilharen</b>. Stof blijft aan het slijm plakken. De trilharen bewegen het slijm naar je keelholte. Je slikt het door en je maagzuur maakt de ziekteverwekkers onschadelijk.</li><li>De lucht legt een langere weg af. Ze wordt <b>warmer en vochtiger</b>. Zo blijft je lichaam op temperatuur en droogt het minder uit.</li><li>Met je neus <b>ruik</b> je. Je neus waarschuwt je voor gevaar, zoals brand.</li></ul>'},
    {titel: 'Luchtpijp, bronchiën en longblaasjes', fig: 'luchtpijp',
      tekst: '<p>Vanuit je neus of mond gaat de lucht via de keelholte naar de <b>luchtpijp</b>. In de wand van de luchtpijp zitten stevige ringen van <b>kraakbeen</b>. Ze houden de buis open, net als bij een stofzuigerslang.</p><p>De ringen hebben de vorm van een hoefijzer. De open kant ligt tegen de <b>slokdarm</b>. Een hap eten kan zo makkelijk door de slokdarm, die achter de luchtpijp ligt.</p><p>In je borstholte splitst de luchtpijp zich in twee <b>bronchiën</b>, één naar elke long. De bronchiën vertakken zich steeds verder. Aan het eind zitten de <b>longblaasjes</b>.</p>'},
    {titel: 'Borstademhaling', fig: 'plaat', opt: {modus: 'borst', lucht: false, hl: ['tussenribspieren', 'ribben', 'longen']},
      tekst: '<p>In- en uitademen gaat niet vanzelf: daar zijn spieren voor nodig. Bij de <b>borstademhaling</b> doen de <b>tussenribspieren</b> het werk.</p><p><b>Inademen:</b> de tussenribspieren trekken samen. De ribben gaan omhoog en naar buiten. De borstholte wordt groter, de longen ook. Er stroomt lucht naar binnen.</p><p><b>Uitademen:</b> de tussenribspieren ontspannen. De ribben zakken terug. De borstholte en de longen worden kleiner. De lucht stroomt naar buiten.</p><p>Je ziet vooral je borstkas op en neer gaan.</p>'},
    {titel: 'Buikademhaling', fig: 'plaat', opt: {modus: 'buik', lucht: false, hl: ['middenrif', 'longen']},
      tekst: '<p>Onder je longen ligt het <b>middenrif</b>: een stevige platte pees die met spieren aan je borstkas vastzit. Het scheidt de borstholte van de buikholte.</p><p><b>Inademen:</b> de spieren van het middenrif trekken samen. Het middenrif wordt platter. De borstholte wordt groter en er stroomt lucht naar binnen. Je buik gaat daarbij naar voren.</p><p><b>Uitademen:</b> het middenrif ontspant en wordt weer bol. De borstholte wordt kleiner en de lucht stroomt naar buiten.</p><p class="kader">De hik: bij elke hik trekt je middenrif ineens samen. Je ademt heel even snel in.</p>'},
    {titel: 'Het klokmodel', fig: 'klok', opt: {vergelijk: true},
      tekst: '<p>Met een <b>klokmodel</b> kun je de buikademhaling nadoen. Een glazen stolp is de borstkas, de ballonnen zijn de longen en het rubber vlies is het middenrif.</p><p>Trek je het vlies omlaag, dan wordt de ruimte in de stolp groter. De ballonnen worden groter en er stroomt lucht in. Duw je het vlies omhoog, dan stroomt de lucht er weer uit.</p><p>In Vrij proberen kun je het vlies zelf bewegen.</p>'},
    {titel: 'Wie regelt je ademhaling?', fig: 'inspanning', opt: {niveau: 0.4},
      tekst: '<p>Je cellen maken koolstofdioxide. In je <b>halsslagaders</b> zitten zintuigen die meten hoeveel koolstofdioxide er in je bloed zit. Ze sturen dat door naar je hersenen.</p><p>Het deel van de hersenen dat je ademhaling regelt, heet het <b>ademcentrum</b>. Het ligt in de <b>hersenstam</b>. Zit er veel koolstofdioxide in je bloed, dan stuurt het ademcentrum meer signalen naar je ademhalingsspieren. Je ademt sneller en dieper. Zo blijft de hoeveelheid koolstofdioxide in je bloed gelijk.</p>'}
  ]
},
{
  id: 'gaswisseling', kort: 'Gaswisseling', titel: 'Gaswisseling',
  leerdoelen: ['de bouw en functie van de longblaasjes benoemen.', 'beschrijven hoe de gaswisseling in de longblaasjes gaat.', 'beschrijven hoe de gaswisseling tussen bloed en lichaamscellen gaat.', 'benoemen waarin ingeademde en uitgeademde lucht verschillen.'],
  stappen: [
    {titel: 'Longblaasjes', fig: 'plaat', opt: {lucht: true, hl: ['longblaasjes', 'bronchien']},
      tekst: '<p>Aan het eind van de kleinste vertakkingen van de bronchiën zitten de <b>longblaasjes</b>. Ze lijken op kleine ballonnetjes die als een druiventrosje bij elkaar liggen.</p><p>Elke long heeft ongeveer <b>150 miljoen</b> longblaasjes. Zo is er heel veel oppervlak om zuurstof op te nemen.</p><p>Om elk longblaasje ligt een netje van <b>haarvaten</b>. Daar stroomt bloed doorheen.</p>'},
    {titel: 'Gaswisseling in de longblaasjes', fig: 'gaswisseling', opt: {plek: 'long'},
      tekst: '<p>Het bloed dat bij een longblaasje komt, bevat weinig zuurstof en veel koolstofdioxide. De lucht in het longblaasje bevat juist veel zuurstof en weinig koolstofdioxide.</p><ul><li><b>Zuurstof</b> gaat van het longblaasje naar het bloed.</li><li><b>Koolstofdioxide</b> gaat van het bloed naar het longblaasje.</li></ul><p>Deze uitwisseling heet <b>gaswisseling</b>. Ze gaat razendsnel: zuurstof hoeft maar door twee dunne lagen cellen, de wand van het longblaasje en de wand van het haarvat.</p><p class="let-op">Gaswisseling gebeurt alleen in de longblaasjes. In de luchtpijp en de bronchiën niet.</p>'},
    {titel: 'Gaswisseling bij je cellen', fig: 'gaswisseling', opt: {plek: 'spier'},
      tekst: '<p>In het bloed zit zuurstof vast aan <b>hemoglobine</b> in de rode bloedcellen. Het bloed brengt de zuurstof naar alle delen van je lichaam.</p><p>In de haarvaten in een orgaan laat hemoglobine de zuurstof weer los. De zuurstof gaat naar de cellen. Die gebruiken het bij de verbranding.</p><p>Bij de verbranding ontstaan koolstofdioxide en water. Koolstofdioxide gaat van de cellen naar het bloed. Ook dit is <b>gaswisseling</b>: tussen het bloed en de lichaamscellen.</p>'},
    {titel: 'Ingeademde en uitgeademde lucht', fig: 'lucht',
      tekst: '<p>Lucht is een mengsel van gassen: stikstof, zuurstof, koolstofdioxide, edelgassen en waterdamp.</p><p>Uitgeademde lucht is anders dan ingeademde lucht:</p><ul><li><b>minder zuurstof</b> (16% in plaats van 21%);</li><li><b>meer koolstofdioxide</b> (4% in plaats van 0,03%);</li><li><b>meer waterdamp</b>;</li><li><b>warmer</b>.</li></ul><p class="kader">Uitgeademde lucht bevat nog 16% zuurstof. Daarom werkt mond-op-mondbeademing: je blaast je eigen uitgeademde lucht in de longen van iemand die niet meer ademt.</p>'}
  ]
},
{
  id: 'gezond', kort: 'Gezonde longen', titel: 'Gezonde longen',
  leerdoelen: ['benoemen waardoor fijnstof je ademhaling belemmert.', 'benoemen waardoor roken (en vapen) ongezond is.', 'benoemen wat er aan de hand is bij astma en bronchitis.', 'benoemen wat er aan de hand is bij longemfyseem en COPD.'],
  stappen: [
    {titel: 'Luchtvervuiling en fijnstof', fig: 'fijnstof',
      tekst: '<p>Lucht is vaak vervuild. Dat komt door verkeer, huishoudens, industrie en landbouw.</p><p>Slijm en trilhaartjes in je luchtwegen houden grote stofdeeltjes tegen. Maar <b>fijnstof</b> niet. Fijnstof zijn vaste stofdeeltjes in de lucht die kleiner zijn dan 10 micrometer. Dat is veel dunner dan een haar.</p><p>Hoe kleiner het deeltje, hoe dieper het komt. De allerkleinste deeltjes, zoals die van sigaretten, kunnen zelfs in je bloed komen.</p>'},
    {titel: 'Fijnstof in je longblaasjes', fig: 'longziek', opt: {toestand: 'fijnstof'},
      tekst: '<p>Fijnstof komt via de luchtpijp en de bronchiën in de longblaasjes. Daar blijft het plakken.</p><p>Het oppervlak van de longblaasjes wordt kleiner, en het fijnstof kan ontstekingen veroorzaken. Je neemt dan minder zuurstof op en je krijgt het benauwd.</p>'},
    {titel: 'Roken', fig: 'longziek', opt: {toestand: 'roken'},
      tekst: '<p>In tabaksrook zitten veel giftige stoffen. Drie belangrijke:</p><ul><li><b>Koolmonoxide</b> hecht zich sterker aan hemoglobine dan zuurstof. Daar kan dan geen zuurstof meer aan. De rode bloedcellen vervoeren minder zuurstof: je bent minder fit.</li><li><b>Nicotine</b> werkt verslavend. Daardoor is stoppen met roken moeilijk.</li><li><b>Teer</b> dringt diep in de longen en legt een laagje op de longblaasjes. De gaswisseling gaat moeilijker. Teer beschadigt ook de trilhaartjes. Er hoopt zich slijm op en rokers hoesten het op.</li></ul>'},
    {titel: 'Vapen en meeroken', fig: 'longziek', opt: {toestand: 'roken'},
      tekst: '<p>Een <b>vape</b> (e-sigaret) bevat geen tabak, maar wel nicotine. Daardoor is vapen net zo verslavend. Bij het vapen wordt een vloeistof verhit. De damp die je inademt, bevat allerlei schadelijke stoffen.</p><p>Rookt of vapet iemand bij jou in de buurt, dan adem je de schadelijke stoffen ook in. Je bent dan een <b>meeroker</b>. In jouw lichaam doen de stoffen hetzelfde als bij de roker.</p><p class="kader">Roken tijdens de zwangerschap is erg onverstandig: schadelijke stoffen komen via het bloed bij het ongeboren kind.</p>'},
    {titel: 'Astma', fig: 'longziek', opt: {toestand: 'astma'},
      tekst: '<p>Bij <b>astma</b> zijn de kleine vertakkingen van de luchtwegen ontstoken. Koud, mistig weer of stoffen in de lucht, zoals fijnstof, kunnen een <b>astma-aanval</b> geven.</p><p>Bij een aanval trekken de spiertjes in de wand van de luchtwegen ineens samen en zwelt het slijmvlies op. Er kan minder lucht door. Je wordt benauwd.</p><p>Medicijnen laten de spiertjes weer ontspannen. Die adem je in met een <b>puffer</b>: zo komen ze direct in je longen.</p>'},
    {titel: 'Bronchitis', fig: 'longziek', opt: {toestand: 'bronchitis'},
      tekst: '<p><b>Bronchitis</b> is een ontsteking van de kleinste luchtwegen. Ze wordt vaak veroorzaakt door een virus, een bacterie of rookdeeltjes. Er ontstaat extra slijm en je wordt benauwd.</p><p>Bronchitis ontstaat meestal ineens en gaat vaak na een paar weken over. Maar bronchitis kan ook <b>chronisch</b> zijn: dan duurt het lang of gaat het niet meer over. Chronische bronchitis ontstaat vaak door roken.</p>'},
    {titel: 'Longemfyseem en COPD', fig: 'longziek', opt: {toestand: 'emfyseem'},
      tekst: '<p>Bij <b>longemfyseem</b> gaan longblaasjes kapot. Een trosje longblaasjes wordt één groot, slap blaasje. Het oppervlak wordt kleiner, dus er is minder gaswisseling. Longemfyseem ontstaat meestal doordat iemand lang en veel heeft gerookt.</p><p>Chronische bronchitis en longemfyseem vallen onder de verzamelnaam <b>COPD</b>: longziekten waarbij de longen beschadigd zijn. COPD gaat niet over.</p><p>Veel mensen met COPD krijgen extra zuurstof via een <b>neusbril</b>: een slangetje naar de neus, aangesloten op een zuurstofapparaat.</p>'}
  ]
},
{
  id: 'verbranding', kort: 'Verbranding', titel: 'Verbranding en energie',
  leerdoelen: ['uitleggen dat je cellen bij de verbranding energie vrijmaken.', 'benoemen dat bij verbranding zuurstof nodig is en koolstofdioxide vrijkomt.', 'de verbranding in je cellen in een schema weergeven.', 'uitleggen dat verbranding en fotosynthese samen een kringloop vormen.'],
  stappen: [
    {titel: 'Energie uit verbranding', fig: 'verbranding',
      tekst: '<p>Voor verbranding zijn <b>brandstof</b> en <b>zuurstof</b> nodig. Bij een kaars is kaarsvet de brandstof. In je cellen is <b>glucose</b> de brandstof.</p><p>In <b>alle</b> cellen van je lichaam vindt verbranding plaats. Het gaat heel langzaam, zonder vuur en zonder vlammen. Er komt wel energie vrij.</p><p>Die energie gebruik je om te <b>bewegen</b>, om <b>nieuwe cellen te bouwen</b> en om <b>warm te blijven</b>.</p>'},
    {titel: 'Het schema van de verbranding', fig: 'verbranding', opt: {mito: true},
      tekst: '<p class="kader" style="font-weight:700">glucose + zuurstof → koolstofdioxide + water + energie</p><p>Glucose krijg je binnen met je voedsel, zuurstof met je ademhaling. Het bloed brengt beide naar je cellen.</p><p>Koolstofdioxide en water heten de <b>verbrandingsproducten</b>. Het bloed brengt ze naar je longen. Daar adem je ze uit.</p><p>De verbranding gebeurt in de <b>mitochondriën</b>: de energiecentrales van de cel. Het gaat daar in kleine stapjes, zodat de energie langzaam vrijkomt.</p>'},
    {titel: 'Bij inspanning', fig: 'inspanning', opt: {niveau: 0.9},
      tekst: '<p>Als je sport, hebben je spieren veel energie nodig. Ze verbranden meer glucose (en vetten) en hebben dus meer zuurstof nodig.</p><p>Daarom ga je bij inspanning <b>sneller en dieper</b> ademhalen. Je krijgt dan meer zuurstof binnen, en je ademt de extra koolstofdioxide uit.</p>'},
    {titel: 'Verbranding en fotosynthese', fig: 'kringloop',
      tekst: '<p>Planten nemen koolstofdioxide uit de lucht op en geven zuurstof af. Dat is de <b>fotosynthese</b>. Jij ademt die zuurstof in. De koolstofdioxide die jij uitademt, gebruiken planten weer.</p><p>Verbranding en fotosynthese vormen zo samen een <b>kringloop</b>.</p><p>Mensen en dieren kunnen niet zonder planten: planten maken de zuurstof en het voedsel. Planten kunnen wél zonder mensen en dieren. Ze maken zelf zuurstof en hun eigen bouwstoffen.</p>'}
  ]
},
{
  id: 'dieren', kort: 'Dieren', titel: 'Extra: Ademhaling bij dieren',
  leerdoelen: ['uitleggen hoe vissen ademen (bouw en werking van kieuwen).', 'uitleggen hoe insecten ademen.', 'uitleggen hoe amfibieën ademen.', 'de bouw en werking van het ademhalingsstelsel van vogels beschrijven.'],
  stappen: [
    {titel: 'Vissen: kieuwen', fig: 'dier', opt: {soort: 'vis'},
      tekst: '<p>Vissen hebben geen longen. Ze ademen met <b>kieuwen</b>. Een vis hapt steeds water. Het water stroomt langs de kieuwen en gaat bij de <b>kieuwdeksels</b> weer naar buiten.</p><p>Kieuwen bestaan uit dunne <b>kieuwplaatjes</b> met veel haarvaten. Het bloed neemt daar zuurstof uit het water op en geeft koolstofdioxide af.</p><p>Met kieuwen komt er minder zuurstof binnen dan met longen. Voor een vis is dat geen probleem: vissen zijn <b>koudbloedig</b>. Ze verbranden geen brandstof om warm te blijven en hebben minder zuurstof nodig.</p>'},
    {titel: 'Insecten: tracheeën', fig: 'dier', opt: {soort: 'insect'},
      tekst: '<p>Insecten ademen door heel veel kleine buisjes: <b>tracheeën</b>. Aan de zijkant van het lichaam zitten openingen naar buiten. De fijnste vertakkingen komen tot vlak bij de cellen. Daar vindt de gaswisseling plaats.</p><p>Insectenbloed vervoert geen zuurstof. Het is ook niet rood.</p><p>Sommige insecten, zoals bijen en libellen, bewegen hun achterlijf op en neer als ze stilzitten. Zo <b>pompen</b> ze lucht in en uit de tracheeën.</p><p class="kader">Muggenlarven hebben een adembuisje dat boven het water uitsteekt. Een waterspin neemt een luchtbel mee onder water.</p>'},
    {titel: 'Vogels: luchtzakken', fig: 'dier', opt: {soort: 'vogel'},
      tekst: '<p>Vogels hebben naast hun longen ook <b>luchtzakken</b>. Die zijn verbonden met de longen. Sommige lopen zelfs door tot in de botten.</p><p>Door de luchtzakken stroomt er bij het inademen <b>én</b> bij het uitademen verse lucht door de longen. Bij de mens stroomt de lucht heen en weer. De longen van een vogel hebben daardoor meer gaswisseling dan zoogdierlongen van dezelfde grootte.</p>'},
    {titel: 'Amfibieën: kikkers', fig: 'dier', opt: {soort: 'kikker'},
      tekst: '<p>Amfibieën ademen op meer manieren. Een kikker is een voorbeeld.</p><ul><li>Een <b>kikkervisje</b> leeft onder water. Het ademt met <b>uitwendige kieuwen</b> (kieuwen buiten het lichaam) en door de huid.</li><li>Terwijl het kikkervisje poten krijgt, verdwijnen de kieuwen en groeien er longen.</li><li>Een <b>volwassen kikker</b> ademt met zijn <b>longen</b> en door zijn <b>huid</b>.</li></ul>'},
    {titel: 'Regenwormen: door de huid', fig: 'dier', opt: {soort: 'regenworm'},
      tekst: '<p>Er zijn ook dieren zonder longen, kieuwen of tracheeën. Een <b>regenworm</b> ademt door zijn huid. Zuurstof gaat door de huid zijn bloed in.</p><p>Daarvoor moet de huid dun zijn en altijd vochtig. In de bodem lukt dat goed, want daar is het bijna altijd nat genoeg.</p>'}
  ]
}
];
