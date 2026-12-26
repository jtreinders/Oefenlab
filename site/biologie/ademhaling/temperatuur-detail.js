// Grote, zelfstandige reactiebeelden voor Temperatuurregeling.
// De SVG-vergelijkingen vergroten alleen de zichtbare reacties; modelwaarden blijven onaangeroerd.
// Vierde parameter: zet de twee panelen onder elkaar voor een smalle leerlingweergave.
const clip = (x) => Math.max(0, Math.min(1, Number(x) || 0));
const n = (x) => Math.round(x * 10) / 10;
// Recreating the SVG on a simulation tick must not jump an animation back to its first frame.
// All animated elements share a monotonic clock and start at the corresponding phase.
const time = () => typeof performance!=='undefined' ? performance.now()/1000 : Date.now()/1000;
const phase = (clock,period,offset=0) => (-((clock+offset)%period)).toFixed(3);
const rhythm = (clock,period,offset=0) => `--td-time:${period}s;--td-delay:${phase(clock,period,offset)}s`;
const lineParticle = (clock,period,offset) => `<circle cx="0" cy="0" r="2.7" fill="#066580" stroke="#f0fcff" stroke-width=".9" class="td-animated td-duct-bead" style="${rhythm(clock,period,offset)}" aria-hidden="true"/>`;
const label = (x,y,t,opts='') => `<text x="${x}" y="${y}" ${opts}>${t}</text>`;
const leader = (d) => `<path d="${d}" fill="none" stroke="#67455c" stroke-width="1.6" stroke-linecap="round"/>`;
const heat = (d,visible=1,clock=null,offset=0) => `<path d="${d}" ${clock===null?'':`class="td-animated td-heat-stream" style="${rhythm(clock,1.65,offset)}"`} fill="none" stroke="#ba4e20" stroke-width="3.1" stroke-linecap="round" stroke-dasharray="4 5" marker-end="url(#td-heat)" opacity="${n(visible)}" data-detail-heat="true"/>`;
const tissue = (x,y,w,h, top=null) => {
  const shape=top||`M${x} ${y} Q${x+w*.18} ${y+3} ${x+w*.31} ${y} T${x+w*.65} ${y} T${x+w} ${y}`;
  const area=`${shape} V${y+h} H${x} Z`;
  return `<path d="${area}" fill="url(#td-dermis)"/><path d="${area}" fill="url(#td-tissue)" opacity=".75"/><path d="${shape}" fill="none" stroke="#a9524f" stroke-width="8" opacity=".8"/><path d="${shape}" fill="none" stroke="#ffd1ad" stroke-width="4"/><path d="${shape}" fill="none" stroke="#8f4844" stroke-width="1.2"/>`;
};
const pane = (x,w,t) => `<rect x="${x+.75}" y="1" width="${w-1.5}" height="238" rx="16" fill="url(#td-bg)" stroke="#d7dce0" stroke-width="1.5"/>${label(x+13,28,t,'font-size="17" font-weight="760"')}`;
const drop = (x,y,a,clock=null,period=3.6,offset=0) =>
  `<g transform="translate(${x} ${y}) scale(${n(a)})" data-detail-drop="true"><g ${clock===null?'':`class="td-animated td-bead-cycle" style="${rhythm(clock,period,offset)}"`}><ellipse cy="3" rx="14" ry="3.2" fill="#704d50" opacity=".26"/><path d="M-14 1 C-13-6-6-14 0-15 C5-14 14-7 14 0 Q11 5 0 5 Q-11 5-14 1Z" fill="url(#td-water)" stroke="#276a8a" stroke-width="1.35"/><path d="M-10-1 Q-7-10-2-11" fill="none" stroke="#f8ffff" stroke-width="2.7" stroke-linecap="round"/><ellipse cx="6" cy="1" rx="5" ry="1.6" fill="#d9fafc" opacity=".65"/></g></g>`;
function basis(content,title,description,kind,narrow,paused){
  const w=narrow?234:480,h=narrow?488:240;
  return `<svg class="thermo-detail-svg" data-detail-focus="${kind}" data-detail-motion="${paused?'paused':'play'}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}. ${description}" xmlns="http://www.w3.org/2000/svg" font-family="inherit, system-ui, sans-serif" font-size="16" fill="#263345" preserveAspectRatio="xMidYMid meet"><title>${title}</title><desc>${description}</desc>
  <defs>
    <linearGradient id="td-bg" x2="0" y2="100%"><stop stop-color="#fafcff"/><stop offset="1" stop-color="#e9f1f3"/></linearGradient>
    <linearGradient id="td-dermis" x2="0" y2="100%"><stop stop-color="#ffd3aa"/><stop offset=".21" stop-color="#f8bc99"/><stop offset=".67" stop-color="#eea090"/><stop offset="1" stop-color="#e4877f"/></linearGradient>
    <linearGradient id="td-fat" x2="0" y2="100%"><stop stop-color="#efae68"/><stop offset="1" stop-color="#fcd58d"/></linearGradient>
    <linearGradient id="td-water" x2="0" y2="100%"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".29" stop-color="#a1d9e7"/><stop offset=".72" stop-color="#4ea4c3"/><stop offset="1" stop-color="#bfeeff"/></linearGradient>
    <linearGradient id="td-hair" x2="0" y2="100%"><stop stop-color="#956d46"/><stop offset="1" stop-color="#342324"/></linearGradient>
    <linearGradient id="td-follicle" x2="100%" y2="0"><stop stop-color="#bc6966"/><stop offset=".26" stop-color="#f5a894"/><stop offset=".6" stop-color="#f5ba9c"/><stop offset="1" stop-color="#a55760"/></linearGradient>
    <linearGradient id="td-muscle" x2="0" y2="100%"><stop stop-color="#d47a79"/><stop offset=".25" stop-color="#f2a58e"/><stop offset=".56" stop-color="#b95d66"/><stop offset="1" stop-color="#7b3b58"/></linearGradient>
    <linearGradient id="td-artery" x2="0" y2="100%"><stop stop-color="#a14958"/><stop offset=".34" stop-color="#faa094"/><stop offset=".65" stop-color="#ce6064"/><stop offset="1" stop-color="#84384c"/></linearGradient>
    <linearGradient id="td-lumen" x2="0" y2="100%"><stop stop-color="#571e3c"/><stop offset=".55" stop-color="#a43548"/><stop offset="1" stop-color="#6b263e"/></linearGradient>
    <linearGradient id="td-film" x2="0" y2="100%"><stop stop-color="#e9fdff" stop-opacity=".8"/><stop offset="1" stop-color="#64bdd0" stop-opacity=".8"/></linearGradient>
    <pattern id="td-tissue" patternUnits="userSpaceOnUse" width="34" height="24"><path d="M-3 15 Q8 2 17 10 T37 7 M-3 22 Q6 20 12 23 T37 18" fill="none" stroke="#fcdfbc" stroke-width="1.15" opacity=".6"/><path d="M0 5 Q9 6 13 3 M22 13 Q27 17 32 13" fill="none" stroke="#af6257" opacity=".34"/><circle cx="7" cy="13" r="1.1" fill="#af6257" opacity=".38"/><circle cx="23" cy="5" r=".9" fill="#af6257" opacity=".36"/></pattern>
    <pattern id="td-pores" patternUnits="userSpaceOnUse" width="20" height="16"><ellipse cx="6" cy="5" rx="1.2" ry=".7" fill="#9e6159" opacity=".35"/><ellipse cx="17" cy="12" rx="1.1" ry=".65" fill="#9e6159" opacity=".26"/><path d="M0 9 L5 11 Q9 10 13 9 L20 13 M12 1 l4 2" fill="none" stroke="#f8d3b2" stroke-width="1.3"/></pattern>
    <marker id="td-heat" markerWidth="7" markerHeight="7" refX="5.6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L6 3.5 L0 7Z" fill="#ba4e20"/></marker>
    <marker id="td-liquid" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L7 4 L0 8Z" fill="#086681"/></marker>
    <marker id="td-blood" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L7 4 L0 8Z" fill="#ffe4d5"/></marker>
    <marker id="td-contract" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L7 4 L0 8Z" fill="#743b58"/></marker>
  </defs>${content}</svg>`;
}
function pair(left,right,narrow,mid=136,color='#743b58',marker='contract'){
  const bridge=narrow?`<path d="M116 235 V252" stroke="${color}" stroke-width="2.6" marker-end="url(#td-${marker})"/>`:`<path d="M224 ${mid} H253" stroke="${color}" stroke-width="2.6" marker-end="url(#td-${marker})"/>`;
  return left+(narrow?`<g transform="translate(-246 248)">${right}</g>`:right)+bridge;
}
function zweet(b,s,narrow,clock,paused){
  const level=clip(b.zweet/380), active=level>0.015;
  const evap=clip(1-0.86*clip(s.vocht/100));
  const flow = `M94 190 Q114 181 106 164 C99 151 107 141 104 130 C101 120 102 115 102 103`;
  const coil = `M95 188 C79 205 54 191 67 178 C80 164 112 173 101 193 C92 210 62 205 62 190 C61 173 94 166 106 179 C120 195 98 213 77 207 C62 203 54 189 65 179 C71 170 85 168 96 172`;
  const beadPeriod=3.3+(1-evap)*3.3;
  const normalDrops = active ? drop(323,119,1+level*.45,clock,beadPeriod,.9)+drop(357,110,.65+level*.45)+drop(394,125,1.05+level*(1-evap),clock,beadPeriod,2.1)+drop(433,109,.42+level*.68)+drop(451,132,.35+level*.3) : '';
  const dryDroplet = active ? drop(102,99,.48+level*.36,clock,3,1) : '';
  const fromGland = active ?
    `<path d="${flow}" fill="none" stroke="#75cddd" stroke-width="4.3" stroke-linecap="round"/><path d="M104 149 Q109 136 104 123 L102 107" stroke="#0a6985" stroke-width="2.2" fill="none" marker-end="url(#td-liquid)"/>${[0,.83,1.66].map(offset=>lineParticle(clock,2.50,offset)).join('')}` : '';
  const evaporates = active ? `<path d="M364 110 C362 92 370 80 372 64 M398 124 Q408 96 408 79" class="td-animated td-water-vapour" style="${rhythm(clock,2.45+(1-evap)*2)}" fill="none" stroke="#2f8497" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="2 7" marker-end="url(#td-liquid)" opacity="${n(.26+evap*.74)}" data-detail-evaporation="true"/>${heat('M425 123 Q438 94 445 73', .25+evap*.7,clock)}` : '';
  const first=pane(0,232,'1. Door de huid') + `${tissue(14,101,202,119)}
      <path d="M14 210 Q58 203 86 209 T141 212 T216 208 V221 H14Z" fill="url(#td-fat)" opacity=".9"/>
      <path d="${coil}" fill="none" stroke="#7d435e" stroke-width="12.6" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>
      <path d="${coil}" fill="none" stroke="#9e6d9a" stroke-width="8.3" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="${coil}" fill="none" stroke="${active?'#51a8c0':'#e4bac9'}" stroke-width="4.1" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="${flow}" fill="none" stroke="#7d435e" stroke-width="8.3" stroke-linecap="round"/><path d="${flow}" fill="none" stroke="#e2bbd0" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="102" cy="101" rx="4.7" ry="2.1" fill="#603d52"/><ellipse cx="101" cy="99.6" rx="2.3" ry="1" fill="#fac3a6"/>
      ${fromGland}${dryDroplet}
      ${label(46,70,'Zweetporie','font-weight="720"')}${leader('M99 77 L102 94')}
      ${label(126,142,'Afvoer-','font-size="15" font-weight="690"')}${label(126,160,'kanaal','font-size="15" font-weight="690"')}${leader('M124 149 H111')}
      ${label(118,201,'Zweetklier','font-size="15" font-weight="700"')}${leader('M119 194 H107')}`;
  const second=pane(246,234,'2. Op de huid')+`<path d="M262 109 C300 105 337 119 373 104 S434 97 466 113 L466 206 Q435 196 406 205 T355 205 T306 208 Q286 211 263 202 Z" fill="url(#td-dermis)" stroke="#b37a72" stroke-width="1.25"/>
      <path d="M262 109 C300 105 337 119 373 104 S434 97 466 113 L466 206 Q435 196 406 205 T355 205 T306 208 Q286 211 263 202 Z" fill="url(#td-pores)" opacity=".9"/>
      ${active ? `<path d="M291 117 Q315 101 345 112 T385 114 Q403 106 418 115 T444 132 Q420 135 406 137 Q382 149 363 138 T313 133 Z" fill="url(#td-film)" stroke="#55a2b8" stroke-opacity=".45"/>` : ''}
      ${evaporates}${normalDrops}
      ${active ? label(260,61,'Verdamping','font-size="16" font-weight="760" fill="#1d5e75"')+label(263,193,'Vloeibaar zweet','font-size="16" font-weight="730"')+leader('M337 176 L345 131') : label(264,194,'Droge huid','font-weight="760"')}`;
  return basis(pair(first,second,narrow,116,'#086681','liquid'), 'Zweten en verdampen',
      active?'De eccriene zweetklier maakt vloeibaar zweet dat door een afvoerkanaal bij een eigen porie uitkomt. Water dat verdampt neemt warmte van de huid mee; de pijlen stellen onzichtbare verdamping voor.':'De doorsnede toont de zweetklier, het afvoerkanaal en de porie. De huid maakt nu geen extra koelzweet.', 'zweten',narrow,paused);
}
function follicle(x,level){
  const bump=n(18*level), y=99-bump, lean=n(62-54*level), root=n(137+10*(1-level)), r=n(128+4*level);
  const surface=`M${x+14} 100 H${x+91} C${x+112} 100 ${x+113} ${y} ${x+128} ${y} C${x+143} ${y} ${x+146} 100 ${x+165} 100 H${x+217}`;
  const fol = `M${x+123} ${y+2} C${x+123} 128 ${x+root-18} 145 ${x+root-12} 164 C${x+root-7} 190 ${x+root+2} 203 ${x+root+13} 194 C${x+root+28} 179 ${x+root+12} 161 ${x+root+3} 142 L${x+132} ${y+3}Z`;
  const hair = `M${x+r-lean} ${y-48} Q${x+r-lean*.7} ${y-27} ${x+128} ${y} C${x+130} 127 ${x+root-1} 159 ${x+root+5} 188`;
  // Dermale aanhechting blijft op zijn plaats. Aanhechting aan de haarzak
  // schuift omhoog/naar links; de lengte van de spier neemt af, de buik dikt in.
  const ae={x:x+68,y:110},be={x:x+root-9,y:n(164-level*13)};
  const lengte=Math.hypot(be.x-ae.x,be.y-ae.y);
  const midX=(ae.x+be.x)/2,midY=(ae.y+be.y)/2;
  const nx=(be.y-ae.y)/lengte,ny=-(be.x-ae.x)/lengte;
  const dikte=4.4+3.1*level;
  const spierPunt=(v)=>`${n(midX+nx*dikte*v)} ${n(midY+ny*dikte*v)}`;
  const muscle=`M${ae.x} ${ae.y} Q${spierPunt(2)} ${be.x} ${be.y} Q${spierPunt(-2)} ${ae.x} ${ae.y}Z`;
  const veins = `<path d="M${x+18} 205 Q${x+64} 183 ${x+91} 203 T${x+158} 202 T${x+213} 205" fill="none" stroke="#b36073" stroke-width="3.8"/><path d="M${x+18} 209 Q${x+61} 188 ${x+93} 206 T${x+157} 207 T${x+212} 211" fill="none" stroke="#9b758f" stroke-width="2.8"/>`;
  return `${tissue(x+14,100,203,120,surface)}${veins}
    <path d="${fol}" fill="url(#td-follicle)" stroke="#a15462" stroke-width="2"/>
    <path d="${fol}" fill="url(#td-tissue)" opacity=".25"/>
    <path d="M${x+141} 124 Q${x+155} 112 ${x+162} 117 Q${x+168} 105 ${x+175} 114 Q${x+185} 111 ${x+188} 122 Q${x+186} 130 ${x+173} 130 Q${x+165} 136 ${x+156} 130 L${x+141} 127Z" fill="#edb981" stroke="#ac6b65" stroke-width="1.2" opacity=".92"/>
    <path d="M${x+172} 119 Q${x+161} 127 ${x+139} 125" opacity=".64" fill="none" stroke="#fdddb1" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${muscle}" fill="${level>.15?'#a63d57':'#ac6970'}" stroke="#823244" stroke-width="${n(2+level*1.3)}" data-detail-arrector="true" data-spierlengte="${n(lengte)}"/>
    <path d="M${n(ae.x+3)} ${n(ae.y+2)} Q${spierPunt(.55)} ${n(be.x-4)} ${n(be.y-2)}" fill="none" stroke="#fac7b9" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="${x+root+5}" cy="189" rx="7.5" ry="7" fill="#814359"/>
    <path d="${hair}" fill="none" stroke="#342324" stroke-width="5.5" stroke-linecap="round" data-detail-hair="true"/>
    <path d="${hair}" fill="none" stroke="url(#td-hair)" stroke-width="2.5" stroke-linecap="round"/>
    ${level>.12?`<path d="M${x+163} ${y-37} L${x+149} ${y-10}" stroke="#88504d" stroke-width="1.5" fill="none"/>${label(x+210,y-39,'Bobbeltje','text-anchor="end" font-size="14" font-weight="760"')}${leader(`M${x+143} ${y-5} Q${x+135} ${y-3} ${x+130} ${y-2}`)}`:''}
    ${label(x+24,194,'Haarspiertje','font-size="14" font-weight="750"')}${leader(`M${x+76} 179 Q${x+80} 158 ${n(midX)} ${n(midY)}`)}
    <path d="M${x+17} 217 H${x+215}" stroke="#e07b71" stroke-width="1.2"/>`;
}
function kip(b,narrow,clock,paused){
  const level=clip(b.koud/.40);
  const actief=level>.12, x=246;
  const stil=`<g class="td-hair-still">${follicle(x,level)}</g>`;
  // Zeven tekenstanden verplaatsen haarzak, huid en spier gezamenlijk.
  // De koude eindstand krijgt ruim de helft van de trage uitlegcyclus.
  const duur=5.8, stap=.31;
  const reeks=actief?`<g class="td-hair-frames" aria-hidden="true">${Array.from({length:7},(_,i)=>
    `<g class="td-animated td-hair-frame${i===6?' td-hair-eind':''}" style="${rhythm(clock,duur,-i*stap+duur)}">${follicle(x,level*(i/6))}</g>`).join('')}</g>`:'';
  return basis(pair(pane(0,232,'Ruststand')+follicle(0,0),pane(x,234,actief?'Nu: kippenvel':'Nu: geen kippenvel')+reeks+stil,narrow),
    'Kippenvel in doorsnede',actief?'Het haarspiertje wordt korter en dikker. Het trekt aan het haarzakje: het haartje kantelt en de huid bolt op. De herhaling is vertraagd om de beweging te laten zien.':'Het haarspiertje is ontspannen: het haartje ligt schuin en de huid blijft vlak.', 'kippenvel',narrow,paused);
}
function fiberPanel(x,level,clock){
 const x1=22+level*23,x2=208-level*23,w=x2-x1;
 const bands = [0,1,2,3].map(i=>{
   const y=95+i*25, r=8+level*3;
   const band=`M${n(x+x1)} ${y} Q${n(x+x1+11)} ${n(y-r)} ${n(x+x1+35)} ${n(y-r)} H${n(x+x2-28)} Q${n(x+x2-12)} ${n(y-r)} ${n(x+x2)} ${y} Q${n(x+x2-12)} ${n(y+r)} ${n(x+x2-28)} ${n(y+r)} H${n(x+x1+35)} Q${n(x+x1+11)} ${n(y+r)} ${n(x+x1)} ${y} Z`;
   const stripes=Array.from({length:11},(_,k)=>{
     const cx=n(x+x1+(k+1)*w/12), height= (k<2||k>8)? r*.6:r*.96;
     return `<path d="M${cx} ${n(y-height)} Q${n(cx+2.7)} ${y} ${cx} ${n(y+height)}" stroke="#6b3b55" opacity=".39" fill="none" stroke-width="1.15"/>`;
   }).join('');
   return `<path d="M${x+13} ${y} H${x+220}" stroke="#b99191" stroke-width="2" opacity=".44"/><path d="${band}" fill="url(#td-muscle)" stroke="#914c64" stroke-width="1.2" data-detail-fiber="true"/>${stripes}<path d="M${n(x+x1+25)} ${y-1} H${n(x+x2-22)}" stroke="#f9b9ae" stroke-width="1.15" opacity=".55"/>`;
 }).join('');
 return (level>.04?`<g class="td-animated td-rill-fibers" style="${rhythm(clock,.92)}">${bands}</g>`:bands)+(level>.04?`<path d="M${x+20} 71 H${n(x+x1+26)} M${x+211} 71 H${n(x+x2-24)}" fill="none" stroke="#743b58" stroke-width="2.6" marker-end="url(#td-contract)"/>${heat(`M${x+96} 189 Q${x+83} 203 ${x+86} 221`,.35+level*.65,clock,.23)}${heat(`M${x+125} 189 Q${x+135} 204 ${x+129} 221`,.35+level*.65,clock,.61)}`:'');
}
function rillen(b,narrow,clock,paused){
 const level=b.rillen>0 ? .43+clip(b.rillen/220)*.57 : 0;
 return basis(pair(pane(0,232,'Ontspannen spier')+fiberPanel(0,0)+label(39,225,'Spiervezels naast elkaar','font-size="14"'),
   pane(246,234,level?'Nu: rillen':'Nu: geen rillen')+fiberPanel(246,level,clock)+(level?label(404,216,'Warmte','font-size="15" font-weight="760" fill="#94381e"'):''),narrow), 'Rillen en warmte',level?'Bij rillen trekken skeletspieren onwillekeurig steeds kort samen en ontspannen daarna. De vezels zijn bij aanspannen korter; de spieren produceren extra warmte.':'De spiervezels maken momenteel geen extra warmte door rillen.', 'rillen',narrow,paused);
}
// Slagader (aanvoer), haarvatlussen vlak onder de huid en ader (afvoer). Bij kou zijn minder lussen open.
export const openLussen = (level) => 1+Math.round(clip(level)*4);
function bloodPanel(x,level,clock=null){
 const h=7+level*15, ya=152, yv=190, hv=n(h*1.1), lus=n(2.6+level*4.4), open=openLussen(level), period=8.4-level*4.2;
 const plek=[56,88,120,152,184], volgorde=[2,1,3,0,4], isOpen=plek.map((_,i)=>volgorde.indexOf(i)<open);
 const op=(q)=>`M${x+q} ${ya} V112 Q${x+q} 101 ${x+q+7} 101`, neer=(q)=>`M${x+q+7} 101 Q${x+q+14} 101 ${x+q+14} 112 V${yv}`;
 const buis=(d,breed,rand,kleur)=>`<path d="${d}" fill="none" stroke="${rand}" stroke-width="${n(breed+2.4)}"/><path d="${d}" fill="none" stroke="${kleur}" stroke-width="${n(breed)}"/>`;
 const aan=`M${x+15} ${ya} H${x+plek[4]+4}`, af=`M${x+plek[4]+18} ${yv} H${x+15}`;
 const lussen=(deel,rand,kleur)=>plek.map((q,i)=>buis(deel(q),isOpen[i]?lus:1.1,rand,isOpen[i]?kleur:'#e9b7a6')).join('');
 const cellen=plek.map((q,i)=>{
   if(!isOpen[i])return '';
   const route=`M${x+15} ${ya} H${x+q} V112 Q${x+q} 101 ${x+q+7} 101 Q${x+q+14} 101 ${x+q+14} 112 V${yv} H${x+15}`, r=n(Math.min(3.6,1.9+level*2.2));
   return [0,1,2].map(k=>`<ellipse data-detail-bloedcel="true" class="td-animated td-loop-cell" style="offset-path:path('${route}');${rhythm(clock??0,period,(k+i*.37)*period/3)}" rx="${n(r*1.25)}" ry="${r}" fill="#ffc9bd" stroke="#5f1f35" stroke-width="1"/>`).join('');
 }).join('');
 return `${tissue(x+14,89,203,117)}
   ${lussen(neer,'#4d4270','#8a7cb4')}${buis(af,hv,'#4d4270','#8a7cb4')}
   ${lussen(op,'#84384c','#d2605f')}<g data-detail-lumen="true">${buis(aan,h,'#84384c','#d2605f')}</g>
   ${cellen}
   <path d="M${x+18} ${ya} H${x+38}" fill="none" stroke="#fff4ee" stroke-width="2" marker-end="url(#td-blood)"/><path d="M${x+40} ${yv} H${x+20}" fill="none" stroke="#fff4ee" stroke-width="2" marker-end="url(#td-blood)"/>
   ${label(x+14,226,'Slagader: aanvoer','font-size="14" font-weight="730" fill="#8a2f3f"')}${label(x+218,226,'Ader: afvoer','text-anchor="end" font-size="14" font-weight="730" fill="#4d4270"')}`;
}
function vaten(b,narrow,clock,paused){
 const level=clip((b.huid-2.5)/17.5), active=!Number.isFinite(b.huid)?'Rust':b.huid>10?'Wijder':b.huid<6?'Nauwer':'Ongeveer rust';
 const gradient=Number(b.droog)||0, out=gradient>0, amount=Math.min(1,Math.abs(gradient)/60);
 const flux=amount>.05 ? [329,373,425].map((x,i)=>heat(out?`M${x} 122 Q${x-4} 94 ${x+1} 59`:`M${x} 61 Q${x-4} 93 ${x+1} 120`,.35+amount*.65-i*.10,clock,i*.25)).join(''):'';
 return basis(pair(pane(0,232,'Vergelijk: in rust')+bloodPanel(0,.27,clock),pane(246,234,'Nu: '+active)+bloodPanel(246,level,clock)+flux+
   (flux?label(258,50,out?'Warmte naar buiten':'Warmte naar binnen','font-size="14" fill="#94381e" font-weight="740"'):''),narrow,153),
   'Vaatvernauwing en vaatverwijding',`Links een rustvergelijking, rechts de stand nu. Bloed stroomt door de slagader aan, door dunne lussen vlak onder de huid en door de ader terug. Bij warmte is de slagader wijder en staan meer lussen open. Bij kou stroomt er weinig bloed langs de huid. Witte pijlen tonen de bloedstroom; gestippelde oranje pijlen tonen warmtestroom ${out?'naar buiten':'naar binnen'}, als die er is.`, 'huidvaten',narrow,paused);
}
export function detailBeeld(b={},s={},focus='zweten',narrow=false){
 const paused=Boolean(s.detailPaused), clock=Number.isFinite(s.detailClock)?s.detailClock:time();
 switch(focus){
  case 'kippenvel':return kip(b,narrow,clock,paused);
  case 'rillen':return rillen(b,narrow,clock,paused);
  case 'huidvaten':return vaten(b,narrow,clock,paused);
  default:return zweet(b,s,narrow,clock,paused);
 }
}
