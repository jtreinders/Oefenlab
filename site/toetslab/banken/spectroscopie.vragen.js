/* Vragenbank: Spectroscopie (hoger onderwijs, eerste jaar)
   Eigen vragen bij het lab Spectroscopie (hoger-onderwijs/spectroscopie/): ¹H-NMR (signalen tellen,
   integratie, splitsing met de n+1-regel, ligging in ppm) en IR-banden, en de structuur uit spectra.
   Gebieden zoals in het lab: H aan C naast O 3,3–4,5 ppm; IR O–H 3400–3650 (breed), C=O 1700–1740,
   C≡C 2100–2260, C–H 2850–2960 cm⁻¹. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/spectroscopie/#uitleg','Oefen dit in het lab Spectroscopie'];

TOETSLAB.add({
 id:'spectroscopie', soorten:true, vak:'hoger-onderwijs', titel:'Spectroscopie (¹H-NMR en IR)', jaren:[6], niveaus:['vwo'],
 omschrijving:'¹H-NMR: signalen tellen, integratie, splitsing en ligging. IR: welke banden horen bij welke binding. En de structuur uit de spectra.',
 foutsoorten:{
  nplus1:{t:'Je telt de buren niet goed bij de splitsing',tip:'Tel de H-atomen aan de naburige C-atomen (niet aan het C zelf). Bij n buren zie je n + 1 pieken.'},
 },
 leerdoelen:[
  {id:'tellen',t:'Je kunt tellen hoeveel signalen een molecuul in het ¹H-NMR-spectrum geeft.',lab:LAB},
  {id:'integratie',t:'Je kunt uit de integratie afleiden hoeveel H-atomen bij elk signaal horen.',lab:LAB},
  {id:'splitsing',t:'Je kunt de splitsing van een signaal voorspellen met de n+1-regel.',lab:LAB},
  {id:'ligging',t:'Je kunt zeggen waar een signaal ongeveer ligt (ppm) en waarom.',lab:LAB},
  {id:'ir',t:'Je kunt in een IR-spectrum de banden van O–H, C=O, C≡C en C–H herkennen.',lab:LAB},
  {id:'structuur',t:'Je kunt met de spectra kiezen welk molecuul bij de gegevens past.',lab:LAB},
 ],
 vragen:[
 /* ---------- tellen ---------- */
 {id:'sp01',rtti:'R',ld:'tellen',type:'mc',q:'Wanneer geven twee H-atomen hetzelfde signaal in ¹H-NMR?',opts:['Als ze chemisch equivalent zijn: ze hebben precies dezelfde omgeving.','Als ze aan hetzelfde C-atoom zitten, altijd.','Als ze even ver van het midden van het molecuul zitten.','Nooit: elk H geeft een eigen signaal.'],a:0,uitleg:'Equivalente H-atomen voelen hetzelfde magnetische veld. Ze geven samen één signaal.'},
 {id:'sp02',rtti:'T1',ld:'tellen',type:'getal',q:'Hoeveel signalen geeft ethanol (CH₃CH₂OH) in het ¹H-NMR-spectrum?',a:3,tol:0,uitleg:'CH₃, CH₂ en OH: drie verschillende omgevingen.'},
 {id:'sp03',rtti:'T1',ld:'tellen',type:'getal',q:'Hoeveel signalen geeft propanon (CH₃COCH₃)?',a:1,tol:0,fouten:[[2,'De twee CH₃-groepen zijn equivalent: het molecuul is symmetrisch.']],uitleg:'Beide CH₃-groepen zitten aan de C=O: één signaal van 6 H.'},
 {id:'sp04',rtti:'T2',ld:'tellen',type:'getal',q:'Hoeveel signalen geeft 1-broompropaan (CH₃CH₂CH₂Br)?',a:3,tol:0,fouten:[[2,'De twee CH₂-groepen zijn niet equivalent: de ene zit naast Br.']],uitleg:'CH₃, de middelste CH₂ en de CH₂ naast Br: drie signalen.'},

 /* ---------- integratie ---------- */
 {id:'sp05',rtti:'R',ld:'integratie',type:'mc',q:'Wat vertelt de integratie (de oppervlakte onder een signaal)?',opts:['Hoeveel H-atomen bij dat signaal horen, in verhouding tot de andere signalen.','Hoeveel buren de H-atomen hebben.','Hoe ver het signaal van TMS ligt.','Hoeveel C-atomen het molecuul heeft.'],a:0,uitleg:'De oppervlakte is evenredig met het aantal H-atomen.'},
 {id:'sp06',rtti:'T1',ld:'integratie',type:'mc',q:'Wat is de verhouding van de integraties bij ethylacetaat, CH₃COOCH₂CH₃?',opts:['3 : 2 : 3','3 : 3 : 2 : 0','1 : 1 : 1','6 : 2'],a:0,uitleg:'CH₃ aan C=O (3), CH₂ aan O (2) en CH₃ van de ethylgroep (3).'},
 {id:'sp07',rtti:'T2',ld:'integratie',type:'mc',q:'Een stof C₄H₁₀O heeft twee signalen met integratie 9 : 1. Welke stof is dat?',opts:['2-methylpropaan-2-ol, (CH₃)₃COH','butaan-1-ol','diethylether','butaan-2-ol'],a:0,uitleg:'Negen equivalente H: drie CH₃ aan één C. Eén H: de OH.'},

 /* ---------- splitsing ---------- */
 {id:'sp08',rtti:'R',ld:'splitsing',type:'mc',q:'Wat zegt de n+1-regel?',opts:['Een signaal met n equivalente buren aan naburige C-atomen splitst in n + 1 pieken.','Een signaal van n H-atomen splitst in n + 1 pieken.','Elk signaal heeft n + 1 H-atomen.','Er zijn n + 1 signalen.'],a:0,ftag:{1:'nplus1'},uitleg:'Het gaat om de H-atomen aan de buren, niet om de H-atomen van het signaal zelf.'},
 {id:'sp09',rtti:'T1',ld:'splitsing',type:'koppel',q:'Ethylbromide, CH₃CH₂Br. Koppel het signaal aan de splitsing.',paren:[['CH₃','triplet'],['CH₂','kwartet']],ftag:'nplus1',uitleg:'CH₃ heeft 2 buren (CH₂): 3 pieken. CH₂ heeft 3 buren (CH₃): 4 pieken.'},
 {id:'sp10',rtti:'T1',ld:'splitsing',type:'mc',q:'Wat is de splitsing van het CH-signaal in 2-broompropaan, (CH₃)₂CHBr?',opts:['septet (7 pieken)','doublet','triplet','singlet'],a:0,ftag:{1:'nplus1',2:'nplus1'},uitleg:'Het CH heeft 6 buren (twee CH₃): 6 + 1 = 7 pieken.'},
 {id:'sp11',rtti:'R',ld:'splitsing',type:'mc',q:'Waarom is de CH₃ van methylacetaat, CH₃COOCH₃, aan het O-atoom een singlet?',opts:['Het naburige atoom is O, zonder H: er zijn geen buren die splitsen.','Omdat het drie H-atomen heeft.','Omdat O het signaal versterkt.','Omdat de CH₃ draait.'],a:0,ftag:{1:'nplus1'},uitleg:'Splitsing komt van H-atomen aan naburige C-atomen. Achter de O zit geen H.'},

 /* ---------- ligging ---------- */
 {id:'sp12',rtti:'R',ld:'ligging',type:'mc',q:'Waarom ligt het signaal van H aan een C naast O hoger (3,3–4,5 ppm) dan dat van gewone CH₃ (rond 1 ppm)?',opts:['O is elektronegatief en trekt elektronen weg: de H is minder afgeschermd.','O heeft meer H-atomen.','O maakt het molecuul zwaarder.','Dat komt door de n+1-regel.'],a:0,uitleg:'Minder elektronen rond de kern betekent minder afscherming. Het signaal schuift naar hogere ppm (links).'},
 {id:'sp13',rtti:'R',ld:'ligging',type:'koppel',q:'Koppel het soort H aan het gebied in het spectrum.',paren:[['CH₃ in een alkaan','0,9–1,5 ppm'],['H aan een benzeenring','6,5–8,0 ppm'],['H van een aldehyde (CHO)','9–10 ppm'],['H aan C naast O','3,3–4,5 ppm']],p:2,uitleg:'Hoe meer elektronen worden weggetrokken, hoe hoger de ppm.'},
 {id:'sp14',rtti:'R',ld:'ligging',type:'mc',q:'Wat is de referentiestof bij 0 ppm?',opts:['TMS (tetramethylsilaan)','water','chloroform','benzeen'],a:0,uitleg:'TMS geeft één scherp signaal dat rechts van bijna alle andere ligt.'},

 /* ---------- ir ---------- */
 {id:'sp15',rtti:'R',ld:'ir',type:'koppel',q:'Koppel de binding aan de IR-band.',paren:[['O–H (alcohol)','3400–3650 cm⁻¹, breed'],['C=O','1700–1740 cm⁻¹, sterk en scherp'],['C≡C','2100–2260 cm⁻¹'],['C–H (alkaan)','2850–2960 cm⁻¹']],p:2,uitleg:'De O–H is breed door waterstofbruggen. De C=O is een van de sterkste banden.'},
 {id:'sp16',rtti:'T1',ld:'ir',type:'mc',q:'Een IR-spectrum heeft een sterke, scherpe band bij 1715 cm⁻¹ en geen brede band boven 3200 cm⁻¹. Welk soort stof is het?',opts:['een keton','een alcohol','een alkaan','een carbonzuur'],a:0,uitleg:'C=O aanwezig, O–H afwezig: een keton of aldehyde, geen zuur of alcohol.'},
 {id:'sp17',rtti:'R',ld:'ir',type:'mc',q:'Waarom is een O–H-band in IR zo breed?',opts:['Door waterstofbruggen verschilt de sterkte van de O–H-bindingen een beetje per molecuul.','Omdat O zwaar is.','Omdat er twee O-atomen zijn.','Omdat de band van C–H ermee overlapt.'],a:0,uitleg:'Elke O–H trilt met een iets andere frequentie. Samen geven ze een brede band.'},

 /* ---------- structuur ---------- */
 {id:'sp18',rtti:'T2',ld:'structuur',type:'mc',q:'C₃H₆O. IR: band bij 1715 cm⁻¹. ¹H-NMR: één singlet. Welke stof is het?',opts:['propanon','propanal','prop-2-een-1-ol','methoxyetheen'],a:0,uitleg:'C=O en maar één soort H: twee equivalente CH₃-groepen. Propanal zou drie signalen geven, met een aldehyde-H bij 9–10 ppm.'},
 {id:'sp19',rtti:'T2',ld:'structuur',type:'mc',q:'C₂H₆O. IR: brede band bij 3350 cm⁻¹. ¹H-NMR: drie signalen, 3 : 2 : 1. Welke stof is het?',opts:['ethanol','dimethylether','ethaan','methanol'],a:0,uitleg:'O–H in IR. Drie signalen met 3 : 2 : 1: CH₃, CH₂ en OH. Dimethylether heeft geen O–H en maar één signaal.'},
 {id:'sp20',rtti:'T2',ld:'structuur',type:'mc',q:'Je twijfelt tussen butaan-1-ol en diethylether (beide C₄H₁₀O). Welke meting maakt het verschil het snelst duidelijk?',opts:['IR: alleen butaan-1-ol heeft een brede O–H-band.','De molecuulmassa.','Het aantal C-atomen.','De kleur van de stof.'],a:0,uitleg:'Ze hebben dezelfde molecuulformule. Alleen de alcohol heeft een O–H.'},
 {id:'bij1',rtti:"T2",ld:"tellen",type:"getal",q:"Hoeveel signalen geeft butanon (CH₃COCH₂CH₃) in het ¹H-NMR-spectrum?",reken:true,a:3,tol:0.03,eenheid:"",uitleg:"CH₃ naast C=O, CH₂ en de andere CH₃ zijn verschillend: 3 signalen."},
 {id:'bij2',rtti:"T1",ld:"integratie",type:"mc",q:"Een stof geeft twee signalen met integratie 3 : 2 en heeft in totaal 10 H-atomen. Hoeveel H horen bij elk signaal?",opts:["6 en 4", "3 en 2", "9 en 6", "7 en 3"],a:0,uitleg:"3 + 2 = 5 delen. 10 : 5 = 2 H per deel, dus 6 en 4."},
 {id:'bij3',rtti:"T2",ld:"integratie",type:"mc",q:"Wat is de verhouding van de integraties bij methyl-tert-butylether, CH₃OC(CH₃)₃?",opts:["1 : 3", "1 : 1", "3 : 4", "1 : 4"],a:0,uitleg:"OCH₃ heeft 3 H en C(CH₃)₃ heeft 9 H. 3 : 9 = 1 : 3."},
 {id:'bij4',rtti:"T2",ld:"splitsing",type:"mc",q:"Wat is de splitsing van de CH₃-groepen in 2-broompropaan, (CH₃)₂CHBr?",opts:["een doublet", "een septet", "een triplet", "een singlet"],a:0,uitleg:"De CH₃-groepen hebben één H als buur: 1 + 1 = 2 pieken."},
 {id:'bij5',rtti:"R",ld:"ligging",type:"mc",q:"Rond welke ppm ligt het signaal van de H in een aldehydegroep (–CHO)?",opts:["rond 9,5 ppm", "rond 1 ppm", "rond 3,5 ppm", "rond 7,3 ppm"],a:0,uitleg:"Het O-atoom en de C=O trekken elektronen weg. Het signaal ligt daardoor ver naar links."},
 {id:'bij6',rtti:"T2",ld:"ligging",type:"mc",q:"Welke H-atomen in CH₃CH₂Cl hebben de grootste chemische verschuiving?",opts:["die van CH₂", "die van CH₃", "ze liggen gelijk", "dat hangt af van de integratie"],a:0,uitleg:"CH₂ zit direct aan Cl. Cl trekt elektronen weg en dat werkt het sterkst dichtbij."},
 {id:'bij7',rtti:"R",ld:"ir",type:"mc",q:"Rond welk golfgetal ligt de band van een C≡C-binding?",opts:["rond 2150 cm⁻¹", "rond 1700 cm⁻¹", "rond 3300 cm⁻¹ en breed", "rond 1100 cm⁻¹"],a:0,uitleg:"Drievoudige bindingen geven een band tussen 2100 en 2260 cm⁻¹."},
 {id:'bij8',rtti:"T1",ld:"ir",type:"mc",q:"Een IR-spectrum heeft een heel brede band van 2500 tot 3300 cm⁻¹ en een sterke band bij 1710 cm⁻¹. Welke groep zit in de stof?",opts:["een carbonzuurgroep", "alleen een alcoholgroep", "een ethergroep", "een ester zonder OH"],a:0,uitleg:"De brede band is O–H met sterke waterstofbruggen, de band bij 1710 cm⁻¹ is C=O. Samen: –COOH."},
 {id:'bij9',rtti:"T2",ld:"structuur",type:"mc",q:"C₂H₄O₂. IR: brede band van 2500 tot 3300 cm⁻¹ en een band bij 1710 cm⁻¹. ¹H-NMR: singlets bij 2,1 en 11,4 ppm, 3 : 1. Welke stof is het?",opts:["azijnzuur, CH₃COOH", "methylmethanoaat, HCOOCH₃", "hydroxyethanal, HOCH₂CHO", "ethanol, CH₃CH₂OH"],a:0,uitleg:"O–H en C=O met een signaal boven 11 ppm wijzen op een carbonzuur. Methylmethanoaat heeft geen O–H."},
 {id:'bij10',rtti:"T2",ld:"structuur",type:"mc",q:"C₃H₆O. IR: band bij 1730 cm⁻¹. ¹H-NMR: drie signalen, waarvan één bij 9,8 ppm. Welke stof is het?",opts:["propanal", "propanon", "prop-2-een-1-ol", "methyloxiraan"],a:0,uitleg:"Het signaal bij 9,8 ppm hoort bij –CHO. Propanon geeft maar één signaal."},
 {id:'bij11',rtti:"I",ld:"integratie",type:"mc",q:"Een mengsel van propanon (CH₃COCH₃) en dichloormethaan (CH₂Cl₂) geeft twee singlets met integratie 3 : 1. Wat is de verhouding in mol?",opts:["1 : 1", "3 : 1", "1 : 3"],a:0,uitleg:"Propanon heeft 6 H in zijn signaal en dichloormethaan 2 H. 6 : 2 = 3 : 1, dus er is van beide evenveel. Met integratie kun je zo ook mengsels meten."},
 {id:'bij12',rtti:"I",ld:"tellen",type:"mc",q:"Voor een ¹H-NMR-spectrum lost men een stof vaak op in CDCl₃ en niet in CHCl₃. Waarom?",opts:["CHCl₃ geeft zelf een heel groot signaal.", "CDCl₃ maakt de stof zelf magnetisch.", "CDCl₃ schuift alle signalen naar 0 ppm."],a:0,uitleg:"Er zijn veel meer moleculen van het oplosmiddel dan van de stof. Met D in plaats van H is hun signaal weg."},
 {id:'bij13',rtti:"I",ld:"ir",type:"mc",q:"Je vervangt in een molecuul een C–H door een C–D. De binding blijft even sterk. Waar komt de band in het IR-spectrum?",opts:["bij een lager golfgetal", "bij een hoger golfgetal", "op precies dezelfde plek"],a:0,uitleg:"D is twee keer zo zwaar als H. Een zwaarder gewicht aan dezelfde veer trilt langzamer. De band verschuift van ongeveer 2900 naar 2100 cm⁻¹."},
 {id:'bij14',rtti:"I",ld:"ir",type:"mc",q:"Je verdunt een alcohol heel sterk in een apolair oplosmiddel. De brede O–H-band wordt smal en schuift naar een hoger golfgetal. Waarom?",opts:["De alcoholmoleculen vormen geen waterstofbruggen meer.", "De alcoholmoleculen verliezen hun O–H-groep.", "Er zijn meer waterstofbruggen dan in de zuivere stof."],a:0,uitleg:"De moleculen zitten te ver uit elkaar. Alle O–H-bindingen zijn nu gelijk (smal) en niet verzwakt door een brug (hoger golfgetal)."},
 {id:'bij15',rtti:"I",ld:"structuur",type:"mc",q:"De twee enantiomeren van een stof geven in CDCl₃ precies hetzelfde ¹H-NMR-spectrum. Waarom?",opts:["In spiegelbeelden zijn alle afstanden en omgevingen gelijk.", "Enantiomeren hebben een andere volgorde van atomen.", "In NMR zie je alleen het aantal C-atomen."],a:0,uitleg:"Elk H-atoom heeft in het spiegelbeeld dezelfde buren op dezelfde afstand. Pas in een chirale omgeving ontstaat er verschil."},
 {id:'bij16',rtti:"I",ld:"structuur",type:"open",q:"Je oxideert propaan-2-ol tot propanon en volgt de reactie met IR. Leg uit aan welke twee veranderingen je ziet dat de reactie loopt, en hoe je weet dat ze klaar is.",model:"De brede O–H-band (rond 3400 cm⁻¹) wordt kleiner en er komt een scherpe C=O-band bij rond 1715 cm⁻¹. De reactie is klaar als de O–H-band weg is en de C=O-band niet meer groeit.",punten:[["De O–H-band wordt kleiner.", 1], ["Er komt een C=O-band bij.", 1], ["Klaar: de banden veranderen niet meer, de O–H-band is weg.", 1]],p:3,uitleg:"Let op water in het monster: dat geeft ook een O–H-band."}
 ]
});
})();
