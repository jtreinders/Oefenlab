// Alle beelden als SVG-tekst (viewBox 0 0 520 300). Puur, zodat ze zonder browser te testen zijn.
// Een beeld is een gewoon object: {type:'schema'|'ladder'|'k'|'diagram'|'reactie'|'schaal'|'honderd'|'leeg', …}.
// Elk beeld heeft ook een beschrijving in woorden (schermlezers, LABSTIJL §10).
import {STELSELS,KLEUREN,amfolyt,constanten,fracties,reactie,honderd} from './stelsels.mjs';
import {komma,wet,macht,SUB,esc} from './getallen.mjs';
import {STRUCTUREN,WATER_HOEKEN} from './structuren.mjs';

const INK='#1d211c',ZACHT='#47526a',VAK='#6d28d9',GEEL='#f0b414';
const ATOOM={H:['#f4f4f0',10],C:['#4a4a4a',16],N:['#4d8fe0',17],O:['#ef6a6a',17],P:['#a77ce0',19],S:['#f1d03a',19]};
const n=x=>Number(x.toFixed(2));
const tekst=(x,y,t,o={})=>`<text x="${n(x)}" y="${n(y)}" text-anchor="${o.anker||'middle'}" font-size="${o.maat||16}" font-weight="${o.vet?700:400}" fill="${o.kleur||INK}">${esc(t)}</text>`;
const lijn=(x1,y1,x2,y2,o={})=>`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${o.kleur||INK}" stroke-width="${o.dik||2}"${o.stippel?` stroke-dasharray="${o.stippel}"`:''}/>`;
function pijl(x1,y1,x2,y2,kleur=INK,dik=3){const a=Math.atan2(y2-y1,x2-x1),p=(h)=>`${n(x2-11*Math.cos(a+h))},${n(y2-11*Math.sin(a+h))}`;
 return lijn(x1,y1,x2-7*Math.cos(a),y2-7*Math.sin(a),{kleur,dik})+`<polygon points="${n(x2)},${n(y2)} ${p(.5)} ${p(-.5)}" fill="${kleur}"/>`}
const vak=(x,y,t,{w=116,vol=false,dim=false}={})=>`<rect x="${n(x-w/2)}" y="${n(y-25)}" width="${n(w)}" height="50" rx="12" fill="${vol?VAK:'#fff'}" stroke="${vol?VAK:dim?'#aab4c8':INK}" stroke-width="2"/>`+tekst(x,y+7,t,{maat:20,vet:true,kleur:vol?'#fff':INK});

/* ---------- moleculen ---------- */
function atoom(el,x,y,s){const [kleur,r]=ATOOM[el];return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r*s)}" fill="${kleur}" stroke="${INK}" stroke-width="1.5"/>`+tekst(x,y+5*s,el,{maat:n((el==='H'?13:16)*Math.max(s,.85)),vet:true,kleur:el==='C'?'#fff':INK})}
// Protonplek in beeldcoördinaten.
function plek(stelsel,i,cx,cy){const m=STRUCTUREN[stelsel],[a,dx,dy]=m.protonen[i],[,x,y]=m.atomen[a];return [cx+(x+dx)*m.schaal,cy+(y+dy)*m.schaal]}
// aanwezig: rij met true/false per protonplek
function molecuul(stelsel,aanwezig,cx,cy){
 const m=STRUCTUREN[stelsel],s=m.schaal,pt=i=>[cx+m.atomen[i][1]*s,cy+m.atomen[i][2]*s];let uit='',boven='';
 for(const [i,j,orde=1] of m.bindingen){const [x1,y1]=pt(i),[x2,y2]=pt(j);
  if(orde===2){const l=Math.hypot(x2-x1,y2-y1),ox=-(y2-y1)/l*4,oy=(x2-x1)/l*4;uit+=lijn(x1+ox,y1+oy,x2+ox,y2+oy,{dik:2.5})+lijn(x1-ox,y1-oy,x2-ox,y2-oy,{dik:2.5})}
  else uit+=lijn(x1,y1,x2,y2,{dik:3})}
 for(const [a,dx,dy] of m.h){const [x,y]=pt(a);uit+=lijn(x,y,x+dx*s,y+dy*s,{dik:3});boven+=atoom('H',x+dx*s,y+dy*s,s)}
 m.protonen.forEach(([a],i)=>{const [x,y]=pt(a),[hx,hy]=plek(stelsel,i,cx,cy),el=m.atomen[a][0];
  if(aanwezig[i]){uit+=lijn(x,y,hx,hy,{dik:3});boven+=atoom('H',hx,hy,s);if(el==='N')boven+=tekst(x+20,y-14,'+',{maat:22,vet:true})}
  else if(el==='O')boven+=tekst(hx,hy+7,'−',{maat:24,vet:true})});
 return uit+m.atomen.map((a,i)=>atoom(a[0],...pt(i),s)).join('')+boven;
}
const hoek=(cx,cy,g,r=29)=>[cx+Math.cos(g*Math.PI/180)*r,cy+Math.sin(g*Math.PI/180)*r];
function waterdeeltje(cx,cy,hoeken,teken){return hoeken.map(g=>lijn(cx,cy,...hoek(cx,cy,g),{dik:3})).join('')+atoom('O',cx,cy,1.1)+hoeken.map(g=>atoom('H',...hoek(cx,cy,g),1)).join('')+(teken==='+'?tekst(cx+14,cy-30,teken,{maat:24,vet:true}):teken?tekst(cx+30,cy-6,teken,{maat:24,vet:true}):'')}

export const VERTREK=.14,AANKOMST=.72;
// t loopt van 0 (begin) tot 1 (klaar). De H⁺ springt echt van het ene atoom naar het andere.
function reactiebeeld({id,rol,t=1}){
 const a=amfolyt(id),r=reactie(id,rol),zuur=rol==='zuur',st=STRUCTUREN[a.stelsel];
 const X=[165,128],W=[415,128],site=zuur?a.vorm:a.vorm-1,basisH=st.protonen.map((_,i)=>i>=a.vorm);
 const los=t>VERTREK&&t<AANKOMST,klaar=t>=AANKOMST,h=basisH.slice();
 if(zuur&&t>VERTREK)h[site]=false;if(!zuur&&klaar)h[site]=true;
 const hoeken=WATER_HOEKEN[rol],vast=hoeken.slice(0,2),links=hoeken[2];
 const waterH=zuur?(klaar?[...vast,links]:vast):(t<=VERTREK?[vast[0],links]:[vast[0]]);
 const px=plek(a.stelsel,site,...X),pw=hoek(...W,links),van=zuur?px:pw,naar=zuur?pw:px;
 let uit=molecuul(a.stelsel,h,...X)+waterdeeltje(...W,waterH,zuur?(klaar?'+':''):(t>VERTREK?'−':''));
 if(los){const u=(t-VERTREK)/(AANKOMST-VERTREK),e=u*u*(3-2*u),top=Math.min(van[1],naar[1])-95,mx=(van[0]+naar[0])/2;
  const b=(p,q,s)=>(1-e)**2*p+2*(1-e)*e*q+e*e*s,x=b(van[0],mx,naar[0]),y=Math.max(22,b(van[1],top,naar[1]));
  uit+=`<circle cx="${n(x)}" cy="${n(y)}" r="16" fill="none" stroke="${GEEL}" stroke-width="3"/>`+atoom('H',x,y,1.1)+tekst(x+19,y-8,'+',{maat:20,vet:true})}
 if(klaar&&t<1)uit+=`<circle cx="${n(naar[0])}" cy="${n(naar[1])}" r="19" fill="none" stroke="${GEEL}" stroke-width="4" opacity="${n((1-t)/(1-AANKOMST))}"/>`;
 // De formule volgt het beeld: wie de H⁺ kwijt is, verandert bij het vertrek; wie hem krijgt bij de aankomst.
 const weg=t>VERTREK,xKlaar=zuur?weg:klaar,wKlaar=zuur?klaar:weg;
 uit+=tekst(165,262,xKlaar?r.product:r.begin,{maat:24,vet:true,kleur:VAK})+tekst(300,262,'+',{maat:22})+tekst(415,262,wKlaar?r.water:'H₂O',{maat:24,vet:true});
 return uit+tekst(165,286,xKlaar?(zuur?'geconjugeerde base':'geconjugeerd zuur'):'amfolyt',{maat:17,kleur:ZACHT})+tekst(415,286,wKlaar?'':'water',{maat:17,kleur:ZACHT});
}

/* ---------- schema, ladder, staafjes ---------- */
function schemabeeld({links,midden,rechts}){
 return vak(260,130,midden,{vol:true,w:130})+vak(74,130,links,{w:128})+vak(446,130,rechts,{w:128})
  +pijl(192,130,142,130)+pijl(328,130,378,130)+tekst(167,112,'+ H⁺',{vet:true})+tekst(353,112,'− H⁺',{vet:true})
  +tekst(74,186,'neemt H⁺ op:',{maat:17,kleur:ZACHT})+tekst(74,206,'als base',{maat:18,vet:true})+tekst(446,186,'staat H⁺ af:',{maat:17,kleur:ZACHT})+tekst(446,206,'als zuur',{maat:18,vet:true});
}
// Alle vormen op een rij met de pKz van elke stap. markeer: 'kz' of 'kb' of niets.
function ladderbeeld({id,stelsel,markeer}){
 const a=id?amfolyt(id):null,s=STELSELS[a?a.stelsel:stelsel],m=s.formules.length,w=m===4?98:118,stap=(520-20-w)/(m-1),x=i=>10+w/2+i*stap;let uit='';
 s.pKas.forEach((p,i)=>{const aan=a&&((markeer==='kz'&&i===a.vorm)||(markeer==='kb'&&i===a.vorm-1)),mid=(x(i)+x(i+1))/2,kleur=aan?'#b3261e':ZACHT;
  uit+=pijl(x(i)+w/2+2,130,x(i+1)-w/2-2,130,kleur,aan?4:2.5)+tekst(mid,m===4?74:82,'pKz'+SUB[i+1],{maat:18,vet:aan,kleur})+tekst(mid,m===4?96:103,komma(p),{maat:18,vet:true,kleur});
  if(aan&&markeer==='kb')uit+=pijl(x(i+1)-w/2-2,176,x(i)+w/2+2,176,kleur,4)+tekst(mid,204,'terug: + H⁺',{maat:18,kleur})});
 s.formules.forEach((f,i)=>{uit+=vak(x(i),130,f,{w,vol:!!a&&i===a.vorm,dim:true})});
 return uit+tekst(260,40,'Van links naar rechts: steeds één H⁺ minder',{maat:18,kleur:ZACHT})+(markeer?tekst(260,250,markeer==='kz'?'H⁺ afstaan: gebruik de stap erna':'H⁺ opnemen: gebruik de stap ervoor',{maat:18,vet:true}):'');
}
function kbeeld({id}){
 const c=constanten(id),y=v=>Math.max(52,Math.min(228,228-(Math.log10(v)+18)*(176/18)));let uit=lijn(90,230,430,230,{kleur:ZACHT});
 for(const [x,v,naam,kleur] of [[180,c.kz,'Kz (als zuur)','#c2410c'],[340,c.kb,'Kb (als base)','#0e7490']]){const top=y(v);
  uit+=`<rect x="${x-50}" y="${n(top)}" width="100" height="${n(230-top)}" rx="6" fill="${kleur}"/>`+tekst(x,top-10,wet(v),{maat:19,vet:true})+tekst(x,254,naam,{maat:18})}
 return uit+tekst(260,24,`${amfolyt(id).formule}: ${c.overheerst==='zuur'?'Kz is groter, zuur wint':'Kb is groter, base wint'}`,{maat:18,vet:true})+tekst(260,284,'Logaritmische schaal: hoger is veel groter.',{maat:17,kleur:ZACHT});
}

/* ---------- diagram en schaal ---------- */
const L=50,T=26,B=448,H=214,px=ph=>L+ph*B/14;
function assen(){let uit='';for(let k=0;k<=4;k++){const y=T+H-k*H/4;uit+=lijn(L,y,L+B,y,{kleur:'#dfe4ee',dik:1})+tekst(L-6,y+5,k*25+'%',{maat:16,anker:'end',kleur:ZACHT})}
 for(let k=0;k<=14;k+=2)uit+=tekst(px(k),T+H+18,String(k),{maat:17,kleur:ZACHT});return uit+tekst(L-12,T+H+42,'pH →',{maat:17,vet:true})}
// lijnen:false toont alleen de pKz-waarden en de pH, zodat het beeld het antwoord niet verklapt.
function diagrambeeld({stelsel,ph,lijnen=true}){
 const s=STELSELS[stelsel];let uit=assen(),namen='';
 s.pKas.forEach((p,i)=>{if(p<0||p>14)return;uit+=lijn(px(p),T,px(p),T+H,{kleur:'#8b96ab',dik:1.5,stippel:'3 4'})+tekst(px(p),T-8,'pKz'+SUB[i+1],{maat:16,kleur:ZACHT})});
 if(lijnen)s.formules.forEach((f,j)=>{let d='',top=-1,tx=0;for(let k=0;k<=140;k++){const v=fracties(k/10,s.pKas)[j];d+=(k?'L':'M')+n(px(k/10))+' '+n(T+H-v*H);if(v>top+.0005){top=v;tx=k/10}}
  uit+=`<path d="${d}" fill="none" stroke="${KLEUREN[j]}" stroke-width="3"/>`;
  // Naam bij de top: eronder als de lijn bijna 100% haalt, anders erboven. Witte rand, zodat lijnen zichtbaar blijven.
  if(top>.3){const breed=f.length*10+6,kx=Math.max(L+breed/2,Math.min(L+B-breed/2,px(tx))),ky=T+H-top*H+(top>.9?24:-9);namen+=`<g stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${tekst(kx,ky,f,{maat:17,vet:true,kleur:KLEUREN[j]})}</g>`}});
 if(ph!==undefined){uit+=lijn(px(ph),T,px(ph),T+H+6,{dik:2.5});if(lijnen)fracties(ph,s.pKas).forEach((v,j)=>{uit+=`<circle cx="${n(px(ph))}" cy="${n(T+H-v*H)}" r="6" fill="${KLEUREN[j]}" stroke="#fff" stroke-width="2"/>`});
  uit+=`<rect x="${n(Math.min(434,Math.max(60,px(ph)-42)))}" y="${T+H+24}" width="84" height="27" rx="6" fill="${INK}"/>`+tekst(Math.min(476,Math.max(102,px(ph))),T+H+42,'pH '+komma(ph),{maat:17,vet:true,kleur:'#fff'})}
 return uit+namen;
}
// Schaal van 10⁰ tot 10⁻¹⁴ met de p-waarde eronder.
function schaalbeeld({x,groot='[H₃O⁺]',klein='pH'}){
 const p=v=>30+v*460/14;let uit=lijn(30,150,490,150,{dik:3});
 for(let k=0;k<=14;k++){uit+=lijn(p(k),142,p(k),158);if(k%2===0)uit+=tekst(p(k),128,macht(-k),{maat:17})+tekst(p(k),182,String(k),{maat:18,vet:true})}
 uit+=tekst(260,92,groot,{maat:18,vet:true})+tekst(260,214,klein,{maat:18,vet:true});
 if(x!==undefined)uit+=`<circle cx="${n(p(x))}" cy="150" r="11" fill="${VAK}" stroke="#fff" stroke-width="3"/>`;
 return uit+tekst(260,262,'Eén stap naar rechts: 10 keer zo klein.',{maat:17,kleur:ZACHT});
}
// 100 deeltjes, verdeeld over de vormen.
function honderdbeeld({stelsel,fr}){
 const aantal=honderd(fr);let i=0,uit='';
 aantal.forEach((m,j)=>{for(let k=0;k<m;k++,i++)uit+=`<circle cx="${36+(i%20)*23.6}" cy="${70+Math.floor(i/20)*34}" r="9.5" fill="${KLEUREN[j]}" stroke="${INK}" stroke-width="1.2"/>`});
 return tekst(260,34,'Van elke 100 deeltjes in dit systeem:',{maat:19,vet:true})+uit+tekst(260,262,STELSELS[stelsel].formules.map((f,j)=>`${aantal[j]} × ${f}`).join('  ·  '),{maat:19,vet:true});
}
const leegbeeld=({t='?',onder=''})=>tekst(260,150,t,{maat:84,vet:true,kleur:'#b9c3d6'})+tekst(260,200,onder,{maat:18,kleur:ZACHT});

const TEKENAARS={schema:schemabeeld,ladder:ladderbeeld,k:kbeeld,diagram:diagrambeeld,reactie:reactiebeeld,schaal:schaalbeeld,honderd:honderdbeeld,leeg:leegbeeld};
export function teken(b){const f=TEKENAARS[b?.type];if(!f)throw RangeError('Onbekend beeld');return f(b)}
export function beschrijf(b){
 switch(b.type){
  case 'schema':return `Schema: ${b.midden} neemt een H⁺ op en wordt ${b.links}, of staat een H⁺ af en wordt ${b.rechts}.`;
  case 'ladder':{const s=STELSELS[b.id?amfolyt(b.id).stelsel:b.stelsel];return `De vormen op een rij: ${s.formules.join(', ')}. De pKz-waarden zijn ${s.pKas.map(p=>komma(p)).join('; ')}.`}
  case 'k':{const c=constanten(b.id);return `Twee staven voor ${amfolyt(b.id).formule}: Kz is ${wet(c.kz)} en Kb is ${wet(c.kb)}. ${c.overheerst==='zuur'?'Kz is groter.':'Kb is groter.'}`}
  case 'diagram':{const s=STELSELS[b.stelsel];return `Verdelingsdiagram van het ${s.naam}`+(b.lijnen===false?`, nog zonder lijnen. De pKz-waarden zijn ${s.pKas.map(p=>komma(p)).join('; ')}`+(b.ph!==undefined?` en de pH is ${komma(b.ph)}.`:'.'):b.ph===undefined?'.':` bij pH ${komma(b.ph)}: `+fracties(b.ph,s.pKas).map((v,i)=>`${s.formules[i]} ${komma(v*100,1)} procent`).join(', ')+'.')}
  case 'reactie':{const r=reactie(b.id,b.rol);return `Molecuultekening: een H⁺ gaat van ${b.rol==='zuur'?`${r.begin} naar water`:`water naar ${r.begin}`}. Er ontstaan ${r.product} en ${r.water}.`}
  case 'schaal':return `Schaal met ${b.groot||'[H₃O⁺]'} van 1 tot 10 tot de macht min 14, en ${b.klein||'pH'} van 0 tot 14.`+(b.x===undefined?'':` Het punt staat bij ${komma(b.x)}.`);
  case 'honderd':return 'Honderd deeltjes: '+honderd(b.fr).map((m,j)=>`${m} keer ${STELSELS[b.stelsel].formules[j]}`).join(', ')+'.';
  default:return b.onder||'Nog geen beeld.';
 }
}
