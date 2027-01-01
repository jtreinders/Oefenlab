/* Vragenbank: Gereedschap en machines (techniek, onderbouw)
   Eigen vragen bij het lab Gereedschap en machines (techniek/gereedschap/): gereedschap herkennen en kiezen,
   werkvolgorde, machines in het technieklokaal en veilig werken met de gebodsborden.
   Geen tekst uit een methode. Velden: zie banken/LEESMIJ.txt. */
(function(){
const lab=o=>[`../techniek/gereedschap/index.html?onderdeel=${o}&tab=uitleg`,'Oefen dit in Gereedschap en machines'];

TOETSLAB.add({
 id:'gereedschap', vak:'techniek', titel:'Gereedschap en machines', jaren:[1,2], niveaus:['vmbo-bk','vmbo-kgt','havo'],
 omschrijving:'Gereedschap herkennen en kiezen, de werkvolgorde van een klus, machines in het technieklokaal en veilig werken.',
 foutsoorten:{
  materiaal:{t:'Je let niet op het materiaal',tip:'Hout en metaal vragen ander gereedschap: fijnzaag of ijzerzaag, potlood of kraspen, rasp of vijl.'},
  volgorde:{t:'Je slaat een voorbereidende stap over',tip:'Eerst meten en aftekenen, dan vastzetten, dan bewerken. Meet aan het eind opnieuw.'},
  draaiend:{t:'Je vergeet het gevaar van draaiende delen',tip:'Bij draaiende machines: geen handschoenen, haar vast, werkstuk vastzetten.'},
 },
 leerdoelen:[
  {id:'herkennen',t:'Je kunt gereedschap herkennen en zeggen waarvoor je het gebruikt.',lab:lab('herkennen')},
  {id:'kiezen',t:'Je kunt bij een klus en een materiaal het juiste gereedschap kiezen.',lab:lab('kiezen')},
  {id:'volgorde',t:'Je kunt de stappen van een klus in de goede volgorde zetten.',lab:lab('volgorde')},
  {id:'machines',t:'Je kunt de machines in een technieklokaal herkennen en hun belangrijkste gevaar en regel noemen.',lab:lab('machines')},
  {id:'veilig',t:'Je kunt een onveilige situatie in de werkplaats herkennen en de gebodsborden lezen.',lab:lab('veilig')},
 ],
 vragen:[
 /* ---------- herkennen ---------- */
 {id:'gr01',rtti:'R',ld:'herkennen',type:'koppel',q:'Koppel elk gereedschap aan wat je ermee doet.',paren:[['schuifmaat','kleine maten heel precies meten'],['winkelhaak','een haakse lijn aftekenen'],['centerpons','een putje slaan waar je gaat boren'],['combinatietang','draad doorknippen en buigen']],p:2,uitleg:'Denk aan de vorm: een verschuifbare bek, een hoek van 90°, een korte punt, een kniprand.'},
 {id:'gr02',rtti:'R',ld:'herkennen',type:'mc',q:'Een stalen staaf met fijne ribbels en een handvat. Hoe heet dit gereedschap?',opts:['vijl','rasp','kraspen','ijzerzaag'],a:0,uitleg:'Een vijl heeft fijne ribbels. Een rasp heeft grove losse tandjes.'},
 {id:'gr03',rtti:'R',ld:'herkennen',type:'mc',q:'Een zaag met fijne tanden en een stijve rug. Hoe heet hij?',opts:['fijnzaag','ijzerzaag','figuurzaag','lintzaag'],a:0,uitleg:'De stijve rug houdt het blad recht. Zo zaag je hout recht en netjes.'},
 {id:'gr04',rtti:'R',ld:'herkennen',type:'mc',q:'Waarvoor gebruik je een lijmklem?',opts:['Werkstukken vastzetten op de werkbank of tegen elkaar','Lijm uit een tube persen','Een spijker eruit trekken','Hout glad schuren'],a:0,uitleg:'Met de schroef klem je het werkstuk vast. Dan heb je je handen vrij.'},
 {id:'gr05',rtti:'R',ld:'herkennen',type:'mc',q:'Waarvoor dient de klauw van een klauwhamer?',opts:['Een spijker eruit trekken','Een schroef indraaien','Draad knippen','Een putje slaan'],a:0,uitleg:'De klauw werkt als een hefboom: met weinig kracht trek je de spijker eruit.'},
 /* ---------- kiezen ---------- */
 {id:'gr06',rtti:'T1',ld:'kiezen',type:'mc',q:'Je zaagt een stuk aluminium buis door. Welke zaag kies je?',opts:['ijzerzaag','fijnzaag','figuurzaag','handzaag voor hout'],a:0,ftag:'materiaal',uitleg:'Aluminium is een metaal. De ijzerzaag heeft kleine, harde tanden voor metaal.'},
 {id:'gr07',rtti:'T1',ld:'kiezen',type:'mc',q:'Je tekent een lijn af op een stalen strip. Waarmee?',opts:['kraspen','timmermanspotlood','centerpons','schuifmaat'],a:0,ftag:'materiaal',uitleg:'Een kras blijft goed zichtbaar op metaal. Een potloodstreep veeg je weg.'},
 {id:'gr08',rtti:'T1',ld:'kiezen',type:'mc',q:'Je zaagt een vis met bochten uit een dun plaatje triplex. Welke zaag kies je?',opts:['figuurzaag','fijnzaag','ijzerzaag','lintzaag met een breed blad'],a:0,uitleg:'Met het heel dunne blad van de figuurzaag zaag je bochten.'},
 {id:'gr09',rtti:'T1',ld:'kiezen',type:'mc',q:'Je wilt snel een hoek van een houten blok afronden. Wat pak je?',opts:['rasp','vijl','schuurblok','kraspen'],a:0,ftag:'materiaal',uitleg:'De grove tandjes van een rasp halen snel hout weg. Daarna kun je schuren.'},
 {id:'gr10',rtti:'T1',ld:'kiezen',type:'mc',q:'Je meet de dikte van een dun plaatje zo precies mogelijk. Wat gebruik je?',opts:['schuifmaat','duimstok','rolmaat','winkelhaak'],a:0,uitleg:'Met een schuifmaat meet je op tienden van een millimeter.'},
 {id:'gr11',rtti:'T2',ld:'kiezen',type:'mc',q:'Sem zaagt een metalen strip door met een fijnzaag. Wat gaat er mis?',opts:['De tanden zijn voor hout; ze worden bot en de zaag schiet weg','Niets, een fijnzaag zaagt alles','De strip wordt te warm om vast te pakken','De zaag wordt te zwaar'],a:0,ftag:'materiaal',uitleg:'Voor metaal neem je een ijzerzaag met kleine, harde tanden.'},
 /* ---------- volgorde ---------- */
 {id:'gr12',rtti:'T1',ld:'volgorde',type:'mc',q:'Je zaagt een houten lat op lengte. Wat doe je direct ná het meten?',opts:['Een haakse lijn aftekenen met potlood en winkelhaak','Zagen met de fijnzaag','De zaagkant schuren','De lat in de verf zetten'],a:0,ftag:'volgorde',uitleg:'Meten → aftekenen → vastzetten → zagen → schuren.'},
 {id:'gr13',rtti:'T2',ld:'volgorde',type:'mc',q:'Je zaagt een lat van 400 mm. Waarom zaag je net náást de lijn, aan de kant van het afval?',opts:['De zaag haalt een strookje weg; zaag je op de lijn, dan wordt de lat te kort','Dan zaag je sneller','Dan wordt de zaag niet bot','Dan zie je de lijn niet meer'],a:0,uitleg:'De zaagsnede is een paar millimeter breed. Dat gaat van het afval af, niet van je lat.'},
 {id:'gr14',rtti:'T1',ld:'volgorde',type:'mc',q:'Je boort een gat in een stalen strip. Wat doe je vóór het boren?',opts:['Een putje slaan met de centerpons en de strip vastzetten in de machineklem','De strip in je hand nemen, zodat je hem goed voelt','Eerst de scherpe rand wegvijlen','De boor nat maken'],a:0,ftag:'volgorde',uitleg:'In het putje loopt de boor niet weg. In de machineklem kan de strip niet meedraaien.'},
 {id:'gr15',rtti:'T2',ld:'volgorde',type:'mc',q:'Waarom boor je een gaatje voor voordat je een schroef in een dun plankje draait?',opts:['Zo splijt het hout niet','Zo gaat de schroef vanzelf roesten','Zo heb je geen schroevendraaier nodig','Zo wordt het plankje dikker'],a:0,uitleg:'Een schroef drukt het hout uit elkaar. Een voorgeboord gaatje geeft ruimte.'},
 {id:'gr16',rtti:'T1',ld:'volgorde',type:'mc',q:'Je hebt een strip op maat gevijld. Wat is de laatste stap?',opts:['Nameten met de schuifmaat','Opnieuw aftekenen','De strip in de bankschroef zetten','Een nieuwe lijn krassen'],a:0,ftag:'volgorde',uitleg:'Door na te meten weet je zeker dat de maat klopt.'},
 /* ---------- machines ---------- */
 {id:'gr17',rtti:'R',ld:'machines',type:'koppel',q:'Koppel elke machine aan wat je ermee doet.',paren:[['kolomboormachine','rechte gaten boren'],['draaibank','ronde werkstukken maken, zoals assen'],['bankslijpmachine','gereedschap slijpen'],['figuurzaagmachine','bochten zagen in dun hout']],p:2,uitleg:'Kijk wat er beweegt: een boor, een draaiend werkstuk, een slijpsteen of een zaagblad dat op en neer gaat.'},
 {id:'gr18',rtti:'T1',ld:'machines',type:'mc',q:'Wat is het grootste gevaar als je een werkstuk met je hand vasthoudt onder de kolomboormachine?',opts:['Het werkstuk gaat meedraaien en raakt je hand','De boor wordt te koud','Het gat wordt scheef, verder niets','De machine slaat af'],a:0,ftag:'draaiend',uitleg:'Zet het werkstuk altijd vast in de machineklem.'},
 {id:'gr19',rtti:'T1',ld:'machines',type:'mc',q:'Je gaat aan de draaibank werken. Wat doe je niet?',opts:['Werkhandschoenen dragen','Een veiligheidsbril opzetten','Lang haar vastbinden','De sleutel uit de klauwplaat halen'],a:0,ftag:'draaiend',uitleg:'Een draaiend werkstuk kan een handschoen grijpen. Je hand gaat dan mee.'},
 {id:'gr20',rtti:'T2',ld:'machines',type:'mc',q:'Waarom haal je de sleutel uit de klauwplaat voordat je de draaibank aanzet?',opts:['Anders vliegt de sleutel er met grote kracht uit','Anders gaat de klauwplaat los','Anders draait de machine de verkeerde kant op','Anders raakt de sleutel kwijt'],a:0,ftag:'draaiend',uitleg:'Een sleutel die meedraait, wordt weggeslingerd.'},
 {id:'gr21',rtti:'T1',ld:'machines',type:'mc',q:'Je schuurt aan de band- en schijfschuurmachine. Wat zet je als eerste aan?',opts:['De stofafzuiging','De verlichting van het lokaal','Een ventilator die het stof wegblaast','Niets, dat is niet nodig'],a:0,uitleg:'Fijn houtstof is slecht voor je longen. Afzuiging haalt het weg waar het ontstaat.'},
 /* ---------- veilig ---------- */
 {id:'gr22',rtti:'R',ld:'veilig',type:'mc',q:'Wat betekent een blauw rond bord met een plaatje van een veiligheidsbril?',opts:['Hier moet je oogbescherming dragen','Hier mag je geen bril dragen','Hier liggen brillen','Pas op voor fel licht'],a:0,uitleg:'Een blauw rond bord is een gebod: dit moet je doen.'},
 {id:'gr23',rtti:'T1',ld:'veilig',type:'mc',q:'De soldeerbout ligt naast de houder op tafel. Wat doe je?',opts:['De bout terugleggen in de houder','Er een papiertje onder leggen','De bout aan de rand van de tafel leggen','Niets, hij koelt vanzelf af'],a:0,uitleg:'De punt is ongeveer 350 °C. In de houder raakt niemand hem per ongeluk.'},
 {id:'gr24',rtti:'T1',ld:'veilig',type:'mc',q:'Een machine doet iets onverwachts en iemand roept om hulp. Wat doe je meteen?',opts:['Op de rode noodstop drukken','De docent gaan zoeken in een ander lokaal','De stekker uit het stopcontact trekken','Wachten tot de machine vanzelf stopt'],a:0,uitleg:'De noodstop zet de machines in één keer stil. Waarschuw daarna de docent.'},
 {id:'gr25',rtti:'T2',ld:'veilig',type:'mc',q:'Een leerling veegt zaagsel weg bij de lintzaag. Het blad loopt nog. Wat is het beste advies?',opts:['Wacht tot het blad stilstaat en gebruik een kwastje','Veeg sneller','Blaas het zaagsel weg','Gebruik handschoenen'],a:0,uitleg:'Ruim pas op als de machine stilstaat. Een lopend blad zie je slecht.'},
 {id:'bij1',rtti:"T1",ld:"veilig",type:"mc",q:"Je hebt lang haar en gaat boren met de kolomboor. Wat doe je?",opts:["je haar vastmaken voordat je begint", "je haar los laten hangen", "je hoofd dicht bij de boor houden", "handschoenen aantrekken"],a:0,uitleg:"Haar, koordjes en losse mouwen kunnen door de boor worden gegrepen."}
 ],
});
})();
