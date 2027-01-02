/* Vragenbank: Organische naamgeving (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Organische naamgeving: stofklassen, systematische namen van
   alkanen, alkenen, halogeenalkanen, alkanolen, amines, alkaanzuren, esters, aldehyden en
   ketonen, twee soorten karakteristieke groepen, cycloalkanen en isomeren.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/naamgeving/','Oefen dit bij Organische naamgeving'];

TOETSLAB.add({
 foutsoorten:{
  langste:{t:'Je kiest niet de langste keten als hoofdketen',tip:'Tel alle routes, ook door de zijtakken heen.'},
  nummer:{t:'Je nummert vanaf de verkeerde kant',tip:'Laagste nummer voor de hoofdgroep, dan de dubbele binding, dan de zijgroepen.'},
  alfabet:{t:'Je zet de voorvoegsels niet op alfabetische volgorde',tip:'Alfabetisch, en di- of tri- tellen niet mee.'},
  uitgang:{t:'Je kiest de verkeerde uitgang',tip:'Zoek de belangrijkste karakteristieke groep: zuur, ester, aldehyde, keton, alkanol, amine.'},
 },
 id:'naamgeving', soorten:true, vak:'scheikunde', titel:'Organische naamgeving', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Systematische namen van koolstofverbindingen: alkanen, alkenen, halogeenalkanen, alkanolen, amines, alkaanzuren, esters, aldehyden, ketonen en isomeren.',
 leerdoelen:[
  {id:'klassen',t:'Je kunt karakteristieke groepen en stofklassen herkennen in een structuurformule.',lab:L},
  {id:'alkanen',t:'Je kunt vertakte alkanen benoemen: hoofdketen, zijgroepen, nummering en alfabetische volgorde.',lab:L},
  {id:'alkenen',t:'Je kunt alkenen en alkynen benoemen met de plaats van de meervoudige binding.',lab:L},
  {id:'halogeen',t:'Je kunt halogeenalkanen benoemen.',lab:L},
  {id:'olamine',t:'Je kunt alkanolen en amines benoemen.',lab:L},
  {id:'zuurester',t:'Je kunt alkaanzuren en esters benoemen.',lab:L},
  {id:'alon',t:'Je kunt aldehyden en ketonen benoemen (vwo).',lab:L},
  {id:'twee',t:'Je kunt stoffen met twee soorten karakteristieke groepen benoemen (vwo).',lab:L},
  {id:'isomeren',t:'Je kunt isomeren herkennen en molecuulformules afleiden uit een naam.',lab:L},
  {id:'stereo',t:'Je kunt cis-trans-isomerie en asymmetrische C-atomen herkennen en het aantal stereo-isomeren bepalen (vwo).',lab:L},
 ],
 vragen:[
 /* ---------- stofklassen ---------- */
 {id:'ng01',rtti:'R',ld:'klassen',type:'koppel',q:'Koppel elke groep aan de uitgang van de naam.',paren:[['–OH','-ol'],['–NH₂','-amine'],['–COOH','-zuur'],['C=C','-een']],uitleg:'Een ester eindigt op -oaat, een aldehyde op -al en een keton op -on.'},
 {id:'ng02',rtti:'T1',ld:'klassen',type:'mc',q:'Tot welke stofklasse hoort CH₃–COO–CH₃?',opts:['ester','alkaanzuur','alkanol','keton'],a:0,uitleg:'Een C-atoom met =O én –O–C is een ester: methylethanoaat.'},
 {id:'ng03',rtti:'T1',ld:'klassen',type:'mc',q:'Welke stof is een alkanol?',opts:['CH₃–CH(OH)–CH₃','CH₃–CO–CH₃','CH₃–COOH','CH₃–NH₂'],a:0,uitleg:'Een OH-groep aan een C-atoom zonder =O. CH₃COOH is een zuur: daar zit de OH aan een C=O.'},
 {id:'ng04',rtti:'R',ld:'klassen',type:'mc',q:'Wat is de algemene formule van een alkeen met één dubbele binding?',opts:['CₙH₂ₙ','CₙH₂ₙ₊₂','CₙH₂ₙ₋₂','CₙHₙ'],a:0,uitleg:'Elke dubbele binding kost twee H-atomen ten opzichte van het alkaan (CₙH₂ₙ₊₂).'},

 /* ---------- alkanen ---------- */
 {id:'ng05',rtti:'T1',ld:'alkanen',type:'mc',q:'Wat is de naam van CH₃–CH(CH₃)–CH₂–CH₂–CH₃?',opts:['2-methylpentaan','4-methylpentaan','2-methylbutaan','hexaan'],a:0,ftag:{1:'nummer'},uitleg:'Hoofdketen van 5 C (pent). Nummer zo dat de methylgroep een zo laag mogelijk nummer krijgt: 2.'},
 {id:'ng06',rtti:'R',ld:'alkanen',type:'mc',q:'Een leerling noemt een stof 2-ethylbutaan. Wat is de juiste naam?',opts:['3-methylpentaan','2-ethylbutaan','2-methylpentaan','3-ethylbutaan'],a:0,ftag:{1:'langste',3:'langste'},uitleg:'Via de ethylgroep is de keten vijf C-atomen lang. Op C3 zit dan een methylgroep.'},
 {id:'ng07',rtti:'R',ld:'alkanen',type:'mc',q:'Welke naam is goed geschreven?',opts:['3-ethyl-2-methylhexaan','2-methyl-3-ethylhexaan','3-ethyl-2-methyl-hexaan','2-methyl,3-ethylhexaan'],a:0,ftag:{1:'alfabet'},uitleg:'Voorvoegsels op alfabet (ethyl voor methyl). Getallen scheid je met komma\'s, getallen en letters met een streepje.'},
 {id:'ng08',rtti:'T1',ld:'alkanen',type:'getal',q:'Hoeveel H-atomen heeft een molecuul 2,2-dimethylpropaan?',a:12,tol:0,uitleg:'Er zijn 5 C-atomen; een alkaan is CₙH₂ₙ₊₂: C₅H₁₂.'},

 /* ---------- alkenen ---------- */
 {id:'ng09',rtti:'R',ld:'alkenen',type:'mc',q:'Wat is de naam van CH₃–CH=CH–CH₃?',opts:['but-2-een','but-1-een','buteen','butaan'],a:0,uitleg:'De dubbele binding begint bij C2. Zonder nummer is de naam niet eenduidig.'},
 {id:'ng10',rtti:'T1',ld:'alkenen',type:'mc',q:'Wat is de naam van CH₂=CH–CH₂–CH₂–CH₃?',opts:['pent-1-een','pent-4-een','pent-2-een','pent-3-een'],a:0,ftag:{1:'nummer'},uitleg:'Nummer zo dat de dubbele binding een zo laag mogelijk nummer krijgt.'},
 {id:'ng11',rtti:'T2',ld:'alkenen',type:'mc',q:'Wat is de naam van CH₂=C(CH₃)–CH₃?',opts:['methylpropeen','2-methylprop-2-een','but-1-een','methylpropaan'],a:0,uitleg:'Hoofdketen van 3 C met de dubbele binding op C1 en een methylgroep op C2: 2-methylprop-1-een. De nummers mogen weg: methylpropeen.'},
 {id:'ng12',rtti:'R',ld:'alkenen',type:'mc',q:'Wat is de molecuulformule van ethyn (vwo)?',opts:['C₂H₂','C₂H₄','C₂H₆','CH₂'],a:0,uitleg:'Een alkyn is CₙH₂ₙ₋₂: H–C≡C–H.'},

 /* ---------- halogeen ---------- */
 {id:'ng13',rtti:'R',ld:'halogeen',type:'mc',q:'Wat is de naam van CH₃–CHBr–CHCl–CH₃?',opts:['2-broom-3-chloorbutaan','3-broom-2-chloorbutaan','2-chloor-3-broombutaan','broomchloorbutaan'],a:0,ftag:{1:'nummer',2:'alfabet'},uitleg:'Van beide kanten krijg je 2 en 3. Dan krijgt broom, dat alfabetisch eerst komt, het laagste nummer.'},
 {id:'ng14',rtti:'R',ld:'halogeen',type:'mc',q:'Wat is de naam van CH₂Cl₂?',opts:['dichloormethaan','chloormethaan','dichloorethaan','methaandichloor'],a:0,uitleg:'Twee chlooratomen: dichloor. Bij methaan zijn geen nummers nodig.'},
 {id:'ng15',rtti:'T1',ld:'halogeen',type:'mc',q:'Wat is de naam van CH₂Br–CH₂–CH₂–CH₂Cl?',opts:['1-broom-4-chloorbutaan','4-broom-1-chloorbutaan','1-chloor-4-broombutaan','broomchloorbutaan'],a:0,ftag:{1:'nummer',2:'alfabet'},uitleg:'Nummers 1 en 4 van beide kanten; broom komt alfabetisch eerst en krijgt 1.'},

 /* ---------- alkanolen en amines ---------- */
 {id:'ng16',rtti:'R',ld:'olamine',type:'mc',q:'Wat is de naam van CH₃–CH(OH)–CH₃?',opts:['propaan-2-ol','propaan-1-ol','propanol','propaan-2-on'],a:0,uitleg:'De OH-groep zit op C2. Het plaatsnummer staat vlak voor de uitgang -ol. De oudere naam 2-propanol is ook goed.'},
 {id:'ng17',rtti:'R',ld:'olamine',type:'mc',q:'Wat is de naam van HO–CH₂–CH₂–OH?',opts:['ethaan-1,2-diol','ethanol','diethanol','ethaan-1,2-ol'],a:0,uitleg:'Twee OH-groepen: -diol, met beide plaatsnummers.'},
 {id:'ng18',rtti:'T1',ld:'olamine',type:'mc',q:'Wat is de naam van CH₃–CH(NH₂)–CH₂–CH₃?',opts:['butaan-2-amine','butaan-3-amine','butaan-2-ol','butanamine'],a:0,ftag:{1:'nummer'},uitleg:'De NH₂-groep krijgt een zo laag mogelijk nummer: 2. De oudere naam 2-aminobutaan is ook goed.'},
 {id:'ng19',rtti:'T2',ld:'olamine',type:'mc',q:'Wat is de naam van CH₃–C(CH₃)(OH)–CH₂–CH₃?',opts:['2-methylbutaan-2-ol','3-methylbutaan-3-ol','2-methylbutaan-3-ol','pentaan-2-ol'],a:0,ftag:{1:'nummer'},uitleg:'Hoofdketen van 4 C met de OH op een zo laag mogelijk nummer: C2. Daar zit ook de methylgroep.'},

 /* ---------- zuren en esters ---------- */
 {id:'ng20',rtti:'R',ld:'zuurester',type:'mc',q:'Wat is de systematische naam van azijnzuur, CH₃–COOH?',opts:['ethaanzuur','methaanzuur','ethanol','ethanoaat'],a:0,uitleg:'Twee C-atomen, en het C-atoom van de COOH-groep telt mee.'},
 {id:'ng21',rtti:'T1',ld:'zuurester',type:'mc',q:'Wat is de naam van CH₃–CH(CH₃)–CH₂–COOH?',opts:['3-methylbutaanzuur','2-methylbutaanzuur','3-methylpropaanzuur','pentaanzuur'],a:0,ftag:{1:'nummer'},uitleg:'Het C-atoom van COOH is C1. De methylgroep zit op C3.'},
 {id:'ng22',rtti:'T1',ld:'zuurester',type:'mc',q:'Welke ester ontstaat uit methanol en butaanzuur?',opts:['methylbutanoaat','butylmethanoaat','methylbutaanzuur','butylmethylether'],a:0,uitleg:'Eerst de alkylgroep van het alkanol (methyl), dan het zuurdeel met -oaat (butanoaat).'},
 {id:'ng23',rtti:'T2',ld:'zuurester',type:'mc',q:'Wat is de naam van CH₃–CH₂–COO–CH₂–CH₃?',opts:['ethylpropanoaat','propylethanoaat','ethylbutanoaat','pentanoaat'],a:0,uitleg:'Het zuurdeel met de C=O heeft 3 C-atomen (propanoaat); aan de O zit ethyl.'},

 /* ---------- aldehyden en ketonen (vwo) ---------- */
 {id:'ng24',rtti:'R',ld:'alon',type:'mc',q:'Wat is het verschil tussen propanal en propanon?',opts:['Bij propanal zit de C=O aan het eind, bij propanon in het midden','Propanal heeft een OH-groep, propanon niet','Propanon heeft een C-atoom meer','Er is geen verschil'],a:0,uitleg:'Aldehyde: C=O aan het eind (-al). Keton: C=O in de keten (-on).'},
 {id:'ng25',rtti:'T1',ld:'alon',type:'mc',q:'Wat is de naam van CH₃–CO–CH₂–CH₂–CH₃?',opts:['pentaan-2-on','pentaan-4-on','pentanal','pentaan-2-ol'],a:0,ftag:{1:'nummer',2:'uitgang',3:'uitgang'},uitleg:'Een keton op C2; nummer zo dat de C=O een zo laag mogelijk nummer krijgt.'},
 {id:'ng26',rtti:'T1',ld:'alon',type:'mc',q:'Wat is de naam van CH₃–CH(CH₃)–CHO?',opts:['methylpropanal','2-methylpropanon','butanal','methylpropanon'],a:0,ftag:{1:'uitgang',3:'uitgang'},uitleg:'CHO aan het eind: aldehyde. C1 is het C-atoom van CHO; de methylgroep zit op C2 (nummer mag weg).'},

 /* ---------- twee soorten groepen (vwo) ---------- */
 {id:'ng27',rtti:'T1',ld:'twee',type:'mc',q:'Melkzuur is CH₃–CH(OH)–COOH. Wat is de systematische naam?',opts:['2-hydroxypropaanzuur','2-carboxypropaan-2-ol','propaan-2-olzuur','3-hydroxypropaanzuur'],a:0,ftag:{1:'uitgang',2:'uitgang',3:'nummer'},uitleg:'De zuurgroep is belangrijker en geeft de uitgang. De OH wordt het voorvoegsel hydroxy, op C2.'},
 {id:'ng28',rtti:'T1',ld:'twee',type:'mc',q:'Glycine is H₂N–CH₂–COOH. Wat is de systematische naam?',opts:['aminoethaanzuur','2-aminoethanol','ethaanaminezuur','aminomethaanzuur'],a:0,uitleg:'Zuurgroep = uitgang; NH₂ = amino. De keten heeft 2 C-atomen.'},
 {id:'ng29',rtti:'T2',ld:'twee',type:'mc',q:'Welke groep geeft de uitgang in een molecuul met een OH-groep en een C=O in de keten?',opts:['de C=O: uitgang -on, OH wordt hydroxy','de OH: uitgang -ol, C=O wordt oxo','beide: -olon','geen van beide'],a:0,uitleg:'Volgorde: zuur, ester, aldehyde, keton, alkanol, amine. Een keton gaat voor een alkanol.'},

 /* ---------- isomeren ---------- */
 {id:'ng30',rtti:'R',ld:'isomeren',type:'mc',q:'Welke stof is een isomeer van butaan?',opts:['methylpropaan','propaan','but-1-een','cyclobutaan'],a:0,uitleg:'Beide C₄H₁₀. But-1-een en cyclobutaan zijn C₄H₈.'},
 {id:'ng31',rtti:'R',ld:'isomeren',type:'mc',q:'Welke stof is een isomeer van propaanzuur (C₃H₆O₂)?',opts:['methylethanoaat','propaan-1-ol','propanal','ethylethanoaat'],a:0,uitleg:'Methylethanoaat is ook C₃H₆O₂. Ethylethanoaat is C₄H₈O₂.'},
 {id:'ng32',rtti:'T1',ld:'isomeren',type:'getal',q:'Hoeveel structuurisomeren heeft C₅H₁₂?',a:3,tol:0,uitleg:'Pentaan, 2-methylbutaan en 2,2-dimethylpropaan.'},
 /* ---------- stereo-isomerie (vwo) ---------- */
 {id:'ng34',rtti:'T1',ld:'stereo',type:'mc',q:'Welke stof heeft cis-trans-isomerie?',opts:['but-2-een','but-1-een','methylpropeen','etheen'],a:0,uitleg:'Bij but-2-een heeft elk C-atoom van de dubbele binding een H en een CH₃. Bij de andere stoffen heeft een C-atoom van de dubbele binding twee dezelfde groepen.'},
 {id:'ng35',rtti:'T1',ld:'stereo',type:'mc',q:'Welke stof heeft een asymmetrisch C-atoom?',opts:['butaan-2-ol','propaan-2-ol','butaan-1-ol','methylpropaan-2-ol'],a:0,uitleg:'Op C2 van butaan-2-ol zitten H, OH, CH₃ en C₂H₅: vier verschillende groepen.'},
 {id:'ng36',rtti:'T2',ld:'stereo',type:'getal',q:'Hoeveel stereo-isomeren heeft 3-chloorbutaan-2-ol maximaal?',a:4,tol:0,uitleg:'C2 en C3 zijn allebei asymmetrisch: maximaal 2² = 4.'},
 {id:'ng37',rtti:'R',ld:'stereo',type:'mc',q:'Wat betekent cis bij cis-but-2-een?',opts:['De twee CH₃-groepen liggen aan dezelfde kant van de dubbele binding','De twee CH₃-groepen liggen aan weerszijden van de dubbele binding','De dubbele binding zit op C2','Het molecuul is een spiegelbeeld'],a:0,uitleg:'Cis: dezelfde kant. Trans: aan weerszijden. Om een dubbele binding kan het molecuul niet draaien.'},
 {id:'ng38',rtti:'T2',ld:'stereo',type:'mc',q:'Alanine is 2-aminopropaanzuur. Hoeveel spiegelbeeldisomeren zijn er?',opts:['2','1','3','4'],a:0,uitleg:'C2 heeft H, NH₂, CH₃ en COOH: één asymmetrisch C-atoom, dus twee spiegelbeeldisomeren.'},
 {id:'ng33',rtti:'R',ld:'isomeren',type:'mc',q:'Wat zijn isomeren?',opts:['Stoffen met dezelfde molecuulformule en een andere structuurformule','Stoffen met dezelfde structuurformule','Atomen met een ander aantal neutronen','Stoffen met dezelfde naam'],a:0,uitleg:'Isomeren hebben een andere structuur, dus een andere naam en andere eigenschappen.'},
 {id:'bij1',rtti:"T1",ld:"klassen",type:"mc",q:"Tot welke stofklasse hoort CH₃–CH₂–CHO?",opts:["alkanalen", "alkanonen", "alkanolen", "alkaanzuren"],a:0,uitleg:"De C=O-groep zit aan het eind van de keten."},
 {id:'bij2',rtti:"T1",ld:"alkanen",type:"mc",q:"Wat is de naam van CH₃–C(CH₃)₂–CH₂–CH₃?",opts:["2,2-dimethylbutaan", "3,3-dimethylbutaan", "2-dimethylbutaan", "hexaan"],a:0,uitleg:"De langste keten heeft 4 C-atomen. Je nummert zo dat de zijgroepen het laagste nummer krijgen."},
 {id:'bij3',rtti:"R",ld:"alkenen",type:"mc",q:"Waarom heet CH₃–CH₂–CH=CH₂ niet but-3-een?",opts:["Je begint te nummeren aan de kant waar de dubbele binding het laagste nummer krijgt.", "De keten heeft maar 3 C-atomen.", "De naam moet op -aan eindigen.", "Het nummer schrijf je nooit op."],a:0,uitleg:"De juiste naam is but-1-een."},
 {id:'bij4',rtti:"T1",ld:"halogeen",type:"mc",q:"Wat is de naam van CHCl₃?",opts:["trichloormethaan", "chloormethaan", "1,1,1-trichloorethaan", "methyltrichloride-een"],a:0,uitleg:"Drie Cl-atomen: tri. Bij één C-atoom is geen nummer nodig."},
 {id:'bij5',rtti:"T2",ld:"halogeen",type:"mc",q:"Wat is de naam van CH₃–CH(CH₃)–CHF–CH₃?",opts:["2-fluor-3-methylbutaan", "3-fluor-2-methylbutaan", "2-methyl-3-fluorbutaan", "fluorpentaan"],a:0,uitleg:"Beide kanten geven de nummers 2 en 3. Dan krijgt de groep die in het alfabet eerst komt het laagste nummer: fluor."},
 {id:'bij6',rtti:"R",ld:"olamine",type:"mc",q:"Wat is de naam van CH₂(OH)–CH(OH)–CH₂(OH)?",opts:["propaan-1,2,3-triol", "propaan-1,3-diol", "propanol", "1,2,3-propeenol"],a:0,uitleg:"Dit is glycerol, de stof waar vetten van gemaakt zijn."},
 {id:'bij7',rtti:"T2",ld:"zuurester",type:"mc",q:"Welke stoffen heb je nodig om propylethanoaat te maken?",opts:["propaan-1-ol en ethaanzuur", "ethanol en propaanzuur", "propaanzuur en ethaanzuur", "propaan-1-ol en ethanol"],a:0,uitleg:"Het eerste deel van de naam komt van het alkanol, het deel op -oaat van het zuur."},
 {id:'bij8',rtti:"T1",ld:"alon",type:"mc",q:"Wat is de naam van CH₃–CH₂–CO–CH₂–CH₃?",opts:["pentaan-3-on", "pentanal", "pentaan-2-on", "diethylzuur"],a:0,uitleg:"De C=O-groep zit op het derde C-atoom van een keten van vijf."},
 {id:'bij9',rtti:"T2",ld:"alon",type:"mc",q:"Waarom schrijf je bij butanal geen nummer?",opts:["De CHO-groep zit altijd aan het eind, op plaats 1.", "Butanal heeft geen C=O-groep.", "Er zijn meer dan twee plaatsen mogelijk.", "Een nummer mag nooit in een naam."],a:0,uitleg:"Bij een keton met vijf of meer C-atomen is een nummer wel nodig."},
 {id:'bij10',rtti:"T1",ld:"twee",type:"mc",q:"Wat is de systematische naam van HO–CH₂–CH₂–COOH?",opts:["3-hydroxypropaanzuur", "2-hydroxypropaanzuur", "propaanzuur-3-ol", "1-hydroxypropaanzuur"],a:0,uitleg:"De COOH-groep krijgt nummer 1. De OH-groep heet dan hydroxy."},
 {id:'bij11',rtti:"T2",ld:"twee",type:"mc",q:"Alanine is CH₃–CH(NH₂)–COOH. Wat is de systematische naam?",opts:["2-aminopropaanzuur", "3-aminopropaanzuur", "propaan-2-aminezuur", "2-aminopropanal"],a:0,uitleg:"De zuurgroep geeft de uitgang, de NH₂-groep wordt het voorvoegsel amino."},
 {id:'bij12',rtti:"T2",ld:"isomeren",type:"getal",q:"Hoeveel verschillende alkanolen hebben de molecuulformule C₃H₈O?",a:2,tol:2e-06,eenheid:"",fouten:[[3, "Methoxyethaan is een ether en geen alkanol."]],uitleg:"Propaan-1-ol en propaan-2-ol: 2 alkanolen. Methoxyethaan heeft dezelfde formule, maar is geen alkanol."},
 {id:'bij13',rtti:"I",ld:"isomeren",type:"mc",q:"Een alkeen met één C=C en een cycloalkaan hebben allebei de algemene formule CₙH₂ₙ. Hoe komt dat?",opts:["Een dubbele binding en een ring kosten allebei twee H-atomen.", "Een ring bevat altijd ook een dubbele binding.", "Beide hebben evenveel C-atomen als H-atomen.", "Beide hebben alleen enkele bindingen."],a:0,uitleg:"Voor een extra binding tussen twee C-atomen moeten twee H-atomen plaatsmaken. Het maakt niet uit of dat een tweede binding of een ringsluiting is."},
 {id:'bij14',rtti:"I",ld:"alkanen",type:"mc",q:"Een alkaan C₅H₁₂ reageert met chloor. Er ontstaat maar één stof met de formule C₅H₁₁Cl. Welk alkaan was het?",opts:["2,2-dimethylpropaan", "pentaan", "methylbutaan", "cyclopentaan"],a:0,uitleg:"Alle twaalf H-atomen in 2,2-dimethylpropaan zitten op gelijke plaatsen. Bij pentaan en methylbutaan maakt het wel uit welk H-atoom wordt vervangen."},
 {id:'bij15',rtti:"I",ld:"zuurester",type:"mc",q:"Een ester heeft de formule C₄H₈O₂. Bij hydrolyse ontstaat methanol. Welke ester is het?",opts:["methylpropanoaat", "ethylethanoaat", "propylmethanoaat", "methylbutanoaat"],a:0,uitleg:"Van het alkanol komt één C-atoom. Het zuur heeft dus drie C-atomen: propaanzuur."},
 {id:'bij16',rtti:"I",ld:"olamine",type:"open",q:"Je schrijft propaan-1-ol en propaan-2-ol, maar gewoon ethanol zonder nummer. Leg uit waarom bij ethanol geen nummer nodig is.",model:"Ethanol heeft maar twee C-atomen, en die zijn gelijkwaardig. Aan welk C-atoom de OH-groep ook zit, het is hetzelfde molecuul.",punten:[["De twee C-atomen van ethaan zijn gelijkwaardig.", 1], ["Er is dus maar één stof mogelijk.", 1]],p:2,uitleg:"Bij propaan kan de OH-groep aan het eind of in het midden zitten. Dat geeft twee verschillende stoffen."},
 {id:'bij17',rtti:"I",ld:"alkenen",type:"mc",q:"But-2-yn heeft een drievoudige binding: CH₃–C≡C–CH₃. Waarom kan 2-methylbut-2-yn niet bestaan?",opts:["Het tweede C-atoom zou dan vijf bindingen krijgen.", "De keten zou dan langer zijn dan vier C-atomen.", "De methylgroep zou dan een te hoog nummer krijgen.", "Een methylgroep kan alleen aan een ring zitten."],a:0,uitleg:"Het tweede C-atoom heeft al drie bindingen naar C3 en één naar C1. Er is geen plaats meer voor een methylgroep."}
 ]
});
})();
