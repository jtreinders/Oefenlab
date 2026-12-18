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
 ]
});
})();
