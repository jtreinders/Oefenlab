/* Bloedgroepen en transplantatie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { resusAnimatie } from './resus-tijdlijn.js';

/* Animatie bij Het eerste kind en Het volgende kind: één tijdlijn over twee zwangerschappen (zie ./resus-tijdlijn.js). Eigen getallen, niet die van de oefenvragen. */
resusAnimatie('resus-tijdlijn');

const AFWEER = { naar: '../afweer/index.html', tekst: 'Afweer' };
export const HULP = {
  /* ---------- Antigenen en antistoffen ---------- */
  'a-cellen': {
    snap: `<p>Twee woorden lijken op elkaar, maar ze zijn elkaars tegenspeler.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>antigeen</th><th>antistof</th></tr></thead><tbody>
<tr><td>wat is het</td><td>een kenmerk aan de buitenkant van een cel</td><td>een eiwit dat op één antigeen past</td></tr>
<tr><td>waar</td><td>op het membraan van de cel</td><td>los in het bloedplasma</td></tr>
<tr><td>wie maakt het</td><td>de cel zelf</td><td>plasmacellen van je afweer</td></tr></tbody></table></div>
<p>Vergelijk een antigeen met een naamplaatje. Je eigen naamplaatjes vallen je afweer niet op. Die van een ander wel.</p>`,
    meer: `<p>AB0 en resus zijn de bekendste, maar niet de enige. Er zijn meer dan dertig bloedgroepsystemen bekend, elk met eigen antigenen op de rode bloedcel.</p>
<p>De meeste geven zelden problemen: het antigeen wekt weinig afweer op, of bijna iedereen heeft hetzelfde type. Bij mensen die vaak bloed krijgen, zoals patiënten met sikkelcelziekte, let een laboratorium ook op die andere systemen.</p>
<p>Een rode bloedcel heeft geen kern. De antigenen zijn gemaakt toen de cel in het beenmerg nog wel een kern had.</p>`,
    voorkennis: [{ ...AFWEER, waarom: 'Daar zie je wat een antigeen is en hoe plasmacellen antistoffen maken.' }]
  },
  'a-groepen': {
    snap: `<p>De naam van de bloedgroep is de naam van het <b>antigeen</b> op de cellen. De antistoffen leid je daaruit af met één regel:</p>
<p class="uh-som">je hebt antistoffen tegen wat je zelf niet hebt</p>
<p>Zo redeneer je bij bloedgroep A.</p>
<ol><li>Op de cellen zit antigeen A.</li>
<li>Tegen je eigen antigeen heb je geen antistof. Dus geen anti-A.</li>
<li>Antigeen B ontbreekt. Dus zit er anti-B in het plasma.</li></ol>
<p>Doe hetzelfde voor de andere drie groepen. Begin steeds bij de antigenen. De tabel onder de uitleg laat zien of je goed zit.</p>`,
    meer: `<p>De derde groep wordt geschreven als het cijfer 0: nul antigenen. In het Engels werd dat de letter O. Je komt beide tegen.</p>
<p>Hoe vaak een bloedgroep voorkomt, verschilt per werelddeel. Bloedgroep B is in Azië veel gewoner dan in Europa. Bij de oorspronkelijke bewoners van Zuid-Amerika heeft bijna iedereen bloedgroep 0.</p>
<p>Zulke verschillen ontstaan door toeval in kleine groepen en door selectie. Sommige ziekteverwekkers hechten beter aan het ene antigeen dan aan het andere.</p>`
  },
  'a-suiker': {
    snap: `<p>Een gen bevat de code voor een eiwit. Een suiker is geen eiwit. Hoe kan een gen dan een suiker bepalen? Via een omweg.</p>
<ol><li>Het gen bevat de code voor een <b>enzym</b>.</li>
<li>Op elke rode bloedcel zit al een korte keten van suikers. Die heeft iedereen.</li>
<li>Het enzym zet er nog één suiker op.</li></ol>
<div class="tabelvak"><table><thead><tr><th>allel</th><th>enzym</th><th>op de keten komt</th></tr></thead><tbody>
<tr><td>A</td><td>enzym A</td><td>suiker van A</td></tr><tr><td>B</td><td>enzym B</td><td>suiker van B</td></tr><tr><td>0</td><td>een enzym dat niet werkt</td><td>niets extra</td></tr></tbody></table></div>`,
    meer: `<p>De allelen A en B verschillen op een paar plaatsen één nucleotide. Daardoor verschillen de enzymen een paar aminozuren, net genoeg om een andere suiker te binden.</p>
<p>In het allel 0 ontbreekt één nucleotide. Het ribosoom leest vanaf dat punt alle tripletten verschoven af. Er ontstaat een kort, onbruikbaar eiwit.</p>
<p>Dit laat mooi zien wat een mutatie doet: een kleine verandering in het DNA geeft een ander enzym of geen enzym, en daarmee een ander kenmerk.</p>`,
    voorkennis: [{ naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar zie je hoe de volgorde van nucleotiden een eiwit bepaalt en wat er gebeurt als er één wegvalt.' }]
  },
  'a-darm': {
    snap: `<p>Normaal maak je pas antistoffen <b>na</b> contact met een antigeen. Bij AB0 lijkt dat niet te kloppen. Toch klopt het.</p>
<ol><li>Kort na de geboorte komen er bacteriën in je darm.</li>
<li>Op die bacteriën zitten suikers die lijken op A en op B.</li>
<li>Je afweer komt ze tegen en reageert. Behalve op wat lijkt op je eigen antigeen: dat wordt als eigen herkend.</li></ol>
<p>Iemand met bloedgroep A reageert dus alleen op de suiker die op B lijkt. Het contact is er wel geweest, alleen niet met bloed.</p>`,
    meer: `<p>Een pasgeboren baby heeft nog geen eigen anti-A of anti-B. In de eerste levensmaanden lopen ze op. Rond het eerste jaar zijn ze goed te meten.</p>
<p>Onderzoekers hebben dit getest met kuikens. Kuikens die steriel opgroeiden, zonder bacteriën, maakten deze antistoffen niet. Kregen ze daarna bepaalde darmbacteriën, dan verschenen de antistoffen alsnog.</p>
<p>Het is een voorbeeld van <b>kruisreactie</b>: een antistof die is gemaakt tegen het ene antigeen, bindt ook aan een ander antigeen dat er sterk op lijkt.</p>`
  },
  'a-resus': {
    snap: `<p>Resus is een tweede, los systeem. Je bloedgroep heeft dus twee delen, bijvoorbeeld B positief.</p>
<p>Het grote verschil met AB0 zit in de antistoffen.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>AB0</th><th>resus</th></tr></thead><tbody>
<tr><td>antigeen</td><td>A, B, beide of geen</td><td>D of geen D</td></tr>
<tr><td>antistof aanwezig</td><td>vanaf je eerste jaar</td><td>alleen na contact met resuspositief bloed</td></tr></tbody></table></div>
<p>Dat contact kan op twee manieren ontstaan: door een transfusie of door een zwangerschap.</p>`,
    meer: `<p>De naam komt van de resusaap. Bij proeven met bloed van die aap werd het antigeen rond 1940 ontdekt.</p>
<p>Antigeen D is een eiwit in het membraan, geen suiker. Bij de meeste resusnegatieve Europeanen ontbreekt het hele gen. Er is dan geen eiwit dat een klein beetje afwijkt, er is helemaal niets.</p>
<p>Dat verklaart waarom de afweer zo sterk reageert op D. Voor een resusnegatief lichaam is het een volledig onbekend eiwit.</p>`
  },

  /* ---------- Testen en transfusie ---------- */
  't-test': {
    snap: `<p>De test stelt drie keer dezelfde vraag: zit dit antigeen op de cellen?</p>
<ul><li>In elk vakje zit één soort antistof.</li>
<li>Past de antistof op de cellen, dan grijpt hij ze vast en ontstaan er klontjes: <b>ja</b>.</li>
<li>Past hij niet, dan blijft de druppel egaal rood: <b>nee</b>.</li></ul>
<p>Een voorbeeld. Het bloed klontert bij anti-A en bij anti-B, maar niet bij anti-D.</p>
<p class="uh-som">A: ja · B: ja · D: nee → bloedgroep AB negatief</p>
<p>Let op: klonteren betekent hier niet "fout". Het betekent alleen dat het antigeen aanwezig is.</p>`,
    meer: `<p>Waar komen de testvloeistoffen vandaan? Vroeger gebruikte men plasma van mensen met een bekende bloedgroep. Nu worden de antistoffen gemaakt door gekweekte cellen. Alle antistoffen in een flesje zijn dan precies gelijk.</p>
<p>Een laboratorium vertrouwt nooit op één test. Een fout in de bloedgroep kan dodelijk zijn. Daarom wordt het bloed van een patiënt twee keer afgenomen en getest, los van elkaar, voordat er bloed wordt gegeven.</p>`
  },
  't-tegel': { geen: 'Kijkopdracht bij een foto. Hoe je de test afleest, staat in de stap ervoor.' },
  't-klonteren': {
    snap: `<p>Een antistof heeft de vorm van een Y. De twee armen zijn precies gelijk. Elke arm kan één antigeen vastpakken.</p>
<ol><li>De ene arm pakt een antigeen op cel 1.</li>
<li>De andere arm pakt een antigeen op cel 2. De antistof is nu een bruggetje.</li>
<li>Op elke cel zitten heel veel antigenen. Er komen dus veel bruggetjes, naar veel cellen.</li>
<li>Zo groeit een netwerk van cellen: een klonter.</li></ol>
<p>In een bloedvat is zo'n klonter te groot voor een haarvat. Het weefsel daarachter krijgt geen bloed meer.</p>`,
    meer: `<p>Niet elke antistof klontert even goed. Er zijn verschillende klassen.</p>
<ul><li>Een antistof van de klasse <b>IgG</b> is één Y, met twee armen.</li>
<li>Een antistof van de klasse <b>IgM</b> bestaat uit vijf Y's die in het midden aan elkaar zitten. Dat geeft tien armen.</li></ul>
<p>Met tien armen kan één molecuul veel cellen tegelijk vasthouden. IgM is daardoor heel goed in klonteren. Het is ook de klasse die je afweer bij een eerste contact als eerste maakt.</p>`,
    voorkennis: [{ ...AFWEER, waarom: 'Daar zie je hoe een antistof is gebouwd en wat hij met een ziekteverwekker doet.' }]
  },
  't-hemolyse': {
    snap: `<p>Een antistof op een cel is ook een signaal: "ruim deze cel op". Dat signaal wordt opgepikt door <b>complement</b>.</p>
<ol><li>Complement is een groep eiwitten die altijd in je plasma zit. Ze doen niets tot ze worden aangezet.</li>
<li>Antistoffen die op een cel vastzitten, zetten het eerste eiwit aan.</li>
<li>Dat zet het volgende aan, enzovoort: een kettingreactie.</li>
<li>De laatste eiwitten vormen samen een gat in het membraan.</li></ol>
<p><b>Hemolyse</b> betekent letterlijk: bloed (hemo) dat uiteenvalt (lyse). Dit systeem is bedoeld tegen bacteriën. Bij een verkeerde transfusie richt het zich op de rode bloedcellen van de donor.</p>`,
    meer: `<p>Een transfusiereactie begint vaak binnen enkele minuten: koorts, rillingen, pijn in de rug, een dalende bloeddruk. Daarom blijft een verpleegkundige het eerste kwartier bij de patiënt en begint het bloed langzaam te lopen.</p>
<p>Het complement doet meer dan gaten maken. Brokstukken van de eiwitten trekken witte bloedcellen aan en maken bloedvaten wijder en lekker. Gebeurt dat in het hele lichaam tegelijk, dan zakt de bloeddruk sterk.</p>
<p>De ernst hangt af van de hoeveelheid bloed. Daarom wordt elke zak aan het bed nog een keer gecontroleerd, door twee mensen.</p>`,
    voorkennis: [{ ...AFWEER, waarom: 'Daar zie je bij de stap Complement hoe deze eiwitten een bacterie aanpakken.' }]
  },
  't-regel': {
    snap: `<p>Stel bij rode bloedcellen steeds twee vragen.</p>
<ol><li>Welke <b>antigenen</b> zitten op de cellen van de donor?</li>
<li>Welke <b>antistoffen</b> heeft de ontvanger?</li></ol>
<p>Past een antistof op een antigeen, dan mag het niet.</p>
<p>Een voorbeeld. De donor heeft bloedgroep A, de ontvanger bloedgroep B.</p>
<p class="uh-som">donor: antigeen A · ontvanger: anti-A → past → niet geven</p>
<p>Bij een donor met groep 0 negatief is het antwoord op vraag 1: geen A, geen B, geen D. Er is niets waar een antistof op kan passen.</p>`,
    meer: `<p>Bloed dat bij iedereen past, klinkt als de beste keuze voor elke patiënt. Toch geeft een ziekenhuis het liefst bloed van de eigen bloedgroep.</p>
<p>De reden is schaarste. Maar een klein deel van de donoren heeft 0 negatief. Dat bloed wordt bewaard voor noodgevallen en voor patiënten die zelf 0 negatief zijn. Zij kunnen niets anders krijgen.</p>
<p>Hetzelfde geldt voor resusnegatief bloed in het algemeen: een resuspositieve patiënt kan het krijgen, maar een resusnegatieve patiënt heeft het nodig.</p>`
  },
  't-plasma': {
    snap: `<p>Plasma is het bloed zonder de cellen. Er zitten dus geen antigenen in, maar wel antistoffen. De twee vragen draaien daarom om.</p>
<div class="tabelvak"><table><thead><tr><th>je geeft</th><th>kijk bij de donor naar</th><th>kijk bij de ontvanger naar</th></tr></thead><tbody>
<tr><td>rode bloedcellen</td><td>antigenen</td><td>antistoffen</td></tr>
<tr><td>plasma</td><td>antistoffen</td><td>antigenen</td></tr></tbody></table></div>
<p>Een voorbeeld. Het plasma komt van een donor met groep A. De ontvanger heeft groep B.</p>
<p class="uh-som">plasma van A bevat anti-B · cellen van de ontvanger: antigeen B → past → niet geven</p>`,
    meer: `<p>Wanneer krijgt iemand alleen plasma? In plasma zitten de eiwitten voor de bloedstolling. Na een groot bloedverlies of bij een leverziekte heeft iemand daar te weinig van.</p>
<p>Uit plasma worden ook medicijnen gemaakt. Fabrieken halen er losse eiwitten uit: stollingsfactoren voor mensen met hemofilie, en antistoffen voor mensen die ze zelf niet maken. Ook de prik met anti-D komt uit plasma van donoren.</p>`
  },
  't-geven': {
    meer: `<p>Waarom wordt een donatie gesplitst? Een patiënt krijgt dan alleen wat hij nodig heeft, en één donatie helpt meer mensen.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>vooral voor</th><th>houdbaar</th></tr></thead><tbody>
<tr><td>rode bloedcellen</td><td>bloedverlies, bloedarmoede</td><td>ongeveer vijf weken, gekoeld</td></tr>
<tr><td>bloedplaatjes</td><td>patiënten die te weinig plaatjes maken, bijvoorbeeld na chemotherapie</td><td>ongeveer een week</td></tr>
<tr><td>plasma</td><td>tekort aan stollingseiwitten, grondstof voor medicijnen</td><td>bevroren tot twee jaar</td></tr></tbody></table></div>
<p>Bloedplaatjes zijn dus het snelst op. Daarom zijn er het hele jaar door donoren nodig, ook als de voorraad rode bloedcellen groot genoeg is.</p>`
  },
  't-vroeger': {
    meer: `<p>Landsteiner deed een eenvoudige proef. Hij nam bloed van zichzelf en van vijf collega's. Van elk scheidde hij de cellen en het serum, het vocht dat overblijft na stolling. Daarna mengde hij elk serum met de cellen van elk van de anderen.</p>
<p>Soms klonterde het, soms niet. In een tabel zag hij een vast patroon met drie groepen. De vierde groep, AB, is zeldzaam en zat niet bij zijn zes proefpersonen. Twee collega's vonden die een jaar later.</p>
<p>Pas veertig jaar later ontdekte hij, met een andere onderzoeker, ook de resusfactor.</p>`
  },

  /* ---------- Erfelijkheid ---------- */
  'e-allelen': {
    snap: `<p>Van elk gen heb je twee allelen: één van je moeder, één van je vader. Bij AB0 kun je kiezen uit drie soorten.</p>
<ul><li><b>Codominant</b>: A en B komen allebei tot uiting. Je ziet ze naast elkaar.</li>
<li><b>Recessief</b>: 0 zie je alleen als er geen A of B naast staat.</li></ul>
<div class="tabelvak"><table><thead><tr><th>genotype</th><th>fenotype (bloedgroep)</th></tr></thead><tbody>
<tr><td>AA of A0</td><td>A</td></tr><tr><td>BB of B0</td><td>B</td></tr><tr><td>AB</td><td>AB</td></tr><tr><td>00</td><td>0</td></tr></tbody></table></div>
<p>Zes genotypen geven dus vier bloedgroepen. Aan bloedgroep A kun je niet zien of iemand AA of A0 heeft.</p>`,
    meer: `<p>Met de suikers begrijp je waarom het zo werkt.</p>
<ul><li><b>A0</b>: het allel A levert een werkend enzym. Eén werkend allel maakt genoeg enzym om alle cellen van suiker A te voorzien. Het kapotte enzym van allel 0 voegt niets toe en haalt niets weg. Daarom is 0 recessief.</li>
<li><b>AB</b>: beide enzymen werken, naast elkaar. Op elke cel komen beide suikers. Daarom zijn A en B codominant.</li></ul>
<p>In Binas en op het examen staan de allelen vaak geschreven als I<sup>A</sup>, I<sup>B</sup> en i.</p>`,
    voorkennis: [{ stap: 'a-suiker', tekst: 'Stap: Een suiker verschil', waarom: 'Daar staat welk enzym bij welk allel hoort.' }]
  },
  'e-kruising': {
    snap: `<p>Een kruising werk je altijd in dezelfde vier stappen uit. Een voorbeeld met andere ouders: moeder A0 en vader AB.</p>
<ol><li><b>Geslachtscellen.</b> Elke ouder geeft één van zijn twee allelen door. Moeder: A of 0. Vader: A of B.</li>
<li><b>Schema.</b></li></ol>
<div class="tabelvak"><table><thead><tr><th></th><th>A (vader)</th><th>B (vader)</th></tr></thead><tbody>
<tr><th>A (moeder)</th><td>AA</td><td>AB</td></tr><tr><th>0 (moeder)</th><td>A0</td><td>B0</td></tr></tbody></table></div>
<ol start="3"><li><b>Genotype → fenotype.</b> AA en A0 geven groep A, AB geeft AB, B0 geeft B.</li>
<li><b>Tellen.</b> A: 2 van de 4 = 50%. AB: 25%. B: 25%. Groep 0 kan niet.</li></ol>
<p>Elk vakje is 25%. Geven twee vakjes dezelfde bloedgroep, dan tel je ze op.</p>`,
    meer: `<p>De kans geldt voor elk kind opnieuw. Vier kinderen krijgen dus niet netjes de vier vakjes. Het is als vier keer gooien met een dobbelsteen: de uitkomst van de vorige worp telt niet mee.</p>
<p>Bloedgroepen zijn vroeger gebruikt bij twijfel over het vaderschap. Daarmee kun je een man alleen <b>uitsluiten</b>, nooit aanwijzen. Heel veel mannen hebben dezelfde bloedgroep.</p>
<p>Tegenwoordig gebruikt men een DNA-profiel. Dat is bij elk mens anders.</p>`,
    voorkennis: [{ naar: '../dna-kopieren/index.html', tekst: 'DNA kopiëren en lezen', waarom: 'Daar zie je hoe een DNA-profiel wordt gemaakt en hoe je er verwantschap mee aantoont.' }]
  },
  'e-resus': {
    snap: `<p>Bij resus zijn er twee allelen: D (positief, dominant) en d (negatief, recessief). DD en Dd zijn resuspositief, dd is resusnegatief.</p>
<p>De twee genen erven los van elkaar over. Reken ze daarom <b>apart</b> uit en vermenigvuldig de kansen.</p>
<p>Een voorbeeld. Moeder A0 en Dd, vader AB en dd. Hoe groot is de kans op een kind met AB negatief?</p>
<p class="uh-som">AB0: kans op AB = 25% (zie het schema bij de vorige stap)<br>resus: Dd × dd geeft Dd of dd, dus kans op dd = 50%<br>samen: 0,25 × 0,50 = 0,125 = 12,5%</p>`,
    meer: `<p>Waarom erven ze onafhankelijk over? Bij de meiose gaan de chromosomen van elk paar uit elkaar. Welk chromosoom van paar 1 naar een geslachtscel gaat, heeft geen invloed op welk chromosoom van paar 9 erbij komt.</p>
<p>Liggen twee genen dicht bij elkaar op <b>hetzelfde</b> chromosoom, dan gaan ze meestal samen naar dezelfde geslachtscel. Die genen heten <b>gekoppeld</b>. Dan mag je de kansen niet zomaar vermenigvuldigen.</p>
<p>Het gen voor AB0 ligt op chromosoom 9, dat voor antigeen D op chromosoom 1.</p>`,
    voorkennis: [{ stap: 'e-kruising', tekst: 'Stap: Vier mogelijkheden', waarom: 'Daar staat hoe je één kruising in vier stappen uitwerkt.' }]
  },

  /* ---------- Resus en zwangerschap ---------- */
  'r-eerste': {
    snap: `<p>Zet de gebeurtenissen op een tijdlijn. Kijk vooral wanneer het anti-D komt: vóór of na de geboorte?</p>
<div data-uh-anim="resus-tijdlijn"></div>
<p>De weken en aantallen in de tijdlijn zijn een voorbeeld. De volgorde is steeds dezelfde:</p>
<ol><li><b>Tijdens de zwangerschap</b> blijven het bloed van moeder en kind gescheiden. In de placenta gaan alleen stoffen over, geen cellen.</li>
<li><b>Bij de geboorte</b> laat de placenta los. Er scheuren bloedvaatjes. Rode bloedcellen van het kind komen in het bloed van de moeder.</li>
<li><b>In de weken daarna</b> herkent haar afweer antigeen D als vreemd. B-cellen delen. Er komen plasmacellen, die anti-D maken, en geheugencellen.</li></ol>
<p>Het risico bestaat alleen bij deze combinatie: moeder resusnegatief, kind resuspositief. Het kind heeft D dan van de vader.</p>`,
    meer: `<p>De geboorte is het bekendste moment, maar niet het enige. Ook bij een miskraam, een val op de buik of een punctie van het vruchtwater kan bloed van het kind bij de moeder komen. In die gevallen krijgt een resusnegatieve vrouw ook een prik.</p>
<p>Er is maar heel weinig bloed nodig. Minder dan een milliliter is genoeg om de afweer op gang te brengen.</p>
<p>De geheugencellen blijven tientallen jaren bestaan. Een volgende zwangerschap kan dus ook veel later nog gevolgen hebben.</p>`,
    voorkennis: [{ ...AFWEER, waarom: 'Daar zie je hoe na een eerste contact plasmacellen en geheugencellen ontstaan.' }]
  },
  'r-volgend': {
    snap: `<p>Bij het tweede resuspositieve kind is de situatie anders. De geheugencellen zijn er al.</p>
<div data-uh-anim="resus-tijdlijn"></div>
<p>De tijdlijn begint bij het eerste kind. Het tweede kind komt in de tweede helft. De weken en aantallen zijn een voorbeeld.</p>
<ol><li>Tijdens de zwangerschap lekt er soms een heel klein beetje bloed van het kind naar de moeder.</li>
<li>De geheugencellen herkennen antigeen D meteen. Dit is een tweede contact: de reactie is snel en sterk.</li>
<li>Er komt veel anti-D in het bloed van de moeder.</li>
<li>De placenta geeft deze antistoffen door aan het kind.</li>
<li>In het kind binden ze aan de rode bloedcellen. Die worden opgeruimd.</li></ol>
<p>De moeder zelf merkt niets. Zij heeft geen antigeen D.</p>`,
    meer: `<p>Waarom laat de placenta antistoffen door? Dat is geen fout. Cellen van de placenta hebben een receptor die IgG vastpakt en naar het bloed van het kind brengt.</p>
<p>Zo krijgt een baby de antistoffen van de moeder mee tegen alle ziekten die zij heeft gehad of waartegen zij is ingeënt. Die beschermen het kind de eerste maanden, tot de eigen afweer op gang is.</p>
<p>De placenta kan geen onderscheid maken tussen nuttige IgG en anti-D. Alles van die klasse gaat mee.</p>`,
    voorkennis: [{ stap: 'r-eerste', tekst: 'Stap: Het eerste kind', waarom: 'Daar staat waar de geheugencellen vandaan komen.' }]
  },
  'r-voorkomen': {
    snap: `<p>Het klinkt vreemd: een prik met anti-D om anti-D te voorkomen. Het verschil zit in wie de antistof maakt.</p>
<ol><li>De antistoffen uit de prik binden aan de rode bloedcellen van het kind in het bloed van de moeder.</li>
<li>Macrofagen ruimen die cellen snel op.</li>
<li>De B-cellen van de moeder komen antigeen D daardoor niet tegen. Ze worden niet aangezet.</li>
<li>Er ontstaan dus <b>geen geheugencellen</b>.</li></ol>
<p>De antistoffen uit de prik worden binnen enkele maanden afgebroken. Er blijft niets achter. Bij een volgende zwangerschap is een nieuwe prik nodig.</p>`,
    meer: `<p>In Nederland wordt bij elke zwangere de bloedgroep bepaald. Is zij resusnegatief, dan wil je weten of het kind resuspositief is.</p>
<p>Dat kan zonder het kind aan te raken. In het bloedplasma van de moeder zweven kleine stukjes DNA van het kind, afkomstig uit de placenta. Het laboratorium zoekt daarin naar het gen voor antigeen D. De moeder heeft dat gen zelf niet. Wordt het gevonden, dan is het van het kind.</p>
<p>Alleen bij een resuspositief kind krijgt de moeder de prik: rond week 30 en nog eens na de geboorte.</p>`,
    voorkennis: [{ ...AFWEER, waarom: 'Daar staat het verschil tussen actieve en passieve immunisatie.' }]
  },

  /* ---------- Transplantatie ---------- */
  'x-hla': {
    snap: `<p>HLA is een groep eiwitten op het membraan van bijna al je cellen. Zie het als een pasje: "deze cel is van mij".</p>
<p>Waarom verschilt het zo sterk tussen mensen?</p>
<ul><li>Er zijn meerdere genen voor HLA.</li>
<li>Van elk gen bestaan honderden tot duizenden allelen.</li>
<li>Jij hebt van elk gen twee allelen.</li></ul>
<p>Het aantal mogelijke combinaties is enorm. De kans dat een willekeurige ander precies jouw combinatie heeft, is heel klein.</p>
<p>Bij rode bloedcellen was het simpel: een paar antigenen, een paar groepen. Bij weefsel zijn er bijna evenveel "groepen" als mensen.</p>`,
    meer: `<p>De HLA-genen liggen vlak naast elkaar op chromosoom 6. Ze erven daarom samen over, als één pakket. Je krijgt één pakket van je moeder en één van je vader.</p>
<p>Noem de pakketten van de moeder m1 en m2, die van de vader v1 en v2. Een kind krijgt m1 of m2, en v1 of v2. Er zijn dus vier combinaties. Een broer of zus heeft met kans 1 op 4 dezelfde combinatie als jij.</p>
<p>Daarom zoekt een arts eerst in de familie. Lukt dat niet, dan zoekt hij in een wereldwijd bestand met miljoenen vrijwillige donoren.</p>`
  },
  'x-afstoting': {
    snap: `<p>Je afweer kan niet weten dat een nieuw orgaan goed bedoeld is. Hij ziet alleen cellen met een onbekend pasje.</p>
<ol><li>T-cellen controleren het HLA van elke cel die ze tegenkomen.</li>
<li>Het HLA op het nieuwe orgaan is anders dan dat van de ontvanger.</li>
<li>De T-cellen behandelen die cellen als besmet: ze delen en vallen aan.</li>
<li>Cel na cel gaat dood. Het orgaan werkt steeds slechter.</li></ol>
<p>Hoe meer het HLA van donor en ontvanger op elkaar lijkt, hoe zwakker de aanval.</p>`,
    meer: `<p>Artsen onderscheiden drie soorten afstoting, naar het moment.</p>
<div class="tabelvak"><table><thead><tr><th>soort</th><th>wanneer</th><th>door</th></tr></thead><tbody>
<tr><td>hyperacuut</td><td>binnen minuten tot uren</td><td>antistoffen die de ontvanger al had</td></tr>
<tr><td>acuut</td><td>na dagen tot weken</td><td>T-cellen die het vreemde HLA leren kennen</td></tr>
<tr><td>chronisch</td><td>na maanden tot jaren</td><td>een langzame reactie die de bloedvaten van het orgaan vernauwt</td></tr></tbody></table></div>
<p>De eerste soort is te voorkomen door vooraf te testen. De tweede is goed te behandelen met medicijnen. De derde is de reden dat een donororgaan niet altijd een leven lang meegaat.</p>`,
    voorkennis: [{ ...AFWEER, waarom: 'Daar zie je hoe T-cellen via MHC een besmette cel herkennen. HLA is het MHC van de mens.' }]
  },
  'x-tcel': { geen: 'Kijkopdracht bij een foto. Hoe de T-cel het orgaan aanvalt, staat in de stap ervoor.' },
  'x-remmen': {
    snap: `<p>De medicijnen maken geen onderscheid. Ze remmen niet alleen de T-cellen die het orgaan aanvallen, maar alle T-cellen.</p>
<div class="tabelvak"><table><thead><tr><th>te weinig medicijn</th><th>te veel medicijn</th></tr></thead><tbody>
<tr><td>T-cellen vallen het orgaan aan</td><td>T-cellen ruimen ook virussen niet meer op</td></tr>
<tr><td>afstoting</td><td>infecties</td></tr></tbody></table></div>
<p>De arts zoekt de dosis ertussenin. Daarvoor wordt regelmatig bloed geprikt.</p>
<p>De medicijnen zijn elke dag nodig, een leven lang. Het orgaan blijft voor de afweer altijd vreemd.</p>`,
    meer: `<p>Een bekend medicijn tegen afstoting grijpt in op het signaal in de T-cel. Een T-cel die een antigeen herkent, maakt een signaalstof die hem zelf en zijn buren laat delen. Het medicijn blokkeert de aanmaak van die signaalstof. De T-cel herkent het orgaan nog wel, maar vermenigvuldigt zich niet.</p>
<p>T-cellen ruimen ook cellen op die in een tumorcel veranderen. Mensen die deze medicijnen lang slikken, hebben daardoor een grotere kans op sommige soorten kanker, vooral huidkanker. Zij worden daar extra op gecontroleerd.</p>`
  },
  'x-stamcellen': {
    snap: `<p>Bij een orgaan krijg je een stuk weefsel. Bij stamcellen krijg je de <b>fabriek</b> van bloed en afweer.</p>
<ol><li>Eerst wordt het eigen beenmerg van de patiënt uitgeschakeld, met chemotherapie of bestraling.</li>
<li>De stamcellen van de donor gaan via het bloed naar het beenmerg.</li>
<li>Daar maken ze alle bloedcellen opnieuw: rode, witte en plaatjes.</li></ol>
<p>De richting van het gevaar draait daardoor om.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>orgaan</th><th>stamcellen</th></tr></thead><tbody>
<tr><td>wie valt aan</td><td>afweer van de ontvanger</td><td>afweer van de donor</td></tr>
<tr><td>wat wordt aangevallen</td><td>het orgaan</td><td>het lichaam van de ontvanger</td></tr></tbody></table></div>`,
    meer: `<p>Stamcellen werden vroeger met een naald uit het bekken gehaald. Nu krijgt de donor meestal een paar dagen een groeifactor. Daardoor komen stamcellen in het bloed. Een apparaat filtert ze eruit en geeft de rest van het bloed terug.</p>
<p>Ook het bloed in een navelstreng bevat veel stamcellen. Het wordt na een geboorte soms ingevroren voor later gebruik.</p>
<p>De aanval van donorcellen heeft soms een voordeel. Bij leukemie ruimen de T-cellen van de donor ook de laatste kankercellen van de patiënt op.</p>`,
    voorkennis: [{ stap: 'x-afstoting', tekst: 'Stap: Afstoting', waarom: 'Daar staat de gewone richting: de ontvanger valt het orgaan aan.' }]
  },
  'x-arts': {
    snap: `<p>De arts werkt een lijst af, van grof naar fijn.</p>
<ol><li><b>AB0.</b> De antigenen A en B zitten ook op de cellen van organen. De regel is dezelfde als bij rode bloedcellen.</li>
<li><b>HLA.</b> Hoe meer overeenkomst, hoe kleiner de kans op afstoting.</li>
<li><b>Kruisproef.</b> De laatste controle, vlak voor de operatie.</li></ol>
<p>Waarom is stap 3 nodig als stap 1 en 2 goed zijn? Iemand kan al antistoffen tegen vreemd HLA hebben, door een eerdere transplantatie, een bloedtransfusie of een zwangerschap. Dat zie je niet aan het weefseltype. Je ziet het alleen door te testen.</p>`,
    meer: `<p>Er zijn veel meer patiënten dan organen. Wie krijgt de nier die vannacht beschikbaar komt? In Nederland en zeven andere landen beslist één organisatie dat, met een computerprogramma.</p>
<p>Het programma telt punten: voor de overeenkomst in HLA, de wachttijd, de afstand tussen donor en ontvanger en de leeftijd. Kinderen krijgen extra punten. Wie de meeste punten heeft, wordt gebeld.</p>
<p>Een nier kan ook van een levende donor komen. Je kunt met één nier leven. Dan is er tijd om alles vooraf rustig te testen.</p>`
  },

  vervolg: [
    { naar: '../afweer/index.html', tekst: 'Afweer', waarom: 'Daar zie je de hele afweer: van fagocyt tot geheugencel, en wat er misgaat bij allergie en auto-immuunziekten.' },
    { naar: '../haarvaten/index.html', tekst: 'Haarvaten, lymfe en stolling', waarom: 'Daar zie je wat stollen is. Dat is iets anders dan het klonteren uit dit lab.' },
    { naar: '../dna-naar-eiwit/index.html', tekst: 'Van DNA naar eiwit', waarom: 'Daar volg je de weg van een allel naar een enzym.' }
  ]
};
