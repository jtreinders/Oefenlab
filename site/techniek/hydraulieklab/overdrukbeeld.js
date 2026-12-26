// Vereenvoudigd, direct werkend overdrukventiel (niet op schaal).
// De modeltoestand bepaalt open/dicht; alleen bij doorstroming wordt de retourroute getekend.
export const OVERDRUK_ROUTE = 'M140 117 Q141 117 143 129 L149 151 H205 V201';
const ink='#263b4e';
const label=(t,x,y,px,py,a='start')=>`<path d="M${x} ${y+4} L${px} ${py}" stroke="#526982" stroke-width="1" fill="none"/><circle cx="${px}" cy="${py}" r="2" fill="${ink}"/><text x="${x}" y="${y}" text-anchor="${a}" fill="${ink}" font-size="12" font-weight="600">${t}</text>`;
const spring=(x,y,end)=>{let p=`M${x} ${y}`;for(let i=1;i<=16;i++)p+=` L${x+(end-x)*i/16} ${y+(i===16?0:i%2?-8:8)}`;return p};
export function overdrukSvg(open, speelt=false){
  const shift=open?24:0,back=160+shift,stem=back+16;
  const title=open?'Klep open: olie stroomt van de pomp naar de tank':'Klep dicht: de veer houdt de doorlaat gesloten';
  return `<svg class="ov-svg" viewBox="0 0 340 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
  <title>${title}</title><defs>
    <linearGradient id="ov-staal" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset=".48" stop-color="#9caebd"/><stop offset="1" stop-color="#536779"/></linearGradient>
    <linearGradient id="ov-huis" x2="0" y2="1"><stop stop-color="#eef3f6"/><stop offset="1" stop-color="#8699aa"/></linearGradient>
    <pattern id="ov-snede" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="7" height="7" fill="#cbd5df"/><path d="M0 0 V7" stroke="#8293a3" stroke-width="1"/></pattern>
    <marker id="ov-rood" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 0 10Z" fill="#b91c1c"/></marker>
    <marker id="ov-blauw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 0 10Z" fill="#1d4ed8"/></marker>
  </defs>
  <rect x="3" y="3" width="334" height="220" rx="9" fill="#fff" stroke="#d7e2eb"/>
  <text x="12" y="22" font-size="15" font-weight="700" fill="${open?'#166534':'#475569'}">${open?'OPEN · olie naar tank':'DICHT · geen bypass'}</text>
  <!-- metalen huis, inlaat en uitlaat: één vrije olieholte met afsluitbare zitting -->
  <path d="M8 92 H40 V56 H302 V178 H222 V202 H188 V178 H40 V142 H8Z" fill="url(#ov-huis)" stroke="${ink}" stroke-width="2.4"/>
  <path d="M8 104 H140 V78 H284 V160 H212 V202 H198 V160 H140 V130 H8Z" fill="#dbeafe" stroke="${ink}" stroke-width="1.7" stroke-linejoin="round"/>
  <path d="M8 104 H140 V130 H8Z" fill="#fecaca" stroke="none"/>
  <path d="M8 104 H140 M8 130 H140" stroke="${ink}" stroke-width="1.4"/>
  <path d="M128 78 H140 V104 H128Z M128 130 H140 V160 H128Z" fill="url(#ov-snede)" stroke="${ink}" stroke-width="1.3"/>
  <path d="M40 56 H302 V78 H140 V78 H40Z M40 160 H188 V178 H40Z M222 160 H302 V178 H222Z" fill="url(#ov-snede)" stroke="${ink}" stroke-width="1.2"/>
  <!-- gesloten stand: conus raakt beide randen van de zitting; open stand: conus verschuift naar rechts -->
  <g data-klep="${open?'open':'dicht'}" transform="translate(${shift} 0)">
    <path d="M120 117 L160 91 V143Z" fill="url(#ov-staal)" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="160" y="105" width="16" height="24" rx="2" fill="url(#ov-staal)" stroke="${ink}" stroke-width="1.3"/>
  </g>
  <!-- veer comprimeert tegen een vaste stelschroef -->
  <path d="${spring(stem,117,278)}" stroke="${ink}" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="${spring(stem,117,278)}" stroke="#d6e0e8" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="278" y="93" width="13" height="48" rx="2" fill="url(#ov-staal)" stroke="${ink}" stroke-width="1.3"/>
  <path d="M284 105 H316 V129 H284Z" fill="url(#ov-staal)" stroke="${ink}" stroke-width="1.4"/><path d="M308 100 H324 V134 H308Z" fill="#64748b" stroke="${ink}" stroke-width="1.4"/>
  <path d="M293 108 l5 18 M300 108 l5 18" stroke="#526982"/>
  ${open?`<path class="${speelt?'ov-stroom':''}" d="M8 117 H140" stroke="#b91c1c" stroke-width="3.5" stroke-dasharray="6 7" fill="none"/><path class="${speelt?'ov-stroom':''}" d="${OVERDRUK_ROUTE}" stroke="#1d4ed8" stroke-width="3.5" stroke-dasharray="6 7" fill="none" marker-end="url(#ov-blauw)"/>`:
    '<path d="M16 117 H112" fill="none" stroke="#b91c1c" stroke-width="3.5" marker-end="url(#ov-rood)"/><path d="M139 104 V130" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="2 3"/>'}
  ${label('Klep',112,43,back-12,99,'middle')}${label('Veer',234,43,(stem+278)/2,109,'middle')}
  ${label('Stelschroef',328,50,315,100,'end')}
  <text x="14" y="155" font-size="11.5" font-weight="700" fill="#b91c1c">P · vanaf pomp</text>
  <text x="205" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">T · naar tank</text>
  ${label('Zitting',111,189,136,142,'middle')}
  </svg>`;
}
