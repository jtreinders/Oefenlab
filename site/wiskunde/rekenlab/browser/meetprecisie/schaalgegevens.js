// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Een seriële representatie van dezelfde streepjes, zonder berekende pijlwaarde.
// Alleen de drie labels die ook in de afbeelding staan krijgen een waarde.
export function scaleStops(scale) {
 const start=Number(scale.start.replace(',','.')),end=Number(scale.end.replace(',','.'));
 return Array.from({length:scale.count+1},(_,i)=>({
  label:i%scale.labelEvery===0?String(Math.round((start+(end-start)*i/scale.count)*1000)/1000).replace('.',','):null,
  pointer:i===scale.mark
 }));
}
