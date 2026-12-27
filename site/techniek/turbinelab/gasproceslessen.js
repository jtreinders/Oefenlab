import {range as R, choice as C, metric as M, bank} from '../machines/gegevens.js';
import {idealProcess, carnot} from './gasprocessen.js';
import {gasChart, cylinder} from './gasprocesbeeld.js';

const measures = r => [
  M('Volume', r.v, 'L', 2), M('Absolute gasdruk', r.p, 'kPa', 2), M('Gastemperatuur', r.t, 'K', 2),
  M('Warmte naar het gas', r.heat, 'J', 2), M('Arbeid door het gas', r.work, 'J', 2),
  M('Verandering inwendige energie', r.deltaU, 'J', 2), M('Entropieverschil gas', r.entropy, 'J/K', 3)
];
const energy = {
  id:'eerste-hoofdwet', niveau:1, doel:'Verandering inwendige energie', eenheid:'J', digits:2,
  gegeven:['Warmte naar het gas','Arbeid door het gas'], vraag:()=> 'Hoe verandert de inwendige energie van het gas?',
  formule:{juist:'ΔU = Q − W', fout:[['ΔU = Q + W', 'Arbeid door het gas voert energie uit de cilinder af.']]},
  bereken:g=>g['Warmte naar het gas']-g['Arbeid door het gas'],
  invullen:()=> 'Trek geleverde arbeid af van toegevoerde warmte. Behoud de tekens.'
};
const questions = bank(
`Wat doet de zuiger bij een isochoor proces?|Hij blijft op dezelfde plaats|Hij beweegt naar buiten|Hij beweegt altijd naar binnen|Isochoor betekent constant volume.
Welke grootheid blijft gelijk bij een isotherm proces?|Temperatuur|Druk|Volume|Isotherm betekent bij gelijke temperatuur.
Heeft een adiabatisch proces warmteoverdracht?|Nee|Alleen van de wand naar buiten|Altijd bij expansie|Adiabaat betekent zonder warmteoverdracht.
Wat gebeurt met de druk als het ideale gas isotherm twee keer zoveel volume inneemt?|De druk halveert|De druk verdubbelt|De druk blijft gelijk|Bij vaste T is pV constant.
Waarom kan een adiabatisch expanderend gas afkoelen?|Het levert arbeid uit inwendige energie|Er stroomt koud gas binnen|Het gas staat warmte af door de cilinderwand|Bij Q = 0 geeft W > 0 dus ΔU < 0.
Hoe bereken je de grensarbeid in het p-V-diagram?|Met de getekende oppervlakte onder het pad, met teken|Met het drukverschil bij begin en einde|Met het product van einddruk en eindvolume|W = integraal van p dV.
Welke tekenafspraak gebruikt deze proef?|Toegevoerde warmte en arbeid door het gas zijn positief|Warmte uit het gas en arbeid door het gas zijn positief|Alle grootheden zijn positief|De balans is ΔU = Q − W.
Welke vergelijking geeft ΔU van dit ideale gas?|ΔU = n Cv ΔT|ΔU = n R Δp|ΔU = p eind × V eind|Bij een ideaal gas hangt inwendige energie alleen af van de temperatuur.`,
`Hoeveel warmtereservoirs gebruikt Carnot?|Twee|Eén|Vier|Het gas ontvangt warmte van een heet reservoir en staat warmte af aan een koud reservoir.
Welke stappen wisselen warmte uit?|De twee isotherme stappen|De twee adiabatische stappen|Alle vier de stappen|De adiabatische stappen verbinden de temperaturen zonder warmtetransport.
Wat levert één volledige cyclus op?|Netto arbeid en geen blijvende ΔU|Toename van inwendige energie bij elke ronde|Uitsluitend warmteopname|Het gas keert terug in zijn begintoestand.
Hoe verandert het maximale rendement bij een lager T koud en hetzelfde T warm?|Het neemt toe|Het neemt af|Het blijft exact gelijk|η = 1 − T koud/T warm.
Waarom gebruik je kelvin in de Carnotformule?|De verhouding vereist absolute temperaturen|De formule verandert graden naar pascal|Kelvin heeft grotere stappen dan Celsius|Nul kelvin is het absolute nulpunt.
Wat stelt de ingesloten oppervlakte van de T-s-lus voor?|Netto warmte per cyclus bij dit omkeerbare proces|Inwendige energie op het eind|Slechts de warmteafgifte|Bij omkeerbaarheid geldt δQ = T dS. Over de cyclus geldt Q netto = W netto.
Hoeveel totale entropie produceert het ideale Carnotproces?|Nul|De toename van het gas in de hete stap|De afname van het gas in de koude stap|De entropiewisselingen van gas en reservoirs heffen elkaar op. In echte machines is de productie positief.
Hoe verhouden de warmtehoeveelheden van beide isothermen zich?|Q koud / Q warm = T koud / T warm|Q koud en Q warm zijn altijd even groot|Q koud / Q warm = T warm / T koud|Beide isothermen wisselen evenveel entropie uit. De warmtestroom is die entropie maal de reservoirtemperatuur.`
);

const pvt = {
  id:'gasprocessen', title:'Ideale gasprocessen en eerste hoofdwet',
  summary:'Volg een zuiger met één mol gas. Meet druk, volume, temperatuur, warmte en arbeid tijdens vier soorten processen.',
  inputs:[C('proces','Proces',['Isotherm','Isochoor','Isobaar','Adiabaat']), R('temp','Begintemperatuur','K',300,250,460,5),
    R('verhouding','Eindwaarde V of T (% van begin)','%',170,55,220,5), R('fase','Toon het proces tot','%',100,0,100,5)],
  overlays:['Cilinder','p-V-diagram','T-V-diagram'],
  resetOnInput:true,
  stapIds:['gas-pvt','gas-voelbaar','gas-arbeid'],
  steps:[
    ['Meet druk, volume en temperatuur','Voor dit gas geldt pV = nRT. Het volume verandert met de zuigerstand. Eén mol ideaal tweeatomig gas zit in een beginkamer van 10 L.',1.2],
    ['Voelbare energie','Bij vast volume verricht het gas geen grensarbeid. De warmtetoevoer verandert de inwendige energie met ΔU = n Cv ΔT. Bij isobaar verwarmen zet het gas ook uit en levert arbeid.',2.1,'Cilinder',{proces:'Isochoor'}],
    ['Arbeid in het p-V-diagram','Bij uitzetten is W positief. Pers je de kamer samen, dan is W negatief. De balans is ΔU = Q − W. Bij een omkeerbare adiabaat gelden pVᵞ en TVᵞ⁻¹ constant, met γ = 1,4.',3.1,'p-V-diagram',{proces:'Adiabaat'}]
  ],
  model:(p,t)=> {
    const progress = Math.min(t / 4, p.fase / 100);
    return {...idealProcess(p,progress),progress};
  },
  speed:()=>1,
  metrics:measures,
  questions:questions[0],
  oefenen:{tijd:4, reken:[energy], vast:['fase']},
  draw:(p,r,t,v)=> {
    const solve = f => idealProcess(p, f);
    if(v.overlay === 'p-V-diagram')return gasChart(solve,r,'p','v');
    if(v.overlay === 'T-V-diagram')return gasChart(solve,r,'t','v');
    return cylinder(r,t,v,solve,r.progress,Math.max(10,solve(1).v));
  }
};

const carnotModule = {
  id:'carnot', title:'Carnotproces',
  summary:'Volg vier omkeerbare stappen tussen een warm en koud reservoir. Vergelijk p-V, T-s en het maximumrendement.',
  inputs:[R('warm','Warm reservoir','°C',115,65,155,5),R('koud','Koud reservoir','°C',20,0,55,5),
    R('expansie','Volumeverhouding bij hete expansie','%',160,110,220,5)],
  overlays:['Cilinder','p-V-diagram','T-s-diagram'], resetOnInput:true,
  stapIds:['carnot-isotherm-uit','carnot-adiabaat-uit','carnot-isotherm-in','carnot-adiabaat-in'],
  steps:[
    ['Isotherm uitzetten','Het gas zet uit bij de temperatuur van het hete reservoir. Het ontvangt warmte en duwt de zuiger naar buiten. De inwendige energie blijft gelijk.',1,'Cilinder'],
    ['Adiabaat uitzetten','Isoleer het gas. Het levert nog steeds arbeid. Zijn temperatuur daalt naar die van het koude reservoir.',3,'p-V-diagram'],
    ['Isotherm samenpersen','De zuiger drukt het gas samen op de koude temperatuur. Het gas geeft warmte af. De entropie van het gas keert terug naar de beginwaarde.',5,'T-s-diagram'],
    ['Adiabaat samenpersen','Bij verdere geïsoleerde compressie stijgt de temperatuur naar die van het hete reservoir. Over een hele cyclus geldt W = Q heet − Q koud en η = 1 − T koud/T heet. De totale entropieproductie is nul voor de omkeerbare kring.',7,'T-s-diagram']
  ],
  model:(p,t)=> {
    const progress = t % 8 / 8;
    return {...carnot(p,progress),progress};
  },
  speed:()=>1,
  metrics:r=>[...measures(r), M('Warmteopname cyclus',r.qIn,'J',2),M('Warmteafgifte cyclus',r.qOut,'J',2),
    M('Netto arbeid cyclus',r.cycleWork,'J',2),M('Carnotrendement',100*r.efficiency,'%',2)],
  questions:questions[1],
  oefenen:{reken:[{
    id:'rendement-carnot',niveau:1,doel:'Carnotrendement',eenheid:'%',digits:2,gegeven:['koud','warm'],
    vraag:()=> 'Bereken het theoretische rendement van deze warmtemachine.',
    formule:{juist:'η = 1 − T koud / T warm',fout:[['η = T koud / T warm','Dit is de fractie van de energie die de motor aan het koude reservoir afgeeft.']]},
    bereken:g=>100*(1-(g.koud+273.15)/(g.warm+273.15)),
    invullen:()=> 'Zet beide temperaturen om naar kelvin. Trek de temperatuurverhouding af van 1 en vermenigvuldig met 100%.'
  }]},
  draw:(p,r,t,v)=>{
    const solve = f => carnot(p,f);
    if(v.overlay==='p-V-diagram')return gasChart(solve,r,'p','v');
    if(v.overlay==='T-s-diagram')return gasChart(solve,r,'t','entropy');
    return cylinder(r,t,v,solve,r.progress,solve(.5).v,r.phase);
  }
};

export const gasproceslessen = [pvt, carnotModule];
