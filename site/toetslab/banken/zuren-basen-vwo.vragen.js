/* Vragenbank: Zuren en basen (scheikunde, havo/vwo bovenbouw)
   Eigen vragen bij het lab Zuren en basen (havo/vwo): Brønsted, pH en pOH, sterk en zwak, zouten,
   zuur-basereacties met de tabel, rekenen aan aflopende reacties en de pH van zwakke zuren en basen.
   Velden: zie banken/LEESMIJ.txt. Kz-waarden zoals in de tabel van het lab. Geen tekst uit een methode. */
(function(){
const L=['../scheikunde/zuren-basen/vwo.html','Oefen dit bij Zuren en basen (havo/vwo)'];

TOETSLAB.add({
 foutsoorten:{
  minteken:{t:'Je vergeet het minteken bij de logaritme',tip:'pH = −log[H₃O⁺] en [H₃O⁺] = 10⁻ᵖᴴ.'},
  pohph:{t:'Je verwisselt pH en pOH',tip:'Uit [OH⁻] volgt eerst de pOH. Dan pH = 14,00 − pOH.'},
  sterkzwak:{t:'Je rekent met een zwak zuur alsof het sterk is (of andersom)',tip:'Een zwak zuur reageert maar voor een klein deel: gebruik Kz.'},
  decimalen:{t:'Je rondt de pH op het verkeerde aantal decimalen af',tip:'Aantal decimalen van de pH = aantal significante cijfers van [H₃O⁺].'},
  overmaat:{t:'Je vergeet welk ion overblijft of het totale volume',tip:'Reken in mol, trek af, en deel de rest door het totale volume.'},
 },
 id:'zuren-basen-vwo', soorten:true, vak:'scheikunde', titel:'Zuren en basen (havo/vwo)', jaren:[4,5], niveaus:['havo'], niveauNamen:{'havo':'havo/vwo'},
 omschrijving:'Zuren en basen volgens Brønsted: pH en pOH, sterk en zwak, Kz en Kb, zouten, zuur-basereacties en rekenen aan oplossingen.',
 leerdoelen:[
  {id:'bronsted',t:'Je kunt uitleggen wat een zuur, een base en een amfolyt is, en zuur-basekoppels herkennen.',lab:L},
  {id:'ph',t:'Je kunt rekenen met pH, pOH, [H₃O⁺], [OH⁻] en Kw, en goed afronden.',lab:L},
  {id:'sterkzwak',t:'Je kunt sterke en zwakke zuren en basen onderscheiden en hun oplossing noteren.',lab:L},
  {id:'zouten',t:'Je kunt voorspellen of de oplossing van een zout zuur, neutraal of basisch is.',lab:L},
  {id:'reactie',t:'Je kunt met de zuur-basetabel de vergelijking van een zuur-basereactie opstellen.',lab:L},
  {id:'rekenen',t:'Je kunt rekenen aan aflopende zuur-basereacties en titraties.',lab:L},
  {id:'zwak',t:'Je kunt de pH van een oplossing van een zwak zuur of een zwakke base berekenen.',lab:L},
 ],
 vragen:[
 /* ---------- Brønsted ---------- */
 {id:'zbv01',rtti:'R',ld:'bronsted',type:'mc',q:'Wat is een base volgens Brønsted?',opts:['Een deeltje dat een H⁺-ion kan opnemen','Een deeltje dat een H⁺-ion kan afstaan','Een stof die OH⁻-ionen bevat','Een stof met een pH boven 7'],a:0,uitleg:'Een base is een protonacceptor. NH₃ en CO₃²⁻ zijn basen zonder OH⁻ in de formule.'},
 {id:'zbv02',rtti:'T1',ld:'bronsted',type:'mc',q:'Welk deeltje is een amfolyt?',opts:['HCO₃⁻','CO₃²⁻','NH₄⁺','Cl⁻'],a:0,uitleg:'HCO₃⁻ kan een H⁺ afstaan (wordt CO₃²⁻) en opnemen (wordt CO₂ + H₂O).'},
 {id:'zbv03',rtti:'R',ld:'bronsted',type:'koppel',q:'Koppel elk zuur aan zijn geconjugeerde base.',paren:[['NH₄⁺','NH₃'],['H₂PO₄⁻','HPO₄²⁻'],['H₃O⁺','H₂O'],['H₂O','OH⁻']],uitleg:'Een zuur en zijn geconjugeerde base verschillen precies één H⁺.'},
 {id:'zbv04',rtti:'T2',ld:'bronsted',type:'mc',q:'In de reactie HF + NH₃ ⇄ F⁻ + NH₄⁺: welke deeltjes vormen samen een zuur-basekoppel?',opts:['HF en F⁻','HF en NH₃','F⁻ en NH₄⁺','NH₃ en F⁻'],a:0,uitleg:'HF staat een H⁺ af en wordt F⁻. Het andere koppel is NH₄⁺/NH₃.'},

 /* ---------- pH en pOH ---------- */
 {id:'zbv05',rtti:'R',ld:'ph',type:'getal',q:'Bereken de pH van een oplossing met [H₃O⁺] = 3,5·10⁻⁴ mol L⁻¹.',a:3.46,tol:.01,fouten:[[-3.46,'Vergeet het minteken niet.']],ftag:'minteken',uitleg:'pH = −log 3,5·10⁻⁴ = 3,46 (twee significante cijfers, dus twee decimalen).'},
 {id:'zbv06',rtti:'R',ld:'ph',type:'getal',q:'De pH van een oplossing is 2,345. Bereken [H₃O⁺] in mol L⁻¹.',a:.00452,tol:.00002,eenheid:'mol L⁻¹',fouten:[[221,'[H₃O⁺] = 10 tot de macht −pH.']],ftag:'minteken',uitleg:'[H₃O⁺] = 10⁻²·³⁴⁵ = 4,52·10⁻³ mol L⁻¹.'},
 {id:'zbv07',rtti:'T1',ld:'ph',type:'getal',q:'Bereken de pH van een oplossing met [OH⁻] = 2,0·10⁻³ mol L⁻¹ (298 K).',a:11.30,tol:.01,fouten:[[2.70,'Dat is de pOH. pH = 14,00 − pOH.']],ftag:'pohph',uitleg:'pOH = −log 2,0·10⁻³ = 2,70; pH = 14,00 − 2,70 = 11,30.'},
 {id:'zbv08',rtti:'T1',ld:'ph',type:'mc',q:'Een oplossing met pH 3,0 wordt tien keer verdund met water. Wat is de nieuwe pH (sterk zuur)?',opts:['4,0','2,0','3,3','30'],a:0,uitleg:'[H₃O⁺] wordt tien keer zo klein; de pH stijgt met 1.'},
 {id:'zbv09',rtti:'T1',ld:'ph',type:'mc',q:'[H₃O⁺] = 1,25·10⁻⁵ mol L⁻¹. Met hoeveel decimalen schrijf je de pH?',opts:['3','2','5','1'],a:0,ftag:{1:'decimalen',2:'decimalen',3:'decimalen'},uitleg:'Drie significante cijfers in [H₃O⁺] geven drie decimalen: pH = 4,903.'},

 /* ---------- sterk en zwak ---------- */
 {id:'zbv10',rtti:'R',ld:'sterkzwak',type:'mc',q:'Hoe noteer je een oplossing van azijnzuur?',opts:['CH₃COOH(aq)','H₃O⁺(aq) + CH₃COO⁻(aq)','CH₃COO⁻(aq) + H₂O(l)','CH₃COOH(l)'],a:0,ftag:{1:'sterkzwak'},uitleg:'Azijnzuur is een zwak zuur: bijna alle moleculen blijven heel.'},
 {id:'zbv11',rtti:'T1',ld:'sterkzwak',type:'mc',q:'Hoe noteer je salpeterzuur?',opts:['H₃O⁺(aq) + NO₃⁻(aq)','HNO₃(aq)','H⁺(aq) + NO₃⁻(aq) + H₂O(l)','HNO₃(l)'],a:0,ftag:{1:'sterkzwak'},uitleg:'Salpeterzuur is een sterk zuur: het reageert aflopend met water.'},
 {id:'zbv12',rtti:'R',ld:'sterkzwak',type:'mc',q:'Twee oplossingen zijn allebei 0,10 M: zoutzuur en azijnzuur. Welke uitspraak is juist?',opts:['Zoutzuur heeft de laagste pH','Ze hebben dezelfde pH','Azijnzuur heeft de laagste pH','Azijnzuur is basisch'],a:0,ftag:{1:'sterkzwak'},uitleg:'In zoutzuur is [H₃O⁺] = 0,10 M (pH 1,00). In azijnzuur reageert maar een klein deel (pH 2,88).'},
 {id:'zbv13',rtti:'T1',ld:'sterkzwak',type:'koppel',q:'Koppel elke stof aan de juiste beschrijving.',paren:[['HCl','sterk zuur'],['HF','zwak zuur'],['O²⁻','sterke base'],['NH₃','zwakke base']],uitleg:'Sterke zuren staan in de tabel boven H₃O⁺, sterke basen onder OH⁻.'},

 /* ---------- zouten ---------- */
 {id:'zbv14',rtti:'R',ld:'zouten',type:'mc',q:'Is een oplossing van ammoniumchloride, NH₄Cl, zuur, neutraal of basisch?',opts:['zuur','neutraal','basisch'],a:0,uitleg:'NH₄⁺ is een zwak zuur; Cl⁻ reageert niet als base.'},
 {id:'zbv15',rtti:'T1',ld:'zouten',type:'mc',q:'Is een oplossing van natriumethanoaat, CH₃COONa, zuur, neutraal of basisch?',opts:['basisch','neutraal','zuur'],a:0,uitleg:'CH₃COO⁻ is een zwakke base; Na⁺ doet niets.'},
 {id:'zbv16',rtti:'R',ld:'zouten',type:'mc',q:'Waarom is een oplossing van aluminiumchloride zuur?',opts:['Het gehydrateerde Al³⁺-ion staat een H⁺ af','Cl⁻ is een zwak zuur','AlCl₃ bevat H₃O⁺-ionen','Al³⁺ neemt OH⁻ op uit de lucht'],a:0,uitleg:'Al(H₂O)₆³⁺ is een zwak zuur: Al(H₂O)₆³⁺ + H₂O ⇄ AlOH(H₂O)₅²⁺ + H₃O⁺.'},
 {id:'zbv17',rtti:'T1',ld:'zouten',type:'mc',q:'HCO₃⁻ is een amfolyt met Kz = 4,7·10⁻¹¹ en Kb = 2,2·10⁻⁸. Is een oplossing van NaHCO₃ zuur of basisch?',opts:['basisch, want Kb is groter dan Kz','zuur, want het deeltje bevat H','neutraal, want het is een amfolyt','zuur, want Kz is kleiner'],a:0,uitleg:'Vergelijk Kz en Kb: de grootste wint. Kb > Kz, dus basisch.'},

 /* ---------- zuur-basereacties ---------- */
 {id:'zbv18',rtti:'R',ld:'reactie',type:'mc',q:'Je voegt natronloog toe aan een azijnzuuroplossing. Welke vergelijking is juist?',opts:['CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O','H₃O⁺ + OH⁻ → 2 H₂O','CH₃COOH + H₂O → CH₃COO⁻ + H₃O⁺','CH₃COOH + Na⁺ → CH₃COONa + H⁺'],a:0,ftag:{1:'sterkzwak'},uitleg:'Azijnzuur is zwak en staat als molecuul in de oplossing. Het sterkste zuur is CH₃COOH, de sterkste base OH⁻.'},
 {id:'zbv19',rtti:'T1',ld:'reactie',type:'mc',q:'Welke vergelijking hoort bij ammonia + zoutzuur?',opts:['H₃O⁺ + NH₃ → NH₄⁺ + H₂O','HCl + NH₃ → NH₄Cl','H₃O⁺ + OH⁻ → 2 H₂O','NH₃ + H₂O ⇄ NH₄⁺ + OH⁻'],a:0,uitleg:'In zoutzuur zitten H₃O⁺ en Cl⁻. H₃O⁺ is het sterkste zuur, NH₃ de sterkste base. Aflopend, want H₃O⁺ is sterk.'},
 {id:'zbv20',rtti:'R',ld:'reactie',type:'mc',q:'Azijnzuur reageert met ammonia: CH₃COOH + NH₃ ⇄ CH₃COO⁻ + NH₄⁺. Waar ligt het evenwicht? Kz(CH₃COOH) = 1,7·10⁻⁵, Kz(NH₄⁺) = 5,6·10⁻¹⁰.',opts:['rechts','links','precies in het midden','er is geen evenwicht'],a:0,uitleg:'K = 1,7·10⁻⁵ : 5,6·10⁻¹⁰ ≈ 3·10⁴, veel groter dan 1: het evenwicht ligt rechts.'},
 {id:'zbv21',rtti:'T2',ld:'reactie',type:'mc',q:'Je druppelt zoutzuur op vaste soda (Na₂CO₃). Je ziet gasbelletjes. Welke vergelijking geeft de totale reactie bij overmaat zuur?',opts:['CO₃²⁻ + 2 H₃O⁺ → CO₂ + 3 H₂O','CO₃²⁻ + H₃O⁺ → HCO₃⁻ + H₂O','Na₂CO₃ + 2 HCl → 2 NaCl + H₂CO₃','CO₃²⁻ + H₂O ⇄ HCO₃⁻ + OH⁻'],a:0,uitleg:'Eerst ontstaat HCO₃⁻; dat reageert verder met H₃O⁺ tot CO₂ (het gas) en H₂O.'},

 /* ---------- rekenen ---------- */
 {id:'zbv22',rtti:'R',ld:'rekenen',type:'getal',q:'10 mL 0,10 M zoutzuur wordt gemengd met 15 mL 0,10 M natronloog. Bereken de pH van het mengsel (298 K).',a:12.30,tol:.01,fouten:[[1.70,'Dat is de pOH.'],[12.52,'Deel de overgebleven mmol door het totale volume: 25 mL.']],ftag:'overmaat',uitleg:'1,0 mmol H₃O⁺ en 1,5 mmol OH⁻; over 0,5 mmol OH⁻ in 25 mL = 0,020 M. pOH = 1,70, pH = 12,30.'},
 {id:'zbv23',rtti:'T1',ld:'rekenen',type:'getal',q:'25,00 mL azijnzuuroplossing wordt getitreerd met 0,1000 M natronloog. Bij het equivalentiepunt is 18,40 mL toegevoegd. Bereken de molariteit van het azijnzuur.',a:.07360,tol:.00005,eenheid:'mol L⁻¹',fouten:[[.1359,'Je hebt de volumes omgedraaid.']],uitleg:'18,40 × 0,1000 = 1,840 mmol OH⁻ = 1,840 mmol azijnzuur; 1,840 : 25,00 = 0,07360 M.'},
 {id:'zbv24',rtti:'T2',ld:'rekenen',type:'getal',q:'20,00 mL oxaalzuur (H₂C₂O₄) wordt getitreerd met 0,1000 M natronloog. Er is 16,00 mL nodig. Oxaalzuur reageert met 2 OH⁻ per molecuul. Bereken [H₂C₂O₄].',a:.04000,tol:.00005,eenheid:'mol L⁻¹',fouten:[[.08,'Gebruik de molverhouding H₂C₂O₄ : OH⁻ = 1 : 2.']],uitleg:'1,600 mmol OH⁻ → 0,8000 mmol oxaalzuur; 0,8000 : 20,00 = 0,04000 M.'},
 {id:'zbv25',rtti:'R',ld:'rekenen',type:'mc',q:'Wat is het equivalentiepunt bij een titratie?',opts:['Het punt waarop precies alles van de stof heeft gereageerd','Het punt waarop de pH altijd 7 is','Het punt waarop de buret leeg is','Het punt waarop de indicator wordt toegevoegd'],a:0,uitleg:'Bij een zwak zuur met een sterke base ligt de pH op het equivalentiepunt boven 7.'},

 /* ---------- zwak zuur, zwakke base ---------- */
 {id:'zbv26',rtti:'R',ld:'zwak',type:'getal',q:'Bereken de pH van 0,10 M azijnzuur. Kz = 1,7·10⁻⁵.',a:2.88,tol:.01,fouten:[[1.00,'Azijnzuur is zwak: gebruik Kz.'],[5.77,'Vergeet de wortel niet: x = √(Kz × c).']],ftag:'sterkzwak',uitleg:'[H₃O⁺] = √(1,7·10⁻⁵ × 0,10) = 1,3·10⁻³ M; pH = 2,88.'},
 {id:'zbv27',rtti:'R',ld:'zwak',type:'getal',q:'Bereken de pH van 0,10 M ammonia (298 K). Kb(NH₃) = 1,8·10⁻⁵.',a:11.13,tol:.01,fouten:[[2.87,'Dat is de pOH. pH = 14,00 − pOH.'],[13.00,'Ammoniak is een zwakke base: gebruik Kb.']],ftag:'pohph',uitleg:'[OH⁻] = √(1,8·10⁻⁵ × 0,10) = 1,3·10⁻³ M; pOH = 2,87; pH = 11,13.'},
 {id:'zbv28',rtti:'T1',ld:'zwak',type:'getal',q:'Bereken Kb van F⁻ als Kz(HF) = 6,3·10⁻⁴ (298 K).',a:1.6e-11,tol:.1e-11,fouten:[[6.3e-4,'Kz × Kb = Kw; Kb = Kw : Kz.']],uitleg:'Kb = 1,0·10⁻¹⁴ : 6,3·10⁻⁴ = 1,6·10⁻¹¹.'},
 {id:'zbv29',rtti:'I',ld:'zwak',type:'mc',q:'Bij een titratie van een zwak zuur met natronloog meet je op het halve-equivalentiepunt pH = 4,74. Wat is Kz van het zuur?',opts:['1,8·10⁻⁵','4,74','1,8·10⁻¹⁰','5,5·10⁴'],a:0,uitleg:'Op het halve-equivalentiepunt is [HZ] = [Z⁻], dus pH = pKz: Kz = 10⁻⁴·⁷⁴ = 1,8·10⁻⁵.'},
 {id:'bij1',rtti:"T2",ld:"bronsted",type:"mc",q:"Wat is de geconjugeerde base van HSO₄⁻?",opts:["SO₄²⁻", "H₂SO₄", "HSO₃⁻", "OH⁻"],a:0,uitleg:"Een geconjugeerde base heeft één H⁺ minder."},
 {id:'bij2',rtti:"T2",ld:"sterkzwak",type:"getal",q:"In 0,10 M van een zwak zuur HZ is 2,0 % geïoniseerd. Bereken [H₃O⁺] in mol/L.",a:0.002,tol:2e-05,eenheid:"mol/L",fouten:[[0.1, "Dat zou gelden voor een sterk zuur."]],uitleg:"0,10 × 0,020 = 0,0020 mol/L."},
 {id:'bij3',rtti:"T2",ld:"zouten",type:"mc",q:"Welke zoutoplossing heeft een pH van ongeveer 7?",opts:["KNO₃", "Na₂CO₃", "NH₄Cl", "NaF"],a:0,uitleg:"K⁺ en NO₃⁻ reageren niet met water. CO₃²⁻ en F⁻ zijn zwakke basen, NH₄⁺ is een zwak zuur."},
 {id:'bij4',rtti:"T2",ld:"reactie",type:"mc",q:"Je voegt een overmaat zoutzuur toe aan een oplossing van Na₃PO₄. Welk fosfaatdeeltje overheerst aan het eind?",opts:["H₃PO₄", "HPO₄²⁻", "PO₄³⁻", "H₂PO₄⁻"],a:0,uitleg:"Bij een overmaat sterk zuur neemt PO₄³⁻ drie H⁺-ionen op."},
 {id:'bij5',rtti:"T2",ld:"rekenen",type:"getal",q:"Je verdunt 10 mL 0,10 M zoutzuur tot 1,0 L. Bereken de pH.",a:3,tol:0.02,eenheid:"",fouten:[[1, "Dat is de pH vóór het verdunnen."]],uitleg:"[H₃O⁺] = 0,0010 / 1,0 = 1,0·10⁻³ M, dus de pH is 3,00."},
 {id:'bij6',rtti:"T2",ld:"zwak",type:"getal",q:"Een oplossing van 0,20 M van een zwak zuur heeft pH 3,00. Bereken Kz. Geef het getal vóór × 10⁻⁶.",a:5.02513,tol:0.06,eenheid:"× 10⁻⁶",uitleg:"[H₃O⁺] = [Z⁻] = 1,0·10⁻³. Kz = (1,0·10⁻³)² / (0,20 − 0,001) = 5,0·10⁻⁶. Je vult dus 5,0 in."},
 {id:'bij7',rtti:"I",ld:"ph",type:"mc",q:"Je verdunt zoutzuur tot [HCl] = 1,0·10⁻⁸ mol L⁻¹. Een leerling berekent pH = 8,00. Wat is de echte pH (298 K)?",opts:["iets lager dan 7", "precies 8,00", "iets hoger dan 7", "precies 7,00"],a:0,uitleg:"Een zuur kan water nooit basisch maken. Bij zo weinig HCl telt de H₃O⁺ uit het waterevenwicht ook mee. De pH is 6,98."},
 {id:'bij8',rtti:"I",ld:"sterkzwak",type:"mc",q:"Je hebt 10 mL zoutzuur en 10 mL azijnzuuroplossing. Allebei hebben ze pH 3,0. Je neutraliseert ze met natronloog. Waarvoor is de meeste natronloog nodig?",opts:["voor het azijnzuur, want daar zit nog veel HZ dat niet is geïoniseerd", "voor het zoutzuur, want dat is het sterkste zuur", "voor allebei evenveel, want de pH is gelijk", "voor het zoutzuur, want azijnzuur reageert niet met OH⁻"],a:0,uitleg:"De pH zegt alleen hoeveel H₃O⁺ er al is. In het azijnzuur zit veel meer zuur, dat bij toevoegen van OH⁻ ook reageert."},
 {id:'bij9',rtti:"I",ld:"ph",type:"mc",q:"Bij 60 °C is Kw = 1,0·10⁻¹³. De pH van zuiver water is dan 6,5. Is dat water zuur?",opts:["Nee, want [H₃O⁺] en [OH⁻] zijn nog steeds gelijk.", "Ja, want de pH is lager dan 7,0.", "Ja, want [H₃O⁺] is groter dan [OH⁻].", "Nee, want [OH⁻] is groter dan [H₃O⁺]."],a:0,uitleg:"Neutraal betekent dat er evenveel H₃O⁺ als OH⁻ is. Alleen bij 298 K hoort daar pH 7,0 bij."},
 {id:'bij10',rtti:"I",ld:"zouten",type:"mc",q:"Gegeven: Kz(NH₄⁺) = 5,6·10⁻¹⁰ en Kb(CH₃COO⁻) = 5,9·10⁻¹⁰. Wat verwacht je van een oplossing van ammoniumethanoaat, CH₃COONH₄?",opts:["bijna neutraal, want beide ionen reageren bijna even sterk", "sterk zuur, want NH₄⁺ is een zuur", "sterk basisch, want CH₃COO⁻ is een base", "precies neutraal, want de ionen reageren niet met water"],a:0,uitleg:"Er zit een zwak zuur én een zwakke base in. Hun constanten zijn bijna gelijk, dus de effecten heffen elkaar bijna op."}
 ]
});
})();
