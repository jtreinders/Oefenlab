/* Hormonen en regelkringen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { kringAnimatie } from '../terugkoppeling.js';
import './zwangerschap.js';   // registreert de animatie harder-praten bij Meer insuline nodig

/* Animatie bij Negatieve en Positieve terugkoppeling: dezelfde kring met en zonder omkering (zie ../terugkoppeling.js).
   Eigen getallen, niet die van het lab of van de oefenvragen. */
kringAnimatie('terugkoppeling');

export const HULP = {
  /* ---------- Hormonen ---------- */
  'h-boodschapper': {
    snap: `<p>Vergelijk een hormoon met een radiozender. De zender stuurt zijn signaal alle kanten op. Alleen een radio die op de juiste frequentie staat, laat het horen.</p>
<p>Een hormoon komt met het bloed bij <b>alle</b> cellen. Toch reageren de meeste niet. Alleen een cel met een passende <b>receptor</b> doet iets. Een receptor is een eiwit met een vorm waar precies dit hormoon in past.</p>
<p>Welk orgaan reageert, wordt dus niet bepaald door waar het hormoon heen gaat. Het wordt bepaald door welke cellen de receptor hebben.</p>`,
    meer: `<p>Je lichaam heeft twee systemen om signalen te versturen.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>zenuwstelsel</th><th>hormoonstelsel</th></tr></thead><tbody>
<tr><td>weg</td><td>langs zenuwcellen</td><td>met het bloed</td></tr>
<tr><td>snelheid</td><td>een fractie van een seconde</td><td>seconden tot uren</td></tr>
<tr><td>duur</td><td>kort</td><td>minuten tot dagen</td></tr>
<tr><td>bereik</td><td>één spier of klier</td><td>alle cellen met de receptor</td></tr></tbody></table></div>
<p>Hetzelfde hormoon kan in twee organen iets anders doen. Dat hangt af van het type receptor en van wat de cel na het binden doet.</p>`
  },
  'h-steroid': {
    snap: `<p><b>Hydrofoob</b> betekent: vetachtig, lost slecht op in water. De binnenkant van een celmembraan is ook vetachtig. Een steroïdhormoon kan er daarom dwars doorheen.</p>
<ol><li>Het hormoon gaat door het membraan.</li>
<li>In de cel bindt het aan zijn receptor.</li>
<li>Hormoon en receptor binden samen aan het DNA, bij één bepaald gen.</li>
<li>Dat gen wordt afgelezen. De cel maakt een nieuw eiwit.</li></ol>
<p>Een eiwit maken kost tijd. Een steroïdhormoon werkt daarom traag, maar het effect houdt lang aan. Voorbeelden zijn cortisol, testosteron en oestrogeen.</p>`,
    voorkennis: [{ naar: '../genen-aan-uit/index.html', tekst: 'Genen aan en uit', waarom: 'Daar zie je wat er gebeurt als een eiwit aan het DNA bindt en een gen aanzet.' }]
  },
  'h-peptide': {
    snap: `<p>Een peptidehormoon is een keten van aminozuren. Het is <b>hydrofiel</b>: het lost goed op in water, maar komt niet door het vetachtige membraan.</p>
<p>Het werkt als een deurbel. Het hormoon drukt buiten op de bel (de receptor). Binnen gaat een signaal af (de <b>second messenger</b>). Het hormoon komt zelf nooit binnen.</p>
<p>Een <b>cascade</b> is een kettingreactie. Eén enzym zet honderd andere enzymen aan. Elk daarvan zet er weer honderd aan. Eén hormoonmolecuul geeft zo duizenden reacties.</p>
<p>De cel zet eiwitten aan die er al waren. Daarom werkt een peptidehormoon snel.</p>`,
    meer: `<p>Een bekende second messenger is <b>cAMP</b>. De cel maakt het uit ATP zodra het hormoon aan de receptor bindt.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>steroïdhormoon</th><th>peptidehormoon</th></tr></thead><tbody>
<tr><td>oplosbaar in</td><td>vet</td><td>water</td></tr>
<tr><td>receptor</td><td>in de cel</td><td>in het membraan</td></tr>
<tr><td>werkt via</td><td>een gen aanzetten</td><td>second messenger en cascade</td></tr>
<tr><td>tempo</td><td>traag, lang</td><td>snel, kort</td></tr></tbody></table></div>
<p>Adrenaline is geen peptide: het is gemaakt uit één aminozuur. Het is wel hydrofiel en werkt dus op dezelfde manier, via een receptor in het membraan.</p>`
  },

  /* ---------- De regelkring ---------- */
  'r-kring': {
    snap: `<p>Een regelkring werkt als de verwarming thuis.</p>
<div class="tabelvak"><table><thead><tr><th>in huis</th><th>in je lichaam</th></tr></thead><tbody>
<tr><td>de thermometer</td><td>receptor: meet de waarde</td></tr>
<tr><td>de ingestelde temperatuur</td><td>norm: de waarde die het moet zijn</td></tr>
<tr><td>de thermostaat</td><td>regelcentrum: vergelijkt en geeft een opdracht</td></tr>
<tr><td>de ketel</td><td>effector: doet het werk</td></tr></tbody></table></div>
<p><b>Dynamisch</b> evenwicht betekent: de waarde staat niet stil. Hij schommelt steeds een beetje rond de norm. Net als thuis: de ketel slaat aan, het wordt iets te warm, hij slaat af, het koelt wat af.</p>`
  },
  'r-receptor': {
    snap: `<p>Let op: het woord receptor heeft twee betekenissen.</p>
<ul><li>Een <b>eiwit</b> waar een hormoon op past.</li>
<li>In een regelkring: de <b>cel</b> die een waarde meet.</li></ul>
<p>Hier gaat het om de tweede. De bètacel meet glucose door het te verbranden.</p>
<ol><li>Meer glucose in het bloed geeft meer glucose in de bètacel.</li>
<li>De cel verbrandt het en maakt meer ATP.</li>
<li>ATP sluit de K⁺-poorten. Er lekt minder K⁺ naar buiten.</li>
<li>De binnenkant van de cel wordt minder negatief.</li>
<li>Daardoor gaan de Ca²⁺-poorten open.</li></ol>`,
    meer: `<p>De Ca²⁺-poorten in de bètacel zijn spanningsafhankelijk, net als de Na⁺-poorten in een zenuwcel. Ze gaan open als de binnenkant van de cel minder negatief wordt. Een bètacel gebruikt dus dezelfde bouwstenen als een neuron, maar meet er een stof mee.</p>
<p>Sommige medicijnen bij diabetes type 2 sluiten de K⁺-poorten van de bètacel. De cel reageert dan alsof er veel glucose is en geeft meer insuline af.</p>`,
    voorkennis: [{ naar: '../zenuwcellen/index.html', tekst: 'Zenuwcellen en impulsen', waarom: 'Daar zie je hoe ionen en poorten de spanning over een membraan bepalen.' }]
  },
  'r-centrum': {
    snap: `<p>Bij glucose zitten de receptor en het regelcentrum in <b>dezelfde cel</b>. De bètacel meet, en 'beslist' meteen ook hoeveel insuline eruit gaat.</p>
<p>De insuline ligt al klaar in blaasjes. <b>Exocytose</b> gaat zo:</p>
<ol><li>Ca²⁺ stroomt de cel in. Dat is het startsignaal.</li>
<li>Een blaasje schuift naar het celmembraan.</li>
<li>Het membraan van het blaasje versmelt met het celmembraan.</li>
<li>De inhoud komt buiten de cel en gaat het bloed in.</li></ol>
<p>Hoe meer glucose, hoe meer Ca²⁺, hoe meer blaasjes. Een zenuwcel geeft zijn neurotransmitter op precies dezelfde manier af.</p>`
  },
  'r-effector': {
    snap: `<p>Glucose is hydrofiel en te groot om zelf door een membraan te gaan. Er is een transporteiwit nodig: een glucosepoortje.</p>
<p>Een spiercel heeft die poortjes in voorraad, in blaasjes binnen in de cel. Daar doen ze niets.</p>
<ol><li>Insuline bindt aan zijn receptor.</li>
<li>De blaasjes versmelten met het celmembraan.</li>
<li>Er zitten nu veel meer poortjes in het membraan. Glucose stroomt naar binnen.</li>
<li>De cel koppelt de glucosemoleculen aan elkaar tot glycogeen.</li></ol>
<p>Alles wat de cel opneemt, is uit het bloed verdwenen. Zo daalt de waarde.</p>`,
    meer: `<p>Waarom slaat een cel glucose op als glycogeen, en niet als losse moleculen?</p>
<p>Elk opgelost molecuul trekt water aan. Duizenden losse glucosemoleculen zouden door osmose veel water de cel in trekken. De cel zou opzwellen.</p>
<p>Eén groot glycogeenmolecuul telt voor de osmose als één deeltje, ook al zitten er duizenden glucose-eenheden in. De cel kan zo veel brandstof bewaren zonder dat zijn osmotische waarde stijgt. Planten doen hetzelfde met zetmeel.</p>`
  },
  'r-negatief': {
    snap: `<p>'Negatief' betekent hier niet 'slecht'. Het betekent: het gevolg werkt de oorzaak <b>tegen</b>.</p>
<p>Loop het rondje:</p>
<p class="uh-som">glucose stijgt → meer insuline → glucose daalt → minder insuline</p>
<p>Ergens in het rondje keert de richting om: 'stijgt' wordt 'daalt'. Daardoor komt de waarde terug bij de norm.</p>
<p>Volg in de animatie het signaal door de kring. Bij de − keert de richting om. Daarna zie je dezelfde kring zonder omkering. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="terugkoppeling"></div>
<p>Twee woorden die bij elkaar horen, maar niet hetzelfde zijn:</p>
<ul><li><b>Homeostase</b> is het resultaat: het inwendige milieu blijft ongeveer gelijk.</li>
<li><b>Negatieve terugkoppeling</b> is de manier waarop je lichaam dat voor elkaar krijgt.</li></ul>`
  },
  'r-positief': {
    snap: `<p>'Positief' betekent hier niet 'goed'. Het betekent: het gevolg <b>versterkt</b> de oorzaak.</p>
<p class="uh-som">meer druk → meer oxytocine → sterkere weeën → nog meer druk</p>
<p>Nergens keert de richting om. Het wordt dus steeds sterker, als een sneeuwbal die van een berg rolt.</p>
<p>De animatie laat eerst een kring met omkering zien. Let op het tweede deel: dezelfde kring zonder omkering. De waarde loopt dan elke ronde verder weg. De getallen zijn een voorbeeld.</p>
<div data-uh-anim="terugkoppeling"></div>
<p>Zo'n kring stopt niet vanzelf. Er moet iets gebeuren dat de kring doorbreekt. Hier is dat de geboorte: het kind drukt niet meer op de baarmoedermond.</p>`,
    meer: `<p>Positieve terugkoppeling is zeldzaam. Je vindt het bij processen die snel en helemaal moeten aflopen.</p>
<ul><li><b>Bloedstolling:</b> bloedplaatjes die aan een wond blijven plakken, geven stoffen af die nog meer bloedplaatjes aantrekken.</li>
<li><b>De actiepotentiaal:</b> Na⁺ dat naar binnen stroomt, opent nog meer Na⁺-poorten.</li>
<li><b>Borstvoeding:</b> zuigen aan de tepel geeft oxytocine, dat melk laat toeschieten.</li></ul>
<p>Voor het stabiel houden van een waarde is positieve terugkoppeling ongeschikt. Daar gebruikt je lichaam negatieve terugkoppeling.</p>`
  },
  'r-wee': {
    snap: `<p>Oxytocine is een peptidehormoon. Het blijft dus buiten de cel.</p>
<ol><li>Oxytocine bindt aan een receptor in het membraan van de spiercel.</li>
<li>In de cel ontstaat een second messenger.</li>
<li>Die laat Ca²⁺ vrijkomen uit een voorraad binnen in de cel.</li>
<li>Door Ca²⁺ kunnen twee soorten eiwitdraden aan elkaar haken en langs elkaar schuiven.</li>
<li>De cel wordt korter.</li></ol>
<p>De wand van de baarmoeder bestaat uit heel veel van deze spiercellen. Worden ze tegelijk korter, dan trekt de hele wand samen: een wee.</p>`,
    voorkennis: [{ stap: 'h-peptide', tekst: 'Stap: Buiten blijven', waarom: 'Daar staat hoe een hormoon dat buiten de cel blijft toch een signaal in de cel geeft.' }]
  },

  /* ---------- Hypothalamus en hypofyse ---------- */
  'y-as': {
    snap: `<p>Zie het als een bedrijf met drie lagen.</p>
<div class="tabelvak"><table><thead><tr><th>laag</th><th>orgaan</th><th>geeft af</th></tr></thead><tbody>
<tr><td>directie</td><td>hypothalamus</td><td>TRH</td></tr>
<tr><td>afdelingshoofd</td><td>hypofyse (voorkwab)</td><td>TSH</td></tr>
<tr><td>werkvloer</td><td>schildklier</td><td>T₃ en T₄</td></tr></tbody></table></div>
<p>De afkortingen zeggen wat het hormoon doet. T staat voor schildklier (thyroid). TRH is het <b>r</b>eleasing <b>h</b>ormoon: het laat TSH vrijkomen. TSH is het <b>s</b>timulerend <b>h</b>ormoon: het zet de schildklier aan.</p>
<p>De hypothalamus is de schakel tussen je zenuwstelsel en je hormoonstelsel.</p>`,
    meer: `<p>Waarom drie stappen en niet één?</p>
<ul><li><b>Versterking.</b> Een heel klein beetje TRH geeft meer TSH, en dat geeft nog veel meer T₄.</li>
<li><b>Informatie uit de hersenen.</b> De hypothalamus krijgt signalen over kou, stress en het dag-nachtritme. Zo kunnen de hersenen de hormoonklieren bijsturen.</li>
<li><b>Meer plekken om te regelen.</b> Het eindhormoon kan op twee niveaus remmen.</li></ul>
<p>De hypofyse stuurt op deze manier ook de bijnierschors, de geslachtsorganen en de groei aan.</p>`
  },
  'y-trh': {
    snap: `<p>Een gewone zenuwcel geeft aan zijn uiteinde een stof af aan de volgende cel. Deze zenuwcel in de hypothalamus geeft zijn stof af aan het <b>bloed</b>. Dan heet de stof een hormoon.</p>
<p>Het bloedvaatje loopt rechtstreeks naar de hypofyse, zonder eerst langs het hart te gaan. Dat heeft een voordeel. Het TRH wordt niet verdund in al het bloed van je lichaam. Een heel klein beetje is daarom genoeg om de hypofyse te bereiken.</p>`
  },
  'y-tsh': {
    snap: `<p>Dit is wat je bij peptidehormonen hebt geleerd, nu toegepast.</p>
<ol><li>TRH is een peptidehormoon. Het bindt aan een receptor in het membraan van de hypofysecel.</li>
<li>In de cel ontstaat een second messenger.</li>
<li>Blaasjes met TSH versmelten met het membraan: exocytose.</li>
<li>TSH gaat het bloed in, op weg naar de schildklier.</li></ol>
<p>Alleen de cellen in de hypofyse die TSH maken, hebben de receptor voor TRH. Andere hypofysecellen reageren niet.</p>`,
    voorkennis: [{ stap: 'h-peptide', tekst: 'Stap: Buiten blijven', waarom: 'Daar staat hoe een peptidehormoon via een receptor in het membraan werkt.' }]
  },
  'y-follikel': {
    snap: `<p>Het cijfer in T₃ en T₄ is het aantal jodiumatomen in het molecuul: drie of vier.</p>
<p>De schildklier is het enige orgaan dat veel jodium opneemt. Je krijgt jodium binnen met voedsel, zoals brood, vis en zuivel.</p>
<p>Een follikel is een bolletje: één laag cellen om een holte. De cellen maken een groot eiwit en geven dat af aan de holte. Daar wordt het jodium eraan vastgemaakt. Zo ligt er een voorraad voor weken klaar. Is er hormoon nodig, dan nemen de cellen een stukje terug op en knippen er T₃ en T₄ af.</p>`,
    meer: `<p>De schildklier geeft vooral T₄ af. Dat werkt zelf maar zwak. In de doelwitcel haalt een enzym er één jodiumatoom af. Dan ontstaat T₃, de vorm die echt actief is.</p>
<p>Zonder jodium kan de schildklier geen hormoon maken. In gebieden met weinig jodium in de bodem kwam daardoor vroeger veel schildkliervergroting voor. In Nederland zit er daarom jodium in het zout waarmee bakkers brood maken.</p>`
  },
  'y-cel': {
    snap: `<p>T₃ en T₄ werken zoals een steroïdhormoon: de receptor zit in de cel en er gaan genen aan.</p>
<p>Welke eiwitten maakt de cel dan? Onder andere de eiwitten voor nieuwe mitochondriën. Meer mitochondriën betekent meer dissimilatie. Daarbij komt altijd warmte vrij.</p>
<p>Schildklierhormoon bepaalt zo hoe hard al je cellen 'stationair draaien', ook als je niets doet. Dat heet de stofwisseling in rust.</p>`,
    voorkennis: [{ stap: 'h-steroid', tekst: 'Stap: Door het membraan', waarom: 'Daar staat hoe een hormoon met een receptor in de cel een gen aanzet.' }]
  },
  'y-schildklier': {
    snap: `<p>Volg het rondje bij te veel hormoon.</p>
<p class="uh-som">veel T₄ → remt hypothalamus en hypofyse → minder TRH en TSH → schildklier maakt minder → T₄ daalt</p>
<p>Het eindhormoon remt dus de twee schakels boven zich. Dat is negatieve terugkoppeling.</p>
<p>En in de kou? Zenuwen uit je huid melden de kou aan de hersenen. De hypothalamus geeft meer TRH af. Via TSH maakt de schildklier meer T₄. Je cellen verbranden meer en maken meer warmte. De norm schuift dus even op.</p>`
  },
  'y-storing': {
    snap: `<p>Bij een storing stel je voor elke schakel twee vragen.</p>
<ol><li>Krijgt hij een opdracht van boven?</li>
<li>Wordt hij geremd door het eindhormoon?</li></ol>
<p>Het voorbeeld uit de stap: de schildklier zelf werkt slecht.</p>
<ul><li>T₃ en T₄ zijn laag.</li>
<li>De hypofyse krijgt wel TRH, maar wordt bijna niet geremd. Hij maakt dus veel TSH.</li>
<li>Al dat TSH zet de schildklier aan tot groeien. De klier wordt groter, maar maakt nog steeds te weinig hormoon.</li></ul>
<p>Een hoog TSH samen met een laag T₄ wijst dus naar de schildklier zelf. Gebruik dezelfde twee vragen als de storing op een andere plek zit.</p>`,
    voorkennis: [{ stap: 'y-schildklier', tekst: 'Stap: De schildklier', waarom: 'Daar staat hoe het eindhormoon de hypothalamus en de hypofyse remt.' }]
  },
  'y-stress': {
    snap: `<p>De bijnier is eigenlijk twee klieren in één: het <b>merg</b> binnenin en de <b>schors</b> eromheen. Elk heeft zijn eigen route.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>snelle route</th><th>langzame route</th></tr></thead><tbody>
<tr><td>signaal</td><td>een zenuw</td><td>hormonen: CRH, dan ACTH</td></tr>
<tr><td>klier</td><td>bijniermerg</td><td>bijnierschors</td></tr>
<tr><td>hormoon</td><td>adrenaline</td><td>cortisol</td></tr>
<tr><td>begint na</td><td>seconden</td><td>minuten</td></tr></tbody></table></div>
<p>De langzame route heeft dezelfde opbouw als die van de schildklier: hypothalamus, hypofyse, klier. In het volgende onderwerp bekijk je beide routes van dichtbij.</p>`
  },
  'y-schors': {
    snap: `<p>Cortisol is een steroïdhormoon. Dat verklaart drie dingen.</p>
<ul><li>Het wordt gemaakt uit <b>cholesterol</b>, een vetachtige stof.</li>
<li>Het kan niet in blaasjes worden bewaard: het zou er zo doorheen lekken. De cel maakt het pas als het nodig is.</li>
<li>Het verlaat de cel zonder exocytose. Het gaat gewoon door het membraan.</li></ul>
<p>Vergelijk dat met insuline of adrenaline. Die liggen klaar in blaasjes en komen er in één keer uit. Cortisol moet eerst gemaakt worden. Ook daardoor komt het later op gang.</p>`
  },
  'y-achterkwab': {
    snap: `<p>De hypofyse heeft twee delen die heel verschillend werken.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>voorkwab</th><th>achterkwab</th></tr></thead><tbody>
<tr><td>wat is het</td><td>een echte hormoonklier</td><td>uiteinden van zenuwcellen uit de hypothalamus</td></tr>
<tr><td>maakt zelf hormonen</td><td>ja</td><td>nee, alleen opslag en afgifte</td></tr>
<tr><td>aangestuurd via</td><td>releasing hormonen in een bloedvaatje</td><td>impulsen langs de zenuwcellen</td></tr>
<tr><td>hormonen</td><td>TSH, ACTH, groeihormoon</td><td>ADH, oxytocine</td></tr></tbody></table></div>
<p>ADH en oxytocine worden dus in de hypothalamus gemaakt. Ze schuiven door het axon naar de achterkwab en wachten daar in blaasjes.</p>`,
    meer: `<p>Groeihormoon werkt grotendeels via een omweg. De lever maakt onder invloed van groeihormoon een tweede signaalstof. Die zet cellen in botten en spieren aan tot delen en groeien.</p>
<p>Bij kinderen groeien de botten in de lengte vanuit de groeischijven. Na de puberteit verbenen die schijven. Groeihormoon geeft dan geen lengtegroei meer, maar blijft belangrijk voor herstel van weefsels.</p>
<p>Het meeste groeihormoon komt vrij tijdens de diepe slaap.</p>`
  },

  /* ---------- Korte en lange stress ---------- */
  's-zenuw': {
    snap: `<p>Een paar woorden uitgelegd.</p>
<ul><li>Het <b>autonome zenuwstelsel</b> regelt organen zonder dat je erover nadenkt.</li>
<li>Het <b>orthosympatische</b> deel maakt je lichaam klaar voor actie. Het parasympatische deel doet het omgekeerde: rust en herstel.</li>
<li>Een <b>ganglion</b> is een zenuwknoop buiten het ruggenmerg. Daar schakelt het ene neuron over op het volgende.</li>
<li><b>Noradrenaline</b> is hier de neurotransmitter: de stof die het laatste neuron bij het orgaan afgeeft.</li></ul>
<p>De sinusknoop is de plek in het hart die het ritme aangeeft. Noradrenaline laat hem sneller vuren. Je hartslag stijgt binnen een seconde.</p>`,
    voorkennis: [{ naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar staat hoe het autonome zenuwstelsel is opgebouwd.' }]
  },
  's-merg': {
    snap: `<p>De cellen van het bijniermerg zijn omgebouwde zenuwcellen. Ze krijgen een impuls, net als een neuron. Maar ze geven hun stof niet af aan een volgende cel. Ze geven hem af aan het bloed.</p>
<p>Wat voegt dat toe aan de zenuw?</p>
<ul><li>Een zenuw bereikt alleen het orgaan waar hij naartoe loopt. Adrenaline komt met het bloed overal, ook bij cellen zonder zenuw.</li>
<li>Het effect van een zenuw is in een oogwenk voorbij. Adrenaline blijft een paar minuten in het bloed.</li></ul>
<p>Adrenaline en noradrenaline lijken sterk op elkaar en binden aan dezelfde soort receptoren.</p>`
  },
  's-organen': {
    snap: `<p>Stel bij elk orgaan één vraag: helpt dit om <b>nu</b> te vechten of te vluchten?</p>
<div class="tabelvak"><table><thead><tr><th>orgaan</th><th>wat gebeurt er</th><th>waarom</th></tr></thead><tbody>
<tr><td>hart</td><td>klopt sneller en krachtiger</td><td>meer bloed naar de spieren</td></tr>
<tr><td>luchtwegen</td><td>worden wijder</td><td>meer O₂ per ademteug</td></tr>
<tr><td>lever</td><td>breekt glycogeen af</td><td>brandstof in het bloed</td></tr>
<tr><td>darm</td><td>werkt minder</td><td>verteren kan wachten</td></tr></tbody></table></div>
<p>Alles wat nu helpt, gaat harder. Alles wat kan wachten, gaat zachter.</p>`,
    meer: `<p>Hoe kan één hormoon het hart aanzetten en de darm afremmen? Het hangt af van de receptor. Er bestaan verschillende typen receptoren voor adrenaline. Elk type zet in de cel een andere second messenger in gang.</p>
<p>Artsen maken daar gebruik van. Een <b>bètablokker</b> bezet één type receptor, dat vooral op het hart zit. Adrenaline kan daar dan niet binden. De hartslag blijft rustiger, terwijl andere effecten van adrenaline gewoon doorgaan.</p>`
  },
  's-tempo': {
    snap: `<p>Waarom is adrenaline er zo snel, en cortisol niet?</p>
<div class="tabelvak"><table><thead><tr><th></th><th>adrenaline</th><th>cortisol</th></tr></thead><tbody>
<tr><td>startsein</td><td>één zenuwimpuls</td><td>twee hormonen na elkaar via het bloed</td></tr>
<tr><td>voorraad</td><td>ligt klaar in blaasjes</td><td>moet nog gemaakt worden</td></tr>
<tr><td>werkt via</td><td>second messenger</td><td>genen aanzetten</td></tr>
<tr><td>weg uit het bloed</td><td>binnen minuten</td><td>na uren</td></tr></tbody></table></div>
<p>Adrenaline is voor de eerste minuten. Cortisol neemt het over als de stress blijft duren.</p>`,
    voorkennis: [{ stap: 'y-schors', tekst: 'Stap: In de bijnierschors', waarom: 'Daar staat waarom cortisol niet klaar kan liggen in blaasjes.' }]
  },
  's-gluconeo': {
    snap: `<p>Ontleed het woord: <b>gluco</b> (glucose) – <b>neo</b> (nieuw) – <b>genese</b> (maken). Nieuwe glucose maken, uit iets dat geen koolhydraat is.</p>
<p>Dat is iets anders dan glycogeen afbreken. Daarbij komt glucose vrij die al was opgeslagen.</p>
<ol><li>De voorraad glycogeen in de lever is na ongeveer een dag op.</li>
<li>Je hersenen hebben toch steeds glucose nodig.</li>
<li>Cortisol laat spiercellen eiwit afbreken tot aminozuren.</li>
<li>De aminozuren gaan met het bloed naar de lever.</li>
<li>De lever maakt er glucose van. De stikstof die overblijft, wordt ureum.</li></ol>
<p>De prijs: bij lange stress neemt de spiermassa af.</p>`,
    meer: `<p>Cortisol remt ook de afweer. Voor korte tijd is dat nuttig: een ontsteking kost energie en kan wachten. Bij lange stress word je er vatbaarder door voor infecties.</p>
<p>Artsen gebruiken dit effect met opzet. Medicijnen die op cortisol lijken, remmen ontstekingen bij astma, eczeem en reuma. Dezelfde medicijnen hebben bij lang gebruik ook de andere effecten van cortisol: een hogere bloedglucose en afbraak van spieren en bot.</p>`
  },
  's-rem': {
    snap: `<p>Dit is hetzelfde patroon als bij de schildklier. Het eindhormoon remt de twee schakels erboven.</p>
<p class="uh-som">veel cortisol → minder CRH en ACTH → bijnierschors maakt minder → cortisol daalt</p>
<p>Waarom blijft cortisol dan hoog bij lange stress? De hersenen blijven de hypothalamus aanzetten. Dat signaal is sterker dan de rem. De rem werkt nog wel, maar wint niet.</p>`,
    meer: `<p>De rem verklaart een regel bij medicijnen. Slikt iemand lang een medicijn dat op cortisol lijkt, dan remt dat de hypothalamus en de hypofyse. Er is bijna geen ACTH meer. De bijnierschors krijgt geen opdrachten en wordt kleiner.</p>
<p>Stopt de patiënt in één keer, dan kan de bijnierschors niet meteen weer genoeg cortisol maken. Zulke medicijnen worden daarom in stappen afgebouwd.</p>`,
    voorkennis: [{ stap: 'y-schildklier', tekst: 'Stap: De schildklier', waarom: 'Daar zie je dezelfde remming door een eindhormoon, bij T₃ en T₄.' }]
  },

  /* ---------- Glucose en diabetes ---------- */
  'g-insuline': {
    snap: `<p>Volg wat er gebeurt na een boterham.</p>
<ol><li>Zetmeel wordt in de darm afgebroken tot glucose. De glucose gaat het bloed in.</li>
<li>De bètacellen meten de stijging en geven insuline af.</li>
<li>Insuline heeft drie doelwitten: spiercellen (opnemen en opslaan als glycogeen), vetcellen (opnemen en omzetten in vet) en de lever (opslaan als glycogeen).</li>
<li>De glucose in het bloed daalt weer naar de norm.</li></ol>
<p>De alvleesklier heeft twee taken. Het grootste deel maakt verteringssap voor de darm. De eilandjes van Langerhans maken hormonen voor het bloed.</p>
<p>Insuline is het enige hormoon dat de bloedglucose <b>verlaagt</b>.</p>`
  },
  'g-eilandje': {
    meer: `<p>Hoe kleur je alleen insuline? Onderzoekers gebruiken een <b>antistof</b> die precies op insuline past. Aan die antistof zit een kleurstof vast.</p>
<p>Ze leggen een dun plakje weefsel in een oplossing met de antistof. Die bindt alleen waar insuline zit. De rest spoelen ze weg. Wat kleurt, zijn dus de cellen met insuline: de bètacellen.</p>
<p>Met een antistof tegen een ander eiwit kleur je andere cellen. Zo is de foto van glucagon verderop gemaakt.</p>`
  },
  'g-werking': {
    snap: `<p>Er doen twee <b>verschillende</b> eiwitten mee. Haal ze niet door elkaar.</p>
<ul><li>De <b>insulinereceptor</b> is de schakelaar. Insuline bindt eraan, maar gaat de cel niet in.</li>
<li>Het <b>glucosepoortje</b> is de deur. Daar gaat glucose doorheen.</li></ul>
<p>Insuline zet de schakelaar om. Daardoor komen er meer deuren in het membraan. Glucose gaat dus niet door de receptor, en insuline opent zelf geen poortje.</p>
<p>Zonder insuline liggen de meeste poortjes in blaasjes binnen in de cel. Er komt dan weinig glucose de spiercel in, hoeveel er ook in het bloed zit.</p>`,
    voorkennis: [{ stap: 'r-effector', tekst: 'Stap: In de effector', waarom: 'Daar staat stap voor stap hoe de blaasjes met poortjes in het membraan komen.' }]
  },
  'g-glucagon': {
    snap: `<p>Glucagon is de tegenhanger van insuline.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>insuline</th><th>glucagon</th></tr></thead><tbody>
<tr><td>komt vrij bij</td><td>te veel glucose</td><td>te weinig glucose</td></tr>
<tr><td>gemaakt door</td><td>bètacellen</td><td>alfacellen</td></tr>
<tr><td>in de lever</td><td>glucose → glycogeen</td><td>glycogeen → glucose</td></tr>
<tr><td>bloedglucose</td><td>daalt</td><td>stijgt</td></tr></tbody></table></div>
<p>Let op de drie woorden die op elkaar lijken: <b>glucose</b> is de suiker, <b>glycogeen</b> is de opslag, <b>glucagon</b> is het hormoon.</p>`,
    meer: `<p>Ook spieren hebben glycogeen, zelfs meer dan de lever. Toch helpen ze niet bij een lage bloedglucose.</p>
<p>Een spiercel mist het enzym dat nodig is om glucose weer aan het bloed af te geven. Hij gebruikt zijn glycogeen alleen zelf. Een spiercel heeft ook geen receptor voor glucagon.</p>
<p>Alleen de lever kan dus de glucose in het bloed aanvullen. Daarom is de lever het doelwit van glucagon.</p>`
  },
  'g-glucagon-foto': { geen: 'Kijkopdracht bij een foto. Het verschil tussen de twee hormonen staat in de stap ervoor.' },
  'g-lever': {
    snap: `<p>Glucagon is een peptidehormoon. Het blijft buiten de levercel.</p>
<ol><li>Glucagon bindt aan een receptor in het membraan.</li>
<li>In de cel ontstaat een second messenger.</li>
<li>Die zet een enzym aan, dat het volgende enzym aanzet: een cascade.</li>
<li>Het laatste enzym knipt glucose los van het uiteinde van een glycogeenmolecuul.</li>
<li>De glucose verlaat de cel door een glucosepoortje en gaat het bloed in.</li></ol>
<p>Door de cascade is een klein beetje glucagon genoeg om heel veel glucose vrij te maken.</p>`,
    voorkennis: [{ stap: 'h-peptide', tekst: 'Stap: Buiten blijven', waarom: 'Daar staat wat een second messenger en een cascade zijn.' }]
  },
  'g-type1': {
    snap: `<p>Vergelijk de twee lijnen. Bij type 1 stijgt de glucose hoger en komt hij niet uit zichzelf terug.</p>
<ol><li>Er zijn geen bètacellen meer, dus er is geen insuline.</li>
<li>Spier- en vetcellen zetten geen extra glucosepoortjes in hun membraan.</li>
<li>De glucose blijft in het bloed.</li></ol>
<p>Het gekke is: de cellen hebben een tekort aan glucose, terwijl het bloed er vol mee zit.</p>
<p>Boven een bepaalde waarde kunnen de nieren niet meer alle glucose terughalen. Er komt glucose in de urine. Die houdt water vast. Daarom moet iemand met onbehandelde diabetes veel plassen en heeft hij veel dorst.</p>`,
    meer: `<p>Krijgen cellen geen glucose binnen, dan gaan ze vet verbranden. Daarbij ontstaan zure stoffen. Zonder behandeling kan het bloed daardoor gevaarlijk verzuren.</p>
<p>Insuline moet worden ingespoten of met een pompje onder de huid gebracht. Slikken werkt niet: insuline is een eiwit en wordt in maag en darm verteerd.</p>
<p>Type 1 is een auto-immuunziekte. Het begint vaak op jonge leeftijd en komt niet door leefstijl.</p>`,
    voorkennis: [{ naar: '../nieren/index.html', tekst: 'Nieren', waarom: 'Daar zie je waarom er een maximum is aan wat de nier aan glucose kan terughalen.' },
      { naar: '../afweer/index.html', tekst: 'Afweer', waarom: 'Daar staat hoe de afweer eigen cellen kan aanvallen.' }]
  },
  'g-type2': {
    snap: `<p>Zet de twee typen naast elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>type 1</th><th>type 2</th></tr></thead><tbody>
<tr><td>insuline</td><td>ontbreekt</td><td>is er, maar werkt minder goed</td></tr>
<tr><td>wat is er mis</td><td>bètacellen vernietigd</td><td>cellen reageren te zwak</td></tr>
<tr><td>behandeling</td><td>altijd insuline</td><td>leefstijl, medicijnen, soms insuline</td></tr></tbody></table></div>
<p>Bij type 2 is de sleutel er wel, maar het slot gaat stroef. De alvleesklier maakt eerst extra insuline om dat goed te maken. Na jaren raken de bètacellen uitgeput.</p>
<p>Bewegen helpt op twee manieren. Werkende spieren nemen ook zonder insuline glucose op. En de cellen worden weer gevoeliger voor insuline.</p>`
  },

  /* ---------- Zwangerschap en de glucosetest ---------- */
  'w-plaats': { geen: 'Benoemt alleen de plaats. De werking volgt in de volgende stap.' },
  'w-placenta': {
    snap: `<p>Insulineresistentie klinkt als een ziekte. Hier is het eerst iets nuttigs.</p>
<ol><li>De cellen van de moeder nemen minder glucose op.</li>
<li>Er blijft dus meer glucose in haar bloed.</li>
<li>Het kind krijgt zijn glucose uit dat bloed.</li></ol>
<p>De placenta zorgt er zo voor dat er steeds genoeg over is voor het kind. Er is wel <b>insuline</b>, en de receptoren zijn er ook nog. Maar het signaal in de cel is zwakker.</p>`,
    meer: `<p>De placenta maakt onder meer <b>humaan placentalactogeen</b> (hPL), een variant van groeihormoon, progesteron en oestrogenen. Ze worden vooral in de tweede helft van de zwangerschap in grote hoeveelheden gemaakt. Daarom wordt de test meestal tussen week 24 en 28 gedaan.</p>
<p>De placenta is dus behalve een uitwisselingsorgaan ook een <b>hormoonklier</b>. Hij verdwijnt weer na de geboorte.</p>`,
    voorkennis: [{ stap: 'g-werking', tekst: 'Stap: Hoe insuline werkt', waarom: 'Daar zie je hoe insuline glucosepoortjes naar het membraan brengt.' }]
  },
  'w-extra': {
    snap: `<p>Vergelijk het met praten in een zaal vol rumoer. Je moet harder praten om nog verstaan te worden.</p>
<div data-uh-anim="harder-praten"></div>
<p>De spreker is de alvleesklier. Zijn stem is de insuline. Het rumoer zijn de placentahormonen. Luisteren de cellen slechter, dan is er <b>meer insuline</b> nodig voor hetzelfde effect.</p>`,
    meer: `<p>Hoe weten de bètacellen dat er meer insuline nodig is? Ze meten de glucose. Blijft die iets hoger, dan geven ze meer insuline af. Het is dezelfde regelkring als altijd.</p>
<p>Tijdens een zwangerschap komen er ook bètacellen bij en worden ze groter. Hormonen uit de placenta helpen daarbij. De placenta maakt het probleem dus groter, maar helpt ook bij de oplossing.</p>`
  },
  'w-tekort': {
    snap: `<p>Kijk in de grafiek naar de blauwe lijn. Er <b>is</b> insuline, zelfs meer dan vóór de zwangerschap. Toch is de glucose te hoog.</p>
<p>Dat kan, omdat het om de verhouding gaat: de cellen vragen veel meer insuline dan de alvleesklier kan leveren.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>cellen reageren</th><th>insuline</th><th>glucose</th></tr></thead><tbody>
<tr><td>niet zwanger</td><td>goed</td><td>gewoon</td><td>normaal</td></tr>
<tr><td>zwanger</td><td>minder goed</td><td>veel meer</td><td>bijna normaal</td></tr>
<tr><td>zwangerschapsdiabetes</td><td>minder goed</td><td>te weinig meer</td><td>te hoog</td></tr></tbody></table></div>`,
    meer: `<p>Zwangerschapsdiabetes lijkt op <b>type 2</b>: de cellen reageren slechter en de alvleesklier kan het niet bijhouden. Bij <b>type 1</b> is dat anders. Daar zijn de bètacellen vernietigd.</p>
<p>De zwangerschap werkt een beetje als een inspanningstest. Bètacellen die onder gewone omstandigheden net genoeg leveren, komen nu tekort. Dat verklaart ook waarom de kans op type 2 later groter is.</p>`
  },
  'w-test': {
    snap: `<p>Waarom twee keer prikken? De twee metingen beantwoorden elk een andere vraag.</p>
<ul><li><b>Nuchter:</b> houdt het lichaam de glucose laag als er niets binnenkomt?</li>
<li><b>Na 2 uur:</b> kan het lichaam een grote hoeveelheid glucose snel opruimen?</li></ul>
<p>Heb je net gegeten, dan weet je niet waar de glucose vandaan komt. Daarom moet de eerste meting nuchter zijn, en krijgt iedereen precies evenveel glucose.</p>`,
    meer: `<p><b>Tolerantie</b> betekent hier: hoe goed kun je een lading glucose verdragen? Biologen gebruiken zo'n belastingtest vaker. Bij de dorstproef mag iemand niet drinken en kijkt men of de nieren water vasthouden.</p>
<p>In rust kan een regelkring nog goed lijken. Pas onder belasting zie je dat hij tekortschiet.</p>`
  },
  'w-aflezen': {
    snap: `<p>Vergelijk elke waarde met zijn <b>eigen</b> grens.</p>
<div class="tabelvak"><table><thead><tr><th>voorbeeld</th><th>nuchter (grens 7,0)</th><th>na 2 uur (grens 7,8)</th><th>te hoog?</th></tr></thead><tbody>
<tr><td>A</td><td>4,6</td><td>6,1</td><td>nee</td></tr>
<tr><td>B</td><td>4,9</td><td>9,6</td><td>ja, de tweede</td></tr>
<tr><td>C</td><td>7,4</td><td>11,2</td><td>ja, allebei</td></tr></tbody></table></div>
<p>Let op B. De nuchtere waarde is normaal. Toch past de uitslag bij zwangerschapsdiabetes.</p>`,
    meer: `<p>Een grens is een <b>afspraak</b>. De kans op problemen neemt geleidelijk toe met de glucose. Er is geen waarde waarbij het ineens misgaat.</p>
<p>Daarom verschillen de grenzen. De Wereldgezondheidsorganisatie koos in 2013 een veel lagere nuchtere grens: 5,1 mmol/L. Na 2 uur is de grens daar 8,5 mmol/L. Een lagere grens vindt meer mensen, maar ook mensen die misschien geen behandeling nodig hebben. Ook in Nederland rekenen niet alle ziekenhuizen hetzelfde.</p>`
  },
  'w-kind': {
    snap: `<p>De placenta laat niet alles door.</p>
<ul><li><b>Glucose</b> is klein en heeft eigen poortjes in de placenta. Het gaat mee met het concentratieverval.</li>
<li><b>Insuline</b> is een eiwit en komt er niet door.</li></ul>
<p>Het kind krijgt dus wel de glucose van de moeder, maar niet haar insuline. Het moet zelf insuline maken. Insuline zorgt voor opslag. Meer glucose en meer insuline geven samen meer vet.</p>`,
    meer: `<p>Na de geboorte stopt de aanvoer van glucose in één keer. De alvleesklier van het kind maakt dan nog even veel insuline. Zijn bloedglucose kan daardoor te laag worden: een <b>hypo</b>. In het ziekenhuis wordt daar daarom op gelet.</p>
<p>Je ziet hier een regelkring met vertraging. De afgifte van insuline past zich niet meteen aan de nieuwe situatie aan.</p>`
  },
  'w-daarna': {
    snap: `<p>Volg de oorzaak terug. De cellen reageerden slecht <b>door</b> de placentahormonen. Die hormonen kwamen uit de placenta. Na de geboorte is de placenta weg. De hormonen worden afgebroken en het probleem verdwijnt meestal.</p>
<p>Dat is het verschil met diabetes type 1. Daar komen de bètacellen niet terug.</p>`
  },

  /* ---------- Calcium, zuurstof en honger ---------- */
  'c-omhoog': {
    snap: `<p>PTH haalt calcium uit drie bronnen tegelijk.</p>
<div class="tabelvak"><table><thead><tr><th>orgaan</th><th>wat gebeurt er</th></tr></thead><tbody>
<tr><td>bot</td><td>geeft Ca²⁺ af uit de voorraad</td></tr>
<tr><td>nieren</td><td>halen meer Ca²⁺ terug uit de voorurine</td></tr>
<tr><td>darm</td><td>neemt meer Ca²⁺ op uit voedsel</td></tr></tbody></table></div>
<p>Alle drie verhogen het Ca²⁺ in het bloed.</p>
<p>Waarom is dat zo belangrijk? Ca²⁺ is nodig bij het samentrekken van spieren, bij de overdracht van impulsen en bij de bloedstolling. De waarde in het bloed mag daarom maar weinig schommelen.</p>
<p>De <b>bijschildklieren</b> zijn vier kleine kliertjes achter de schildklier. Het zijn andere organen dan de schildklier zelf.</p>`,
    meer: `<p>Vitamine D is eigenlijk een hormoon. Je huid maakt een voorloper onder invloed van zonlicht. De lever en daarna de nieren zetten die om in de actieve vorm. PTH zet de nieren aan om dat te doen.</p>
<p>Actief vitamine D zet in darmcellen genen aan voor eiwitten die Ca²⁺ opnemen.</p>
<p>Wie te weinig zonlicht krijgt en weinig vitamine D eet, neemt te weinig calcium op. Bij kinderen blijven de botten dan zacht en kunnen ze krom groeien.</p>`
  },
  'c-bot': {
    snap: `<p>Twee cellen met namen die op elkaar lijken.</p>
<ul><li>Een osteo<b>b</b>last <b>b</b>ouwt bot.</li>
<li>Een osteo<b>c</b>last breekt bot af. Denk aan de c van <i>crash</i>.</li></ul>
<p>PTH werkt via een omweg. De receptor voor PTH zit op de osteoblast, niet op de osteoclast.</p>
<ol><li>PTH bindt aan de osteoblast.</li>
<li>De osteoblast geeft een signaalstof af.</li>
<li>Daardoor worden osteoclasten actief.</li>
<li>Een osteoclast maakt zuur. Dat lost het harde mineraal van het bot op.</li>
<li>Het Ca²⁺ dat vrijkomt, gaat naar het bloed.</li></ol>`
  },
  'c-omlaag': {
    snap: `<p><b>Antagonisten</b> zijn twee hormonen die dezelfde waarde regelen, maar in tegengestelde richting. Zoals het gaspedaal en de rem van een auto.</p>
<div class="tabelvak"><table><thead><tr><th>waarde</th><th>omhoog</th><th>omlaag</th></tr></thead><tbody>
<tr><td>Ca²⁺ in het bloed</td><td>PTH</td><td>calcitonine</td></tr>
<tr><td>glucose in het bloed</td><td>glucagon</td><td>insuline</td></tr></tbody></table></div>
<p>Het voordeel van twee hormonen: je lichaam kan snel bijsturen in beide richtingen. Met maar één hormoon zou het bij een te hoge waarde alleen kunnen wachten tot dat hormoon is afgebroken.</p>`
  },
  'c-levend': {
    snap: `<p>Bot lijkt dood en hard, maar het wordt je hele leven afgebroken en opnieuw opgebouwd. Zie het als een weegschaal.</p>
<ul><li>Aan de ene kant: opbouw door osteoblasten.</li>
<li>Aan de andere kant: afbraak door osteoclasten.</li></ul>
<p>Is het in balans, dan blijft de botmassa gelijk.</p>
<p>Oestrogeen remt de afbraak. Na de overgang maakt het lichaam veel minder oestrogeen. De rem valt weg en de afbraak wint. Elk jaar gaat er dan een beetje botmassa verloren.</p>
<p>Bewegen waarbij je botten worden belast, zoals lopen en springen, zet osteoblasten aan. Dat duwt de weegschaal de andere kant op.</p>`
  },
  'c-osteoporose-foto': { geen: 'Kijkopdracht bij een foto. Hoe botmassa verloren gaat, staat in de stap ervoor.' },
  'c-osteoclast-foto': { geen: 'Kijkopdracht bij een foto. Wat een osteoclast doet, staat bij de stap In het bot.' },
  'c-epo': {
    snap: `<p>Vul de regelkring in.</p>
<div class="tabelvak"><table><thead><tr><th>onderdeel</th><th>hier</th></tr></thead><tbody>
<tr><td>wat wordt gemeten</td><td>O₂ in het weefsel van de nier</td></tr>
<tr><td>receptor</td><td>cellen in de nier</td></tr>
<tr><td>hormoon</td><td>epo</td></tr>
<tr><td>effector</td><td>rood beenmerg</td></tr></tbody></table></div>
<p>Meer rode bloedcellen vervoeren meer O₂. De nier krijgt weer genoeg en maakt minder epo: negatieve terugkoppeling.</p>
<p>Deze kring is traag. Een rode bloedcel maken duurt ongeveer een week. Daarom gaan sporters weken naar de bergen: in de ijle lucht stijgt het epo, en pas na een tijd het aantal rode bloedcellen.</p>`,
    meer: `<p>Epo kan in een fabriek worden gemaakt. Mensen met zieke nieren maken zelf te weinig en krijgen daardoor bloedarmoede. Zij krijgen epo als medicijn.</p>
<p>Sommige sporters gebruikten epo als doping. Meer rode bloedcellen geven meer O₂ aan de spieren. Er is ook een gevaar: het bloed wordt stroperiger. Het hart moet harder pompen en de kans op een stolsel neemt toe.</p>`
  },
  'c-beenmerg': {
    snap: `<p>Waarom stoot de cel zijn kern uit? Er komt ruimte vrij voor nog meer hemoglobine. En de cel wordt plat en soepel, zodat hij door de nauwste haarvaten past.</p>
<p>Dat heeft een prijs. Zonder kern heeft de cel geen DNA meer.</p>
<ul><li>Hij kan geen nieuwe eiwitten maken en zichzelf dus niet herstellen.</li>
<li>Hij kan niet delen.</li></ul>
<p>Een rode bloedcel leeft daardoor ongeveer 120 dagen. Het beenmerg moet er steeds nieuwe bij maken: een paar miljoen per seconde. Epo bepaalt hoe hard het beenmerg werkt.</p>`
  },
  'c-trek': {
    snap: `<p>Er zijn twee soorten signalen.</p>
<ul><li><b>Voor nu:</b> ghreline. De lege maag maakt het. Je krijgt trek. Na het eten daalt het.</li>
<li><b>Voor de lange termijn:</b> leptine. Vetcellen maken het. Hoe meer vet, hoe meer leptine.</li></ul>
<p>Het rondje met leptine:</p>
<p class="uh-som">meer vet → meer leptine → eetcentrum geremd → minder eten → minder vet</p>
<p>Het gevolg werkt de oorzaak tegen. Dit is dus dezelfde negatieve terugkoppeling als bij glucose, alleen veel trager.</p>`,
    meer: `<p>Je zou verwachten dat iemand met veel vetweefsel weinig trek heeft: er is immers veel leptine. Vaak is dat niet zo. De hersenen reageren bij langdurig hoge waarden minder sterk op leptine.</p>
<p>Dat lijkt op wat er bij diabetes type 2 met insuline gebeurt. Het hormoon is er wel, maar het doelwit reageert te zwak. Een regelkring kan dus ook haperen bij de ontvanger, niet alleen bij de klier.</p>`,
    voorkennis: [{ stap: 'r-negatief', tekst: 'Stap: Negatieve terugkoppeling', waarom: 'Daar staat hoe je in een rondje ziet dat het gevolg de oorzaak afremt.' }]
  },

  'm-start': {
    snap: `<p>Denk aan een kachel met drie bazen boven elkaar. De hypothalamus geeft een seintje aan de hypofyse. De hypofyse geeft een seintje aan de eierstok.</p>
<ol><li>Releasing hormoon: van de hypothalamus naar de hypofyse.</li>
<li>FSH: van de hypofyse naar de eierstok.</li>
<li>Oestradiol: van de follikel naar het hele lichaam, ook terug naar de hypofyse.</li></ol>
<p>Een <b>follikel</b> is een blaasje van cellen met daarin één eicel.</p>`,
    meer: `<p>FSH en LH bestaan ook bij jongens en mannen. In de teelballen stimuleert LH de aanmaak van testosteron. FSH helpt bij het maken van zaadcellen.</p>
<p>De namen komen dus van de eierstok, maar de hormonen zijn niet alleen vrouwelijk. FSH betekent follikelstimulerend hormoon. LH betekent luteïniserend hormoon, naar het gele lichaam (<i>corpus luteum</i>).</p>`
  },
  'm-rem': {
    snap: `<p>Lees de pijl van rechts naar links: de eierstok praat terug tegen de hypofyse.</p>
<ol><li>De follikel groeit en maakt meer oestradiol.</li>
<li>Oestradiol remt de hypofyse.</li>
<li>Er komt minder FSH.</li></ol>
<p>Kleine follikels hebben veel FSH nodig. Zij stoppen met groeien. De grootste follikel kan met weinig FSH toe en gaat door.</p>`,
    meer: `<p>De follikel maakt naast oestradiol ook <b>inhibine</b>. Dat remt alleen FSH. In de grafiek is inhibine niet getekend.</p>
<p>Bij een vruchtbaarheidsbehandeling krijgt iemand extra FSH. De natuurlijke daling valt dan weg. Daardoor kunnen meer follikels tegelijk rijpen.</p>`
  },
  'm-plus': {
    snap: `<p>Vergelijk het met geluid. Fluistert een microfoon in een speaker, dan gebeurt er weinig. Staat hij te hard, dan gaat het rondzingen en wordt het steeds luider.</p>
<ul><li>Weinig tot matig oestradiol: de hypofyse wordt <b>geremd</b>.</li>
<li>Veel oestradiol, ongeveer twee dagen lang: de hypofyse wordt <b>gestimuleerd</b>.</li></ul>
<p>Het gaat dus om twee dingen: hoe veel én hoe lang.</p>`,
    meer: `<p>Positieve terugkoppeling moet altijd ergens stoppen. Hier gebeurt dat door de eisprong. De follikel verandert en maakt even minder oestradiol. Daarna komt er progesteron, dat weer remt.</p>
<p>Bij de bevalling werkt het net zo: de geboorte stopt de kring van oxytocine.</p>`
  },
  'm-piek': {
    snap: `<p>Volg in de animatie drie stappen:</p>
<ol><li>Oestradiol gaat de hypofysecel in en zet genen aan. De cel krijgt meer receptoren.</li>
<li>Door die extra receptoren reageert de cel sterker op hetzelfde releasing hormoon.</li>
<li>De voorraad blaasjes met LH komt in één keer vrij.</li></ol>
<p>De piek ontstaat dus doordat er al een voorraad LH klaarlag.</p>`,
    meer: `<p>Een ovulatietest meet LH in de urine. De test kleurt vlak <b>vóór</b> de eisprong, want eerst komt de LH-piek.</p>
<p>De tijd tussen de piek en de eisprong verschilt per persoon. Ook de lengte van de cyclus verschilt, vooral het deel vóór de eisprong.</p>`
  },
  'm-geel': {
    snap: `<p>Het gele lichaam is geen nieuw orgaan. Het is de lege follikel die overblijft na de eisprong.</p>
<ul><li>Vóór de eisprong: vooral oestradiol.</li>
<li>Na de eisprong: progesteron en ook weer wat oestradiol.</li></ul>
<p>Samen remmen ze de hypofyse sterk. FSH blijft laag en er start geen nieuwe follikel.</p>`,
    meer: `<p>Progesteron zorgt ook dat het baarmoederslijmvlies voedingsstoffen gaat afgeven. Daar kan een embryo zich innestelen.</p>
<p>Is er een embryo, dan maakt dat <b>hCG</b>. Dat lijkt op LH en houdt het gele lichaam in leven. Een zwangerschapstest meet hCG.</p>`
  },
  'm-eind': {
    snap: `<p>Zie remming als een voet op de rem. Zolang er veel progesteron en oestradiol is, staat de voet op de rem. FSH blijft dan laag.</p>
<p>Verschrompelt het gele lichaam, dan gaat de voet eraf. FSH stijgt vanzelf. Er is geen extra gaspedaal nodig.</p>
<p>Het slijmvlies verliest ook zijn steun door progesteron. Dat is de menstruatie.</p>`,
    meer: `<p>De eierstokken bevatten bij de geboorte al alle follikels. Is de voorraad bijna op, dan maken ze weinig oestradiol en progesteron. Dat heet de <b>overgang</b>.</p>
<p>De remming valt dan blijvend weg. FSH en LH zijn daarna steeds hoog.</p>`
  },
  'm-pil': {
    snap: `<p>De hypofyse kan niet zien waar een hormoon vandaan komt. Ze meet alleen dat er iets op de receptor past.</p>
<ol><li>De stoffen uit de pil lijken op oestradiol en progesteron.</li>
<li>De hypofyse wordt geremd, net als na een eisprong.</li>
<li>FSH en LH blijven laag.</li>
<li>Er rijpt geen follikel en er is geen LH-piek.</li></ol>`,
    meer: `<p>Waarom geven de hormonen uit de pil zelf geen LH-piek? Daarvoor is lang veel oestradiol nodig <b>zonder</b> progesteron. In de pil zit altijd ook een stof die op progesteron lijkt. Die houdt de piek tegen.</p>
<p>Andere hormonale methoden werken deels anders. Sommige veranderen vooral het slijm in de baarmoederhals.</p>`
  },
  'd-geiwit': {
    snap: `<p>Vergelijk het met een deurbel. De bezoeker blijft buiten, maar binnen gaat er iets rinkelen.</p>
<ol><li>Het hormoon drukt op de bel: het bindt aan de receptor.</li>
<li>Het G-eiwit is de draad: het krijgt GTP en gaat aan.</li>
<li>Een enzym in het membraan is de bel: het maakt cAMP.</li>
<li>cAMP is het geluid: het bereikt de hele cel.</li></ol>
<p>Eén keer drukken geeft veel geluid. Zo wordt het signaal versterkt.</p>`,
    meer: `<p>Een G-eiwit heeft een ingebouwde uitknop. Het breekt GTP zelf af tot GDP en een fosfaatgroep. Daarna staat het weer uit.</p>
<p>Het gif van de cholerabacterie maakt die uitknop kapot. De darmcel blijft dan cAMP maken en verliest veel zout en water.</p>
<p>Niet elk hydrofiel hormoon gebruikt een G-eiwit. Insuline bindt aan een receptor die zelf als enzym werkt.</p>`
  },
  'd-tyrosine': {
    snap: `<p>Twee hormonen kunnen dezelfde grondstof hebben en toch heel anders zijn. Vergelijk het met meel: je maakt er brood van, maar ook lijm.</p>
<ul><li><b>Adrenaline</b> is klein en hydrofiel. Het blijft buiten en werkt binnen seconden.</li>
<li><b>T₃ en T₄</b> zijn hydrofoob. Ze gaan de cel in en werken uren tot dagen.</li></ul>
<p>De regel is dus: hydrofiel blijft buiten, hydrofoob gaat naar binnen.</p>`,
    meer: `<p>T₄ bestaat uit twee stukken tyrosine met vier jodiumatomen. T₃ heeft er drie. In de cel wordt T₄ omgezet in T₃. Dat is de vorm die het best aan de receptor bindt.</p>
<p>T₃ en T₄ gaan niet zomaar door het membraan. Speciale transporteiwitten helpen ze naar binnen.</p>`
  },
  'd-groeifactor': {
    snap: `<p>Een hormoon is een omroep door het hele gebouw. Een groeifactor bij een wond is een gesprek met de buren.</p>
<ol><li>Cellen gaan kapot en bloedplaatjes komen op de plek.</li>
<li>Er komen groeifactoren vrij.</li>
<li>Buurcellen met een receptor gaan delen.</li>
<li>Is de wond dicht, dan verdwijnt het signaal.</li></ol>`,
    meer: `<p>Een celdeling start alleen als er een signaal is. Dat voorkomt dat weefsel zomaar doorgroeit.</p>
<p>Bij kanker kan zo’n receptor door een mutatie altijd aan staan. De cel deelt dan ook zonder groeifactor. Sommige medicijnen blokkeren juist die receptor.</p>`
  },
  'd-gastrine': {
    snap: `<p>Het zijn twee schakels na elkaar:</p>
<ul><li><b>Gastrine</b>: er is eten, dus maak zuur.</li>
<li><b>Secretine</b>: het zuur is in de darm, dus maak het onschadelijk.</li></ul>
<p>HCO₃⁻ reageert met H⁺ tot water en CO₂. De pH stijgt weer. De enzymen uit de alvleesklier werken daardoor goed, want zij hebben een pH van ongeveer 7 tot 8 nodig.</p>`,
    meer: `<p>Secretine was in 1902 de eerste stof die als hormoon werd ontdekt. Bayliss en Starling sneden bij een hond de zenuwen van een stuk darm door. Toch reageerde de alvleesklier op zuur in dat stuk. Het signaal moest dus via het bloed gaan.</p>
<p>De darmwand maakt nog een hormoon: <b>CCK</b>. Dat laat de galblaas samentrekken en de alvleesklier enzymen afgeven.</p>`
  },
  'y-rem': {
    snap: `<p>Een auto heeft een gaspedaal en een rem. De hypothalamus heeft ze voor sommige hormonen allebei.</p>
<ul><li><b>Releasing hormoon</b>: de hypofyse geeft meer af.</li>
<li><b>Inhibiting hormoon</b>: de hypofyse geeft minder af.</li></ul>
<p>Dit is iets anders dan terugkoppeling. Bij terugkoppeling remt het <b>eindhormoon</b> de keten. Hier remt de hypothalamus zelf.</p>`,
    meer: `<p>De rem op groeihormoon heet <b>somatostatine</b>. Ook de alvleesklier en de maag maken die stof. Daar remt somatostatine onder meer insuline, glucagon en maagzuur.</p>
<p>Voor prolactine, het hormoon voor melkproductie, is <b>dopamine</b> de rem. Dezelfde stof is in de hersenen een neurotransmitter.</p>`
  },
  'c-botcel': {
    snap: `<p>Er zijn drie cellen met een bijna gelijke naam:</p>
<ul><li><b>Osteoblast</b>: bouwt bot.</li>
<li><b>Osteoclast</b>: breekt bot af.</li>
<li><b>Osteocyt</b>: een vroegere osteoblast die vastzit in het bot.</li></ul>
<p>Een osteocyt is dus geen apart soort cel vanaf het begin. Het is het eindpunt van een deel van de osteoblasten.</p>`,
    meer: `<p>Buig je een bot een klein beetje, dan stroomt er vocht door de kanaaltjes langs de botcellen. Dat merken ze. Zo weet je bot waar het sterker moet worden.</p>
<p>Zonder belasting, bijvoorbeeld in de ruimte of bij lang op bed liggen, valt dat signaal weg. De afbraak wint dan van de opbouw.</p>`
  },
  'm-foto': { geen: 'Foto bij de stap ervoor; daar staan de hulpteksten.' },
  'c-botcel-foto': { geen: 'Foto bij de stap ervoor; daar staan de hulpteksten.' },

  vervolg: [
    { naar: '../nieren/index.html', tekst: 'Nieren', waarom: 'Daar zie je hoe ADH en aldosteron de hoeveelheid water en zout regelen.' },
    { naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar ga je verder met het andere systeem dat je organen aanstuurt.' }
  ]
};
