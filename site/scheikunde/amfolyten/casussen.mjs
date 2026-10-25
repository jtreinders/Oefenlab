// Samengestelde redeneer- en rekenopgaven voor §17.1, eigen opgaveteksten.
// Bij de pH-bereiding wordt expliciet aangegeven waar een numeriek model geldt.
import {fosfaatUitNaH2PO4} from './fosfaat-model.mjs';
export const CASUSSEN=[
 {titel:'Diwaterstoffosfaat in water',context:'Een leerling lost 0,0100 mol NaH₂PO₄ op en vult aan tot 100,0 mL. Het water is 25 °C. Gebruik pKz₁ = 2,16 en pKz₂ = 7,21.',stappen:[
  {type:'keuze',vraag:'Welke vergelijking toont H₂PO₄⁻ als zuur?',opties:['H₂PO₄⁻ + H₂O ⇌ HPO₄²⁻ + H₃O⁺','H₂PO₄⁻ + H₂O ⇌ H₃PO₄ + OH⁻','H₂PO₄⁻ + H₂O → HPO₄²⁻ + OH⁻'],goed:0,hint:'Een zuur staat H⁺ af aan water.',uitleg:'H₂PO₄⁻ staat een proton af; H₃O⁺ ontstaat.'},
  {type:'keuze',vraag:'Welke vergelijking toont H₂PO₄⁻ als base?',opties:['H₂PO₄⁻ + H₂O ⇌ HPO₄²⁻ + H₃O⁺','H₂PO₄⁻ + H₂O ⇌ H₃PO₄ + OH⁻','H₂PO₄⁻ + H₂O ⇌ HPO₄²⁻ + OH⁻'],goed:1,hint:'Een base neemt H⁺ van water op.',uitleg:'H₂PO₄⁻ neemt een proton van water op, zodat OH⁻ achterblijft.'},
  {type:'getal',vraag:'Bereken de analytische fosfaatconcentratie (mol/L).',antwoord:.1,hint:'c = n/V, met V in liter.',uitleg:'0,0100 / 0,1000 = 0,100 mol/L.'},
  {type:'getal',vraag:'Bereken met het volledige ideale evenwichtsmodel de pH (2 decimalen).',antwoord:fosfaatUitNaH2PO4(.1).pH,rel:.002,hint:'De benadering (pKz₁ + pKz₂)/2 geeft ongeveer 4,69; het numerieke resultaat is iets anders.',uitleg:'Massabalans en ladingsbalans geven pH ≈ 4,70 voor 0,100 mol/L.'}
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
 ]}
];
export function beoordeelStap(stap,invoer){if(stap.type==='keuze')return Number.isInteger(invoer)&&invoer===stap.goed;if(stap.type!=='getal')throw RangeError('Onbekend staptype');const t=String(invoer).trim().replace(',','.').replace(/\s/g,'');if(!t)return false;const v=Number(t);if(!Number.isFinite(v))return false;return Math.abs(v-stap.antwoord)<=Math.abs(stap.antwoord)*(stap.rel??.025)}
export function controleerCasussen(){return CASUSSEN.every(c=>c.stappen.length>=3&&c.stappen.every(s=>s.hint&&s.uitleg&&(s.type==='keuze'?s.opties[s.goed]!==undefined:Number.isFinite(s.antwoord))))}
