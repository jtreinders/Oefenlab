/* Vragenbank: Van grondstof tot product (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab Van grondstof tot product. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/grondstof-tot-product/index.html',"Oefen dit in Van grondstof tot product"];

TOETSLAB.add({
 id:'grondstof-tot-product', vak:'aardrijkskunde', titel:"Van grondstof tot product", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"De productieketen van een telefoon, afhankelijkheid tussen landen, elektronisch afval en circulaire economie.",
 leerdoelen:[
  {id:'keten',t:"Je kunt de stappen in een productieketen noemen en op volgorde zetten.",lab:LAB},
  {id:'wereld',t:"Je kunt uitleggen waarom landen elkaar nodig hebben en wat er gebeurt als een land minder levert.",lab:LAB},
  {id:'afval',t:"Je kunt vertellen wat er met oude apparaten gebeurt en welke gevolgen dat heeft.",lab:LAB},
  {id:'kring',t:"Je kunt een lineaire en een circulaire economie vergelijken en maatregelen beoordelen.",lab:LAB},
 ],
 vragen:[
 /* ---------- keten ---------- */
 {id:'gp01',rtti:'R',ld:'keten',type:'volgorde',q:"Zet de stappen van een spijkerbroek in de goede volgorde.",items:["katoen plukken", "katoen tot garen spinnen", "stof weven en verven", "de broek naaien", "de broek verkopen"],ftag:'redenering',uitleg:"Elk product heeft een productieketen. Het begint bij een grondstof."},
 {id:'gp02',rtti:'R',ld:'keten',type:'koppel',q:"Koppel het woord aan de betekenis.",paren:[["erts", "gesteente met metaal erin"], ["raffineren", "metaal zuiver maken"], ["toegevoegde waarde", "wat een product bij elke stap meer waard wordt"], ["grondstof", "iets uit de natuur waarvan je spullen maakt"]],p:4,ftag:'verwisseling',uitleg:"Deze woorden kom je bij elk product tegen."},
 {id:'gp03',rtti:'T1',ld:'keten',type:'mc',q:"Een land verkoopt ruwe cacaobonen. Een ander land maakt er chocola van. Welk land verdient waarschijnlijk het meest per kilo?",opts:["Het land dat chocola maakt.", "Het land dat bonen verkoopt.", "Beide landen verdienen precies evenveel.", "Geen van beide landen verdient iets."],a:0,ftag:'redenering',uitleg:"Bij het maken van chocola komt er waarde bij."},
 /* ---------- wereld ---------- */
 {id:'gp04',rtti:'T1',ld:'wereld',type:'mc',q:"Land X levert 60% van een metaal. Door een overstroming levert het de helft minder. Hoeveel procent van het metaal mist de wereld?",opts:["30%", "60%", "50%", "10%"],a:0,ftag:'redenering',uitleg:"De helft van 60% is 30%."},
 {id:'gp05',rtti:'T1',ld:'wereld',type:'jo',q:"Juist of onjuist?",rij:[["Een land met een mijn maakt het metaal altijd zelf zuiver.", false], ["Goedkoop vervoer maakt het makkelijker om onderdelen in verschillende landen te maken.", true], ["Meer leveranciers maken een land minder kwetsbaar.", true]],p:2,ftag:'begrip',uitleg:"Mijnbouw en raffinage gebeuren vaak in verschillende landen."},
 {id:'gp06',rtti:'T2',ld:'wereld',type:'mc',q:"Een fietsfabriek in Nederland koopt alle batterijen bij één fabriek in Azië. Die fabriek brandt af. Welke maatregel had het probleem kleiner gemaakt?",opts:["batterijen kopen bij fabrieken in verschillende landen", "batterijen met een groter schip vervoeren", "fietsen in een andere kleur maken", "alle batterijen op dezelfde dag bestellen"],a:0,ftag:'redenering',uitleg:"Met meer leveranciers valt niet alles tegelijk weg."},
 /* ---------- afval ---------- */
 {id:'gp07',rtti:'T1',ld:'afval',type:'getal',q:"Een gemeente telt 800 oude apparaten. Daarvan worden er 200 goed gerecycled. Hoeveel procent is dat?",a:25,tol:0.001,eenheid:"%",fouten:[[200, "Dit is het aantal, niet het percentage."], [4, "Je hebt andersom gedeeld. Deel 200 door 800."], [400, "Je hebt andersom gedeeld. Deel 200 door 800."]],uitleg:"200 : 800 × 100 = 25%."},
 {id:'gp08',rtti:'T1',ld:'afval',type:'mc',q:"Waarom verbranden sommige mensen oude kabels?",opts:["om het koper eruit te halen en te verkopen", "om het plastic eromheen te bewaren", "om hun huis te verwarmen", "om nieuwe kabels te maken"],a:0,ftag:'begrip',uitleg:"Het plastic verbrandt en het koper blijft over. De rook is giftig."},
 {id:'gp09',rtti:'T2',ld:'afval',type:'open',q:"Nederland stuurt oude, werkende laptops naar een land met lage inkomens. Noem één voordeel en één nadeel voor dat land.",model:"Voordeel: mensen kunnen goedkoop een laptop kopen, of er is werk in reparatie. Nadeel: als de laptops kapotgaan, blijft het land met giftig afval zitten.",punten:[["Een passend voordeel, zoals goedkope laptops of werk.", 1], ["Een passend nadeel, zoals afval of vervuiling.", 1]],p:2,uitleg:"Dezelfde handel kan tegelijk goede en slechte gevolgen hebben."},
 /* ---------- kring ---------- */
 {id:'gp10',rtti:'T1',ld:'kring',type:'koppel',q:"Hoort dit bij een lineaire of een circulaire economie?",paren:[["een kapotte lamp weggooien en een nieuwe kopen", "lineair"], ["een wasmachine huren die de fabriek terugneemt en opknapt", "circulair"]],p:2,ftag:'verwisseling',uitleg:"Bij circulair blijven spullen en grondstoffen in gebruik."},
 {id:'gp11',rtti:'T1',ld:'kring',type:'mm',q:"Welke twee keuzes zorgen dat er minder nieuwe grondstoffen nodig zijn?",opts:["een kapot scherm laten vervangen", "een tweedehands telefoon kopen", "elk jaar het nieuwste model kopen", "een oude telefoon in een la bewaren"],a:[0, 1],p:2,ftag:'begrip',uitleg:"Repareren en opnieuw gebruiken houden spullen langer in de kring."},
 {id:'gp12',rtti:'T2',ld:'kring',type:'mc',q:"Telefoon A gaat 2 jaar mee en telefoon B 6 jaar. Het maken kost bij allebei evenveel grondstoffen. Hoeveel keer zoveel grondstoffen kost A per jaar?",opts:["3 keer", "4 keer", "2 keer", "evenveel"],a:0,ftag:'redenering',uitleg:"In 6 jaar heb je drie telefoons A nodig en één telefoon B."},
 {id:'gp13',rtti:'I',ld:'kring',type:'open',q:"Een bedrijf zegt: ‘Onze telefoon is circulair, want hij kan gerecycled worden.’ Ben je het daarmee eens? Leg uit met twee argumenten.",model:"Niet helemaal. Dat iets gerecycled kan worden, betekent niet dat het ook gebeurt: veel telefoons worden niet ingeleverd. Bij recyclen gaat ook materiaal verloren. Repareren en langer gebruiken zijn beter.",punten:[["Kunnen recyclen is nog niet hetzelfde als echt recyclen.", 1], ["Repareren of langer gebruiken helpt meer, of er gaat materiaal verloren.", 1]],p:2,uitleg:"Kijk bij zo’n bewering wat er echt met het product gebeurt."},
 ]
});
})();
