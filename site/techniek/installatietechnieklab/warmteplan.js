// Eén warme en één koude stroom met gelijke warmtecapaciteitsstroom, tegenstroom.
export function plan(ua,minimaal){
  const q=Math.min(80*ua/(1+ua),80-minimaal,60);
  const verlies=293.15*(Math.log((373.15-q)/373.15)+Math.log((293.15+q)/293.15));
  return {q,verlies};
}
if(typeof document!=='undefined'){
  const box=document.querySelector('#proef30');
  const [u,m]=box.querySelectorAll('input');
  function toon(){
    const {q,verlies}=plan(+u.value,+m.value);
    const n=x=>x.toFixed(1).replace('.',',');
    box.querySelector('svg').innerHTML=`
    <path d="M37 20V170H267" fill="none" stroke="#345"/>
    <path d="M37 40L257 ${40+q*1.3}" stroke="#b04022" stroke-width="4"/>
    <path d="M37 ${144-q*1.3}L257 144" stroke="#006788" stroke-width="4"/>
    <text x="4" y="34">100</text><text x="215" y="${33+q*1.3}">${n(100-q)}</text>
    <text x="43" y="${163-q*1.3}">${n(20+q)}</text><text x="237" y="163">20</text>
    <text x="40" y="194">Warm → · ← Koud (°C)</text>`;
    box.querySelector('output').textContent=`NTU ${u.value} · minimale afstand ${m.value} K · werkelijk ${n(80-q)} K. Hergebruik ${n(q)} kW · bijverwarmen en nakoelen elk ${n(60-q)} kW. Effectiviteit ${n(q/80*100)}%. Exergie vernietigd in de wisselaar ${n(verlies)} kW.`;
  }
  box.oninput=toon;toon();
}
