/* 40 TL-families. Berekeningen omvatten ook balansstappen en rekenkeuzes;
   de scheikundige formule/invullen/eenheid-route blijft elders ongewijzigd. */
(()=>{
'use strict';
const A=window.ToetslabAlgebra;
const spec=[
  ['e01','eenvoudig','mc',1,1,'R',[2,3,4]],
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
  ['h06','haakjes','mc',1,3,'I',[2,3,4]],
  ['s01','balans','mc',1,1,'R',[2,3,4]],
  ['s02','balans','vergelijking-stappen',3,1,'T1',[2,3,4]],
  ['s03','balans','vergelijking-stappen',3,2,'T1',[2,3,4]],
  ['s04','balans','mc',1,3,'I',[2,3,4]],
  ['s05','balans','vergelijking-stappen',3,3,'T2',[3,4]],
  ['s06','balans','volgorde',1,1,'R',[2,3,4]],
  ['t01','tabellen','tabel',4,1,'T1',[2,3,4]],
  ['t02','tabellen','tabel',4,2,'T1',[2,3,4]],
  ['t03','tabellen','tabel',4,2,'T2',[3,4]],
  ['t04','tabellen','mc',1,3,'I',[2,3,4]],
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
  ['k03','inklemmen','inklemmen',3,3,'I',[3,4]],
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
TOETSLAB.add({id:'vergelijkingen',vak:'wiskunde',titel:'Vergelijkingen en formules',jaren:[2,3,4],niveaus:['vmbo-gt'],generatief:true,rekenminimum:true,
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
  ],vragen
});
})();
