/* Vragenbank: Polymeren (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Polymeren: verestering en hydrolyse, additie- en
   condensatiepolymerisatie, thermoplasten en thermoharders, eiwitten.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/polymeren/','Oefen dit bij Polymeren'];

TOETSLAB.add({
 foutsoorten:{
  esternaam:{t:'Je draait de delen van de esternaam om',tip:'Eerst de alkylgroep van het alkanol, dan het zuurdeel met -oaat.'},
  dubbel:{t:'Je laat de dubbele binding in het polymeer staan',tip:'Bij additie klapt de C=C open: in het polymeer zitten alleen enkele bindingen.'},
  water:{t:'Je telt het aantal watermoleculen verkeerd',tip:'Eén H₂O per ester- of peptidebinding; n monomeren in een keten geven n − 1 bindingen.'},
 },
 id:'polymeren', vak:'scheikunde', titel:'Polymeren', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Verestering en hydrolyse, additie- en condensatiepolymerisatie, polyesters en polyamiden, thermoplasten en thermoharders, eiwitten.',
 leerdoelen:[
  {id:'ester',t:'Je kunt de vorming en hydrolyse van een ester beschrijven en de ester benoemen.',lab:L},
  {id:'additie',t:'Je kunt bij een monomeer met een C=C de herhalingseenheid van het additiepolymeer geven, en andersom.',lab:L},
  {id:'condensatie',t:'Je kunt polyesters en polyamiden herkennen en de monomeren afleiden.',lab:L},
  {id:'netwerk',t:'Je kunt uitleggen wanneer een thermoplast of een thermoharder ontstaat.',lab:L},
  {id:'eiwit',t:'Je kunt de vorming van peptidebindingen en de hydrolyse van eiwitten beschrijven.',lab:L},
 ],
 vragen:[
 /* ---------- verestering en hydrolyse ---------- */
 {id:'pm01',rtti:'R',ld:'ester',type:'mc',q:'Welk klein molecuul komt vrij bij een verestering?',opts:['water','waterstof','koolstofdioxide','methaan'],a:0,uitleg:'Het zuur verliest OH, het alkanol H: samen H₂O.'},
 {id:'pm02',rtti:'T1',ld:'ester',type:'mc',q:'Welke ester ontstaat uit propaanzuur en methanol?',opts:['methylpropanoaat','propylmethanoaat','methylpropaanzuur','propylmethanol'],a:0,ftag:{1:'esternaam'},uitleg:'Eerst de alkylgroep van het alkanol (methyl), dan het zuurdeel met -oaat (propanoaat).'},
 {id:'pm03',rtti:'T1',ld:'ester',type:'mc',q:'Ethylbutanoaat wordt gehydrolyseerd. Welke stoffen ontstaan?',opts:['ethanol en butaanzuur','butaan-1-ol en ethaanzuur','ethaanzuur en butaanzuur','ethanol en butanol'],a:0,ftag:{1:'esternaam'},uitleg:'Ethyl komt van het alkanol (ethanol), butanoaat van het zuur (butaanzuur).'},
 {id:'pm04',rtti:'T2',ld:'ester',type:'mc',q:'Wat is de molecuulformule van ethylethanoaat?',opts:['C₄H₈O₂','C₄H₁₀O₂','C₄H₈O','C₃H₆O₂'],a:0,uitleg:'C₂H₄O₂ + C₂H₆O − H₂O = C₄H₈O₂.'},

 /* ---------- additie ---------- */
 {id:'pm05',rtti:'R',ld:'additie',type:'mc',q:'Welke eigenschap moet een monomeer hebben voor additiepolymerisatie?',opts:['een C=C-binding','twee OH-groepen','een COOH-groep','een ring'],a:0,uitleg:'De dubbele binding klapt open; zo koppelen de monomeren aan elkaar.'},
 {id:'pm06',rtti:'T1',ld:'additie',type:'mc',q:'Welke herhalingseenheid hoort bij polypropeen?',opts:['–CH₂–CH(CH₃)–','–CH₂–CH₂–CH₂–','–CH=C(CH₃)–','–CH₂–CH₂–'],a:0,ftag:{2:'dubbel'},uitleg:'Twee C-atomen uit de dubbele binding; de CH₃ hangt aan de keten.'},
 {id:'pm07',rtti:'T1',ld:'additie',type:'mc',q:'PVC heeft de herhalingseenheid –CH₂–CHCl–. Wat is het monomeer?',opts:['chlooretheen','chloorethaan','1,2-dichlooretheen','chloorpropeen'],a:0,uitleg:'Zet een dubbele binding tussen de twee C-atomen: CH₂=CHCl.'},
 {id:'pm08',rtti:'T2',ld:'additie',type:'mc',q:'Waarom komt er bij additiepolymerisatie geen water vrij?',opts:['Alle atomen van de monomeren komen in het polymeer terecht','Water verdampt meteen','De reactie gebeurt zonder zuurstof','Water reageert met de katalysator'],a:0,uitleg:'Alleen de dubbele bindingen veranderen; er wordt niets afgesplitst.'},

 /* ---------- condensatie ---------- */
 {id:'pm09',rtti:'R',ld:'condensatie',type:'mc',q:'Welk paar monomeren kan een polyester vormen?',opts:['ethaan-1,2-diol en butaandizuur','etheen en propeen','ethanol en ethaanzuur','ethaan-1,2-diamine en ethaan-1,2-diol'],a:0,uitleg:'Twee OH-groepen en twee COOH-groepen: de keten kan aan beide kanten groeien. Ethanol en ethaanzuur geven maar één ester.'},
 {id:'pm10',rtti:'T1',ld:'condensatie',type:'mc',q:'Nylon-6,6 wordt gemaakt van hexaan-1,6-diamine en hexaandizuur. Welke binding zit in de keten?',opts:['amidebinding –CO–NH–','esterbinding –COO–','C=C','etherbinding –O–'],a:0,uitleg:'NH₂ + COOH geeft een amidebinding en water.'},
 {id:'pm11',rtti:'T2',ld:'condensatie',type:'getal',q:'Een polyester ontstaat uit 50 moleculen diol en 50 moleculen dizuur tot één lange keten. Hoeveel watermoleculen komen vrij?',a:99,tol:0,fouten:[[100,'Tel de bindingen: 100 monomeren in een keten hebben 99 bindingen.'],[50,'Elk paar levert meer dan één binding.']],ftag:'water',uitleg:'100 monomeren in één keten: 99 esterbindingen, dus 99 H₂O.'},
 {id:'pm12',rtti:'T1',ld:'condensatie',type:'mc',q:'Uit welk monomeer bestaat PLA, met de herhalingseenheid –O–CH(CH₃)–CO–?',opts:['2-hydroxypropaanzuur','propaan-1,2-diol','propeen','propaanzuur'],a:0,uitleg:'Knip de esterbinding: de O krijgt een H, de C=O een OH. Eén monomeer met een OH- en een COOH-groep.'},
 {id:'pm13',rtti:'I',ld:'condensatie',type:'mc',q:'Waarom is PLA wel afbreekbaar in compost en polyetheen niet?',opts:['De esterbindingen in PLA kunnen worden gehydrolyseerd','PLA heeft geen C-atomen','Polyetheen lost op in water','PLA is een thermoharder'],a:0,uitleg:'Water (met enzymen of zuur) kan esterbindingen verbreken. In PE zitten alleen C–C- en C–H-bindingen.'},

 /* ---------- thermoplast / thermoharder ---------- */
 {id:'pm14',rtti:'R',ld:'netwerk',type:'mc',q:'Wat gebeurt er met een thermoharder als je hem sterk verhit?',opts:['Hij ontleedt voordat hij smelt','Hij wordt zacht en vervormbaar','Hij verdampt','Hij lost op'],a:0,uitleg:'De moleculen zitten in een netwerk vast; ze kunnen niet langs elkaar glijden.'},
 {id:'pm15',rtti:'T1',ld:'netwerk',type:'mc',q:'Welk monomeer kan samen met butaandizuur een netwerkpolymeer vormen?',opts:['propaan-1,2,3-triol','ethaan-1,2-diol','ethanol','propeen'],a:0,uitleg:'Drie OH-groepen: de ketens worden aan elkaar gekoppeld.'},
 {id:'pm16',rtti:'T2',ld:'netwerk',type:'mc',q:'Waarom kun je een thermoplast wel omsmelten?',opts:['De ketens zijn niet aan elkaar gebonden en kunnen langs elkaar schuiven','De ketens zijn heel kort','Er zitten geen C-atomen in','Het is een netwerk'],a:0,uitleg:'Tussen losse ketens zitten alleen vanderwaalsbindingen; die laten bij verwarmen los.'},

 /* ---------- eiwitten ---------- */
 {id:'pm17',rtti:'R',ld:'eiwit',type:'mc',q:'Welke groepen reageren bij het vormen van een peptidebinding?',opts:['COOH en NH₂','OH en OH','COOH en OH','C=C en NH₂'],a:0,uitleg:'De COOH van het ene aminozuur en de NH₂ van het volgende: –CO–NH– en water.'},
 {id:'pm18',rtti:'T1',ld:'eiwit',type:'getal',q:'Een eiwit bestaat uit 120 aminozuren in één keten. Hoeveel peptidebindingen heeft het?',a:119,tol:0,fouten:[[120,'Tussen 120 aminozuren zitten 119 bindingen.']],ftag:'water',uitleg:'n aminozuren geven n − 1 peptidebindingen.'},
 {id:'pm19',rtti:'T2',ld:'eiwit',type:'getal',q:'Hoeveel verschillende dipeptiden kun je maken uit glycine en alanine, als je elk aminozuur ook twee keer mag gebruiken?',a:4,tol:0,uitleg:'Gly-Gly, Gly-Ala, Ala-Gly en Ala-Ala: de volgorde telt.'},
 {id:'pm20',rtti:'T1',ld:'eiwit',type:'mc',q:'Wat gebeurt er bij de vertering van eiwitten?',opts:['Peptidebindingen worden gehydrolyseerd tot aminozuren','Aminozuren worden aan elkaar gekoppeld','Eiwitten worden verbrand tot CO₂','De C=C-bindingen klappen open'],a:0,uitleg:'Enzymen splitsen de peptidebindingen met water.'},
 {id:'bij1',rtti:"T2",ld:"ester",type:"mc",q:"Waarom heeft een ester een lager kookpunt dan het alkaanzuur met dezelfde molecuulformule?",opts:["Estermoleculen vormen onderling geen waterstofbruggen.", "Estermoleculen zijn veel lichter.", "Esters bevatten geen zuurstof.", "Esters hebben ionbindingen."],a:0,uitleg:"Een ester heeft geen H aan een O-atoom."},
 {id:'bij2',rtti:"T2",ld:"additie",type:"getal",q:"Een polyetheenketen heeft een massa van 42 000 u. Uit hoeveel etheenmoleculen (28 u) is hij ontstaan?",a:1500,tol:1,eenheid:"",uitleg:"42 000 / 28 = 1500. Bij additie valt er niets af."},
 {id:'bij3',rtti:"T1",ld:"netwerk",type:"mc",q:"Wat is het kenmerk van een netwerkpolymeer?",opts:["De ketens zijn met atoombindingen aan elkaar gekoppeld.", "De ketens zijn korter dan bij een thermoplast.", "De ketens liggen los naast elkaar.", "Het bestaat uit ionen."],a:0,uitleg:"Die dwarsverbindingen blijven bij verwarmen bestaan. Het materiaal wordt dus niet zacht."},
 {id:'bij4',rtti:"T2",ld:"netwerk",type:"mc",q:"Je wilt een netwerkpolymeer maken door condensatie. Aan welke eis moeten de monomeren samen voldoen?",opts:["Minstens één monomeer heeft drie of meer reactieve groepen.", "Elk monomeer heeft precies één reactieve groep.", "Elk monomeer heeft precies twee reactieve groepen.", "Alle monomeren hebben een C=C-binding."],a:0,uitleg:"Met alleen twee groepen per monomeer krijg je lineaire ketens."},
 {id:'bij5',rtti:"T2",ld:"eiwit",type:"mc",q:"Nylon en eiwitten lijken op elkaar. Welke binding hebben ze gemeen?",opts:["de amidebinding –CO–NH–", "de esterbinding –CO–O–", "de C=C-binding", "de zwavelbrug"],a:0,uitleg:"Bij eiwitten noem je deze binding een peptidebinding."}
 ]
});
})();
