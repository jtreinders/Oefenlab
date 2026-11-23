// Onafhankelijk rekenorakel. Leest alleen de openbare tekst, labels en opties.
// Gehele kruisproducten en onvereenvoudigde breuken volstaan.
const read=value=>{
 const s=String(value).replace(',','.');
 if(s.includes(' ')){
  const [whole,fraction]=s.split(' ');
  const [n,d]=read(fraction);
  return [BigInt(whole)*d+n,d];
 }
 if(s.includes('/'))return s.split('/').map(BigInt);
 const [whole,decimals='']=s.split('.');
 return [BigInt(whole+decimals),10n**BigInt(decimals.length)];
};
const equal=([a,b],[c,d])=>a*d===c*b;
const minus=([a,b],[c,d])=>[a*d-b*c,b*d];
const plus=([a,b],[c,d])=>[a*d+b*c,b*d];
const times=([a,b],[c,d])=>[a*c,b*d];
const over=([a,b],[c,d])=>[a*d,b*c];
const print=([n,d])=>`${n}/${d}`;

export function lineModel(view){
 const {labels,intervals}=view.data.placementLine;
 const target=read(/^Plaats (.+?) op de getallenlijn\./.exec(view.prompt)[1]);
 const left=read(labels[0]),right=read(labels[intervals]);
 const step=over(minus(right,left),[BigInt(intervals),1n]);
 const grid=Array.from({length:intervals+1},(_,index)=>plus(left,times(step,[BigInt(index),1n])));
 const matches=grid.flatMap((value,index)=>equal(value,target)?[index]:[]);
 if(matches.length!==1)throw Error('De breukwaarde hoort op precies één roosterpunt.');
 return {tick:matches[0],step:print(step),target,grid};
}

export function solve(view){
 if(view.data.placementLine){
  const {tick,step,target}=lineModel(view);
  return view.data.fields.map(field=>{
   if(field.id==='position')return String(tick);
   if(field.id==='step')return step;
   return field.options.find(option=>equal(read(option.label),target)).value;
  });
 }
 const begin=read(/Beginhoeveelheid (\S+) (?:liter|meter)\./.exec(view.prompt)[1]);
 const endMatch=/Eindhoeveelheid (\S+) (?:liter|meter)\./.exec(view.prompt);
 const factor=endMatch?null:read(/Schaalfactor (\S+)\./.exec(view.prompt)[1]);
 const end=endMatch?read(endMatch[1]):times(begin,factor);
 const direction=end[0]*begin[1]-begin[0]*end[1];
 return view.data.fields.map(field=>{
  switch(field.id){
   case 'end':return print(end);
   case 'factor':return print(over(end,begin));
   case 'inverse':return print(over(begin,end));
   case 'difference':return print(minus(end,begin));
   case 'direction':return field.options.find(option=>option.label.endsWith(direction<0n?'wordt kleiner':direction>0n?'wordt groter':'blijft gelijk')).value;
   case 'assessment':{
    if(view.prompt.includes(' telt '))return field.options.find(option=>option.label==='Vermenigvuldig met de factor').value;
    const [shown]=/krijgt (\S+) (?:liter|meter)\./.exec(view.prompt).slice(1);
    if(!equal(read(shown),over(begin,factor))||equal(read(shown),end))throw Error('De getoonde deelfout moet een andere uitkomst geven.');
    return field.options.find(option=>option.label==='Sam gebruikt de omgekeerde factor').value;
   }
   default:throw Error('Onbekend antwoordveld: '+field.id);
  }
 });
}
