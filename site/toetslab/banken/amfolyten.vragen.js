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
 id:'amfolyten', vak:'scheikunde', titel:'Amfolyten', jaren:[6], niveaus:['havo'], niveauNamen:{'havo':'vwo'},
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
 {id:'af03',rtti:'T1',ld:'herken',type:'koppel',q:'Wat ontstaat er? Koppel de reactie aan het product.',paren:[['HCO₃⁻ staat een H⁺ af','CO₃²⁻'],['HCO₃⁻ neemt een H⁺ op','H₂CO₃ (CO₂ + H₂O)'],['H₂PO₄⁻ staat een H⁺ af','HPO₄²⁻'],['H₂PO₄⁻ neemt een H⁺ op','H₃PO₄']],p:2,uitleg:'Afstaan: één H minder en één minlading meer. Opnemen: andersom.'},

 /* ---------- reacties ---------- */
 {id:'af04',rtti:'T1',ld:'reacties',type:'mc',q:'Welke vergelijking beschrijft HCO₃⁻ als zuur in water?',opts:['HCO₃⁻ + H₂O ⇄ CO₃²⁻ + H₃O⁺','HCO₃⁻ + H₂O ⇄ H₂CO₃ + OH⁻','HCO₃⁻ + H₃O⁺ ⇄ H₂CO₃ + H₂O','HCO₃⁻ ⇄ CO₂ + OH⁻'],a:0,ftag:{1:'stap'},uitleg:'Als zuur geeft HCO₃⁻ een H⁺ aan water. Er ontstaan CO₃²⁻ en H₃O⁺.'},
 {id:'af05',rtti:'T1',ld:'reacties',type:'mc',q:'Welke vergelijking beschrijft H₂PO₄⁻ als base in water?',opts:['H₂PO₄⁻ + H₂O ⇄ H₃PO₄ + OH⁻','H₂PO₄⁻ + H₂O ⇄ HPO₄²⁻ + H₃O⁺','H₂PO₄⁻ + OH⁻ ⇄ HPO₄²⁻ + H₂O','H₂PO₄⁻ ⇄ PO₄³⁻ + 2 H⁺'],a:0,ftag:{1:'stap'},uitleg:'Als base neemt H₂PO₄⁻ een H⁺ van water op. Er ontstaan H₃PO₄ en OH⁻.'},
 {id:'af06',rtti:'T2',ld:'reacties',type:'mc',q:'Je voegt zoutzuur toe aan een oplossing van natriumwaterstofcarbonaat. Er ontstaan gasbelletjes. Welke reactie treedt op?',opts:['HCO₃⁻ + H₃O⁺ → CO₂ + 2 H₂O','HCO₃⁻ + Cl⁻ → HCl + CO₃²⁻','HCO₃⁻ + H₂O → CO₃²⁻ + H₃O⁺','Na⁺ + Cl⁻ → NaCl'],a:0,uitleg:'HCO₃⁻ reageert als base met het sterke zuur. Het gevormde H₂CO₃ valt uiteen in CO₂ en water.'},

 /* ---------- zuur of base ---------- */
 {id:'af07',rtti:'T1',ld:'zuurbase',type:'getal',q:'Bereken Kb van H₂PO₄⁻ met Kb = Kw/Kz₁. Kw = 1,0 × 10⁻¹⁴ en pKz₁ = 2,16. Geef het getal vóór × 10⁻¹².',a:1.45,tol:.06,eenheid:'× 10⁻¹²',ftag:'stap',uitleg:'Kz₁ = 10^−2,16 = 6,9 × 10⁻³. Kb = 1,0 × 10⁻¹⁴ / 6,9 × 10⁻³ = 1,45 × 10⁻¹². In twee significante cijfers: 1,4 × 10⁻¹².'},
 {id:'af08',rtti:'T2',ld:'zuurbase',type:'mc',q:'Voor H₂PO₄⁻ is Kz = 6,2 × 10⁻⁸ en Kb = 1,4 × 10⁻¹². Is een oplossing van NaH₂PO₄ zuur of basisch?',opts:['zuur, want Kz is groter dan Kb','basisch, want Kb is groter dan Kz','neutraal, want het is een amfolyt','dat kun je niet zeggen zonder de concentratie'],a:0,ftag:{1:'stap'},uitleg:'De grootste constante wint. Kz is veel groter, dus de zuurwerking overheerst: de oplossing is zuur.'},
 {id:'af09',rtti:'I',ld:'zuurbase',type:'mc',q:'Voor HCO₃⁻ is pKz = 10,33 en de pKz van H₂CO₃ is 6,35. Is een oplossing van natriumwaterstofcarbonaat zuur of basisch?',opts:['basisch: Kb = Kw/10^−6,35 ≈ 2,2 × 10⁻⁸ is groter dan Kz ≈ 4,7 × 10⁻¹¹','zuur: HCO₃⁻ heeft een H⁺ om af te staan','neutraal: zuur- en basewerking heffen elkaar op','zuur: pKz 6,35 is kleiner dan 7'],a:0,ftag:{1:'stap',3:'stap'},uitleg:'Bereken Kz en Kb van HCO₃⁻ zelf en vergelijk ze. De basewerking wint, dus een natronoplossing is licht basisch.'},

 /* ---------- verdelingsdiagram ---------- */
 {id:'af10',rtti:'R',ld:'diagram',type:'mc',q:'In een fosfaatoplossing is de pH 7,21 (= pKz₂). Wat geldt dan?',opts:['[H₂PO₄⁻] = [HPO₄²⁻]','[H₃PO₄] = [H₂PO₄⁻]','Er is alleen HPO₄²⁻.','Er is alleen PO₄³⁻.'],a:0,ftag:{1:'diagram'},uitleg:'Bij pH = pKz is [H₃O⁺] = Kz. Dan zijn het zuur en de base van die stap even groot.'},
 {id:'af11',rtti:'T1',ld:'diagram',type:'mc',q:'Welk fosfaatdeeltje overheerst bij pH 4,7?',opts:['H₂PO₄⁻','H₃PO₄','HPO₄²⁻','PO₄³⁻'],a:0,ftag:'diagram',uitleg:'pH 4,7 ligt tussen pKz₁ = 2,16 en pKz₂ = 7,21. Daar overheerst H₂PO₄⁻.'},
 {id:'af12',rtti:'T2',ld:'diagram',type:'getal',q:'Een fosfaatoplossing heeft pH 8,21. Bereken de verhouding [HPO₄²⁻]/[H₂PO₄⁻]. pKz₂ = 7,21.',a:10,eenheid:'',fouten:[[0.1,'Je zette de verhouding andersom. Boven de pKz is er meer base.']],ftag:'diagram',uitleg:'[HPO₄²⁻]/[H₂PO₄⁻] = Kz₂/[H₃O⁺] = 10^(8,21 − 7,21) = 10.'},
 {id:'af13',rtti:'T1',ld:'diagram',type:'mc',q:'Welk deeltje van het koolzuursysteem overheerst bij pH 12?',opts:['CO₃²⁻','HCO₃⁻','H₂CO₃','CO₂'],a:0,ftag:{1:'diagram'},uitleg:'pH 12 ligt boven pKz₂ = 10,33. Daar overheerst de base CO₃²⁻.'},

 /* ---------- rekenen ---------- */
 {id:'af14',rtti:'T1',ld:'reken',type:'getal',q:'Benader de pH van een oplossing van NaH₂PO₄ met pH ≈ ½(pKz₁ + pKz₂). pKz₁ = 2,16 en pKz₂ = 7,21. Geef twee decimalen.',a:4.685,tol:0.006,eenheid:'',fouten:[[9.37,'Je vergat te delen door 2.']],uitleg:'½ × (2,16 + 7,21) = 4,685, afgerond 4,68 of 4,69.'},
 {id:'af15',rtti:'T1',ld:'reken',type:'getal',q:'Benader de pH van een oplossing van NaHCO₃. De pKz-waarden van het koolzuursysteem zijn 6,35 en 10,33. Geef twee decimalen.',a:8.34,tol:0.006,eenheid:'',uitleg:'½ × (6,35 + 10,33) = 8,34. De oplossing is licht basisch.'},
 {id:'af16',rtti:'T2',ld:'reken',type:'getal',q:'Een oplossing van het koolzuursysteem heeft pH 6,50. Bereken [HCO₃⁻]/[H₂CO₃] in twee decimalen. pKz = 6,35.',a:1.41,tol:0.01,eenheid:'',fouten:[[0.71,'Je zette de verhouding andersom.']],ftag:'diagram',uitleg:'[HCO₃⁻]/[H₂CO₃] = 10^(6,50 − 6,35) = 1,41.'},
 {id:'af17',rtti:'R',ld:'reken',type:'getal',q:'Een amfolytoplossing heeft pH 4,69. Bereken [H₃O⁺]. Geef het getal vóór × 10⁻⁵ mol L⁻¹.',a:2.04,eenheid:'× 10⁻⁵ mol L⁻¹',uitleg:'[H₃O⁺] = 10^−4,69 = 2,04 × 10⁻⁵ mol L⁻¹.'},

 /* ---------- context ---------- */
 {id:'af18',rtti:'T1',ld:'context',type:'mc',q:'Bakpoeder bevat natriumwaterstofcarbonaat en een zuur. Waarom rijst het deeg?',opts:['HCO₃⁻ reageert als base met het zuur. Er ontstaat CO₂-gas.','HCO₃⁻ reageert als zuur met water. Er ontstaat waterstofgas.','Het zuur verdampt in de oven.','Het natrium reageert met water.'],a:0,uitleg:'HCO₃⁻ + H₃O⁺ → CO₂ + 2 H₂O. De CO₂-belletjes laten het deeg rijzen.'},
 {id:'af19',rtti:'T2',ld:'context',type:'mc',q:'Bloed heeft pH 7,4. Welk deeltje van het koolzuursysteem (pKz 6,35) overheerst in bloed?',opts:['HCO₃⁻','H₂CO₃','CO₃²⁻','ze zijn even groot'],a:0,ftag:{1:'diagram',3:'diagram'},uitleg:'pH 7,4 ligt boven 6,35 en ver onder 10,33. Daar overheerst HCO₃⁻, ongeveer 11 keer zoveel als H₂CO₃.'},
 {id:'af20',rtti:'I',ld:'context',type:'open',q:'Een maagzuurremmer bevat natriumwaterstofcarbonaat. Geef de reactievergelijking met maagzuur en leg uit welke rol HCO₃⁻ hier speelt.',model:'HCO₃⁻ + H₃O⁺ → CO₂ + 2 H₂O. HCO₃⁻ is een amfolyt, maar reageert hier als base: het neemt een H⁺ op van het zuur.',punten:[['Juiste reactievergelijking.',1],['HCO₃⁻ reageert als base (neemt H⁺ op).',1]],p:2,uitleg:'Met een sterk zuur reageert een amfolyt als base.'},
 ]
});
})();
