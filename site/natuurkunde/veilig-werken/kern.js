/* kern.js – leerstof, vragen en nakijken van Veilig werken en practicummateriaal.
   Geen DOM: alles is te testen met Node (bronnen/tests/veilig-werken.test.mjs). */

export const ONDERDELEN=[
  {id:'veilig',titel:'Veilig werken',desc:'Zie het gevaar en kies wat je doet. Ook bij ruiken en proeven.',ex:'tas in het gangpad → struikelen'},
  {id:'middelen',titel:'Veiligheidsmiddelen',desc:'Weet wat er in het lokaal hangt en waarvoor het is.',ex:'spat in je oog → oogdouche'},
  {id:'materiaal',titel:'Practicummateriaal herkennen',desc:'Leer de namen van glaswerk en ander materiaal.',ex:'kegelvorm met smalle hals → erlenmeyer'},
  {id:'kiezen',titel:'Het juiste materiaal kiezen',desc:'Kies wat past bij je proef en bouw een opstelling.',ex:'50 mL precies afmeten → maatcilinder'},
  {id:'brander',titel:'De gasbrander',desc:'De onderdelen, de drie vlammen en het instellen.',ex:'rustig verwarmen → blauwe vlam'},
];

/* ---------- 1. Veilig werken ----------
   plek: staat in het lokaal; anders beeld: losse tekening. gevaar en doe: het eerste antwoord is goed. */
export const SITUATIES=[
  {id:'tas',plek:'tas',tekst:'Een schooltas staat in het gangpad.',gevaar:['Iemand struikelt erover','De tas vliegt vanzelf in brand','De docent ziet de tas niet'],
    doe:['De tas onder de tafel of op de afgesproken plek zetten','Een grote stap over de tas heen nemen','De tas voor de deur zetten'],waarom:'Looproutes blijven vrij. Iemand met heet water of glaswerk kan anders vallen.',hint:'Wat gebeurt er als iemand hier langs loopt met een bekerglas?'},
  {id:'haar',plek:'haar',tekst:'Een leerling met lang, los haar werkt bij een brander.',gevaar:['Het haar vat vlam','De vlam gaat uit','Het haar wordt nat'],
    doe:['Het haar vastbinden voordat de brander aangaat','Het haar met één hand weghouden','Sneller werken'],waarom:'Haar brandt snel. Bind lang haar altijd vast, ook als de brander verder weg staat.',hint:'Kijk naar de afstand tussen het haar en de vlam.'},
  {id:'bril',plek:'bril',tekst:'Een leerling schenkt een vloeistof over. De veiligheidsbril ligt op tafel.',gevaar:['Er spat vloeistof in het oog','De vloeistof verandert in water','De bril raakt kwijt'],
    doe:['Stoppen en eerst de bril opzetten','Je ogen bijna dichtdoen','Alleen wegkijken'],waarom:'Een spat komt onverwacht. Een bril op tafel beschermt niemand.',hint:'Welk deel van het lichaam is nu niet beschermd?'},
  {id:'eten',plek:'eten',tekst:'Er ligt een boterham naast de proef en er staat een blikje.',gevaar:['Er komt een gevaarlijke stof in iemands mond','Het brood wordt droog','Het blikje lekt stroom'],
    doe:['Eten en drinken het lokaal uit; hier eet of drink je nooit','Het blikje met een viltje afdekken','Snel opeten voor de proef begint'],waarom:'Op de tafel en je handen kunnen resten van stoffen zitten. Die komen via eten in je mond.',hint:'Wat kan er op de tafel hebben gezeten?'},
  {id:'fles',plek:'fles',beeld:'fles',tekst:'Er staat een open fles zonder etiket.',gevaar:['Je weet niet welke stof het is; die kan schadelijk zijn','Zonder etiket is de fles leeg','Een fles zonder etiket is altijd water'],
    doe:['Niet aankomen en de docent waarschuwen','Voorzichtig ruiken om de stof te herkennen','De inhoud door de gootsteen spoelen'],waarom:'Een onbekende stof onderzoek je niet zelf. De docent beslist wat ermee gebeurt.',hint:'Wat weet je niet over deze stof?'},
  {id:'uitgang',plek:'uitgang',tekst:'Voor de nooduitgang staan dozen.',gevaar:['Bij brand kan niemand snel naar buiten','De dozen worden vies','De deur gaat vanzelf open'],
    doe:['Het meteen tegen de docent zeggen, zodat de uitgang vrijkomt','Wachten tot er een ontruiming is','De dozen hoger stapelen'],waarom:'Een nooduitgang moet altijd vrij zijn. Bij een ontruiming is er geen tijd om dozen te verplaatsen.',hint:'Denk aan een ontruiming.'},
  {id:'ruiken',plek:'ruiken',tekst:'Een leerling ruikt met de neus vlak boven een erlenmeyer.',gevaar:['Schadelijke damp komt in de neus en longen','De vloeistof koelt te snel af','De erlenmeyer breekt'],
    doe:['Stoppen. Ruik alleen als de docent het zegt: op afstand, en wuif een beetje damp naar je toe','Korter ruiken','Diep inademen en snel wegdraaien'],waarom:'Zelfs dan alleen bij een stof die de docent geschikt vindt. Wuiven maakt een gevaarlijke damp niet veilig.',hint:'Waar gaat de damp heen?'},
  {id:'vlam',plek:'vlam',tekst:'Een brander staat aan met een blauwe vlam. Er staat niemand bij.',gevaar:['De blauwe vlam zie je slecht; iemand verbrandt zich','De brander wordt te koud','De vlam wordt vanzelf geel'],
    doe:['De docent waarschuwen, zodat de brander uitgaat','De vlam nog groter maken','Er een papier voor zetten'],waarom:'Laat een brandende brander nooit alleen. Heb je de vlam even niet nodig, gebruik dan de gele pauzevlam en blijf erbij.',hint:'Hoe goed zie je een blauwe vlam?'},
  {id:'rennen',beeld:'rennen',tekst:'Een leerling rent door het lokaal.',gevaar:['Botsen en stoffen of glaswerk omstoten','De vloer slijt','De proef gaat te langzaam'],
    doe:['Rustig lopen en afstand houden','Alleen rennen als het gangpad leeg is','Roepen dat je eraan komt'],waarom:'Iemand kan net heet water of glaswerk dragen.',hint:'Wie lopen er nog meer?'},
  {id:'poeder',beeld:'poeder',tekst:'Op tafel staat een wit poeder. Het lijkt op suiker.',gevaar:['Het kan giftig zijn, ook al lijkt het op suiker','Het kan te zoet zijn','Het kan smelten in je hand'],
    doe:['Nooit proeven. Vraag de docent wat het is','Een korreltje op je tong leggen','Een klasgenoot laten proeven'],waarom:'Suiker, zout en schadelijke poeders lijken op elkaar. Je proeft in het lokaal nooit een stof.',hint:'Kun je aan de kleur zien of iets eetbaar is?'},
  {id:'etiket',beeld:'etiket',tekst:'Op een fles zit een los etiket met “zout”. Je twijfelt of het klopt.',gevaar:['Er kan een andere stof in zitten dan op het etiket staat','Zout bederft in een fles','Een los etiket kan scheuren'],
    doe:['Niet gebruiken en de docent vragen','Proeven of het zout is','Het etiket beter vastplakken en doorwerken'],waarom:'Bij twijfel stop je. Een verkeerde stof kan een proef gevaarlijk maken.',hint:'Wat weet je zeker over de inhoud?'},
  {id:'heet',beeld:'heet',tekst:'Een reageerbuis is net verwarmd. Je wilt hem pakken.',gevaar:['Je verbrandt je: heet glas ziet er hetzelfde uit als koud glas','Het glas wordt weer zand','De vloeistof bevriest'],
    doe:['Laten afkoelen en een reageerbuisknijper gebruiken','Even voelen hoe heet het is','Vasthouden met je mouw'],waarom:'Aan glas zie je niet of het heet is. Ga ervan uit dat het heet is.',hint:'Kun je zien hoe warm glas is?'},
  {id:'scherven',beeld:'scherven',tekst:'Er valt een bekerglas kapot op de grond.',gevaar:['Je snijdt je aan het glas en er kan een stof aan zitten','Het glas lost op','De scherven worden heet'],
    doe:['Afstand houden en de docent waarschuwen','De scherven met je handen oprapen','De scherven onder de tafel schuiven'],waarom:'De docent weet of er een gevaarlijke stof in zat en hoe je het veilig opruimt.',hint:'Wat kan er, behalve glas, nog op de grond liggen?'},
  {id:'gifbijtend',beeld:'gifbijtend',tekst:'Thuis: een kind heeft een slok gootsteenontstopper gedronken. Die stof is bijtend.',gevaar:['De stof beschadigt de mond en de slokdarm','Het kind krijgt alleen een vieze smaak','De stof wordt in de maag vanzelf water'],
    doe:['Meteen de huisarts bellen, of 112 bij ernstige klachten. Laat het kind de mond spoelen en uitspugen','Het kind laten overgeven','Een uur afwachten of het kind pijn krijgt'],waarom:'Laat iemand die iets bijtends dronk nooit overgeven. De stof komt dan nóg een keer langs de slokdarm.',hint:'Waar komt de stof langs als iemand overgeeft?'},
  {id:'gifolie',beeld:'gifolie',tekst:'Thuis: een kind heeft lampolie gedronken.',gevaar:['De olie kan in de longen komen','De olie kan gaan branden in de maag','De olie kleurt de tanden'],
    doe:['Meteen bellen en het kind niet laten overgeven','Het kind op zijn rug kloppen tot het overgeeft','Een glas melk geven en afwachten'],waarom:'Lampolie en terpentine zijn dun. Bij overgeven komen ze makkelijk in de longen. Dat is gevaarlijk.',hint:'De luchtpijp en de slokdarm liggen vlak naast elkaar.'},
  {id:'gifwijzer',beeld:'gifwijzer',tekst:'Thuis: iemand heeft iets giftigs binnengekregen. Je belt om hulp.',gevaar:['Zonder informatie weet de arts niet welke hulp nodig is','De telefoon kan giftig worden','De arts mag je niet helpen'],
    doe:['De verpakking erbij pakken en vertellen: wat, hoeveel en wanneer','De verpakking snel weggooien','Eerst zelf een middel tegen gif kopen'],waarom:'Op de verpakking staat welke stof het is. Op de Gifwijzer lees je per soort gif wat je moet doen.',hint:'Wat wil een arts als eerste weten?'},
];

/* ---------- 2. Veiligheidsmiddelen ---------- */
export const MIDDELEN=[
  {id:'oogdouche',naam:'Oogdouche',herken:'Een bakje met twee waterstralen omhoog.',functie:'Ogen spoelen met veel water.',weet:'Waarschuw meteen de docent en begin direct met spoelen. Spoel lang door: minstens 10 minuten. Sommige lokalen hebben een oogwasfles.',
    vraag:['Er spat een druppel vloeistof in iemands oog. Welk middel heb je nodig?','Iemand wrijft met een vieze vinger in zijn oog. Het prikt erg. Welk middel heb je nodig?']},
  {id:'nooddouche',naam:'Nooddouche',herken:'Een grote douchekop aan een buis, met een trekstang.',functie:'Lichaam en kleding afspoelen met veel water.',weet:'Voor een grote hoeveelheid van een gevaarlijke stof op je lichaam of kleding. Je kunt er ook brandende kleding mee blussen.',
    vraag:['Iemand krijgt een groot glas met een bijtende vloeistof over zijn kleren. Welk middel heb je nodig?','Een bijtende stof loopt over iemands arm en trui. Welk middel heb je nodig?']},
  {id:'branddeken',naam:'Branddeken',herken:'Een rode kast met twee banden eraan.',functie:'Een kleine brand afdekken, zodat er geen zuurstof meer bij komt.',weet:'Trek aan de banden om de deken eruit te halen. Laat de docent handelen.',
    vraag:['Een bakje op tafel brandt. De docent wil het vuur afdekken. Wat pakt de docent?','De mouw van een labjas vat vlam. De docent wil de vlam met een doek verstikken. Wat pakt de docent?']},
  {id:'brandblusser',naam:'Brandblusser',herken:'Een rode fles met een slang.',functie:'Een beginnende brand blussen met een blusmiddel.',weet:'Niet elk blusmiddel past bij elke brand. Blussen is werk voor de docent.',
    vraag:['Er brandt een prullenbak. De docent wil een blusmiddel spuiten. Wat pakt de docent?','Een beginnende brand is te groot om af te dekken. Waarmee kan de docent blussen?']},
  {id:'noodstop',naam:'Noodstop',herken:'Een grote rode drukknop op een geel plaatje.',functie:'Gas en stroom in het lokaal in één keer uitzetten.',weet:'Wat de knop precies uitzet, verschilt per lokaal. Vraag het je docent.',
    vraag:['Het gas en de stroom in het lokaal moeten in één keer uit. Waar druk je op?','Er komt gas uit een kapotte slang. Alle gaskranen moeten meteen dicht. Wat gebruik je?']},
  {id:'nooduitgang',naam:'Nooduitgang',herken:'Een groen bord met een rennende figuur.',functie:'Het lokaal veilig en snel verlaten.',weet:'Houd de uitgang altijd vrij. Volg bij een ontruiming je docent.',
    vraag:['Het ontruimingsalarm gaat. Hoe ga je het lokaal uit?','Er is veel rook en de gewone deur is geblokkeerd. Waar ga je heen?']},
];

/* ---------- 3. Practicummateriaal ---------- foto = id in de afbeeldingencatalogus; fotonaam = wat het is (anders een realistische illustratie) */
export const MATERIAAL=[
  {id:'maatcilinder',naam:'Maatcilinder',herken:'Smal en hoog glas met veel streepjes en een brede voet.',gebruik:'Een volume precies afmeten.',foto:'maatcilinder-10ml-vloeistof-a',fotonaam:'Foto',lijkt:['reageerbuis','bekerglas','erlenmeyer']},
  {id:'bekerglas',naam:'Bekerglas',herken:'Breed glas met een schenktuit en een paar streepjes.',gebruik:'Vloeistof opvangen, mengen en verwarmen.',foto:'bekerglas-150ml-close-up',fotonaam:'Foto',lijkt:['maatcilinder','erlenmeyer','kookkolf']},
  {id:'erlenmeyer',naam:'Erlenmeyer',herken:'Glas in de vorm van een kegel, met een smalle hals.',gebruik:'Mengen door te zwenken, zonder te morsen.',foto:'erlenmeyer-vergelijking',lijkt:['kookkolf','bekerglas','maatcilinder']},
  {id:'kookkolf',naam:'Kookkolf',herken:'Glas met een bolle onderkant en een smalle hals.',gebruik:'Een vloeistof koken. Hij staat niet zelf: zet hem vast.',foto:'rondbodemkolf-vergelijking',lijkt:['erlenmeyer','bekerglas','reageerbuis']},
  {id:'reageerbuis',naam:'Reageerbuis',herken:'Een smal glazen buisje met een ronde bodem.',gebruik:'Een proefje doen met weinig stof.',foto:'reageerbuizen-vergelijking',lijkt:['maatcilinder','kookkolf','borstel']},
  {id:'rek',naam:'Reageerbuisrek',herken:'Een houder met gaten op een rij.',gebruik:'Reageerbuizen rechtop neerzetten.',foto:'reageerbuizen-vergelijking',lijkt:['driepoot','statief','knijper']},
  {id:'knijper',naam:'Reageerbuisknijper',herken:'Een houten knijper met een lang handvat.',gebruik:'Een hete reageerbuis vasthouden.',foto:'reageerbuisknijper-foto',fotonaam:'Foto',lijkt:['klem','borstel','rek']},
  {id:'borstel',naam:'Reageerbuisborstel',herken:'Een dunne steel met haren aan het eind.',gebruik:'Een reageerbuis van binnen schoonmaken.',foto:null,lijkt:['knijper','klem','reageerbuis']},
  {id:'statief',naam:'Statief',herken:'Een zware voet met een staaf en een klem.',gebruik:'Glaswerk stevig op hoogte houden.',foto:'statief-vergelijking',lijkt:['driepoot','klem','voet']},
  {id:'klem',naam:'Statiefklem',herken:'Een metalen arm met twee grijpers en een schroef.',gebruik:'Glaswerk vastzetten aan de staaf van een statief.',foto:null,lijkt:['knijper','statief','voet']},
  {id:'voet',naam:'Statiefvoet',herken:'Een zwaar, plat blok met een gat voor een staaf.',gebruik:'De staaf van een statief rechtop houden.',foto:null,lijkt:['klem','driepoot','statief']},
  {id:'driepoot',naam:'Driepoot met gaasje',herken:'Een metalen ring op drie poten, met gaas erop.',gebruik:'Glaswerk boven een brander zetten.',foto:'driepoot-met-gaasje-lijntekening-v1',fotonaam:'Lijntekening',lijkt:['rek','statief','voet']},
  {id:'brander',naam:'Gasbrander',herken:'Een metalen buis op een voet, met een gasslang.',gebruik:'Een stof verwarmen met een vlam.',foto:'gasbrander-vlamstanden',lijkt:['statief','driepoot','maatcilinder']},
];
export const mat=id=>MATERIAAL.find(m=>m.id===id);

/* ---------- 4. Kiezen ---------- opties: het eerste is goed; reden: het eerste is goed */
export const KIEZEN=[
  {vraag:'Je wilt 50 mL water zo precies mogelijk afmeten.',opties:['maatcilinder','bekerglas','erlenmeyer','reageerbuis'],reden:['Hij is smal en heeft veel streepjes','Hij is het grootst','Er staat een tuit aan'],hint:'Welk glaswerk heeft de meeste streepjes?'},
  {vraag:'Je vangt ongeveer 100 mL spoelwater op. Precies meten hoeft niet.',opties:['bekerglas','maatcilinder','reageerbuis','rek'],reden:['Hij is breed en je kunt er makkelijk in en uit schenken','Hij meet het precieste','Hij staat altijd in een rek'],hint:'Breed en makkelijk schenken is hier handig.'},
  {vraag:'Je mengt een vloeistof door te zwenken. Je wilt niet morsen.',opties:['erlenmeyer','bekerglas','maatcilinder','driepoot'],reden:['De smalle hals houdt de vloeistof binnen','De bodem is rond','De schaal is heel precies'],hint:'Bij welke vorm spat er weinig uit?'},
  {vraag:'Je doet een proefje met een paar druppels stof.',opties:['reageerbuis','bekerglas','kookkolf','maatcilinder'],reden:['Er is weinig ruimte nodig, dus je ziet de stof goed','Hij kan zelf rechtop staan','Hij heeft een schenktuit'],hint:'Denk aan klein glaswerk.'},
  {vraag:'Je zet drie reageerbuizen even rechtop weg.',opties:['rek','knijper','driepoot','klem'],reden:['In de gaten blijven de buizen rechtop staan','Je kunt het vasthouden','Het kan op het vuur'],hint:'Een reageerbuis heeft een ronde bodem.'},
  {vraag:'Je houdt één reageerbuis vast boven een vlam.',opties:['knijper','rek','borstel','bekerglas'],reden:['Je hand blijft uit de buurt van het hete glas','Je kunt er drie buizen in zetten','Je maakt de buis ermee schoon'],hint:'Het glas wordt heet.'},
  {vraag:'Je maakt een reageerbuis van binnen schoon.',opties:['borstel','knijper','klem','reageerbuis'],reden:['De haren komen tot onder in de smalle buis','Hij houdt de buis vast','Hij droogt het glas'],hint:'Je moet helemaal onderin komen.'},
  {vraag:'Je zet een bekerglas met water boven een brander.',opties:['driepoot','rek','voet','knijper'],reden:['Het glas staat stabiel boven de vlam','Het hout houdt de warmte vast','Je kunt er een staaf in zetten'],hint:'De vlam moet eronder passen.'},
  {vraag:'Je kookt een vloeistof in glaswerk met een bolle onderkant.',opties:['kookkolf','maatcilinder','erlenmeyer','bekerglas'],reden:['De bolle vorm verdeelt de warmte goed','Hij meet precies','Hij staat stevig op tafel'],hint:'Let op de vorm van de onderkant.'},
  {vraag:'Een kookkolf moet stevig op hoogte blijven.',opties:['statief','rek','voet','borstel'],reden:['De klem houdt de hals vast en de voet staat stevig','De kolf past in een gat','Het gaas houdt de kolf tegen'],hint:'Een bolle kolf kan niet zelf staan.'},
  {vraag:'De voet en de staaf staan al. Je wilt er een reageerbuis aan vastzetten.',opties:['klem','knijper','voet','rek'],reden:['Je schroeft hem aan de staaf vast','Je houdt hem in je hand','Hij staat los op tafel'],hint:'Je hebt je handen vrij nodig.'},
  {vraag:'Je hebt een vlam nodig die je kunt instellen.',opties:['brander','driepoot','statief','kookkolf'],reden:['Je regelt het gas en de lucht apart','Hij staat op drie poten','Hij is van glas'],hint:'Waar komt het gas uit?'},
];
/* nodig: precies deze; er liggen ook spullen die je niet nodig hebt */
export const OPSTELLINGEN=[
  {id:'verwarmen',titel:'Water verwarmen in een bekerglas',taak:'Je verwarmt water in een bekerglas. Je hoeft het glas niet vast te houden.',nodig:['bekerglas','driepoot','brander'],extra:['rek','knijper','maatcilinder'],waarom:'De brander staat onder de driepoot. Het bekerglas staat op het gaasje.',hint:'Wat staat er onder, wat in het midden en wat bovenop?'},
  {id:'buis',titel:'Een reageerbuis verwarmen',taak:'Je verwarmt een klein beetje vloeistof. Je houdt het glas zelf vast.',nodig:['reageerbuis','knijper','brander'],extra:['bekerglas','rek','borstel'],waarom:'Met de knijper houd je de buis schuin boven de vlam. Richt de opening nooit op iemand.',hint:'Weinig vloeistof, heet glas en een vlam.'},
  {id:'kolf',titel:'Een vloeistof koken in een kolf',taak:'Je kookt een vloeistof in glaswerk met een bolle onderkant. Het glas blijft vanzelf op hoogte.',nodig:['kookkolf','statief','brander'],extra:['rek','maatcilinder','knijper'],waarom:'De klem van het statief houdt de hals vast. De brander staat onder de kolf.',hint:'Een bolle kolf kan niet zelf staan.'},
  {id:'afmeten',titel:'Precies afmeten en dan mengen',taak:'Je meet 50 mL water precies af. Daarna meng je het door te zwenken.',nodig:['maatcilinder','erlenmeyer'],extra:['rek','brander','borstel'],waarom:'Meten doe je in de maatcilinder. Zwenken doe je in de erlenmeyer.',hint:'Je doet twee dingen: meten en mengen.'},
  {id:'opruimen',titel:'Reageerbuizen opruimen',taak:'Je maakt een gebruikte reageerbuis schoon en zet hem rechtop weg.',nodig:['reageerbuis','borstel','rek'],extra:['brander','driepoot','maatcilinder'],waarom:'Met de borstel kom je onder in de buis. In het rek blijft hij rechtop staan.',hint:'Schoonmaken en daarna wegzetten.'},
];

/* ---------- 5. Brander ---------- volgorde = de nummers in de tekening */
export const BRANDERDELEN=[
  {id:'schoorsteen',naam:'Schoorsteen',functie:'Hier mengen gas en lucht.',plek:'de hoge metalen buis'},
  {id:'luchtschijf',naam:'Luchtschijf',functie:'Regelt hoeveel lucht erbij komt.',plek:'de brede ring onder de buis'},
  {id:'gasregelknop',naam:'Gasregelknop',functie:'Regelt hoeveel gas er stroomt.',plek:'de zwarte draaiknop'},
  {id:'gasslang',naam:'Gasslang',functie:'Brengt het gas van de gele gaskraan op de tafel naar de brander.',plek:'de rode slang'},
  {id:'voet',naam:'Voet',functie:'Laat de brander stevig staan.',plek:'de ronde onderkant'},
];
export const VLAMMEN={
  uit:{naam:'Geen vlam',gebruik:'Er stroomt geen gas.'},
  geel:{naam:'Gele pauzevlam',gebruik:'Goed zichtbaar. Voor als je even niet verwarmt.'},
  blauw:{naam:'Blauwe vlam',gebruik:'Voor rustig verwarmen.'},
  ruisend:{naam:'Ruisende blauwe vlam',gebruik:'De heetste vlam. Voor sterk verwarmen.'},
};
/* zelfde grenzen als branderToestand in gedeeld/brander.js (de test vergelijkt ze) */
export const vlamSoort=(lucht,gas)=>gas<=.02?'uit':lucht<.25?'geel':lucht<.7?'blauw':'ruisend';
export const INSTELLEN=[
  {doel:'geel',vraag:'Je moet even wachten op je groepje. Stel de pauzevlam in.',hint:'De pauzevlam moet goed zichtbaar zijn. Hoeveel lucht hoort daarbij?'},
  {doel:'blauw',vraag:'Verwarm water rustig. Stel de goede vlam in.',hint:'Zet de luchtschijf ongeveer half open.'},
  {doel:'ruisend',vraag:'Verhit een stof heel sterk. Stel de heetste vlam in.',hint:'Meer lucht geeft een hetere vlam.'},
  {doel:'uit',vraag:'Zorg dat er geen gas door de brander stroomt.',hint:'Zonder gas is er geen vlam.'},
];
export const VOORSPEL=[
  {van:[.05,.6],naar:[.9,.6],vraag:'Het gas blijft gelijk. Je draait de luchtschijf van dicht naar ver open. Wat gebeurt er?',opties:['De gele vlam wordt blauw en gaat ruisen','De vlam gaat uit','De vlam blijft geel en wordt groter'],waarom:'Er komt meer zuurstof bij het gas. Het gas verbrandt beter en de vlam wordt heter.',hint:'Wat doet extra zuurstof met een vlam?'},
  {van:[.5,.3],naar:[.5,1],vraag:'De lucht blijft gelijk. Je draait het gas verder open. Wat gebeurt er?',opties:['De blauwe vlam wordt groter','De vlam wordt geel','De vlam gaat uit'],waarom:'Er stroomt meer gas. Er is dus meer brandstof.',hint:'Je verandert alleen de hoeveelheid gas.'},
  {van:[.9,.7],naar:[.05,.7],vraag:'Het gas blijft gelijk. Je draait de luchtschijf dicht. Wat gebeurt er?',opties:['De blauwe vlam wordt geel','De vlam wordt heter','De vlam gaat uit'],waarom:'Er komt minder zuurstof bij het gas. In de gele vlam gloeien kleine roetdeeltjes.',hint:'Er komt nu minder zuurstof bij.'},
];

/* ---------- vragen maken ---------- */
export const schud=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const keuze=(titel,opties,hint,waarom,tip,r)=>({soort:'keuze',titel,goed:0,opties:schud(opties.map((t,i)=>({v:i,t})),r),hint,waarom,tip});

/* elke vraag: {id,label,vraag,groot,beeld,stappen:[…],kort}. beeld verklapt het antwoord niet. */
export function vragenVoor(ond,r=Math.random){
  if(ond==='mix')return ONDERDELEN.flatMap(o=>vragenVoor(o.id,r));
  if(ond==='veilig')return SITUATIES.map(s=>({id:'v-'+s.id,ond,label:'gevaar',vraag:'Bekijk de situatie.',groot:s.tekst,beeld:s.plek?{k:'lokaal',open:[s.plek],zoom:s.plek}:{k:'situatie',id:s.beeld},
    na:s.plek?{k:'lokaal',open:[],zoom:s.plek}:null,kort:s.tekst,stappen:[
      keuze('Wat is het gevaar?',s.gevaar,s.hint,s.gevaar[0]+'.','Dat is niet het gevaar hier.',r),
      keuze('Wat doe je?',s.doe,'Kies wat het gevaar echt weghaalt.',s.waarom,'Dan blijft het gevaar bestaan.',r)]}));
  if(ond==='middelen')return [
    ...MIDDELEN.flatMap(m=>m.vraag.map((v,i)=>({id:`m-${m.id}-${i}`,ond,label:'situatie → middel',vraag:'Wat heb je nodig?',groot:v,beeld:{k:'lokaal',open:[]},kort:`${m.naam}: ${m.functie}`,stappen:[
      keuze('Kies het middel',[m.naam,...schud(MIDDELEN.filter(x=>x!==m),r).slice(0,3).map(x=>x.naam)],m.functie,`${m.naam}: ${m.functie}`,'Dat middel is voor iets anders.',r),
      {soort:'aanwijzen',titel:'Wijs het aan in het lokaal',goed:m.id,hint:m.herken,waarom:m.weet,tip:'Dat is een ander middel.'}]}))),
    ...MIDDELEN.map(m=>({id:'n-'+m.id,ond,label:'plaatje → naam',vraag:'Kijk naar het plaatje.',groot:'Welk middel is dit?',beeld:{k:'middel',id:m.id},kort:`${m.naam}: ${m.functie}`,stappen:[
      keuze('Hoe heet het?',[m.naam,...schud(MIDDELEN.filter(x=>x!==m),r).slice(0,3).map(x=>x.naam)],m.herken,`Dit is de ${m.naam.toLowerCase()}.`,'Kijk nog eens goed naar de vorm.',r),
      keuze('Waarvoor is het?',[m.functie,...schud(MIDDELEN.filter(x=>x!==m),r).slice(0,2).map(x=>x.functie)],'Denk aan wat er kan misgaan.',m.weet,'Dat hoort bij een ander middel.',r)]}))];
  if(ond==='materiaal')return [
    ...MATERIAAL.map(m=>({id:'h-'+m.id,ond,label:'plaatje → naam',vraag:'Kijk naar het plaatje.',groot:'Wat is dit?',beeld:{k:'materiaal',id:m.id,geheim:true},na:{k:'materiaal',id:m.id},kort:`${m.naam}: ${m.gebruik}`,stappen:[
      keuze('Hoe heet het?',[m.naam,...m.lijkt.map(x=>mat(x).naam)],m.herken,`${m.naam}. ${m.herken}`,'Kijk goed naar de vorm.',r),
      keuze('Waar gebruik je het voor?',[m.gebruik,...schud(MATERIAAL.filter(x=>x!==m),r).slice(0,2).map(x=>x.gebruik)],'Denk aan de vorm: wat kun je ermee?',m.gebruik,'Daar heb je ander materiaal voor.',r)]})),
    ...MATERIAAL.map(m=>({id:'z-'+m.id,ond,label:'naam → plaatje',vraag:'Zoek het goede plaatje.',groot:m.naam,beeld:{k:'raster',ids:schud([m.id,...m.lijkt],r)},na:{k:'materiaal',id:m.id},kort:`${m.naam}: ${m.gebruik}`,stappen:[
      {soort:'plaatje',titel:'Welk plaatje hoort erbij?',goed:m.id,hint:m.herken,waarom:m.herken,tip:'Dat is ander materiaal.'},
      keuze('Waar gebruik je het voor?',[m.gebruik,...schud(MATERIAAL.filter(x=>x!==m),r).slice(0,2).map(x=>x.gebruik)],'Denk aan de vorm: wat kun je ermee?',m.gebruik,'Daar heb je ander materiaal voor.',r)]}))];
  if(ond==='kiezen')return [
    ...KIEZEN.map((k,i)=>({id:'k-'+i,ond,label:'taak → materiaal',vraag:'Wat pak je?',groot:k.vraag,beeld:{k:'raster',ids:schud(k.opties,r)},na:{k:'materiaal',id:k.opties[0]},kort:`${k.vraag} → ${mat(k.opties[0]).naam}`,stappen:[
      {soort:'plaatje',titel:'Kies het materiaal',goed:k.opties[0],hint:k.hint,waarom:`${mat(k.opties[0]).naam}.`,tip:'Dat past hier niet goed bij.',namen:true},
      keuze('Waarom kies je dit?',k.reden,'Kijk naar de vorm en denk aan de taak.',k.reden[0]+'.','Dat klopt niet, of het helpt je hier niet.',r)]})),
    ...OPSTELLINGEN.map(o=>({id:'o-'+o.id,ond,label:'opstelling',vraag:'Bouw de opstelling.',groot:o.taak,beeld:{k:'opstelling',id:o.id,gekozen:[]},kort:`${o.titel}: ${o.nodig.map(x=>mat(x).naam.toLowerCase()).join(', ')}`,stappen:[
      {soort:'meer',titel:`Pak ${o.nodig.length} spullen`,goed:o.nodig,opties:schud([...o.nodig,...o.extra],r).map(v=>({v,t:mat(v).naam})),opst:o.id,hint:o.hint,waarom:o.waarom,tip:'Kijk wat er ontbreekt of wat je niet nodig hebt.'}]}))];
  if(ond==='brander')return [
    ...BRANDERDELEN.map((d,i)=>({id:'d-'+d.id,ond,label:'onderdeel',vraag:'Kijk naar de nummers bij de brander.',groot:`Welk nummer is de ${d.naam.toLowerCase()}?`,beeld:{k:'nummers'},na:{k:'nummers',id:d.id},kort:`${d.naam}: ${d.functie}`,stappen:[
      {soort:'keuze',titel:'Kies het nummer',goed:i,opties:BRANDERDELEN.map((_,j)=>({v:j,t:String(j+1)})),hint:`Zoek ${d.plek}.`,waarom:`De ${d.naam.toLowerCase()} is ${d.plek}.`,tip:'Dat is een ander onderdeel.'},
      keuze('Wat doet het?',[d.functie,...schud(BRANDERDELEN.filter(x=>x!==d),r).slice(0,2).map(x=>x.functie)],'De naam van het onderdeel helpt je.',d.functie,'Dat doet een ander onderdeel.',r)]})),
    ...[['geel',.05,.6],['blauw',.5,.7],['ruisend',.95,.8]].map(([v,l,g])=>({id:'w-'+v,ond,label:'vlam herkennen',vraag:'Kijk naar de vlam.',groot:'Welke vlam is dit?',beeld:{k:'brander',lucht:l,gas:g,geheim:true},kort:`${VLAMMEN[v].naam}: ${VLAMMEN[v].gebruik}`,stappen:[
      keuze('Kies de vlam',[v,...['geel','blauw','ruisend'].filter(x=>x!==v)].map(x=>VLAMMEN[x].naam),'Let op de kleur en op hoe ver de luchtschijf open staat.',VLAMMEN[v].naam+'.','Kijk naar de kleur en naar de opening boven de luchtschijf.',r),
      keuze('Waarvoor gebruik je hem?',[v,...['geel','blauw','ruisend'].filter(x=>x!==v)].map(x=>VLAMMEN[x].gebruik),'Blauw is heet. Geel zie je goed.',VLAMMEN[v].gebruik,'Dat hoort bij een andere vlam.',r)]})),
    ...INSTELLEN.map(s=>({id:'s-'+s.doel,ond,label:'instellen',vraag:'Stel de brander in.',groot:s.vraag,beeld:{k:'brander',lucht:s.doel==='blauw'?.05:.5,gas:.5,geheim:true},kort:`${s.vraag} → ${VLAMMEN[s.doel].naam}`,stappen:[
      {soort:'instellen',titel:'Draai aan de gasregelknop en de luchtschijf',goed:s.doel,start:[s.doel==='blauw'?.05:.5,.5],hint:s.hint,waarom:`${VLAMMEN[s.doel].naam}. ${VLAMMEN[s.doel].gebruik}`,tip:'Dit is nog niet de goede vlam.'}]})),
    {id:'g-kraan',ond,label:'gaskraan of knop',vraag:'De brander brandt nog.',groot:'Je bent klaar met verwarmen. In welke volgorde sluit je af?',beeld:{k:'brander',lucht:.5,gas:.6,geheim:true},na:{k:'brander',lucht:.5,gas:0},kort:'Afsluiten: eerst de gaskraan op de tafel, dan de gasregelknop.',stappen:[
      keuze('Wat doe je eerst?',['De gele gaskraan op de tafel dichtdraaien','De gasregelknop op de brander dichtdraaien','De luchtschijf ver opendraaien'],'Begin waar het gas vandaan komt.','Er komt geen gas meer in de slang. De vlam gaat uit.','Dat is niet de eerste stap.',r),
      keuze('Wat doe je daarna?',['De gasregelknop op de brander dichtdraaien','De gasslang lostrekken','De gaskraan weer opendraaien'],'De brander moet klaarstaan voor de volgende keer.','Zo staat de brander dicht als iemand de gaskraan weer opendraait.','Zo sluit je niet veilig af.',r)]},
    ...VOORSPEL.map((s,i)=>({id:'p-'+i,ond,label:'voorspellen',vraag:'Voorspel wat er gebeurt.',groot:s.vraag,beeld:{k:'brander',lucht:s.van[0],gas:s.van[1],geheim:true},na:{k:'brander',lucht:s.naar[0],gas:s.naar[1]},kort:s.opties[0],stappen:[
      keuze('Wat gebeurt er?',s.opties,s.hint,s.waarom,'Denk aan wat je verandert: gas of lucht.',r)]}))];
  return [];
}
export const ROUND_LEN=6,MASTER=5;
export function maakRonde(ond,r=Math.random){
  if(ond==='mix'){ // uit elk onderdeel één, en één extra
    const uit=ONDERDELEN.map(o=>schud(vragenVoor(o.id,r),r));const extra=schud(uit.map(l=>l[1]),r)[0];
    return schud([...uit.map(l=>l[0]),extra],r);
  }
  const alle=schud(vragenVoor(ond,r),r),uit=[],gehad=new Set(),label={};
  // liever afwisseling: niet twee keer hetzelfde onderwerp, en de soorten vragen verdeeld
  const onderwerp=q=>q.id.split('-')[1]+(ond==='kiezen'||ond==='brander'?q.id[0]:'');
  for(const max of [2,3,6])for(const q of alle){if(uit.length>=ROUND_LEN)break;if(uit.includes(q)||gehad.has(onderwerp(q)))continue;
    if(ond!=='veilig'&&(label[q.label]||0)>=max)continue;uit.push(q);gehad.add(onderwerp(q));label[q.label]=(label[q.label]||0)+1;}
  return schud(uit,r);
}
export function klopt(stap,antwoord){
  if(stap.soort==='meer')return antwoord.length===stap.goed.length&&stap.goed.every(x=>antwoord.includes(x));
  if(stap.soort==='instellen')return vlamSoort(antwoord[0],antwoord[1])===stap.goed;
  return antwoord===stap.goed;
}

/* ---------- Uitleg: stap voor stap per onderdeel ---------- */
export const UITLEG={
  veilig:[
    {id:'veilig-kijk',h:'Kijk eerst, werk daarna',p:'Een practicum begint met kijken. Is het gangpad vrij? Ligt alles klaar? Lees daarna het <b>voorschrift</b>: daar staat stap voor stap wat je doet.',b:{k:'lokaal',open:[]}},
    {id:'veilig-gangpad',h:'Houd het gangpad vrij',p:'Een tas in het gangpad is een <b>struikelgevaar</b>. Zet hem onder de tafel. Loop rustig: iemand kan net heet water dragen. Ook de nooduitgang blijft altijd vrij.',b:{k:'lokaal',open:['tas'],zoom:'tas'}},
    {id:'veilig-bescherm',h:'Bescherm jezelf',p:'Zet je <b>veiligheidsbril</b> op en doe je labjas dicht. Een spat zie je niet aankomen. Bind lang haar vast: haar brandt snel.',b:{k:'lokaal',open:['haar'],zoom:'haar'}},
    {id:'veilig-proef-nooit',h:'Eet, drink en proef nooit',p:'Op je handen en op de tafel kunnen stoffen zitten. Eten en drinken horen dus niet in het lokaal. <b>Proef nooit een stof</b>, ook niet als je denkt dat je hem kent.',b:{k:'situatie',id:'poeder'}},
    {id:'veilig-ruiken',h:'Ruiken: alleen als het mag',p:'Ruik alleen als je docent zegt dat het mag. Houd afstand en <b>wuif</b> een beetje damp naar je neus. Wuiven maakt een gevaarlijke damp niet veilig.',b:{k:'lokaal',open:[],zoom:'ruiken'}},
    {id:'veilig-mis',h:'Gaat er iets mis?',p:'Gaat er iets stuk, knoei je of verbrand je je? <b>Waarschuw meteen de docent.</b> Ook als het klein lijkt. Ruim scherven nooit met je handen op.',b:{k:'situatie',id:'scherven'}},
    {id:'veilig-gifwijzer',h:'De Gifwijzer',p:'Heeft iemand iets giftigs binnengekregen? <b>Bel meteen</b> de huisarts. Is iemand suf, benauwd of bewusteloos? Bel <b>112</b>. Op de <b>Gifwijzer</b> staat per soort gif wat je doet. Bij een <b>bijtende stof</b> of <b>lampolie</b> laat je iemand <b>nooit overgeven</b>. Houd de verpakking erbij.',b:{k:'situatie',id:'gifwijzer'}},
  ],
  middelen:[
    {id:'middelen-waar',h:'Weet waar alles hangt',p:'Zoek deze zes middelen op in je eigen lokaal. Bij een ongeluk heb je geen tijd om te zoeken. Waarschuw <b>altijd meteen je docent</b>.',b:{k:'lokaal',open:[]}},
    ...MIDDELEN.map(m=>({id:`middelen-${m.id}`,h:m.naam,p:`<b>${m.functie}</b> Je herkent het zo: ${m.herken[0].toLowerCase()+m.herken.slice(1)} ${m.weet}`,b:{k:'lokaal',open:[],nadruk:m.id}})),
  ],
  materiaal:[
    {id:'materiaal-vorm',h:'Kijk naar de vorm',p:'Aan de vorm zie je waar iets voor is. <b>Smal</b> met veel streepjes: precies meten. <b>Breed</b>: opvangen en schenken. <b>Smalle hals</b>: zwenken zonder te morsen.',b:{k:'raster',ids:['maatcilinder','bekerglas','erlenmeyer','kookkolf'],namen:true}},
    ...['maatcilinder','bekerglas','erlenmeyer','kookkolf','reageerbuis'].map(id=>({id:`materiaal-${id}`,h:mat(id).naam,p:`${mat(id).herken} <b>Gebruik:</b> ${mat(id).gebruik[0].toLowerCase()+mat(id).gebruik.slice(1)}`,b:{k:'materiaal',id}})),
    {id:'materiaal-bij-reageerbuis',h:'Bij de reageerbuis',p:'In het <b>rek</b> zet je buizen rechtop. Met de <b>knijper</b> houd je één hete buis vast. Met de <b>borstel</b> maak je hem schoon.',b:{k:'raster',ids:['rek','knijper','borstel','reageerbuis'],namen:true}},
    {id:'materiaal-neerzetten',h:'Neerzetten en vastzetten',p:'Op de <b>driepoot met gaasje</b> staat glaswerk boven een brander. Een <b>statief</b> bestaat uit een <b>voet</b>, een staaf en een <b>klem</b>.',b:{k:'raster',ids:['driepoot','statief','klem','voet'],namen:true}},
  ],
  kiezen:[
    {id:'kiezen-taak',h:'Begin bij de taak',p:'Vraag jezelf eerst af: wat ga ik doen? <b>Meten, mengen, verwarmen of vasthouden?</b> Kies daarna pas het materiaal.',b:{k:'raster',ids:['maatcilinder','erlenmeyer','brander','knijper'],namen:true}},
    {id:'kiezen-precies',h:'Precies meten of opvangen?',p:'Op een bekerglas staan ook streepjes. Die zijn <b>grof</b>. Wil je precies 50 mL, neem dan een maatcilinder.',b:{k:'opstelling',id:'afmeten',gekozen:['maatcilinder','erlenmeyer']}},
    {id:'kiezen-driepoot',h:'Verwarmen op de driepoot',p:'Van onder naar boven: <b>brander, driepoot met gaasje, bekerglas</b>. Het gaasje verdeelt de warmte. Zo staat het glas stabiel.',b:{k:'opstelling',id:'verwarmen',gekozen:['driepoot','brander','bekerglas']}},
    {id:'kiezen-reageerbuis',h:'Een reageerbuis verwarmen',p:'Houd de buis schuin vast met de <b>knijper</b> en beweeg hem rustig heen en weer. Richt de opening <b>nooit op iemand</b>, ook niet op jezelf.',b:{k:'opstelling',id:'buis',gekozen:['brander','reageerbuis','knijper']}},
    {id:'kiezen-kolf',h:'Een kolf vastzetten',p:'Een kookkolf is bol en valt om. De <b>klem van het statief</b> houdt de hals vast.',b:{k:'opstelling',id:'kolf',gekozen:['statief','kookkolf','brander']}},
  ],
  brander:[
    {id:'brander-onderdelen',h:'De onderdelen',p:'Op de tafel zit de <b>gele gaskraan</b>. Van daar stroomt het gas door de <b>gasslang</b> (4) naar de brander. Met de <b>gasregelknop</b> (3) kies je hoeveel gas. Met de <b>luchtschijf</b> (2) kies je hoeveel lucht. In de <b>schoorsteen</b> (1) mengen ze.',b:{k:'nummers'}},
    {id:'brander-geel',h:'Gele vlam: pauze',p:'De luchtschijf is <b>dicht</b>. Er komt weinig zuurstof bij. De vlam is geel en goed zichtbaar. Gebruik hem als je even niet verwarmt. Hij maakt glas zwart van het roet.',b:{k:'brander',lucht:.05,gas:.6}},
    {id:'brander-blauw',h:'Blauwe vlam: rustig verwarmen',p:'De luchtschijf is <b>half open</b>. Er is genoeg zuurstof. De vlam is blauw en heet. Let op: je ziet hem slecht.',b:{k:'brander',lucht:.5,gas:.7}},
    {id:'brander-ruisend',h:'Ruisende vlam: sterk verwarmen',p:'De luchtschijf is <b>ver open</b>. Je hoort de vlam ruisen. Dit is de <b>heetste</b> vlam.',b:{k:'brander',lucht:.95,gas:.8}},
    {id:'brander-gas-lucht',h:'Gas en lucht doen iets anders',p:'Meer <b>gas</b> maakt de vlam groter. Meer <b>lucht</b> maakt de vlam blauwer en heter. Een echte brander steek je alleen aan zoals je docent het voordoet.',b:{k:'brander',lucht:.5,gas:1}},
    {id:'brander-uit',h:'Klaar? Eerst de gaskraan',p:'Draai eerst de <b>gele gaskraan op de tafel</b> dicht. Er komt geen gas meer in de slang en de vlam gaat uit. Draai daarna de <b>gasregelknop</b> op de brander dicht.',b:{k:'brander',lucht:.5,gas:0}},
  ],
};
