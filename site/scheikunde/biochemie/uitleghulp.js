/* Chemie van het leven — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { potloodAnimatie } from './potloden.js';
import { snoerAnimatie } from './telefoonsnoer.js';

/* Animaties (issue #2266). Dezelfde vergelijkingen als in de hulpteksten hieronder. */
potloodAnimatie('potloden');
snoerAnimatie('snoer-vouwen', { soort: 'vouwen' });
snoerAnimatie('snoer-los', { soort: 'denatureren' });

export const HULP = {
  'b-vet': {
    snap: `<p>Zie glycerol als een kapstok met drie haken. Elke haak is een OH-groep. Aan elke haak hang je één vetzuur. Per haak ontstaat één esterbinding en komt één H₂O vrij.</p>
<p>De formule vind je door op te tellen en het water eraf te halen. Een voorbeeld met drie keer myristinezuur, C₁₄H₂₈O₂:</p>
<div class="tabelvak"><table><thead><tr><th>Atoom</th><th>Optellen</th></tr></thead><tbody>
<tr><td>C</td><td>3 + 3 × 14 = 45</td></tr><tr><td>H</td><td>8 + 3 × 28 − 6 = 86</td></tr><tr><td>O</td><td>3 + 3 × 2 − 3 = 6</td></tr></tbody></table></div>
<p>Het vet is C₄₅H₈₆O₆. Op zes O-atomen moet je altijd uitkomen: twee per esterbinding.</p>`,
    meer: `<p>Vet is een compacte voorraad energie. Eén gram vet levert ongeveer 37 kJ, één gram koolhydraat ongeveer 17 kJ. Dat komt door de bouw. In een vet zit bijna alleen C en H, en weinig O. Een suiker bevat al veel O. Die is als het ware al een stukje verbrand.</p>
<p>Er is nog een voordeel. Vet stoot water af en wordt droog opgeslagen. Glycogeen, de voorraad suiker in je lichaam, neemt juist veel water mee. Als je al je reserve als glycogeen zou dragen, was je tientallen kilo's zwaarder.</p>`,
    voorkennis: [{ naar: '../polymeren/index.html', tekst: 'Polymeren', waarom: 'De eerste stap daar laat zien hoe een ester ontstaat.' }]
  },
  'b-verzadigd': {
    snap: `<p>Je kunt aan de formule zien hoeveel C=C er is. Neem arachidonzuur, C₁₉H₃₁COOH.</p>
<ol><li>Kijk alleen naar de staart: 19 C en 31 H.</li><li>Hoeveel H zou er zitten als de staart vol was? 2 × 19 + 1 = 39.</li><li>Er missen 39 − 31 = 8 H.</li><li>Elke C=C kost 2 H. Dus zijn er 4 dubbele bindingen.</li></ol>
<p>Verzadigd betekent: vol. Er kan geen H meer bij.</p>
<p>Waarom maakt een knik het vet vloeibaar? Rechte staarten liggen als potloden in een doos. Geknikte staarten passen niet goed. Ze raken elkaar op minder plekken en laten makkelijker los.</p>
<div data-uh-anim="potloden"></div>`,
    meer: `<p>Op verpakkingen lees je <b>omega-3</b>. Dat getal vertelt waar de laatste C=C zit, geteld vanaf het uiteinde met CH₃. Bij omega-3 begint hij bij het derde C-atoom. Je lichaam kan op die plek zelf geen dubbele binding maken. Daarom moet je omega-3-vetzuren eten.</p>
<p>Een dubbele binding kan ook <b>trans</b> zijn. De staart blijft dan bijna recht. Een transvet gedraagt zich daardoor als een verzadigd vet en is ongezond voor hart en vaten. In melk en vlees van koeien zit er van nature een klein beetje van.</p>`,
    voorkennis: [{ naar: '../naamgeving/index.html', tekst: 'Organische naamgeving', waarom: 'Daar staat wat cis en trans betekenen.' }]
  },
  'b-harden': {
    snap: `<p>De twee reacties grijpen op een andere plek aan. Haal ze niet door elkaar.</p>
<ul><li><b>Harden</b> gebeurt in de staarten, bij de C=C. Er komt H₂ bij. Het blijft een vet.</li><li><b>Verzepen</b> gebeurt bij de esterbindingen. Het vet valt uit elkaar.</li></ul>
<p>Hoeveel H₂ heb je nodig? Tel de C=C in alle drie de staarten. Een vet met twee keer arachidonzuur (4 C=C) en één keer myristinezuur (0 C=C) vraagt 4 + 4 + 0 = 8 H₂.</p>
<p>Voor het verzepen maakt het aantal C=C niets uit. Daar tel je de esterbindingen.</p>`,
    meer: `<p>Waarom maakt zeep schoon? De apolaire staarten steken in het vet, de geladen koppen blijven in het water. Zo raakt een vetdruppel omringd door koppen. De druppels stoten elkaar af en spoelen weg.</p>
<p>In hard water zitten Ca²⁺-ionen. Die vormen met zeepionen een slecht oplosbaar zout: kalkzeep. Dat is het grijze randje in bad.</p>
<p class="uh-som">Ca²⁺ + 2 RCOO⁻ → Ca(RCOO)₂(s)</p>
<p>Gebruik je kaliloog in plaats van natronloog, dan krijg je kaliumzeep. Die is zacht of vloeibaar.</p>`,
    voorkennis: [{ naar: '../schoonmaak/index.html', tekst: 'Zeep en schoonmaken', waarom: 'Daar zie je hoe zeepdeeltjes vet insluiten.' }]
  },
  'b-mono': {
    snap: `<p>Hoe kunnen drie stoffen dezelfde formule hebben? Vergelijk het met de woorden <i>kast</i> en <i>taks</i>. Dezelfde letters, een andere volgorde, een ander woord.</p>
<p>In glucose, fructose en galactose zitten 6 C, 12 H en 6 O. De atomen zitten anders aan elkaar of wijzen een andere kant op.</p>
<p>Kijk in het beeld naar de ring. In een hoek zonder letter zit een C-atoom. Tel dus de hoeken. In de ring van glucose zitten 5 C-atomen en 1 O-atoom. Het zesde C-atoom steekt buiten de ring uit.</p>`,
    meer: `<p>De ring is niet star. In water springt hij af en toe open tot een keten. Bij glucose is op elk moment minder dan 1% van de moleculen open. Daarna sluit de ring weer. De OH-groep op de sluitplek kan dan twee kanten op wijzen. Dat geeft twee vormen: α-glucose en β-glucose.</p>
<p>Dat lijkt een klein verschil, maar het heeft grote gevolgen. Het bepaalt of een lange keten zetmeel wordt of cellulose.</p>
<p>Suikers lossen goed op, want elk molecuul heeft vijf OH-groepen die waterstofbruggen vormen met water.</p>`
  },
  'b-di': {
    snap: `<p>Waarom is het niet gewoon het dubbele van C₆H₁₂O₆? Omdat er bij het koppelen water weggaat.</p>
<p>Oefen het met kleinere suikers. Ribose is C₅H₁₀O₅. Koppel er twee:</p>
<ol><li>Optellen: C₁₀H₂₀O₁₀.</li><li>Eén H₂O eraf: 2 H en 1 O minder.</li><li>Over: C₁₀H₁₈O₉.</li></ol>
<p>Er doen twee OH-groepen mee. Samen hebben die 2 H en 2 O. Er gaat maar één O weg, met beide H-atomen. De andere O blijft achter als brug tussen de ringen.</p>`,
    meer: `<p>Twee glucosemoleculen geven niet altijd dezelfde stof. Het maakt uit <b>welke</b> OH-groepen koppelen. In maltose zit de brug op een andere plek dan in trehalose. Die stof komt voor in paddenstoelen en insecten. De formule is gelijk, de eigenschappen niet.</p>
<p>Enzymen zien dat verschil. Voor elke disacharide heeft je darm een eigen enzym. Bij lactose is dat lactase. De meeste volwassenen op de wereld maken daar weinig van. De lactose komt dan onverteerd in de dikke darm. Bacteriën maken er gas van, en dat geeft buikpijn.</p>`,
    voorkennis: [{ naar: '../organische-reacties/index.html', tekst: 'Organische reacties', waarom: 'Daar staat hoe je een condensatie herkent.' }]
  },
  'b-poly': {
    snap: `<p>Bij een keten van 8 glucose-eenheden zitten 7 verbindingen. Denk aan een hek: tussen 8 palen zitten 7 planken. Elke verbinding levert één H₂O.</p>
<p>De formule van die keten:</p>
<ol><li>8 × C₆H₁₂O₆ = C₄₈H₉₆O₄₈</li><li>min 7 × H₂O</li><li>geeft C₄₈H₈₂O₄₁</li></ol>
<p>Vaak zie je (C₆H₁₀O₅)ₙ. Met n = 8 is dat C₄₈H₈₀O₄₀, precies één H₂O minder. Dat water hoort bij de twee uiteinden. Bij duizenden eenheden valt dat ene watermolecuul weg in het geheel. Daarom mag je de korte formule gebruiken.</p>`,
    meer: `<p>Zetmeel en cellulose bestaan allebei uit glucose. Toch eet je het ene en maak je van het andere papier. In zetmeel zit α-glucose. De keten draait daardoor in een spiraal. In cellulose zit β-glucose. Die keten is recht. Rechte ketens liggen strak naast elkaar, met veel waterstofbruggen ertussen. Dat geeft sterke vezels.</p>
<p>Onze enzymen passen op de spiraal en niet op de rechte keten. Koeien kunnen het zelf ook niet. In hun pens leven bacteriën die het juiste enzym wel maken.</p>
<p>Glycogeen is sterk vertakt. Aan al die uiteinden tegelijk kan glucose worden afgesplitst.</p>`,
    voorkennis: [{ stap: 'b-mono', tekst: 'Stap: Monosachariden', waarom: 'Onder Leg me meer uit staat daar het verschil tussen α en β.' }]
  },
  'b-primair': {
    snap: `<p>Zie elk aminozuur als een letter en het eiwit als een woord. De primaire structuur is de spelling. Meer niet: er staat nog niets in over de vorm.</p>
<p>Je schrijft hem op met afkortingen, van de kant met de vrije NH₂ naar de kant met de vrije COOH:</p>
<p class="uh-som">Leu–Phe–Lys–Leu</p>
<p>Zet je dezelfde vier aminozuren in een andere volgorde, dan is het een ander molecuul. Ook van achter naar voren lezen geeft een ander molecuul. De twee uiteinden zijn immers niet gelijk.</p>`,
    meer: `<p>Hoe belangrijk de volgorde is, zie je bij sikkelcelziekte. In een van de ketens van hemoglobine zitten 146 aminozuren. Bij deze ziekte is er daarvan één anders: op plaats 6 staat valine in plaats van glutaminezuur.</p>
<p>Glutaminezuur heeft een geladen zijgroep, valine een apolaire. Daardoor krijgt het eiwit een plakkerige plek. Bij weinig zuurstof klonteren de moleculen samen tot stijve draden. De rode bloedcellen worden krom en lopen vast in dunne bloedvaten.</p>`,
    voorkennis: [{ naar: '../polymeren/index.html', tekst: 'Polymeren', waarom: 'Daar zie je hoe een peptidebinding ontstaat.' }]
  },
  'b-vouwen': {
    snap: `<p>Denk aan een telefoonsnoer.</p>
<ul><li>De draad zelf is de keten.</li><li>De krul in de draad is de <b>secundaire</b> structuur.</li><li>Ligt het krullende snoer in een knoedel op tafel, dan is die knoedel de <b>tertiaire</b> structuur.</li></ul>
<div data-uh-anim="snoer-vouwen"></div>
<p>Het struikelpunt is wat de vorm vasthoudt. Vraag je af welke delen elkaar aantrekken:</p>
<ul><li>C=O en N–H uit de <b>hoofdketen</b>: die zitten in elk aminozuur. Daardoor is het patroon zo regelmatig.</li><li><b>Zijgroepen</b> R: die verschillen per aminozuur. Daardoor heeft elk eiwit zijn eigen knoedel.</li></ul>`,
    meer: `<p>De belangrijkste hulp bij het vouwen komt van het water eromheen. Apolaire zijgroepen passen slecht bij water. Ze komen binnenin terecht, tegen elkaar aan. Polaire en geladen zijgroepen blijven aan de buitenkant. In een celmembraan is het andersom: daar zitten de apolaire groepen juist buiten.</p>
<p>Sommige eiwitten bestaan uit meer dan één keten. Een antistof heeft er bijvoorbeeld vier. Hoe die ketens samen één geheel vormen, heet de quaternaire structuur.</p>
<p>Uit de volgorde de vorm voorspellen lukte tientallen jaren niet goed. Sinds 2020 kan kunstmatige intelligentie dat vaak wel.</p>`,
    voorkennis: [{ naar: '../bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar staan waterstofbruggen en de andere bindingen uitgelegd.' }]
  },
  'b-denatureren': {
    snap: `<p>Kook een ei. Het wit wordt van doorzichtig vloeibaar naar wit en vast. Er is niets bij gekomen en niets weg. Alleen de vorm van de eiwitten is veranderd.</p>
<p>Bindingen zijn niet allemaal even sterk:</p>
<ul><li>De keten hangt aan elkaar met atoombindingen. Kokend water is niet heet genoeg om die te breken.</li><li>De vouwing hangt aan veel zwakke bindingen. Die laten bij verhitten los.</li></ul>
<div data-uh-anim="snoer-los"></div>
<p>De losse ketens raken daarna in elkaar verward. Daarom wordt een gekookt ei niet meer vloeibaar als je het afkoelt.</p>`,
    meer: `<p>Waarom werkt zuur ook? H⁺ bindt aan geladen zijgroepen. –COO⁻ wordt –COOH en verliest zijn lading. De aantrekking met een positieve groep valt weg en de vouwing gaat los. Zo wordt melk dik als hij zuur wordt.</p>
<p>Bij een permanent gebruikt de kapper dit met opzet. Een middel breekt de zwavelbruggen in het haar. Het haar gaat om rollers. Een tweede middel maakt nieuwe zwavelbruggen, op andere plekken. De krul zit vast tot het haar is uitgegroeid.</p>`,
    voorkennis: [{ stap: 'b-vouwen', tekst: 'Stap: Vouwen', waarom: 'Daar staat welke bindingen de vorm vasthouden.' }]
  },
  'b-dna': {
    snap: `<p>De tweede streng schrijf je letter voor letter onder de eerste.</p>
<p class="uh-som">G G A T T C C A A G<br>C C T A A G G T T C</p>
<p>Bruggen tellen: er zijn 5 paren met G en C en 5 paren met A en T. Dat is 5 × 3 + 5 × 2 = 25.</p>
<p>Ook met procenten kun je rekenen. Tegenover elke A zit een T, dus daarvan is er evenveel. Is 12% van alle basen A, dan is ook 12% T. Er blijft 100 − 24 = 76% over voor G en C samen. Dat verdeel je eerlijk: 38% G en 38% C.</p>
<p>Vergeet niet dat je 12% twee keer moet aftrekken.</p>`,
    meer: `<p>Waarom niet A met G? Dat past niet. A en G zijn grote basen met twee ringen, T en C zijn kleiner met één ring. Een grote met een kleine geeft steeds dezelfde breedte. Zo is de helix overal even dik. En alleen bij A–T en G–C liggen de H-atomen precies tegenover een O of N.</p>
<p>De strengen lopen tegengesteld, net als de twee rijbanen van een weg.</p>
<p>Verwarm je DNA, dan laten de strengen los. Bij veel G–C is daar een hogere temperatuur voor nodig. In een laboratorium gebruikt men dat om DNA te kopiëren.</p>`,
    voorkennis: [{ naar: '../../biologie/dna-kopieren/index.html', tekst: 'DNA kopiëren en lezen', waarom: 'Daar zie je waarom de basenparing zo handig is.' }]
  },
  'b-rna': {
    snap: `<p>Je maakt weer een complementaire streng, maar met één andere letter. In RNA bestaat T niet. Overal waar je een T zou schrijven, komt een U.</p>
<p>Een voorbeeld:</p>
<p class="uh-som">DNA: T T C A G G<br>RNA: A A G U C C</p>
<ol><li>Tegenover T komt gewoon A.</li><li>Tegenover A komt U.</li><li>G en C blijven een paar.</li></ol>
<p>Een veelgemaakte fout is alle T's in de DNA-streng door U vervangen. Dan heb je geen kopie van de overkant, maar de streng zelf in een andere spelling.</p>`,
    meer: `<p>Waarom gebruikt DNA eigenlijk T en niet U? In de cel verandert cytosine af en toe vanzelf in uracil. In DNA hoort geen U. Een herstelenzym ziet dus meteen dat er iets mis is en zet er weer een C neer. Als DNA zelf U gebruikte, was die fout niet te herkennen.</p>
<p>RNA leeft kort. Ribose heeft één OH-groep meer dan deoxyribose. Juist die groep kan de keten aanvallen, waardoor RNA makkelijker breekt. Voor een tijdelijke boodschap is dat handig. Voor een archief is DNA beter.</p>`,
    voorkennis: [{ stap: 'b-dna', tekst: 'Stap: DNA en basenparing', waarom: 'Daar staan de vaste paren.' }]
  },

  vervolg: [
    { naar: '../../biologie/dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je hoe het RNA de volgorde van de aminozuren bepaalt.' },
    { naar: '../enzymen/index.html', tekst: 'Enzymen', waarom: 'Daar zie je wat de vorm van een eiwit doet.' },
    { naar: '../polymeren/index.html', tekst: 'Polymeren', waarom: 'Daar oefen je de condensatie en hydrolyse zelf.' }
  ]
};
