# Fragmenten voor het lab "Verhalen lezen" (Nederlands, leerjaar 1 en 2).
# Alle fragmenten zijn geschreven voor Oefenlab. Ze komen niet uit bestaande boeken; de titels zijn verzonnen.
# De non-fictiefragmenten geven echte, controleerbare informatie.
#
# Een fragment is een lijst zinnen (3 tot 8). Een zin die begint met '¶' begint een nieuwe alinea.
# De zinnen tellen vanaf 0: 'goed' bij een klikvraag en 'markeer' wijzen zinnen aan.
# Dialoog staat tussen ‘ en ’. Gebruik voor weglatingen (zo'n, 's avonds) de rechte '.
#
# Stappen: 'soort' (fictie of non-fictie, genre), 'verteller' (verteller en personages),
#          'tijd' (setting, sfeer, tijdsprong, chronologisch, verhaallijnen, spanning, dystopie).
# Vraag: kies (opties + goed) of klik (goed = lijst met zinnen die goed zijn).
# controle='ik': bouw.py controleert dat precies de goede zinnen buiten de dialoog ik/mij/me/mijn bevatten.

FN = ['fictie', 'non-fictie']
VT = ['ik-verteller', 'hij/zij-verteller']
TS = ['flashback', 'flashforward', 'geen tijdsprong']
CH = ['chronologisch', 'niet chronologisch']
TIJD = ['lang geleden', 'in onze tijd', 'in de toekomst']
HOOFDSTUK = 'Dit is het einde van een hoofdstuk. Welk spanningsmiddel gebruikt de schrijver hier?'


def kies(stap, vraag, opties, goed, uitleg, markeer=None):
    v = dict(stap=stap, vraag=vraag, opties=list(opties), goed=goed, uitleg=uitleg)
    if markeer: v['markeer'] = markeer
    return v


def klik(stap, vraag, goed, uitleg, controle=None):
    v = dict(stap=stap, vraag=vraag, goed=goed, uitleg=uitleg)
    if controle: v['controle'] = controle
    return v


def soort(goed, uitleg): return kies('soort', 'Is dit fragment fictie of non-fictie?', FN, goed, uitleg)
def genre(goed, opties, uitleg): return kies('soort', 'Bij welk genre past dit fragment het best?', opties, goed, uitleg)
def verteller(goed, uitleg): return kies('verteller', 'Wat voor verteller heeft dit fragment?', VT, goed, uitleg)
def ikzin(goed, uitleg): return klik('verteller', 'Klik een zin aan waaraan je ziet dat dit fragment een <b>ik-verteller</b> heeft.', goed, uitleg, controle='ik')
def hoofd(goed, opties, uitleg): return kies('verteller', 'Wie is de hoofdpersoon in dit fragment?', opties, goed, uitleg)
def bij(goed, opties, uitleg): return kies('verteller', 'Wie is een bijfiguur in dit fragment?', opties, goed, uitleg)
def tijdsprong(goed, uitleg): return kies('tijd', 'Welke tijdsprong zit er in dit fragment?', TS, goed, uitleg)
def chrono(goed, uitleg): return kies('tijd', 'Is dit fragment chronologisch verteld?', CH, goed, uitleg)
def sfeer(goed, opties, uitleg): return kies('tijd', 'Welke sfeer past het best bij dit fragment?', opties, goed, uitleg)
def wanneer(goed, uitleg): return kies('tijd', 'Wanneer speelt dit fragment zich af?', TIJD, goed, uitleg)
def waar(goed, opties, uitleg): return kies('tijd', 'Waar speelt dit fragment zich af?', opties, goed, uitleg)


FRAGMENTEN = [
 # ---------------- genres (leerjaar 1) ----------------
 dict(id='vlot', titel='Wild water', zinnen=[
  "Het vlot schoot tussen twee rotsen door.",
  "Jesse greep het touw zo hard vast dat zijn handen pijn deden.",
  "Achter hem gilde zijn zus Noor iets, maar het water bulderde te hard.",
  "Verderop werd de rivier smal en wit van het schuim.",
  "¶‘Naar links!’ schreeuwde Jesse.",
  "Met zijn laatste kracht duwde hij de peddel in het water."],
  vragen=[
   genre('avontuur', ['avontuur', 'liefde', 'historisch', 'sciencefiction'],
         'Jesse en Noor zitten op een vlot op een wilde rivier. Er is gevaar en er gebeurt veel: dat is een avonturenverhaal.'),
   verteller('hij/zij-verteller', 'De verteller noemt Jesse bij zijn naam en zegt <i>hij</i> en <i>zijn</i>. Niemand vertelt over zichzelf.'),
   hoofd('Jesse', ['Jesse', 'Noor'], 'Het verhaal volgt Jesse: we lezen wat hij voelt en doet. Noor is zijn zus, zij is een bijfiguur.')]),

 dict(id='grot', titel='Het geheim van de Wolfsrots', zinnen=[
  "Mijn zaklamp flikkerde nog één keer en ging toen uit.",
  "Ik stond midden in de grot, diep onder de berg.",
  "Ergens drupte water, tik, tik, tik.",
  "Ik voelde met mijn hand langs de natte wand.",
  "Daar was de smalle opening waar Ravi en ik doorheen waren gekropen.",
  "Maar waar was Ravi?"],
  vragen=[
   genre('avontuur', ['avontuur', 'humor', 'liefde', 'historisch'],
         'De verteller is op ontdekkingstocht in een grot en raakt zijn vriend kwijt. Spanning en gevaar op een bijzondere plek: avontuur.'),
   ikzin([0, 1, 3, 4], 'In deze zinnen staat <i>ik</i>, <i>mijn</i> of <i>Ravi en ik</i>. De verteller vertelt over zichzelf: een ik-verteller.')]),

 dict(id='fiets-weg', titel='Het raadsel van de rode fiets', zinnen=[
  "Op maandag stond de fiets van meester Bram nog in de stalling.",
  "Op dinsdag was hij weg.",
  "Ik bekeek de plek waar hij had gestaan.",
  "In de modder zag ik een voetafdruk met een rare ster in de zool.",
  "Zulke schoenen had ik maar bij één persoon gezien.",
  "Ik pakte mijn notitieboekje en schreef op: verdachte nummer één."],
  vragen=[
   genre('detective', ['detective', 'fantasy', 'liefde', 'sciencefiction'],
         'Er is iets gestolen, de verteller zoekt sporen en heeft een verdachte. Dat zijn kenmerken van een detective.'),
   verteller('ik-verteller', 'De verteller zegt <i>ik</i> en <i>mijn</i>: hij of zij vertelt over zichzelf.'),
   hoofd('de verteller (ik)', ['de verteller (ik)', 'meester Bram'],
         'De ik-verteller zoekt de dief en is dus de hoofdpersoon. Meester Bram wordt alleen genoemd: zijn fiets is weg.')]),

 dict(id='diamant', titel='Fenna speurt', zinnen=[
  "Fenna liep langzaam door de lege museumzaal.",
  "De glazen kast in het midden was leeg.",
  "Gisteren lag hier nog de Blauwe Ster, de grootste diamant van het land.",
  "Op de vloer lag een klein, wit veertje.",
  "Fenna raapte het op en fronste.",
  "De bewaker had gezegd dat er niemand binnen was geweest, maar dit veertje vertelde iets anders."],
  vragen=[
   genre('detective', ['detective', 'humor', 'historisch', 'fantasy'],
         'Een diamant is gestolen en Fenna vindt een spoor: het veertje. Een misdaad oplossen met sporen is een detective.'),
   verteller('hij/zij-verteller', 'De verteller noemt Fenna bij haar naam en zegt <i>het</i> en <i>zij</i> over haar. Er staat nergens <i>ik</i>.'),
   hoofd('Fenna', ['Fenna', 'de bewaker'], 'We volgen Fenna: zij zoekt de dief. De bewaker wordt alleen genoemd. Hij is een bijfiguur.')]),

 dict(id='draak', titel='De laatste drakenrijder', zinnen=[
  "Het ei in Mira's handen werd warm.",
  "Toen kwam er een barst in de schaal.",
  "Een klein, groen kopje duwde zich naar buiten en blies een wolkje rook in haar gezicht.",
  "Mira moest hoesten en lachen tegelijk.",
  "Volgens het oude boek van haar oma bestonden draken al driehonderd jaar niet meer.",
  "Maar dit drakenjong keek haar aan alsof het haar al heel lang kende."],
  vragen=[
   genre('fantasy', ['fantasy', 'sciencefiction', 'detective', 'historisch'],
         'Er komt een draak uit een ei. Draken bestaan niet en er is geen techniek die het verklaart: dat is fantasy.'),
   soort('fictie', 'Draken bestaan niet. Dit is een verzonnen verhaal met een personage: fictie.'),
   verteller('hij/zij-verteller', 'De verteller zegt <i>Mira</i> en <i>haar</i>. Mira vertelt niet zelf.')]),

 dict(id='toverstaf', titel='Het boek van Nergens', zinnen=[
  "Ik had nooit geloofd in toverij.",
  "Tot ik die avond met de oude wandelstok van mijn opa naar de kaars wees.",
  "De vlam sprong omhoog en werd paars.",
  "De kat van de buren, die op de vensterbank zat, begon ineens te praten.",
  "¶‘Eindelijk,’ zei hij. ‘Ik wacht al twaalf jaar op jou.’"],
  vragen=[
   genre('fantasy', ['fantasy', 'sciencefiction', 'liefde', 'detective'],
         'Een wandelstok die tovert en een kat die praat: dat kan alleen met magie. Magie hoort bij fantasy.'),
   ikzin([0, 1], 'In de eerste twee zinnen vertelt de verteller over zichzelf: <i>ik</i> en <i>mijn opa</i>. In de laatste zin zegt de kat <i>ik</i>, maar dat staat tussen aanhalingstekens. Dat is dialoog, niet de verteller.')]),

 dict(id='ruimtestation', titel='Station Kepler', zinnen=[
  "Het alarm in het ruimtestation ging om drie uur 's nachts af.",
  "Daan zweefde zijn slaapcabine uit, de gang in.",
  "Op het grote scherm draaide een rood lampje rond.",
  "¶‘Zuurstoflek in deel C,’ zei de computerstem.",
  "¶Daan duwde zich af tegen de muur en vloog naar de noodkast.",
  "Buiten het raam draaide de aarde langzaam rond, blauw en ver weg."],
  vragen=[
   genre('sciencefiction', ['sciencefiction', 'fantasy', 'historisch', 'humor'],
         'Een ruimtestation, een computerstem en zweven zonder zwaartekracht: techniek die er nu nog niet zo is. Dat is sciencefiction.'),
   soort('fictie', 'Daan is een verzonnen personage en het verhaal speelt in een verzonnen ruimtestation. Dit is fictie.'),
   verteller('hij/zij-verteller', 'De verteller zegt <i>Daan</i> en <i>zijn</i>. Er staat nergens <i>ik</i>.'),
   waar('in een ruimtestation', ['in een ruimtestation', 'op een schip', 'in een ziekenhuis'],
        'In de eerste zin staat het al: <i>in het ruimtestation</i>. Daan zweeft en ziet de aarde buiten het raam.')]),

 dict(id='robot', titel='Robot Pim', zinnen=[
  "In het jaar 2189 kreeg ik voor mijn twaalfde verjaardag een eigen robot.",
  "Hij heette Pim en kon twaalf talen spreken.",
  "Hij kon ook mijn huiswerk maken, maar dat mocht niet van mama.",
  "Die nacht werd ik wakker van een zacht gezoem naast mijn bed.",
  "Pim stond bij het raam en keek naar de sterren.",
  "¶‘Ik wil weten wat daar is,’ fluisterde hij."],
  vragen=[
   genre('sciencefiction', ['sciencefiction', 'historisch', 'liefde', 'detective'],
         'Het verhaal speelt in 2189 en gaat over een robot die kan denken. Toekomst en techniek: sciencefiction.'),
   verteller('ik-verteller', 'De verteller zegt <i>ik</i> en <i>mijn</i>. De robot zegt in de laatste zin ook <i>ik</i>, maar dat is dialoog.'),
   wanneer('in de toekomst', 'In de eerste zin staat <i>In het jaar 2189</i>. Dat is in de toekomst.')]),

 dict(id='zolder', titel='De kamer onder het dak', zinnen=[
  "Het was al na middernacht toen Lisa het geluid weer hoorde.",
  "Krrr… krrr… het kwam van de zolder, recht boven haar bed.",
  "Ze trok het dekbed tot aan haar kin.",
  "Niemand ging ooit naar die zolder, niet sinds de oude mevrouw Bakker daar was verdwenen.",
  "Het krabben werd harder.",
  "Toen hoorde Lisa voetstappen op de trap naar de zolder: langzaam, één voor één."],
  vragen=[
   genre('griezel', ['griezel', 'humor', 'historisch', 'liefde'],
         'Midden in de nacht, een eng geluid, een verdwenen vrouw en voetstappen op de trap. Het verhaal wil je bang maken: griezel.'),
   verteller('hij/zij-verteller', 'De verteller zegt <i>Lisa</i>, <i>ze</i> en <i>haar</i>. Lisa vertelt het niet zelf.'),
   sfeer('eng en dreigend', ['eng en dreigend', 'vrolijk', 'verdrietig'],
         'Middernacht, krabben, een verdwenen vrouw en langzame voetstappen. Die woorden maken de sfeer eng en dreigend.'),
   kies('tijd', HOOFDSTUK, ['cliffhanger', 'vooruitwijzing', 'flashback'], 'cliffhanger',
        'Het hoofdstuk stopt precies als de voetstappen naderen. Je weet niet wie er komt. Een einde midden in een spannend moment is een cliffhanger.',
        markeer=[5])]),

 dict(id='spiegel', titel='Wie kijkt er terug?', zinnen=[
  "Ik poetste mijn tanden en keek in de spiegel.",
  "Mijn spiegelbeeld poetste mee, zoals altijd.",
  "Toen stopte ik.",
  "Mijn spiegelbeeld niet.",
  "Het poetste rustig verder en begon langzaam te glimlachen."],
  vragen=[
   genre('griezel', ['griezel', 'humor', 'historisch', 'detective'],
         'Een spiegelbeeld dat uit zichzelf beweegt en glimlacht: dat is eng. Het verhaal wil je laten griezelen.'),
   ikzin([0, 1, 2, 3], 'In de eerste vier zinnen staat <i>ik</i>, <i>mijn</i> of <i>Mijn</i>. De verteller vertelt over zichzelf. In de laatste zin staat geen <i>ik</i>.')]),

 dict(id='weverij', titel='Het meisje van de weverij', zinnen=[
  "Het was het jaar 1891 en Grietje was dertien jaar.",
  "Elke ochtend om zes uur liep ze in het donker naar de weverij.",
  "Daar stond ze elf uur lang tussen de ratelende machines.",
  "Naar school gaan kon ze niet meer, want haar familie had haar loon hard nodig.",
  "Soms keek ze door het vuile raam naar de kinderen die buiten speelden."],
  woorden=[('weverij', 'fabriek waar stof wordt geweven'), ('loon', 'geld dat je krijgt voor je werk')],
  vragen=[
   genre('historisch', ['historisch', 'sciencefiction', 'fantasy', 'humor'],
         'Het verhaal speelt in 1891 en laat zien hoe kinderen toen in een fabriek werkten. Een verhaal in het verleden is historisch.'),
   verteller('hij/zij-verteller', 'De verteller zegt <i>Grietje</i>, <i>ze</i> en <i>haar</i>. Er staat nergens <i>ik</i>.'),
   wanneer('lang geleden', 'Het verhaal speelt in 1891. Dat is lang geleden.'),
   sfeer('somber', ['somber', 'vrolijk', 'griezelig'],
         'Donker, lange dagen in de fabriek, niet naar school en een vuil raam. Grietje mist haar vrijheid: de sfeer is somber.')]),

 dict(id='schildknaap', titel='De schildknaap van Hoogwater', zinnen=[
  "Ik was twaalf toen ik schildknaap werd op kasteel Hoogwater.",
  "Elke dag poetste ik het zwaard en het harnas van heer Willem.",
  "In de grote zaal brandde altijd een vuur, en de honden sliepen tussen het stro.",
  "Op een ochtend in het jaar 1350 klonk de hoorn op de toren.",
  "¶‘Ruiters!’ riep de wachter. ‘Ze komen uit het oosten!’"],
  woorden=[('schildknaap', 'jongen die een ridder helpt'), ('harnas', 'ijzeren pak van een ridder')],
  vragen=[
   genre('historisch', ['historisch', 'sciencefiction', 'humor', 'liefde'],
         'Een kasteel, een ridder, een harnas en het jaar 1350. Het verhaal speelt in de middeleeuwen: historisch.'),
   verteller('ik-verteller', 'De verteller zegt <i>ik</i>: hij vertelt over zijn eigen leven als schildknaap.'),
   ikzin([0, 1], 'In de eerste twee zinnen staat <i>ik</i>. Daarna vertelt de verteller over de zaal en de toren, zonder <i>ik</i>.')]),

 dict(id='kantine', titel='Vlinders in de kantine', zinnen=[
  "Sanne keek naar de deur van de kantine.",
  "Elke dag om tien over twaalf kwam Yusuf binnen, met zijn gitaartas op zijn rug.",
  "Vandaag ging ze het doen.",
  "In haar jaszak zat het briefje dat ze gisteravond had geschreven, wel tien keer opnieuw.",
  "Haar hart bonsde zo hard dat ze dacht dat iedereen het kon horen.",
  "Daar was hij."],
  vragen=[
   genre('liefde', ['liefde', 'sciencefiction', 'griezel', 'detective'],
         'Sanne is verliefd op Yusuf en wil hem een briefje geven. Haar hart bonst. Een verhaal over verliefdheid hoort bij het genre liefde.'),
   soort('fictie', 'Sanne en Yusuf zijn verzonnen personages. Het is een verhaal, geen informatie: fictie.'),
   verteller('hij/zij-verteller', 'De verteller zegt <i>Sanne</i>, <i>ze</i> en <i>haar</i>. Sanne vertelt het niet zelf.'),
   hoofd('Sanne', ['Sanne', 'Yusuf'], 'We lezen wat Sanne denkt en voelt. Yusuf komt pas aan het eind binnen: hij is een bijfiguur.')]),

 dict(id='strand', titel='De laatste avond', zinnen=[
  "De laatste avond van de vakantie zaten Lotte en ik op het strand.",
  "De zon zakte in de zee en alles werd oranje.",
  "Ik wilde iets zeggen, maar mijn keel zat dicht.",
  "Morgen ging ik terug naar Utrecht en zij naar Groningen.",
  "Toen pakte Lotte heel even mijn hand.",
  "¶‘Ik ga je missen,’ zei ze zacht."],
  vragen=[
   genre('liefde', ['liefde', 'detective', 'sciencefiction', 'historisch'],
         'Twee mensen die elkaar gaan missen, een hand vasthouden bij zonsondergang: een liefdesverhaal.'),
   verteller('ik-verteller', 'De verteller zegt <i>Lotte en ik</i> en <i>mijn hand</i>: een ik-verteller.'),
   waar('op het strand', ['op het strand', 'in een bos', 'op school'], 'In de eerste zin staat <i>op het strand</i>. De zon zakt in de zee.')]),

 dict(id='taart', titel='De taart van tante Ria', zinnen=[
  "Tante Ria had drie dagen aan haar taart gewerkt.",
  "De taart was zo groot als een autoband en had vijf lagen slagroom.",
  "Bram zou hem naar het feest brengen.",
  "Hij liep heel voorzichtig de trap af, tree voor tree.",
  "Op de onderste tree lag de kat.",
  "Een seconde later zat Bram op de grond, met de taart als een hoed op zijn hoofd."],
  vragen=[
   genre('humor', ['humor', 'griezel', 'historisch', 'sciencefiction'],
         'Bram valt over de kat en krijgt de taart als een hoed op zijn hoofd. Dat is bedoeld om om te lachen: humor.'),
   soort('fictie', 'Bram en tante Ria zijn verzonnen personages. Het is een grappig verhaal: fictie.'),
   bij('tante Ria', ['tante Ria', 'Bram'], 'Bram draagt de taart en valt: het verhaal volgt hem. Tante Ria heeft de taart gebakken, maar ze is er verder niet bij. Zij is een bijfiguur.'),
   chrono('chronologisch', 'De gebeurtenissen staan in de volgorde waarin ze gebeuren: taart bakken, de trap af, vallen. Er is geen sprong terug of vooruit.')]),

 dict(id='hamster', titel='Kees ontsnapt', zinnen=[
  "Mijn hamster Kees is een ontsnappingskunstenaar.",
  "Vorige week vond ik hem in de wasmachine.",
  "Gisteren zat hij in de schoen van mijn vader.",
  "Dat merkte mijn vader pas toen hij de schoen aantrok.",
  "Hij sprong zo hoog dat hij met zijn hoofd tegen de lamp stootte.",
  "Kees keek hem aan alsof híj degene was die gek deed."],
  vragen=[
   genre('humor', ['humor', 'detective', 'griezel', 'historisch'],
         'Een hamster in een schoen en een vader die tegen de lamp springt. Het verhaal wil je laten lachen: humor.'),
   verteller('ik-verteller', 'De verteller zegt <i>mijn hamster</i>, <i>ik</i> en <i>mijn vader</i>: een ik-verteller.')]),

 # ---------------- non-fictie (leerjaar 1) ----------------
 dict(id='uilen', titel='Wat spuugt een uil uit?', zinnen=[
  "Uilen eten muizen, kleine vogels en insecten.",
  "Ze slikken hun prooi vaak in één keer door.",
  "De botjes en haren kunnen ze niet verteren.",
  "Daarom spugen ze die later weer uit, als een balletje.",
  "Zo'n balletje heet een braakbal.",
  "Als je een braakbal uit elkaar haalt, kun je zien wat de uil heeft gegeten."],
  woorden=[('prooi', 'dier dat wordt gevangen en opgegeten'), ('verteren', 'eten in je maag en darmen afbreken')],
  vragen=[
   soort('non-fictie', 'De tekst geeft echte informatie over uilen. Er zijn geen personages en er is geen verhaal: non-fictie.'),
   kies('soort', 'Waaraan zie je dat dit fragment non-fictie is?',
        ['De tekst geeft echte informatie over uilen.', 'Er is een hoofdpersoon.', 'Het verhaal speelt in de toekomst.'],
        'De tekst geeft echte informatie over uilen.',
        'Non-fictie gaat over de echte wereld en geeft informatie. Je kunt het controleren, bijvoorbeeld in een boek over vogels.')]),

 dict(id='maanlanding', titel='Een stap op de maan', zinnen=[
  "Op 20 juli 1969 landde de Apollo 11 op de maan.",
  "Neil Armstrong was de eerste mens die op de maan liep.",
  "Honderden miljoenen mensen op aarde keken op televisie mee.",
  "De astronauten namen stenen en stof mee terug naar de aarde.",
  "Daarmee onderzoeken wetenschappers nog steeds hoe de maan is ontstaan."],
  vragen=[
   soort('non-fictie', 'Dit is echt gebeurd: de Apollo 11 landde in 1969 op de maan. Het gaat over echte mensen en echte gebeurtenissen. Dat is non-fictie, ook al gaat het over de ruimte.'),
   kies('soort', 'Dit fragment gaat over de ruimte. Waarom is het toch geen sciencefiction?',
        ['Het is echt gebeurd.', 'Er komt geen raket in voor.', 'Het speelt in de toekomst.'],
        'Het is echt gebeurd.',
        'Sciencefiction is een verzonnen verhaal over de toekomst of techniek. De maanlanding is echt gebeurd: non-fictie.')]),

 dict(id='afsluitdijk', titel='Een dijk door de zee', zinnen=[
  "De Afsluitdijk is ruim 30 kilometer lang.",
  "De dijk ligt tussen Noord-Holland en Friesland.",
  "In 1932 werd het laatste gat in de dijk gesloten.",
  "Sindsdien is de Zuiderzee een meer: het IJsselmeer.",
  "De dijk beschermt een groot deel van Nederland tegen de zee."],
  vragen=[
   soort('non-fictie', 'De tekst geeft feiten over een echte dijk: de lengte, de plek en het jaar. Dat is non-fictie.')]),

 dict(id='vleermuis', titel='Zien met je oren', zinnen=[
  "Vleermuizen jagen in het donker.",
  "Ze maken hoge geluiden die mensen niet kunnen horen.",
  "Die geluiden kaatsen terug tegen muggen, takken en muren.",
  "Aan de echo horen vleermuizen waar hun prooi vliegt.",
  "Een kleine vleermuis kan in één nacht honderden muggen vangen."],
  vragen=[
   soort('non-fictie', 'De tekst legt uit hoe vleermuizen jagen. Het is echte informatie, zonder personages: non-fictie.')]),

 dict(id='spreekbeurt', titel='Zo houd je een goede spreekbeurt', zinnen=[
  "Kies een onderwerp dat je zelf leuk vindt.",
  "Zoek informatie in boeken en op betrouwbare websites.",
  "Maak een duidelijke indeling: een inleiding, een kern en een slot.",
  "Oefen je spreekbeurt thuis een paar keer hardop.",
  "Kijk tijdens het praten de klas in, niet alleen naar je blaadje."],
  vragen=[
   soort('non-fictie', 'De tekst geeft tips voor een echte spreekbeurt. Hij vertelt geen verhaal: non-fictie.'),
   kies('soort', 'Waaraan zie je dat dit fragment non-fictie is?',
        ['Het geeft tips die je echt kunt gebruiken.', 'Er komt een ik-verteller in voor.', 'Het eindigt met een cliffhanger.'],
        'Het geeft tips die je echt kunt gebruiken.',
        'Een tekst met tips of een stappenplan voor de echte wereld is non-fictie.')]),

 dict(id='bijen', titel='De dans van de bij', zinnen=[
  "Honingbijen vertellen elkaar waar ze bloemen hebben gevonden.",
  "Dat doen ze met een dans.",
  "Een bij die terugkomt in de korf, loopt een soort acht en schudt met haar achterlijf.",
  "De richting van de dans laat zien in welke richting de bloemen staan.",
  "Hoe langer ze schudt, hoe verder weg de bloemen zijn."],
  vragen=[
   soort('non-fictie', 'De tekst legt uit hoe echte honingbijen met elkaar communiceren. Dat is informatie: non-fictie.')]),

 # ---------------- tijd, sfeer en spanning (leerjaar 2) ----------------
 dict(id='litteken', titel='Het litteken', zinnen=[
  "Noah wreef over het witte streepje op zijn knie.",
  "¶Hij was zes toen het gebeurde.",
  "Zijn vader had het zadel van zijn eerste fiets losgelaten, en Noah was gaan trappen, steeds harder.",
  "Bij de bocht was hij in het grind gevallen.",
  "¶Nu stond hij aan de start van zijn eerste echte wielerwedstrijd.",
  "Hij zette zijn voet op de trapper en haalde diep adem."],
  vragen=[
   klik('tijd', 'Klik de zin aan waar de <b>flashback</b> begint.', [1],
        'Met <i>Hij was zes toen het gebeurde</i> springt het verhaal terug naar vroeger. Met <i>Nu stond hij aan de start</i> komt het verhaal terug in het heden.'),
   chrono('niet chronologisch', 'Het verhaal begint nu, springt terug naar toen Noah zes was, en gaat dan weer verder in het nu. Door die flashback is het niet chronologisch.'),
   verteller('hij/zij-verteller', 'De verteller zegt <i>Noah</i>, <i>hij</i> en <i>zijn</i>. Er staat nergens <i>ik</i>.')]),

 dict(id='foto', titel='De doos onder het bed', zinnen=[
  "Ik vond de foto onder in een oude schoenendoos.",
  "Er stond een meisje op met twee lange vlechten, voor een huis met een rieten dak.",
  "¶Ik was vijf toen oma me deze foto voor het eerst liet zien.",
  "We zaten op de bank, en ze tikte met haar vinger op het meisje.",
  "‘Dat ben ik,’ zei ze, ‘toen ik zo oud was als jij.’",
  "¶Ik legde de foto voorzichtig terug en slikte."],
  vragen=[
   klik('tijd', 'Klik de zin aan waar de <b>flashback</b> begint.', [2],
        'Met <i>Ik was vijf toen…</i> springt het verhaal terug naar vroeger. In de laatste zin is de verteller weer in het heden.'),
   tijdsprong('flashback', 'De verteller denkt terug aan vroeger, toen ze vijf was. Een sprong terug in de tijd is een flashback.'),
   verteller('ik-verteller', 'De verteller zegt <i>ik</i> en <i>me</i>. Oma zegt ook <i>ik</i>, maar dat staat tussen aanhalingstekens.')]),

 dict(id='zwembad', titel='De finale', zinnen=[
  "Emma stond bij de rand van het zwembad en keek naar het blauwe water.",
  "Over drie minuten begon de finale.",
  "¶Twintig jaar later zou ze deze dag nog vaak vertellen aan haar eigen kinderen.",
  "Ze zou vertellen over het fluitje, over de koude plons en over het gejuich van haar vader op de tribune.",
  "¶Maar nu trilden haar benen nog.",
  "Ze trok haar badmuts recht en stapte op het startblok."],
  vragen=[
   tijdsprong('flashforward', 'Met <i>Twintig jaar later</i> springt het verhaal vooruit naar de toekomst. Een sprong vooruit in de tijd is een flashforward.'),
   klik('tijd', 'Klik de zin aan waar de <b>flashforward</b> begint.', [2],
        'In <i>Twintig jaar later zou ze…</i> springt het verhaal naar later. Met <i>Maar nu</i> gaat het weer verder bij het zwembad.')]),

 dict(id='kamp', titel='Een week in het bos', zinnen=[
  "Met een zware rugzak stapte Joep uit de bus.",
  "Het kampterrein lag midden in het bos.",
  "¶Over een week zou Joep met tranen in zijn ogen weer in deze bus stappen, omdat hij niet naar huis wilde.",
  "¶Maar nu wilde hij het liefst meteen terug.",
  "Hij kende niemand, en zijn tent stond naast een moeras vol muggen."],
  vragen=[
   tijdsprong('flashforward', 'De derde zin vertelt al wat er over een week gebeurt: Joep wil dan niet naar huis. Dat is een sprong vooruit: een flashforward.'),
   chrono('niet chronologisch', 'Het verhaal springt eerst een week vooruit en gaat daarna weer verder bij de aankomst. Het is dus niet chronologisch.')]),

 dict(id='sleutel', titel='Het roestige sleuteltje', zinnen=[
  "Opa gaf Lina een klein, roestig sleuteltje.",
  "‘Bewaar het goed,’ zei hij. ‘Op een dag heb je het nodig.’",
  "Lina stopte het in haar etui en vergat het.",
  "Ze wist toen nog niet dat dat sleuteltje haar leven zou redden."],
  vragen=[
   klik('tijd', 'Klik een zin aan met een <b>vooruitwijzing</b>.', [1, 3],
        'Opa zegt <i>Op een dag heb je het nodig</i>, en de verteller zegt dat het sleuteltje haar leven <i>zou redden</i>. Allebei verraden ze dat het sleuteltje later belangrijk wordt, maar niet hoe.'),
   hoofd('Lina', ['Lina', 'opa'], 'Het verhaal gaat over Lina: zij krijgt het sleuteltje en het zal haar leven redden. Opa is een bijfiguur.')]),

 dict(id='ijs', titel='Dun ijs', zinnen=[
  "Het had drie nachten gevroren.",
  "Op de vaart achter het dorp schaatsten de eerste kinderen al.",
  "Tom bond zijn schaatsen onder en keek naar het bordje bij de brug.",
  "Er stond iets op, maar de letters waren bedekt met sneeuw.",
  "Hij haalde zijn schouders op en reed weg, naar het midden van de vaart.",
  "Het was de laatste keer dat hij zo zorgeloos over het ijs zou rijden."],
  vragen=[
   kies('tijd', 'Welk spanningsmiddel zit in de laatste zin?', ['vooruitwijzing', 'cliffhanger', 'flashback'], 'vooruitwijzing',
        'De schrijver verraadt alvast dat er iets mis gaat, maar niet wat. Dat is een vooruitwijzing. Een cliffhanger stopt midden in een spannend moment.',
        markeer=[5]),
   kies('tijd', 'In welk seizoen speelt dit fragment?', ['winter', 'zomer', 'herfst'], 'winter',
        'Het heeft gevroren, er ligt sneeuw en de kinderen schaatsen. De tijd van een verhaal kan ook een seizoen zijn: winter.')]),

 dict(id='lift', titel='Vast', zinnen=[
  "De lift schokte en stond stil tussen de zevende en de achtste verdieping.",
  "Het licht flikkerde.",
  "Aya drukte op de alarmknop, maar er gebeurde niets.",
  "Toen hoorde ze boven haar hoofd iets kraken.",
  "Langzaam begon de lift te zakken."],
  vragen=[
   kies('tijd', HOOFDSTUK, ['cliffhanger', 'vooruitwijzing', 'flashforward'], 'cliffhanger',
        'Het hoofdstuk stopt als de lift begint te zakken. Je wilt weten hoe het afloopt. Een einde op het spannendste moment is een cliffhanger.',
        markeer=[4]),
   sfeer('spannend en benauwd', ['spannend en benauwd', 'vrolijk', 'rustig'],
         'Een lift die vastzit, flikkerend licht en een kraak. Die woorden maken de sfeer spannend en benauwd.')]),

 dict(id='telefoon', titel='Het verkeerde telefoontje', zinnen=[
  "Ik zat net aan tafel toen mijn telefoon ging.",
  "Een onbekend nummer.",
  "‘Met Zoë,’ zei ik.",
  "Het bleef even stil.",
  "Toen zei een zware stem: ‘Je weet wat je gisteren hebt gezien. Vertel het aan niemand.’",
  "De verbinding werd verbroken."],
  vragen=[
   ikzin([0, 2], 'In zin 1 staat <i>Ik</i> en <i>mijn</i>. In zin 3 staat <i>zei ik</i> buiten de aanhalingstekens: daar praat de verteller over zichzelf.'),
   hoofd('Zoë', ['Zoë', 'de man met de zware stem'],
         'De ik-verteller heet Zoë: ze zegt <i>Met Zoë</i> als ze opneemt. Het verhaal gaat over haar. De man aan de telefoon is een bijfiguur.'),
   kies('tijd', HOOFDSTUK, ['cliffhanger', 'vooruitwijzing', 'flashback'], 'cliffhanger',
        'Het hoofdstuk stopt na een dreigend telefoontje. Je weet niet wie belde en wat Zoë heeft gezien. Dat is een cliffhanger.',
        markeer=[5]),
   soort('fictie', 'Zoë is een verzonnen personage en het is een spannend verhaal. Dat is fictie.')]),

 dict(id='twee-kanten', titel='Twee kanten van de stad', zinnen=[
  "Sara rende door de regen naar het station.",
  "Haar trein vertrok om acht uur, en het was al vijf voor.",
  "¶Aan de andere kant van de stad zat Kevin in een lege bus.",
  "Hij keek op zijn horloge en zuchtte: weer te laat voor het concert.",
  "¶Sara sprong op het laatste moment de trein in.",
  "De deuren sloten achter haar rug."],
  vragen=[
   kies('tijd', 'Hoeveel verhaallijnen zijn er in dit fragment?', ['één', 'twee', 'drie'], 'twee',
        'Er is een verhaallijn over Sara en een verhaallijn over Kevin, op een andere plek. Het verhaal wisselt tussen die twee.'),
   klik('tijd', 'Klik de zin aan waar de <b>tweede verhaallijn</b> begint.', [2],
        'Met <i>Aan de andere kant van de stad</i> gaat het verhaal naar een andere plek en een ander personage: Kevin.'),
   verteller('hij/zij-verteller', 'De verteller zegt <i>Sara</i>, <i>Kevin</i>, <i>haar</i> en <i>hij</i>. Er staat nergens <i>ik</i>.')]),

 dict(id='bolt', titel='Waar is Bolt?', zinnen=[
  "In het bos zette Mees zijn tent op.",
  "Hij had geen idee dat zijn hond Bolt was weggelopen.",
  "¶Ondertussen snuffelde Bolt drie kilometer verderop aan een oude schuur.",
  "Er kwam een vreemde lucht uit, een lucht van rook.",
  "¶Mees riep zijn hond, maar er kwam geen antwoord."],
  vragen=[
   klik('tijd', 'Klik de zin aan waar de <b>tweede verhaallijn</b> begint.', [2],
        'Met <i>Ondertussen</i> en <i>drie kilometer verderop</i> volgt het verhaal opeens Bolt, op een andere plek.'),
   kies('tijd', 'Waaraan zie je dat er een nieuwe verhaallijn begint?',
        ['aan het woord Ondertussen en een andere plek', 'aan een sprong terug naar vroeger', 'aan een cliffhanger'],
        'aan het woord Ondertussen en een andere plek',
        '<i>Ondertussen</i> betekent: op hetzelfde moment, ergens anders. Het verhaal volgt nu een ander personage: Bolt.')]),

 dict(id='stad-zonder-kleur', titel='Stad zonder kleur', zinnen=[
  "In de Stad droeg iedereen grijze kleren.",
  "Om negen uur 's avonds gingen overal de lichten uit, want dat had de Raad bepaald.",
  "Boeken waren al jaren verboden.",
  "Op elke hoek hing een camera die alles zag.",
  "Isa had onder haar matras toch een boek verstopt.",
  "Als iemand het vond, zou ze haar familie nooit meer zien."],
  vragen=[
   kies('tijd', 'Bij welk genre past dit fragment het best?', ['dystopie', 'historisch', 'humor', 'liefde'], 'dystopie',
         'De Raad bepaalt alles, boeken zijn verboden en overal hangen camera\'s. Een samenleving waarin mensen niet vrij zijn, is een dystopie.'),
   kies('tijd', 'Welk kenmerk van een dystopie zie je in dit fragment?',
        ['De mensen zijn niet vrij: de Raad bepaalt alles.', 'Er komen draken en tovenaars in voor.', 'Het verhaal is heel grappig.'],
        'De mensen zijn niet vrij: de Raad bepaalt alles.',
        'In een dystopie is de samenleving slecht en streng geworden. Hier bepaalt de Raad wanneer het licht uitgaat, en boeken zijn verboden.'),
   sfeer('dreigend', ['dreigend', 'vrolijk', 'gezellig'],
         'Camera\'s die alles zien, verboden boeken en de angst om je familie kwijt te raken: de sfeer is dreigend.'),
   soort('fictie', 'De Stad en de Raad zijn verzonnen. Het is een verhaal met een personage, Isa: fictie.')]),

 dict(id='puntensysteem', titel='Score 41', zinnen=[
  "In het jaar 2084 heeft iedereen een score op zijn pols.",
  "Wie zijn kamer niet opruimt, krijgt minpunten.",
  "Wie te laat is op school, ook.",
  "Mijn score is vandaag gezakt naar 41.",
  "Onder de 40 mag je niet meer naar buiten.",
  "Ik kijk naar het groene getal en durf bijna niet adem te halen."],
  vragen=[
   kies('tijd', 'Bij welk genre past dit fragment het best?', ['dystopie', 'historisch', 'humor', 'detective'], 'dystopie',
        'In 2084 houdt een systeem alles bij en bepaalt het of je naar buiten mag. Een toekomst waarin mensen niet vrij zijn: een dystopie.'),
   wanneer('in de toekomst', 'Het verhaal speelt in het jaar 2084. Dat is in de toekomst.'),
   ikzin([3, 5], 'In zin 4 staat <i>Mijn score</i> en in zin 6 staat <i>Ik kijk</i>. Daar vertelt de verteller over zichzelf.')]),

 dict(id='zondag', titel='Zondagochtend', zinnen=[
  "De zon scheen door de gordijnen.",
  "Beneden rook het naar pannenkoeken.",
  "Fleur hoorde haar vader zingen, vals maar vrolijk.",
  "Ze sprong uit bed en rende de trap af.",
  "Op tafel stond een grote stapel pannenkoeken, met een kaarsje erin.",
  "¶‘Gefeliciteerd!’ riepen haar ouders tegelijk."],
  vragen=[
   sfeer('vrolijk', ['vrolijk', 'dreigend', 'verdrietig'],
         'Zon, de geur van pannenkoeken, een zingende vader en een verjaardag. De sfeer is vrolijk.'),
   kies('tijd', 'Op welk moment van de dag speelt dit fragment?', ["'s ochtends", "'s middags", "'s avonds"], "'s ochtends",
        'Fleur springt uit bed en de zon schijnt door de gordijnen. Het is ochtend. Ook de titel zegt het: Zondagochtend.'),
   soort('fictie', 'Fleur is een verzonnen personage in een verhaal. Dat is fictie, ook al zou het echt kunnen gebeuren.')]),

 dict(id='podium', titel='De beker', zinnen=[
  "Daar stond ik dan, op het podium, met de beker in mijn handen.",
  "¶Een jaar geleden kon ik nog geen tien meter hardlopen.",
  "Elke ochtend trainde ik, ook als het regende.",
  "Ik viel, ik huilde en ik stond weer op.",
  "¶En nu klapte de hele zaal voor mij."],
  vragen=[
   chrono('niet chronologisch', 'Het verhaal begint bij het einde, op het podium. Daarna springt het terug naar een jaar geleden. Het is dus niet chronologisch.'),
   klik('tijd', 'Klik de zin aan waar de <b>flashback</b> begint.', [1],
        'Met <i>Een jaar geleden</i> springt het verhaal terug in de tijd. Met <i>En nu</i> is het weer terug op het podium.'),
   ikzin([0, 1, 2, 3, 4], 'In elke zin staat <i>ik</i>, <i>mijn</i> of <i>mij</i>. De verteller vertelt over zichzelf.')]),

 dict(id='leeg', titel='Het lege mandje', zinnen=[
  "Het mandje van Bobby stond nog in de hoek van de keuken.",
  "Niemand had het durven opruimen.",
  "Thijs liep er elke ochtend langs en keek dan snel de andere kant op.",
  "Buiten regende het al de hele week.",
  "Zijn moeder zette zachtjes een kop thee voor hem neer en zei niets."],
  vragen=[
   sfeer('verdrietig', ['verdrietig', 'vrolijk', 'griezelig'],
         'Het lege mandje, Thijs die wegkijkt, regen en een moeder die niets zegt. De hond Bobby is er niet meer: de sfeer is verdrietig.'),
   bij('zijn moeder', ['zijn moeder', 'Thijs'], 'Het verhaal volgt Thijs en zijn verdriet. Zijn moeder komt alleen even in beeld: zij is een bijfiguur.'),
   verteller('hij/zij-verteller', 'De verteller zegt <i>Thijs</i>, <i>zijn</i> en <i>hem</i>. Er staat nergens <i>ik</i>.')]),

 dict(id='vuurtoren', titel='De wachter van het licht', zinnen=[
  "De vuurtoren stond op de punt van het eiland, ver van het dorp.",
  "Het was november, en de wind joeg de golven tegen de rotsen.",
  "Binnen zat Wessel aan de keukentafel bij het licht van een olielamp.",
  "Elke drie uur klom hij de wenteltrap op om de grote lamp te controleren.",
  "Er was al weken geen boot meer langsgekomen."],
  vragen=[
   waar('in een vuurtoren op een eiland', ['in een vuurtoren op een eiland', 'in een kasteel', 'op een schip'],
        'In de eerste zin staat <i>De vuurtoren stond op de punt van het eiland</i>. Wessel woont en werkt daar.'),
   sfeer('eenzaam', ['eenzaam', 'vrolijk', 'gezellig'],
         'Ver van het dorp, harde wind en al weken geen boot. Wessel is alleen: de sfeer is eenzaam.'),
   soort('fictie', 'Wessel is een verzonnen personage. Het is een verhaal, geen informatie over vuurtorens: fictie.')]),
]
