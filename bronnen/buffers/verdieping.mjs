/** Nieuwe, methode-geïnspireerde opgaven, geen overgenomen boekvragen. */
import {significantGoed,cijfersVan} from '../../site/gedeeld/nakijken.js'; // afrondregel havo/vwo, besluit JT 24-12-2026
// Bij een molbalans (mmol) geldt de afrondregel alleen als het antwoord zelf geen rond getal is: 100 bij 101 mmol is geen afronding maar een vergeten stap.
const afgerond=(antwoord,waarde,unit)=>unit!=='pH'&&(unit!=='mmol'||cijfersVan(antwoord)>3)&&significantGoed(antwoord,waarde);
export const cases=[
 {id:'toevoegen',title:'Practicum: zuur toevoegen aan een buffer',source:'§17.2: bufferwerking en rekenen na toevoeging',story:'Je hebt 200 mL buffer met 0,100 mol L⁻¹ HZ en 0,150 mol L⁻¹ Z⁻. De pKz is 4,77. Je voegt 2,00 mmol HCl toe. Neem een verwaarloosbare volumeverandering aan.',steps:[
 {prompt:'Bereken n(Z⁻) vóór toevoegen, in mmol.',answer:30,unit:'mmol',hint:'n = c · V; gebruik 200 mL.',explain:'0,150 mol L⁻¹ × 200 mL = 30,0 mmol.'},
 {prompt:'Bereken n(Z⁻) na reageren met HCl, in mmol.',answer:28,unit:'mmol',hint:'Z⁻ neemt H₃O⁺ op in een verhouding van 1 : 1.',explain:'Z⁻ + H₃O⁺ → HZ + H₂O, dus 30,0 − 2,00 = 28,0 mmol.'},
 {prompt:'Bereken n(HZ) na reageren, in mmol.',answer:22,unit:'mmol',hint:'Van Z⁻ ontstaat een gelijke hoeveelheid HZ.',explain:'Oorspronkelijk 20,0 mmol HZ; daarna 20,0 + 2,00 = 22,0 mmol.'},
 {prompt:'Bereken de nieuwe pH (2 decimalen).',answer:4.77+Math.log10(28/22),unit:'pH',hint:'Kz = [H₃O⁺][Z⁻]/[HZ]; de volumefactor valt weg in de verhouding.',explain:'pH = 4,77 + log(28,0/22,0) = 4,87.'}]},
 {id:'bereiden',title:'Buffer bereiden met een doel-pH',source:'§17.2: buffer kiezen en gewenste verhouding berekenen',story:'Voor een laboratoriumproef wil je 250 mL van een buffer met pH 5,00 maken. De pKz van het gekozen zwakke zuur is 4,80. De totale concentratie [HZ] + [Z⁻] moet 0,200 mol L⁻¹ zijn.',steps:[
 {prompt:'Bereken [Z⁻]/[HZ], afgerond op twee decimalen.',answer:10**.2,unit:'verhouding',hint:'Herleid [Z⁻]/[HZ] = 10^(pH − pKz).',explain:'10^(5,00 − 4,80) = 1,58.'},
 {prompt:'Bereken de totale hoeveelheid bufferdeeltjes in mmol.',answer:50,unit:'mmol',hint:'n = c × V; 250 mL is 0,250 L.',explain:'0,200 × 0,250 = 0,0500 mol = 50,0 mmol.'},
 {prompt:'Bereken de benodigde hoeveelheid Z⁻ in mmol.',answer:50*10**.2/(1+10**.2),unit:'mmol',hint:'n(Z⁻) = n(totaal) × r/(1+r).',explain:'50,0 × 1,5849/(1+1,5849) = 30,66 mmol.'},
 {prompt:'Bereken de benodigde hoeveelheid HZ in mmol.',answer:50/(1+10**.2),unit:'mmol',hint:'n(HZ) = n(totaal) − n(Z⁻).',explain:'50,0 − 30,66 = 19,34 mmol.'}]},
 {id:'verdunnen',title:'Onderzoek: verdunning en buffercapaciteit',source:'§17.2: werking van buffers en effect van verdunnen',story:'Een buffer bevat gelijke hoeveelheden HZ en Z⁻: elk 25,0 mmol in 250 mL. pKz = 4,60. De oplossing wordt aangevuld met water tot 1,00 L. Beschouw een ideaal buffersysteem.',steps:[
 {prompt:'Bereken de pH vóór de verdunning.',answer:4.6,unit:'pH',hint:'Bij gelijke concentraties is de verhouding één.',explain:'pH = pKz + log(1) = 4,60.'},
 {prompt:'Bereken [HZ] na verdunnen, in mol L⁻¹.',answer:.025,unit:'mol L⁻¹',hint:'Het aantal mol HZ verandert niet.',explain:'0,0250 mol / 1,00 L = 0,0250 mol L⁻¹.'},
 {prompt:'Bereken de pH na verdunnen volgens de bufferbenadering.',answer:4.6,unit:'pH',hint:'De verhouding [Z⁻]/[HZ] verandert niet.',explain:'De verhouding blijft één, dus pH ≈ 4,60. De buffercapaciteit per liter wordt wel kleiner.'}]},
 {id:'omgekeerd',title:'Analytische bepaling: onbekende zuurconcentratie',source:'§17.2: de evenwichtsvoorwaarde gebruiken voor een onbekende',story:'Een buffer heeft pH 4,20. Het zwakke zuur heeft Kz = 2,0 × 10⁻⁵. De evenwichtsconcentratie van de geconjugeerde base is 0,080 mol L⁻¹.',steps:[
 {prompt:'Bereken [H₃O⁺] in mol L⁻¹.',answer:10**(-4.2),unit:'mol L⁻¹',hint:'[H₃O⁺] = 10^(−pH).',explain:'10^(-4,20) = 6,31 × 10⁻⁵ mol L⁻¹.'},
 {prompt:'Bereken [HZ] in mol L⁻¹.',answer:10**(-4.2)*.08/(2e-5),unit:'mol L⁻¹',hint:'Herleid Kz = [H₃O⁺][Z⁻]/[HZ] naar [HZ].',explain:'[HZ] = (6,31 × 10⁻⁵ × 0,080)/(2,0 × 10⁻⁵) ≈ 0,252 mol L⁻¹.'}]}
];
export const fmt=(n)=>Number(n).toLocaleString('nl-NL',{maximumFractionDigits:5}).replace(/\./g,'\u00a0');
export function parseNum(s){s=String(s).trim().replaceAll('−','-').replaceAll(',','.').replace(/\s/g,'').replace(/[×·]/g,'*');const m=s.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:\*(?:10\^([+-]?\d+)|1[eE]([+-]?\d+)))?$/);if(m)return Number(m[1])*10**Number(m[2]??m[3]??0);return /^[-+]?(\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s)?Number(s):NaN}
export function grade(expected,input,unit){const got=parseNum(input),abs=unit==='pH'||unit==='verhouding'||unit==='mmol';return {ok:Number.isFinite(got)&&((abs?Math.abs(got-expected)<=Math.max(.015,Math.abs(expected)*.002):Math.abs(got-expected)<=Math.abs(expected)*.015)||afgerond(expected,got,unit)),value:got}}
