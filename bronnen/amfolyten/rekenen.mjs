// Pure rekenkern voor Amfolyten 6 vwo; pH is opgelegd, niet uit een bereiding berekend.
export const PK = Object.freeze({fosfaat1:2.16,fosfaat2:7.21,fosfaat3:12.32,carbonaat1:6.35,carbonaat2:10.33});
export const KW=1e-14; // 25 °C, ideaal model
export function kaUitPka(pKa){if(!Number.isFinite(pKa))throw RangeError('pKz');return 10**(-pKa)}
export function pkaUitKa(ka){if(!(ka>0)||!Number.isFinite(ka))throw RangeError('Kz');return -Math.log10(ka)}
export function hUitPh(ph){if(!Number.isFinite(ph))throw RangeError('pH');return 10**(-ph)}
export function phUitH(h){if(!(h>0)||!Number.isFinite(h))throw RangeError('[H₃O⁺]');return -Math.log10(h)}
export function kbUitPkaVooraf(pKaVooraf){return KW/kaUitPka(pKaVooraf)}
export function verhoudingBaseZuur(ph,pKa){if(!Number.isFinite(ph)||!Number.isFinite(pKa))throw RangeError('pH/pKz');return 10**(ph-pKa)}
export function typeGedrag(pKaVooraf,pKaVolgend){const kb=kbUitPkaVooraf(pKaVooraf),ka=kaUitPka(pKaVolgend);return {ka,kb,overheerst:ka>kb?'zuur':ka<kb?'base':'gelijk'}}
// Decimale getallen, e-notatie en a × 10^b (ook met ⁻⁸); geen lege invoer, hexadecimaal of samengeplakte cijfers.
const NORMAAL={'⁻':'-','⁺':'+','⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
export function leesGetal(invoer){
 if(typeof invoer!=='string'&&typeof invoer!=='number')return NaN;
 let tekst=String(invoer).trim().replace(',','.').replaceAll('−','-');
 const m=/^([+-]?\d+(?:\.\d*)?)\s*[×x·*]\s*10(?:\^\(?([+-]?\d+)\)?|([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)|(-\d+))$/i.exec(tekst);
 if(m)tekst=m[1]+'e'+(m[2]||m[4]||[...m[3]].map(c=>NORMAAL[c]).join(''));
 return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(tekst)?Number(tekst):NaN;
}
// Bewust niet gedeeld/nakijken.js: dat laat bij een pH van 4,69 een afwijking van 0,05 toe. Hier telt de tweede decimaal.
export function toetsAntwoord(antwoord,verwacht,rel=0.025,abs=0){
 const a=leesGetal(antwoord);
 if(!Number.isFinite(a)||!Number.isFinite(verwacht))return false;
 if(Math.abs(a-verwacht)<=Math.max(Math.abs(verwacht)*rel,abs))return true;
 // Afrondregel havo/vwo (besluit JT 24-12-2026): de juiste waarde, afgerond op het aantal getypte cijfers (minstens twee), telt goed.
 // Niet bij een pH (abs > 0) en nooit bij 0 of het verkeerde teken.
 if(abs>0||!verwacht||a*verwacht<=0)return false;
 const cijfers=Math.max(2,Math.abs(a).toExponential(11).split('e')[0].replace('.','').replace(/0+$/,'').length);
 return Math.abs(a-verwacht)<=.5*10**(Math.floor(Math.log10(Math.abs(verwacht))+1e-12)-cijfers+1)*(1+1e-9);
}
// Gegenereerde opdrachten met eigen stapwaarden (niet rechtstreeks overgenomen uit leerboek).
export function maakOpgave(index=0){
 const kandidaten=[
  {titel:'Van pH naar [H₃O⁺]',prompt:'Bereken [H₃O⁺] in mol/L bij een pH van 5,40.',stappen:[{vraag:'Bereken [H₃O⁺] met 10^(−pH).',antwoord:hUitPh(5.4),hint:'[H₃O⁺] = 10^(−5,40).',uitleg:'[H₃O⁺] = 10^(−5,40) = 3,98 × 10⁻⁶ mol/L.'}]},
  {titel:'Van Kz naar pKz',prompt:'Voor een zwak zuur geldt Kz = 6,2 × 10⁻⁸. Bereken pKz.',stappen:[{vraag:'Bereken −log(Kz).',antwoord:pkaUitKa(6.2e-8),rel:0,abs:.0051,hint:'pKz = −log(6,2 × 10⁻⁸).',uitleg:'pKz = 7,21 (afgerond).'}]},
  {titel:'Zuur- of basegedrag van een amfolyt',prompt:'H₂PO₄⁻ kan H⁺ opnemen (via Kz₁ = 10⁻²·¹⁶) of afstaan (via Kz₂ = 10⁻⁷·²¹). Vergelijk Kb en Kz.',stappen:[{vraag:'Bereken Kb van H₂PO₄⁻ via Kw/Kz₁.',antwoord:kbUitPkaVooraf(2.16),hint:'Kb = 10⁻¹⁴ / 10⁻²·¹⁶.',uitleg:'Kb ≈ 1,45 × 10⁻¹².'},{vraag:'Bereken Kz voor het afstaan van H⁺.',antwoord:kaUitPka(7.21),hint:'Kz = 10^(−7,21).',uitleg:'Kz ≈ 6,17 × 10⁻⁸. Omdat Kz groter is dan Kb overheerst zuurgedrag.'}]},
  {titel:'Verschillende fosfaatvormen',prompt:'Een fosfaatoplossing heeft een ingestelde pH van 8,21. Bereken de verhouding [HPO₄²⁻]/[H₂PO₄⁻].',stappen:[{vraag:'Bereken [H₃O⁺] bij pH = 8,21.',antwoord:hUitPh(8.21),hint:'Gebruik 10^(−8,21).',uitleg:'[H₃O⁺] ≈ 6,17 × 10⁻⁹ mol/L.'},{vraag:'Bereken de verhouding basevorm/zuurvorm met Kz₂/[H₃O⁺].',antwoord:verhoudingBaseZuur(8.21,7.21),hint:'Kz₂ = 10⁻⁷·²¹. Deel dat door je berekende [H₃O⁺].',uitleg:'De verhouding is 10,0. Let op: dit betreft twee aangrenzende vormen, niet automatisch de totale fosfaatconcentratie.'}]},
  {titel:'Vergelijk twee fosfaat-evenwichten',prompt:'Bereken bij pH = 7,21 de verhouding [HPO₄²⁻]/[H₂PO₄⁻].',stappen:[{vraag:'Bereken de verhouding met pH − pKz₂.',antwoord:1,hint:'Bij pH = pKz₂ zijn beide vormen even geconcentreerd.',uitleg:'De verhouding is 1,00: beide concentraties zijn gelijk.'}]},
  {titel:'Van protonenverhouding naar pH',prompt:'De gemeten verhouding [HPO₄²⁻]/[H₂PO₄⁻] is 4,0. pKz₂ = 7,21. Bereken pH.',stappen:[{vraag:'Bereken pH = pKz₂ + log(verhouding).',antwoord:7.21+Math.log10(4),rel:0,abs:.0051,hint:'Bereken 7,21 + log(4,0).',uitleg:'pH = 7,81 (afgerond).'}]}
 ];return kandidaten[((index%kandidaten.length)+kandidaten.length)%kandidaten.length]
}
