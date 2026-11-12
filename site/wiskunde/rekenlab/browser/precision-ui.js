// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {renderScale,renderSequentialScale} from './meetprecisie/schaal.js';
export function mountPrecision(host,q,{representation='visual',onRepresentation=()=>{}}={}){
 const d=q.data;
 if(d.scale){
  const label=document.createElement('label'),select=document.createElement('select'),box=document.createElement('div'),note=document.createElement('p');
  label.textContent='Schaal bekijken als';select.id='precision-representation';select.className='ol-input';
  for(const [value,text] of [['visual','Afbeelding'],['sequential','Streep voor streep lezen']]){const option=document.createElement('option');option.value=value;option.textContent=text;select.append(option);}
  select.value=representation;label.append(select);box.className='precision-scale';
  note.textContent='Beide vormen tonen dezelfde labels en streepjes. Bij streep voor streep lezen leid je de waarde af uit de volgorde. Je bepaalt in beide vormen zelf de stap.';
  const draw=()=>{(select.value==='visual'?renderScale:renderSequentialScale)(box,d.scale,d.unit);};
  select.onchange=()=>{draw();onRepresentation(select.value);};
  host.replaceChildren(label,box,note);draw();onRepresentation(select.value);
 }
 if(d.instruments){
  const wrap=document.createElement('div'),table=document.createElement('table'),caption=document.createElement('caption');
  wrap.className='table-wrap';caption.textContent=`Instrumentgegevens in ${d.unit}`;table.append(caption);
  for(const values of [['Instrument','Bereik van','Bereik tot','Resolutiestap','Instrumentfout ±'],...d.instruments.tools.map(t=>[t.id,t.min,t.max,t.step,t.error])]){
   const row=document.createElement('tr');values.forEach((value,i)=>{const cell=document.createElement(values[0]==='Instrument'||i===0?'th':'td');cell.textContent=value;if(cell.tagName==='TH')cell.scope=values[0]==='Instrument'?'col':'row';row.append(cell);});table.append(row);
  }
  wrap.append(table);host.replaceChildren(wrap);
 }
}
