import {komma,druk,tVerdamper,tCondensor} from './kern.js';
import {propaneSat} from './propaan-gegevens.js';

function saturation(t) {
  const i = propaneSat.findIndex(row=>row[0]>=t);
  const a = propaneSat[i-1], b = propaneSat[i];
  const f = (t-a[0])/(b[0]-a[0]);
  const [,,hf,hg,sg,cp] = a.map((v,j)=>v+f*(b[j]-v));
  return {t,p:druk(t),hf,hg,sg,cp};
}

function state(sat,h) {
  const {t,p,hf,hg,cp} = sat;
  const x = Math.min(1,Math.max(0,(h-hf)/(hg-hf)));
  return {h,p,x,t:t+Math.max(0,h-hg)/cp+Math.min(0,h-hf)/2.6,
    phase:h<hf?'Onderkoelde vloeistof':h===hf?'Verzadigde vloeistof':
      h>hg?'Oververhitte damp':h===hg?'Verzadigde damp':'Vloeistof en damp'};
}

export function refrigeration(cold,warm,efficiency=.72) {
  const evaporator = saturation(tVerdamper(cold));
  const condenser = saturation(tCondensor(warm));
  const superheat = 4;
  const h1 = evaporator.hg+evaporator.cp*superheat;
  const s1 = evaporator.sg+evaporator.cp*Math.log1p(superheat/(evaporator.t+273.15));
  const h2s = condenser.hg+condenser.cp*(condenser.t+273.15)*Math.expm1((s1-condenser.sg)/condenser.cp);
  const h2 = h1+(h2s-h1)/efficiency;
  const h3 = condenser.hf;
  const states = [state(evaporator,h1),state(condenser,h2),state(condenser,h3),state(evaporator,h3)];
  const work=h2-h1, rejection=h2-h3, cooling=h1-h3;
  const at = (part,x)=>{
    if (part==='verdamper') return state(evaporator,h3+x*(h1-h3));
    if (part==='condensor') return state(condenser,h2+x*(h3-h2));
    const [a,b] = part==='compressor'?[states[0],states[1]]:[states[2],states[3]];
    const pressure=a.p*(b.p/a.p)**x;
    const h=a.h+(b.h-a.h)*x;
    if (x===0) return a;
    if (x===1) return b;
    // Binnen het ventiel daalt p bij h constant. Bepaal de lokale fase uit de koepel.
    if (part==='expansieventiel') {
      let lo=evaporator.t, hi=condenser.t;
      for(let i=0;i<18;i++) {
        const mid=(lo+hi)/2;
        if(saturation(mid).p<pressure) lo=mid;
        else hi=mid;
      }
      return {...state(saturation((lo+hi)/2),h),p:pressure};
    }
    return {h,p:pressure,x:1,phase:'Oververhitte damp',t:a.t+(b.t-a.t)*x};
  };
  return {states,work,rejection,cooling,heatCOP:rejection/work,coolCOP:cooling/work,at};
}

const stages = [['verdamper','Verdamper'],['compressor','Compressor'],['condensor','Condensor'],['expansieventiel','Expansieventiel']];
const phaseColor = s => s.x===0?'#266795':s.x===1?'#a44723':'#316d68';
const markup = (x,y,value,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="15" fill="#24364a">${value}</text>`;

function plot(r,probe) {
  const x = h=>65+(h-140)/(800-140)*516;
  const y = p=>259-(Math.log10(p)-Math.log10(1.25))/(Math.log10(47)-Math.log10(1.25))*211;
  const point = s=>`${x(s.h)},${y(s.p)}`;
  const sat = [2,3].map(idx=>propaneSat.filter(row=>row[1]>=1.25).map(row=>point({h:row[idx],p:row[0]>=-30&&row[0]<=70?druk(row[0]):row[1]})).join(' '));
  const route = [r.states[0],r.states[1],r.states[2],r.states[3]];
  return `<svg viewBox="0 0 610 314" role="img" aria-label="Druk tegen enthalpie van de vier R290-toestanden">
    <defs><marker id="ph-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#394e67"/></marker></defs>
    ${[2,5,10,20,40].map(p=>`<path d="M65 ${y(p)}H586" stroke="#d6e0e9"/>${markup(54,y(p)+5,p,'end')}`).join('')}
    ${[200,300,400,500,600,700,800].map(h=>`<path d="M${x(h)} 48V259" stroke="#d6e0e9"/>${markup(x(h),280,h)}`).join('')}
    <path d="M65 48V259H586" fill="none" stroke="#30495d" stroke-width="2"/>
    ${sat.map(points=>`<polyline points="${points}" stroke="#59798c" stroke-dasharray="6 4" fill="none" stroke-width="2"/>`).join('')}
    ${route.map((s,i)=>{
      const next=route[(i+1)%4];
      const mid={h:(s.h+next.h)/2,p:Math.sqrt(s.p*next.p)};
      return `<polyline points="${point(s)} ${point(mid)} ${point(next)}" stroke="#394e67" fill="none" stroke-width="2.6" marker-mid="url(#ph-tip)"/>`;
    }).join('')}
    ${route.map((s,i)=>`<circle cx="${x(s.h)}" cy="${y(s.p)}" r="5" fill="#fff" stroke="#394e67" stroke-width="2"/>${markup(x(s.h),y(s.p)-12,i+1)}`).join('')}
    <circle cx="${x(probe.h)}" cy="${y(probe.p)}" r="6" fill="${phaseColor(probe)}" stroke="white" stroke-width="2"/>
    ${markup(65,30,'Absolute druk (bar, log)','start')}${markup(586,302,'Soortelijke enthalpie h (kJ/kg)','end')}
  </svg>`;
}

function phaseStrip(r,part,position) {
  if (part!=='verdamper' && part!=='condensor') return '';
  const heating = part==='verdamper';
  const pipe = 'M26 56H580';
  const shell = heating ? 'M580 113H487Q470 113 459 103H147Q136 103 119 113H26'
    : 'M26 113H119Q136 113 147 103H459Q470 103 487 113H580';
  const arrows = [181,262,343,424].map(x =>
    `<path d="M${x} ${heating?'84V75l-3 5m3-5l3 5':'75V84l-3-5m3 5l3-5'}" fill="none" stroke="#a44723" stroke-width="2"/>`).join('');
  return `<svg viewBox="0 0 610 157" role="img" aria-label="${heating?'Verdamper':'Condensor'} met gescheiden koudemiddel en warmtedrager">
    <path d="${pipe}" stroke="#30495d" stroke-width="33"/>
    <path d="${pipe}" stroke="#eaf7fb" stroke-width="27"/>
    <path d="${shell}" stroke="#30495d" stroke-width="20" fill="none"/>
    <path d="${shell}" stroke="${heating?'#eca97e':'#aed7ef'}" stroke-width="15" fill="none"/>
    ${Array.from({length:48},(_,i)=>{
      const s=r.at(part,i/47), h=25*(1-s.x);
      return `<rect x="${26+554*i/48}" y="${69-h}" width="11.6" height="${h}" fill="#6ba6c8"/>`
        +(s.x>0?`<circle cx="${29+554*i/48}" cy="${46+i%3*3}" r="2" fill="white" stroke="#386674"/>`:'');
    }).join('')}
    ${arrows}
    <path d="M${26+position*554} 33V73" stroke="#30495d" stroke-dasharray="3 2" stroke-width="2"/>
    ${markup(29,23,'Koudemiddel in','start')}${markup(580,23,'Koudemiddel uit','end')}
    ${markup(304,142,heating?'Warmte uit de bron naar het koudemiddel':'Warmte uit het koudemiddel naar de koelstroom')}
  </svg>`;
}

export function cyclePanel() {
  return `<details class="card uitklap" id="ph-proef"><summary>Onderzoek het p-h-diagram</summary>
    <p>Volg de druk en enthalpie van R290. Enthalpie is hier energie per kilogram koudemiddel.</p>
    <div class="schuif"><label for="ph-deel">Onderdeel<select id="ph-deel">${stages.map(([id,n])=>`<option value="${id}">${n}</option>`).join('')}</select></label></div>
    <div class="schuif"><label for="ph-positie">Positie tussen in- en uitgang <output id="ph-percent">50%</output></label><input id="ph-positie" type="range" min="0" max="100" value="50"></div>
    <div id="ph-plot"></div><div id="ph-fase"></div><p id="ph-meting" role="status"></p><div id="ph-balans"></div>
    <p class="small">Bron: <a href="https://webbook.nist.gov/cgi/fluid.cgi?ID=C74986&amp;Action=Page">NIST Chemistry WebBook, propaan</a>. Dit kringloopmodel gebruikt een compressor met 72% isentropisch rendement, 4 K oververhitting en een verzadigde vloeistofuitgang. Buiten verzadiging gebruikt het een plaatselijk constante soortelijke warmte. De drukverliezen in de wisselaars vallen buiten het model. De getallen bovenaan het lab tonen de Carnot-grens.</p>
  </details>`;
}

export function updateCyclePanel(root,r) {
  if (!root?.open) return;
  const part = root.querySelector('#ph-deel').value;
  const pos = Number(root.querySelector('#ph-positie').value)/100;
  const probe=r.at(part,pos);
  root.querySelector('#ph-percent').textContent=`${komma(pos*100,0)}%`;
  root.querySelector('#ph-plot').innerHTML=plot(r,probe);
  root.querySelector('#ph-fase').innerHTML=phaseStrip(r,part,pos);
  root.querySelector('#ph-meting').textContent=`${probe.phase} · ${komma(probe.p,2)} bar · ${komma(probe.t,1)} °C · ${komma(probe.h,1)} kJ/kg${probe.x>0&&probe.x<1?` · ${komma(probe.x*100,1)}% damp (massa)`:''}`;
  root.querySelector('#ph-balans').innerHTML=`<dl><dt>Warmteopname + compressorarbeid = warmteafgifte</dt><dd>${komma(r.cooling,1)} + ${komma(r.work,1)} ≈ ${komma(r.rejection,1)} kJ/kg</dd></dl>
    <ol>${r.states.map((s,i)=>`<li>${['Verdamper uit','Compressor uit','Condensor uit','Ventiel uit'][i]} · ${s.phase} · ${komma(s.h,1)} kJ/kg</li>`).join('')}</ol>`;
}
