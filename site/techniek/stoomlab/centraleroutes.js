// Een kringloop van de werkstof (water/stoom) en een aparte koelwaterlus.
// De stoom blijft in de mantelruimte van de condensor, buiten de koelbuizen.
export const CENTRALE = {
  stoom:[[70,79],[70,44],[96,44],[102,36],[108,52],[114,36],[120,52],[126,36],[132,52],[138,36],[144,52],[150,44],[176,44],[176,108],[204,108]],
  turbine:[[204,108],[230,112],[254,116],[276,121],[300,125]],
  uit:[[300,125],[300,190],[300,202]],
  condensorStoom:[[300,202],[278,208],[244,219],[224,225]],
  condensorWater:[[224,225],[208,229],[208,273],[270,273]],
  water:[[270,273],[270,334],[168,334]],
  pomp:[[168,334],[150,334],[132,334]],
  terug:[[132,334],[8,334],[8,210],[34,210]],
  koelHeen:[[340,214],[398,214],[398,300],[418,309]],
  koeltoren:[[418,309],[432,314],[432,320],[432,350],[418,364],[386,364]],
  koelTerug:[[386,364],[360,364],[360,262],[340,262]],
  koelBundel:[[340,262],[216,262],[216,238],[318,238],[318,214],[340,214]]
};

// Uitvergroting voor stilstaande uitleg, ook leesbaar op een telefoon.
export function condensorDetail(){
  return `<svg class="condensor-detail" data-centrale-detail="condensor" viewBox="0 0 320 253" role="img" aria-label="Condensor in doorsnede. Stoom buiten de buis koelt af en wordt vloeibaar condensaat. Koud koelwater stroomt door gesloten buizen en gaat warmer naar de koeltoren.">
  <defs><marker id="cond-pijl" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#375c7a"/></marker></defs>
  <rect x="48" y="46" width="194" height="154" rx="13" fill="#d5e0e9" stroke="#30495d" stroke-width="2.5"/><rect x="55" y="53" width="180" height="140" rx="9" fill="#f2f7fa" stroke="#668399"/>
  <rect x="57" y="176" width="176" height="15" rx="4" fill="#91c6ee"/>
  <path d="M124 19 V70" stroke="#30495d" stroke-width="16" fill="none"/><path d="M124 19 V70" stroke="#f1e7d8" stroke-width="12" fill="none"/><path data-flow="" d="M124 24 V66" stroke="#856e55" stroke-dasharray="4 6" stroke-width="2" marker-end="url(#cond-pijl)"/>
  <path d="M289 153 H76 V116 H217 V82 H289" stroke="#30495d" stroke-width="13" stroke-linejoin="round" fill="none"/><path d="M289 153 H76 V116 H217 V82 H289" stroke="#c6e5f6" stroke-width="9" stroke-linejoin="round" fill="none"/>
  <path data-flow="" d="M289 153 H82 M76 148 V121 M82 116 H211 M217 110 V87 M224 82 H286" stroke="#375c7a" stroke-width="1.7" stroke-dasharray="5 5" fill="none" marker-end="url(#cond-pijl)"/>
  <path d="M217 82 H289" stroke="#eda974" stroke-width="5" fill="none"/><path data-flow="" d="M223 82 H285" stroke="#375c7a" stroke-dasharray="5 5" stroke-width="1.7" marker-end="url(#cond-pijl)"/>
  <path data-flow="" d="M124 73 L108 87 L88 102 L65 108" stroke="#a58b73" stroke-dasharray="4 6" stroke-width="1.8" fill="none" marker-end="url(#cond-pijl)"/>
  <path d="M63 111 Q57 118 63 122 Q69 118 63 111Z" fill="#60a8d5" stroke="#315d83"/>
  <path data-flow="" d="M63 127 V174 H145" stroke="#2b83bd" stroke-dasharray="4 6" stroke-width="1.8" fill="none" marker-end="url(#cond-pijl)"/>
  ${[[92,161],[118,161],[143,161],[168,161],[193,161],[218,161],[228,92]].map(([x,y],i)=>`<g data-drip="${i*6}" data-val="${y<100?80:14}"><path d="M${x} ${y-4} Q${x-4} ${y+1} ${x} ${y+3} Q${x+4} ${y+1} ${x} ${y-4}Z" fill="#60a8d5" stroke="#315d83" stroke-width=".8"/></g>`).join('')}
  <g stroke="#c0392b" stroke-width="2" fill="none"><path d="M206 126V145m-4 -5l4 5 4 -5M200 90V109m-4 -5l4 5 4 -5"/></g>
  <path d="M145 184 V229" stroke="#30495d" stroke-width="14" fill="none"/><path d="M145 184 V229" stroke="#91c6ee" stroke-width="10" fill="none"/><path data-flow="" d="M145 190 V226" stroke="#375c7a" stroke-dasharray="4 6" stroke-width="1.7" marker-end="url(#cond-pijl)"/>
  <g fill="#243c51" font-family="Atkinson Hyperlegible,sans-serif" font-size="11" font-weight="600"><text x="124" y="13" text-anchor="middle">Stoom uit turbine</text><text x="150" y="59">Stoomruimte</text><text x="98" y="104">Koelwater in buis</text><text x="306" y="70" text-anchor="end">Warm naar toren</text><text x="306" y="143" text-anchor="end">Koud uit toren</text><text x="94" y="139">Stoom condenseert</text><text x="210" y="186" text-anchor="end">Condensaat</text><text x="145" y="244" text-anchor="middle">Water terug naar ketel</text><text x="312" y="222" text-anchor="end" fill="#a93226">Rode pijl: warmte</text><text x="312" y="236" text-anchor="end" fill="#a93226">door de buiswand</text></g>
  </svg>`;
}
