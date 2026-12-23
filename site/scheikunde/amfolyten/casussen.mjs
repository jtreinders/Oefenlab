// Samengestelde redeneer- en rekenopgaven, eigen opgaveteksten.
// Bij de pH-bereiding wordt expliciet aangegeven waar een numeriek model geldt.
import {toetsAntwoord} from './rekenen.mjs';
export const CASUSSEN=[
 {titel:'Diwaterstoffosfaat in water',context:'Een leerling lost 0,0100 mol NaH₂PO₄ op en vult aan tot 100,0 mL. Het water is 25 °C. Gebruik pKz₁ = 2,16 en pKz₂ = 7,21.',stappen:[
  {type:'keuze',vraag:'Welke vergelijking toont H₂PO₄⁻ als zuur?',opties:['H₂PO₄⁻ + H₂O ⇌ HPO₄²⁻ + H₃O⁺','H₂PO₄⁻ + H₂O ⇌ H₃PO₄ + OH⁻','H₂PO₄⁻ + H₂O → HPO₄²⁻ + OH⁻'],goed:0,hint:'Een zuur staat H⁺ af aan water.',uitleg:'H₂PO₄⁻ staat een proton af; H₃O⁺ ontstaat.'},
  {type:'keuze',vraag:'Welke vergelijking toont H₂PO₄⁻ als base?',opties:['H₂PO₄⁻ + H₂O ⇌ HPO₄²⁻ + H₃O⁺','H₂PO₄⁻ + H₂O ⇌ H₃PO₄ + OH⁻','H₂PO₄⁻ + H₂O ⇌ HPO₄²⁻ + OH⁻'],goed:1,hint:'Een base neemt H⁺ van water op.',uitleg:'H₂PO₄⁻ neemt een proton van water op, zodat OH⁻ achterblijft.'},
  {type:'getal',vraag:'Bereken de analytische fosfaatconcentratie (mol/L).',antwoord:.1,hint:'c = n/V, met V in liter.',uitleg:'0,0100 / 0,1000 = 0,100 mol/L.'},
  {type:'getal',vraag:'Benader de pH met ½(pKz₁ + pKz₂). Rond af op 2 decimalen.',antwoord:(2.16+7.21)/2,rel:0,abs:.0051,hint:'Bereken (2,16 + 7,21)/2. Bij deze concentratie is de amfolytbenadering bruikbaar.',uitleg:'De benadering geeft 4,685 ≈ 4,69. Het ideale volledige model bij Vrij proberen geeft 4,70; water en alle fosfaatvormen tellen daar mee.'}
 ]},
 {titel:'Waterstoffosfaat is ook een amfolyt',context:'Een oplossing bevat HPO₄²⁻. Gebruik pKz₂ = 7,21, pKz₃ = 12,32 en Kw = 1,0 × 10⁻¹⁴.',stappen:[
  {type:'keuze',vraag:'Wat is het product als HPO₄²⁻ als zuur reageert met water?',opties:['H₂PO₄⁻ en OH⁻','PO₄³⁻ en H₃O⁺','H₃PO₄ en H₃O⁺'],goed:1,hint:'Een zuur verliest een proton.',uitleg:'HPO₄²⁻ + H₂O ⇌ PO₄³⁻ + H₃O⁺.'},
  {type:'keuze',vraag:'Wat is het product als HPO₄²⁻ als base reageert met water?',opties:['H₂PO₄⁻ en OH⁻','PO₄³⁻ en OH⁻','H₂PO₄⁻ en H₃O⁺'],goed:0,hint:'Een base neemt een proton van water op.',uitleg:'HPO₄²⁻ + H₂O ⇌ H₂PO₄⁻ + OH⁻.'},
  {type:'getal',vraag:'Bereken Kb van HPO₄²⁻.',antwoord:1e-14/10**(-7.21),hint:'Kb = Kw / Kz₂.',uitleg:'Kb ≈ 1,62 × 10⁻⁷.'},
  {type:'getal',vraag:'Bereken Kz van HPO₄²⁻.',antwoord:10**(-12.32),hint:'Kz = 10^(−pKz₃).',uitleg:'Kz ≈ 4,79 × 10⁻¹³. Kb is groter: basegedrag overheerst.'},
  {type:'keuze',vraag:'Wat overheerst bij deze vergelijking van de evenwichtsconstanten?',opties:['Zuurgedrag','Basegedrag','Beide zijn exact gelijk'],goed:1,hint:'Vergelijk Kz en Kb, niet alleen de naam van het deeltje.',uitleg:'Kb ≫ Kz, dus het basegedrag is sterker.'}
 ]},
 {titel:'Fosfaatverhouding en pH',context:'Bij een opgelegde pH van 8,21 en pKz₂ = 7,21 vergelijk je H₂PO₄⁻ en HPO₄²⁻.',stappen:[
  {type:'getal',vraag:'Bereken [H₃O⁺] in mol/L.',antwoord:10**(-8.21),hint:'Gebruik [H₃O⁺] = 10^(−pH).',uitleg:'[H₃O⁺] ≈ 6,17 × 10⁻⁹ mol/L.'},
  {type:'getal',vraag:'Bereken [HPO₄²⁻]/[H₂PO₄⁻].',antwoord:10,hint:'De verhouding is 10^(pH−pKz₂).',uitleg:'10^(8,21−7,21) = 10.'},
  {type:'keuze',vraag:'Welke conclusie is gerechtvaardigd?',opties:['[HPO₄²⁻] is tienmaal [H₂PO₄⁻], zonder dat daarmee alle andere fosfaatvormen verdwijnen.','Alle fosfaat zit uitsluitend als HPO₄²⁻ in oplossing.','De totale fosfaatconcentratie is 10 mol/L.'],goed:0,hint:'Een verhouding tussen twee soorten zegt niet dat overige soorten exact nul zijn.',uitleg:'Het gaat om een verhouding van twee aangrenzende soorten, niet de absolute totale concentratie.'}
 ]},
 {titel:'Sulfiet in wijn',context:'Wijnmakers voegen sulfiet toe tegen bederf. Vooral de ongeladen vorm, SO₂(aq) + H₂SO₃, remt micro-organismen. Een wijn heeft pH 3,40. Gebruik pKz₁ = 1,85 en pKz₂ = 7,20.',stappen:[
  {type:'keuze',vraag:'Welke vorm overheerst in deze wijn?',opties:['SO₂(aq) + H₂SO₃','HSO₃⁻','SO₃²⁻'],goed:1,hint:'Kijk tussen welke twee pKz-waarden pH 3,40 ligt.',uitleg:'pH 3,40 ligt tussen 1,85 en 7,20. Daar overheerst de amfolyt HSO₃⁻.'},
  {type:'getal',vraag:'Bereken [HSO₃⁻]/[SO₂(aq) + H₂SO₃].',antwoord:10**(3.40-1.85),hint:'[base]/[zuur] = 10^(pH − pKz₁).',uitleg:'10^(3,40 − 1,85) = 35,5.'},
  {type:'getal',vraag:'Hoeveel procent van deze twee vormen samen is ongeladen?',antwoord:100/(1+10**(3.40-1.85)),hint:'Op 1 deel ongeladen vorm komen 35,5 delen HSO₃⁻. Deel 1 door het totaal en neem dat maal 100%.',uitleg:'1 / (1 + 35,5) × 100% = 2,74%.'},
  {type:'keuze',vraag:'Een andere wijn heeft pH 3,10. Werkt dezelfde hoeveelheid sulfiet daar beter of slechter?',opties:['Beter: bij een lagere pH is een groter deel ongeladen.','Slechter: bij een lagere pH is een kleiner deel ongeladen.','Even goed: de pH heeft geen invloed op de verdeling.'],goed:0,hint:'Schuift de verdeling bij een lagere pH naar de vorm met meer of met minder H⁺?',uitleg:'Bij pH 3,10 is de verhouding 10^(1,25) = 17,8. Er is dus naar verhouding meer ongeladen vorm.'}
 ]},
 {titel:'Glycine en het zwitterion',context:'Glycine is een aminozuur. Het heeft een zuurgroep en een aminogroep. Gebruik pKz₁ = 2,34 en pKz₂ = 9,60.',stappen:[
  {type:'keuze',vraag:'Welke formule hoort bij het zwitterion?',opties:['⁺H₃N–CH₂–COOH','⁺H₃N–CH₂–COO⁻','H₂N–CH₂–COO⁻'],goed:1,hint:'Een zwitterion heeft een plus- en een minlading. Samen is de lading nul.',uitleg:'De aminogroep heeft een H⁺ extra, de zuurgroep is een H⁺ kwijt.'},
  {type:'keuze',vraag:'Welke groep staat een H⁺ af als het zwitterion als zuur reageert?',opties:['De COO⁻-groep','De ⁺NH₃-groep','De CH₂-groep'],goed:1,hint:'De COO⁻-groep is zijn H⁺ al kwijt.',uitleg:'⁺NH₃ staat een H⁺ af en wordt NH₂. Als base neemt juist COO⁻ een H⁺ op.'},
  {type:'getal',vraag:'Bereken het iso-elektrisch punt: de pH waarbij de gemiddelde lading nul is. Rond af op 2 decimalen.',antwoord:(2.34+9.60)/2,rel:0,abs:.0051,hint:'Neem het gemiddelde van de pKz-waarden aan weerszijden van het zwitterion.',uitleg:'½ × (2,34 + 9,60) = 5,97.'},
  {type:'keuze',vraag:'Welke lading heeft glycine gemiddeld bij pH 2,00?',opties:['Positief','Nul','Negatief'],goed:0,hint:'Ligt pH 2,00 boven of onder het iso-elektrisch punt?',uitleg:'Onder het iso-elektrisch punt hebben de deeltjes gemiddeld meer H⁺. De lading is dan positief.'}
 ]}
];
export function beoordeelStap(stap,invoer){
 if(stap.type==='keuze')return Number.isInteger(invoer)&&invoer===stap.goed;
 if(stap.type!=='getal')throw RangeError('Onbekend staptype');
 return toetsAntwoord(invoer,stap.antwoord,stap.rel??.025,stap.abs??0);
}
export function controleerCasussen(){return CASUSSEN.every(c=>c.stappen.length>=3&&c.stappen.every(s=>s.hint&&s.uitleg&&(s.type==='keuze'?s.opties[s.goed]!==undefined:Number.isFinite(s.antwoord))))}
