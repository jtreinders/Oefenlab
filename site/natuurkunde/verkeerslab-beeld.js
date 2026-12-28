/* Decor voor Verkeerslab; de simulatie en metingen staan in verkeerslab-app.js. */
const DIR = new URL('./verkeerslab-beeld/', import.meta.url);
const assets = new Map(), pending = new Map();
let invalidatie, gepland = false;
export function bijBeeldGereed(fn) { invalidatie = fn; }
function href(key) {
  if (assets.has(key)) return assets.get(key);
  if (!pending.has(key)) {
    const src = new URL(key + '.webp', DIR).href, element = new Image();
    pending.set(key, element);
    element.onload = () => {
      pending.delete(key); assets.set(key, src);
      if (!gepland) {
        gepland = true;
        requestAnimationFrame(() => { gepland = false; invalidatie?.(); });
      }
    };
    element.onerror = () => { pending.delete(key); assets.set(key, null); };
    element.src = src;
  }
  return null;
}
const img = (src, x, y, w, h, extra = '') =>
  `<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${extra}/>`;

export function landschap(id, scroll, y, school = false) {
  const name = school ? 'school' : id === 'car' ? 'straat' : id === 'train' ? 'weide' : 'park';
  const src = href(name);
  if (!src) return '';
  const w = 860, start = Math.floor(scroll / w), x = -(scroll - start * w);
  return `<g aria-hidden="true" data-landschap="${name}">` + [0,1].map(i => {
    const dx = x + w * i;
    return (start + i) % 2 === 0 ? img(src, dx, 0, w + .45, y) :
      `<g transform="translate(${2 * dx + w + .45} 0) scale(-1 1)">${img(src, dx, 0, w + .45, y)}</g>`;
  }).join('') + '</g>';
}
const WEG = {
  droog: ['#53606c', 'Droog asfalt'],
  nat: ['#374957', 'Nat asfalt'],
  sneeuw: ['#e1e9ed', 'Sneeuw'],
  ijzel: ['#819ca8', 'IJzel'],
  fietspad: ['#a9554b', 'Rood asfalt op het fietspad'],
  parkpad: ['#c9bfa8', 'Zand en fijn grind op het parkpad'],
  spoor: ['#b9ad9a', 'Steenslag onder het spoor']
};
export function wegmateriaal(soort, y, h, scroll) {
  const name = WEG[soort] ? soort : 'droog', [fill,label] = WEG[name];
  const src = href('weg-' + name), offset = -((scroll % 320 + 320) % 320);
  const texture = src ? `<defs><pattern id="vl-wegmateriaal" width="320" height="${h}" x="${offset}" y="${y}" patternUnits="userSpaceOnUse">${img(src,0,0,320,h)}</pattern></defs><rect x="0" y="${y}" width="800" height="${h}" fill="url(#vl-wegmateriaal)"/>` : '';
  return `<g data-wegdek="${name}" role="img" aria-label="${label}"><rect x="0" y="${y}" width="800" height="${h}" fill="${fill}"/>${texture}</g>`;
}
const SPRITE = {
  auto:{w:184,h:85.3,hubs:[[-62.7,-16,10.4],[61.3,-16,10.4]]},
  trein:{w:408,h:73,hubs:[[-182,-7.4,4],[-158,-7.4,4],[-64,-7.4,4],[-35,-7.4,4],[7,-7.4,4],[36,-7.4,4],[138,-7.4,4],[165,-7.4,4]]},
  fietser:{w:110,h:109.2,hubs:[[-32.8,-22.5,17],[33.6,-22.5,17]]},
  hardloper:{w:72.4,h:88,hubs:[]}
};
function roterendeWielen(basis, variant, hubs, a, blur) {
  return hubs.map(([cx,cy,r],i) => {
    const id = 'vl-naaf-'+variant+'-'+i;
    return `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>
      <g clip-path="url(#${id})"><g transform="rotate(${a*180/Math.PI} ${cx} ${cy})" opacity="${1-.49*(blur||0)}">${basis}</g></g>`;
  }).join('');
}
function lopend(basis, fase) {
  // Twee benen als afzonderlijke delen van hetzelfde raster, met een vaste heuppivot.
  const a = Math.sin(fase*2*Math.PI), pivot = '3 -42', achter = -22*a, voor = 24*a;
  return `<defs>
   <clipPath id="vl-loop-romp"><path d="M-40 -91H40V-43H13L5 -38 -3 -42H-40Z"/></clipPath>
   <clipPath id="vl-loop-achter"><path d="M-40 -45H8L15 -36 2 -26 -12 -13 -25 0H-40Z"/></clipPath>
   <clipPath id="vl-loop-voor"><path d="M11 -45H38V3H4L1 -22 14 -33Z"/></clipPath></defs>
   <g transform="rotate(${achter} ${pivot})"><g clip-path="url(#vl-loop-achter)">${basis}</g></g>
   <g transform="rotate(${voor} ${pivot})"><g clip-path="url(#vl-loop-voor)">${basis}</g></g>
   <g clip-path="url(#vl-loop-romp)">${basis}</g>`;
}
export function rijkVoertuig(id, opt, fallback) {
  const conf = SPRITE[id];
  const variant = id === 'auto' && opt.kleur ? 'auto-blauw' : id;
  const src = conf && href(variant);
  if (!src) return fallback(id,opt);
  const {w,h,hubs} = conf;
  const stap = Number(opt.fase)||0, fase = ((stap%1+1)%1), rust = opt.stil;
  let licht = '';
  if (id === 'auto' && opt.remlicht) licht = '<ellipse cx="-83" cy="-48" rx="8" ry="3.5" fill="#ff4939" opacity=".92"/>';
  const basis = img(src, -w/2,-h,w,h);
  const fietsTrap = id === 'fietser' && !rust ? `<g transform="translate(-3 -18) rotate(${fase*360})"><path d="M-7 0H7" stroke="#647278" stroke-width="2"/><path d="M-7 -1v2 M7 -1v2" stroke="#d3d5d5" stroke-width="1.6"/></g>` : '';
  return `<g data-verkeerssprite="${id}" aria-hidden="true" transform="translate(${opt.x} ${opt.y}) scale(${opt.schaal||1})">
    <ellipse cx="0" rx="${w*.43}" ry="3" cy="-.5" fill="#203044" opacity=".31"/>
    ${id === 'hardloper' && !rust && fase ? lopend(basis,fase) : basis}
    ${roterendeWielen(basis,variant,hubs,opt.wiel||0,opt.wielblur)}${fietsTrap}${licht}</g>`;
}
export function crashdecor() {
  const src = href('crash-kooi');
  if (!src) return '';
  return `<defs>
    <linearGradient id="vl-dummy" x2="1" y2=".7"><stop stop-color="#ffd075"/><stop offset=".35" stop-color="#ed912b"/><stop offset="1" stop-color="#ac4a13"/></linearGradient>
    <linearGradient id="vl-koord" x2="1" y2=".5"><stop stop-color="#111820"/><stop offset=".5" stop-color="#5a626b"/><stop offset="1" stop-color="#191e21"/></linearGradient>
    <radialGradient id="vl-bag" cx=".35" cy=".28"><stop stop-color="#fffef5"/><stop offset=".65" stop-color="#eae6d7"/><stop offset="1" stop-color="#a7a69d"/></radialGradient>
    <linearGradient id="vl-metaal" x2="0" y2="1"><stop stop-color="#fff6ae"/><stop offset=".4" stop-color="#e4a840"/><stop offset=".7" stop-color="#9d541d"/><stop offset="1" stop-color="#ffc74d"/></linearGradient>
  </defs><rect width="800" height="236" fill="#dbe4e9"/>${wegmateriaal('droog',236,64,0)}<path d="M0 235H800" stroke="#566269" stroke-width="2"/>`;
}
export function crashmuur(x) {
  return `<defs><linearGradient id="vl-beton" x2="1" y2="0"><stop stop-color="#6f7a81"/><stop offset=".14" stop-color="#c1c9ca"/><stop offset=".7" stop-color="#a8b0af"/><stop offset="1" stop-color="#717d80"/></linearGradient></defs>
    <path d="M${x} 60 l7 -7 h52 l5 7 v176 h-64Z" fill="url(#vl-beton)" stroke="#626e77" stroke-width="1.5"/>
    <path d="M${x+7} 54 V235 M${x+12} 60H${x+56} M${x+12} 233H${x+63}" stroke="#d7dddc" stroke-width="1.4" opacity=".8"/>
    <rect x="${x+13}" y="77" width="11" height="9" rx="1" fill="#dbb442" opacity=".8"/>
    <rect x="${x+13}" y="87" width="11" height="9" rx="1" fill="#39404a" opacity=".8"/>
    <rect x="${x+13}" y="97" width="11" height="9" rx="1" fill="#dbb442" opacity=".8"/>`;
}
// weg: afgelegde weg in beeldpunten. De wielen rollen: hoek = weg / straal van de band.
export function crashkooi(x, y, w, h, weg = 0) {
  const src = href('crash-kooi'), r = w * .0875, velg = w * .061;
  return src ? img(src,x,y,w,h,'data-crash-kooi="true"') + [.1575,.831].map((k, i) => {
    const cx = x + w * k, cy = y + h * .802;
    return `<defs><clipPath id="vl-crashwiel-${i}"><circle cx="${cx}" cy="${cy}" r="${velg}"/></clipPath></defs><g clip-path="url(#vl-crashwiel-${i})"><g data-crash-wiel="${i}" transform="rotate(${(weg / r * 180 / Math.PI).toFixed(1)} ${cx} ${cy})">${img(src,x,y,w,h)}</g></g>`;
  }).join('') : '';
}
export function crashfiguren({x, rel, gordel, bag, bots, deuk, muur, y = 236}) {
  const dx = Math.min(rel,70), heup = x+126+.32*dx, borst = x+140+.75*dx;
  const hoofd = x+145+dx, hr = -Math.min(21, Math.max(-12,dx*.37));
  const neus = Math.min(x+245,muur-14), ruimte = Math.max(14, Math.min(55,muur-neus)), rechts = neus+ruimte;
  const ribben = Array.from({length:6},(_,i) => {
    const k = neus+ruimte*i/6, h = Math.min(4,ruimte/18);
    return `<path d="M${k} ${y-66} l${h} 11 l${-h*.8} 10 l${h} 14" stroke="#8f552a" stroke-width="1.6" fill="none"/>`;
  }).join('');
  const j = (a,b,r=3.8) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#b9bbbc" stroke="#4b5255" stroke-width="1.5"/>`;
  const track = (a,b) => `<circle cx="${a}" cy="${b}" r="5.2" fill="#f3bd35" stroke="#3b3630" stroke-width="1"/><path d="M${a} ${b-5} a5 5 0 0 1 5 5 h-5z M${a} ${b+5} a5 5 0 0 1 -5 -5 h5z" fill="#3b3630"/>`;
  let s = `<g data-kreukelzone="${deuk>0?'actief':'stil'}">
    <path d="M${neus} ${y-70} L${rechts} ${y-63} v42 L${neus} ${y-29}z" fill="url(#vl-metaal)" stroke="#754c2b" stroke-width="1.5"/>${ribben}</g>`;
  if (bag && bots > .015) {
    const p = Math.min(1,(bots-.015)*24);
    s += `<g transform="translate(${x+190} 144) scale(${p})" data-airbag="open"><path d="M4 -16 C-7 -30 -27 -28 -32 -12 C-39 6 -29 25 -15 25 Q-6 25 4 17 L9 6 L8 -8Z" fill="url(#vl-bag)" stroke="#8c9597" stroke-width="1.4"/><path d="M-19 -21 Q-5 0 -19 20 M-29 -14 Q-12 -4 5 -10" fill="none" stroke="#a8a397" opacity=".72"/></g>`;
  }
  s += `<g data-dummy="gewrichten">
    <path d="M${heup} 182 L${x+167+.2*dx} 185 L${x+190+.1*dx} 205" stroke="#8a481c" stroke-width="16" stroke-linecap="round" fill="none"/>
    <path d="M${heup} 181 L${x+163+.23*dx} 184 L${x+183+.14*dx} 207" stroke="url(#vl-dummy)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    ${j(x+163+.23*dx,184,4.6)}${j(heup,180)}
    <path d="M${borst-9} 132 Q${borst+12} 128 ${borst+12} 146 L${heup+8} 177 Q${heup-1} 183 ${heup-12} 175 L${borst-12} 147Z" fill="url(#vl-dummy)" stroke="#593f2c" stroke-width="1.7"/>
    <path d="M${borst-7} 149 L${borst+9} 149 M${heup-6} 167 L${heup+9} 167" stroke="#835126" stroke-width="1"/>
    <path d="M${borst} 141 L${borst+13} 156 L${x+180+.18*dx} 150" stroke="#78451f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M${borst} 141 L${borst+13} 156 L${x+180+.18*dx} 150" stroke="url(#vl-dummy)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${j(borst,141)}${j(borst+13,156,3)}
    <g transform="translate(${hoofd} 117) rotate(${hr})"><path d="M-5 10 v7 h8 v-8" stroke="#53585b" stroke-width="4"/><path d="M-10 -4 Q-12 -14 -.5 -15 Q9 -15 10 -7 L13 -2 L10 0 V4 Q9 9 2 9 L-3 10 Q-10 7 -10 -4Z" fill="url(#vl-dummy)" stroke="#5d4a36" stroke-width="1.5"/>${track(-3,-3)}</g>
    ${track(borst-3,145)}
  </g>`;
  if (gordel) s += `<g data-gordel="om"><path d="M${x+117} 137 Q${borst-8} 138 ${borst-3} 146 L${heup+9} 176 L${heup-6} 182" stroke="#bac1bf" stroke-width="6.8" fill="none"/><path d="M${x+117} 137 Q${borst-8} 138 ${borst-3} 146 L${heup+9} 176 L${heup-6} 182" stroke="url(#vl-koord)" stroke-width="5.1" fill="none"/><rect x="${heup+6}" y="174" width="6" height="5" rx="1" fill="#b32929"/></g>`;
  return s;
}
