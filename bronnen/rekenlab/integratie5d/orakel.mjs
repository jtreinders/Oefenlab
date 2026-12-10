// Los op vanuit de leerlingtekst, opties en zichtbare schaalgegevens.
export function oplossing(q) {
 const getal = s => Number(s.replace(',','.'));
 if(q.skillId==='rk.m.008'){
  const s=q.data.meetbeeld.schaal;
  const eind=getal(s.end);
  const stap=s.stap?getal(s.stap):(eind-getal(s.start))/s.count;
  const begin=eind-stap*s.count;
  const waarde=q.variant==='schaalstap'?stap:q.variant==='startwaarde'?begin:begin+s.mark*stap;
  return {waarde:String(Number(waarde.toFixed(3))).replace('.',',')};
 }
 if(q.data.fields.some(field=>field.id==='grootheid')){
  const [,grootheid,eenheid]=[
   ['deur','lengte','m'],['tafel','lengte','cm'],['fles','massa','kg'],
   ['kan','inhoud','mL'],['gang','lengte','m'],['mand','massa','g'],
  ].find(([object])=>q.prompt.includes('onderzoekt een '+object));
  return {grootheid,eenheid};
 }
 const opties=q.data.fields[0].options;
 if(q.variant==='grootteorde'){
  const [,maat,aantal]=q.prompt.match(/van ([\d,]+) \S+\. Je schat de totale maat op ongeveer ([\d,]+) keer/);
  return {keuze:opties.find(s=>Math.abs(getal(s.split(' ')[0])-getal(maat)*getal(aantal))<1e-8)};
 }
 if(q.prompt.includes('gemeten waarde')){
  const eenheid=[['deur','m'],['tafel','cm'],['fles','kg'],['kan','mL'],['gang','m'],['mand','g']].find(([object])=>q.prompt.includes('onderzoekt een '+object))[1];
  return {keuze:eenheid};
 }
 const grootheid=/zwaar/.test(q.prompt)?'massa':/water erin past/.test(q.prompt)?'inhoud':'lengte';
 const eenheden={lengte:/\b(cm|m)$/,massa:/\b(g|kg)$/,inhoud:/\bmL$/};
 return {keuze:q.variant==='grootheid'?grootheid:opties.find(s=>eenheden[grootheid].test(s))};
}
