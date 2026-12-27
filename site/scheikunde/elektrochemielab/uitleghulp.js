/* Elektrochemie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { brugAnimatie } from './zoutbrug.js';
import { balkAnimatie } from './energiebalk.js';

/* Animaties (issue #2266). Dezelfde stoffen en getallen als in de hulpteksten hieronder. */
brugAnimatie('alleen-draad', { brug: false, links: { metaal: 'nikkel', ion: 'Ni²⁺' }, rechts: { metaal: 'koper', ion: 'Cu²⁺' } });
brugAnimatie('met-zoutbrug', { brug: true, links: { metaal: 'cadmium', ion: 'Cd²⁺' }, rechts: { metaal: 'kobalt', ion: 'Co²⁺' } });
balkAnimatie('energiebalk', { start: 100, rendement: [.9, .3] });

export const HULP = {
  'e-halfcellen': {
    snap: `<p>Leg je zink direct in een oplossing met koperionen, dan springen de elektronen meteen over. De reactie verloopt en de vloeistof wordt een beetje warm. Aan die elektronen heb je niets.</p>
<p>Vergelijk het met een waterval. Valt het water vrij naar beneden, dan gaat de energie verloren. Leid je het door een buis met een waterrad, dan kun je ermee werken.</p>
<p>In een cel doe je dat met elektronen. De gever en de nemer zitten in aparte bakjes. De enige weg voor de elektronen is de draad. In die draad zet je een lampje.</p>`,
    meer: `<p>Alessandro Volta bouwde rond 1800 de eerste batterij. Hij stapelde schijfjes zink en zilver op elkaar, met natte lapjes ertussen. Voor het eerst was er een bron die lang achter elkaar stroom gaf. Naar hem is de volt genoemd.</p>
<p>Niet elke halfcel bevat een metaal dat meedoet. Reageren er alleen ionen of gassen, dan is er toch iets nodig dat elektronen geleidt. Daarvoor gebruikt men platina of grafiet. Zo'n elektrode geeft alleen elektronen door en verandert zelf niet.</p>`,
    voorkennis: [{ naar: '../redox/index.html', tekst: 'Redoxreacties', waarom: 'Daar leer je wat een oxidator en een reductor doen.' }]
  },
  'e-zoek': {
    snap: `<p>Elk koppel heeft twee deeltjes. Bij twee koppels zijn er dus vier. Een voorbeeld:</p>
<div class="tabelvak"><table><thead><tr><th>oxidator</th><th>reductor</th><th>V₀</th></tr></thead><tbody>
<tr><td>Co²⁺</td><td>Co</td><td>−0,28&nbsp;V</td></tr><tr><td>Cd²⁺</td><td>Cd</td><td>−0,40&nbsp;V</td></tr></tbody></table></div>
<ol><li>Zet het koppel met de hoogste V₀ boven. Let op: −0,28 is hoger dan −0,40.</li><li>Van het bovenste koppel neem je het <b>linker</b> deeltje: Co²⁺ is de oxidator.</li><li>Van het onderste koppel neem je het <b>rechter</b> deeltje: Cd is de reductor.</li></ol>
<p>Je kiest dus kruislings. Twee deeltjes uit hetzelfde koppel reageren niet met elkaar.</p>`,
    meer: `<p>Dezelfde stof kan in de ene cel oxidator zijn en in de andere reductor. Kobalt met cadmium: Co²⁺ neemt elektronen op. Kobalt met goud: nu staat kobalt onder, en Co geeft ze juist af. De rol hangt dus af van de partner.</p>
<p>Daarmee kun je ijzer beschermen. Aan de romp van een schip maakt men blokken van een metaal dat lager in de tabel staat. Dat metaal geeft elektronen aan het ijzer en lost zelf op. Het schip roest niet zolang er nog een blok zit. Zo'n blok heet een opofferingsanode.</p>`,
    voorkennis: [{ naar: '../redox/index.html', tekst: 'Redoxreacties', waarom: 'Daar oefen je het zoeken in de redoxtabel.' }]
  },
  'e-polen': {
    snap: `<p>Verwar de ionen niet met de elektrode. Een voorbeeld met cadmium:</p>
<ol><li>Een Cd-atoom gaat als Cd²⁺ de oplossing in.</li><li>Zijn twee elektronen blijven achter in de staaf.</li><li>De staaf heeft nu te veel elektronen. Elektronen zijn negatief, dus de staaf is de <b>min</b>pool.</li></ol>
<p>Er ontstaan daar dus positieve ionen, en toch is de elektrode negatief.</p>
<p>Aan de andere kant gebeurt het omgekeerde. Daar halen ionen elektronen uit de staaf. Die komt elektronen tekort en is de pluspool.</p>`,
    meer: `<p>In andere boeken en op Engelse websites lees je anode en kathode. Dat gaat zo:</p>
<ul><li><b>Anode:</b> hier verloopt de oxidatie, dus worden elektronen afgestaan.</li><li><b>Kathode:</b> hier verloopt de reductie.</li></ul>
<p>Bij een cel die stroom levert is de anode de minpool. Bij elektrolyse draait dat om: daar is de anode de pluspool. De namen horen bij de <i>reactie</i> en niet bij de lading. Dat geeft veel verwarring. Daarom gebruikt dit lab gewoon positieve en negatieve elektrode.</p>`,
    voorkennis: [{ stap: 'e-zoek', tekst: 'Stap: Zoek oxidator en reductor', waarom: 'Daar bepaal je welke kant elektronen afstaat.' }]
  },
  'e-draad': {
    snap: `<p>Tel mee wat er in de bakjes gebeurt. Stel dat drie nikkelatomen reageren.</p>
<ol><li>Er gaan 3 Ni²⁺ de oplossing in. Er vertrekken 6 elektronen door de draad.</li><li>De oplossing krijgt een lading van 6+.</li><li>In het andere bakje verdwijnen positieve ionen. Daar blijven negatieve ionen over.</li></ol>
<div data-uh-anim="alleen-draad"></div>
<p>De positieve oplossing trekt de volgende elektronen terug. De negatieve oplossing duwt ze weg. Er komt dus geen elektron meer over.</p>
<p>Een draad alleen is een halve kring. Stroom loopt alleen in een gesloten kring.</p>`,
    meer: `<p>Hoeveel lading is er nodig om de stroom te stoppen? Onvoorstelbaar weinig. Haal je uit een bekerglas een miljardste mol elektronen weg zonder dat er ionen bij komen, dan zou de spanning al oplopen tot meer dan een miljoen volt. Zo sterk trekken ladingen aan elkaar.</p>
<p>Daarom mag je er in de scheikunde altijd van uitgaan dat een oplossing neutraal is. Elk positief ion dat ontstaat, moet meteen gezelschap krijgen van een negatief ion. Kan dat niet, dan stopt de reactie.</p>`
  },
  'e-zoutbrug': {
    snap: `<p>Positieve ionen naar de positieve elektrode: dat klinkt vreemd, want gelijke ladingen stoten elkaar af. Kijk daarom niet naar de elektrode, maar naar de <b>oplossing</b>.</p>
<p>Een voorbeeld: cadmium en kobalt, met natriumsulfaat in de zoutbrug.</p>
<ul><li>Bij kobalt verdwijnt Co²⁺ uit de oplossing. Er blijft SO₄²⁻ over. Daar is iets positiefs nodig: Na⁺.</li><li>Bij cadmium komt er Cd²⁺ bij. Daar is iets negatiefs nodig: SO₄²⁻.</li></ul>
<div data-uh-anim="met-zoutbrug"></div>
<p>De ionen gaan dus naar de plek waar een tekort is. Elektronen gaan nooit door de zoutbrug. Die gaan alleen door de draad.</p>`,
    meer: `<p>Je kunt niet elk zout gebruiken. De ionen mogen niet reageren met wat er in de bakjes zit. Een zoutbrug met sulfaat past bijvoorbeeld niet bij loodionen: er slaat PbSO₄ neer en de brug raakt verstopt.</p>
<p>In een echte batterij is geen plaats voor een buis met vloeistof. Daar zit een dunne, poreuze laag tussen de elektroden, doordrenkt met elektrolyt. Die laag houdt de elektroden uit elkaar en laat ionen door. Hoe dunner hij is, hoe makkelijker de ionen erdoor gaan en hoe meer stroom de batterij kan leveren.</p>`,
    voorkennis: [{ stap: 'e-draad', tekst: 'Stap: Alleen een draad', waarom: 'Daar zie je welk probleem de zoutbrug oplost.' }]
  },
  'e-bron': {
    snap: `<p>Teken een getallenlijn en zet beide V₀-waarden erop. De bronspanning is de afstand ertussen.</p>
<ul><li>Goud (+1,50 V) en cadmium (−0,40 V): 1,50 tot nul, en dan nog 0,40. Samen 1,90 V.</li><li>Nikkel (−0,26 V) en cadmium (−0,40 V): beide onder nul. De afstand is 0,14 V.</li></ul>
<p class="uh-som">1,50 − (−0,40) = 1,50 + 0,40 = 1,90 V<br>−0,26 − (−0,40) = −0,26 + 0,40 = 0,14 V</p>
<p>Een minteken aftrekken is hetzelfde als optellen. Zet het negatieve getal altijd tussen haakjes, dan raak je het minteken niet kwijt.</p>`,
    meer: `<p>De waarden in de tabel gelden ook alleen als alle opgeloste deeltjes een concentratie van 1 mol/L hebben. In een cel die werkt, verandert dat. De concentratie van de oxidator daalt, die van het gevormde ion stijgt. De spanning zakt daardoor langzaam. Is hij nul, dan is er evenwicht en is de cel leeg.</p>
<p>Heb je meer spanning nodig, dan zet je cellen achter elkaar. In een platte batterij van 9 V zitten zes cellen van 1,5 V in serie. Grotere elektroden geven geen hogere spanning. Ze gaan wel langer mee en kunnen meer stroom leveren.</p>`,
    voorkennis: [{ stap: 'e-zoek', tekst: 'Stap: Zoek oxidator en reductor', waarom: 'Daar staat welke V₀ bij welk deeltje hoort.' }]
  },
  'e-batterij': {
    snap: `<p>Opladen betekent: de reactie achteruit laten lopen. Dat kan alleen als de producten nog op hun plek liggen.</p>
<p>Vergelijk het met een toren van blokken. Valt de toren om en blijven de blokken liggen, dan kun je hem opnieuw bouwen. Bestaat de toren uit suikerklontjes in een bak water, dan lossen de klontjes op. Je kunt ze niet meer pakken.</p>
<p>Stel jezelf dus bij elke cel deze vraag: is het product een vaste stof op de elektrode, of een los ion dat wegzwemt?</p>`,
    meer: `<p>Waarom gaat een oude batterij lekken? In een gewone staafbatterij is het zink ook het omhulsel. Tijdens het gebruik wordt dat zink opgegeten. De wand wordt dunner, tot er een gaatje in zit. Dan loopt de elektrolyt eruit en tast die de contactjes van je apparaat aan. Haal batterijen er daarom uit als je iets lang niet gebruikt.</p>
<p>Een alkalinebatterij heeft ook zink en bruinsteen, maar een stalen omhulsel. Het zink zit er als poeder in. Dat heeft een groot oppervlak, zodat de batterij meer stroom kan leveren.</p>`
  },
  'e-accu': {
    snap: `<p>Het lijkt vreemd dat aan beide platen dezelfde stof ontstaat. Kijk naar de lading van het lood.</p>
<ul><li>De ene plaat is lood, Pb. Dat heeft lading 0 en geeft 2 elektronen af. Het wordt Pb²⁺.</li><li>De andere plaat is PbO₂. Daarin zit Pb⁴⁺. Dat neemt 2 elektronen op en wordt ook Pb²⁺.</li></ul>
<p>Ze ontmoeten elkaar dus in het midden. In het zwavelzuur zit SO₄²⁻. Dat vormt aan beide platen meteen vast PbSO₄.</p>
<p>Dat vaste laagje is belangrijk. Zo zwemt er niets weg.</p>`,
    meer: `<p>Een auto-accu geeft 12 V, terwijl één loodcel ongeveer 2 V levert. In de accu zitten daarom zes cellen achter elkaar.</p>
<p>Waarom gebruiken we zo'n zware accu nog? Hij kan heel even een enorme stroom leveren, honderden ampères. Dat is nodig om een motor te starten. Bovendien is hij goedkoop en wordt bijna al het lood opnieuw gebruikt.</p>
<p>Laat een loodaccu niet lang leeg staan. Het fijne PbSO₄ groeit dan uit tot grote, harde kristallen. Die laten zich bij het opladen niet goed meer omzetten.</p>`,
    voorkennis: [{ stap: 'e-batterij', tekst: 'Stap: Een batterij', waarom: 'Daar staat waarom een product op zijn plek moet blijven.' }]
  },
  'e-opladen': {
    snap: `<p>Water stroomt vanzelf naar beneden. Wil je het omhoog hebben, dan heb je een pomp nodig. De lader is die pomp, maar dan voor elektronen.</p>
<p>Een voorbeeld is de cadmiumplaat in een nikkel-cadmiumaccu:</p>
<p class="uh-som">leveren: Cd + 2 OH⁻ → Cd(OH)₂ + 2 e⁻<br>opladen: Cd(OH)₂ + 2 e⁻ → Cd + 2 OH⁻</p>
<p>Je draait de hele halfreactie om. De elektronen staan daarna aan de andere kant.</p>
<p>Waarom moet de laadspanning hoger zijn? De accu duwt terug met zijn eigen spanning. Duw je even hard, dan gebeurt er niets.</p>`,
    meer: `<p>Met elektrolyse maak je stoffen die je op een andere manier moeilijk krijgt. Aluminium is een voorbeeld. Het staat zo laag in de tabel dat koolstof het niet uit het erts kan halen, zoals bij ijzer. Men smelt het oxide met een hulpstof en stuurt er een grote stroom door. Dat kost veel elektriciteit. Omsmelten van oud aluminium kost maar ongeveer 5% daarvan.</p>
<p>Ook een laagje chroom of zilver op een voorwerp breng je zo aan. Het voorwerp is dan de negatieve elektrode, in een oplossing met de juiste metaalionen.</p>`,
    voorkennis: [{ stap: 'e-accu', tekst: 'Stap: Een accu levert stroom', waarom: 'Daar zie je de reacties die je hier omdraait.' }]
  },
  'e-brandstofcel': {
    snap: `<p>De totaalreactie is die van een verbranding. Waarom zie je dan geen vlam? Bij een vlam botsen waterstof en zuurstof direct op elkaar. In de cel houdt het membraan ze uit elkaar. Ze kunnen alleen reageren als de elektronen een omweg nemen door de draad.</p>
<p>Wat is het verschil met een batterij? Bij een batterij zitten alle stoffen er al in. Zijn ze op, dan is hij leeg. Een brandstofcel is meer een motor met een tank. Zolang je brandstof en zuurstof aanvoert, blijft hij werken. Je hoeft hem niet op te laden, je moet tanken.</p>`,
    meer: `<p>Een benzinemotor maakt eerst warmte en daarna pas beweging. Daarbij gaat altijd veel verloren. Een brandstofcel slaat de warmte over en haalt daardoor een hoger rendement, in de praktijk ongeveer 50%.</p>
<p>Er zijn twee lastige punten. Op de elektroden zit platina als katalysator, en dat is duur. En waterstof vind je niet in de natuur: je moet het maken. Nu gebeurt dat vooral uit aardgas, waarbij CO₂ vrijkomt. Dat heet grijze waterstof. Maak je het door elektrolyse met stroom van wind of zon, dan heet het groene waterstof.</p>`,
    voorkennis: [{ stap: 'e-zoutbrug', tekst: 'Stap: De zoutbrug sluit de kring', waarom: 'Het membraan heeft dezelfde taak.' }]
  },
  'e-dichtheid': {
    snap: `<p>Let op de eenheden, dan volgt de berekening vanzelf. Een verzonnen brandstof levert 1,2 × 10⁶ J per mol. De molaire massa is 40 g/mol en 1 liter weegt 0,80 kg.</p>
<ol><li>Van per mol naar per gram: 1,2 × 10⁶ / 40 = 3,0 × 10⁴ J per gram.</li><li>Van gram naar kilogram: × 1000 geeft 3,0 × 10⁷ J per kg. Dat is 30 MJ/kg.</li><li>Van kilogram naar liter: 1 liter weegt 0,80 kg, dus 30 × 0,80 = 24 MJ/L.</li></ol>
<p>Een stof die lichter is dan water, heeft per liter dus een lager getal dan per kilogram.</p>`,
    meer: `<p>Waarom verliest een accu het zo ruim van benzine? Een brandstof haalt de oxidator uit de lucht. Die zuurstof hoef je niet mee te nemen. Voor elke kilogram benzine is ruim 3 kg zuurstof nodig. Een accu heeft de reductor én de oxidator aan boord, plus de elektrolyt en een omhulsel.</p>
<p>Een benzineauto wordt onderweg ook lichter. Een accu blijft vol of leeg bijna even zwaar.</p>
<p>Daar staat tegenover dat een elektromotor een veel groter deel van de energie gebruikt dan een benzinemotor. Per kilometer is er dus minder energie nodig.</p>`,
    voorkennis: [{ naar: '../energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar staat wat verbrandingswarmte per mol betekent.' }]
  },
  'e-kwaliteit': {
    snap: `<p>Volg 100 J door de keten. Stap 1 heeft een rendement van 90%, stap 2 van 30%.</p>
<ol><li>Na stap 1 is er 90 J over.</li><li>Stap 2 krijgt dus geen 100 J, maar 90 J. Daarvan is 30% nuttig: 27 J.</li><li>Van de 100 J is 27 J over: 27%.</li></ol>
<div data-uh-anim="energiebalk"></div>
<p class="uh-som">0,90 × 0,30 = 0,27</p>
<p>Daarom vermenigvuldig je. Elke stap neemt een deel van wat de vorige <b>overliet</b>.</p>
<p>Een handige controle: het totaal is altijd kleiner dan het kleinste rendement in de keten.</p>`,
    meer: `<p>Energie verdwijnt niet. Alle 100 J is er nog. Maar 73 J zit nu als warmte verspreid in de lucht. Daar kun je bijna niets meer mee.</p>
<p>Warmte van 1000 °C is veel waard: daarmee maak je stoom en stroom. Dezelfde hoeveelheid warmte van 25 °C is nauwelijks te gebruiken. Het gaat dus niet alleen om hoeveel energie er is, maar ook om de vorm.</p>
<p>Elektrische energie heeft een hoge kwaliteit. Je kunt haar bijna volledig omzetten in beweging, licht of warmte. Andersom, van warmte naar elektriciteit, lukt dat nooit volledig.</p>`
  },
  'e-centrale': {
    snap: `<p>Volg de energie. In een gewone centrale is er één rondje:</p>
<p class="uh-som">brandstof → warmte → stoom → turbine → generator</p>
<p>Bij een STEG-centrale zijn er twee turbines. Een rekenvoorbeeld met 100 MJ brandstof:</p>
<ol><li>De gasturbine zet ongeveer 38 MJ om.</li><li>Er blijft 62 MJ over in de hete gassen.</li><li>Met die gassen maak je stoom. De stoomturbine haalt er nog ongeveer 22 MJ uit.</li><li>Samen is dat 60 MJ.</li></ol>
<p>De naam zegt het al: STEG is SToom En Gas.</p>`,
    meer: `<p>Waarom haalt geen enkele centrale 100%? Een turbine werkt op het verschil tussen heet en koud. Aan het eind moet de stoom weer condenseren, en dan geeft hij warmte af aan het koelwater. Dat verlies is niet weg te werken met betere techniek. Hoe groter het temperatuurverschil, hoe kleiner het is. Daarom maakt men de gassen zo heet als het metaal verdraagt.</p>
<p>Die restwarmte kun je wel gebruiken om huizen te verwarmen. Dat heet warmtekrachtkoppeling. Je krijgt dan niet meer elektriciteit, maar gooit minder warmte weg.</p>`,
    voorkennis: [{ stap: 'e-kwaliteit', tekst: 'Stap: Kwaliteit van energie', waarom: 'Daar staat hoe je met rendementen rekent.' }]
  },
  'e-co2': {
    snap: `<p>De C/H-verhouding deel je zo uit: aantal C gedeeld door aantal H in de formule. Een voorbeeld:</p>
<div class="tabelvak"><table><thead><tr><th>stof</th><th>formule</th><th>C/H</th></tr></thead><tbody>
<tr><td>butaan</td><td>C₄H₁₀</td><td>0,40</td></tr><tr><td>ethyn</td><td>C₂H₂</td><td>1,00</td></tr></tbody></table></div>
<p>Elke C wordt bij volledige verbranding één CO₂. Elke twee H worden één H₂O. Beide leveren warmte, maar alleen de C geeft CO₂.</p>
<p>Veel H op weinig C betekent dus: meer warmte uit het deel dat geen CO₂ geeft. Daarom geeft een lage C/H-verhouding minder CO₂ per MJ.</p>`,
    meer: `<p>Duurzaam betekent niet: zonder gevolgen. Kijk naar de hele levensloop.</p>
<ul><li>Zonnepanelen en windmolens geven tijdens het draaien geen CO₂. Voor het maken ervan is wel energie nodig.</li><li>Een stuwdam verandert een rivier en zet land onder water.</li><li>Hout stoken geeft meteen CO₂. Pas als er nieuwe bomen groeien, wordt die weer opgenomen. Dat duurt tientallen jaren.</li><li>Voor accu's zijn metalen uit mijnen nodig.</li></ul>
<p>Een eerlijke vergelijking telt de CO₂ van bouw, gebruik en afbraak op, en deelt door alle energie die het apparaat in zijn leven levert.</p>`,
    voorkennis: [{ stap: 'e-centrale', tekst: 'Stap: Een elektriciteitscentrale', waarom: 'Daar zie je hoe een hoger rendement brandstof scheelt.' }]
  },

  vervolg: [
    { naar: '../redox/index.html', tekst: 'Redoxreacties', waarom: 'Daar oefen je halfreacties en totaalreacties met meer stoffen.' },
    { naar: '../energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar bereken je hoeveel energie een reactie levert.' },
    { naar: '../broeikaseffect/index.html', tekst: 'Broeikaseffect', waarom: 'Daar zie je waarom minder CO₂ ertoe doet.' }
  ]
};
