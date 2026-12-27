/* Vragenbank: Zouten havo/vwo (scheikunde, bovenbouw)
   Eigen vragen bij Zouten havo/vwo: hydraten, kristalwater, ionconcentraties,
   oplossingen maken en rekenen aan neerslagreacties.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/zouten/vwo.html','Oefen dit bij Zouten (havo/vwo)'];

TOETSLAB.add({
 foutsoorten:{
  water:{t:'Je vergeet het kristalwater',tip:'Tel bij een hydraat x × 18,02 g/mol bij de molaire massa op.'},
  index:{t:'Je vergeet de index van het ion',tip:'Per formule-eenheid CaCl₂ ontstaan twee Cl⁻-ionen.'},
 },
 id:'zouten-vwo', vak:'scheikunde', titel:'Zouten (havo/vwo)', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Hydraten en kristalwater, concentraties van ionen, oplossingen maken en neerslagreacties.',
 leerdoelen:[
  {id:'hydraat',t:'Je kunt de naam, formule en oplosvergelijking van een hydraat geven.',lab:L},
  {id:'kristal',t:'Je kunt rekenen aan kristalwater en aan de molaire massa van een hydraat.',lab:L},
  {id:'conc',t:'Je kunt de concentratie van ionen in een zoutoplossing berekenen.',lab:L},
  {id:'neerslag',t:'Je kunt rekenen aan een neerslagreactie met een beperkend ion (vwo).',lab:L},
 ],
 vragen:[
 {id:'zv01',rtti:'R',ld:'hydraat',type:'mc',q:'Wat is de formule van magnesiumsulfaat-7-water?',opts:['MgSO₄·7H₂O','Mg(SO₄)₇','MgSO₄','Mg₇SO₄·H₂O'],a:0,uitleg:'Mg²⁺ en SO₄²⁻ in de verhouding 1 : 1, met zeven watermoleculen.'},
 {id:'zv02',rtti:'R',ld:'hydraat',type:'mc',q:'Wat betekent de punt in CuSO₄·5H₂O?',opts:['Er zitten vijf watermoleculen per formule-eenheid in het kristal','Het zout is opgelost in water','Er zijn vijf koperionen','Het is een vermenigvuldiging'],a:0,uitleg:'Het water zit vast in het ionrooster: kristalwater.'},
 {id:'zv03',rtti:'T1',ld:'hydraat',type:'mc',q:'Welke oplosvergelijking is juist?',opts:['CaCl₂·6H₂O(s) → Ca²⁺(aq) + 2 Cl⁻(aq) + 6 H₂O(l)','CaCl₂·6H₂O(s) → Ca²⁺(aq) + 2 Cl⁻(aq)','CaCl₂·6H₂O(s) → Ca²⁺(aq) + Cl₂⁻(aq) + 6 H₂O(l)','CaCl₂·6H₂O(s) → CaCl₂(aq) + 6 H₂O(l)'],a:0,uitleg:'Het kristalwater komt vrij als water.'},
 {id:'zv04',rtti:'T1',ld:'kristal',type:'getal',q:'Bereken de molaire massa van CuSO₄·5H₂O in g/mol (twee decimalen). M(CuSO₄) = 159,61 g/mol en M(H₂O) = 18,02 g/mol.',a:249.71,tol:0.05,ftag:'water',uitleg:'159,61 + 5 × 18,02 = 249,71 g/mol.'},
 {id:'zv05',rtti:'T2',ld:'kristal',type:'getal',q:'2,497 g blauw kopersulfaat wordt verhit. Er blijft 1,596 g watervrij CuSO₄ (159,61 g/mol) over. Bereken x in CuSO₄·xH₂O.',a:5,tol:0,uitleg:'Water: 0,901 g = 50,0 mmol. CuSO₄: 1,596 g = 10,0 mmol. 50 / 10 = 5.'},
 {id:'zv06',rtti:'T1',ld:'kristal',type:'getal',q:'Hoeveel gram CuSO₄·5H₂O (249,71 g/mol) heb je nodig voor 250,0 mL 0,100 M kopersulfaatoplossing (twee decimalen)?',a:6.24,tol:0.01,ftag:'water',uitleg:'0,250 L × 0,100 M = 0,0250 mol × 249,71 = 6,24 g.'},
 {id:'zv07',rtti:'T1',ld:'conc',type:'getal',q:'Je lost 0,100 mol CaCl₂ op tot 1,00 L. Wat is [Cl⁻] in mol/L (drie decimalen)?',a:0.2,tol:0.001,ftag:'index',uitleg:'Elke CaCl₂ geeft twee Cl⁻: 2 × 0,100 = 0,200 M.'},
 {id:'zv08',rtti:'T2',ld:'conc',type:'getal',q:'5,85 g NaCl (58,44 g/mol) wordt opgelost tot 250,0 mL. Wat is [Na⁺] in mol/L (drie decimalen)?',a:0.4,tol:0.002,uitleg:'5,85 / 58,44 = 0,100 mol; / 0,2500 L = 0,400 M.'},
 {id:'zv09',rtti:'T2',ld:'conc',type:'getal',q:'Een oplossing van aluminiumsulfaat, Al₂(SO₄)₃, heeft [Al₂(SO₄)₃] = 0,050 M. Wat is [SO₄²⁻] in mol/L (drie decimalen)?',a:0.15,tol:0.001,ftag:'index',uitleg:'Per formule-eenheid drie sulfaationen: 3 × 0,050 = 0,150 M.'},
 {id:'zv10',rtti:'T1',ld:'neerslag',type:'getal',q:'25,0 mL 0,100 M zilvernitraat wordt gemengd met 40,0 mL 0,100 M natriumchloride. Hoeveel mmol AgCl slaat er neer (twee decimalen)?',a:2.5,tol:0.01,uitleg:'2,50 mmol Ag⁺ en 4,00 mmol Cl⁻ (1 : 1): Ag⁺ is beperkend, 2,50 mmol AgCl.'},
 {id:'zv11',rtti:'T2',ld:'neerslag',type:'getal',q:'25,0 mL 0,100 M zilvernitraat wordt gemengd met 40,0 mL 0,100 M natriumchloride. Er slaat 2,50 mmol AgCl neer. Wat is [Cl⁻] na het mengen in mol/L (vier decimalen)?',a:0.0231,tol:0.0002,uitleg:'4,00 − 2,50 = 1,50 mmol in 65,0 mL = 0,0231 M.'},
 {id:'zv12',rtti:'I',ld:'neerslag',type:'mc',q:'Je wilt alle sulfaationen uit een oplossing verwijderen met bariumchloride-oplossing. Hoe zorg je dat dat lukt?',opts:['Voeg bariumionen in overmaat toe','Voeg precies zoveel bariumionen toe als er sulfaat is, zonder te meten','Voeg natriumchloride toe','Verwarm de oplossing'],a:0,uitleg:'Met Ba²⁺ in overmaat is sulfaat het beperkende ion: alles slaat neer als BaSO₄.'},
 ]
});
})();
