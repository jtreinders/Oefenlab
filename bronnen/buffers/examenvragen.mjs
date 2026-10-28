// Echte examenvragen (centraal examen vwo scheikunde), in eigen woorden samengevat en in stappen opgedeeld.
// De volledige opgave staat op examenblad.nl; de leerling opent die via de bronlink.
// Alle antwoorden worden hier uit de gegevens berekend, zodat ze niet met de hand fout kunnen gaan.
import {beoordeelGetal} from './examenopgaven.mjs';

const KZ_H2CO3=4.5e-7; // Binas tabel 49: CO₂ + H₂O / HCO₃⁻, 298 K

// IJzerstapeling: 0,338 mol NaHCO₃ en 3,4·10⁻² mol HCl per liter
const ijzer=(()=>{const hco3=0.338,hcl=3.4e-2,h2co3=hcl,rest=hco3-hcl;return{hco3,hcl,h2co3,rest,pH:-Math.log10(KZ_H2CO3*h2co3/rest)};})();
// Gerolsteiner: HCO₃⁻ 1816 en 18 mg/L; H₂CO₃ 8,3 en 8,2; pH 5,95 en 3,95
const gerol={hco3G:1816,hco3S:18,h2co3G:8.3,h2co3S:8.2,phG:5.95,phS:3.95};
gerol.factor=gerol.hco3G/gerol.hco3S;
// Glyfosaat: Kz(HGlyf⁻) = 2,5·10⁻⁶, pH 7,00
const glyf=(()=>{const kz=2.5e-6,h=10**-7,ratio=kz/h;return{kz,h,ratio,pct:100/(1+ratio)};})();
// Voedsellijm: Kz(~NH₃⁺) = 6,3·10⁻¹¹, pH 7,40
const lijm=(()=>{const kz=6.3e-11,h=10**-7.40,ratio=kz/h;return{kz,h,ratio,pct:100*ratio/(1+ratio)};})();

export const ANTWOORDEN=Object.freeze({ijzer,gerol,glyf,lijm});

export const EXAMENVRAGEN=Object.freeze([
{
  id:'ijzer',titel:'IJzerstapeling',bron:'CE vwo 2021, 1e tijdvak · opgave IJzerstapeling · vraag 15 (5 punten)',
  url:'https://www2.cito.nl/vo/ex2021/VW-1028-a-21-1-o.pdf',
  context:'Bij ijzerstapeling (hemochromatose) neemt het lichaam te veel ijzer op. Voor onderzoek maakt een laboratorium een bufferoplossing. Per liter lossen ze 0,338 mol NaHCO₃ en 3,4·10⁻² mol HCl op. Er ontwijkt geen CO₂.',
  vraag:'Bereken de pH van deze bufferoplossing.',
  visual:'deeltjes',
  stappen:[
    {soort:'keuze',vraag:'Wat gebeurt er als je HCl bij de oplossing van NaHCO₃ doet?',
     opties:['H⁺ reageert met HCO₃⁻: er ontstaat H₂CO₃.','HCl en HCO₃⁻ reageren niet; ze blijven naast elkaar bestaan.','H⁺ reageert met Na⁺.'],goed:0,
     hint:'HCO₃⁻ is een base. Welk deeltje van HCl is een zuur?',
     uitleg:'HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O. Het HCl is daarna op; er blijft veel HCO₃⁻ over. Zo ontstaat de buffer.'},
    {soort:'getal',vraag:'Hoeveel mol H₂CO₃ ontstaat er per liter?',eenheid:'mol/L',antwoord:ijzer.h2co3,
     hint:'Al het HCl reageert. Per mol HCl ontstaat 1 mol H₂CO₃.',uitleg:'[H₂CO₃] = 3,4·10⁻² mol/L.'},
    {soort:'getal',vraag:'Hoeveel mol HCO₃⁻ blijft er per liter over?',eenheid:'mol/L',antwoord:ijzer.rest,
     hint:'Trek het HCO₃⁻ dat gereageerd heeft af van de 0,338 mol waarmee je begon.',uitleg:'[HCO₃⁻] = 0,338 − 0,034 = 0,304 mol/L.'},
    {soort:'getal',vraag:'Bereken de pH. Zoek Kz van H₂CO₃ op in Binas tabel 49.',eenheid:'pH',antwoord:ijzer.pH,
     hint:'Kz = 4,5·10⁻⁷. Gebruik [H₃O⁺] = Kz × [H₂CO₃] / [HCO₃⁻] en daarna pH = −log[H₃O⁺].',
     uitleg:'[H₃O⁺] = 4,5·10⁻⁷ × 0,034 / 0,304 = 5,0·10⁻⁸ mol/L, dus pH = 7,30.'}
  ]
},
{
  id:'gerol',titel:'Gerolsteiner',bron:'CE vwo 2023, 1e tijdvak · opgave Gerolsteiner® · vraag 11 (3 punten)',
  url:'https://examenblad.nl/2023/vwo/documenten/cse-1/vw-1028-a-23-1-o',
  context:'Gerolsteiner Sprudel en SPA Intense zijn bruisende mineraalwaters. Gerolsteiner bevat 1816 mg HCO₃⁻ per liter, SPA Intense 18 mg. Het gehalte H₂CO₃ is bijna gelijk (8,3 en 8,2). De pH is 5,95 voor Gerolsteiner en 3,95 voor SPA.',
  vraag:'Leg uit waarom de pH van Gerolsteiner hoger is dan die van SPA Intense. Gebruik de Kz van H₂CO₃.',
  visual:'twee-waters',
  stappen:[
    {soort:'keuze',vraag:'Welk gehalte is in beide waters bijna gelijk?',opties:['H₂CO₃','HCO₃⁻','beide'],goed:0,
     hint:'Vergelijk de getallen in de tekst.',uitleg:'H₂CO₃ is bijna gelijk; HCO₃⁻ verschilt sterk.'},
    {soort:'getal',vraag:'Hoeveel keer zoveel HCO₃⁻ bevat Gerolsteiner?',eenheid:'keer',antwoord:gerol.factor,
     hint:'Deel 1816 door 18.',uitleg:'1816 / 18 ≈ 100. Gerolsteiner bevat ongeveer 100 keer zoveel HCO₃⁻.'},
    {soort:'keuze',vraag:'Kz = [H₃O⁺] × [HCO₃⁻] / [H₂CO₃] blijft gelijk. Wat betekent dat voor [H₃O⁺] in Gerolsteiner?',
     opties:['[H₃O⁺] is ongeveer 100 keer zo klein.','[H₃O⁺] is ongeveer 100 keer zo groot.','[H₃O⁺] is gelijk, want Kz is gelijk.'],goed:0,
     hint:'Schrijf [H₃O⁺] = Kz × [H₂CO₃] / [HCO₃⁻]. Wat gebeurt er als [HCO₃⁻] 100 keer zo groot wordt?',
     uitleg:'[H₃O⁺] = Kz × [H₂CO₃] / [HCO₃⁻]. Kz en [H₂CO₃] zijn gelijk; [HCO₃⁻] is 100× zo groot, dus [H₃O⁺] is 100× zo klein.'},
    {soort:'keuze',vraag:'Wat betekent dat voor de pH?',opties:['De pH is ongeveer 2 hoger.','De pH is ongeveer 100 hoger.','De pH is ongeveer 2 lager.'],goed:0,
     hint:'Een factor 10 in [H₃O⁺] is 1 pH-eenheid.',uitleg:'Factor 100 = 2 pH-eenheden: 3,95 + 2 = 5,95. Dat klopt met de gegevens.'}
  ]
},
{
  id:'glyf',titel:'Glyfosaat',bron:'CE vwo 2023, 1e tijdvak · opgave Glyfosaat · vraag 12 (4 punten)',
  url:'https://examenblad.nl/2023/vwo/documenten/cse-1/vw-1028-a-23-1-o',
  context:'Glyfosaat is een onkruidbestrijdingsmiddel. In water komt het in verschillende vormen voor. Bij pH 7,00 zijn alleen HGlyf⁻ en Glyf²⁻ van belang. Kz van HGlyf⁻ = 2,5·10⁻⁶.',
  vraag:'Bereken welk percentage van het glyfosaat bij pH 7,00 als HGlyf⁻ aanwezig is.',
  visual:'verdeling',verdeling:{zuur:'HGlyf⁻',base:'Glyf²⁻',kz:glyf.kz,ph:7.00,doel:'zuur'},
  stappen:[
    {soort:'getal',vraag:'Bereken [H₃O⁺] bij pH 7,00.',eenheid:'mol/L',antwoord:glyf.h,hint:'[H₃O⁺] = 10^−pH.',uitleg:'[H₃O⁺] = 1,0·10⁻⁷ mol/L.'},
    {soort:'getal',vraag:'Bereken de verhouding [Glyf²⁻] / [HGlyf⁻].',eenheid:'',antwoord:glyf.ratio,
     hint:'Kz = [H₃O⁺] × [Glyf²⁻] / [HGlyf⁻], dus [Glyf²⁻] / [HGlyf⁻] = Kz / [H₃O⁺].',uitleg:'2,5·10⁻⁶ / 1,0·10⁻⁷ = 25. Op 1 HGlyf⁻ zijn er 25 Glyf²⁻.'},
    {soort:'getal',vraag:'Welk percentage is HGlyf⁻?',eenheid:'%',antwoord:glyf.pct,
     hint:'Op elke 1 HGlyf⁻ zijn er 25 Glyf²⁻: samen 26 deeltjes.',uitleg:'1 / 26 × 100% = 3,8%.'}
  ]
},
{
  id:'lijm',titel:'Voedsellijm',bron:'CE vwo 2022, 2e tijdvak · opgave Voedsellijm · vraag 23 (4 punten)',
  url:'https://examenblad.nl/2022/vwo/documenten/cse-2/vw-1028-a-22-2-o',
  context:'Met het enzym transglutaminase kun je stukjes vlees aan elkaar ‘lijmen’. Het enzym koppelt lysine-eenheden in eiwitten. Lysine heeft een aminogroep die als ~NH₃⁺ (zuur) of ~NH₂ (base) voorkomt. Kz van ~NH₃⁺ = 6,3·10⁻¹¹. In bloed is de pH 7,40.',
  vraag:'Laat met een berekening zien dat bij pH 7,40 minder dan 2,0% van de aminogroepen als ~NH₂ aanwezig is.',
  visual:'verdeling',verdeling:{zuur:'~NH₃⁺',base:'~NH₂',kz:lijm.kz,ph:7.40,doel:'base'},
  stappen:[
    {soort:'getal',vraag:'Bereken [H₃O⁺] bij pH 7,40.',eenheid:'mol/L',antwoord:lijm.h,hint:'[H₃O⁺] = 10^−7,40.',uitleg:'[H₃O⁺] = 4,0·10⁻⁸ mol/L.'},
    {soort:'getal',vraag:'Bereken de verhouding [~NH₂] / [~NH₃⁺].',eenheid:'',antwoord:lijm.ratio,
     hint:'[~NH₂] / [~NH₃⁺] = Kz / [H₃O⁺].',uitleg:'6,3·10⁻¹¹ / 4,0·10⁻⁸ = 1,6·10⁻³.'},
    {soort:'getal',vraag:'Welk percentage van de aminogroepen is ~NH₂?',eenheid:'%',antwoord:lijm.pct,
     hint:'Bijna alles is ~NH₃⁺. Percentage ~NH₂ = verhouding / (1 + verhouding) × 100%.',uitleg:'0,16%. Dat is ruim minder dan 2,0%.'},
    {soort:'keuze',vraag:'Klopt de bewering uit de opgave?',opties:['Ja: 0,16% is minder dan 2,0%.','Nee: het is meer dan 2,0%.'],goed:0,
     hint:'Vergelijk je antwoord met 2,0%.',uitleg:'Ja. Bijna alle aminogroepen zijn ~NH₃⁺.'}
  ]
}
]);

// Controleer één stap. Geeft {ok, melding}.
export function controleerStap(stap,invoer){
  if(stap.soort==='keuze'){const ok=Number(invoer)===stap.goed;return{ok,melding:ok?stap.uitleg:'Nog niet goed. Vraag een hint of probeer een ander antwoord.'};}
  const r=beoordeelGetal(stap.antwoord,String(invoer??''),stap.eenheid==='pH'?'pH':stap.eenheid);
  if(r.ok)return{ok:true,melding:stap.uitleg};
  return{ok:false,melding:r.message.startsWith('Vul')?r.message:'Nog niet goed. Controleer je berekening en afronding. Vraag een hint als je vastzit.'};
}

// Verdeling zuur/base bij een pH: fractie zuurvorm.
export function fractieZuur(kz,ph){const h=10**-ph;return h/(h+kz);}
