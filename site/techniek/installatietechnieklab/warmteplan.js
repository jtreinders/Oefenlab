// Eén warme en één koude stroom met gelijke warmtecapaciteitsstroom, tegenstroom.
export function plan(ua,minimaal){
  const q=Math.min(80*ua/(1+ua),80-minimaal,60);
  const verlies=293.15*(Math.log((373.15-q)/373.15)+Math.log((293.15+q)/293.15));
  return {q,verlies};
}
if(typeof document!=='undefined'){
  const box=document.querySelector('#proef30');
  const [u,m]=box.querySelectorAll('input');
  const svg=box.querySelector('svg'), knop=box.querySelector('#beweeg30');
  let zichtbaar=false,pauze=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function speel(){
    knop.textContent=pauze?'Beweging starten':'Beweging pauzeren';
    if(zichtbaar&&!pauze&&!document.hidden)svg.unpauseAnimations();else svg.pauseAnimations();
  }
  knop.onclick=()=>{pauze=!pauze;speel()};
  new IntersectionObserver(([e])=>{zichtbaar=e.isIntersecting;speel()}).observe(svg);
  document.addEventListener('visibilitychange',speel);
  function kanaal(pad,kleur){
    return `<path d="${pad}" stroke="#263d52" stroke-width="24"/>
    <path d="${pad}" stroke="#f7f7f7" stroke-width="19"/>
    <path d="${pad}" stroke="${kleur}" stroke-width="6" stroke-dasharray="10 18">
    <animate attributeName="stroke-dashoffset" from="28" to="0" dur=".9s" repeatCount="indefinite"/></path>`;
  }
  function toon(){
    const {q,verlies}=plan(+u.value,+m.value);
    const n=x=>x.toFixed(1).replace('.',',');
    const pijlen=Array.from({length:Math.ceil(q/6)},(_,i)=>`
      <path d="M${43+23*i} 254v15m-5 -5l5 5 5 -5" fill="none" stroke="#794aaa" stroke-width="3">
      <animateTransform attributeName="transform" type="translate" from="0 0" to="0 12" dur="${.5+(60-q)/40}s" repeatCount="indefinite"/>
      </path>`).join('');
    svg.innerHTML=`
    <path d="M37 20V177H267" fill="none" stroke="#345"/>
    <path d="M37 40L257 ${40+q*1.3}" stroke="#b04022" stroke-width="4"/>
    <path d="M37 ${144-q*1.3}L257 144" stroke="#006788" stroke-width="4"/>
    <text x="0" y="25">100</text><text x="260" text-anchor="end" y="${19+q*1.3}">${n(100-q)}</text>
    <text x="39" y="${171-q*1.3}">${n(20+q)}</text><text x="237" y="163">20</text>
    <text x="40" y="197">Warm → · ← Koud (°C)</text>
    <text x="12" y="219">100 °C →</text><text x="192" y="219">${n(100-q)} °C</text>
    ${kanaal('M12 238H288','#b04022')}
    <rect x="27" y="251" width="246" height="34" fill="#eae3f5"/>
    ${pijlen}
    ${kanaal('M288 298H12','#006788')}
    <text x="12" y="329">${n(20+q)} °C</text><text x="193" y="329">← 20 °C</text>`;
    box.querySelector('#wand30').textContent=`De warme stroom staat ${n(q)} kW af. De koude neemt precies ${n(q)} kW op. De wand geleidt energie en houdt de stoffen uit elkaar. Links is het verschil 100 − ${n(20+q)} = ${n(80-q)} K. Rechts is het ${n(100-q)} − 20 = ${n(80-q)} K.`;
    box.querySelector('.duiding').textContent=q===0?'Beide stromen bewegen. Door de wand gaat geen warmte.':
      'De paarse pijlen tonen energie door de scheidingswand. '+(q===60?'Beide doeltemperaturen zijn bereikt.':80-q<=+m.value?'De minimale temperatuurafstand begrenst de overdracht.':'De grootte van de wisselaar begrenst de overdracht.');
    speel();
    box.querySelector('output').textContent=`NTU ${u.value} · minimale afstand ${m.value} K · werkelijk ${n(80-q)} K. Hergebruik ${n(q)} kW · bijverwarmen en nakoelen elk ${n(60-q)} kW. Effectiviteit ${n(q/80*100)}%. Exergie vernietigd in de wisselaar ${n(verlies)} kW.`;
  }
  box.oninput=toon;toon();
}
