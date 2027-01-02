/* Vragenbank Stoffenlab (#646 fase 3). Zie overdracht/toetslab-stoffenlab.md. */
(function(){
const BB=['vmbo-bk'], KB=['vmbo-kgt'], TL=['vmbo-gt'];
const BK=[...BB,...KB], KT=[...KB,...TL], ALLE=[...BB,...KB,...TL];
const LAB=(onderdeel,niveau='onder')=>[
  `../scheikunde/stoffenlab.html?niveau=${niveau}&onderdeel=${onderdeel}&tab=uitleg`,
  'Oefen dit bij Stoffen',
];
const leerdoelen=[
  {id:'veilig',t:'Je kunt een etiket lezen en veilig werken met stoffen.',lab:LAB('ovw')},
  {id:'eig',t:'Je kunt stofeigenschappen aanwijzen en gebruiken om stoffen te herkennen.',lab:LAB('oeig')},
  {id:'zuiver',t:'Je kunt aan de samenstelling zien of iets een zuivere stof of een mengsel is.',lab:LAB('ozm')},
  {id:'mengsels',t:'Je kunt oplossingen, suspensies en emulsies herkennen aan wat je waarneemt.',lab:LAB('omg')},
  {id:'massa',t:'Je kunt de massa van de inhoud meten met een weegschaal.',lab:LAB('omas')},
  {id:'volume',t:'Je kunt het volume aflezen, meten of berekenen.',lab:LAB('oev'),rekenminimum:true},
  {id:'dicht',t:'Je kunt met massa, volume en dichtheid stoffen vergelijken.',lab:LAB('orho'),rekenminimum:true},
  {id:'fasen',t:'Je kunt fasen en faseovergangen herkennen en benoemen.',lab:LAB('fa','vmbo')},
  {id:'deeltjes',t:'Je kunt met een deeltjesmodel beschrijven wat een stof doet.',lab:LAB('fa','vmbo')},
  {id:'traject',t:'Je kunt meetgegevens over smelten en koken uitleggen.',lab:LAB('kt','vmbo')},
];

/* Een stilstaand deeltjesbeeld toont plaats en afstand. Vorm onderscheidt soorten ook zonder kleur. */
const stippen={
  rooster:[[35,65],[55,65],[75,65],[35,85],[55,85],[75,85]],
  vloeibaar:[[34,80],[49,83],[67,77],[81,87],[50,67],[72,63]],
  gas:[[22,26],[76,25],[106,43],[53,55],[32,89],[97,87]],
};
function deeltjesbeeld(punten,omschrijving){
  return 'svg:<svg viewBox="0 0 130 108" class="qfig" role="img" aria-label="'+omschrijving+'">'+
    '<rect x="2" y="2" width="126" height="104" rx="4" fill="#fff" stroke="#16233b" stroke-width="2"/>'+
    punten.map(([x,y,vierkant])=>vierkant
      ?`<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="#c36f43" stroke="#16233b"/>`
      :`<circle cx="${x}" cy="${y}" r="5" fill="#4a84d6" stroke="#16233b"/>`).join('')+'</svg>';
}

const vragen=[];
function hergebruik(bankId,ld,niv,regels){
  // De bouw laadt de twee bronbanken vóór deze bank, ook in de losse versie.
  const bank=TOETSLAB.banken.find(b=>b.id===bankId);
  if(!bank) throw new Error(`Ontbrekende Stoffenlab-bronbank: ${bankId}`);
  for(const [bronId,wijziging] of regels){
    const bron=bank.vragen.find(q=>q.id===bronId);
    if(!bron) throw new Error(`Onbekende Stoffenlab-bronvraag: ${bankId}/${bronId}`);
    const id=`${bankId}-${bronId}`;
    vragen.push({...bron,id,ld,niv,familie:id,...wijziging});
  }
}
const onder=(ld,niv,regels)=>hergebruik('stoffen-onderbouw',ld,niv,regels);
const meng=(ld,niv,regels)=>hergebruik('stoffen-en-mengsels',ld,niv,regels);

onder('veilig',ALLE,[
  ['v1'],['v2',{uitleg:'De druppels tasten huid en metaal aan. Het pictogram waarschuwt voor bijtende stoffen.'}],
  ['v3',{niv:BK}],
]);
meng('veilig',ALLE,[
  ['v3',{uitleg:'Een doodshoofd waarschuwt voor acute vergiftiging. Kijk op het etiket hoe je blootstelling voorkomt.'}],
  ['v4',{niv:BK}],['v5'],['v7',{niv:KT}],
]);
onder('eig',ALLE,[
  ['h1',{niv:BK}],
  ['h2',{
    q:'In een demonstratie onderzoekt de docent één van vier bekende stoffen. De stof is wit, lost op in water en kan branden. Welke van de vier past?',
    uitleg:'Zout en suiker zijn wit en lossen op in water. Van de vier genoemde stoffen past alleen suiker bij alle drie de waarnemingen.',
  }],
  ['h4',{niv:KB,model:'Verschillende stoffen kunnen allebei wit zijn. Een combinatie van eigenschappen helpt kandidaten uit elkaar te houden.'}],
]);
meng('eig',ALLE,[['e5',{uitleg:'Van deze vier metalen wordt ijzer duidelijk door een gewone magneet aangetrokken.'}],['e6',{niv:KT,q:'Noem vier stofeigenschappen van zuiver water. Ga uit van normale luchtdruk voor het kookpunt.',
  model:'Bijvoorbeeld kleurloos, geurloos, kookpunt 100 °C, smeltpunt 0 °C, dichtheid ongeveer 1,00 g/cm³ bij kamertemperatuur, zeer slechte elektrische geleider en niet brandbaar.'}]]);
onder('zuiver',ALLE,[['z1',{niv:BK}],['z2']]);
meng('zuiver',ALLE,[
  ['z3',{fig:deeltjesbeeld(stippen.vloeibaar.map(([x,y],i)=>[x,y,i%2===0]),'Drie cirkels en drie vierkanten zitten dicht bij elkaar onder in het vak.'),q:'Elke vorm stelt een soort deeltje voor. Is de inhoud zuiver of gemengd?'}],
  ['z4',{fig:deeltjesbeeld(stippen.rooster,'Zes cirkels staan in twee rechte rijen onder in het vak.'),q:'Elke vorm stelt een soort deeltje voor. Is de inhoud zuiver of gemengd?',familie:'stoffen-en-mengsels-z3'}],
  ['z6',{niv:KB}],
]);
onder('mengsels',ALLE,[['m2'],['m3',{niv:BK}]]);
onder('mengsels',KT,[['o5']]);
meng('mengsels',KT,[
  ['m2',{opts:['Een heldere oplossing van twee vloeistoffen.','Een troebel mengsel met druppeltjes van de ene vloeistof in de andere.','Een mengsel van vaste korrels in een vloeistof.','Een vloeistof met gasbelletjes.'],uitleg:'Bij een emulsie zijn kleine druppeltjes van de ene vloeistof verdeeld in de andere.'}],
  ['my2',{ctx:'In mayonaise zitten oliedruppeltjes verdeeld door een waterige vloeistof. Met eigeel erbij blijven de druppeltjes langer verdeeld.'}],
]);
onder('massa',ALLE,[['ma1'],['ma2',{niv:BK,familie:'tarra-volgorde'}]]);
onder('volume',ALLE,[
  ['vo1',{niv:BK}],
  ['vo2'],
  ['vo3',{q:'In een maatcilinder staat 40 mL water. Je houdt een steentje helemaal onder water. Nu staat het water op 52 mL. Wat is het volume van het steentje?',maatinvoer:true,eenheidConversies:{'cm³':1,mL:1,L:1000},reken:true}],
  ['vo4',{niv:KB,q:'Hoeveel cm³ is 1 liter?'}],
]);
onder('dicht',ALLE,[
  ['d1'],
  ['d2',{niv:BK,uitleg:'In deze tabel hoort 7,87 g/cm³ bij ijzer. Dichtheid is één aanwijzing om een materiaal te herkennen.'}],
  ['d4'],['e1'],['e2',{niv:KT,uitleg:'27,0 : 10 = 2,7 g/cm³ en 54,0 : 20 = 2,7 g/cm³. A en C hebben dezelfde dichtheid. Dat kan bij dezelfde stof, maar bewijst het niet.'}],
  ['e3',{niv:BK}],
  ['u1',{niv:KT,q:'Je verwarmt een ijzeren kogel. Er raakt geen materiaal kwijt. Wat gebeurt er?',p:3}],
  ['u2',{niv:KB,rtti:'R',q:'Waarom laat een bouwer ruimte tussen delen van een lange metalen brug?'}],
]);
meng('dicht',ALLE,[
  ['r4'],['r2',{niv:KT,extra:['×','+','−']}],['r3',{niv:KT,extra:[':','+','−']}],
  ['mu3',{niv:TL,q:'De munt heeft volgens de meting een dichtheid van 8,50 g/cm³. Kan de munt helemaal van goud zijn? Leg uit met de tabel.',model:'Zuiver goud heeft een dichtheid van 19,3 g/cm³. De gemeten 8,50 g/cm³ is veel kleiner. Bij deze meting past een volledig gouden munt niet. De meting bewijst de precieze samenstelling niet.',punten:[['vergelijkt 8,50 met 19,3 g/cm³ voor goud',1],['concludeert dat de munt bij deze meting niet helemaal van goud kan zijn',1]]}],
]);
meng('fasen',ALLE,[
  ['f1',{niv:BK,uitleg:'Van vloeibaar naar gas heet verdampen.'}],['f2',{niv:KT}],['f3',{niv:KT,q:'Bevroren wasgoed droogt terwijl het onder nul blijft. Het ijs wordt direct waterdamp. Hoe heet die faseovergang?'}],
  ['f5',{niv:KT}],['f6',{niv:KT,p:4,uitleg:'(s) betekent vast, (l) vloeibaar, (g) gas en (aq) opgelost in water.'}],
  ['f8',{q:'Je ziet mist vlak boven een sloot. Waaruit bestaat deze mist?',uitleg:'Mist vlak boven water bestaat meestal uit kleine vloeibare waterdruppeltjes. Waterdamp zelf is onzichtbaar.'}],
  ['ka1',{niv:KT,q:'Zet de vier stappen op volgorde, van vast kaarsvet tot de verbranding.',
    items:['vast kaarsvet smelt','vloeibaar kaarsvet trekt in de lont','vloeibaar kaarsvet verdampt','kaarsvetdamp verbrandt'],
    uitleg:'Het kaarsvet smelt, trekt omhoog in de lont en verdampt. Daarna verbrandt de damp.'}],
  ['tb2',{niv:TL}],
]);
meng('deeltjes',ALLE,[
  ['d4',{niv:KT,rtti:'R',uitleg:'Bij het opwarmen bewegen de moleculen sterker. Tijdens het smelten raken ze los uit hun vaste plaatsen en kunnen ze langs elkaar bewegen. Het blijven watermoleculen.'}],
  ['d5',{niv:TL}],
  ['pc20',{niv:TL}],
]);
meng('traject',KT,[
  ['t2',{uitleg:'Het monster kookt over een reeks temperaturen. In deze proef bij gelijke druk past dat bij een mengsel.'}],
  ['t3',{niv:TL,q:'Welke conclusie past bij de getekende opwarmkromme bij constante druk?'}],
  ['t5',{niv:TL,q:'Welke beweringen passen bij deze meting?',uitleg:'Tijdens het smelten stijgt de temperatuur van 0 naar 5 °C. Dit smelttraject past bij een mengsel.'}],
]);

const foutsoortPerLeerdoel={
  veilig:'etiket',eig:'stofeigenschap',zuiver:'samenstelling',mengsels:'mengseltype',
  massa:'tarra',volume:'aflezen',dicht:'eerlijk',fasen:'fase',deeltjes:'deeltjesmodel',traject:'aflezen',
};

function kies(id,ld,niv,rtti,q,uitleg,opts,extra={}){
  vragen.push({id,ld,niv,rtti,type:'mc',q,uitleg,opts,a:0,ftag:foutsoortPerLeerdoel[ld],...extra});
}
function getal(id,ld,niv,rtti,q,uitleg,a,eenheid,extra={}){
  vragen.push({id,ld,niv,rtti,type:'getal',q,uitleg,a,eenheid,tol:1e-7,reken:true,...extra});
}
function open(id,ld,niv,rtti,q,model,criteria,extra={}){
  vragen.push({id,ld,niv,rtti,type:'open',q,model,p:criteria.length,
    punten:criteria.map(t=>[t,1]),ftag:foutsoortPerLeerdoel[ld],...extra});
}
function tabel(koppen,rijen){
  return '<table class="tabel"><thead><tr>'+
    koppen.map(t=>`<th scope="col">${t}</th>`).join('')+'</tr></thead><tbody>'+
    rijen.map(r=>'<tr>'+r.map(t=>`<td>${t}</td>`).join('')+'</tr>').join('')+
    '</tbody></table>';
}

/* Veilig waarnemen en werken */
kies('etiket-vlam','veilig',ALLE,'T1','Op het etiket van een vloeistof staat een vlam. Waar zet je de fles neer?',
  'Een ontvlambare vloeistof houd je weg van vlammen en andere ontstekingsbronnen.',
  ['Op de aangewezen plek, weg van de brander.','In de buurt van de brander, met de dop eraf.','Naast de brander, want de brander is nu uit.']);
kies('bril-bijtend','veilig',ALLE,'T1','Op het etiket staat “bijtend”. Wat kan een veiligheidsbril bij het schenken doen?',
  'De bril schermt je ogen af tegen spatten. De vloeistof blijft bijtend.',
  ['Je ogen beschermen tegen spatten.','Voorkomen dat de vloeistof spat.','Voorkomen dat je damp inademt.']);
open('onbekend-potje','veilig',ALLE,'T1','Je vindt bij een proef een potje zonder etiket. Wat doe je? Leg uit waarom.',
  'Laat het potje staan en meld het bij de docent. Zonder etiket weet je niet wat erin zit of wat het gevaar is.',
  ['laat het potje staan en meld het bij de docent','zonder etiket ken je de stof of het gevaar niet'],{familie:'onbekend-potje'});
kies('morsen','veilig',BK,'T1','Bij een proef komt onbekende vloeistof op de tafel. Wat doe je eerst?',
  'Waarschuw de docent. Die bepaalt welke maatregelen veilig zijn bij deze vloeistof.',
  ['Ik stop en waarschuw de docent.','Ik veeg de vloeistof meteen met mijn mouw weg.','Ik giet er water bij en ga door.']);
kies('waarnemen-geur','veilig',ALLE,'T1','Een leerling wil twee flesjes herkennen door eraan te ruiken. De etiketten ontbreken. Hoe onderzoekt de klas dit veilig?',
  'Bij onbekende stoffen weet je niet of de damp gevaarlijk is. Meld de ontbrekende etiketten en laat de docent een veilige proef bepalen.',
  ['Laat de flesjes dicht en vraag de docent om een veilige aanpak.','Open de flesjes kort en wapper de damp richting je neus.','Kies eerst het flesje met de lichtste kleur.'],{familie:'onbekend-potje'});
open('etiketten-vergelijken','veilig',TL,'I','Op twee flesjes staat hetzelfde pictogram. Waarom kun je daaruit niet afleiden dat beide dezelfde stof bevatten?',
  'Het pictogram geeft een soort gevaar aan. Verschillende stoffen kunnen dat gevaar delen. De naam of samenstelling op het etiket geeft meer informatie.',
  ['het pictogram zegt iets over het gevaar, dat kan bij verschillende stoffen horen','raadpleegt de naam of samenstelling op het etiket']);
kies('veiligheidsinfo','veilig',TL,'T2','Twee pictogrammen staan op een etiket. Waar zoek je de voorgeschreven maatregelen voor dit specifieke product?',
  'De waarschuwingen en maatregelen op het etiket en in de productinformatie vullen de pictogrammen aan.',
  ['Bij de tekst op het etiket of in de veiligheidsinformatie bij het product.','In de tabel met smeltpunten.','Bij het grootste van de twee pictogrammen.']);

/* Stofeigenschappen en waarnemingen */
kies('voorwerp-materiaal','eig',BK,'R','Een pan is gemaakt van aluminium. Welk woord noemt de stof?',
  'Aluminium is het materiaal waarvan de pan is gemaakt.',
  ['aluminium','pan','handvat']);
kies('lengte-na-knippen','eig',ALLE,'T1','Je knipt een aluminiumstrip doormidden. Wat verandert door het knippen?',
  'Elk deel is korter. De stof blijft aluminium, met hetzelfde smeltpunt en dezelfde elektrische geleidbaarheid.',
  ['de lengte van elk deel','het smeltpunt','of het aluminium stroom geleidt']);
kies('keuze-kabel','eig',ALLE,'T2','Een draad moet stroom doorlaten. Welke eigenschap is daarvoor van belang?',
  'Een draad kan stroom doorlaten als het materiaal elektriciteit goed geleidt.',
  ['elektrische geleidbaarheid','oplosbaarheid in water','smeltpunt','kleur']);
kies('zien-of-denken','eig',ALLE,'T1','Een leerling bekijkt een plaatje metaal. Welke zin is een waarneming?',
  'Een kleur kun je direct zien. De andere zinnen geven een verklaring of trekken een conclusie.',
  ['Het plaatje is roodbruin.','Het plaatje is dus van koper.','Het plaatje zal goed stroom geleiden.']);
kies('onbekend-geel','eig',ALLE,'T2','Een monster is geel en geleidt geen stroom. Welke rij past bij beide waarnemingen?',
  'Alleen monster C is geel én geleidt geen stroom.',
  ['C','A','B'],{ctx:tabel(['Monster','Kleur','Geleidt stroom'],[['A','geel','ja'],['B','grijs','nee'],['C','geel','nee']]),vaard:'bron'});
open('materiaal-kiezen','eig',BK,'T2','Je kunt voor een doorzichtig kijkvenster een glazen of een aluminium plaat kiezen. Je wilt er wel doorheen kunnen kijken. Kies een materiaal en leg uit.',
  'Neem de glazen plaat. Glas laat licht door, zodat je erdoorheen kunt kijken. De aluminium plaat is ondoorzichtig.',
  ['kiest de glazen plaat','glas is doorzichtig of laat licht door zodat je erdoorheen kunt kijken']);
open('zelfde-kleur','eig',ALLE,'T2','Twee droge poeders zijn wit. Eén lost op in water, het andere niet. Welke stofeigenschap verschilt? Schrijf ook op wat je zou zien bij het roeren.',
  'De oplosbaarheid in water verschilt. Bij het oplosbare poeder verdwijnen de zichtbare korrels als je weinig poeder gebruikt. Bij het onoplosbare poeder blijven vaste deeltjes zichtbaar.',
  ['oplosbaarheid in water','bij het ene poeder verdwijnen de zichtbare korrels en bij het andere blijven ze zichtbaar']);
kies('eerlijk-oplossen','eig',KT,'I','Je wilt vergelijken of poeder A beter oplost dan poeder B. Welke proef is eerlijk?',
  'Houd hoeveelheid water, temperatuur, hoeveelheid poeder en roertijd gelijk. Verander alleen het soort poeder.',
  ['Gebruik evenveel van elk poeder en water met dezelfde temperatuur. Roer even lang.','Doe A in koud en B in warm water. Roer even lang.','Gebruik meer water voor A dan voor B. Roer even lang.']);
open('onzeker-monster','eig',TL,'I','Drie metalen geleiden stroom. In de lijst zijn twee roodbruin en één grijs. Het onbekende metaal geleidt stroom en is roodbruin. Wat kun je concluderen? Wat meet je daarna?',
  'Je sluit het grijze metaal uit. De twee roodbruine kandidaten blijven over. Meet bijvoorbeeld de dichtheid en vergelijk met hun tabelwaarden.',
  ['sluit alleen het grijze metaal uit','kiest een andere stofeigenschap en vergelijkt die met gegevens van de twee kandidaten']);

/* Samenstelling */
kies('etiket-ingedienten','zuiver',ALLE,'T1','Op een pak drank staat: water, suiker en citroensap. Wat zit er in het pak?',
  'De lijst noemt meerdere stoffen. De drank is een mengsel.',
  ['een mengsel','een zuivere stof','alleen water']);
kies('koperstukken','zuiver',ALLE,'T1','In een bak liggen drie stukken zuiver koper. Hoeveel stoffen zitten er in de bak?',
  'Alle stukken zijn van koper. De drie stukken zijn samen één stofsoort.',
  ['één','twee','drie']);
kies('monsters-gas','zuiver',ALLE,'T2','Fles 1 bevat alleen zuurstofgas. Fles 2 bevat zuurstofgas en stikstofgas. Welke fles bevat een mengsel?',
  'In fles 2 zitten twee verschillende stoffen. Gassen kunnen gemengd zijn, ook als je de soorten gas niet kunt zien.',
  ['alleen fles 2','alleen fles 1','beide flessen','geen van beide']);
open('helder-bewijs','zuiver',ALLE,'I','Een leerling zegt: “Dit is een zuivere stof. Ik kan door de vloeistof heen kijken.” Geef een voorbeeld dat laat zien dat dit bewijs tekortschiet.',
  'Suikerwater kan helder zijn. Er zit toch water én suiker in, dus het is een mengsel.',
  ['noemt een helder mengsel','noemt de stoffen die in het voorbeeld zitten of legt uit dat helderheid niets zegt over hun aantal']);
kies('ijs-in-zuiver-water','zuiver',ALLE,'T2','Een glas bevat zuiver water met ijsblokjes van hetzelfde zuivere water. Hoeveel verschillende stoffen zitten in het glas?',
  'IJs en vloeibaar water zijn twee vormen van dezelfde stof. Beide bestaan uit water.',
  ['één stof','twee stoffen','drie stoffen']);
kies('metaalmengsel','zuiver',KT,'T2','In een munt zitten koper en nikkel door elkaar. Overal in de munt zitten beide stoffen. Wat is waar?',
  'De munt is een mengsel van metalen. Je hoeft de stoffen niet als losse stukken te kunnen zien.',
  ['Het materiaal is een mengsel.','Het materiaal is zuiver omdat je overal dezelfde kleur ziet.','Het materiaal is zuiver omdat de munt vast is.']);
open('gelijk-uitziend','zuiver',TL,'I','Een fles bevat gedestilleerd water. Een tweede bevat water met een beetje opgeloste suiker. Beide zien er gelijk uit. Leg uit waarom een deeltjesbeeld wel verschil kan laten zien.',
  'Het eerste model heeft alleen waterdeeltjes. In het tweede staan waterdeeltjes en daartussen suikerdeeltjes. Het verschil zit in de deeltjes die aanwezig zijn.',
  ['alleen waterdeeltjes in het eerste model','water- én suikerdeeltjes in het tweede model']);

/* Mengseltypen en oplossen */
kies('heldere-kleur','mengsels',ALLE,'T1','Een glas is gevuld met helder water waarin blauwe kleurstof is opgelost. Wat zie je?',
  'Helder betekent dat je erdoorheen kunt kijken. Ook een blauwe oplossing kan helder zijn.',
  ['Je kijkt door de blauwe vloeistof heen.','De kleurstof vormt een laag op de bodem.','De vloeistof is kleurloos doordat de kleurstof is opgelost.']);
open('opgelost-nog-aanwezig','mengsels',ALLE,'T1','Na roeren zie je de suikerkorrels niet meer. In het glas is niets gemorst. Waar is de suiker?',
  'De suiker zit nog in het water. De suikerdeeltjes zijn verdeeld door het water. Daarom zie je de korrels niet meer.',
  ['de suiker is nog in het glas of in het water aanwezig','de suiker is opgelost of verdeeld door het water']);
kies('rest-op-bodem','mengsels',ALLE,'T1','Na het roeren is een deel van het zout opgelost. Je ziet nog zoutkorrels op de bodem. In welke laag zit het opgeloste zout?',
  'Opgelost zout zit in de vloeistof. De zichtbare korrels op de bodem zijn vast zout.',
  ['in het water boven de korrels','alleen in de korrels op de bodem','nergens, want de vloeistof is helder']);
kies('druppels-of-korrels','mengsels',KT,'T2','Je bekijkt twee troebele vloeistoffen vergroot. In P zweven vaste korreltjes. In Q zweven vloeibare druppeltjes. Welke hoort bij welke?',
  'Vaste korreltjes in een vloeistof vormen een suspensie. Vloeibare druppeltjes in een andere vloeistof vormen een emulsie.',
  ['P is een suspensie en Q een emulsie.','P is een emulsie en Q een suspensie.','P en Q zijn oplossingen.']);
kies('waarnemen-na-schudden','mengsels',ALLE,'T2','Je schudt een afgesloten potje water met zand. Meteen na het schudden hangt er zand door het water. Hoe ziet het mengsel er dan uit?',
  'De kleine zandkorrels zweven door het water en maken het mengsel troebel.',
  ['troebel, met zwevende korrels','helder, met opgelost zand','helder, met al het zand op de bodem']);
open('lagen-saus','mengsels',ALLE,'T2','Een potje bevat olie en water. Na schudden is het troebel. Een uur later zie je weer twee lagen. Wat stelt een model direct na het schudden voor? Waaruit zijn de druppeltjes opgebouwd?',
  'Kleine druppeltjes van de ene vloeistof zitten verspreid in de andere. Elke druppel bestaat uit veel deeltjes van dezelfde vloeistof. De druppeltjes vormen later weer een laag.',
  ['kleine vloeistofdruppeltjes verspreid in de andere vloeistof','een druppel bestaat uit veel deeltjes van één vloeistof']);
kies('suiker-na-meer-water','mengsels',ALLE,'T2','In een glas zit opgeloste suiker. Je doet er gewoon water bij. Wat verandert er?',
  'Door extra water is de suiker over meer vloeistof verdeeld. Er komt geen suiker bij en er verdwijnt geen suiker.',
  ['In elke even grote slok zit gemiddeld minder suiker.','De totale hoeveelheid suiker in het glas wordt kleiner.','De opgeloste suiker wordt een suspensie.']);
open('troebel-onvoldoende','mengsels',TL,'I','Een klas noemt een troebele vloeistof een suspensie. Ze heeft verder niets onderzocht. Welke extra waarneming bevestigt het verschil met een emulsie?',
  'Kijk wat er in de vloeistof verdeeld is. Bij een suspensie zijn dit vaste deeltjes, bij een emulsie kleine druppeltjes van een andere vloeistof.',
  ['zoekt uit of vaste deeltjes of vloeibare druppels te zien zijn','vaste deeltjes wijzen op een suspensie, druppels op een emulsie']);

/* Meten: massa en volume */
getal('tarra-aflezen','massa',ALLE,'T1','Je zet een leeg schaaltje op de weegschaal en drukt op tarra. Je schept er zout in. Het scherm toont 37,6 g. Hoeveel gram zout heb je?',
  'Met het schaaltje op nul geeft het scherm de massa van het toegevoegde zout: 37,6 g.',37.6,'g');
kies('tarra-volgorde','massa',BK,'T1','Je wilt alleen de massa van het water aflezen. Wanneer druk je op tarra?',
  'Zet eerst het lege glas erop. Zet de weegschaal dan op nul en voeg daarna het water toe.',
  ['Nadat het lege glas op de weegschaal staat.','Vóór je het lege glas erop zet.','Nadat het glas met water erop staat.']);
getal('massa-erbij','massa',ALLE,'T2','Een bekerglas staat op de weegschaal. Met water erin wijst hij 122 g aan. Na toevoegen van suiker wijst hij 134 g aan. Hoeveel gram suiker kwam erbij?',
  'Bij beide metingen telt het glas met water mee. Het verschil is 134 − 122 = 12 g.',12,'g',{ftag:'tarra'});
getal('massa-eruit','massa',ALLE,'T2','Een volle fles staat op de weegschaal: 450 g. Je schenkt wat water uit en zet de fles terug: 370 g. Hoeveel gram water heb je uitgeschonken?',
  'De afname is 450 − 370 = 80 g. De fles telt bij beide metingen mee.',80,'g');
getal('massa-tot-streep','massa',BK,'T1','Je hebt 18 g zand in een getarreerd bakje. Je wilt 25 g zand in het bakje. Hoeveel gram zand moet erbij?',
  'Je hoeft nog 25 − 18 = 7 g toe te voegen.',7,'g');
open('massa-uitlees-eenheid','massa',BK,'T2','De docent wil de massa in gram weten. De weegschaal geeft een getal en daarnaast “kg”. Wat moet je met de instelling doen vóór je het getal opschrijft? Waarom?',
  'Kies op de weegschaal gram (g) en lees opnieuw af. Het getal staat nu in kilogram; je kunt er dus niet zomaar g achter zetten.',
  ['stelt de weegschaal in op gram en leest opnieuw af','kg en g zijn verschillende eenheden, het getal in kg is geen aantal gram']);
getal('negatief-tarra','massa',ALLE,'T2','Je zet met een leeg bakje op de weegschaal de stand op nul. Je haalt het bakje weg. Het scherm geeft −32 g. Hoe groot is de massa van het bakje?',
  'De weegschaal wijst 32 g onder zijn ingestelde nulpunt aan. Het bakje heeft een massa van 32 g.',32,'g',{ftag:'tarra'});
open('wegen-met-rest','massa',KT,'I','Je weegt 50 g poeder in een bakje en giet het in een glas. Er blijft wat poeder in het bakje. Hoe bepaal je hoeveel poeder in het glas terechtkwam met alleen het bakje en de weegschaal?',
  'Weeg het bakje met poeder vlak voor het gieten. Weeg het bakje met het restje erna, met hetzelfde nulpunt. Het verschil is de massa die in het glas is gekomen, als je niet morst.',
  ['weegt het bakje vlak voor en na het gieten met hetzelfde nulpunt','trekt de massa na het gieten af van de massa ervoor']);
open('tarra-te-laat','massa',TL,'I','Een leerling drukt op tarra nadat hij het bakje met meel op de weegschaal heeft gezet. Daarna voegt hij meer meel toe. Waarom kan hij de totale massa van het meel nu niet direct aflezen?',
  'De tarra heeft de massa van het bakje en van het eerste meel samen op nul gezet. Het scherm telt alleen het later toegevoegde meel.',
  ['het eerste meel telt al mee bij het nulpunt','het scherm toont alleen de toevoeging na tarra']);

const maatcilinder='svg:<svg viewBox="0 0 160 180" class="qfig" role="img" aria-label="Maatcilinder met streepjes om de 2 mL. De onderkant van de waterspiegel ligt bij het tweede streepje boven 30 mL.">'+
  '<path d="M45 12 V153 Q45 162 54 162 H100 Q109 162 109 153 V12" fill="#fff" stroke="#16233b" stroke-width="2"/>'+
  '<path d="M46 64 Q77 76 108 64 V153 Q108 161 100 161 H54 Q46 161 46 153 Z" fill="#a9d1ef" stroke="#2f6fb0" stroke-width="2"/>'+
  '<text x="145" y="18" text-anchor="end" fill="#16233b">mL</text>'+
  [20,22,24,26,28,30,32,34,36,38,40].map(v=>{
    const y=140-(v-20)*5, hoofd=v%10===0;
    return `<path d="M${hoofd?90:98} ${y} H109" stroke="#16233b" stroke-width="2"/>`+
      (hoofd?`<text x="116" y="${y+4}" fill="#16233b">${v}</text>`:'');
  }).join('')+'</svg>';
getal('maatcilinder-schaal','volume',ALLE,'T1','Lees de hoeveelheid water in de cilinder af.',
  'De onderkant van de kromme waterspiegel staat twee streepjes boven 30 mL. Elk streepje telt voor 2 mL, dus 34 mL.',34,'mL',{fig:maatcilinder,vaard:'bron',reken:false,ftag:'aflezen'});
getal('maatcilinder-verdelen','volume',ALLE,'T2','Je verdeelt 60 mL water gelijk over drie maatbekers. Hoeveel mL zit er in elke maatbeker?',
  'Elke beker krijgt 60 : 3 = 20 mL.',20,'mL');
kies('volume-meetinstrument','volume',ALLE,'T2','Je wilt het volume van een grillig steentje bepalen. Het steentje past in een maatcilinder en zinkt. Wat gebruik je?',
  'Meet hoeveel de waterstand stijgt als je het steentje helemaal onder water laat komen.',
  ['een maatcilinder met water','alleen een weegschaal','alleen een liniaal']);
kies('volume-eenheid','volume',BK,'R','Je leest het volume af op een maatcilinder. Welke eenheid kan op de cilinder staan?',
  'Een maatcilinder geeft een volume. Milliliter is een eenheid van volume.',
  ['mL','g','cm','°C']);
getal('blok-gekanteld','volume',ALLE,'T2','Een massief blok van 4 cm × 3 cm × 2 cm ligt op de tafel. Je kantelt het op een andere zijde. Welke inhoud heeft het dan?',
  'Kantelen verandert de inhoud niet. Het volume is 4 × 3 × 2 = 24 cm³.',24,'cm³',{familie:'stoffen-onderbouw-vo2'});
getal('maatcilinder-vooruit','volume',ALLE,'T2','Het water staat op 45 mL. Je laat een voorwerp van 15 cm³ helemaal onder water zakken. Bij welke stand komt het water?',
  '15 cm³ verplaatst 15 mL water. De eindstand is 45 + 15 = 60 mL.',60,'mL');
open('maatcilinder-overloop','volume',BK,'T2','Je wilt een steen onder water meten. De maatcilinder is al tot aan de rand gevuld. Wat pas je aan? Waarom?',
  'Doe eerst wat water uit de cilinder en meet dan de beginstand. Dan is er plaats over voor de stijging en loopt er geen water uit bij het onderdompelen.',
  ['haalt er vóór de beginmeting water uit of gebruikt een grotere cilinder','laat ruimte voor de stijgende waterstand zodat niets overloopt']);
open('maatcilinder-met-lucht','volume',KT,'I','Bij het onderdompelen blijft er een luchtbel aan de steen zitten. Waarom kan het gemeten volume dan te groot zijn?',
  'De steen en de luchtbel nemen samen plaats in onder water. Het water stijgt daardoor meer dan als je alleen de steen meet.',
  ['de luchtbel neemt ook plaats in onder water','de extra stijging hoort bij de bel en telt ten onrechte mee voor de steen']);
kies('schaal-kiezen','volume',KT,'T2','Je wilt ongeveer 16 mL afmeten. Je hebt twee cilinders: één met streepjes per 1 mL en één met streepjes per 5 mL. Welke kies je?',
  'Met streepjes van 1 mL kun je 16 mL op een aangegeven streep aflezen.',
  ['die met streepjes per 1 mL','die met streepjes per 5 mL','beide zijn voor 16 mL even precies']);
open('maatcilinder-maar-half','volume',TL,'I','Een leerling duwt een drijvend voorwerp half onder water en noteert de stijging als het volume van het hele voorwerp. Wat meet die stijging wel? Hoe zou je de meting aanpassen?',
  'De stijging geeft alleen het volume onder water. Houd het hele voorwerp onder water met een dun hulpmiddel. Trek het eigen ondergedompelde volume van het hulpmiddel af als dat meetbaar is.',
  ['alleen het ondergedompelde deel verplaatst water','dompelt het hele voorwerp onder en houdt rekening met de extra verplaatsing door het hulpmiddel']);

/* Dichtheid, eerlijk vergelijken en uitzetten */
getal('massa-per-kubus','dicht',ALLE,'T1','Vier gelijke stukjes van elk 1 cm³ wegen samen 12 g. Hoeveel gram weegt één stukje?',
  'De vier stukjes zijn gelijk. Eén stukje van 1 cm³ weegt 12 : 4 = 3 g.',3,'g',{familie:'stoffen-onderbouw-d1'});
kies('even-zwaar','dicht',ALLE,'T2','Twee blokken wegen elk 40 g. Blok A is kleiner dan blok B. Welk blok heeft de grootste dichtheid?',
  'Bij dezelfde massa hoort de grootste dichtheid bij het kleinste volume. Bij A zit dezelfde massa in minder ruimte.',
  ['A','B','beide hebben dezelfde dichtheid','dat kun je pas zeggen als je de kleur weet']);
kies('stuk-eraf','dicht',ALLE,'T1','Van een massief blok koper zaag je de helft af. Wat gebeurt met de dichtheid van het overgebleven koper?',
  'Massa en volume halveren samen. De massa per cm³ koper blijft gelijk.',
  ['Die blijft gelijk.','Die wordt half zo groot.','Die wordt twee keer zo groot.']);
getal('massa-verschil-buisjes','massa',ALLE,'T2','Twee buisjes bevatten hetzelfde volume aan vloeistof. Het lege buisje weegt in beide gevallen 10 g. Met vloeistof weegt het ene buisje 47 g en het andere 42 g. Hoeveel gram meer vloeistof zit er in het zwaarste buisje?',
  'De massa van de buisjes is gelijk en valt weg bij vergelijken. Het verschil is 47 − 42 = 5 g.',5,'g',{reken:false});
kies('zelfde-blok-andere-vloeistof','dicht',ALLE,'T2','Een blokje drijft in vloeistof A en zinkt in vloeistof B. Welke vloeistof heeft de grootste dichtheid?',
  'Het blokje drijft als de vloeistof een grotere dichtheid heeft dan het blokje. Het zinkt als de dichtheid van de vloeistof kleiner is.',
  ['vloeistof A','vloeistof B','beide gelijk']);
kies('materiaal-voor-dobber','dicht',ALLE,'T2','Je zoekt een massief materiaal voor een dobber. Die moet in water (1,00 g/cm³) blijven drijven. Welk materiaal uit de tabel past?',
  'De dichtheid van de dobber moet kleiner zijn dan die van water. Alleen P voldoet.',
  ['P','Q','R'],{ctx:tabel(['Materiaal','Dichtheid (g/cm³)'],[['P','0,72'],['Q','1,05'],['R','1,25']]),vaard:'bron',familie:'stoffen-en-mengsels-r4'});
open('materiaal-drijft-maar-welke','dicht',KT,'I','Een blokje drijft in water. Je weet dat kurk en eikenhout beide minder dicht zijn dan water. Kun je door het drijven weten of het kurk of eikenhout is? Schrijf op welke metingen wel helpen.',
  'Beide kunnen drijven. Meet de massa en het volume van het blokje en vergelijk de berekende dichtheid met die van kurk en eikenhout.',
  ['het drijven past bij beide materialen','meet massa en volume om dichtheid te berekenen en vergelijken']);
getal('dichtheid-waterstand','dicht',KT,'T2','Een steentje weegt 36 g. In een maatcilinder stijgt de waterstand van 30 naar 45 mL als het steentje helemaal onder water is. Bereken de dichtheid.',
  'Het volume is 45 − 30 = 15 mL = 15 cm³. De dichtheid is 36 : 15 = 2,4 g/cm³.',2.4,'g/cm³',
  {fouten:[[0.8,'Gebruik de stijging van het water als volume, niet de eindstand.']]});
open('dichtheid-luchtbel','dicht',TL,'I','Je berekent dichtheid uit de massa en het volume van een steen. Door een meetfout is het gemeten volume te groot. De massa klopt. Welke kant gaat de berekende dichtheid op? Leg uit.',
  'De berekende dichtheid wordt te klein. Je deelt dezelfde massa door een volume dat te groot is.',
  ['dichtheid te klein','deelt dezelfde massa door een te groot volume']);
getal('dichtheid-koud-warm','dicht',TL,'T2','Een vloeistof heeft een massa van 84 g. Bij opwarmen neemt het volume toe van 100 cm³ naar 105 cm³. Er verdampt niets. Bereken de dichtheid na het opwarmen.',
  'De massa blijft 84 g. Na opwarmen is de dichtheid 84 : 105 = 0,80 g/cm³.',0.8,'g/cm³');

/* Fasen en faseovergangen */
kies('metaal-fase','fasen',BK,'R','Een stuk ijzer ligt op tafel. Het verandert niet vanzelf van vorm. In welke fase is het ijzer?',
  'Het ijzer heeft een eigen vorm. Hier is ijzer vast.',
  ['vast','vloeibaar','gas']);
kies('overgieten','fasen',ALLE,'T1','Je giet water van een smal glas in een brede beker. Je morst niets. Welke uitspraak klopt?',
  'Een vloeistof neemt de vorm van zijn vat aan. Bij overgieten blijft de hoeveelheid en het volume gelijk.',
  ['Het water neemt een andere vorm aan en houdt hetzelfde volume.','Het brede vat zorgt voor meer water.','Het water houdt de vorm van het smalle glas.']);
kies('gas-vult-ruimte','fasen',ALLE,'T1','In een afgesloten vat zit alleen een gas. Welk deel van het vat kan het gas innemen?',
  'Een gas verspreidt zich door alle beschikbare ruimte in het vat.',
  ['het hele vat','alleen de bodem','alleen de bovenkant']);
kies('stollen-in-vorm','fasen',ALLE,'T1','Vloeibaar kaarsvet koelt af. Daarna houdt het uit zichzelf de vorm van de mal. Hoe heet deze verandering?',
  'Bij stollen gaat een vloeistof over naar een vaste stof.',
  ['stollen','smelten','condenseren','verdampen']);
open('vast-korrels','fasen',BK,'I','Je kunt droog zand uit een pot gieten. Waarom is het zand toch vast?',
  'Elke zandkorrel is een vast stukje dat zijn eigen vorm houdt. Bij het gieten bewegen hele korrels langs elkaar.',
  ['de korrels zelf houden hun vorm','de korrels schuiven of bewegen langs elkaar']);
kies('druppels-op-deksel','fasen',ALLE,'T1','Boven een bak warm water hangt een koude deksel. Aan de onderkant komen druppels. Welke verandering maakt de druppels?',
  'Waterdamp koelt af bij het deksel en wordt vloeibaar water. Dat heet condenseren.',
  ['condenseren','stollen','smelten','verdampen']);
kies('smelten-in-hand','fasen',ALLE,'T1','Een stukje ijs in je hand wordt een plas water. Welke fase komt eerst en welke daarna?',
  'IJs is vast. Bij smelten gaat het over in vloeibaar water.',
  ['eerst vast, daarna vloeibaar','eerst vloeibaar, daarna vast','eerst vast, daarna gas'],{familie:'stoffen-en-mengsels-f5'});
open('verdampen-vergelijking','fasen',ALLE,'T2','Op twee gelijke schoteltjes ligt evenveel water. Eén staat in de zon, het andere in de schaduw. Het water in de zon wordt warmer. Waar ligt na een tijdje waarschijnlijk minder water? Hoe komt dat?',
  'Op het schoteltje in de zon. Uit warmer water ontsnapt per seconde meer waterdamp naar de lucht, ook al kookt het water niet.',
  ['kiest het schoteltje in de zon','warmer water verdampt sneller']);
open('smelten-geen-reactie','fasen',ALLE,'R','Na het smelten van een ijsblokje is er vloeibaar water. Een leerling zegt dat er een nieuwe stof is ontstaan. Hoe leg je uit dat het een faseovergang is?',
  'Voor en na het smelten bestaat het materiaal uit water. Alleen de fase verandert van vast naar vloeibaar.',
  ['voor en na de verandering is het dezelfde stof, water','alleen de fase is veranderd van vast naar vloeibaar']);
kies('vriezen-verder-afkoelen','fasen',KT,'T2','Zuiver water wordt bij normale luchtdruk afgekoeld tot −8 °C. Het is dan helemaal bevroren. Welk schema past?',
  'Vloeibaar water (l) stolt tot vast water of ijs (s).',
  ['water (l) → water (s)','water (s) → water (l)','water (l) → water (g)','water (aq) → water (s)'],{familie:'stollen-in-vorm'});
open('smeltpunt-fasekaart','fasen',TL,'T2','Een zuivere stof smelt bij 41 °C en kookt bij 135 °C. De stof is van gelijke temperatuur als de omgeving en de druk blijft gelijk. Welke fase verwacht je bij 22 °C, bij 70 °C en bij 150 °C?',
  '22 °C zit onder het smeltpunt: vast. 70 °C ligt tussen smeltpunt en kookpunt: vloeibaar. 150 °C ligt boven het kookpunt: gas.',
  ['vast bij 22 °C','vloeibaar bij 70 °C','gas bij 150 °C']);

/* Deeltjesmodellen */
kies('model-vast','deeltjes',ALLE,'T1','Welke fase past bij dit beeld?',
  'De deeltjes zitten dicht bij elkaar in een regelmatig rijtje. Dat past bij een vaste stof zoals een kristal.',
  ['vast','vloeibaar','gas'],{fig:deeltjesbeeld(stippen.rooster,'Zes deeltjes zitten dicht bij elkaar in twee rechte rijen onder in het vak.'),vaard:'bron'});
kies('model-gas','deeltjes',ALLE,'T1','Welke fase past bij dit beeld?',
  'De deeltjes zitten ver uit elkaar en verspreiden zich door de hele ruimte. Dat past bij een gas.',
  ['gas','vast','vloeibaar'],{fig:deeltjesbeeld(stippen.gas,'Zes deeltjes zitten ver uit elkaar, verspreid door het hele vak.'),vaard:'bron',familie:'model-vast'});
kies('model-vloeibaar','deeltjes',ALLE,'T1','Welk gedrag van de deeltjes past bij dit model van een vloeistof?',
  'Bij een vloeistof zitten de deeltjes dicht bij elkaar en kunnen ze langs elkaar bewegen.',
  ['De deeltjes bewegen langs elkaar.','Elk deeltje blijft op één vaste plek zitten.','De deeltjes zitten ver uit elkaar en vullen de hele ruimte.'],
  {fig:deeltjesbeeld(stippen.vloeibaar,'Zes deeltjes zitten dicht bij elkaar in een onregelmatig groepje onder in het vak.'),vaard:'bron'});
open('model-in-en-uit-een-pot','deeltjes',BK,'T2','Je opent een klein potje met een geurige vloeistof. Even later ruikt iemand verderop de geur. Hoe komen geurstofdeeltjes daar?',
  'Er komen geurstofdeeltjes uit de vloeistof in de lucht. In de lucht bewegen en verspreiden ze zich. Een deel bereikt de persoon verderop.',
  ['geurstofdeeltjes komen vanuit het potje in de lucht','ze bewegen en verspreiden zich door de lucht']);
kies('model-trillen','deeltjes',ALLE,'R','Hoe bewegen de deeltjes in een massief ijzeren spijker die op tafel ligt?',
  'De spijker ligt stil, maar de deeltjes trillen rond hun plaats.',
  ['Ze trillen rond hun plaats.','Ze staan helemaal stil.','Ze bewegen vrij door de hele kamer.']);
kies('model-leegte','deeltjes',BK,'R','In een doos zit alleen stikstofgas. Wat zit er tussen de stikstofdeeltjes?',
  'Tussen de deeltjes zit in dit model lege ruimte. Lucht zou zelf ook uit deeltjes bestaan.',
  ['lege ruimte','lucht','heel kleine druppels stikstof']);
kies('model-zelfde-deeltjes','deeltjes',ALLE,'T1','Een stukje zuiver ijs smelt. Wat blijft gelijk als je kijkt naar de waterdeeltjes die daarin zaten?',
  'Bij het smelten blijven het dezelfde waterdeeltjes. Ze kunnen in vloeibaar water langs elkaar bewegen.',
  ['het soort deeltjes','de vaste plekken van de deeltjes','het patroon in rechte rijen']);
open('model-gas-meer-ruimte','deeltjes',ALLE,'I','Een gesloten spuit bevat lucht. Je trekt de zuiger verder uit zonder lucht toe te laten. Wat gebeurt er met het aantal deeltjes en met hun afstand?',
  'Er komen geen deeltjes bij. Dezelfde deeltjes hebben meer ruimte en zitten gemiddeld verder uit elkaar.',
  ['het aantal deeltjes blijft gelijk','de deeltjes zitten gemiddeld verder uit elkaar']);
kies('model-verwarmen','deeltjes',ALLE,'T1','Je verwarmt een beetje water. Het water blijft vloeibaar. Wat verandert aan de beweging van de deeltjes?',
  'Bij een hogere temperatuur bewegen de waterdeeltjes gemiddeld sneller.',
  ['Ze bewegen gemiddeld sneller.','Ze bewegen gemiddeld langzamer.','Elk deeltje krijgt een vaste plek.']);
open('model-glazen-fles','deeltjes',KT,'I','In een gesloten glazen fles zit gas. De fles warmt een beetje op zonder van vorm te veranderen. Een leerling tekent de deeltjes na opwarmen groter. Welke verandering moet het model wel aangeven?',
  'De gasdeeltjes bewegen gemiddeld sneller. De deeltjes blijven even groot en er komen geen deeltjes bij.',
  ['de deeltjes bewegen gemiddeld sneller','de deeltjes zelf worden niet groter']);
open('model-beperking','deeltjes',TL,'I','Welk verschil tussen koud en warm water kun je in dit stilstaande deeltjesbeeld niet aflezen? Leg uit.',
  'Je ziet wel de plaats van de deeltjes op één moment. Je ziet hun beweging niet. In warm water bewegen de deeltjes gemiddeld sneller.',
  ['een stilstaand beeld laat de snelheid niet zien','in warm water bewegen de deeltjes gemiddeld sneller'],
  {fig:deeltjesbeeld(stippen.vloeibaar,'Zes deeltjes op stilstaande posities, dicht bij elkaar.'),vaard:'bron'});
open('model-gas-mengsel','deeltjes',KT,'T2','De cirkels stellen één soort deeltje voor, de vierkantjes een tweede. Leg uit waaraan je ziet dat dit een gasmengsel voorstelt.',
  'De twee vormen stellen twee verschillende stoffen voor. De deeltjes zitten ver uit elkaar verspreid door het hele vat. Dat past bij gas.',
  ['twee soorten deeltjes, dus een mengsel','deeltjes ver uit elkaar door het hele vak, dus gas'],
  {fig:deeltjesbeeld(stippen.gas.map(([x,y],i)=>[x,y,i%2===0]),'Drie cirkels en drie vierkanten staan ver uit elkaar door het hele vak.'),vaard:'bron'});

/* Smelt- en kookgegevens bij gelijke druk */
const smeltmeting=tabel(['Tijd (min)','Temperatuur (°C)','Waarneming'],[
  ['0','30','helemaal vast'],['1','40','begin van smelten'],['2','40','vast en vloeibaar'],
  ['3','40','einde van smelten'],['4','56','helemaal vloeibaar'],
]);
getal('smeltpunt-uit-tabel','traject',KT,'T1','Wat is het smeltpunt volgens de tabel?',
  'Van het begin tot het einde van smelten blijft de temperatuur 40 °C.',40,'°C',{ctx:smeltmeting,vaard:'bron',reken:false});
open('smelt-plateau-verklaren','traject',TL,'I','Tijdens deze proef blijft de verwarming aan. Hoe blijkt uit de tabel dat een gelijke temperatuur niet betekent dat er niets gebeurt?',
  'Bij 40 °C is het monster eerst grotendeels vast. Daarna komt er steeds meer vloeistof tot het vast materiaal is gesmolten. De faseverhouding verandert terwijl de temperatuur gelijk blijft.',
  ['verwijst naar de gelijke temperatuur gedurende het smelten','gebruikt de waarnemingen: steeds meer smelt, uiteindelijk is alles vloeibaar'],
  {ctx:smeltmeting,vaard:'bron'});
kies('kook-stijging-vs-opwarming','traject',KT,'T1','Een vloeistof warmt op van 45 naar 75 °C. Bij 75 °C begint ze te koken en vervolgens blijft ze bij constante druk 75 °C. Welke temperatuur is het kookpunt?',
  'Van 45 tot 75 °C was de vloeistof aan het opwarmen. Tijdens koken blijft het 75 °C.',
  ['75 °C','45 °C','alles tussen 45 en 75 °C'],{familie:'kookpunt-aflezen'});
getal('kookpunt-uit-grafiek','traject',KT,'T1','Lees het kookpunt af. Het hoogste vlakke stuk hoort bij het koken.',
  'Het hoogste vlakke stuk ligt bij 100 °C. Zolang de stof kookt, blijft het 100 °C.',100,'°C',
  {fig:'kromme:0,100,zuiver,-20,140,monster',reken:false,vaard:'bron',ftag:'aflezen',familie:'kookpunt-aflezen'});
kies('passend-kookpunt','traject',KT,'T2','Drie groepen meten bij dezelfde luchtdruk. Ze testen een vloeistof apart en schrijven hun conclusie op. Welke groep verzamelde gegevens die passen bij de eigen conclusie?',
  'Groep B zag vloeistof koken bij twee verschillende temperaturen. Dat past bij een kooktraject.',
  ['groep B','groep A','groep C'],
  {ctx:tabel(['Groep','Begin van koken','Na een minuut koken','Conclusie'],[
    ['A','68 °C','68 °C','kooktraject'],['B','68 °C','75 °C','kooktraject'],['C','68 °C','75 °C','vast kookpunt'],
  ]),vaard:'bron'});
open('meting-te-kort','traject',KT,'I','Een leerling meet één keer 81 °C terwijl een vloeistof kookt. Wat moet de leerling nog meten om een kookpunt van een kooktraject te onderscheiden?',
  'Meet meermaals tijdens het koken, bij dezelfde druk. Blijft de temperatuur gelijk of verandert ze terwijl de vloeistof blijft koken?',
  ['meerdere temperatuurmetingen terwijl de vloeistof kookt, bij dezelfde druk','gaat na of de temperatuur gelijk blijft of verandert']);
kies('plateau-afkoelen','traject',KT,'T2','Bij afkoelen van een zuivere vloeistof daalt de temperatuur eerst. Bij 18 °C blijft die een tijdje gelijk. In die tijd wordt de vloeistof vast. Wat betekent 18 °C?',
  'Bij 18 °C wordt de stof vast. Het is het stolpunt en bij dezelfde druk ook het smeltpunt van de zuivere stof.',
  ['het stolpunt','het kookpunt','de eindtemperatuur van het vaste monster']);
open('kookvergelijking-druk','traject',TL,'I','Dezelfde zuivere vloeistof kookt op een berg bij 94 °C en beneden bij 100 °C. Tijdens elke meting blijft de temperatuur gelijk. Waarom bewijzen de twee temperaturen samen geen kooktraject?',
  'Een kooktraject is een verandering van temperatuur tijdens één kookproef bij gelijke druk. Op de berg is de luchtdruk lager. Bij elke proef zie je één kookpunt.',
  ['binnen elke proef is de temperatuur constant tijdens het koken','de luchtdruk verschilt tussen de berg en beneden']);

vragen.push(
  {id:'bij1',niv:ALLE,familie:'bij1',rtti:"I",ld:"massa",type:"mc",q:"Je wilt weten hoeveel één rijstkorrel weegt. De weegschaal geeft hele grammen aan. Bij één korrel blijft hij op 0 g staan. Wat doe je?",opts:["Honderden korrels samen wegen en delen door het aantal korrels.", "De korrel tien keer na elkaar op de weegschaal leggen.", "De korrel in een zwaar glas leggen en alles wegen.", "Opschrijven dat een rijstkorrel geen massa heeft."],a:0,uitleg:"Eén korrel is te licht voor deze weegschaal. Veel korrels samen zijn wel te meten.",ftag:'redenering'},
  {id:'bij2',niv:ALLE,familie:'bij2',rtti:"I",ld:"dicht",type:"mc",q:"Een sinaasappel met schil drijft in water. Dezelfde sinaasappel zonder schil zinkt. Wat is de beste verklaring?",opts:["In de schil zit veel lucht. Met schil is de dichtheid van het geheel kleiner dan die van water.", "Zonder schil is de sinaasappel zwaarder geworden.", "De schil heeft een grotere dichtheid dan water.", "Zonder schil is de sinaasappel kleiner, en kleine dingen zinken altijd."],a:0,uitleg:"Door het pellen wordt de massa juist kleiner. Het volume neemt naar verhouding nog meer af, dus de dichtheid wordt groter.",ftag:'redenering'},
  {id:'bij3',niv:ALLE,familie:'bij3',rtti:"I",ld:"fasen",type:"mc",q:"Natte was droogt buiten bij 20 °C. Water kookt pas bij 100 °C. Wat kun je hieruit afleiden?",opts:["Water kan ook verdampen als het niet kookt.", "Het water in natte was kookt al bij 20 °C.", "Het water in de was wordt ijs en valt eraf.", "Water verdampt alleen als de zon schijnt."],a:0,uitleg:"Aan de buitenkant van het water ontsnappen steeds deeltjes naar de lucht. Bij koken ontstaat er ook damp in het water zelf: de belletjes.",ftag:'redenering'},
  {id:'bij4',niv:ALLE,familie:'bij4',rtti:"I",ld:"mengsels",type:"mc",q:"Je hebt een volle kan limonade die overal even zoet is. Je schenkt er een klein glas van in. Waar is de limonade het zoetst?",opts:["In de kan en in het glas is hij even zoet.", "In de kan, want daar zit meer suiker in.", "In het glas, want daar zit minder water in.", "Dat hangt af van de vorm van het glas."],a:0,uitleg:"In de kan zit meer suiker, maar ook meer water. De suiker is overal goed verdeeld, dus elke slok is gelijk.",ftag:'redenering'},
);

TOETSLAB.add({
  id:'stoffenlab',soorten:true,vak:'scheikunde',titel:'Stoffen',jaren:[2,3],niveaus:ALLE,
  omschrijving:'Herken stoffen en mengsels, lees metingen af en oefen met dichtheid, fasen en deeltjes.',
  niveauNamen:{'vmbo-bk':'vmbo BB','vmbo-kgt':'vmbo KB','vmbo-gt':'vmbo TL'},
  leerdoelen,vragen,
  foutsoorten:{
    etiket:{t:'Gebruik het etiket om veilig te werken',tip:'Lees eerst het pictogram en de veiligheidsinstructies. Laat onbekende stoffen dicht en vraag de docent om hulp.'},
    stofeigenschap:{t:'Herken een stof aan meerdere eigenschappen',tip:'Noteer wat je waarneemt. Vergelijk eigenschappen zoals kleur, oplosbaarheid en geleiding met die van bekende stoffen.'},
    samenstelling:{t:'Kijk uit welke stoffen het materiaal bestaat',tip:'Tel verschillende stofsoorten. Verschillende stukken of fasen van dezelfde stof tellen samen als één stof.'},
    mengseltype:{t:'Kijk wat er door de vloeistof verdeeld is',tip:'Een oplossing is helder. Bij een suspensie zijn vaste deeltjes verdeeld, bij een emulsie vloeibare druppeltjes.'},
    tarra:{t:'Let op welke massa de weegschaal toont',tip:'Schrijf op wat er op de weegschaal stond toen je op nul drukte. Trek de massa van het lege bakje af als die nog meetelt.'},
    eerlijk:{t:'Vergelijk de massa bij hetzelfde volume',tip:'Bereken per stof de massa van 1 cm³. Deel de massa in gram door het volume in cm³.'},
    fase:{t:'Schrijf bij een faseovergang de begin- en eindfase op',tip:'Noteer eerst vast, vloeibaar of gas voor en na de verandering. Kies daarna de naam die bij die richting hoort.'},
    deeltjesmodel:{t:'Beschrijf de beweging, afstand of verdeling van de deeltjes',tip:'Bij smelten, stollen en verdampen blijft het soort deeltjes gelijk. Kijk wat er verandert aan hun plaats of beweging.'},
  },
});
})();
