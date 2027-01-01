/* Vragenbank: Radioactief verval (natuurkunde)
   Eigen vragen bij het lab Radioactief verval (natuurkunde/radioactief-verval/). Vmbo (NaSk1), havo en vwo.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../natuurkunde/radioactief-verval/index.html#uitleg','Oefen dit bij Radioactief verval'];
const HV=['havo'], ALLE=['vmbo-kgt','vmbo-gt','havo'];
TOETSLAB.add({
 id:'radioactief-verval', vak:'natuurkunde', titel:'Radioactief verval', jaren:[3,4,5], niveaus:['vmbo-kgt','vmbo-gt','havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Soorten straling, isotopen, vervalvergelijkingen, halveringstijd, activiteit, afscherming, dosis, toepassingen en veilig werken.',
 leerdoelen:[
  {id:'soorten',t:'Je kunt α-, β- en γ-straling beschrijven en hun doordringend vermogen vergelijken.',lab:LAB},
  {id:'isotopen',t:'Je kunt het aantal protonen en neutronen van een isotoop bepalen.',lab:LAB},
  {id:'vergelijking',t:'Je kunt een vervalvergelijking opstellen met behoud van massagetal en lading.',lab:LAB},
  {id:'halvering',t:'Je kunt rekenen met halveringstijd en activiteit.',lab:LAB},
  {id:'afscherming',t:'Je kunt rekenen met halveringsdikte.',lab:LAB},
  {id:'dosis',t:'Je kunt rekenen met geabsorbeerde en equivalente dosis.',lab:LAB},
  {id:'veilig',t:'Je kunt bestraling en besmetting onderscheiden en beschermingsmaatregelen noemen.',lab:LAB},
  {id:'toepassing',t:'Je kunt toepassingen van radioactieve stoffen uitleggen.',lab:LAB},
 ],
 vragen:[
 {id:'rv01',rtti:'R',ld:'soorten',type:'mc',q:'Welke straling bestaat uit heliumkernen?',opts:['α','β','γ','röntgen'],a:0},
 {id:'rv02',rtti:'R',ld:'soorten',type:'mc',q:'Welke straling wordt al tegengehouden door een vel papier?',opts:['α','β','γ'],a:0},
 {id:'rv03',rtti:'T1',ld:'soorten',type:'mc',q:'Welke straling ioniseert het sterkst?',opts:['α','β','γ'],a:0},
 {id:'rv04',rtti:'T1',ld:'soorten',type:'mc',q:'Een bron zit achter 3 mm aluminium. Je meet daarachter nog straling. Welke?',opts:['γ','α','β'],a:0},
 {id:'rv05',rtti:'T1',ld:'isotopen',type:'getal',q:'Hoeveel neutronen heeft koolstof-14? (Koolstof heeft 6 protonen.)',a:8,tol:0},
 {id:'rv06',rtti:'R',ld:'isotopen',type:'mc',q:'Koolstof-12 en koolstof-14 zijn isotopen. Wat verschilt?',opts:['het aantal neutronen','het aantal protonen','het aantal elektronen','het element'],a:0},
 {id:'rv07',rtti:'T1',ld:'vergelijking',niv:HV,type:'getal',q:'Radium-226 (Z = 88) zendt een α-deeltje uit. Wat is het massagetal van de nieuwe kern?',a:222,tol:0},
 {id:'rv08',rtti:'T1',ld:'vergelijking',niv:HV,type:'getal',q:'Koolstof-14 (Z = 6) vervalt door β⁻. Wat is het atoomnummer van de nieuwe kern?',a:7,tol:0,uitleg:'Een neutron wordt een proton: stikstof-14.'},
 {id:'rv09',rtti:'T2',ld:'vergelijking',niv:HV,type:'mc',q:'Bij een verval blijft het massagetal gelijk en daalt het atoomnummer met 1. Welk verval is dit?',opts:['β⁺ of elektronvangst','α','β⁻','γ'],a:0},
 {id:'rv10',rtti:'T1',ld:'halvering',type:'getal',q:'Jood-131 heeft een halveringstijd van 8 dagen. Je begint met 800 kernen. Hoeveel zijn er na 24 dagen nog over?',a:100,tol:0},
 {id:'rv11',rtti:'T1',ld:'halvering',type:'getal',q:'Na hoeveel jaar is van strontium-90 (t½ = 29 jaar) nog een kwart over?',a:58,tol:0,eenheid:'jaar'},
 {id:'rv12',rtti:'R',ld:'halvering',type:'mc',q:'Wat betekent een activiteit van 200 Bq?',opts:['Er vervallen 200 kernen per seconde','Er zijn 200 kernen','De straling komt 200 m ver','Het monster weegt 200 g'],a:0},
 {id:'rv13',rtti:'T2',ld:'halvering',niv:HV,type:'getal',q:'Een bron heeft een activiteit van 6,4·10⁵ Bq en een halveringstijd van 5,3 jaar. Wat is de activiteit na 21,2 jaar?',a:40000,tol:500,eenheid:'Bq',uitleg:'21,2 / 5,3 = 4 halveringstijden: 6,4·10⁵ / 16 = 4,0·10⁴ Bq.'},
 {id:'rv14',rtti:'T2',ld:'afscherming',niv:HV,type:'getal',q:'De halveringsdikte van lood is 1,0 cm. Hoeveel procent van de γ-straling komt door 3,0 cm lood?',a:12.5,tol:0.1,eenheid:'%'},
 {id:'rv15',rtti:'T1',ld:'dosis',niv:HV,type:'getal',q:'Iemand van 70 kg neemt 0,014 J stralingsenergie op. Bereken de geabsorbeerde dosis in Gy.',a:0.0002,tol:0.000005,eenheid:'Gy',uitleg:'0,014 / 70 = 2,0·10⁻⁴ Gy.'},
 {id:'rv16',rtti:'T1',ld:'dosis',niv:HV,type:'getal',q:'De geabsorbeerde dosis aan α-straling is 0,5 mGy. De weegfactor is 20. Bereken de equivalente dosis in mSv.',a:10,tol:0,eenheid:'mSv'},
 {id:'rv17',rtti:'T1',ld:'veilig',type:'mc',q:'Er zit radioactief stof op je handen. Is dit bestraling of besmetting?',opts:['besmetting','bestraling'],a:0},
 {id:'rv18',rtti:'T1',ld:'veilig',type:'mc',q:'Een laborant pakt een bron met een lange tang. Welke beschermingsmaatregel is dit?',opts:['afstand','tijd','afscherming'],a:0},
 {id:'rv19',rtti:'T2',ld:'veilig',type:'jo',q:'Juist of onjuist?',rij:[['Een appel die met γ-straling is bestraald, wordt zelf radioactief.',false],['In Nederland krijg je gemiddeld ongeveer 2,8 mSv per jaar.',true],['Lood houdt γ-straling helemaal tegen.',false]]},
 {id:'rv20',rtti:'T2',ld:'toepassing',type:'mc',q:'Welke stof is het best geschikt voor een scan in het ziekenhuis?',opts:['een γ-straler met een halveringstijd van een paar uur','een α-straler met een halveringstijd van 1000 jaar','een β-straler met een halveringstijd van 30 jaar'],a:0},
 {id:'rv21',rtti:'T2',ld:'toepassing',type:'getal',q:'In een oud stuk hout zit nog 25 % van de koolstof-14 van levend hout. De halveringstijd is 5700 jaar. Hoe oud is het hout?',a:11400,tol:0,eenheid:'jaar'},
 {id:'rv22',rtti:'R',ld:'toepassing',type:'mc',q:'Welke straling gebruikt een rookmelder met americium-241?',opts:['α','β','γ'],a:0},
 {id:'bij1',rtti:"T1",ld:"soorten",type:"mc",q:"Een bron staat achter een vel papier. Je meet daarna evenveel straling als eerst. Welke soort straling zendt de bron zeker niet uit?",opts:["α-straling", "β-straling", "γ-straling"],a:0,uitleg:"α-straling wordt al tegengehouden door papier. Dan zou je minder meten."},
 {id:'bij2',rtti:"T1",ld:"isotopen",type:"getal",q:"Uraan heeft 92 protonen. Hoeveel neutronen heeft uraan-235?",a:143,tol:0.000143,eenheid:"",fouten:[[235, "Dat is het massagetal: protonen en neutronen samen."]],uitleg:"Neutronen = massagetal − protonen = 235 − 92 = 143."},
 {id:'bij3',rtti:"R",ld:"isotopen",type:"koppel",q:"Koppel het begrip aan de betekenis.",paren:[["atoomnummer", "aantal protonen"], ["massagetal", "aantal protonen en neutronen samen"], ["isotopen", "atomen met evenveel protonen en een ander aantal neutronen"]],p:2,uitleg:"Het massagetal staat achter de naam, zoals in koolstof-14."},
 {id:'bij4',rtti:"T2",ld:"isotopen",type:"mc",q:"Een atoomkern heeft 53 protonen en 78 neutronen. Welke isotoop is dit? (Jodium heeft atoomnummer 53.)",opts:["jodium-131", "jodium-78", "jodium-53", "jodium-25"],a:0,uitleg:"Het massagetal is 53 + 78 = 131."},
 {id:'bij5',rtti:"T1",ld:"vergelijking",type:"getal",q:"Polonium-210 (Z = 84) zendt een α-deeltje uit. Wat is het atoomnummer van de nieuwe kern?",a:82,tol:8.2e-05,eenheid:"",fouten:[[80, "Van het massagetal gaat 4 af, van het atoomnummer 2."]],niv:["havo"],uitleg:"Een α-deeltje heeft 2 protonen: 84 − 2 = 82. Dat is lood."},
 {id:'bij6',rtti:"T2",ld:"vergelijking",type:"mc",q:"Cesium-137 (Z = 55) vervalt door β⁻. Welke kern ontstaat?",opts:["barium-137 (Z = 56)", "xenon-137 (Z = 54)", "jood-133 (Z = 53)", "cesium-136 (Z = 55)"],a:0,niv:["havo"],uitleg:"Bij β⁻ verandert een neutron in een proton. Het massagetal blijft 137 en Z wordt 56."},
 {id:'bij7',rtti:"T1",ld:"halvering",type:"getal",q:"Een bron heeft een activiteit van 1200 Bq. De halveringstijd is 6 uur. Hoe groot is de activiteit na 12 uur?",a:300,tol:3,eenheid:"Bq",fouten:[[600, "Dat is na 6 uur. Na 12 uur is de activiteit twee keer gehalveerd."], [0, "Na twee halveringstijden is niet alles weg. Er is een kwart over."]],uitleg:"12 uur is 2 halveringstijden: 1200 → 600 → 300 Bq."},
 {id:'bij8',rtti:"T2",ld:"halvering",type:"getal",q:"Van een stof is na 30 dagen nog 1/8 deel over. Hoe groot is de halveringstijd?",a:10,tol:0.05,eenheid:"dagen",fouten:[[3.75, "Je deelde door 8. Tel hoe vaak er gehalveerd is: 3 keer."]],uitleg:"1/8 = ½ × ½ × ½, dus 3 halveringstijden. 30 : 3 = 10 dagen."},
 {id:'bij9',rtti:"T1",ld:"afscherming",type:"getal",q:"De halveringsdikte van beton is voor een soort γ-straling 6 cm. Hoeveel procent komt door een muur van 12 cm?",a:25,tol:0.1,eenheid:"%",fouten:[[0, "Na twee halveringsdikten is er nog een kwart over."]],niv:["havo"],uitleg:"12 : 6 = 2 halveringsdikten. 100 % → 50 % → 25 %."},
 {id:'bij10',rtti:"T2",ld:"afscherming",type:"getal",q:"Van een bundel γ-straling mag nog 1/16 deel door een loden wand komen. De halveringsdikte is 1,2 cm. Hoe dik moet de wand zijn?",a:4.8,tol:0.02,eenheid:"cm",fouten:[[19.2, "Je vermenigvuldigde met 16. Tel hoe vaak er gehalveerd wordt: 4 keer."]],niv:["havo"],uitleg:"1/16 = (½)⁴, dus 4 halveringsdikten. 4 × 1,2 = 4,8 cm."},
 {id:'bij11',rtti:"R",ld:"afscherming",type:"mc",q:"Wat is de halveringsdikte van een materiaal?",opts:["De dikte die de helft van de straling doorlaat.", "De helft van de dikte die alle straling tegenhoudt.", "De tijd waarin de helft van de kernen vervalt.", "De dikte waarbij de straling half zo snel gaat."],a:0,niv:["havo"],uitleg:"Na elke halveringsdikte is er nog de helft over van wat erin ging."},
 {id:'bij12',rtti:"T2",ld:"afscherming",type:"mc",q:"Lood heeft voor dezelfde γ-straling een kleinere halveringsdikte dan water. Wat betekent dat?",opts:["Je hebt minder dik lood nodig om evenveel straling tegen te houden.", "Lood laat bij dezelfde dikte meer straling door.", "Lood wordt zelf radioactief.", "De straling gaat in lood langzamer."],a:0,niv:["havo"],uitleg:"Een kleinere halveringsdikte betekent dat het materiaal de straling beter tegenhoudt."},
 {id:'bij13',rtti:"T1",ld:"dosis",type:"getal",q:"Een orgaan van 0,50 kg neemt 0,0020 J stralingsenergie op. Bereken de geabsorbeerde dosis in mGy.",a:4,tol:0.04,eenheid:"mGy",fouten:[[0.004, "Dat is in Gy. Vermenigvuldig met 1000 voor mGy."], [1, "Je vermenigvuldigde E en m. Gebruik D = E : m."]],niv:["havo"],uitleg:"D = E : m = 0,0020 : 0,50 = 0,0040 Gy = 4,0 mGy."},
 {id:'bij14',rtti:"T2",ld:"dosis",type:"mc",q:"Persoon A krijgt 2 mGy α-straling in het lichaam, persoon B 2 mGy γ-straling. Wie heeft de grootste equivalente dosis?",opts:["A, want α-straling heeft een grotere weegfactor.", "B, want γ-straling dringt dieper door.", "Ze zijn even groot, want de geabsorbeerde dosis is gelijk.", "Dat kun je alleen weten als je de massa kent."],a:0,niv:["havo"],uitleg:"Equivalente dosis = weegfactor × geabsorbeerde dosis. Voor α is de factor 20, voor γ is hij 1."},
 {id:'bij15',rtti:"R",ld:"dosis",type:"koppel",q:"Koppel de grootheid aan de eenheid.",paren:[["activiteit", "becquerel (Bq)"], ["geabsorbeerde dosis", "gray (Gy)"], ["equivalente dosis", "sievert (Sv)"]],p:2,niv:["havo"],uitleg:"1 Gy is 1 J per kg. Bij sievert telt ook mee hoe schadelijk de soort straling is."},
 {id:'bij16',rtti:"T1",ld:"veilig",type:"mm",q:"Hoe krijg je minder straling van een bron? Kies alle goede antwoorden.",opts:["verder van de bron gaan staan", "korter bij de bron blijven", "een loden scherm tussen jou en de bron zetten", "een bril met gekleurd glas opzetten", "de bron afkoelen"],a:[0, 1, 2],p:2,uitleg:"Denk aan afstand, tijd en afscherming. Afkoelen verandert niets aan het verval."},
 {id:'bij17',rtti:"T2",ld:"veilig",type:"mc",q:"Aardbeien worden bestraald met γ-straling, zodat ze langer goed blijven. Kun je ze daarna veilig eten?",opts:["Ja, want ze zijn bestraald en niet besmet.", "Nee, want ze zijn nu radioactief.", "Nee, want de straling blijft in de aardbeien zitten.", "Alleen als je ze eerst wast."],a:0,uitleg:"Bij bestraling komt er geen radioactieve stof in de aardbeien. Ze zenden zelf geen straling uit."},
 {id:'bij18',rtti:"T1",ld:"toepassing",type:"mc",q:"In een fabriek meet men de dikte van papier met een bron en een detector. Waarom gebruikt men β-straling?",opts:["Papier houdt een deel van de β-straling tegen. Hoe dikker het papier, hoe minder er doorheen komt.", "β-straling maakt het papier sterker.", "α-straling gaat te makkelijk door papier heen.", "γ-straling wordt helemaal door papier tegengehouden."],a:0,uitleg:"α wordt door papier gestopt en γ gaat er bijna helemaal doorheen. Met β zie je een verschil."},
 {id:'bij19',rtti:"T1",ld:"toepassing",type:"mc",q:"Een arts bestraalt een tumor met γ-straling vanuit verschillende richtingen. Waarom?",opts:["De tumor krijgt dan veel straling en het gezonde weefsel eromheen minder.", "Dan is de patiënt minder radioactief.", "Dan duurt de halveringstijd korter.", "Dan gaat de straling niet door de huid."],a:0,uitleg:"Alle bundels komen samen in de tumor. Elk stuk gezond weefsel krijgt maar één bundel."}
 ]
});
})();
