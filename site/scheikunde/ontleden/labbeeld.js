/* Vaste practicumlagen. De inhoud, gasbellen, vlam, proefuitslag en labels
   worden door het lab getekend; hier staan geen proefregels of antwoorden. */
export const werkblad = `<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
 <linearGradient id="ol-wand" x2="0%" y2="100%" gradientUnits="objectBoundingBox"><stop stop-color="#f8fbfc"/><stop offset="1" stop-color="#e7f0f3"/></linearGradient>
 <linearGradient id="ol-bank" x2="0%" y2="100%"><stop stop-color="#dbe5e8"/><stop offset="1" stop-color="#f0f5f6"/></linearGradient>
 <linearGradient id="ol-metaal"><stop stop-color="#596673"/><stop offset=".23" stop-color="#bac7d0"/><stop offset=".43" stop-color="#edf4f6"/><stop offset=".63" stop-color="#8f9eaa"/><stop offset="1" stop-color="#4f5c69"/></linearGradient>
 <linearGradient id="ol-glas"><stop stop-color="#a9c8d6" stop-opacity=".58"/><stop offset=".19" stop-color="white" stop-opacity=".78"/><stop offset=".56" stop-color="#f2fafc" stop-opacity=".25"/><stop offset=".84" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#94b7cc" stop-opacity=".7"/></linearGradient>
 <linearGradient id="ol-porselein" x2="0%" y2="100%"><stop stop-color="#fff"/><stop offset=".45" stop-color="#e8eff4"/><stop offset="1" stop-color="#a1b3c2"/></linearGradient>
 <linearGradient id="ol-rubber" x2="0%" y2="100%"><stop stop-color="#647381"/><stop offset="1" stop-color="#374551"/></linearGradient>
</defs>
<rect width="360" height="260" fill="url(#ol-wand)"/>
<path d="M0 217H360V260H0Z" fill="url(#ol-bank)"/>
<path d="M0 217H360" stroke="#adbec8" stroke-width="1"/>`;

export function statief(x, buisX, hoogte) {
  return `<g data-labonderdeel="statief" stroke="#536575">
  <ellipse cx="${x+16}" cy="238" rx="39" ry="5" fill="#627881" opacity=".17" stroke="none"/>
  <rect x="${x-15}" y="229" width="65" height="8" rx="2" fill="url(#ol-rubber)"/>
  <rect x="${x}" y="62" width="7" height="168" rx="2" fill="url(#ol-metaal)"/>
  <rect x="${x-5}" y="${hoogte-7}" width="17" height="16" rx="3" fill="url(#ol-metaal)"/>
  <rect x="${x+11}" y="${hoogte-3}" width="${buisX-x-8}" height="6" rx="2" fill="url(#ol-metaal)"/>
  <path d="M${buisX-3} ${hoogte-7}h8v14h-8z M${buisX+33} ${hoogte-7}h7v14h-7z" fill="#647888"/>
 </g>`;
}

export function reageerbuis(x,y,inhoud) {
  const d=`M${x} ${y}v120a18 18 0 0 0 36 0v-120`;
  return `<g data-labonderdeel="reageerbuis">
   <path d="${d}Z" fill="url(#ol-glas)"/>
   <clipPath id="ol-buisclip"><path d="${d}Z"/></clipPath>
   <g clip-path="url(#ol-buisclip)">${inhoud}</g>
   <path d="${d}" fill="none" stroke="#496a81" stroke-width="1.55"/>
   <path d="M${x+4} ${y+13}v96q0 12 4 17" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".87"/>
   <ellipse cx="${x+18}" cy="${y}" rx="19" ry="4.3" fill="#f3fafc" fill-opacity=".72" stroke="#496a81" stroke-width="1.45"/>
  </g>`;
}

export function glasbak(x,boven,breed,onder,niveau,kleur,dekking=.82) {
  const r=x+breed;
  const bodem=`V${onder-10}Q${r} ${onder} ${r-11} ${onder}H${x+11}Q${x} ${onder} ${x} ${onder-10}`;
  return `<g data-labonderdeel="glasbak">
   <ellipse cx="${x+breed/2}" cy="${onder+1}" rx="${breed*.53}" ry="5" fill="#687f89" opacity=".17"/>
   <path d="M${x} ${boven}H${r}${bodem}Z" fill="url(#ol-glas)"/>
   <path d="M${x+1} ${niveau}Q${x+breed/2} ${niveau+5} ${r-1} ${niveau}V${onder-10}Q${r-1} ${onder-1} ${r-11} ${onder-1}H${x+11}Q${x+1} ${onder-1} ${x+1} ${onder-10}Z" fill="${kleur}" opacity="${dekking}"/>
   <path d="M${x} ${boven}H${r}${bodem}Z" fill="none" stroke="#496a81" stroke-width="1.6"/>
   <ellipse cx="${x+breed/2}" cy="${boven}" rx="${breed/2}" ry="4" fill="#f8fdff" fill-opacity=".65" stroke="#496a81" stroke-width="1.3"/>
   <path d="M${x+6} ${boven+9}v${onder-boven-24}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".92"/>
   <path d="M${r-15} ${boven+17}h9m-6 10h6m-9 10h9m-6 10h6" fill="none" stroke="#6c8797" stroke-width="1" opacity=".7"/>
  </g>`;
}

export const brander = `<g data-labonderdeel="brander">
 <ellipse cx="187" cy="251" rx="28" ry="4" fill="#657982" opacity=".19"/>
 <path d="M187 241c28-1 35 4 55 4" fill="none" stroke="#546577" stroke-width="3" stroke-linecap="round"/>
 <path d="M155 246h50l-5 7h-40z" fill="url(#ol-rubber)" stroke="#425563"/>
 <rect x="174" y="221" width="12" height="25" rx="2" fill="url(#ol-metaal)" stroke="#405566"/>
 <rect x="172" y="233" width="16" height="8" rx="2" fill="#677f90" stroke="#45596a"/>
 <path d="M175 236h3m3 0h3" stroke="#172c3c" stroke-width="1.5"/>
 <ellipse cx="180" cy="221" rx="6" ry="1.5" fill="#536676"/>
</g>`;

export const lamp = `<g data-labonderdeel="lamp">
 <ellipse cx="61" cy="233" rx="28" ry="3" fill="#657982" opacity=".18"/>
 <rect x="35" y="226" width="53" height="7" rx="2" fill="url(#ol-rubber)"/>
 <path d="M60 226v-88l12-28" fill="none" stroke="#566b7a" stroke-width="6" stroke-linecap="round"/>
 <path d="M49 105q3-16 20-20l24-4v53l-23-4q-18-3-21-19z" fill="url(#ol-metaal)" stroke="#4d6576" stroke-width="1.7"/>
 <ellipse cx="93" cy="107.5" rx="5.6" ry="26.5" fill="#ffefb5" stroke="#ad812e" stroke-width="1.2"/>
</g>`;

export function schaal(x,y,breed) {
  return `<g data-labonderdeel="porseleinen-schaal">
   <path d="M${x} ${y}Q${x+breed/2} ${y+42} ${x+breed} ${y}Z" fill="url(#ol-porselein)" stroke="#567080" stroke-width="1.5"/>
   <ellipse cx="${x+breed/2}" cy="${y}" rx="${breed/2}" ry="6" fill="#f8fcff" stroke="#567080" stroke-width="1.35"/>
  </g>`;
}

export const statiefSchaal=`<g fill="url(#ol-metaal)" stroke="#506776">
 <path d="M156 169h48l13 53h-5l-16-47h-34l-15 47h-5z"/>
 <path d="M178 174h5v47h-5z"/>
</g>`;

export function geleiding(x,richting,traject) {
  return `<g data-labonderdeel="elektroden">
  <rect x="${x-4}" y="60" width="8" height="140" rx="2" fill="url(#ol-rubber)"/>
  <path d="${traject}" fill="none" stroke="${richting==='min'?'#345365':'#904438'}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
 </g>`;
}

export const voeding=`<g data-labonderdeel="voeding">
 <rect x="154" y="16" width="52" height="29" rx="4" fill="url(#ol-rubber)" stroke="#2e4759"/>
 <rect x="160" y="21" width="40" height="15" rx="2" fill="#eaf3f6"/>
 <path d="M167 29h8m10 0h8m-4-4v8" stroke="#203e4c" stroke-width="1.5"/>
 <circle cx="158" cy="40" r="2" fill="#8bb4c6"/><circle cx="202" cy="40" r="2" fill="#e49e7c"/>
</g>`;
