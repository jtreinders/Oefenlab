// Functionele doorsnede van een 4/3-tandemventiel.
// De twee retourholtes horen bij één T-aansluiting. De aparte middenbypass
// is schematisch in een achterliggende galerij weergegeven, niet als fabricagetekening.
const ink='#263b4e',druk='#b91c1c',retour='#1d4ed8';
export const VENTIEL_GEOMETRIE=Object.freeze({
  heffen:{shift:-25,links:[['P','A'],['B','T']],paths:['M210 154 V118 H150 V140','M270 140 V118 H330 V219 H210 V236']},
  midden:{shift:0,links:[['P','T']],paths:['M210 164 V193 H330 V219 H210 V236']},
  zakken:{shift:25,links:[['P','B'],['A','T']],paths:['M210 154 V118 H270 V140','M150 140 V118 H90 V219 H210 V236']}
});
const key={uit:'heffen',midden:'midden',in:'zakken'};
export function stuurventielToestand(stand){return VENTIEL_GEOMETRIE[key[stand]??'midden'];}
function veer(x,end,y=102){let d=`M${x} ${y}`;for(let i=1;i<=16;i++)d+=` L${x+(end-x)*i/16} ${y+(i===16?0:i%2?-8:8)}`;return d;}
const poort=(x,label)=>`<circle cx="${x}" cy="150" r="10" fill="#fff" stroke="${ink}" stroke-width="2"/><text x="${x}" y="154" text-anchor="middle" fill="${ink}" font-size="12" font-weight="700">${label}</text>`;
const route=(d,k,motion,stroom)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="6" stroke-opacity=".22" stroke-linejoin="round"/>${stroom?`<path class="${motion?'ov-stroom':''}" d="${d}" fill="none" stroke="${k}" stroke-width="2.8" stroke-dasharray="7 6" stroke-linejoin="round" marker-end="url(#sv-${k===druk?'red':'blue'})"/>`:''}`;
export function stuurventielSvg(stand,beweegt=true,speelt=false,overdruk=false){
  const k=key[stand]??'midden',g=stuurventielToestand(stand),s=g.shift,mid=k==='midden';
  const toestand=mid?'Middenstand: P naar T; A en B dicht':k==='heffen'?'Heffen: P naar A; B naar T':'Zakken: P naar B; A naar T';
  const motion=speelt&&(mid||beweegt)&&!overdruk;
  return `<svg class="ov-svg" viewBox="0 0 420 258" role="img" aria-label="${toestand}" xmlns="http://www.w3.org/2000/svg"><title>${toestand}</title><defs>
  <linearGradient id="sv-steel" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset=".45" stop-color="#9caebd"/><stop offset="1" stop-color="#536779"/></linearGradient>
  <pattern id="sv-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="7" height="7" fill="#dbe4eb"/><path d="M0 0 V7" stroke="#90a2b3"/></pattern>
  <marker id="sv-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 0 10Z" fill="${druk}"/></marker>
  <marker id="sv-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 0 10Z" fill="${retour}"/></marker>
  </defs><rect x="3" y="3" width="414" height="252" rx="9" fill="#fff" stroke="#d7e2eb"/>
  <text x="12" y="20" font-size="15" font-weight="700" fill="${ink}">${toestand}</text>
  <!-- metalen huis in doorsnede, olieholte en afzonderlijke terugvoer -->
  <rect x="22" y="61" width="376" height="92" rx="8" fill="url(#sv-hatch)" stroke="${ink}" stroke-width="2"/>
  <rect x="35" y="77" width="350" height="49" rx="3" fill="#e0eef4" stroke="${ink}" stroke-width="1.7"/>
  ${[90,150,210,270,330].map(x=>`<path d="M${x-10} 124 V151 H${x+10} V124" fill="#e0eef4" stroke="${ink}" stroke-width="1.4"/>`).join('')}
  <!-- beide T-holtes in één retourgalerij; A/B/P eindigen als aansluitingen aan de voorzijde -->
  <path d="M90 151 V219 H330 V151 M210 219 V236" stroke="${ink}" stroke-width="10" fill="none" stroke-linejoin="round"/>
  <path d="M90 151 V219 H330 V151 M210 219 V236" stroke="#dbeafe" stroke-width="7" fill="none" stroke-linejoin="round"/>
  <path d="M210 151 V164" stroke="${ink}" stroke-width="16"/><path d="M210 151 V164" stroke="#fecaca" stroke-width="12"/>
  <!-- middenbypass in een schematische achterliggende galerij -->
  <path d="M210 164 V193 H330" stroke="${ink}" stroke-width="9" fill="none" stroke-linejoin="round"/>
  <path d="M210 164 V193 H330" stroke="${mid?'#dbeafe':'#e5e7eb'}" stroke-width="6.5" fill="none" stroke-linejoin="round"/>
  ${!mid?`<rect x="263" y="183" width="14" height="20" rx="2" fill="url(#sv-steel)" stroke="${ink}" stroke-width="1.5"/><path d="M265 188 L275 198 M275 188 L265 198" stroke="${druk}" stroke-width="2"/>`:'<rect x="263" y="179" width="14" height="8" rx="2" fill="url(#sv-steel)" stroke="#263b4e"/>'}
  <!-- de bewegende schuif: twee stuurkanten en terugstelveer aan beide uiteinden -->
  <clipPath id="sv-bore"><rect x="35" y="77" width="350" height="49"/></clipPath><g clip-path="url(#sv-bore)"><g data-schuif="${k}" transform="translate(${s} 0)">
    <rect x="60" y="97" width="300" height="11" rx="4" fill="url(#sv-steel)" stroke="${ink}" stroke-width="1.4"/>
    ${[150,270].map(x=>`<rect x="${x-14}" y="77" width="28" height="49" rx="2" fill="url(#sv-steel)" stroke="${ink}" stroke-width="1.5"/><path d="M${x-10} 80 V123 M${x+10} 80 V123" stroke="#64788b"/>`).join('')}
  </g></g>
  <path d="${veer(12,60+s)} ${veer(360+s,408)}" fill="none" stroke="${ink}" stroke-width="2.7"/>
  <rect x="9" y="87" width="6" height="30" fill="#64788b" stroke="${ink}"/><rect x="405" y="87" width="6" height="30" fill="#64748b" stroke="${ink}"/>
  <path d="M153 43 L${150+s} 76 M270 43 L${270+s} 76" stroke="#64748b"/><text x="211" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}">Schuif met afdichtkanten</text>
  <text x="13" y="133" font-size="10" fill="${ink}">veer</text><text x="407" y="133" font-size="10" text-anchor="end" fill="${ink}">veer</text>
  ${g.paths.map((d,i)=>route(d,mid||i?retour:druk,motion,mid||beweegt&&!overdruk)).join('')}
  ${poort(150,'A')}${poort(270,'B')}<circle cx="210" cy="164" r="10" fill="#fff" stroke="${ink}" stroke-width="2"/><text x="210" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}">P</text>
  ${mid?'<path d="M143 126 H157 M263 126 H277" stroke="#b91c1c" stroke-width="3"/><text x="150" y="173" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">dicht</text><text x="270" y="173" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">dicht</text>':'<text x="150" y="173" text-anchor="middle" font-size="10" fill="#475569">cilinder</text><text x="270" y="173" text-anchor="middle" font-size="10" fill="#475569">cilinder</text>'}
  <text x="195" y="181" text-anchor="end" font-size="10" fill="#475569">pomp</text>
  <text x="320" y="207" text-anchor="end" fill="#475569" font-size="10">middenbypass · ${mid?'open':'dicht'}</text>
  <text x="210" y="248" text-anchor="middle" font-size="11.5" font-weight="700" fill="${retour}">T · terug naar dezelfde tank</text></svg>`;
}
