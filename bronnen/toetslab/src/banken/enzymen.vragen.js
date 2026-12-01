/* Vragenbank: Enzymen (scheikunde, 6 vwo)
   Eigen vragen bij het Enzymlab: biokatalysator, substraat en actief centrum, specificiteit en bindingen,
   activeringsenergie, reactiesnelheid en verzadiging, temperatuur en pH (zijgroepen, denaturatie) en remmers.
   Vuistregel zoals in het lab: onder het optimum ongeveer twee keer zo snel per 10 °C.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const L=['../scheikunde/enzymen/index.html','Oefen dit bij Enzymen'];

TOETSLAB.add({
 foutsoorten:{
  verbruikt:{t:'Je denkt dat een enzym wordt verbruikt of het evenwicht verschuift',tip:'Een katalysator versnelt de reactie, maar komt er onveranderd uit. Begin- en eindstoffen en de reactiewarmte blijven gelijk.'},
  denaturatie:{t:'Je haalt afkoelen en denatureren door elkaar',tip:'Bij afkoelen gaat het enzym trager werken, maar het blijft heel. Boven het optimum verandert de ruimtelijke bouw: dat is denaturatie, en die is meestal blijvend.'},
  remmer:{t:'Je haalt de soorten remming door elkaar',tip:'Een remmer die op het substraat lijkt, concurreert om het actieve centrum. Veel substraat verdringt hem dan weer.'},
 },
 id:'enzymen', vak:'scheikunde', titel:'Enzymen', jaren:[6], niveaus:['havo'], niveauNamen:{'havo':'vwo'},
 omschrijving:'Enzymen als biokatalysator, actief centrum en specificiteit, activeringsenergie, reactiesnelheid en verzadiging, temperatuur, pH, denaturatie en remmers.',
 leerdoelen:[
  {id:'begrip',t:'Je kunt uitleggen dat een enzym een biokatalysator is en de begrippen substraat, product en actief centrum gebruiken.',lab:L},
  {id:'specifiek',t:'Je kunt uitleggen waarom een enzym specifiek is, met de bindingen in het actieve centrum en induced fit.',lab:L},
  {id:'activering',t:'Je kunt uitleggen hoe een enzym de activeringsenergie verlaagt, met een energiediagram.',lab:L},
  {id:'snelheid',rekenminimum:true,t:'Je kunt de reactiesnelheid aflezen en verklaren uit grafieken, ook bij verzadiging.',lab:L},
  {id:'omstandigheden',rekenminimum:true,t:'Je kunt uitleggen hoe temperatuur en pH de activiteit beïnvloeden, met zijgroepen en denaturatie.',lab:L},
  {id:'remmers',t:'Je kunt uitleggen hoe een remmer werkt en wat extra substraat dan doet.',lab:L},
 ],
 vragen:[
 /* ---------- begrippen ---------- */
 {id:'ez01',rtti:'R',ld:'begrip',type:'mc',q:'Wat is een enzym?',opts:['een eiwit dat een reactie in een organisme versnelt en zelf niet wordt verbruikt','een stof die tijdens de reactie wordt omgezet in het product','een vitamine die energie levert','een hormoon dat de reactie op gang houdt'],a:0,ftag:{1:'verbruikt'},uitleg:'Een enzym is een biokatalysator. Na de reactie is het enzym weer vrij voor een volgend substraatdeeltje.'},
 {id:'ez02',rtti:'R',ld:'begrip',type:'koppel',q:'Koppel het begrip aan de beschrijving.',paren:[['substraat','de stof die het enzym omzet'],['product','de stof die ontstaat'],['actief centrum','de plek in het enzym waar het substraat bindt'],['co-enzym','een hulpdeeltje dat sommige enzymen nodig hebben']],p:3,uitleg:'E + S ⇄ ES ⇄ EP ⇄ E + P.'},
 {id:'ez03',rtti:'T1',ld:'begrip',type:'jo',q:'Juist of onjuist?',rij:[['Een enzym wordt tijdens de reactie verbruikt.',false],['Een enzym verschuift de ligging van een evenwicht.',false],['De meeste enzymen zijn eiwitten.',true]],p:2,ftag:'verbruikt',uitleg:'Een katalysator versnelt de heen- en de teruggaande reactie evenveel. Het evenwicht stelt zich sneller in, maar de ligging blijft gelijk.'},

 /* ---------- specificiteit ---------- */
 {id:'ez04',rtti:'T1',ld:'specifiek',type:'mc',q:'Amylase breekt zetmeel af, maar geen eiwitten. Waardoor komt dat?',opts:['Een eiwit past niet in het actieve centrum van amylase.','Eiwitten zijn te klein.','Amylase wordt door eiwitten verbruikt.','Eiwitten hebben geen activeringsenergie.'],a:0,uitleg:'Het actieve centrum past qua vorm en bindingsmogelijkheden alleen bij bepaalde substraten. Dat heet specificiteit.'},
 {id:'ez05',rtti:'T2',ld:'specifiek',type:'mm',q:'Welke bindingen houden het substraat vast in het actieve centrum? Kies alle goede antwoorden.',opts:['vanderwaalsbindingen','waterstofbruggen','ionbindingen','metaalbindingen'],a:[0,1,2],uitleg:'Het substraat wordt tijdelijk vastgehouden door zwakke bindingen met de zijgroepen in het actieve centrum.'},
 {id:'ez06',rtti:'T1',ld:'specifiek',type:'mc',q:'Wat betekent induced fit?',opts:['Het actieve centrum past zich bij het binden een beetje aan het substraat aan.','Het substraat verandert van vorm voordat het het enzym raakt.','Elk enzym past op elk substraat.','Het enzym wordt na de reactie afgebroken.'],a:0,uitleg:'Bij het binden verandert de vorm van het actieve centrum een beetje, zodat het substraat nog beter past.'},

 /* ---------- activeringsenergie ---------- */
 {id:'ez07',rtti:'R',ld:'activering',type:'mc',q:'Hoe versnelt een enzym een reactie?',opts:['Het verlaagt de activeringsenergie.','Het verhoogt de temperatuur.','Het verandert de reactiewarmte.','Het levert extra energie aan het substraat.'],a:0,ftag:{2:'verbruikt'},uitleg:'Via een andere route met een lagere energiebarrière hebben meer deeltjes genoeg energie om te reageren.'},
 {id:'ez08',rtti:'T1',ld:'activering',type:'mc',q:'Je tekent een energiediagram van een reactie met en zonder enzym. Wat is het verschil?',opts:['Met enzym is de top lager. Begin- en eindniveau zijn gelijk.','Met enzym ligt het eindniveau lager.','Met enzym ligt het beginniveau hoger.','Er is geen verschil, alleen de snelheid verandert.'],a:0,ftag:{1:'verbruikt',2:'verbruikt'},uitleg:'Alleen de activeringsenergie verandert. De beginstoffen, de producten en de reactiewarmte blijven gelijk.'},
 {id:'ez09',rtti:'T2',ld:'activering',type:'jo',q:'Juist of onjuist?',rij:[['Een enzym kan een endotherme reactie exotherm maken.',false],['Met een enzym hebben bij dezelfde temperatuur meer botsingen genoeg energie.',true],['Een enzym versnelt ook de teruggaande reactie.',true]],p:2,ftag:'verbruikt',uitleg:'Het energieverschil tussen begin en eind verandert niet. De barrière wordt lager, in beide richtingen.'},

 /* ---------- reactiesnelheid ---------- */
 {id:'ez10',rtti:'T1',ld:'snelheid',type:'mc',q:'In een grafiek staat de reactiesnelheid tegen de substraatconcentratie. Bij hoge concentratie wordt de lijn vlak. Waarom?',opts:['Alle actieve centra zijn bezet: het enzym is verzadigd.','Het substraat is op.','Het enzym is gedenatureerd.','Het product remt de reactie volledig.'],a:0,uitleg:'Meer substraat helpt dan niet meer: elk enzymdeeltje werkt al op volle snelheid.'},
 {id:'ez11',rtti:'T2',ld:'snelheid',type:'mc',q:'Een enzym is verzadigd met substraat. Wat maakt de reactie dan nog sneller?',opts:['meer enzym toevoegen','meer substraat toevoegen','een remmer toevoegen','de pH ver van het optimum zetten'],a:0,uitleg:'Bij verzadiging bepaalt de hoeveelheid enzym de maximale snelheid. Meer enzym betekent meer actieve centra.'},
 {id:'ez12',rtti:'R',ld:'snelheid',type:'getal',q:'In een proef ontstaat in de eerste 4,0 minuten 12 mmol product. Bereken de gemiddelde reactiesnelheid in mmol per minuut.',a:3.0,tol:0.01,eenheid:'mmol/min',fouten:[[48,'Je vermenigvuldigde. Snelheid = hoeveelheid : tijd.']],uitleg:'12 mmol : 4,0 min = 3,0 mmol/min.'},

 /* ---------- temperatuur en pH ---------- */
 {id:'ez13',rtti:'T1',ld:'omstandigheden',type:'getal',q:'Onder het optimum gaat een enzymreactie ongeveer twee keer zo snel per 10 °C. Hoeveel keer zo snel is de reactie bij 35 °C als bij 15 °C?',a:4,tol:0.01,eenheid:'keer',fouten:[[2,'Van 15 naar 35 °C is 20 °C: twee keer verdubbelen, dus 2 × 2.']],uitleg:'20 °C = twee stappen van 10 °C. 2 × 2 = 4 keer zo snel.'},
 {id:'ez14',rtti:'T1',ld:'omstandigheden',type:'mc',q:'Boven het temperatuuroptimum daalt de activiteit snel. Waarom?',opts:['De ruimtelijke bouw van het enzym verandert (denaturatie). Het actieve centrum verliest zijn vorm.','De moleculen bewegen te langzaam.','Het substraat verdampt.','Het enzym wordt verbruikt.'],a:0,ftag:{3:'verbruikt'},uitleg:'Door de warmte breken de zwakke bindingen die de vouwing van het eiwit vasthouden.'},
 {id:'ez15',rtti:'T2',ld:'omstandigheden',type:'mc',q:'Je koelt een enzymoplossing af tot 5 °C en warmt haar daarna weer op tot het optimum. Wat zie je?',opts:['Eerst werkt het enzym traag, daarna weer normaal.','Het enzym blijft voorgoed kapot.','Het enzym werkt bij 5 °C sneller.','Er gebeurt niets bij 5 °C en ook niets bij het optimum.'],a:0,ftag:{1:'denaturatie'},uitleg:'Kou maakt de deeltjes trager, maar het enzym blijft heel. Na opwarmen werkt het weer normaal.'},
 {id:'ez16',rtti:'I',ld:'omstandigheden',type:'mc',q:'Waarom werkt een enzym slecht bij een pH ver van het optimum?',opts:['Zijgroepen in het actieve centrum nemen een H⁺ op of staan er een af. Hun lading verandert, zodat het substraat niet meer goed bindt.','Bij een andere pH lost het enzym niet op.','De activeringsenergie wordt hoger door de pH.','H₃O⁺-ionen verbruiken het enzym.'],a:0,uitleg:'Zure en basische zijgroepen (zoals –COOH en –NH₂) hebben een pKz. Bij een andere pH krijgen ze een andere lading.'},
 {id:'ez17',rtti:'T2',ld:'omstandigheden',type:'mc',q:'Pepsine breekt in de maag eiwitten af bij pH 2. Wat gebeurt er met pepsine in de dunne darm, waar de pH ongeveer 8 is?',opts:['Het werkt daar bijna niet: de pH is ver van het optimum.','Het werkt daar beter, want er is meer substraat.','Het werkt even goed: enzymen werken bij elke pH.','Het wordt daar omgezet in amylase.'],a:0,uitleg:'Het pH-optimum van pepsine ligt bij ongeveer 2. Bij pH 8 hebben de zijgroepen een andere lading.'},

 /* ---------- remmers ---------- */
 {id:'ez18',rtti:'T1',ld:'remmers',type:'mc',q:'Een remmer lijkt sterk op het substraat. Wat gebeurt er als je daarna veel substraat toevoegt?',opts:['De snelheid stijgt weer: het substraat verdringt de remmer uit het actieve centrum.','Er verandert niets: de remmer blijft altijd zitten.','Het enzym denatureert.','De reactie stopt helemaal.'],a:0,ftag:{1:'remmer'},uitleg:'Remmer en substraat concurreren om hetzelfde actieve centrum. Wie het meest aanwezig is, wint vaker.'},
 {id:'ez19',rtti:'T2',ld:'remmers',type:'mc',q:'Kwikionen (Hg²⁺) binden aan zwavelgroepen van een enzym, buiten het actieve centrum. Helpt het om dan veel substraat toe te voegen?',opts:['Nee: de vorm van het enzym is veranderd. Meer substraat verdringt de kwikionen niet.','Ja: het substraat verdringt de kwikionen.','Ja: kwik wordt door het substraat verbruikt.','Nee, want kwik verhoogt de activeringsenergie niet.'],a:0,ftag:{1:'remmer'},uitleg:'Deze remmer concurreert niet om het actieve centrum. Extra substraat lost het probleem niet op.'},
 {id:'ez20',rtti:'I',ld:'remmers',type:'open',q:'Leg uit waarom extra substraat helpt bij een remmer die op het substraat lijkt, maar niet bij een remmer die ergens anders op het enzym bindt.',model:'Een remmer die op het substraat lijkt, bezet het actieve centrum. Met veel substraat wint het substraat die plek vaker, dus de snelheid stijgt. Een remmer die ergens anders bindt, verandert de vorm van het enzym. Het substraat kan hem niet verdringen, dus extra substraat helpt niet.',punten:[['Concurrentie om het actieve centrum: veel substraat verdringt de remmer.',1],['Andere remmer verandert de vorm; substraat kan hem niet verdringen.',1]],p:2,uitleg:'Het verschil zit in waar de remmer bindt.'},
 ]
});
})();
