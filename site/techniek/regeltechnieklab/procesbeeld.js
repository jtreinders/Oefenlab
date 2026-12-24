import {fmt, svg} from '../mechatronica/lab.js';
import {flows} from './model.js';
const defs = `<defs>
<linearGradient id="steel"><stop stop-color="#324656"/><stop offset=".18" stop-color="#8fa9ba"/><stop offset=".52" stop-color="#e3eaf0"/><stop offset=".78" stop-color="#819aaa"/><stop offset="1" stop-color="#425766"/></linearGradient>
<linearGradient id="water" x2="0" y2="1"><stop stop-color="#57c4d2"/><stop offset="1" stop-color="#127caa"/></linearGradient>
<linearGradient id="wall" x2="0" y2="1"><stop stop-color="#faf5e8"/><stop offset="1" stop-color="#d8cbb1"/></linearGradient>
<linearGradient id="panel" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset="1" stop-color="#dce8f0"/></linearGradient>
<marker id="arrow-regel" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0 0L6 3L0 6Z" fill="#2b687d"/></marker>
<pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#d3e1e9"/></pattern>
</defs>`;
const pipe=(d,color='#5083a5',offset=0,width=12)=>`<path d="${d}" fill="none" stroke="#42586b" stroke-width="${width+4}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#a8bac9" stroke-width="${width}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${width/3}" stroke-dasharray="9 10" stroke-dashoffset="${offset}"/>`;
const display=(x,y,label,value)=>`<g transform="translate(${x} ${y})"><rect width="146" height="58" rx="8" fill="#24394d"/><rect x="7" y="23" width="132" height="28" rx="3" fill="#d2eded"/><text x="12" y="17" fill="#fff" font-size="12">${label}</text><text x="73" y="44" text-anchor="middle" fill="#163642" font-size="17">${value}</text></g>`;
const screws=(a,b)=>[0,1].map(i=>`<circle cx="${a+i*19}" cy="${b}" r="3" fill="#536b7d"/>`).join('');
// Het water schuift per beeld hooguit een kwart van de streepjesafstand op; anders lijkt het achteruit te lopen.
const STROOM=380;
const tank=(p,s)=>{
  const y=188-148*s.y/1.4;
  const [qin,qout]=flows(p,s), stand=Math.min(1,Math.max(0,s.u));
  return `${pipe('M48 53H314V72','#127b96',-s.moved[0]*STROOM)}
    ${pipe('M410 184H504V214H565','#127b96',-s.moved[1]*STROOM)}
    <ellipse cx="327" cy="208" rx="109" ry="12" fill="#344c60" opacity=".17"/>
    <path d="M246 166V207H265V168M388 166V207H407V168" fill="url(#steel)" stroke="#425766" stroke-width="2"/>
    <rect x="235" y="35" width="184" height="164" rx="18" fill="url(#steel)" stroke="#425766" stroke-width="3"/>
    <rect x="248" y="44" width="158" height="146" rx="13" fill="#eaf7fc" stroke="#476478" stroke-width="2"/>
    <clipPath id="inside"><rect x="249" y="45" width="156" height="144" rx="13"/></clipPath>
    <g clip-path="url(#inside)"><rect x="248" y="${y}" width="159" height="${190-y}" fill="url(#water)"/>
    <path d="M249 ${y}Q288 ${y-4} 327 ${y}T405 ${y}" fill="none" stroke="#d2f9fb" stroke-width="3"/>
    <path d="M314 66V${Math.max(y,70)}" stroke="#319fba" opacity="${qin>0?.8:0}" stroke-width="5" stroke-dasharray="10 9" stroke-dashoffset="${-s.moved[0]*STROOM}"/></g>
    <path d="M360 50V180" stroke="#455d6f" stroke-width="3"/>
    <rect x="354" y="${Math.min(177,Math.max(46,y-4))}" width="13" height="8" rx="3" fill="#ffd26a"/>
    ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M389 ${188-i*21}h12" stroke="#425766"/>`).join('')}
    <path d="M100 42l22 10-22 10zm44 0l-22 10 22 10z" fill="#e1ae55" stroke="#425766" stroke-width="2"/>
    <rect data-doorgang="${stand.toFixed(2)}" x="117" y="47" width="10" height="12" fill="#127b96"/><rect x="117" y="${46-13*stand}" width="10" height="13" fill="#324656"/>
    <path d="M122 ${47-13*stand}V${32-13*stand}" stroke="#425766" stroke-width="4"/><rect x="103" y="${21-13*stand}" width="38" height="13" rx="4" fill="url(#steel)"/>
    <text x="52" y="84">Regelklep ${Math.round(100*stand)}% open</text><text x="452" y="172">Afvoer</text>
    ${display(457,44,'Niveausensor',fmt(s.measured??s.y)+' m')}`;
};
const heat=(p,s)=>{
  const hue=s.u<0?'#3c9cc5':'#e86a25';
  // Warmteverlies door de wand: groter bij een groter temperatuurverschil met buiten.
  const verschil=s.y-p.ambient, dik=Math.min(16,Math.abs(verschil)*.9), uit=verschil>=0, aan=p.kind==='Thermostaat'&&s.u>0;
  return `<ellipse cx="309" cy="205" rx="197" ry="13" fill="#344c60" opacity=".14"/>
    <path d="M105 193V61L213 27H481V171L412 198Z" fill="url(#wall)" stroke="#746754" stroke-width="2"/>
    <path d="M105 61H412L481 27M412 61V198" fill="none" stroke="#897a62" stroke-width="2"/>
    <path d="M127 76H393V181H127Z" fill="#faf8ef" stroke="#b09b7e" stroke-width="4"/>
    <path d="M127 181l266-1 48-17" fill="none" stroke="#b09b7e" stroke-width="2"/>
    <rect x="156" y="127" width="134" height="40" rx="5" fill="#d8e0e5" stroke="#435a6c" stroke-width="3"/>
    ${Array.from({length:10},(_,i)=>`<rect x="${161+12*i}" y="132" width="7" height="28" rx="2" fill="url(#steel)"/>`).join('')}
    <g fill="none" stroke="${hue}" stroke-width="3" stroke-linecap="round" opacity="${Math.abs(s.u)<.01?0:Math.min(1,Math.abs(s.u)+.2)}" stroke-dasharray="7 5" stroke-dashoffset="${-s.t*8}">
    <path d="M180 123q18-12 0-22q-9-9 0-20m45 42q18-12 0-22q-9-9 0-20m45 42q18-12 0-22q-9-9 0-20"/></g>
    ${dik>.6?`<g data-verlies="${verschil.toFixed(1)}"><path d="${uit?'M134 104H48':'M40 104H126'}" stroke="${uit?'#d9591f':'#3c86c5'}" stroke-width="${dik.toFixed(1)}" fill="none"/><path d="${uit?`M48 ${104-dik/2-7}L28 104L48 ${104+dik/2+7}Z`:`M126 ${104-dik/2-7}L146 104L126 ${104+dik/2+7}Z`}" fill="${uit?'#d9591f':'#3c86c5'}"/><path d="${uit?'M134 104H48':'M40 104H126'}" stroke="#fff" stroke-width="2" stroke-dasharray="5 9" stroke-dashoffset="${-s.t*10}" fill="none"/></g>`:''}
    <text x="8" y="140">buiten ${fmt(p.ambient)} °C</text><text x="8" y="72">${dik>.6?(uit?'warmteverlies':'warmte naar binnen'):''}</text>
    <path d="M347 122H318V147H293" fill="none" stroke="${aan||p.kind!=='Thermostaat'&&Math.abs(s.u)>.01?'#1f7a4d':'#8a99a6'}" stroke-width="3" stroke-dasharray="6 5" stroke-dashoffset="${-s.t*12}"/><path d="M300 141L291 147L300 153" fill="none" stroke="#536d80" stroke-width="2.5"/>
    <path d="M371 118H457" stroke="#64788b" stroke-width="3" stroke-dasharray="6 4"/>
    <rect x="347" y="104" width="25" height="27" rx="4" fill="#e4ebf3" stroke="#536d80"/><circle cx="360" cy="112" r="3" fill="#387a72"/>
    <text x="154" y="188">${p.kind==='Thermostaat'?'Kachel '+(s.u>0?'AAN':'UIT'):'Warmtewisselaar'}</text><text x="318" y="95">${p.kind==='Thermostaat'?'Thermostaat':'Sensor'}</text>
    ${display(462,89,'Ruimtetemperatuur',fmt(s.y)+' °C')}${p.kind==='Thermostaat'?display(462,155,'Gewenst',fmt(p.target)+' °C'):''}`;
};
const motor=(p,s)=>{
  const theta=s.angle/10; // tien keer vertraagd, zodat de draairichting te volgen is
  return `<ellipse cx="313" cy="185" rx="220" ry="17" fill="#344c60" opacity=".18"/>
    <path d="M135 139H346L372 182H109Z" fill="url(#steel)" stroke="#405461" stroke-width="3"/>
    <rect x="104" y="94" width="305" height="28" rx="12" fill="url(#steel)" stroke="#405461" stroke-width="2"/>
    <path d="M150 59H326Q353 60 358 111Q356 150 328 156H150Z" fill="url(#steel)" stroke="#405461" stroke-width="3"/>
    ${[0,1,2,3,4,5,6].map(i=>`<path d="M158 ${63+i*13}H331" stroke="#526d80" stroke-width="4"/><path d="M158 ${61+i*13}H331" stroke="#b7c8d6" stroke-width="2"/>`).join('')}
    <ellipse cx="151" cy="109" rx="37" ry="49" fill="#718b9c" stroke="#405461" stroke-width="3"/>
    <ellipse cx="150" cy="109" rx="25" ry="36" fill="#233848"/>
    <g transform="translate(150 109) scale(.7 1) rotate(${theta})" fill="#a3bdca">
      <path d="M0 0C-6-4-10-28 1-28Q16-22 0 0C4-6 28-10 28 1Q22 16 0 0C6 4 10 28-1 28Q-16 22 0 0C-4 6-28 10-28-1Q-22-16 0 0Z"/><path d="M0 0C-6-4-10-28 1-28Q16-22 0 0Z" fill="#f0a24c"/><circle r="6" fill="#d4e4ee"/></g>
    <rect x="222" y="39" width="73" height="23" rx="3" fill="url(#steel)" stroke="#405461"/>
    ${screws(229,50)}<circle cx="395" cy="108" r="27" fill="url(#steel)" stroke="#405461" stroke-width="3"/>
    <circle cx="395" cy="108" r="14" fill="#55768b"/><path d="M406 108h28" stroke="#425766" stroke-width="5"/>
    <text x="170" y="211">Elektromotor</text><text x="369" y="151">Belasting</text><text x="455" y="160">Beeld 10× vertraagd</text>
    ${display(455,75,'Toerental',fmt(s.y,0)+' omw/min')}`;
};
export function processDrawing(parent){
  const image=svg(parent,'Procesinstallatie','0 0 640 230');
  return (p,s)=>{
    const drawing={heat,tank,motor}[p.plant];
    const feedback=p.kind!=='Open';
    image.innerHTML=defs+`<rect width="640" height="230" fill="url(#panel)"/><rect width="640" height="230" fill="url(#grid)"/><g font-family="sans-serif" font-size="14" fill="#20354b">`+
      (drawing?drawing(p,s):`<path d="M110 95H133M270 95H308M436 95H487" stroke="#2b687d" fill="none" stroke-width="2" marker-end="url(#arrow-regel)"/>
      ${feedback?'<path d="M490 105V175H123V115" stroke="#2b687d" fill="none" stroke-width="2" marker-end="url(#arrow-regel)"/>':'<path d="M490 105V140M480 134l20 12M123 175V150M113 144l20 12" stroke="#a33c23" fill="none" stroke-width="2.5"/>'}
      ${(feedback?[[[60,95],[123,95],[486,95],[490,175],[123,175],[123,112]]]:[[[60,95],[486,95]]]).map(weg=>{const L=weg.slice(1).map((q,i)=>Math.hypot(q[0]-weg[i][0],q[1]-weg[i][1])),tot=L.reduce((a,b)=>a+b);return Array.from({length:feedback?9:5},(_,i)=>{let r=(s.t*45+i*tot/(feedback?9:5))%tot,k=0;while(k<L.length-1&&r>L[k])r-=L[k++];const f=r/L[k],x=weg[k][0]+(weg[k+1][0]-weg[k][0])*f,y=weg[k][1]+(weg[k+1][1]-weg[k][1])*f;return x>135&&x<268&&y<130||x>310&&x<435&&y<130?'':`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#c2701d"/>`;}).join('');}).join('')}
      <rect x="135" y="63" width="133" height="65" rx="8" fill="#f3f6f9" stroke="#64798b"/><text x="155" y="101">Regelaar</text><text x="279" y="84">u</text>
      <rect x="310" y="63" width="125" height="65" rx="8" fill="#f3f6f9" stroke="#64798b"/><text x="336" y="101">Proces</text>
      <text x="16" y="100">Doelwaarde</text><text x="118" y="84">${feedback?'e':''}</text><text x="495" y="100">Uitgang</text><text x="${feedback?245:150}" y="199">${feedback?'Terugkoppeling: de uitgang wordt gemeten':'Open kring: niemand meet de uitgang'}</text>
      <g font-weight="700" fill="#123f52"><text x="16" y="118">${fmt(p.target)}</text><text x="128" y="62">${feedback?`e = ${fmt(s.error)}`:''}</text><text x="274" y="62">u = ${fmt(s.u)}</text><text x="505" y="120">y = ${fmt(s.y)}</text></g>
      <path d="M370 22V61l-7-8m7 8 7-8" stroke="#92501d" fill="none"/><text x="390" y="36">Verstoring</text>`)+'</g>';
  };
}
