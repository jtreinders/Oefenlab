import {rivierRoute,modelPunt} from './relief.mjs';
import {PROCESSEN} from '../didactiek/waterkringloop.mjs';
const NS = 'http://www.w3.org/2000/svg';
const el = (tag,attrs={},text='') => {const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);e.textContent=text;return e;};
// Routes zijn beeldcoördinaten, geen berekende waterbalans.
export function routes(res) {
  const wolk=res.punten.find(p=>p.c>0||p.regen>0);
  const regenpunten=res.punten.filter(p=>p.regen>0);
  const regen=regenpunten.filter((p,i)=>i===0||i%Math.max(1,Math.ceil(regenpunten.length/4))===0);
  const x=p=>modelPunt(p).x,y=p=>modelPunt(p).y;
  const rivier=rivierRoute(res.invoer.berghoogte);
  const water=rivier[Math.floor(rivier.length*.72)].beeld;
  const rivierPad=rivier.map((p,i)=>`${i?'L':'M'} ${p.beeld.x} ${p.beeld.y}`).join(' ');
  return {
    verdamping:['M 170 740 C 150 650 190 580 190 515',`M ${water.x} ${water.y} C ${water.x-15} ${water.y-45} ${water.x+10} ${water.y-90} ${water.x+10} ${water.y-125}`],
    // Lokale vorming in de wolk; geen opstijgende luchtpijl vanaf het water.
    condensatie:wolk?[`M ${x(wolk)-85} ${y(wolk)-80} Q ${x(wolk)-40} ${y(wolk)-105} ${x(wolk)+5} ${y(wolk)-80}`]:[],
    neerslag:regen.map(p=>`M ${x(p)+25} ${y(p)-95} L ${x(p)+25} ${y(p)-5}`),
    afstroming:res.invoer.berghoogte>0?[rivierPad]:[],
    infiltratie:['M 1150 800 L 1150 846','M 690 800 L 690 846'],
    grondwater:['M 1100 866 Q 760 863 400 870 L 290 870'],
    transpiratie:['M 1210 760 Q 1180 690 1210 630']
  };
}
export function tekenKringloop(svg,res,keuzes) {
  const bestaand=svg.querySelector('[data-kringloop]');
  const prefix=svg.id==='scene'?'a3-scene':'a3-schema';
  const g=el('g',{'data-kringloop':'', 'aria-hidden':'true'}),defs=el('defs');
  const kleuren={water:'#176080',plant:'#276040',lucht:'#813c75',bodem:'#76521c'};
  for(const [id,kleur] of Object.entries(kleuren)) {
    const m=el('marker',{id:`${prefix}-${id}`,viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'});
    m.append(el('path',{d:'M 0 0 L 10 5 L 0 10 Z',fill:kleur}));defs.append(m);
  }
  g.append(defs);
  const paden=routes(res), labelVakken=[];
  const plekken={verdamping:[70,410],afstroming:[300,600],infiltratie:[910,715],grondwater:[690,838],transpiratie:[1110,480]};
  for(const p of PROCESSEN) {
    const groep=el('g',{'data-proces':p.id,visibility:keuzes[p.id].pijl?'visible':'hidden'});
    const type=p.id==='transpiratie'?'plant':['verdamping','condensatie'].includes(p.id)?'lucht':['infiltratie','grondwater'].includes(p.id)?'bodem':'water';
    for(const d of paden[p.id]) {
      groep.append(el('path',{d,fill:'none',stroke:'#fff','stroke-width':12,opacity:.85}));
      groep.append(el('path',{d,fill:'none',stroke:kleuren[type],'stroke-width':6,'marker-end':`url(#${prefix}-${type})`,class:'wl-waterpijl','stroke-dasharray':'12 6'}));
    }
    g.append(groep);
    // Labels apart van pijlen; berekende processen uitsluitend bij modelaanwezigheid.
    if(keuzes[p.id].label && paden[p.id].length) {
      let [x,y]=plekken[p.id]||[p.id==='condensatie'?650:970,90];
      const [vx,vy,vw,vh]=(svg.getAttribute('viewBox')||'0 0 1600 900').split(/\s+/).map(Number);
      x=Math.max(vx+12,Math.min(x,vx+vw-302));
      y=Math.max(vy+42,Math.min(y,vy+vh-44));
      const vrij=(cy)=>!labelVakken.some(r=>x<r.x+302&&x+302>r.x&&cy-36<r.y+38&&cy+38>r.y-36);
      if(!vrij(y))for(let cy=vy+42;cy<=vy+vh-44;cy+=76)if(vrij(cy)){y=cy;break;}
      labelVakken.push({x,y});
      const label=el('g',{'data-proceslabel':p.id});
      label.append(el('rect',{x,y:y-30,width:290,height:62,rx:10,fill:'#fff',stroke:'#17383b','stroke-width':2,opacity:.96}));
      label.append(el('text',{x:x+12,y:y-4,fill:'#17383b','font-size':25,'font-family':'Atkinson Hyperlegible, sans-serif'},p.naam));
      label.append(el('text',{x:x+12,y:y+22,fill:'#17383b','font-size':22,'font-family':'Atkinson Hyperlegible, sans-serif'},p.soort));
      g.append(label);
    }
  }
  if(bestaand){
    // Bewaar bewegende paden bij een invoer- of tabwissel: geen animatiesprong.
    for(const nieuw of [...g.querySelectorAll('[data-proces]')]){
      const oud=bestaand.querySelector(`[data-proces="${nieuw.dataset.proces}"]`);
      if(!oud){bestaand.append(nieuw);continue;}
      oud.setAttribute('visibility',nieuw.getAttribute('visibility'));
      const voor=[...oud.children],na=[...nieuw.children];
      if(voor.length===na.length){
        na.forEach((p,i)=>{for(const a of p.attributes)voor[i].setAttribute(a.name,a.value);});
      }else oud.replaceChildren(...na);
      nieuw.remove();
    }
    bestaand.querySelectorAll('[data-proceslabel]').forEach(e=>e.remove());
    for(const label of [...g.querySelectorAll('[data-proceslabel]')])bestaand.append(label);
  }else svg.append(g);
}
