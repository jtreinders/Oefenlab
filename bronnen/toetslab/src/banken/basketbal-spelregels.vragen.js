/* Vragenbank: Basketbal: spelregels en samenspel
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
TOETSLAB.add({
 id:'basketbal-spelregels', vak:'lichamelijke-opvoeding', titel:"Basketbal: spelregels en samenspel", jaren:[1,2,3,4], niveaus:["vmbo-bk", "vmbo-gt", "havo"],
 omschrijving:"Punten, dribbelen, lopen, tijdregels, fouten en samenspelen.",
 leerdoelen:[
  {id:'punten',t:"Je kent het veld en de punten.",lab:["../lo/basketbal/index.html", "Oefen dit in Basketbal"]},
  {id:'bal',t:"Je kent de regels voor dribbelen en lopen.",lab:["../lo/basketbal/index.html", "Oefen dit in Basketbal"]},
  {id:'tijd',t:"Je kent de tijdregels.",lab:["../lo/basketbal/index.html", "Oefen dit in Basketbal"]},
  {id:'fouten',t:"Je kunt fouten herkennen en de straf kiezen.",lab:["../lo/basketbal/index.html", "Oefen dit in Basketbal"]},
  {id:'samen',t:"Je kunt samenspelen in aanval en verdediging.",lab:["../lo/basketbal/index.html", "Oefen dit in Basketbal"]},
 ],
 vragen:[
 {id:'bb01',rtti:'R',ld:'punten',type:'getal',q:"Met hoeveel spelers staat een basketbalteam in het veld?",a:5,tol:0,eenheid:"spelers",p:1,uitleg:"Wisselen mag vaak, als het spel stilligt."},
 {id:'bb02',rtti:'R',ld:'punten',type:'koppel',q:"Koppel het schot aan de punten.",paren:[["vrije worp", "1 punt"], ["schot binnen de driepuntslijn", "2 punten"], ["schot van achter de driepuntslijn", "3 punten"]],p:3,ftag:'verwisseling',uitleg:"De driepuntslijn ligt in een boog om de basket."},
 {id:'bb03',rtti:'T1',ld:'punten',type:'mc',q:"Een speler schiet raak. Zijn voet stond op de driepuntslijn. Hoeveel punten zijn dat?",opts:["2", "3", "1", "0"],a:0,p:1,ftag:'begrip',uitleg:"Je moet helemaal achter de lijn staan voor 3 punten."},
 {id:'bb04',rtti:'R',ld:'punten',type:'mc',q:"Hoe begint een wedstrijd?",opts:["met een sprongbal", "met een vrije worp", "met een inworp van de gasten", "met een schot van de middenlijn"],a:0,p:1,ftag:'begrip',uitleg:"De scheidsrechter gooit de bal op tussen twee spelers."},
 {id:'bb05',rtti:'T1',ld:'punten',type:'getal',q:"Een team scoort 6 driepunters, 10 tweepunters en 4 vrije worpen. Hoeveel punten zijn dat?",a:42,tol:0,eenheid:"punten",fouten:[[20, "Dit is het aantal rake schoten. Vermenigvuldig met de punten."]],p:2,uitleg:"6 × 3 + 10 × 2 + 4 × 1 = 18 + 20 + 4 = 42."},

 {id:'bb06',rtti:'R',ld:'bal',type:'mc',q:"Je hebt gedribbeld en de bal vastgepakt. Wat mag je nu?",opts:["passen of schieten", "opnieuw dribbelen", "met de bal doorlopen", "de bal met twee handen stuiten"],a:0,p:1,ftag:'begrip',uitleg:"Opnieuw dribbelen heet dubbel dribbelen."},
 {id:'bb07',rtti:'T1',ld:'bal',type:'mc',q:"Je staat stil met de bal en tilt je linkervoet op. Welke voet is nu je standbeen (pivotvoet)?",opts:["je rechtervoet", "je linkervoet", "allebei je voeten", "je kiest zelf een voet"],a:0,p:1,ftag:'begrip',uitleg:"Je mag om die voet draaien, maar hem niet verplaatsen."},
 {id:'bb08',rtti:'T1',ld:'bal',type:'mc',q:"Een speler houdt de bal vast en zet vier stappen. Hoe heet deze fout?",opts:["lopen", "dubbel dribbelen", "terugspelen", "een persoonlijke fout"],a:0,p:1,ftag:'begrip',uitleg:"Na een vangbal in beweging zijn hoogstens twee stappen toegestaan."},
 {id:'bb09',rtti:'T1',ld:'bal',type:'mc',q:"De bal raakt de zijlijn. Wat klopt bij basketbal?",opts:["De bal is uit.", "De bal is nog in.", "De bal is pas uit na de tweede stuit.", "De bal is pas uit als hij in het publiek ligt."],a:0,p:1,ftag:'begrip',uitleg:"Bij basketbal is de lijn al uit. Bij voetbal is dat anders."},
 {id:'bb10',rtti:'T1',ld:'bal',type:'mc',q:"Hoeveel handen gebruik je tegelijk bij het dribbelen?",opts:["één", "twee", "dat mag je zelf kiezen", "eerst twee en daarna één"],a:0,p:1,ftag:'begrip',uitleg:"Je mag wel steeds van hand wisselen."},

 {id:'bb11',rtti:'R',ld:'tijd',type:'koppel',q:"Koppel de regel aan de tijd.",paren:[["je staat als aanvaller in de bucket", "hoogstens 3 seconden"], ["de bal over de middenlijn brengen", "binnen 8 seconden"], ["schieten op de basket", "binnen 24 seconden"], ["de bal inbrengen", "binnen 5 seconden"]],p:4,ftag:'verwisseling',uitleg:"De tijdregels houden het spel snel."},
 {id:'bb12',rtti:'T1',ld:'tijd',type:'mc',q:"Waarom bestaat de regel van 3 seconden in de bucket?",opts:["Dan kan een lange speler niet steeds onder de basket wachten.", "Dan raken spelers in de verdediging minder snel moe.", "Dan heeft de scheidsrechter tijd om te fluiten.", "Dan scoort een team alleen nog van grote afstand."],a:0,p:1,ftag:'begrip',uitleg:"De regel geldt zolang je team de bal heeft op de voorhelft."},
 {id:'bb13',rtti:'T2',ld:'tijd',type:'mc',q:"Je team heeft de bal op de voorhelft. Een speler speelt de bal terug naar een medespeler op de eigen helft. Wat volgt er?",opts:["De tegenstander krijgt de bal.", "Het spel gaat gewoon door.", "Er volgt een sprongbal.", "Je team krijgt 24 nieuwe seconden."],a:0,p:1,ftag:'begrip',uitleg:"Terugspelen over de middenlijn mag niet."},
 {id:'bb14',rtti:'R',ld:'tijd',type:'mc',q:"Hoe is een officiële wedstrijd verdeeld?",opts:["in vier periodes van 10 minuten", "in twee helften van 45 minuten", "in drie periodes van 15 minuten", "in twee helften van 30 minuten"],a:0,p:1,ftag:'begrip',uitleg:"De klok stopt als de bal dood is, bijvoorbeeld bij een fout."},
 {id:'bb15',rtti:'T1',ld:'tijd',type:'mc',q:"Een team heeft de bal al 24 seconden en heeft nog niet geschoten. Wat volgt er?",opts:["De tegenstander krijgt de bal.", "Het team krijgt een vrije worp.", "Er volgt een sprongbal.", "De klok wordt even stilgezet."],a:0,p:1,ftag:'begrip',uitleg:"Het schot moet op tijd los zijn en de ring raken of erin gaan."},

 {id:'bb16',rtti:'R',ld:'fouten',type:'mc',q:"Na hoeveel persoonlijke fouten moet een speler eruit?",opts:["5", "3", "4", "10"],a:0,p:1,ftag:'begrip',uitleg:"Hij mag dan die wedstrijd niet meer meedoen."},
 {id:'bb17',rtti:'T1',ld:'fouten',type:'mc',q:"Een speler wordt geraakt tijdens een tweepuntsschot. De bal gaat toch raak. Wat krijgt hij?",opts:["2 punten en 1 vrije worp", "2 punten en 2 vrije worpen", "alleen 2 vrije worpen", "alleen 2 punten"],a:0,p:1,ftag:'begrip',uitleg:"Gaat de bal mis, dan krijgt hij 2 vrije worpen."},
 {id:'bb18',rtti:'T1',ld:'fouten',type:'mc',q:"Een speler wordt geraakt tijdens een schot van achter de driepuntslijn. Hij mist. Hoeveel vrije worpen krijgt hij?",opts:["3", "2", "1", "geen"],a:0,p:1,ftag:'begrip',uitleg:"Je krijgt er evenveel als het schot waard was."},
 {id:'bb19',rtti:'T1',ld:'fouten',type:'jo',q:"Is dit een fout van de verdediger?",rij:[["Hij slaat op de arm van de schutter.", true], ["Hij duwt een tegenstander weg.", true], ["Hij staat al stil op de looplijn van de aanvaller.", false], ["Hij tikt de bal weg zonder de speler te raken.", false]],p:4,ftag:'verwisseling',uitleg:"Je mag de weg afsnijden als je er eerst staat."},
 {id:'bb20',rtti:'T1',ld:'fouten',type:'mc',q:"Een team heeft in deze periode al vier teamfouten. Het maakt er nog een, zonder dat iemand schiet. Wat krijgt de tegenstander?",opts:["2 vrije worpen", "1 vrije worp", "alleen de bal aan de zijlijn", "3 punten"],a:0,p:1,ftag:'begrip',uitleg:"Vanaf de vijfde teamfout in een periode krijg je vrije worpen."},

 {id:'bb21',rtti:'R',ld:'samen',type:'mc',q:"Wat is spacing?",opts:["je goed over het veld verdelen", "met z’n allen om de bal staan", "zo ver mogelijk schieten", "steeds van positie blijven staan"],a:0,p:1,ftag:'begrip',uitleg:"Zo heeft de speler met de bal ruimte."},
 {id:'bb22',rtti:'T1',ld:'samen',type:'volgorde',q:"Hoe werkt ‘geef en ga’ (pass en snijd)? Zet op volgorde.",items:["je geeft een pass", "je sprint naar de basket", "je krijgt de bal terug", "je schiet vlak bij de ring"],p:2,ftag:'redenering',uitleg:"Het werkt goed als je verdediger even naar de bal kijkt."},
 {id:'bb23',rtti:'T1',ld:'samen',type:'mc',q:"Waar sta je bij mandekking?",opts:["tussen je tegenstander en de basket", "achter je tegenstander, ver van de basket", "altijd midden in de bucket", "vlak bij de speler met de bal"],a:0,p:1,ftag:'begrip',uitleg:"Je hebt een eigen tegenstander, waar hij ook loopt."},
 {id:'bb24',rtti:'T1',ld:'samen',type:'mc',q:"De balbezitter loopt langs zijn verdediger. Wat doet een andere verdediger het best?",opts:["kort in de weg stappen en daarna terug naar zijn eigen man", "bij zijn eigen man blijven en niets doen", "de balbezitter van achteren vasthouden", "naar de andere basket rennen"],a:0,p:1,ftag:'begrip',uitleg:"Dit heet helpverdediging."},
 {id:'bb25',rtti:'T1',ld:'samen',type:'mc',q:"Waarom is een pass vaak beter dan een dribbel?",opts:["Een pass is sneller dan een loper met de bal.", "Een pass mag nooit worden onderschept.", "Een pass telt als een extra punt.", "Na een pass begint de tijd opnieuw."],a:0,p:1,ftag:'begrip',uitleg:"Kijk wel of er niemand in de passlijn staat."}
 ]
});
