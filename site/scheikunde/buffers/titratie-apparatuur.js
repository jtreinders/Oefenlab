// Zelfstandige SVG-functies uit Titreerlab; geen globale simulatiestatus.
const BUR={top:40,ml:5.4,cap:50};  // y van 0 mL, px per mL
const yOf=v=>BUR.top+v*BUR.ml;
export function apparatusSVG(){
  let ticks=''; for(let v=0;v<=50;v++){ const y=yOf(v), long=v%5===0;
    ticks+=`<line x1="${long?124:130}" y1="${y}" x2="136" y2="${y}" class="tk"/>`; if(v%10===0) ticks+=`<text x="120" y="${y+3.5}" class="tl" text-anchor="end">${v}</text>`; }
  return `<svg viewBox="0 0 300 560" id="app" role="img" aria-label="Buret boven een erlenmeyer">
    <defs><clipPath id="flaskClip"><path d="M130 400 L130 440 L82 530 Q80 540 92 542 L208 542 Q220 540 218 530 L170 440 L170 400 Z"/></clipPath>
      <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter><radialGradient id="blobG"><stop offset="0%" stop-color="#fff" stop-opacity="1"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <rect x="40" y="10" width="8" height="545" class="stand"/><rect x="20" y="545" width="200" height="10" rx="3" class="stand"/>
    <rect x="44" y="200" width="98" height="8" rx="2" class="stand"/>
    <rect x="138" y="${BUR.top-10}" width="24" height="${BUR.cap*BUR.ml+20}" rx="3" class="glass"/>
    <rect id="burLiq" x="140" y="${BUR.top}" width="20" height="10" class="naoh"/>
    <path id="tipLiq" d="M140 ${yOf(50)+10} L160 ${yOf(50)+10} L152 ${yOf(50)+34} L152 ${yOf(50)+62} L148 ${yOf(50)+62} L148 ${yOf(50)+34} Z" class="naoh"/>
    <path d="M138 ${yOf(50)+10} L162 ${yOf(50)+10} L153 ${yOf(50)+34} L153 ${yOf(50)+64} L147 ${yOf(50)+64} L147 ${yOf(50)+34} Z" class="glass" fill="none"/>
    <g transform="translate(150 ${yOf(50)+42})"><g id="kraan"><rect x="-14" y="-4" width="28" height="8" rx="3" class="kraan"/><circle r="5" class="kraan"/></g></g>
    ${ticks}
    <path id="stream" d="M150 ${yOf(50)+64} L150 480" class="stream" opacity="0"/>
    <g id="drops"></g>
    <ellipse id="ripple" cx="150" cy="480" rx="0" ry="0" class="ripple" opacity="0"/>
    <g clip-path="url(#flaskClip)"><rect id="flaskLiq" x="70" y="480" width="160" height="70" fill="#eef4f8"/>
      <circle id="blob" cx="150" cy="490" r="0" fill="none" opacity="0" filter="url(#blur)"/></g>
    <path d="M130 400 L130 440 L82 530 Q80 540 92 542 L208 542 Q220 540 218 530 L170 440 L170 400" class="flask"/>
    <path d="M127 400 L173 400" class="flask"/>
    <text x="232" y="${yOf(0)+4}" class="lbl">buret</text><text x="232" y="${yOf(0)+18}" class="lbl small2">natronloog</text>
    <text x="226" y="500" class="lbl">erlenmeyer</text><text x="226" y="514" class="lbl small2" id="flaskLbl">zoutzuur</text>
  </svg>`;
}
export function zoomSVG(level){
  const H=170, c=H/2, px=60; let s='';
  for(let k=Math.floor((level-1.6)*10);k<=Math.ceil((level+1.6)*10);k++){ const v=k/10; if(v<0||v>50) continue; const y=c+(v-level)*px;
    const long=k%10===0, mid=k%5===0; s+=`<line x1="${long?18:mid?30:38}" y1="${y.toFixed(1)}" x2="62" y2="${y.toFixed(1)}" class="ztk"/>`;
    if(long) s+=`<text x="14" y="${(y+4).toFixed(1)}" text-anchor="end" class="ztl">${v.toFixed(0)}</text>`; }
  const y0=c, dip=7;
  return `<svg viewBox="-30 0 130 ${H}" class="zoom" aria-label="Vergroting van de meniscus">
    <defs><clipPath id="zc"><rect x="0" y="0" width="80" height="${H}"/></clipPath></defs>
    <g clip-path="url(#zc)"><path d="M0 ${y0-dip} Q40 ${y0+dip*0.9} 80 ${y0-dip} L80 ${H} L0 ${H} Z" class="znaoh"/>
    <path d="M0 ${y0-dip} Q40 ${y0+dip*0.9} 80 ${y0-dip}" class="zmen"/></g>
    <rect x="0" y="0" width="80" height="${H}" class="zglass"/>${s}</svg>`;
}
