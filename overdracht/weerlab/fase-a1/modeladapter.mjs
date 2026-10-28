import {simuleer} from '../../../bronnen/weerlab/kern/pakketje.mjs';
import {DOORSNEDE, profiel} from '../../../bronnen/weerlab/kern/landschap.mjs';

// Keuzes zijn invoer, nooit vooraf ingevulde uitkomsten.
export const SCENARIOS = Object.freeze([
  {id:'laag-droog', naam:'Lage berg · droog', invoer:{berghoogte:500, rv:10}},
  {id:'hoog-droog', naam:'Hoge berg · droog', invoer:{berghoogte:3000, rv:10}},
  {id:'laag-vochtig', naam:'Lage berg · vochtig', invoer:{berghoogte:500, rv:95}},
  {id:'hoog-vochtig', naam:'Hoge berg · vochtig', invoer:{berghoogte:3000, rv:95}}
].map(s=>Object.freeze({...s, invoer:Object.freeze({temperatuur:15, wind:'aanlandig', efficientie:1, ...s.invoer})})));

export function adapteer(resultaat) {
  const punten = [...resultaat.punten].sort((a,b)=>a.x-b.x).map(p=>({
    ...p,
    // Bij efficiëntie 1 verdwijnt condensaat direct als neerslag.
    // c alleen gebruiken zou dan ten onrechte alle wolken verbergen.
    wolk: p.c > 0 || p.regen > 0,
    neerslag: p.regen > 0 ? (p.T <= 0 ? 'sneeuw' : 'regen') : null
  }));
  return {
    bron:'model', invoer:{...resultaat.invoer}, samenvatting:{...resultaat.samenvatting},
    doorsnede:{...DOORSNEDE}, profiel:profiel(resultaat.invoer.berghoogte),
    punten,
    beperkingen:['Pakkettemperatuur; geen omgevingstemperatuur.',
      'Neerslag in g/kg lucht, niet mm.', 'Sneeuwindicatie bij T ≤ 0 °C; kern zonder ijsfase.',
      'Wolkpositie volgt condensatie per uitvoerinterval; geen berekende wolkomvang.',
      'Rivier en grondwater worden niet berekend.']
  };
}
export function scenario(id) {
  const keuze=SCENARIOS.find(s=>s.id===id);
  if (!keuze) throw new RangeError('Onbekend scenario');
  return adapteer(simuleer(keuze.invoer));
}

