/* Vragenbank: Atoombouw en orbitalen (hoger onderwijs, ook 6 vwo)
   Eigen vragen bij het Orbitallab (hoger-onderwijs/orbitallab/): kwantumgetallen, vormen van orbitalen,
   vulvolgorde, elektronenconfiguratie, edelgasnotatie (met Cr en Cu), Pauli en Hund, en ionen.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../hoger-onderwijs/orbitallab/index.html?tab=uitleg','Oefen dit in het Orbitallab'];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'formule',uitleg});

TOETSLAB.add({
 id:'atoombouw', soorten:true, vak:'hoger-onderwijs', titel:'Atoombouw en orbitalen', jaren:[6], niveaus:['vwo'],
 omschrijving:'Kwantumgetallen, s-, p- en d-orbitalen, de vulvolgorde, elektronenconfiguraties, edelgasnotatie, de regel van Hund en ionen.',
 foutsoorten:{
  vulvolgorde:{t:'Je vult de subniveaus in de verkeerde volgorde',tip:'Laagste n + l eerst; bij gelijke n + l eerst de laagste n. Dus 4s vóór 3d.'},
  ion:{t:'Je haalt de verkeerde elektronen weg bij een ion',tip:'Bij een positief ion van een overgangsmetaal gaan eerst de 4s-elektronen eruit, daarna pas 3d.'},
 },
 leerdoelen:[
  {id:'kwantumgetallen',t:'Je kent de vier kwantumgetallen n, l, mₗ en mₛ en weet welke waarden ze mogen hebben.',lab:LAB},
  {id:'vormen',t:'Je kunt de vorm van s-, p- en d-orbitalen beschrijven en het aantal knoopvlakken noemen.',lab:LAB},
  {id:'vulvolgorde',t:'Je kunt de vulvolgorde van de subniveaus bepalen met de (n + l)-regel.',lab:LAB},
  {id:'configuratie',t:'Je kunt de volledige elektronenconfiguratie schrijven tot en met krypton.',lab:LAB},
  {id:'edelgas',t:'Je kunt de edelgasnotatie schrijven, ook voor de uitzonderingen chroom en koper.',lab:LAB},
  {id:'hund',t:'Je kunt een orbitaaldiagram invullen met het Pauli-principe en de regel van Hund, en ongepaarde elektronen tellen.',lab:LAB},
  {id:'ionen',t:'Je kunt de elektronenconfiguratie van een ion schrijven.',lab:LAB},
 ],
 vragen:[
 /* ---------- kwantumgetallen ---------- */
 {id:'ab01',rtti:'R',ld:'kwantumgetallen',type:'mc',q:'Welke waarden mag l hebben als n = 3?',opts:['0, 1 en 2','1, 2 en 3','0, 1, 2 en 3','alleen 3'],a:0,uitleg:'l loopt van 0 tot n − 1. Bij n = 3: 0, 1, 2 (3s, 3p, 3d).'},
 {id:'ab02',rtti:'R',ld:'kwantumgetallen',type:'getal',q:'Hoeveel orbitalen heeft een subniveau met l = 2?',a:5,tol:0,uitleg:'mₗ loopt van −2 tot +2: 2l + 1 = 5 orbitalen (d).'},
 {id:'ab03',rtti:'R',ld:'kwantumgetallen',type:'getal',q:'Hoeveel elektronen passen er maximaal in schil n = 3?',a:18,tol:0,uitleg:'Maximaal 2n² = 2 · 9 = 18 (3s² 3p⁶ 3d¹⁰).'},
 {id:'ab04',rtti:'T1',ld:'kwantumgetallen',type:'mc',q:'Welke set kwantumgetallen (n, l, mₗ, mₛ) is niet mogelijk?',opts:['(2, 2, 0, +½)','(3, 1, −1, −½)','(4, 0, 0, +½)','(3, 2, 2, −½)'],a:0,uitleg:'Bij n = 2 mag l alleen 0 of 1 zijn. l = 2 kan dus niet.'},

 /* ---------- vormen ---------- */
 {id:'ab05',rtti:'R',ld:'vormen',type:'koppel',q:'Koppel het orbitaal aan de vorm.',paren:[['s','bolvormig'],['p','haltervormig, drie richtingen'],['d','meestal klaverbladvormig, vijf orbitalen']],p:2,uitleg:'s: bol. p: halter langs x, y of z. d: vijf orbitalen, de meeste als klavertje vier.'},
 {id:'ab06',rtti:'R',ld:'vormen',type:'getal',q:'Hoeveel knoopvlakken (vlakken waar de kans nul is, door de kern) heeft een p-orbitaal?',a:1,tol:0,uitleg:'Het aantal knoopvlakken door de kern is gelijk aan l. Voor p is l = 1.'},
 {id:'ab07',rtti:'R',ld:'vormen',type:'mc',q:'Wat stelt een orbitaalwolk voor?',opts:['Het gebied waar je het elektron met grote kans aantreft.','De cirkelbaan van het elektron.','De plek waar het elektron stilstaat.','De vorm van de kern.'],a:0,uitleg:'Een orbitaal is een kansverdeling. Elektronen bewegen niet in cirkelbanen.'},
 {id:'ab08',rtti:'T1',ld:'vormen',type:'getal',q:'Hoeveel bolvormige knopen (radiale knopen) heeft een 3s-orbitaal? Gebruik: n − l − 1.',a:2,tol:0,uitleg:'n − l − 1 = 3 − 0 − 1 = 2.'},

 /* ---------- vulvolgorde ---------- */
 {id:'ab09',rtti:'R',ld:'vulvolgorde',type:'mc',q:'Welk subniveau wordt eerder gevuld: 4s of 3d?',opts:['4s','3d','tegelijk','dat verschilt per element'],a:0,ftag:{1:'vulvolgorde'},uitleg:'4s: n + l = 4. 3d: n + l = 5. Laagste n + l eerst: 4s.'},
 {id:'ab10',rtti:'T1',ld:'vulvolgorde',type:'mc',q:'Wat is de goede volgorde?',opts:['3p – 4s – 3d – 4p','3p – 3d – 4s – 4p','4s – 3p – 3d – 4p','3p – 4s – 4p – 3d'],a:0,ftag:{1:'vulvolgorde',3:'vulvolgorde'},uitleg:'n + l: 3p = 4, 4s = 4 (n hoger, dus na 3p), 3d = 5, 4p = 5 (n hoger, dus na 3d).'},
 {id:'ab11',rtti:'T1',ld:'vulvolgorde',type:'mc',q:'Welk subniveau wordt eerst gevuld: 5s of 4d?',opts:['5s, want 5s heeft n + l = 5 en 4d n + l = 6.','4d, want n is lager.','Ze hebben dezelfde n + l, dus 4d eerst.','Tegelijk.'],a:0,ftag:{1:'vulvolgorde'},uitleg:'5s: 5 + 0 = 5. 4d: 4 + 2 = 6. Laagste n + l eerst.'},
 {id:'ab12',rtti:'R',ld:'vulvolgorde',type:'mc',q:'Welke regel gebruik je bij gelijke n + l?',opts:['Eerst het subniveau met de laagste n.','Eerst het subniveau met de hoogste n.','Eerst het subniveau met de hoogste l.','Dat mag je kiezen.'],a:0,uitleg:'Bij gelijke n + l wint de laagste n: 3d (n = 3) vóór 4p (n = 4).'},

 /* ---------- configuratie ---------- */
 W('ab13','T1','configuratie','Schrijf de volledige elektronenconfiguratie van stikstof (Z = 7). Typ bijvoorbeeld 1s2 2s2 …',['1s2 2s2 2p3','1s² 2s² 2p³'],'7 elektronen: 1s² 2s² 2p³.'),
 W('ab14','T1','configuratie','Schrijf de volledige elektronenconfiguratie van natrium (Z = 11).',['1s2 2s2 2p6 3s1','1s² 2s² 2p⁶ 3s¹'],'11 elektronen: 1s² 2s² 2p⁶ 3s¹.'),
 {id:'ab15',rtti:'R',ld:'configuratie',type:'mc',q:'Welke configuratie hoort bij calcium (Z = 20)?',opts:['1s² 2s² 2p⁶ 3s² 3p⁶ 4s²','1s² 2s² 2p⁶ 3s² 3p⁶ 3d²','1s² 2s² 2p⁶ 3s² 3p⁸','1s² 2s² 2p⁶ 3s² 3p⁶ 4p²'],a:0,ftag:{1:'vulvolgorde'},uitleg:'Na 3p⁶ komt 4s (vóór 3d).'},
 {id:'ab16',rtti:'T1',ld:'configuratie',type:'getal',q:'Welk atoomnummer hoort bij de configuratie 1s² 2s² 2p⁶ 3s² 3p⁴?',a:16,tol:0,uitleg:'2 + 2 + 6 + 2 + 4 = 16: zwavel.'},

 /* ---------- edelgas ---------- */
 W('ab17','R','edelgas','Schrijf de edelgasnotatie van ijzer (Z = 26). Typ bijvoorbeeld [Ar] 4s2 3d6.',['[Ar] 4s2 3d6','[Ar] 3d6 4s2','[Ar] 4s² 3d⁶','[Ar] 3d⁶ 4s²'],'Argon heeft 18 elektronen. Dan nog 8: 4s² 3d⁶.'),
 {id:'ab18',rtti:'R',ld:'edelgas',type:'mc',q:'Welk edelgas gebruik je als kern voor kalium (Z = 19)?',opts:['argon','neon','krypton','helium'],a:0,uitleg:'Het edelgas dat vóór kalium staat is argon (Z = 18).'},
 {id:'ab19',rtti:'R',ld:'edelgas',type:'mc',q:'Wat is de configuratie van chroom (Z = 24)?',opts:['[Ar] 4s¹ 3d⁵','[Ar] 4s² 3d⁴','[Ar] 3d⁶','[Ar] 4s² 4p⁴'],a:0,uitleg:'Chroom is een uitzondering: een half gevuld 3d-subniveau (3d⁵) met 4s¹ is gunstiger.'},
 {id:'ab20',rtti:'R',ld:'edelgas',type:'mc',q:'Wat is de configuratie van koper (Z = 29)?',opts:['[Ar] 4s¹ 3d¹⁰','[Ar] 4s² 3d⁹','[Kr] 4s¹','[Ar] 3d¹¹'],a:0,uitleg:'Koper is een uitzondering: een vol 3d-subniveau (3d¹⁰) met 4s¹.'},

 /* ---------- Hund en Pauli ---------- */
 {id:'ab21',rtti:'R',ld:'hund',type:'mc',q:'Wat zegt het Pauli-principe?',opts:['In één orbitaal passen maximaal twee elektronen, met tegengestelde spin.','Elektronen vullen eerst alle orbitalen enkel.','4s wordt vóór 3d gevuld.','Elektronen bewegen in cirkels.'],a:0,uitleg:'Twee elektronen in één orbitaal moeten verschillen in mₛ: ↑↓.'},
 {id:'ab22',rtti:'R',ld:'hund',type:'mc',q:'Wat zegt de regel van Hund?',opts:['In orbitalen met gelijke energie zet je eerst één elektron per orbitaal, met dezelfde spin.','Elk orbitaal vul je meteen met twee elektronen.','Het laagste subniveau vul je als laatste.','Ionen verliezen eerst 3d-elektronen.'],a:0,uitleg:'Bijvoorbeeld 2p³: ↑ ↑ ↑ en niet ↑↓ ↑.'},
 {id:'ab23',rtti:'T1',ld:'hund',type:'getal',q:'Hoeveel ongepaarde elektronen heeft zuurstof (1s² 2s² 2p⁴)?',a:2,tol:0,uitleg:'2p⁴: ↑↓ ↑ ↑. Twee ongepaarde elektronen.'},
 {id:'ab24',rtti:'R',ld:'hund',type:'getal',q:'Hoeveel ongepaarde elektronen heeft ijzer ([Ar] 4s² 3d⁶)?',a:4,tol:0,uitleg:'3d⁶ in vijf hokjes: ↑↓ ↑ ↑ ↑ ↑. Vier ongepaarde elektronen.'},

 /* ---------- ionen ---------- */
 {id:'ab25',rtti:'T1',ld:'ionen',type:'mc',q:'Welke configuratie heeft Na⁺?',opts:['1s² 2s² 2p⁶','1s² 2s² 2p⁶ 3s¹','1s² 2s² 2p⁶ 3s²','1s² 2s² 2p⁵'],a:0,uitleg:'Natrium verliest het 3s-elektron. Na⁺ heeft dezelfde configuratie als neon.'},
 {id:'ab26',rtti:'R',ld:'ionen',type:'mc',q:'Welke configuratie heeft Fe²⁺?',opts:['[Ar] 3d⁶','[Ar] 4s² 3d⁴','[Ar] 4s¹ 3d⁵','[Ar] 4s² 3d⁶'],a:0,ftag:{1:'ion',2:'ion'},uitleg:'Bij een positief ion gaan eerst de 4s-elektronen eruit: [Ar] 4s² 3d⁶ → [Ar] 3d⁶.'},
 {id:'ab27',rtti:'R',ld:'ionen',type:'mc',q:'Welk edelgas heeft dezelfde configuratie als Cl⁻?',opts:['argon','neon','krypton','geen'],a:0,uitleg:'Chloor (17) krijgt er één elektron bij: 18 elektronen, net als argon.'},
 {id:'ab28',rtti:'T2',ld:'ionen',type:'mc',q:'Welke configuratie heeft Fe³⁺?',opts:['[Ar] 3d⁵','[Ar] 4s² 3d³','[Ar] 4s¹ 3d⁴','[Ar] 3d⁶'],a:0,ftag:{1:'ion',2:'ion'},uitleg:'Eerst gaan 4s² eruit, daarna één 3d-elektron: [Ar] 3d⁵.'},
 {id:'bij1',rtti:"T1",ld:"kwantumgetallen",type:"mc",q:"Welke combinatie van n, l en mₗ kan niet bestaan?",opts:["n = 2, l = 2, mₗ = 0", "n = 3, l = 1, mₗ = −1", "n = 4, l = 0, mₗ = 0", "n = 3, l = 2, mₗ = 2"],a:0,uitleg:"l is hoogstens n − 1. Bij n = 2 is l dus 0 of 1."},
 {id:'bij2',rtti:"R",ld:"vormen",type:"mc",q:"Hoeveel knoopvlakken door de kern heeft een d-orbitaal?",opts:["2", "0", "1", "3"],a:0,uitleg:"Het aantal knoopvlakken door de kern is gelijk aan l. Voor een d-orbitaal is l = 2. (Bij de dz² zijn het twee kegelvlakken.)"},
 {id:'bij3',rtti:"T2",ld:"vulvolgorde",type:"mc",q:"Welk subniveau wordt na 6s gevuld volgens de (n + l)-regel?",opts:["4f", "5d", "6p", "5f"],a:0,uitleg:"Na 6s (som 6) komen de subniveaus met som 7. De laagste n gaat voor: 4f (4 + 3)."},
 {id:'bij4',rtti:"T1",ld:"configuratie",type:"mc",q:"Welk element heeft de configuratie 1s² 2s² 2p⁶ 3s² 3p³?",opts:["fosfor (Z = 15)", "stikstof (Z = 7)", "silicium (Z = 14)", "arseen (Z = 33)"],a:0,uitleg:"Tel de elektronen: 2 + 2 + 6 + 2 + 3 = 15. Dat is fosfor."},
 {id:'bij5',rtti:"R",ld:"edelgas",type:"mc",q:"Wat is de edelgasnotatie van koper (Z = 29)?",opts:["[Ar] 4s¹ 3d¹⁰", "[Ar] 4s² 3d⁹", "[Ar] 3d¹¹", "[Kr] 4s¹ 3d¹⁰"],a:0,uitleg:"Koper is een uitzondering: een volle 3d-schil is gunstig, dus één 4s-elektron schuift door."},
 {id:'bij6',rtti:"R",ld:"hund",type:"getal",q:"Hoeveel ongepaarde elektronen heeft stikstof (1s² 2s² 2p³)?",reken:true,a:3,tol:0.03,eenheid:"",uitleg:"De drie 2p-elektronen gaan elk in een eigen orbitaal met dezelfde spin: 3 ongepaarde elektronen."},
 {id:'bij7',rtti:"T1",ld:"ionen",type:"mc",q:"Welke configuratie heeft O²⁻?",opts:["1s² 2s² 2p⁶", "1s² 2s² 2p⁴", "1s² 2s² 2p²", "1s² 2s² 2p⁶ 3s²"],a:0,uitleg:"Zuurstof heeft 8 elektronen. Met 2 erbij zijn het er 10, zoals bij neon."},
 {id:'bij8',rtti:"I",ld:"kwantumgetallen",type:"mc",q:"Stel dat mₛ drie waarden kon hebben in plaats van twee. Hoeveel elementen zou de tweede rij van het periodiek systeem dan hebben?",opts:["12", "8", "18"],a:0,uitleg:"In elke orbitaal passen dan drie elektronen. De rij vult 2s en 2p: vier orbitalen. 4 × 3 = 12."},
 {id:'bij9',rtti:"I",ld:"hund",type:"mc",q:"Zuurstof heeft één proton meer dan stikstof. Toch kost het minder energie om een elektron van zuurstof weg te halen. Wat is de beste verklaring?",opts:["Bij zuurstof zit er een paar in een 2p-orbitaal.", "Bij zuurstof zit het elektron in een hogere schil.", "Bij zuurstof zijn alle elektronen ongepaard."],a:0,uitleg:"Stikstof heeft 2p³, zuurstof 2p⁴. Twee elektronen in één orbitaal stoten elkaar extra af. Daardoor gaat er makkelijker één weg."},
 {id:'bij10',rtti:"I",ld:"ionen",type:"mc",q:"Fe²⁺ wordt aan de lucht makkelijk Fe³⁺. Mn²⁺ doet dat veel minder makkelijk. Wat past daarbij?",opts:["Fe³⁺ en Mn²⁺ hebben allebei een half vol 3d-subniveau.", "Fe²⁺ en Mn²⁺ hebben allebei een vol 3d-subniveau.", "Mn²⁺ heeft geen 3d-elektronen meer over."],a:0,uitleg:"Fe²⁺ (3d⁶) raakt het ene elektron kwijt dat een paar vormt. Mn²⁺ (3d⁵) zou een elektron uit vijf ongepaarde elektronen moeten afstaan. Dat kost meer."},
 {id:'bij11',rtti:"I",ld:"configuratie",type:"mc",q:"Oplossingen met Cu²⁺ zijn blauw. Oplossingen met Zn²⁺ hebben geen kleur. Wat verklaart dat?",opts:["Bij Zn²⁺ is het 3d-subniveau helemaal vol.", "Bij Zn²⁺ is het 3d-subniveau helemaal leeg.", "Bij Cu²⁺ is het 4s-subniveau half vol."],a:0,uitleg:"Voor de kleur moet een d-elektron naar een hogere d-orbitaal springen. Bij 3d¹⁰ is daar geen plek. Cu²⁺ is 3d⁹ en heeft nog één plek."},
 {id:'bij12',rtti:"I",ld:"vulvolgorde",type:"mc",q:"Van boven naar onder in een groep worden atomen meestal duidelijk groter. Zirkonium (rij 5) en hafnium (rij 6) zijn bijna even groot. Wat is er bij hafnium extra gebeurd?",opts:["Het 4f-subniveau is gevuld: 14 protonen erbij.", "Het 5d-subniveau is overgeslagen: 10 protonen eraf.", "Het 6s-subniveau is leeg gebleven: 2 elektronen eraf."],a:0,uitleg:"Tussen de twee elementen vult 4f. De 4f-elektronen schermen de extra kernlading slecht af. De buitenste elektronen worden dus harder aangetrokken."}
 ]
});
})();
