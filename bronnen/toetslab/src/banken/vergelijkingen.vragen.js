/* 40 TL-families. Berekeningen omvatten ook balansstappen en rekenkeuzes;
   de scheikundige formule/invullen/eenheid-route blijft elders ongewijzigd. */
(()=>{
'use strict';
const A=window.ToetslabAlgebra;
const spec=[
  ['e01','eenvoudig','mc',1,1,'T1',[2,3,4]],
  ['e02','eenvoudig','getal-exact',1,1,'T1',[2,3,4]],
  ['e03','eenvoudig','getal-exact',1,2,'T1',[2,3,4]],
  ['e04','eenvoudig','getal-exact',1,2,'T1',[2,3,4]],
  ['e05','eenvoudig','getal-exact',1,2,'T1',[2,3,4]],
  ['b01','beide','vergelijking-stappen',3,2,'T1',[2,3,4]],
  ['b02','beide','getal-exact',1,2,'T1',[2,3,4]],
  ['b03','beide','getal-exact',1,2,'T1',[2,3,4]],
  ['b04','beide','mc',1,3,'I',[3,4]],
  ['b05','beide','mc',1,2,'T2',[2,3,4]],
  ['h01','haakjes','getal-exact',1,2,'T1',[2,3,4]],
  ['h02','haakjes','getal-exact',1,2,'T1',[2,3,4]],
  ['h03','haakjes','getal-exact',1,2,'T1',[2,3,4]],
  ['h04','haakjes','getal-exact',1,3,'T2',[3,4]],
  ['h05','haakjes','vergelijking-stappen',3,3,'T2',[3,4]],
  ['h06','haakjes','mc',1,3,'T1',[2,3,4]],
  ['s01','balans','mc',1,1,'T1',[2,3,4]],
  ['s02','balans','vergelijking-stappen',3,1,'T1',[2,3,4]],
  ['s03','balans','vergelijking-stappen',3,2,'T1',[2,3,4]],
  ['s04','balans','mc',1,3,'T2',[2,3,4]],
  ['s05','balans','vergelijking-stappen',3,3,'T2',[3,4]],
  ['s06','balans','volgorde',1,1,'R',[2,3,4]],
  ['t01','tabellen','tabel',4,1,'T1',[2,3,4]],
  ['t02','tabellen','tabel',4,2,'T1',[2,3,4]],
  ['t03','tabellen','tabel',4,2,'T2',[3,4]],
  ['t04','tabellen','mc',1,3,'T2',[2,3,4]],
  ['g01','grafieken','grafiek',3,2,'T1',[2,3,4]],
  ['g02','grafieken','grafiek',3,1,'T1',[2,3,4]],
  ['g03','grafieken','grafiek',3,2,'T2',[3,4]],
  ['g04','grafieken','grafiek',3,2,'T1',[2,3,4]],
  ['p01','snijpunt','puntpaar',2,2,'T1',[2,3,4]],
  ['p02','snijpunt','puntpaar',2,3,'T2',[3,4]],
  ['p03','snijpunt','puntpaar',2,2,'T2',[3,4]],
  ['p04','snijpunt','mc',1,3,'I',[3,4]],
  ['k01','inklemmen','inklemmen',3,2,'T1',[2,3,4]],
  ['k02','inklemmen','inklemmen',3,2,'T1',[2,3,4]],
  ['k03','inklemmen','inklemmen',3,3,'T1',[3,4]],
  ['c01','context','vergelijking-stappen',3,2,'T2',[2,3,4]],
  ['c02','context','getal-exact',1,2,'T2',[2,3,4]],
  ['c03','context','mc',1,1,'R',[2,3,4]]
];
const rekenKeuze=['e01','b05','h06','s04','t04'];
const vragen=spec.map(([id,ld,type,p,moeilijkheid,rtti,jaren])=>({
  id:'vg-'+id,ld,type,p,moeilijkheid,rtti,jaren,niv:['vmbo-gt'],generatorVersie:1,
  q:'Vergelijkingen: '+id,reken:!['mc','volgorde'].includes(type)||rekenKeuze.includes(id),
  vaard:['tabellen','grafieken','snijpunt'].includes(ld)?'bron':['mc','volgorde'].includes(type)?'kennen':'rekenen',
  ftag:ld==='haakjes'?'haakjes':ld==='inklemmen'?'inklemmen':ld==='grafieken'||ld==='snijpunt'?'grafiek':'algebra',
  genereer:seed=>A.maak(id,seed),valideer:A.controleer
}));
TOETSLAB.add({id:'vergelijkingen', soorten:true,vak:'wiskunde',titel:'Vergelijkingen en formules',jaren:[2,3,4],niveaus:['vmbo-gt'],generatief:true,rekenminimum:true,
  omschrijving:'Los vergelijkingen op, vul tabellen in, teken grafieken en bepaal snijpunten. Oefen ook inklemmen en contextvragen.',
  foutsoorten:{
    algebra:{t:'Vergelijkingen vragen nog oefening',tip:'Doe aan beide kanten hetzelfde. Controleer je oplossing door invullen in beide leden. Een geldige andere route mag.'},
    haakjes:{t:'Haakjes en breuken vragen nog oefening',tip:'Vermenigvuldig iedere term tussen haakjes. Let op mintekens en vermenigvuldig bij breuken beide leden met dezelfde niet-nul noemer.'},
    grafiek:{t:'Tabellen en grafieken vragen nog oefening',tip:'Vul de horizontale waarde in de formule in. Twee punten met verschillende horizontale waarden bepalen de lijn. Bij een snijpunt kloppen beide formules.'},
    inklemmen:{t:'Inklemmen vraagt nog oefening',tip:'Bereken waarden aan beide kanten van de oplossing en verklein het interval. Let bij dalende formules op wat de uitkomsten betekenen.'}
  },
  leerdoelen:[
    {id:'eenvoudig',t:'Je kunt eenvoudige lineaire vergelijkingen oplossen.',lab:['../wiskunde/vergelijkingen/2-balans.html','Oefen de balansmethode']},
    {id:'beide',t:'Je kunt vergelijkingen met de letter aan beide kanten oplossen.',lab:['../wiskunde/vergelijkingen/4-beide-kanten.html','Oefen de letter aan beide kanten']},
    {id:'haakjes',t:'Je kunt vergelijkingen met haakjes en breuken oplossen.'},
    {id:'balans',t:'Je kunt balansbewerkingen en equivalente stappen gebruiken.',lab:['../wiskunde/vergelijkingen/balansmethode.html','Oefen balansbewerkingen']},
    {id:'tabellen',t:'Je kunt een tabel bij een formule maken.',lab:['../wiskunde/vergelijkingen/lijnen.html','Oefen formules en tabellen']},
    {id:'grafieken',t:'Je kunt een grafiek bij een formule tekenen.',lab:['../wiskunde/vergelijkingen/lijnen.html','Oefen formules en lijnen']},
    {id:'snijpunt',t:'Je kunt snijpunten bepalen.',lab:['../wiskunde/vergelijkingen/grafieken.html','Oefen grafieken en snijpunten']},
    {id:'inklemmen',t:'Je kunt een oplossing met proefwaarden inklemmen.',lab:['../wiskunde/vergelijkingen/inklemmen.html','Oefen inklemmen']},
    {id:'context',t:'Je kunt een oplossing in een context uitleggen.',lab:['../wiskunde/vergelijkingen/7-door-elkaar.html','Oefen contexten en vergelijkingen']}
  ],
  // De families hierboven en losse vragen zonder generator.
  vragen:[...vragen,
 {id:'bij1',rtti:"I",ld:"eenvoudig",type:"mc",q:"Jan kiest een getal, doet het keer 2 en telt er 6 bij op. Daarna deelt hij door 2 en trekt hij zijn eigen getal eraf. Wat komt eruit?",opts:["altijd 3", "altijd 6", "altijd 0", "dat hangt af van het gekozen getal"],a:0,uitleg:"Noem het getal x. (2x + 6) : 2 = x + 3. Trek x eraf: er blijft 3 over, bij elk getal."},
 {id:'bij2',rtti:"I",ld:"balans",type:"mc",q:"Je doet beide kanten van een vergelijking keer 0. Waarom is dat geen goede stap?",opts:["Dan staat er 0 = 0 en weet je niets meer over x.", "Dan verandert alleen het teken.", "Dan wordt x altijd 0.", "Dan moet je daarna door 2 delen."],a:0,uitleg:"De balans blijft wel in evenwicht, maar 0 = 0 klopt voor elke x. Je kunt niet meer terug naar de oude vergelijking."},
 {id:'bij3',rtti:"I",ld:"snijpunt",type:"mc",q:"Sportschool A kost € 20 inschrijfgeld en € 15 per maand. Sportschool B kost geen inschrijfgeld en € 20 per maand. De kosten zijn gelijk na 4 maanden. Je wilt een jaar sporten. Welke kies je?",opts:["A, want na 4 maanden is A goedkoper", "B, want B heeft geen inschrijfgeld", "B, want na 4 maanden is B goedkoper", "maakt niet uit, want de kosten zijn gelijk"],a:0,uitleg:"A komt er elke maand maar € 15 bij, bij B € 20. Na het snijpunt is A dus goedkoper. Na 12 maanden: A € 200 en B € 240."},
 {id:'bij4',rtti:"I",ld:"context",type:"mc",q:"Een kaars is 20 cm en wordt elk uur 3 cm korter. Lisa lost 20 − 3t = −4 op en vindt t = 8. Wat betekent dat?",opts:["Niets: een kaars kan geen −4 cm lang zijn.", "Na 8 uur is de kaars 4 cm lang.", "De kaars brandt precies 8 uur.", "Lisa heeft fout gerekend."],a:0,uitleg:"De som klopt, want 20 − 24 = −4. Maar de kaars is al na 6 uur en 40 minuten op. De formule geldt daarna niet meer."},
 {id:'bij5',rtti:"I",ld:"grafieken",type:"mc",q:"Twee rechte lijnen hebben hetzelfde snijpunt met de y-as, maar een andere helling. Hoeveel snijpunten hebben ze samen?",opts:["precies één", "geen", "twee", "dat kun je niet weten"],a:0,uitleg:"Ze snijden elkaar op de y-as. Door de andere helling lopen ze daarna uit elkaar. Ze komen elkaar dus nergens anders tegen."},
 {id:'bij6',rtti:"I",ld:"tabellen",type:"mc",q:"In een tabel staat bij x = 0, 1, 2, 3 de y-waarde 2, 5, 9, 14. Past hier een formule y = ax + b bij?",opts:["Nee, de toename is niet steeds gelijk.", "Ja, want y wordt steeds groter.", "Ja, met a = 3 en b = 2.", "Nee, want y begint niet bij 0."],a:0,uitleg:"De stappen zijn 3, 4 en 5. Bij een lineaire formule komt er bij elke stap hetzelfde bij."},
 {id:'bij7',rtti:"I",ld:"inklemmen",type:"mc",q:"Bij x = 2 is 3x + 1 kleiner dan 9. Bij x = 3 is het groter dan 9. Waarom weet je dat de oplossing van 3x + 1 = 9 tussen 2 en 3 ligt?",opts:["De lijn stijgt zonder sprong, dus ertussen komt hij langs 9.", "De oplossing is altijd een heel getal.", "2 en 3 liggen dicht bij elkaar.", "De oplossing ligt altijd precies in het midden."],a:0,uitleg:"Een lijn heeft geen gaten. Hij gaat van 7 naar 10 en komt dus ergens op 9. De oplossing is x = 8/3, en dat is niet het midden."}
 ]
});
})();
