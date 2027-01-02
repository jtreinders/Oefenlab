/* Vragenbank: Additie aan alkenen (hoger onderwijs, eerste jaar)
   Eigen vragen bij het lab Additie aan alkenen (hoger-onderwijs/additie/): HBr, water (zuurgekatalyseerd),
   Br₂, H₂ en BH₃ (hydroboratie-oxidatie). Het carbokation, het product, Markovnikov of anti-Markovnikov,
   syn- of anti-additie en het reagens kiezen. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/additie/#uitleg','Oefen dit in het lab Additie aan alkenen'];

TOETSLAB.add({
 id:'additie', soorten:true, vak:'hoger-onderwijs', titel:'Additie aan alkenen', jaren:[6], niveaus:['vwo'],
 omschrijving:'HBr, water, Br₂, H₂ en BH₃ aan een alkeen: het carbokation, het product, de regel van Markovnikov, syn of anti, en welk reagens je kiest.',
 foutsoorten:{
  markovnikov:{t:'Je zet de groepen aan de verkeerde kant',tip:'Bij HBr en water (met zuur) komt H aan het C met de meeste H-atomen: dan ontstaat het stabielste carbokation. Bij hydroboratie is het andersom.'},
 },
 leerdoelen:[
  {id:'kation',t:'Je kunt bij de additie van HBr of water bepalen welk carbokation ontstaat en waarom.',lab:LAB},
  {id:'product',t:'Je kunt het product van de additie aan een alkeen geven.',lab:LAB},
  {id:'regel',t:'Je kunt zeggen of een additie Markovnikov of anti-Markovnikov verloopt.',lab:LAB},
  {id:'stereo',t:'Je kunt zeggen of een additie syn of anti verloopt en wat dat betekent voor het product.',lab:LAB},
  {id:'reagens',t:'Je kunt kiezen welk reagens je nodig hebt voor een gewenst product.',lab:LAB},
 ],
 vragen:[
 /* ---------- kation ---------- */
 {id:'ad01',rtti:'R',ld:'kation',type:'mc',q:'Wat is de eerste stap bij de additie van HBr aan propeen?',opts:['H⁺ bindt aan het alkeen en er ontstaat een carbokation.','Br⁻ bindt aan het alkeen.','De C=C-binding breekt in twee radicalen.','Er ontstaat een bromoniumion.'],a:0,uitleg:'De π-elektronen pakken het H⁺. Daarna valt Br⁻ het carbokation aan.'},
 {id:'ad02',rtti:'T1',ld:'kation',type:'mc',q:'HBr aan propeen (CH₂=CH–CH₃). Welk carbokation ontstaat het meest?',opts:['CH₃–CH⁺–CH₃ (secundair)','⁺CH₂–CH₂–CH₃ (primair)','beide evenveel','geen: er ontstaat een bromoniumion'],a:0,ftag:{1:'markovnikov'},uitleg:'H gaat naar het eind-C. Dan ontstaat het stabielere secundaire carbokation.'},
 {id:'ad03',rtti:'T1',ld:'kation',type:'mc',q:'HBr aan 3,3-dimethylbut-1-een geeft ook 2-broom-2,3-dimethylbutaan. Hoe kan dat?',opts:['Het secundaire carbokation herschikt: een CH₃ verhuist en er ontstaat een tertiair carbokation.','Br valt twee keer aan.','Er ontstaat een radicaal.','Het alkeen isomeriseert eerst zonder carbokation.'],a:0,uitleg:'Carbokationen kunnen herschikken (een methyl- of hydrideverschuiving) naar een stabieler kation.'},

 /* ---------- product ---------- */
 {id:'ad04',rtti:'T1',ld:'product',type:'mc',q:'Wat is het hoofdproduct van HBr aan propeen?',opts:['2-broompropaan','1-broompropaan','1,2-dibroompropaan','propaan'],a:0,ftag:{1:'markovnikov'},uitleg:'Br komt aan het middelste C, waar het carbokation zat (Markovnikov).'},
 {id:'ad05',rtti:'T1',ld:'product',type:'mc',q:'Wat is het product van Br₂ aan etheen?',opts:['1,2-dibroomethaan','broomethaan','1,1-dibroomethaan','ethanol'],a:0,uitleg:'Br₂ addeert: elk C-atoom van de dubbele binding krijgt een Br.'},
 {id:'ad06',rtti:'T1',ld:'product',type:'mc',q:'Wat ontstaat er als je but-2-een met H₂ en een Pt- of Pd-katalysator laat reageren?',opts:['butaan','butaan-2-ol','but-1-een','2-broombutaan'],a:0,uitleg:'Hydrogeneren: aan elk C van de dubbele binding komt een H. Er ontstaat een alkaan.'},
 {id:'ad07',rtti:'T1',ld:'product',type:'mc',q:'2-methylpropeen met water en een beetje zwavelzuur. Wat is het hoofdproduct?',opts:['2-methylpropaan-2-ol','2-methylpropaan-1-ol','2-methylpropaan','butaan-2-ol'],a:0,ftag:{1:'markovnikov'},uitleg:'Er ontstaat een tertiair carbokation. Water valt daar aan: de OH komt aan het tertiaire C.'},

 /* ---------- regel ---------- */
 {id:'ad08',rtti:'R',ld:'regel',type:'mc',q:'Wat zegt de regel van Markovnikov bij de additie van HX aan een alkeen?',opts:['H komt aan het C met de meeste H-atomen, X aan het andere C.','X komt aan het C met de meeste H-atomen.','H en X komen aan hetzelfde C.','De regel geldt alleen voor symmetrische alkenen.'],a:0,ftag:{1:'markovnikov'},uitleg:'Zo ontstaat het stabielste carbokation. Daar komt X aan.'},
 {id:'ad09',rtti:'R',ld:'regel',type:'koppel',q:'Koppel het reagens aan de manier van addiëren.',paren:[['HBr','Markovnikov'],['H₂O met H⁺','Markovnikov, via een carbokation'],['BH₃, daarna H₂O₂ en OH⁻','anti-Markovnikov']],ftag:'markovnikov',uitleg:'Bij hydroboratie bindt B aan het minst gesubstitueerde C. Daar komt later de OH.'},
 {id:'ad10',rtti:'T2',ld:'regel',type:'mc',q:'Propeen met BH₃ en daarna H₂O₂ en OH⁻. Welk alcohol ontstaat?',opts:['propaan-1-ol','propaan-2-ol','een mengsel van beide, 1 : 1','propaan-1,2-diol'],a:0,ftag:{1:'markovnikov'},uitleg:'Anti-Markovnikov: de OH komt aan het eind-C.'},

 /* ---------- stereo ---------- */
 {id:'ad11',rtti:'R',ld:'stereo',type:'koppel',q:'Koppel de additie aan syn of anti.',paren:[['Br₂','anti (via een bromoniumion)'],['H₂ met Pt','syn (aan het metaaloppervlak)'],['BH₃','syn (in één stap)']],uitleg:'Br⁻ valt het bromoniumion aan van de andere kant: anti. H₂ en BH₃ komen van dezelfde kant: syn.'},
 {id:'ad12',rtti:'T1',ld:'stereo',type:'mc',q:'Cyclohexeen met Br₂. Welk product ontstaat?',opts:['trans-1,2-dibroomcyclohexaan','cis-1,2-dibroomcyclohexaan','een 1 : 1-mengsel van cis en trans','broomcyclohexaan'],a:0,uitleg:'Anti-additie: de twee Br-atomen komen aan tegenovergestelde kanten van de ring.'},
 {id:'ad13',rtti:'T1',ld:'stereo',type:'mc',q:'1,2-dimethylcyclohexeen met H₂ en Pd. Welk product ontstaat?',opts:['cis-1,2-dimethylcyclohexaan','trans-1,2-dimethylcyclohexaan','een 1 : 1-mengsel van cis en trans','1,2-dimethylcyclohexeen blijft over'],a:0,uitleg:'Syn-additie: beide H-atomen komen van dezelfde kant. Dan staan de CH₃-groepen cis.'},
 {id:'ad14',rtti:'I',ld:'stereo',type:'mc',q:'Waarom geeft HBr aan propeen geen verschil tussen syn en anti?',opts:['Het product heeft geen stereocentrum dat ervan afhangt; bovendien is het carbokation vlak.','HBr addeert altijd syn.','HBr addeert altijd anti.','Propeen heeft geen dubbele binding.'],a:0,uitleg:'Syn of anti telt pas als er twee nieuwe stereocentra of een ring zijn. 2-broompropaan is niet chiraal.'},

 /* ---------- reagens ---------- */
 {id:'ad15',rtti:'T1',ld:'reagens',type:'mc',q:'Je wilt van propeen propaan-1-ol maken. Welk reagens kies je?',opts:['BH₃, daarna H₂O₂ en OH⁻','H₂O met een beetje H₂SO₄','HBr','H₂ met Pt'],a:0,ftag:{1:'markovnikov'},uitleg:'Je hebt de OH aan het eind-C nodig: anti-Markovnikov, dus hydroboratie-oxidatie.'},
 {id:'ad16',rtti:'T1',ld:'reagens',type:'mc',q:'Je wilt van but-1-een 2-broombutaan maken. Welk reagens kies je?',opts:['HBr','Br₂','BH₃, daarna H₂O₂','H₂ met Pd'],a:0,uitleg:'HBr addeert volgens Markovnikov: Br aan C2.'},
 {id:'ad17',rtti:'T1',ld:'reagens',type:'mc',q:'Hoe toon je met een proef aan dat een stof een C=C-binding heeft?',opts:['Broomwater ontkleurt: Br₂ addeert aan de dubbele binding.','Je laat de stof verbranden.','Je voegt water toe en meet de pH.','Je voegt BH₃ toe en kijkt of het gaat bruisen.'],a:0,uitleg:'Bruin broomwater wordt kleurloos omdat Br₂ wordt verbruikt.'},
 {id:'bij1',rtti:"R",ld:"kation",type:"mc",q:"Welk carbokation is het stabielst?",opts:["(CH₃)₃C⁺", "CH₃CH₂⁺", "(CH₃)₂CH⁺", "CH₃⁺"],a:0,uitleg:"Elke alkylgroep geeft wat elektronendichtheid aan de positieve C. Tertiair is het stabielst."},
 {id:'bij2',rtti:"T2",ld:"kation",type:"mc",q:"Water met een zure katalysator wordt geaddeerd aan 2-methylpropeen. Welk carbokation ontstaat het meest?",opts:["(CH₃)₃C⁺", "(CH₃)₂CHCH₂⁺", "CH₃CH⁺CH₃", "CH₃CH₂⁺"],a:0,uitleg:"H⁺ bindt aan de CH₂-kant. De lading komt op het C-atoom met de meeste alkylgroepen."},
 {id:'bij3',rtti:"T2",ld:"product",type:"mc",q:"Wat is het hoofdproduct van water (met H⁺) aan 2-methylpropeen?",opts:["2-methylpropaan-2-ol", "2-methylpropaan-1-ol", "butaan-2-ol", "2-methylpropaan"],a:0,uitleg:"Via het tertiaire carbokation komt OH op het middelste C-atoom."},
 {id:'bij4',rtti:"T1",ld:"regel",type:"mc",q:"Propeen met H₂O en een zure katalysator. Hoe verloopt de additie?",opts:["volgens Markovnikov: propaan-2-ol", "anti-Markovnikov: propaan-1-ol", "half om half", "er is geen reactie"],a:0,uitleg:"De reactie gaat via het stabielste carbokation, het secundaire."},
 {id:'bij5',rtti:"T2",ld:"regel",type:"mc",q:"Bij welk alkeen maakt Markovnikov of anti-Markovnikov geen verschil voor het product met HBr?",opts:["but-2-een", "propeen", "but-1-een", "2-methylpropeen"],a:0,uitleg:"But-2-een is symmetrisch. Beide kanten geven 2-broombutaan."},
 {id:'bij6',rtti:"R",ld:"stereo",type:"mc",q:"Cyclopenteen reageert met BH₃ en daarna met H₂O₂ en OH⁻. Hoe staan de nieuwe H en OH ten opzichte van elkaar?",opts:["aan dezelfde kant (syn)", "aan verschillende kanten (anti)", "half om half", "dat hangt af van de temperatuur"],a:0,uitleg:"B en H komen tegelijk aan dezelfde kant. OH neemt daarna de plaats van B in, met dezelfde stand."},
 {id:'bij7',rtti:"T1",ld:"reagens",type:"mc",q:"Je wilt van but-2-een 2,3-dibroombutaan maken. Welk reagens kies je?",opts:["Br₂", "HBr", "H₂ met Pd", "NaBr"],a:0,uitleg:"Elk C-atoom van de dubbele binding krijgt één Br."},
 {id:'bij8',rtti:"T2",ld:"reagens",type:"mc",q:"Je wilt van cyclohexeen cyclohexaan maken. Welk reagens kies je?",opts:["H₂ met Pd", "HBr", "H₂O met H⁺", "Br₂"],a:0,uitleg:"Er komen twee H-atomen bij. Dat heet hydrogeneren."},
 {id:'bij9',rtti:"I",ld:"product",type:"mc",q:"Etheen reageert met Br₂ in water met veel opgelost NaCl. Je vindt ook 1-broom-2-chloorethaan. Br₂ bevat geen Cl. Wat laat dit zien?",opts:["De tweede groep komt er in een aparte stap bij.", "De twee Br-atomen komen er tegelijk bij.", "Cl⁻ reageert eerst met het alkeen."],a:0,uitleg:"Eerst ontstaat het bromoniumion. Daarna kan elk nucleofiel dat in de buurt is aanvallen: Br⁻, water of Cl⁻. Cl⁻ reageert niet zelf met het elektronenrijke alkeen."},
 {id:'bij10',rtti:"I",ld:"regel",type:"mc",q:"3,3,3-trifluorpropeen, CF₃–CH=CH₂, geeft met HBr vooral 3-broom-1,1,1-trifluorpropaan. Br zit dus aan het eind van de keten. Er zijn geen radicalen. Wat is de beste verklaring?",opts:["CF₃ maakt een plus op het C-atoom ernaast heel ongunstig.", "CF₃ stabiliseert een plus op het C-atoom ernaast heel goed.", "H⁺ bindt aan de F-atomen in plaats van aan het alkeen."],a:0,uitleg:"De F-atomen trekken elektronen weg. De plus komt daarom liever verder weg, op C-1. Het gaat dus om het gunstigste carbokation, niet om het tellen van H-atomen."},
 {id:'bij11',rtti:"I",ld:"kation",type:"mc",q:"But-2-een staat lang in D₂O met een beetje D⁺. Ook het alkeen dat nog niet is omgezet, blijkt daarna D te bevatten. Hoe kan dat?",opts:["Het carbokation verliest soms weer een H⁺.", "Het alkeen wisselt H voor D zonder zuur.", "Het alcohol staat zijn OD-groep af aan het alkeen."],a:0,uitleg:"D⁺ bindt en er ontstaat een carbokation. Gaat er daarna een H⁺ af in plaats van de D⁺, dan krijg je het alkeen terug met een D erin. De eerste stap is dus omkeerbaar."},
 {id:'bij12',rtti:"I",ld:"kation",type:"mc",q:"Buta-1,3-dieen, CH₂=CH–CH=CH₂, geeft met HBr ook 1-broombut-2-een. Br zit dan op het verste C-atoom. Wat verklaart dat?",opts:["De plus is over twee C-atomen verdeeld.", "Br⁻ verhuist na de reactie altijd naar het eind.", "H⁺ bindt aan het middelste C-atoom."],a:0,uitleg:"Na de binding van H⁺ staat de plus naast de andere C=C. De π-elektronen verdelen hem over C-2 en C-4. Br⁻ kan op beide plekken aanvallen."},
 {id:'bij13',rtti:"I",ld:"stereo",type:"mc",q:"Een ring met een C=C heeft aan de bovenkant een heel grote groep. Je laat de stof reageren met H₂ en Pd. Waar komen de H-atomen?",opts:["vooral aan de onderkant", "vooral aan de bovenkant", "één boven en één onder"],a:0,uitleg:"Het alkeen moet plat op het metaal liggen. De grote groep houdt de bovenkant op afstand. Dus ligt de onderkant op het metaal."}
 ]
});
})();
