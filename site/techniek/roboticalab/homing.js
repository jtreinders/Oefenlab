import {bank, fmt, range, readings, select, svg} from '../mechatronica/lab.js';
import {chart} from '../mechatronica/grafiek.js';
import {tijdproef} from '../mechatronica/tijdproef.js';
import {homing} from './homing-model.js';

function mount(ctx) {
  let start=72, fault='geen', rows=homing();
  const picture=svg(ctx.stage,'Robotarm met referentienok en encoder','0 0 480 235');
  const graph=chart(ctx.plots,'Referentiemeting van het gewricht',[
    {key:'angle',label:'Mechanische hoek (°)'}, {key:'raw',label:'Ruwe encoder (°)'}
  ],{yLabel:'Hoek (°)'});
  const update=()=>{rows=homing({start,fault});player.reset();};
  range(ctx.controls,'Beginstand',52,100,2,start,v=>{start=v;update();},'°');
  select(ctx.controls,'Encoder',[['geen','Normaal'],['index','Index ontbreekt'],['flank','Verloren flanken']],fault,v=>{fault=v;update();});
  const player=tijdproef(ctx,()=>rows.findIndex((r,i)=>i>0&&(r.phase==='Index ontbreekt'||r.phase==='Gereed'&&r.angle>=72)),i=>{
    const row=rows[i];
    picture.innerHTML=`
      <rect x="113" y="185" width="182" height="27" rx="4" fill="#75889b" stroke="#334155" stroke-width="2"/>
      <path d="M140 183l18-43h81l23 43z" fill="#a9bacb" stroke="#334155" stroke-width="2"/>
      <g transform="rotate(${-row.angle} 200 142)">
        <path d="M200 128h101l27-23 13 13-27 31H200Z" fill="#d5dde8" stroke="#334155" stroke-width="3"/>
        <circle cx="305" cy="135" r="13" fill="#a9bacb" stroke="#334155"/>
        <path d="M340 106l20-10 6 8-20 13m-11-18 17-11" fill="none" stroke="#334155" stroke-width="5"/>
      </g>
      <circle cx="200" cy="142" r="29" fill="#c6d2e0" stroke="#334155" stroke-width="3"/>
      <path d="M200 121v13" stroke="var(--vak)" stroke-width="6" transform="rotate(${-row.angle} 200 142)"/>
      <path d="M219 119L254 87H336" fill="none" stroke="#64748b" stroke-width="2"/>
      <rect x="336" y="70" width="132" height="35" rx="5" fill="#f3f6fb" stroke="#334155"/>
      <text x="402" y="92" text-anchor="middle">Index Z · ${+row.index}</text>
      <rect x="309" y="157" width="159" height="35" rx="5" fill="${row.cam?'var(--vak)':'white'}" stroke="var(--vak)"/>
      <text x="389" y="179" text-anchor="middle" fill="${row.cam?'white':'currentColor'}">Referentienok · ${+row.cam}</text>`;
    graph(rows.slice(0,playerLimit()),undefined,row.x);
    readings(ctx.meter,[['Tijd',fmt(row.x,1)+' s'],['Fase',row.phase],['Mechanisch',row.angle+'°'],['Ruw',row.raw+'°'],
      ['Relatief aan nulpunt',row.position===null?'Nog onbekend':row.position+'°']]);
  },10);
  function playerLimit(){return rows.findIndex(r=>r.phase==='Index ontbreekt'||r.phase==='Gereed'&&r.angle>=72)+1;}
  return {...player,explain:i=>player.show(i ? rows.findIndex(r=>r.phase==='Gereed'||r.phase==='Index ontbreekt') : 0)};
}
export const homingLesson={
  id:'homing',title:'Homing en encoderfouten',summary:'Laat één robotgewricht een referentienok en de index van zijn encoder zoeken.',mount,
  stapIds:['robot-homing-nok','robot-homing-index'],
  steps:[['Zoek de nok','Een incrementele encoder weet bij inschakelen nog niet waar het nulpunt ligt. De as draait naar de referentienok.'],
    ['Zoek de index','De as keert om en zoekt de indexpuls. Daar zet de besturing de relatieve positie op nul.']],
  questions:bank(`
Wat weet een incrementele encoder bij inschakelen nog niet? | De absolute stand | Of er een klok bestaat | De naam van het gewricht | Hij meldt veranderingen. Voor een absolute stand is een bekende referentie nodig.
Wat doet het gewricht zodra de nok wordt gevonden? | Keert om en zoekt de index | Zet meteen de grijper open | Negeert de nok | De nok bepaalt het zoekgebied. De index bepaalt de precieze referentie.
Welke ingang toont de index? | Z | A | B | Z is de aparte markering. A en B meten beweging.
Wat gebeurt er wanneer de index niet verschijnt binnen het zoekgebied? | De zoekbeweging stopt zonder nulpunt | De laatste positie wordt altijd nul | De as blijft onbeperkt draaien | De besturing kan geen geldige referentie vastleggen.
Hoe kun je een fout na verloren flanken zien? | Vergelijk met een onafhankelijke hoekmeting | Meet alleen het voedingslampje | Tel de Z-pulsen nogmaals bij elke graad | De ruwe stand wijkt af omdat tussenliggende beweging is gemist.
De index is bij 48° gevonden. Wat is de relatieve hoek bij 62° zonder fouten? | 14° | 48° | 62° | Na homing trek je de referentiehoek af van de mechanische hoek.`)
};
export const homingHulp={
  'robot-homing-nok':{snap:'Volg de referentienok in beeld. Zodra die actief wordt, wisselt de aanloop naar de zoekrichting voor Z.'},
  'robot-homing-index':{snap:'Kies Index ontbreekt en druk op Start. De as keert wel om bij de nok, maar een relatieve hoek verschijnt pas bij een geldige Z-puls.'}
};
