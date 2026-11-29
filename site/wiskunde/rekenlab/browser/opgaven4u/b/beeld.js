// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { maakTabellen } from '../../opgaven4s/a/beeld.js';
import { table } from '../../gegevens4q/gegevens.js';

const ns = 'http://www.w3.org/2000/svg';
const svg = (tag, attr) => {
  const element = document.createElementNS(ns,tag);
  for (const [k,v] of Object.entries(attr)) element.setAttribute(k,v);
  return element;
};

function netFiguur(optie) {
  const figure = document.createElement('figure');
  const titel = document.createElement('figcaption');
  titel.textContent = `Uitslag ${optie.id}`;
  const maat = 22;
  const maxima = [0,1].map(i=>Math.max(...optie.cellen.map(p=>p[i]))+1);
  const beeld = svg('svg',{viewBox:`0 0 ${maxima[0]*maat+2} ${maxima[1]*maat+2}`,'aria-hidden':'true'});
  for (const [x,y] of optie.cellen) beeld.append(svg('rect',{x:1+x*maat,y:1+y*maat,width:maat,height:maat,class:'netvlak'}));
  const alternatief = document.createElement('p');
  alternatief.className = 'ol-sr';
  alternatief.textContent = 'Van linksboven geteld: ' + Array.from({length:maxima[1]},(_,rij)=>
    `rij ${rij+1}, kolommen ${optie.cellen.filter(p=>p[1]===rij).map(p=>p[0]+1).sort().join(', ')}`).join('. ');
  figure.append(titel,beeld,alternatief);
  return figure;
}

function bouwModel(v, concept) {
  const beeld = svg('svg',{viewBox:'0 0 280 210',class:'bouwbeeld','aria-hidden':'true'});
  const projecteer = ([x,y,z])=>[145+24*(x-y),110+13*(x+y)-18*z];
  const polygon = (punten,klasse) => svg('polygon',{points:punten.map(p=>projecteer(p).join(',')).join(' '),class:klasse});
  const cellen = v.plan.flatMap((rij,j)=>rij.map((_,i)=>[i,j]));
  for (const [x,y] of cellen) beeld.append(polygon([[x,y,0],[x+1,y,0],[x+1,y+1,0],[x,y+1,0]],'bodemvak'));
  const blok = ([x,y,z])=>[
    polygon([[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]],'bouw-links'),
    polygon([[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]],'bouw-rechts'),
    polygon([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]],'bouw-boven'),
  ];
  const stenen = cellen.flatMap(([x,y])=>{
    const aantal=Number(concept[`r${y+1}k${x+1}`]);
    if (!Number.isInteger(aantal)||aantal<0||aantal>v.max) return [];
    return Array.from({length:aantal},(_,z)=>[x,y,z]);
  }).sort((a,b)=>a[0]+a[1]-b[0]-b[1]||a[2]-b[2]);
  beeld.append(...stenen.flatMap(blok));
  return beeld;
}

export function maakBeeld(v, concept) {
  if (v.soort==='tabellen') return maakTabellen(v.tafels);
  if (v.soort==='netten') {
    const groep = document.createElement('div');
    groep.className = 'netten';
    groep.append(...v.opties.map(netFiguur));
    return [groep];
  }
  const plan = table('Bouwplan, vooraan bij rij 1',['Rij',...v.plan[0].map((_,i)=>`Kolom ${i+1}`)],
    v.plan.map((rij,i)=>[i+1,...rij]));
  return [...maakTabellen([plan]),bouwModel(v,concept)];
}
