function groepen(v) {
  const getallen=v.prompt.match(/\d+/g).map(Number);
  let aantal,per;
  if (v.variant==='bouw-groepen' || v.tier===1) [aantal,per]=getallen;
  else if (v.tier===2) [per,aantal]=getallen;
  else if (v.tier===5) {
    aantal=getallen[1]+1;
    per=getallen[0]/getallen[1];
  } else {
    aantal=getallen[1];
    per=getallen[0]/aantal;
  }
  return {groepen:aantal,per,totaal:aantal*per,...(v.tier===4&&v.variant==='bouw-rechthoek'?{extra:aantal}:{})};
}
const cent = s => {
  const [heel,rest='']=s.replace('€ ','').split(',');
  return Number(heel)*100+Number(rest.padEnd(2,'0'));
};
function prijs(v) {
  const [a,b]=v.visual.tafels[0].rows;
  const aanbied=v.variant==='voorwaardelijk-aanbod';
  const [,grens,korting]=aanbied?/Vanaf (\d+) zakken (\d+) cent/.exec(a[3]):[];
  const aantal=aanbied?Number(v.prompt.match(/koopt (\d+)/)[1]):0;
  const discount=aanbied&&aantal>=Number(grens);
  const x=10*(cent(a[2])-(discount?Number(korting):0));
  const y=10*cent(b[2]);
  const verschil=x*b[1]-y*a[1];
  return {a:`${x}/${a[1]}`,b:`${y}/${b[1]}`,winkel:verschil===0?'Even duur':verschil<0?'A':'B',
    ...(aanbied?{korting:discount?'Ja':'Nee'}:{})};
}

function betalen(v) {
  const [prijs,ontvangen]=v.visual.tafels[0].rows.map(([,geld])=>cent(geld));
  const eind=v.tier===5?Array.from({length:5},(_,i)=>prijs+i-2).find(n=>n%5===0):prijs;
  return {...(v.tier===5?{afgerond:`${eind}/100`}:{}),
    ...(v.variant==='wisselgeld'?{wissel:`${ontvangen-eind}/100`}:{hele:(eind-eind%100)/100,cent:eind%100})};
}

function centrum(v) {
  const n=v.visual.tafels[0].rows.map(([,waarde])=>waarde);
  if (v.variant==='mediaan') {
    n.sort((a,b)=>a-b);
    const rechts=n[n.length>>1];
    const links=n[(n.length-1)>>1];
    return {links,...(n.length%2?{}:{rechts}),mediaan:(links+rechts)/2};
  }
  const frequenties=new Map();
  for(const getal of n) frequenties.set(getal,(frequenties.get(getal)??0)+1);
  const max=Math.max(...frequenties.values());
  const modi=[...frequenties].filter(([,f])=>f===max).map(([waarde])=>waarde).sort((a,b)=>a-b);
  return {modus:max===1?'Geen modus':String(modi[0]),...(modi.length===2?{tweede:modi[1]}:{})};
}

export function orakel(v) {
  switch(v.id) {
    case 'rk.g.010':return groepen(v);
    case 'rk.v.023':return prijs(v);
    case 'rk.m.023':return betalen(v);
    case 'rk.b.028':return centrum(v);
    default:throw Error('Onbekende kandidaat');
  }
}
