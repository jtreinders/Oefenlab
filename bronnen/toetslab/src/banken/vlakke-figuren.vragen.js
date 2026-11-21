/* 36 parametrische families, afzonderlijk gecontroleerd uit coördinaten.
   Alleen deze bank kiest de nieuwe generatie-, leerjaar- en moeilijkheidsroute. */
(()=>{
'use strict';
const M=window.ToetslabMeetkunde;
const spec=[
  // id, leerdoel, type, punten, moeilijkheid, RTTI, leerjaren
  ['v01','namen','mc',1,1,'R',[2,3,4]],
  ['v02','namen','mc',1,1,'R',[2,3,4]],
  ['v03','namen','mm',3,1,'R',[2,3,4]],
  ['v04','namen','jo',3,2,'R',[2,3,4]],
  ['v05','namen','mc',1,1,'R',[2,3,4]],
  ['v06','namen','mc',1,1,'R',[2,3,4]],
  ['h01','hoeken','getal',1,1,'T1',[2,3,4]],
  ['h02','hoeken','getal',1,2,'T1',[2,3,4]],
  ['h03','hoeken','getal',1,1,'T1',[2,3,4]],
  ['h04','hoeken','getal',1,2,'T1',[2,3,4]],
  ['h05','hoeken','getal',1,2,'T1',[2,3,4]],
  ['h06','hoeken','mc',1,1,'R',[2,3,4]],
  ['h07','hoeken','mc',1,1,'R',[2,3,4]],
  ['h08','hoeken','open',2,3,'I',[2,3,4]],
  ['o01','maten','bereken',3,1,'T1',[2,3,4]],
  ['o02','maten','bereken',3,1,'T1',[2,3,4]],
  ['o03','maten','bereken',3,1,'T1',[2,3,4]],
  ['o04','maten','bereken',3,2,'T1',[2,3,4]],
  ['o05','maten','bereken',3,2,'T1',[2,3,4]],
  ['o06','maten','getal',2,2,'T1',[2,3,4]],
  ['o07','maten','getal',2,2,'T1',[2,3,4]],
  ['o08','maten','bereken',3,2,'T1',[2,3,4]],
  ['s01','samen','getal',2,2,'T2',[2,3,4]],
  ['s02','samen','getal',2,3,'T2',[3,4]],
  ['s03','samen','getal',2,2,'T2',[2,3,4]],
  ['s04','samen','getal',2,2,'T2',[2,3,4]],
  ['s05','samen','open',2,3,'I',[3,4]],
  ['m01','ontbreekt','getal',2,2,'T1',[2,3,4]],
  ['m02','ontbreekt','getal',2,2,'T1',[2,3,4]],
  ['m03','ontbreekt','getal',2,3,'T2',[3,4]],
  ['m04','ontbreekt','getal',2,2,'T2',[2,3,4]],
  ['m05','ontbreekt','getal',2,2,'T2',[2,3,4]],
  ['k01','schaal','getal',2,2,'T1',[2,3,4]],
  ['k02','schaal','getal',2,2,'T2',[2,3,4]],
  ['k03','schaal','mc',1,3,'I',[3,4]],
  ['k04','schaal','getal',2,3,'I',[3,4]]
];
const vragen=spec.map(([id,ld,type,p,moeilijkheid,rtti,jaren])=>({
  id:'vf-'+id,ld,type,p,moeilijkheid,rtti,jaren,niv:['vmbo-gt'],generatorVersie:M.versie,
  q:'Vlakke figuren: '+id,
  vaard:type==='open'?'uitleggen':['getal','bereken'].includes(type)?'rekenen':'kennen',
  ftag:ld==='hoeken'?'meetkunde':ld==='schaal'?'schaalfactor':ld==='namen'?'eigenschappen':'oppervlakte-omtrek',
  genereer:seed=>M.maak(id,seed),valideer:M.controleer
}));
TOETSLAB.add({id:'vlakke-figuren',vak:'wiskunde',titel:'Vlakke figuren',jaren:[2,3,4],niveaus:['vmbo-gt'],generatief:true,
  omschrijving:'Herken figuren en reken met hoeken, omtrek, oppervlakte en schaal. Elke nieuwe toets heeft nieuwe gegevens. Gebruik de gegeven maten; meet niet op het scherm.',
  foutsoorten:{
    meetkunde:{t:'Hoeken en symmetrie vragen nog oefening',tip:'Zoek eerst de bekende hoeken en eigenschappen. Een driehoek heeft samen 180°, een vierhoek 360°.'},
    schaalfactor:{t:'Je verwisselt lengte- en oppervlaktefactor',tip:'Lengtes en omtrekken veranderen met factor k. Oppervlakten veranderen met k × k. Zet schaalmaten eerst in dezelfde eenheid.'},
    eigenschappen:{t:'Je verwisselt eigenschappen van figuren',tip:'Let op rechte hoeken, gelijke zijden en evenwijdige zijden. Kies bij namen de meest specifieke naam.'},
    'oppervlakte-omtrek':{t:'Omtrek, oppervlakte en afmetingen vragen nog oefening',tip:'Omtrek is de lengte van de buitenrand. Oppervlakte is de grootte van het vlak. Kijk of je cm of cm² nodig hebt.'}
  },
  leerdoelen:[
    {id:'namen',t:'Je kunt vlakke figuren herkennen en hun eigenschappen noemen.',lab:['../wiskunde/vlakke-figuren/namen.html','Oefen namen en eigenschappen']},
    {id:'hoeken',t:'Je kunt hoeken berekenen en evenwijdigheid en symmetrie gebruiken.',lab:['../wiskunde/vlakke-figuren/hoeken-vierhoek.html','Oefen hoeken en eigenschappen']},
    {id:'maten',rekenminimum:true,t:'Je kunt omtrek en oppervlakte berekenen.'},
    {id:'samen',t:'Je kunt rekenen met samengestelde figuren.'},
    {id:'ontbreekt',t:'Je kunt ontbrekende afmetingen berekenen.'},
    {id:'schaal',t:'Je kunt rekenen met schaal en vergrotingsfactor.'}
  ],vragen
});
})();
