export const faults = ['geen','diode-open','diode-kort','transistor-open','transistor-kort','condensator-klein','condensator-lek'];

export function circuit(fault='geen') {
  const capacity = fault==='condensator-klein' ? 10e-6 : 100e-6;
  const drop = fault==='diode-kort' ? 0 : .7;
  const source = 5-drop;
  const ohm = 1000, discharge = 220, leak = 1500;
  let voltage=0;
  return Array.from({length:301},(_,i)=>{
    const x=i*.002, command=x>=.25 && x<.40;
    const transistor=fault==='transistor-kort'||command&&fault!=='transistor-open';
    const on=fault!=='diode-open';
    const incoming=on ? (source-voltage)/ohm : 0;
    const outgoing=transistor ? voltage/discharge : 0;
    const conductance=+on/ohm+ +transistor/discharge+(fault==='condensator-lek'?1/leak:0);
    const equilibrium=conductance ? (+on*source/ohm)/conductance : voltage;
    const row={x,voltage,command:command?5:0,incoming,outgoing,transistor,
      forward:on?drop:5-voltage,charging:incoming-outgoing-(fault==='condensator-lek'?voltage/leak:0)};
    voltage=equilibrium+(voltage-equilibrium)*Math.exp(-.002*conductance/capacity);
    return row;
  });
}
