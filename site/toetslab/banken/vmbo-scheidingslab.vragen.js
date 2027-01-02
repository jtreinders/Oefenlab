/* Scheidingslab · vmbo BB, KB en TL · #646 fase 4 */
(()=>{
'use strict';
const BB=['vmbo-bk'], KB=['vmbo-kgt'], TL=['vmbo-gt'];
const BK=[...BB,...KB], KT=[...KB,...TL], ALLE=[...BK,...TL];
const lab=onderdeel=>[
  `../scheikunde/scheidingslab.html?niveau=vmbo&onderdeel=${onderdeel}&tab=uitleg`,
  'Bekijk de uitleg bij Scheidingsmethoden',
];
const leerdoelen=[
  {id:'filter',t:'Je kunt met een filter vaste deeltjes uit een vloeistof halen en de producten benoemen.',lab:lab('sf')},
  {id:'dichtheid',t:'Je kunt uitleggen hoe bezinken, afschenken en centrifugeren werken.',lab:lab('sf')},
  {id:'indampen',t:'Je kunt een opgeloste stof terugwinnen door het oplosmiddel deels of helemaal te verdampen.',lab:lab('sk')},
  {id:'destilleren',t:'Je kunt een destillatieopstelling lezen en voorspellen wat je opvangt.',lab:lab('sk')},
  {id:'extractie',t:'Je kunt een stof met een geschikt oplosmiddel uit een mengsel halen.',lab:lab('se')},
  {id:'adsorptie',t:'Je kunt uitleggen hoe een stof aan het oppervlak van actieve kool blijft zitten.',lab:lab('se')},
  {id:'kiezen',t:'Je kunt een scheidingsmethode kiezen en je keuze onderbouwen met een stofeigenschap.',lab:lab('sch')},
  {id:'stappen',t:'Je kunt een mengsel scheiden door stappen in een geschikte volgorde uit te voeren.',lab:lab('sch')},
  {id:'chromatografie',t:'Je kunt met gegevens over papierchromatografie een proef en een vlekkenpatroon verklaren.',
    lab:[lab('se')[0],'Herhaal oplosbaarheid en aanhechting bij Scheidingsmethoden']},
];

const mc=(id,niv,rtti,q,opts,a,uitleg,ftag='begrip',extra={})=>({id,niv,rtti,q,type:'mc',opts,a,uitleg,ftag,...extra});
const mm=(id,niv,rtti,q,opts,a,uitleg)=>({id,niv,rtti,q,type:'mm',opts,a,p:a.length,uitleg,ftag:'begrip'});
const koppel=(id,niv,rtti,q,paren,uitleg,extra={})=>({id,niv,rtti,q,type:'koppel',paren,p:paren.length,uitleg,ftag:'verwisseling',...extra});
const volgorde=(id,niv,rtti,q,items,uitleg)=>({id,niv,rtti,q,type:'volgorde',items,p:items.length,uitleg,ftag:'redenering'});
const open=(id,niv,rtti,q,model,criteria,extra={})=>({
  id,niv,rtti,q,type:'open',model,p:criteria.length,punten:criteria.map(t=>[t,1]),uitleg:model,ftag:'redenering',...extra,
});
const eenheden={g:{g:1,mg:0.001,kg:1000},mg:{mg:1,g:1000},kg:{kg:1,g:0.001},mm:{mm:1,cm:10},min:{min:1}};
const getal=(id,niv,rtti,q,a,eenheid,uitleg,fouten,extra={})=>({
  id,niv,rtti,q,type:'getal',a,eenheid,eenheidConversies:eenheden[eenheid],tol:1e-8,maatinvoer:true,uitleg,fouten,...extra,
});

function bronvraag(bankId,bronId,niv,aanpassing={}){
  const bron=TOETSLAB.banken.find(b=>b.id===bankId)?.vragen.find(q=>q.id===bronId);
  if(!bron) throw new Error(`Ontbrekende Scheidingslab-bronvraag: ${bankId}/${bronId}`);
  // De oorspronkelijke context geeft soms het antwoord al weg of hoort bij een deelvraag.
  const {ctx,groep,...vraag}=bron;
  return {...vraag,id:`${bankId}-${bronId}`,niv,...aanpassing};
}

const filter=[
  bronvraag('stoffen-onderbouw','o3',ALLE,{exact:'naam',ftag:'verwisseling'}),
  mc('filter-eigenschap',ALLE,'R','Welk verschil gebruik je bij filtreren?',
    ['De grootte van de deeltjes.','De temperatuur waarbij de stoffen koken.','Hoe goed de stoffen aan kool hechten.','De dichtheid van de deeltjes.'],0,
    'Een gewoon filter houdt deeltjes tegen die groter zijn dan de openingen. Kleinere deeltjes en de vloeistof kunnen erdoor.'),
  koppel('filter-materiaal',ALLE,'T1','Koppel elk onderdeel van de opstelling aan zijn taak.',
    [['Filterpapier','Houdt de vaste korrels tegen.'],['Trechter','Ondersteunt het filterpapier.'],['Opvangglas','Vangt de vloeistof onder de trechter op.']],
    'Het papier doet het scheidingswerk. De trechter houdt het papier op zijn plek en geleidt het filtraat naar het opvangglas.'),
  mm('filter-helder-zout',ALLE,'T1','Je filtreert water met opgelost zout én losse krijtkorrels. Welke twee uitspraken kloppen?',
    ['Het opgeloste zout gaat mee met het water.','Krijtkorrels groter dan de openingen blijven achter.','Het filter houdt ook al het opgeloste zout tegen.','Het water verdampt in het filter.'],[0,1],
    'De opgeloste zoutdeeltjes gaan door een gewoon filter. De grotere krijtkorrels blijven op het papier. Het water gaat als vloeistof door het filter.'),
  open('luchtfilter-deeltjes',ALLE,'T1','Een stofzuiger heeft een filter dat stof uit de lucht haalt. Leg uit waarom de lucht wel door het filter kan.',
    'De lucht gaat door de kleine openingen. Stofdeeltjes die groter zijn dan die openingen blijven achter.',
    ['De lucht gaat door de openingen.','De tegengehouden stofdeeltjes zijn groter dan de openingen.']),
  open('filter-doek-keuze',ALLE,'T1','Je wilt grove pulp uit sap halen. In doek A zitten openingen die groter zijn dan de pulp. In doek B zitten kleinere openingen dan de pulp. Welke doek kies je en waarom?',
    'Doek B. De pulp past niet door de openingen van doek B, maar het sap kan erdoorheen.',
    ['Doek B.','De pulp is groter dan de openingen van doek B.']),
  open('filter-over-rand',ALLE,'T2','Een leerling giet modderwater boven de rand van het filterpapier. Deeltjes komen via de ruimte naast het papier in het opvangglas. Wat moet de leerling anders doen en waarom?',
    'Giet minder tegelijk en blijf onder de papierrand. Dan kan het mengsel niet langs het papier stromen.',
    ['Onder de papierrand blijven of minder tegelijk inschenken.','Het mengsel moet door het papier, zonder deeltjes die erlangs lopen.']),
  getal('filter-droog-residu',ALLE,'T1','Droog filterpapier weegt 4 g. Hetzelfde papier met de droge, achtergebleven korrels weegt 19 g. Hoeveel gram wegen de korrels?',
    15,'g','19 − 4 = 15 g. In 19 g zit het papier nog meegeteld.',[[19,'Trek de massa van het papier nog af.']]),
  mc('filter-doorbraak',KT,'T2','Na filtratie zie je nog fijne vaste deeltjes in het filtraat. Er zit geen gat in het papier en niets liep erlangs. Welke aanpassing helpt het meest?',
    ['Kies papier met kleinere openingen.','Kies een grotere opvangbeker.','Roer harder in de opvangbeker.','Gebruik papier met grotere openingen.'],0,
    'De fijne deeltjes kunnen door het huidige papier. Bij kleinere openingen kunnen minder fijne deeltjes door.',{1:'verwisseling',2:'redenering',3:'begrip'}),
  open('filter-nat-wegen',KT,'I','Je wilt meten hoeveel vaste stof een filter tegenhoudt. Waarom moet je het residu vóór het wegen drogen?',
    'In en tussen de vaste deeltjes zit nog vloeistof. Die telt mee op de weegschaal, waardoor je de massa van de vaste stof overschat.',
    ['Er zit nog vloeistof bij het residu.','Die vloeistof geeft een te hoge gemeten massa.']),
  open('filter-serie',TL,'I','Een grof filter houdt grote vlokken tegen. Een fijn filter houdt ook kleine vlokken tegen, maar raakt snel verstopt als er veel grote vlokken zijn. Hoe plaats je beide filters achter elkaar? Leg uit.',
    'Eerst het grove filter, daarna het fijne filter. Het grove filter vangt de grote vlokken weg, zodat het fijne filter minder snel dichtloopt en de kleine vlokken kan tegenhouden.',
    ['Eerst grof, daarna fijn.','Het eerste filter houdt grote vlokken tegen en beschermt zo het fijne filter tegen snelle verstopping.']),
  mc('filter-lekproef',TL,'I','Na het filtreren zitten grote korrels in het opvangglas. Waren ze al in het glas vóór de proef, of kwamen ze langs het filter? Welke herhaling geeft daarover informatie?',
    ['Gebruik een aantoonbaar schoon opvangglas en laat de rest gelijk.','Voeg meer korrels toe en gebruik hetzelfde vuile glas.','Gebruik een ander mengsel én een ander filter.','Meet alleen de temperatuur van de vloeistof.'],0,
    'Met een vooraf schoon glas sluit je korrels uit die er al in lagen. Laat de rest gelijk om te onderzoeken of korrels tijdens het filtreren in het glas komen.','redenering'),
];

const dichtheid=[
  mc('bezink-plaats',ALLE,'T1','In een emmer water zweven zandkorrels. Je laat de emmer rustig staan. Waar komt het meeste zand terecht?',
    ['Op de bodem.','Aan het wateroppervlak.','In de lucht boven de emmer.','Overal in het water evenveel.'],0,
    'De zandkorrels zijn dichter dan water en zakken naar de bodem. Dat heet bezinken.'),
  mm('bezink-door-gaan',ALLE,'T1','Onderin een beker ligt nu bezonken klei. Je wilt de bovenste vloeistof apart houden. Welke twee handelingen helpen daarbij?',
    ['De beker rustig schuin houden.','Stoppen met schenken vóór de kleilaag meekomt.','Eerst opnieuw roeren.','De beker vlak vóór het schenken schudden.'],[0,1],
    'Rustig afschenken laat de bezonken klei achter. Roeren en schudden verdelen de klei weer door het water.'),
  koppel('bezink-waarnemingen',ALLE,'T1','Koppel de waarneming aan wat er gebeurt.',
    [['Een laag vaste stof ontstaat op de bodem.','Bezinken'],['De vloeistof boven de laag gaat in een andere beker.','Afschenken'],['Na roeren wordt het mengsel weer troebel.','De deeltjes raken opnieuw verdeeld.']],
    'Bij bezinken zakken deeltjes. Afschenken haalt de bovenste vloeistof apart. Roeren maakt de verdeling weer troebel.'),
  mc('bezink-voertuig',BB,'T2','Een bedrijf laat slib bezinken in een tank op een kar. Een rit over drempels heeft de inhoud weer troebel gemaakt. Wat doe je vlak vóór het afschenken?',
    ['Zet de kar stil en laat het slib opnieuw zakken.','Schenk direct af terwijl het slib nog zweeft.','Roer de tank stevig om.','Voeg een beetje schoon slib toe.'],0,
    'Als de tank rustig staat, kan het slib naar de bodem zakken. Daarna schenk je de bovenste vloeistof af.','redenering'),
  open('bezink-water-veilig',ALLE,'T2','Vuil water ziet er na bezinken helder uit. Iemand zegt: “Nu kan ik het veilig drinken.” Waarom kun je dat niet aan de helderheid zien?',
    'Door bezinken zijn sommige zichtbare deeltjes weg. Opgeloste verontreiniging of ziekteverwekkers kunnen nog in het heldere water zitten.',
    ['Helder betekent alleen dat het water er doorzichtig uitziet of dat zichtbare deeltjes grotendeels weg zijn.','Er kan nog een onzichtbare verontreiniging of een ziekteverwekker in zitten.']),
  open('centri-wachten',ALLE,'T1','Een proef geeft na lang wachten een laag vaste stof onderin een buisje. Waarom gebruikt een laborant een centrifuge als de uitslag snel nodig is?',
    'Een centrifuge draait snel rond. Daardoor verzamelt de dichtere vaste stof zich sneller onderin dan door wachten alleen.',
    ['De centrifuge draait snel rond.','De vaste deeltjes scheiden sneller uit de vloeistof.']),
  open('bezink-roeren-oorzaak',ALLE,'T1','Water boven een laag bezonken slib is helder. Meteen na roeren is het weer troebel. Waar komt die troebelheid vandaan?',
    'Het slib lag op de bodem. Door roeren zweven de slibdeeltjes weer door het water.',
    ['De slibdeeltjes lagen op de bodem.','Roeren verspreidt ze weer door de vloeistof.']),
  getal('bezink-kenmerk-tijd',ALLE,'T2','Om 10.05 uur stopt de roerder van een bezinkproef. Om 10.23 uur is de bovenlaag voor het eerst helder. Na hoeveel minuten is dat?',
    18,'min','Van 10.05 uur tot 10.23 uur verstrijken 23 − 5 = 18 minuten.',[[23,'23 is het minuutgetal op de klok. Trek de begintijd af.']]),
  mc('centrifuge-room',KT,'T2','Een fabriek centrifugeert melk. Vetdruppels hebben een kleinere dichtheid dan de waterige melk. In welke fractie verwacht je de meeste vetdruppels?',
    ['In de fractie met de kleinere dichtheid.','In de fractie met de grootste dichtheid.','In de opgevangen damp.','In alle fracties dezelfde hoeveelheid.'],0,
    'Room is de fractie waarin de lichtere vetdruppels zich verzamelen. Centrifugeren gebruikt dichtheidsverschil.'),
  open('centri-suspensie-oplossing',KT,'I','Na centrifugeren zit er klei onderin een buisje. Het opgeloste zout zit nog in de vloeistof. Leg dit verschil uit.',
    'Klei zit als onopgeloste deeltjes in de vloeistof. De dichtere kleideeltjes verzamelen zich onderin. De opgeloste zoutdeeltjes blijven onder deze omstandigheden verdeeld in het water.',
    ['Klei is onopgelost en de dichtere kleideeltjes verzamelen zich onderin.','Opgelost zout blijft in de vloeistof verdeeld.']),
  mc('centri-controle',TL,'I','Je wilt onderzoeken of langer centrifugeren een helderdere bovenlaag geeft. Welke vergelijking is geschikt?',
    ['Twee gelijke porties van hetzelfde mengsel, gelijke snelheid, verschillende duur.','Twee gelijke porties, andere snelheid én andere duur.','Twee verschillende mengsels bij gelijke snelheid en duur.','Eén buisje vóór centrifugeren en één ander mengsel na centrifugeren.'],0,
    'Laat het mengsel, de hoeveelheid en de snelheid gelijk. Verander alleen de duur, zodat je een verschil aan die duur kunt koppelen.','redenering'),
  open('bezink-procesmetingen',TL,'I','Bekijk de meetgegevens van een bezinkproef. De eis is minder dan 10 mg vaste stof per liter. Leg uit waarom 30 minuten bezinken alleen hier onvoldoende is en noem een vervolgstap.',
    'Na 30 minuten is 20 mg/L nog boven de eis. Gebruik bijvoorbeeld een passend fijn filter voor de vaste deeltjes in de bovenlaag.',
    ['20 mg/L is meer dan de grens van 10 mg/L.','Een passend fijn filter of een onderbouwde andere stap voor de overgebleven vaste deeltjes.'],{
      vaard:'bron',ctx:'<table><caption>Vaste stof in de bovenlaag</caption><thead><tr><th scope="col">Tijd (min)</th><th scope="col">Vaste stof (mg/L)</th></tr></thead>'+
      '<tbody><tr><td>5</td><td>80</td></tr><tr><td>15</td><td>20</td></tr><tr><td>30</td><td>20</td></tr></tbody></table>',
    }),
  getal('centri-dichtheid-vergelijk',KT,'T2','Twee even grote porties vloeistof van 20 mL wegen 18 g (A) en 21 g (B). Hoeveel gram is het verschil tussen 1 mL van A en 1 mL van B?',
    0.15,'g','Bij 20 mL is het verschil 21 − 18 = 3 g. Per mL is het verschil 3 : 20 = 0,15 g/mL.',
    [[3,'Dat is het verschil voor 20 mL. Deel nog door 20.']],{vaard:'rekenen'}),
];

const indampen=[
  bronvraag('stoffen-en-mengsels','zz4',ALLE,{
    q:'In ondiepe zoutpannen verdwijnt water door zon en wind. Uiteindelijk blijft er zeezout achter. Welke scheidingsmethode past daarbij?',
    uitleg:'Water verdampt en het zeezout blijft achter. Dat heet indampen, ook als de zon de warmte levert.',
  }),
  mc('indamp-naar-lucht',ALLE,'R','Waar komt het grootste deel van het water uit een open indampschaal terecht?',
    ['Als waterdamp in de lucht.','Als zout op de bodem.','In het materiaal van de schaal.','Als vloeistof onder de schaal.'],0,
    'Water verdampt uit de schaal. Het gaat als waterdamp de lucht in.'),
  mm('indamp-waarneembaar',ALLE,'T1','Je laat een open schaaltje zout water enkele dagen staan. Welk tweetal kun je na voldoende verdamping zien?',
    ['Minder vloeistof in het schaaltje.','Een vaste zoutlaag als het schaaltje droog is.','Meer water in het schaaltje.','Een laagje olie op het water.'],[0,1],
    'Door verdamping neemt de hoeveelheid water af. Zodra al het water weg is, blijft het zout als vaste stof achter.'),
  open('indamp-schaal-breed',ALLE,'T2','In een brede en een smalle open schaal zit evenveel zout water. Temperatuur en luchtstroming zijn gelijk. Uit welke schaal verdampt het water sneller? Leg uit.',
    'Uit de brede schaal. Het water heeft daar een groter vrij oppervlak waar het aan de lucht grenst.',
    ['De brede schaal.','Het oppervlak waar water en lucht elkaar raken is groter.']),
  open('indamp-deksel-druppels',ALLE,'T2','Boven verwarmd zout water hangt een koud deksel. Aan de onderkant verschijnen druppels. Hoe komen die druppels daar?',
    'Water verdampt uit de oplossing. De waterdamp koelt bij het deksel af en wordt weer vloeibaar.',
    ['Water verdampt uit de oplossing.','De waterdamp condenseert tegen het koude deksel.']),
  open('indamp-zout-nieuw',ALLE,'R','Noor ziet zoutkorrels nadat al het water is verdampt. Ze zegt dat water in zout is veranderd. Leg uit waar het zout vandaan komt.',
    'Het zout zat al opgelost in het water. Toen het water verdampte, bleef het zout achter als vaste stof.',
    ['Het zout was vóór het indampen al aanwezig en opgelost.','Het water verdampte en het zout bleef achter.']),
  getal('indamp-massabalans',ALLE,'T1','Een fabriek laat 60 kg zout water indampen. Er blijft 4 kg vaste stof over. Alleen water is verdwenen. Hoeveel kg water is verdampt?',
    56,'kg','60 − 4 = 56 kg water. De 4 kg vaste stof is nog aanwezig.',[[60,'Trek de achtergebleven vaste stof af.'],[4,'Dit is de vaste stof, niet het verdwenen water.']]),
  volgorde('kristallen-koelen',KT,'T2','Een warme vloeistof bevat veel opgeloste stof en ook onoplosbare korrels. Bij afkoelen kan een deel van de opgeloste stof kristalliseren. Zet de stappen om kristallen van de opgeloste stof te winnen in volgorde.',
    ['Filtreer de warme vloeistof om de onoplosbare korrels weg te halen terwijl de andere stof nog is opgelost.','Laat het warme filtraat afkoelen zodat kristallen ontstaan.','Filtreer de kristallen uit de afgekoelde vloeistof.'],
    'Haal onoplosbare korrels weg vóór de kristallen ontstaan. Vang de kristallen daarna in een tweede filter op.'),
  mc('kristallen-moederloog',KT,'T2','Na afkoelen zie je kristallen én vloeistof. Wat kan nog in die vloeistof zitten?',
    ['Een deel van de stof, nog opgelost.','Alleen lucht, want kristallen nemen al het water op.','Uitsluitend zuiver oplosmiddel, want alle opgeloste stof is vast geworden.','Alleen stof die onoplosbaar was bij de start.'],0,
    'Ook in de afgekoelde vloeistof kan een deel van de stof opgelost blijven. Alleen het deel dat uitkristalliseert komt als vaste stof vrij.'),
  open('kristallen-verschil',KT,'I','Dezelfde hoeveelheid van stof A en stof B is apart opgelost in warm water. Bij afkoelen zie je alleen kristallen van A. Noem een verklaring met oplosbaarheid.',
    'Bij de lage temperatuur kan minder A opgelost blijven dan er in het water zit. De hoeveelheid B kan bij die temperatuur nog volledig opgelost blijven.',
    ['Van A kan bij de lage temperatuur minder opgelost blijven dan aanwezig is.','B kan bij dezelfde temperatuur nog geheel opgelost blijven.']),
  getal('kristallen-max',TL,'T2','In 100 g water is warm 65 g van stof X opgelost. Koud kan in diezelfde 100 g water maximaal 38 g X opgelost blijven. Er gaat geen water verloren. Hoeveel gram X kan maximaal uitkristalliseren?',
    27,'g','65 − 38 = 27 g. De andere 38 g kan in de koude oplossing blijven.',[[38,'Dit is de massa die opgelost kan blijven.']]),
  open('indamp-gevoelig-product',TL,'I','Een opgeloste stof ontleedt als je haar bij hoge temperatuur droogkookt. Bij afkoelen ontstaan wel kristallen. Welke werkwijze helpt om de oorspronkelijke stof als vaste stof te winnen? Leg uit.',
    'Laat de oplossing afkoelen en vang de kristallen op met een filter. Zo vermijd je droogkoken bij hoge temperatuur.',
    ['Afkoelen en gevormde kristallen uit de vloeistof filtreren.','Zo vermijd je ontleding door droogkoken bij hoge temperatuur.']),
];

const destSchema='svg:<svg class="qfig" viewBox="0 0 330 170" role="img" aria-label="A is een kolf boven een warmtebron. Vanuit A loopt een dalende buis door onderdeel B naar het open glas C. B heeft aparte aansluitingen voor koelwater, met de instroom lager dan de uitstroom.">'+
  '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">'+
  '<path d="M48 69 V39 H86 M63 69 V50 H82 M48 69 C16 85 25 124 56 124 C87 124 95 85 63 69 M33 102 H81"/>'+
  '<path d="M28 134 H84 M20 140 H92 L97 151 H16 Z"/>'+
  '<g transform="translate(84 44.5) rotate(21)">'+
  '<path d="M0 -5.5 H194 M0 5.5 H194 M25 -14 H51 V-34 M60 -34 V-14 H155 V14 H132 V34 M123 34 V14 H25 Z"/>'+
  '<path d="M55.5 -24 V-43 m-4 5 l4 -5 l4 5 M127.5 43 V24 m-4 5 l4 -5 l4 5"/>'+
  '</g><path d="M264 124 v5 m-14 -1 v29 h42 v-29 m-41 20 h40"/>'+
  '</g><g fill="currentColor" font-size="14"><text x="50" y="95">A</text><text x="175" y="66">B</text><text x="278" y="144">C</text>'+
  '<text x="151" y="19">Koelwater uit</text><text x="132" y="151">Koelwater in</text></g></svg>';
const destGrafiek='svg:<svg class="qfig" viewBox="0 0 300 170" role="img" aria-label="Opgevangen water in gram tegen tijd in minuten: 0 gram bij 0 en 2 minuten, 12 gram bij 4 minuten, 24 gram bij 6 minuten.">'+
  '<path d="M60 27 V127 H273 M55 47 H60 M55 87 H60 M122 127 V132 M184 127 V132 M246 127 V132" fill="none" stroke="currentColor"/>'+
  '<path d="M60 127 H122 L246 47" fill="none" stroke="#462681" stroke-width="3"/>'+
  '<g fill="#462681"><circle cx="60" cy="127" r="4"/><circle cx="122" cy="127" r="4"/><circle cx="184" cy="87" r="4"/><circle cx="246" cy="47" r="4"/></g>'+
  '<g fill="currentColor" font-size="13"><text x="38" y="19">Opgevangen water (g)</text><text x="34" y="52">24</text><text x="34" y="92">12</text><text x="42" y="131">0</text>'+
  '<text x="56" y="145">0</text><text x="118" y="145">2</text><text x="180" y="145">4</text><text x="242" y="145">6</text><text x="169" y="164">Tijd (min)</text></g></svg>';
const destilleren=[
  mc('dest-koeler',ALLE,'R','Waarom zit er een koeler in een destillatieopstelling?',
    ['Om damp weer vloeibaar te maken.','Om de vloeistof in de kookkolf op te warmen.','Om zout uit de damp te zeven.','Om vaste korrels op te lossen.'],0,
    'De damp geeft warmte af in de koeler en condenseert. Je vangt de vloeistof daarna op.'),
  koppel('dest-schema',ALLE,'T1','Koppel de onderdelen van de opstelling aan hun functie.',
    [['A','Hier verwarm je het mengsel.'],['B','Hier condenseert de damp.'],['C','Hier vang je het destillaat op.']],
    'In kolf A ontstaat damp. Die condenseert in B. Het destillaat komt terecht in C.',{fig:destSchema,vaard:'bron'}),
  volgorde('dest-fasen-volgorde',ALLE,'T1','Zet in volgorde wat er met het water gebeurt dat je door destilleren opvangt.',
    ['Water verdampt uit het verwarmde mengsel.','Waterdamp koelt af en condenseert.','Vloeibaar water druppelt in het opvangglas.'],
    'Destilleren voert water via de dampfase naar een opvangglas. In de koeler wordt de damp weer vloeibaar.'),
  mc('dest-grafiek-opwarmen',ALLE,'T2','Bij minuut 0 gaat de verwarming aan. Wat past bij het vlakke stuk aan het begin van de grafiek?',
    ['De opstelling warmt eerst op. In die tijd is nog geen water opgevangen.','Dezelfde hoeveelheid water komt ook tussen 0 en 2 minuten per minuut in het glas als later.','Het opvangglas loopt de eerste twee minuten leeg.','De verwarming gaat pas aan nadat de eerste druppels zijn opgevangen.'],0,
    'De massa blijft de eerste twee minuten 0 g. In die opwarmtijd is nog geen vloeistof in het opvangglas gekomen.','aflezen',{fig:destGrafiek,vaard:'bron'}),
  open('dest-zout-plaats',ALLE,'T1','Je destilleert een heldere zoutoplossing die niet spat. Waar vind je het zout na de proef? Leg uit.',
    'Het zout blijft in de kookkolf, opgelost in het overgebleven water of als vaste stof. Onder deze omstandigheden gaat het zout niet met de waterdamp mee.',
    ['Het zout blijft in de kookkolf.','Water verdampt, het zout verdampt onder deze omstandigheden niet mee.']),
  open('dest-zonder-koeler',ALLE,'T2','In een opstelling kan warme damp naar buiten stromen zonder eerst langs een koude wand te gaan. Waarom vang je dan minder vloeibaar destillaat op?',
    'De damp koelt vóór het opvangglas te weinig af om voldoende te condenseren. Een deel ontsnapt als damp.',
    ['Damp condenseert onvoldoende als die niet genoeg afkoelt.','Een deel ontsnapt en belandt dus niet als vloeistof in het glas.']),
  open('dest-koelwater-apart',ALLE,'T2','Een docent zegt dat het koelwater door een aparte mantel stroomt. Leg uit waarom het water uit de koelkraan niet in het opvangglas hoort te komen.',
    'Het koelwater loopt buiten de binnenbuis. In die binnenbuis condenseert de damp. Beide stromen blijven gescheiden.',
    ['Koelwater zit in een apart deel buiten de binnenbuis.','Alleen de gecondenseerde damp uit de binnenbuis hoort in het opvangglas.']),
  getal('dest-verlies',ALLE,'T2','Bij een proef verdampt 50 g water uit de kolf. In het opvangglas zit 44 g water. In de buis blijft niets achter. Hoeveel gram van het verdampte water is niet opgevangen?',
    6,'g','50 − 44 = 6 g. Het verschil is het verdampte water dat niet in het opvangglas zit.',[[44,'Dit is wat wel is opgevangen.']]),
  bronvraag('stoffen-en-mengsels','s3',KT,{
    ctx:'Een bedrijf onderzoekt een mengsel van twee vluchtige vloeistoffen. Zuivere vloeistof A kookt bij 60 °C, zuivere vloeistof B bij 110 °C. In dit mengsel gaat A makkelijker over in de damp dan B.',
    q:'Met welke methode kun je het opgevangen product rijker maken aan vloeistof A?',
    uitleg:'Met destilleren benut je het verschil in vluchtigheid. In dit voorbeeld is de eerst gevormde damp rijker aan A. Het destillaat hoeft niet zuiver te zijn.',
  }),
  mm('dest-spat',KT,'T2','Er zit zout in het destillaat van een zoutoplossing. Het mengsel kookte hevig en spatte tot in de afvoerbuis. Welke twee uitspraken passen bij die waarneming?',
    ['Er kunnen druppeltjes zoutoplossing met de damp mee zijn gegaan.','Rustiger verwarmen kan dit meeslepen beperken.','Zout moet bij deze proef eerder koken dan water.','Het koelwater moet zout aan de waterdamp hebben afgegeven.'],[0,1],
    'Zout kan als opgeloste stof in meegesleepte vloeistofdruppels terechtkomen. Dit bewijst niet dat zout verdampt is.'),
  open('dest-mengsel-zuiverheid',TL,'I','Vloeistof A en B kunnen beide verdampen. Na destilleren zit er in de eerste portie meer A per 100 g dan in het beginmengsel. Waarom is dat geen bewijs voor zuiver A?',
    'Rijker aan A betekent dat het aandeel A is toegenomen. B kan nog steeds mee verdampen en in de opgevangen portie zitten.',
    ['Een hoger aandeel A kan nog altijd minder dan 100% zijn.','B kan mee verdampen en in het destillaat terechtkomen.']),
  open('dest-porties',TL,'I','Een laborant meet 70% A in het eerste opvangglas en 40% A in het tweede. De percentages zijn massapercentages en in beide glazen zit dezelfde massa vloeistof. Leg uit waarom apart opvangen handig is als je de portie met het hoogste aandeel A wilt houden.',
    'Het eerste glas bevat 70% A, het hoogste gemeten aandeel. Als je beide glazen mengt, daalt het aandeel tot 55%.',
    ['De eerst opgevangen portie heeft het hoogste aandeel A.','Mengen met de tweede portie verlaagt het aandeel A in het product.'],{vaard:'bron'}),
  mc('dest-thermometer',TL,'T2','Een thermometer raakt de bodem van de verwarmde kookkolf. Je wilt juist de temperatuur aflezen van de damp die de koeler ingaat. Waar hoort het uiteinde?',
    ['In de dampstroom ter hoogte van de ingang naar de koeler.','In het koelwater.','Direct tegen de verwarmde bodem.','Onder in het open opvangglas.'],0,
    'Het meetpunt van de thermometer moet de passerende damp meten. Op de bodem meet je vooral de verwarmde kolf of vloeistof.','aflezen'),
];

const extractie=[
  mc('extract-thee-doel',ALLE,'T1','Een theezakje hangt in heet water. Welke stap is het extraheren?',
    ['Kleur- en smaakstoffen uit het blad in water laten oplossen.','Water in de waterkoker verwarmen.','Waterdamp uit de ketel laten ontsnappen.','Het theekopje afdrogen.'],0,
    'De oplosbare stoffen gaan uit de blaadjes over naar het water. Water is hier het extractiemiddel.'),
  koppel('extract-suikerbieten-stromen',ALLE,'T2','Een fabriek haalt suiker met water uit fijngesneden bieten. Koppel de namen bij deze stap.',
    [['Water','Extractiemiddel'],['Suiker in het water','Uit de bieten gehaalde stof'],['Uitgeloogde bietsnippers','Vast materiaal dat achterblijft']],
    'Water lost suiker uit de bieten op. Na het scheiden van de vaste snippers zit de gewonnen suiker nog in het water.'),
  mm('extract-oplosmiddel-eisen',KT,'T2','In een vaste stof zit kleurstof X en een onoplosbare drager. Je wilt X met een vloeistof uit de drager halen. Welke twee gegevens helpen om die vloeistof te kiezen?',
    ['Hoe goed X in de vloeistof oplost.','Of de drager in de vloeistof blijft zitten als vaste stof.','Hoe snel de drager in lucht droogt.','De dichtheid van de vloeistof zonder opgeloste stoffen.'],[0,1],
    'Een geschikt extractiemiddel lost X op terwijl de vaste drager onopgelost blijft. Daarna kun je de vloeistof van de drager scheiden.'),
  open('extract-zakje-dubbele-rol',ALLE,'T2','Bij thee zetten wordt het water bruin, maar de theeblaadjes blijven in het zakje. Wat doet het water en wat doet het zakje?',
    'Het water lost kleurstoffen uit de blaadjes op. Het zakje laat de oplossing door en houdt de blaadjes tegen.',
    ['Het water lost een stof uit de theeblaadjes op.','Het zakje houdt de blaadjes tegen en laat de vloeistof door.']),
  open('extract-vers-oplosmiddel',ALLE,'T2','Je haalt een geurstof uit blaadjes met water. In het eerste water kan er haast geen geurstof meer oplossen. Hoe kun je nog meer geurstof uit dezelfde blaadjes halen?',
    'Vang het eerste extract apart op. Voeg vers water toe aan de blaadjes. Daar kan opnieuw geurstof in oplossen.',
    ['Gebruik vers water bij dezelfde blaadjes nadat je het eerste extract apart hebt gehouden.','In het verse water kan weer geurstof oplossen.']),
  open('extract-olie-water',ALLE,'T2','Een geurstof uit een schil lost alleen goed op in olie. Iemand wil hem met water uit de schil halen. Leg uit waarom olie hier beter werkt.',
    'De geurstof lost beter op in olie. Daardoor gaat er meer geurstof vanuit de schil naar de olie.',
    ['De geurstof lost beter op in olie.','Meer geurstof gaat over van de schil naar het extractiemiddel.']),
  getal('extract-tweede-stap',KT,'T2','Een fabrikant haalt met een eerste extractie 12 g olie uit zaden. Met vers extractiemiddel haalt een tweede stap nog 5 g uit dezelfde zaden. Hoeveel gram olie is samen gewonnen?',
    17,'g','12 + 5 = 17 g. De tweede stap wint olie die na de eerste stap nog in de zaden zat.',[[5,'Tel de opbrengst van de eerste stap erbij.']]),
  mc('extract-snijden',KT,'T2','Een suikerfabriek snijdt bieten in dunne reepjes voordat ze water toevoegt. Waarom kan suiker dan sneller in het water oplossen?',
    ['Meer van de biet komt direct in contact met het water.','Dunne reepjes laten het water sneller koken.','Suiker verandert in stukjes biet.','Door het snijden verdwijnt het water.'],0,
    'Dunne reepjes geven meer contactoppervlak. Het water bereikt daardoor meer van de biet tegelijk.'),
  open('extract-temperatuur-proef',TL,'I','Je wilt testen of hogere watertemperatuur na twee minuten meer kleurstof uit dezelfde soort thee haalt. Noem twee dingen die je gelijk houdt en beschrijf wat je meet.',
    'Neem bijvoorbeeld evenveel thee en evenveel water en trek beide exact twee minuten. Vergelijk daarna de kleursterkte van de twee vloeistoffen met dezelfde meetmethode.',
    ['Eerste juiste constante, bijvoorbeeld massa thee, watervolume, trektijd of roeren.','Tweede andere juiste constante.','Kleursterkte van beide vloeistoffen vergelijken onder dezelfde meetomstandigheden.'],{vaard:'bron'}),
  mc('extract-selectiviteit',TL,'I','Een mengsel bevat X en Y. In vloeistof A lost veel X en veel Y op. In B lost genoeg X maar weinig Y op. Je wilt een extract met zo weinig mogelijk Y en genoeg X. Welke keuze past?',
    ['Vloeistof B.','Vloeistof A.','Eerst A, daarna de twee extracten mengen.','Beide vloeistoffen werken even goed voor dit doel.'],0,
    'B is selectiever: er gaat genoeg X mee en weinig Y. Een hoge opbrengst van X alleen is niet het enige doel.','redenering'),
  volgorde('extract-koffie-tijdlijn',BK,'T1','Zet de stappen bij filterkoffie in volgorde.',
    ['Doe gemalen koffie in het filter.','Giet heet water op het koffiemaalsel.','Vang de koffie die door het filter gaat op.'],
    'Het water lost smaakstoffen uit de koffie op. Het papier houdt het grove maalsel tegen. De oplossing gaat naar de kan.'),
];

const adsorptie=[
  mc('ads-actieve-kool',ALLE,'R','Wat gebeurt er bij adsorberen met actieve kool?',
    ['Stoffen hechten aan het oppervlak van de kool.','De kool kookt weg en neemt het water mee.','De stof zakt uitsluitend door zijn grotere dichtheid.','De kool zet de kleurstof om in water.'],0,
    'Adsorptie betekent aanhechten aan een oppervlak. Actieve kool heeft veel oppervlak waaraan stoffen kunnen hechten.'),
  koppel('ads-opstelling-taken',ALLE,'T1','Voor een proef voeg je losse actieve kool toe en haal je de kool er daarna met filterpapier uit. Koppel de taken.',
    [['Actieve kool','Vangt opgeloste kleurstof aan het oppervlak.'],['Filterpapier','Houdt de vaste kooldeeltjes tegen.'],['Opvangglas','Houdt de behandelde vloeistof apart.']],
    'De kool adsorbeert kleurstof. Het filter verwijdert vervolgens de kooldeeltjes uit de vloeistof.'),
  mc('ads-lucht-toepassing',ALLE,'T2','In een afzuigkap zit kool om een deel van de geurstoffen uit de lucht te halen. Waar blijft de verwijderde geurstof?',
    ['Op het oppervlak van de kool.','In de lucht die uit de kap stroomt.','Op de bodem omdat de lucht bezinkt.','In vloeibaar water onder de kap.'],0,
    'Een deel van de geurstoffen uit de lucht hecht aan het oppervlak van de actieve kool.'),
  open('ads-gereedschap-zonder-kool',ALLE,'T2','Gewoon filterpapier houdt de opgeloste kleurstof uit een proef niet tegen. Waarom helpt actieve kool in dezelfde proef wel?',
    'De opgeloste kleurstof gaat door het papier, maar kan aan het oppervlak van actieve kool blijven hechten.',
    ['Opgeloste kleurstof gaat door gewoon filterpapier.','De kleurstof kan aan actieve kool hechten.']),
  open('ads-vervangen',ALLE,'T2','Een koolfilter haalt in het begin veel geur weg. Na lang gebruik ruik je meer geur achter het filter. Waarom kan nieuwe kool helpen?',
    'Op gebruikte kool zijn veel hechtplaatsen al bezet. Nieuwe kool heeft weer vrije plaatsen voor geurstoffen.',
    ['Gebruikte kool heeft minder vrije hechtplaatsen.','Nieuwe kool kan weer meer geurstof vasthouden.']),
  open('ads-zelf-kool-weghalen',ALLE,'T1','Na het roeren met actief koolpoeder zitten er zwarte, vaste korrels in het water. Waarom helpt filterpapier nu wel om de zwarte korrels weg te halen?',
    'De kool is een vaste, onopgeloste stof. Korrels groter dan de openingen blijven in het papier achter.',
    ['De zwarte korrels zijn onopgeloste kool.','Ze worden tegengehouden als ze groter zijn dan de openingen.']),
  mm('ads-verbetering',KT,'T2','Bij een proef hecht kleurstof aan kool, maar er blijft kleur over. Met meer vrije hechtplaatsen of een langere tijd om te hechten kan meer kleurstof worden vastgehouden. Welke twee aanpassingen testen die ideeën?',
    ['Met evenveel vloeistof meer verse kool toevoegen.','Met dezelfde hoeveelheid kool het contact langer laten duren.','Dezelfde kleurstof in minder contacttijd behandelen.','De verse kool vervangen door evenveel kool waarvan de hechtplaatsen al vol zitten.'],[0,1],
    'Meer verse kool biedt meer hechtplaatsen. Langer contact geeft de kleurstof meer tijd om te hechten.'),
  mc('ads-kleur-zout',KT,'T2','Een oplossing met kleurstof en zout raakt door kool veel van haar kleur kwijt. Bij gelijk volume meet je evenveel zout per liter als ervoor. Wat volgt uit deze proef?',
    ['De kool verwijderde kleurstof veel beter dan zout.','Alle opgeloste stoffen zijn verdwenen.','De kleurstof is in zout veranderd.','De kool verwijderde uitsluitend water.'],0,
    'De kleur nam af terwijl de zoutconcentratie gelijk bleef. Stoffen kunnen verschillend sterk aan kool hechten.'),
  open('ads-oppervlak-porien',KT,'T2','Een koolkorrel heeft veel kleine gaatjes die voor kleurstof bereikbaar zijn. Waarom kan zo’n korrel meer kleurstof vasthouden dan een gladde korrel van dezelfde grootte?',
    'De wanden van de gaatjes geven extra oppervlak. Daardoor zijn er meer plaatsen waar kleurstof kan hechten.',
    ['De poriën geven extra bereikbaar oppervlak.','Meer oppervlak betekent meer mogelijke hechtplaatsen.']),
  getal('ads-verwijderd',KT,'T2','Voor een proef zit in 1 L water 40 mg kleurstof. Na behandeling met kool is het volume nog 1 L en meet je 6 mg kleurstof per liter. Hoeveel mg kleurstof is uit het water verdwenen?',
    34,'mg','Bij een gelijk volume van 1 L is 40 − 6 = 34 mg uit het water verwijderd.',[[6,'Dit is wat nog in het water zit.']]),
  open('ads-controleblanco',TL,'I','Na filtratie is een gekleurde oplossing lichter. De leerling deed eerst kool bij de oplossing. Noem een vergelijkingsproef waarmee je test of het kleurverschil door kool komt.',
    'Neem gelijke porties van dezelfde oplossing. Behandel en filtreer ze op dezelfde manier, maar laat bij één portie de kool weg. Vergelijk de kleur na afloop.',
    ['Gelijke porties van dezelfde oplossing, verder gelijk behandeld en gefiltreerd.','Eén portie met kool en één zonder, met kleurvergelijking na afloop.']),
];

const kiezen=[
  bronvraag('stoffen-en-mengsels','s1',KT,{
    paren:[['Filtreren','Deeltjesgrootte'],['Centrifugeren','Dichtheid'],['Destilleren','Kookpunt'],['Extraheren','Oplosbaarheid'],['Adsorberen','Aanhechtingsvermogen']],
    p:5,q:'Koppel elke methode aan het verschil in stofeigenschap dat je gebruikt.',
    uitleg:'Een filter sorteert op grootte. Een centrifuge benut dichtheid. Bij destilleren, extraheren en adsorberen gebruik je respectievelijk kookpunt, oplosbaarheid en aanhechtingsvermogen.',
  }),
  bronvraag('stoffen-en-mengsels','s4',ALLE,{
    q:'Je hebt water met alleen opgelost keukenzout. Je wilt het water opvangen en het zout achterlaten. Welke methode kies je?',
    uitleg:'Destilleren: water verdampt, condenseert en wordt als vloeistof opgevangen. Het zout blijft in de kookkolf als de oplossing niet spat.',
  }),
  mc('kies-snel-suspensie',ALLE,'T2','Een proefmengsel bevat kleine vaste deeltjes. Ze bezinken pas na uren en gaan door het beschikbare filter. Welke methode kan de deeltjes binnen enkele minuten naar onder in een buisje brengen?',
    ['Centrifugeren.','Nogmaals door hetzelfde filter gieten.','De vloeistof koud afschenken direct na roeren.','Extraheren met dezelfde vloeistof.'],0,
    'Centrifugeren versnelt de scheiding op basis van dichtheid. De deeltjes zakken bij gewoon bezinken al, maar te langzaam.'),
  mc('kies-terugwinning-papierpulp',BK,'T2','Bij papierrecycling blijft na roeren in water een mengsel met losse papiervezels over. De fabriek wil de vezels bewaren en het water laten weglopen. Welke opstelling past?',
    ['Een zeefdoek waar water door gaat en vezels op blijven liggen.','Een open bak waar de vezels eerst in schoon water moeten oplossen.','Een koeler die alleen verdampt water opvangt.','Een koolfilter waar de vezels doorheen passen en het water doorloopt.'],0,
    'Een doek met passende openingen scheidt meteen de onopgeloste vezels af. De vezellaag op de doek is het gewenste product.'),
  mm('kies-mogelijk-zand',ALLE,'T1','Zandkorrels in water zakken na wachten naar de bodem. Ze zijn ook groter dan de openingen van je filter. Welke twee methoden kunnen het meeste zand van het water scheiden?',
    ['Filtreren.','Bezinken en afschenken.','Extraheren met meer water.','De zandkorrels in water oplossen.'],[0,1],
    'Het zand kan door zijn grotere dichtheid bezinken. Een passend filter kan het ook tegenhouden.'),
  open('kies-suiker-winnen',ALLE,'T1','Je hebt een oplossing van suiker in water. Alleen de suiker is belangrijk, en ze blijft bij rustig verwarmen heel. Je hebt een open verdampschaaltje. Wat doe je en waarom?',
    'Je dampt de oplossing in. Water verdampt uit het schaaltje en de suiker blijft achter.',
    ['Indampen of het water laten verdampen in de open schaal.','De suiker blijft achter als het water verdampt.']),
  open('kies-soep-twee-doelen',ALLE,'T2','In een afgekoelde soep zitten grove groentestukjes en bovenop drijft een laag vet. Je wilt alleen de groentestukjes eruit halen. Kies filteren met een grove zeef of de bovenste laag afscheppen. Leg uit.',
    'Gebruik een zeef met openingen kleiner dan de stukken. De groente blijft in de zeef. Afscheppen aan het oppervlak haalt vooral de vetlaag weg.',
    ['Kies een zeef die de groentestukjes tegenhoudt op basis van hun grootte.','Afscheppen haalt vooral de drijvende vetlaag weg en past dus bij een ander doel.']),
  open('kies-opgelost-zout',ALLE,'T1','Zout water laat geen korrels achter op filterpapier. Toch blijft er een vaste stof over als je het water laat verdampen. Wat zegt dat over de toestand van het zout vóór het verdampen?',
    'Het zout was opgelost. Daarom ging het door het filter. Toen het water wegging, bleef het zout achter als vaste stof.',
    ['Het zout was opgelost en ging met water door het filter.','Bij het verdampen verdween het water en bleef het zout achter.']),
  mc('kies-olie-bovenlaag',KT,'T2','In een vat staan olie en water na rust in twee aparte lagen. Bovenop drijft de olie. Je wilt die olie winnen met zo weinig mogelijk verwarming. Wat past?',
    ['De lagen laten uitzakken of uitdrijven en de bovenlaag apart afnemen.','De olie door gewoon papier uit de vloeistof zeven.','Beide lagen onder roeren droogkoken.','Meer water toevoegen tot de olie oplost.'],0,
    'De vloeistoffen mengen niet blijvend. Gebruik de lagen die door dichtheidsverschil zijn ontstaan en neem de bovenste apart af.'),
  open('kies-zout-onbekend',KT,'I','In een heldere vloeistof kan opgelost zout zitten. Bedenk een proef met kleine porties om te zien of ze meer onverdampbare stof bevat dan gedestilleerd water.',
    'Laat gelijke hoeveelheden van beide vloeistoffen in schone schaaltjes verdampen. Vergelijk het achterblijvende vaste materiaal. Meer residu wijst op meer onverdampbare stof.',
    ['Gelijke porties van monster en gedestilleerd water in schone schaaltjes laten verdampen.','Vast residu vergelijken om de hoeveelheid onverdampbare stof te beoordelen.']),
  mc('kies-productgrens',TL,'I','Na zuivering is vloeistof X kleurloos. De eis is minder dan 5 mg opgeloste kleurstof per liter. Bij deze stof is kleur pas zichtbaar boven 10 mg/L. Welk besluit klopt?',
    ['Meet de concentratie: ook tussen 5 en 10 mg/L kan de vloeistof kleurloos lijken.','Kleurloos bewijst dat de concentratie onder 5 mg/L ligt.','Kleurloos bewijst dat alle opgeloste stoffen zijn verwijderd.','Een tweede blik vervangt de concentratiemeting.'],0,
    'De grens voor zichtbaarheid ligt hoger dan de gestelde eis. Met alleen kijken kun je de eis niet controleren.','redenering'),
  open('kies-fabriek-afweging',TL,'I','Een bezinktank haalt grof slib goedkoop weg. Een fijn filter haalt ook de kleine vaste deeltjes weg, maar verstopt snel met grof slib. De fabriek wil bijna al het slib verwijderen. Welke keuze maakt het proces betaalbaar en effectief?',
    'Gebruik eerst de bezinktank voor het grove slib, daarna het fijne filter voor het fijne slib. Dan hoeft het filter minder grof materiaal te verwerken en raakt het minder snel verstopt.',
    ['Eerst grof slib laten bezinken, dan de vloeistof fijn filtreren.','Onderbouw met efficiëntere werking van het filter én verwijdering van fijn slib.']),
];

const stappen=[
  bronvraag('stoffen-onderbouw','o1',ALLE,{
    q:'Je hebt droog zand en keukenzout in één bakje. Je wilt het zout terugwinnen. Zet de stappen in de goede volgorde.',
    p:3,uitleg:'Los het zout op in toegevoegd water. Filtreer het zand eruit. Damp daarna het zoute filtraat in om het zout terug te krijgen.',
  }),
  volgorde('stap-afvalwater',ALLE,'T2','Afvalwater bevat grof zand en fijne zwevende korrels. Zand bezinkt. De fijne korrels blijven zweven maar passen niet door je filter. Zet de stappen in volgorde om eerst het zand apart te houden.',
    ['Laat het zand op de bodem verzamelen.','Schenk de bovenste vloeistof af.','Filtreer de afgeschonken vloeistof.'],
    'Neem eerst de bovenlaag zonder zand af. Haal daarna met het filter de fijne korrels uit die bovenlaag.'),
  koppel('stap-twee-stromen',KT,'T2','Een fabriek filtreert water met krijt en opgelost zout. Daarna destilleert zij het filtraat. Koppel de drie producten aan hun plaats.',
    [['Krijt','Op het filter'],['Opgevangen water','In het opvangglas na destillatie'],['Zout dat niet verdampt','In de kookkolf na destillatie']],
    'Krijt blijft achter in het filter. Water gaat via damp en condensatie naar het opvangglas. Zout blijft achter in de kookkolf.'),
  open('stap-nat-residu',ALLE,'T2','Je hebt een suspensie gefiltreerd en wilt een droge vaste stof bewaren. De korrels in het filter zijn nog nat van zuiver water. Wat doe je na het filtreren en waarom?',
    'Laat de korrels drogen. Het water dat nog tussen en rond de korrels zit, verdampt. De vaste stof blijft achter.',
    ['Laat het residu drogen.','Het achtergebleven water verdampt en de korrels blijven achter.']),
  open('stap-olie-en-gruis',ALLE,'T2','Een vat bevat onderin water, bovenin olie en in de olielaag zweeft vast gruis. Je wilt de olie zonder gruis bewaren. Wat doe je eerst met de olielaag? Wat doe je daarna?',
    'Neem de drijvende olielaag apart van het water. Giet die olie door een filter dat het gruis tegenhoudt.',
    ['Neem de olielaag apart van het water.','Filtreer deze olie met een filter dat het gruis tegenhoudt.']),
  open('stap-thee-afkoelen',ALLE,'T2','Je wilt heldere ijsthee met het aroma uit losse blaadjes. Het aroma lost snel op in heet water en langzaam in koud water. Gebruik heet water, een filter en afkoelen. Hoe pak je het aan?',
    'Laat het aroma in heet water oplossen. Filtreer de blaadjes eruit zodra de thee sterk genoeg is en laat het filtraat afkoelen.',
    ['Eerst het aroma uit de blaadjes halen met heet water.','De blaadjes eruit filtreren en de thee afkoelen.']),
  open('stap-twee-producten',ALLE,'T2','Een proefmengsel bevat zand en opgelost zout. Je wilt de zandkorrels meteen opvangen met filterpapier. Daarna wil je ook het water zonder het zout opvangen. Welke twee scheidingsmethoden gebruik je na elkaar?',
    'Filtreer eerst het zand uit het water. Destilleer daarna de zoutoplossing, zodat je het water opvangt en het zout achterlaat.',
    ['Eerst filtreren om zand apart te houden.','Daarna het filtraat destilleren om water op te vangen.']),
  mm('stap-extractie-proces',KT,'T2','Water haalt suiker uit versnipperde bieten. Het resultaat bevat natte stukjes biet en suiker opgelost in water. Welke twee handelingen brengen je verder als je droge suiker wilt winnen?',
    ['Scheid eerst de natte stukjes van de oplossing.','Verdamp daarna een deel van het water zodat suiker kan kristalliseren.','Centrifugeer de opgeloste suiker direct tot droge kristallen.','Voeg steeds meer water toe zodat sneller kristallen ontstaan.'],[0,1],
    'Verwijder eerst de vaste stukken. Concentreer het extract door water te verdampen, zodat suiker als kristallen kan vrijkomen.'),
  getal('stap-opbrengst',KT,'T2','Van 50 g droog mengsel blijft na extractie, filtreren en drogen 30 g onoplosbaar materiaal achter. Hoeveel gram van het oorspronkelijke mengsel is door extractie uit dat materiaal gehaald? Er ging verder geen vaste stof verloren.',
    20,'g','50 − 30 = 20 g. Dat is de afname van de droge massa door extractie.',[[30,'Dit is de massa die achterbleef.']]),
  open('stap-terugwinnen-water-extract',TL,'I','In een fabriek hecht een opgeloste kleurstof aan kool. Men wil eerst de kool met kleurstof weghalen en daarna het oplosmiddel uit het filtraat hergebruiken. Er zitten ook onverdampbare opgeloste resten in het filtraat. Geef de volgorde na het toevoegen van de kool en leg beide stappen uit.',
    'Filtreer de kool met kleurstof eruit. Destilleer daarna het filtraat om het oplosmiddel na condensatie op te vangen. De onverdampbare resten blijven in de kookkolf.',
    ['Eerst filtreren om kool met gehechte kleurstof te verwijderen.','Daarna destilleren en het oplosmiddel opvangen na condensatie.','De onverdampbare resten blijven in de kookkolf.']),
  open('stap-waar-is-verlies',TL,'I','Je wilt zoveel mogelijk zout uit nat zand terugwinnen. Na filtreren gaat het filtraat naar een indampschaal. Je merkt dat het zand op het filter nog veel zoute vloeistof vasthoudt. Welke stap vóór indampen geeft meer zoutopbrengst?',
    'Spoel het zand op het filter met een beetje schoon water. Vang het spoelwater samen met het filtraat op. Daardoor win je ook zout terug dat met de vloeistof bij het zand was achtergebleven.',
    ['Spoel het residu met schoon water en vang het spoelwater op bij het filtraat.','Het spoelen neemt nog opgelost zout mee naar de indampschaal.']),
];

const papier='Bij papierchromatografie trekt een oplosmiddel omhoog door papier. Stoffen die daarin oplossen kunnen meebewegen. Ze kunnen ook aan het papier hechten.';
const chromatogram='svg:<svg class="qfig" viewBox="0 0 292 143" role="img" aria-label="Baan A heeft vlekken op 20 en 55 millimeter boven de startlijn. Baan B heeft een vlek op 55 millimeter. Het loopvloeistoffront staat op 80 millimeter.">'+
  '<rect x="24" y="8" width="164" height="125" fill="none" stroke="currentColor"/>'+
  '<g stroke="currentColor"><path d="M25 116 H188"/><path d="M25 20 H188 M25 50 H188 M25 92 H188" stroke-dasharray="5 4" opacity=".6"/></g>'+
  '<g fill="currentColor" font-size="12"><circle cx="66" cy="92" r="6"/><circle cx="66" cy="50" r="6"/><circle cx="145" cy="50" r="6"/>'+
  '<text x="62" y="130">A</text><text x="141" y="130">B</text><text x="195" y="24">Front · 80 mm</text><text x="195" y="54">55 mm</text><text x="195" y="96">20 mm</text><text x="195" y="120">Startlijn</text></g></svg>';
const chromatografie=[
  mc('chrom-start-boven',KT,'T2',`${papier} Waarom moet de startvlek boven het vloeistofniveau in het potje staan?`,
    ['Zo trekt de vloeistof via het papier langs de vlek.','Zo kan de hele vlek meteen oplossen in het potje.','Dan blijft het papier boven de vlek droog.','Dan beweegt de vloeistof langs de buitenkant van het potje.'],0,
    'De startvlek blijft eerst op het papier. Het oplosmiddel stijgt via het papier tot bij de vlek en kan stoffen meenemen.','redenering'),
  volgorde('chrom-stappen',KT,'T2',`${papier} Zet deze stappen van de proef in volgorde.`,
    ['Zet een kleine vlek op de startlijn.','Plaats het papier met de vlek boven het vloeistofniveau in het potje.','Haal het papier eruit zodra het vloeistoffront bijna bovenaan is.'],
    'Start met een vlek op droog papier. Laat de vloeistof via het papier lopen en haal het papier eruit vóór het front de rand bereikt.'),
  mc('chrom-vlekken',KT,'T2','Op baan A heeft één inktmonster na het lopen twee duidelijke vlekken op verschillende hoogten. Wat blijkt uit die baan?',
    ['Er zijn minstens twee stoffen die onder deze omstandigheden zichtbaar gescheiden zijn.','De inkt is zeker één zuivere stof.','Er zijn precies twee stoffen in de inkt, ook als er onzichtbare stoffen zijn.','De twee vlekken bewijzen dat er twee oplosmiddelen waren.'],0,
    'Eén monster levert twee gescheiden vlekken. Er kunnen daarnaast stoffen zijn die niet zichtbaar zijn of samen in één vlek terechtkomen.','aflezen',{fig:chromatogram,vaard:'bron'}),
  mm('chrom-meetafspraken',KT,'T2','Je vergelijkt de afstand van vlekken in twee banen op één vel papier. Welke twee afspraken maken de vergelijking eerlijk?',
    ['Vergelijk na dezelfde looptijd op hetzelfde papier.','Meet vanuit dezelfde startlijn naar het midden van elke vlek.','Meet de hoogste vlek vanaf de bovenrand en de laagste vanaf de onderrand.','Geef elke baan een andere loopvloeistof.'],[0,1],
    'Voor vergelijkbare afstanden hebben de stoffen dezelfde loopomstandigheden en hetzelfde meetbeginpunt nodig.'),
  open('chrom-waarom-verschil',KT,'I',`${papier} Vlek X komt verder dan Y. Beide stoffen lossen even goed op in de loopvloeistof. Geef een verklaring met aanhechting.`,
    'Y hecht sterker aan het papier dan X. Y blijft daardoor vaker of langer op het papier zitten, terwijl X verder meebeweegt.',
    ['Y hecht sterker aan het papier dan X, of X hecht minder sterk.','X beweegt daardoor verder mee met de vloeistof.']),
  open('chrom-potlood',KT,'T2','Je moet een startlijn tekenen. De loopvloeistof lost stiftinkt wel op, maar potloodgrafiet niet. Waarom kies je potlood?',
    'Potloodgrafiet blijft op de startlijn staan. Stiftinkt kan meelopen en extra vlekken geven, waardoor je de vlekken van het monster moeilijker herkent.',
    ['Grafiet lost niet op en loopt dus niet mee.','Opgeloste stiftinkt kan het vlekkenpatroon verstoren.']),
  getal('chrom-afstand-verschil',KT,'T2','Hoeveel millimeter verder is de hoogste vlek dan de laagste vlek van monster A gekomen?',
    35,'mm','Beide afstanden beginnen bij dezelfde startlijn. Het verschil is 55 − 20 = 35 mm.',[[55,'55 mm hoort bij de hoogste vlek. Trek de afstand van de laagste af.']],
    {fig:chromatogram,vaard:'bron'}),
  open('chrom-vergelijk-standaard',TL,'I','A is een onbekend monster. B is een bekende kleurstof, op hetzelfde papier met hetzelfde oplosmiddel. Eén vlek van A staat op gelijke hoogte met B. Geef een mogelijke conclusie en leg uit waarom die niet zeker is.',
    'A kan kleurstof B bevatten. Verschillende kleurstoffen kunnen onder deze omstandigheden even ver lopen. Alleen gelijke hoogte bewijst de identiteit dus niet.',
    ['A kan kleurstof B bevatten.','Verschillende stoffen kunnen hier op dezelfde hoogte eindigen.'],
    {fig:chromatogram,vaard:'bron'}),
  mc('chrom-een-vlek-vervolg',TL,'I','Twee bekende kleurstoffen staan op dezelfde hoogte als je water gebruikt. Je wilt weten of je de twee wel met papierchromatografie uit elkaar kunt houden. Wat probeer je?',
    ['Laat beide stoffen onder dezelfde omstandigheden in een ander geschikt oplosmiddel lopen.','Breng beide stoffen dikker aan en gebruik verder dezelfde proef.','Vergelijk één vlek uit deze proef met een vlek die op ander papier veel langer heeft gelopen.','Stop de proef eerder met dezelfde loopvloeistof en vergelijk alleen de nieuwe afstanden.'],0,
    'Een ander oplosmiddel kan de stoffen verschillend goed meenemen. Test beide onder dezelfde nieuwe omstandigheden.','redenering'),
  getal('chrom-front-verhouding',TL,'T2','De startlijn ligt op 10 mm vanaf de onderrand. Het midden van een vlek staat op 40 mm, het vloeistoffront op 70 mm. Bereken: gelopen afstand van de vlek gedeeld door gelopen afstand van het front.',
    0.5,undefined,'Meet beide vanaf de startlijn: (40 − 10) : (70 − 10) = 30 : 60 = 0,5.',
    [[40/70,'Gebruik afstanden vanaf de startlijn, niet vanaf de onderrand.']]),
];

const perLeerdoel={filter,dichtheid,indampen,destilleren,extractie,adsorptie,kiezen,stappen,chromatografie};
const vragen=Object.entries(perLeerdoel).flatMap(([ld,vragen])=>vragen.map(q=>({...q,ld,familie:q.id})));
vragen.push(
  {id:'bij1',niv:ALLE,familie:'bij1',rtti:"I",ld:"filter",type:"mc",q:"Je giet modderwater door een filter. Eerst loopt het water er snel door. Na een tijdje druppelt het nog maar. Wat is de beste verklaring?",opts:["Het residu bedekt steeds meer openingen in het filter.", "Het filterpapier is opgelost in het water.", "De watermoleculen zijn groter geworden.", "Het water in het filter is op."],a:0,uitleg:"Het filter houdt de modder tegen, maar raakt daardoor zelf verstopt. Met schoon filterpapier gaat het weer sneller.",ftag:'redenering'},
  {id:'bij2',niv:ALLE,familie:'bij2',rtti:"I",ld:"indampen",type:"mc",q:"Je wast twee gelijke ramen en laat ze vanzelf drogen. Op raam A (kraanwater) zie je witte vlekjes. Op raam B (gedestilleerd water) niet. Waar komen de vlekjes vandaan?",opts:["In kraanwater zijn stoffen opgelost, en die blijven achter als het water verdampt.", "Kraanwater verandert bij het drogen in kalk.", "Het glas lost op in kraanwater en wordt daarna weer vast.", "Gedestilleerd water haalt de witte kleur uit het glas."],a:0,uitleg:"Het raam werkt hier als een indampschaal. Je ziet dat helder kraanwater toch een mengsel is.",ftag:'redenering'},
  {id:'bij3',niv:ALLE,familie:'bij3',rtti:"I",ld:"destilleren",type:"mc",q:"Op een eiland zet je een bak zeewater in de zon. Erboven ligt schuin een koele glasplaat. Aan de onderkant van het glas komen druppels, die in een beker lopen. Welke scheidingsmethode is dit, en wat zit er in de beker?",opts:["destilleren, met bijna zuiver water in de beker", "indampen, met zout in de beker", "filtreren, met zeewater in de beker", "bezinken, met bijna zuiver water in de beker"],a:0,uitleg:"Water verdampt en condenseert tegen het glas. Het glas doet het werk van de koeler. Het zout blijft in de bak.",ftag:'redenering'},
  {id:'bij4',niv:ALLE,familie:'bij4',rtti:"I",ld:"adsorptie",type:"mc",q:"Iemand heeft een giftige stof ingeslikt. In het ziekenhuis kan die persoon actieve kool krijgen. Dat helpt vooral als het snel gebeurt. Waarom?",opts:["De kool werkt alleen zolang de stof nog in de maag en de darmen zit.", "De kool wordt na een paar minuten zelf giftig.", "De kool lost het gif op en brengt het naar het bloed.", "De kool werkt alleen als de maag helemaal leeg is."],a:0,uitleg:"De stof hecht aan de kool en verlaat zo het lichaam. Is de stof al in het bloed, dan komt de kool er niet meer bij. Bel bij een vergiftiging altijd 112 of de huisarts.",ftag:'redenering'},
  {id:'bij5',niv:ALLE,familie:'bij5',rtti:"I",ld:"stappen",type:"mc",q:"Je hebt twee witte poeders door elkaar. Poeder X lost op in water en in alcohol. Poeder Y lost alleen op in water. Je wilt ze van elkaar scheiden. Wat doe je eerst?",opts:["Alcohol toevoegen, roeren en filtreren.", "Water toevoegen, roeren en filtreren.", "Water en alcohol samen toevoegen en indampen.", "Het mengsel droog door een filter gieten."],a:0,uitleg:"In alcohol lost alleen X op. Y blijft op het filter liggen. Als je daarna de alcohol laat verdampen, houd je X over. In water lossen ze allebei op en gaan ze samen door het filter.",ftag:'redenering'},
  {id:'bij6',niv:ALLE,familie:'bij6',rtti:"I",ld:"dichtheid",type:"mc",q:"Een fabriek scheidt snippers van drie soorten plastic: P (0,95 g/cm³), Q (1,05 g/cm³) en R (1,38 g/cm³). In water (1,00 g/cm³) drijft alleen P. Hoe scheidt de fabriek daarna Q en R?",opts:["In zout water met een dichtheid van 1,20 g/cm³, want dan drijft alleen Q.", "In olie met een dichtheid van 0,90 g/cm³, want dan drijft alleen Q.", "In een grotere bak met water, want dan drijft alleen Q.", "In zout water met een dichtheid van 1,50 g/cm³, want dan zinkt alleen R."],a:0,uitleg:"Je zoekt een vloeistof met een dichtheid tussen die van Q en R. Q is dan lichter dan de vloeistof en R zwaarder.",ftag:'redenering'},
);
TOETSLAB.add({
  id:'scheidingslab',soorten:true,vak:'scheikunde',titel:'Scheidingsmethoden',jaren:[2,3],
  niveaus:ALLE,niveauNamen:{'vmbo-bk':'vmbo BB','vmbo-kgt':'vmbo KB','vmbo-gt':'vmbo TL'},
  omschrijving:'Kies een scheidingsmethode, lees een proefopstelling en leg uit waar de stoffen terechtkomen.',
  leerdoelen,vragen,
});
})();
