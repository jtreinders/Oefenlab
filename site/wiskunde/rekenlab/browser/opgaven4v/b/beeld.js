// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { maakTabellen } from '../../opgaven4s/a/beeld.js';

const ns='http://www.w3.org/2000/svg';
const svg=(tag,attrs,tekst)=>{
  const node=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
  if(tekst!==undefined)node.textContent=tekst;
  return node;
};
const tekenvlak=viewBox=>svg('svg',{viewBox,'aria-hidden':'true',class:'figuur4v'});
const label=(x,y,inhoud,klasse='label4v')=>svg('text',{x,y,class:klasse},inhoud);
const lijn=(p,q,klasse)=>svg('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],class:klasse});
const tekst=inhoud=>Object.assign(document.createElement('p'),{textContent:inhoud});
const nl=n=>String(n).replace('.',',');

function driehoeken(v){
  const beeld=tekenvlak('0 0 360 200');
  const schaal=125/Math.max(...[v.links,v.rechts].flatMap(p=>[0,1].map(i=>Math.max(...p.map(p=>p[i]))-Math.min(...p.map(p=>p[i])))));
  for(const [set,letters,midden] of [[v.links,v.letters,88],[v.rechts,v.rechtsLetters,272]]){
    const basis=[0,1].map(i=>(Math.max(...set.map(p=>p[i]))+Math.min(...set.map(p=>p[i])))/2);
    const punten=set.map(([x,y])=>[midden+(x-basis[0])*schaal,100+(y-basis[1])*schaal]);
    beeld.append(svg('polygon',{points:punten.map(p=>p.join(',')).join(' '),class:'driehoek'}));
    for(const [i,[x,y]] of punten.entries()){
      const dx=x<midden?-12:12;
      const dy=y<100?-8:13;
      beeld.append(label(x+dx,y+dy,letters[i]));
    }
  }
  const maten=[v.lijnLinks,v.lijnRechts].map(lijst=>lijst.map(([naam,maat])=>`${naam} = ${nl(maat)} cm`).join(', '));
  const hoekData=[[v.links,v.letters],[v.rechts,v.rechtsLetters]].map(([punten,letters])=>{
    const [a,b,c]=punten;
    const kort=Math.hypot(b[0]-a[0],b[1]-a[1])<Math.hypot(c[0]-a[0],c[1]-a[1]) ? b : c;
    const index=punten.indexOf(kort);
    return `${letters[0]} is de rechte hoek. ${letters[0]}${letters[index]} is de kortste rechthoekszijde.`;
  });
  return [beeld,tekst(maten.join('. ')+'.'),tekst(hoekData.join(' '))];
}

function kaart(v){
  const beeld=tekenvlak('0 0 410 320');
  const pos=([x,y])=>[32+31*x,32+31*y];
  for(let i=0;i<v.breed;i++)beeld.append(lijn(pos([i,0]),pos([i,v.hoog-1]),'rooster4v'));
  for(let j=0;j<v.hoog;j++)beeld.append(lijn(pos([0,j]),pos([v.breed-1,j]),'rooster4v'));
  for(const item of [{naam:'School',punt:v.start},...v.doelen]){
    const [x,y]=pos(item.punt);
    beeld.append(svg('circle',{cx:x,cy:y,r:item.naam==='School'?6:4,class:'plaats'}));
    beeld.append(label(x,y+(item.punt[1]===0?16:-9),item.naam));
  }
  const [nx,ny]=v.noord;
  const start=[355,67];
  const spits=[start[0]+nx*22,start[1]+ny*22];
  const tip=[spits[0]+nx*5,spits[1]+ny*5];
  beeld.append(lijn(start,spits,'as4v'),svg('polygon',{
    points:[tip,[spits[0]-ny*5-nx*5,spits[1]+nx*5-ny*5],[spits[0]+ny*5-nx*5,spits[1]-nx*5-ny*5]].map(p=>p.join(',')).join(' '),class:'plaats',
  }),label(tip[0]+nx*9,tip[1]+ny*9,'N'));
  const richting=nx<0?'links':nx>0?'rechts':ny<0?'boven':'onder';
  const plaatsen=[{naam:'School',punt:v.start},...v.doelen].map(({naam,punt:[x,y]})=>`${naam}: rij ${y+1}, kolom ${x+1}`);
  return [beeld,tekst(`Noord wijst naar ${richting}. Eén vak is ${v.maat} m. Tel de rijen van boven en de kolommen van links.`),tekst(plaatsen.join('. ')+'.')];
}

function assen(v){
  const beeld=tekenvlak('0 0 362 245');
  const pos=([x,y])=>[46+x*288/(v.x.length-1),205-y*168/(v.y.length-1)];
  for(const [i,waarde] of v.x.entries()){
    const [x]=pos([i,0]);
    beeld.append(lijn([x,37],[x,205],'rooster4v'),label(x,223,nl(waarde)));
  }
  for(const [i,waarde] of v.y.entries()){
    const [,y]=pos([0,i]);
    beeld.append(lijn([46,y],[334,y],'rooster4v'),label(21,y+4,nl(waarde)));
  }
  const nulX=v.x.indexOf(0),nulY=v.y.indexOf(0);
  beeld.append(lijn(pos([nulX,0]),pos([nulX,v.y.length-1]),'as4v'),
    lijn(pos([0,nulY]),pos([v.x.length-1,nulY]),'as4v'),label(349,pos([0,nulY])[1]+4,'x'),label(pos([nulX,0])[0],22,'y'));
  for(const {label:naam,plek} of v.punten){
    const [x,y]=pos(plek);
    beeld.append(svg('circle',{cx:x,cy:y,r:5,class:'plaats'}),label(x+10,y-9,naam));
  }
  const punten=v.punten.map(({label,plek:[x,y]})=>`${label} ligt op streep ${x+1} van links en streep ${y+1} van onder.`);
  return [beeld,tekst(`x van links naar rechts: ${v.x.map(nl).join(', ')}. y van onder naar boven: ${v.y.map(nl).join(', ')}. ${punten.join(' ')}`)];
}

export function maakBeeld(v){
  if(v.soort==='tabellen')return maakTabellen(v.tafels);
  if(v.soort==='routekaart')return kaart(v);
  if(v.soort==='coordinaten')return assen(v);
  return driehoeken(v);
}
