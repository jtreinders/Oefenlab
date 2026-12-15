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
 const omreken={mm:0.001,cm:0.01,m:1,km:1000,mg:0.001,g:1,kg:1000,ton:1000000,mL:1,cL:10,L:1000,'m³':1000000};
 if(q.data.fields.some(field=>field.id==='grootheid')){
  const [,grootheid,contextEenheid]=[
   ['deur','lengte','m'],['tafel','lengte','cm'],['fles','massa','kg'],
   ['kan','inhoud','mL'],['gang','lengte','m'],['mand','massa','g'],
  ].find(([object])=>q.prompt.includes('onderzoekt een '+object));
  const meting=q.prompt.match(/Je meet ([\d,]+) (\S+)\. In het formulier staat al (\d+)/);
  if(!meting)return {grootheid,eenheid:contextEenheid};
  const [,a,eenheid,b]=meting;
  const opties=q.data.fields.find(f=>f.id==='eenheid').options;
  return {grootheid,eenheid:opties.find(o=>Math.abs(getal(a)*omreken[eenheid]-Number(b)*omreken[o])<1e-8)};
 }
 const opties=q.data.fields[0].options;
 const schatting=q.prompt.match(/van ([\d,]+) (\S+)\. Er passen ongeveer ([\d,]+)/);
 if(schatting){
  const [,maat,eenheid,aantal]=schatting;
  const verwacht=getal(maat)*omreken[eenheid]*getal(aantal);
  return {keuze:opties.find(s=>{
   const [getalTekst,optieEenheid]=s.split(' ');
   return Math.abs(getal(getalTekst)*omreken[optieEenheid]-verwacht)<1e-8;
  })};
 }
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
