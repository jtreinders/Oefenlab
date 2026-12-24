/* Vragenbank: Waterbalans en watertekort (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab Waterbalans en watertekort. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/waterbalans/index.html',"Oefen dit in Waterbalans en watertekort"];

TOETSLAB.add({
 id:'waterbalans', vak:'aardrijkskunde', titel:"Waterbalans en watertekort", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"Wat er in en uit een gebied gaat, irrigatie, stuwdammen en soorten watertekort.",
 leerdoelen:[
  {id:'balans',t:"Je kunt een waterbalans opstellen en uitleggen wanneer watergebruik duurzaam is.",lab:LAB},
  {id:'irrigatie',t:"Je kunt manieren van irrigatie vergelijken en verzilting uitleggen.",lab:LAB},
  {id:'dammen',t:"Je kunt uitleggen wat een stuwdam doet met de rivier en met landen in de benedenloop.",lab:LAB},
  {id:'tekort',t:"Je kunt fysiek en economisch watertekort onderscheiden en oplossingen beoordelen.",lab:LAB},
 ],
 vragen:[
 /* ---------- balans ---------- */
 {id:'wb01',rtti:'R',ld:'balans',type:'koppel',q:"Erin of eruit? Koppel.",paren:[["neerslag", "erin"], ["verdamping", "eruit"], ["grondwater in de bodem", "voorraad"]],p:3,ftag:'verwisseling',uitleg:"De balans gaat over wat erbij komt en wat verdwijnt. De voorraad is wat er al is."},
 {id:'wb02',rtti:'T1',ld:'balans',type:'getal',q:"In een gebied komt 640 mm water binnen. Er gaat 700 mm uit. Hoeveel millimeter neemt de voorraad dat jaar af?",a:60,tol:0.001,eenheid:"mm",fouten:[[1340, "Je hebt opgeteld. Trek erin en eruit van elkaar af."]],uitleg:"700 − 640 = 60 mm. Dat tekort komt uit de voorraad."},
 {id:'wb03',rtti:'T1',ld:'balans',type:'getal',q:"Onder een akker zit 600 mm bereikbaar grondwater. Elk jaar gaat er 30 mm meer uit dan erbij komt. Na hoeveel jaar is het op?",a:20,tol:0.001,eenheid:"jaar",fouten:[[18000, "Je hebt vermenigvuldigd. Deel de voorraad door wat er per jaar af gaat."], [570, "Dit is de voorraad na één jaar."]],uitleg:"600 : 30 = 20 jaar."},
 {id:'wb04',rtti:'T2',ld:'balans',type:'mc',q:"Twee dorpen pompen elk 50 mm per jaar op. In dorp A zakt elk jaar 80 mm water in de grond, in dorp B 20 mm. Welk dorp gebruikt het grondwater duurzaam?",opts:["alleen dorp A", "alleen dorp B", "allebei", "geen van beide"],a:0,ftag:'redenering',uitleg:"Dorp A gebruikt minder dan erbij komt. In dorp B daalt het grondwater."},
 /* ---------- irrigatie ---------- */
 {id:'wb05',rtti:'R',ld:'irrigatie',type:'koppel',q:"Koppel de manier van irrigatie aan het deel van het water dat bij de plant komt.",paren:[["geulen", "ongeveer 60 procent"], ["sproeiers", "ongeveer 75 procent"], ["druppelslang", "ongeveer 90 procent"]],p:3,ftag:'verwisseling',uitleg:"Hoe dichter het water bij de wortels komt, hoe minder er verloren gaat."},
 {id:'wb06',rtti:'T1',ld:'irrigatie',type:'volgorde',q:"Zet in de goede volgorde: hoe een akker zout wordt.",items:["De boer geeft water met een klein beetje zout.", "Het water verdampt in de zon.", "Het zout blijft in de bodem achter.", "Na jaren groeien de planten slechter."],ftag:'redenering',uitleg:"Water verdampt, zout niet. Zo wordt er elk jaar een beetje zout toegevoegd."},
 {id:'wb07',rtti:'T2',ld:'irrigatie',type:'mc',q:"Een boer stapt over op druppelslangen. Daarna koopt hij met het bespaarde water een tweede akker en bevloeit die ook. Wat gebeurt er met het grondwater?",opts:["Het daalt waarschijnlijk nog steeds even snel.", "Het stijgt, want druppelslangen zijn zuinig.", "Het verandert in zout water.", "Het daalt niet meer, want hij verspilt niets."],a:0,ftag:'redenering',uitleg:"Het bespaarde water wordt nu op een andere akker gebruikt. Er wordt samen dus evenveel opgepompt."},
 /* ---------- dammen ---------- */
 {id:'wb08',rtti:'R',ld:'dammen',type:'mc',q:"Wat is de bovenloop van een rivier?",opts:["het deel dicht bij de bron", "het deel dicht bij de zee", "het deel boven een brug", "het deel met de meeste schepen"],a:0,ftag:'verwisseling',uitleg:"De benedenloop is het deel dicht bij de monding."},
 {id:'wb09',rtti:'T1',ld:'dammen',type:'mm',q:"Welke gevolgen kan een stuwdam hebben? Kies alle goede antwoorden.",opts:["Er is water beschikbaar in droge maanden.", "Dorpen in het dal moeten verhuizen.", "Er kan stroom worden gemaakt.", "Er valt meer neerslag in het hele land."],a:[0, 1, 2],p:2,ftag:'begrip',uitleg:"Een stuwdam heeft voordelen en nadelen. De neerslag in het land verandert er niet door."},
 {id:'wb10',rtti:'I',ld:'dammen',type:'open',q:"Land P ligt in de bovenloop en wil een grote stuwdam bouwen. Land Q ligt in de benedenloop. Geef één argument van P vóór de dam en één argument van Q tegen de dam.",model:"Land P kan water bewaren voor droge maanden, akkers bevloeien of stroom maken. Land Q krijgt minder water voor drinken en landbouw, of is afhankelijk van wat P doorlaat.",punten:[["Goed argument van land P.", 1], ["Goed argument van land Q.", 1]],p:2,uitleg:"Landen kunnen in een verdrag afspreken hoeveel water er door moet stromen."},
 /* ---------- tekort ---------- */
 {id:'wb11',rtti:'T1',ld:'tekort',type:'koppel',q:"Welk soort watertekort is dit? Koppel.",paren:[["Er valt bijna geen regen en alle rivieren zijn al in gebruik.", "fysiek watertekort"], ["Er is genoeg water, maar er is geen geld voor waterleidingen.", "economisch watertekort"], ["Er staat te veel water op straat na een bui.", "geen watertekort"]],p:3,ftag:'verwisseling',uitleg:"Fysiek: er is te weinig water. Economisch: er is te weinig geld of techniek."},
 {id:'wb12',rtti:'T1',ld:'tekort',type:'mc',q:"Een arm land met veel regen heeft een economisch watertekort. Welke oplossing past het best?",opts:["putten en leidingen aanleggen", "zeewater ontzilten", "minder regen opvangen", "alle akkers in woestijn veranderen"],a:0,ftag:'redenering',uitleg:"Het water is er al. Het moet schoon bij de mensen komen."},
 {id:'wb13',rtti:'T2',ld:'tekort',type:'mc',q:"Een droog, rijk land aan zee ontzilt zeewater met stroom uit aardgas. Welk nieuw nadeel geeft dat?",opts:["Er komt meer CO₂ in de lucht.", "Het zeewater raakt op.", "Het land krijgt een economisch watertekort.", "De regen wordt zout."],a:0,ftag:'redenering',uitleg:"Ontzilten kost veel energie. Met zonne-energie is dat nadeel kleiner."},
 ]
});
})();
