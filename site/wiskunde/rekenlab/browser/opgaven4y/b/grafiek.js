// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export function punten(waarden,tier,trek){
 const xStep=tier<=2?1:trek(2,[1,1,3,4,5][tier-1]);
 const start=tier>=4?trek(-3,3):0;
 return waarden.map((y,i)=>({x:start+i*xStep,y}));
}

export function grafiek(punten){
 const y=punten.map(punt=>punt.y);
 return {
  soort:'grafiek',punten,
  lijnen:{xMin:punten[0].x,xMax:punten.at(-1).x,yMin:Math.min(...y)-1,yMax:Math.max(...y)+1},
  xStep:punten[1].x-punten[0].x,
 };
}

export function heuvels(tier,trek){
 const basis=trek(tier>=3?-7:0,5);
 const hoogte=trek(1,tier+1);
 return [basis,basis+hoogte,basis-hoogte,basis,basis+hoogte+1,basis+1];
}
