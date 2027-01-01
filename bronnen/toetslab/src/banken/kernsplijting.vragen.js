/* Vragenbank: Kernsplijting en kernfusie (natuurkunde)
   Eigen vragen bij het lab Kernsplijting en kernfusie (natuurkunde/kernsplijting-kernfusie/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../natuurkunde/kernsplijting-kernfusie/index.html#uitleg','Oefen dit bij Kernsplijting en kernfusie'];
const HV=['havo'];
TOETSLAB.add({
 id:'kernsplijting', vak:'natuurkunde', titel:'Kernsplijting en kernfusie', jaren:[3,4,5,6], niveaus:['vmbo-kgt','vmbo-gt','havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Splijting, kettingreactie, kerncentrale, kernafval, fusie in de zon, bindingsenergie en rendement.',
 leerdoelen:[
  {id:'splijting',t:'Je kunt kernsplijting en kernfusie beschrijven en herkennen.',lab:LAB},
  {id:'keten',t:'Je kunt uitleggen hoe een kettingreactie ontstaat en hoe je die regelt.',lab:LAB},
  {id:'centrale',t:'Je kunt de werking van een kerncentrale beschrijven en rekenen met rendement.',lab:LAB},
  {id:'behoud',t:'Je kunt een splijtingsreactie kloppend maken met behoud van massagetal en lading.',lab:LAB},
  {id:'binding',t:'Je kunt met bindingsenergie uitleggen waarom splijting en fusie energie leveren.',lab:LAB},
 ],
 vragen:[
 {id:'ks01',rtti:'R',ld:'splijting',type:'mc',q:'Welk deeltje start de splijting van uraan-235 in een kerncentrale?',opts:['een neutron','een proton','een elektron','een α-deeltje'],a:0},
 {id:'ks02',rtti:'R',ld:'splijting',type:'mc',q:'Waar komt de energie van de zon vandaan?',opts:['kernfusie van waterstof tot helium','kernsplijting van uraan','verbranding','radioactief verval'],a:0},
 {id:'ks03',rtti:'T1',ld:'splijting',type:'mc',q:'Twee lichte kernen smelten samen tot een zwaardere kern. Hoe heet dat?',opts:['kernfusie','kernsplijting','radioactief verval','ionisatie'],a:0},
 {id:'ks04',rtti:'T1',ld:'keten',type:'mc',q:'Wat gebeurt er als de regelstaven verder in de reactor worden geschoven?',opts:['Er worden meer neutronen weggevangen; de reactie wordt trager','De reactie wordt sneller','Er ontstaan meer neutronen','Er verandert niets'],a:0},
 {id:'ks05',rtti:'T1',ld:'keten',type:'mc',q:'Per splijting doet gemiddeld precies één neutron mee aan een volgende splijting. Hoe heet dat?',opts:['kritisch','onderkritisch','superkritisch'],a:0},
 {id:'ks06',rtti:'T2',ld:'keten',type:'mc',q:'Wat is de taak van de moderator (water) in een reactor?',opts:['neutronen afremmen','neutronen wegvangen','uraan maken','straling tegenhouden'],a:0},
 {id:'ks07',rtti:'T1',ld:'centrale',type:'mc',q:'Welke volgorde van energieomzettingen klopt in een kerncentrale?',opts:['kernenergie → warmte → bewegingsenergie → elektrische energie','warmte → kernenergie → elektrische energie','kernenergie → elektrische energie → warmte','bewegingsenergie → kernenergie → warmte'],a:0},
 {id:'ks08',rtti:'T2',ld:'centrale',type:'getal',q:'Een reactor levert 1500 MW warmte. Het rendement is 33 %. Hoeveel MW elektrisch vermogen levert de centrale?',a:495,tol:1,eenheid:'MW'},
 {id:'ks09',rtti:'T1',ld:'centrale',type:'mc',q:'Waarom moet kernafval lang veilig worden opgeslagen?',opts:['De splijtingsproducten zijn radioactief, sommige met lange halveringstijden','Het is giftig voor planten','Het kan ontploffen','Het is heel zwaar'],a:0},
 {id:'ks10',rtti:'T1',ld:'behoud',niv:HV,type:'getal',q:'²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + x ¹n. Bereken x.',a:3,tol:0},
 {id:'ks11',rtti:'T2',ld:'behoud',niv:HV,type:'getal',q:'Uraan (92 protonen) splijt in barium (56 protonen) en een tweede kern. Hoeveel protonen heeft die tweede kern?',a:36,tol:0,uitleg:'92 − 56 = 36: krypton.'},
 {id:'ks12',rtti:'T1',ld:'binding',niv:HV,type:'mc',q:'Bij welke kernen is de bindingsenergie per kerndeeltje het grootst?',opts:['rond ijzer','bij waterstof','bij uraan'],a:0},
 {id:'ks13',rtti:'I',ld:'binding',niv:HV,type:'mc',q:'Waarom leveren zowel splijting van uraan als fusie van waterstof energie?',opts:['In beide gevallen ontstaan kernen die steviger gebonden zijn','Er komen altijd neutronen vrij','De massa neemt toe','Er ontstaat altijd helium'],a:0},
 {id:'ks14',rtti:'T2',ld:'binding',niv:HV,type:'getal',q:'Bij een fusie van deuterium en tritium is het massaverschil 0,01889 u. Bereken de vrijgekomen energie in MeV (1 u = 931,5 MeV).',a:17.6,tol:0.1,eenheid:'MeV'},
 {id:'bij1',rtti:"R",ld:"splijting",type:"jo",q:"Juist of onjuist?",rij:[["Bij kernsplijting valt een zware kern uiteen in twee lichtere kernen.", true], ["Bij kernsplijting komen ook losse neutronen vrij.", true], ["In de zon vindt vooral kernsplijting plaats.", false], ["In de kerncentrales van nu gebruikt men kernfusie.", false]],p:2,uitleg:"In de zon smelten waterstofkernen samen tot helium: fusie. Kerncentrales werken met splijting."},
 {id:'bij2',rtti:"T1",ld:"splijting",type:"mc",q:"Waarom is kernfusie op aarde zo moeilijk?",opts:["De kernen stoten elkaar af. Er is een heel hoge temperatuur nodig om ze dicht bij elkaar te krijgen.", "Er is op aarde bijna geen waterstof.", "Bij fusie komt geen energie vrij.", "Fusie lukt alleen zonder zwaartekracht."],a:0,uitleg:"Kernen zijn positief geladen. Ze moeten heel snel bewegen om toch samen te smelten."},
 {id:'bij3',rtti:"T1",ld:"keten",type:"volgorde",q:"Zet de stappen van een kettingreactie in de goede volgorde.",items:["Een neutron raakt een uraankern.", "De uraankern splijt.", "Er komen nieuwe neutronen vrij.", "Die neutronen raken andere uraankernen."],p:2,uitleg:"Daarna begint het opnieuw. Zo gaat de reactie door."},
 {id:'bij4',rtti:"T2",ld:"keten",type:"mc",q:"In een reactor veroorzaakt elke splijting gemiddeld 0,9 nieuwe splijtingen. Wat gebeurt er met de reactie?",opts:["De reactie dooft langzaam uit.", "De reactie blijft even sterk.", "De reactie wordt steeds sterker.", "De reactie stopt meteen."],a:0,uitleg:"Er zijn elke ronde minder splijtingen. Bij precies 1 blijft de reactie gelijk, boven 1 groeit hij."},
 {id:'bij5',rtti:"T1",ld:"centrale",type:"volgorde",q:"Zet in de goede volgorde wat er in een kerncentrale gebeurt.",items:["Uraankernen splijten en geven warmte.", "Water wordt stoom.", "Stoom laat de turbine draaien.", "De generator maakt elektriciteit."],p:2,uitleg:"Alleen de warmtebron is anders dan in een gascentrale."},
 {id:'bij6',rtti:"T1",ld:"centrale",type:"getal",q:"Een kerncentrale krijgt 1400 MW warmte uit de reactor en levert 490 MW elektrisch vermogen. Bereken het rendement in procent.",a:35,tol:0.35,eenheid:"%",fouten:[[286, "Je deelde andersom. Deel het nuttige vermogen door het opgenomen vermogen."]],uitleg:"490 : 1400 × 100 % = 35 %."},
 {id:'bij7',rtti:"T1",ld:"behoud",type:"getal",q:"Een neutron raakt uraan-235. De kern splijt in strontium-94, xenon-140 en losse neutronen. Hoeveel losse neutronen komen vrij?",a:2,tol:2e-06,eenheid:"",fouten:[[1, "Je vergat het neutron dat de splijting start."]],niv:["havo"],uitleg:"235 + 1 = 236. 236 − 94 − 140 = 2 neutronen."},
 {id:'bij8',rtti:"R",ld:"behoud",type:"mc",q:"Wat blijft gelijk bij een kernreactie? Kijk naar de getallen vóór en na de pijl.",opts:["de som van de massagetallen en de som van de ladingen", "alleen het aantal atoomkernen", "het aantal neutronen", "de totale massa, tot op de laatste decimaal"],a:0,niv:["havo"],uitleg:"Een klein beetje massa wordt energie. De som van de massagetallen blijft wel gelijk."},
 {id:'bij9',rtti:"T2",ld:"behoud",type:"getal",q:"Plutonium heeft 94 protonen. Bij een splijting ontstaat xenon met 54 protonen en een tweede kern. Hoeveel protonen heeft de tweede kern?",a:40,tol:4e-05,eenheid:"",niv:["havo"],uitleg:"Het aantal protonen blijft gelijk: 94 − 54 = 40. Dat is zirkonium."},
 {id:'bij10',rtti:"T1",ld:"binding",type:"mc",q:"Bij een splijting is de massa van alle deeltjes na afloop iets kleiner dan ervoor. Waar is die massa gebleven?",opts:["Die is omgezet in energie, volgens E = m·c².", "Die is als gas ontsnapt.", "Die zit in de regelstaven.", "Die is verdwenen: bij kernreacties geldt geen behoud."],a:0,niv:["havo"],uitleg:"Een heel klein massaverschil geeft veel energie, want c² is heel groot."},
 {id:'bij11',rtti:"T2",ld:"binding",type:"getal",q:"Bij één splijting komt 200 MeV vrij. Hoeveel massa is daarbij omgezet, in u? (1 u = 931,5 MeV)",a:0.214707,tol:0.00214707,eenheid:"u",fouten:[[186300, "Je vermenigvuldigde. Deel de energie door 931,5 MeV."]],niv:["havo"],uitleg:"200 : 931,5 = 0,215 u."}
 ]
});
})();
