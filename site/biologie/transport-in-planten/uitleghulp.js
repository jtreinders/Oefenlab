/* Transport in planten — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { stijgAnimatie } from './stijghoogte.js';

/* Animatie bij Niet genoeg voor een boom: een nauw en een wijd buisje in water, daarna een boom ernaast (zie ./stijghoogte.js).
   Eigen getallen (30 en 150 µm), niet die van de stap of van de oefenvragen. */
stijgAnimatie('stijghoogte');

export const HULP = {
  /* ---------- Water opnemen ---------- */
  'o-wortelharen': {
    snap: `<p>Waarom helpt een groot oppervlak? Water en zouten komen alleen binnen op plekken waar een celmembraan de bodem raakt. Meer membraan betekent meer plekken waar opname tegelijk kan gebeuren.</p>
<p>Vergelijk een gladde plastic zak met een badhanddoek. De handdoek heeft duizenden lusjes. Daardoor neemt hij veel meer water op dan een glad stuk stof van dezelfde maat.</p>
<p>Een wortelhaar is zo’n lusje. Het is een dunne uitstulping van één cel, vaak korter dan een millimeter. Het groeit tussen de bodemkorrels door. Daar zit een dun laagje water om elke korrel. Zonder wortelharen zou de wortel daar niet bij kunnen.</p>`,
    meer: `<p>Wortelharen zijn kwetsbaar en leven maar kort, vaak een paar dagen tot weken. Ze zitten alleen in een smalle zone vlak achter de wortelpunt. Groeit de wortel verder, dan komen er vooraan nieuwe bij en sterven de oude af.</p>
<p>Dat merk je bij verplanten. Trek je een plant uit de grond, dan breken de meeste wortelharen af. De plant hangt daarna een paar dagen slap, ook als je hem goed water geeft. Hij moet eerst nieuwe wortelharen maken.</p>
<p>Veel planten krijgen hulp van schimmels. De schimmeldraden groeien vanuit de wortel ver de bodem in. Ze geven water en zouten door aan de plant en krijgen er suiker voor terug.</p>`
  },
  'o-actief-passief': {
    snap: `<p>Zouten en water komen op een verschillende manier binnen. Zet ze naast elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>zouten</th><th>water</th></tr></thead><tbody>
<tr><td>gaat door</td><td>pompen in het membraan</td><td>het membraan en waterkanalen</td></tr>
<tr><td>richting</td><td>naar de kant waar al meer is</td><td>naar de kant met de meeste opgeloste deeltjes</td></tr>
<tr><td>kost het de cel energie?</td><td>ja</td><td>nee</td></tr></tbody></table></div>
<p>De volgorde is belangrijk. Eerst pompt de cel zouten naar binnen. Daardoor zitten er binnen meer opgeloste deeltjes dan buiten. Pas dan gaat water dezelfde kant op.</p>
<p>De plant pompt dus geen water. Hij pompt zouten, en het water gaat vanzelf mee.</p>`,
    meer: `<p>Een wortel neemt niet zomaar op wat er in de bodem zit. Voor elk soort ion heeft het membraan een eigen transporteiwit. Zo kan een cel veel kalium opnemen en natrium bijna niet, ook als er in de bodem meer natrium zit.</p>
<p>Hoe werkt zo’n pomp? Vaak in twee stappen.</p>
<ol><li>Een pomp duwt H⁺ de cel uit. Dat kost ATP. Buiten de cel komt nu meer H⁺ dan binnen.</li>
<li>De H⁺ wil terug naar binnen. Dat kan alleen door een transporteiwit dat tegelijk een ander ion meeneemt.</li></ol>
<p>Het ion lift dus mee met de H⁺. De energie komt nog steeds uit ATP, maar via een omweg.</p>`,
    voorkennis: [{ naar: '../osmose/osmoselab.html', tekst: 'Osmose', waarom: 'Daar oefen je met de richting waarin water door een membraan gaat.' }]
  },
  'o-routes': {
    snap: `<p>Vergelijk de wortel met een rij huizen in een straat.</p>
<ul><li><b>Apoplast: buitenom.</b> Je loopt over de stoep langs de huizen. Bij een plant is de stoep de celwand. Een celwand is poreus, als een natte spons. Water zakt erdoorheen zonder een cel binnen te gaan.</li>
<li><b>Symplast: binnendoor.</b> Je gaat één huis binnen en loopt daarna via tussendeuren van huis naar huis. Bij een plant zijn die tussendeuren dunne kanaaltjes die het grondplasma van twee buurcellen verbinden.</li></ul>
<p>Beide routes lopen van de wortelhaar naar het midden van de wortel. Water kan onderweg ook van de ene route naar de andere overstappen.</p>`,
    meer: `<p>De kanaaltjes tussen plantencellen heten <b>plasmodesmata</b>. Ze lopen dwars door de celwand. Het celmembraan loopt er gewoon doorheen, van de ene cel in de andere.</p>
<p>Daardoor is het grondplasma van bijna alle cellen in een plant met elkaar verbonden. Je kunt een plant zien als één groot, doorlopend netwerk van cellen. Bij dieren is dat heel anders: daar is elke cel rondom afgesloten.</p>
<p>Door de kanaaltjes gaan water, ionen, suikers en ook signaalstoffen. Er is een nadeel. Plantenvirussen gebruiken dezelfde weg. Is één cel besmet, dan verspreidt het virus zich van cel naar cel door de hele plant.</p>`
  },
  'o-endodermis': {
    snap: `<p>De endodermis is een ring van cellen rond het midden van de wortel. Alles wat naar de houtvaten gaat, moet erlangs.</p>
<p>Een <b>bandje van Caspari</b> is een strook waterdicht materiaal in de celwand. Het loopt als een gordel rond elke cel van de endodermis. Vergelijk het met de kitrand tussen badkamertegels: de voegen laten geen water door.</p>
<ol><li>Water komt via de celwanden aan bij de endodermis.</li>
<li>Daar stuit het op het bandje. Verder door de wand kan niet.</li>
<li>Er blijft één weg over: de cel in, door het celmembraan.</li></ol>
<p>Een celmembraan laat niet alles door. Bedenk nu zelf: wat zou er anders gaan in een wortel zonder die kitrand?</p>`,
    meer: `<p>De controlepost maakt het mogelijk om te kiezen. In het membraan van de endodermiscellen zitten transporteiwitten voor ionen die de plant nodig heeft. Voor andere ionen zijn er weinig of geen.</p>
<p>Dat is te zien bij planten op zoute grond. Zeekraal en lamsoor groeien op de kwelder, waar de bodem vol natrium zit. Hun wortels houden een groot deel van dat natrium tegen. Wat er toch doorheen komt, slaan ze op in vacuolen of scheiden ze uit via klieren op het blad.</p>
<p>Ook bacteriën en schimmels die in de celwanden van de wortelschors binnendringen, lopen bij de endodermis vast. De houtvaten liggen daar veilig achter.</p>`
  },
  'o-worteldruk': {
    snap: `<p>Waar komt die druk vandaan? Denk aan een fietsband die je oppompt.</p>
<ol><li>Het midden van de wortel is een afgesloten ruimte. De bandjes van Caspari houden de celwanden dicht.</li>
<li>De endodermis pompt zouten die ruimte in.</li>
<li>Water volgt de zouten. Het kan er wel in, maar niet zomaar terug.</li>
<li>Er komt dus steeds water bij in een ruimte die niet groter wordt. De druk loopt op.</li></ol>
<p>Die druk duwt het water de enige kant op die open is: omhoog, de houtvaten in.</p>
<p>Worteldruk is dus duwen van onderaf. Even verderop zie je dat een plant water vooral op een andere manier omhoog krijgt.</p>`,
    meer: `<p>Worteldruk kun je zien als je een plant afsnijdt. Snoei je in het voorjaar een druivenstok, dan blijft de stomp dagenlang druppelen. Tuinders zeggen dat de plant “bloedt”. Er zijn dan nog geen bladeren die water kunnen verdampen. Wat je ziet, is alleen het werk van de wortels.</p>
<p>Zet je een drukmeter op zo’n stomp, dan meet je een druk die water een paar meter omhoog kan duwen. Voor een lage plant is dat genoeg. Voor de top van een boom van dertig meter niet.</p>
<p>Worteldruk is er vooral ’s nachts en in het voorjaar. Overdag wordt het water zo snel omhoog getrokken dat er onder in de plant geen druk overblijft.</p>`
  },
  'o-guttatie': {
    snap: `<p>Deze druppels lijken op dauw. Toch zijn ze iets anders.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>dauw</th><th>deze druppels</th></tr></thead><tbody>
<tr><td>plek</td><td>overal op het blad</td><td>alleen op de punten van de bladrand</td></tr>
<tr><td>samenstelling</td><td>zuiver water</td><td>water met een beetje zout en suiker</td></tr>
<tr><td>ook op dode dingen?</td><td>ja, ook op een steen</td><td>nee</td></tr></tbody></table></div>
<p>Kijk in de foto waar de druppels zitten. Aan het eind van elke nerf zit een kleine opening in de bladrand: een waterporie. Daar eindigen de houtvaten.</p>
<p>Laat je zo’n druppel opdrogen, dan blijft er soms een wit randje achter. Dat is het zout dat erin zat.</p>`
  },

  /* ---------- Water omhoog ---------- */
  'h-houtvaten': {
    snap: `<p>Een houtvat begint als een rij levende cellen boven elkaar. Daarna gebeurt er iets vreemds.</p>
<ol><li>De cellen leggen in hun wand een extra stevige stof af: houtstof.</li>
<li>De cellen gaan dood. Hun inhoud verdwijnt.</li>
<li>De tussenwanden tussen de cellen lossen op.</li></ol>
<p>Wat overblijft, is een lange, holle buis. Vergelijk het met rietjes die je in elkaar schuift.</p>
<p>De houtstof ligt vaak in ringen of in een spiraal in de wand. Kijk naar de slang van een stofzuiger: daar zit ook een spiraal in. Zonder die spiraal klapt de slang dicht zodra je zuigt.</p>`,
    meer: `<p>Het hout van een boom bestaat voor het grootste deel uit oude houtvaten en vezels. Elk jaar maakt de boom er aan de buitenkant een nieuwe laag bij.</p>
<ul><li>In het voorjaar is er veel water nodig. De boom maakt dan wijde vaten met dunne wanden. Dat hout is licht van kleur.</li>
<li>In de zomer maakt hij nauwe vaten met dikke wanden. Dat hout is donker.</li></ul>
<p>Licht en donker samen vormen één <b>jaarring</b>.</p>
<p>Alleen de buitenste ringen vervoeren nog water. De vaten in het midden van de stam zijn verstopt geraakt met hars en looistoffen. Dat kernhout geeft de boom alleen nog stevigheid.</p>`
  },
  'h-echt': { geen: 'Kijkopdracht bij een foto: de stap wijst alleen aan wat je ziet.' },
  'h-cohesie': {
    snap: `<p>Een watermolecuul heeft twee kanten. De kant van het zuurstofatoom is een beetje negatief. De kant van de waterstofatomen is een beetje positief.</p>
<p>Plus en min trekken elkaar aan. Daardoor plakken watermoleculen aan elkaar. Zo’n binding tussen twee watermoleculen heet een <b>waterstofbrug</b>.</p>
<div class="tabelvak"><table><thead><tr><th>woord</th><th>wat trekt aan wat?</th><th>gevolg in een houtvat</th></tr></thead><tbody>
<tr><td>cohesie</td><td>water aan water</td><td>de waterdraad breekt niet</td></tr>
<tr><td>adhesie</td><td>water aan de wand</td><td>het water zakt niet weg</td></tr></tbody></table></div>
<p>Adhesie zie je in een glas water. Kijk van opzij naar de rand: daar kruipt het water een klein stukje tegen het glas omhoog.</p>`,
    meer: `<p>Cohesie geeft water een soort vel. Aan het oppervlak worden de moleculen alleen naar binnen en opzij getrokken, niet naar boven. Dat heet <b>oppervlaktespanning</b>.</p>
<p>Je ziet het op veel plekken.</p>
<ul><li>Een schaatsenrijder loopt over het water zonder erdoorheen te zakken.</li>
<li>Een druppel aan de kraan wordt rond voordat hij valt.</li>
<li>Je kunt een glas iets voller schenken dan de rand.</li></ul>
<p>Hoe sterk is een draad van water? Sterker dan je zou denken. In een dunne buis kun je heel hard aan een waterkolom trekken voordat hij breekt. Er is één voorwaarde: er mag geen luchtbelletje in zitten. Daar begint de breuk.</p>`
  },
  'h-capillair': {
    snap: `<p>Zet een nauw en een wijd glazen buisje rechtop in een bak water. In allebei staat het water hoger dan in de bak. In het nauwe buisje staat het het hoogst.</p>
<div data-uh-anim="stijghoogte"></div>
<p>De buisjes zijn veel breder getekend dan ze zijn. De hoogte van het water klopt met de maatstreep.</p>
<p>Twee krachten werken tegen elkaar in.</p>
<ul><li><b>Omhoog:</b> de wand trekt aan het water dat de wand raakt (adhesie). Dat water trekt de rest mee (cohesie).</li>
<li><b>Omlaag:</b> het gewicht van het water in het buisje.</li></ul>
<p>In een nauw buisje is er veel wand voor weinig water. Het water komt dus ver. In een wijd buisje is er weinig wand voor veel water.</p>
<p>Vergelijk de hoogte uit de stap met een boom van dertig meter. Deze kracht kan het werk niet alleen doen.</p>`,
    meer: `<p>Kan een boom het oplossen met nog nauwere vaten? Reken het na met de vuistregel uit dit lab: de stijghoogte in meter is 14,9 gedeeld door de straal in micrometer.</p>
<p class="uh-som">30 m hoog: straal = 14,9 : 30 ≈ 0,5 µm</p>
<p>Zo’n vat is vijftig keer zo nauw als het vat uit de stap. Dat levert een nieuw probleem op. In een nauwe buis stroomt water veel moeilijker. Maak je een buis twee keer zo nauw, dan stroomt er bij hetzelfde drukverschil zestien keer zo weinig water door.</p>
<p>Door zulke nauwe vaten zou een boom bijna geen water kunnen vervoeren. Een plant heeft wijde vaten nodig en dus een andere manier om het water omhoog te krijgen.</p>`
  },
  'h-verdamping': {
    snap: `<p>Denk aan drinken met een rietje. Je zuigt bovenaan. Het drankje komt van onderen omhoog.</p>
<p>In een plant gaat het ongeveer zo:</p>
<ol><li>In het blad verdampt water uit de natte celwanden.</li>
<li>Die celwanden trekken nieuw water aan uit de cellen ernaast.</li>
<li>Die cellen halen water uit het houtvat in de nerf.</li>
<li>Door de cohesie schuift de hele waterdraad een stukje op, tot in de wortel.</li></ol>
<p>Er is één verschil met een rietje. Een plant heeft geen mond en geen spieren. Het “zuigen” gebeurt doordat water verdwijnt aan de bovenkant van de draad.</p>
<p>Worteldruk duwt van onderen. Verdamping trekt van boven.</p>`,
    meer: `<p>Van al het water dat een plant opneemt, verdampt het grootste deel weer: vaak meer dan 95 procent. Een klein deel blijft in de plant voor de groei en voor de fotosynthese.</p>
<p>Het water in de houtvaten staat overdag onder trek. Je kunt dat horen. Onderzoekers plakken een gevoelige microfoon op een stengel. Bij droogte horen ze korte tikjes, te hoog voor ons oor. Elke tik is een waterdraad die breekt, waarna er een luchtbel in het vat schiet.</p>
<p>Zo’n vat doet daarna niet meer mee. Het aantal tikjes zegt dus iets over hoe zwaar een plant het heeft. Telers gebruiken dat om te bepalen wanneer ze water moeten geven.</p>`
  },
  'h-waterpotentiaal': {
    snap: `<p>De waterpotentiaal is één getal dat zegt hoe graag water ergens weg wil. Water gaat altijd van een hoge naar een lage waarde, zoals een bal bergaf rolt.</p>
<p>Het lastige is dat de waarden negatief zijn. Zuiver water heeft de hoogste waarde: 0. Alles wat water vasthoudt of wegtrekt, maakt de waarde lager.</p>
<p>Denk aan een thermometer. −5 °C is kouder dan −2 °C. Zo is −1,2 MPa lager dan −0,3 MPa.</p>
<p>Een voorbeeld met verzonnen getallen:</p>
<p class="uh-som">bodem −0,2 → wortel −0,5 → stengel −0,8 → blad −1,3 MPa</p>
<p>Elke stap is lager dan de vorige. Het water gaat dus vanzelf van de bodem naar het blad.</p>`,
    meer: `<p>De waterpotentiaal van een cel is een optelsom van twee delen.</p>
<div class="tabelvak"><table><thead><tr><th>deel</th><th>komt door</th><th>teken</th></tr></thead><tbody>
<tr><td>ψ<sub>s</sub></td><td>opgeloste stoffen</td><td>altijd negatief of 0</td></tr>
<tr><td>ψ<sub>p</sub></td><td>druk</td><td>positief bij duwen, negatief bij trekken</td></tr></tbody></table></div>
<p class="uh-som">ψ = ψ<sub>s</sub> + ψ<sub>p</sub></p>
<p>Een voorbeeld. Het vocht in een cel heeft door de opgeloste stoffen ψ<sub>s</sub> = −0,9 MPa. De celwand drukt terug met een turgor van +0,6 MPa. Dan is ψ = −0,9 + 0,6 = −0,3 MPa.</p>
<p>In een houtvat is het andersom. Daar is weinig opgelost, maar het water staat onder trek. De druk is er negatief.</p>
<p>Ter vergelijking: 0,1 MPa is ongeveer de druk van de lucht om je heen.</p>`,
    voorkennis: [{ naar: '../osmose/osmoselab.html', tekst: 'Osmose', waarom: 'Daar zie je hoe opgeloste stoffen en turgor samen bepalen waar water heen gaat.' }]
  },

  /* ---------- Het blad ---------- */
  'bl-palissade': {
    snap: `<p>Een palissade is een hek van palen die rechtop naast elkaar staan. Zo ziet deze laag eruit: lange, smalle cellen, dicht tegen elkaar, vlak onder de bovenkant van het blad.</p>
<p>Vergelijk een blad met een zonnepaneel. Het deel dat het licht moet vangen, ligt aan de kant waar het licht vandaan komt.</p>
<p>De vorm van de cellen helpt mee. Licht dat van boven komt, gaat in de lengte door zo’n cel. Het komt onderweg langs veel bladgroenkorrels. Wat de eerste mist, vangt een volgende.</p>
<p>Zoek de laag in het beeld. Let op hoe weinig ruimte er tussen de cellen zit, vergeleken met de laag eronder.</p>`,
    meer: `<p>Niet alle bladeren van één boom zijn gelijk.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>zonneblad</th><th>schaduwblad</th></tr></thead><tbody>
<tr><td>plek</td><td>boven en buiten in de kroon</td><td>binnen en onder in de kroon</td></tr>
<tr><td>vorm</td><td>klein en dik</td><td>groot en dun</td></tr>
<tr><td>palissade­parenchym</td><td>vaak twee lagen</td><td>één laag</td></tr></tbody></table></div>
<p>Een dik blad met twee lagen benut fel licht goed, maar het is duur om te maken. In de schaduw levert die tweede laag niets op. Daar is een groot, dun blad voordeliger: veel oppervlak voor weinig materiaal.</p>
<p>Welk type het wordt, ligt aan het licht dat de knop kreeg toen het blad werd aangelegd.</p>`
  },
  'bl-spons': {
    snap: `<p>Waarom zit er lucht in een blad? Dat lijkt verspilde ruimte.</p>
<p>Gassen verplaatsen zich door diffusie. Door lucht gaat dat veel sneller dan door water of door een cel heen. De luchtholten zijn de snelwegen van het blad.</p>
<ol><li>CO₂ komt door een huidmondje het blad binnen.</li>
<li>In de luchtholten verspreidt het zich snel door het hele blad.</li>
<li>Bij een cel lost het op in het natte laagje op de celwand. Dan pas gaat het de cel in.</li></ol>
<p>Door de losse bouw grenst bijna elke cel aan lucht. De weg door water is daardoor steeds heel kort.</p>
<p>Je longen werken net zo: lucht tot vlak bij het bloed, en dan nog een heel klein stukje door vocht.</p>`,
    meer: `<p>De natte celwanden in het blad zijn nodig. Een gas kan alleen een cel in als het eerst oplost in water. Maar ze hebben een prijs.</p>
<p>Uit die natte wanden verdampt de hele tijd water. De lucht in de luchtholten is daardoor bijna verzadigd met waterdamp. Buiten het blad is de lucht meestal veel droger.</p>
<p>Zodra een huidmondje opengaat, stroomt er dus waterdamp naar buiten. Dat is geen foutje in het ontwerp. Het hoort bij elk orgaan dat gassen uitwisselt met lucht.</p>
<p>Bij jou gaat het net zo. Adem tegen een koude ruit en je ziet het: de lucht die je uitademt, is vochtig. Ook jij verliest water bij het ademen.</p>`
  },
  'bl-cuticula': {
    snap: `<p>De cellen in een blad zitten vol water. Zonder bescherming zou een blad uitdrogen als een natte doek aan de lijn.</p>
<p>De cuticula is een laagje was op de buitenkant van de opperhuid. Was is een vetachtige stof. Vet en water mengen niet. Water kan er dus niet doorheen: niet naar buiten en niet naar binnen.</p>
<p>Je kunt het zien. Leg een druppel water op een blad van een kool of een tulp. De druppel blijft als een bolletje liggen.</p>
<p>De waslaag heeft één nadeel. Ook CO₂ komt er niet doorheen. Een blad heeft daarom openingen nodig die open en dicht kunnen. Die zie je in het volgende onderwerp.</p>`,
    meer: `<p>Bij sommige planten is de waslaag niet glad. Onder een sterke microscoop zie je duizenden kleine wasbultjes.</p>
<p>Een waterdruppel raakt dan alleen de toppen van die bultjes. Hij ligt bijna helemaal op lucht. De druppel wordt bijna een bol en rolt bij de kleinste helling van het blad af.</p>
<p>Onderweg neemt hij stof, sporen van schimmels en bacteriën mee. Het blad maakt zichzelf zo schoon bij elke regenbui. Dat heet het <b>lotuseffect</b>, naar de lotusplant.</p>
<p>Voor de plant is dat nuttig. Vuil houdt licht tegen, en op een nat blad kiemen schimmels makkelijker. Mensen hebben het idee nagemaakt in verf en in glas dat zichzelf schoon houdt.</p>`
  },
  'bl-nerf': {
    snap: `<p>Een nerf is een bundel buizen: een vaatbundel. Vergelijk hem met een weg met twee rijbanen, voor verkeer in twee richtingen.</p>
<div class="tabelvak"><table><thead><tr><th>vat</th><th>vervoert</th><th>richting</th></tr></thead><tbody>
<tr><td>houtvat</td><td>water met zouten</td><td>het blad in</td></tr>
<tr><td>bastvat</td><td>suiker</td><td>het blad uit</td></tr></tbody></table></div>
<p>Een ezelsbruggetje: een boomstam is van <b>hout</b>, en door de stam komt het <b>water</b> omhoog.</p>
<p>Kijk in het beeld waar in de nerf de houtvaten liggen en waar de bastvaten. Dat is bij elk blad hetzelfde.</p>
<p>Beide soorten vaten lopen door in de bladsteel, de stengel en de wortel.</p>`,
    meer: `<p>Houd een blad tegen het licht. Je ziet dat de nerven zich steeds verder vertakken, tot een heel fijn net.</p>
<p>Dat net is zo dicht dat bijna geen cel verder dan een paar cellen van een nerf ligt. Water hoeft het laatste stukje dus maar een heel klein eindje van cel tot cel. Hetzelfde geldt voor de suiker op de terugweg.</p>
<p>Nerven doen nog iets. Ze zijn het skelet van het blad. De stevige houtvaten en vezels houden het blad vlak, zodat het licht kan vangen.</p>
<p>Er zijn twee patronen. Bij gras en mais lopen de nerven naast elkaar in de lengte. Bij een eik of een roos vormen ze een net met een hoofdnerf en zijnerven.</p>`
  },

  /* ---------- Huidmondjes ---------- */
  'm-opening': {
    snap: `<p>Het woord huidmondje wordt voor twee dingen gebruikt. Dat is verwarrend.</p>
<ul><li>Het <b>huidmondje</b> is strikt genomen alleen het gaatje.</li>
<li>De twee <b>sluitcellen</b> zijn de cellen aan weerszijden van dat gaatje. Zij maken het groter of kleiner.</li></ul>
<p>Kijk in de foto naar de twee boonvormige cellen. De spleet ertussen is de opening.</p>
<p>Let ook op een verschil met de cellen eromheen. Sluitcellen hebben bladgroenkorrels. De gewone cellen van de opperhuid hebben die niet.</p>
<p>Een blad heeft er veel: vaak meer dan honderd op elke vierkante millimeter. Met het blote oog zie je ze niet.</p>`
  },
  'm-openen': {
    snap: `<p><b>Turgor</b> is de druk van de celinhoud tegen de celwand. Vergelijk het met de lucht in een fietsband: hoe meer erin zit, hoe harder de band.</p>
<p>Maar waarom gaat er een gat open als twee cellen opzwellen? Dat komt door de celwand van een sluitcel.</p>
<ul><li>Aan de kant van de opening is de wand dik en stug.</li>
<li>Aan de andere kant is de wand dun en rekbaar.</li></ul>
<p>Stijgt de turgor, dan rekt de dunne kant meer uit dan de dikke. De cel trekt krom. Twee kromme cellen tegenover elkaar laten een opening over.</p>
<p>Je kunt het nadoen met een lange ballon. Plak een strook plakband op één kant en blaas hem op.</p>`,
    meer: `<p>Hoe weet een sluitcel dat het ochtend is? Het sein is blauw licht.</p>
<ol><li>In het membraan van de sluitcel zit een eiwit dat blauw licht opvangt.</li>
<li>Daardoor gaan pompen in het membraan aan. Ze duwen H⁺ de cel uit.</li>
<li>De binnenkant van de cel wordt negatief ten opzichte van de buitenkant.</li>
<li>Kanalen voor K⁺ gaan open. De positieve K⁺-ionen stromen naar binnen, de negatieve kant op.</li></ol>
<p>Er is nog een tweede sein. Is er weinig CO₂ in het blad, dan gaan de huidmondjes verder open. Hoopt CO₂ zich op, dan gaan ze verder dicht. Zo stemt het blad de opening af op wat de fotosynthese nodig heeft.</p>`
  },
  'm-sluiten': {
    snap: `<p>Sluiten is openen in omgekeerde volgorde. Denk aan een fietsband die leegloopt.</p>
<ol><li>K⁺ gaat de sluitcellen uit.</li>
<li>Er zitten nu minder opgeloste deeltjes in de cel. Water gaat door osmose naar buiten.</li>
<li>De turgor daalt. De cellen worden slap.</li>
<li>Slappe sluitcellen zijn recht. Ze liggen tegen elkaar aan en de opening is weg.</li></ol>
<p>Een plant doet dat bij watertekort. Hij kiest dan voor water sparen.</p>
<p>Die keuze heeft een prijs. Bedenk zelf welke. Wat komt er nog meer door een huidmondje, behalve waterdamp?</p>`,
    meer: `<p>Een plant wacht niet tot zijn bladeren slap hangen. Hij heeft een waarschuwingssysteem.</p>
<ol><li>De wortels merken dat de grond droog wordt.</li>
<li>Ze maken een hormoon aan: <b>abscisinezuur</b>.</li>
<li>Het hormoon gaat met het water in de houtvaten omhoog naar de bladeren.</li>
<li>In de sluitcellen bindt het aan een receptor. Daardoor gaan kanalen open waar K⁺ en andere ionen door naar buiten stromen.</li></ol>
<p>De huidmondjes gaan zo al dicht terwijl de bladeren zelf nog genoeg water hebben.</p>
<p>Dat is een voorbeeld van een hormoon bij planten: een stof die op de ene plek wordt gemaakt en op een andere plek iets regelt.</p>`,
    voorkennis: [{ stap: 'm-openen', tekst: 'Stap: Openen', waarom: 'Daar staat hoe K⁺, water en turgor samen het huidmondje openen.' }]
  },
  'm-halters': { geen: 'Kijkopdracht bij een foto: de stap wijst alleen aan wat je ziet.' },
  'm-factoren': {
    snap: `<p>Denk aan natte was aan de lijn. Wanneer is die het snelst droog? Als de zon schijnt, als het warm is, als het waait en als de lucht droog is. Voor een blad geldt hetzelfde.</p>
<div class="tabelvak"><table><thead><tr><th>factor</th><th>waarom verdampt er meer?</th></tr></thead><tbody>
<tr><td>licht</td><td>de huidmondjes gaan open</td></tr>
<tr><td>warmte</td><td>watermoleculen bewegen sneller en ontsnappen makkelijker</td></tr>
<tr><td>wind</td><td>de vochtige lucht vlak bij het blad waait weg</td></tr>
<tr><td>droge lucht</td><td>het verschil tussen binnen en buiten het blad is groter</td></tr></tbody></table></div>
<p>Licht werkt dus anders dan de andere drie. Het verandert de opening. De andere drie veranderen hoe snel waterdamp door die opening gaat.</p>`,
    meer: `<p>Verdampen kost warmte. Dat voel je als je nat uit het zwembad komt: je krijgt het koud, ook op een warme dag.</p>
<p>Een blad in de volle zon neemt veel licht op. Maar een klein deel daarvan wordt in de fotosynthese vastgelegd. De rest wordt warmte. Zonder koeling zou het blad zo heet worden dat enzymen beschadigd raken.</p>
<p>De verdamping voert die warmte af. Een blad dat goed verdampt, is in de zon een paar graden koeler dan een blad met dichte huidmondjes.</p>
<p>Je merkt het in een stad. In een park of onder bomen is het op een hete dag koeler dan op een plein. Dat komt door de schaduw en ook door al het water dat de bladeren verdampen.</p>`
  },
  'm-cam': {
    snap: `<p>Een plant in de woestijn heeft een probleem. Overdag is het heet en droog. Met open huidmondjes verliest hij dan heel veel water. Maar de fotosynthese heeft licht nodig, en dat is er alleen overdag.</p>
<p>Een CAM-plant haalt het opnemen van CO₂ en het gebruiken ervan uit elkaar.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>nacht</th><th>dag</th></tr></thead><tbody>
<tr><td>huidmondjes</td><td>open</td><td>dicht</td></tr>
<tr><td>CO₂</td><td>opnemen en bewaren</td><td>gebruiken</td></tr>
<tr><td>waterverlies</td><td>klein: koel en vochtig</td><td>bijna geen</td></tr></tbody></table></div>
<p>De plant kan CO₂ niet als gas bewaren. Hij legt het vast in een zuur dat in de cel opgeslagen kan worden.</p>`,
    meer: `<p>Hoe zuinig is dat? Je kunt het uitdrukken in de hoeveelheid water die een plant verliest voor elke gram die hij groeit.</p>
<div class="tabelvak"><table><thead><tr><th>plant</th><th>water per gram groei</th></tr></thead><tbody>
<tr><td>gewone plant, zoals tarwe</td><td>ongeveer een halve liter</td></tr>
<tr><td>CAM-plant, zoals een cactus</td><td>vijf tot tien keer zo weinig</td></tr></tbody></table></div>
<p>Dat zijn ruwe waarden. Ze hangen sterk af van het weer.</p>
<p>Sommige planten kunnen kiezen. Bij genoeg water werken ze als een gewone plant, met de huidmondjes overdag open. Wordt het droog, dan schakelen ze over op CAM.</p>
<p>Wat er in de cel precies gebeurt, zie je bij Fotosynthese van dichtbij, in het onderwerp CO₂ en water.</p>`
  },

  /* ---------- Suiker vervoeren ---------- */
  's-bastvaten': {
    snap: `<p>Een houtvat is dood en hol. Waarom is een bastvat dat niet?</p>
<p>Voor het vervoer van suiker is een <b>membraan</b> nodig. De suiker moet in het vat blijven, en water moet door osmose kunnen volgen. Een dode buis zonder membraan kan dat niet. Alleen een levende cel heeft een membraan dat werkt.</p>
<p>Tegelijk moet het sap erdoorheen kunnen stromen. Daarom is de cel bijna leeggeruimd: de kern en de meeste organellen zijn verdwenen. In de tussenwanden zitten gaatjes, zoals in een zeef.</p>
<p>Een cel zonder kern kan niet lang voor zichzelf zorgen. Daar is de begeleidende cel voor. Kijk in het beeld hoe de twee cellen met elkaar verbonden zijn.</p>`,
    meer: `<p>Het sap in een bastvat is kostbaar: het zit vol suiker. Wat gebeurt er als een dier een stengel doorbijt?</p>
<p>De plant heeft een noodrem. In elk bastvat liggen eiwitdraden klaar langs de wand.</p>
<ol><li>Het vat raakt beschadigd. Het sap stroomt naar de wond.</li>
<li>De stroming sleurt de eiwitdraden mee.</li>
<li>Ze blijven hangen in de gaatjes van de eerste zeefplaat en stoppen die dicht.</li>
<li>Daarna zet de plant er een prop van een koolhydraat op. Die sluit het vat blijvend af.</li></ol>
<p>Het lijkt op de stolling van bloed bij een wond. Ook daar sluit eerst een snelle prop het lek, en volgt daarna een steviger afsluiting.</p>`
  },
  's-laden': {
    snap: `<p>Een blad maakt glucose. Waarom reist de suiker dan als sacharose?</p>
<p>Sacharose is een glucose en een fructose die aan elkaar vastzitten. Dat heeft twee voordelen.</p>
<ul><li>Sacharose reageert minder makkelijk met andere stoffen dan glucose. Onderweg blijft het dus heel.</li>
<li>Cellen langs de route gebruiken het niet zomaar op. Daar is eerst een enzym voor nodig dat het splitst.</li></ul>
<p><b>Laden</b> betekent: de suiker het bastvat in brengen. In het bastvat zit al veel meer suiker dan in de cellen eromheen. Van weinig naar veel gaat niet vanzelf. Het is actief transport en kost de plant energie.</p>`,
    meer: `<p>Hoe krijgt een cel sacharose naar een plek waar er al veel van is? Met een omweg via H⁺.</p>
<ol><li>Een pomp in het membraan duwt H⁺ de cel uit. Dat kost ATP.</li>
<li>Buiten de cel is er nu veel H⁺. Het wil terug naar binnen.</li>
<li>Dat kan alleen door een transporteiwit dat tegelijk een sacharosemolecuul meeneemt.</li></ol>
<p>De sacharose lift dus mee met de H⁺. Dit heet cotransport.</p>
<p>Daarom heeft een begeleidende cel zo veel mitochondriën. Die leveren het ATP voor de pompen.</p>
<p>Niet alle planten doen het zo. Bij veel bomen gaat de suiker via de kanaaltjes tussen de cellen het bastvat in, zonder pomp.</p>`
  },
  's-drukstroom': {
    snap: `<p>Twee nieuwe woorden eerst.</p>
<ul><li>Een <b>source</b> (bron) is een plek die suiker levert.</li>
<li>Een <b>sink</b> (afvoer) is een plek die suiker gebruikt of opslaat.</li></ul>
<p>De stroom ontstaat in vijf stappen.</p>
<ol><li>Bij de source wordt suiker het bastvat in geladen.</li>
<li>Water volgt de suiker door osmose. Het komt uit het houtvat ernaast.</li>
<li>Er zit nu meer vocht in het vat. De druk loopt op.</li>
<li>Bij de sink gaat de suiker het vat uit. Het water gaat mee. Daar is de druk laag.</li>
<li>Het sap stroomt van de hoge naar de lage druk en neemt de suiker mee.</li></ol>
<p>Vergelijk het met een tuinslang: het water stroomt van de kraan naar het open eind.</p>`,
    meer: `<p>Waar blijft het water dat bij de sink het bastvat verlaat?</p>
<p>Het gaat naar het houtvat ernaast. Daar wordt het weer mee omhoog genomen. Bij de source gaat het opnieuw het bastvat in.</p>
<p>Het water loopt dus in een kringetje.</p>
<div class="tabelvak"><table><thead><tr><th>plek</th><th>water gaat</th></tr></thead><tbody>
<tr><td>bij de source</td><td>van houtvat naar bastvat</td></tr>
<tr><td>bij de sink</td><td>van bastvat naar houtvat</td></tr></tbody></table></div>
<p>Dat verklaart waarom houtvaten en bastvaten overal in de plant vlak naast elkaar liggen, in één vaatbundel. Het ene transport kan niet zonder het andere.</p>
<p>De suiker loopt geen kringetje. Die gaat één kant op: van de source naar de sink.</p>`
  },
  's-ringen': {
    snap: `<p>Om dit te begrijpen moet je weten waar de vaten in een stam liggen.</p>
<div class="tabelvak"><table><thead><tr><th>laag</th><th>plek</th><th>voor</th></tr></thead><tbody>
<tr><td>bast</td><td>buiten, vlak onder de schors</td><td>suiker</td></tr>
<tr><td>hout</td><td>daarbinnen</td><td>water</td></tr></tbody></table></div>
<p>Haal je een ring van de buitenste laag weg, dan onderbreek je alle bastvaten. De houtvaten liggen dieper en blijven heel.</p>
<p>Bedenk nu zelf twee dingen. Kan er nog water van de wortels naar de bladeren? En kan er nog suiker van de bladeren naar de wortels?</p>
<p>Met die twee antwoorden kun je voorspellen wat er de eerste weken met de bladeren gebeurt, en wat er daarna met de wortels gebeurt.</p>`,
    meer: `<p>Fruittelers gebruiken dit met opzet. Ze halen bij een tak een smalle ring bast weg, of ze snoeren de tak in met een draad.</p>
<p>De suiker uit de bladeren van die tak kan dan niet weg naar de stam. Hij blijft in de tak en komt bij de vruchten terecht. Die worden groter en zoeter. De ring is zo smal dat hij na een paar weken weer dichtgroeit.</p>
<p>In de winter gebeurt het onbedoeld. Konijnen, hazen en reeën eten bast als er weinig ander voedsel is. Knagen ze een jonge boom helemaal rond, dan gaat hij dood. Daarom staat er vaak een koker van gaas of plastic om de stam van pas geplante bomen.</p>`
  },
  's-bos': { geen: 'Kijkopdracht bij een foto: de stap wijst alleen aan wat je ziet.' },
  's-lente': {
    snap: `<p>Source en sink zijn geen vaste organen. Het zijn rollen. Een orgaan kan in het ene seizoen suiker opslaan en in het andere suiker leveren.</p>
<p>Stel jezelf bij elk moment twee vragen.</p>
<ol><li>Waar komt nu suiker vandaan? Uit de fotosynthese, of uit een voorraad die wordt aangesproken?</li>
<li>Waar is nu suiker nodig? Voor groei, of om op te slaan?</li></ol>
<p>Een voorbeeld met een andere plant: de tulp. In het vroege voorjaar zit de bol vol voorraad en zijn er nog geen bladeren. De bol levert de suiker en de groeiende spruit gebruikt haar. Later in het jaar hebben de bladeren die rol overgenomen en wordt er een nieuwe bol gevuld.</p>`,
    meer: `<p>In een houtvat kan het water maar één kant op: omhoog. Bij bastvaten ligt dat anders.</p>
<p>Eén bastvat stroomt op één moment in één richting: van de plek met de hoogste druk naar de plek met de laagste. Maar die richting ligt niet vast. Ze hangt af van waar op dat moment geladen en gelost wordt.</p>
<p>In één stengel kunnen twee bastvaten naast elkaar zelfs tegen elkaar in stromen. Het ene brengt suiker van een blad naar de wortel. Het andere brengt suiker van een lager blad naar de groeiende top.</p>
<p>Daarom zeg je bij bastvaten “van source naar sink” en niet “omlaag”.</p>`,
    voorkennis: [{ stap: 's-drukstroom', tekst: 'Stap: Van source naar sink', waarom: 'Daar staat wat een source en een sink zijn en waardoor het sap stroomt.' }]
  },
  's-esdoorn': {
    meer: `<p>Ahornsiroop komt van de suikeresdoorn, vooral in Canada en het noordoosten van de Verenigde Staten.</p>
<ol><li>In de herfst slaat de boom zetmeel op in het hout van de stam.</li>
<li>Aan het eind van de winter zet hij dat zetmeel om in suiker. Die komt in het sap van de houtvaten.</li>
<li>Boeren boren een gaatje in de stam en steken er een tuitje in. Het sap druppelt eruit.</li></ol>
<p>Het sap smaakt bijna als water: er zit maar een paar procent suiker in. Voor één liter siroop moet ongeveer veertig liter sap worden ingekookt.</p>
<p>Het tappen lukt alleen een paar weken per jaar, zolang het ’s nachts vriest en overdag dooit. Zodra de knoppen uitlopen, is het voorbij.</p>`
  },

  vervolg: [
    { naar: '../dissimilatie/index.html', tekst: 'Dissimilatie', waarom: 'Daar zie je hoe cellen in de wortel energie halen uit de suiker die ze krijgen.' },
    { naar: '../kringlopen/index.html', tekst: 'Kringlopen en omslagpunten', waarom: 'Daar zie je hoe stikstof in de bodem komt en weer in de plant.' },
    { naar: '../planten/index.html', tekst: 'Planten: bloei en groei', waarom: 'Daar zie je hoe een plant bloeit, zaden maakt en naar het licht groeit.' }
  ]
};
