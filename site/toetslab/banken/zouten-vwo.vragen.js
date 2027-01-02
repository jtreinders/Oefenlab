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
 id:'zouten-vwo', soorten:true, vak:'scheikunde', titel:'Zouten (havo/vwo)', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Hydraten en kristalwater, concentraties van ionen, oplossingen maken en neerslagreacties.',
 leerdoelen:[
  {id:'hydraat',t:'Je kunt de naam, formule en oplosvergelijking van een hydraat geven.',lab:L},
  {id:'kristal',t:'Je kunt rekenen aan kristalwater en aan de molaire massa van een hydraat.',lab:L},
  {id:'conc',t:'Je kunt de concentratie van ionen in een zoutoplossing berekenen.',lab:L},
  {id:'neerslag',t:'Je kunt rekenen aan een neerslagreactie met een beperkend ion (vwo).',lab:L},
 ],
 vragen:[
 {id:'zv01',rtti:'T1',ld:'hydraat',type:'mc',q:'Wat is de formule van magnesiumsulfaat-7-water?',opts:['MgSO₄·7H₂O','Mg(SO₄)₇','MgSO₄','Mg₇SO₄·H₂O'],a:0,uitleg:'Mg²⁺ en SO₄²⁻ in de verhouding 1 : 1, met zeven watermoleculen.'},
 {id:'zv02',rtti:'R',ld:'hydraat',type:'mc',q:'Wat betekent de punt in CuSO₄·5H₂O?',opts:['Er zitten vijf watermoleculen per formule-eenheid in het kristal','Het zout is opgelost in water','Er zijn vijf koperionen','Het is een vermenigvuldiging'],a:0,uitleg:'Het water zit vast in het ionrooster: kristalwater.'},
 {id:'zv03',rtti:'T1',ld:'hydraat',type:'mc',q:'Welke oplosvergelijking is juist?',opts:['CaCl₂·6H₂O(s) → Ca²⁺(aq) + 2 Cl⁻(aq) + 6 H₂O(l)','CaCl₂·6H₂O(s) → Ca²⁺(aq) + 2 Cl⁻(aq)','CaCl₂·6H₂O(s) → Ca²⁺(aq) + Cl₂⁻(aq) + 6 H₂O(l)','CaCl₂·6H₂O(s) → CaCl₂(aq) + 6 H₂O(l)'],a:0,uitleg:'Het kristalwater komt vrij als water.'},
 {id:'zv04',rtti:'R',ld:'kristal',type:'getal',q:'Bereken de molaire massa van CuSO₄·5H₂O in g/mol (twee decimalen). M(CuSO₄) = 159,61 g/mol en M(H₂O) = 18,02 g/mol.',a:249.71,tol:0.05,ftag:'water',uitleg:'159,61 + 5 × 18,02 = 249,71 g/mol.'},
 {id:'zv05',rtti:'T2',ld:'kristal',type:'getal',q:'2,497 g blauw kopersulfaat wordt verhit. Er blijft 1,596 g watervrij CuSO₄ (159,61 g/mol) over. Bereken x in CuSO₄·xH₂O.',a:5,tol:0,uitleg:'Water: 0,901 g = 50,0 mmol. CuSO₄: 1,596 g = 10,0 mmol. 50 / 10 = 5.'},
 {id:'zv06',rtti:'T1',ld:'kristal',type:'getal',q:'Hoeveel gram CuSO₄·5H₂O (249,71 g/mol) heb je nodig voor 250,0 mL 0,100 M kopersulfaatoplossing (twee decimalen)?',a:6.24,tol:0.01,ftag:'water',uitleg:'0,250 L × 0,100 M = 0,0250 mol × 249,71 = 6,24 g.'},
 {id:'zv07',rtti:'R',ld:'conc',type:'getal',q:'Je lost 0,100 mol CaCl₂ op tot 1,00 L. Wat is [Cl⁻] in mol/L (drie decimalen)?',a:0.2,tol:0.001,ftag:'index',uitleg:'Elke CaCl₂ geeft twee Cl⁻: 2 × 0,100 = 0,200 M.'},
 {id:'zv08',rtti:'T2',ld:'conc',type:'getal',q:'5,85 g NaCl (58,44 g/mol) wordt opgelost tot 250,0 mL. Wat is [Na⁺] in mol/L (drie decimalen)?',a:0.4,tol:0.002,uitleg:'5,85 / 58,44 = 0,100 mol; / 0,2500 L = 0,400 M.'},
 {id:'zv09',rtti:'T2',ld:'conc',type:'getal',q:'Een oplossing van aluminiumsulfaat, Al₂(SO₄)₃, heeft [Al₂(SO₄)₃] = 0,050 M. Wat is [SO₄²⁻] in mol/L (drie decimalen)?',a:0.15,tol:0.001,ftag:'index',uitleg:'Per formule-eenheid drie sulfaationen: 3 × 0,050 = 0,150 M.'},
 {id:'zv10',rtti:'T1',ld:'neerslag',type:'getal',q:'25,0 mL 0,100 M zilvernitraat wordt gemengd met 40,0 mL 0,100 M natriumchloride. Hoeveel mmol AgCl slaat er neer (twee decimalen)?',a:2.5,tol:0.01,uitleg:'2,50 mmol Ag⁺ en 4,00 mmol Cl⁻ (1 : 1): Ag⁺ is beperkend, 2,50 mmol AgCl.'},
 {id:'zv11',rtti:'T2',ld:'neerslag',type:'getal',q:'25,0 mL 0,100 M zilvernitraat wordt gemengd met 40,0 mL 0,100 M natriumchloride. Er slaat 2,50 mmol AgCl neer. Wat is [Cl⁻] na het mengen in mol/L (vier decimalen)?',a:0.0231,tol:0.0002,uitleg:'4,00 − 2,50 = 1,50 mmol in 65,0 mL = 0,0231 M.'},
 {id:'zv12',rtti:'T2',ld:'neerslag',type:'mc',q:'Je wilt alle sulfaationen uit een oplossing verwijderen met bariumchloride-oplossing. Hoe zorg je dat dat lukt?',opts:['Voeg bariumionen in overmaat toe','Voeg precies zoveel bariumionen toe als er sulfaat is, zonder te meten','Voeg natriumchloride toe','Verwarm de oplossing'],a:0,uitleg:'Met Ba²⁺ in overmaat is sulfaat het beperkende ion: alles slaat neer als BaSO₄.'},
 {id:'bij1',rtti:"T1",ld:"hydraat",type:"mc",q:"Je verwarmt blauw CuSO₄·5H₂O. Welke vergelijking hoort hierbij?",opts:["CuSO₄·5H₂O(s) → CuSO₄(s) + 5 H₂O(g)", "CuSO₄·5H₂O(s) → Cu(s) + SO₄(g) + 5 H₂O(l)", "CuSO₄(s) + 5 H₂O(l) → CuSO₄·5H₂O(s)", "CuSO₄·5H₂O(s) → Cu²⁺(aq) + SO₄²⁻(aq)"],a:0,uitleg:"Het kristalwater ontsnapt als waterdamp. Het watervrije zout is wit."},
 {id:'bij2',rtti:"T2",ld:"hydraat",type:"mc",q:"Je lost Na₂CO₃·10H₂O op in water. Wat staat er na de pijl?",opts:["2 Na⁺(aq) + CO₃²⁻(aq) + 10 H₂O(l)", "2 Na⁺(aq) + CO₃²⁻(aq)", "Na₂CO₃(aq) + 10 H₂O(l)", "Na₂CO₃·10H₂O(aq)"],a:0,uitleg:"Het kristalwater komt los en wordt gewoon water."},
 {id:'bij3',rtti:"T1",ld:"kristal",type:"getal",q:"Hoeveel mol water komt er vrij als je 0,20 mol MgSO₄·7H₂O volledig verhit?",a:1.4,tol:0.014,eenheid:"mol",fouten:[[0.2, "Per mol zout zijn er 7 mol water."]],uitleg:"0,20 × 7 = 1,4 mol."},
 {id:'bij4',rtti:"T2",ld:"kristal",type:"getal",q:"Van BaCl₂·xH₂O is 0,0100 mol verhit. De massa daalde 0,360 g. M(H₂O) = 18,02 g/mol. Bereken x.",a:1.99778,tol:0.05,eenheid:"",uitleg:"0,360 / 18,02 = 0,0200 mol water. 0,0200 / 0,0100 = 2,0. Dus x = 2."},
 {id:'bij5',rtti:"T1",ld:"conc",type:"getal",q:"Je lost 0,030 mol Na₂SO₄ op tot 200 mL. Wat is [Na⁺] in mol/L?",a:0.3,tol:0.003,eenheid:"mol/L",fouten:[[0.15, "Per Na₂SO₄ komen er 2 Na⁺-ionen vrij."]],uitleg:"[Na₂SO₄] = 0,030 / 0,200 = 0,15 M. [Na⁺] = 2 × 0,15 = 0,30 mol/L."},
 {id:'bij6',rtti:"T2",ld:"conc",type:"getal",q:"Je mengt 100 mL 0,20 M NaCl met 100 mL 0,10 M CaCl₂. Bereken [Cl⁻] in mol/L.",a:0.2,tol:0.002,eenheid:"mol/L",fouten:[[0.15, "Uit CaCl₂ komen 2 Cl⁻-ionen."], [0.4, "Deel door het totale volume: 200 mL."]],uitleg:"0,020 mol uit NaCl en 2 × 0,010 = 0,020 mol uit CaCl₂. Samen 0,040 mol in 0,200 L: 0,20 mol/L."},
 {id:'bij7',rtti:"T1",ld:"neerslag",type:"mc",q:"Je mengt oplossingen met 3,0 mmol Ba²⁺ en 2,0 mmol SO₄²⁻. Wat is juist?",opts:["Er ontstaat 2,0 mmol BaSO₄ en er blijft 1,0 mmol Ba²⁺ over.", "Er ontstaat 3,0 mmol BaSO₄.", "Er ontstaat 5,0 mmol BaSO₄.", "Er ontstaat 2,0 mmol BaSO₄ en er blijft 1,0 mmol SO₄²⁻ over."],a:0,uitleg:"De ionen reageren 1 : 1. Sulfaat is beperkend."},
 {id:'bij8',rtti:"T2",ld:"neerslag",type:"getal",q:"Een oplossing met 1,20 mmol Pb²⁺ krijgt een overmaat I⁻. Er slaat PbI₂ neer (461,0 g/mol). Hoeveel mg neerslag ontstaat?",a:553.2,tol:5.532,eenheid:"mg",fouten:[[1106, "Er ontstaat 1 PbI₂ per Pb²⁺."]],uitleg:"1,20 mmol × 461,0 mg/mmol = 553 mg."},
 {id:'bij9',rtti:"I",ld:"kristal",type:"mc",q:"Je bepaalt x in CuSO₄·xH₂O door het zout te verhitten. Je vindt 4,6 in plaats van 5. Wat is de waarschijnlijkste oorzaak?",opts:["Het zout is niet lang genoeg verhit.", "Het zout is te lang verhit, zodat er ook SO₃ ontsnapte.", "Er is een beetje watervrij zout uit het kroesje gespat.", "Het kroesje was vooraf niet leeg gewogen."],a:0,uitleg:"Er is te weinig massa verdwenen, dus er zat nog water in. Als er ook ander materiaal verdwijnt, vind je juist een te grote waarde voor x."},
 {id:'bij10',rtti:"I",ld:"conc",type:"mc",q:"Een leerling maakt een oplossing van 0,100 M met CuSO₄·5H₂O, maar rekent met de molaire massa van CuSO₄ zonder water. Wat gaat er mis?",opts:["De concentratie wordt te laag, want er zit te weinig koperzout in.", "De concentratie wordt te hoog, want er komt water bij.", "De concentratie klopt toch, want het water lost op.", "De concentratie wordt te hoog, want de molaire massa is te klein."],a:0,uitleg:"Met de kleinere molaire massa weeg je te weinig gram af. Een deel daarvan is ook nog water."},
 {id:'bij11',rtti:"I",ld:"hydraat",type:"mc",q:"In een doos met een nieuwe camera zit een zakje watervrij calciumchloride. Waarvoor dient dat?",opts:["Het neemt waterdamp op en bindt die als kristalwater.", "Het geeft langzaam kristalwater af aan de lucht.", "Het smelt als het te warm wordt in de doos.", "Het reageert met zuurstof uit de lucht."],a:0,uitleg:"Een watervrij zout kan water in zijn rooster opnemen. Zo blijft de lucht in de doos droog."},
 {id:'bij12',rtti:"I",ld:"neerslag",type:"mc",q:"Je druppelt 0,10 M BaCl₂ bij een oplossing met sulfaationen en zet de massa neerslag uit tegen het volume. De grafiek stijgt en wordt bij 20 mL vlak. Je herhaalt de proef met 0,20 M BaCl₂. Wat verandert er?",opts:["De grafiek wordt al bij 10 mL vlak, op dezelfde hoogte.", "De grafiek wordt bij 20 mL vlak, op de dubbele hoogte.", "De grafiek wordt al bij 10 mL vlak, op de halve hoogte.", "De grafiek wordt bij 40 mL vlak, op dezelfde hoogte."],a:0,uitleg:"De hoeveelheid sulfaat bepaalt hoeveel BaSO₄ er hoogstens ontstaat. Je hebt evenveel mmol Ba²⁺ nodig, en dat zit nu in de helft van het volume."},
 {id:'bij13',rtti:"I",ld:"conc",type:"mc",q:"Een oplossing van 0,10 M CaCl₂ geleidt de stroom beter dan een oplossing van 0,10 M NaCl. Wat is de beste verklaring?",opts:["Er zijn meer ionen per liter, en Ca²⁺ heeft een grotere lading.", "Er zijn meer moleculen per liter, en die bewegen sneller.", "CaCl₂ is een metaal en NaCl is een zout.", "Van NaCl blijft een deel als vaste stof over."],a:0,uitleg:"Per formule-eenheid CaCl₂ komen er drie ionen vrij, bij NaCl twee. Ionen zorgen voor het transport van lading."}
 ]
});
})();
