import {valve} from './model.js';
import {blue, orange, bolt, flow, pipe, repeat, shaft, text} from '../machines/beeld.js';

const types = {
  Persluchtbron: ['1'], Drukregelaar: ['1','2'], '3/2-ventiel': ['1','2','3'],
  '5/2-ventiel': ['1','2','3','4','5'], Cilinder: ['A','B'], Smoorventiel: ['1','2'],
  Terugslagventiel: ['1','2'], Drukmeter: ['P'], Eindstandsensor: []
};
const exercises = [
  ['Voer een cilinder rechtstreeks met lucht. Sluit bron 1 aan op A.', ['Persluchtbron','Cilinder'], [['0:1','1:A']]],
  ['Plaats een drukregelaar tussen bron en cilinder.', ['Persluchtbron','Drukregelaar','Cilinder'], [['0:1','1:1'],['1:2','2:A']]],
  ['Bedien kamer A met een 3/2-ventiel. Poort 3 blijft vrij voor uitlaat.', ['Persluchtbron','3/2-ventiel','Cilinder'], [['0:1','1:1'],['1:2','2:A']]],
  ['Sluit beide cilinderkamers op het 5/2-ventiel aan. Gebruik 2 voor A en 4 voor B.', ['Persluchtbron','5/2-ventiel','Cilinder'], [['0:1','1:1'],['1:2','2:A'],['1:4','2:B']]],
  ['Smoor de uitlaat uit B op weg naar het ventiel. Poort 1 van de smoring zit bij B. Meet de toevoerdruk vóór het ventiel.', ['Persluchtbron','5/2-ventiel','Cilinder','Smoorventiel','Drukmeter'], [['0:1','1:1'],['1:2','2:A'],['2:B','3:1'],['3:2','1:4'],['0:1','4:P']]],
  ['Begrens de druk en blokkeer terugstroming naar de bron. Gebruik 2 voor A, 4 voor B en plaats de eindstandsensor.', ['Persluchtbron','Terugslagventiel','Drukregelaar','5/2-ventiel','Cilinder','Eindstandsensor'], [['0:1','1:1'],['1:2','2:1'],['2:2','3:1'],['3:2','4:A'],['3:4','4:B']]]
];

// De bouwopdrachten; Oefenen gebruikt ze ook (oefenvragen.js).
export const opdrachten = exercises;

function linksFor(parts, wires) {
  const links = wires.map(([from,to])=>[from,to,0,false]);
  parts.forEach(({type,on},id)=>{
    const add=(a,b,drop=0,directed=false)=>links.push([`${id}:${a}`,`${id}:${b}`,drop,directed]);
    if(type==='Drukregelaar') add('1','2',2);
    if(type==='Smoorventiel') add('1','2');
    if(type==='Terugslagventiel') add('1','2',0,true);
    if(type.endsWith('-ventiel')) valve({type:type==='3/2-ventiel'?'3/2 (NC)':'5/2',position:on?'B':'A'}).forEach(([a,b])=>add(a,b));
  });
  return links;
}

function route(links, start, end) {
  const paths = new Map([[start,[]]]);
  const next = [start];
  for (const node of next) {
    if (end(node)) return paths.get(node);
    links.forEach(([a,b,drop,directed],i)=>{
      const neighbor = node===a?b:node===b&&!directed&&!drop?a:null;
      if(neighbor&&!paths.has(neighbor)){
        next.push(neighbor);
        paths.set(neighbor,[...paths.get(node),{i,reverse:node===b}]);
      }
    });
  }
  return [];
}

export function solve(parts,wires) {
  const links = linksFor(parts,wires);
  const pressures = new Map(), vents = new Map();
  parts.forEach(({type},id)=>{
    if(type==='Persluchtbron') pressures.set(`${id}:1`,6);
    if(type.endsWith('-ventiel')) {
      for(const port of types[type].filter(x=>x==='3'||x==='5')) vents.set(`${id}:${port}`,true);
    }
  });
  const seed=new Map(pressures);
  for(let i=0;i<links.length;i++) {
    for(const [a,b,drop,directed] of links) {
      if(vents.get(b)) vents.set(a,true);
      if(!directed&&vents.get(a)) vents.set(b,true);
      const pa=pressures.get(a)??0, pb=pressures.get(b)??0;
      pressures.set(b,Math.max(pb,pa-drop));
      if(!directed&&!drop) pressures.set(a,Math.max(pa,pb));
    }
  }
  const short = [...seed.keys()].some(a=>vents.get(a));
  for(const node of vents.keys()) pressures.set(node,0);
  return {pressures,vents,short,links};
}

export function builder(panel, onChange) {
  const parts=[], wires=[];
  let exercise=-1, from='', tick=0, status='', running=false;
  const escapeTitle = val => val.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  function render(focus) {
    const {pressures,short}=solve(parts,wires);
    const instruction=exercises[exercise]?.[0];
    const options=(placeholder)=>`<option value="">${placeholder}</option>${parts.map(({type},i)=>types[type].map(port=>`<option value="${i}:${port}">${i+1} · ${type} · ${port}</option>`).join('')).join('')}`;
    panel.innerHTML=`<h2>Schakeling bouwen</h2>
      <label>Bouwopdracht <select data-field="exercise"><option value="-1">Vrij bouwen</option>${exercises.map((_,i)=>`<option value="${i}" ${exercise===i?'selected':''}>Opdracht ${i+1}</option>`).join('')}</select></label>
      ${instruction?`<p>${instruction}</p>`:'<p>Plaats een onderdeel, kies twee poorten en verbind ze. Test daarna de schakeling.</p>'}
      <div class="machine-row"><label>Onderdeel <select data-field="type">${Object.keys(types).map(type=>`<option>${type}</option>`).join('')}</select></label><button class="btn sec" data-act="add" ${parts.length>=8?'disabled':''}>Plaats</button></div>
      <div class="machine-row"><label>Van <select data-field="from">${options('Kies een poort')}</select></label><label>Naar <select data-field="to">${options('Kies een poort')}</select></label><button class="btn sec" data-act="connect">Verbind</button></div>
      <ul class="machine-parts">${parts.map(({type,on,pos},i)=>`<li><strong>${i+1} · ${type}</strong> ${type.endsWith('-ventiel')?`<button class="btn sec" data-act="valve" data-id="${i}" aria-pressed="${on}">Stand ${on?'B':'A'}</button>`:''} ${running&&type==='Drukmeter'?`<output>${(pressures.get(`${i}:P`)??0).toFixed(1)} bar overdruk</output>`:''} ${running&&type==='Cilinder'?`<output>${Math.round(pos*100)}% uit</output>`:''} ${running&&type==='Eindstandsensor'?`<output>${parts.some(p=>p.type==='Cilinder'&&p.pos>0.98)?'Aan':'Uit'}</output>`:''}
        <button class="btn sec" data-act="remove" data-id="${i}" aria-label="Verwijder ${i+1} · ${type}">Verwijder</button></li>`).join('')}</ul>
      <ul class="machine-parts">${wires.map(([a,b],i)=>`<li>${endpoint(a)} ↔ ${endpoint(b)} <button class="btn sec" data-act="cut" data-id="${i}">Losmaken</button></li>`).join('')}</ul>
      <div class="machine-row"><button class="btn" data-act="test">Test</button><button class="btn sec" data-act="reset">Maak leeg</button></div>
      <p role="status">${status}${running&&short?' Er is een directe verbinding van de bron naar een uitlaat.':''}</p>`;
    panel.querySelector('[data-field=from]').value=from;
    if(focus) panel.querySelector(focus)?.focus();
  }
  const endpoint = a => {const [i,p]=a.split(':');return `${+i+1}·${p}`;};
  function changeExercise(e) {
    if(e.target.dataset.field==='from') from=e.target.value;
    if(e.target.dataset.field!=='exercise')return;
    exercise=+e.target.value;
    parts.splice(0,parts.length,...(exercises[exercise]?.[1]??[]).map(type=>({type,on:false,pos:0})));
    wires.length=0;
    from=''; status=''; running=false;
    render('[data-field=exercise]'); onChange();
  }
  function click(e) {
    const button=e.target.closest('[data-act]');
    if(!button)return;
    const {act,id}=button.dataset;
    const i=+id;
    const field=name=>panel.querySelector(`[data-field=${name}]`).value;
    status='';
    if(act==='add') parts.push({type:field('type'),on:false,pos:0});
    if(act==='connect'){
      const a=field('from'),b=field('to');
      if(!a||!b||a===b||a.split(':')[0]===b.split(':')[0])status='Kies twee poorten van verschillende onderdelen.';
      else if(wires.some(w=>w.includes(a)&&w.includes(b)))status='Deze verbinding bestaat al.';
      else wires.push([a,b]);
    }
    if(act==='valve') parts[i].on=!parts[i].on;
    if(act==='remove'){
      parts.splice(i,1);
      const shifted=wires.filter(w=>w.every(a=>+a.split(':')[0]!==i)).map(w=>w.map(a=>{const [n,port]=a.split(':');return `${+n>i?+n-1:n}:${port}`;}));
      wires.splice(0,wires.length,...shifted); from='';
    }
    if(act==='cut') wires.splice(i,1);
    if(act==='reset') {parts.length=0; wires.length=0; running=false; exercise=-1; from='';}
    if(act==='test'){
      running=true; tick=0;
      const canonical = w=>w.slice().sort().join('/');
      const goal=exercises[exercise];
      const layoutOk=goal?.[1].every((type,i)=>parts[i]?.type===type);
      status=goal ? layoutOk&&goal[2].length===wires.length&&goal[2].every(w=>wires.some(a=>canonical(a)===canonical(w))) ? '✓ De poorten zijn goed verbonden. Bedien nu het ventiel als dat aanwezig is.' : 'Bekijk de actieve poorten. Is elke vereiste verbinding gemaakt?' : 'Test actief. Bedien een ventiel en lees de poortdruk of drukmeter af.';
    }
    render(act==='add'&&parts.length>=8?'[data-field=type]':`[data-act="${act}"]${id===undefined?'':`[data-id="${id}"]`}`);
    onChange();
  }
  panel.addEventListener('change',changeExercise);
  panel.addEventListener('click',click);
  render();
  return {
    reset(){
      for(const part of parts)part.pos=0;
      tick=0;running=false;status='';
      render();
    },
    draw(time,view,advance){
      const {pressures,vents,links}=running?solve(parts,wires):{pressures:new Map(),vents:new Map(),links:[]};
      const dt=advance?Math.min(0.06,Math.max(0,time-tick)):0;
      tick=time;
      const point=(node)=>{
        const [i,port]=node.split(':');
        const type=parts[i].type;
        return [26+(+i%4)*151+(types[type].indexOf(port)+1)*130/(types[type].length+1),Math.floor(i/4)*161+125];
      };
      const activeWires=new Map();
      const sources=parts.flatMap(({type},i)=>type==='Persluchtbron'?[`${i}:1`]:[]);
      const exhausts=parts.flatMap(({type},i)=>type.endsWith('-ventiel')?types[type].filter(port=>port==='3'||port==='5').map(port=>`${i}:${port}`):[]);
      for(const [i,part] of parts.entries()){
        if(!running||part.type!=='Cilinder')continue;
        const a=`${i}:A`,b=`${i}:B`;
        const delta=(pressures.get(a)??0)-(pressures.get(b)??0);
        const inlet=delta>0?a:b, outlet=delta>0?b:a;
        const connected=wires.some(w=>w.includes(outlet));
        const active=Math.abs(delta)>0.3&&(vents.get(outlet)||!connected)&&(delta>0?part.pos<1:part.pos>0);
        part.active=active;
        if(active){
          const smoothed=wires.some(w=>w.includes(outlet)&&w.some(node=>parts[node.split(':')[0]].type==='Smoorventiel'));
          part.pos=Math.max(0,Math.min(1,part.pos+Math.sign(delta)*dt*(smoothed?0.25:0.9)));
          for(const source of sources)for(const edge of route(links,source,node=>node===inlet))activeWires.set(edge.i,{reverse:edge.reverse,kleur:blue});
          part.terug=delta<0;
          for(const edge of route(links,outlet,node=>exhausts.includes(node)))activeWires.set(edge.i,{reverse:edge.reverse,kleur:orange});
        }
      }
      const pipes=wires.map(([a,b],i)=>{
        const [x,y]=point(a),[u,w]=point(b);
        const lane=Math.max(y,w)+12+i%5*4;
        const dd=`M${x} ${y} V${lane} H${u} V${w}`;
        const path=activeWires.get(i)?.reverse?`M${u} ${w} V${lane} H${x} V${y}`:dd;
        return pipe(dd,4,activeWires.get(i)?.kleur===orange?'#f3c9a5':(pressures.get(a)??0)>0?'#64b3cb':'#dde6ed')
          +(view.flow&&activeWires.has(i)?flow(path,time*2,activeWires.get(i).kleur,1.3):'');
      }).join('');
      return pipes+parts.map((part,i)=>{
        const {type}=part,x=26+(i%4)*151,y=22+Math.floor(i/4)*161;
        const pressure=port=>pressures.get(`${i}:${port}`)??0;
        const readout=panel.querySelectorAll('.machine-parts:first-of-type li')[i]?.querySelector('output');
        if(readout&&type==='Cilinder')readout.value=`${Math.round(part.pos*100)}% uit`;
        let machine='';
        if(type==='Cilinder') machine=`<rect x="18" y="21" width="67" height="28" fill="url(#snede)" stroke="#30495d"/><rect x="22" y="26" width="58" height="18" fill="url(#water)"/>${shaft(25+part.pos*48,35,28,5)}<path d="M${25+part.pos*48} 26 v18" stroke="#30495d" stroke-width="4"/>`;
        else if(type==='Persluchtbron') machine=`<rect x="37" y="11" width="56" height="48" rx="22" fill="url(#gietwerk)" stroke="#30495d"/>${bolt(65,35,8)}`;
        else if(type==='Drukmeter') machine=`<circle cx="65" cy="35" r="22" fill="#fff" stroke="#30495d" stroke-width="2"/><path d="M65 35 l${(pressure('P')-3)*4} -12" stroke="#af471e" stroke-width="2"/>`;
        else machine=`<rect x="32" y="17" width="66" height="35" rx="4" fill="url(#staal)" stroke="#30495d"/><path d="M42 35 H88" stroke="${running&&(pressure('1')>0||pressure('2')>0)?blue:'#4d6277'}" stroke-width="3" ${view.flow?'marker-end="url(#pijl)"':''}/>`;
        if(type.endsWith('-ventiel')&&types[type].length>2){
          // Open doorsnede met schuif: getekend zijn de wegen in de huidige stand. Een dichte poort krijgt een streepje.
          const paren=valve({type:type==='3/2-ventiel'?'3/2 (NC)':'5/2',position:part.on?'B':'A'}), px=port=>(types[type].indexOf(port)+1)*130/(types[type].length+1);
          machine=`<rect x="8" y="10" width="114" height="48" rx="5" fill="url(#snede)" stroke="#30495d" stroke-width="1.5"/>`+
            types[type].map(port=>paren.flat().includes(port)?'':`<path d="M${px(port)} 58V46M${px(port)-6} 46h12" stroke="#30495d" stroke-width="3" fill="none"/>`).join('')+
            paren.map(([a,b])=>{const uit=['3','5'].includes(a)||['3','5'].includes(b),d=`M${px(a)} 60C${px(a)} ${uit?24:8} ${px(b)} ${uit?24:8} ${px(b)} 60`;return `<path d="${d}" fill="none" stroke="#30495d" stroke-width="9"/><path d="${d}" fill="none" stroke="${uit?'#f3c9a5':running&&pressure('1')>0?'#8fd0e2':'#e6eef3'}" stroke-width="6"/>`;}).join('')+
            `<path d="M${part.on?2:122} 20h6v26h-6z" fill="#be5a28" stroke="#30495d"/>`;
        }
        if(type==='Smoorventiel')machine=`<path d="M20 28H54L62 34H68L76 28H110V46H20Z" fill="${running&&(pressure('1')>0||pressure('2')>0)?'#8fd0e2':'#e6eef3'}" stroke="#30495d" stroke-width="2"/><path d="M61 8H69V32L65 41L61 32Z" fill="#b66d3d" stroke="#30495d"/>`;
        if(type==='Terugslagventiel'){const open=running&&pressure('1')>0&&pressure('2')>0;machine=`<path d="M20 28H48V22H92V28H110V46H92V52H48V46H20Z" fill="${running&&pressure('1')>0?'#8fd0e2':'#e6eef3'}" stroke="#30495d" stroke-width="2"/><circle cx="${open?66:55}" cy="37" r="10" fill="#be7850" stroke="#30495d" stroke-width="1.5"/><path d="M${open?77:66} 37 ${repeat(5,k=>`L${(open?77:66)+(92-(open?77:66))*(k+1)/5} ${k%2?41:33} `)}" fill="none" stroke="#30495d" stroke-width="1.5"/>`;}
        if(running&&type==='Eindstandsensor'){
          const on=parts.some(p=>p.type==='Cilinder'&&p.pos>0.98);
          machine+=`<circle cx="65" cy="35" r="8" fill="${on?'#247652':'#b8c5cf'}"/>`;
          const readout=panel.querySelectorAll('.machine-parts:first-of-type li')[i]?.querySelector('output');
          if(readout)readout.value=on?'Aan':'Uit';
        }
        const active=running&&type==='Cilinder'&&view.flow&&part.active;
        return `<g transform="translate(${x} ${y})"><rect width="130" height="102" rx="8" fill="#f3f8fc" stroke="#879bad"/>
          ${machine}${active?flow(part.terug?'M93 57 H38':'M38 57 H93',time*3):''}${text(`${i+1} · ${escapeTitle(type)}`,65,73)}
          ${types[type].map((port,j)=>{const a=(j+1)*130/(types[type].length+1);return `<text x="${a}" y="92" text-anchor="middle"${types[type].length>3?' style="font-size:10.5px"':''}>${running?`${port}·${pressure(port)}`:port}</text>`+`<circle cx="${a}" cy="103" r="3" fill="${pressure(port)?blue:'#64788b'}"/>`;}).join('')}</g>`;
      }).join('')+(parts.length?'':text('Plaats een onderdeel om te beginnen.',320,181));
    }
  };
}
