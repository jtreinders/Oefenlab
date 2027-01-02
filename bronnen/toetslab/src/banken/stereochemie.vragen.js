/* Vragenbank: Stereochemie (hoger onderwijs, ook 6 vwo)
   Eigen vragen bij het Stereolab (hoger-onderwijs/stereolab/): chirale centra, CIP-prioriteiten,
   R en S (in 3D, wig-streep en Fischer), D/L en het verband tussen stereo-isomeren.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/stereolab/index.html?tab=uitleg','Oefen dit in het Stereolab'];

TOETSLAB.add({
 id:'stereochemie', soorten:true, vak:'hoger-onderwijs', titel:'Stereochemie', jaren:[6], niveaus:['vwo'],
 omschrijving:'Chirale centra, prioriteiten volgens de CIP-regels, R en S in 3D, wig-streep en Fischerprojectie, D/L, enantiomeren en diastereomeren.',
 foutsoorten:{
  omdraaien:{t:'Je vergeet om te draaien',tip:'Wijst groep 4 naar je toe (wig, of horizontaal in een Fischerprojectie)? Dan is de draairichting die je ziet precies omgekeerd.'},
  prio:{t:'Je bepaalt de prioriteit verkeerd',tip:'Kijk eerst naar het atoomnummer van het atoom aan het chirale centrum. Bij gelijkspel vergelijk je de atomen daarachter.'},
 },
 leerdoelen:[
  {id:'herken',t:'Je kunt een chiraal centrum herkennen: een C-atoom met vier verschillende groepen.',lab:LAB},
  {id:'prio',t:'Je kunt de vier groepen rond een chiraal centrum rangschikken volgens de CIP-regels.',lab:LAB},
  {id:'rs3d',t:'Je kunt in een 3D-model bepalen of een centrum R of S is.',lab:LAB},
  {id:'wig',t:'Je kunt R of S bepalen uit een wig-streeptekening.',lab:LAB},
  {id:'fischer',t:'Je kunt een Fischerprojectie lezen, R of S bepalen en D of L aangeven.',lab:LAB},
  {id:'verband',t:'Je kunt het verband tussen twee structuren bepalen: identiek, enantiomeren, diastereomeren of meso.',lab:LAB},
 ],
 vragen:[
 /* ---------- herken ---------- */
 {id:'st01',rtti:'R',ld:'herken',type:'mc',q:'Wanneer is een koolstofatoom een chiraal centrum?',opts:['Als er vier verschillende groepen aan vastzitten.','Als er een dubbele binding aan zit.','Als er twee H-atomen aan vastzitten.','Als het in een ring zit.'],a:0,uitleg:'Vier verschillende groepen: dan is het spiegelbeeld niet gelijk aan het origineel.'},
 {id:'st02',rtti:'T1',ld:'herken',type:'getal',q:'Hoeveel chirale centra heeft butaan-2-ol (CH₃–CH(OH)–CH₂–CH₃)?',a:1,tol:0,uitleg:'C2 heeft H, OH, CH₃ en CH₂CH₃: vier verschillende groepen.'},
 {id:'st03',rtti:'T1',ld:'herken',type:'getal',q:'Hoeveel chirale centra heeft propaan-2-ol (CH₃–CH(OH)–CH₃)?',a:0,tol:0,uitleg:'C2 heeft twee gelijke CH₃-groepen. Dus geen chiraal centrum.'},
 {id:'st04',rtti:'R',ld:'herken',type:'getal',q:'Hoeveel stereo-isomeren kan een molecuul met 3 chirale centra maximaal hebben?',a:8,tol:0,uitleg:'Maximaal 2ⁿ = 2³ = 8. Bij een meso-vorm zijn het er minder.'},

 /* ---------- prio ---------- */
 {id:'st05',rtti:'R',ld:'prio',type:'mc',q:'Welke groep heeft de hoogste prioriteit volgens de CIP-regels?',opts:['–Br','–Cl','–OH','–CH₃'],a:0,ftag:'prio',uitleg:'Het atoom met het hoogste atoomnummer wint: Br (35) > Cl (17) > O (8) > C (6).'},
 {id:'st06',rtti:'T1',ld:'prio',type:'mc',q:'Wat is de goede volgorde van hoog naar laag?',opts:['–OH > –NH₂ > –CH₃ > –H','–NH₂ > –OH > –CH₃ > –H','–CH₃ > –OH > –NH₂ > –H','–H > –CH₃ > –NH₂ > –OH'],a:0,ftag:'prio',uitleg:'O (8) > N (7) > C (6) > H (1).'},
 {id:'st07',rtti:'T1',ld:'prio',type:'mc',q:'Welke heeft de hoogste prioriteit: –CHO of –CH₂OH?',opts:['–CHO, want de dubbel gebonden O telt twee keer: (O, O, H) tegen (O, H, H).','–CH₂OH, want die heeft meer H-atomen.','Ze zijn gelijk.','–CH₂OH, want daar zit een OH-groep aan.'],a:0,ftag:'prio',uitleg:'Bij een dubbele binding tel je het atoom twee keer. (O, O, H) wint van (O, H, H).'},
 {id:'st08',rtti:'T1',ld:'prio',type:'mc',q:'Welke groep wint: –CH₂CH₃ of –CH₃?',opts:['–CH₂CH₃: daarachter staat (C, H, H) tegen (H, H, H).','–CH₃, want die is kleiner.','Ze zijn gelijk, want beide beginnen met C.','Dat hangt af van de ruimtelijke stand.'],a:0,ftag:'prio',uitleg:'Gelijkspel op het eerste atoom: vergelijk de atomen daarachter. C wint van H.'},

 /* ---------- rs3d ---------- */
 {id:'st09',rtti:'R',ld:'rs3d',type:'mc',q:'Hoe kijk je naar het molecuul om R of S te bepalen?',opts:['Met groep 4 (laagste prioriteit) van je af.','Met groep 1 van je af.','Met groep 4 naar je toe.','Van opzij, langs de C–C-binding.'],a:0,ftag:{2:'omdraaien'},uitleg:'Groep 4 wijst van je af. Dan volg je 1 → 2 → 3.'},
 {id:'st10',rtti:'R',ld:'rs3d',type:'mc',q:'Groep 4 wijst van je af. 1 → 2 → 3 draait met de klok mee. Is het centrum R of S?',opts:['R','S'],a:0,uitleg:'Met de klok mee = R (rectus). Tegen de klok in = S (sinister).'},
 {id:'st11',rtti:'R',ld:'rs3d',type:'mc',q:'Wat gebeurt er met de aanduiding als je twee groepen aan een chiraal centrum verwisselt?',opts:['R wordt S (of S wordt R).','Er verandert niets.','Het centrum is niet meer chiraal.','Het wordt meso.'],a:0,uitleg:'Eén verwisseling geeft het spiegelbeeld: de aanduiding draait om.'},
 {id:'st12',rtti:'T2',ld:'rs3d',type:'mc',q:'Een molecuul draait als geheel 180° om een as. Wat gebeurt er met R of S?',opts:['Niets: draaien verandert de configuratie niet.','R wordt S.','Het wordt racemisch.','Je kunt het niet meer bepalen.'],a:0,uitleg:'Draaien is geen spiegelen. De configuratie blijft gelijk.'},

 /* ---------- wig ---------- */
 {id:'st13',rtti:'R',ld:'wig',type:'koppel',q:'Koppel de lijn in een wig-streeptekening aan de betekenis.',paren:[['dichte wig','naar je toe'],['streepjeswig','van je af'],['gewone lijn','in het vlak van het papier']],p:2,uitleg:'Wig = naar je toe, streepjes = van je af, gewone lijn = in het vlak.'},
 {id:'st14',rtti:'R',ld:'wig',type:'mc',q:'Groep 4 staat op een streepjeswig. Je ziet 1 → 2 → 3 met de klok mee. Is het centrum R of S?',opts:['R','S'],a:0,uitleg:'Groep 4 wijst al van je af. Je mag direct aflezen: met de klok mee = R.'},
 {id:'st15',rtti:'R',ld:'wig',type:'mc',q:'Groep 4 staat op een dichte wig. Je ziet 1 → 2 → 3 met de klok mee. Is het centrum R of S?',opts:['S','R'],a:0,ftag:{1:'omdraaien'},uitleg:'Groep 4 wijst naar je toe. Wat je ziet is omgekeerd: met de klok mee wordt S.'},
 {id:'st16',rtti:'T1',ld:'wig',type:'mc',q:'Je verwisselt in een tekening de wig en de streepjeswig. Wat gebeurt er?',opts:['Je tekent het spiegelbeeld: R wordt S.','Er verandert niets.','Het chirale centrum verdwijnt.','Je krijgt een diastereomeer.'],a:0,uitleg:'Voor en achter wisselen geeft het spiegelbeeld van dat centrum.'},

 /* ---------- fischer ---------- */
 {id:'st17',rtti:'R',ld:'fischer',type:'mc',q:'Wat betekenen de horizontale lijnen in een Fischerprojectie?',opts:['Die groepen wijzen naar je toe.','Die groepen wijzen van je af.','Die groepen liggen in het vlak.','Dat zijn dubbele bindingen.'],a:0,uitleg:'Horizontaal = naar je toe. Verticaal = van je af.'},
 {id:'st18',rtti:'T1',ld:'fischer',type:'mc',q:'In een Fischerprojectie staat H horizontaal. Je ziet 1 → 2 → 3 tegen de klok in. Is het centrum R of S?',opts:['R','S'],a:0,ftag:{1:'omdraaien'},uitleg:'H (groep 4) wijst naar je toe. Draai om: tegen de klok in wordt R.'},
 {id:'st19',rtti:'R',ld:'fischer',type:'mc',q:'Wanneer is een suiker in de Fischerprojectie een D-suiker?',opts:['Als de OH aan het onderste chirale C-atoom rechts staat.','Als de OH aan het bovenste C-atoom links staat.','Als het molecuul R is.','Als alle OH-groepen rechts staan.'],a:0,uitleg:'D/L kijkt naar het chirale C-atoom dat het verst van de C=O staat: OH rechts = D.'},
 {id:'st20',rtti:'R',ld:'fischer',type:'mc',q:'Is een D-suiker altijd R aan elk chiraal centrum?',opts:['Nee, D/L en R/S zijn verschillende systemen.','Ja, D betekent altijd R.','Ja, maar alleen bij glucose.','Nee, D betekent altijd S.'],a:0,uitleg:'D/L kijkt naar één centrum en een vaste afspraak. R/S volgt de CIP-prioriteiten per centrum.'},

 /* ---------- verband ---------- */
 {id:'st21',rtti:'R',ld:'verband',type:'mc',q:'Wat zijn enantiomeren?',opts:['Stereo-isomeren die elkaars spiegelbeeld zijn en niet gelijk.','Stereo-isomeren die geen spiegelbeeld van elkaar zijn.','Moleculen met een andere volgorde van atomen.','Twee tekeningen van hetzelfde molecuul.'],a:0,uitleg:'Enantiomeren: elk chiraal centrum is omgekeerd (R ↔ S).'},
 {id:'st22',rtti:'T1',ld:'verband',type:'mc',q:'Molecuul A is (2R,3R), molecuul B is (2R,3S). Wat is het verband?',opts:['diastereomeren','enantiomeren','identiek','constitutie-isomeren'],a:0,uitleg:'Niet alle centra zijn omgekeerd, maar wel een deel. Dan zijn het diastereomeren.'},
 {id:'st23',rtti:'T1',ld:'verband',type:'mc',q:'Molecuul A is (2R,3R), molecuul B is (2S,3S). Wat is het verband?',opts:['enantiomeren','diastereomeren','identiek','meso'],a:0,uitleg:'Alle centra zijn omgekeerd: spiegelbeelden.'},
 {id:'st24',rtti:'R',ld:'verband',type:'mc',q:'Wat is een mesoverbinding?',opts:['Een molecuul met chirale centra dat toch niet chiraal is, door een inwendig spiegelvlak.','Een mengsel van twee enantiomeren.','Een molecuul zonder koolstof.','Een molecuul met maar één chiraal centrum.'],a:0,uitleg:'Bijvoorbeeld meso-wijnsteenzuur: (2R,3S), met een spiegelvlak in het midden.'},
 {id:'bij1',rtti:"T1",ld:"herken",type:"getal",q:"Hoeveel chirale centra heeft 2,3-dibroompentaan (CH₃–CHBr–CHBr–CH₂–CH₃)?",reken:true,a:2,tol:0.02,eenheid:"",uitleg:"C2 en C3 hebben elk vier verschillende groepen. Dat zijn 2 chirale centra."},
 {id:'bij2',rtti:"T1",ld:"prio",type:"mc",q:"Welke groep heeft de hoogste CIP-prioriteit?",opts:["–Br", "–OCH₃", "–NH₂", "–CH₂CH₃"],a:0,uitleg:"Kijk naar het atoomnummer van het eerste atoom: Br (35) gaat voor O (8), N (7) en C (6)."},
 {id:'bij3',rtti:"T1",ld:"rs3d",type:"mc",q:"Groep 4 wijst naar je toe. Je ziet 1 → 2 → 3 tegen de klok in draaien. Is het centrum R of S?",opts:["R", "S", "geen van beide", "dat kun je niet weten"],a:0,uitleg:"Je kijkt van de verkeerde kant, dus je draait de uitkomst om. Tegen de klok in lijkt S en is hier R."},
 {id:'bij4',rtti:"T1",ld:"wig",type:"mc",q:"In een tekening staat –OH op een volle wig. Je tekent het molecuul over en zet –OH op een streepjeswig en H op een volle wig. Wat heb je getekend?",opts:["het andere enantiomeer", "hetzelfde molecuul", "een constitutie-isomeer", "een andere conformatie"],a:0,uitleg:"Twee groepen wisselen aan een chiraal centrum draait R en S om."},
 {id:'bij5',rtti:"R",ld:"fischer",type:"mc",q:"Je draait een Fischerprojectie 180° in het vlak van het papier. Wat gebeurt er met de aanduiding R of S?",opts:["Die blijft gelijk.", "Die draait om.", "Het molecuul wordt meso.", "Dat hangt af van het aantal C-atomen."],a:0,uitleg:"Na 180° wijzen horizontale bindingen nog steeds naar je toe. Na 90° mag dat niet: dan verandert hun betekenis."},
 {id:'bij6',rtti:"T2",ld:"verband",type:"mc",q:"cis-1,2-dimethylcyclopropaan en trans-1,2-dimethylcyclopropaan zijn …",opts:["diastereomeren", "enantiomeren", "identiek", "constitutie-isomeren"],a:0,uitleg:"Het zijn stereo-isomeren die niet elkaars spiegelbeeld zijn."},
 {id:'bij7',rtti:"I",ld:"verband",type:"mc",q:"Van een geneesmiddel werkt de R-vorm en is de S-vorm schadelijk. In het lichaam verandert de R-vorm binnen een paar uur in een mengsel van R en S. Helpt het om alleen de R-vorm te verkopen?",opts:["Nee, de S-vorm ontstaat dan toch.", "Ja, de S-vorm zit niet in de pil.", "Ja, R en S zijn in het lichaam gelijk."],a:0,uitleg:"Zuiver R innemen is niet genoeg als het centrum in het lichaam omklapt. Zoiets speelt bij de stof thalidomide."},
 {id:'bij8',rtti:"I",ld:"verband",type:"mc",q:"Je kunt enantiomeren scheiden door ze langs een vulling te laten stromen die zelf uit één enantiomeer bestaat. Waarom werkt dat?",opts:["R en S hechten niet even sterk aan de vulling.", "R en S hebben een ander kookpunt.", "R en S hebben een andere molecuulmassa."],a:0,uitleg:"R met de vulling en S met de vulling zijn geen spiegelbeelden van elkaar. Zulke combinaties verschillen in energie, net als diastereomeren."},
 {id:'bij9',rtti:"I",ld:"verband",type:"mc",q:"Een stof met twee gelijke chirale centra draait gepolariseerd licht niet. Het kan de mesovorm zijn of een racemaat. Welke proef geeft de doorslag?",opts:["Kijk of je er twee enantiomeren uit kunt scheiden.", "Meet de draaiing nog een keer in een langere buis.", "Bepaal de molecuulformule van de stof."],a:0,uitleg:"Een racemaat is een mengsel van twee stoffen. De mesovorm is één stof. In beide gevallen blijft de draaiing nul, hoe lang de buis ook is."},
 {id:'bij10',rtti:"I",ld:"herken",type:"mc",q:"Een N-atoom met drie verschillende groepen en een vrij elektronenpaar lijkt een chiraal centrum. Toch kun je de twee spiegelbeelden van zo’n amine meestal niet scheiden. Waarom?",opts:["Het N-atoom klapt steeds heel snel om.", "Het N-atoom heeft altijd twee gelijke groepen.", "Een elektronenpaar telt nooit als groep."],a:0,uitleg:"De drie groepen klappen om als een paraplu in de wind. Bij kamertemperatuur gaan de spiegelbeelden voortdurend in elkaar over."},
 {id:'bij11',rtti:"I",ld:"herken",type:"mc",q:"Een gewone chemische stof maakt van een vlakke C=O-groep een racemaat. Een enzym maakt van dezelfde stof maar één enantiomeer. Hoe kan het enzym dat?",opts:["Het enzym is zelf chiraal en laat één kant vrij.", "Het enzym maakt de reactie veel langzamer.", "Het enzym draait alle verkeerde moleculen later om."],a:0,uitleg:"In het enzym past de stof maar op één manier. De aanval komt daardoor steeds van dezelfde kant van het vlak."}
 ]
});
})();
