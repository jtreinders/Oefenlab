/* Vragenbank: Chemie van het leven (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Chemie van het leven: vetten, koolhydraten, eiwitten en DNA.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/biochemie/','Oefen dit bij Chemie van het leven'];

TOETSLAB.add({
 foutsoorten:{
  water:{t:'Je vergeet het water bij condensatie of hydrolyse',tip:'Bij elke koppeling komt één H₂O vrij; bij elke splitsing reageert één H₂O.'},
  paar:{t:'Je koppelt de verkeerde basen',tip:'A paart met T, G paart met C.'},
 },
 id:'biochemie', soorten:true, vak:'scheikunde', titel:'Chemie van het leven', jaren:[5,6], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Vetten (verzadigd, onverzadigd, harden, verzepen), koolhydraten, de structuur van eiwitten en DNA.',
 leerdoelen:[
  {id:'vet',t:'Je kunt de bouw van een vet beschrijven en rekenen aan harden en verzepen.',lab:L},
  {id:'suiker',t:'Je kunt mono-, di- en polysachariden herkennen en hun vorming en hydrolyse beschrijven.',lab:L},
  {id:'eiwit',t:'Je kunt de structuurniveaus van eiwitten en denatureren beschrijven.',lab:L},
  {id:'dna',t:'Je kunt de bouw van DNA en de basenparing beschrijven.',lab:L},
 ],
 vragen:[
 {id:'bc01',rtti:'R',ld:'vet',type:'mc',q:'Uit welke stoffen ontstaat een vet (triglyceride)?',opts:['glycerol en drie vetzuren','glucose en drie vetzuren','glycerol en drie aminozuren','drie glucosemoleculen'],a:0,uitleg:'Een vet is een ester van glycerol (propaan-1,2,3-triol) en drie vetzuren.'},
 {id:'bc02',rtti:'T1',ld:'vet',type:'getal',q:'Hoeveel moleculen H₂ zijn nodig om één molecuul trioleïne (drie keer oliezuur, elk 1 C=C) volledig te harden?',a:3,tol:0,uitleg:'Drie C=C, elk één H₂.'},
 {id:'bc03',rtti:'R',ld:'vet',type:'mc',q:'Waarom zijn onverzadigde vetten vaak vloeibaar bij kamertemperatuur?',opts:['De cis-dubbele bindingen geven knikken, waardoor de moleculen slechter op elkaar passen','Ze bevatten meer O-atomen','Ze hebben waterstofbruggen tussen de moleculen','Ze zijn lichter dan water'],a:0,uitleg:'Minder contact tussen de staarten: zwakkere vanderwaalsbindingen, lager smeltpunt.'},
 {id:'bc04',rtti:'R',ld:'vet',type:'mc',q:'Wat ontstaat er bij het verzepen van een vet met natronloog?',opts:['glycerol en zeepionen','glycerol en waterstof','vetzuren en glucose','alleen water'],a:0,uitleg:'De esterbindingen splitsen met OH⁻: glycerol en RCOO⁻ (zeep).'},
 {id:'bc05',rtti:'R',ld:'vet',type:'mc',q:'Wat is de molecuulformule van tristearine (glycerol + 3 × C₁₇H₃₅COOH)?',opts:['C₅₇H₁₁₀O₆','C₅₇H₁₁₆O₉','C₅₄H₁₀₈O₆','C₅₇H₁₀₄O₆'],a:0,ftag:{1:'water'},uitleg:'C₃H₈O₃ + 3 C₁₈H₃₆O₂ − 3 H₂O = C₅₇H₁₁₀O₆.'},
 {id:'bc06',rtti:'R',ld:'suiker',type:'mc',q:'Welke formule heeft glucose?',opts:['C₆H₁₂O₆','C₁₂H₂₂O₁₁','C₆H₁₀O₅','CH₂O'],a:0,uitleg:'Glucose, fructose en galactose zijn alle drie C₆H₁₂O₆.'},
 {id:'bc07',rtti:'R',ld:'suiker',type:'mc',q:'Welke disacharide ontstaat uit glucose en fructose?',opts:['sacharose','maltose','lactose','zetmeel'],a:0,uitleg:'Glucose + fructose → sacharose (kristalsuiker).'},
 {id:'bc08',rtti:'T2',ld:'suiker',type:'getal',q:'Een zetmeelmolecuul bestaat uit 500 glucose-eenheden in één keten. Hoeveel watermoleculen zijn nodig om het volledig te hydrolyseren?',a:499,tol:0,fouten:[[500,'Tussen 500 eenheden zitten 499 bindingen.']],ftag:'water',uitleg:'Elke binding reageert met één H₂O: 499.'},
 {id:'bc09',rtti:'R',ld:'suiker',type:'koppel',q:'Koppel elk polysacharide aan waar het voorkomt.',paren:[['zetmeel','opslag in planten'],['glycogeen','opslag in lever en spieren'],['cellulose','celwanden van planten']],uitleg:'Alle drie zijn ketens van glucose.'},
 {id:'bc10',rtti:'R',ld:'eiwit',type:'mc',q:'Wat is de primaire structuur van een eiwit?',opts:['de volgorde van de aminozuren','de spiraalvorm','de vouwing van de hele keten','de samenwerking van meer ketens'],a:0,uitleg:'De primaire structuur ligt vast in het DNA.'},
 {id:'bc11',rtti:'R',ld:'eiwit',type:'mc',q:'Welke bindingen houden een α-helix in vorm?',opts:['waterstofbruggen','peptidebindingen','ionbindingen tussen metalen','covalente C=C-bindingen'],a:0,uitleg:'Waterstofbruggen tussen C=O en N–H van de keten.'},
 {id:'bc12',rtti:'R',ld:'eiwit',type:'mc',q:'Een ei wordt gekookt. Wat blijft er over van de structuur van de eiwitten?',opts:['de primaire structuur','de tertiaire structuur','de secundaire en tertiaire structuur','niets'],a:0,uitleg:'Denatureren verbreekt de vouwing, niet de peptidebindingen.'},
 {id:'bc13',rtti:'R',ld:'dna',type:'mc',q:'Met welke base paart guanine in DNA?',opts:['cytosine','adenine','thymine','uracil'],a:0,ftag:{1:'paar',2:'paar'},uitleg:'G–C, met drie waterstofbruggen.'},
 {id:'bc14',rtti:'T1',ld:'dna',type:'mc',q:'Wat is de complementaire streng van ATTGCA?',opts:['TAACGT','ATTGCA','UAACGU','TAAGCT'],a:0,ftag:{1:'paar',3:'paar'},uitleg:'A–T, T–A, T–A, G–C, C–G, A–T.'},
 {id:'bc15',rtti:'T2',ld:'dna',type:'getal',q:'Hoeveel waterstofbruggen zijn er tussen de strengen van een stuk DNA met de streng AGGCT?',a:13,tol:0,ftag:'paar',uitleg:'A 2 + G 3 + G 3 + C 3 + T 2 = 13.'},
 {id:'bc16',rtti:'T2',ld:'dna',type:'getal',q:'In dubbelstrengs DNA is 30% van de basen thymine. Hoeveel procent is guanine?',a:20,tol:0,uitleg:'T = A = 30%, dus G + C = 40% en G = 20%.'},
 {id:'bij1',rtti:"T2",ld:"suiker",type:"mc",q:"Waarom lost glucose goed op in water?",opts:["De vele OH-groepen vormen waterstofbruggen met water.", "Glucose bestaat uit ionen.", "Glucose reageert met water tot een zuur.", "Glucose heeft alleen apolaire bindingen."],a:0,uitleg:"Zetmeel heeft ook OH-groepen, maar de moleculen zijn heel groot."},
 {id:'bij2',rtti:"R",ld:"eiwit",type:"mc",q:"Wat bepaalt de tertiaire structuur van een eiwit?",opts:["de bindingen tussen de restgroepen", "alleen het aantal aminozuren", "de peptidebindingen", "het water dat vrijkomt bij de vorming"],a:0,uitleg:"Denk aan zwavelbruggen, ionbindingen, waterstofbruggen en vanderwaalsbindingen tussen de restgroepen."},
 {id:'bij3',rtti:"T2",ld:"eiwit",type:"getal",q:"Een tripeptide wordt volledig gehydrolyseerd. Hoeveel watermoleculen zijn daarvoor nodig?",a:2,tol:2e-06,eenheid:"",fouten:[[3, "Tel de bindingen, niet de aminozuren."]],uitleg:"Drie aminozuren zijn verbonden door 2 peptidebindingen. Per binding is 1 watermolecuul nodig: 2."},
 {id:'bij4',rtti:"T2",ld:"dna",type:"mc",q:"Een stuk DNA heeft veel G–C-paren. Waarom is er meer warmte nodig om de strengen te scheiden?",opts:["Een G–C-paar heeft drie waterstofbruggen en een A–T-paar twee.", "G en C zijn zwaarder.", "G–C-paren hebben atoombindingen tussen de strengen.", "G en C zitten alleen aan het begin."],a:0,uitleg:"Meer waterstofbruggen houden de strengen steviger bij elkaar."},
 {id:'bij5',rtti:"I",ld:"vet",type:"mc",q:"Bij het harden van olie ontstaat soms een trans-dubbele binding in plaats van een cis-dubbele binding. De staart heeft dan geen knik. Wat verwacht je van het smeltpunt, vergeleken met hetzelfde vet met cis-bindingen?",opts:["hoger, want de rechte staarten passen beter op elkaar", "lager, want de rechte staarten passen slechter op elkaar", "hetzelfde, want de molecuulmassa is gelijk", "hetzelfde, want er is nog steeds een dubbele binding"],a:0,uitleg:"Niet de dubbele binding zelf verlaagt het smeltpunt, maar de knik. Zonder knik is er meer contact tussen de moleculen."},
 {id:'bij6',rtti:"I",ld:"suiker",type:"mc",q:"Zetmeel en cellulose bestaan allebei uit ketens van glucose. Je kunt zetmeel verteren en cellulose niet. Wat is de beste verklaring?",opts:["De glucose-eenheden zitten anders aan elkaar. Cellulose past niet in jouw enzymen.", "Cellulose bestaat uit een ander soort atomen dan zetmeel.", "Cellulose kan nooit worden gehydrolyseerd, door geen enkel organisme.", "Zetmeel bevat meer energie en valt daarom vanzelf uit elkaar."],a:0,uitleg:"Een enzym is specifiek: een andere ruimtelijke vorm past niet. Bacteriën in de pens van een koe hebben wel een enzym voor cellulose."},
 {id:'bij7',rtti:"I",ld:"eiwit",type:"mc",q:"Je lichaam verteert een gekookt ei makkelijker dan een rauw ei. Wat is daarvoor een goede verklaring?",opts:["De eiwitketen is ontvouwen, zodat verteringsenzymen er makkelijker bij kunnen.", "Door het koken zijn de peptidebindingen al verbroken.", "Door het koken is de primaire structuur veranderd.", "Gekookt eiwit bestaat uit andere aminozuren dan rauw eiwit."],a:0,uitleg:"Bij denatureren gaat alleen de vouwing verloren. De peptidebindingen blijven heel, maar liggen daarna meer open."},
 {id:'bij8',rtti:"I",ld:"eiwit",type:"open",q:"Een eiwit heeft 146 aminozuren. Door een fout in het DNA is er één anders. Toch werkt het eiwit niet goed meer. Leg uit hoe dat kan.",model:"Het andere aminozuur heeft een andere zijgroep. Die vormt andere bindingen met de rest van de keten. Daardoor vouwt het eiwit anders en klopt de vorm niet meer.",punten:[["De zijgroep van het nieuwe aminozuur vormt andere bindingen.", 1], ["Daardoor verandert de vouwing (tertiaire structuur), en dus de werking.", 1]],p:2,uitleg:"De primaire structuur bepaalt hoe de keten vouwt. Sikkelcelziekte ontstaat zo."},
 {id:'bij9',rtti:"I",ld:"dna",type:"mc",q:"Het erfelijk materiaal van een virus bevat 31% adenine en 18% thymine. Wat kun je daaruit afleiden?",opts:["Het DNA is niet dubbelstrengs.", "Het virus heeft RNA in plaats van DNA.", "Er zit 31% guanine in.", "De twee strengen zijn precies gelijk."],a:0,uitleg:"In dubbelstrengs DNA hoort bij elke A een T, dus die percentages zijn dan gelijk. Er is thymine, dus het is wel DNA."}
 ]
});
})();
