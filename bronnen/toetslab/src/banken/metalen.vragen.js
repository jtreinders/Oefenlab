/* Vragenbank: Metalen (scheikunde)
   Eigen vragen bij het lab Metalen (scheikunde/metalen/): eigenschappen, edel en onedel,
   legeringen en karaat, zware metalen, corrosie en beschermen, ertsen, blokschema,
   elektrolyse van aluminiumoxide, de hoogoven, staal, niet-hernieuwbare ertsen en recycling.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const LAB=['../scheikunde/metalen/index.html?tab=uitleg','Oefen dit bij Metalen'];

TOETSLAB.add({
 id:'metalen', soorten:true, vak:'scheikunde', titel:'Metalen', jaren:[3], niveaus:['vmbo-gt'],
 omschrijving:'Edel en onedel, legeringen en karaat, zware metalen, corrosie en beschermen, ijzer en aluminium maken, staal en recycling.',
 foutsoorten:{
  kloppend:{t:'Je maakt de vergelijking niet kloppend',tip:'Tel per atoomsoort links en rechts. Zuurstof is O₂: begin met de O-atomen.'},
  karaat:{t:'Je rekent karaat om met 100 in plaats van 24',tip:'Zuiver goud is 24 karaat. Massapercentage goud = karaat : 24 × 100%.'},
 },
 leerdoelen:[
  {id:'eig',t:'Je kunt enkele gemeenschappelijke eigenschappen van metalen noemen.',lab:LAB},
  {id:'edel',t:'Je kunt edelmetalen, halfedele, onedele en zeer onedele metalen en hun belangrijkste eigenschappen noemen.',lab:LAB},
  {id:'legering',t:'Je kunt enkele legeringen, hun samenstelling en eigenschappen noemen en rekenen met karaat.',lab:LAB},
  {id:'zwaar',t:'Je kunt enkele zware metalen en hun schadelijke effecten noemen.',lab:LAB},
  {id:'corrosie',t:'Je kunt uitleggen wat corrosie is.',lab:LAB},
  {id:'corrverg',t:'Je kunt de reactievergelijking opstellen voor de corrosie van een metaal.',lab:LAB},
  {id:'beschermen',t:'Je kunt uitleggen hoe je ijzer tegen corrosie kunt beschermen.',lab:LAB},
  {id:'blik',t:'Je kunt uitleggen wat blik en gegalvaniseerd ijzer zijn.',lab:LAB},
  {id:'erts',t:'Je kunt vertellen uit welke ertsen ijzer en aluminium worden gemaakt.',lab:LAB},
  {id:'blokschema',t:'Je kunt een productieproces schematisch weergeven in een blokschema.',lab:LAB},
  {id:'elektrolyse',t:'Je kunt de reactievergelijking voor de elektrolyse van aluminiumoxide opstellen.',lab:LAB},
  {id:'hoogoven',t:'Je kunt de reactievergelijkingen voor de processen in een hoogoven opstellen.',lab:LAB},
  {id:'staal',t:'Je kunt de samenstelling van staal beschrijven.',lab:LAB},
  {id:'grondstof',t:'Je kunt uitleggen dat ertsen niet-hernieuwbare grondstoffen zijn.',lab:LAB},
  {id:'recycling',t:'Je kunt uitleggen waarom recycling van metalen nodig is, voorbeelden geven en de voordelen noemen.',lab:LAB},
 ],
 vragen:[
 /* ---------- eig ---------- */
 {id:'me01',rtti:'R',ld:'eig',type:'mm',q:'Welke eigenschappen hebben alle metalen? Kies alle goede antwoorden.',opts:['Ze geleiden stroom.','Ze geleiden warmte.','Ze glanzen.','Ze zijn vloeibaar bij kamertemperatuur.'],a:[0,1,2],uitleg:'Metalen geleiden stroom en warmte en glanzen. Bijna alle metalen zijn vast; alleen kwik is vloeibaar.'},
 {id:'me02',rtti:'R',ld:'eig',type:'mc',q:'Welk metaal is vloeibaar bij kamertemperatuur?',opts:['kwik','lood','tin','natrium'],a:0,uitleg:'Kwik heeft een smeltpunt van −39 °C.'},
 {id:'me03',rtti:'T1',ld:'eig',type:'mc',q:'Waarom zit er koperdraad in een snoer?',opts:['Koper geleidt stroom goed.','Koper is een zwaar metaal.','Koper roest nooit.','Koper is goedkoper dan plastic.'],a:0,uitleg:'Metalen geleiden stroom; koper doet dat heel goed.'},
 {id:'me04',rtti:'R',ld:'eig',type:'jo',q:'Juist of onjuist?',rij:[['Metalen zijn vervormbaar.',true],['Een pan is van metaal omdat metaal warmte goed geleidt.',true],['Metalen geleiden geen warmte.',false]],uitleg:'Metalen zijn vervormbaar en geleiden stroom en warmte.'},

 /* ---------- edel ---------- */
 {id:'me05',rtti:'R',ld:'edel',type:'mm',q:'Welke metalen zijn edelmetalen? Kies alle goede antwoorden.',opts:['goud','zilver','platina','ijzer','natrium'],a:[0,1,2],uitleg:'Edelmetalen reageren niet met lucht en water: goud, zilver en platina. Koper en kwik zijn halfedel: ze worden maar langzaam aangetast.'},
 {id:'me06',rtti:'R',ld:'edel',type:'mc',q:'Wanneer noem je een metaal onedel?',opts:['Als het wordt aangetast door zuurstof en water.','Als het goedkoop is.','Als het zacht is.','Als het geen stroom geleidt.'],a:0,uitleg:'Een onedel metaal reageert met zuurstof en water, zoals ijzer.'},
 {id:'me07',rtti:'T1',ld:'edel',type:'mc',q:'Natrium wordt onder een laagje olie bewaard. Waarom?',opts:['Natrium is zeer onedel en reageert heftig met water en zuurstof.','Natrium is een edelmetaal.','Olie maakt natrium harder.','Natrium smelt anders.'],a:0,uitleg:'Zeer onedele metalen reageren heftig met water; de olie sluit het af.'},
 {id:'me08',rtti:'T2',ld:'edel',type:'mc',q:'Waarom vind je goud soms als klompjes in een rivier, maar ijzer nooit als zuiver metaal?',opts:['Goud is edel en reageert niet; ijzer is onedel en zit in verbindingen zoals ijzeroxide.','Goud is lichter dan ijzer.','IJzer lost op in rivierwater.','Er is meer goud dan ijzer op aarde.'],a:0,uitleg:'Onedele metalen vind je als verbinding (erts), edele metalen soms als element.'},

 /* ---------- legering ---------- */
 {id:'me09',rtti:'R',ld:'legering',type:'mc',q:'Wat is een legering?',opts:['Een mengsel van samengesmolten metalen.','Een verbinding van een metaal met zuurstof.','Een erts uit een mijn.','Een metaal met een laagje verf.'],a:0,uitleg:'Een legering is een homogeen mengsel van metalen.'},
 {id:'me10',rtti:'R',ld:'legering',type:'mc',q:'Uit welke metalen bestaat brons?',opts:['koper en tin','koper en zink','ijzer en chroom','kwik, tin en zilver'],a:0,uitleg:'Brons = koper + tin. Messing = koper + zink.'},
 {id:'me11',rtti:'T1',ld:'legering',type:'getal',q:'Een ring is van 18-karaats goud. Bereken het massapercentage goud.',a:75,tol:0.5,eenheid:'%',ftag:'karaat',uitleg:'18 : 24 × 100% = 75%.'},
 {id:'me12',rtti:'T2',ld:'legering',type:'getal',q:'Een ring van 20 g is van 12-karaats goud. Hoeveel gram goud zit erin?',a:10,tol:0.05,eenheid:'g',ftag:'karaat',uitleg:'12 : 24 = de helft. De helft van 20 g is 10 g.'},
 {id:'me13',rtti:'T2',ld:'legering',type:'mc',q:'Waarom maakt een goudsmid sieraden van 14-karaats goud en niet van zuiver goud?',opts:['Zuiver goud is zacht; de legering is harder en krast minder.','Zuiver goud roest.','Zuiver goud is giftig.','Zuiver goud geleidt geen stroom.'],a:0,uitleg:'Zilver en koper maken de legering harder.'},

 /* ---------- zwaar ---------- */
 {id:'me14',rtti:'R',ld:'zwaar',type:'mm',q:'Welke metalen zijn zware metalen? Kies alle goede antwoorden.',opts:['lood','kwik','cadmium','natrium','aluminium'],a:[0,1,2],uitleg:'Cadmium, kwik, lood en tin zijn zware metalen.'},
 {id:'me15',rtti:'R',ld:'zwaar',type:'mc',q:'Wat betekent ‘zwaar’ bij zware metalen?',opts:['Ze hebben een grote dichtheid.','Ze hebben een hoog smeltpunt.','Ze zijn moeilijk te maken.','Ze zinken altijd in olie.'],a:0,uitleg:'Zwaar zegt iets over de dichtheid. Zware metalen zijn bovendien giftig.'},
 {id:'me16',rtti:'T1',ld:'zwaar',type:'mc',q:'Waarom krijgen zwangere vrouwen het advies weinig tonijn te eten?',opts:['Tonijn kan veel kwik bevatten; dat hoopt zich op en is schadelijk.','Tonijn bevat te veel zout.','Tonijn bevat te veel ijzer.','Tonijn is te vet.'],a:0,uitleg:'Kwik komt via de voedselketen in grote vissen terecht.'},
 {id:'me17',rtti:'T1',ld:'zwaar',type:'mc',q:'In een oud huis zitten waterleidingen van lood. Wat is het risico?',opts:['Er komt lood in het drinkwater; dat is giftig.','Het water wordt hard.','Het water gaat roesten.','De leiding geleidt stroom.'],a:0,uitleg:'Lood is een zwaar metaal en schadelijk voor de gezondheid.'},

 /* ---------- corrosie ---------- */
 {id:'me18',rtti:'R',ld:'corrosie',type:'mc',q:'Wat is corrosie?',opts:['Het aantasten van een metaal door een chemische reactie met stoffen uit de omgeving.','Het smelten van een metaal.','Het samensmelten van twee metalen.','Het oplossen van een metaal zonder reactie.'],a:0,uitleg:'Bij corrosie ontstaat een nieuwe stof, bijvoorbeeld een metaaloxide.'},
 {id:'me19',rtti:'R',ld:'corrosie',type:'mc',q:'Hoe noem je de oxidatie van ijzer?',opts:['roesten','verzinken','legeren','galvaniseren'],a:0,uitleg:'Alleen bij ijzer heet oxideren roesten.'},
 {id:'me20',rtti:'T1',ld:'corrosie',type:'mc',q:'Waar roest een ijzeren spijker het snelst?',opts:['in zeewater','in droge lucht','in olie','in een afgesloten droge pot'],a:0,uitleg:'Water, zuurstof en zout maken corrosie sneller.'},
 {id:'me21',rtti:'T2',ld:'corrosie',type:'jo',q:'Juist of onjuist?',rij:[['Hoe onedeler een metaal, hoe gevoeliger het is voor corrosie.',true],['Goud corrodeert in vochtige lucht.',false],['Bij corrosie ontstaat een nieuwe stof.',true]],uitleg:'Edelmetalen zijn ongevoelig voor corrosie; zeer onedele metalen het meest gevoelig.'},

 /* ---------- corrverg ---------- */
 {id:'me22',rtti:'R',ld:'corrverg',type:'mc',q:'Welke vergelijking voor het roesten van ijzer klopt?',opts:['4 Fe + 3 O₂ → 2 Fe₂O₃','Fe + O₂ → Fe₂O₃','2 Fe + 3 O₂ → Fe₂O₃','4 Fe + 3 O → 2 Fe₂O₃'],a:0,ftag:'kloppend',uitleg:'Links 4 Fe en 6 O, rechts 4 Fe en 6 O.'},
 {id:'me23',rtti:'R',ld:'corrverg',type:'mc',q:'Zink reageert met zuurstof tot zinkoxide (ZnO). Welke vergelijking klopt?',opts:['2 Zn + O₂ → 2 ZnO','Zn + O₂ → ZnO','Zn + O → ZnO₂','2 Zn + 2 O₂ → 2 ZnO'],a:0,ftag:'kloppend',uitleg:'O₂ levert twee O-atomen, dus er ontstaan 2 ZnO.'},
 {id:'me24',rtti:'R',ld:'corrverg',type:'getal',q:'Aluminium reageert met zuurstof tot aluminiumoxide. Welk getal hoort op de puntjes? … Al + 3 O₂ → 2 Al₂O₃',a:4,tol:0,ftag:'kloppend',uitleg:'Rechts 2 × 2 = 4 Al, dus links 4 Al.'},
 {id:'me25',rtti:'T2',ld:'corrverg',type:'mc',q:'Chroom vormt chroomoxide, Cr₂O₃. Welke vergelijking klopt?',opts:['4 Cr + 3 O₂ → 2 Cr₂O₃','2 Cr + 3 O₂ → Cr₂O₃','Cr + O₂ → Cr₂O₃','4 Cr + 3 O₂ → Cr₂O₃'],a:0,ftag:'kloppend',uitleg:'Net als bij ijzer: 4 Cr + 3 O₂ → 2 Cr₂O₃.'},

 /* ---------- beschermen ---------- */
 {id:'me26',rtti:'R',ld:'beschermen',type:'mm',q:'Hoe kun je ijzer beschermen tegen roesten? Kies alle goede antwoorden.',opts:['verven','invetten','een laagje zink aanbrengen','het in zeewater bewaren'],a:[0,1,2],uitleg:'Verf, vet en een metaallaagje sluiten het ijzer af van lucht en water.'},
 {id:'me27',rtti:'T1',ld:'beschermen',type:'mc',q:'Waarom wordt een fietsketting ingevet en niet geverfd?',opts:['Vet beschermt en de ketting blijft soepel bewegen.','Verf roest zelf.','Vet maakt de ketting edel.','Verf geleidt stroom.'],a:0,uitleg:'Vet sluit het metaal af van lucht en water en smeert.'},
 {id:'me28',rtti:'T1',ld:'beschermen',type:'mc',q:'Waarom roest roestvast staal (rvs) niet?',opts:['Er ontstaat een beschermend laagje chroomoxide.','Er zit verf op.','Er zit geen ijzer in.','Rvs is een edelmetaal.'],a:0,uitleg:'Rvs is ijzer met chroom en nikkel. Het chroomoxide beschermt.'},
 {id:'me29',rtti:'R',ld:'beschermen',type:'mc',q:'Aluminium is onedeler dan ijzer. Toch gaat een aluminium kozijn jaren mee. Hoe kan dat?',opts:['Er ontstaat een dun, lucht- en waterdicht laagje aluminiumoxide.','Aluminium reageert niet met zuurstof.','Er zit altijd vet op aluminium.','Aluminium is een legering met goud.'],a:0,uitleg:'Het oxidelaagje sluit het metaal eronder af.'},

 /* ---------- blik ---------- */
 {id:'me30',rtti:'R',ld:'blik',type:'mc',q:'Wat is blik?',opts:['ijzer met een laagje tin','ijzer met een laagje zink','aluminium met een laagje plastic','een legering van koper en zink'],a:0,uitleg:'Blik = vertind ijzer, bijvoorbeeld voor conservenblikken.'},
 {id:'me31',rtti:'R',ld:'blik',type:'mc',q:'Hoe heet ijzer met een laagje zink?',opts:['gegalvaniseerd ijzer','blik','gietijzer','roestvast staal'],a:0,uitleg:'Verzinken of galvaniseren geeft gegalvaniseerd ijzer.'},
 {id:'me32',rtti:'R',ld:'blik',type:'mc',q:'Waarom zijn bouten en hekken buiten vaak gegalvaniseerd?',opts:['Het zinklaagje beschermt het ijzer tegen corrosie.','Zink maakt het ijzer magnetisch.','Zink is goedkoper dan ijzer.','Zink maakt het ijzer zachter.'],a:0,uitleg:'Het ijzer komt niet in contact met lucht en water.'},
 {id:'me33',rtti:'T2',ld:'blik',type:'mc',q:'De binnenkant van een colablikje van aluminium is bekleed met plastic. Waarom?',opts:['Het zuur in cola tast het beschermende aluminiumoxide aan.','Plastic houdt de cola koud.','Aluminium is giftig in elke situatie.','Plastic maakt het blikje sterker.'],a:0,uitleg:'Zuren reageren met het laagje aluminiumoxide.'},

 /* ---------- erts ---------- */
 {id:'me34',rtti:'R',ld:'erts',type:'mc',q:'Uit welk erts maak je aluminium?',opts:['bauxiet','ijzererts','kalksteen','kobalterts'],a:0,uitleg:'Bauxiet is een mengsel van aluminiumoxide en roest.'},
 {id:'me35',rtti:'R',ld:'erts',type:'mc',q:'Welke stof zit in ijzererts?',opts:['ijzeroxide (Fe₂O₃)','zuiver ijzer','aluminiumoxide','ijzersulfaat'],a:0,uitleg:'Onedele metalen zitten in de aardkorst als verbinding.'},
 {id:'me36',rtti:'T1',ld:'erts',type:'mc',q:'Waarom is bauxiet rood?',opts:['Er zit roest in.','Er zit koper in.','Het is verhit.','Aluminium is rood.'],a:0,uitleg:'De roest moet eerst van het aluminiumoxide gescheiden worden.'},

 /* ---------- blokschema ---------- */
 {id:'me37',rtti:'R',ld:'blokschema',type:'mc',q:'Wat staat er in een blok van een blokschema?',opts:['een proces','een stof','een reactievergelijking','een erts'],a:0,uitleg:'Blokken zijn processen; bij de pijlen staan de stoffen.'},
 {id:'me38',rtti:'R',ld:'blokschema',type:'mc',q:'Welke volgorde klopt bij de productie van aluminium?',opts:['bauxiet → scheiden → smelten → elektrolyse → aluminium','bauxiet → elektrolyse → scheiden → smelten → aluminium','bauxiet → smelten → hoogoven → aluminium','aluminiumoxide → scheiden → bauxiet → aluminium'],a:0,vast:1,uitleg:'Eerst de roest eruit, dan smelten en ontleden met stroom.'},
 {id:'me39',rtti:'R',ld:'blokschema',type:'mc',q:'In het blokschema voor aluminium wordt bij het blok ‘elektrolyse’ een gas afgevoerd. Welk gas?',opts:['koolstofdioxide','waterstof','stikstof','chloor'],a:0,uitleg:'De koolstofelektrode reageert met de zuurstof: C + O₂ → CO₂.'},

 /* ---------- elektrolyse ---------- */
 {id:'me40',rtti:'R',ld:'elektrolyse',type:'mc',q:'Hoe wordt aluminiumoxide ontleed?',opts:['met elektrische stroom (elektrolyse)','met licht (fotolyse)','in een hoogoven met cokes','door het op te lossen in water'],a:0,uitleg:'Gesmolten aluminiumoxide wordt ontleed met stroom.'},
 {id:'me41',rtti:'R',ld:'elektrolyse',type:'mc',q:'Welke vergelijking hoort bij de elektrolyse van aluminiumoxide?',opts:['2 Al₂O₃(l) → 4 Al(l) + 3 O₂(g)','Al₂O₃(l) → 2 Al(l) + O₂(g)','2 Al₂O₃(l) → 4 Al(l) + 6 O(g)','Al₂O₃(l) → Al(l) + O₃(g)'],a:0,ftag:'kloppend',uitleg:'Links 4 Al en 6 O; rechts 4 Al en 3 × 2 = 6 O.'},
 {id:'me42',rtti:'R',ld:'elektrolyse',type:'mc',q:'Waarom is recyclen van aluminium zoveel beter dan nieuw aluminium maken?',opts:['De elektrolyse kost heel veel elektrische energie; omsmelten veel minder.','Gerecycled aluminium is edeler.','Bij recyclen ontstaat zuurstof.','Nieuw aluminium roest sneller.'],a:0,uitleg:'Omsmelten van zuiver aluminium kost veel minder energie.'},

 /* ---------- hoogoven ---------- */
 {id:'me43',rtti:'R',ld:'hoogoven',type:'mm',q:'Wat gaat er bovenin een hoogoven in? Kies alle goede antwoorden.',opts:['ijzererts','cokes (koolstof)','ruwijzer','slak'],a:[0,1],uitleg:'Ruwijzer en slak worden onderin afgetapt.'},
 {id:'me44',rtti:'R',ld:'hoogoven',type:'mc',q:'Onderin de hoogoven reageert koolstof met zuurstof uit hete lucht. Welke vergelijking klopt?',opts:['2 C(s) + O₂(g) → 2 CO(g)','C(s) + O₂(g) → CO(g)','C(s) + O(g) → CO(g)','2 C(s) + O₂(g) → CO₂(g)'],a:0,ftag:'kloppend',uitleg:'Er ontstaat koolstofmonoxide; O₂ levert twee O-atomen.'},
 {id:'me45',rtti:'R',ld:'hoogoven',type:'mc',q:'Welke vergelijking hoort bij de vorming van ijzer in de hoogoven?',opts:['Fe₂O₃(s) + 3 CO(g) → 2 Fe(l) + 3 CO₂(g)','Fe₂O₃(s) + CO(g) → 2 Fe(l) + CO₂(g)','Fe₂O₃(s) + 3 CO(g) → Fe(l) + 3 CO₂(g)','2 Fe(s) + 3 O₂(g) → Fe₂O₃(s)'],a:0,ftag:'kloppend',uitleg:'Koolstofmonoxide neemt de zuurstof op uit het ijzeroxide.'},
 {id:'me46',rtti:'R',ld:'hoogoven',type:'mc',q:'Hoe heet de vervuiling die onderin de hoogoven apart wordt afgetapt?',opts:['slak','hoogovengas','cokes','schroot'],a:0,uitleg:'Slak wordt gebruikt als grondstof voor cement of in de wegenbouw.'},

 /* ---------- staal ---------- */
 {id:'me47',rtti:'R',ld:'staal',type:'mc',q:'Waarom is ruwijzer uit de hoogoven niet bruikbaar voor constructies?',opts:['Het bevat veel koolstof (ongeveer 4%) en is hard en breekbaar.','Het bevat te veel chroom.','Het is te zacht.','Het is vloeibaar.'],a:0,uitleg:'Je haalt koolstof eruit door er zuurstof doorheen te blazen.'},
 {id:'me48',rtti:'R',ld:'staal',type:'mc',q:'Welke staalsoort bevat 99,7% ijzer en 0,3% koolstof?',opts:['constructiestaal','gietijzer','roestvast staal','ruwijzer'],a:0,uitleg:'Constructiestaal is een beetje buigzaam en de meest gebruikte staalsoort.'},
 {id:'me49',rtti:'T1',ld:'staal',type:'mc',q:'Rvs bevat 81% ijzer, 1% koolstof, 12% chroom en 6% nikkel. Welke stof zorgt dat het niet roest?',opts:['chroom','koolstof','nikkel alleen','ijzer'],a:0,uitleg:'Er ontstaat een beschermend laagje chroomoxide.'},

 /* ---------- grondstof ---------- */
 {id:'me50',rtti:'R',ld:'grondstof',type:'mc',q:'Waarom zijn metaalertsen niet-hernieuwbaar?',opts:['De voorraden in de aardkorst raken een keer op.','Ze groeien langzaam terug.','Ze kunnen niet gerecycled worden.','Ze zijn giftig.'],a:0,uitleg:'Ertsen ontstaan niet opnieuw op menselijke tijdschaal.'},
 {id:'me51',rtti:'T1',ld:'grondstof',type:'mc',q:'Kobalt zit in accu’s van telefoons en elektrische auto’s. Kobalterts vind je vooral in Congo. Welk risico is er?',opts:['Er kan een tekort ontstaan als de mijnen uitgeput raken.','Kobalt wordt vanzelf hernieuwd.','Kobalt is een edelmetaal.','Kobalt kan niet gesmolten worden.'],a:0,uitleg:'De vraag stijgt en de voorraad is beperkt.'},
 {id:'me52',rtti:'R',ld:'grondstof',type:'mc',q:'Wat is een gesloten kringloop van een metaal?',opts:['Het metaal wordt steeds opnieuw gebruikt, zodat het niet opraakt.','Het metaal wordt na gebruik verbrand.','Het metaal blijft in de grond.','Het metaal wordt gemengd met plastic.'],a:0,uitleg:'Recycling sluit de kringloop.'},

 /* ---------- recycling ---------- */
 {id:'me53',rtti:'R',ld:'recycling',type:'mm',q:'Wat zijn voordelen van metalen recyclen? Kies alle goede antwoorden.',opts:['Het bespaart energie.','Het voorkomt tekorten.','Er is minder vervuilende mijnbouw nodig.','Het metaal wordt edeler.'],a:[0,1,2],uitleg:'Recyclen bespaart energie en grondstoffen en voorkomt vervuiling.'},
 {id:'me54',rtti:'R',ld:'recycling',type:'mc',q:'Hoe heet het terugwinnen van metalen uit afgedankte apparaten zoals oude telefoons?',opts:['urban mining','mijnbouw','elektrolyse','galvaniseren'],a:0,uitleg:'Urban mining: het recyclen van stedelijk afval.'},
 {id:'me55',rtti:'T1',ld:'recycling',type:'mc',q:'Wat doet een recyclebedrijf met ijzerschroot?',opts:['Het mengt het met ijzererts als grondstof voor nieuw ijzer.','Het verbrandt het.','Het begraaft het.','Het lost het op in water.'],a:0,uitleg:'Schroot verwerken kost minder energie dan ijzererts.'},
 {id:'me56',rtti:'T2',ld:'recycling',type:'mc',q:'Een chipszak bestaat uit plastic met een dun laagje aluminium. Wat gebeurt er meestal mee?',opts:['Hij wordt verbrand, omdat plastic en aluminium niet te scheiden zijn.','Het aluminium wordt eruit gehaald en hergebruikt.','Hij wordt omgesmolten tot een nieuwe zak.','Hij wordt gecomposteerd.'],a:0,uitleg:'Daardoor gaat ook het aluminium verloren. Een zak van alleen plastic is wel te recyclen.'},
 {id:'bij1',rtti:"T1",ld:"eig",type:"mc",q:"Waarom kun je van metaal een dunne draad maken en van steen niet?",opts:["Metaal is vervormbaar, steen is bros.", "Metaal is zwaarder.", "Steen geleidt geen stroom.", "Steen heeft geen smeltpunt."],a:0,uitleg:"De lagen atomen in een metaal kunnen langs elkaar schuiven."},
 {id:'bij2',rtti:"T1",ld:"edel",type:"mc",q:"Je legt zink, koper en goud een jaar in de buitenlucht. Welk metaal blijft het langst glanzen?",opts:["goud", "zink", "koper", "alle drie even lang"],a:0,uitleg:"Goud is een edelmetaal en reageert niet met zuurstof en water."},
 {id:'bij3',rtti:"R",ld:"zwaar",type:"mc",q:"Waarom lever je een oude batterij met cadmium apart in?",opts:["Cadmium is een giftig zwaar metaal.", "Cadmium is heel licht.", "Cadmium is een edelmetaal.", "De batterij kan nog worden opgeladen."],a:0,uitleg:"In de natuur wordt cadmium niet afgebroken. Je kunt het wel terugwinnen."},
 {id:'bij4',rtti:"R",ld:"corrosie",type:"mc",q:"Welke twee stoffen zijn nodig om ijzer te laten roesten?",opts:["water en zuurstof", "water en stikstof", "zuurstof en koolstof", "olie en zuurstof"],a:0,uitleg:"Haal je één van de twee weg, dan roest ijzer niet."},
 {id:'bij5',rtti:"T1",ld:"corrverg",type:"getal",q:"Magnesium reageert met zuurstof: … Mg + O₂ → 2 MgO. Welk getal hoort op de puntjes?",a:2,tol:2e-06,eenheid:"",uitleg:"Rechts staan 2 Mg-atomen, dus links ook: 2 Mg + O₂ → 2 MgO."},
 {id:'bij6',rtti:"T2",ld:"beschermen",type:"mc",q:"Aan een ijzeren schip zitten blokken zink. Het schip roest daardoor minder. Waarom?",opts:["Zink is onedeler en reageert eerder dan ijzer.", "Zink is edeler dan ijzer.", "Zink houdt het zeewater tegen.", "Zink maakt het schip lichter."],a:0,uitleg:"De zinken blokken worden opgeofferd. Je moet ze op tijd vervangen."},
 {id:'bij7',rtti:"T2",ld:"blik",type:"mc",q:"Een conservenblik krijgt een deuk en er komt een kras in de tinlaag. Waarom kan het blik nu roesten?",opts:["Het ijzer onder de tinlaag komt in contact met water en zuurstof.", "Tin roest zelf heel snel.", "Het tin verandert in ijzer.", "De kras maakt het blik magnetisch."],a:0,uitleg:"De tinlaag beschermt alleen als hij heel is."},
 {id:'bij8',rtti:"R",ld:"erts",type:"mc",q:"Wat is een erts?",opts:["gesteente waar je een metaal uit kunt winnen", "een zuiver metaal uit de grond", "een mengsel van twee metalen", "afval van een fabriek"],a:0,uitleg:"In een erts zit het metaal meestal als verbinding, bijvoorbeeld als oxide."},
 {id:'bij9',rtti:"T2",ld:"erts",type:"mc",q:"Een mijn vindt erts met 2 % koper en erts met 0,3 % koper. Waarom begint men met het eerste?",opts:["Je hoeft minder gesteente te verwerken voor dezelfde hoeveelheid koper.", "Het koper is dan edeler.", "Het erts is lichter van kleur.", "Dan ontstaat er geen afval."],a:0,uitleg:"Voor 1 kg koper heb je 50 kg erts van 2 % nodig, of ruim 330 kg erts van 0,3 %."},
 {id:'bij10',rtti:"T1",ld:"blokschema",type:"mc",q:"In het blokschema van ijzer uit ijzererts staat een blok ‘hoogoven’. Welke pijl gaat erin?",opts:["ijzererts", "ruwijzer", "slak", "staal"],a:0,uitleg:"Ruwijzer en slak komen eruit. Staal maak je pas in een volgende stap."},
 {id:'bij11',rtti:"T2",ld:"blokschema",type:"volgorde",q:"Zet de blokken voor het recyclen van aluminium blikjes in de goede volgorde.",items:["inzamelen", "sorteren", "smelten", "gieten tot blokken"],p:2,uitleg:"Eerst haal je andere stoffen eruit, anders wordt het aluminium verontreinigd."},
 {id:'bij12',rtti:"R",ld:"elektrolyse",type:"mc",q:"Wat betekent elektrolyse?",opts:["ontleden met elektrische stroom", "ontleden met warmte", "ontleden met licht", "smelten met een vlam"],a:0,uitleg:"Ontleden met warmte heet thermolyse en met licht fotolyse."},
 {id:'bij13',rtti:"T2",ld:"elektrolyse",type:"mc",q:"Waarom staat een aluminiumfabriek vaak bij een waterkrachtcentrale?",opts:["Elektrolyse kost heel veel elektrische energie.", "Aluminium moet in water worden gekoeld.", "Bauxiet wordt uit rivieren gehaald.", "Waterkracht lost het aluminiumoxide op."],a:0,uitleg:"Goedkope stroom is bij dit proces heel belangrijk."},
 {id:'bij14',rtti:"R",ld:"hoogoven",type:"mc",q:"Wat is de taak van koolstofmono-oxide in de hoogoven?",opts:["Het haalt de zuurstof uit het ijzeroxide.", "Het koelt het ijzer.", "Het maakt het ijzer magnetisch.", "Het beschermt tegen roest."],a:0,uitleg:"Het koolstofmono-oxide wordt daarbij koolstofdioxide."},
 {id:'bij15',rtti:"R",ld:"staal",type:"mc",q:"Hoe maak je van ruwijzer staal?",opts:["Je blaast zuurstof door het vloeibare ruwijzer, zodat koolstof verbrandt.", "Je voegt extra koolstof toe.", "Je laat het ijzer roesten.", "Je mengt het met water."],a:0,uitleg:"Ruwijzer bevat ongeveer 4 % koolstof en is daardoor bros."},
 {id:'bij16',rtti:"T2",ld:"staal",type:"mc",q:"Staal met meer koolstof is harder, maar ook brosser. Welk staal kies je voor een beitel?",opts:["staal met vrij veel koolstof", "staal zonder koolstof", "ruwijzer", "zuiver ijzer"],a:0,uitleg:"Een beitel moet hard zijn. Ruwijzer is te bros en zuiver ijzer te zacht."},
 {id:'bij17',rtti:"T1",ld:"grondstof",type:"mc",q:"Welke bron van koper raakt niet op zolang we goed inzamelen?",opts:["oude kabels en apparaten", "kopererts uit een mijn", "kopererts uit de zeebodem", "koper uit een vulkaan"],a:0,uitleg:"Metalen kun je steeds opnieuw omsmelten."},
 {id:'bij18',rtti:"T2",ld:"grondstof",type:"mc",q:"Waarom wordt vaak metaal gewonnen uit steeds armer erts?",opts:["Het rijke erts raakt op.", "Arm erts kost minder energie.", "Arm erts geeft minder afval.", "In arm erts zit edeler metaal."],a:0,uitleg:"Arm erts kost juist meer energie en geeft meer afval. Recyclen wordt dus steeds belangrijker."},
 {id:'bij19',rtti:"T2",ld:"recycling",type:"mc",q:"Hoe haal je ijzer makkelijk uit een berg gemengd schroot?",opts:["met een sterke elektromagneet", "met een zeef", "met water", "met een vlam"],a:0,uitleg:"IJzer is magnetisch, aluminium en koper niet."},
 {id:'bij20',rtti:"I",ld:"edel",type:"mc",q:"Mensen gebruikten goud al duizenden jaren eerder dan aluminium. Toch zit er veel meer aluminium in de aardkorst. Wat is de beste verklaring?",opts:["Aluminium zit vast in verbindingen en is pas met elektrolyse goed vrij te maken.", "Aluminium smelt niet, dus je kunt er niets van maken.", "Goud is onedel en komt daarom los uit het gesteente.", "Aluminium ligt alleen op de bodem van de zee."],a:0,uitleg:"Goud is edel, dus je vindt het als metaal. Aluminium is onedel en zit in aluminiumoxide. Voor elektrolyse heb je veel stroom nodig."},
 {id:'bij21',rtti:"I",ld:"corrosie",type:"mc",q:"Op een schip dat al honderd jaar op de bodem van de diepe zee ligt, zit maar weinig roest. Een schip in ondiep zeewater is bijna weggeroest. Wat is de beste verklaring?",opts:["In het diepe water zit heel weinig zuurstof.", "In het diepe water zit geen water dat het ijzer raakt.", "Het diepe schip is van edel ijzer gemaakt.", "In ondiep water zit geen zout."],a:0,uitleg:"Voor roesten zijn water én zuurstof nodig. Water is er bij allebei genoeg. Dus moet het verschil in de zuurstof zitten."},
 {id:'bij22',rtti:"I",ld:"blik",type:"mc",q:"Een ijzeren emmer met een laagje zink en een blikje met een laagje tin krijgen allebei een diepe kras tot op het ijzer. Tin is edeler dan ijzer, zink is onedeler dan ijzer. Ze staan een maand in de regen. Wat verwacht je?",opts:["Het blikje roest bij de kras, de emmer bijna niet.", "De emmer roest bij de kras, het blikje bijna niet.", "Ze roesten allebei evenveel bij de kras.", "Ze roesten allebei niet, want ijzer roest alleen in zeewater."],a:0,uitleg:"Het onedelste metaal reageert het eerst. Bij de emmer is dat het zink, bij het blikje het ijzer."},
 {id:'bij23',rtti:"I",ld:"grondstof",type:"mc",q:"Stel dat alle aluminium blikjes worden ingezameld en omgesmolten. Toch is er elk jaar nog nieuw aluminium uit bauxiet nodig. Hoe kan dat?",opts:["Er worden elk jaar meer spullen van aluminium gemaakt dan er oude terugkomen.", "Omgesmolten aluminium verandert na een tijdje in ijzer.", "Aluminium kun je maar één keer smelten.", "Bij het omsmelten ontstaat weer bauxiet."],a:0,uitleg:"Een gesloten kringloop is alleen genoeg als de vraag niet groeit. Veel aluminium zit ook nog jaren vast in gebouwen en auto’s."},
 {id:'bij24',rtti:"I",ld:"recycling",type:"open",q:"Uit een ton oude telefoons haal je meer goud dan uit een ton gouderts. Toch komt veel goud nog uit mijnen. Bedenk twee redenen waarom.",model:"Oude telefoons liggen verspreid bij mensen in lades en worden vaak niet ingeleverd. In een telefoon zit het goud in heel kleine beetjes tussen veel andere stoffen, dus het scheiden is lastig en duur.",punten:[["Veel telefoons worden niet ingeleverd of zijn lastig in te zamelen.", 1], ["Het scheiden van de vele stoffen in een telefoon is moeilijk of duur.", 1]],p:2,uitleg:"Veel grondstof per ton is dus niet genoeg. Je moet er ook makkelijk bij kunnen."}
 ]
});
})();
