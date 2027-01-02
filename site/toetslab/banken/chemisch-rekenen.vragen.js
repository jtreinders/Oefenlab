/* Chemisch rekenen · NaSk2 vmbo-TL 3–4 · hoort bij het Chemisch Rekenlab
   Eigen vragen. Atoommassa's met 1 decimaal, zoals Binas vmbo-KGT tabel 33.
   Rekenen met de verhoudingstabel via 1 (werkwijze van JT): : getal uit de eerste kolom, × getal uit de derde kolom.
   Velden: zie banken/LEESMIJ.txt. */
(()=>{
'use strict';
const tl=['vmbo-gt'];
const jaren=[3,4];
const lab=onderdeel=>[`../scheikunde/chemisch-rekenlab/index.html?tab=uitleg&onderdeel=${onderdeel}`,'Oefen dit bij Chemisch rekenen'];
const leerdoelen=[
  {id:'molmassa', t:'Je kunt een molecuulmassa of formulemassa berekenen met de atoommassa’s uit Binas.'},
  {id:'massaprocent', t:'Je kunt rekenen met het massapercentage van een stof in een mengsel.'},
  {id:'volprocent', t:'Je kunt rekenen met het volumepercentage van een stof in een mengsel.'},
  {id:'verhouding', t:'Je kunt uit een kloppende reactievergelijking de massaverhouding bepalen.'},
  {id:'tabel', t:'Je kunt met een verhoudingstabel via 1 de massa van een stof bij een reactie uitrekenen.'},
  {id:'overmaat', t:'Je kunt bepalen welke stof opraakt en daarmee het product of het overschot uitrekenen.'},
  {id:'aanpak', t:'Je kunt bij een rekenopgave kiezen welke aanpak past en welke gegevens je nodig hebt.'},
].map((ld,i)=>({...ld,lab:lab([1,5,6,2,3,4,7][i])}));

const tiende={dec:1,tol:0.050000001};
const u={eenheid:'u',eenheidConversies:{u:1}};
const g={eenheid:'g',eenheidConversies:{mg:0.001,g:1,kg:1000}};
const mL={eenheid:'mL',eenheidConversies:{mL:1,L:1000}};
const L={eenheid:'L',eenheidConversies:{mL:0.001,L:1}};
const procent={eenheid:'%',eenheidConversies:{'%':1}};

const molmassa=[
  {id:'cr-m-co2',type:'getal',rtti:'R',...u,...tiende,a:44.0,
    q:'Bereken de molecuulmassa van CO₂. Gebruik C = 12,0 u en O = 16,0 u.',
    fouten:[[28,'Tel twee O-atomen mee: 12,0 + 2 × 16,0.']],uitleg:'12,0 + 2 × 16,0 = 44,0 u.'},
  {id:'cr-m-ethanol',type:'getal',rtti:'T1',...u,...tiende,a:46.0,
    q:'Bereken de molecuulmassa van ethanol, C₂H₆O. Gebruik C = 12,0 u, H = 1,0 u en O = 16,0 u.',
    fouten:[[29,'Let op de aantallen: 2 C, 6 H en 1 O.']],uitleg:'2 × 12,0 + 6 × 1,0 + 16,0 = 46,0 u.'},
  {id:'cr-m-mgo',type:'getal',rtti:'R',...u,...tiende,a:40.3,
    q:'MgO is een zout. Bereken de formulemassa van MgO. Gebruik Mg = 24,3 u en O = 16,0 u.',
    fouten:[[80.6,'Bereken de massa van één formule-eenheid.']],uitleg:'De formule MgO staat voor één Mg en één O. 24,3 + 16,0 = 40,3 u.'},
  {id:'cr-m-binas',type:'mc',rtti:'R',ftag:'begrip',
    q:'Waar zoek je de atoommassa van zwavel op?',
    opts:['in Binas: de lijst van atoomsoorten of het periodiek systeem','in de reactievergelijking','op de verpakking van de stof','in de tabel met dichtheden'],a:0,
    uitleg:'De atoommassa’s staan in Binas, in de lijst van atoomsoorten (tabel 33) en in het periodiek systeem (tabel 34).'},
];
const massaprocent=[
  {id:'cr-mp-limonade',type:'getal',rtti:'T1',...procent,...tiende,a:8,
    q:'In 500 g limonade zit 40 g suiker. Bereken het massapercentage suiker.',
    fouten:[[0.08,'Vergeet × 100 niet.'],[1250,'Het is deel : geheel × 100, niet andersom.']],uitleg:'40 : 500 × 100 = 8,0 %.'},
  {id:'cr-mp-kaas',type:'getal',rtti:'T1',...g,...tiende,a:75,
    q:'Kaas bevat 30 massa% vet. Hoeveel gram vet zit er in 250 g kaas?',
    fouten:[[7500,'Deel nog door 100: 100 % hoort bij de hele kaas.']],uitleg:'Via 1: 30 : 100 × 250 = 75 g.'},
  {id:'cr-mp-zeewater',type:'getal',rtti:'T2',...g,...tiende,a:400,
    q:'Zeewater bevat 3,5 massa% zout. Hoeveel gram zeewater bevat 14 g zout?',
    fouten:[[0.49,'Je zoekt het geheel (100 %): 14 : 3,5 × 100.']],uitleg:'3,5 % hoort bij 14 g. 100 % hoort bij 14 : 3,5 × 100 = 400 g.'},
  {id:'cr-mp-geheel',type:'mc',rtti:'R',ftag:'begrip',
    q:'Wat is bij een massapercentage altijd 100 %?',
    opts:['de massa van het hele mengsel','de massa van de stof die je zoekt','de massa van het water','de massa van de verpakking'],a:0,
    uitleg:'Het hele mengsel is het geheel: 100 %. De stof is een deel ervan.'},
];
const volprocent=[
  {id:'cr-vp-bier',type:'getal',rtti:'T1',...mL,...tiende,a:16.5,
    q:'Een flesje bier van 330 mL bevat 5,0 vol% alcohol. Hoeveel mL alcohol zit erin?',
    fouten:[[1650,'Deel nog door 100.']],uitleg:'5,0 : 100 × 330 = 16,5 mL.'},
  {id:'cr-vp-wijn',type:'getal',rtti:'T1',...procent,...tiende,a:12,
    q:'In 750 mL wijn zit 90 mL alcohol. Bereken het volumepercentage alcohol.',
    fouten:[[0.12,'Vergeet × 100 niet.']],uitleg:'90 : 750 × 100 = 12 %.'},
  {id:'cr-vp-lucht',type:'getal',rtti:'T1',...L,...tiende,a:10.5,
    q:'Lucht bevat 21 vol% zuurstof. Hoeveel liter zuurstof zit er in 50 L lucht?',
    fouten:[[1050,'Deel nog door 100.']],uitleg:'21 : 100 × 50 = 10,5 L.'},
  {id:'cr-vp-geheel',type:'getal',rtti:'T2',...L,...tiende,a:40,
    q:'Lucht bestaat voor 21 vol% uit zuurstof. Hoeveel liter lucht bevat 8,4 L zuurstof?',
    fouten:[[1.764,'Je zoekt het hele volume. Dat hoort bij 100 %.']],uitleg:'21 % hoort bij 8,4 L. Dus 100 % hoort bij 8,4 : 21 × 100 = 40 L.'},
  {id:'cr-vp-wanneer',type:'mc',rtti:'R',ftag:'begrip',
    q:'Wanneer reken je met een volumepercentage in plaats van een massapercentage?',
    opts:['als de hoeveelheden als volume (mL of L) gegeven zijn','als er een reactie plaatsvindt','als de stof een vaste stof is','altijd als er water in zit'],a:0,
    uitleg:'Een volumepercentage gaat over volumes, bijvoorbeeld alcohol in bier of zuurstof in lucht.'},
];
const verhouding=[
  {id:'cr-v-mgo',type:'getal',rtti:'R',...u,...tiende,a:80.6,
    q:'2 Mg + O₂ → 2 MgO. Gebruik Mg = 24,3 u en O = 16,0 u. Wat zet je bij MgO in de eerste kolom van de verhoudingstabel?',
    fouten:[[40.3,'Vermenigvuldig met het getal vóór de formule: 2 × 40,3.']],uitleg:'2 × (24,3 + 16,0) = 80,6.'},
  {id:'cr-v-h2o2',type:'mc',rtti:'T1',ftag:'rekenen',
    q:'2 H₂ + O₂ → 2 H₂O. Welke verhouding H₂ : O₂ klopt? Gebruik H = 1,0 u en O = 16,0 u.',
    opts:['4,0 : 32,0','2,0 : 32,0','2,0 : 16,0','4,0 : 16,0'],a:0,
    uitleg:'2 H₂ = 2 × 2,0 = 4,0. O₂ = 2 × 16,0 = 32,0.'},
  {id:'cr-v-kolom',type:'mc',rtti:'R',ftag:'begrip',
    q:'Wat zet je in de eerste kolom van de verhoudingstabel?',
    opts:['de verhouding: getal vóór de formule × massa per deeltje','de echte massa uit de opgave','het getal 1','het antwoord'],a:0,
    uitleg:'De eerste kolom is de verhouding waarin de stoffen reageren. De echte massa komt in de laatste kolom.'},
];
const tabel=[
  {id:'cr-t-mgo',type:'getal',rtti:'R',...g,...tiende,a:19.9,
    q:'2 Mg + O₂ → 2 MgO. De verhouding Mg : MgO is 48,6 : 80,6. Hoeveel gram MgO ontstaat uit 12,0 g Mg?',
    fouten:[[7.2,'Controleer of de gegeven massa in de juiste rij staat. 12,0 g hoort in de rij van Mg.']],uitleg:'Via 1: 80,6 : 48,6 × 12,0 = 19,9 g.'},
  {id:'cr-t-co2',type:'getal',rtti:'T1',...g,...tiende,a:16,
    q:'C + O₂ → CO₂. De verhouding C : O₂ is 12,0 : 32,0. Hoeveel gram zuurstof is er nodig voor de verbranding van 6,0 g koolstof?',
    fouten:[[2.25,'Controleer of de gegeven massa in de juiste rij staat.']],uitleg:'32,0 : 12,0 × 6,0 = 16 g.'},
  {id:'cr-t-pijlen',type:'mc',rtti:'R',ftag:'begrip',
    q:'In de rij van Mg staat 48,6 → 1 → 12,0. Welke pijlen zet je in de rij van MgO?',
    opts:[': 48,6 en × 12,0',': 80,6 en × 12,0',': 48,6 en × 80,6',': 12,0 en × 48,6'],a:0,
    uitleg:'In elke rij gebruik je dezelfde pijlen: : 48,6 en × 12,0.'},
  {id:'cr-t-ch4',type:'getal',rtti:'T2',...g,...tiende,a:18,
    q:'CH₄ + 2 O₂ → CO₂ + 2 H₂O. De verhouding CH₄ : H₂O is 16,0 : 36,0. Hoeveel gram water ontstaat bij de verbranding van 8,0 g methaan?',
    fouten:[[9,'Vergeet het getal 2 vóór H₂O niet: 2 × 18,0 = 36,0.']],uitleg:'36,0 : 16,0 × 8,0 = 18 g.'},
];
const overmaat=[
  {id:'cr-o-welke',type:'mc',rtti:'T1',ftag:'begrip',
    q:'Je laat 12 g magnesium reageren met 6 g zuurstof. Voor 12 g magnesium is 7,9 g zuurstof nodig. Welke stof raakt op?',
    opts:['zuurstof','magnesium','allebei','geen van beide'],a:0,
    uitleg:'Er is minder zuurstof dan nodig (6 g in plaats van 7,9 g). Zuurstof is in ondermaat.'},
  {id:'cr-o-mgo',type:'getal',rtti:'T2',...g,...tiende,a:15.1,
    q:'Je laat 12 g magnesium reageren met 6 g zuurstof (2 Mg + O₂ → 2 MgO). Zuurstof raakt op. De verhouding O₂ : MgO is 32,0 : 80,6. Hoeveel gram MgO ontstaat er?',
    fouten:[[19.9,'Dit past bij rekenen met magnesium. Zuurstof raakt als eerste op.'],[18,'Massa’s optellen mag alleen als alles reageert.']],uitleg:'80,6 : 32,0 × 6 = 15,1 g.'},
  {id:'cr-o-rest',type:'getal',rtti:'T2',...g,...tiende,a:8,
    q:'Je begint met 12 g koolstof en 40 g zuurstof. Voor 12 g koolstof is 32 g zuurstof nodig. Hoeveel gram zuurstof blijft over?',
    fouten:[[32,'Dit past bij de massa die reageert. Trek het af van wat er was.']],uitleg:'40 − 32 = 8 g zuurstof blijft over.'},
  {id:'cr-o-verder',type:'mc',rtti:'R',ftag:'begrip',
    q:'Met welke stof reken je verder als je weet welke stof in overmaat is?',
    opts:['met de stof die opraakt (ondermaat)','met de stof die overblijft (overmaat)','met de stof met de grootste massa','met het reactieproduct'],a:0,
    uitleg:'Van de stof in overmaat reageert niet alles. De stof die opraakt bepaalt hoeveel product ontstaat.'},
];
const aanpak=[
  {id:'cr-a-limonade',type:'mc',rtti:'T1',ftag:'begrip',
    q:'“Hoeveel gram suiker zit er in 400 g limonade met 9 massa% suiker?” Welke aanpak past?',
    opts:['massapercentage','verhoudingstabel bij een reactie','overmaat en ondermaat','volumepercentage'],a:0,
    uitleg:'Een stof in een mengsel, met massa’s en een percentage: massapercentage.'},
  {id:'cr-a-zink',type:'mc',rtti:'T1',ftag:'begrip',
    q:'“Je mengt 10 g zink en 10 g zwavel en laat het mengsel reageren. Hoeveel gram zinksulfide ontstaat er?” Welke aanpak past?',
    opts:['overmaat en ondermaat','verhoudingstabel met één bekende massa','massapercentage','molecuulmassa'],a:0,
    uitleg:'Twee beginstoffen met een massa: kijk eerst welke stof opraakt.'},
  {id:'cr-a-overbodig',type:'mc',rtti:'T1',ftag:'begrip',
    q:'“Het is 20 °C in het lokaal. Hoeveel gram koolstofdioxide ontstaat bij de verbranding van 6 g koolstof?” Welk gegeven heb je niet nodig?',
    opts:['20 °C','6 g koolstof','de reactievergelijking','de atoommassa’s'],a:0,
    uitleg:'De temperatuur doet niet mee in deze som.'},
  {id:'cr-a-eerst',type:'mc',rtti:'R',ftag:'begrip',
    q:'Wat doe je als eerste bij een rekenopgave over een reactie?',
    opts:['opschrijven wat je moet uitrekenen','meteen alle massa’s optellen','het antwoord schatten','de temperatuur opzoeken'],a:0,
    uitleg:'Schrijf eerst op wat je moet uitrekenen, bijvoorbeeld m(MgO) = ? g. Dan raak je de vraag niet kwijt.'},
];

TOETSLAB.add({
  id:'chemisch-rekenen', soorten:true,vak:'scheikunde',titel:'Chemisch rekenen',
  jaren,niveaus:tl,jaarKeuze:true,rekenminimum:true,
  omschrijving:'Molecuulmassa met Binas, massa- en volumepercentage, massaverhouding, rekenen met de verhoudingstabel via 1, overmaat en ondermaat, en de goede aanpak kiezen.',
  leerdoelen,
  vragen:[molmassa,massaprocent,volprocent,verhouding,tabel,overmaat,aanpak].flatMap((groep,i)=>groep.map(q=>({
    niv:tl,jaren,ld:leerdoelen[i].id,familie:q.id,...q,
    ...(q.type==='getal'?{maatinvoer:true,reken:true,ftag:'rekenen'}:{}),
  }))).concat([
 {id:'bij1',rtti:"T1",ld:"molmassa",type:"getal",reken:true,q:"Bereken de formulemassa van CaCO₃. Gebruik Ca = 40,1 u, C = 12,0 u en O = 16,0 u.",a:100.1,tol:0.05,...u,maatinvoer:true,fouten:[[68.1, "Er zijn 3 O-atomen, dus 3 × 16,0."]],uitleg:"40,1 + 12,0 + 3 × 16,0 = 100,1 u."},
 {id:'bij2',rtti:"T2",ld:"massaprocent",type:"getal",reken:true,q:"Een ring van 6,0 g bevat 75 massa% goud. Hoeveel gram van de ring is geen goud?",a:1.5,tol:0.02,...g,maatinvoer:true,fouten:[[4.5, "Dat is de massa van het goud."]],uitleg:"25 % is geen goud: 6,0 × 0,25 = 1,5 g."},
 {id:'bij3',rtti:"T1",ld:"verhouding",type:"getal",reken:true,q:"CH₄ + 2 O₂ → CO₂ + 2 H₂O. Gebruik O = 16,0 u. Wat zet je bij O₂ in de eerste kolom van de verhoudingstabel?",a:64,tol:0.05,...u,maatinvoer:true,fouten:[[32, "Vergeet de coëfficiënt 2 niet."]],uitleg:"Coëfficiënt × molecuulmassa = 2 × 32,0 = 64,0 u."},
 {id:'bij4',rtti:"T2",ld:"verhouding",type:"mc",q:"C + O₂ → CO₂. De verhouding C : O₂ is 12,0 : 32,0. Wat is de verhouding C : CO₂?",opts:["12,0 : 44,0", "12,0 : 32,0", "12,0 : 28,0", "1 : 1"],a:0,uitleg:"De massa blijft behouden: 12,0 + 32,0 = 44,0."},
 {id:'bij5',rtti:"T1",ld:"tabel",type:"getal",reken:true,q:"N₂ + 3 H₂ → 2 NH₃. De verhouding H₂ : NH₃ is 6,0 : 34,0. Hoeveel gram NH₃ ontstaat uit 15 g waterstof?",a:85,tol:0.5,...g,maatinvoer:true,fouten:[[2.65, "Je draaide de rijen om. Deel door het getal van H₂."]],uitleg:"15 : 6,0 = 2,5. 2,5 × 34,0 = 85 g."},
 {id:'bij6',rtti:"T2",ld:"overmaat",type:"mc",q:"4 Fe + 3 O₂ → 2 Fe₂O₃. De verhouding Fe : O₂ is 223,2 : 96,0. Je laat 20 g ijzer met 20 g zuurstof reageren. Welke stof raakt op?",opts:["ijzer", "zuurstof", "allebei tegelijk", "geen van beide"],a:0,uitleg:"Voor 20 g ijzer is 20 : 223,2 × 96,0 = 8,6 g zuurstof nodig. Er is 20 g, dus zuurstof is in overmaat."},
 {id:'bij7',rtti:"T1",ld:"aanpak",type:"mc",q:"“Hoeveel gram water ontstaat er bij de verbranding van 8 g methaan?” Welke aanpak past?",opts:["verhoudingstabel met één bekende massa", "massapercentage", "overmaat en ondermaat", "volumepercentage"],a:0,uitleg:"Er is één massa bekend en één gevraagd. Zuurstof is er bij een verbranding in de lucht genoeg."},
 {id:'bij8',rtti:"I",ld:"massaprocent",type:"mc",q:"In een fles limonade zit 8 massa% suiker. Je schenkt een glas in. Hoeveel massa% suiker zit er in het glas?",opts:["8%", "minder dan 8%, want er zit minder suiker in", "meer dan 8%, want suiker zakt naar beneden", "dat hangt af van de grootte van het glas"],a:0,uitleg:"In het glas zit minder suiker, maar ook minder water. Het deel blijft gelijk: 8 van elke 100 gram."},
 {id:'bij9',rtti:"I",ld:"molmassa",type:"mc",q:"Een zout heeft de formule X₂O. De formulemassa is 62,0 u en O = 16,0 u. Welk metaal is X? Li = 6,9 u, Na = 23,0 u, Mg = 24,3 u, K = 39,1 u.",opts:["natrium", "lithium", "magnesium", "kalium"],a:0,uitleg:"Twee atomen X wegen samen 62,0 − 16,0 = 46,0 u. Eén atoom weegt dus 23,0 u: natrium."},
 {id:'bij10',rtti:"I",ld:"tabel",type:"open",q:"Een leerling rekent uit: uit 10 g magnesium ontstaat 6 g magnesiumoxide. Leg uit hoe je zonder rekenen ziet dat dit niet kan.",model:"Magnesium reageert met zuurstof. In het magnesiumoxide zit al het magnesium én de zuurstof. Er moet dus meer dan 10 g ontstaan.",punten:[["In magnesiumoxide zit ook zuurstof.", 1], ["De massa van het product is dus groter dan 10 g.", 1]],p:2,uitleg:"Kijk altijd even of je antwoord kan kloppen."},
 {id:'bij11',rtti:"I",ld:"overmaat",type:"mc",q:"Je laat steeds 6 g magnesium reageren met zuurstof. Je neemt elke keer meer zuurstof. De massa magnesiumoxide wordt eerst steeds groter, maar blijft vanaf 4 g zuurstof gelijk. Waardoor komt dat?",opts:["Vanaf daar is al het magnesium op.", "Vanaf daar is alle zuurstof op.", "Vanaf daar wordt het magnesiumoxide weer magnesium.", "Vanaf daar past er niets meer in het vat."],a:0,uitleg:"Zonder magnesium kan er niets meer ontstaan. De extra zuurstof blijft over: die is in overmaat."},
 {id:'bij12',rtti:"I",ld:"volprocent",type:"mc",q:"Bier bevat 5 vol% alcohol. Alcohol heeft een kleinere dichtheid dan water. Hoe groot is het massa% alcohol in dit bier?",opts:["kleiner dan 5%", "precies 5%", "groter dan 5%", "dat kan niet, want een mengsel heeft geen massa%"],a:0,uitleg:"5 mL alcohol weegt minder dan 5 mL water. De alcohol levert dus een kleiner deel van de massa: ongeveer 4%."}
 ]),
});
})();
