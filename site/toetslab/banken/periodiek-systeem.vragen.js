/* Vragenbank: Periodiek systeem – ontstaan, kern en grenzen (scheikunde)
   Eigen vragen bij het lab Periodiek systeem (scheikunde/periodiek-systeem/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../scheikunde/periodiek-systeem/index.html#uitleg','Oefen dit bij Periodiek systeem'];

TOETSLAB.add({
 id:'periodiek-systeem', vak:'scheikunde', titel:'Periodiek systeem: ontstaan en grenzen', jaren:[4,5,6], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Mendelejev, atoomnummer, bouw van het systeem, isotopen, trends, de atoomkern, nieuwe elementen en het eiland van stabiliteit.',
 leerdoelen:[
  {id:'mendelejev',t:'Je kunt uitleggen hoe Mendelejev de elementen ordende en hoe hij onbekende elementen voorspelde.',lab:LAB},
  {id:'atoomnummer',t:'Je kunt uitleggen wat het atoomnummer is en het aantal protonen en neutronen van een kern bepalen.',lab:LAB},
  {id:'bouw',t:'Je kunt perioden, groepen en blokken herkennen en uitleggen waarom elementen in een groep op elkaar lijken.',lab:LAB},
  {id:'isotopen',t:'Je kunt de gemiddelde atoommassa uitrekenen uit isotopen en hun voorkomen.',lab:LAB},
  {id:'trends',t:'Je kunt trends in atoomstraal, ionisatie-energie en elektronegativiteit beschrijven en verklaren.',lab:LAB},
  {id:'kern',t:'Je kunt met de sterke kracht en de elektrische afstoting uitleggen waarom zware kernen instabiel zijn.',lab:LAB},
  {id:'maken',t:'Je kunt uitleggen hoe superzware elementen worden gemaakt en aangetoond.',lab:LAB},
  {id:'grenzen',t:'Je kunt het eiland van stabiliteit en de grenzen van het periodiek systeem beschrijven.',lab:LAB},
 ],
 vragen:[
 {id:'ps01',rtti:'R',ld:'mendelejev',type:'mc',q:'Op welke eigenschap zette Mendelejev de elementen in 1869 op volgorde?',opts:['atoommassa','atoomnummer','ontdekkingsjaar','smeltpunt'],a:0,uitleg:'Het atoomnummer kwam pas in 1913, met Moseley.'},
 {id:'ps02',rtti:'T1',ld:'mendelejev',type:'mc',q:'Waarom liet Mendelejev lege vakjes in zijn tabel?',opts:['Hij verwachtte daar nog onbekende elementen','Hij had te weinig plaats','Daar hoorden gassen','Om de tabel symmetrisch te maken'],a:0,uitleg:'Zo kon arseen onder fosfor staan, waar het qua eigenschappen hoort.'},
 {id:'ps03',rtti:'T2',ld:'mendelejev',type:'getal',q:'In Mendelejevs tabel stond een leeg vakje tussen calcium (atoommassa 40) en titaan (48). Schat de atoommassa van het ontbrekende element.',a:44,tol:2,eenheid:'u',uitleg:'Ongeveer het midden: 44. Later bleek het scandium (45).'},
 {id:'ps04',rtti:'I',ld:'mendelejev',type:'mc',q:'Lecoq de Boisbaudran mat voor gallium eerst een dichtheid van 4,7 g/cm³; Mendelejev had 5,9 voorspeld. Wat was de beste reactie van Mendelejev?',opts:['Het monster is waarschijnlijk niet zuiver','Mijn voorspelling is fout','Gallium hoort in een ander vakje','Dichtheid is geen stofeigenschap'],a:0,uitleg:'Na zuiveren werd het 5,9 g/cm³.'},
 {id:'ps05',rtti:'R',ld:'atoomnummer',type:'mc',q:'Wat geeft het atoomnummer aan?',opts:['het aantal protonen in de kern','het aantal neutronen','het aantal kerndeeltjes','de massa van het atoom'],a:0},
 {id:'ps06',rtti:'T1',ld:'atoomnummer',type:'getal',q:'Hoeveel neutronen heeft een kern uraan-238? (Uraan heeft atoomnummer 92.)',a:146,tol:0,uitleg:'238 − 92 = 146.'},
 {id:'ps07',rtti:'T1',ld:'atoomnummer',type:'mc',q:'Telluur (127,6 u) is zwaarder dan jood (126,9 u), maar staat er toch vóór. Waarom?',opts:['Telluur heeft minder protonen','Jood is een gas','Telluur is eerder ontdekt','De tabel is daar fout'],a:0,uitleg:'52 tegen 53 protonen.'},
 {id:'ps08',rtti:'R',ld:'atoomnummer',type:'mc',q:'Welk element was het eerste dat door mensen werd gemaakt?',opts:['technetium (43)','uraan (92)','oganesson (118)','lood (82)'],a:0,uitleg:'In 1937 gevonden in molybdeen dat in Berkeley was beschoten.'},
 {id:'ps09',rtti:'R',ld:'bouw',type:'getal',q:'Hoeveel kolommen breed is het d-blok?',a:10,tol:0},
 {id:'ps10',rtti:'T1',ld:'bouw',type:'mc',q:'Waarom reageren natrium en kalium op een vergelijkbare manier?',opts:['Ze hebben dezelfde buitenste elektronen','Ze zijn even zwaar','Ze hebben evenveel neutronen','Ze staan in dezelfde periode'],a:0},
 {id:'ps11',rtti:'R',ld:'bouw',type:'getal',q:'Hoeveel elementen staan in periode 4?',a:18,tol:0},
 {id:'ps12',rtti:'T2',ld:'isotopen',type:'getal',q:'Koper bestaat voor 69 % uit koper-63 en voor 31 % uit koper-65. Bereken de gemiddelde atoommassa (reken met de massagetallen).',a:63.6,tol:0.1,eenheid:'u',uitleg:'0,69 × 63 + 0,31 × 65 = 63,6 u.'},
 {id:'ps13',rtti:'T1',ld:'isotopen',type:'mc',q:'Chloor heeft een atoommassa van 35,5 u. Welke uitspraak klopt?',opts:['Er is meer chloor-35 dan chloor-37','Er is meer chloor-37 dan chloor-35','Er is evenveel van allebei','Een chlooratoom weegt 35,5 u'],a:0},
 {id:'ps14',rtti:'R',ld:'isotopen',type:'mc',q:'Wat hebben isotopen van één element gemeen?',opts:['het aantal protonen','het aantal neutronen','het massagetal','de massa'],a:0},
 {id:'ps15',rtti:'T1',ld:'trends',type:'mc',q:'Hoe verandert de atoomstraal in een periode van links naar rechts?',opts:['Die wordt kleiner','Die wordt groter','Die blijft gelijk'],a:0,uitleg:'Meer protonen trekken de elektronen in dezelfde schil dichterbij.'},
 {id:'ps16',rtti:'T1',ld:'trends',type:'mc',q:'Welk element heeft de hoogste elektronegativiteit?',opts:['fluor','chloor','zuurstof','cesium'],a:0},
 {id:'ps17',rtti:'T2',ld:'trends',type:'mc',q:'Waarom is de ionisatie-energie van kalium lager dan die van natrium?',opts:['Het buitenste elektron zit verder van de kern','Kalium heeft minder protonen','Kalium is een edelgas','Natrium is groter'],a:0},
 {id:'ps18',rtti:'T1',ld:'kern',type:'mc',q:'Welke kracht houdt de kerndeeltjes bij elkaar?',opts:['de sterke kracht','de elektrische kracht','de zwaartekracht','de magnetische kracht'],a:0},
 {id:'ps19',rtti:'T2',ld:'kern',type:'mc',q:'Waarom hebben zware kernen veel meer neutronen dan protonen?',opts:['Neutronen trekken mee via de sterke kracht, maar duwen niet','Neutronen zijn lichter','Neutronen stoten protonen af','Neutronen zijn positief'],a:0},
 {id:'ps20',rtti:'R',ld:'kern',type:'mc',q:'Wat is het zwaarste element met een stabiele kern?',opts:['lood','bismut','uraan','goud'],a:0},
 {id:'ps21',rtti:'T1',ld:'maken',type:'getal',q:'Een bundel calcium (20 protonen) treft een trefplaat van californium (98 protonen). Hoeveel protonen heeft de nieuwe kern?',a:118,tol:0},
 {id:'ps22',rtti:'T2',ld:'maken',type:'mc',q:'Hoe weten onderzoekers dat er een atoom van een nieuw element is gemaakt?',opts:['Ze meten een keten van vervallingen die eindigt bij een bekende kern','Ze zien het atoom onder een microscoop','Ze wegen het element','Ze meten de kleur'],a:0},
 {id:'ps23',rtti:'I',ld:'maken',type:'mc',q:'Waarom is element 119 niet met een calciumbundel te maken?',opts:['Daarvoor is een trefplaat van einsteinium nodig, en daarvan is veel te weinig','Calcium heeft geen protonen','Element 119 kan niet bestaan','De versnellers zijn te klein'],a:0},
 {id:'ps24',rtti:'T1',ld:'grenzen',type:'mc',q:'Wat wordt bedoeld met het eiland van stabiliteit?',opts:['Superzware kernen die veel langer leven dan hun buren','Kernen die nooit vervallen','Een lab op een eiland','De stabiele lichte elementen'],a:0},
 {id:'ps25',rtti:'T2',ld:'grenzen',type:'jo',q:'Juist of onjuist?',rij:[['Het periodiek systeem moet stoppen bij element 137.',false],['Goud is geel door de relativiteitstheorie.',true],['Een kern moet minstens 10⁻¹⁴ s bestaan om als element te tellen.',true]],uitleg:'137 is alleen een grens als je de kern als punt ziet.'},
 ]
});
})();
