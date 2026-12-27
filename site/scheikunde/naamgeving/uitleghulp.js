/* Organische naamgeving — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js.
   De voorbeelden hebben meestal zeven of acht C-atomen: de oefenvragen gebruiken kortere ketens. */
import { vingerAnimatie } from './vinger.js';
import { spiegelAnimatie } from './spiegelbeeld.js';
/* Animaties (issue #2266, ronde 6) */
vingerAnimatie('vinger');
spiegelAnimatie('spiegelbeeld');

export const HULP = {
  'a-structuur': {
    snap: `<p>Zie de bindingen als handen. Elk atoom moet precies al zijn handen kwijt.</p>
<div class="tabelvak"><table><thead><tr><th>atoom</th><th>handen</th></tr></thead><tbody>
<tr><td>C</td><td>4</td></tr><tr><td>N</td><td>3</td></tr><tr><td>O</td><td>2</td></tr><tr><td>H en halogenen</td><td>1</td></tr></tbody></table></div>
<p>Zo teken je een structuur.</p>
<ol><li>Teken eerst de C-atomen aan elkaar.</li><li>Zet de andere groepen erop.</li>
<li>Vul elk C-atoom aan met H tot het vier streepjes heeft.</li></ol>
<p>Controleer elk C-atoom apart. Een C met drie of vijf streepjes is altijd fout. Een dubbele binding telt als twee.</p>`,
    meer: `<p>Er zijn kortere manieren om hetzelfde te tekenen. Neem hexaan.</p>
<ul><li><b>Verkort:</b> CH₃–CH₂–CH₂–CH₂–CH₂–CH₃. De H-atomen staan naast hun C.</li>
<li><b>Zaagtand:</b> alleen een zigzaglijn. Elk knikpunt en elk uiteinde is een C. De H-atomen laat je weg.</li></ul>
<p>In de zaagtand zie je beter hoe het molecuul er echt uitziet. Rond elk C-atoom staan de bindingen niet onder hoeken van 90°, maar van ongeveer 109°. Een keten is dus nooit recht.</p>
<p>Op papier maakt het niet uit of je een groep boven of onder tekent. Alleen wat aan wat vastzit, telt.</p>`,
    voorkennis: [{ naar: '../bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar staat wat een atoombinding en covalentie zijn.' }]
  },
  'a-alkanen': {
    snap: `<p>De naam heeft twee delen: hoeveel C-atomen, en wat voor stof.</p>
<p class="uh-som">oct + aan = 8 C-atomen, alleen enkele bindingen</p>
<p>De stammen vanaf vijf lijken op Griekse telwoorden: een pentagon heeft vijf hoeken, een octopus acht armen. De eerste vier (meth, eth, prop, but) moet je uit je hoofd leren.</p>
<p>Waarom 2n + 2 H-atomen? Elk C-atoom in de keten draagt er twee. De twee uiteinden dragen er elk nog één extra. Voor octaan:</p>
<p class="uh-som">8 × 2 + 2 = 18 → C₈H₁₈</p>`,
    meer: `<p>Alkanen vormen een <b>homologe reeks</b>: elke volgende heeft precies één CH₂ meer. Hun eigenschappen veranderen daardoor heel regelmatig.</p>
<div class="tabelvak"><table><thead><tr><th>aantal C</th><th>gebruik</th></tr></thead><tbody>
<tr><td>1 tot 4</td><td>gas: aardgas, campinggas</td></tr><tr><td>5 tot 10</td><td>vloeistof: benzine</td></tr>
<tr><td>10 tot 20</td><td>vloeistof: kerosine, diesel</td></tr><tr><td>meer dan&nbsp;20</td><td>vast: kaarsvet, asfalt</td></tr></tbody></table></div>
<p>Een langere keten heeft meer contact met zijn buren. De vanderwaalsbinding wordt sterker en het kookpunt hoger. Een raffinaderij gebruikt dat om aardolie in delen te splitsen.</p>`
  },
  'a-vertakt': {
    snap: `<p>Een voorbeeld met een langere keten:</p>
<p class="uh-som">CH₃–CH₂–CH₂–CH₂–CH(CH₃)–CH₂–CH₂–CH₃</p>
<ol><li><b>Hoofdketen.</b> Tel door: 8 C-atomen. De stam is octaan.</li>
<li><b>Zijgroep.</b> Tussen haakjes staat CH₃: een methylgroep. Die telt niet mee in de keten.</li>
<li><b>Nummeren.</b> Van links zit de groep op C5, van rechts op C4. Je kiest de laagste: 4.</li>
<li><b>Naam.</b> 4-methyloctaan.</li></ol>
<p>Probeer dus altijd <b>beide</b> kanten. Het molecuul heeft geen voor- of achterkant: dezelfde stof kan ook omgekeerd op papier staan.</p>`,
    meer: `<p>Waarom zijn er zulke strenge regels? Een naam moet maar op één manier te lezen zijn. Een chemicus in Japan moet uit de naam precies dezelfde stof kunnen tekenen als jij.</p>
<p>De regels komen van een internationale organisatie, de IUPAC. Daarvoor kregen stoffen een naam naar hun vindplaats of geur. Van die oude namen zijn er veel gebleven: isobutaan, aceton, mierenzuur.</p>
<p>Vertakken verandert ook de eigenschappen. Vertakte alkanen branden rustiger in een motor. Het octaangetal van benzine is genoemd naar een sterk vertakt alkaan met acht C-atomen.</p>`
  },
  'a-langste': {
    snap: `<p>Zet je vinger op een uiteinde en loop naar een ander uiteinde, zonder een C over te slaan. Doe dat voor elk paar uiteinden. De langste route is de hoofdketen, ook als die een bocht maakt.</p>
<p>Een voorbeeld:</p>
<p class="uh-som">CH₃–CH(C₂H₅)–CH₂–CH₂–CH₂–CH₂–CH₃</p>
<ul><li>Rechtdoor: 7 C-atomen.</li>
<li>Beginnen in de zijtak: 2 van C₂H₅, dan nog 6. Samen 8.</li></ul>
<div data-uh-anim="vinger"></div>
<p>De hoofdketen is dus octaan. De CH₃ links is nu de zijgroep. Geteld vanaf de zijtak zit die op C3: 3-methyloctaan, en niet 2-ethylheptaan.</p>`,
    meer: `<p>Je kunt een fout zien zonder de structuur te tekenen.</p>
<div class="tabelvak"><table><thead><tr><th>zijgroep</th><th>kan nooit op</th></tr></thead><tbody>
<tr><td>methyl</td><td>C1</td></tr><tr><td>ethyl</td><td>C1 of C2</td></tr><tr><td>propyl</td><td>C1, C2 of C3</td></tr></tbody></table></div>
<p>Zit de zijgroep dichter bij het eind dan hij lang is, dan is de route door de zijgroep langer. Dat geldt aan beide kanten van de keten, en alleen als er geen karakteristieke groep is die de hoofdketen bepaalt.</p>
<p>Zijn er twee routes die even lang zijn? Kies dan de route met de <b>meeste</b> zijgroepen. De zijgroepen zijn dan kleiner en makkelijker te benoemen.</p>`,
    voorkennis: [{ stap: 'a-vertakt', tekst: 'Stap: Vertakte alkanen', waarom: 'Daar staan de vier stappen van een naam.' }]
  },
  'a-meer': {
    snap: `<p>Er zijn drie dingen te regelen. Doe ze in deze volgorde.</p>
<ol><li><b>Nummeren.</b> Schrijf van beide kanten alle nummers op en vergelijk ze één voor één.</li>
<li><b>Tellen.</b> Twee keer methyl wordt dimethyl. Elke groep krijgt een eigen nummer, ook als ze op hetzelfde C-atoom zitten.</li>
<li><b>Alfabet.</b> Kijk naar de naam van de groep zelf, niet naar di of tri.</li></ol>
<p>Een voorbeeld: octaan met twee methylgroepen op C2 en een ethylgroep op C5. Van de andere kant zijn de nummers 4, 7 en 7.</p>
<p class="uh-som">2,2,5 is bij het eerste getal lager dan 4,7,7<br>ethyl (e) komt vóór dimethyl (m)<br>5-ethyl-2,2-dimethyloctaan</p>`,
    meer: `<p>"Zo laag mogelijk" gaat over het <b>eerste verschil</b>, niet over de som. Dat gaat vaak mis.</p>
<p>Neem decaan met drie methylgroepen. Van links zitten ze op 2, 7 en 8, van rechts op 3, 4 en 9.</p>
<ul><li>som van links: 17</li><li>som van rechts: 16</li></ul>
<p>Toch is 2,7,8-trimethyldecaan goed. Het eerste getal is 2 tegen 3, en daarmee is de keuze gemaakt.</p>
<p>De schrijfwijze ligt ook vast. Tussen twee getallen komt een komma, tussen een getal en een letter een streepje. De laatste zijgroep schrijf je vast aan de stam.</p>`,
    voorkennis: [{ stap: 'a-langste', tekst: 'Stap: De langste keten', waarom: 'Daar staat hoe je eerst de juiste hoofdketen vindt.' }]
  },
  'a-alkenen': {
    snap: `<p>Bij een alkeen verandert de uitgang en komt er een nummer bij. Dat nummer zegt <b>tussen welke</b> C-atomen de dubbele binding zit. Je noemt alleen het laagste van de twee.</p>
<p>Een voorbeeld:</p>
<p class="uh-som">CH₃–CH₂–CH=CH–CH₂–CH₂–CH₂–CH₃</p>
<ul><li>Van links zit hij tussen C3 en C4: nummer 3.</li><li>Van rechts tussen C5 en C6: nummer 5.</li></ul>
<p>Je kiest 3: oct-3-een.</p>
<p>Waarom twee H-atomen minder dan het alkaan? Voor de extra binding heeft elk van de twee C-atomen een hand nodig. Die hand kan geen H meer vasthouden.</p>`,
    meer: `<p>Op een pakje margarine staat <b>omega-3</b>. Dat is ook een nummer van een dubbele binding, maar andersom geteld.</p>
<p>Een vetzuur is een lange keten met aan één kant een zuurgroep. In een systematische naam is dat C1. Voor je lichaam is juist het andere uiteinde van belang. Voedingsdeskundigen tellen daarom vanaf het laatste C-atoom, de omega. Bij een omega-3-vetzuur begint de eerste dubbele binding bij het derde C-atoom van dat eind.</p>
<p>Je lichaam kan op die plek zelf geen dubbele binding maken. Daarom moeten deze vetzuren in je eten zitten.</p>`
  },
  'a-alkynen': {
    snap: `<p>Een alkyn werkt net als een alkeen. Alleen de uitgang is anders: <b>-yn</b>.</p>
<p>Tel de H-atomen met handen. Bij C≡C gebruikt elk C-atoom drie handen voor de ander. Er is er nog maar één over.</p>
<p class="uh-som">CH₃–C≡C–CH₂–CH₂–CH₂–CH₂–CH₃</p>
<p>De drievoudige binding begint van links bij C2: oct-2-yn. H-atomen: 3 + 2 + 2 + 2 + 2 + 3 = 14, dus C₈H₁₄. Dat klopt met 2 × 8 − 2.</p>
<p>Zie je een H te veel, controleer dan de C-atomen van de drievoudige binding. Die hebben er hooguit één.</p>`,
    meer: `<p>De formule C<sub>n</sub>H<sub>2n−2</sub> past niet alleen bij alkynen. Elke extra binding én elke ring kost twee H-atomen. Bij vier H-atomen minder dan het alkaan kan het dus zijn:</p>
<ul><li>één drievoudige binding,</li><li>twee dubbele bindingen,</li><li>een ring met een dubbele binding.</li></ul>
<p>Chemici noemen dat het aantal <b>onverzadigdheden</b>. Zo weet je uit alleen een molecuulformule al veel over de bouw.</p>
<p>Rond C≡C staan de bindingen in een rechte lijn, met hoeken van 180°. Een drievoudige binding in een kleine ring kan daarom bijna niet.</p>`,
    voorkennis: [{ stap: 'a-alkenen', tekst: 'Stap: Alkenen', waarom: 'Daar staat hoe je een meervoudige binding nummert.' }]
  },
  'a-halogeen': {
    snap: `<p>Een halogeen is voor de naam gewoon een zijgroep, net als methyl. Er is geen aparte regel nodig.</p>
<p>Een voorbeeld:</p>
<p class="uh-som">CH₂I–CH₂–CH₂–CHF–CH₃</p>
<ol><li>Van links: I op 1, F op 4. Nummers 1 en 4.</li><li>Van rechts: F op 2, I op 5. Nummers 2 en 5.</li>
<li>1 is lager dan 2, dus links beginnen.</li><li>Nu pas het alfabet: fluor vóór jood.</li></ol>
<p class="uh-som">4-fluor-1-joodpentaan</p>
<p>De nummers hoeven dus niet op volgorde te staan. Het alfabet bepaalt alleen wat je het eerst <b>opschrijft</b>. Het beslist over de nummering pas als beide kanten precies gelijk zijn.</p>`,
    meer: `<p>Met deze regels lees je ook moeilijke namen. Het vroegere narcosemiddel halothaan heet systematisch:</p>
<p class="uh-som">2-broom-2-chloor-1,1,1-trifluorethaan</p>
<p>Twee C-atomen, op C1 drie F, op C2 een Br en een Cl. Voor de laatste hand van C2 blijft één H over.</p>
<p>De binding tussen C en een halogeen verschilt sterk. C–F is een van de sterkste enkele bindingen in de koolstofchemie. Stoffen met veel C–F, de PFAS, breken in de natuur bijna niet af. C–I is juist zwak en laat makkelijk los. Daarom worden joodalkanen veel gebruikt om andere stoffen te maken.</p>`,
    voorkennis: [{ stap: 'a-meer', tekst: 'Stap: Meer zijgroepen', waarom: 'Daar staan de regels voor nummeren en alfabet.' }]
  },

  /* ---------- Karakteristieke groepen ---------- */
  'k-groepen': {
    snap: `<p>Tot nu toe was de langste keten de baas. Zit er een karakteristieke groep in, dan is <b>die groep</b> de baas.</p>
<ol><li>Zoek de karakteristieke groep. Die bepaalt de uitgang.</li>
<li>Neem de langste keten waar die groep aan zit, ook als er elders een langere is.</li>
<li>Nummer vanaf de kant waar de groep het dichtst bij zit.</li></ol>
<p>Een voorbeeld: HO–CH₂–CH(C₃H₇)–CH₂–CH₂–CH₂–CH₂–CH₃.</p>
<p>De langste keten van allemaal loopt door de propylgroep en telt 9 C-atomen. Maar daar zit het C-atoom met OH niet in. De keten met OH heeft er 7. De naam: 2-propylheptaan-1-ol.</p>`,
    meer: `<p>Waarom krijgt zo'n groepje van een paar atomen zoveel aandacht? Het lange stuk met C en H doet meestal weinig. De bindingen zijn sterk en apolair. De karakteristieke groep heeft een O of N, met vrije elektronenparen en polaire bindingen. Daar valt een ander deeltje aan.</p>
<p>Stoffen met dezelfde groep reageren daarom op dezelfde manier, hoe lang de keten ook is. Leer je één reactie van een alkanol, dan ken je die van alle alkanolen.</p>
<p>De naam vertelt je dus niet alleen hoe de stof eruitziet, maar ook wat je ervan kunt verwachten.</p>`,
    voorkennis: [{ stap: 'a-langste', tekst: 'Stap: De langste keten', waarom: 'Daar staat hoe je alle routes in een molecuul nagaat.' }]
  },
  'k-alkanolen': {
    snap: `<p>Bouw de naam op in blokjes.</p>
<p class="uh-som">octaan + 3 + ol = octaan-3-ol</p>
<p>Het nummer staat vlak vóór het deel waar het bij hoort. Bij -ol zegt het op welk C-atoom de OH-groep zit.</p>
<p>Bij twee OH-groepen schrijf je beide nummers op en gebruik je -diol.</p>
<p class="uh-som">HO–CH₂–CH₂–CH(OH)–CH₂–CH₂–CH₂–CH₂–CH₃<br>octaan-1,3-diol</p>
<p>Let op de haakjes. (OH) midden in een keten betekent: deze groep zit als zijtak aan de C ervoor. De keten zelf loopt erna gewoon door.</p>`,
    meer: `<p>De plek van de OH-groep maakt voor de chemie veel uit. Kijk naar het C-atoom waar OH aan zit. Hoeveel andere C-atomen zitten daaraan vast?</p>
<div class="tabelvak"><table><thead><tr><th>andere C-atomen</th><th>soort alkanol</th></tr></thead><tbody>
<tr><td>0 of 1</td><td>primair</td></tr><tr><td>2</td><td>secundair</td></tr><tr><td>3</td><td>tertiair</td></tr></tbody></table></div>
<p>Alkanolen met één, twee of drie OH-groepen verschillen ook. Meer OH-groepen geven meer waterstofbruggen. Glycerol heeft er drie en is daardoor stroperig, mengt goed met water en houdt je huid vochtig. Het zit in veel crèmes.</p>`,
    voorkennis: [{ stap: 'k-groepen', tekst: 'Stap: Karakteristieke groepen', waarom: 'Daar staat hoe de groep de hoofdketen en de nummering bepaalt.' }]
  },
  'k-amines': {
    snap: `<p>Een amine benoem je precies zoals een alkanol. Vervang in gedachten NH₂ door OH, en -amine door -ol.</p>
<div class="tabelvak"><table><thead><tr><th>met OH</th><th>met NH₂</th></tr></thead><tbody>
<tr><td>hexaan-2-ol</td><td>hexaan-2-amine</td></tr><tr><td>octaan-1-ol</td><td>octaan-1-amine</td></tr></tbody></table></div>
<p>Je mag een amine zien als ammoniak, NH₃, waarbij één H is vervangen door een koolstofketen.</p>
<p>Ammoniak is een zwakke base. Dat komt door het vrije elektronenpaar op N. In een amine zit dat paar er nog. Daarom is een amine ook een zwakke base.</p>`,
    meer: `<p>Een base reageert met een zuur. Bij een amine:</p>
<p class="uh-som">R–NH₂ + H⁺ → R–NH₃⁺</p>
<p>Het molecuul krijgt een lading. Het verdampt niet meer en lost goed op in water. Zo werkt citroen bij vis: het zuur maakt van de geurende amines een zout, en je ruikt ze niet meer. Je handen wassen met citroensap helpt om dezelfde reden.</p>
<p>Ook veel medicijnen zijn amines. Ze worden vaak als zout geleverd, bijvoorbeeld als hydrochloride. Dat lost beter op en is langer houdbaar. In aminozuren en in de basen van DNA zit ook zo'n stikstofgroep.</p>`,
    voorkennis: [{ stap: 'k-alkanolen', tekst: 'Stap: Alkanolen', waarom: 'Daar staat hoe het plaatsnummer in de naam komt.' }]
  },
  'k-zuren': {
    snap: `<p>De meest gemaakte fout: de C van COOH vergeten. Die <b>telt mee</b> en is C1.</p>
<p>Een voorbeeld:</p>
<p class="uh-som">CH₃–CH₂–CH₂–CH₂–CH(CH₃)–CH₂–CH₂–COOH</p>
<ol><li>Begin te tellen bij COOH: dat is C1.</li><li>Loop door tot het eind: 8 C-atomen. Octaanzuur.</li>
<li>De methylgroep zit op C4.</li></ol>
<p class="uh-som">4-methyloctaanzuur</p>
<p>COOH kan alleen aan het eind van een keten zitten. De C gebruikt al drie handen: twee voor =O en één voor OH. Er is dus nog maar één over. Daarom hoeft er geen nummer bij.</p>`,
    meer: `<p>Er zit een OH in COOH, net als in een alkanol. Toch is het een zuur en een alkanol niet. Waarom?</p>
<p>Als COOH zijn H⁺ afstaat, blijft COO⁻ over. De minlading verdeelt zich over de twee O-atomen. Een uitgesmeerde lading is stabiel, dus het ion ontstaat makkelijk. Bij een alkanol zou de lading helemaal op één O-atoom zitten. Dat is veel ongunstiger.</p>
<p>Veel zuren hebben een oude naam naar de vindplaats. Methaanzuur heet mierenzuur, want mieren spuiten het. Hexaanzuur en octaanzuur heten capronzuur en caprylzuur, naar het Latijnse woord voor geit: ze geven geitenkaas zijn geur.</p>`,
    voorkennis: [{ stap: 'k-groepen', tekst: 'Stap: Karakteristieke groepen', waarom: 'Daar staat waarom de groep de nummering bepaalt.' }]
  },
  'k-esters': {
    snap: `<p>Knip de ester in tweeën bij de O die <b>tussen</b> twee C-atomen zit.</p>
<p class="uh-som">CH₃–CO | O–CH₂–CH₂–CH₂–CH₂–CH₃</p>
<ul><li>De kant met C=O kwam van het zuur. Twee C-atomen: ethaanzuur wordt <b>ethanoaat</b>.</li>
<li>De andere kant kwam van het alkanol. Vijf C-atomen: <b>pentyl</b>.</li></ul>
<p>Het alkanoldeel noem je eerst: pentylethanoaat.</p>
<p>De volgorde in de naam is dus niet altijd de volgorde op papier. Zoek daarom altijd eerst de C met =O. Die hoort bij het zuur en telt daar mee.</p>`,
    meer: `<p>Kleine esters ruiken vaak naar fruit. Pentylethanoaat ruikt naar banaan of peer. In rijp fruit zit een mengsel van tientallen esters. Een fabrikant van snoep gebruikt er soms maar één of twee, en daarom smaakt een banaansnoepje anders dan een banaan.</p>
<p>Waarom ruiken juist esters zo sterk? Ze hebben geen OH-groep meer. De moleculen kunnen onderling geen waterstofbruggen vormen en verdampen dus makkelijk.</p>
<p>Vetten zijn ook esters. Eén molecuul glycerol zit vast aan drie lange zuren. Die zijn te zwaar om te verdampen en ruiken dus niet.</p>`,
    voorkennis: [{ stap: 'k-zuren', tekst: 'Stap: Alkaanzuren', waarom: 'Daar staat dat de C van de zuurgroep meetelt.' }]
  },
  'k-aldehyden': {
    snap: `<p>Beide hebben C=O. Kijk wat er aan die C vastzit.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>aldehyde</th><th>keton</th></tr></thead><tbody>
<tr><td>plek</td><td>eind van de keten</td><td>midden</td></tr>
<tr><td>aan C=O zit</td><td>minstens één H</td><td>twee C⁠-⁠atomen</td></tr>
<tr><td>uitgang</td><td>-al</td><td>-on</td></tr>
<tr><td>met 8 C</td><td>octanal</td><td>octaan⁠-⁠3⁠-⁠on</td></tr></tbody></table></div>
<p>Een aldehyde heeft geen nummer nodig: het eind is altijd C1. Een keton wel, want in het midden zijn meer plekken.</p>
<p>In een verkorte formule herken je een aldehyde aan <b>CHO</b> aan het eind. Dat is geen OH-groep: de O zit dubbel aan C.</p>`,
    meer: `<p>Die ene H maakt een groot verschil. Een aldehyde kan makkelijk verder reageren tot een zuur: tussen C en H komt dan een O-atoom. Een keton heeft geen H op die plek en blijft onder dezelfde omstandigheden heel.</p>
<p>Zo kun je ze ook uit elkaar houden met een proef. Een aldehyde reageert met een oplossing van zilverionen, en er ontstaat een spiegel van zilver op het glas. Een keton doet dat niet.</p>
<p>Veel geuren zijn aldehyden of ketonen: vanille, kaneel, amandel. Ook de meeste suikers hebben in hun open vorm een C=O-groep.</p>`
  },
  'k-twee': {
    snap: `<p>Een molecuul heeft maar één achternaam. De belangrijkste groep levert de uitgang. De andere groep wordt een voornaam: een voorvoegsel met een nummer.</p>
<p>Een voorbeeld:</p>
<p class="uh-som">CH₃–CO–CH₂–CH₂–CH(OH)–CH₂–CH₂–CH₃</p>
<ol><li>Groepen: C=O midden in de keten (keton) en OH (alkanol).</li>
<li>Keton gaat voor alkanol. De uitgang is -on. OH wordt <b>hydroxy</b>.</li>
<li>Nummer vanaf de kant waar het keton het laagst is: C2. OH zit dan op C5.</li></ol>
<p class="uh-som">5-hydroxyoctaan-2-on</p>
<p>Alleen de belangrijkste groep telt bij de keuze van de kant.</p>`,
    meer: `<p>De bekendste stoffen met twee groepen zijn de <b>aminozuren</b>. Ze hebben een NH₂-groep en een COOH-groep, allebei bij hetzelfde C-atoom. Zuur gaat voor, dus de naam eindigt op -zuur en begint met amino.</p>
<p>Juist die twee groepen maken eiwitten mogelijk. De zuurgroep van het ene aminozuur koppelt aan de aminogroep van het volgende. Dan is er aan beide kanten nog een groep over om verder te gaan. Zo ontstaan ketens van honderden aminozuren.</p>
<p>Een ezelsbruggetje voor de volgorde: hoe meer bindingen het C-atoom met O heeft, hoe belangrijker de groep. Zuur en ester 3, aldehyde en keton 2, alkanol 1.</p>`,
    voorkennis: [{ stap: 'k-groepen', tekst: 'Stap: Karakteristieke groepen', waarom: 'Daar staat hoe één groep de naam bepaalt.' }]
  },

  /* ---------- Stereo-isomerie ---------- */
  's-cistrans': {
    snap: `<p>Leg twee potloden naast elkaar en zet ze met twee elastiekjes aan elkaar vast. Je kunt het ene niet meer om het andere draaien. Zo werkt C=C. Met één elastiekje, een enkele binding, kan het wel.</p>
<p>Controleer daarna elk C-atoom van C=C apart: zitten er twee <b>verschillende</b> dingen aan?</p>
<ul><li>Oct-3-een: aan C3 zitten H en C₂H₅, aan C4 zitten H en C₄H₉. Twee keer ja: er is een cis- en een trans-vorm.</li>
<li>2-methyloct-2-een: aan C2 zitten CH₃ en CH₃. Gelijk, dus nee.</li></ul>
<p>Is het antwoord aan één kant nee, dan ben je klaar. Omwisselen van twee gelijke groepen verandert niets.</p>`,
    meer: `<p>De vorm heeft grote gevolgen. In plantaardige olie zijn de dubbele bindingen bijna altijd <b>cis</b>. De keten krijgt een knik. Geknikte ketens stapelen slecht, en olie blijft vloeibaar. Bij <b>trans</b> is de keten bijna recht. Transvetten stapelen goed, zijn bij kamertemperatuur vast en zijn slecht voor je bloedvaten.</p>
<p>Je kunt er zelfs mee zien. In je netvlies zit een molecuul met een cis-binding. Een lichtdeeltje levert precies genoeg energie om die binding even te openen. Het molecuul draait naar trans en wordt recht. Die verandering van vorm is het begin van een signaal naar je hersenen.</p>`
  },
  's-spiegel': {
    snap: `<p>Zoek een C-atoom met vier enkele bindingen. Schrijf op wat eraan zit, en kijk daarbij naar de <b>hele</b> groep, niet alleen naar het eerste atoom.</p>
<ul><li>Octaan-3-ol, C3: H, OH, C₂H₅ en C₅H₁₁. Vier verschillende: asymmetrisch.</li>
<li>Heptaan-4-ol, C4: H, OH, C₃H₇ en C₃H₇. Twee gelijke: niet asymmetrisch.</li></ul>
<p>Waarom vier verschillende? Alleen dan is het spiegelbeeld een ander molecuul. Kijk maar.</p>
<div data-uh-anim="spiegelbeeld"></div>
<p>Drie soorten C-atomen kun je meteen overslaan: CH₃, CH₂ en elke C met een dubbele binding. Die hebben nooit vier verschillende groepen.</p>
<p>Bij twijfel: kun je het molecuul door het midden in twee gelijke helften verdelen, dan ligt daar geen asymmetrisch C-atoom.</p>`,
    meer: `<p>Spiegelbeelden hebben hetzelfde smeltpunt, kookpunt en dezelfde kleur. Je merkt pas verschil als ze iets tegenkomen dat zelf links- of rechtshandig is. Een linkerhand past wel in een linkerhandschoen, maar niet in een rechter.</p>
<p>Je lichaam zit vol met zulke handschoenen: enzymen en receptoren. De stof carvon heeft twee spiegelbeelden. Het ene ruikt naar munt, het andere naar karwij.</p>
<p>Bij medicijnen kan het ene spiegelbeeld werken en het andere niets doen of schadelijk zijn. Fabrikanten moeten daarom beide vormen apart onderzoeken.</p>`
  },
  's-aantal': {
    snap: `<p>Zie elke bron van stereo-isomerie als een schakelaar met twee standen.</p>
<ul><li>Een C=C met cis-trans: cis of trans.</li><li>Een asymmetrisch C-atoom: links- of rechtshandig.</li></ul>
<p>Elke schakelaar verdubbelt het aantal combinaties.</p>
<div class="tabelvak"><table><thead><tr><th>schakelaars</th><th>maximaal</th></tr></thead><tbody>
<tr><td>1</td><td>2</td></tr><tr><td>3</td><td>2 × 2 × 2 = 8</td></tr><tr><td>5</td><td>2⁵ = 32</td></tr></tbody></table></div>
<p>Tel dus eerst het aantal schakelaars, en neem dan 2 tot die macht. Een dubbele binding zonder cis-trans, zoals aan het eind van een keten, telt niet mee.</p>`,
    meer: `<p>Waarom staat er "maximaal"? Neem wijnsteenzuur: HOOC–CH(OH)–CH(OH)–COOH. C2 en C3 zijn allebei asymmetrisch. Je verwacht vier vormen, maar het zijn er drie.</p>
<p>Het molecuul heeft twee gelijke helften. Is de ene helft linkshandig en de andere rechtshandig, dan is de ene helft het spiegelbeeld van de andere. Het hele molecuul past dan op zijn eigen spiegelbeeld. "Links-rechts" en "rechts-links" zijn dezelfde stof. Zo'n vorm heet <b>meso</b>.</p>
<p>Louis Pasteur ontdekte in 1848 aan kristallen van een zout van wijnsteenzuur dat er spiegelbeelden bestaan. Hij sorteerde ze met een pincet.</p>`,
    voorkennis: [{ stap: 's-spiegel', tekst: 'Stap: Spiegelbeeldisomerie', waarom: 'Daar staat hoe je een asymmetrisch C-atoom vindt.' }]
  },

  /* ---------- Ringen en isomeren ---------- */
  'r-cyclo': {
    snap: `<p>Neem een keten en haak de twee uiteinden aan elkaar. Daarvoor moet elk uiteinde één H loslaten. Zo verdwijnen er twee H-atomen.</p>
<p class="uh-som">octaan C₈H₁₈ → cyclo-octaan C₈H₁₆</p>
<p>Een ring heeft geen begin. Jij kiest waar C1 zit.</p>
<ul><li>Eén zijgroep: die zit vanzelf op C1. Het nummer laat je weg.</li>
<li>Twee zijgroepen: begin bij een van beide en ga de kortste kant op naar de andere.</li></ul>
<p>Een voorbeeld: een ring van 7 met ethyl en methyl, met één C-atoom ertussen: 1-ethyl-3-methylcycloheptaan. Ethyl krijgt 1, want e komt voor m.</p>`,
    meer: `<p>C-atomen willen hoeken van ongeveer 109°. Een platte driehoek heeft hoeken van 60°. In cyclopropaan staan de bindingen daardoor onder spanning, als een gebogen veer. De ring breekt makkelijk open.</p>
<p>Een platte zeshoek zou hoeken van 120° hebben, ook niet goed. Cyclohexaan is daarom <b>niet plat</b>. De ring plooit zich in de vorm van een ligstoel. Dan kloppen alle hoeken en is er geen spanning meer. Zesringen komen in de natuur dan ook het meest voor, bijvoorbeeld in suikers.</p>
<p>Een cycloalkaan heeft dezelfde formule als een alkeen. Let daarop bij isomeren.</p>`
  },
  'r-isomeren': {
    snap: `<p>Isomeren zijn met dezelfde blokjes gebouwd, maar anders in elkaar gezet. Zoek ze op volgorde, dan mis je er geen. Neem C₆H₁₄.</p>
<ol><li><b>Keten van 6:</b> hexaan.</li>
<li><b>Keten van 5</b>, één methyl over: op C2 of op C3.</li>
<li><b>Keten van 4</b>, twee methyl over: 2,2 of 2,3.</li>
<li><b>Keten van 3:</b> lukt niet, want een groep op C1 of C3 maakt de keten langer.</li></ol>
<p>Dat zijn er vijf.</p>
<p>Geef elke tekening een naam. Krijgen twee tekeningen <b>dezelfde naam</b>, dan is het één stof die je anders hebt neergezet. Een bocht in de keten maakt geen nieuwe stof.</p>`,
    meer: `<p>Het aantal isomeren groeit enorm.</p>
<div class="tabelvak"><table><thead><tr><th>alkaan</th><th>structuurisomeren</th></tr></thead><tbody>
<tr><td>C₇H₁₆</td><td>9</td></tr><tr><td>C₁₀H₂₂</td><td>75</td></tr><tr><td>C₂₀H₄₂</td><td>366 319</td></tr></tbody></table></div>
<p>Dat verklaart waarom er van koolstof miljoenen verbindingen bestaan. Een C-atoom kan met vier andere atomen verbonden zijn en eindeloos lange, vertakte ketens vormen.</p>
<p>Isomeren kunnen sterk verschillen. Een alkanol en een ether met dezelfde formule hebben een heel ander kookpunt: alleen het alkanol vormt waterstofbruggen. Een molecuulformule alleen zegt dus te weinig over een stof.</p>`,
    voorkennis: [{ stap: 'a-langste', tekst: 'Stap: De langste keten', waarom: 'Daar staat waarom een groep vlak bij het eind de keten langer maakt.' }]
  },

  vervolg: [
    { naar: '../organische-reacties/index.html', tekst: 'Organische reacties', waarom: 'Daar zie je hoe je van de ene stofklasse de andere maakt.' },
    { naar: '../polymeren/index.html', tekst: 'Polymeren', waarom: 'Daar worden alkenen, zuren en alkanolen aan elkaar gekoppeld tot lange ketens.' },
    { naar: '../../hoger-onderwijs/stereolab/index.html', tekst: 'Stereochemie', waarom: 'Daar ga je op hbo- en wo-niveau verder met spiegelbeeldisomeren.' }
  ]
};
