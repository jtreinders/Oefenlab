import {defs as machines} from '../machines/beeld.js';

export const repeat = (count, draw) => Array.from({length:count},(_,i)=>draw(i)).join('');
export const defs = machines + `<defs>
  <linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#f8fcff"/><stop offset="1" stop-color="#d7e9f4"/></linearGradient>
  <linearGradient id="sea" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#c1eef0"/><stop offset="1" stop-color="#73adcc"/></linearGradient>
  <linearGradient id="shell" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#42657a"/><stop offset=".5" stop-color="#162c43"/><stop offset="1" stop-color="#122235"/></linearGradient>
  <linearGradient id="copper" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#edc68d"/><stop offset=".35" stop-color="#d49955"/><stop offset="1" stop-color="#784c37"/></linearGradient>
  <linearGradient id="white-metal" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#ffffff"/><stop offset=".64" stop-color="#e1ecf5"/><stop offset="1" stop-color="#9ab0c7"/></linearGradient>
  <linearGradient id="pressure" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#55b5df" stop-opacity="0"/><stop offset=".5" stop-color="#55b5df" stop-opacity=".85"/><stop offset=".51" stop-color="#ffac74" stop-opacity=".85"/><stop offset="1" stop-color="#ffac74" stop-opacity="0"/></linearGradient>
  <radialGradient id="low-pressure"><stop stop-color="#008ac8" stop-opacity=".7"/><stop offset="1" stop-color="#3aadda" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#718aa0" stroke-opacity=".15"/></pattern>
  <pattern id="deck-grid" width="16" height="11" patternUnits="userSpaceOnUse"><path d="M0 0H16M0 0V11" stroke="#c7dce5" stroke-opacity=".31"/></pattern>
  <pattern id="waves" width="83" height="32" patternUnits="userSpaceOnUse"><path d="M7 8h26m20 16h19" stroke="#e0fbfb" stroke-opacity=".48" stroke-linecap="round"/></pattern>
  <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0 0L8 4 0 8 2 4Z" fill="context-stroke"/></marker>
</defs>`;
export const label = (x,y,text,align='start') => `<text class="diagram-label" x="${x}" y="${y}" text-anchor="${align}">${text}</text>`;
export const frame = (type='air',waterline=228) => {
  const sea = type === 'sea' || type === 'sub';
  const position = type === 'sub' ? 0 : waterline;
  return `<path d="M0 0H640V360H0Z" fill="url(#sky)"/>
  ${sea?`<path d="M0 ${position}H640V360H0Z" fill="url(#sea)"/><path d="M0 ${position}H640V360H0Z" fill="url(#waves)"/>`:''}
  <path d="M0 0H640V360H0Z" fill="url(#grid)"/>`;
};
export const arrow = (x1,y1,x2,y2,color='#9a3412',width=3) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${width}" fill="none" marker-end="url(#arrow)"/>`;
// Krachtenschaal zoals in Druk: alle krachtpijlen in een beeld delen één schaal, met een vast lijntje van 1, 2 of 5 × 10^n.
// Bij Oefenen staan de pijlen niet op schaal: de lengte mag het antwoord niet verraden.
let open=true;
export const toonSchaal = aan => {open=aan;};
export function krachtenschaal(krachten,ruimte,eenheid='kN') {
  const max=Math.max(...krachten.map(Math.abs)), LIJN=ruimte/2;
  const ruw=max*LIJN/ruimte, m=10**Math.floor(Math.log10(ruw||1));
  const per=[1,2,5,10].map(k=>Number((k*m).toPrecision(3))).find(v=>v>=ruw*(1-1e-9));
  const lengte=v=>!v?0:open?Math.abs(v)/per*LIJN:ruimte*.6;
  return {per,LIJN,lengte,
    // pijl vanuit het aangrijpingspunt, hoek in radialen (0 = rechts, π/2 = omlaag)
    pijl:(x,y,hoek,v,color,width=3)=>{
      const L=lengte(v);
      return L<1?'':arrow(x,y,x+Math.cos(hoek)*L,y+Math.sin(hoek)*L,color,Math.min(width,L/8));
    },
    // het lijntje, rechts uitgelijnd op x; factor voor een verkleinde tekening
    lijntje:(x,y,factor=1)=>{
      if(!max)return '';
      const tekst=open?`${per.toLocaleString('nl-NL')} ${eenheid}`:'Krachtpijlen niet op schaal', b=tekst.length*8.4, l=open?LIJN*factor:0, x0=x-b-l-8;
      return `<g class="krachtenschaal"><rect x="${x0-8}" y="${y-14}" width="${x-x0+16}" height="28" rx="5" fill="#fff" opacity=".9"/>${open?`<path d="M${x0} ${y-6}V${y+6}M${x0} ${y}H${x0+l}M${x0+l} ${y-6}V${y+6}" stroke="#25364a" stroke-width="3" fill="none"/>`:''}${label(x,y+5,tekst,'end')}</g>`;
    }};
}
export const stream = (path,t,color='#29799b',width=1.6) => `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" opacity=".72"/><path d="${path}" fill="none" stroke="${color}" stroke-width="${width+1.4}" stroke-linecap="round" stroke-dasharray="2 19" stroke-dashoffset="${-(t*32)%21}"/>`;
export const group = (transform,content) => `<g transform="${transform}">${content}</g>`;
export const hullFasteners = (x,y,n,space) => repeat(n,i=>`<circle cx="${x+i*space}" cy="${y}" r="2" fill="#d0dbe0" stroke="#344b5d" stroke-width=".6"/>`);
export function rotorDisk(x,y,r,rotation,pitch,count=4,squash=1) {
  const width = Math.max(.18,Math.cos(pitch*Math.PI/180));
  return group(`translate(${x} ${y}) scale(1 ${squash}) rotate(${rotation})`,
    repeat(count,i=>group(`rotate(${i*360/count}) scale(${width} 1)`,`
      <path d="M-9-9C-15-21-26-29-28-48-33-72-9-101 12-98 31-96 40-77 34-56 29-34 13-27 8-8Z"
        transform="scale(${r/100})" fill="url(#copper)" stroke="#654532" stroke-width="1.7"/>
      <path d="M-7-13Q-6-44 20-84M-4-36Q-5-63 7-89" transform="scale(${r/100})" fill="none" stroke="#fff1ce" stroke-opacity=".6" stroke-width="1.5"/>`))+
    `<circle r="${r*.175}" fill="url(#staal)" stroke="#334c63" stroke-width="2"/><circle r="${r*.08}" fill="#536a7c"/>`);
}
/** Schroef of propeller van opzij, op een as van links naar rechts. Elk blad staat schuin (bladhoek in graden bij 70% van de straal)
 *  en is echt gedraaid geprojecteerd. Bij een positieve draaihoek duwt een schuin blad het water of de lucht naar links; kant=-1 spiegelt dat. */
export function rotorZij(x,y,r,rotation,pitch,{count=4,koorde=.36,kant=1,naaf=.2,kleur='url(#copper)'}={}) {
  const tan=Math.tan(Math.max(4,Math.min(65,Math.abs(pitch)))*Math.PI/180);
  const bladen=Array.from({length:count},(_,i)=>{
    const a=(rotation+i*360/count)*Math.PI/180, punten=rand=>Array.from({length:11},(_,k)=>{
      const f=k/10, rho=r*(naaf*.8+(1-naaf*.8)*f), beta=Math.atan(tan*.7*r/rho), w=rand*r*koorde*Math.sin(Math.PI*(.12+.83*f))**.7/2*(rand<0?1:.85);
      return [x+kant*w*Math.sin(beta), y+rho*Math.sin(a)+w*Math.cos(beta)*Math.cos(a)].map(n=>n.toFixed(1)).join(' ');
    });
    const d='M'+[...punten(-1),...punten(1).reverse()].join('L')+'Z', voor=Math.cos(a);
    return {voor,svg:`<path d="${d}" fill="${kleur}" stroke="#654532" stroke-width="1.6" stroke-linejoin="round"/>${voor<0?`<path d="${d}" fill="#20364a" opacity=".28"/>`:''}`};
  }).sort((a,b)=>a.voor-b.voor);
  const n=r*naaf, hub=`<path d="M${x-n*1.5} ${y}Q${x-n*1.3} ${y-n} ${x-n*.3} ${y-n}H${x+n}V${y+n}H${x-n*.3}Q${x-n*1.3} ${y+n} ${x-n*1.5} ${y}Z" fill="url(#staal)" stroke="#334c63" stroke-width="2"/>`+
    [0,120,240].map(h=>{const a=(rotation+h)*Math.PI/180;return Math.cos(a)>.05?`<path d="M${x-n*.2} ${y+n*Math.sin(a)}H${x+n*.9}" stroke="#334c63" stroke-width="1.6"/>`:'';}).join('');
  return bladen.filter(b=>b.voor<0).map(b=>b.svg).join('')+hub+bladen.filter(b=>b.voor>=0).map(b=>b.svg).join('');
}
