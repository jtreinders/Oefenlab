// Twee gelijke, ideaal gemengde kamers. Regen op 100 m², stap van één minuut.
// open is de deuropening van 0 (dicht) tot 1 (helemaal open).
export function balans(open,regen,grond,tijd){
  let a=0,b=0,vat=0,put=0,bodem=0,straat=0;
  for(let i=0;i<tijd;i++){
    const wissel=.12*open*(a-b);
    a+=(i<10?1:0)-wissel;
    b+=wissel;
    vat+=regen/600;
    const riool=Math.min(vat,.03);
    put+=riool;vat-=riool;
    const zak=Math.min(vat,grond/1000);
    bodem+=zak;vat-=zak;
    straat+=Math.max(0,vat-1);
    vat=Math.min(1,vat);
  }
  return {a,b,vat,put,bodem,straat};
}
const box=globalThis.document?.querySelector?.('#proef30');
if(box){
  const [deur,r,g,t]=box.querySelectorAll('select,input');
  const svg=box.querySelector('svg');
  const start=box.querySelector('#stappen30');
  let loopt=false, zichtbaar=false;
  function bediening(){
    start.textContent=loopt?'Pauze':'Speel minuten';
    if(loopt&&zichtbaar&&!document.hidden)svg.unpauseAnimations();
    else svg.pauseAnimations();
  }
  function toon(){
    const tijd=+t.value, open=+deur.value;
    const {a,b,vat,put,bodem,straat}=balans(open,+r.value,+g.value,tijd);
    const vorige=balans(open,+r.value,+g.value,Math.max(0,tijd-1));
    const n=x=>x.toFixed(2).replace('.',',');
    // Elke afvoer tekent de werkelijke hoeveelheid van de laatst voltooide minuut.
    const baan=(id,pad,debiet,kleur='#007397',buis=true)=>`
      <g id="${id}">
      ${buis?`<path d="${pad}" fill="none" stroke="#274457" stroke-width="12"/>
      <path d="${pad}" fill="none" stroke="#d2ecf7" stroke-width="8"/>`:''}
      ${debiet>1e-9?`<path d="${pad}" fill="none" stroke="${kleur}" stroke-width="4" stroke-dasharray="5 12">
      <animate attributeName="stroke-dashoffset" from="17" to="0" dur="${.2+.25/(1+debiet*30)}s" repeatCount="indefinite"/></path>`:''}
      </g>`;
    const peil=291-70*vat;
    svg.innerHTML=`
      <path d="M10 110V30H290V110ZM150 30V58" fill="#f6f7fa" stroke="#253950" stroke-width="5"/>
      <rect x="13" y="33" width="134" height="74" fill="#354358" opacity="${a/12}"/>
      <rect x="153" y="33" width="134" height="74" fill="#354358" opacity="${b/12}"/>
      <path d="M150 58v49" stroke="#965023" stroke-width="5" transform="rotate(${open?90:0} 150 58)"/>
      <circle cx="150" cy="58" r="4" fill="#253950"/>
      ${tijd<10?'<path d="M40 107Q16 96 37 74L39 90L51 82Q60 102 40 107" fill="#ed722c"><animateTransform attributeName="transform" type="rotate" values="-6 40 107;6 40 107;-6 40 107" dur="1s" repeatCount="indefinite"/></path>':''}
      ${baan('rook','M63 84H236',b-vorige.b,'#472c24',false)}
      <text x="10" y="20">A · ${n(a)}</text><text x="165" y="20">B · ${n(b)}</text>
      <text x="10" y="134">Deur ${open?'open':'dicht'} · rook per kamer</text>
      <text x="9" y="162">Regen</text>
      ${baan('regen','M34 171V203H72',tijd?+r.value/600:0)}
      ${baan("verdeler","M72 203H130",put-vorige.put+bodem-vorige.bodem)}
      ${baan('riool','M130 203H192',put-vorige.put)}
      ${baan('bodem','M130 203V166H193',bodem-vorige.bodem)}
      <rect x="14" y="${peil}" width="86" height="${291-peil}" fill="#67bfdf"/>
      <path d="M12 210V293H102V227" stroke="#253950" stroke-width="4" fill="none"/>
      ${baan('opslag','M72 203V'+peil,vat-vorige.vat+straat-vorige.straat,'#007397',false)}
      ${baan('overloop','M94 221H162V254H192',straat-vorige.straat)}
      <circle cx="72" cy="203" r="5" fill="#007397"/>
      <circle cx="130" cy="203" r="5" fill="#007397"/>
      <path d="M38 222V291" stroke="#344655" stroke-width="2"/>
      <rect x="25" y="${peil-7}" width="26" height="8" rx="4" fill="#ad4b17"/>
      <text x="8" y="320">Buffer 1 m³</text><text x="199" y="260">Straat ${n(straat)}</text>
      <text x="199" y="208">Riool ${n(put)}</text><text x="199" y="171">Bodem ${n(bodem)}</text>`;
    box.querySelector('output').textContent=`Minuut ${tijd} · rookbron ${tijd<10?'actief':'uit vanaf minuut 10'} · rook totaal ${n(a+b)} eenheden. Regen ${r.value} mm/h · infiltratiecapaciteit ${g.value} L/min. Op 100 m² viel ${n(r.value*tijd/600)} m³. In de buffer zit ${n(vat)} m³. Alle watertellers in m³.`;
    box.querySelector('.duiding').textContent=(open?'Door de deuropening mengt rook zich met de lucht in B. ':'De deur sluit de kamers van elkaar af. ')+(straat>0?'De buffer is vol. Het overschot stroomt naar de straat.':vat>0?'De vlotter stijgt met de waterstand.':'De buffer blijft leeg.');
    const detail=box.querySelector('#detail30');
    detail.textContent=[
      'De wand sluit de kamers af. Alleen de open deur geeft rook door. Deze minuut ging '+n(b-vorige.b)+' eenheid naar B.',
      'De verdeler stuurt eerst water naar het riool en dan naar de bodem. Deze minuut ging '+n((put-vorige.put)*1000)+' L naar het riool en '+n((bodem-vorige.bodem)*1000)+' L naar de bodem.',
      'De oranje vlotter volgt het peil. De overloop ligt op 1 m³. Deze minuut ging '+n((straat-vorige.straat)*1000)+' L naar de straat.'
    ][onderdeel];
    bediening();
  }
  let onderdeel=0;
  box.querySelectorAll('[data-deel]').forEach((knop,i)=>knop.onclick=()=>{
    onderdeel=i;
    toon();
  });
  start.onclick=()=>{
    loopt=!loopt;
    if(loopt&&+t.value===+t.max)t.value=0;
    toon();
  };
  new IntersectionObserver(([e])=>{zichtbaar=e.isIntersecting;bediening()}).observe(svg);
  document.addEventListener('visibilitychange',bediening);
  setInterval(()=>{
    if(!loopt||!zichtbaar||document.hidden)return;
    t.stepUp();
    if(t.value===t.max)loopt=false;
    toon();
  },850);
  box.oninput=()=>{loopt=false;toon()};
  toon();
}
