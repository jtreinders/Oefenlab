import {createBuffer, evaluate} from './buffer-engine.mjs';

// Eén solver voor curve, marker, formule en deeltjes. In een samenstellingsscan
// blijven actuele toevoegingen en volume gelijk; x is de analytische beginfractie.
export function graphData(state, history = []) {
  const current = evaluate(state);
  if (history.length > 1) {
    return {mode:'toevoeging', label:'Netto toegevoegde sterke base (mmol; zuur negatief)',
      points:history.map(s=>({x:1000*(s.strongBase-s.strongAcid), ...evaluate(s)})),
      marker:{x:1000*(state.strongBase-state.strongAcid), ...current}};
  }
  return {mode:'samenstelling', label:'Base bij bereiding (%) · zelfde toevoegingen en volume',
    points:Array.from({length:101}, (_, i)=>{
      const scan=createBuffer({pair:state.pair, concentration:state.nTotal/state.volume,
        volume:state.volume, baseFraction:i/100});
      return {x:i, ...evaluate({...scan,strongAcid:state.strongAcid,strongBase:state.strongBase})};
    }), marker:{x:100*state.nBaseInitial/state.nTotal, ...current}};
}

export function axisRange(values, padding = .05) {
  const min=Math.min(...values), max=Math.max(...values), span=max-min || 1;
  return {min:min-span*padding,max:max+span*padding};
}
