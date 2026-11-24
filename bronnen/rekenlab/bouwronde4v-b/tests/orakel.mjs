function exact(v) {
  const [[n,d]]=v.visual.tafels[0].rows;
  const q=n/d;
  if(v.variant==='deelstap') {
    const stap=Math.max(...v.velden[0].options.map(Number).filter(a=>a<=n&&a%d===0));
    if (!(stap > 0 && stap < n)) throw Error('Beide deelstappen moeten een positief deel van het deeltal bevatten.');
    return {begin:String(stap),over:n-stap,'quotiënt':q};
  }
  const goed=v.velden[0].options.filter(o=>o.match(/\d+/g).map(Number).reduce((a,b)=>a+b,0)===q);
  return goed.map(indeling=>{
    const [a,b]=indeling.match(/\d+/g).map(Number);
    return {indeling,a:a*d,b:b*d,'quotiënt':q};
  });
}

function driehoek(v) {
  const model=v.visual;
  function zijden(punten,letters) {
    return Object.fromEntries(punten.map(([x,y],i)=>{
      const [u,w]=punten[(i+1)%3];
      return [letters[i]+letters[(i+1)%3],Math.sqrt((x-u)**2+(y-w)**2)];
    }));
  }
  const l=zijden(model.links,model.letters);
  const r=zijden(model.rechts,model.rechtsLetters);
  const factor=Math.max(...Object.values(r))/Math.max(...Object.values(l));
  if(v.variant==='overeenkomstige-zijde'){
    const naam=v.prompt.match(/bij ([A-C]{2}) in/)[1];
    const [zijde,lengte]=Object.entries(r).find(([,maat])=>maat/factor===l[naam]);
    return {zijde,lengte};
  }
  const naam=v.prompt.match(/bereken daarmee ([A-F]{2})/i)[1];
  const terug=naam in l;
  return {factor:terug?1/factor:factor,lengte:terug?l[naam]:r[naam]};
}

function kaart(v) {
  const { start, noord:[nx,ny], maat, doelen }=v.visual;
  const richt={noord:[nx,ny],oost:[-ny,nx],zuid:[-nx,-ny],west:[ny,-nx]};
  const lees=tekst=>[...tekst.matchAll(/(\d+) vak(?:ken)? (noord|oost|zuid|west)/g)].map(([,n,richting])=>[Number(n),richting]);
  const einde=stappen=>stappen.reduce(([a,b],[n,wind])=>[a+n*richt[wind][0],b+n*richt[wind][1]],start);
  const afstand=stappen=>stappen.reduce((t,[n])=>t+n*maat,0);
  const bij=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  if(v.variant==='route-volgen'){
    const stappen=lees(v.prompt);
    return {doel:doelen.find(d=>bij(d.punt,einde(stappen))).naam,meters:afstand(stappen)};
  }
  const naam=v.prompt.match(/route naar (\w+)/)[1];
  const doel=doelen.find(d=>d.naam===naam).punt;
  const opties=v.velden[0].options.map(route=>({route,stappen:lees(route)}));
  const geschikte=opties.filter(o=>bij(einde(o.stappen),doel)).sort((a,b)=>afstand(a.stappen)-afstand(b.stappen));
  return {route:geschikte[0].route,meters:afstand(geschikte[0].stappen)};
}

function coord(v) {
  const {x,y,punten}=v.visual;
  const items=punten.map(({plek:[a,b]})=>[x[a],y[b]]);
  const nl=n=>String(n).replace('.',',');
  if(items.length===1)return {x:items[0][0],y:items[0][1]};
  return {paar:`(${nl(items[0][0])}; ${nl(items[0][1])})`,x:items[1][0],y:items[1][1]};
}

export function oplossingen(v) {
  switch(v.id){
    case 'rk.g.014': return [exact(v)].flat();
    case 'rk.v.020':return [driehoek(v)];
    case 'rk.m.033':return [kaart(v)];
    case 'rk.b.006':return [coord(v)];
    default:throw Error('Onbekende kandidaat');
  }
}
