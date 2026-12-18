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
 ]
});
})();
