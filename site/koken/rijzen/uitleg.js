/* Rijzen – stap voor stap. De beelden komen uit beeld.js, de getallen uit kern.js. */
export const WALK = [
  {id: 'bellen', t: 'Rijzen is gas vangen', p: 'Een snee brood zit vol gaatjes. In elk gaatje zat gas. Om iets te laten rijzen heb je twee dingen nodig: een stof die <b>gas</b> maakt, en deeg of beslag dat het gas <b>vasthoudt</b>. Het gas komt van gist, van bakpoeder of van water dat damp wordt. Soms klop je gewoon lucht door het beslag.',
    b: {scene: 'kneden', k: 10}, zie: 'De bellen blijven tussen de draden zitten.'},
  {id: 'gist', t: 'Gist eet suiker', p: 'Gist is een levende schimmel van één cel. In deeg neemt gist suiker op. De cel maakt er <b>koolstofdioxide</b> en <b>alcohol</b> van. Dat heet <b>gisten</b>. Het gas vormt bellen in het deeg. De alcohol verdampt later in de oven. De suiker komt uit het zetmeel van het meel.',
    b: {scene: 'gist'}, zie: 'Links gaat er suiker in. Rechts komen gas en alcohol eruit.'},
  {id: 'warm', t: 'Lauw is het best', p: 'Gist werkt het snelst rond <b>35 °C</b>. In de koelkast werkt hij heel langzaam, maar hij gaat niet dood. Boven 45 °C gaat het snel slechter. Vanaf ongeveer <b>55 °C</b> gaat gist dood. Gebruik dus lauw water, geen heet water.',
    b: {scene: 'rijs', T: 35, u: 1}, zie: 'De lijn stijgt tot 35 °C en zakt dan steil.'},
  {id: 'kneden', t: 'Kneden maakt een netwerk', p: 'In tarwemeel zitten eiwitten. Met water en kneden vormen ze samen lange, rekbare draden: <b>gluten</b>. Na ongeveer tien minuten is er een netwerk. Dat rekt mee als de gasbellen groeien. Kneed je te kort, dan ontsnapt het gas en blijft het brood plat.',
    b: {scene: 'kneden', k: 2}, zie: 'Na 2 minuten liggen de draden nog los. Veel bellen ontsnappen.'},
  {id: 'tijd', t: 'Snel of langzaam rijzen', p: 'Bij 30 °C is het deeg na ongeveer een uur dubbel zo groot. In de koelkast duurt dat meer dan een dag. Dat is niet erg. In die tijd ontstaan er meer smaakstoffen. Laat je het deeg te lang rijzen, dan worden de vliesjes te dun. Ze scheuren en het deeg zakt in.',
    b: {scene: 'rijs', T: 30, u: 4}, zie: 'Na 4 uur bij 30 °C is het deeg ingezakt.'},
  {id: 'poeder', t: 'Bakpoeder: zuur en base', p: '<b>Zuiveringszout</b> is een base. Met een zuur reageert het en komt er CO₂ vrij. Dat gaat meteen. In <b>bakpoeder</b> zitten zuiveringszout én een zuur samen, als droog poeder. Pas als het nat wordt, begint de reactie. In de oven gaat het sneller. Er is dus geen gist nodig en je hoeft niet te wachten.',
    b: {scene: 'poeder', T: 20}, zie: 'De ballon van zuiveringszout met azijn is meteen groot.'},
  {id: 'oven', t: 'In de oven: groeien en vast worden', p: 'In de oven zet het gas uit. Ook wordt water damp. Het brood groeit nu snel. Bij 55 °C gaat de gist dood. Rond 70 °C neemt het zetmeel water op en worden de eiwitten stevig. Het <b>kruim</b> is nu vast. Daarom zakt een gaar brood niet in als het gas later weg is.',
    b: {scene: 'oven', t: 14}, zie: 'Het midden is nu ongeveer 70 °C. De gist is dood en het kruim wordt vast.'},
  {id: 'damp', t: 'Rijzen zonder gist of poeder', p: 'Biscuit rijst door lucht die je in de eieren klopt. Een soes en bladerdeeg rijzen door <b>stoom</b>: water neemt als damp ongeveer 1700 keer zoveel ruimte in. Doe de oven dus niet te vroeg open. Zolang het kruim niet vast is, kan alles inzakken.',
    b: {scene: 'oven', t: 8}, zie: 'Na 8 minuten is het kruim nog niet vast.'}
];
