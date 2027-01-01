/* Vragenbank: Lassen (techniek)
   Eigen vragen bij het Laslab (techniek/laslab/): MIG/MAG, TIG, elektrodelassen (BMBE) en puntlassen,
   onderdelen, het vermogen van de boog, de warmte-inbreng Q = k · U · I : (v · 1000) in kJ/mm
   (k = 0,8 voor MIG/MAG en BMBE, 0,6 voor TIG), puntlassen met Q = I² · R · t, veiligheid en lasfouten.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../techniek/laslab/#uitleg','Oefen dit in het Laslab'];

TOETSLAB.add({
 id:'lassen', vak:'techniek', titel:'Lassen', jaren:[3,4], niveaus:['vmbo-gt','havo'],
 omschrijving:'MIG/MAG, TIG, elektrodelassen en puntlassen: methodes en onderdelen, vermogen, warmte-inbreng, veilig lassen en lasfouten.',
 foutsoorten:{
  methode:{t:'Je haalt de lasmethodes door elkaar',tip:'Let op wat afsmelt: bij MIG/MAG een draad, bij TIG niets (wolfraam), bij elektrodelassen een beklede staaf. Puntlassen heeft geen boog.'},
 },
 leerdoelen:[
  {id:'methode',t:'Je kunt MIG/MAG, TIG, elektrodelassen en puntlassen herkennen aan hun kenmerken.',lab:LAB},
  {id:'onderdelen',t:'Je kunt de onderdelen van een lasopstelling herkennen en zeggen wat ze doen.',lab:LAB},
  {id:'vermogen',t:'Je kunt het vermogen van de lasboog berekenen met P = U · I.',lab:LAB},
  {id:'inbreng',t:'Je kunt de warmte-inbreng berekenen en zeggen wat de lassnelheid doet.',lab:LAB},
  {id:'punt',t:'Je kunt bij puntlassen rekenen met Q = I² · R · t.',lab:LAB},
  {id:'veilig',t:'Je kunt de gevaren van lassen noemen en zeggen hoe je je beschermt.',lab:LAB},
  {id:'fouten',t:'Je kunt een lasfout herkennen en zeggen wat je moet veranderen.',lab:LAB},
 ],
 vragen:[
 /* ---------- methode ---------- */
 {id:'ls01',rtti:'R',ld:'methode',type:'koppel',q:'Koppel elke lasmethode aan het kenmerk.',paren:[['MIG/MAG','een draad komt automatisch uit de toorts en smelt af'],['TIG','een wolfraamelektrode die niet afsmelt, met een losse lasstaaf'],['elektrodelassen (BMBE)','een beklede elektrode; na het lassen tik je de slak eraf'],['puntlassen','twee koperen elektroden knijpen twee platen samen']],p:2,ftag:'methode',uitleg:'Kijk wat er afsmelt en of er een boog is.'},
 {id:'ls02',rtti:'T1',ld:'methode',type:'mc',q:'Een lasser werkt buiten in de wind, zonder gasfles. Welke methode gebruikt hij waarschijnlijk?',opts:['elektrodelassen (BMBE)','TIG','MIG/MAG','puntlassen'],a:0,ftag:'methode',uitleg:'Bij elektrodelassen maakt de bekleding zelf gas en slak. Wind blaast een beschermgas weg.'},
 {id:'ls03',rtti:'T1',ld:'methode',type:'mc',q:'In een autofabriek zetten robots dunne platen aan elkaar, zonder toevoegmateriaal. Welke methode is dat?',opts:['puntlassen','TIG','elektrodelassen','MIG/MAG'],a:0,ftag:'methode',uitleg:'Puntlassen is snel, heeft geen boog en geen toevoegmateriaal nodig.'},
 {id:'ls04',rtti:'R',ld:'methode',type:'mc',q:'Wat is het verschil tussen MIG en MAG?',opts:['Bij MIG is het beschermgas inert (zoals argon), bij MAG actief (zoals CO₂ of menggas).','MIG is met een draad, MAG met een elektrode.','MIG is voor aluminium, MAG is puntlassen.','Er is geen verschil.'],a:0,uitleg:'Metal Inert Gas en Metal Active Gas: het verschil zit in het gas.'},

 /* ---------- onderdelen ---------- */
 {id:'ls05',rtti:'R',ld:'onderdelen',type:'mc',q:'Wat doet de massaklem?',opts:['Hij sluit de stroomkring via het werkstuk.','Hij houdt het werkstuk koel.','Hij voert het beschermgas aan.','Hij duwt de draad door de toorts.'],a:0,uitleg:'Zonder massaklem loopt er geen stroom door het werkstuk en is er geen boog.'},
 {id:'ls06',rtti:'R',ld:'onderdelen',type:'mc',q:'Waarom gebruik je een beschermgas?',opts:['Het houdt zuurstof en stikstof uit de lucht weg van het smeltbad.','Het koelt de toorts.','Het maakt de boog feller.','Het voert de draad aan.'],a:0,uitleg:'Lucht in het smeltbad geeft gaatjes (porositeit) en een zwakke las.'},
 {id:'ls07',rtti:'T1',ld:'onderdelen',type:'mc',q:'Waarom zijn de elektroden van een puntlasapparaat van koper?',opts:['Koper geleidt de stroom goed en blijft daardoor koel.','Koper smelt makkelijk en vult de las.','Koper is goedkoper dan staal.','Koper is magnetisch.'],a:0,uitleg:'De warmte moet in de platen ontstaan, niet in de elektroden. Koper heeft een kleine weerstand.'},

 /* ---------- vermogen ---------- */
 {id:'ls08',rtti:'R',ld:'vermogen',type:'getal',q:'De boogspanning is 22 V en de lasstroom 150 A. Bereken het vermogen van de boog in W.',a:3300,tol:1,eenheid:'W',uitleg:'P = U · I = 22 × 150 = 3300 W.'},
 {id:'ls09',rtti:'T1',ld:'vermogen',type:'getal',q:'Een TIG-boog heeft 12 V en 90 A. Bereken het vermogen in kW. Rond af op twee decimalen.',a:1.08,tol:0.01,eenheid:'kW',uitleg:'P = 12 × 90 = 1080 W = 1,08 kW.'},
 {id:'ls10',rtti:'T1',ld:'vermogen',type:'getal',q:'Een boog heeft een vermogen van 4,0 kW bij een spanning van 25 V. Hoe groot is de lasstroom in A?',a:160,tol:0.5,eenheid:'A',uitleg:'I = P : U = 4000 : 25 = 160 A.'},

 /* ---------- inbreng ---------- */
 {id:'ls11',rtti:'T1',ld:'inbreng',type:'getal',q:'MAG-lassen: U = 20 V, I = 150 A, lassnelheid v = 5 mm/s, k = 0,8. Bereken de warmte-inbreng met Q = k · U · I : (v · 1000), in kJ/mm.',a:0.48,tol:0.005,eenheid:'kJ/mm',fouten:[[0.6,'Je vergat het thermisch rendement k = 0,8.'],[480,'Dat is in J/mm. Deel door 1000 voor kJ/mm.']],uitleg:'Q = 0,8 × 20 × 150 : (5 × 1000) = 2400 : 5000 = 0,48 kJ/mm.'},
 {id:'ls12',rtti:'T1',ld:'inbreng',type:'getal',q:'TIG-lassen: U = 12 V, I = 100 A, v = 2 mm/s, k = 0,6. Bereken de warmte-inbreng in kJ/mm.',a:0.36,tol:0.005,eenheid:'kJ/mm',uitleg:'Q = 0,6 × 12 × 100 : (2 × 1000) = 720 : 2000 = 0,36 kJ/mm.'},
 {id:'ls13',rtti:'T2',ld:'inbreng',type:'mc',q:'Je last twee keer zo snel, met dezelfde spanning en stroom. Wat gebeurt er met de warmte-inbreng?',opts:['Die wordt half zo groot.','Die wordt twee keer zo groot.','Die blijft gelijk.','Die wordt vier keer zo groot.'],a:0,uitleg:'v staat onder de deelstreep. Twee keer zo snel: de helft van de warmte per millimeter.'},
 {id:'ls14',rtti:'T2',ld:'inbreng',type:'mc',q:'Je last een dunne plaat en die brandt door. Wat kun je beter doen?',opts:['Sneller lassen of de stroom lager zetten, zodat de warmte-inbreng daalt.','Langzamer lassen.','De stroom hoger zetten.','Meer beschermgas geven.'],a:0,uitleg:'Doorbranden betekent te veel warmte per mm. Verlaag U · I of verhoog v.'},

 /* ---------- punt ---------- */
 {id:'ls15',rtti:'T1',ld:'punt',type:'getal',q:'Puntlassen: I = 8000 A, de weerstand van de platen is 0,0001 Ω en de lastijd 0,2 s. Bereken de warmte met Q = I² · R · t, in J.',a:1280,tol:1,eenheid:'J',fouten:[[0.16,'Je vergat het kwadraat van I.']],uitleg:'Q = 8000² × 0,0001 × 0,2 = 64 000 000 × 0,00002 = 1280 J.'},
 {id:'ls16',rtti:'T2',ld:'punt',type:'mc',q:'Je maakt de stroom bij puntlassen twee keer zo groot. Hoeveel keer zo veel warmte ontstaat er?',opts:['vier keer zo veel','twee keer zo veel','evenveel','de helft'],a:0,uitleg:'Q = I² · R · t: twee keer de stroom geeft 2² = 4 keer de warmte.'},
 {id:'ls17',rtti:'T1',ld:'punt',type:'mc',q:'Na het puntlassen laten de platen los als je eraan trekt. Wat was waarschijnlijk de oorzaak?',opts:['te weinig stroom of een te korte tijd: er ontstond bijna geen lasklont','te veel stroom','de elektroden waren van koper','de platen waren te dun'],a:0,uitleg:'Te weinig warmte geeft geen stevige lasklont.'},

 /* ---------- veilig ---------- */
 {id:'ls18',rtti:'R',ld:'veilig',type:'mm',q:'Welke gevaren horen bij booglassen? Kies alle goede antwoorden.',opts:['uv-straling van de boog','giftige lasdampen','brand door spatten','radioactieve straling','geluid boven de 140 dB'],a:[0,1,2],uitleg:'Booglassen geeft uv-straling (lasoog en verbrande huid), dampen en hete spatten. Radioactiviteit hoort er niet bij.'},
 {id:'ls19',rtti:'T1',ld:'veilig',type:'mc',q:'Waarom draag je bij booglassen een lashelm met een donker filter?',opts:['Het felle licht en de uv-straling beschadigen je ogen (lasoog).','Om de lasdampen tegen te houden.','Om je te beschermen tegen een stroomschok.','Zodat je de rups beter ziet.'],a:0,uitleg:'Uv-straling geeft een pijnlijke ontsteking van het hoornvlies. Het filter houdt die tegen.'},
 {id:'ls20',rtti:'T1',ld:'veilig',type:'mc',q:'Wat doe je met lasdampen in een werkplaats?',opts:['Afzuigen bij de bron, dicht bij de las.','Een raam openzetten is altijd genoeg.','Niets: lasdampen zijn onschadelijk.','Een stofmasker voor fijnstof is nooit nodig.'],a:0,uitleg:'Lasrook bevat schadelijke metaaldeeltjes en gassen. Bronafzuiging haalt ze weg voordat je ze inademt.'},

 /* ---------- fouten ---------- */
 {id:'ls21',rtti:'T1',ld:'fouten',type:'mc',q:'De rups ligt bol bovenop en het metaal is niet goed samengesmolten. Wat was er mis?',opts:['te weinig warmte: te lage stroom of te snel gelast','te veel warmte','te veel beschermgas','de massaklem zat te dicht bij de las'],a:0,uitleg:'Bij te weinig warmte dringt het smeltbad niet in de platen: bindingsfouten en geen doorlassing.'},
 {id:'ls22',rtti:'T1',ld:'fouten',type:'mc',q:'Langs de rups zit een groef (inkarteling) en de plaat is vervormd. Wat verander je?',opts:['minder warmte: de stroom lager of sneller lassen','meer warmte: de stroom hoger','langzamer lassen','een dikkere draad nemen'],a:0,uitleg:'Inkarteling en vervorming komen door te veel warmte.'},
 {id:'ls23',rtti:'T2',ld:'fouten',type:'mc',q:'In de las zitten kleine gaatjes (porositeit). Wat is een waarschijnlijke oorzaak bij MAG-lassen?',opts:['Te weinig beschermgas, bijvoorbeeld door tocht of een lege fles.','Te weinig stroom.','De massaklem zit verkeerd.','De draad is te dun.'],a:0,uitleg:'Lucht in het smeltbad geeft gasbelletjes. Controleer de gasstroom en zorg dat de wind het gas niet wegblaast.'},
 {id:'bij1',rtti:"T2",ld:"methode",type:"mc",q:"Een kunstenaar last dun roestvast staal en wil een heel nette las. Welke methode past het best?",opts:["TIG", "elektrodelassen met een dikke elektrode", "puntlassen", "onder water lassen"],a:0,uitleg:"Bij TIG voeg je rustig zelf het materiaal toe en zijn er bijna geen spatten."},
 {id:'bij2',rtti:"T1",ld:"onderdelen",type:"mc",q:"Waardoor komt de lasdraad bij MAG steeds naar het lasbad?",opts:["door een draadaanvoer met motor en rollen", "doordat de lasser hem met de hand duwt", "door de zwaartekracht", "door het beschermgas"],a:0,uitleg:"Een hogere draadsnelheid geeft ook een hogere stroom."},
 {id:'bij3',rtti:"T2",ld:"onderdelen",type:"mc",q:"Een beklede elektrode heeft een laag om de metalen staaf. Wat doet die laag bij het lassen?",opts:["Hij maakt gas en slak die het lasbad beschermen.", "Hij koelt de handen van de lasser.", "Hij houdt de stroom tegen.", "Hij kleurt de las."],a:0,uitleg:"Na het lassen tik je de slak weg."},
 {id:'bij4',rtti:"T1",ld:"vermogen",type:"getal",q:"Een boog heeft 24 V en 200 A. Hoeveel kW is dat?",reken:true,a:4.8,tol:0.048,eenheid:"kW",uitleg:"P = U · I = 24 × 200 = 4800 W = 4,8 kW."},
 {id:'bij5',rtti:"T2",ld:"vermogen",type:"getal",q:"Een lasapparaat levert 3,6 kW aan de boog met een rendement van 80%. Hoeveel kW neemt het uit het net op?",reken:true,a:4.5,tol:0.045,eenheid:"kW",uitleg:"3,6 / 0,80 = 4,5 kW."},
 {id:'bij6',rtti:"T2",ld:"inbreng",type:"mc",q:"Een dunne plaat trekt krom bij het lassen. Hoe krijg je minder warmte in de plaat?",opts:["met een lagere stroom of een hogere lassnelheid", "met een hogere stroom", "met een lagere lassnelheid", "met een hogere spanning"],a:0,uitleg:"Q = k · U · I / v. Korte lasjes op verschillende plekken helpen ook."},
 {id:'bij7',rtti:"T1",ld:"punt",type:"mc",q:"Waar ontstaat bij puntlassen de meeste warmte?",opts:["op het contactvlak tussen de twee platen", "in de koperen elektroden", "in de kabels", "in de lucht"],a:0,uitleg:"Daar is de weerstand het grootst."},
 {id:'bij8',rtti:"T2",ld:"punt",type:"getal",q:"Bij puntlassen is I = 10 000 A, R = 0,0001 Ω en t = 0,1 s. Bereken de warmte in J met Q = I² · R · t.",reken:true,a:1000,tol:10,eenheid:"J",uitleg:"10 000² × 0,0001 × 0,1 = 1000 J."},
 {id:'bij9',rtti:"T1",ld:"veilig",type:"mc",q:"Waarom moet een lasser ook zijn armen en hals bedekken?",opts:["De uv-straling van de boog verbrandt de huid.", "De boog maakt de huid koud.", "Het gas maakt de huid nat.", "Anders werkt de stroom niet."],a:0,uitleg:"Het lijkt op zonnebrand. Kleding beschermt ook tegen spatten."},
 {id:'bij10',rtti:"T2",ld:"veilig",type:"mc",q:"Je wilt lassen naast een bak met verfresten en lappen. Wat doe je?",opts:["brandbare spullen weghalen en een blusser klaarzetten", "snel lassen", "de bak afdekken met papier", "het raam dichtdoen"],a:0,uitleg:"Vonken kunnen meters ver komen. Controleer na het lassen nog een tijd op brand."},
 {id:'bij11',rtti:"T1",ld:"fouten",type:"mc",q:"In een dunne plaat is bij het lassen een gat ontstaan. Wat was er mis?",opts:["Er was te veel warmte.", "Er was te weinig warmte.", "Er was te veel gas.", "De plaat was te schoon."],a:0,uitleg:"Kies een lagere stroom of beweeg sneller."},
 {id:'bij12',rtti:"T2",ld:"fouten",type:"mc",q:"De plaat was roestig en vet. Na het lassen zitten er gaatjes in de las. Wat is de beste aanpak?",opts:["de plaat vooraf schoonmaken", "de las dikker schilderen", "de stroom verdubbelen", "het gas uitzetten"],a:0,uitleg:"Vet en roest geven gas in het lasbad."}
 ]
});
})();
