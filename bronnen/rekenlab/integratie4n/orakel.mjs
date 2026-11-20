// Rekent met de getoonde strook, vraagtekst en labels. Geen runtime-imports.
function whole(q){
 const {wholes,widths,marks}=q.data.visual;
 const ordered=[...wholes].sort((a,b)=>a.end-b.end);
 const [short,long]=ordered;
 const size=frame=>widths.slice(0,frame.end);
 const even=frame=>size(frame).every(width=>width===widths[0]);
 const prompt=q.prompt;
 let selected;
 if(/doorgetrokken|gestreepte/.test(prompt))selected=wholes.find(frame=>frame.code===(prompt.includes('doorgetrokken')?1:2));
 else if(prompt.includes('andere geheel'))selected=wholes.find(frame=>frame.code!==Number(/Geheel (\d+)/.exec(prompt)[1]));
 else if(prompt.includes('enige geheel'))selected=wholes.find(even);
 else selected=/meeste|lange|laatst|buitenste|van rechts/.test(prompt)?long:short;
 const count=frame=>marks.slice(0,frame.end).filter(Boolean).length;
 const values=[selected.code,even(selected)?1:2,even(selected)?count(selected):'',even(selected)?selected.end:'',even(selected)?'':1];
 if(q.tier===4&&q.variant==='redeneren')values.push(count(selected)/selected.end<count(short===selected?long:short)/(short===selected?long:short).end?1:2);
 if(q.tier===5&&q.variant==='redeneren')values.push(count(short===selected?long:short));
 return values.map(String);
}

function division(q){
 const text=q.prompt;
 let [bars,pupils]=(/(\d+)\/(\d+)/.exec(text)?.slice(1)??[
  /(?:Verdeel|delen|zijn) (\d+) gelijke repen/.exec(text)[1],
  /(\d+) leerlingen/.exec(text)[1]
 ]).map(Number);
 let prior;
 if(q.variant==='deelverhaal'&&q.tier===3)bars-=Number(/Leg er (\d+)/.exec(text)[1]);
 if(q.tier===4){
  if(q.variant==='breukstreep')bars++;
  else{prior=bars;bars--;}
 }
 const labels=q.data.labels;
 const role=(label,meaning)=>Number(new RegExp('(\\d) = aantal '+meaning).exec(label)[1]);
 return labels.map((label,i)=>{
  if(i===0)return String(bars);
  if(i===1)return String(pupils);
  if(i===2)return String(role(label,'repen'));
  if(i===3)return String(role(label,'leerlingen'));
  if(label.includes('deelverhaal'))return new RegExp('(\\d): '+bars+' repen voor '+pupils+' leerlingen').exec(text)[1];
  if(label.includes('verlies'))return `${prior}/${pupils}`;
  if(label.includes('halve'))return `${2*bars}/${pupils}`;
  return `${bars}/${pupils}`;
 });
}

export const solve=q=>q.skillId==='rk.g.024'?whole(q):division(q);
