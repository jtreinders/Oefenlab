/* Vragenbank: Ecosystemen (biologie)
   Eigen vragen bij het Ecosysteemlab (biologie/ecosysteemlab.html): voedselketens en voedselwebben,
   reducenten en kringlopen, energieoverdracht, gevolgen van ingrepen, abiotische factoren,
   mest en zuurstof in water, concurrentie. Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const LAB=['../biologie/ecosysteemlab.html?tab=uitleg','Oefen dit in het Ecosysteemlab'];

TOETSLAB.add({
 id:'ecosystemen', vak:'biologie', titel:'Ecosystemen', jaren:[2,3,4], niveaus:['vmbo-gt','havo','vwo'],
 omschrijving:'Voedselketens en voedselwebben, reducenten en kringlopen, energie in de keten, de gevolgen van ingrepen, mest en zuurstof in water.',
 foutsoorten:{
  pijl:{t:'Je leest de pijl verkeerd om',tip:'In een voedselketen wijst de pijl van het voedsel naar wie het eet: gras → konijn.'},
  energie:{t:'Je denkt dat alle energie wordt doorgegeven',tip:'Bij elke stap gaat het grootste deel verloren als warmte (verbranding) of wordt niet gegeten of verteerd.'},
  direct:{t:'Je kijkt alleen naar het directe gevolg',tip:'Een verandering werkt door in het voedselweb: volg ook wie de soort eet en waar de soort van leeft.'},
 },
 leerdoelen:[
  {id:'voedselweb',t:'Je kunt een voedselketen en een voedselweb lezen: producent, planteneter, vleeseter, alleseter en toppredator.',lab:LAB},
  {id:'reducenten',t:'Je kunt uitleggen wat reducenten doen en hoe koolstof en stikstof een kringloop maken.',lab:LAB},
  {id:'energie',t:'Je kunt uitleggen waarom er bij elke stap in een voedselketen energie verloren gaat (vuistregel: ongeveer 10% gaat door).',lab:LAB},
  {id:'doorwerken',t:'Je kunt voorspellen hoe een ingreep (boskap, overbevissing, een plaag) doorwerkt in een voedselweb.',lab:LAB},
  {id:'abiotisch',t:'Je kunt uitleggen hoe abiotische factoren zoals licht, neerslag en zoutgehalte een ecosysteem beïnvloeden.',lab:LAB},
  {id:'zuurstof',t:'Je kunt uitleggen hoe te veel mest in water kan leiden tot veel algen en een tekort aan zuurstof.',lab:LAB},
  {id:'concurrentie',t:'Je kunt uitleggen waarom een specialist kwetsbaarder is dan een soort die veel verschillend voedsel eet.',lab:LAB},
 ],
 vragen:[
 /* ---------- voedselweb ---------- */
 {id:'ec01',rtti:'R',ld:'voedselweb',type:'mc',q:'Welke voedselketen is goed getekend?',opts:['eikenblad → rups → koolmees → sperwer','sperwer → koolmees → rups → eikenblad','rups → eikenblad → koolmees → sperwer','koolmees → rups → eikenblad → sperwer'],a:0,ftag:{1:'pijl'},uitleg:'De pijl wijst van het voedsel naar wie het eet. Een keten begint bij een producent.'},
 {id:'ec02',rtti:'R',ld:'voedselweb',type:'koppel',q:'Koppel het organisme aan zijn rol in het voedselweb.',paren:[['eik','producent'],['ree','planteneter (herbivoor)'],['vos','alleseter'],['schimmel','reducent']],p:3,uitleg:'Planten maken zelf voedsel (producent). Een ree eet planten. Een vos eet dieren en bessen. Schimmels breken dode resten af.'},
 {id:'ec03',rtti:'T1',ld:'voedselweb',type:'mc',q:'Wat is een toppredator?',opts:['Een vleeseter die zelf (bijna) niet wordt opgegeten.','Een plant die bovenaan in het bos groeit.','Een dier dat alleen planten eet.','Een dier dat dode resten opruimt.'],a:0,uitleg:'Een toppredator staat bovenaan in het voedselweb, zoals de sperwer of de zeehond.'},
 {id:'ec04',rtti:'T2',ld:'voedselweb',type:'mc',q:'Waarom is een voedselweb een betere weergave dan één voedselketen?',opts:['De meeste dieren eten meer dan één soort voedsel en worden door meer soorten gegeten.','Een voedselweb heeft geen producenten nodig.','In een voedselweb wijzen de pijlen de andere kant op.','Een voedselweb toont alleen planten.'],a:0,uitleg:'In de natuur zijn ketens met elkaar verbonden. De vos eet bijvoorbeeld muizen, maar ook bosbessen.'},

 /* ---------- reducenten en kringlopen ---------- */
 {id:'ec05',rtti:'R',ld:'reducenten',type:'mc',q:'Wat doen reducenten, zoals schimmels en bacteriën?',opts:['Ze breken dode resten en ontlasting af tot stoffen die planten weer kunnen gebruiken.','Ze maken met zonlicht zelf voedsel.','Ze eten levende planten.','Ze jagen op kleine dieren.'],a:0,uitleg:'Reducenten breken dood materiaal af. Daarbij komen CO₂ en nitraat vrij.'},
 {id:'ec06',rtti:'T1',ld:'reducenten',type:'mc',q:'Wat gebeurt er als er in een bos te weinig reducenten actief zijn?',opts:['Dode resten stapelen zich op en planten krijgen minder nitraat.','Planten groeien juist sneller.','Er komt meer zuurstof in de bodem.','Er verandert niets.'],a:0,uitleg:'Zonder afbraak komen de voedingsstoffen niet vrij. Dan wordt nitraat schaars.'},
 {id:'ec07',rtti:'T2',ld:'reducenten',type:'mc',q:'Hoe komt de koolstof uit een plant weer in de lucht terecht?',opts:['Door ademhaling van dieren en reducenten, als CO₂.','Doordat de plant zonlicht maakt.','Koolstof verdwijnt als een plant wordt opgegeten.','Door de wind.'],a:0,uitleg:'Bij ademhaling (verbranding) komt koolstof vrij als CO₂. Planten nemen die weer op bij fotosynthese.'},
 {id:'ec08',rtti:'R',ld:'reducenten',type:'jo',q:'Juist of onjuist?',rij:[['Planten nemen CO₂ op bij fotosynthese.',true],['Een regenworm is een afvaleter.',true],['In een kringloop verdwijnen stoffen na één keer gebruik.',false]],p:3,uitleg:'In een kringloop worden stoffen steeds opnieuw gebruikt.'},

 /* ---------- energie ---------- */
 {id:'ec09',rtti:'R',ld:'energie',type:'mc',q:'Waar blijft het grootste deel van de energie bij elke stap in een voedselketen?',opts:['Het komt vrij als warmte bij de verbranding in het lichaam.','Het wordt opgeslagen in de grond.','Het gaat naar de producenten terug.','Het wordt allemaal nieuw lichaamsweefsel.'],a:0,ftag:{3:'energie'},uitleg:'Een dier verbrandt veel van het voedsel. Die energie komt vrij als warmte. Een deel wordt ook niet gegeten of verteerd.'},
 {id:'ec10',rtti:'T1',ld:'energie',type:'getal',q:'In het gras van een weiland zit 10 000 kJ energie. Volgens de 10%-regel: hoeveel daarvan komt ongeveer terecht in de koeien die het gras eten?',a:1000,tol:1,eenheid:'kJ',fouten:[[100,'Dat is twee stappen verder. Eén stap: 10% van 10 000.']],ftag:'energie',uitleg:'10% van 10 000 kJ = 1000 kJ.'},
 {id:'ec11',rtti:'T2',ld:'energie',type:'mc',q:'Waarom zijn er meestal minder toppredatoren dan planteneters?',opts:['Bij elke stap gaat energie verloren, dus bovenaan is er weinig energie over.','Toppredatoren eten geen dieren.','Planteneters leven korter.','Toppredatoren hebben meer zonlicht nodig.'],a:0,ftag:{2:'energie'},uitleg:'Er blijft per stap maar een klein deel over. Daarom kan een voedselketen niet heel lang zijn.'},
 {id:'ec12',rtti:'I',ld:'energie',type:'mc',q:'In de Noordzee is er soms minder algenbiomassa dan biomassa van de dieren die algen eten. Hoe kan dat?',opts:['Algen groeien heel snel aan, dus een kleine hoeveelheid kan veel dieren voeden.','Algen hebben geen zonlicht nodig.','De 10%-regel geldt niet in water.','De dieren eten geen algen.'],a:0,uitleg:'Een biomassapiramide kan in water omgekeerd zijn. De energiepiramide is wel altijd rechtop.'},

 /* ---------- doorwerken ---------- */
 {id:'ec13',rtti:'T1',ld:'doorwerken',type:'mc',q:'In een bos worden veel eiken gekapt. Rupsen eten eikenblad; koolmezen eten rupsen. Wat verwacht je eerst?',opts:['Minder rupsen, daarna minder voedsel voor koolmezen.','Meer rupsen, want er is meer ruimte.','Alleen de eiken veranderen.','Meer koolmezen.'],a:0,ftag:{2:'direct'},uitleg:'Minder blad betekent minder voedsel voor rupsen. Dat werkt door naar de koolmezen.'},
 {id:'ec14',rtti:'T2',ld:'doorwerken',type:'mc',q:'Er wordt een jaar veel haring weggevist. De zeehond eet haring en kabeljauw. Wat is een waarschijnlijk gevolg?',opts:['De zeehond eet meer kabeljauw, want haring wordt schaars.','De zeehond sterft direct uit.','Er komt meer haring.','De algen verdwijnen.'],a:0,ftag:{1:'direct'},uitleg:'Een dier met meer soorten voedsel schakelt over op wat er nog veel is.'},
 {id:'ec15',rtti:'T2',ld:'doorwerken',type:'mc',q:'Er is een rupsenplaag in het bos. Wat gebeurt er waarschijnlijk met de koolmezen?',opts:['Ze krijgen meer voedsel en nemen toe.','Ze nemen af, want rupsen eten koolmezen.','Er verandert niets.','Ze gaan blad eten.'],a:0,ftag:{1:'pijl'},uitleg:'Meer rupsen is meer voedsel voor koolmezen.'},
 {id:'ec16',rtti:'I',ld:'doorwerken',type:'mc',q:'Na een rupsenplaag zijn er veel meer koolmezen. Wat gebeurt er daarna waarschijnlijk met de rupsen?',opts:['Die nemen af, want er zijn meer koolmezen die ze eten.','Die nemen nog verder toe.','Die worden planteneters.','Daar heeft het geen invloed op.'],a:0,ftag:{1:'direct'},uitleg:'Meer eters betekent dat de prooi weer afneemt. Zo kunnen aantallen op en neer gaan.'},

 /* ---------- abiotisch ---------- */
 {id:'ec17',rtti:'R',ld:'abiotisch',type:'mm',q:'Welke zijn abiotische factoren? Kies alle goede antwoorden.',opts:['zonlicht','neerslag','zoutgehalte','het aantal vossen','de hoeveelheid gras'],a:[0,1,2],uitleg:'Abiotisch = niet-levend: licht, water, temperatuur, zout. Vossen en gras zijn biotische factoren.'},
 {id:'ec18',rtti:'T1',ld:'abiotisch',type:'mc',q:'Er valt een jaar heel weinig regen in een bos. Wat gebeurt er eerst?',opts:['Er kunnen minder planten groeien.','Er komen meer slakken.','De vossen groeien harder.','Er komt meer zonlicht.'],a:0,uitleg:'Neerslag bepaalt hoeveel planten er kunnen groeien. Minder planten werkt door in het voedselweb.'},
 {id:'ec19',rtti:'T2',ld:'abiotisch',type:'mc',q:'Wat gebeurt er met de groei van algen als er minder zonlicht is?',opts:['Die neemt af, want er is minder fotosynthese.','Die neemt toe.','Algen hebben geen licht nodig.','Alleen de temperatuur telt.'],a:0,uitleg:'Algen en planten hebben licht nodig voor fotosynthese.'},
 {id:'ec20',rtti:'T2',ld:'abiotisch',type:'mc',q:'Rivieren brengen veel zoet water in de Noordzee. Welke dieren hebben daar het meeste last van?',opts:['zeesterren en zee-egels','haringen die wegzwemmen','zeemeeuwen','zeehonden op het strand'],a:0,uitleg:'Zeesterren en zee-egels kunnen slecht tegen water dat minder zout is.'},

 /* ---------- zuurstof ---------- */
 {id:'ec21',rtti:'T1',ld:'zuurstof',type:'mc',q:'Er komt veel kunstmest via de rivier in zee. Wat gebeurt er eerst?',opts:['Er groeien veel meer algen.','Er komt meer zuurstof op de bodem.','Alle vissen gaan direct dood.','Het water wordt zouter.'],a:0,uitleg:'Mest bevat stikstof. Algen groeien daar heel goed van.'},
 {id:'ec22',rtti:'T2',ld:'zuurstof',type:'mc',q:'Waarom kan er een dode zone op de zeebodem ontstaan als er veel algen zijn?',opts:['Bacteriën breken de dode algen af en verbruiken daarbij veel zuurstof.','Algen eten de vissen op.','Algen maken het water warmer.','Algen maken giftig zout.'],a:0,uitleg:'Afbraak door bacteriën kost zuurstof. Op de bodem kan de zuurstof dan bijna op raken.'},
 {id:'ec23',rtti:'T2',ld:'zuurstof',type:'mc',q:'Wat doet een onbemeste oeverstrook langs een sloot?',opts:['Hij remt dat stikstof van het land naar de sloot spoelt.','Hij maakt de stikstof onschadelijk door hem te vernietigen.','Hij voegt extra mest toe.','Hij houdt alle regen tegen.'],a:0,uitleg:'Er spoelt minder naar de sloot. De stikstof blijft wel op het land: hij verdwijnt niet.'},
 {id:'ec24',rtti:'R',ld:'zuurstof',type:'jo',q:'Juist of onjuist?',rij:[['Mosselen kunnen hun schelp sluiten en houden een zuurstoftekort langer vol.',true],['Afbraak van dode algen levert zuurstof op.',false],['Veel kroos op een sloot neemt licht weg voor waterplanten.',true]],p:3,uitleg:'Afbraak kost zuurstof. Kroos en algen nemen licht weg.'},

 /* ---------- concurrentie ---------- */
 {id:'ec25',rtti:'R',ld:'concurrentie',type:'mc',q:'Wat is een specialist?',opts:['Een soort die maar van één of een paar soorten voedsel afhangt.','Een soort die alles eet.','Een soort die bovenaan het voedselweb staat.','Een plant die snel groeit.'],a:0,uitleg:'De rups van het oranjetipje eet maar een paar plantensoorten, vooral pinksterbloem en look-zonder-look. Dat is een specialist.'},
 {id:'ec26',rtti:'T2',ld:'concurrentie',type:'mc',q:'In een weide is de pinksterbloem de enige voedselplant voor de rupsen van het oranjetipje. Door bemesting groeit het gras dichter. Pinksterbloemen krijgen minder licht. Wat gebeurt er met de rupsen van het oranjetipje?',opts:['Die nemen af, want hun enige voedselplant gaat achteruit.','Die nemen toe, want er is meer gras.','Die gaan gras eten.','Die veranderen niet.'],a:0,ftag:{2:'direct'},uitleg:'Een specialist kan niet overschakelen op ander voedsel.'},
 {id:'ec27',rtti:'T2',ld:'concurrentie',type:'mc',q:'Door bemesting groeit het gras in een weide dichter. Bloemen krijgen minder licht en gaan achteruit. Waarom gaat de veldmuis niet achteruit?',opts:['Hij eet vooral gras, en dat neemt juist toe.','Hij eet pinksterbloemen.','Hij is een specialist.','Hij heeft geen voedsel nodig.'],a:0,uitleg:'Meer gras is meer voedsel voor de veldmuis.'},
 {id:'ec28',rtti:'T1',ld:'concurrentie',type:'mc',q:'Twee plantensoorten groeien op dezelfde plek. Wat bedoel je met concurrentie?',opts:['Ze strijden om dezelfde dingen, zoals licht, water en voedingsstoffen.','Ze eten elkaar op.','Ze helpen elkaar altijd.','Ze groeien op verschillende plekken.'],a:0,uitleg:'Concurrentie is strijd om dezelfde hulpbronnen.'},
 ]
});
})();
