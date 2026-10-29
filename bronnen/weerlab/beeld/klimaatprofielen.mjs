// Illustratieve ecotonen, geen berekend ecosysteem en geen universele hoogtegrenzen.
// Alleen dit gematigde voorbeeld is uitgewerkt. A4 kan een ander profiel leveren.
export const GEMATIGD = Object.freeze({
  id:'gematigd-maritiem', naam:'Gematigd berglandschap · zomer',
  reliefAsset:'relief-gematigd',vegetatieAsset:'begroeiing-atlas',bodemAsset:'bodem',
  bron:'Schematisch voorbeeld; grenzen verschillen per regio, expositie en seizoen.',
  zones:Object.freeze([
    {id:'loofbos',midden:200,breedte:620,dichtheid:.72,soorten:[0,1,0,1,4]},
    {id:'gemengd',midden:950,breedte:650,dichtheid:.82,soorten:[0,1,2,3]},
    {id:'naaldbos',midden:1600,breedte:530,dichtheid:.83,soorten:[2,2,3]},
    {id:'subalpien',midden:2100,breedte:420,dichtheid:.46,soorten:[4,4,5,2]},
    {id:'alpien',midden:2800,breedte:650,dichtheid:.16,soorten:[5,6]}
  ].map(z=>Object.freeze({...z,soorten:Object.freeze(z.soorten)}))),
  bodem:[126,119,92], water:[41,125,153], kust:[214,201,160]
});
export function zoneMengsel(hoogte,profiel=GEMATIGD) {
  const gewichten=profiel.zones.map(z=>Math.exp(-.5*((hoogte-z.midden)/z.breedte)**2));
  const som=gewichten.reduce((a,b)=>a+b,0);
  return gewichten.map((w,i)=>({zone:profiel.zones[i],gewicht:w/som}));
}
export function vegetatieKeuze(hoogte,helling,toeval,profiel=GEMATIGD) {
  const mix=zoneMengsel(hoogte,profiel);
  let t=toeval,zone=mix.at(-1).zone;
  for(const m of mix){t-=m.gewicht;if(t<=0){zone=m.zone;break;}}
  // Bomen verdwijnen op steile rotsen; ecotonen blijven gemengd.
  const dichtheid=zone.dichtheid*Math.max(.04,1-helling*.72);
  return {zone:zone.id,dichtheid,soorten:zone.soorten};
}
