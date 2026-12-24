// Vergrote doorsnede van de grijper: wat houdt het werkstuk vast, en wat gebeurt er bij te weinig kracht?
// v: 0 = open, 0,35 = dicht, 1 = opgetild of weggegleden. De pijlen hebben samen één schaal (1 N is overal even lang).
import {tools} from './model.js';

const K = {klem:'#1d5fa8', op:'#17703f', neer:'#b3261e', ink:'#20354b'};
const rond = n => n.toLocaleString('nl-NL',{maximumFractionDigits:1});
const pijl = (x,y,dx,dy,kleur) => {
  const L=Math.hypot(dx,dy); if(L<4)return '';
  const ux=dx/L,uy=dy/L,X=x+dx,Y=y+dy,k=Math.min(11,L*.6);
  return `<path d="M${x} ${y}L${X-ux*k*.7} ${Y-uy*k*.7}" stroke="${kleur}" stroke-width="5"/><path d="M${X} ${Y}L${X-ux*k-uy*k*.6} ${Y-uy*k+ux*k*.6}L${X-ux*k+uy*k*.6} ${Y-uy*k-ux*k*.6}Z" fill="${kleur}"/>`;
};
const tekst = (x,y,t,kleur=K.ink,a='start') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${kleur}">${t}</text>`;

/** Krachten in newton. Zonder veiligheidsfactor: het beeld laat zien wat er echt gebeurt. */
export function krachten(toolId,part,force,mu) {
  const tool=tools[toolId], gewicht=part.mass*9.81;
  if(tool.type==='bewerking')return {gewicht,houvast:0,soort:'geen'};
  if(toolId==='vacuum')return {gewicht,houvast:part.sealed&&part.shape==='vlak'?force:0,soort:'vacuum'};
  if(toolId==='magnet')return {gewicht,houvast:part.steel?force:0,soort:'magneet'};
  return {gewicht,houvast:tool.fingers*mu*force,soort:'wrijving'};
}

export function grijperbeeld({tool,part,force,mu,offset,v}) {
  const {gewicht,houvast,soort}=krachten(tool,part,force,mu), houdt=houvast>=gewicht, kantelt=offset>.04;
  const dicht=Math.min(1,v/.35), til=Math.max(0,(v-.35)/.65), heel=26*til;
  const grond=194, val=houdt?0:heel, y=grond-62-heel+val, x=250, breed=part.shape==='rond'?62:92, hoog=62;
  const schaal=46/Math.max(gewicht,houvast,soort==='wrijving'?force:0,1);
  const scheef=kantelt&&houdt?Math.min(14,offset*150)*til:0;
  const kleur=part.steel?'#9fb1bd':part.name.startsWith('Glas')?'#c5e4ec':part.name.includes('karton')?'#c9a26d':'#6fa3c4';
  const stuk=`<g transform="rotate(${scheef.toFixed(1)} ${x} ${y})">${part.shape==='rond'
    ?`<circle cx="${x}" cy="${y+31}" r="31" fill="${kleur}" stroke="#3d566a" stroke-width="3"/><circle cx="${x}" cy="${y+31}" r="${part.steel?19:23}" fill="#edf3f7" stroke="#3d566a" stroke-width="2"/>`
    :`<rect x="${x-breed/2}" y="${y}" width="${breed}" height="${hoog}" rx="3" fill="${kleur}" stroke="#3d566a" stroke-width="3"/>`}
    <path d="M${x+offset*300-6} ${y+31}h12M${x+offset*300} ${y+25}v12" stroke="#20354b" stroke-width="2.5"/></g>`;
  const arm=yy=>`<rect x="${x-19}" y="0" width="38" height="${yy}" fill="#8397a8" stroke="#3d566a" stroke-width="2.5"/>`;
  let greep='', uitleg='', pijlen=pijl(x+offset*300,y+31,0,gewicht*schaal,K.neer);
  const teksten=[tekst(410,64,`Gewicht: ${rond(gewicht)} N`,K.neer)];
  if(soort==='wrijving'){
    const open=(1-dicht)*24, bx=breed/2+open, ty=grond-62-heel;
    greep=arm(ty-36)+`<rect x="${x-breed/2-46}" y="${ty-40}" width="${breed+92}" height="22" rx="4" fill="#5c7285" stroke="#3d566a" stroke-width="2"/>`+
      [-1,1].map(k=>`<rect x="${k<0?x-bx-24:x+bx+8}" y="${ty-18}" width="16" height="62" fill="#aebdc8" stroke="#3d566a" stroke-width="2"/><rect x="${k<0?x-bx-8:x+bx}" y="${ty+12}" width="8" height="38" fill="#33454f"/>`).join('');
    if(dicht>=1){
      pijlen+=[-1,1].map(k=>pijl(x+k*(breed/2+34+force*schaal),ty+31,-k*force*schaal,0,K.klem)+pijl(x+k*(breed/2-9),ty+44,0,-Math.min(houvast,gewicht)/2*schaal,K.op)).join('');
      if(!houdt&&til>0)pijlen+=[0,1,2].map(i=>`<path d="M${x-breed/2+2} ${y-6-i*8}h9M${x+breed/2-11} ${y-6-i*8}h9" stroke="${K.neer}" stroke-width="2" opacity="${1-i*.3}"/>`).join('');
    }
    teksten.push(tekst(410,92,`Klemkracht per bek: ${rond(force)} N`,K.klem),tekst(410,120,`Wrijving hoogstens: ${rond(houvast)} N`,K.op));
    if(tools[tool].fingers===3)teksten.push(tekst(410,148,'De derde bek zit erachter.'));
    uitleg=houdt?'De wrijving kan het gewicht dragen.':'Te weinig wrijving: het stuk glijdt weg.';
  }else if(soort==='vacuum'){
    const ty=grond-62-heel-(1-dicht)*16, past=houvast>0;
    greep=arm(ty-34)+`<path d="M${x-12} ${ty-34}h24l22 34h-68Z" fill="#48606c" stroke="#3d566a" stroke-width="2.5"/><path d="M${x-7} ${ty-34}h14l14 31h-42Z" fill="#eaf4f9"/><path d="M${x+19} ${ty-52}h46" stroke="#3d566a" stroke-width="10"/><path d="M${x+19} ${ty-52}h46" stroke="#eaf4f9" stroke-width="6"/>`+
      // Weinig luchtdeeltjes in de zuignap, veel erbuiten.
      Array.from({length:past&&dicht>=1?3:14},(_,i)=>`<circle cx="${x-13+(i*11)%27}" cy="${ty-4-(i*7)%25}" r="2.2" fill="#2786a3"/>`).join('')+
      Array.from({length:40},(_,i)=>`<circle cx="${x+(i%2?1:-1)*(62+(i*17)%52)}" cy="${72+(i*31)%128}" r="2.2" fill="#2786a3" opacity=".8"/>`).join('')+
      (!past&&dicht>=1?[-1,1].map(k=>`<path d="M${x+k*58} ${ty+4}Q${x+k*36} ${ty+4} ${x+k*17} ${ty-14}" fill="none" stroke="#2786a3" stroke-width="3" stroke-dasharray="5 4"/>`).join('')+tekst(x-30,ty-62,'lucht lekt naar binnen','#17647c','end'):'');
    if(dicht>=1&&past)pijlen+=pijl(x-30,y+hoog+Math.min(44,houvast*schaal),0,-Math.min(44,houvast*schaal),K.op);
    teksten.push(tekst(410,92,past?`Luchtdruk omhoog: ${rond(force)} N`:'Geen onderdruk mogelijk',K.op));
    uitleg=!past?'Rond of poreus oppervlak: de zuignap sluit niet af.':houdt?'Buiten is de druk hoger dan in de zuignap.':'Te weinig onderdruk: het stuk valt.';
  }else if(soort==='magneet'){
    const ty=grond-62-heel-(1-dicht)*16, trekt=houvast>0;
    greep=arm(ty-34)+`<rect x="${x-42}" y="${ty-34}" width="84" height="34" fill="#6b7f8e" stroke="#3d566a" stroke-width="2.5"/>${[-26,10].map(k=>`<rect x="${x+k}" y="${ty-28}" width="16" height="22" fill="#c98a5a" stroke="#7a4b28"/>`).join('')}`+
      [0,1,2].map(i=>`<path d="M${x-34+i*6} ${ty}C${x-34+i*6} ${ty+(trekt?44:20)-i*9} ${x+34-i*6} ${ty+(trekt?44:20)-i*9} ${x+34-i*6} ${ty}" fill="none" stroke="#674d9a" stroke-width="2" stroke-dasharray="6 3"/>`).join('');
    if(dicht>=1&&trekt)pijlen+=pijl(x-24,y+8,0,-Math.min(60,houvast*schaal),K.op);
    teksten.push(tekst(410,92,trekt?`Magneet trekt omhoog: ${rond(force)} N`:'Geen aantrekking',K.op));
    uitleg=!trekt?'Dit materiaal is niet magnetisch: het blijft liggen.':houdt?'Het magneetveld loopt door het staal en trekt het aan.':'De magneet trekt te zwak: het stuk valt.';
  }else{
    greep=arm(70)+`<path d="M${x-14} 70h28l-9 40h-10Z" fill="#8397a8" stroke="#3d566a" stroke-width="2.5"/>`;
    uitleg='Dit gereedschap bewerkt het stuk en pakt niets op.';
  }
  if(kantelt&&houdt&&soort!=='geen')uitleg='Het zwaartepunt zit te ver opzij: het stuk kantelt.';
  return `<rect width="640" height="250" fill="#ecf3f8"/><g font-family="'Atkinson Hyperlegible',sans-serif" font-size="16" font-weight="700" fill="${K.ink}">
    <path d="M60 ${grond+1}H440" stroke="#5c7285" stroke-width="4"/>${soort==='vacuum'||soort==='magneet'?greep+stuk:stuk+greep}${soort==='magneet'?greep.slice(greep.indexOf('<path')):''}${pijlen}
    ${tekst(410,30,'Krachten op het werkstuk')}${teksten.join('')}${tekst(410,176,dicht<1?'Klik op Test grijpkracht.':'')}${tekst(20,238,dicht<1?'De grijper is nog open.':uitleg)}</g>`;
}
