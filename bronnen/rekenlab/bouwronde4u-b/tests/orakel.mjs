const stap = (a,b) => a.map((n,i)=>n+b[i]);
const min = v => v.map(n=>-n);
const id = p => p.join(',');

// Vouw langs gedeelde randen en toets de incidentie van de fysieke
// kubushoeken. De maker gebruikt alleen vlaknormalen.
function sluitKubus(cellen) {
  const kaart = new Set(cellen.map(id));
  const hoekpunten = new Map();
  const vlakken = new Set();
  const gezien = new Set();
  function vouw(x,y,p,u,v,n) {
    if (gezien.has(id([x,y]))) return;
    gezien.add(id([x,y]));
    const vlak = [p,stap(p,u),stap(p,v),stap(stap(p,u),v)];
    for (const hoek of vlak) {
      const key = id(hoek);
      hoekpunten.set(key, (hoekpunten.get(key)??0)+1);
    }
    vlakken.add(vlak.map(id).sort().join('|'));
    const buren = [
      [x+1,y,stap(p,u),n,v,min(u)], [x-1,y,stap(p,n),min(n),v,u],
      [x,y+1,stap(p,v),u,n,min(v)], [x,y-1,stap(p,n),u,min(n),v],
    ];
    for (const [rx,ry,...stand] of buren) if (kaart.has(id([rx,ry]))) vouw(rx,ry,...stand);
  }
  vouw(...cellen[0],[0,0,0],[1,0,0],[0,1,0],[0,0,1]);
  return vlakken.size===6 && hoekpunten.size===8 && [...hoekpunten.values()].every(frequentie=>frequentie===3);
}

function ruimtelijk(vraag) {
  if (vraag.variant === 'uitslag') {
    const geldig = vraag.visual.opties.filter(optie=>sluitKubus(optie.cellen));
    if (geldig.length!==1) throw Error('Verwacht één vouwbaar net');
    return {net:geldig[0].id};
  }
  return Object.fromEntries(vraag.visual.plan.flatMap((rij,i)=>rij.map((a,j)=>[`r${i+1}k${j+1}`,a])));
}

function verwacht(vraag) {
  const {rows} = vraag.visual.tafels[0];
  if (vraag.variant==='verwacht-aantal') {
    const [[kans,worpen]]=rows;
    const [deel,alles]=kans.split('/').map(Number);
    let gunstig = 0;
    for(let i=0;i<worpen;i++) gunstig += deel;
    return {aantal:`${gunstig}/${alles}`,zeker:'Nee'};
  }
  const alle = rows.flatMap(([n,cent], i)=>Array.from({length:n},()=>({i,cent})));
  const bijdragen = rows.map((_,i)=>alle.reduce((som,x)=>som+(x.i===i?x.cent:0),0));
  const totaal = alle.reduce((som,{cent})=>som+cent-vraag.visual.kosten,0);
  return { ...Object.fromEntries(bijdragen.map((n,i)=>[`bijdrage${i+1}`,`${n}/${alle.length}`])),
    opbrengst:`${totaal}/${alle.length}`,...(rows.length>2?{zeker:'Nee'}:{})};
}

function bereik(vraag) {
  const [,kenmerk,groep] = /antwoorden over (.+) bij ([^.]+)\./.exec(vraag.prompt);
  const {rows} = vraag.visual.tafels[0];
  if (vraag.variant==='tellen-in-context') return {groep,aantal:rows.reduce((som,[,n])=>som+n,0)};
  const meest = [...rows].sort((a,b)=>b[1]-a[1])[0][0];
  return {conclusie:`Bij ${groep} is ${meest} het vaakst genoemd.`,kern:kenmerk};
}

export function orakel(vraag) {
  switch (vraag.id) {
    case 'rk.m.032': return ruimtelijk(vraag);
    case 'rk.b.032': return verwacht(vraag);
    case 'rk.b.039': return bereik(vraag);
    default: throw Error('Onbekend ontwerpdoel');
  }
}
