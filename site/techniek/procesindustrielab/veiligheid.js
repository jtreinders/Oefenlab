// Abstract gas bij vast volume en vaste temperatuur. Eén stap per tijdvak.
export function vat(storing, doel, tijd) {
  let p = 3, uit = 0, veilig = 0, regel = 0, lift = 0;
  const lijn = [p];
  for (let i=0; i<tijd; i++) {
    const meting = storing===2 ? p-2 : p;
    regel = storing===1 ? 0 : Math.min(1,Math.max(0,.5+.4*(meting-doel)));
    lift = Math.min(1, Math.max(0,p-5));
    const af = regel*Math.sqrt(Math.max(0,(p-1)/2));
    uit += af;
    veilig += lift;
    p += .5-af-lift;
    lijn.push(p);
  }
  return {p,uit,veilig,regel,lift,lijn};
}
if(typeof document!=='undefined'){
  const box=document.querySelector('#proef30');
  const [f,d,t]=box.querySelectorAll('select,input');
  const beeld=box.querySelector('svg');
  function toon(){
    const {p,uit,veilig,regel,lift,lijn}=vat(+f.value,+d.value,+t.value);
    const y=61-24*lift;
    const inlaat='M8 126H66';
    const uitlaat='M138 126H185L192 '+(130-4*regel)+'H200L207 126H278';
    const veerpad='M102 85V'+(68-6*lift)+'H123V50H213';
    const stroom=(path,flow)=>`<path d="${path}" fill="none" stroke="#006788" stroke-width="${Math.min(3,flow*7)}" stroke-dasharray="6 12"><animate attributeName="stroke-dashoffset" from="18" to="0" dur="${.55/flow}s" repeatCount="indefinite"/></path>`;
    const route=(path,flow)=>`<path d="${path}" fill="none" stroke="#26495b" stroke-width="12"/><path d="${path}" fill="none" stroke="#c5e7ee" stroke-width="8"/>${flow?stroom(path,flow):''}`;
    beeld.innerHTML=`<rect x="61" y="80" width="82" height="93" rx="20" fill="#dbf2fa" stroke="#26495b" stroke-width="3"/>
    ${route(inlaat,+t.value ? .5 : 0)}
    ${route('M138 126H278',0)}
    ${route('M102 85V68',0)}
    <path d="M96 68V36H130V68Z" fill="#c5e7ee" stroke="none"/><path d="M96 68V36H130V44M130 56V68H108" fill="none" stroke="#26495b" stroke-width="2"/>
    ${route('M130 50H213',0)}

    <path d="M113 36${Array.from({length:6},(_,i)=>' L'+(i%2?108:118)+' '+(36+(y-36)*(i+1)/6)).join(' ')}" fill="none" stroke="#243445" stroke-width="2"/>
    <rect x="96" y="${y}" width="19" height="7" fill="#973825"/>
    ${lift?stroom(veerpad,lift):''}
    <path d="M180 110V142L212 110V142Z" fill="#f3cf87" stroke="#26495b"/>
    <path d="M178 126H214" stroke="#c5e7ee" stroke-width="8"/>
    <rect x="192" y="${114-16*regel}" width="8" height="16" fill="#793121"/>
    ${regel?stroom(uitlaat,regel):''}
    <path d="M143 94H196V106" stroke="#324758" stroke-dasharray="3" fill="none"/>
    <text x="74" y="133">${p.toFixed(2)}</text><text x="10" y="108">In</text><text x="143" y="88">PT → PC</text>
    <text x="165" y="164">Regelklep</text><text x="72" y="24">Veiligheidsklep</text>
    <text x="7" y="201">Druk</text><path d="M54 196H280" stroke="#aa4930" stroke-dasharray="4"/>
    <polyline points="${lijn.map((v,i)=>(54+9*i)+','+(246-10*v)).join(' ')}" fill="none" stroke="#006788" stroke-width="3"/>
    <text x="200" y="244">Tijd →</text>`;
    box.querySelector('output').textContent=`Na ${t.value} stappen · doeldruk ${d.value} · PT ${(p-(+f.value===2?2:0)).toFixed(2)} · drukverschil met buiten ${(p-1).toFixed(2)}. Laatste stap: regelklep ${Math.round(regel*100)}%, veiligheidsklep ${Math.round(lift*100)}%. Voorraad: 3 + ${+t.value*.5} in − ${uit.toFixed(2)} uit − ${veilig.toFixed(2)} ontlast = ${p.toFixed(2)}.`;
    box.querySelector('.duiding').textContent=['Normaal: de regelklep reageert op de gemeten druk.','Geen afvoer via de regelklep: de voorraad groeit.','Minder gemeten druk: de regelaar onderschat de werkelijke druk.'][+f.value]+(lift?' De veer is ingedrukt. Via de zijpoort ontsnapt gas.':' De veer houdt de zijroute dicht in deze stap.');
    beeld.querySelectorAll('text').forEach(label=>{
      if(!['Veiligheidsklep','Regelklep','PT → PC'].includes(label.textContent))return;
      label.style.cursor='pointer';
      label.setAttribute('role','button');
      label.setAttribute('tabindex','0');
      label.onclick=()=>{
        box.querySelector('.detail30').textContent={
          'Veiligheidsklep':'De druk duwt de rode schijf omhoog tegen de veer. Opening in de laatste stap: '+Math.round(lift*100)+'%.',
          'Regelklep':'De rode schuif bepaalt de doorgang. Opening in de laatste stap: '+Math.round(regel*100)+'%.',
          'PT → PC':'De meter meldt '+(p-(+f.value===2?2:0)).toFixed(2)+' bij een doel van '+d.value+'. De regelaar vergelijkt deze waarden voor de volgende stap.'
        }[label.textContent];
      };
      label.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();label.onclick()}};
    });
    box.querySelector('.detail30').textContent='Kies een klepnaam of PT → PC voor uitleg.';
    speel();
  }
  let zichtbaar=false,pauze=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let loopt=false;
  const knop=box.querySelector('button'), stappen=box.querySelector('#stappen30');
  function speel(){
    stappen.textContent=loopt?'Stop tijdstappen':'Speel tijdstappen';
    knop.textContent=pauze?'Beweging starten':'Beweging pauzeren';
    if(zichtbaar&&!pauze&&!document.hidden)beeld.unpauseAnimations();else beeld.pauseAnimations();
  }
  knop.onclick=()=>{pauze=!pauze;if(pauze)loopt=false;speel()};
  stappen.onclick=()=>{
    loopt=!loopt;
    if(loopt){
      pauze=false;
      if(t.value===t.max)t.value=0;
    }
    toon();
  };
  setInterval(()=>{
    if(!loopt||!zichtbaar||pauze||document.hidden)return;
    t.stepUp();
    if(t.value===t.max)loopt=false;
    toon();
  },850);
  new IntersectionObserver(([e])=>{zichtbaar=e.isIntersecting;speel()}).observe(beeld);
  document.addEventListener('visibilitychange',speel);
  box.oninput=()=>{loopt=false;toon()};
  toon();
}
