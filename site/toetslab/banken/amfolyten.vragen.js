/* Vragenbank: Amfolyten (scheikunde, 6 vwo)
   Eigen vragen bij het Amfolytenlab: amfolyten herkennen, reacties met water opstellen, zuur- tegenover basewerking,
   verdelingsdiagrammen, rekenen aan amfolytoplossingen en contexten. Waarden zoals in het lab (298 K):
   fosfaat pKz 2,16 / 7,21 / 12,32; koolzuur pKz 6,35 / 10,33; Kw = 1,0 × 10⁻¹⁴.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const L=['../scheikunde/amfolyten/index.html','Oefen dit bij Amfolyten'];

TOETSLAB.add({
 foutsoorten:{
  stap:{t:'Je kiest de verkeerde protolysestap',tip:'Bij zuurwerking hoort de Kz van de stap waarin de amfolyt H⁺ afstaat. Bij basewerking: Kb = Kw/Kz van de stap waarin hij H⁺ opneemt.'},
  diagram:{t:'Je leest het verdelingsdiagram verkeerd af',tip:'Bij pH = pKz zijn zuur en base even groot. Onder de pKz overheerst het zuur, erboven de base.'},
 },
 id:'amfolyten', soorten:true, vak:'scheikunde', titel:'Amfolyten', jaren:[6], niveaus:['havo'], niveauNamen:{'havo':'vwo'},
 omschrijving:'Amfolyten herkennen, reacties met water, zuur- tegenover basewerking, verdelingsdiagrammen van fosfaat en koolzuur, de pH van een amfolytoplossing en contexten.',
 leerdoelen:[
  {id:'herken',t:'Je kunt herkennen dat een deeltje een amfolyt is: het kan een proton afstaan én opnemen.',lab:L},
  {id:'reacties',t:'Je kunt de reactie van een amfolyt met water als zuur en als base opstellen.',lab:L},
  {id:'zuurbase',t:'Je kunt met Kz en Kb beredeneren of een amfolyt vooral als zuur of als base reageert.',lab:L},
  {id:'diagram',t:'Je kunt een verdelingsdiagram lezen: welk deeltje overheerst bij welke pH.',lab:L},
  {id:'reken',rekenminimum:true,t:'Je kunt met evenwichtsvoorwaarden rekenen aan amfolytoplossingen, en de pH benaderen.',lab:L},
  {id:'context',t:'Je kunt het koolzuur- en het fosfaatsysteem gebruiken in een context.',lab:L},
 ],
 vragen:[
 /* ---------- herkennen ---------- */
 {id:'af01',rtti:'R',ld:'herken',type:'mm',q:'Welke deeltjes zijn amfolyten? Kies alle goede antwoorden.',opts:['HCO₃⁻','H₂PO₄⁻','H₂O','CO₃²⁻','H₃PO₄','PO₄³⁻'],a:[0,1,2],uitleg:'Een amfolyt heeft een H⁺ om af te staan én kan een H⁺ opnemen. CO₃²⁻ en PO₄³⁻ kunnen alleen opnemen, H₃PO₄ alleen afstaan.'},
 {id:'af02',rtti:'R',ld:'herken',type:'mc',q:'Wat is een amfolyt?',opts:['Een deeltje dat zowel als zuur als als base kan reageren.','Een sterk zuur dat ook een zout is.','Een deeltje zonder lading.','Een mengsel van een zuur en een base.'],a:0,uitleg:'Een amfolyt kan een proton afstaan (zuur) en een proton opnemen (base). Een mengsel van zuur en base is een buffer.'},
 {id:'af03',rtti:'R',ld:'herken',type:'koppel',q:'Wat ontstaat er? Koppel de reactie aan het product.',paren:[['HCO₃⁻ staat een H⁺ af','CO₃²⁻'],['HCO₃⁻ neemt een H⁺ op','H₂CO₃ (CO₂ + H₂O)'],['H₂PO₄⁻ staat een H⁺ af','HPO₄²⁻'],['H₂PO₄⁻ neemt een H⁺ op','H₃PO₄']],p:2,uitleg:'Afstaan: één H minder en één minlading meer. Opnemen: andersom.'},

 /* ---------- reacties ---------- */
 {id:'af04',rtti:'R',ld:'reacties',type:'mc',q:'Welke vergelijking beschrijft HCO₃⁻ als zuur in water?',opts:['HCO₃⁻ + H₂O ⇄ CO₃²⁻ + H₃O⁺','HCO₃⁻ + H₂O ⇄ H₂CO₃ + OH⁻','HCO₃⁻ + H₃O⁺ ⇄ H₂CO₃ + H₂O','HCO₃⁻ ⇄ CO₂ + OH⁻'],a:0,ftag:{1:'stap'},uitleg:'Als zuur geeft HCO₃⁻ een H⁺ aan water. Er ontstaan CO₃²⁻ en H₃O⁺.'},
 {id:'af05',rtti:'T1',ld:'reacties',type:'mc',q:'Welke vergelijking beschrijft H₂PO₄⁻ als base in water?',opts:['H₂PO₄⁻ + H₂O ⇄ H₃PO₄ + OH⁻','H₂PO₄⁻ + H₂O ⇄ HPO₄²⁻ + H₃O⁺','H₂PO₄⁻ + OH⁻ ⇄ HPO₄²⁻ + H₂O','H₂PO₄⁻ ⇄ PO₄³⁻ + 2 H⁺'],a:0,ftag:{1:'stap'},uitleg:'Als base neemt H₂PO₄⁻ een H⁺ van water op. Er ontstaan H₃PO₄ en OH⁻.'},
 {id:'af06',rtti:'T2',ld:'reacties',type:'mc',q:'Je voegt zoutzuur toe aan een oplossing van natriumwaterstofcarbonaat. Er ontstaan gasbelletjes. Welke reactie treedt op?',opts:['HCO₃⁻ + H₃O⁺ → CO₂ + 2 H₂O','HCO₃⁻ + Cl⁻ → HCl + CO₃²⁻','HCO₃⁻ + H₂O → CO₃²⁻ + H₃O⁺','Na⁺ + Cl⁻ → NaCl'],a:0,uitleg:'HCO₃⁻ reageert als base met het sterke zuur. Het gevormde H₂CO₃ valt uiteen in CO₂ en water.'},

 /* ---------- zuur of base ---------- */
 {id:'af07',rtti:'T1',ld:'zuurbase',type:'getal',q:'Bereken Kb van H₂PO₄⁻ met Kb = Kw/Kz₁. Kw = 1,0 × 10⁻¹⁴ en pKz₁ = 2,16. Geef het getal vóór × 10⁻¹².',a:1.45,tol:.06,eenheid:'× 10⁻¹²',ftag:'stap',uitleg:'Kz₁ = 10^−2,16 = 6,9 × 10⁻³. Kb = 1,0 × 10⁻¹⁴ / 6,9 × 10⁻³ = 1,45 × 10⁻¹². In twee significante cijfers: 1,4 × 10⁻¹².'},
 {id:'af08',rtti:'T2',ld:'zuurbase',type:'mc',q:'Voor H₂PO₄⁻ is Kz = 6,2 × 10⁻⁸ en Kb = 1,4 × 10⁻¹². Is een oplossing van NaH₂PO₄ zuur of basisch?',opts:['zuur, want Kz is groter dan Kb','basisch, want Kb is groter dan Kz','neutraal, want het is een amfolyt','dat kun je niet zeggen zonder de concentratie'],a:0,ftag:{1:'stap'},uitleg:'De grootste constante wint. Kz is veel groter, dus de zuurwerking overheerst: de oplossing is zuur.'},
 {id:'af09',rtti:'R',ld:'zuurbase',type:'mc',q:'Voor HCO₃⁻ is pKz = 10,33 en de pKz van H₂CO₃ is 6,35. Is een oplossing van natriumwaterstofcarbonaat zuur of basisch?',opts:['basisch: Kb = Kw/10^−6,35 ≈ 2,2 × 10⁻⁸ is groter dan Kz ≈ 4,7 × 10⁻¹¹','zuur: HCO₃⁻ heeft een H⁺ om af te staan','neutraal: zuur- en basewerking heffen elkaar op','zuur: pKz 6,35 is kleiner dan 7'],a:0,ftag:{1:'stap',3:'stap'},uitleg:'Bereken Kz en Kb van HCO₃⁻ zelf en vergelijk ze. De basewerking wint, dus een natronoplossing is licht basisch.'},

 /* ---------- verdelingsdiagram ---------- */
 {id:'af10',rtti:'R',ld:'diagram',type:'mc',q:'In een fosfaatoplossing is de pH 7,21 (= pKz₂). Wat geldt dan?',opts:['[H₂PO₄⁻] = [HPO₄²⁻]','[H₃PO₄] = [H₂PO₄⁻]','Er is alleen HPO₄²⁻.','Er is alleen PO₄³⁻.'],a:0,ftag:{1:'diagram'},uitleg:'Bij pH = pKz is [H₃O⁺] = Kz. Dan zijn het zuur en de base van die stap even groot.'},
 {id:'af11',rtti:'T1',ld:'diagram',type:'mc',q:'Welk fosfaatdeeltje overheerst bij pH 4,7?',opts:['H₂PO₄⁻','H₃PO₄','HPO₄²⁻','PO₄³⁻'],a:0,ftag:'diagram',uitleg:'pH 4,7 ligt tussen pKz₁ = 2,16 en pKz₂ = 7,21. Daar overheerst H₂PO₄⁻.'},
 {id:'af12',rtti:'T1',ld:'diagram',type:'getal',q:'Een fosfaatoplossing heeft pH 8,21. Bereken de verhouding [HPO₄²⁻]/[H₂PO₄⁻]. pKz₂ = 7,21.',a:10,eenheid:'',fouten:[[0.1,'Je zette de verhouding andersom. Boven de pKz is er meer base.']],ftag:'diagram',uitleg:'[HPO₄²⁻]/[H₂PO₄⁻] = Kz₂/[H₃O⁺] = 10^(8,21 − 7,21) = 10.'},
 {id:'af13',rtti:'T1',ld:'diagram',type:'mc',q:'Welk deeltje van het koolzuursysteem overheerst bij pH 12?',opts:['CO₃²⁻','HCO₃⁻','H₂CO₃','CO₂'],a:0,ftag:{1:'diagram'},uitleg:'pH 12 ligt boven pKz₂ = 10,33. Daar overheerst de base CO₃²⁻.'},

 /* ---------- rekenen ---------- */
 {id:'af14',rtti:'T1',ld:'reken',type:'getal',q:'Benader de pH van een oplossing van NaH₂PO₄ met pH ≈ ½(pKz₁ + pKz₂). pKz₁ = 2,16 en pKz₂ = 7,21. Geef twee decimalen.',a:4.685,tol:0.006,eenheid:'',fouten:[[9.37,'Je vergat te delen door 2.']],uitleg:'½ × (2,16 + 7,21) = 4,685, afgerond 4,68 of 4,69.'},
 {id:'af15',rtti:'R',ld:'reken',type:'getal',q:'Benader de pH van een oplossing van NaHCO₃. De pKz-waarden van het koolzuursysteem zijn 6,35 en 10,33. Geef twee decimalen.',a:8.34,tol:0.006,eenheid:'',uitleg:'½ × (6,35 + 10,33) = 8,34. De oplossing is licht basisch.'},
 {id:'af16',rtti:'T2',ld:'reken',type:'getal',q:'Een oplossing van het koolzuursysteem heeft pH 6,50. Bereken [HCO₃⁻]/[H₂CO₃] in twee decimalen. pKz = 6,35.',a:1.41,tol:0.01,eenheid:'',fouten:[[0.71,'Je zette de verhouding andersom.']],ftag:'diagram',uitleg:'[HCO₃⁻]/[H₂CO₃] = 10^(6,50 − 6,35) = 1,41.'},
 {id:'af17',rtti:'T1',ld:'reken',type:'getal',q:'Een amfolytoplossing heeft pH 4,69. Bereken [H₃O⁺]. Geef het getal vóór × 10⁻⁵ mol L⁻¹.',a:2.04,eenheid:'× 10⁻⁵ mol L⁻¹',uitleg:'[H₃O⁺] = 10^−4,69 = 2,04 × 10⁻⁵ mol L⁻¹.'},

 /* ---------- context ---------- */
 {id:'af18',rtti:'T2',ld:'context',type:'mc',q:'Bakpoeder bevat natriumwaterstofcarbonaat en een zuur. Waarom rijst het deeg?',opts:['HCO₃⁻ reageert als base met het zuur. Er ontstaat CO₂-gas.','HCO₃⁻ reageert als zuur met water. Er ontstaat waterstofgas.','Het zuur verdampt in de oven.','Het natrium reageert met water.'],a:0,uitleg:'HCO₃⁻ + H₃O⁺ → CO₂ + 2 H₂O. De CO₂-belletjes laten het deeg rijzen.'},
 {id:'af19',rtti:'T2',ld:'context',type:'mc',q:'Bloed heeft pH 7,4. Welk deeltje van het koolzuursysteem (pKz 6,35) overheerst in bloed?',opts:['HCO₃⁻','H₂CO₃','CO₃²⁻','ze zijn even groot'],a:0,ftag:{1:'diagram',3:'diagram'},uitleg:'pH 7,4 ligt boven 6,35 en ver onder 10,33. Daar overheerst HCO₃⁻, ongeveer 11 keer zoveel als H₂CO₃.'},
 {id:'af20',rtti:'T2',ld:'context',type:'open',q:'Een maagzuurremmer bevat natriumwaterstofcarbonaat. Geef de reactievergelijking met maagzuur en leg uit welke rol HCO₃⁻ hier speelt.',model:'HCO₃⁻ + H₃O⁺ → CO₂ + 2 H₂O. HCO₃⁻ is een amfolyt, maar reageert hier als base: het neemt een H⁺ op van het zuur.',punten:[['Juiste reactievergelijking.',1],['HCO₃⁻ reageert als base (neemt H⁺ op).',1]],p:2,uitleg:'Met een sterk zuur reageert een amfolyt als base.'},
 {id:'bij1',rtti:"T1",ld:"herken",type:"mc",q:"Waarom is NH₄⁺ geen amfolyt?",opts:["Het kan wel H⁺ afstaan, maar geen H⁺ opnemen.", "Het kan wel H⁺ opnemen, maar niet afstaan.", "Het heeft geen H-atomen.", "Het is een negatief ion."],a:0,uitleg:"Het N-atoom heeft geen vrij elektronenpaar meer."},
 {id:'bij2',rtti:"T2",ld:"herken",type:"mc",q:"Welke stof kan zowel H⁺ opnemen als H⁺ afstaan?",opts:["H₂NCH₂COOH (glycine)", "CH₃COOH", "CH₄", "Cl⁻"],a:0,uitleg:"De COOH-groep kan H⁺ afstaan en de NH₂-groep kan H⁺ opnemen."},
 {id:'bij3',rtti:"T1",ld:"reacties",type:"mc",q:"Je voegt natronloog toe aan een oplossing met HCO₃⁻. Welke vergelijking klopt?",opts:["HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O", "HCO₃⁻ + OH⁻ → H₂CO₃ + O²⁻", "HCO₃⁻ + H₃O⁺ → CO₃²⁻ + 2 H₂O", "HCO₃⁻ → CO₂ + OH⁻"],a:0,uitleg:"Met een sterke base reageert een amfolyt als zuur."},
 {id:'bij4',rtti:"T2",ld:"reacties",type:"mc",q:"Wat ontstaat er als HPO₄²⁻ en H₃O⁺ 1 : 1 reageren?",opts:["H₂PO₄⁻", "PO₄³⁻", "H₃PO₄", "HPO₃⁻"],a:0,uitleg:"HPO₄²⁻ neemt één H⁺ op en de lading wordt één minder negatief."},
 {id:'bij5',rtti:"R",ld:"zuurbase",type:"mc",q:"Hoe weet je of een oplossing van een amfolyt zuur of basisch is?",opts:["Je vergelijkt Kz en Kb van het deeltje.", "Je telt de H-atomen.", "Je kijkt naar de lading.", "Een amfolyt is altijd neutraal."],a:0,uitleg:"Is Kz groter dan Kb, dan is de oplossing zuur. Is Kb groter, dan is hij basisch."},
 {id:'bij6',rtti:"T2",ld:"zuurbase",type:"mc",q:"Voor HSO₃⁻ is pKz = 7,2 en de pKz van H₂SO₃ is 1,9. Is een oplossing van NaHSO₃ zuur of basisch?",opts:["zuur, want de pH is ongeveer 4,5", "basisch, want HSO₃⁻ is negatief", "neutraal, want HSO₃⁻ is een amfolyt", "basisch, want de pH is ongeveer 9,1"],a:0,uitleg:"pH ≈ ½(1,9 + 7,2) = 4,55."},
 {id:'bij7',rtti:"T2",ld:"diagram",type:"mc",q:"In het verdelingsdiagram van een tweewaardig zuur kruisen de lijnen van HZ⁻ en Z²⁻ elkaar bij pH 9,8. Wat kun je aflezen?",opts:["pKz₂ = 9,8", "pKz₁ = 9,8", "de pH van water", "de concentratie van H₂Z"],a:0,uitleg:"Op het kruispunt is [HZ⁻] = [Z²⁻], dus pH = pKz₂."},
 {id:'bij8',rtti:"T2",ld:"reken",type:"getal",reken:true,q:"Voor een amfolyt is pKz₁ = 3,0 en pKz₂ = 4,4. Benader de pH van de oplossing.",a:3.7,tol:0.03,eenheid:"",fouten:[[7.4, "Neem nog het gemiddelde."]],uitleg:"pH ≈ ½ × (3,0 + 4,4) = 3,7."},
 {id:'bij9',rtti:"T1",ld:"context",type:"mc",q:"Waarom kun je zuiveringszout (NaHCO₃) gebruiken bij gemorst zuur én bij gemorste base?",opts:["HCO₃⁻ kan als base en als zuur reageren.", "Na⁺ neemt alles op.", "Het lost niet op.", "Het is een sterk zuur en een sterke base."],a:0,uitleg:"Bij zuur zie je belletjes CO₂."},
 {id:'bij10',rtti:"T2",ld:"context",type:"mc",q:"Aminozuren in een eiwit kunnen H⁺ opnemen en afstaan. Waarvoor is dat in je bloed nuttig?",opts:["Eiwitten helpen de pH van het bloed gelijk te houden.", "Eiwitten maken het bloed rood.", "Eiwitten maken het bloed zuur.", "Eiwitten geven je spieren energie."],a:0,uitleg:"Eiwitten, zoals hemoglobine, werken daardoor mee als buffer."},
 {id:'bij11',rtti:"I",ld:"zuurbase",type:"mc",q:"Je verdunt een oplossing van NaHCO₃ van 0,10 naar 0,05 mol/L. De pH blijft bijna 8,3. Hoe kan dat?",opts:["In pH ≈ ½(pKz₁ + pKz₂) komt de concentratie niet voor.", "HCO₃⁻ reageert niet met water.", "Kz en Kb worden allebei twee keer zo klein.", "Bij verdunnen verandert de pH van een oplossing nooit."],a:0,uitleg:"HCO₃⁻ werkt tegelijk als zuur en als base. Verdunnen verandert beide kanten even veel. Pas bij een sterk verdunde oplossing telt water mee."},
 {id:'bij12',rtti:"I",ld:"zuurbase",type:"mc",q:"Een oplossing van een amfolyt HZ⁻ heeft pH 7,0. Wat weet je dan over pKz₁ en pKz₂?",opts:["Samen zijn ze ongeveer 14.", "Ze zijn allebei 7.", "Ze zijn even groot.", "Samen zijn ze ongeveer 7."],a:0,uitleg:"½(pKz₁ + pKz₂) = 7,0, dus pKz₁ + pKz₂ = 14. Ze hoeven zelf niet 7 te zijn: 6,0 en 8,0 kan ook."},
 {id:'bij13',rtti:"I",ld:"diagram",type:"mc",q:"Bij fosforzuur zijn de pKz-waarden 2,16, 7,21 en 12,32. Bij citroenzuur zijn ze 3,13, 4,76 en 6,40. In welk diagram wordt een tussenvorm bijna 100%?",opts:["bij fosforzuur, want daar liggen de pKz-waarden ver uit elkaar", "bij citroenzuur, want daar liggen de pKz-waarden dicht bij elkaar", "bij allebei, want elke amfolyt wordt ergens 100%", "bij geen van beide, want er is altijd evenveel van elke vorm"],a:0,uitleg:"Liggen de pKz-waarden dicht bij elkaar, dan is er steeds ook al veel van de volgende vorm. Bij citroenzuur komen er dus altijd meer vormen tegelijk voor."},
 {id:'bij14',rtti:"I",ld:"context",type:"open",q:"Een leerling wil gemorst zoutzuur opruimen en strooit er veel te veel NaHCO₃ op. Leg uit waarom dat minder gevaarlijk is dan te veel natronloog gebruiken.",model:"De pH van een NaHCO₃-oplossing is ongeveer 8,3, hoeveel je er ook van gebruikt. Te veel natronloog maakt de vloeistof juist sterk basisch.",punten:[["De oplossing met te veel NaHCO₃ wordt maar zwak basisch (pH ongeveer 8,3).", 1], ["Met te veel natronloog wordt de pH heel hoog en dus bijtend.", 1]],p:2,uitleg:"De pH van een amfolyt hangt bijna niet af van de hoeveelheid."},
 {id:'bij15',rtti:"I",ld:"context",type:"mc",q:"Iemand ademt snel en blaast veel CO₂ uit. In bloed geldt H₂CO₃ + H₂O ⇌ HCO₃⁻ + H₃O⁺. Wat gebeurt er met de verhouding [HCO₃⁻]/[H₂CO₃] en met de pH?",opts:["De verhouding stijgt en de pH stijgt.", "De verhouding stijgt en de pH daalt.", "De verhouding daalt en de pH stijgt.", "De verhouding daalt en de pH daalt."],a:0,uitleg:"Er verdwijnt CO₂, dus [H₂CO₃] daalt. De verhouding wordt groter en pH = pKz + log([HCO₃⁻]/[H₂CO₃]) stijgt."}
 ]
});
})();
