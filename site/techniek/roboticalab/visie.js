import {bank, fmt, node, range, readings, select, svg} from '../mechatronica/lab.js';
import {tijdproef} from '../mechatronica/tijdproef.js';
import {forward, home, inverse, mix} from './model.js';
import {werkstuk, width, height} from './visie-model.js';

function mount(ctx) {
  const options={};
  let view='camera';
  let frame=werkstuk(options);
  let pose=inverse(frame.point).solutions[0]?.q;
  let index=0;
  const controls=node('div',undefined,{className:'mc-grid'});
  ctx.controls.append(controls);
  const image=svg(ctx.stage,'Cameraraster en robotarm','0 0 480 290');
  function update() {
    frame=werkstuk(options);
    pose=frame.point ? inverse(frame.point).solutions[0]?.q : null;
    player.reset();
  }
  for(const [key,label,min,max,value,unit] of [
    ['position','Werkstuk in beeld',1,30,15,'px'],['light','Belichting',15,100,70,'%'],
    ['threshold','Detectiedrempel',40,235,115,''],['calibration','Omrekening schaal',15,40,25,'mm/px']
  ]) range(controls,label,min,max,1,value,v=>{options[key]=v;update();},unit);
  select(controls,'Beeld',[['camera','Grijswaarden'],['mask','Drempelmasker']],view,v=>{view=v;player.show(index);});
  select(controls,'Zicht op het werkstuk',[['open','Vrij'],['afgedekt','Deels afgedekt']],'open',v=>{options.occlusion=v==='afgedekt';update();});
  const player=tijdproef(ctx,()=>24,i=>{
    index=i;
    const rects=frame.values.map((value,j)=>{
      const level=view==='mask'?(frame.mask[j]?247:26):value;
      return `<rect x="${44+12*(j%width)}" y="${18+7*Math.floor(j/width)}" width="12" height="7" fill="rgb(${level},${level},${level})"/>`;
    }).join('');
    const acquired=i>=3;
    const box=frame.component;
    const arm=forward(acquired&&pose?mix(home,pose,Math.min(1,(i-3)/19)):home).points;
    const positions=arm.map(([x,,z])=>[77+265*x,278-99*z]);
    const endpoint=frame.point ? [77+265*frame.point[0],278-99*frame.point[2]] : null;
    image.innerHTML=rects+`
      ${acquired&&box&&view==='mask'?`<rect x="${44+12*box.links}" y="${18+7*box.boven}" width="${12*(box.rechts-box.links+1)}"
        height="${7*(box.onder-box.boven+1)}" fill="none" stroke="#fdad56" stroke-width="3"/>`:''}
      <rect x="51" y="266" width="52" height="14" rx="3" fill="#64748b"/>
      <polyline points="${positions.map(point=>point.join(',')).join(' ')}" fill="none" stroke="#334155" stroke-width="16" stroke-linejoin="round"/>
      <polyline points="${positions.map(point=>point.join(',')).join(' ')}" fill="none" stroke="#b8c5d5" stroke-width="11" stroke-linejoin="round"/>
      ${positions.slice(1).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="var(--vak)" stroke="#334155"/>`).join('')}
      ${acquired&&endpoint?`<circle cx="${endpoint[0]}" cy="${endpoint[1]}" r="10" fill="none" stroke="#995c16" stroke-width="2"/>`:''}
      <text x="468" y="185" text-anchor="end">Robot in zijaanzicht</text>`;
    readings(ctx.meter,[['Tijdstap',String(i)],['Fase',!acquired?'Frame opnemen':!frame.point?'Detectie verworpen':!pose?'Buiten werkbereik':i<22?'Naar meetpunt':'Op meetpunt'],
      ['Pixeltelling',acquired&&box?String(box.pixels):'—'],
      ['Midden pixel (u, v)',acquired&&frame.center?frame.center.map(v=>fmt(v,1)).join(' / '):'—'],
      ['Robottoel (X, Y, Z)',acquired&&frame.point?frame.point.map(v=>fmt(v,3)).join(' / ')+' m':'—']]);
  },8);
  return {...player,explain:i=>player.show(i ? 12 : 1)};
}
export const visie={
  id:'camerageleiding',title:'Camerageleiding',summary:'Kalibreer een camera boven het werkvlak en stuur de arm naar een gedetecteerd punt.',mount,
  stapIds:['robot-visie-masker','robot-visie-kalibratie'],
  steps:[['Vind het werkstuk','Zet het beeld op Drempelmasker. De grootste aaneengesloten lichte groep is kandidaat. Een kleine groep of een groep tegen de beeldrand wordt afgewezen.'],
    ['Zet pixels om in meters','Het midden van de detectierechthoek geeft twee beeldcoördinaten. De ingestelde schaal en het vaste nulpunt vormen daarmee een doel voor de robot.']],
  questions:bank(`
Wat betekent een witte pixel in het drempelmasker? | De grijswaarde haalt de drempel | Die pixel is altijd het werkstuk | De camera is ongekalibreerd | Ook de achtergrond kan boven de drempel uitkomen.
Wat gebeurt er als de drempel hoger is dan alle grijswaarden? | Geen kandidaat | Het hele beeld is kandidaat | De positie verdubbelt | Geen enkele pixel komt in het masker.
Een detectierechthoek raakt de beeldrand. Wat doet deze proef? | Verwerpt de kandidaat | Verdubbelt de box | Kiest altijd de robotbasis als doel | Een afgesneden werkstuk geeft een vertekend midden.
Een afstand in beeld is 10 px bij 25 mm/px. Welke lengte hoort daarbij? | 250 mm | 25 mm | 2,5 mm | Vermenigvuldig de pixelafstand met de schaal.
Wat kan er misgaan bij een te hoge mm/px-instelling? | Een doel wordt te ver vanaf het nulpunt gelegd | Pixels worden donkerder | De robot beweegt altijd naar huis | De omrekening vergroot alle afstanden vanaf de oorsprong.
De camera herkent een geldig object buiten het armbereik. Wat gebeurt er? | De robot blijft staan | De drempel wordt automatisch verlaagd | De arm wordt langer | Herkenning en haalbaarheid van het doel zijn afzonderlijke controles.`)
};
export const visieHulp={
  'robot-visie-masker':{snap:'<p>Verhoog de drempel tot het grijze werkstuk verdwijnt uit het masker. Verlaag hem tot ook de achtergrond verschijnt. Daartussen blijft alleen het heldere werkstuk over.</p>'},
  'robot-visie-kalibratie':{snap:'<p>Laat het werkstuk op dezelfde pixel staan en verander de schaal. De camerameting blijft gelijk, terwijl het robotdoel in meters verandert.</p>'}
};
