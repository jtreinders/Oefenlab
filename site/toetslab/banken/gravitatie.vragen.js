/* Vragenbank: Gravitatie (natuurkunde, vwo bovenbouw)
   Eigen vragen bij het Gravitatielab: gravitatiekracht, valversnelling, krachtenparen, gravitatie-energie en
   ontsnappingssnelheid, cirkelbeweging, satellieten en ellipsbanen. Constanten staan in de vraag (afgerond, zoals in Binas).
   Grote en kleine getallen: de leerling geeft het getal vóór de macht van tien; de macht staat in de eenheid.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const L=['../natuurkunde/gravitatielab/index.html','Oefen dit bij Gravitatie'];
const C='Gebruik G = 6,67 × 10⁻¹¹ N m² kg⁻²';
const AARDE='M<sub>aarde</sub> = 5,97 × 10²⁴ kg en R<sub>aarde</sub> = 6,37 × 10⁶ m';

TOETSLAB.add({
 foutsoorten:{
  kwadraat:{t:'Je vergeet het kwadraat van r',tip:'De gravitatiekracht hangt af van 1/r². Twee keer zo ver weg geeft een vier keer zo kleine kracht.'},
  straal:{t:'Je gebruikt de hoogte in plaats van de afstand tot het middelpunt',tip:'r is de afstand tot het middelpunt van de planeet: straal plus hoogte.'},
  paar:{t:'Je denkt dat de grootste massa ook de grootste kracht uitoefent',tip:'Actie en reactie zijn altijd even groot. Het verschil zit in de versnelling: a = F/m.'},
  mpz:{t:'Je ziet F_mpz als een extra kracht',tip:'De middelpuntzoekende kracht is geen nieuwe kracht. Een bestaande kracht (zwaartekracht, spankracht, wrijving) levert hem.'},
 },
 id:'gravitatie', vak:'natuurkunde', titel:'Gravitatie', jaren:[5,6], niveaus:['havo'], niveauNamen:{'havo':'vwo'},
 omschrijving:'Gravitatiekracht en valversnelling, actie en reactie, gravitatie-energie en ontsnappingssnelheid, cirkelbeweging, satellieten, Kepler en ellipsbanen.',
 leerdoelen:[
  {id:'fg',rekenminimum:true,t:'Je kunt de gravitatiekracht berekenen met F = G·m·M/r² en redeneren wat er gebeurt als r of m verandert.',lab:L},
  {id:'g',t:'Je kunt de valversnelling aan het oppervlak en op hoogte berekenen met g = G·M/r².',lab:L},
  {id:'paren',t:'Je kunt krachtenparen (actie en reactie) herkennen en onderscheiden van krachten in evenwicht.',lab:L},
  {id:'energie',t:'Je kunt rekenen met gravitatie-energie, energiebehoud en de ontsnappingssnelheid.',lab:L},
  {id:'cirkel',rekenminimum:true,t:'Je kunt bij een eenparige cirkelbeweging de baansnelheid en de middelpuntzoekende kracht berekenen, en aangeven welke kracht die levert.',lab:L},
  {id:'satelliet',t:'Je kunt met F_g = F_mpz rekenen aan satellieten en manen: baansnelheid, omlooptijd, geostationaire baan en de massa van een planeet.',lab:L},
  {id:'ellips',t:'Je kunt snelheid en energie in een ellipsbaan beschrijven en uitleggen hoe een computermodel een baan berekent.',lab:L},
 ],
 vragen:[
 /* ---------- gravitatiekracht ---------- */
 {id:'gr01',rtti:'T1',ld:'fg',type:'getal',q:'Bereken de gravitatiekracht tussen de aarde (5,97 × 10²⁴ kg) en de maan (7,35 × 10²² kg). De afstand tussen de middelpunten is 3,84 × 10⁸ m. '+C+'. Geef het getal vóór × 10²⁰ N.',a:1.98,eenheid:'× 10²⁰ N',ftag:'kwadraat',uitleg:'F = 6,67 × 10⁻¹¹ × 7,35 × 10²² × 5,97 × 10²⁴ / (3,84 × 10⁸)² = 1,98 × 10²⁰ N.'},
 {id:'gr02',rtti:'R',ld:'fg',type:'mc',q:'De afstand tussen twee massa’s wordt twee keer zo groot. Wat gebeurt er met de gravitatiekracht?',opts:['Die wordt vier keer zo klein.','Die wordt twee keer zo klein.','Die blijft gelijk.','Die wordt vier keer zo groot.'],a:0,ftag:{1:'kwadraat'},uitleg:'F ~ 1/r². Twee keer zo ver: 2² = 4 keer zo klein.'},
 {id:'gr03',rtti:'T1',ld:'fg',type:'getal',q:'Twee leerlingen (70 kg en 60 kg) staan 1,0 m van elkaar. Bereken de gravitatiekracht tussen hen. '+C+'. Geef het getal vóór × 10⁻⁷ N.',a:2.80,eenheid:'× 10⁻⁷ N',uitleg:'F = 6,67 × 10⁻¹¹ × 70 × 60 / 1,0² = 2,80 × 10⁻⁷ N. Die kracht is zo klein dat je hem niet merkt.'},
 {id:'gr04',rtti:'I',ld:'fg',type:'mc',q:'Een planeet heeft twee keer de massa van een andere planeet en staat twee keer zo ver van dezelfde ster. Hoe groot is de gravitatiekracht van de ster op de zware planeet, vergeleken met die op de lichte?',opts:['de helft','even groot','twee keer zo groot','een kwart'],a:0,ftag:{1:'kwadraat',2:'kwadraat'},uitleg:'Massa × 2 geeft F × 2. Afstand × 2 geeft F : 4. Samen: 2 : 4 = de helft.'},

 /* ---------- valversnelling ---------- */
 {id:'gr05',rtti:'T1',ld:'g',type:'getal',q:'Mars heeft een massa van 6,42 × 10²³ kg en een straal van 3,39 × 10⁶ m. Bereken de valversnelling aan het oppervlak. '+C+'.',a:3.73,eenheid:'m/s²',ftag:'kwadraat',uitleg:'g = G·M/R² = 6,67 × 10⁻¹¹ × 6,42 × 10²³ / (3,39 × 10⁶)² = 3,73 m/s².'},
 {id:'gr06',rtti:'T2',ld:'g',type:'getal',q:'Bereken de valversnelling op 400 km boven het aardoppervlak (de hoogte van het ISS). '+C+', '+AARDE+'.',a:8.69,eenheid:'m/s²',fouten:[[2490,'Je gebruikte alleen de hoogte als r. r = R + h.']],ftag:'straal',uitleg:'r = 6,37 × 10⁶ + 0,40 × 10⁶ = 6,77 × 10⁶ m. g = G·M/r² = 8,69 m/s². Dat is nog bijna 90% van g aan het oppervlak.'},
 {id:'gr07',rtti:'I',ld:'g',type:'mc',q:'Een planeet heeft dezelfde massa als de aarde, maar een twee keer zo kleine straal. Hoe groot is g aan het oppervlak?',opts:['vier keer zo groot als op aarde','twee keer zo groot als op aarde','even groot als op aarde','twee keer zo klein als op aarde'],a:0,ftag:{1:'kwadraat'},uitleg:'g = G·M/R². R twee keer zo klein geeft R² vier keer zo klein, dus g vier keer zo groot.'},
 {id:'gr08',rtti:'T2',ld:'g',type:'getal',q:'Aan het aardoppervlak is g = 9,81 m/s². Hoe groot is g op een afstand van 2R van het middelpunt (dus één aardstraal boven het oppervlak)?',a:2.45,eenheid:'m/s²',fouten:[[4.9,'Je deelde door 2. g ~ 1/r²: deel door 2² = 4.']],ftag:'kwadraat',uitleg:'Twee keer zo ver van het middelpunt: g wordt 2² = 4 keer zo klein. 9,81 : 4 = 2,45 m/s².'},

 /* ---------- krachtenparen ---------- */
 {id:'gr09',rtti:'R',ld:'paren',type:'mc',q:'De aarde trekt aan de maan met een kracht F. Hoe groot is de kracht van de maan op de aarde?',opts:['even groot: F','kleiner dan F, want de maan is lichter','groter dan F, want de aarde is groter','0 N, want de maan draait om de aarde'],a:0,ftag:{1:'paar',2:'paar'},uitleg:'Derde wet van Newton: de krachten zijn even groot en tegengesteld gericht.'},
 {id:'gr10',rtti:'T2',ld:'paren',type:'mc',q:'Een appel valt naar de aarde. De appel trekt even hard aan de aarde. Waarom zie je de aarde niet naar de appel bewegen?',opts:['De massa van de aarde is enorm. Daardoor is haar versnelling a = F/m verwaarloosbaar klein.','De appel trekt minder hard aan de aarde.','De zwaartekracht werkt alleen op de appel.','De aarde wordt tegengehouden door de zon.'],a:0,ftag:{1:'paar'},uitleg:'Gelijke kracht, maar de massa van de aarde is ongeveer 10²⁵ keer zo groot. Haar versnelling is dus onmeetbaar klein.'},
 {id:'gr11',rtti:'T1',ld:'paren',type:'jo',q:'Juist of onjuist?',rij:[['Actie en reactie werken op twee verschillende voorwerpen.',true],['De zwaartekracht op een boek en de normaalkracht van de tafel vormen een actie-reactiepaar.',false],['De zon trekt even hard aan de aarde als de aarde aan de zon.',true]],p:2,ftag:'paar',uitleg:'Zwaartekracht en normaalkracht werken allebei op het boek: dat is evenwicht, geen actie-reactiepaar.'},

 /* ---------- gravitatie-energie ---------- */
 {id:'gr12',rtti:'T1',ld:'energie',type:'getal',q:'Bereken de ontsnappingssnelheid aan het aardoppervlak met v = √(2GM/R). '+C+', '+AARDE+'. Geef je antwoord in km/s.',a:11.2,eenheid:'km/s',fouten:[[7.91,'Je vergat de factor 2 onder de wortel. Dat is de baansnelheid vlak boven het oppervlak.']],uitleg:'v = √(2 × 6,67 × 10⁻¹¹ × 5,97 × 10²⁴ / 6,37 × 10⁶) = 1,12 × 10⁴ m/s = 11,2 km/s.'},
 {id:'gr13',rtti:'T2',ld:'energie',type:'getal',q:'Een satelliet van 1000 kg draait op 7,0 × 10⁶ m van het middelpunt van de aarde. Bereken zijn gravitatie-energie met E<sub>g</sub> = −G·m·M/r. '+C+', M<sub>aarde</sub> = 5,97 × 10²⁴ kg. Geef het getal vóór × 10¹⁰ J (met minteken).',a:-5.69,eenheid:'× 10¹⁰ J',fouten:[[5.69,'De gravitatie-energie is negatief: vergeet het minteken niet.']],uitleg:'E<sub>g</sub> = −6,67 × 10⁻¹¹ × 1000 × 5,97 × 10²⁴ / 7,0 × 10⁶ = −5,69 × 10¹⁰ J.'},
 {id:'gr14',rtti:'I',ld:'energie',type:'mc',q:'Een voorwerp heeft een totale energie E<sub>k</sub> + E<sub>g</sub> die kleiner is dan 0. Wat betekent dat?',opts:['Het voorwerp is gebonden: het kan niet ontsnappen.','Het voorwerp ontsnapt naar oneindig.','Het voorwerp staat stil.','Het voorwerp heeft geen massa.'],a:0,uitleg:'Op oneindig is E<sub>g</sub> = 0. Om daar te komen moet E<sub>k</sub> + E<sub>g</sub> ≥ 0 zijn. Is de som negatief, dan blijft het voorwerp gebonden.'},
 {id:'gr15',rtti:'T2',ld:'energie',type:'mc',q:'Hangt de ontsnappingssnelheid af van de massa van de raket?',opts:['Nee: in v = √(2GM/R) komt de massa van de raket niet voor.','Ja: een zware raket heeft een grotere snelheid nodig.','Ja: een lichte raket heeft een grotere snelheid nodig.','Alleen als de raket zwaarder is dan 1000 kg.'],a:0,uitleg:'In ½mv² = G·m·M/R valt m aan beide kanten weg. Een zware raket heeft wel meer energie nodig, maar dezelfde snelheid.'},

 /* ---------- cirkelbeweging ---------- */
 {id:'gr16',rtti:'R',ld:'cirkel',type:'getal',q:'Een stoeltje van een draaimolen draait op 4,0 m van het midden. Eén rondje duurt 8,0 s. Bereken de baansnelheid.',a:3.14,eenheid:'m/s',fouten:[[0.5,'Je deelde r door T. De afstand van één rondje is de omtrek 2πr.']],uitleg:'v = 2πr/T = 2π × 4,0 / 8,0 = 3,14 m/s.'},
 {id:'gr17',rtti:'T1',ld:'cirkel',type:'getal',q:'Een auto van 1200 kg rijdt met 15 m/s door een bocht met een straal van 50 m. Bereken de middelpuntzoekende kracht.',a:5400,eenheid:'N',fouten:[[360,'Je vergat het kwadraat van v: F = m·v²/r.']],uitleg:'F<sub>mpz</sub> = m·v²/r = 1200 × 15² / 50 = 5400 N.'},
 {id:'gr18',rtti:'T1',ld:'cirkel',type:'koppel',q:'Welke kracht levert de middelpuntzoekende kracht?',paren:[['een auto in een bocht','de wrijvingskracht van de weg op de banden'],['een satelliet om de aarde','de gravitatiekracht van de aarde'],['een bal aan een touw die rondjes draait','de spankracht in het touw']],p:2,ftag:'mpz',uitleg:'F<sub>mpz</sub> is geen extra kracht. Het is de naam voor de resulterende kracht naar het middelpunt.'},
 {id:'gr19',rtti:'I',ld:'cirkel',type:'mc',q:'Een auto rijdt twee keer zo snel door dezelfde bocht. Hoe groot moet de middelpuntzoekende kracht nu zijn?',opts:['vier keer zo groot','twee keer zo groot','even groot','half zo groot'],a:0,uitleg:'F<sub>mpz</sub> = m·v²/r. v twee keer zo groot geeft v² vier keer zo groot. Daarom is te hard door een bocht gevaarlijk.'},

 /* ---------- satellieten ---------- */
 {id:'gr20',rtti:'T1',ld:'satelliet',type:'getal',q:'Het ISS draait op 400 km boven het aardoppervlak. Bereken de baansnelheid met F<sub>g</sub> = F<sub>mpz</sub>. '+C+', '+AARDE+'. Geef je antwoord in km/s.',a:7.67,eenheid:'km/s',fouten:[[31.6,'Je gebruikte de hoogte als r. r = R + h.']],ftag:'straal',uitleg:'G·m·M/r² = m·v²/r, dus v = √(GM/r). r = 6,77 × 10⁶ m. v = 7,67 × 10³ m/s = 7,67 km/s.'},
 {id:'gr21',rtti:'T2',ld:'satelliet',type:'getal',q:'Een geostationaire satelliet heeft een omlooptijd van 24,0 uur. Bereken de baanstraal met r³/T² = GM/4π². '+C+', M<sub>aarde</sub> = 5,97 × 10²⁴ kg. Geef het getal vóór × 10⁷ m.',a:4.22,eenheid:'× 10⁷ m',uitleg:'T = 86 400 s. r³ = GM·T²/(4π²) = 7,53 × 10²² m³. r = 4,22 × 10⁷ m. Dat is ongeveer 36 000 km boven het oppervlak.'},
 {id:'gr22',rtti:'T2',ld:'satelliet',type:'getal',q:'Het maantje Io draait in 1,77 dag om Jupiter, op 4,22 × 10⁸ m van het middelpunt. Bereken de massa van Jupiter. '+C+'. Geef het getal vóór × 10²⁷ kg.',a:1.90,eenheid:'× 10²⁷ kg',uitleg:'T = 1,77 × 86 400 = 1,53 × 10⁵ s. M = 4π²r³/(G·T²) = 1,90 × 10²⁷ kg.'},
 {id:'gr23',rtti:'R',ld:'satelliet',type:'mm',q:'Wat geldt voor een geostationaire satelliet? Kies alle goede antwoorden.',opts:['Hij staat boven de evenaar.','Zijn omlooptijd is gelijk aan één draaiing van de aarde.','Hij draait in dezelfde richting als de aarde.','Hij staat stil in de ruimte.','Hij kan boven Nederland blijven hangen.'],a:[0,1,2],uitleg:'Hij draait wel, maar even snel als de aarde. Vanaf de aarde lijkt hij stil te staan, altijd boven hetzelfde punt op de evenaar.'},

 /* ---------- ellipsbanen en modellen ---------- */
 {id:'gr24',rtti:'R',ld:'ellips',type:'mc',q:'Een komeet beweegt in een ellipsbaan om de zon. Waar is zijn snelheid het grootst?',opts:['het dichtst bij de zon','het verst van de zon','overal even groot','halverwege'],a:0,uitleg:'Dicht bij de zon is E<sub>g</sub> het laagst (meest negatief). Omdat E<sub>k</sub> + E<sub>g</sub> constant is, is E<sub>k</sub> daar het grootst.'},
 {id:'gr25',rtti:'T2',ld:'ellips',type:'mc',q:'Een satelliet beweegt van het verste punt naar het dichtstbijzijnde punt van zijn ellipsbaan. Wat gebeurt er met de energie?',opts:['E<sub>g</sub> neemt af en E<sub>k</sub> neemt evenveel toe.','E<sub>g</sub> en E<sub>k</sub> nemen allebei toe.','E<sub>k</sub> neemt af en E<sub>g</sub> blijft gelijk.','De totale energie neemt af.'],a:0,uitleg:'Er werkt alleen de gravitatiekracht. Dan blijft E<sub>k</sub> + E<sub>g</sub> constant: wat E<sub>g</sub> afneemt, neemt E<sub>k</sub> toe.'},
 {id:'gr26',rtti:'T1',ld:'ellips',type:'jo',q:'Juist of onjuist?',rij:[['Voor alle planeten om de zon is r³/T² even groot (derde wet van Kepler).',true],['In een ellipsbaan is de afstand tot de zon steeds even groot.',false],['In een cirkelbaan is de baansnelheid constant.',true]],p:2,uitleg:'Bij een ellips gebruik je de halve lange as als r. Alleen in een cirkelbaan zijn afstand en snelheid constant.'},
 {id:'gr27',rtti:'I',ld:'ellips',type:'volgorde',q:'Een computermodel berekent een baan in kleine tijdstapjes. Zet de stappen van één tijdstap in de goede volgorde.',items:['Bereken de afstand r tot het middelpunt.','Bereken de gravitatiekracht F = G·m·M/r² en ontbind hem in x en y.','Bereken de versnelling a = F/m.','Bereken de nieuwe snelheid: v = v + a·dt.','Bereken de nieuwe plaats: x = x + v·dt.','Tel de tijdstap op: t = t + dt.'],uitleg:'Eerst de kracht op de huidige plaats, dan de versnelling, dan de nieuwe snelheid en daarmee de nieuwe plaats.'},
 ]
});
})();
