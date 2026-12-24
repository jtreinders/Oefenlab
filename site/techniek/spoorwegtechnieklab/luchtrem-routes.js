// Functionele principedoorsnede (geen fabrikant- of onderhoudsschema).
// Dezelfde punten geven zowel luchtkanaal als animatie aan.
export const rijtuigen = [177,310,443,576];
export const UITLAAT = '#b6461c';
export const waardeKlein = 0.007; // alleen voor zichtbaarheid, geen ventieldrempel
const vertaal = (x,points)=>points.map(([dx,y])=>[x+dx,y]);
export function luchtremRoutes(x){
  const main=vertaal(x,[[0,105],[0,155]]);
  const tank=vertaal(x,[[23,177],[45,177]]);
  const cylinder=vertaal(x,[[0,201],[0,251],[-5,251],[-5,268]]);
  const exhaust=vertaal(x,[[-16,186],[-36,186],[-36,225]]);
  const laden=vertaal(x,[[0,155],[0,164],[10,164],[10,177],[23,177]]);
  const remmen=vertaal(x,[[23,177],[8,177],[8,194],[0,201]]);
  const lossen=vertaal(x,[[0,201],[-6,186],[-16,186]]);
  return {main,tank,cylinder,exhaust,laden,remmen,lossen};
}
const join=(...paths)=>paths.flatMap((p,i)=>i?p.slice(1):p);
const terug=points=>[...points].reverse();
// Elk traject begint en eindigt in een echte kamer of de buitenlucht.
export function luchtremStroompaden(x,flows){
  const r=luchtremRoutes(x), result=[];
  if(flows.laden>waardeKlein)result.push({soort:'laden',pad:join(r.main,r.laden,r.tank)});
  if(flows.remmen>waardeKlein)result.push({soort:'remmen',pad:join(terug(r.tank),r.remmen,r.cylinder)});
  if(flows.lossen>waardeKlein)result.push({soort:'lossen',pad:join(terug(r.cylinder),r.lossen,r.exhaust)});
  return result;
}
