/* Vragenbank: Bindingen en roosters (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Bindingen en roosters: soorten stoffen, atoombinding en covalentie, vanderwaalsbinding,
   waterstofbruggen, metaalbinding, ionbinding, roosters en welke bindingen verbroken worden.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const L=['../scheikunde/bindingen/','Oefen dit bij Bindingen en roosters'];

TOETSLAB.add({
 foutsoorten:{
  binnentussen:{t:'Je haalt bindingen in en tussen moleculen door elkaar',tip:'Bij smelten, koken en oplossen van een moleculaire stof blijven de moleculen heel. Dan worden alleen de bindingen tussen de moleculen verbroken.'},
  soort:{t:'Je herkent de soort stof niet goed',tip:'Alleen metaalatomen: metaal. Metaal en niet-metaal: zout. Alleen niet-metaal: moleculaire stof.'},
  hbrug:{t:'Je ziet een waterstofbrug waar die niet kan',tip:'Een waterstofbrug kan alleen met een H die direct aan O of N vastzit (een OH- of NH-groep).'},
 },
 id:'bindingen', vak:'scheikunde', titel:'Bindingen en roosters', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Metalen, zouten en moleculaire stoffen; atoombinding, vanderwaalsbinding, waterstofbruggen, metaalbinding en ionbinding; roosters en eigenschappen.',
 leerdoelen:[
  {id:'soort',t:'Je kunt aan de formule zien of een stof een metaal, een zout of een moleculaire stof is.',lab:L},
  {id:'atoombinding',t:'Je kunt de atoombinding beschrijven en met de covalentie een structuurformule opstellen.',lab:L},
  {id:'molecuul',t:'Je kunt met de vanderwaalsbinding verschillen in smelt- en kookpunt van moleculaire stoffen verklaren.',lab:L},
  {id:'hbrug',t:'Je kunt uitleggen wanneer moleculen waterstofbruggen vormen, en wat hydrofiel en hydrofoob betekenen.',lab:L},
  {id:'metaal',t:'Je kunt de metaalbinding en het metaalrooster beschrijven en daarmee geleiding en vervormbaarheid verklaren.',lab:L},
  {id:'ion',t:'Je kunt de ionbinding en het ionrooster beschrijven en daarmee de eigenschappen van zouten verklaren.',lab:L},
  {id:'verbreken',t:'Je kunt aangeven welke bindingen worden verbroken bij smelten, koken, oplossen en reacties.',lab:L},
 ],
 vragen:[
 /* ---------- soort stof ---------- */
 {id:'bi01',rtti:'R',ld:'soort',type:'koppel',q:'Koppel elke stof aan de soort stof.',paren:[['CaCl₂','zout'],['C₂H₅OH','moleculaire stof'],['Al','metaal']],ftag:'soort',uitleg:'CaCl₂: metaal en niet-metaal. C₂H₅OH: alleen niet-metalen. Al: alleen metaal.'},
 {id:'bi02',rtti:'T1',ld:'soort',type:'mc',q:'Ammoniumchloride (NH₄Cl) bestaat alleen uit niet-metaalatomen. Wat voor soort stof is het?',opts:['Een zout: het bestaat uit NH₄⁺- en Cl⁻-ionen.','Een moleculaire stof: er zitten alleen niet-metalen in.','Een metaal.','Een atoomrooster.'],a:0,ftag:{1:'soort'},uitleg:'Het ammoniumion NH₄⁺ is een uitzondering: een positief ion van niet-metalen. NH₄Cl is een zout.'},
 {id:'bi03',rtti:'R',ld:'soort',type:'jo',q:'Juist of onjuist?',rij:[['Koper bestaat uit moleculen.',false],['Keukenzout bestaat uit ionen.',true],['Suiker bestaat uit moleculen.',true],['Messing is een mengsel van metalen.',true]],uitleg:'Metalen bestaan uit atomen (atoomresten), zouten uit ionen, moleculaire stoffen uit moleculen. Messing is een legering van koper en zink.'},

 /* ---------- atoombinding ---------- */
 {id:'bi04',rtti:'R',ld:'atoombinding',type:'mc',q:'Wat is een atoombinding?',opts:['Een gemeenschappelijk elektronenpaar tussen twee atomen.','De aantrekking tussen een positief en een negatief ion.','De aantrekking tussen moleculen.','De aantrekking tussen atoomresten en vrije elektronen.'],a:0,uitleg:'Bij een atoombinding delen twee atomen een elektronenpaar.'},
 {id:'bi05',rtti:'R',ld:'atoombinding',type:'koppel',q:'Koppel elk atoom aan zijn covalentie (het aantal atoombindingen).',paren:[['H','1'],['O','2'],['N','3'],['C','4']],uitleg:'H 1, O 2, N 3, C 4.'},
 {id:'bi06',rtti:'T1',ld:'atoombinding',type:'mc',q:'Methanol heeft de molecuulformule CH₄O. Welke structuurformule is juist?',opts:['H₃C–O–H: C aan drie H en aan O; O aan C en aan H.','H₂C–O–H₂: C aan twee H, O aan twee H.','H₄C–O: C aan vier H en ook aan O.','H–C–O–H₃'],a:0,uitleg:'C vormt 4 bindingen (3 H + O), O vormt er 2 (C + H), elke H 1.'},

 /* ---------- molecuulrooster en vanderwaals ---------- */
 {id:'bi07',rtti:'T1',ld:'molecuul',type:'mc',q:'Pentaan (C₅H₁₂) kookt bij 36 °C, butaan (C₄H₁₀) bij −0,5 °C. Hoe verklaar je dat?',opts:['Pentaan heeft een grotere molecuulmassa: de vanderwaalsbinding is sterker.','Pentaan heeft meer atoombindingen die bij koken moeten breken.','Pentaan vormt waterstofbruggen.','Butaanmoleculen bewegen langzamer.'],a:0,ftag:{1:'binnentussen',2:'hbrug'},uitleg:'Bij koken worden alleen bindingen tussen de moleculen verbroken. Grotere moleculen: sterkere vanderwaalsbinding.'},
 {id:'bi08',rtti:'R',ld:'molecuul',type:'jo',q:'Juist of onjuist?',rij:[['De vanderwaalsbinding is zwakker dan een atoombinding.',true],['Hoe groter het contactoppervlak tussen moleculen, hoe zwakker de vanderwaalsbinding.',false],['Moleculaire stoffen geleiden geen stroom.',true]],uitleg:'Vanderwaalsbinding is zwak en wordt sterker bij grotere massa en een groter oppervlak. Moleculen hebben geen lading.'},
 {id:'bi09',rtti:'T2',ld:'molecuul',type:'mc',q:'Jood (I₂) heeft een hoger smeltpunt dan broom (Br₂). Toch zijn de atoombindingen in Br₂ sterker dan in I₂. Hoe kan dat?',opts:['Bij smelten breken geen atoombindingen; I₂ heeft een grotere massa en dus sterkere vanderwaalsbinding.','Jood vormt waterstofbruggen.','Bij jood breken bij smelten minder atoombindingen.','Jood is een zout.'],a:0,ftag:{2:'binnentussen'},uitleg:'Het smeltpunt hangt af van de bindingen tussen de moleculen, niet van de bindingen erin.'},

 /* ---------- waterstofbruggen ---------- */
 {id:'bi10',rtti:'R',ld:'hbrug',type:'jo',q:'Kunnen deze moleculen onderling waterstofbruggen vormen?',rij:[['ethanol (C₂H₅OH)',true],['methaan (CH₄)',false],['ammoniak (NH₃)',true],['dimethylether (CH₃OCH₃)',false]],ftag:'hbrug',uitleg:'Alleen moleculen met een OH- of NH-groep. Dimethylether heeft wel O, maar de H-atomen zitten aan C.'},
 {id:'bi11',rtti:'T1',ld:'hbrug',type:'mc',q:'Ethanol (C₂H₅OH) en dimethylether (CH₃OCH₃) hebben dezelfde molecuulmassa. Ethanol kookt bij 78 °C, dimethylether bij −24 °C. Wat is de verklaring?',opts:['Ethanolmoleculen vormen waterstofbruggen, dimethylethermoleculen niet.','Ethanol heeft meer atoombindingen.','Dimethylether heeft een groter oppervlak.','Ethanol is een zout.'],a:0,ftag:{1:'binnentussen'},uitleg:'Door de OH-groep vormt ethanol waterstofbruggen. Die moeten bij koken extra verbroken worden.'},
 {id:'bi12',rtti:'T1',ld:'hbrug',type:'mc',q:'Waarom lost glucose (met vijf OH-groepen) goed op in water en hexaan (C₆H₁₄) niet?',opts:['Glucose vormt waterstofbruggen met water en is hydrofiel; hexaan is hydrofoob.','Glucose is een zout.','Hexaan heeft een kleinere molecuulmassa.','Water vormt waterstofbruggen met hexaan.'],a:0,ftag:{3:'hbrug'},uitleg:'OH-groepen maken een stof hydrofiel. Hexaan heeft geen OH- of NH-groep.'},
 {id:'bi13',rtti:'R',ld:'hbrug',type:'mc',q:'Water is een dipoolmolecuul. Wat betekent dat?',opts:['Het O-atoom is een beetje negatief (δ−) en de H-atomen een beetje positief (δ+).','Een watermolecuul bestaat uit twee ionen.','Water heeft twee atoombindingen.','Een watermolecuul heeft een lading van 2−.'],a:0,uitleg:'O trekt harder aan de gedeelde elektronen dan H. Daardoor ontstaan partiële ladingen δ− en δ+.'},

 /* ---------- metaal ---------- */
 {id:'bi14',rtti:'R',ld:'metaal',type:'mc',q:'Welke beschrijving van een metaalrooster is juist?',opts:['Positieve atoomresten met daartussen vrij bewegende elektronen.','Positieve en negatieve ionen om en om.','Moleculen in een regelmatige stapeling.','Atomen die met atoombindingen aan elkaar vastzitten.'],a:0,uitleg:'De metaalbinding is de aantrekking tussen de positieve atoomresten en de vrije elektronen.'},
 {id:'bi15',rtti:'T1',ld:'metaal',type:'mc',q:'Waarom is een metaal vervormbaar?',opts:['De lagen atoomresten kunnen verschuiven; de vrije elektronen houden ze in elke positie bij elkaar.','De atoombindingen in het metaal zijn zwak.','Er komen bij verschuiven gelijke ladingen tegenover elkaar.','Metaalatomen vormen moleculen die langs elkaar glijden.'],a:0,uitleg:'Na verschuiven is de omgeving van elke atoomrest weer hetzelfde. Het rooster breekt niet.'},
 {id:'bi16',rtti:'T2',ld:'metaal',type:'mc',q:'Messing (koper met zink) is harder dan zuiver koper. Wat is de verklaring?',opts:['De zinkatomen zijn groter en verstoren het rooster; de lagen schuiven moeilijker.','Zink vormt ionbindingen met koper.','In messing zijn er geen vrije elektronen.','Messing is een moleculaire stof.'],a:0,uitleg:'Atomen van een andere grootte blokkeren het verschuiven van de lagen.'},

 /* ---------- ion ---------- */
 {id:'bi17',rtti:'T1',ld:'ion',type:'jo',q:'Geleidt het stroom?',rij:[['vast natriumchloride',false],['gesmolten natriumchloride',true],['een oplossing van natriumchloride in water',true],['een oplossing van suiker in water',false]],uitleg:'Stroom geleiden kan alleen met vrij bewegende geladen deeltjes. In een vast zout zitten de ionen vast; suiker bestaat uit moleculen.'},
 {id:'bi18',rtti:'T1',ld:'ion',type:'mc',q:'Magnesiumoxide (MgO) smelt bij 2852 °C, natriumchloride (NaCl) bij 801 °C. Wat is de beste verklaring?',opts:['De ionen in MgO hebben een lading van 2+ en 2−: de ionbinding is veel sterker.','MgO heeft sterkere atoombindingen.','MgO vormt waterstofbruggen.','Mg is een groter atoom dan Na.'],a:0,uitleg:'De ionbinding is sterker bij grotere ladingen en een kleinere afstand tussen de ionen.'},
 {id:'bi19',rtti:'T2',ld:'ion',type:'mc',q:'Als je met een hamer op een zoutkristal slaat, breekt het. Waarom?',opts:['Na verschuiven van een laag komen ionen met dezelfde lading tegenover elkaar en stoten elkaar af.','De vrije elektronen verdwijnen.','De atoombindingen in de ionen breken.','Zouten zijn moleculaire stoffen.'],a:0,uitleg:'Gelijke ladingen stoten elkaar af: het kristal splijt.'},

 /* ---------- welke bindingen verbreken ---------- */
 {id:'bi20',rtti:'T1',ld:'verbreken',type:'koppel',q:'Koppel elk proces aan de binding die wordt verbroken.',paren:[['ijs smelt','bindingen tussen de moleculen'],['keukenzout lost op','ionbinding'],['water wordt ontleed met elektrolyse','atoombindingen in de moleculen'],['koper smelt','metaalbinding (deels)']],ftag:'binnentussen',uitleg:'Bij een faseovergang van een moleculaire stof blijven de moleculen heel. Bij een reactie ontstaan nieuwe stoffen: dan breken atoombindingen.'},
 {id:'bi21',rtti:'T1',ld:'verbreken',type:'mc',q:'Welke vergelijking hoort bij het oplossen van calciumchloride in water?',opts:['CaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq)','CaCl₂(s) → CaCl₂(aq)','CaCl₂(s) → Ca²⁺(aq) + Cl₂²⁻(aq)','CaCl₂(s) → Ca(s) + Cl₂(g)'],a:0,uitleg:'Een zout lost op in losse, gehydrateerde ionen. Cl⁻ blijft een los ion.'},
 {id:'bi22',rtti:'T2',ld:'verbreken',type:'mc',q:'Diamant (C) heeft een veel hoger smeltpunt dan jood (I₂), hoewel beide alleen uit niet-metaalatomen bestaan. Hoe komt dat?',opts:['Diamant is een atoomrooster: bij smelten moeten atoombindingen breken. Bij jood alleen vanderwaalsbindingen.','Diamant heeft een grotere molecuulmassa.','Diamant vormt waterstofbruggen.','Jood is een zout.'],a:0,ftag:{1:'binnentussen'},uitleg:'In diamant zit elk C-atoom met vier atoombindingen vast in één groot netwerk.'},
 ],
});
})();
