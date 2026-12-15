/* Alleen beeldlagen. Afstanden, coördinaten en tijden komen uit app.js/model.js. */
const GRONDEN = {straat:'weg', baan:'atletiek', fietspad:'fietspad', val:'hoogte'};
const ACTEURS = ['scooter','auto','loper-a','loper-b','loper-start','fiets','luchtkar','bal'];
const assets = new Map([...Object.values(GRONDEN), ...ACTEURS].map(key => [key, {
  url: new URL('./beeld/' + key + '.webp', import.meta.url).href
}]));
const n = v => Number(v.toFixed(2));
export function bereidBeeldVoor(tekenOpnieuw) {
  let raf = 0;
  for (const asset of assets.values()) {
    const img = new Image();
    img.onload = () => {
      asset.verhouding = img.naturalWidth / img.naturalHeight;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; tekenOpnieuw(); });
    };
    img.src = asset.url;
  }
}
function afbeelding(key, x, y, w, h, extra = '') {
  const b = assets.get(key);
  if (!b?.verhouding) return '';
  return `<image data-bewegingsbeeld="${key}" href="${b.url}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" preserveAspectRatio="none" ${extra}/>`;
}
export function rustigeAchtergrond(grond, hoogte) {
  const b = afbeelding(GRONDEN[grond],0,0,800,hoogte);
  if (!b) return '';
  return b + '<rect width="800" height="57" fill="url(#bew-luchttekst)"/>';
}
export function beeldDefs() {
  return `<defs>
    <linearGradient id="bew-luchttekst" x2="0" y2="1"><stop stop-color="#f8fafc" stop-opacity=".96"/><stop offset="1" stop-color="#f8fafc" stop-opacity="0"/></linearGradient>
    <linearGradient id="bew-torenmetaal"><stop stop-color="#8f7759"/><stop offset=".18" stop-color="#b39a77"/><stop offset=".82" stop-color="#c5af8e"/><stop offset="1" stop-color="#7c694f"/></linearGradient>
    <pattern id="bew-baksteen" patternUnits="userSpaceOnUse" width="14" height="9"><path d="M0 0H14 M0 4.5H14 M4 0V4.5 M11 4.5V9" fill="none" stroke="#766452" stroke-width=".55" opacity=".58"/></pattern>
    <pattern id="bew-baantextuur" patternUnits="userSpaceOnUse" width="9" height="8"><path d="M2 3h1m4 3h1m-5 1h.7m2-6h.7" fill="none" stroke="#fff" stroke-opacity=".20" stroke-width=".75"/></pattern>
    <linearGradient id="bew-rail" x2="0" y2="1"><stop stop-color="#e4ebee"/><stop offset=".2" stop-color="#9aaab0"/><stop offset=".32" stop-color="#c5cfd3"/><stop offset=".72" stop-color="#758a95"/><stop offset="1" stop-color="#4f6470"/></linearGradient>
    <filter id="bew-bleek" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".08"/></filter>
  </defs>`;
}
const BAND = {straat:'#505b63', baan:'#a54539', fietspad:'#a2483e'};
export function ondergrond(grond, y) {
  return `<rect y="${y}" width="800" height="22" fill="${BAND[grond]}"/><rect y="${y}" width="800" height="22" fill="url(#bew-baantextuur)"/><path d="M0 ${y + 22}H800" stroke="#22313f" stroke-opacity=".5"/>`;
}
export function railDetails() {
  let gaten = '';
  for (let x=27; x<780; x+=12) gaten += `<circle cx="${x}" cy="244" r="1.25" fill="#435764"/>`;
  return `<rect x="20" y="240" width="760" height="32" rx="3" fill="url(#bew-rail)" stroke="#55647e" stroke-width="1.5"/><path d="M20 249H780 M20 268H780" fill="none" stroke="#445a67" stroke-width="1.4"/>${gaten}`;
}
// Verticale referentie blijft het bestaande contactvlak; horizontale
// referentie blijft het anker dat app.js op de meetlat projecteert.
const SPRITE = {
  scooter: ['scooter',111,.5,[[.17,.86,.05],[.845,.86,.05]]],
  auto: ['auto',65,.5,[[.174,.77,.073],[.804,.77,.073]]],
  fietser: ['fiets',128,.49,[[.196,.815,.027],[.81,.80,.027]]],
  hardloper: ['loper-a',121,.5],
  karretje: ['luchtkar',17,.5],
};
export function voertuigBeeld(naam, o, spook = false) {
  if (naam === 'bal') {
    const d = 2 * o.straal;
    const bal = afbeelding('bal',o.x-o.straal,o.y-o.straal,d,d,`transform="rotate(${n(o.wiel * 180 / Math.PI)} ${n(o.x)} ${n(o.y)})"`);
    return bal;
  }
  const [basis,hoogte,anker,wielen] = SPRITE[naam] || [];
  const key = naam === 'hardloper' && o.start > .36 ? 'loper-start'
    : naam === 'hardloper' && o.fase % 1 > .5 ? 'loper-b' : basis;
  const ratio = assets.get(key)?.verhouding;
  if (!ratio) return '';
  const h = hoogte * o.schaal, w = h * ratio, top = o.y - h, left = o.x - anker * w;
  const beeld = afbeelding(key,left,top,w,h);
  let details = '';
  if (!spook) for (const [cx,cy,r] of wielen || []) {
    const x = left + cx * w, y = top + cy * h, straal = r * w;
    const ex = x + Math.cos(o.wiel) * straal, ey = y + Math.sin(o.wiel) * straal;
    details += `<path d="M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}" stroke="#e4e9ef" stroke-opacity=".8" stroke-linecap="round" stroke-width="1.3"/>`;
  }
  if (!spook && o.remlicht && naam === 'auto')
    details += `<ellipse cx="${n(left+w*.035)}" cy="${n(top+h*.46)}" rx="3.3" ry="2.2" fill="#ff4934" stroke="#a51a0a"/>`;
  return beeld + details;
}
