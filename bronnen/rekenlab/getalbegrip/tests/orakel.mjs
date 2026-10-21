// Onafhankelijk orakel: rekent uit de opgavetekst of uit de zichtbare gegevens.
// Gebruikt geen code uit de generatoren (geen getalnaam(), rondAf(), plaatsen of answer).
const NBSP=/ /g;
export const getallenUit=s=>(s.match(/\d{1,3}(?: \d{3})+|\d+/g)||[]).map(x=>Number(x.replace(NBSP,'')));

// Eigen ontleder voor Nederlandse getalnamen (langste-woorddeel-eerst).
const lex=[['nul',0],['één',1],['een',1],['twee',2],['drie',3],['vier',4],['vijf',5],['zes',6],['zeven',7],['acht',8],['negen',9],
 ['tien',10],['elf',11],['twaalf',12],['dertien',13],['veertien',14],['vijftien',15],['zestien',16],['zeventien',17],['achttien',18],['negentien',19],
 ['twintig',20],['dertig',30],['veertig',40],['vijftig',50],['zestig',60],['zeventig',70],['tachtig',80],['negentig',90],
 ['honderd','H'],['duizend','D'],['miljoen','M'],['miljard','G'],['ën','+'],['en','+']].sort((a,b)=>b[0].length-a[0].length);
export function leesNaam(text){
 const s=text.replace(/\s+/g,'');let i=0;const tokens=[];
 while(i<s.length){const hit=lex.find(([w])=>s.startsWith(w,i));if(!hit)throw Error('Onbekend woorddeel in '+text+' bij '+s.slice(i));tokens.push(hit[1]);i+=hit[0].length;}
 let result=0,section=0,cur=0;
 for(let t=0;t<tokens.length;t++){
  const x=tokens[t];
  if(typeof x==='number'){if(tokens[t+1]==='+'){const ten=tokens[t+2];if(typeof ten!=='number'||ten<20||ten%10)throw Error('Ongeldige -en-');cur+=x+ten;t+=2;}else cur+=x;}
  else if(x==='H')cur=(cur||1)*100;
  else if(x==='D'){section+=(cur||1)*1000;cur=0;}
  else if(x==='M'){result+=(section+cur||1)*1e6;section=cur=0;}
  else if(x==='G'){result+=(section+cur||1)*1e9;section=cur=0;}
  else throw Error('Losse -en- in '+text);
 }
 return result+section+cur;
}

const plaatsMacht={eenheid:0,eenheden:0,tiental:1,tientallen:1,honderdtal:2,honderdtallen:2,duizendtal:3,duizendtallen:3,tienduizendtal:4,tienduizendtallen:4,honderdduizendtal:5,honderdduizendtallen:5,miljoen:6,miljoenen:6};
const rond=(n,P)=>{const rest=((n%P)+P)%P;return rest*2>=P?n-rest+P:n-rest;};
const kleinsteNaar=(X,P)=>{let lo=X-P,hi=X;while(lo<hi){const m=Math.floor((lo+hi)/2);if(rond(m,P)>=X)hi=m;else lo=m+1;}return lo;};
const optie=(q,pred)=>{const hits=q.data.options.filter(pred);if(hits.length!==1)throw Error(`Niet precies één juiste optie (${hits.length}): ${q.prompt}`);return hits[0].value;};

export function orakel(q){
 const p=q.prompt,id=q.skillId,v=q.variant,nums=getallenUit(p);
 if(id==='rk.g.002'){
  if(v==='naar-naam'){const n=nums[0];return optie(q,o=>leesNaam(o.label)===n);}
  if(!p.includes(q.data.words))throw Error('Getalnaam staat niet in de opgave');
  return String(leesNaam(q.data.words));
 }
 if(id==='rk.g.003'){
  let m=/het cijfer (\d) in ([\d ]+)\?/.exec(p);
  if(m){const s=m[2].replace(NBSP,''),idx=s.indexOf(m[1]);if(s.indexOf(m[1],idx+1)!==-1)throw Error('Cijfer niet uniek');const k=s.length-1-idx;
   if(v==='cijferwaarde')return String(Number(m[1])*10**k);
   return optie(q,o=>plaatsMacht[o.label]===k);}
  m=/^Welk getal is (.+)\?/.exec(p);
  if(m)return String([...m[1].matchAll(/(\d+) ([a-z]+)/g)].reduce((t,[,c,w])=>{if(!(w in plaatsMacht))throw Error(w);return t+Number(c)*10**plaatsMacht[w];},0));
  m=/^Vul in: ([\d ]+) = (.+)$/.exec(p);
  if(m){const n=Number(m[1].replace(NBSP,''));return String(n-getallenUit(m[2]).reduce((a,b)=>a+b,0));}
  m=/^Hoeveel ([a-z]+) zitten er in totaal in ([\d ]+)\?/.exec(p);
  if(m)return String(Math.floor(Number(m[2].replace(NBSP,''))/10**plaatsMacht[m[1]]));
  throw Error('Onbekende plaatswaardeopgave: '+p);
 }
 if(id==='rk.g.004'){
  if(v==='vergelijken'){const [a,b]=nums;return a<b?'<':a>b?'>':'=';}
  if(v==='ordenen'){const xs=getallenUit(p.split(' van ')[0]),up=p.includes('van klein naar groot');xs.sort((a,b)=>up?a-b:b-a);return xs.join(';');}
  if(v==='kiezen'){const xs=getallenUit(p.split('?')[0]);return String(p.includes('grootst')?Math.max(...xs):Math.min(...xs));}
  const rows=[...p.matchAll(/([A-Za-z0-9 ]+?): ([\d ]+)/g)].map(([,name,x])=>({name:name.trim(),x:Number(x.replace(NBSP,''))}));
  const xs=rows.map(r=>r.x),t=p.includes('de meeste')?Math.max(...xs):Math.min(...xs);
  return optie(q,o=>o.label===rows.find(r=>r.x===t).name);
 }
 if(id==='rk.g.005'){
  if(v==='midden'){const [a,b]=nums;return String((a+b)/2);}
  const known=Object.entries(q.data.labels).filter(([,x])=>x!=='?').map(([i,x])=>[Number(i),x]);
  const [[i1,v1],[i2,v2]]=known,step=(v2-v1)/(i2-i1);
  if(!Number.isInteger(step))throw Error('Stap is geen geheel getal');
  if(v==='positie')return String(v1+(q.data.marker-i1)*step);
  if(v==='ontbrekend'){const k=Number(Object.entries(q.data.labels).find(([,x])=>x==='?')[0]);return String(v1+(k-i1)*step);}
  const target=nums[0],k=(target-v1)/step+i1;
  return optie(q,o=>Number(Object.entries(q.data.letters).find(([,c])=>c===o.value)[0])===k);
 }
 if(id==='rk.g.006'){
  const w=[...p.matchAll(/\bop ([a-z]+)/g)].map(m=>m[1]).find(x=>x in plaatsMacht),P=10**plaatsMacht[w];
  if(v==='afronden'||v==='context')return String(rond(nums[0],P));
  if(v==='grens'){const X=nums.at(-1);return String(p.includes('kleinste')?kleinsteNaar(X,P):kleinsteNaar(X+P,P)-1);}
  const X=nums[0];return optie(q,o=>rond(Number(o.label.replace(NBSP,'')),P)===X);
 }
 throw Error('Onbekende vaardigheid '+id);
}
