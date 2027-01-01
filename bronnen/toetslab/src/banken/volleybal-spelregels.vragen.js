/* Vragenbank: Volleybal: spelregels en samenspel
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
TOETSLAB.add({
 id:'volleybal-spelregels', vak:'lichamelijke-opvoeding', titel:"Volleybal: spelregels en samenspel", jaren:[1,2,3,4], niveaus:["vmbo-bk", "vmbo-gt", "havo"],
 omschrijving:"Veld, punten, doordraaien, drie keer spelen, blok en opbouw.",
 leerdoelen:[
  {id:'veld',t:"Je kent het veld en de posities.",lab:["../lo/volleybal/index.html", "Oefen dit in Volleybal"]},
  {id:'punt',t:"Je weet hoe je punten scoort en wanneer je doordraait.",lab:["../lo/volleybal/index.html", "Oefen dit in Volleybal"]},
  {id:'spelen',t:"Je kent de regels voor het spelen van de bal.",lab:["../lo/volleybal/index.html", "Oefen dit in Volleybal"]},
  {id:'net',t:"Je kent de regels voor blok en aanval.",lab:["../lo/volleybal/index.html", "Oefen dit in Volleybal"]},
  {id:'opbouw',t:"Je kunt een aanval opbouwen.",lab:["../lo/volleybal/index.html", "Oefen dit in Volleybal"]},
 ],
 vragen:[
 {id:'vo01',rtti:'R',ld:'veld',type:'getal',q:"Met hoeveel spelers staat een volleybalteam in het veld?",a:6,tol:0,eenheid:"spelers",p:1,uitleg:"Drie spelers staan voor en drie achter."},
 {id:'vo02',rtti:'R',ld:'veld',type:'mc',q:"De bal valt precies op de zijlijn. Wat is juist?",opts:["De bal is in.", "De bal is uit.", "De rally wordt overgespeeld.", "De scheidsrechter mag kiezen."],a:0,p:1,ftag:'begrip',uitleg:"De lijnen horen bij het veld."},
 {id:'vo03',rtti:'R',ld:'veld',type:'mc',q:"Waar staat de speler op positie 1?",opts:["rechtsachter", "linksvoor", "middenvoor", "linksachter"],a:0,p:1,ftag:'begrip',uitleg:"De speler op positie 1 slaat op."},
 {id:'vo04',rtti:'T1',ld:'veld',type:'mc',q:"Welke posities staan voor bij het net?",opts:["2, 3 en 4", "1, 2 en 3", "4, 5 en 6", "1, 5 en 6"],a:0,p:1,ftag:'begrip',uitleg:"De posities 1, 5 en 6 staan achter."},
 {id:'vo05',rtti:'R',ld:'veld',type:'mc',q:"Hoe heet de lijn op 3 meter van het net?",opts:["de aanvalslijn", "de achterlijn", "de middenlijn", "de zijlijn"],a:0,p:1,ftag:'begrip',uitleg:"Achterspelers moeten achter deze lijn afzetten als ze de bal boven het net slaan."},

 {id:'vo06',rtti:'R',ld:'punt',type:'mc',q:"Wie krijgt een punt na een rally?",opts:["het team dat de rally wint", "alleen het team dat opsloeg", "alleen het team dat ontving", "het team met de meeste spelers voor"],a:0,p:1,ftag:'begrip',uitleg:"Dit heet rally point: elke rally levert een punt op."},
 {id:'vo07',rtti:'T1',ld:'punt',type:'mc',q:"In de eerste set staat het 25–24. Is de set klaar?",opts:["Nee, je moet 2 punten verschil hebben.", "Ja, want een team heeft 25 punten.", "Nee, want een set gaat tot 30.", "Ja, want het is de eerste set."],a:0,p:1,ftag:'begrip',uitleg:"Je speelt door tot iemand twee punten voorstaat."},
 {id:'vo08',rtti:'R',ld:'punt',type:'mc',q:"Wanneer draait een team door?",opts:["als het de opslag terugwint", "na elk punt dat het maakt", "na elke fout die het maakt", "als de set halverwege is"],a:0,p:1,ftag:'begrip',uitleg:"Win je de rally na je eigen opslag, dan blijft dezelfde speler opslaan."},
 {id:'vo09',rtti:'T1',ld:'punt',type:'mc',q:"In welke richting draai je door en wie slaat daarna op?",opts:["met de klok mee; de speler van positie 2", "met de klok mee; de speler van positie 6", "tegen de klok in; de speler van positie 2", "tegen de klok in; de speler van positie 6"],a:0,p:1,ftag:'begrip',uitleg:"Van positie 2 ga je naar 1, de plek van de opslag."},
 {id:'vo10',rtti:'T1',ld:'punt',type:'getal',q:"Hoeveel gewonnen sets heb je nodig om een wedstrijd met hoogstens vijf sets te winnen?",a:3,tol:0,eenheid:"sets",p:2,uitleg:"De vijfde set gaat tot 15 punten, met 2 punten verschil."},

 {id:'vo11',rtti:'R',ld:'spelen',type:'getal',q:"Hoe vaak mag een team de bal hoogstens spelen voordat hij over het net moet? Een blok telt niet mee.",a:3,tol:0,eenheid:"keer",p:1,uitleg:"Meestal gebruik je die voor pass, set-up en aanval."},
 {id:'vo12',rtti:'T1',ld:'spelen',type:'jo',q:"Is dit een fout?",rij:[["Je vangt de bal even en gooit hem door.", true], ["Je speelt de set-up twee keer achter elkaar.", true], ["Je raakt de bal met je voet.", false], ["Je slaat de bal in één keer over het net.", false]],p:4,ftag:'verwisseling',uitleg:"De bal mag elk deel van je lichaam raken, maar niet stilliggen."},
 {id:'vo13',rtti:'T1',ld:'spelen',type:'mc',q:"Je raakt het net tussen de antennes terwijl je de bal slaat. Wat gebeurt er?",opts:["De tegenstander krijgt een punt.", "Het spel gaat gewoon door.", "Jouw team krijgt nog een kans.", "De opslag wordt overgedaan."],a:0,p:1,ftag:'begrip',uitleg:"Het net raken tijdens het spelen van de bal is een fout."},
 {id:'vo14',rtti:'T1',ld:'spelen',type:'mc',q:"Waarvoor zijn de antennes op het net?",opts:["De bal moet ertussendoor over het net.", "Ze meten hoe hard de bal gaat.", "Ze geven aan waar het blok moet staan.", "Ze houden het net op de juiste hoogte."],a:0,p:1,ftag:'begrip',uitleg:"Raakt de bal een antenne, dan is hij uit."},
 {id:'vo15',rtti:'T1',ld:'spelen',type:'mc',q:"Een speler raakt de bal in het blok. Daarna speelt hij de bal meteen nog een keer. Mag dat?",opts:["Ja, een blokaanraking telt niet mee.", "Nee, je mag de bal nooit twee keer raken.", "Nee, een andere speler moet de bal spelen.", "Ja, maar alleen met zijn voet."],a:0,p:1,ftag:'begrip',uitleg:"Zonder blok zou dit een dubbele aanraking zijn."},

 {id:'vo16',rtti:'R',ld:'net',type:'mc',q:"Wie mogen er blokken?",opts:["alleen de voorspelers", "alleen de achterspelers", "alle zes de spelers", "alleen de spelverdeler"],a:0,p:1,ftag:'begrip',uitleg:"Dat zijn de spelers op positie 2, 3 en 4."},
 {id:'vo17',rtti:'T1',ld:'net',type:'mc',q:"Jouw team raakt de bal in het blok. Hoe vaak mag je team de bal daarna nog spelen?",opts:["drie keer", "twee keer", "één keer", "niet meer"],a:0,p:1,ftag:'begrip',uitleg:"Een blokaanraking telt niet mee."},
 {id:'vo18',rtti:'T2',ld:'net',type:'mc',q:"Een achterspeler springt vóór de 3-meterlijn en slaat de bal boven de netrand over het net. Wat is juist?",opts:["Fout: hij moet achter de lijn afzetten.", "Goed: een achterspeler mag overal smashen.", "Fout: een achterspeler mag de bal nooit overspelen.", "Goed: de regel geldt alleen voor het blok."],a:0,p:1,ftag:'begrip',uitleg:"Na de afzet mag hij wel voor de lijn landen."},
 {id:'vo19',rtti:'T1',ld:'net',type:'mc',q:"Je landt na een smash met je voet half op de middenlijn. Wat is juist?",opts:["Goed, een deel van je voet is nog op de lijn.", "Fout, je mag de middenlijn nooit raken.", "Goed, je mag helemaal in het andere veld staan.", "Fout, na een smash moet je achter de 3-meterlijn landen."],a:0,p:1,ftag:'begrip',uitleg:"Staat je hele voet over de lijn, dan is het wel fout."},
 {id:'vo20',rtti:'R',ld:'net',type:'mc',q:"Wat is een smash?",opts:["een harde aanval van boven over het net", "een zachte eerste bal naar de spelverdeler", "een bal die je bij het net tegenhoudt", "een opslag van achter de achterlijn"],a:0,p:1,ftag:'begrip',uitleg:"De zachte bal naar de spelverdeler is de pass."},

 {id:'vo21',rtti:'R',ld:'opbouw',type:'volgorde',q:"Zet de opbouw van een aanval op volgorde.",items:["de tegenstander slaat op", "een speler geeft de pass", "de spelverdeler geeft de set-up", "een aanvaller smasht"],p:2,ftag:'redenering',uitleg:"Zo gebruik je de drie aanrakingen het best."},
 {id:'vo22',rtti:'T1',ld:'opbouw',type:'mc',q:"Waar speel je de eerste bal het liefst naartoe?",opts:["hoog naar het midden bij het net", "laag over het net naar de tegenstander", "hard naar de achterlijn", "naar de speler op positie 1"],a:0,p:1,ftag:'begrip',uitleg:"Daar staat de spelverdeler. Een hoge bal geeft tijd."},
 {id:'vo23',rtti:'T1',ld:'opbouw',type:'mc',q:"De bal valt precies tussen jou en een medespeler. Wat is het handigst?",opts:["op tijd hard ‘Ik!’ roepen en gaan", "wachten wat de ander doet", "allebei tegelijk naar de bal springen", "de bal laten vallen en doordraaien"],a:0,p:1,ftag:'begrip',uitleg:"Duidelijk roepen voorkomt botsingen en misverstanden."},
 {id:'vo24',rtti:'T1',ld:'opbouw',type:'mc',q:"Waarom is een hoge pass handig?",opts:["De spelverdeler heeft meer tijd.", "De tegenstander mag dan niet blokken.", "De bal telt dan niet als aanraking.", "De bal kan dan niet uitgaan."],a:0,p:1,ftag:'begrip',uitleg:"Zo kan de spelverdeler goed onder de bal komen."},
 {id:'vo25',rtti:'T1',ld:'opbouw',type:'mc',q:"Hoe sta je klaar om een smash te verdedigen?",opts:["laag, met je gewicht op je voorvoeten", "rechtop, met je handen in je zij", "op één been, met je armen omhoog", "met je rug naar het net"],a:0,p:1,ftag:'begrip',uitleg:"Zo kun je snel naar voren of opzij bewegen."}
 ]
});
