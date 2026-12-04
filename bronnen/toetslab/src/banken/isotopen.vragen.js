/* Vragenbank: Isotopen en gemiddelde atoommassa (scheikunde, havo/vwo)
   Eigen vragen bij Atomen en ionen (scheikunde/deeltjeslab.html), onderdelen Isotopen en Gemiddelde atoommassa.
   Isotopenmassa's en percentages: NIST. Geen tekst uit een methode.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const DL=o=>[`../scheikunde/deeltjeslab.html?niveau=havo&onderdeel=${o}&tab=uitleg`,'Oefen dit bij Atomen en ionen'];
const N=(A,Z,s)=>`<sup>${A}</sup><sub>${Z}</sub>${s}`;
const CHLOOR='<p><b>Chloor</b></p><table class="tabel"><tr><th>isotoop</th><th>massa (u)</th><th>komt voor (%)</th></tr><tr><td>chloor-35</td><td>34,969</td><td>75,76</td></tr><tr><td>chloor-37</td><td>36,966</td><td>24,24</td></tr></table>';
const KOPER='<p><b>Koper</b></p><p>Koper bestaat uit koper-63 (62,930 u) en koper-65 (64,928 u). De gemiddelde atoommassa van koper is 63,546 u.</p>';
TOETSLAB.add({
 id:'isotopen', vak:'scheikunde', titel:'Isotopen en atoommassa', jaren:[3,4], niveaus:['havo','vwo'],
 omschrijving:'Isotopen, de notatie met massagetal en atoomnummer, isotopenmassa, het massaspectrum en de gemiddelde atoommassa.',
 foutsoorten:{
  getallen:{t:'Je haalt massagetal en atoomnummer door elkaar',tip:'Boven staat het massagetal (protonen + neutronen), onder het atoomnummer (protonen). Neutronen = massagetal − atoomnummer.'},
  gemiddelde:{t:'Je rekent een gewoon gemiddelde in plaats van een gewogen gemiddelde',tip:'Elke isotoop telt mee naar hoe vaak hij voorkomt: massa × percentage : 100, en dat optellen.'},
 },
 leerdoelen:[
  {id:'iso',t:'Je kunt uitleggen wat isotopen zijn en de notatie met massagetal en atoomnummer lezen en schrijven.',lab:DL('iso')},
  {id:'gam',rekenminimum:true,t:'Je kunt de gemiddelde atoommassa berekenen uit isotopenmassa’s en percentages, en andersom.',lab:DL('gam')},
 ],
 vragen:[
  {id:'is1',rtti:'R',ld:'iso',type:'mc',q:'Wat is het verschil tussen twee isotopen van hetzelfde element?',opts:['het aantal neutronen','het aantal protonen','het aantal elektronen','het atoomnummer'],a:0,uitleg:'Isotopen hebben evenveel protonen, maar een ander aantal neutronen.'},
  {id:'is2',rtti:'T1',ld:'iso',type:'mc',ftag:{1:'getallen',2:'getallen'},q:`Hoeveel neutronen heeft ${N(37,17,'Cl')}?`,opts:['20','17','37','54'],a:0,uitleg:'Neutronen = massagetal − atoomnummer = 37 − 17 = 20.'},
  {id:'is3',rtti:'T1',ld:'iso',type:'mc',q:'Welk tweetal atomen zijn isotopen van elkaar?',opts:[`${N(12,6,'C')} en ${N(13,6,'C')}`,`${N(14,6,'C')} en ${N(14,7,'N')}`,`${N(40,18,'Ar')} en ${N(40,20,'Ca')}`,`${N(16,8,'O')} en ${N(32,16,'S')}`],a:0,uitleg:'Isotopen hebben hetzelfde atoomnummer. Een gelijk massagetal is niet genoeg.'},
  {id:'is4',rtti:'T2',ld:'iso',type:'mc',ftag:{1:'getallen'},q:'Welk deeltje heeft 17 protonen, 20 neutronen en 18 elektronen?',opts:[`${N(37,17,'Cl')}<sup>−</sup>`,`${N(37,17,'Cl')}`,`${N(35,17,'Cl')}<sup>−</sup>`,`${N(37,18,'Ar')}`],a:0,uitleg:'17 protonen: chloor. Massagetal 37. Eén elektron meer dan protonen: lading 1−.'},
  {id:'is5',rtti:'R',ld:'iso',type:'jo',p:2,q:'Juist of onjuist?',rij:[['Isotopen van hetzelfde element reageren chemisch op dezelfde manier.',true],['Koolstof-12 en koolstof-14 hebben een verschillend aantal protonen.',false],['Het getal in de naam chloor-37 is het massagetal.',true],['Twee atomen met hetzelfde massagetal zijn altijd isotopen.',false]],uitleg:'Isotopen: zelfde atoomnummer (dus zelfde elektronen en zelfde chemie), ander massagetal.'},
  {id:'is6',rtti:'R',ld:'iso',type:'woord',exact:'formule',q:'Een atoom heeft 26 protonen en 30 neutronen. Wat is het massagetal?',a:['56'],uitleg:'Massagetal = protonen + neutronen = 26 + 30 = 56 (ijzer-56).'},
  {id:'gm1',rtti:'R',ld:'gam',type:'mc',q:'Wat is het verschil tussen het massagetal en de isotopenmassa?',opts:['Het massagetal is een aantal deeltjes zonder eenheid; de isotopenmassa is een massa in u.','Ze zijn altijd precies gelijk.','Het massagetal is in u, de isotopenmassa in gram.','De isotopenmassa telt alleen de protonen.'],a:0,uitleg:'Chloor-35 heeft massagetal 35 en een isotopenmassa van 34,969 u.'},
  {id:'gm2',rtti:'T1',ld:'gam',groep:'chloor',ctx:CHLOOR,type:'getal',ftag:'gemiddelde',q:'Bereken de gemiddelde atoommassa van chloor. Geef twee decimalen.',a:35.45,tol:.01,eenheid:'u',fouten:[[35.97,'Dat is een gewoon gemiddelde. Weeg met de percentages.'],[3545,'Deel de percentages door 100.']],uitleg:'34,969 × 0,7576 + 36,966 × 0,2424 = 26,49 + 8,96 = 35,45 u.'},
  {id:'gm3',rtti:'T1',ld:'gam',groep:'chloor',ctx:CHLOOR,type:'mc',ftag:{1:'gemiddelde'},q:'Waarom ligt de atoommassa van chloor dichter bij 35 dan bij 37?',opts:['Er is meer chloor-35 dan chloor-37.','Chloor-35 is zwaarder.','Chloor-37 is radioactief.','De elektronen tellen mee.'],a:0,uitleg:'Een gewogen gemiddelde ligt het dichtst bij de isotoop die het meest voorkomt.'},
  {id:'gm4',rtti:'T2',ld:'gam',groep:'koper',ctx:KOPER,type:'getal',q:'Bereken hoeveel procent koper-63 er is. Geef één decimaal.',a:69.2,tol:.15,eenheid:'%',fouten:[[30.8,'Dat is het percentage koper-65.']],uitleg:'Stel x% koper-63: 62,930 · x/100 + 64,928 · (100 − x)/100 = 63,546. Dan x = (64,928 − 63,546) : (64,928 − 62,930) × 100 = 69,2%.'},
  {id:'gm5',rtti:'T1',ld:'gam',type:'mc',q:'Boor bestaat uit boor-10 en boor-11. De gemiddelde atoommassa is 10,81 u. Welke uitspraak klopt?',opts:['Er is veel meer boor-11 dan boor-10.','Er is evenveel boor-10 als boor-11.','Er is meer boor-10 dan boor-11.','Boor-11 komt niet in de natuur voor.'],a:0,uitleg:'10,81 ligt dicht bij 11: ongeveer 80% boor-11.'},
  {id:'gm6',rtti:'T2',ld:'gam',type:'mc',q:'Broom bestaat voor 50,7% uit broom-79 en voor 49,3% uit broom-81. Hoe ziet het massaspectrum eruit?',opts:['twee bijna even hoge pieken bij 79 en 81','één piek bij 80','een hoge piek bij 79 en een heel kleine bij 81','twee pieken bij 35 en 37'],a:0,uitleg:'Elke isotoop geeft een piek op zijn massa. De hoogte is hoeveel ervan voorkomt.'},
 ]
});
})();
