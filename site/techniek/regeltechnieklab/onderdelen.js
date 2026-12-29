import {button, fmt, node, svg} from '../mechatronica/lab.js';
import {flows, targetUnit} from './model.js';

export function regelDetails(stage) {
  const panel=node('div',undefined,{className:'mc-stage'});
  const controls=node('div',undefined,{className:'mc-actions'});
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','Onderdelen regelkring');
  const label=node('p');
  const image=svg(panel,'Doorsnede van gekozen onderdeel','0 0 480 126');
  panel.append(label);
  stage.after(controls,panel);
  let selected='', p, s;
  const buttons=['Sensor','Regelaar','Actuator'].map(name=>button(name,()=>{
    selected=selected===name?'':name;
    paint();
  }));
  controls.append(...buttons);
  function paint() {
    panel.hidden=!selected||controls.hidden;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===selected)));
    if(panel.hidden||!s)return;
    const unit=targetUnit[p.plant];
    const actual=s.measured??s.y;
    const error=s.measured===null?p.target-s.y:s.error;
    image.setAttribute('aria-label',selected+' van het proces');
    if(selected==='Sensor') {
      label.textContent='Werkelijk '+fmt(s.y)+' '+unit+' · Gemeten '+fmt(actual)+' '+unit;
      if(p.plant==='tank') {
        const y=108-91*s.y/1.4;
        image.innerHTML=`<path d="M92 12V111H265V12" fill="white" stroke="#334155" stroke-width="4"/>
          <rect x="94" y="${y}" width="169" height="${109-y}" fill="#9ad8e9"/>
          <path d="M185 10V103" stroke="#334155" stroke-width="3"/>
          <rect x="163" y="${y-7}" width="43" height="14" rx="4" fill="#e2ac59" stroke="#334155"/>
          <text x="282" y="${Math.max(26,y+5)}">Vlotter</text>`;
      } else if(p.plant==='motor') {
        image.innerHTML=`<circle cx="181" cy="64" r="48" fill="#dbe4ed" stroke="#334155" stroke-width="3"/>
          <g transform="rotate(${-s.angle/10} 181 64)"><path d="M181 21V45M181 83V107M137 64H159M203 64H225" stroke="var(--vak)" stroke-width="6"/></g>
          <rect x="235" y="46" width="72" height="34" rx="5" fill="#e2ac59" stroke="#334155"/>
          <text x="321" y="59">Leeskop</text><text x="321" y="82">10× vertraagd</text>`;
      } else if(p.plant==='heat') {
        const resistance=10*Math.exp(3950*(1/(s.y+273.15)-1/298.15));
        const warm=Math.max(0,Math.min(1,(s.y-5)/45));
        image.innerHTML=`<path d="M66 31H244 M66 89H244" stroke="#334155" stroke-width="5"/>
          <path d="M244 19h123q33 0 33 41t-33 41H244z" fill="#e1e8f0" stroke="#334155" stroke-width="3"/>
          <path d="M244 31H325v18 M244 89H325V70" stroke="#334155" stroke-width="4" fill="none"/>
          <circle cx="325" cy="59" r="13" fill="${warm>.45?'#dfa462':'#a2cde5'}" stroke="#334155" stroke-width="2"/>
          <text x="245" y="119" text-anchor="middle">NTC in voeler · ${fmt(resistance,1)} kΩ</text>`;
      } else {
        image.innerHTML=`<path d="M52 74H428" stroke="#334155" stroke-width="3"/>
          <path d="M${52+376*Math.max(0,Math.min(1,s.y))} 49v50" stroke="var(--vak)" stroke-width="7"/>
          <text x="240" y="32" text-anchor="middle">Uitgang van het genormaliseerde proces</text>`;
      }
    } else if(selected==='Regelaar') {
      label.textContent=p.kind==='Open'
        ? 'Open kring · Vaste regelactie '+fmt(100*s.u,1)+'%'
        : 'Doel − meting = '+fmt(error)+' '+unit+' · Opdracht '+fmt(100*s.u,1)+'%';
      if(['Open','Thermostaat','Aan-uit'].includes(p.kind)) {
        const mode=p.kind==='Open'?'Vaste opdracht':'Schakelcontact';
        image.innerHTML=`<path d="M22 61H122 M356 61H458" stroke="var(--vak)" stroke-width="3"/>
          <rect x="122" y="35" width="234" height="52" rx="4" fill="white" stroke="var(--vak)" stroke-width="2"/>
          <text x="239" y="67" text-anchor="middle">${mode} · ${fmt(100*s.u,1)}%</text>`;
      } else {
        const [P,I,D,F]=s.terms;
        const parts=[['P',P],['I',I],['D',D],['Feedforward',F]];
        image.innerHTML=`<path d="M60 14H420 M60 100H420 M240 100V123" stroke="var(--vak)" stroke-width="2"/>
        ${parts.map(([name,value],i)=>`<path d="M${60+i*120} 14V100" stroke="var(--vak)" stroke-width="2"/>
          <rect x="${4+i*120}" y="29" width="112" height="54" rx="5" fill="white" stroke="var(--vak)"/>
          <text x="${60+i*120}" y="49" text-anchor="middle">${name}</text>
          <text x="${60+i*120}" y="70" text-anchor="middle">${fmt(value,2)}</text>`).join('')}`;
      }
    } else {
      label.textContent='Actuatoropdracht '+fmt(100*s.u,1)+'%';
      const action=Math.min(1,Math.abs(s.u));
      if(p.plant==='tank') {
        const [inlet,outlet]=flows(p,s);
        label.textContent+=' · Toevoer '+fmt(inlet*1000)+' L/s · Afvoer '+fmt(outlet*1000)+' L/s';
        const path='M12 84H466';
        image.innerHTML=`<path d="${path}" stroke="#334155" stroke-width="46"/>
          <path d="${path}" stroke="#bce6f4" stroke-width="39"/>
          <path d="${path}" stroke="#237c99" stroke-width="3" stroke-dasharray="7 11"
            stroke-dashoffset="${-s.moved[0]*480}" opacity="${inlet>0?1:0}"/>
          <path d="M190 60L220 86H260L290 60" fill="none" stroke="#334155" stroke-width="5"/>
          <path d="M240 7V${86-action*36}" stroke="#475569" stroke-width="10"/>
          <rect x="219" y="${74-action*36}" width="42" height="14" rx="3" fill="#475569" stroke="#334155"/>
          <text x="280" y="30">Klepsteel en zitting</text>`;
      } else if(p.plant==='heat') {
        image.innerHTML=`<path d="M52 91H432" stroke="#334155" stroke-width="30"/>
          <path d="M56 91q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" fill="none"
            stroke="${s.u<0?'#62b4d2':'#df9238'}" stroke-width="${2+5*action}" opacity="${.22+.78*action}"/>
          <text x="240" y="54" text-anchor="middle">${s.u===0?'Uit':s.u<0?'Koelen · warmte afvoeren':'Verwarmen · warmte toevoeren'}</text>`;
      } else {
        image.innerHTML=`<path d="M67 56H414V94H67Z" fill="#dbe4ed" stroke="#334155" stroke-width="3"/>
          <path d="M96 75H${96+288*action}" stroke="var(--vak)" stroke-width="15"/>
          <text x="240" y="33" text-anchor="middle">${p.plant==='motor'?'Koppelopdracht (relatief)':'Relatieve stuuractie'}</text>`;
      }
    }
  }
  return (params,state,hide=false)=>{
    p=params;
    s=state;
    controls.hidden=hide;
    paint();
  };
}
