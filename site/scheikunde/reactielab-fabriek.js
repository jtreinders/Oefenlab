/* Fietsenfabriek: vaste bouwpakketten, gehele coëfficiënten en behoud per soort. */
const voorbeelden = [
 {titel:'1. Gewone fietsen',naam:'fiets',meervoud:'fietsen',n:2,opdracht:'Je koopt frames per stuk en wielen alleen per set van twee. Voor één fiets heb je één frame en twee wielen nodig.',hint:'Eén frame en één set wielen geven samen één fiets. Vergelijk beide rijen.'},
 {titel:'2. Skelters',naam:'skelter',meervoud:'skelters',n:4,opdracht:'Een skelter heeft één frame en vier wielen. Je koopt de wielen nog steeds per set van twee. Verander de aantallen sets, frames en skelters tot beide rijen gelijk zijn.',hint:'Tel de wielen: één set heeft er twee, een skelter vier. Hoeveel sets zijn nodig voor één skelter?'},
 {titel:'3. Driewielers',naam:'driewieler',meervoud:'driewielers',n:3,opdracht:'Een driewieler heeft één frame en drie wielen. Wielen koop je nog steeds per set van twee. Zoek de kleinste gehele aantallen waarbij beide rijen kloppen. Je verkoopt alleen complete driewielers, geen losse wielen.',hint:'Eén driewieler heeft een oneven aantal wielen. Met sets van twee kun je alleen een even aantal inkopen. Probeer daarom twee complete driewielers en tel opnieuw.'},
 {titel:'4. Van fabriek naar reactie',naam:'water',meervoud:'watermoleculen',n:0,opdracht:'Bij een reactie blijven de atomen behouden. Net als bij de fabriek tel je per rij. H₂ en O₂ zijn moleculen van twee atomen; een H₂O-molecuul heeft twee H-atomen en één O-atoom. Verander alleen de getallen vóór de formules. Een coëfficiënt 1 schrijf je in de uiteindelijke vergelijking niet op.',hint:'Begin met zuurstof: één O₂ bevat twee O-atomen. Met hoeveel hele watermoleculen kom je op twee O-atomen? Controleer daarna waterstof.'}
];
const MAX=6;
export function fabrieksTabel(stap, aantallen){
 const [a,b,c]=aantallen, chem=stap===3;
 if(!voorbeelden[stap] || aantallen.length!==3 || aantallen.some(x=>!Number.isInteger(x)||x<1||x>MAX)) throw Error('Ongeheel of ongeldig aantal');
 const rijen=chem?[['Waterstof (H)',2*a,2*c],['Zuurstof (O)',2*b,c]]:[['Frames',a,c],['Wielen',2*b,voorbeelden[stap].n*c]];
 const gelijk=rijen.every(([,l,r])=>l===r);
 const gcd=(x,y)=>y?gcd(y,x%y):x;
 const deler=gcd(gcd(a,b),c);
 return {rijen,gelijk,klein:gelijk&&deler===1,deler};
}
const p=(x,y)=>[x,y];
const frame=(type)=>{
 if(type===0) return '<g stroke="#345a66" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-21 7 L-9 -12 L10 7 L-21 7 M-9 -12 L18 -10 L10 7 M18 -10 L23 7 M-9 -12 L-12 -19 M-18 -19 H-4 M18 -10 L16 -21 H25"/><circle cx="10" cy="7" r="3" fill="#dbe4e6"/></g>';
 if(type===1) return '<g stroke="#345a66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"><path fill="#d7a762" d="M-22 -15 L22 -15 L22 15 L-22 15Z"/><path fill="#7898a2" d="M-16 -10 H-1 V10 H-16Z"/><path stroke="#345a66" fill="none" d="M5 -10 H16 L22 0 L16 10 H5 M-22 -20 V20 M22 -20 V20"/><circle cx="8" cy="0" r="5" fill="#e1e9e9"/><path d="M8 0 L4 -3" fill="none"/></g>';
 return '<g stroke="#345a66" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M-16 -15 V15 M-16 0 L14 0 L24 0 M-16 -12 L9 0 L-16 12" fill="none"/><rect x="-15" y="-8" width="13" height="16" rx="3" fill="#d7a762"/><path d="M15 -8 V8" fill="none"/><circle cx="2" cy="0" r="3" fill="#dbe4e6"/></g>';
};
const wheelPos=[ [p(-21,7),p(23,7)], [p(-22,-19),p(22,-19),p(-22,19),p(22,19)], [p(-16,-15),p(-16,15),p(24,0)] ];
const pairColors=['#355a77','#84694a','#58705d','#735d89','#526b78','#805d60'];
const wheel=(type,color)=>type===0
 ? '<circle r="10" fill="#fff" stroke="'+color+'" stroke-width="3"/><g stroke="#9ba8ac" stroke-width=".8"><path d="M-8 0 H8 M0 -8 V8 M-5.7 -5.7 L5.7 5.7 M-5.7 5.7 L5.7 -5.7"/></g><circle r="2" fill="#52616a"/>'
 : '<rect x="-6.5" y="-10" width="13" height="20" rx="4" fill="'+color+'" stroke="#25343c" stroke-width="1"/><path d="M-2 -8 V8 M2 -8 V8" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>';
function atom(symbol){return '<circle r="10" fill="'+(symbol==='H'?'#f7f8fb':'#cc4e47')+'" stroke="#596578" stroke-width="1.6"/><text y="4" text-anchor="middle" fill="'+(symbol==='H'?'#202d3f':'#fff')+'" font-size="12" font-weight="700">'+symbol+'</text>';}
const place=(svg,x,y)=>'<g transform="translate('+x+' '+y+')">'+svg+'</g>';
const grid=(i,x,y,dx,dy,cols=3)=>p(x+i%cols*dx,y+Math.floor(i/cols)*dy);
const add=(a,b)=>a.map((x,i)=>x+b[i]);
function tekenen(stap,ns,moving=false){
 const [a,b,c]=ns,chem=stap===3, n=voorbeelden[stap].n;
 const frames=[],wheels=[],targets=[],bonds=[];
 const compact=Math.max(a,b,c)<=3, scale=compact?1.23:1, hoogte=compact?236:328, split=compact?103:166, by=compact?157:217;
 const ss=svg=>'<g transform="scale('+scale+')">'+svg+'</g>';
 const offset=xy=>xy.map(x=>x*scale);
 const beginA=i=>grid(i,48,57,79,63);
 const beginB=i=>grid(i,48,by,79,50);
 const target=i=>grid(i,359,73,91,compact?98:94,2);
 for(let i=0;i<c;i++){
   const xy=target(i);
   if(chem){
    const rel=[p(-15,8),p(15,8),p(0,-8)];
    bonds.push(place(ss('<path d="M-15 8 L0 -8 L15 8" stroke="#8795a3" stroke-width="3" fill="none"/>'),...xy));
    for(let j=0;j<3;j++)targets.push({kind:j===2?'O':'H',pos:add(xy,offset(rel[j])),svg:ss(atom(j===2?'O':'H'))});
   }else{
    targets.push({kind:'frame',pos:xy,svg:ss(frame(stap))});
    for(let j=0;j<n;j++) targets.push({kind:'wheel',pos:add(xy,offset(wheelPos[stap][j])),svg:ss(wheel(stap,'#355a77'))});
   }
 }
 for(let i=0;i<a;i++){
   const xy=beginA(i);
   if(chem){ for(let j=0;j<2;j++) frames.push({kind:'H',pos:add(xy,offset(p(j?11:-11,0))),svg:ss(atom('H'))});}
   else frames.push({kind:'frame',pos:xy,svg:ss(frame(stap))});
 }
 for(let i=0;i<b;i++){
   const xy=beginB(i);
   for(let j=0;j<2;j++) wheels.push({kind:chem?'O':'wheel',pos:add(xy,offset(p(j?13:-13,0))),svg:ss(chem?atom('O'):wheel(stap,pairColors[i]))});
 }
 const parts=[...frames,...wheels], matched=[];
 for(const from of parts){const to=targets.find(t=>!t.used&&t.kind===from.kind);if(to){to.used=true;matched.push({...from,to:to.pos});}}
 const complete=fabrieksTabel(stap,ns).gelijk;
 const leftBackdrop=Array.from({length:b},(_,i)=>place(ss('<rect x="-30" y="-17" width="60" height="34" rx="5" fill="#eef2f5" stroke="#b6c4cd" stroke-dasharray="3 2"/>'),...beginB(i))).join('');
 const startBonds=chem?Array.from({length:a},(_,i)=>place(ss('<path d="M-11 0 H11" stroke="#8795a3" stroke-width="3"/>'),...beginA(i))).join('')+Array.from({length:b},(_,i)=>place(ss('<path d="M-13 0 H13" stroke="#8795a3" stroke-width="3"/>'),...beginB(i))).join(''):'';
 const result=targets.map(t=>{const from=complete?matched.find(m=>m.to===t.pos):null;return place(from?.svg||t.svg,...t.pos);}).join('');
 const source=parts.map(t=>place(t.svg,...t.pos)).join('');
 const arrows='<path d="M275 160 H302" stroke="#6d28d9" stroke-width="3"/><path d="M297 154 L304 160 L297 166" stroke="#6d28d9" stroke-width="3" fill="none"/>';
 const svg='<svg class="ff-svg" viewBox="0 0 540 '+hoogte+'" aria-hidden="true"><rect x="3" y="3" width="260" height="'+(hoogte-6)+'" rx="12" fill="#f3f6f9" stroke="#d7e0e6"/><rect x="312" y="3" width="225" height="'+(hoogte-6)+'" rx="12" fill="#f3f6f9" stroke="#d7e0e6"/><path d="M14 '+split+' H252" stroke="#bbc9d2" stroke-dasharray="4 4"/><g font-size="14" fill="#354758" font-weight="700"><text x="15" y="25">'+(chem?'H₂ · '+a+' moleculen':'Frames · '+a)+'</text><text x="15" y="'+(split+22)+'">'+(chem?'O₂ · '+b+' moleculen':'Wielsets · '+b)+'</text><text x="324" y="25">'+(chem?'H₂O · '+c+' moleculen':c+' '+(c===1?voorbeelden[stap].naam:voorbeelden[stap].meervoud))+'</text></g>'+arrows+
   (moving&&complete ? '<g class="ff-sourcebg">'+leftBackdrop+startBonds+'</g><g class="ff-productbonds" opacity="0">'+bonds.join('')+'</g>'+matched.map((t,i)=>'<g class="ff-part" data-x="'+t.pos[0]+'" data-y="'+t.pos[1]+'" data-tx="'+t.to[0]+'" data-ty="'+t.to[1]+'" transform="translate('+t.pos.join(' ')+')">'+t.svg+'</g>').join('') : leftBackdrop+startBonds+source+bonds.join('')+result)+'</svg>';
 return svg;
}
export function startFabriek(root,naarReactie){
 let stap=0, ns=[1,1,1], moves=[], playing=false, assembled=false, animEpoch=0;
 const bewaren=voorbeelden.map(()=>[1,1,1]);
 root.innerHTML='<summary>Introductie: de fietsenfabriek</summary><div class="ff-content"><div class="ff-head"><h2>Van onderdelen naar verhoudingen</h2><button class="btn sec" type="button" data-ff-skip>Direct naar reactievergelijkingen</button></div><div class="ff-steps" role="group" aria-label="Kies een uitlegstap"></div><div class="ff-grid"><div class="ff-work"><h3 data-ff-title></h3><p data-ff-task></p><div data-ff-controls></div><table class="ctab ff-table"><caption class="small">Tel per rij.</caption><thead><tr><th scope="col">Onderdeel</th><th scope="col" data-ff-left></th><th scope="col" data-ff-right></th><th scope="col">Gelijk?</th></tr></thead><tbody data-ff-rows></tbody></table><p class="ff-result" role="status" aria-live="polite"></p><details class="ff-hint"><summary>Ik snap het nog niet</summary><p data-ff-hint></p></details><div class="actions"><button type="button" class="btn sec" data-ff-reset>Opnieuw</button><button type="button" class="btn sec" data-ff-prev>← Vorige</button><button type="button" class="btn" data-ff-next>Volgende →</button></div></div><div class="ff-picture"><div class="ff-picture-labels"><b data-ff-in></b><b data-ff-out></b></div><div data-ff-svg></div><p class="small ff-alt" data-ff-alt></p><button class="btn sec" type="button" data-ff-animate>▶ Monteer de voertuigen</button><p class="small" data-ff-message></p></div></div><p class="ff-transfer">In een fabriek worden in werkelijkheid duizenden fietsen gemaakt. Bij reacties doen heel veel moleculen mee. De kleinste gehele getallen geven alleen de verhouding aan: je verandert nooit het aantal onderdelen in één voertuig of het aantal atomen in één formule.</p></div>';
 const find=s=>root.querySelector(s), btn=()=>find('[data-ff-animate]');
 function stop(){animEpoch++;for(const a of moves)a.cancel();moves=[];playing=false;assembled=false;}
 function close(){stop();root.open=false;naarReactie();}
 function switchStap(n){if(n<0||n>3)return;stop();stap=n;ns=bewaren[stap].slice();find('.ff-hint').open=false;render(true);}
 function render(all=false){
  const v=voorbeelden[stap], chem=stap===3, r=fabrieksTabel(stap,ns);
  if(all){
   find('.ff-steps').innerHTML=voorbeelden.map((x,i)=>'<button type="button" class="chipbtn" data-ff-step="'+i+'" aria-pressed="'+(i===stap)+'">'+x.titel+'</button>').join('');
   find('[data-ff-title]').textContent=v.titel;find('[data-ff-task]').textContent=v.opdracht;
   find('[data-ff-hint]').textContent=v.hint;
   find('[data-ff-left]').textContent=chem?'Vóór':'Inkoop';
   find('[data-ff-right]').textContent=chem?'Na':'Verkoop';
   find('[data-ff-in]').textContent=chem?'Beginstoffen':'Inkoop';
   find('[data-ff-out]').textContent=chem?'Reactieproducten':'Verkoop';
   const labels=chem?['H₂','O₂','H₂O']:['Frames','Sets wielen',v.meervoud[0].toUpperCase()+v.meervoud.slice(1)];
   find('[data-ff-controls]').innerHTML=labels.map((l,i)=>'<div class="ff-coef"><span>'+l+'</span><button type="button" class="stp" data-ff-i="'+i+'" data-ff-d="-1" aria-label="Minder '+l+'">−</button><output data-ff-number="'+i+'"></output><button type="button" class="stp" data-ff-i="'+i+'" data-ff-d="1" aria-label="Meer '+l+'">+</button></div>').join('');
   find('.ff-transfer').hidden=!chem;find('[data-ff-prev]').disabled=stap===0;find('[data-ff-next]').textContent=chem?'Naar reactievergelijkingen →':'Volgende →';
  }
  for(let i=0;i<3;i++){find('[data-ff-number="'+i+'"]').textContent=ns[i];find('[data-ff-i="'+i+'"][data-ff-d="-1"]').disabled=ns[i]===1;find('[data-ff-i="'+i+'"][data-ff-d="1"]').disabled=ns[i]===MAX;}
  find('[data-ff-rows]').innerHTML=r.rijen.map(([label,l,h])=>'<tr><th scope="row">'+label+'</th><td class="num2">'+l+'</td><td class="num2">'+h+'</td><td class="mk '+(l===h?'ok':'no')+'">'+(l===h?'✓ Ja':'✗ Nee')+'</td></tr>').join('');
  const mismatch=r.rijen.find(([,l,h])=>l!==h);
  const result=r.klein?'✓ Klopt: dit zijn de kleinste gehele aantallen.':r.gelijk?'✓ Beide rijen kloppen, maar deel alle getallen door '+r.deler+' voor de kleinste verhouding.':'Kijk naar '+mismatch[0].toLowerCase()+': '+mismatch[1]+' '+(chem?'vóór':'inkoop')+', '+mismatch[2]+' '+(chem?'na':'verkoop')+'. Maak de rij gelijk en tel daarna opnieuw.';
  find('.ff-result').textContent=result;find('.ff-result').classList.toggle('ff-good',r.klein);
  find('[data-ff-svg]').innerHTML=tekenen(stap,ns);
  find('[data-ff-alt]').textContent=chem?(ns[0]===1?'':ns[0]+' ')+'H₂ + '+(ns[1]===1?'':ns[1]+' ')+'O₂ → '+(ns[2]===1?'':ns[2]+' ')+'H₂O':ns[0]+' '+(ns[0]===1?'frame':'frames')+' + '+ns[1]+' '+(ns[1]===1?'set':'sets')+' van 2 wielen → '+ns[2]+' '+(ns[2]===1?v.naam:v.meervoud);
  btn().disabled=!r.gelijk;btn().textContent=chem?'▶ Laat de atomen hergroeperen':'▶ Monteer de voertuigen';
  find('[data-ff-message]').textContent=r.gelijk?'Bekijk hoe alle '+(chem?'atomen':'onderdelen')+' worden gebruikt.':'Maak eerst beide rijen gelijk. De afbeelding rechts is je geplande verkoop of reactieproduct.';
 }
 function animate(){
  if(playing){moves.forEach(a=>a.pause());playing=false;btn().textContent='▶ Verder afspelen';return;}
  if(moves.length&&!assembled){moves.forEach(a=>a.play());playing=true;btn().textContent='⏸ Pauzeren';return;}
  stop();const token=animEpoch;find('[data-ff-svg]').innerHTML=tekenen(stap,ns,true);
  find('[data-ff-message]').textContent=stap===3?'Alle atomen worden opnieuw gegroepeerd. Er blijft niets over.':'Alle onderdelen gaan van links naar rechts. Er blijft niets over.';
  const parts=[...root.querySelectorAll('.ff-part')], reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const el of parts){const {x,y,tx,ty}=el.dataset;
   const anim=el.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'translate('+tx+'px,'+ty+'px)'}],{duration:reduced?0:1500,fill:'forwards',easing:'ease-in-out'});moves.push(anim);
  }
  playing=true;btn().textContent='⏸ Pauzeren';
  Promise.all(moves.map(a=>a.finished)).then(()=>{if(token!==animEpoch)return;playing=false;assembled=true;root.querySelector('.ff-productbonds')?.setAttribute('opacity','1');root.querySelector('.ff-sourcebg')?.setAttribute('opacity','.35');btn().textContent='↻ Nogmaals afspelen';find('[data-ff-message]').textContent='Alle '+(stap===3?'atomen zijn behouden':'frames en wielen zijn gebruikt')+'.';}).catch(()=>{});
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!root.contains(b))return;
  if(b.hasAttribute('data-ff-step')){const newStep=+b.dataset.ffStep; switchStap(newStep);find('[data-ff-step="'+newStep+'"]').focus();return;}
  if(b.hasAttribute('data-ff-i')){const i=+b.dataset.ffI;stop();ns[i]=Math.max(1,Math.min(MAX,ns[i]+ +b.dataset.ffD));bewaren[stap]=ns.slice();render();if(b.disabled)find('[data-ff-i="'+i+'"][data-ff-d="'+(-Number(b.dataset.ffD))+'"]').focus();return;}
  if(b.hasAttribute('data-ff-reset')){stop();ns=[1,1,1];bewaren[stap]=ns.slice();render();}
  if(b.hasAttribute('data-ff-prev'))switchStap(stap-1);
  if(b.hasAttribute('data-ff-next'))stap===3?close():switchStap(stap+1);
  if(b.hasAttribute('data-ff-skip'))close();
  if(b.hasAttribute('data-ff-animate'))animate();
 });
 root.addEventListener('toggle',()=>{if(!root.open){stop();render();}});
 render(true);
 return {verberg(){stop();render();root.hidden=true;},toon(inleiding=true){root.hidden=false;if(!inleiding)root.open=false;}};
}
