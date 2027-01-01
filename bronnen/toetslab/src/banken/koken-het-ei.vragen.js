/* Vragenbank: Koken: het ei
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
TOETSLAB.add({
 id:'koken-het-ei', vak:'koken', titel:"Koken: het ei", jaren:[1,2,3,4], niveaus:["vmbo-gt", "havo"],
 omschrijving:"Waarom een ei hard wordt, hoe lang je het kookt en waarom eiwit gaat schuimen.",
 leerdoelen:[
  {id:'stollen',t:"Je kunt uitleggen waarom een ei hard wordt.",lab:["../koken/ei/index.html?tab=uitleg", "Oefen dit in Het ei"]},
  {id:'tijd',t:"Je kunt uitleggen hoe temperatuur en tijd het ei veranderen.",lab:["../koken/ei/index.html?tab=uitleg", "Oefen dit in Het ei"]},
  {id:'schuim',t:"Je kunt uitleggen hoe eiwitschuim ontstaat.",lab:["../koken/ei/index.html?tab=uitleg", "Oefen dit in Het ei"]},
 ],
 vragen:[
 {id:'ke01',rtti:'R',ld:'stollen',type:'mc',q:"Waaruit bestaat het wit van een ei voor het grootste deel?",opts:["water", "eiwit (proteïne)", "vet", "suiker"],a:0,p:1,ftag:'begrip',uitleg:"Het is ongeveer 90% water en 10% eiwit."},
 {id:'ke02',rtti:'T1',ld:'stollen',type:'volgorde',q:"Wat gebeurt er als je een ei kookt? Zet op volgorde.",items:["de eiwitketens zijn opgevouwen", "door warmte rollen de ketens uit", "de ketens haken aan elkaar vast", "er ontstaat een netwerk dat water vasthoudt"],p:2,ftag:'redenering',uitleg:"Dat netwerk maakt het ei stevig en wit."},
 {id:'ke03',rtti:'T1',ld:'stollen',type:'mc',q:"Waar blijft het water als een ei hard wordt?",opts:["Het zit opgesloten in het netwerk van eiwit.", "Het is helemaal verdampt door de schaal heen.", "Het is veranderd in eiwit.", "Het is naar de dooier gegaan en daar verdwenen."],a:0,p:1,ftag:'begrip',uitleg:"Denk aan een spons die water vasthoudt."},
 {id:'ke04',rtti:'T1',ld:'stollen',type:'mc',q:"Waarom wordt een hardgekookt ei niet weer vloeibaar als het afkoelt?",opts:["De ketens blijven aan elkaar vastzitten.", "Het ei is dan nog te warm van binnen.", "De schaal houdt het ei in zijn vorm.", "Het water is dan bevroren."],a:0,p:1,ftag:'begrip',uitleg:"Dit is anders dan smelten. Boter wordt na afkoelen wel weer hard."},
 {id:'ke05',rtti:'T2',ld:'stollen',type:'mc',q:"Rauwe vis wordt in limoensap wit en stevig, zonder warmte. Wat is de beste verklaring?",opts:["Zuur laat de eiwitketens ook uitrollen.", "Limoensap is warmer dan de vis.", "De vis neemt de witte kleur van het sap over.", "Het zuur maakt alle bacteriën onschadelijk."],a:0,p:1,ftag:'begrip',uitleg:"Veilig is de vis daarmee nog niet: bacteriën kunnen blijven leven."},

 {id:'ke06',rtti:'R',ld:'tijd',type:'mc',q:"Wat wordt bij het koken als laatste warm?",opts:["het midden van de dooier", "de schaal", "het wit vlak onder de schaal", "de buitenkant van de dooier"],a:0,p:1,ftag:'begrip',uitleg:"De warmte komt van buiten en moet naar binnen."},
 {id:'ke07',rtti:'T1',ld:'tijd',type:'mc',q:"Waarom is bij een zachtgekookt ei het wit al stevig en de dooier nog zacht?",opts:["De dooier is nog niet warm genoeg geworden.", "De dooier bevat helemaal geen eiwit.", "De dooier kan door het vet nooit hard worden.", "De dooier is door de schaal beschermd."],a:0,p:1,ftag:'begrip',uitleg:"Kook je langer, dan stolt ook de dooier."},
 {id:'ke08',rtti:'T1',ld:'tijd',type:'mc',q:"Je legt een gekookt ei meteen in koud water. Waarom?",opts:["Dan gaart het niet verder door.", "Dan wordt de dooier juist zachter.", "Dan verdwijnt het water uit het wit.", "Dan komen er meer voedingsstoffen in."],a:0,p:1,ftag:'begrip',uitleg:"Binnenin is het ei nog heet. Zonder koud water gaart het door."},
 {id:'ke09',rtti:'T1',ld:'tijd',type:'mc',q:"Soms zit er een grijsgroene rand om de dooier. Waardoor komt dat?",opts:["Het ei is lang verhit: ijzer en zwavel vormden een nieuwe stof.", "Het ei is bedorven: er groeit een schimmel om de dooier heen.", "Het ei is te kort gekookt: de dooier is nog half rauw.", "De kip heeft te veel groen gras gegeten."],a:0,p:1,ftag:'begrip',uitleg:"Die stof heet ijzersulfide. Het ziet er minder mooi uit, maar je kunt het eten."},
 {id:'ke10',rtti:'T1',ld:'tijd',type:'mc',q:"Een struisvogelei is veel groter dan een kippenei. Waarom moet je het veel langer koken?",opts:["De warmte moet een langere weg naar het midden.", "Het water kookt bij een groot ei minder heet.", "In een struisvogelei zit geen eiwit.", "De schaal houdt alle warmte tegen."],a:0,p:1,ftag:'begrip',uitleg:"Het midden wordt altijd als laatste warm."},

 {id:'ke11',rtti:'R',ld:'schuim',type:'mc',q:"Wat klop je in eiwit om schuim te maken?",opts:["lucht", "water", "suiker", "vet"],a:0,p:1,ftag:'begrip',uitleg:"Eiwitketens gaan om de luchtbellen zitten en houden ze vast."},
 {id:'ke12',rtti:'T1',ld:'schuim',type:'mc',q:"Waarom mag er geen dooier bij als je eiwit klopt?",opts:["Het vet uit de dooier maakt het schuim slap.", "De kleur van de dooier maakt het schuim geel.", "De dooier maakt het eiwit te zuur.", "De dooier laat het eiwit meteen stollen."],a:0,p:1,ftag:'begrip',uitleg:"Vet dringt tussen de eiwitketens rond de luchtbellen."},
 {id:'ke13',rtti:'T1',ld:'schuim',type:'mc',q:"Waardoor zakt eiwitschuim in als je veel te lang klopt?",opts:["De ketens trekken te strak samen en laten vocht los.", "De lucht in de kom is na een tijdje helemaal op.", "Het eiwit wordt door het kloppen te koud.", "De ketens vouwen zich weer netjes op zoals in het begin."],a:0,p:1,ftag:'begrip',uitleg:"Het schuim wordt dan korrelig."},
 {id:'ke14',rtti:'T2',ld:'schuim',type:'open',q:"Je kom is niet goed schoon: er zit nog een beetje olie in. Voorspel wat er gebeurt als je hierin eiwit klopt en leg het uit.",model:"Het schuim wordt niet stevig. De olie is vet en dringt tussen de eiwitketens die de luchtbellen moeten vasthouden.",punten:[["Het schuim blijft slap of zakt in.", 1], ["Vet verstoort het laagje eiwit om de luchtbellen.", 1]],p:2,ftag:'redenering',uitleg:"Gebruik dus een schone, vetvrije kom."},
 {id:'ke15',rtti:'T1',ld:'schuim',type:'volgorde',q:"Hoe wordt eiwit schuim? Zet op volgorde.",items:["je klopt lucht in het eiwit", "eiwitketens rollen uit", "de ketens gaan om de luchtbellen zitten", "het schuim wordt stevig"],p:2,ftag:'redenering',uitleg:"In de oven stolt het eiwit. Zo wordt een meringue hard."}
 ]
});
