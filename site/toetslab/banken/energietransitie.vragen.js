/* Vragenbank: Energietransitie (aardrijkskunde, onderbouw)
   Eigen vragen bij het lab Energietransitie. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../aardrijkskunde/energietransitie/index.html',"Oefen dit in Energietransitie"];

TOETSLAB.add({
 id:'energietransitie', vak:'aardrijkskunde', titel:"Energietransitie", jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:"Van fossiele brandstoffen naar zon en wind: bronnen, cijfers en keuzes in Nederland.",
 leerdoelen:[
  {id:'bronnen',t:"Je kunt energiebronnen indelen in fossiel, hernieuwbaar en kernenergie.",lab:LAB},
  {id:'cijfers',t:"Je kunt cijfers over energie en stroom goed lezen.",lab:LAB},
  {id:'afwegen',t:"Je kunt voordelen en nadelen van energiebronnen noemen en vergelijken.",lab:LAB},
  {id:'ruimte',t:"Je kunt uitleggen waarom de energietransitie een ruimtelijk vraagstuk is en wie welk belang heeft.",lab:LAB},
 ],
 vragen:[
 /* ---------- bronnen ---------- */
 {id:'et01',rtti:'R',ld:'bronnen',type:'koppel',q:"Koppel de bron aan de soort.",paren:[["aardgas", "fossiel"], ["wind", "hernieuwbaar"], ["uranium", "niet fossiel en niet hernieuwbaar"]],p:3,ftag:'verwisseling',uitleg:"Uranium raakt op, maar het is niet ontstaan uit resten van planten of dieren."},
 {id:'et02',rtti:'T1',ld:'bronnen',type:'jo',q:"Juist of onjuist?",rij:[["Steenkool is ontstaan uit heel oude plantenresten.", true], ["Biomassa is een fossiele brandstof.", false], ["Bij het verbranden van aardgas komt CO₂ vrij.", true], ["Stroom is altijd hernieuwbaar.", false]],p:2,ftag:'verwisseling',uitleg:"Stroom kun je met elke bron maken, ook met kolen. Biomassa komt van planten of dieren van nu."},
 {id:'et03',rtti:'R',ld:'bronnen',type:'mc',q:"Wat betekent energietransitie?",opts:["de overstap van fossiele brandstoffen naar energie met weinig CO₂", "de overstap van stroom naar aardgas", "het vervoer van olie naar andere landen", "het opslaan van gas onder de grond"],a:0,ftag:'begrip',uitleg:"Transitie betekent overgang. Het gaat om de bronnen en om het gebruik."},
 /* ---------- cijfers ---------- */
 {id:'et04',rtti:'T1',ld:'cijfers',type:'mc',q:"In een krant staat: ‘De helft van onze stroom is groen.’ Welke conclusie klopt?",opts:["Van de stroom komt de helft uit hernieuwbare bronnen.", "De helft van alle energie is hernieuwbaar.", "De helft van de auto’s rijdt elektrisch.", "De helft van de huizen heeft zonnepanelen."],a:0,ftag:'aflezen',uitleg:"Voor verwarming en vervoer gebruiken we ook veel gas, benzine en diesel. Die tellen niet mee bij stroom."},
 {id:'et05',rtti:'T1',ld:'cijfers',type:'getal',q:"Een land gebruikt 200 eenheden energie. Daarvan zijn er 30 hernieuwbaar. Hoeveel procent is dat?",a:15,tol:0.01,eenheid:"%",fouten:[[30, "Dit is het aantal, niet het percentage."], [6.67, "Je hebt andersom gedeeld. Deel 30 door 200."]],uitleg:"30 : 200 × 100 = 15%."},
 {id:'et06',rtti:'T2',ld:'cijfers',type:'mc',q:"In Nederland maakten we in 2015 veel meer stroom uit kolen dan in 2025. Zonnepanelen gaven in 2025 juist veel meer stroom. Mag je zeggen dat zonnepanelen de enige oorzaak zijn?",opts:["Nee, ook wind, regels en prijzen kunnen meespelen.", "Ja, want het gebeurde in dezelfde jaren.", "Ja, want kolen zijn op.", "Nee, want zonnepanelen maken geen stroom."],a:0,ftag:'redenering',uitleg:"Twee veranderingen tegelijk zijn nog geen bewijs voor één oorzaak."},
 /* ---------- afwegen ---------- */
 {id:'et07',rtti:'T1',ld:'afwegen',type:'koppel',q:"Koppel het nadeel aan de bron.",paren:[["’s nachts geen stroom", "zonne-energie"], ["radioactief afval", "kernenergie"], ["de meeste CO₂ per kilowattuur", "steenkool"], ["bomen groeien langzaam terug", "biomassa uit hout"]],p:4,ftag:'begrip',uitleg:"Elke bron heeft nadelen. Daarom gebruiken landen een mix."},
 {id:'et08',rtti:'T1',ld:'afwegen',type:'mc',q:"Waarom is opslag van stroom belangrijk als er veel zon- en windenergie is?",opts:["Zon en wind leveren niet altijd stroom als je die nodig hebt.", "Stroom uit zon en wind is te sterk voor huizen.", "Batterijen maken zelf nieuwe stroom.", "Zonder opslag kun je geen windmolens bouwen."],a:0,ftag:'redenering',uitleg:"Een batterij bewaart stroom van een zonnige middag voor de avond."},
 {id:'et09',rtti:'I',ld:'afwegen',type:'open',q:"Een gemeente kan kiezen: een nieuwe kerncentrale of een groot windpark. Geef van allebei één voordeel en één nadeel. Je hoeft niet te kiezen.",model:"Kerncentrale: levert dag en nacht stroom met weinig CO₂, maar geeft radioactief afval en bouwen duurt lang. Windpark: wind raakt niet op en geeft weinig CO₂, maar er is geen stroom als het niet waait en het neemt ruimte in.",punten:[["Voordeel en nadeel van kernenergie.", 2], ["Voordeel en nadeel van windenergie.", 2]],p:4,uitleg:"Welke keuze het beste is, hangt af van wat je het belangrijkst vindt."},
 /* ---------- ruimte ---------- */
 {id:'et10',rtti:'T1',ld:'ruimte',type:'koppel',q:"Er komt een windpark in zee. Koppel het argument aan de persoon.",paren:[["‘Ik verlies een deel van mijn vangstgebied.’", "visser"], ["‘We halen het klimaatdoel eerder.’", "minister voor klimaat"], ["‘Vogels kunnen tegen de wieken vliegen.’", "natuurbeschermer"]],p:3,ftag:'begrip',uitleg:"Mensen kijken vanuit hun eigen belang naar hetzelfde plan."},
 {id:'et11',rtti:'T1',ld:'ruimte',type:'mc',q:"Welke plek voor zonnepanelen kost geen landbouwgrond?",opts:["het dak van een grote loods", "een weiland", "een akker met graan", "een boomgaard"],a:0,ftag:'redenering',uitleg:"Een dak is er al. Je gebruikt dezelfde ruimte twee keer."},
 {id:'et12',rtti:'T2',ld:'ruimte',type:'mc',q:"Nederland stopte met gas uit het Groningse veld, maar gebruikt nog wel gas. Welk nieuw nadeel kan daardoor ontstaan?",opts:["We zijn meer afhankelijk van gas uit andere landen.", "Er komen meer aardbevingen in Groningen.", "Het gas in Groningen raakt sneller op.", "Er is geen stroom meer uit wind."],a:0,ftag:'redenering',uitleg:"Bij ruzie of oorlog kan gas uit het buitenland duur of schaars worden."},
 ]
});
})();
