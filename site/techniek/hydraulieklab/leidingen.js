// Geometrie van het schema: getekende kanalen en stromingsdeeltjes delen de punten.
export const PORT = Object.freeze({P:[194,294],T:[218,294],A:[194,250],B:[218,250]});
export const LEIDINGEN = Object.freeze({
  zuig:[[110,374],[110,348]],
  P:[[110,312],[110,306],[135,306],[160,306],[194,306],PORT.P],
  A:[PORT.A,[194,228],[210,228],[212,222],[218,220],[224,222],[226,228],[340,228],[340,296],[350,296]],
  B:[PORT.B,[218,210],[340,210],[340,172],[350,172]],
  T:[PORT.T,[218,327],[218,374]],
  drukA:[PORT.P,PORT.A],
  retourB:[PORT.B,PORT.T],
  drukB:[PORT.P,PORT.B],
  retourA:[PORT.A,PORT.T],
  midden:[PORT.P,[194,280],[218,280],PORT.T],
  overdrukIn:[[160,306],[160,318]],
  overdrukDoor:[[160,318],[160,348]],
  overdrukUit:[[160,348],[160,374]],
  manometer:[[110,306],[40,306],[40,232]]
});
const om=(s)=>LEIDINGEN[s].slice().reverse();
const verbind=(...stukken)=>stukken.reduce((res,stuk)=>{
  const laatste=res.at(-1),eerste=stuk[0];
  if(laatste&&(laatste[0]!==eerste[0]||laatste[1]!==eerste[1]))throw new Error('Losse leidingverbinding');
  return res.concat(laatste?stuk.slice(1):stuk);
},[]);
/** binnen: eigen kanalen (zelfde begin- en eindpunt) als de onderdelen als doorsnede getekend zijn. */
export function stroomroutes(stand,overdruk=false,binnen=null){
  const l=binnen?{...LEIDINGEN,...binnen}:LEIDINGEN;
  const zuig={id:'zuig',punten:l.zuig,kleur:'olie'};
  if(stand==='midden')return [zuig,{id:'midden',punten:verbind(l.P,l.midden,l.T),kleur:'retour'}];
  if(overdruk)return [zuig,{id:'overdruk',punten:verbind(l.P.slice(0,4),l.overdrukIn,l.overdrukDoor),kleur:'druk'},{id:'overdrukretour',punten:l.overdrukUit,kleur:'retour'}];
  if(stand==='uit')return [zuig,{id:'heffen',punten:verbind(l.P,l.drukA,l.A),kleur:'druk'},{id:'retourB',punten:verbind(om('B'),l.retourB,l.T),kleur:'retour'}];
  return [zuig,{id:'zakken',punten:verbind(l.P,l.drukB,l.B),kleur:'druk'},{id:'retourA',punten:verbind(om('A'),l.retourA,l.T),kleur:'retour'}];
}
