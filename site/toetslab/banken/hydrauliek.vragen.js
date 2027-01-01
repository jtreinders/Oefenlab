/* Vragenbank: Hydrauliek (techniek)
   Eigen vragen bij het Hydrauliek-lab (techniek/hydraulieklab/): onderdelen, het stuurventiel,
   druk en kracht (1 bar = 10 N/cm²), de wet van Pascal bij de krik, debiet en snelheid,
   vermogen en de stangzijde, en storingen. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../techniek/hydraulieklab/#uitleg','Oefen dit in het Hydrauliek-lab'];

TOETSLAB.add({
 id:'hydrauliek', vak:'techniek', titel:'Hydrauliek', jaren:[3,4], niveaus:['vmbo-gt','havo'],
 omschrijving:'De hydraulische krik en het hefplatform: onderdelen, ventielstanden, druk en kracht, Pascal, debiet, snelheid, vermogen en storingen.',
 foutsoorten:{
  bar:{t:'Je rekent bar niet goed om',tip:'1 bar = 10 N/cm². Reken eerst de druk om, vermenigvuldig dan met de oppervlakte in cm².'},
  pascal:{t:'Je denkt dat de druk bij de grote zuiger groter is',tip:'De druk is overal in de olie gelijk. Alleen de kracht verschilt, door de oppervlakte.'},
 },
 leerdoelen:[
  {id:'onderdelen',t:'Je kunt de onderdelen van een hydraulisch systeem herkennen en zeggen wat ze doen.',lab:LAB},
  {id:'ventiel',t:'Je kunt bij een stand van het stuurventiel zeggen wat de cilinder doet.',lab:LAB},
  {id:'druk',t:'Je kunt rekenen met F = p · A en 1 bar = 10 N/cm².',lab:LAB},
  {id:'pascal',t:'Je kunt met de wet van Pascal uitleggen en berekenen hoe een krik werkt.',lab:LAB},
  {id:'debiet',t:'Je kunt met het debiet de snelheid van een cilinder berekenen: v = Q : A.',lab:LAB},
  {id:'vermogen',t:'Je kunt rekenen met P = p · Q en uitleggen waarom een cilinder sneller in- dan uitgaat.',lab:LAB},
  {id:'storingen',t:'Je kunt bij een storing in een hydraulisch systeem de oorzaak zoeken.',lab:LAB},
 ],
 vragen:[
 /* ---------- onderdelen ---------- */
 {id:'hy01',rtti:'R',ld:'onderdelen',type:'koppel',q:'Koppel elk onderdeel aan wat het doet.',paren:[['pomp','maakt een oliestroom (debiet)'],['cilinder','zet druk om in kracht'],['stuurventiel','stuurt de olie naar de ene of de andere kant van de cilinder'],['overdrukventiel','gaat open als de druk te hoog wordt'],['filter','vangt vuil uit de olie op']],p:2,uitleg:'De pomp maakt een stroom, de cilinder levert de kracht, het stuurventiel kiest de richting en het overdrukventiel beveiligt.'},
 {id:'hy02',rtti:'R',ld:'onderdelen',type:'mc',q:'Waarom heeft een hydraulische krik terugslagkleppen?',opts:['Zodat de olie maar één kant op kan en de last niet zakt.','Zodat de olie sneller stroomt.','Om de druk te meten.','Om vuil uit de olie te halen.'],a:0,uitleg:'De ene klep laat olie uit het reservoir naar de kleine cilinder, de andere van de kleine naar de grote cilinder. Terug kan niet.'},
 {id:'hy03',rtti:'T1',ld:'onderdelen',type:'mc',q:'Waar komt de druk in een hydraulisch systeem vandaan?',opts:['De pomp maakt een oliestroom; de druk ontstaat pas door de last.','De pomp maakt altijd dezelfde druk, ook zonder last.','Het overdrukventiel maakt de druk.','De olie in de tank staat onder druk.'],a:0,uitleg:'Een pomp verplaatst olie. Pas als de olie ergens tegen moet duwen, zoals een zware last, loopt de druk op.'},
 {id:'hy04',rtti:'T1',ld:'onderdelen',type:'mc',q:'Waarom gebruik je olie en geen lucht in een hefplatform?',opts:['Olie is bijna niet samendrukbaar, dus het platform veert niet in.','Olie is lichter dan lucht.','Lucht kan geen druk doorgeven.','Olie maakt het systeem goedkoper.'],a:0,uitleg:'Lucht kun je samenpersen. Dan zou de last op en neer veren. Olie geeft de druk direct door.'},

 /* ---------- ventiel ---------- */
 {id:'hy05',rtti:'R',ld:'ventiel',type:'mc',q:'Het stuurventiel staat in de stand P naar A en B naar T. A zit onder de zuiger. Wat doet de cilinder?',opts:['Hij gaat uit: het platform gaat omhoog.','Hij gaat in: het platform zakt.','Hij staat stil.','De pomp draait drukloos rond.'],a:0,uitleg:'Olie van de pomp (P) komt onder de zuiger (A) en duwt hem omhoog. De olie aan de stangkant (B) loopt terug naar de tank (T).'},
 {id:'hy06',rtti:'R',ld:'ventiel',type:'mc',q:'Het stuurventiel staat in de middenstand: P naar T, A en B dicht. Wat gebeurt er?',opts:['De cilinder staat stil en de pomp draait drukloos rond.','De cilinder gaat langzaam uit.','De cilinder zakt.','Het overdrukventiel gaat open.'],a:0,uitleg:'A en B zijn dicht, dus de olie in de cilinder kan nergens heen. De pomp pompt zonder druk terug naar de tank.'},
 {id:'hy07',rtti:'T1',ld:'ventiel',type:'jo',q:'Juist of onjuist? Het gaat over het hefplatform.',rij:[['In de stand P naar B en A naar T zakt het platform.',true],['In de middenstand zakt het platform langzaam weg.',false],['Veren zetten het stuurventiel terug in de middenstand als je loslaat.',true]],p:2,uitleg:'Olie aan de stangkant duwt de zuiger omlaag. In de middenstand zit de olie opgesloten, dus het platform blijft staan.'},

 /* ---------- druk ---------- */
 {id:'hy08',rtti:'R',ld:'druk',type:'getal',q:'De druk is 50 bar. De zuiger heeft een oppervlakte van 20 cm². Bereken de kracht in N. (1 bar = 10 N/cm²)',a:10000,tol:1,eenheid:'N',ftag:'bar',fouten:[[1000,'Je hebt 50 × 20 gedaan. Reken eerst om: 50 bar = 500 N/cm².']],uitleg:'p = 50 × 10 = 500 N/cm². F = p · A = 500 × 20 = 10 000 N.'},
 {id:'hy09',rtti:'T1',ld:'druk',type:'getal',q:'Een cilinder moet 50 kN leveren. De zuiger heeft een oppervlakte van 50 cm². Hoeveel bar druk is daarvoor nodig?',a:100,tol:0.5,eenheid:'bar',ftag:'bar',fouten:[[1000,'1000 N/cm² is goed, maar dat is 100 bar. Deel door 10.']],uitleg:'p = F : A = 50 000 : 50 = 1000 N/cm² = 100 bar.'},
 {id:'hy10',rtti:'T1',ld:'druk',type:'getal',q:'Een zuiger heeft een diameter van 8 cm. Bereken de oppervlakte in cm². Rond af op één decimaal.',a:50.3,tol:0.15,eenheid:'cm²',fouten:[[201.1,'Je gebruikte π · d². De oppervlakte is ¼ · π · d².'],[25.1,'Je gebruikte π · d. Gebruik ¼ · π · d².']],uitleg:'A = ¼ · π · d² = ¼ × 3,14 × 64 ≈ 50,3 cm².'},
 {id:'hy11',rtti:'T2',ld:'druk',type:'getal',q:'In een cilinder met een zuigerdiameter van 10 cm is de druk 120 bar. Bereken de kracht in kN. Rond af op één decimaal.',a:94.2,tol:0.3,eenheid:'kN',uitleg:'A = ¼ × π × 10² ≈ 78,5 cm². p = 1200 N/cm². F = 1200 × 78,5 ≈ 94 200 N ≈ 94,2 kN.'},

 /* ---------- pascal ---------- */
 {id:'hy12',rtti:'R',ld:'pascal',type:'mc',q:'Wat zegt de wet van Pascal?',opts:['De druk in een afgesloten vloeistof is overal even groot.','De kracht in een vloeistof is overal even groot.','Een vloeistof wordt kleiner als je erop drukt.','De druk is het grootst bij de grootste zuiger.'],a:0,ftag:{3:'pascal'},uitleg:'De druk is overal gelijk. Op een grotere oppervlakte geeft dezelfde druk een grotere kracht.'},
 {id:'hy13',rtti:'T1',ld:'pascal',type:'getal',q:'De kleine zuiger van een krik is 2 cm², de grote 100 cm². Je duwt met 200 N op de kleine zuiger. Hoe groot is de kracht op de grote zuiger in N?',a:10000,tol:1,eenheid:'N',uitleg:'F₂ = F₁ × A₂ : A₁ = 200 × 100 : 2 = 10 000 N.'},
 {id:'hy14',rtti:'T1',ld:'pascal',type:'getal',q:'Een krik heeft een kleine zuiger van 2 cm² en een grote zuiger van 100 cm². De kleine zuiger gaat per slag 5 cm omlaag. Hoeveel mm gaat de grote zuiger omhoog?',a:1,tol:0.01,eenheid:'mm',fouten:[[250,'Andersom: de grote zuiger beweegt juist minder.'],[0.1,'0,1 cm is goed, maar dat is 1 mm.']],uitleg:'Het volume olie is gelijk: 2 × 5 = 10 cm³. De grote zuiger gaat 10 : 100 = 0,1 cm = 1 mm omhoog.'},
 {id:'hy15',rtti:'T2',ld:'pascal',type:'mc',q:'Met een krik til je een auto op met een kleine kracht. Wat is de prijs die je daarvoor betaalt?',opts:['Je moet de kleine zuiger een veel langere weg laten afleggen.','De olie wordt heel heet.','De druk bij de grote zuiger is veel groter.','Je verliest de helft van de energie.'],a:0,ftag:{2:'pascal'},uitleg:'Kracht × weg blijft gelijk (zonder verliezen). Een 50 keer grotere kracht kost een 50 keer langere weg.'},

 /* ---------- debiet ---------- */
 {id:'hy16',rtti:'R',ld:'debiet',type:'getal',q:'Een pomp levert 12 L/min. De zuiger heeft een oppervlakte van 20 cm². Hoe snel gaat de cilinder uit, in m/s?',a:0.1,tol:0.003,eenheid:'m/s',uitleg:'Q = 12 000 cm³ per 60 s = 200 cm³/s. v = Q : A = 200 : 20 = 10 cm/s = 0,1 m/s.'},
 {id:'hy17',rtti:'T1',ld:'debiet',type:'getal',q:'Een pomp levert 6 L/min. De zuiger heeft een oppervlakte van 50 cm². Hoe snel gaat de cilinder uit, in cm/s?',a:2,tol:0.02,eenheid:'cm/s',uitleg:'Q = 6000 cm³ : 60 s = 100 cm³/s. v = 100 : 50 = 2 cm/s.'},
 {id:'hy18',rtti:'T1',ld:'debiet',type:'mc',q:'Je wilt dat het hefplatform sneller omhoog gaat. Wat helpt?',opts:['Een pomp met een groter debiet.','Het overdrukventiel hoger afstellen.','Een cilinder met een grotere zuiger.','Een zwaardere last op het platform.'],a:0,uitleg:'v = Q : A. Meer olie per seconde, of een kleinere zuiger, geeft meer snelheid. De druk bepaalt de kracht, niet de snelheid.'},

 /* ---------- vermogen ---------- */
 {id:'hy19',rtti:'T1',ld:'vermogen',type:'getal',q:'De druk is 100 bar en het debiet 12 L/min. Bereken het hydraulisch vermogen in kW. (1 bar = 100 000 Pa)',a:2,tol:0.02,eenheid:'kW',uitleg:'p = 10 000 000 Pa. Q = 0,012 m³ : 60 s = 0,0002 m³/s. P = p · Q = 2000 W = 2 kW.'},
 {id:'hy20',rtti:'T1',ld:'vermogen',type:'mc',q:'De pomp levert steeds hetzelfde debiet. Waarom gaat de cilinder sneller in dan uit?',opts:['Aan de stangzijde is de oppervlakte kleiner, want de stang neemt ruimte in.','Bij het inschuiven helpt de zwaartekracht altijd mee.','De druk is aan de stangzijde hoger.','Het overdrukventiel gaat open.'],a:0,uitleg:'v = Q : A. Dezelfde oliestroom vult een kleinere ringoppervlakte sneller.'},
 {id:'hy21',rtti:'T2',ld:'vermogen',type:'getal',q:'De zuiger is 50 cm², de stang 20 cm². De pomp levert 6 L/min. Hoe snel gaat de cilinder in, in cm/s? Rond af op twee decimalen.',a:3.33,tol:0.02,eenheid:'cm/s',fouten:[[2,'Dat is de snelheid bij het uitgaan. Bij inschuiven werkt de olie op de ring: 50 − 20 = 30 cm².'],[5,'Je deelde door de stang. De olie werkt op de ring: 50 − 20 = 30 cm².']],uitleg:'Ring: 50 − 20 = 30 cm². Q = 100 cm³/s. v = 100 : 30 ≈ 3,33 cm/s.'},

 /* ---------- storingen ---------- */
 {id:'hy22',rtti:'T1',ld:'storingen',type:'mc',q:'Met een zware last komt het platform niet omhoog. De manometer blijft op een vaste, te lage waarde staan. Wat is de meest waarschijnlijke oorzaak?',opts:['Het overdrukventiel is te laag afgesteld.','De pomp draait te snel.','Het filter is te schoon.','De stang is te dik.'],a:0,uitleg:'Het overdrukventiel opent al bij een lage druk. Dan kan de druk niet hoog genoeg worden voor de last.'},
 {id:'hy23',rtti:'T1',ld:'storingen',type:'mc',q:'Het ventiel staat in de middenstand, maar het platform zakt langzaam weg. Wat is de oorzaak?',opts:['Er lekt olie langs de zuiger of door het ventiel.','De pomp levert te weinig debiet.','Het overdrukventiel is te hoog afgesteld.','De manometer is kapot.'],a:0,uitleg:'In de middenstand zit de olie opgesloten. Zakt de last toch, dan lekt er olie weg.'},
 {id:'hy24',rtti:'T2',ld:'storingen',type:'mc',q:'De pomp maakt veel lawaai en de olie in de tank schuimt. Wat controleer je eerst?',opts:['Of er genoeg olie in de tank zit, zodat de pomp geen lucht aanzuigt.','Of de stang krom is.','Of het platform te licht belast is.','Of het stuurventiel in de middenstand staat.'],a:0,uitleg:'Bij te weinig olie zuigt de pomp lucht mee. Dat geeft lawaai en schuim, en het systeem veert.'},
 {id:'bij1',rtti:"T2",ld:"onderdelen",type:"mc",q:"Waarvoor zit er een overdrukklep in een hydraulisch systeem?",opts:["Hij laat olie terug naar de tank als de druk te hoog wordt.", "Hij maakt de olie schoon.", "Hij houdt de druk altijd op nul.", "Hij laat de pomp sneller draaien."],a:0,uitleg:"Zonder klep kan een slang of de pomp kapotgaan als de cilinder aan het eind is."},
 {id:'bij2',rtti:"T1",ld:"ventiel",type:"mc",q:"Je verandert de stand van het stuurventiel van P naar A in P naar B. Wat doet een dubbelwerkende cilinder?",opts:["Hij gaat de andere kant op.", "Hij gaat twee keer zo snel dezelfde kant op.", "Hij blijft altijd stilstaan.", "Hij wordt langer."],a:0,uitleg:"De olie komt nu aan de andere kant van de zuiger. De kant van A loopt terug naar de tank."},
 {id:'bij3',rtti:"T2",ld:"ventiel",type:"mc",q:"Waarom gaat in de middenstand de pomp vrij naar de tank (P naar T)?",opts:["Dan draait de pomp bijna zonder druk en blijft de olie koeler.", "Dan daalt de last.", "Dan loopt de tank leeg.", "Dan is er meer druk in de cilinder nodig."],a:0,uitleg:"Zou P dicht zijn, dan stroomt alle olie op hoge druk door de overdrukklep en wordt die heet."},
 {id:'bij4',rtti:"T1",ld:"druk",type:"getal",q:"Een last van 24 000 N staat op een zuiger van 30 cm². Hoe groot is de druk in N/cm²?",reken:true,a:800,tol:8,eenheid:"N/cm²",uitleg:"p = F / A = 24 000 / 30 = 800 N/cm². Dat is 80 bar."},
 {id:'bij5',rtti:"T2",ld:"pascal",type:"getal",q:"Een krik moet 9000 N tillen. De grote zuiger is 90 cm² en de kleine 3 cm². Hoe hard moet je op de kleine zuiger duwen?",reken:true,a:300,tol:3,eenheid:"N",uitleg:"De druk is 9000 / 90 = 100 N/cm². F = 100 × 3 = 300 N."},
 {id:'bij6',rtti:"T1",ld:"debiet",type:"mc",q:"Je kiest een cilinder met een twee keer zo grote zuigeroppervlakte. De pomp blijft gelijk. Wat verandert er?",opts:["De cilinder gaat half zo snel.", "De cilinder gaat twee keer zo snel.", "De snelheid blijft gelijk.", "De cilinder gaat vier keer zo snel."],a:0,uitleg:"v = Q / A. De kracht bij dezelfde druk wordt wel twee keer zo groot."},
 {id:'bij7',rtti:"T2",ld:"debiet",type:"getal",q:"Een cilinder met een zuiger van 25 cm² moet 40 cm uitgaan. De pomp levert 100 cm³ per seconde. Hoeveel seconden duurt dat?",reken:true,a:10,tol:0.1,eenheid:"s",uitleg:"Het volume is 25 × 40 = 1000 cm³. 1000 / 100 = 10 s."},
 {id:'bij8',rtti:"T1",ld:"vermogen",type:"mc",q:"De druk blijft gelijk en het debiet wordt twee keer zo groot. Wat gebeurt er met het hydraulisch vermogen?",opts:["Het wordt twee keer zo groot.", "Het halveert.", "Het blijft gelijk.", "Het wordt vier keer zo groot."],a:0,uitleg:"P = p · Q."},
 {id:'bij9',rtti:"T2",ld:"vermogen",type:"getal",q:"Een pomp levert 3 kW hydraulisch vermogen. Het rendement van de pomp is 75%. Hoeveel kW moet de motor leveren?",reken:true,a:4,tol:0.04,eenheid:"kW",uitleg:"3 / 0,75 = 4 kW."},
 {id:'bij10',rtti:"T1",ld:"storingen",type:"mc",q:"Er ligt een plas olie onder de machine. Wat doe je eerst?",opts:["de machine stoppen en de druk eraf halen", "met je hand voelen waar de slang lekt", "de druk verhogen", "gewoon doorwerken en bijvullen"],a:0,uitleg:"Een straal olie onder hoge druk kan door je huid gaan."},
 {id:'bij11',rtti:"T2",ld:"storingen",type:"mc",q:"De olie is veel te heet geworden. Wat is een gevolg?",opts:["De olie wordt dun, lekt sneller langs afdichtingen en smeert slechter.", "De olie wordt dik als stroop.", "De cilinder krijgt meer kracht.", "De pomp levert meer druk."],a:0,uitleg:"Controleer de koeler, het oliepeil en of de overdrukklep steeds open staat."}
 ]
});
})();
