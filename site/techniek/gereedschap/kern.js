/* kern.js – leerstof, vragen en nakijken van Gereedschap en machines.
   Geen DOM: alles is te testen met Node (bronnen/tests/gereedschap.test.mjs).
   Afspraak in de lijsten: bij opties, gevaar, doe en reden is het EERSTE antwoord goed.
   De vragen schudden de volgorde zelf. */

export const ONDERDELEN=[
  {id:'herkennen',titel:'Gereedschap herkennen',desc:'Leer de namen van het gereedschap op de werkbank.',ex:'stalen staaf met ribbels → vijl'},
  {id:'kiezen',titel:'Gereedschap kiezen',desc:'Kies het gereedschap dat past bij de klus en het materiaal.',ex:'aluminium buis doorzagen → ijzerzaag'},
  {id:'volgorde',titel:'Werkvolgorde',desc:'Zet de stappen van een klus in de goede volgorde.',ex:'meten → aftekenen → vastzetten → zagen'},
  {id:'machines',titel:'Machines in het lokaal',desc:'Herken de machines, hun gevaren en de regels.',ex:'kolomboor → werkstuk in de machineklem'},
  {id:'veilig',titel:'Veilig in de werkplaats',desc:'Zie wat er misgaat en ken de borden.',ex:'blauw bord met bril → oogbescherming'},
];

/* ---------- 1. Gereedschap ----------
   groep: waarvoor; lijkt: drie dingen die erop lijken (afleiders). */
export const GROEPEN={meten:'Meten en aftekenen',vast:'Vastzetten',zagen:'Zagen',glad:'Vijlen en schuren',verbinden:'Schroeven, hameren en knippen',boren:'Boren'};
export const GEREEDSCHAP=[
  {id:'duimstok',naam:'Duimstok',groep:'meten',herken:'Een meetlat die je uitvouwt, meestal 2 meter lang.',gebruik:'Lengtes meten, vooral op hout.',lijkt:['rolmaat','schuifmaat','winkelhaak']},
  {id:'rolmaat',naam:'Rolmaat',groep:'meten',herken:'Een metalen meetlint dat in een doosje oprolt.',gebruik:'Lange lengtes meten.',lijkt:['duimstok','schuifmaat','winkelhaak']},
  {id:'schuifmaat',naam:'Schuifmaat',groep:'meten',herken:'Een stalen meetlat met een bek die je kunt verschuiven.',gebruik:'Kleine maten heel precies meten, op tienden van een millimeter.',lijkt:['duimstok','rolmaat','winkelhaak']},
  {id:'winkelhaak',naam:'Winkelhaak',groep:'meten',herken:'Twee rechte stukken die een hoek van 90 graden maken.',gebruik:'Een haakse lijn aftekenen en controleren of iets haaks is.',lijkt:['duimstok','schuifmaat','kraspen']},
  {id:'potlood',naam:'Timmermanspotlood',groep:'meten',herken:'Een plat potlood met een brede stift.',gebruik:'Lijnen aftekenen op hout.',lijkt:['kraspen','centerpons','schroevendraaier']},
  {id:'kraspen',naam:'Kraspen',groep:'meten',herken:'Een stalen pen met een harde, scherpe punt.',gebruik:'Een lijn op metaal krassen.',lijkt:['potlood','centerpons','vijl']},
  {id:'centerpons',naam:'Centerpons',groep:'meten',herken:'Een kort stalen staafje met een korte punt. Je tikt erop met een hamer.',gebruik:'Een putje maken waar je gaat boren, zodat de boor niet wegloopt.',lijkt:['kraspen','potlood','schroevendraaier']},
  {id:'lijmklem',naam:'Lijmklem',groep:'vast',herken:'Een klem met een rail, twee bekken en een schroef met een handvat.',gebruik:'Werkstukken op de werkbank of tegen elkaar vastzetten.',lijkt:['bankschroef','combinatietang','winkelhaak']},
  {id:'bankschroef',naam:'Bankschroef',groep:'vast',herken:'Een zware klem met twee bekken, vast op de werkbank.',gebruik:'Een werkstuk muurvast zetten om te zagen of te vijlen.',lijkt:['lijmklem','combinatietang','schuifmaat']},
  {id:'fijnzaag',naam:'Fijnzaag',groep:'zagen',herken:'Een zaag met fijne tanden en een stijve rug.',gebruik:'Hout recht en netjes doorzagen.',lijkt:['ijzerzaag','figuurzaag','rasp']},
  {id:'ijzerzaag',naam:'IJzerzaag',groep:'zagen',herken:'Een beugel met een dun zaagblad met kleine tanden.',gebruik:'Metaal en kunststof doorzagen.',lijkt:['fijnzaag','figuurzaag','vijl']},
  {id:'figuurzaag',naam:'Figuurzaag',groep:'zagen',herken:'Een hoge beugel in de vorm van een U, met een heel dun zaagblad.',gebruik:'Bochten en figuren uit dun hout zagen.',lijkt:['ijzerzaag','fijnzaag','lijmklem']},
  {id:'vijl',naam:'Vijl',groep:'glad',herken:'Een stalen staaf met fijne ribbels en een handvat.',gebruik:'Metaal glad en precies op maat maken.',lijkt:['rasp','kraspen','schroevendraaier']},
  {id:'rasp',naam:'Rasp',groep:'glad',herken:'Lijkt op een vijl, maar heeft grove losse tandjes.',gebruik:'Snel hout weghalen en afronden.',lijkt:['vijl','schuurblok','fijnzaag']},
  {id:'schuurblok',naam:'Schuurblok',groep:'glad',herken:'Een blokje met schuurpapier eromheen.',gebruik:'Hout glad schuren.',lijkt:['rasp','vijl','lijmklem']},
  {id:'schroevendraaier',naam:'Schroevendraaier',groep:'verbinden',herken:'Een handvat met een stalen staaf. De punt past in de kop van een schroef.',gebruik:'Schroeven indraaien en losdraaien.',lijkt:['kraspen','vijl','centerpons']},
  {id:'klauwhamer',naam:'Klauwhamer',groep:'verbinden',herken:'Een hamer met aan één kant een gespleten klauw.',gebruik:'Spijkers inslaan en eruit trekken.',lijkt:['combinatietang','bankschroef','schroevendraaier']},
  {id:'combinatietang',naam:'Combinatietang',groep:'verbinden',herken:'Een tang met platte bekken en een kniprand.',gebruik:'Vastpakken, buigen en draad doorknippen.',lijkt:['klauwhamer','lijmklem','bankschroef']},
  {id:'accuboor',naam:'Accuboormachine',groep:'boren',herken:'Een boormachine met een accu onder het handvat.',gebruik:'Gaten boren en schroeven indraaien.',lijkt:['schroevendraaier','centerpons','klauwhamer']},
];

/* ---------- 2. Kiezen bij een klus ---------- opties: id's, eerste goed; reden: eerste goed */
export const KLUSSEN=[
  {vraag:'Je meet hoe lang een plank van ongeveer 2 meter is.',opties:['duimstok','schuifmaat','winkelhaak','kraspen'],reden:['Hij is lang genoeg en meet in millimeters','Hij meet op tienden van een millimeter','Hij maakt een hoek van 90 graden'],hint:'Je hebt iets lang nodig.'},
  {vraag:'Je meet de dikte van een dun stalen plaatje, zo precies mogelijk.',opties:['schuifmaat','duimstok','rolmaat','winkelhaak'],reden:['Met de verschuifbare bek meet je op tienden van een millimeter','Hij is het langst','Hij rolt vanzelf op'],hint:'Welk meetgereedschap is het preciest?'},
  {vraag:'Je tekent een lijn precies haaks op de rand van een plank.',opties:['winkelhaak','duimstok','schuifmaat','lijmklem'],reden:['De twee delen maken precies 90 graden','Hij is van hout','Hij houdt de plank vast'],hint:'Haaks betekent: een hoek van 90 graden.'},
  {vraag:'Je tekent een lijn af op een stalen strip.',opties:['kraspen','potlood','schroevendraaier','centerpons'],reden:['Een kras blijft goed zichtbaar op metaal','Hij heeft de dikste stift','Je slaat erop met een hamer'],hint:'Een potloodlijn veeg je makkelijk weg van metaal.'},
  {vraag:'Op een stalen strip staat een kruisje. Daar boor je straks een gat. Wat gebruik je eerst?',opties:['centerpons','kraspen','vijl','schroevendraaier'],reden:['In het putje loopt de boor niet weg','Hij maakt het gat al half','Hij maakt het metaal zacht'],hint:'De punt van de boor moet ergens in kunnen zakken.'},
  {vraag:'Je zaagt een houten lat recht door.',opties:['fijnzaag','ijzerzaag','figuurzaag','rasp'],reden:['De fijne tanden en de stijve rug geven een rechte, nette zaagsnede','Hij heeft het dunste blad','Hij zaagt bochten'],hint:'Recht zagen in hout.'},
  {vraag:'Je zaagt een stuk aluminium buis door.',opties:['ijzerzaag','fijnzaag','figuurzaag','rasp'],reden:['Het blad heeft kleine, harde tanden voor metaal','Het blad is het breedst','Hij is gemaakt voor hout'],hint:'Aluminium is een metaal.'},
  {vraag:'Je zaagt een vis uit een dun plaatje triplex.',opties:['figuurzaag','fijnzaag','ijzerzaag','vijl'],reden:['Met het heel dunne blad zaag je bochten','Hij zaagt het snelst rechtdoor','Hij is gemaakt voor metaal'],hint:'Een vis heeft bochten.'},
  {vraag:'De zaagkant van een stalen plaatje is ruw en scherp.',opties:['vijl','rasp','fijnzaag','kraspen'],reden:['Met de fijne ribbels maak je metaal glad','Hij haalt snel veel hout weg','Hij krast een lijn'],hint:'Je werkt aan metaal.'},
  {vraag:'Je rondt snel een hoek van een houten blok af.',opties:['rasp','vijl','fijnzaag','kraspen'],reden:['De grove tandjes halen snel hout weg','Hij maakt metaal glad','Hij zaagt recht'],hint:'Snel veel hout weghalen.'},
  {vraag:'Je maakt een houten kistje glad voordat je het verft.',opties:['schuurblok','rasp','vijl','kraspen'],reden:['Schuurpapier maakt het hout fijn en glad','Het haalt veel hout weg','Het krast een lijn'],hint:'Het hout moet niet kleiner worden, alleen gladder.'},
  {vraag:'Je zet een plank vast op de werkbank, zodat je met twee handen kunt zagen.',opties:['lijmklem','combinatietang','winkelhaak','schuifmaat'],reden:['Met de schroef klem je de plank op de bank','Je knijpt de plank vast','Hij meet of de plank recht ligt'],hint:'Iets dat klemt én groot genoeg is voor een plank.'},
  {vraag:'Een stalen strip moet muurvast zitten terwijl je vijlt.',opties:['bankschroef','combinatietang','winkelhaak','duimstok'],reden:['De zware bekken op de werkbank houden het werkstuk vast','Je houdt hem vast in je hand','Hij meet de strip'],hint:'Iets dat vast op de werkbank zit.'},
  {vraag:'Je draait een schroef in een plankje.',opties:['schroevendraaier','klauwhamer','combinatietang','centerpons'],reden:['De punt past in de kop van de schroef','Je slaat de schroef erin','Je knijpt de schroef vast'],hint:'Een schroef draai je.'},
  {vraag:'Een spijker zit scheef en moet eruit.',opties:['klauwhamer','schroevendraaier','schuifmaat','vijl'],reden:['Met de klauw trek je de spijker eruit','Je draait de spijker eruit','Je vijlt de spijker weg'],hint:'Welk gereedschap heeft een klauw?'},
  {vraag:'Je knipt een stukje koperdraad af.',opties:['combinatietang','klauwhamer','schroevendraaier','winkelhaak'],reden:['De kniprand knipt de draad door','Je slaat de draad door','Je draait de draad door'],hint:'Welk gereedschap heeft een kniprand?'},
  {vraag:'Je boort een gat in een plankje dat goed vastzit.',opties:['accuboor','centerpons','schroevendraaier','rasp'],reden:['Een draaiende boor maakt een rond gat','Je slaat het gat erin','Je raspt een gat'],hint:'Een gat maak je met een draaiende boor.'},
];

/* ---------- 3. Werkvolgorde ---------- stappen staan in de goede volgorde */
export const VOLGORDES=[
  {id:'lat',titel:'Een houten lat op lengte zagen',stappen:['Meten met de duimstok','Een haakse lijn aftekenen met potlood en winkelhaak','De lat vastzetten met een lijmklem','Zagen met de fijnzaag, net naast de lijn','De zaagkant glad schuren'],waarom:'Eerst meten en aftekenen, dan vastzetten en zagen. Je zaagt naast de lijn, zodat de lat niet te kort wordt.',ding:'fijnzaag'},
  {id:'gat',titel:'Een gat boren in een stalen strip',stappen:['Het midden aftekenen met kraspen en winkelhaak','Een putje slaan met de centerpons','De strip vastzetten in de machineklem','Boren met de kolomboormachine','De scherpe rand rond het gat wegvijlen'],waarom:'In het putje loopt de boor niet weg. De strip zit vast, zodat hij niet kan meedraaien.',ding:'kolomboor'},
  {id:'vijlen',titel:'Een stalen strip op maat vijlen',stappen:['Meten met de schuifmaat','De lijn krassen met de kraspen','De strip in de bankschroef zetten','Vijlen tot aan de lijn','Nameten met de schuifmaat'],waarom:'Je meet aan het eind opnieuw. Zo weet je zeker dat de maat klopt.',ding:'vijl'},
  {id:'vis',titel:'Een vis uit triplex zagen',stappen:['De vorm op het triplex tekenen','Het zaagplankje op de werkbank vastklemmen','Langs de lijn zagen met de figuurzaag, het blad rechtop','De randen glad schuren'],waarom:'Het zaagplankje geeft steun vlak bij het blad. Rechtop zagen geeft een rechte zaagkant.',ding:'figuurzaag'},
  {id:'schroeven',titel:'Twee plankjes vastschroeven',stappen:['De plek van de schroeven aftekenen','De plankjes vastklemmen','Voorboren met de accuboormachine','De schroeven indraaien'],waarom:'Voorboren voorkomt dat het hout splijt. De klem houdt de plankjes op hun plek.',ding:'accuboor'},
];

/* ---------- 4. Machines ---------- gevaar en regels: het eerste is goed (bij de vraag) */
export const PBM=[
  {id:'bril',naam:'Oogbescherming',bord:'Blauw rond bord met een gezicht en een veiligheidsbril.',wanneer:'Bij boren, zagen, slijpen, draaien en solderen: alles waar iets kan wegvliegen of spatten.'},
  {id:'gehoor',naam:'Gehoorbescherming',bord:'Blauw rond bord met een hoofd met oorkappen.',wanneer:'Bij machines die veel lawaai maken. Je docent zegt wanneer.'},
  {id:'stof',naam:'Stofmasker',bord:'Blauw rond bord met een hoofd met een mondkapje.',wanneer:'Bij schuren en zagen met veel fijn stof, als de afzuiging niet genoeg is.'},
  {id:'handschoen',naam:'Werkhandschoenen',bord:'Blauw rond bord met een handschoen.',wanneer:'Bij scherp of heet materiaal dragen. Nooit bij een draaiende machine: de handschoen kan worden meegetrokken.'},
  {id:'schoenen',naam:'Veiligheidsschoenen',bord:'Blauw rond bord met een schoen.',wanneer:'Als er zware dingen op je voeten kunnen vallen.'},
];
export const pbm=id=>PBM.find(x=>x.id===id);
export const MACHINES=[
  {id:'kolomboor',naam:'Kolomboormachine',herken:'Een boormachine op een zware kolom, met een tafel. Je trekt de boor met een hendel omlaag.',gebruik:'Rechte gaten boren in hout, metaal en kunststof.',
    gevaar:['Het werkstuk draait mee als je het met je hand vasthoudt','De boor wordt te koud','De tafel kan omvallen'],
    regels:['Zet het werkstuk vast in de machineklem','Houd het werkstuk met je hand vast, dan voel je beter wat er gebeurt','Druk zo hard mogelijk op de hendel'],
    draaiend:true,pbm:['bril'],lijkt:['draaibank','lintzaag','slijpmachine']},
  {id:'lintzaag',naam:'Lintzaagmachine',herken:'Een hoge machine. Het zaagblad loopt als een lint rond over twee wielen.',gebruik:'Rechte en licht gebogen zaagsneden in hout en kunststof.',
    gevaar:['Je vingers komen te dicht bij het doorlopende blad','Het blad wordt te warm om aan te raken','Het hout wordt te glad'],
    regels:['Zet de bovengeleiding vlak boven het werkstuk en gebruik een duwhout bij kleine stukken','Zet de bovengeleiding zo hoog mogelijk, dan zie je meer','Haal zaagsel weg terwijl het blad loopt'],
    draaiend:true,pbm:['bril'],lijkt:['decoupeerzaag','kolomboor','schuurmachine']},
  {id:'decoupeerzaag',naam:'Figuurzaagmachine',herken:'Een machine op de werkbank met een dun zaagblad dat snel op en neer gaat.',gebruik:'Bochten en figuren uit dun hout en kunststof zagen.',
    gevaar:['Het blad trekt het werkstuk omhoog en je vingers komen te dicht bij het blad','De machine wordt zwaar','Het blad gaat te langzaam'],
    regels:['Zet de aandrukvoet op het werkstuk en houd je vingers naast de zaaglijn','Til het werkstuk op als het blad blijft haken','Duw zo hard als je kunt, dan gaat het sneller'],
    draaiend:false,pbm:['bril'],lijkt:['lintzaag','schuurmachine','soldeerstation']},
  {id:'schuurmachine',naam:'Band- en schijfschuurmachine',herken:'Een machine met een draaiende schuurband en een draaiende schuurschijf.',gebruik:'Hout en kunststof glad en op maat schuren.',
    gevaar:['Er komt veel fijn stof vrij en je kunt je vingers schuren','Het hout wordt nat','De band maakt het hout langer'],
    regels:['Zet de afzuiging aan en schuur op de helft van de schijf die naar beneden draait','Houd een klein stukje met je vingertoppen tegen de band','Schuur op de helft van de schijf die omhoog draait'],
    draaiend:true,pbm:['bril','stof'],lijkt:['slijpmachine','lintzaag','draaibank']},
  {id:'slijpmachine',naam:'Bankslijpmachine',herken:'Een motor met aan beide kanten een slijpsteen achter een kap.',gebruik:'Gereedschap slijpen en scherpe randen van metaal afslijpen.',
    gevaar:['Er vliegen hete vonken en metaaldeeltjes weg','De steen wordt nat','Het metaal wordt langer'],
    regels:['Zet de steunplaat dicht bij de steen en draag een veiligheidsbril','Houd het werkstuk boven de steun, zonder steun','Slijp met de zijkant van de steen'],
    draaiend:true,pbm:['bril'],lijkt:['schuurmachine','kolomboor','draaibank']},
  {id:'draaibank',naam:'Draaibank',herken:'Een lange machine. Het werkstuk draait rond en een beitel neemt metaal weg.',gebruik:'Ronde werkstukken maken, zoals assen en ringen.',
    gevaar:['Haar, kleding of handschoenen kunnen om het draaiende werkstuk draaien','Het werkstuk wordt blauw','De beitel wordt bot van het licht'],
    regels:['Haal de sleutel uit de klauwplaat voordat je aanzet','Laat de sleutel in de klauwplaat zitten, dan ben je hem niet kwijt','Haal spanen weg met je hand terwijl het werkstuk draait'],
    draaiend:true,pbm:['bril'],lijkt:['kolomboor','slijpmachine','lintzaag']},
  {id:'soldeerstation',naam:'Soldeerstation',herken:'Een kastje met een draaiknop voor de temperatuur en een soldeerbout in een houder.',gebruik:'Elektrische onderdelen vastsolderen.',
    gevaar:['De punt van de bout is ongeveer 350 °C en de damp prikkelt je longen','Je krijgt een schok van de bout','De bout wordt vanzelf koud'],
    regels:['Leg de bout altijd terug in de houder en zet de afzuiging aan','Leg de bout even op tafel als je hem niet gebruikt','Blaas de damp weg met je mond'],
    draaiend:false,pbm:['bril'],lijkt:['decoupeerzaag','slijpmachine','schuurmachine']},
];
export const machine=id=>MACHINES.find(m=>m.id===id);
export const ding=id=>GEREEDSCHAP.find(x=>x.id===id)||MACHINES.find(x=>x.id===id);

/* ---------- 5. Veilig in de werkplaats ---------- plek: staat in de werkplaats */
export const SITUATIES=[
  {id:'boor',plek:'boor',tekst:'Een leerling boort een gat. Hij houdt het plaatje met zijn hand vast.',gevaar:['Het plaatje gaat meedraaien en raakt zijn hand','De boor wordt bot','Het gat wordt te klein'],
    doe:['Stoppen en het plaatje vastzetten in de machineklem','Het plaatje steviger vasthouden','Langzamer boren met je hand ernaast'],waarom:'Een boor kan blijven haken. Dan draait het werkstuk mee, met scherpe randen. In de machineklem kan dat niet.',hint:'Wat gebeurt er als de boor blijft haken?'},
  {id:'draai',plek:'draai',tekst:'Een leerling draagt werkhandschoenen bij de draaibank.',gevaar:['De handschoen wordt gegrepen en zijn hand wordt meegetrokken','De handschoen wordt vies','Hij voelt het werkstuk minder goed'],
    doe:['De handschoenen uitdoen voordat hij de draaibank aanzet','Dikkere handschoenen nemen','Alleen één handschoen aanhouden'],waarom:'Bij een draaiende machine draag je geen handschoenen. Een handschoen kan worden meegetrokken, en je hand gaat mee.',hint:'Wat doet een draaiend werkstuk met losse stof?'},
  {id:'lint',plek:'lint',tekst:'Een leerling veegt zaagsel weg met haar hand. Het zaagblad loopt nog.',gevaar:['Haar vingers raken het lopende zaagblad','Het zaagsel wordt warm','De machine raakt verstopt'],
    doe:['Wachten tot het blad stilstaat en dan een kwastje gebruiken','Sneller vegen','Het zaagsel wegblazen'],waarom:'Een zaagblad dat nog loopt, zie je slecht. Ruim pas op als de machine stilstaat.',hint:'Staat het blad al stil?'},
  {id:'slijp',plek:'slijp',tekst:'Een leerling slijpt een beitel zonder veiligheidsbril.',gevaar:['Een vonk of metaaldeeltje komt in zijn oog','De beitel wordt te scherp','De steen wordt kleiner'],
    doe:['Stoppen en eerst een veiligheidsbril opzetten','Zijn ogen bijna dichtdoen','Een stukje verder van de steen gaan staan'],waarom:'Bij slijpen vliegen hete deeltjes snel weg. Alleen een bril beschermt je ogen.',hint:'Waar vliegen de vonken heen?'},
  {id:'solder',plek:'solder',tekst:'De hete soldeerbout ligt naast de houder op tafel.',gevaar:['Iemand verbrandt zich of er schroeit iets','De bout wordt koud','Het soldeer wordt op'],
    doe:['De bout terugleggen in de houder','Een papiertje onder de bout leggen','De bout aan de rand van de tafel leggen'],waarom:'De punt is ongeveer 350 °C. In de houder raakt niemand hem per ongeluk.',hint:'Hoe heet is de punt?'},
  {id:'schuur',plek:'schuur',tekst:'Bij de schuurmachine hangt een wolk stof. De afzuiging staat uit.',gevaar:['Hij ademt fijn stof in','Het hout wordt te glad','De machine wordt te zwaar'],
    doe:['De afzuiging aanzetten en zo nodig een stofmasker dragen','Een raam opendoen en doorschuren','Sneller schuren, dan is het eerder klaar'],waarom:'Fijn houtstof is slecht voor je longen. Afzuiging haalt het weg waar het ontstaat.',hint:'Waar gaat het stof heen?'},
  {id:'haar',plek:'haar',tekst:'Een leerling met lang, los haar buigt zich over de figuurzaagmachine.',gevaar:['Haar raakt bekneld of komt bij het blad','Haar wordt vies','Ze ziet de lijn niet'],
    doe:['Eerst het haar vastbinden','Het haar met één hand vasthouden','Verder van de machine gaan staan en blijven zagen'],waarom:'Bind lang haar altijd vast bij machines. Een draaiend of bewegend deel kan het grijpen.',hint:'Wat kan los haar raken?'},
  {id:'snoer',plek:'snoer',tekst:'Een verlengsnoer ligt dwars over het looppad.',gevaar:['Iemand struikelt, misschien met gereedschap in de hand','Het snoer wordt koud','De stroom loopt weg'],
    doe:['Het snoer langs de muur leggen of de docent waarschuwen','Er een grote stap overheen maken','Het snoer met een plank afdekken'],waarom:'Looppaden blijven vrij. Wie struikelt met een zaag of een heet werkstuk, raakt gewond.',hint:'Wat gebeurt er als iemand hier loopt?'},
];
/* situaties zonder plek: losse vragen */
export const LOS=[
  {id:'noodstop',vraag:'Een machine doet iets onverwachts. Iemand roept om hulp.',opties:['Op de rode noodstop drukken','De machine uittrekken bij de stekker','Naar buiten rennen'],waarom:'De noodstop zet de stroom van de machines in één keer uit. Waarschuw daarna de docent.',hint:'Wat zet alles het snelst stil?'},
  {id:'toestemming',vraag:'Je wilt een machine gebruiken die je nog niet kent.',opties:['Eerst uitleg en toestemming vragen aan de docent','Kijken hoe een klasgenoot het doet en het dan proberen','Hem even kort aanzetten om te zien wat hij doet'],waarom:'Elke machine heeft eigen regels. Je gebruikt hem pas als je docent het heeft uitgelegd.',hint:'Wie beslist wie een machine mag gebruiken?'},
  {id:'stuk',vraag:'Het handvat van een hamer zit los.',opties:['De hamer niet gebruiken en het melden','Voorzichtig doorwerken','Het handvat vasthouden met plakband'],waarom:'Een loszittende kop kan wegvliegen. Kapot gereedschap gebruik je niet.',hint:'Wat kan er gebeuren met de kop?'},
  {id:'draagzaag',vraag:'Je loopt met een zaag door het lokaal.',opties:['De zaag langs je been dragen, tanden naar beneden','De zaag boven je hoofd houden','De zaag op je schouder leggen'],waarom:'Zo raak je niemand met de tanden.',hint:'Waar kunnen de tanden iemand raken?'},
];

/* ---------- vragen maken ---------- */
export const schud=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const keuze=(titel,opties,hint,waarom,tip,r)=>({soort:'keuze',titel,goed:0,opties:schud(opties.map((t,i)=>({v:i,t})),r),hint,waarom,tip});
const klein=t=>t[0].toLowerCase()+t.slice(1);
/* plek p in een lijst van n stappen: vóór stap p+1 */
export const plek=(p,n)=>p===0?'Helemaal aan het begin':p===n?'Helemaal aan het eind':`Tussen stap ${p} en stap ${p+1}`;

/* elke vraag: {id,ond,label,vraag,groot,beeld,na,stappen:[…],kort}. Het beeld verklapt het antwoord niet. */
export function vragenVoor(ond,r=Math.random){
  if(ond==='mix')return ONDERDELEN.flatMap(o=>vragenVoor(o.id,r));
  if(ond==='herkennen')return [
    ...GEREEDSCHAP.map(m=>({id:'h-'+m.id,ond,label:'plaatje → naam',vraag:'Kijk naar het plaatje.',groot:'Wat is dit?',beeld:{k:'ding',id:m.id,geheim:true},na:{k:'ding',id:m.id},kort:`${m.naam}: ${klein(m.gebruik)}`,stappen:[
      keuze('Hoe heet het?',[m.naam,...m.lijkt.map(x=>ding(x).naam)],m.herken,`${m.naam}. ${m.herken}`,'Kijk goed naar de vorm.',r),
      keuze('Waar gebruik je het voor?',[m.gebruik,...schud(GEREEDSCHAP.filter(x=>x!==m&&x.groep!==m.groep),r).slice(0,2).map(x=>x.gebruik)],'Denk aan de vorm: wat kun je ermee?',m.gebruik,'Daar heb je ander gereedschap voor.',r)]})),
    ...GEREEDSCHAP.map(m=>({id:'z-'+m.id,ond,label:'naam → plaatje',vraag:'Zoek het goede plaatje.',groot:m.naam,beeld:{k:'raster',ids:schud([m.id,...m.lijkt],r)},na:{k:'ding',id:m.id},kort:`${m.naam}: ${klein(m.gebruik)}`,stappen:[
      {soort:'plaatje',titel:'Welk plaatje hoort erbij?',goed:m.id,hint:m.herken,waarom:m.herken,tip:'Dat is ander gereedschap.'},
      keuze('Waar gebruik je het voor?',[m.gebruik,...schud(GEREEDSCHAP.filter(x=>x!==m&&x.groep!==m.groep),r).slice(0,2).map(x=>x.gebruik)],'Denk aan de vorm: wat kun je ermee?',m.gebruik,'Daar heb je ander gereedschap voor.',r)]}))];
  if(ond==='kiezen')return KLUSSEN.map((k,i)=>({id:'k-'+i,ond,label:'klus → gereedschap',vraag:'Wat pak je?',groot:k.vraag,beeld:{k:'raster',ids:schud(k.opties,r)},na:{k:'ding',id:k.opties[0]},kort:`${k.vraag} → ${ding(k.opties[0]).naam}`,stappen:[
    {soort:'plaatje',titel:'Kies het gereedschap',goed:k.opties[0],hint:k.hint,waarom:`${ding(k.opties[0]).naam}.`,tip:'Dat past hier niet goed bij.',namen:true},
    keuze('Waarom kies je dit?',k.reden,'Kijk naar de vorm en denk aan de klus.',k.reden[0]+'.','Dat klopt niet, of het helpt je hier niet.',r)]}));
  if(ond==='volgorde')return [
    ...VOLGORDES.map(v=>({id:'v-'+v.id,ond,label:'volgorde',vraag:'Zet de stappen in de goede volgorde.',groot:v.titel,beeld:{k:'ding',id:v.ding},kort:`${v.titel}: ${v.stappen.map(klein).join(' → ')}`,stappen:[
      {soort:'volgorde',titel:'Klik de stappen aan, van eerste naar laatste',goed:v.stappen.map((_,i)=>i),opties:schud(v.stappen.map((t,v)=>({v,t})),r),hint:'Wat moet je weten of klaarleggen voordat je kunt beginnen?',waarom:v.waarom,tip:'De volgorde klopt nog niet.'}]})),
    ...VOLGORDES.map(v=>{const mis=1+Math.floor(r()*(v.stappen.length-2)),rest=v.stappen.filter((_,i)=>i!==mis),andere=schud(VOLGORDES.filter(x=>x!==v).flatMap(x=>x.stappen),r).filter(t=>!v.stappen.includes(t)).slice(0,2);
      return {id:'o-'+v.id,ond,label:'stap ontbreekt',vraag:`${v.titel}. Eén stap ontbreekt.`,groot:rest.map((t,i)=>`${i+1}. ${t}`).join('<br>'),beeld:{k:'ding',id:v.ding},kort:`${v.titel}: ${klein(v.stappen[mis])} ontbrak`,stappen:[
        keuze('Welke stap ontbreekt?',[v.stappen[mis],...andere],'Loop de klus in gedachten door. Waar sla je iets over?',v.waarom,'Die stap hoort niet bij deze klus.',r),
        keuze('Waar hoort de stap?',[plek(mis,rest.length),...schud([...Array(rest.length+1).keys()].filter(x=>x!==mis),r).slice(0,2).map(x=>plek(x,rest.length))],'Wat moet er al klaar zijn voordat je deze stap doet?',`Goede volgorde: ${v.stappen.map(klein).join(' → ')}.`,'Op die plek kun je de stap nog niet doen.',r)]};})];
  if(ond==='machines'){
    const lijst=[];
    for(const m of MACHINES){
      lijst.push({id:'mh-'+m.id,ond,label:'machine herkennen',vraag:'Kijk naar het plaatje.',groot:'Welke machine is dit?',beeld:{k:'ding',id:m.id,geheim:true},na:{k:'ding',id:m.id},kort:`${m.naam}: ${klein(m.gebruik)}`,stappen:[
        keuze('Hoe heet de machine?',[m.naam,...m.lijkt.map(x=>machine(x).naam)],m.herken,`${m.naam}. ${m.herken}`,'Kijk goed naar de vorm.',r),
        keuze('Waar gebruik je hem voor?',[m.gebruik,...schud(MACHINES.filter(x=>x!==m),r).slice(0,2).map(x=>x.gebruik)],'Kijk naar wat er draait of beweegt.',m.gebruik,'Daar is een andere machine voor.',r)]});
      lijst.push({id:'mg-'+m.id,ond,label:'gevaar en regel',vraag:'Je werkt aan deze machine.',groot:m.naam,beeld:{k:'ding',id:m.id},kort:`${m.naam}: ${klein(m.regels[0])}`,stappen:[
        keuze('Wat is het grootste gevaar?',m.gevaar,'Wat beweegt er snel, of wat is heet?',m.gevaar[0]+'.','Dat is niet het gevaar hier.',r),
        keuze('Welke regel hoort hierbij?',m.regels,'Kies de regel die het gevaar weghaalt.',m.regels[0]+'.','Die regel maakt het juist gevaarlijker.',r)]});
    }
    for(const m of ['kolomboor','draaibank'].map(machine))
      lijst.push({id:'mn-'+m.id,ond,label:'niet dragen',vraag:'Je gaat werken aan deze machine.',groot:`Wat draag je <b>niet</b> bij de ${klein(m.naam)}?`,beeld:{k:'ding',id:m.id},kort:`${m.naam}: geen handschoenen`,stappen:[
        {soort:'plaatje',titel:'Kies het bord',goed:'handschoen',bord:true,ids:schud(['handschoen','bril','schoenen','gehoor'],r),hint:'Wat kan het draaiende deel grijpen?',waarom:'Werkhandschoenen. Een draaiend deel kan een handschoen grijpen, en je hand gaat mee.',tip:'Dat mag je hier wel dragen.',namen:true}]});
    lijst.push({id:'mp-schuur',ond,label:'bescherming',vraag:'Je gaat schuren aan de band- en schijfschuurmachine.',groot:'Welke twee beschermingsmiddelen draag je?',beeld:{k:'ding',id:'schuurmachine'},kort:'Schuurmachine: oogbescherming en stofmasker',stappen:[
      {soort:'meer',titel:'Kies 2 borden',goed:['bril','stof'],opties:schud(PBM.map(x=>({v:x.id,t:x.naam})),r),bord:true,hint:'Er komt stof vrij, en er kan iets wegvliegen.',waarom:'Een bril tegen wegvliegende deeltjes, een stofmasker tegen fijn stof. Zet ook de afzuiging aan.',tip:'Kijk wat er ontbreekt of wat je hier niet nodig hebt.'}]});
    return lijst;
  }
  if(ond==='veilig')return [
    ...SITUATIES.map(s=>({id:'s-'+s.id,ond,label:'gevaar',vraag:'Bekijk de situatie.',groot:s.tekst,beeld:{k:'werkplaats',open:[s.plek],zoom:s.plek},na:{k:'werkplaats',open:[],zoom:s.plek},kort:s.tekst,stappen:[
      keuze('Wat is het gevaar?',s.gevaar,s.hint,s.gevaar[0]+'.','Dat is niet het gevaar hier.',r),
      keuze('Wat doe je?',s.doe,'Kies wat het gevaar echt weghaalt.',s.waarom,'Dan blijft het gevaar bestaan.',r)]})),
    ...PBM.map(b=>({id:'b-'+b.id,ond,label:'bord → betekenis',vraag:'Kijk naar het bord.',groot:'Wat moet je doen?',beeld:{k:'bord',id:b.id},kort:`${b.naam}: ${klein(b.wanneer)}`,stappen:[
      keuze('Wat betekent dit bord?',[`${b.naam} dragen`,...schud(PBM.filter(x=>x!==b),r).slice(0,3).map(x=>`${x.naam} dragen`)],'Kijk naar het plaatje in het bord. Een blauw rond bord is een gebod: dit moet je doen.',b.wanneer,'Kijk nog eens naar het plaatje in het bord.',r)]})),
    ...LOS.map(l=>({id:'l-'+l.id,ond,label:'wat doe je?',vraag:'Wat doe je?',groot:l.vraag,beeld:{k:'werkplaats',open:[]},kort:`${l.vraag} → ${klein(l.opties[0])}`,stappen:[
      keuze('Kies wat je doet',l.opties,l.hint,l.waarom,'Dat is niet veilig genoeg.',r)]}))];
  return [];
}
export const ROUND_LEN=6,MASTER=5;
export function maakRonde(ond,r=Math.random){
  if(ond==='mix'){ // uit elk onderdeel één, en één extra
    const uit=ONDERDELEN.map(o=>schud(vragenVoor(o.id,r),r));const extra=schud(uit.map(l=>l[1]),r)[0];
    return schud([...uit.map(l=>l[0]),extra],r);
  }
  const alle=schud(vragenVoor(ond,r),r),uit=[],gehad=new Set(),label={};
  // liever afwisseling: niet twee keer hetzelfde ding, en de soorten vragen verdeeld
  const onderwerp=q=>ond==='volgorde'?q.id:q.id.split('-').slice(1).join('-');
  for(const max of [2,3,6])for(const q of alle){if(uit.length>=ROUND_LEN)break;if(uit.includes(q)||gehad.has(onderwerp(q)))continue;
    if((label[q.label]||0)>=max)continue;uit.push(q);gehad.add(onderwerp(q));label[q.label]=(label[q.label]||0)+1;}
  return schud(uit,r);
}
export function klopt(stap,antwoord){
  if(stap.soort==='meer')return Array.isArray(antwoord)&&antwoord.length===stap.goed.length&&stap.goed.every(x=>antwoord.includes(x));
  if(stap.soort==='volgorde')return Array.isArray(antwoord)&&antwoord.length===stap.goed.length&&antwoord.every((x,i)=>x===stap.goed[i]);
  return antwoord===stap.goed;
}
/* bij een foute volgorde: tot waar klopt het? */
export const goedTot=(stap,antwoord)=>{let i=0;while(i<antwoord.length&&antwoord[i]===stap.goed[i])i++;return i;};

/* ---------- Uitleg: stap voor stap per onderdeel ---------- */
const g=id=>ding(id).naam.toLowerCase();
export const UITLEG={
  herkennen:[
    {id:'herkennen-groepen',h:'Gereedschap in groepen',p:'Gereedschap kun je indelen naar wat je ermee doet: <b>meten en aftekenen, vastzetten, zagen, vijlen en schuren, schroeven en hameren, boren</b>. Weet je wat je wilt doen, dan weet je in welke groep je zoekt.',b:{k:'raster',ids:['duimstok','lijmklem','fijnzaag','vijl'],namen:true}},
    {id:'herkennen-meten',h:'Meten',p:`De <b>${g('duimstok')}</b> en de <b>${g('rolmaat')}</b> meten lengtes in millimeters. De <b>${g('schuifmaat')}</b> meet kleine maten veel preciezer: op tienden van een millimeter.`,b:{k:'raster',ids:['duimstok','rolmaat','schuifmaat','winkelhaak'],namen:true}},
    {id:'herkennen-aftekenen',h:'Aftekenen',p:`Op hout teken je af met een <b>${g('potlood')}</b>, op metaal met een <b>${g('kraspen')}</b>. Met de <b>${g('winkelhaak')}</b> teken je een lijn haaks op de rand. Waar je gaat boren in metaal, sla je een putje met de <b>${g('centerpons')}</b>.`,b:{k:'raster',ids:['potlood','kraspen','winkelhaak','centerpons'],namen:true}},
    {id:'herkennen-vastzetten',h:'Vastzetten',p:`Een werkstuk dat beweegt, zaag of vijl je niet netjes. En je hand zit dan te dicht bij de zaag. Zet het vast met een <b>${g('lijmklem')}</b> of in de <b>${g('bankschroef')}</b>.`,b:{k:'raster',ids:['lijmklem','bankschroef'],namen:true}},
    {id:'herkennen-zagen',h:'Zagen',p:`De <b>${g('fijnzaag')}</b> zaagt hout recht. De <b>${g('ijzerzaag')}</b> heeft kleine tanden voor metaal en kunststof. Met de <b>${g('figuurzaag')}</b> zaag je bochten in dun hout.`,b:{k:'raster',ids:['fijnzaag','ijzerzaag','figuurzaag'],namen:true}},
    {id:'herkennen-vijlen',h:'Vijlen en schuren',p:`Een <b>${g('vijl')}</b> heeft fijne ribbels: voor metaal. Een <b>${g('rasp')}</b> heeft grove tandjes: snel hout weghalen. Met een <b>${g('schuurblok')}</b> maak je hout glad.`,b:{k:'raster',ids:['vijl','rasp','schuurblok'],namen:true}},
    {id:'herkennen-verbinden',h:'Verbinden en boren',p:`Een schroef draai je met de <b>${g('schroevendraaier')}</b>. Een spijker sla je met de <b>${g('klauwhamer')}</b>; met de klauw trek je hem eruit. Met de <b>${g('combinatietang')}</b> pak, buig en knip je. Met de <b>${g('accuboor')}</b> boor je gaten.`,b:{k:'raster',ids:['schroevendraaier','klauwhamer','combinatietang','accuboor'],namen:true}},
  ],
  kiezen:[
    {id:'kiezen-klus',h:'Begin bij de klus',p:'Vraag jezelf eerst: wat ga ik doen? <b>Meten, aftekenen, vastzetten, zagen, glad maken of verbinden?</b> Kies daarna pas het gereedschap.',b:{k:'raster',ids:['duimstok','lijmklem','fijnzaag','schroevendraaier'],namen:true}},
    {id:'kiezen-materiaal',h:'Kijk naar het materiaal',p:'Hout en metaal vragen ander gereedschap. Hout zaag je met de <b>fijnzaag</b>, metaal met de <b>ijzerzaag</b>. Op hout teken je met een <b>potlood</b>, op metaal met een <b>kraspen</b>. Metaal maak je glad met een <b>vijl</b>, hout met een <b>rasp</b> of <b>schuurblok</b>.',b:{k:'raster',ids:['fijnzaag','ijzerzaag','potlood','kraspen'],namen:true}},
    {id:'kiezen-precies',h:'Precies of snel?',p:'De <b>schuifmaat</b> is preciezer dan de duimstok. De <b>rasp</b> is sneller dan het schuurblok, maar ruwer. Kies wat de klus vraagt.',b:{k:'raster',ids:['schuifmaat','duimstok','rasp','schuurblok'],namen:true}},
    {id:'kiezen-bocht',h:'Recht of in een bocht?',p:'Rechte zaagsneden maak je met de <b>fijnzaag</b> of de ijzerzaag. Voor bochten heb je een dun blad nodig: de <b>figuurzaag</b>.',b:{k:'raster',ids:['fijnzaag','figuurzaag'],namen:true}},
  ],
  volgorde:[
    {id:'volgorde-denken',h:'Eerst denken, dan doen',p:'Bijna elke klus gaat zo: <b>meten → aftekenen → vastzetten → bewerken → afwerken en controleren</b>. Wie halverwege nog moet meten, maakt fouten.',b:{k:'raster',ids:['duimstok','winkelhaak','lijmklem','fijnzaag'],namen:true}},
    {id:'volgorde-naast-de-lijn',h:'Zaag naast de lijn',p:'De zaag haalt een strookje hout weg: de <b>zaagsnede</b>. Zaag je óp de lijn, dan wordt je werkstuk een paar millimeter te kort. Zaag dus net naast de lijn, aan de kant van het afval.',b:{k:'ding',id:'fijnzaag'}},
    {id:'volgorde-boren',h:'Boren in metaal',p:'Teken het midden af met de kraspen. Sla een <b>putje</b> met de centerpons: daarin loopt de boor niet weg. Zet de strip vast in de <b>machineklem</b>. Vijl na het boren de scherpe rand weg.',b:{k:'ding',id:'kolomboor'}},
    {id:'volgorde-voorboren',h:'Voorboren',p:'Draai je een schroef zomaar in een dun plankje, dan kan het hout <b>splijten</b>. Boor eerst een klein gaatje voor. Dat heet <b>voorboren</b>.',b:{k:'ding',id:'accuboor'}},
    {id:'volgorde-meet-opnieuw',h:'Meet opnieuw',p:'Ben je klaar? <b>Meet opnieuw</b>. Zo weet je zeker dat de maat klopt voordat je verder bouwt.',b:{k:'ding',id:'schuifmaat'}},
  ],
  machines:[
    {id:'machines-sterk',h:'Een machine is sterk en snel',p:'Een machine stopt niet als jij je vergist. Gebruik een machine alleen <b>na uitleg en met toestemming</b> van je docent. Er staat altijd maar één leerling aan de knoppen.',b:{k:'werkplaats',open:[]}},
    ...MACHINES.map(m=>({id:`machines-${m.id}`,h:m.naam,p:`${m.herken} <b>Gebruik:</b> ${klein(m.gebruik)} <b>Let op:</b> ${klein(m.gevaar[0])}. <b>Regel:</b> ${klein(m.regels[0])}.`,b:{k:'ding',id:m.id}})),
    {id:'machines-handschoenen',h:'Geen handschoenen bij draaiende delen',p:'Bij de kolomboor, de draaibank en andere machines die draaien: <b>geen handschoenen</b>, lang haar vast, mouwen strak en geen sieraden. Wat los zit, kan worden gegrepen.',b:{k:'borden',ids:['bril','handschoen'],nee:'handschoen'}},
  ],
  veilig:[
    {id:'veilig-werkplaats',h:'Een veilige werkplaats',p:'Looppaden zijn vrij. Gereedschap ligt op de werkbank, niet op de grond. Je draagt een <b>schort of werkjas</b> en bindt lang haar vast.',b:{k:'werkplaats',open:[]}},
    {id:'veilig-borden',h:'Blauwe borden: dit moet je doen',p:'Een <b>blauw rond bord</b> is een gebod. Het plaatje zegt wat je draagt. Deze borden hangen bij de machines.',b:{k:'borden',ids:PBM.map(x=>x.id)}},
    ...PBM.slice(0,4).map(b=>({id:`veilig-${b.id}`,h:b.naam,p:`${b.bord} <b>Wanneer?</b> ${b.wanneer}`,b:{k:'bord',id:b.id}})),
    {id:'veilig-noodstop',h:'De noodstop',p:'In de werkplaats zit een grote <b>rode noodstop</b>. Daarmee gaat de stroom van de machines in één keer uit. Druk erop als er iets misgaat, en waarschuw de docent.',b:{k:'noodstop'}},
    {id:'veilig-mis',h:'Gaat er iets mis?',p:'Snijd je je, gaat er iets kapot of zie je iets onveiligs? <b>Waarschuw meteen de docent</b>. Kapot gereedschap gebruik je niet.',b:{k:'werkplaats',open:[]}},
  ],
};
