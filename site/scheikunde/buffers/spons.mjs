/* De spons voor H⁺ — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Elk gaatje in de spons is 1 mmol buffer. Een leeg gaatje is de base, een gaatje met H is het zuur.
   Komt er H₃O⁺ bij, dan springt H⁺ in een leeg gaatje. Komt er OH⁻ bij, dan haalt dat een H⁺ uit een vol gaatje.
   Zijn de lege gaatjes op, dan blijft H₃O⁺ los in de oplossing.

   Gebruik, in uitleghulp.mjs van dit lab:
     import {sponsAnimatie} from './spons.mjs';
     sponsAnimatie('spons-zuur', {base: 20, zuur: 20, erbij: 5, deeltje: 'H₃O⁺', namen: {base: 'HCOO⁻', zuur: 'HCOOH'}});
   De aantallen in beeld worden geteld uit de gaatjes. Geen DOM. Getest met: node --test bronnen/tests/buffers-animaties.test.mjs */
const INKT='#16233b', SPONS='#fbe7a1', GAT='#fffdf4', ROOD='#ef6a6a', FOUT='#b3261e';
const klem=x=>Math.max(0,Math.min(1,x)), deel=(x,a,b)=>klem((x-a)/(b-a)), glad=u=>u*u*(3-2*u), f1=x=>(+x).toFixed(1);
export const FASEN=4;
export const STANDAARD={base:20,zuur:20,erbij:5,deeltje:'H₃O⁺',namen:{base:'HCOO⁻',zuur:'HCOOH'},volume:null};
const maak=inst=>{const m={...STANDAARD,...inst};if(m.deeltje!=='H₃O⁺'&&m.deeltje!=='OH⁻')throw new Error('spons: deeltje is H₃O⁺ of OH⁻');if(m.erbij>12||m.erbij<2)throw new Error('spons: er passen 2 tot 12 deeltjes in de tekening');return m};

/** Rekenmodel: de hoeveelheden (mmol) nadat n mmol is aangekomen. Eén op één, tot er geen partner meer is. */
export function mengsel(n,inst){
  const m=maak(inst), h3=m.deeltje==='H₃O⁺', partner=h3?m.base:m.zuur, r=Math.min(n,partner), s=h3?r:-r;
  return {base:m.base-s,zuur:m.zuur+s,los:n-r,samen:m.base+m.zuur};
}
/** Van beeld naar beeld: eerst één deeltje, dan de partner op (of alles erin), dan de rest. */
export function mijlpalen(inst){
  const m=maak(inst), partner=m.deeltje==='H₃O⁺'?m.base:m.zuur;
  return m.erbij>partner?[0,Math.round(partner/2),partner,m.erbij]:[0,1,m.erbij,m.erbij];
}
const VENSTER=[[.05,.28],[.37,.61],[.72,.94]], ZIN=[.29,.62,.71];
/** Wat er op tijdstip t te zien is: per deeltje hoe ver het is (0 = nog niet in beeld, 1 = aangekomen) en de hoeveelheden. */
export function toestand(t,inst){
  const m=maak(inst), M=mijlpalen(inst), weg=Array.from({length:m.erbij},(_,i)=>{const w=[0,1,2].find(k=>i<M[k+1]), [a,b]=VENSTER[w], n=M[w+1]-M[w], stap=(b-a)/(n+1), j=i-M[w];return deel(t,a+j*stap,a+(j+2)*stap)});
  const er=weg.filter(u=>u>=1).length;
  return {fase:ZIN.filter(g=>t>=g).length,weg,er,...mengsel(er,inst)};
}
const getal=(x,d=1)=>x.toFixed(d).replace('.',',');
/** De pH als er los H₃O⁺ over is: alleen het overgebleven sterke zuur telt. los in mmol, volume in mL. */
export const pHlos=(los,volume)=>-Math.log10(los/volume);
/** De vier vaste zinnen, één per fase. */
export function teksten(inst){
  const m=maak(inst), M=mijlpalen(inst), {base:b,zuur:z}=m.namen, S=M.map(n=>mengsel(n,inst)), h3=m.deeltje==='H₃O⁺';
  const eerste=`De spons is de buffer. Elk leeg gaatje is 1 mmol ${b}, elk gaatje met H is 1 mmol ${z}.`;
  if(S[3].los)return [
    `${eerste} Er zijn ${S[0].base} lege gaatjes. Er komt ${m.erbij} mmol H₃O⁺ aan.`,
    `Elk H₃O⁺ geeft zijn H⁺ aan een leeg gaatje en wordt water. Tel mee: er zijn steeds minder lege gaatjes.`,
    `De spons is vol: ${b} is op. Verder toegevoegd H₃O⁺ kan nergens meer heen.`,
    `Er blijft ${S[3].los} mmol H₃O⁺ los in de oplossing.`+(m.volume?` In ${m.volume} mL is dat ${getal(S[3].los/m.volume,2)} mol/L: de pH is ${getal(pHlos(S[3].los,m.volume))}.`:'')
  ];
  return h3?[
    `${eerste} Er komt ${m.erbij} mmol H₃O⁺ aan.`,
    `H₃O⁺ geeft zijn H⁺ aan een leeg gaatje en wordt water. ${b} wordt zo ${z}.`,
    `Alle ${m.erbij} mmol is opgezogen. ${b} gaat van ${S[0].base} naar ${S[2].base} mmol, ${z} van ${S[0].zuur} naar ${S[2].zuur} mmol.`,
    `Er zijn nog steeds ${S[3].samen} gaatjes: samen blijft het ${S[3].samen} mmol. De toegevoegde H⁺ is niet weg, maar zit vast in ${z}.`
  ]:[
    `${eerste} Er komt ${m.erbij} mmol OH⁻ aan.`,
    `OH⁻ haalt een H⁺ uit een vol gaatje en wordt water. ${z} wordt zo ${b}.`,
    `Alle ${m.erbij} mmol OH⁻ is weg. ${z} gaat van ${S[0].zuur} naar ${S[2].zuur} mmol, ${b} van ${S[0].base} naar ${S[2].base} mmol.`,
    `Er zijn nog steeds ${S[3].samen} gaatjes: samen blijft het ${S[3].samen} mmol. Er is alleen H⁺ uit de spons gehaald.`
  ];
}

/* De tekening. De spons heeft 8 gaatjes per rij; lege en volle gaatjes staan door elkaar. */
const KOL=8, CEL=[37,23], SX=32, SY=96;
/** Welke gaatjes aan het begin vol zijn: zo gelijk mogelijk verdeeld. */
export function gaatjes(inst){const m=maak(inst),n=m.base+m.zuur;return Array.from({length:n},(_,i)=>{const r=Math.floor(i/KOL),k=i%KOL,j=r*KOL+(r%2?KOL-1-k:k);return Math.floor((j+1)*m.zuur/n)>Math.floor(j*m.zuur/n)})}
const plek=i=>[SX+CEL[0]*(i%KOL+.5),SY+12+CEL[1]*(Math.floor(i/KOL)+.5)];
const water=(x,y,h,lading='',dek=1)=>{const hs=[[-8,6],[8,6],[0,-10]].slice(0,h).map(([a,b])=>`<circle cx="${f1(x+a)}" cy="${f1(y+b)}" r="4.6" fill="#fff" stroke="${INKT}" stroke-width="1.2"/>`).join('');return `<g opacity="${f1(dek)}">${hs}<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="${ROOD}" stroke="${INKT}" stroke-width="1.4"/>${lading?`<text x="${f1(x)}" y="${f1(y+5.5)}" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${lading}</text>`:''}</g>`};
/** Tekent het beeld op tijdstip t. Geeft {svg, tekst} terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t,inst){
  const m=maak(inst), S=toestand(t,inst), h3=m.deeltje==='H₃O⁺', gat=gaatjes(inst), rijen=Math.ceil(gat.length/KOL), onder=SY+24+rijen*CEL[1], hoog=onder+62;
  /* de gaatjes die meedoen: van boven naar beneden, afwisselend links en rechts */
  const mee=gat.map((v,i)=>[v,i]).filter(([v])=>v!==h3).map(([,i])=>i).sort((a,b)=>Math.floor(a/KOL)-Math.floor(b/KOL)||((a*5)%KOL)-((b*5)%KOL));
  let s=`<svg viewBox="0 0 360 ${hoog}" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><text x="12" y="20" font-size="15" fill="${INKT}">Erbij: <tspan font-weight="700" data-erbij="${S.er}">${S.er}</tspan> van de ${m.erbij} mmol ${m.deeltje}</text>`;
  s+=`<rect x="${SX-14}" y="${SY}" width="${KOL*CEL[0]+28}" height="${onder-SY}" rx="20" fill="${SPONS}" stroke="${INKT}" stroke-width="2.2"/>`;
  const H=(x,y,nieuw)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="${nieuw?'#ffd0a8':'#fff'}" stroke="${INKT}" stroke-width="1.4"/><text x="${f1(x)}" y="${f1(y+5)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">H</text>`;
  const klaar=new Map();S.weg.forEach((u,i)=>{if(i<mee.length)klaar.set(mee[i],u)});
  gat.forEach((vol,i)=>{const [x,y]=plek(i),u=klaar.get(i)??0,er=h3?(vol||u>=1):(vol&&u<.5);
    s+=`<g data-gat="${(h3?(vol||u>=1):(vol&&u<1))?'vol':'leeg'}"><circle cx="${f1(x)}" cy="${f1(y)}" r="10" fill="${GAT}" stroke="#a8791a" stroke-width="1.3"${er?'':' stroke-dasharray="3 2.4"'}/>${er?H(x,y,h3&&!vol):''}</g>`});
  /* de deeltjes die erbij komen */
  let losNr=0;S.weg.forEach((u,i)=>{
    if(i>=mee.length){const k=losNr++;if(!u)return;const x=110+k*70,y=28+34*glad(u);s+=`<g data-los="${u>=1?1:0}">${water(x,y,3,'+')}</g>`;return}
    if(!u||u>=1)return;const [gx,gy]=plek(mee[i]),x0=60+(i*83)%240,yw=SY-20;
    const a=glad(deel(u,0,.5)),b=glad(deel(u,.5,.8)),c=deel(u,.8,1),x=x0+(gx-x0)*a,y=36+(yw-36)*a;
    if(h3){s+=water(x,y-14*c,u<.5?3:2,u<.5?'+':'',1-c);if(u>=.5)s+=H(x+(gx-x)*b,y-10+(gy-y+10)*b,true)}
    else{s+=water(x,y-14*c,b>=1?2:1,b>=1?'':'−',1-c);if(u>=.5&&b<1)s+=H(gx+(x-gx)*b,gy+(y+8-gy)*b,false)}
  });
  /* de tellingen */
  const kol=[[m.namen.base,'leeg',S.base,'base',S.base?INKT:FOUT],[m.namen.zuur,'met H',S.zuur,'zuur',INKT]];if(mengsel(m.erbij,inst).los)kol.push(['H₃O⁺','los',S.los,'los',S.los?FOUT:INKT]);
  kol.forEach(([naam,bij,n,sleutel,kleur],i)=>{const x=360*(i+.5)/kol.length;s+=`<text x="${f1(x)}" y="${onder+24}" font-size="15" text-anchor="middle" fill="${INKT}">${naam} <tspan font-size="14">(${bij})</tspan></text><text x="${f1(x)}" y="${onder+48}" text-anchor="middle" fill="${kleur}"><tspan data-aantal="${sleutel}" font-size="19" font-weight="700">${n}</tspan><tspan font-size="14"> mmol</tspan></text>`});
  return {svg:s+'</svg>',tekst:teksten(inst)[S.fase]};
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function sponsAnimatie(naam,inst){
  if(typeof window==='undefined'||!window.UitlegHulp)return;const m=maak(inst);
  window.UitlegHulp.animaties[naam]={duur:20000,fasen:FASEN,naam:`Een spons met lege en volle gaatjes. Er komt ${m.deeltje} bij. De spons ${m.deeltje==='OH⁻'?'staat H⁺ af':'neemt H⁺ op'}${mengsel(m.erbij,inst).los?' tot hij vol is':''}.`,teken:t=>beeld(t,inst)};
}
