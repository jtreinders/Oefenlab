/* Vragenbank: Overbrengingen (techniek)
   Eigen vragen bij het lab Overbrengingen (techniek/transmissielab/): tandwielen, draairichting,
   de overbrengingsverhouding i = z₂ : z₁ = n₁ : n₂, toerental, koppel en vermogen,
   de versnellingsbak en het differentieel. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../techniek/transmissielab/#uitleg','Oefen dit in het lab Overbrengingen'];

TOETSLAB.add({
 id:'overbrengingen', vak:'techniek', titel:'Overbrengingen', jaren:[3,4], niveaus:['vmbo-gt','havo'],
 omschrijving:'Tandwielen, de versnellingsbak en het differentieel: draairichting, overbrengingsverhouding, toerental, koppel, vermogen en snelheid.',
 foutsoorten:{
  omgekeerd:{t:'Je draait de overbrengingsverhouding om',tip:'i = z₂ : z₁ (gedreven : drijvend). Is i groter dan 1, dan draait de uitgaande as langzamer en is het koppel groter.'},
 },
 leerdoelen:[
  {id:'onderdelen',t:'Je kunt de onderdelen van een versnellingsbak en een differentieel herkennen en zeggen wat ze doen.',lab:LAB},
  {id:'richting',t:'Je kunt bepalen welke kant het laatste tandwiel van een rij op draait.',lab:LAB},
  {id:'verhouding',t:'Je kunt de overbrengingsverhouding berekenen met i = z₂ : z₁ = n₁ : n₂.',lab:LAB},
  {id:'toerental',t:'Je kunt het toerental van de uitgaande as berekenen.',lab:LAB},
  {id:'koppel',t:'Je kunt uitleggen en berekenen dat langzamer draaien meer koppel geeft, bij gelijk vermogen.',lab:LAB},
  {id:'versnelling',t:'Je kunt bij een rijsituatie de passende versnelling kiezen en de snelheid van een auto berekenen.',lab:LAB},
  {id:'differentieel',t:'Je kunt uitleggen waarom een auto een differentieel nodig heeft.',lab:LAB},
 ],
 vragen:[
 /* ---------- onderdelen ---------- */
 {id:'ob01',rtti:'R',ld:'onderdelen',type:'koppel',q:'Koppel elk onderdeel aan wat het doet.',paren:[['koppeling','maakt de verbinding met de motor even los, zodat je kunt schakelen'],['tussenwiel','verandert alleen de draairichting'],['schakelmof','zet één tandwiel vast op de as'],['eindoverbrenging','vertraagt na de versnellingsbak nog een keer'],['differentieel','laat de wielen in een bocht verschillend snel draaien']],p:2,uitleg:'Met de koppeling ontkoppel je de motor. De schakelmof kiest de versnelling. Het tussenwiel zit in de achteruit.'},
 {id:'ob02',rtti:'R',ld:'onderdelen',type:'mc',q:'Wat is het drijvende tandwiel?',opts:['Het tandwiel dat door de motor wordt aangedreven en de beweging doorgeeft.','Het tandwiel met de meeste tanden.','Het tandwiel aan de wielen.','Het tandwiel dat stilstaat.'],a:0,uitleg:'Het drijvende wiel drijft aan. Het gedreven wiel wordt aangedreven.'},
 {id:'ob03',rtti:'T1',ld:'onderdelen',type:'mc',q:'Hoe laat een versnellingsbak een auto achteruit rijden?',opts:['Met een extra tandwiel (tussenwiel) tussen twee tandwielen, zodat de draairichting omkeert.','De motor gaat de andere kant op draaien.','De koppeling draait om.','Het differentieel draait de wielen om.'],a:0,uitleg:'Een tussenwiel keert de draairichting om, zonder de verhouding te veranderen.'},

 /* ---------- richting ---------- */
 {id:'ob04',rtti:'R',ld:'richting',type:'mc',q:'Twee tandwielen grijpen in elkaar. Het eerste draait met de klok mee. Hoe draait het tweede?',opts:['tegen de klok in','met de klok mee','het staat stil','dat hangt af van het aantal tanden'],a:0,uitleg:'Waar de tanden elkaar raken, gaan ze dezelfde kant op. Daardoor draaien de wielen tegengesteld.'},
 {id:'ob05',rtti:'T1',ld:'richting',type:'mc',q:'Vier tandwielen zitten in een rij. Het eerste draait met de klok mee. Hoe draait het vierde?',opts:['tegen de klok in','met de klok mee','het staat stil','afwisselend'],a:0,uitleg:'Elk volgend wiel draait om. Bij een even aantal wielen draait het laatste tegengesteld aan het eerste.'},
 {id:'ob06',rtti:'T1',ld:'richting',type:'jo',q:'Juist of onjuist?',rij:[['Bij een oneven aantal wielen in een rij draait het laatste dezelfde kant op als het eerste.',true],['Een tussenwiel verandert de overbrengingsverhouding.',false],['Een tussenwiel verandert de draairichting.',true]],p:2,uitleg:'Het tussenwiel heeft geen invloed op i: het aantal tanden valt weg. Het keert alleen de richting om.'},

 /* ---------- verhouding ---------- */
 {id:'ob07',rtti:'R',ld:'verhouding',type:'getal',q:'Het drijvende tandwiel heeft 15 tanden, het gedreven tandwiel 45. Bereken de overbrengingsverhouding i.',a:3,tol:0.01,ftag:'omgekeerd',fouten:[[0.33,'Andersom: i = z₂ : z₁ = gedreven : drijvend.'],[0.333,'Andersom: i = z₂ : z₁ = gedreven : drijvend.']],uitleg:'i = z₂ : z₁ = 45 : 15 = 3.'},
 {id:'ob08',rtti:'T1',ld:'verhouding',type:'getal',q:'De ingaande as draait 3000 omw/min, de uitgaande as 1200 omw/min. Bereken i.',a:2.5,tol:0.01,ftag:'omgekeerd',fouten:[[0.4,'Andersom: i = n₁ : n₂ = ingaand : uitgaand.']],uitleg:'i = n₁ : n₂ = 3000 : 1200 = 2,5.'},
 {id:'ob09',rtti:'T1',ld:'verhouding',type:'mc',q:'De overbrengingsverhouding is 0,8. Wat betekent dat?',opts:['De uitgaande as draait sneller dan de ingaande as.','De uitgaande as draait langzamer dan de ingaande as.','Beide assen draaien even snel.','Er is 80% rendement.'],a:0,ftag:{1:'omgekeerd'},uitleg:'i kleiner dan 1: sneller (overdrive). i groter dan 1: langzamer.'},
 {id:'ob10',rtti:'T2',ld:'verhouding',type:'getal',q:'Een overbrenging in twee trappen: eerst 12 → 36 tanden, daarna 10 → 40 tanden. Bereken de totale overbrengingsverhouding.',a:12,tol:0.01,fouten:[[7,'Je hebt opgeteld. Vermenigvuldig de verhoudingen: 3 × 4.']],uitleg:'i₁ = 36 : 12 = 3. i₂ = 40 : 10 = 4. i_tot = 3 × 4 = 12.'},

 /* ---------- toerental ---------- */
 {id:'ob11',rtti:'R',ld:'toerental',type:'getal',q:'De motor draait 2400 omw/min. De overbrengingsverhouding is 4. Hoe snel draait de uitgaande as, in omw/min?',a:600,tol:1,eenheid:'omw/min',ftag:'omgekeerd',fouten:[[9600,'Je vermenigvuldigde. Bij i groter dan 1 draait de uitgaande as langzamer: n₂ = n₁ : i.']],uitleg:'n₂ = n₁ : i = 2400 : 4 = 600 omw/min.'},
 {id:'ob12',rtti:'T1',ld:'toerental',type:'getal',q:'Een tandwiel met 20 tanden draait 900 omw/min en drijft een tandwiel met 60 tanden aan. Hoe snel draait dat tandwiel, in omw/min?',a:300,tol:1,eenheid:'omw/min',uitleg:'i = 60 : 20 = 3. n₂ = 900 : 3 = 300 omw/min.'},
 {id:'ob13',rtti:'T1',ld:'toerental',type:'getal',q:'De motor draait 3000 omw/min. De versnelling heeft i = 1,5 en de eindoverbrenging i = 4. Hoe snel draaien de wielen, in omw/min?',a:500,tol:1,eenheid:'omw/min',uitleg:'i_tot = 1,5 × 4 = 6. n_wiel = 3000 : 6 = 500 omw/min.'},

 /* ---------- koppel ---------- */
 {id:'ob14',rtti:'R',ld:'koppel',type:'mc',q:'Een overbrenging maakt het toerental 3 keer zo laag. Wat gebeurt er met het koppel (zonder verliezen)?',opts:['Het wordt 3 keer zo groot.','Het wordt 3 keer zo klein.','Het blijft gelijk.','Het wordt 9 keer zo groot.'],a:0,ftag:{1:'omgekeerd'},uitleg:'Het vermogen blijft gelijk: P = M · ω. Draait de as 3 keer zo langzaam, dan is het koppel 3 keer zo groot.'},
 {id:'ob15',rtti:'T1',ld:'koppel',type:'getal',q:'Het ingaande koppel is 150 Nm en i = 3,5. Hoe groot is het uitgaande koppel in Nm (zonder verliezen)?',a:525,tol:1,eenheid:'Nm',uitleg:'M₂ = M₁ × i = 150 × 3,5 = 525 Nm.'},
 {id:'ob16',rtti:'T2',ld:'koppel',type:'getal',q:'Een as draait 1500 omw/min met een koppel van 40 Nm. Bereken het vermogen in kW. Gebruik P = M · ω en ω = 2π · n : 60. Rond af op één decimaal.',a:6.3,tol:0.1,eenheid:'kW',uitleg:'ω = 2π × 1500 : 60 ≈ 157 rad/s. P = 40 × 157 ≈ 6283 W ≈ 6,3 kW.'},

 /* ---------- versnelling ---------- */
 {id:'ob17',rtti:'R',ld:'versnelling',type:'mc',q:'Je trekt op met een zware aanhanger, heuvel op. Welke versnelling past het best?',opts:['De eerste versnelling: grote i, veel trekkracht.','De hoogste versnelling: kleine i, hoge snelheid.','De achteruit.','Het maakt niet uit.'],a:0,uitleg:'Een grote overbrengingsverhouding geeft veel koppel aan de wielen, bij een lage snelheid.'},
 {id:'ob18',rtti:'T1',ld:'versnelling',type:'mc',q:'Je rijdt rustig op de snelweg en wilt een laag motortoerental. Welke versnelling kies je?',opts:['De hoogste versnelling, met de kleinste i.','De eerste versnelling.','De achteruit.','De versnelling met de grootste i.'],a:0,uitleg:'Bij een kleine i draait de motor langzaam voor dezelfde snelheid. Dat spaart brandstof.'},
 {id:'ob19',rtti:'T2',ld:'versnelling',type:'getal',q:'De wielen draaien 600 omw/min. De straal van een wiel is 0,30 m. Bereken de snelheid van de auto in km/h. Gebruik v = n : 60 × 2π · r. Rond af op een geheel getal.',a:68,tol:0.6,eenheid:'km/h',fouten:[[19,'Dat is de snelheid in m/s. Keer 3,6 voor km/h.']],uitleg:'v = 600 : 60 × 2π × 0,30 ≈ 18,8 m/s. × 3,6 ≈ 68 km/h.'},

 /* ---------- differentieel ---------- */
 {id:'ob20',rtti:'R',ld:'differentieel',type:'mc',q:'Waarom heeft een auto een differentieel?',opts:['In een bocht legt het buitenwiel een langere weg af en moet het sneller draaien.','Om de auto achteruit te laten rijden.','Om de motor te ontkoppelen.','Om het koppel te verdubbelen.'],a:0,uitleg:'Zonder differentieel draaien beide wielen even snel. In een bocht zou een wiel dan slippen.'},
 {id:'ob21',rtti:'T1',ld:'differentieel',type:'getal',q:'Het huis van het differentieel draait 400 omw/min. In een bocht draait het binnenwiel 360 omw/min. Hoe snel draait het buitenwiel?',a:440,tol:1,eenheid:'omw/min',uitleg:'Het gemiddelde van de wielen is het toerental van het huis: n_buiten + n_binnen = 2 × 400. n_buiten = 800 − 360 = 440 omw/min.'},
 {id:'ob22',rtti:'T2',ld:'differentieel',type:'mc',q:'Eén aangedreven wiel staat op ijs en slipt. Wat gebeurt er met een gewoon (open) differentieel?',opts:['Het wiel op het ijs draait hard rond en het andere wiel krijgt bijna geen kracht.','Beide wielen krijgen evenveel kracht en de auto rijdt weg.','Het differentieel blokkeert vanzelf.','De motor slaat af.'],a:0,uitleg:'Een open differentieel verdeelt het koppel gelijk. Op ijs is dat koppel heel klein, dus het andere wiel krijgt ook weinig.'},
 {id:'bij1',rtti:"T1",ld:"onderdelen",type:"mc",q:"Wat is een voordeel van een ketting vergeleken met een platte riem?",opts:["Een ketting slipt niet.", "Een ketting heeft nooit smering nodig.", "Een ketting maakt geen geluid.", "Een ketting kan de tandwielen overslaan."],a:0,uitleg:"De schakels grijpen in de tanden."},
 {id:'bij2',rtti:"T2",ld:"onderdelen",type:"mc",q:"Een tussentandwiel zit tussen het drijvende en het gedreven tandwiel. Wat verandert het?",opts:["alleen de draairichting", "alleen de overbrengingsverhouding", "het toerental en het koppel", "helemaal niets"],a:0,uitleg:"De verhouding hangt alleen af van het eerste en het laatste tandwiel."},
 {id:'bij3',rtti:"T1",ld:"richting",type:"mc",q:"Twee poelies zijn verbonden met een gewone open riem. Hoe draaien ze?",opts:["dezelfde kant op", "tegen elkaar in", "om de beurt", "één staat altijd stil"],a:0,uitleg:"Bij een gekruiste riem draaien ze juist tegen elkaar in."},
 {id:'bij4',rtti:"T2",ld:"richting",type:"mc",q:"Je wilt dat twee assen met tandwielen dezelfde kant op draaien. Hoeveel tandwielen zet je in een rij?",opts:["3", "2", "4", "6"],a:0,uitleg:"Bij een oneven aantal draaien het eerste en het laatste tandwiel dezelfde kant op."},
 {id:'bij5',rtti:"T1",ld:"verhouding",type:"getal",q:"Een tandwiel met 12 tanden drijft een tandwiel met 48 tanden aan. Bereken i.",reken:true,a:4,tol:0.04,eenheid:"",fouten:[[0.25, "Deel het gedreven door het drijvende tandwiel."]],uitleg:"i = 48 / 12 = 4."},
 {id:'bij6',rtti:"T1",ld:"toerental",type:"getal",q:"De motor draait 1800 omw/min en i = 6. Hoe snel draait de uitgaande as?",reken:true,a:300,tol:3,eenheid:"omw/min",fouten:[[10800, "Bij i groter dan 1 draait de uitgaande as langzamer."]],uitleg:"1800 / 6 = 300 omw/min."},
 {id:'bij7',rtti:"T2",ld:"toerental",type:"mc",q:"Een machine draait te snel. Je mag alleen het tandwiel op de motoras veranderen. Wat kies je?",opts:["een kleiner tandwiel", "een groter tandwiel", "een even groot tandwiel", "een tandwiel van ander materiaal"],a:0,uitleg:"Met minder tanden op de motor wordt i groter en draait de machine langzamer."},
 {id:'bij8',rtti:"T1",ld:"koppel",type:"getal",q:"Aan een tandwiel met een straal van 0,05 m werkt een kracht van 400 N. Hoe groot is het koppel?",reken:true,a:20,tol:0.2,eenheid:"Nm",uitleg:"M = F · r = 400 × 0,05 = 20 Nm."},
 {id:'bij9',rtti:"T2",ld:"koppel",type:"getal",q:"Het ingaande koppel is 30 Nm, i = 5 en het rendement is 90%. Hoe groot is het uitgaande koppel?",reken:true,a:135,tol:1.35,eenheid:"Nm",fouten:[[150, "Je vergat het rendement."]],uitleg:"30 × 5 × 0,90 = 135 Nm."},
 {id:'bij10',rtti:"T1",ld:"versnelling",type:"mc",q:"In welke versnelling heeft een auto het grootste koppel op de wielen?",opts:["in de eerste versnelling", "in de derde versnelling", "in de vijfde versnelling", "in elke versnelling evenveel"],a:0,uitleg:"De eerste versnelling heeft de grootste i. De wielen draaien dan langzaam met veel koppel."},
 {id:'bij11',rtti:"T2",ld:"versnelling",type:"mc",q:"Je schakelt op bij dezelfde rijsnelheid. Wat gebeurt er met het motortoerental?",opts:["Dat wordt lager.", "Dat wordt hoger.", "Dat blijft gelijk.", "Dat wordt nul."],a:0,uitleg:"De overbrengingsverhouding wordt kleiner, dus de motor hoeft minder vaak rond."},
 {id:'bij12',rtti:"T1",ld:"differentieel",type:"mc",q:"Welk wiel draait in een bocht sneller?",opts:["het buitenste wiel", "het binnenste wiel", "allebei even snel", "het wiel met de meeste lucht"],a:0,uitleg:"Het buitenste wiel legt een langere weg af."},
 {id:'bij13',rtti:"T2",ld:"differentieel",type:"mc",q:"Een terreinauto heeft een sperdifferentieel. Wanneer is dat handig?",opts:["als één wiel in de modder geen grip heeft", "bij een scherpe bocht op droog asfalt", "bij het parkeren", "als de auto stilstaat"],a:0,uitleg:"Met de sper aan draaien beide wielen even snel, zodat het wiel met grip ook koppel krijgt."}
 ]
});
})();
