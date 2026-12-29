/* Hulpteksten bij Ventilatie, riool en isolatie: gebouw, lucht en warmte, en elektrische beveiliging (issue #2276, ronde 19).
   Eén lijst voor de drie pagina's; de stap-id's staan in lessen.js, klimaatlessen.js en beveiligingslessen.js. */
import './uitleganimaties.js';

export const HULP = {
  // ---------- index.html ----------
  'vent-luchtweg': { voorkennis: [{ naar: '../../natuurkunde/warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar zie je hoe warmte zich door lucht verplaatst.' }],
    snap: `<p>Waarom gaat koude lucht onderin naar binnen en warme lucht boven naar buiten? Denk aan een luchtballon.</p>
      <div data-uh-anim="geb-ballon"></div>
      <p>Je huis is de ballon die niet kan opstijgen. In plaats daarvan stroomt de warme lucht eruit. Kijk in het beeld naar de onderste opening.</p>`
  },
  'vent-wind': {
    snap: `<p>Wie wint: de warme lucht die omhoog wil, of de wind die ertegenin duwt? Het is een potje touwtrekken.</p>
      <div data-uh-anim="geb-touwtrekken"></div>
      <p>Een min voor de druk betekent dus alleen: de lucht gaat nu de andere kant op.</p>`
  },
  'vent-voud': {
    snap: `<p>Een ventilatievoud van 0,95 klinkt vreemd. Kijk eens naar een bak water die je steeds een beetje ververst.</p>
      <div data-uh-anim="geb-emmers"></div>
      <p>Bij 0,95 gaat er per uur iets minder verse lucht naar binnen dan er in de hele kamer past.</p>`,
    meer: `<p>Is na één luchtwisseling alle oude lucht weg? Nee, want verse en oude lucht mengen zich steeds.</p>
      <div data-uh-anim="geb-limonade"></div>
      <p>Daarom zakt de lijn van CO₂ eerst snel en daarna steeds langzamer.</p>`
  },
  'vent-co2': {
    snap: `<p>De CO₂ stijgt niet eindeloos door en zakt ook niet naar nul. Dat gaat net als bij een wastafel met de kraan open en de stop eruit.</p>
      <div data-uh-anim="geb-wasbak"></div>
      <p>De mensen zijn de kraan. De ventilatie is de afvoer. Meer ventilatie geeft een lager peil.</p>`
  },
  'wtw-luchtwegen': {
    snap: `<p>De verse lucht en de vuile lucht komen vlak langs elkaar. Toch raken ze elkaar niet. Vergelijk het met twee mensen aan weerszijden van een raam.</p>
      <div data-uh-anim="geb-raam"></div>
      <p>De platen in de wisselaar zijn dat raam: heel dun en heel groot.</p>`
  },
  'wtw-rendement': {
    snap: `<p>80% van het verschil: wat is dat in graden? Teken de temperaturen als een trap.</p>
      <div data-uh-anim="geb-trap"></div>
      <p>Reken altijd eerst het hele verschil uit. Neem daarna pas het percentage.</p>`
  },
  'wtw-bypass': {
    snap: `<p>Een bypass is een omweg. Je kent dat van een rondweg om een stad.</p>
      <div data-uh-anim="geb-rondweg"></div>
      <p>Er komt nog evenveel verse lucht binnen. Alleen neemt die lucht geen warmte meer over.</p>`
  },
  'wtw-zomer': { geen: 'Dit is een toepassing van de bypass. De vergelijking maak je zelf met de twee toevoertemperaturen.' },
  'riool-lozing': {
    snap: `<p>Waarom mag een rioolbuis niet vol water staan? Keer eens een volle fles om boven de gootsteen.</p>
      <div data-uh-anim="geb-fles"></div>
      <p>Water dat wegloopt, heeft lucht nodig die ervoor in de plaats komt. Daarom blijft boven in de buis ruimte vrij.</p>`
  },
  'riool-afschot': {
    snap: `<p>Een buis van 5 meter met 1% afschot: hoeveel moet het ene eind lager liggen? Loop per meter mee.</p>
      <div data-uh-anim="geb-afschot"></div>
      <p>Bij 2% zakt de buis twee centimeter per meter. Over 5 meter is dat dus 10 centimeter.</p>`
  },
  'riool-beluchting': {
    snap: `<p>Zuig met een rietje aan een dicht pakje sap. Je merkt meteen wat er gebeurt als er geen lucht bij kan.</p>
      <div data-uh-anim="geb-pakje"></div>
      <p>Het vallende water zuigt. De open dakbeluchting is het gaatje in het pakje.</p>`
  },
  'riool-herstel': { geen: 'Hoe de druk herstelt, zie je in de grafiek. Wat onderdruk met een waterslot doet, staat bij het onderdeel sifon.' },
  'sifon-waterslot': {
    snap: `<p>Hoe kan water wel weg, terwijl de stank niet terug kan? De bocht werkt als een deur van water.</p>
      <div data-uh-anim="geb-waterdeur"></div>
      <p>Het water dat na het spoelen in de bocht blijft staan, is dus nuttig. Het sluit de buis af.</p>`
  },
  'sifon-peilen': {
    snap: `<p>Welk peil gaat omhoog en welk omlaag? Blaas in gedachten in een bocht met water.</p>
      <div data-uh-anim="geb-blazen"></div>
      <p>Het verschil tussen de peilen laat zien hoeveel druk er is. Bij 1 centimeter hoogteverschil hoort ongeveer 100 pascal.</p>`
  },
  'sifon-verdampen': {
    snap: `<p>Komt er rioollucht uit een douche die je nooit gebruikt? Kijk wat er in een paar weken met het water gebeurt.</p>
      <div data-uh-anim="geb-verdampt"></div>
      <p>De oplossing is eenvoudig: laat af en toe even water lopen.</p>`
  },
  'sifon-doorslag': { geen: 'Doorslag stel je zelf in met de druk. Het beeld laat zien wanneer er lucht langs het water gaat.' },
  'iso-lagen': { geen: 'De lagen wijs je aan in het beeld. Er is geen ander begrip nodig.' },
  'iso-weerstand': {
    snap: `<p>Een dikke laag en een laag met een lage λ houden allebei warmte tegen. Vergelijk het met een rij mensen die een emmer doorgeven.</p>
      <div data-uh-anim="geb-doorgeven"></div>
      <p>Een dikkere laag is een langere rij. Een lage λ betekent dat iedereen traag doorgeeft.</p>`,
    meer: `<p>Is een muur van steen net zo goed als steenwol, als je hem maar dik genoeg maakt? Bekijk hoe dik dat zou worden.</p>
      <div data-uh-anim="geb-dikte"></div>
      <p>Je rekent het na met R = d / λ. Bij dezelfde R hoort bij een grotere λ ook een grotere dikte.</p>`
  },
  'iso-u-waarde': {
    snap: `<p>R en U zeggen hetzelfde, maar omgekeerd. Is de weerstand twee keer zo groot, dan lekt er half zoveel warmte.</p>
      <div data-uh-anim="geb-wip"></div>
      <p>Bij isolatie zoek je dus een hoge R en een lage U.</p>`
  },
  'iso-kwh': {
    snap: `<p>Watt en kilowattuur lijken op elkaar. Kijk naar een kraan en een emmer.</p>
      <div data-uh-anim="geb-kraan"></div>
      <p>Watt is hoe hard het stroomt. Kilowattuur is hoeveel er in totaal uit is gelopen.</p>`
  },
  'brug-vloerrand': {
    snap: `<p>Een klein stukje beton kan veel warmte laten ontsnappen. Je kent dat van een want met een gat erin.</p>
      <div data-uh-anim="geb-want"></div>
      <p>Het beton is het gat in de want. Daar wordt ook de binnenkant van de muur kouder.</p>`
  },
  'brug-dauwpunt': {
    snap: `<p>Waarom komt het vocht juist in die ene hoek? Zet een koud glas naast een glas op kamertemperatuur.</p>
      <div data-uh-anim="geb-glas"></div>
      <p>De koude hoek is het koude glas. Is er meer damp in de lucht, dan begint het al bij een warmere plek.</p>`
  },
  'brug-onderbreking': {
    snap: `<p>Je hoeft niet al het beton te vervangen. Eén goed isolerend stukje is genoeg. Dat zie je aan de steel van een pan.</p>
      <div data-uh-anim="geb-steel"></div>
      <p>De onderbreking in het beton is het handvat. Vergelijk in de grafiek de koudste plek met en zonder.</p>`
  },
  'brug-doorlopen': { geen: 'Dit is hetzelfde idee als de onderbreking, met isolatie eromheen. Je vergelijkt het zelf in het beeld.' },
  // ---------- lucht-en-warmte.html ----------
  'psy-toestand': {
    snap: `<p>Bij 50% relatieve vochtigheid kan er in warme lucht veel meer water zitten dan in koude lucht. Zie de lucht als een emmer die groter wordt.</p>
      <div data-uh-anim="geb-luchtemmer"></div>
      <p>Zet in gedachten je vinger in het diagram. Ga naar rechts bij gelijk vochtgehalte, dan zakt de relatieve vochtigheid.</p>`
  },
  'psy-dauwpunt': {
    snap: `<p>Koel je lucht af, dan gebeurt er eerst niets met het water. Pas later valt er water uit. Kijk weer naar de emmer.</p>
      <div data-uh-anim="geb-overloop"></div>
      <p>In het diagram is dat de knik: eerst recht naar links, daarna langs de kromme lijn omlaag.</p>`
  },
  'psy-mengen': {
    snap: `<p>Twee keer lucht die net niet mistig is, kan samen toch mist geven. Je doet het zelf op een koude dag.</p>
      <div data-uh-anim="geb-adem"></div>
      <p>Op het diagram ligt het mengpunt op de rechte lijn tussen beide luchtsoorten. De verzadigingslijn is krom, dus die rechte lijn kan erboven uitkomen.</p>`
  },
  'psy-rekenmodel': { geen: 'Dit zijn de formules van het model. Er is geen beeld dat ze makkelijker maakt.' },
  'cond-grens': {
    snap: `<p>In de winter zijn er twee ruiten in dezelfde kamer. Waarom beslaat de ene ruit wel en de andere niet?</p>
      <div data-uh-anim="geb-ruiten"></div>
      <p>Je hebt maar twee getallen nodig: hoe koud is de ruit en wat is het dauwpunt van de lucht?</p>`
  },
  'cond-badkamer': {
    snap: `<p>Na het douchen is de spiegel beslagen. Zet het raam open en kijk wat er met de damp gebeurt.</p>
      <div data-uh-anim="geb-spiegel"></div>
      <p>Verse, drogere lucht verlaagt het dauwpunt. De spiegel hoeft daarvoor niet warmer te worden.</p>`
  },
  'cond-marge': {
    snap: `<p>Een marge is de ruimte die je nog over hebt. Denk aan een boot boven een zandbank.</p>
      <div data-uh-anim="geb-boot"></div>
      <p>Is de marge positief, dan blijft het oppervlak droog. Is hij negatief, dan kan er condens komen.</p>`
  },
  'vko-lucht': {
    snap: `<p>Hoe wordt snelheid weer druk? Kijk naar een drukke gang die ineens breder wordt.</p>
      <div data-uh-anim="geb-gang"></div>
      <p>In het bredere kanaal gaat de lucht langzamer. Een deel van de bewegingsenergie wordt daar druk.</p>`
  },
  'vko-werkpunt': {
    snap: `<p>De ventilator bepaalt het debiet niet alleen. Het kanaal praat mee. Fietsen met tegenwind werkt net zo.</p>
      <div data-uh-anim="geb-tegenwind"></div>
      <p>Een schoon filter is minder tegenwind. Het snijpunt van de krommen schuift dan naar meer lucht.</p>`
  },
  'vko-relaties': { geen: 'Dit zijn de formules van de proef. De krommen zelf zie je in het beeld.' },
  'conv-natuurlijk': {
    snap: `<p>Niemand blaast, en toch beweegt de lucht boven een kaars. Hang er een papieren slinger boven.</p>
      <div data-uh-anim="geb-slinger"></div>
      <p>Bij een koud raam gaat het andersom. De lucht koelt daar af, wordt dichter en zakt.</p>`
  },
  'conv-gedwongen': {
    snap: `<p>Waarom blaas je op hete soep? De lucht uit je mond is niet eens zo koud.</p>
      <div data-uh-anim="geb-soep"></div>
      <p>De ventilator doet hetzelfde. Hij haalt de warme lucht vlak bij het metaal steeds weg.</p>`
  },
  'conv-warmtestroom': { geen: 'Dit is een formule met drie grootheden. Je verandert ze zelf en leest de warmtestroom af.' },
  'ex-potentieel': {
    snap: `<p>Een emmer heet water en een bad met net lauw water kunnen evenveel warmte bevatten. Toch kun je met de emmer meer doen. Kijk naar twee stuwmeren.</p>
      <div data-uh-anim="geb-stuwmeer"></div>
      <p>De hoogte van het meer is het verschil met de omgeving. Zonder verschil is er geen arbeid uit te halen, hoeveel warmte er ook is.</p>`
  },
  'ex-wisselaar': {
    snap: `<p>De energie blijft gelijk en toch gaat er iets verloren. Wat dan? Meng eens heet en koud water.</p>
      <div data-uh-anim="geb-mengen"></div>
      <p>Wat verdwijnt, is de mogelijkheid om er arbeid uit te halen. Dat heet exergievernietiging.</p>`
  },
  'ex-machines': { geen: 'Dit zijn afspraken van het rekenmodel. Je vergelijkt de machines in de twee schema’s.' },
  'str-materialen': {
    snap: `<p>Twee koppen thee zijn even heet. De ene kop is van glanzend metaal, de andere is mat gelakt. Welke straalt meer warmte uit?</p>
      <div data-uh-anim="geb-koppen"></div>
      <p>Emissiviteit zegt dus niet hoe heet iets is. Het zegt hoe goed het oppervlak warmte uitstraalt.</p>`
  },
  'str-kleur': {
    snap: `<p>Zwart straalt meer warmte uit dan wit. Dat klinkt logisch, maar bij radiatoren klopt het bijna niet. Bekijk ze met twee brillen.</p>
      <div data-uh-anim="geb-radiatoren"></div>
      <p>Je oog ziet zichtbaar licht. Warmtestraling van een radiator is infrarood. Daarin zijn witte en zwarte verf bijna gelijk.</p>`
  },
  'str-netto': {
    snap: `<p>Ook koude dingen stralen warmte uit. Netto betekent: wat je geeft min wat je krijgt. Vergelijk het met twee mensen die ballen gooien.</p>
      <div data-uh-anim="geb-ballen"></div>
      <p>Zijn plaat en omgeving even warm, dan stralen ze allebei. Netto gaat er dan niets over.</p>`
  },
  'wand-grenslagen': {
    snap: `<p>Vlak langs een wand staat de lucht bijna stil. Die laag werkt als een dun dekentje. Je hebt hem ook op je eigen huid.</p>
      <div data-uh-anim="geb-huid"></div>
      <p>Buiten waait het meer. Daarom is de luchtlaag aan de buitenkant dunner dan binnen.</p>`
  },
  'wand-volgorde': {
    snap: `<p>Maakt het uit of je je trui onder of over je jas draagt? Voor de warmte bijna niet. Voor de temperatuur van de jas wel.</p>
      <div data-uh-anim="geb-trui"></div>
      <p>Zit de isolatie binnen, dan is de steen erachter koud. Damp die daar komt, kan condenseren.</p>`
  },
  'wand-condens': { geen: 'Waarom damp op een koude wand neerslaat, staat bij Condensatie. Het aflopen zie je in het beeld.' },
  // ---------- beveiligingen.html ----------
  'bev-normaal': { geen: 'Er gebeurt hier nog niets bijzonders: de automaat blijft dicht. De volgende stap laat zien wanneer dat verandert.' },
  'bev-overbelasting': { voorkennis: [{ naar: '../../natuurkunde/elektriciteit-in-huis/index.html', tekst: 'Elektriciteit in huis', waarom: 'Daar zie je wat overbelasting en kortsluiting zijn.' }],
    snap: `<p>Waarom buigt een strip van twee metalen? De ene kant wordt langer dan de andere.</p>
      <div data-uh-anim="geb-bimetaal"></div>
      <p>Opwarmen kost tijd. Een kleine overbelasting schakelt daarom pas na een tijdje uit.</p>`
  },
  'bev-foutstroom': {
    snap: `<p>Bij een grote foutstroom is wachten op warmte te traag. Daarvoor zit er een elektromagneet in de automaat.</p>
      <div data-uh-anim="geb-magneet"></div>
      <p>Een automaat heeft dus twee bewakers: een trage voor overbelasting en een snelle voor een hoge foutstroom.</p>`
  },
  'bev-zekering': {
    snap: `<p>Waarom smelt juist de smalle brug en niet de rest van de zekering? Kijk naar een weg met een versmalling.</p>
      <div data-uh-anim="geb-versmalling"></div>
      <p>Een smeltzekering werkt één keer. Daarna moet er een nieuwe in. Een automaat kun je weer inschakelen.</p>`
  },
  'aard-gelijk': {
    snap: `<p>De aardlekschakelaar vergelijkt wat er heen gaat met wat er terugkomt. Dat is als tellen bij de deur van een klas.</p>
      <div data-uh-anim="geb-tellen"></div>
      <p>Komt alles terug, dan is het verschil nul. De schakelaar blijft dan dicht, ook als er veel stroom loopt.</p>`
  },
  'aard-verschil': {
    snap: `<p>Een klein deel van de stroom neemt een andere weg terug. Hoe merk je dat? Vergelijk twee watermeters.</p>
      <div data-uh-anim="geb-watermeters"></div>
      <p>De stroom is niet op. Hij gaat alleen niet meer door de kern terug.</p>`
  },
  'aard-uitschakelen': { geen: 'Het uitschakelen speel je zelf af, fase voor fase. Het idee erachter staat bij de vorige twee stappen.' },
  'aard-drempel': {
    snap: `<p>Hoe groter de foutweerstand, hoe kleiner de lekstroom. Knijp maar in een tuinslang.</p>
      <div data-uh-anim="geb-slang"></div>
      <p>Reken het na met I = U / R. Bij 230 V en 15.000 Ω loopt er ongeveer 15 mA. Dat ligt onder de 30 mA.</p>`
  },
  'isf-intact': { geen: 'Dit is de gewone toestand, zonder fout. Je kijkt alleen waar de stroom loopt.' },
  'isf-kast': {
    snap: `<p>De beschermingsleiding is een extra weg voor als het misgaat. Vergelijk het met een overloop in de wastafel.</p>
      <div data-uh-anim="geb-overloopgat"></div>
      <p>Normaal loopt er niets door. Bij een fout voert de PE de stroom veilig terug.</p>`
  },
  'isf-pe': {
    snap: `<p>De PE is kapot, maar je merkt er niets van. Toch is de kast nu gevaarlijk. Stel je een dichtgeplakte overloop voor.</p>
      <div data-uh-anim="geb-dichtgeplakt"></div>
      <p>Er loopt nog geen foutstroom, dus de aardlek ziet geen verschil. Pas als iets de kast met aarde verbindt, gaat er stroom lopen.</p>`
  },
  'isf-goed': { geen: 'Hoe de magneet uitschakelt, staat bij Hoge foutstroom. Hier zie je hetzelfde bij een fout naar de kast.' },
  'sel-groep': {
    snap: `<p>Bij een fout in één kamer wil je niet dat het hele huis donker wordt. Kijk naar de takken van een boom.</p>
      <div data-uh-anim="geb-boom"></div>
      <p>Selectief betekent: alleen de beveiliging die het dichtst bij de fout zit, schakelt uit.</p>`
  },
  'sel-snel': {
    snap: `<p>Beide automaten voelen dezelfde fout. Wie het eerst opent, bepaalt wat er uitgaat. Het is een hardloopwedstrijd.</p>
      <div data-uh-anim="geb-hardlopen"></div>
      <p>Vergelijk in de grafiek de twee tijden bij dezelfde stroom. De kortste tijd wint.</p>`
  },
  'sel-verdeler': { geen: 'De plek van de fout zie je in het schema. De boom bij de eerste stap helpt hier ook: de fout zit nu in de stam.' },
  vervolg: [
    { naar: 'rook-en-regenwater.html', tekst: 'Rook en regenwater', waarom: 'Daar zie je hoe rook zich door een huis verspreidt en waar regenwater blijft.' },
    { naar: '../installatietechnieklab/warmte-terugwinnen.html', tekst: 'Warmte terugwinnen', waarom: 'Daar reken je uit hoeveel warmte een wisselaar terugwint.' }
  ]
};
