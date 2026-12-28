/* Kijk in de brander: gas en lucht mengen zich in de schoorsteen. Zuivere functies van de tijd en de twee standen.
   Schematisch: deeltjes sterk vergroot en vertraagd, aantallen niet op schaal (in het echt is er per gasdeeltje veel meer lucht nodig). */
const klem=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),meng=(a,b,t)=>a+(b-a)*t,r1=n=>n.toFixed(1);
export const GAS='#e08a1e',LUCHT='#3f86c8';
const X=230,MOND=150,VOET=362,HALF=34;
/** Aantal deeltjes dat hoort bij de stand van de gasregelknop en de luchtschijf. */
export const aantallen=(lucht,gas)=>gas<=.02?{gas:0,lucht:0}:{gas:Math.max(3,Math.round(14*gas)),lucht:Math.round(34*klem(lucht)*(.4+.6*gas))};
/* f loopt van 0 (inlaat) naar 1 (brandermond); m is hoe ver het mengen gevorderd is */
const plek=(soort,i,f,t)=>{
  const doel=X+(((i*.618034+(soort==='gas'?.13:.55))%1)*2-1)*(HALF-8),tril=Math.sin(t*6+i*2.7)*2.2;
  if(soort==='gas'){const m=klem((f-.18)/.6);return {x:meng(X+Math.sin(i*4)*3,doel,m*m*(3-2*m))+tril,y:meng(VOET,MOND,f)};}
  const zij=i%2?1:-1,in0=.24;
  if(f<in0){const q=f/in0;return {x:X+zij*meng(150,30,q),y:VOET-34+Math.sin(i*1.9)*6-q*q*8+tril*.5};}
  const q=(f-in0)/(1-in0),m=klem(q/.7);return {x:meng(X+zij*30,doel,m*m*(3-2*m))+tril,y:meng(VOET-42,MOND,q)};
};
export function deeltjes(lucht,gas,t){
  const n=aantallen(lucht,gas),uit=[];
  for(const [soort,N,v] of [['gas',n.gas,.23],['lucht',n.lucht,.2]])for(let i=0;i<N;i++)uit.push({soort,i,...plek(soort,i,(t*v+i/N+(i*.37%1)*.05)%1,t)});
  return uit;
}
export function mengingSVG(lucht,gas,t=0){
  const soort=gas<=.02?'uit':lucht<.25?'geel':lucht<.7?'blauw':'ruisend',open=30*klem(lucht),g=.5+.5*gas,H=soort==='geel'?118*g:(100-34*lucht)*g,zw=soort==='geel'?Math.sin(t*7)*5:0;
  const vlam=(b,h,k,o)=>`<path d="M${X-b} ${MOND-6}C${X-b*1.3} ${r1(MOND-h*.4)} ${r1(X-b*.4+zw)} ${r1(MOND-h*.8)} ${r1(X+zw)} ${r1(MOND-h)}C${r1(X+b*.4+zw)} ${r1(MOND-h*.8)} ${X+b*1.3} ${r1(MOND-h*.4)} ${X+b} ${MOND-6}Z" fill="${k}" opacity="${o}"/>`;
  let s=soort==='uit'?'':soort==='geel'?vlam(34,H,'#f5a623',.85)+vlam(18,H*.6,'#ffe9a0',.9):vlam(34,H,'#7fb0f2',.75)+vlam(20,H*.42,'#3d6fd0',.7);
  // wand van de schoorsteen en de schouw, opengewerkt
  const w=z=>`<path d="M${X+z*HALF} ${MOND}V${VOET-96}Q${X+z*HALF} ${VOET-70} ${X+z*66} ${VOET-54}" fill="none" stroke="#7d8c98" stroke-width="7" stroke-linecap="round"/><path d="M${X+z*66} ${VOET-20}H${X+z*8}" stroke="#7d8c98" stroke-width="7" stroke-linecap="round"/><rect x="${z>0?X+63:X-70}" y="${r1(VOET-54+open)}" width="7" height="${r1(34-open)}" fill="#37424c"/>`;
  s+=w(1)+w(-1)+`<path d="M${X-8} ${VOET+22}V${VOET-22}L${X-3} ${VOET-30}H${X+3}L${X+8} ${VOET-22}V${VOET+22}Z" fill="#c5ced6" stroke="#5e6d79" stroke-width="2"/><path d="M${X+8} ${VOET+13}H${X+140}" stroke="#a5443b" stroke-width="15"/>`;
  for(const d of deeltjes(lucht,gas,t))s+=`<circle data-soort="${d.soort}" cx="${r1(d.x)}" cy="${r1(d.y)}" r="${d.soort==='gas'?5:4.4}" fill="${d.soort==='gas'?GAS:LUCHT}" stroke="#fff" stroke-width="1"/>`;
  // lucht die van buiten bij de vlam komt
  if(soort!=='uit')for(let i=0;i<8;i++){const q=(t*.22+i/8)%1,z=i%2?1:-1;s+=`<circle cx="${r1(X+z*meng(120,34,q))}" cy="${r1(MOND-14-i*7-q*14)}" r="4.4" fill="${LUCHT}" opacity="${r1(Math.min(1,(1-q)*4))}"/>`;}
  const l=(x,y,k,u,a='start')=>`<text x="${x}" y="${y}" font-size="17" font-weight="700" text-anchor="${a}" fill="${k}">${u}</text>`;
  s+=l(X+90,VOET+40,'#9a5a00','gas')+l(X-168,VOET-62,'#24659c','lucht')+(soort==='uit'?'':l(X+52,MOND+54,'#16233b',soort==='geel'?'bijna':'gas en lucht')+l(X+52,MOND+76,'#16233b',soort==='geel'?'alleen gas':'mengen zich'));
  return s;
}
export function mengingTekst(lucht,gas){
  if(gas<=.02)return ['Geen gas','De gasregelknop is dicht. Er stroomt niets en er is geen vlam.'];
  if(lucht<.25)return ['Bijna alleen gas','De luchtschijf is dicht. Lucht komt pas bij de vlam erbij. Dat is te weinig: de vlam is geel.'];
  if(lucht<.7)return ['Gas en lucht mengen zich','Door de opening stroomt lucht naar binnen. In de vlam is genoeg zuurstof: hij is blauw.'];
  return ['Veel lucht bij het gas','De opening is groot. Gas en lucht zijn goed gemengd: de vlam ruist en is het heetst.'];
}
/** Bewegende doorsnede in een element; dezelfde functies als maakBrander. */
export function maakMenging(el,o){
  let st={lucht:.5,gas:.6,...o},stop=false;const A=window.OefenlabAnimatie,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.innerHTML='<svg viewBox="0 0 460 412" role="img"></svg>';const svg=el.firstChild;
  const teken=()=>{svg.innerHTML=mengingSVG(st.lucht,st.gas,rm?2.3:A.now()/1000);};
  const naam=()=>{const [k,u]=mengingTekst(st.lucht,st.gas);svg.setAttribute('aria-label',`Doorsnede van de brander. ${k}. ${u}`);};
  let vorig=0;const lus=nu=>{if(stop||!el.isConnected)return;if(nu-vorig>=32){vorig=nu;teken();}A.frame(lus);};
  naam();teken();if(!rm)A.frame(lus);
  return {svg,zet(n){Object.assign(st,n);naam();teken();},stop(){stop=true;}};
}
