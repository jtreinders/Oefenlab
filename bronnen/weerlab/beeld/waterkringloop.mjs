import {PROCESSEN} from '../didactiek/waterkringloop.mjs';
const NS = 'http://www.w3.org/2000/svg';
const el = (tag,attrs={},text='') => {const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);e.textContent=text;return e;};
// Routes zijn beeldcoördinaten, geen berekende waterbalans.
export function routes(res) {
  const wolk=res.punten.find(p=>p.c>0||p.regen>0);
  const regen=res.punten.find(p=>p.regen>0);
  const x=p=>p.x*32,y=p=>650-p.z*.16;
  const helling=[...res.punten].sort((a,b)=>a.x-b.x).filter(p=>p.x>=15&&p.x<=21).reverse();
  return {
    verdamping:['M 170 620 C 150 540 190 495 190 440','M 465 631 C 440 590 460 550 465 525'],
    // Lokale vorming in de wolk; geen opstijgende luchtpijl vanaf het water.
    condensatie:wolk?[`M ${x(wolk)-85} ${y(wolk)-125} Q ${x(wolk)-40} ${y(wolk)-155} ${x(wolk)+5} ${y(wolk)-125}`]:[],
    neerslag:regen?[`M ${x(regen)+25} ${y(regen)-95} L ${x(regen)+25} ${y(regen)-5}`]:[],
    afstroming:[...(res.invoer.berghoogte>0 ? [helling.map((p,i)=>`${i?'L':'M'} ${x(p)} ${y(p)-8}`).join(' ')] : []),'M 560 625 Q 490 635 420 644 Q 350 652 260 655'],
    infiltratie:['M 1050 652 L 1050 730','M 690 652 L 690 730'],
    grondwater:['M 1100 790 Q 760 790 400 810 L 290 810'],
    transpiratie:['M 1210 620 Q 1180 565 1210 515']
  };
}
export function tekenKringloop(svg,res,keuzes) {
  svg.querySelector('[data-kringloop]')?.remove();
  const prefix=svg.id==='scene'?'a3-scene':'a3-schema';
  const g=el('g',{'data-kringloop':'', 'aria-hidden':'true'}),defs=el('defs');
  for(const [id,kleur] of [['water','#176080'],['plant','#276040']]) {
    const m=el('marker',{id:`${prefix}-${id}`,viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'});
    m.append(el('path',{d:'M 0 0 L 10 5 L 0 10 Z',fill:kleur}));defs.append(m);
  }
  g.append(defs);
  const paden=routes(res), labelVakken=[];
  const plekken={verdamping:[70,410],afstroming:[300,600],infiltratie:[910,715],grondwater:[690,838],transpiratie:[1110,480]};
  for(const p of PROCESSEN) {
    const groep=el('g',{'data-proces':p.id,visibility:keuzes[p.id].pijl?'visible':'hidden'});
    const groen=p.id==='transpiratie';
    for(const d of paden[p.id]) {
      groep.append(el('path',{d,fill:'none',stroke:'#fff','stroke-width':12,opacity:.85}));
      groep.append(el('path',{d,fill:'none',stroke:groen?'#276040':'#176080','stroke-width':6,'marker-end':`url(#${prefix}-${groen?'plant':'water'})`,class:'wl-waterpijl','stroke-dasharray':'12 6'}));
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
  svg.append(g);
}
