/* Vragenbank: Broeikaseffect (scheikunde)
   Eigen vragen bij het lab Broeikaseffect (scheikunde/broeikaseffect/): broeikasgassen,
   hoe het versterkte broeikaseffect ontstaat, gevolgen, maatregelen en CO₂-uitstoot berekenen.
   Molecuulmassa's met atoommassa's op één decimaal (C 12,0; H 1,0; O 16,0).
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const LAB=['../scheikunde/broeikaseffect/index.html?tab=uitleg','Oefen dit bij Broeikaseffect'];

TOETSLAB.add({
 id:'broeikaseffect', vak:'scheikunde', titel:'Broeikaseffect', jaren:[3], niveaus:['vmbo-gt'],
 omschrijving:'Broeikasgassen, welke moleculen warmte opnemen, het versterkte broeikaseffect, gevolgen, maatregelen en de CO₂-uitstoot van een brandstof berekenen.',
 foutsoorten:{
  ozon:{t:'Je haalt het broeikaseffect en andere milieuproblemen door elkaar',tip:'Het gat in de ozonlaag en zure regen zijn andere problemen. Het broeikaseffect gaat over warmte die broeikasgassen vasthouden.'},
  verhouding:{t:'Je vergeet de coëfficiënten in de massaverhouding',tip:'Massaverhouding = coëfficiënt × molecuulmassa, voor elke stof.'},
 },
 leerdoelen:[
  {id:'gassen',t:'Je kunt drie broeikasgassen noemen en waar ze vandaan komen.',lab:LAB},
  {id:'werking',t:'Je kunt uitleggen hoe het (versterkte) broeikaseffect ontstaat.',lab:LAB},
  {id:'gevolgen',t:'Je kunt een aantal gevolgen van het versterkte broeikaseffect noemen.',lab:LAB},
  {id:'maatregelen',t:'Je kunt maatregelen noemen om het versterkte broeikaseffect te verkleinen.',lab:LAB},
  {id:'uitstoot',t:'Je kunt met een massaverhouding berekenen hoeveel CO₂ er ontstaat bij het verbranden van een brandstof.',lab:LAB},
  {id:'straling',t:'Je kunt uitleggen welke moleculen infrarood opnemen en wat ze daarna met die energie doen.',lab:LAB},
 ],
 vragen:[
 /* ---------- gassen ---------- */
 {id:'br01',rtti:'R',ld:'gassen',type:'mm',q:'Welke gassen zijn broeikasgassen? Kies alle goede antwoorden.',opts:['koolstofdioxide','methaan','lachgas','zuurstof','stikstof'],a:[0,1,2],uitleg:'CO₂, methaan (CH₄) en lachgas (N₂O).'},
 {id:'br02',rtti:'R',ld:'gassen',type:'mc',q:'Welk broeikasgas levert de grootste bijdrage aan het versterkte broeikaseffect?',opts:['koolstofdioxide','methaan','lachgas','waterstof'],a:0,uitleg:'De mens stoot vooral veel CO₂ uit door fossiele brandstoffen te verbranden.'},
 {id:'br03',rtti:'T1',ld:'gassen',type:'mc',q:'Waar komt het meeste methaan in de lucht vandaan?',opts:['uit de landbouw, vooral van koeien','uit auto’s','uit vulkanen','uit zonnepanelen'],a:0,uitleg:'Methaan ontstaat bij verteringsprocessen.'},
 {id:'br04',rtti:'T1',ld:'gassen',type:'mc',q:'Wat is een eigenschap van een broeikasgas?',opts:['Het absorbeert (houdt vast) warmte die de aarde uitstraalt.','Het houdt alle zonlicht tegen.','Het breekt de ozonlaag af.','Het maakt regen zuur.'],a:0,ftag:'ozon',uitleg:'Zo blijft de warmte in de dampkring.'},

 /* ---------- werking ---------- */
 {id:'br05',rtti:'R',ld:'werking',type:'mc',q:'Wat is het versterkte broeikaseffect?',opts:['Het deel van de opwarming dat door de uitstoot van de mens komt.','Het natuurlijke broeikaseffect.','Het afkoelen van de aarde.','Een fellere zon.'],a:0,uitleg:'Meer broeikasgassen houden meer warmte vast.'},
 {id:'br06',rtti:'T1',ld:'werking',type:'mc',q:'Waarom is het natuurlijke broeikaseffect nuttig?',opts:['Zonder zou de aarde veel kouder zijn; nu is het gemiddeld 15 °C.','Het beschermt tegen regen.','Het maakt zuurstof.','Het houdt de zeespiegel laag.'],a:0,uitleg:'Broeikasgassen houden een deel van de warmte vast.'},
 {id:'br07',rtti:'T1',ld:'werking',type:'mc',q:'Het CO₂-gehalte van de lucht steeg van 0,028 vol.% naar ruim 0,04 vol.%. Wat is de belangrijkste oorzaak?',opts:['het verbranden van fossiele brandstoffen','meer bomen','minder koeien','het smelten van ijs'],a:0,uitleg:'Aardgas, aardolie, steenkool en benzine.'},
 {id:'br08',rtti:'T2',ld:'werking',type:'mc',q:'Zet in de goede volgorde: (1) de aarde straalt warmte uit, (2) zonlicht warmt de aarde op, (3) broeikasgassen houden een deel van de warmte vast.',opts:['2 – 1 – 3','1 – 2 – 3','3 – 2 – 1','2 – 3 – 1'],a:0,vast:1,uitleg:'Eerst opwarmen door de zon, dan uitstralen, dan vasthouden.'},

 /* ---------- gevolgen ---------- */
 {id:'br09',rtti:'R',ld:'gevolgen',type:'mm',q:'Welke zijn gevolgen van het versterkte broeikaseffect? Kies alle goede antwoorden.',opts:['De zeespiegel stijgt.','IJs smelt.','Vaker langdurige droogte.','Een gat in de ozonlaag.'],a:[0,1,2],ftag:'ozon',uitleg:'Het gat in de ozonlaag heeft een andere oorzaak (cfk’s).'},
 {id:'br10',rtti:'T1',ld:'gevolgen',type:'mc',q:'Waarom stijgt de zeespiegel als het warmer wordt?',opts:['Warm water zet uit en landijs smelt.','Het regent meer.','Rivieren worden breder.','De maan trekt harder.'],a:0,uitleg:'Twee oorzaken: uitzetten en smeltend landijs.'},
 {id:'br11',rtti:'T2',ld:'gevolgen',type:'mc',q:'Zee-ijs smelt en er komt donker water voor in de plaats. Waarom versterkt dit de opwarming?',opts:['Donker water neemt meer zonlicht op dan wit ijs.','Water weerkaatst meer zonlicht dan ijs.','Smeltend ijs maakt CO₂.','Zeewater is zout.'],a:0,uitleg:'Het proces versterkt zichzelf: warmer → ijs smelt → warmer.'},

 /* ---------- maatregelen ---------- */
 {id:'br12',rtti:'R',ld:'maatregelen',type:'mm',q:'Welke maatregelen verkleinen het versterkte broeikaseffect? Kies alle goede antwoorden.',opts:['je huis isoleren','fietsen in plaats van autorijden','minder rundvlees eten','de verwarming hoger zetten'],a:[0,1,2],uitleg:'Minder fossiele brandstof verbranden en minder methaan uitstoten.'},
 {id:'br13',rtti:'T1',ld:'maatregelen',type:'mc',q:'Waarom helpt het om minder elektriciteit te verbruiken?',opts:['Elektriciteit wordt voor een groot deel opgewekt met fossiele brandstoffen.','Elektriciteit maakt methaan.','Stroom houdt warmte vast.','Elektriciteit breekt de ozonlaag af.'],a:0,uitleg:'Minder stroom = minder aardgas en kolen verbranden in centrales.'},
 {id:'br14',rtti:'T1',ld:'maatregelen',type:'mc',q:'Waarom is minder kaas en rundvlees eten goed voor het klimaat?',opts:['Koeien stoten veel methaan uit.','Kaas bevat veel CO₂.','Vlees bevat lachgas.','Koeien eten bomen.'],a:0,uitleg:'Een kilo kippenvlees geeft veel minder uitstoot dan een kilo rundvlees.'},
 {id:'br15',rtti:'T2',ld:'maatregelen',type:'mc',q:'Een elektrische auto wordt soms ‘schoon’ genoemd. Wat is beter voor het klimaat?',opts:['fietsen of het openbaar vervoer','een elektrische auto','een dieselauto','vaker vliegen'],a:0,uitleg:'Bij fietsen en lopen is er geen uitstoot van broeikasgassen.'},

 /* ---------- uitstoot ---------- */
 {id:'br16',rtti:'T1',ld:'uitstoot',type:'mc',q:'2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O. De molecuulmassa van C₈H₁₈ is 114 u en van CO₂ 44,0 u. Wat is de massaverhouding C₈H₁₈ : CO₂?',opts:['228 : 704','114 : 44','2 : 16','704 : 228'],a:0,ftag:'verhouding',uitleg:'2 × 114 = 228 en 16 × 44,0 = 704.'},
 {id:'br17',rtti:'T2',ld:'uitstoot',type:'getal',q:'Een auto verbrandt 28 kg benzine (octaan). De massaverhouding octaan : CO₂ is 228 : 704. Bereken hoeveel kg CO₂ er ontstaat.',a:86.5,tol:0.6,eenheid:'kg',ftag:'verhouding',uitleg:'28 × 704 : 228 = 86,5 kg.'},
 {id:'br18',rtti:'T2',ld:'uitstoot',type:'getal',q:'CH₄ + 2 O₂ → CO₂ + 2 H₂O. De massaverhouding methaan : CO₂ is 16,0 : 44,0. Bereken hoeveel kg CO₂ ontstaat bij het verbranden van 10 kg methaan.',a:27.5,tol:0.5,eenheid:'kg',ftag:'verhouding',uitleg:'10 × 44,0 : 16,0 = 27,5 kg (afgerond 28 kg).'},
 {id:'br19',rtti:'T1',ld:'uitstoot',type:'getal',q:'Benzine heeft een dichtheid van 0,70 kg/L. Hoeveel kg is 40 L benzine?',a:28,tol:0.05,eenheid:'kg',uitleg:'40 × 0,70 = 28 kg.'},
 {id:'br20',rtti:'I',ld:'uitstoot',type:'mc',q:'Uit 28 kg benzine ontstaat meer dan 80 kg CO₂. Hoe kan dat?',opts:['Er reageert ook zuurstof uit de lucht mee; die zit in het CO₂.','De benzine wordt zwaarder in de tank.','Er wordt koolstof uit de lucht gehaald.','Dat kan niet, de massa blijft gelijk.'],a:0,uitleg:'Massabehoud: benzine + zuurstof = CO₂ + water. De zuurstof telt mee.'},

 /* ---------- straling en moleculen ---------- */
 {id:'br21',rtti:'R',ld:'straling',type:'mm',q:'Welke moleculen nemen infrarood (warmte) op? Kies alle goede antwoorden.',opts:['koolstofdioxide (CO₂)','waterdamp (H₂O)','methaan (CH₄)','stikstof (N₂)','zuurstof (O₂)'],a:[0,1,2],uitleg:'Moleculen van drie of meer atomen nemen infrarood op. Stikstof en zuurstof laten het door.'},
 {id:'br22',rtti:'T1',ld:'straling',type:'mc',q:'Een CO₂-molecuul neemt een golfje infrarood op. Wat gebeurt er daarna?',opts:['Het molecuul trilt even en zendt dan een nieuw golfje uit, in een willekeurige richting.','Het molecuul stuurt het golfje altijd terug naar de aarde.','Het molecuul houdt de warmte voor altijd vast.','Het molecuul valt uit elkaar.'],a:0,uitleg:'De richting is willekeurig: ongeveer de helft gaat omhoog, de helft terug naar de aarde.'},
 {id:'br23',rtti:'T1',ld:'straling',type:'mc',q:'Zonlicht komt wel door de dampkring bij de aarde, maar een deel van de warmte die de aarde uitstraalt niet. Hoe komt dat?',opts:['Broeikasgassen nemen infrarood op, maar laten zichtbaar licht door.','Broeikasgassen nemen zichtbaar licht op, maar laten infrarood door.','Het zonlicht is warmer dan de aarde.','De ozonlaag houdt de warmte tegen.'],a:0,ftag:'ozon',uitleg:'Zonlicht is vooral zichtbaar licht; de aarde straalt infrarood uit.'},
 {id:'br24',rtti:'R',ld:'straling',type:'mc',q:'Waarom zijn stikstof en zuurstof geen broeikasgassen?',opts:['Ze nemen geen infrarood op.','Er zit te weinig van in de lucht.','Ze nemen al het zonlicht op.','Ze komen alleen uit de natuur.'],a:0,uitleg:'Samen zijn ze 99 % van de lucht, maar infrarood gaat erdoorheen.'},
 {id:'br25',rtti:'T2',ld:'straling',type:'mc',q:'Er komt meer CO₂ in de lucht. Wat gebeurt er eerst met de energiebalans van de aarde?',opts:['Er gaat minder warmte de ruimte in dan er zonlicht binnenkomt, dus de aarde warmt op.','Er komt meer zonlicht binnen.','Er gaat meer warmte de ruimte in, dus de aarde koelt af.','Er verandert niets.'],a:0,uitleg:'Daarna straalt de warmere aarde meer uit, tot erin en eruit weer gelijk zijn.'},
 {id:'br26',rtti:'I',ld:'straling',type:'mc',q:'Uv-straling raakt een ozonmolecuul (O₃). Wat gebeurt er?',opts:['Het molecuul neemt de uv op en valt uit elkaar in O₂ en O.','Het molecuul gaat trillen en zendt infrarood uit.','De uv gaat erdoorheen.','Het molecuul wordt een CO₂-molecuul.'],a:0,uitleg:'Uv heeft genoeg energie om een binding te breken. Zo houdt de ozonlaag uv tegen.'},
 {id:'bij1',rtti:"T2",ld:"gassen",type:"mc",q:"Waterdamp is ook een broeikasgas. Waarom heeft men het bij klimaatverandering vooral over CO₂?",opts:["Mensen maken de hoeveelheid CO₂ in de lucht rechtstreeks groter.", "Waterdamp houdt geen warmte vast.", "CO₂ is zwaarder dan water.", "Waterdamp zit niet in de lucht."],a:0,uitleg:"Hoeveel waterdamp er in de lucht zit, hangt vooral af van de temperatuur."},
 {id:'bij2',rtti:"T1",ld:"werking",type:"mc",q:"Wat doen broeikasgassen?",opts:["Ze houden een deel van de warmtestraling van de aarde vast.", "Ze houden het zonlicht tegen.", "Ze maken zelf warmte.", "Ze maken een gat in de ozonlaag."],a:0,uitleg:"Zonlicht gaat er grotendeels doorheen. De warmtestraling van de aarde wordt deels opgenomen."},
 {id:'bij3',rtti:"T1",ld:"gevolgen",type:"mc",q:"Welk gevolg van klimaatverandering merkt een boer in een droog gebied vooral?",opts:["oogsten mislukken vaker", "er valt altijd meer sneeuw", "de dagen worden langer", "het water wordt zuurder in de sloot door ozon"],a:0,uitleg:"In sommige gebieden valt minder regen en verdampt er meer water."},
 {id:'bij4',rtti:"T2",ld:"gevolgen",type:"mc",q:"Waarom is het smelten van de permafrost (altijd bevroren grond) een probleem?",opts:["Er komt methaan vrij, dat de opwarming versterkt.", "De grond wordt kouder.", "Er komt zuurstof vrij.", "De ozonlaag wordt dikker."],a:0,uitleg:"Dit is een versterkend effect: opwarming zorgt voor nog meer opwarming."},
 {id:'bij5',rtti:"T2",ld:"maatregelen",type:"mc",q:"Welke maatregel haalt CO₂ uit de lucht?",opts:["nieuwe bossen planten", "zuiniger autorijden", "je huis isoleren", "vlees vervangen door bonen"],a:0,uitleg:"De andere maatregelen zorgen dat er minder broeikasgas bij komt."}
 ]
});
})();
