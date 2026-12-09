/* Vragenbank: Cellen (biologie, onderbouw leerjaar 1)
   Eigen vragen bij het lab Cellen: inzoomen van organisme tot cel, delen van een cel,
   werken met een microscoop, de kleinste organismen en (extra) celkern en celdeling.
   Geen methodenamen of hoofdstuknummers. Velden: zie banken/LEESMIJ.txt. */
(function(){
function lab(id) { return ['../biologie/cellen/cellenlab.html?tab=uitleg&onderwerp=' + id, 'Bekijk dit bij Cellen']; }
const GT=['vmbo-gt','havo'];
TOETSLAB.add({
 id:'cellen', vak:'biologie', titel:'Cellen', jaren:[1], niveaus:['vmbo-bk','vmbo-kgt','vmbo-gt','havo'],
 omschrijving:'Van organisme tot cel, delen van een cel, werken met een microscoop, bacteriën, schimmels en virussen.',
 foutsoorten:{
  volgorde:{t:'Organisatieniveaus door elkaar',tip:'Van groot naar klein: organisme, orgaanstelsel, orgaan, weefsel, cel. Bekijk het bij Cellen.'},
  plantdier:{t:'Plantencel en dierlijke cel verwisseld',tip:'Alleen een plantencel heeft een celwand, een grote vacuole en (in groene delen) bladgroenkorrels.'},
  virus:{t:'Een virus als cel gezien',tip:'Een virus heeft geen cytoplasma en geen celmembraan: het is geen cel en kan zich alleen in een levende cel vermeerderen.'}
 },
 leerdoelen:[
  {id:'inzoomen',t:'Je kunt de organisatieniveaus organisme, orgaanstelsel, orgaan, weefsel en cel op volgorde zetten en voorbeelden geven.',lab:lab('inzoomen')},
  {id:'cel',t:'Je kunt de delen van een plantencel en een dierlijke cel benoemen, hun functie geven en de verschillen noemen.',lab:lab('cel')},
  {id:'microscoop',t:'Je kunt de delen van een microscoop benoemen, de vergroting berekenen en een preparaat maken.',lab:lab('microscoop')},
  {id:'klein',t:'Je kunt de bouw van bacteriën, schimmels, eencelligen en virussen beschrijven en ze naar grootte ordenen.',lab:lab('klein')},
  {id:'kern',t:'Je kunt uitleggen wat DNA en chromosomen zijn en hoe een cel deelt (extra).',lab:lab('kern')},
 ],
 vragen:[
 /* ---------- inzoomen ---------- */
 {id:'ci1',rtti:'R',ld:'inzoomen',type:'volgorde',q:'Zet in de goede volgorde, van klein naar groot.',items:['cel','weefsel','orgaan','orgaanstelsel','organisme'],ftag:'volgorde',uitleg:'Een cel is het kleinste. Cellen met dezelfde bouw en taak vormen een weefsel, weefsels vormen samen een orgaan, organen werken samen in een orgaanstelsel.'},
 {id:'ci2',rtti:'R',ld:'inzoomen',type:'koppel',q:'Koppel elk voorbeeld aan het goede organisatieniveau.',paren:[['de lever','orgaan'],['een levercel','cel'],['het bloedvatenstelsel','orgaanstelsel'],['spierweefsel','weefsel']],ftag:'volgorde',uitleg:'De lever is een orgaan, gemaakt van weefsels, die weer bestaan uit levercellen. Het bloedvatenstelsel is een groep organen die samenwerken.'},
 {id:'ci3',rtti:'T1',ld:'inzoomen',type:'mc',q:'Een wortel van een plant bestaat uit verschillende weefsels die samen één taak hebben. Wat is een wortel dus?',opts:['een orgaan','een weefsel','een orgaanstelsel','een cel'],a:0,ftag:{1:'volgorde',2:'volgorde'},uitleg:'Een orgaan bestaat uit verschillende weefsels met samen één taak. Een wortel neemt water op en houdt de plant vast.'},
 {id:'ci4',rtti:'T1',ld:'inzoomen',type:'mc',q:'Een gistcel kan zelf eten, groeien en zich delen. Wat voor organisme is gist?',opts:['eencellig','meercellig','geen organisme','een weefsel'],a:0,uitleg:'Gist bestaat uit één cel die alles zelf doet: het is een eencellig organisme (een schimmel).'},
 /* ---------- delen van een cel ---------- */
 {id:'cc1',rtti:'R',ld:'cel',type:'koppel',q:'Koppel elk deel van de cel aan zijn taak.',paren:[['celkern','regelt wat er in de cel gebeurt'],['celmembraan','laat stoffen de cel in en uit'],['bladgroenkorrel','maakt glucose met licht'],['celwand','geeft stevigheid']],extra:['bewaart lucht'],uitleg:'De celkern regelt alles, het celmembraan laat stoffen door, bladgroenkorrels maken glucose met zonlicht en de celwand geeft stevigheid.'},
 {id:'cc2',rtti:'R',ld:'cel',type:'mc',q:'Welke delen heeft een plantencel wel en een dierlijke cel niet?',opts:['celwand en grote vacuole','celkern en cytoplasma','celmembraan en celkern','cytoplasma en celmembraan'],a:0,ftag:{1:'plantdier',2:'plantdier',3:'plantdier'},uitleg:'Alleen plantencellen hebben een celwand en een grote vacuole. Celkern, cytoplasma en celmembraan hebben beide soorten cellen.'},
 {id:'cc3',rtti:'T1',ld:'cel',type:'mc',q:'Je bekijkt cellen uit de rok van een ui. Je ziet een celwand en een vacuole, maar geen bladgroenkorrels. Hoe kan dat?',opts:['Een uienrok groeit onder de grond, zonder licht.','Het zijn dierlijke cellen.','De bladgroenkorrels zijn te klein om te zien.','Uien maken nooit glucose.'],a:0,ftag:{1:'plantdier'},uitleg:'Bladgroenkorrels zitten alleen in delen van de plant die licht krijgen. Een ui groeit grotendeels onder de grond.'},
 {id:'cc4',rtti:'T2',ld:'cel',type:'mc',q:'Een plant krijgt een paar dagen geen water. De bladeren gaan slap hangen. Welk deel van de cellen verklaart dat het best?',opts:['De vacuoles worden kleiner en duwen niet meer tegen de celwand.','De celkernen verdwijnen.','De bladgroenkorrels gaan kapot.','De celwand lost op.'],a:0,uitleg:'Een volle vacuole duwt tegen de celwand en houdt de cel stevig. Zonder water krimpen de vacuoles en wordt het blad slap.'},
 {id:'cc5',rtti:'T1',ld:'cel',type:'mc',niv:GT,q:'Een hartspiercel bevat veel mitochondriën. Waarom?',opts:['De cel gebruikt veel energie.','De cel maakt veel glucose.','De cel heeft veel DNA nodig.','De cel moet veel water opslaan.'],a:0,uitleg:'In mitochondriën maakt de cel energie vrij uit glucose. Een hartspiercel werkt altijd door en heeft veel energie nodig.'},
 /* ---------- microscoop ---------- */
 {id:'cm1',rtti:'R',ld:'microscoop',type:'koppel',q:'Koppel elk onderdeel van de microscoop aan wat je ermee doet.',paren:[['macroschroef','grof scherpstellen'],['microschroef','precies scherpstellen'],['diafragma','hoeveelheid licht regelen'],['revolver','een ander objectief kiezen']],extra:['het preparaat vastzetten'],uitleg:'Met de macroschroef stel je grof scherp, met de microschroef precies. Het diafragma regelt het licht, de revolver wisselt het objectief.'},
 {id:'cm2',rtti:'T1',ld:'microscoop',type:'getal',q:'Het oculair vergroot 5×. Het objectief vergroot 40×. Hoeveel keer vergroot de microscoop in totaal?',a:200,tol:0,uitleg:'Totale vergroting = oculair × objectief = 5 × 40 = 200×.'},
 {id:'cm3',rtti:'T2',ld:'microscoop',type:'getal',q:'De totale vergroting is 150×. Het objectief vergroot 10×. Hoeveel keer vergroot het oculair?',a:15,tol:0,uitleg:'150 : 10 = 15. Het oculair vergroot 15×.'},
 {id:'cm4',rtti:'T1',ld:'microscoop',type:'mc',q:'Je kijkt met het objectief van 40× en ziet niets scherps. Wat doe je het eerst?',opts:['Terug naar het kleinste objectief en opnieuw scherpstellen.','De macroschroef helemaal omlaag draaien.','Het diafragma helemaal dichtdoen.','Een dikker preparaat maken.'],a:0,uitleg:'Met het kleinste objectief zie je het meest en vind je het preparaat makkelijk. Stel daar scherp en draai pas daarna naar een sterker objectief.'},
 {id:'cm5',rtti:'T2',ld:'microscoop',type:'mc',q:'In je preparaat zie je ronde, donkere randen met niets erin. Wat is er waarschijnlijk misgegaan?',opts:['Er zitten luchtbellen onder het dekglaasje.','Je hebt te veel kleurstof gebruikt.','Het objectief is te sterk.','De cellen zijn dood.'],a:0,uitleg:'Luchtbellen zie je als ronde, donkere ringen. Laat het dekglaasje schuin zakken om ze te voorkomen.'},
 /* ---------- kleinste organismen ---------- */
 {id:'ck1',rtti:'R',ld:'klein',type:'volgorde',q:'Zet in de goede volgorde, van klein naar groot.',items:['virus','bacterie','wangslijmvliescel','pantoffeldiertje'],uitleg:'Een virus is ongeveer 0,1 µm, een bacterie ongeveer 2 µm, een wangcel ongeveer 60 µm en een pantoffeldiertje ongeveer 250 µm.'},
 {id:'ck2',rtti:'R',ld:'klein',type:'mc',q:'Wat is het belangrijkste verschil tussen een bacterie en een cel van je huid?',opts:['Een bacterie heeft geen celkern.','Een bacterie heeft geen DNA.','Een bacterie heeft geen celmembraan.','Een bacterie is groter.'],a:0,uitleg:'Een bacterie heeft wel DNA, maar dat ligt los in het cytoplasma: er is geen celkern.'},
 {id:'ck3',rtti:'T1',ld:'klein',type:'mc',q:'Op een oude boterham groeit een blauwgroene pluis. Wat is dat?',opts:['een schimmel met sporen','een kolonie virussen','een bacterie met een zweepdraad','een eencellige plant'],a:0,uitleg:'Schimmels groeien als draden op voedsel en verspreiden zich met sporen. De gekleurde pluis zijn vaak de sporen.'},
 {id:'ck4',rtti:'T2',ld:'klein',type:'mc',q:'Waarom rekenen biologen een virus niet tot de levende cellen?',opts:['Het heeft geen eigen cytoplasma en kan zich alleen in een andere cel vermeerderen.','Het is te klein om te zien.','Het maakt mensen ziek.','Het heeft een celwand.'],a:0,ftag:{1:'virus',2:'virus'},uitleg:'Een virus is alleen DNA of RNA met een eiwitmantel. Het heeft geen cytoplasma en geen celmembraan en vermeerdert zich alleen in een levende cel.'},
 {id:'ck5',rtti:'I',ld:'klein',type:'mc',q:'Je vriend heeft griep en wil antibiotica. Wat zeg je?',opts:['Dat helpt niet: griep komt door een virus en antibiotica werken tegen bacteriën.','Goed idee: antibiotica doden alle ziekteverwekkers.','Alleen als hij ook koorts heeft.','Antibiotica werken alleen tegen schimmels.'],a:0,ftag:{1:'virus'},uitleg:'Griep komt door een virus. Antibiotica werken alleen tegen bacteriën.'},
 /* ---------- celkern en celdeling (extra) ---------- */
 {id:'cd1',rtti:'R',ld:'kern',type:'mc',q:'Waar in een cel van een plant of dier ligt het DNA?',opts:['in de celkern','in de vacuole','in de celwand','in het celmembraan'],a:0,uitleg:'In de celkern ligt het DNA met de instructies voor de cel.'},
 {id:'cd2',rtti:'T1',ld:'kern',type:'getal',niv:GT,q:'Een cel van een mens deelt. Hoeveel chromosomen zitten er daarna in elk van de twee nieuwe cellen?',a:46,tol:0,uitleg:'Bij een gewone celdeling krijgt elke nieuwe cel een volledige kopie: weer 46 chromosomen.'},
 {id:'cd3',rtti:'T1',ld:'kern',type:'mc',niv:GT,q:'Waarom wordt het DNA verdubbeld vóór een celdeling?',opts:['Zodat elke nieuwe cel een volledige kopie krijgt.','Zodat de cel groter wordt.','Zodat de cel sneller kan delen.','Zodat de oude cel blijft leven.'],a:0,uitleg:'Na het verdubbelen gaat één kopie naar elke nieuwe cel. Zo krijgen beide cellen hetzelfde DNA.'},
 {id:'cd4',rtti:'T2',ld:'kern',type:'mc',q:'Een wond in je huid geneest. Wat gebeurt er met de huidcellen?',opts:['Ze delen, zodat er nieuwe huidcellen bijkomen.','Ze worden groter tot de wond dicht is.','Bacteriën vormen nieuwe huidcellen.','Bloedcellen veranderen in huidcellen.'],a:0,uitleg:'Huidcellen naast de wond gaan delen. Zo ontstaan nieuwe cellen die de wond sluiten.'},
 ]
});
})();
