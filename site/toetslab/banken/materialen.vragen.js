/* Vragenbank: Materialen (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Materialen: metalen, keramiek, kunststoffen en
   composieten; opbouw en eigenschappen; materiaalkeuze en de mengregel.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/materialen/','Oefen dit bij Materialen'];

TOETSLAB.add({
 foutsoorten:{
  ionen:{t:'Je denkt dat ionen in een vaste stof kunnen bewegen',tip:'In een vast ionrooster zitten de ionen vast; daarom geleidt een vast zout niet.'},
  zwak:{t:'Je denkt dat bros betekent dat de bindingen zwak zijn',tip:'Keramiek heeft juist sterke bindingen; het breekt omdat lagen niet kunnen verschuiven.'},
 },
 id:'materialen', vak:'scheikunde', titel:'Materialen', jaren:[5,6], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Metalen, keramiek, kunststoffen en composieten: opbouw, eigenschappen, materiaalkeuze en de mengregel.',
 leerdoelen:[
  {id:'klasse',t:'Je kunt metalen, keramiek, kunststoffen en composieten herkennen aan hun eigenschappen.',lab:L},
  {id:'opbouw',t:'Je kunt eigenschappen van een materiaal verklaren uit de opbouw.',lab:L},
  {id:'keuze',t:'Je kunt een materiaal kiezen dat bij de eisen past.',lab:L},
  {id:'composiet',t:'Je kunt rekenen aan een composiet met de mengregel.',lab:L},
 ],
 vragen:[
 {id:'ma01',rtti:'R',ld:'klasse',type:'mc',q:'Welk materiaal is een keramisch materiaal?',opts:['aluminiumoxide','aluminium','polyetheen','koolstofvezel-epoxy'],a:0,uitleg:'Aluminiumoxide is een ionrooster: hard, hittebestendig en bros.'},
 {id:'ma02',rtti:'R',ld:'klasse',type:'mc',q:'Wat is een composiet?',opts:['een combinatie van twee materialen, bijvoorbeeld vezels in een bindmiddel','een mengsel van twee metalen','een kunststof met dwarsverbindingen','een keramisch materiaal met een glazuur'],a:0,uitleg:'Een mengsel van metalen heet een legering; een composiet combineert verschillende soorten materiaal.'},
 {id:'ma03',rtti:'T1',ld:'klasse',type:'mc',q:'Een kunststof wordt bij verwarmen niet zacht, maar verkoolt. Wat voor kunststof is het?',opts:['thermoharder','thermoplast','elastomeer','composiet'],a:0,uitleg:'Een thermoharder is één netwerk met veel dwarsverbindingen.'},
 {id:'ma04',rtti:'T1',ld:'opbouw',type:'mc',q:'Waarom is een keramisch ionkristal bros?',opts:['Bij verschuiven komen gelijke ladingen naast elkaar en stoten elkaar af','De ionbinding is zwak','Er zijn vrije elektronen','De ionen kunnen vrij bewegen'],a:0,ftag:{1:'zwak',3:'ionen'},uitleg:'De bindingen zijn sterk, maar lagen kunnen niet verschuiven zonder afstoting: het kristal breekt.'},
 {id:'ma05',rtti:'T1',ld:'opbouw',type:'mc',q:'Waarom is een metaal vervormbaar?',opts:['De metaalbinding werkt in alle richtingen, zodat lagen kunnen verschuiven','Metalen hebben een laag smeltpunt','Er zitten waterstofbruggen tussen de atomen','De atomen zijn met atoombindingen verbonden'],a:0,uitleg:'Na het verschuiven zitten de atoomresten nog steeds in de elektronenzee.'},
 {id:'ma06',rtti:'T2',ld:'opbouw',type:'mc',q:'Rubber krijgt meer dwarsverbindingen (vulkaniseren). Wat gebeurt er met het rubber?',opts:['Het wordt harder en minder rekbaar','Het wordt zachter en rekbaarder','Het gaat stroom geleiden','Het wordt een thermoplast'],a:0,uitleg:'Meer dwarsverbindingen houden de ketens beter op hun plek; met heel veel wordt het een harde thermoharder.'},
 {id:'ma07',rtti:'T1',ld:'keuze',type:'mc',q:'Welk materiaal past het best voor de binnenwand van een oven van 1300 °C?',opts:['porselein','pvc','aluminium','nylon'],a:0,uitleg:'Keramiek blijft vast bij hoge temperatuur; aluminium smelt al bij 660 °C.'},
 {id:'ma08',rtti:'T2',ld:'keuze',type:'mc',q:'Waarom wordt de wiek van een windmolen van glasvezelversterkt polyester gemaakt en niet van staal?',opts:['Het composiet is veel lichter bij een vergelijkbare stijfheid per gram','Staal geleidt stroom','Glasvezel is goedkoper dan staal','Staal is bros'],a:0,uitleg:'Bij een lange, draaiende wiek telt stijfheid per kilogram.'},
 {id:'ma09',rtti:'I',ld:'keuze',type:'mc',q:'Wat is een nadeel van composieten voor het milieu?',opts:['Ze zijn lastig te recyclen, omdat vezel en bindmiddel moeilijk te scheiden zijn','Ze bevatten zware metalen','Ze roesten','Ze zijn te zwaar'],a:0,uitleg:'De thermoharder als bindmiddel is niet om te smelten.'},
 {id:'ma10',rtti:'T1',ld:'composiet',type:'getal',q:'Een composiet bevat 40 volumeprocent glasvezel (ρ = 2,55 g/cm³) in epoxyhars (ρ = 1,20 g/cm³). Bereken de dichtheid in g/cm³ (twee decimalen).',a:1.74,tol:0.01,uitleg:'0,40 × 2,55 + 0,60 × 1,20 = 1,02 + 0,72 = 1,74 g/cm³.'},
 {id:'ma11',rtti:'T2',ld:'composiet',type:'getal',q:'Koolstofvezel heeft E = 230 GPa, epoxyhars E = 3,0 GPa. Bereken E langs de vezels bij 60 volumeprocent vezel, in GPa (één decimaal).',a:139.2,tol:0.1,uitleg:'0,60 × 230 + 0,40 × 3,0 = 138 + 1,2 = 139,2 GPa.'},
 {id:'ma12',rtti:'T2',ld:'composiet',type:'getal',q:'Hoeveel volumeprocent glasvezel (E = 72 GPa) in polyesterhars (E = 3,5 GPa) is nodig voor E = 31 GPa langs de vezels? Geef één decimaal.',a:40.1,tol:0.2,uitleg:'f = (31 − 3,5) / (72 − 3,5) = 0,401, dus 40,1 %.'},
 {id:'bij1',rtti:"T1",ld:"klasse",type:"koppel",q:"Koppel het materiaal aan de materiaalklasse.",paren:[["roestvast staal", "metaal"], ["porselein", "keramiek"], ["polypropeen", "kunststof"], ["beton met stalen staven", "composiet"]],p:2,uitleg:"Een composiet bestaat uit twee of meer materialen die samen sterker zijn."},
 {id:'bij2',rtti:"T1",ld:"klasse",type:"mc",q:"Een materiaal wordt zacht bij verwarmen en hard bij afkoelen, steeds opnieuw. Wat is het?",opts:["een thermoplast", "een thermoharder", "een keramisch materiaal", "een composiet met glasvezel"],a:0,uitleg:"De ketens zitten alleen met zwakke bindingen aan elkaar vast."},
 {id:'bij3',rtti:"T1",ld:"opbouw",type:"mc",q:"Waarom geleidt koper stroom en keramiek niet?",opts:["Koper heeft vrije elektronen, in keramiek zitten de ionen en elektronen vast.", "Koper is zwaarder.", "Keramiek bestaat uit moleculen.", "Koper heeft ionen die door het rooster bewegen."],a:0,uitleg:"De metaalionen zelf blijven op hun plaats."},
 {id:'bij4',rtti:"T2",ld:"opbouw",type:"mc",q:"Hdpe heeft rechte ketens en ldpe vertakte. Waarom is hdpe steviger?",opts:["De rechte ketens liggen dichter op elkaar, dus is de vanderwaalsbinding sterker.", "Hdpe heeft dwarsverbindingen.", "Hdpe bevat ionen.", "Ldpe heeft langere ketens."],a:0,uitleg:"Door de vertakkingen passen de ketens van ldpe slecht op elkaar."},
 {id:'bij5',rtti:"T1",ld:"keuze",type:"mc",q:"Welk materiaal is het meest geschikt voor een lichte, stijve racefiets?",opts:["koolstofvezelversterkte kunststof", "lood", "ldpe", "porselein"],a:0,uitleg:"Het heeft een grote stijfheid bij een kleine dichtheid."},
 {id:'bij6',rtti:"T2",ld:"keuze",type:"mc",q:"Een ontwerper kiest voor een snijplank tussen glas en polypropeen. Wat is een argument tegen glas?",opts:["Glas is hard en maakt messen snel bot.", "Glas lost op in water.", "Glas smelt in de vaatwasser.", "Glas neemt bacteriën op."],a:0,uitleg:"Bij een keuze kijk je naar alle eisen: hygiëne, slijtage, veiligheid en kosten."},
 {id:'bij7',rtti:"T1",ld:"composiet",type:"mc",q:"Wat is de taak van de vezels in een vezelversterkte kunststof?",opts:["Ze nemen de trekkracht op.", "Ze lijmen de hars aan elkaar.", "Ze maken het materiaal doorzichtig.", "Ze zorgen dat het materiaal smelt."],a:0,uitleg:"De hars (matrix) houdt de vezels op hun plaats en verdeelt de kracht."},
 {id:'bij8',rtti:"T2",ld:"composiet",type:"mc",q:"In een composiet liggen alle vezels in één richting. Wat is het gevolg?",opts:["Het materiaal is in die richting veel sterker dan dwars erop.", "Het materiaal is in alle richtingen even sterk.", "Het materiaal is dwars op de vezels het sterkst.", "Het materiaal is zwakker dan de hars."],a:0,uitleg:"Daarom legt men lagen vaak kruislings op elkaar."}
 ]
});
})();
