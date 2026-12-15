import { $, $$, btn, feedback, fmt, esc } from './core.js';
import { svg } from './view2d.js';
import { waterbadB } from './beeldstijl.js';
import { LINE, RESEARCH_STEPS, lineCheck, readNumber, temperatureData } from './onderzoek-model.js';

function steps(panel, current) {
  $('#research-steps', panel).innerHTML = RESEARCH_STEPS.map((s, i) => `<li ${i === current ? 'aria-current="step"' : ''}>${i + 1}. ${s}${i === current ? ' ← Nu' : i < current ? ' ✓' : ''}</li>`).join('');
}
export function investigations(panel, image, fb) {
  panel.innerHTML = `<div class="ol-seg">${btn('Lijnillusie','data-investigation="lines" aria-pressed="true"')}${btn('Temperatuurgevoel','data-investigation="temperature" aria-pressed="false"')}</div><ol id="research-steps" class="research-steps" aria-label="Onderzoeksstappen"></ol><div id="investigation" class="stack"></div>`;
  function show(type) {
    $$('[data-investigation]', panel).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.investigation === type)));
    fb.replaceChildren();
    const host = $('#investigation', panel);
    if (type === 'lines') lines(host, image, fb, n => steps(panel, n));
    else temperature(host, image, fb, n => steps(panel, n));
  }
  $$('[data-investigation]',panel).forEach(b => b.onclick = () => show(b.dataset.investigation));
  show('lines');
}

function lines(host, image, fb, step) {
  let prediction = '', readings = [null, null], concluded = false;
  host.innerHTML = `<label>1. Kies je onderzoeksvraag<select id="research-question"><option value="">Kies…</option><option value="length">Zijn de twee rechte lijnstukken even lang?</option><option value="color">Is de bovenste lijn oranje?</option></select></label><label>2. Voorspel: welke rechte lijn lijkt langer?<select id="line-prediction"><option value="">Kies…</option><option>Bovenste</option><option>Onderste</option><option>Even lang</option></select></label>${btn('Leg voorspelling vast','id="predict-lines"',true)}<div id="measure-lines" class="stack" hidden><h3>3. Werkwijze</h3><p>Meet alleen het rechte stuk tussen de knikpunten. Leg de nul bij het linker knikpunt en de bovenrand van de liniaal vlak onder de lijn. Lees het rechter knikpunt af. Een klein streepje is 0,1 cm. Herhaal voor de andere lijn.</p><p class="controls-note">De schaal geeft virtuele centimeters. Gebruik de schuiven met muis, aanraking of pijltjestoetsen. De tekening blijft op iedere schermbreedte in verhouding.</p><label>Liniaal naar links of rechts<input type="range" id="ruler-x" min="60" max="220" value="80" step="1"></label><label>Liniaal omhoog of omlaag<input type="range" id="ruler-y" min="30" max="275" value="45" step="1"></label><label>Welke lijn meet je nu?<select id="line-row"><option value="0">Bovenste</option><option value="1">Onderste</option></select></label><label>Jouw afgelezen lengte in cm<input id="line-reading" type="text" inputmode="decimal" autocomplete="off" placeholder="Vul je eigen meting in"></label>${btn('Leg deze meting vast','id="measure-line"',true)}<p id="line-values" role="status">Nog geen meetwaarden vastgelegd.</p><div id="line-results" hidden><h3>5. Resultaten</h3><div id="line-table"></div><label>6. Welke conclusie past bij je meetwaarden?<select id="line-conclusion"><option value="">Kies…</option><option value="same">De rechte lijnstukken zijn binnen de afleestolerantie even lang.</option><option value="different">De rechte lijnstukken zijn duidelijk verschillend van lengte.</option><option value="eyes">Hoe lang ze lijken is voldoende bewijs.</option></select></label>${btn('Controleer conclusie','id="conclude-lines"',true)}</div></div>`;
  image.innerHTML = '<h3>Vergelijk de rechte lijnstukken</h3><p>De schuine uiteinden kunnen je waarneming beïnvloeden.</p><div class="scene research-scene" id="line-scene"></div><p class="controls-note">Meet met de virtuele liniaal. Kies links welke lijn je vastlegt.</p>';
  const draw = () => {
    const x = +$('#ruler-x',host).value, y = +$('#ruler-y',host).value;
    $('#line-scene',image).innerHTML = svg(`<g stroke="#16233b" stroke-width="4" fill="none"><path d="M160 110h280m-250-25-30 25 30 25m220-50 30 25-30 25M160 220h280m-310-25 30 25-30 25m340-50-30 25 30 25"/></g><g transform="translate(${x} ${y})"><rect x="-12" y="0" width="380" height="62" rx="4" fill="url(#nask-glass)" stroke="#718a9b" stroke-width="1.5"/><path d="M-8 2h372 M-8 60h372" fill="none" stroke="#f6fcff" stroke-width="1.3"/><circle cx="360" cy="49" r="4" fill="#f3f8fa" stroke="#90a3ab"/>${Array.from({length:101},(_,k)=>`<path d="M${k * LINE.perCm / 10} 0v${k % 10 === 0 ? 17 : k % 5 === 0 ? 12 : 6}" stroke="#16233b"/>${k % 10 === 0 ? `<text x="${k * LINE.perCm / 10}" y="37" font-size="17" text-anchor="middle">${k/10}</text>` : ''}`).join('')}<text x="175" y="56" text-anchor="middle" font-size="14">cm</text></g>`, 'Twee rechte lijnstukken met een verplaatsbare liniaal. Gebruik de schuiven en voer je afgelezen lengte in.');
  };
  draw(); step(0);
  $('#predict-lines',host).onclick = () => {
    if ($('#research-question',host).value !== 'length') return feedback(fb,'hint','Kies een vraag die je kunt beantwoorden door beide lijnstukken te meten.');
    prediction = $('#line-prediction',host).value;
    if (!prediction) return feedback(fb,'hint','Kies eerst je voorspelling. Je hoeft de uitkomst nog niet te weten.');
    $('#research-question',host).disabled = true; $('#line-prediction',host).disabled = true; $('#predict-lines',host).disabled = true;
    $('#measure-lines',host).hidden = false; step(2);
    feedback(fb,'hint','Je voorspelling staat vast. Lees de werkwijze, lijn de nul uit en meet zelf beide lijnstukken.');
    $('#ruler-x',host).focus();
  };
  for (const id of ['ruler-x','ruler-y']) $('#'+id,host).oninput = () => { draw(); if (prediction && !readings.every(Boolean)) step(3); };
  $('#line-row',host).onchange = () => { $('#line-reading',host).value = ''; };
  $('#line-reading',host).oninput = () => {
    const row = +$('#line-row',host).value;
    readings[row] = null; concluded = false; $('#line-results',host).hidden = true;
    $('#line-values',host).textContent = 'Gewijzigde invoer: leg deze meting opnieuw vast.';
    if (prediction) step(3); fb.replaceChildren();
  };
  $('#measure-line',host).onclick = () => {
    if (!prediction) return;
    const row = +$('#line-row',host).value, raw = $('#line-reading',host).value;
    const state = lineCheck(raw,+$('#ruler-x',host).value,+$('#ruler-y',host).value,row);
    const messages = { zero:'Lijn de nulstreep uit met het linker knikpunt. De rand van de liniaal is niet de nul.', row:'Leg de bovenrand van de liniaal vlak onder de gekozen lijn. Controleer ook of je de juiste lijn hebt gekozen.', empty:'Vul een positieve meetwaarde in cm in. Een decimale komma mag.', reading:'Lees vanaf de nul tot het rechter knikpunt. Een klein streepje is 0,1 cm. Meet het rechte stuk, zonder de schuine uiteinden.' };
    if (state !== 'ok') { readings[row] = null; concluded = false; $('#line-results',host).hidden = true; $('#line-values',host).textContent = 'Deze meting is nog niet geldig vastgelegd. Controleer de aanwijzing en meet opnieuw.'; step(3); return feedback(fb,'hint',messages[state]); }
    readings[row] = readNumber(raw);
    $('#line-values',host).textContent = readings.map((v,i)=>`${i?'Onderste':'Bovenste'}: ${v === null ? 'nog meten' : fmt(v)+' cm vastgelegd'}`).join(' · ');
    if (readings.every(v=>v!==null)) {
      $('#line-results',host).hidden = false;
      $('#line-table',host).innerHTML = `<table><caption>Jouw meetresultaten</caption><thead><tr><th>Lijnstuk</th><th>Lengte</th></tr></thead><tbody>${readings.map((v,i)=>`<tr><th>${i?'Onderste':'Bovenste'}</th><td>${fmt(v)} cm</td></tr>`).join('')}</tbody></table>`;
      step(4); feedback(fb,'goed','Beide eigen metingen zijn vastgelegd. Vergelijk je waarden; een klein verschil kan door het aflezen komen. Kies nu een conclusie.');
    } else { step(3); feedback(fb,'goed','Deze eigen meting is vastgelegd. Kies nu de andere lijn, verplaats de liniaal en voer ook die meetwaarde in.'); }
  };
  $('#conclude-lines',host).onclick = () => {
    if (!readings.every(v=>v!==null)) return feedback(fb,'hint','Leg eerst beide eigen meetwaarden vast.');
    const choice = $('#line-conclusion',host).value;
    if (!choice) return feedback(fb,'hint','Kies eerst een conclusie bij je meetresultaten.');
    concluded = choice === 'same';
    if (concluded) step(5);
    feedback(fb,concluded?'goed':'fout',concluded ? `Je noteerde ${fmt(readings[0])} cm en ${fmt(readings[1])} cm. In het model zijn beide lijnstukken 8 cm. Afwijkingen tot 0,15 cm per meting accepteren we bij het aflezen. Ze zijn binnen die tolerantie even lang. Je voorspelling was: ${esc(prediction)}. ${prediction==='Even lang'?'Die past bij de metingen.':'De metingen laten iets anders zien dan je voorspelling; de schuine uiteinden kunnen je ogen misleiden.'}` : 'Gebruik beide meetwaarden. Een klein afleesverschil bewijst geen echt lengteverschil. Hoe lang een lijn lijkt, is geen meting.');
  };
}

function temperature(host, image, fb, step) {
  let prediction = '', hands = [false,false], measured = false, recorded = null;
  host.innerHTML = `<p class="attention">Vereenvoudigde simulatie van temperatuurgewenning, geen echte proef met menselijke proefpersonen. Experimenteer niet zelfstandig met heet water. Volg bij een echte proef de docent.</p><h3>1. Onderzoeksvraag</h3><p>Voelt hetzelfde lauwe water voor beide handen hetzelfde na gewenning aan koud en warm water?</p><label>2. Wat voorspel je?<select id="temp-prediction"><option value="">Kies…</option><option value="different">Het kan voor beide handen anders voelen.</option><option value="same">Beide handen voelen precies hetzelfde.</option></select></label>${btn('Leg voorspelling vast','id="start-temp"',true)}<h3>3. Werkwijze</h3><p>In het model went links aan koud water (15 °C) en rechts aan warm water (35 °C). Verplaats daarna beide handen naar hetzelfde lauwe bad. Vergelijk het gevoel en lees de thermometer af.</p><label>Instelling van het lauwe water: <output id="temp-setting">25 °C</output><input id="temp-water" type="range" min="22" max="28" step="1" value="25"></label><p class="controls-note">Veranderen start een nieuwe proef: voorspel dan opnieuw en verzamel nieuwe gegevens.</p><div class="ol-row">${btn('Verplaats linkerhand','id="move-left" disabled')}${btn('Verplaats rechterhand','id="move-right" disabled')}${btn('Verplaats beide virtuele handen','id="move-hands" disabled')}</div><p id="temp-result" role="status">Beide handen zijn nog in hun beginbad.</p>${btn('Meet met thermometer','id="measure-temp" disabled')}<p id="temp-measure" role="status"></p><label>Jouw afgelezen meetwaarde in °C<input id="temp-reading" type="text" inputmode="decimal" autocomplete="off" disabled></label>${btn('Leg meetwaarde vast','id="save-temp" disabled',true)}<div id="temp-results" hidden><h3>5. Resultaten</h3><div id="temp-table"></div><label>6. Conclusie<select id="temp-conclusion"><option value="">Kies…</option><option value="measure">Het gevoel hangt af van gewenning; de thermometer meet één temperatuur.</option><option value="two">Hetzelfde water heeft twee temperaturen tegelijk.</option><option value="always">Een thermometer meet altijd zonder fouten.</option></select></label>${btn('Controleer conclusie','id="conclude-temp"',true)}</div>`;
  image.innerHTML = '<h3>Van koud en warm naar hetzelfde water</h3><div class="scene research-scene" id="temp-scene"></div><p>Links (L) begint koud. Rechts (R) begint warm. De knoppen verplaatsen de virtuele handen.</p>';
  const data = () => temperatureData(+$('#temp-water',host).value);
  function draw() {
    const d = data();
    $('#temp-scene',image).innerHTML = svg(`${waterbadB(110,'koud',hands[0]?[]:[['L',0]])}${waterbadB(300,'lauw',[...(hands[0]?[['L',-26]]:[]),...(hands[1]?[['R',26]]:[])],measured?d.water:false)}${waterbadB(490,'warm',hands[1]?[]:[['R',0]])}<g font-size="22" text-anchor="middle"><text x="110" y="100">Koud: 15 °C</text><text x="300" y="100">Lauw water</text><text x="490" y="100">Warm: 35 °C</text><text x="${hands[0]?275:110}" y="210">L</text><text x="${hands[1]?325:490}" y="210">R</text><text x="300" y="310">${measured?'Thermometer: '+d.water+' °C':'Thermometer nog niet afgelezen'}</text></g>`, 'Drie waterbaden. '+(hands[0]?'Linkerhand in lauw water. ':'Linkerhand in koud water. ')+(hands[1]?'Rechterhand in lauw water.':'Rechterhand in warm water.'));
  }
  const invalidate = () => { recorded = null; $('#temp-results',host).hidden = true; $('#temp-conclusion',host).value = ''; };
  function move(indices) {
    if (!prediction) return;
    indices.forEach(i=>hands[i]=true);
    const d=data();
    $('#temp-result',host).textContent = `${hands[0]?'Links voelt het lauwe water '+d.leftFeeling+'.':'Links is nog gewend aan koud water.'} ${hands[1]?'Rechts voelt hetzelfde lauwe water '+d.rightFeeling+'.':'Rechts is nog gewend aan warm water.'}`;
    $('#move-left',host).disabled=hands[0]; $('#move-right',host).disabled=hands[1];
    $('#move-hands',host).disabled=hands.every(Boolean); $('#measure-temp',host).disabled=!hands.every(Boolean);
    step(3); draw();
  }
  $('#start-temp',host).onclick=()=>{
    prediction=$('#temp-prediction',host).value;
    if(!prediction)return feedback(fb,'hint','Kies eerst een voorspelling. Een voorspelling mag afwijken van de uitkomst.');
    $('#temp-prediction',host).disabled=true; $('#start-temp',host).disabled=true;
    for(const id of ['move-left','move-right','move-hands'])$('#'+id,host).disabled=false;
    step(2); feedback(fb,'hint','Je voorspelling staat vast. Verplaats de virtuele handen en vergelijk hun gevoel.');
  };
  $('#move-left',host).onclick=()=>move([0]); $('#move-right',host).onclick=()=>move([1]); $('#move-hands',host).onclick=()=>move([0,1]);
  $('#temp-water',host).oninput=()=>{
    prediction=''; hands=[false,false]; measured=false; invalidate();
    $('#temp-setting',host).textContent=data().water+' °C';
    $('#temp-prediction',host).disabled=false; $('#temp-prediction',host).value=''; $('#start-temp',host).disabled=false;
    for(const id of ['move-left','move-right','move-hands','measure-temp','temp-reading','save-temp'])$('#'+id,host).disabled=true;
    $('#temp-reading',host).value=''; $('#temp-measure',host).textContent=''; $('#temp-result',host).textContent='Nieuwe instelling. Beide handen beginnen opnieuw in koud en warm water.';
    step(1); draw(); feedback(fb,'hint','De temperatuur is veranderd. De oude gegevens en conclusie gelden niet meer. Leg een nieuwe voorspelling vast.');
  };
  $('#measure-temp',host).onclick=()=>{
    if(!hands.every(Boolean))return;
    measured=true; invalidate();
    $('#temp-measure',host).textContent='Thermometer in het lauwe bad: '+data().water+' °C. Lees af en leg je eigen meetwaarde vast.';
    $('#temp-reading',host).disabled=false; $('#save-temp',host).disabled=false; draw(); step(3);
  };
  $('#temp-reading',host).oninput=()=>{invalidate(); step(3); fb.replaceChildren();};
  $('#save-temp',host).onclick=()=>{
    if(!measured || !hands.every(Boolean))return;
    const v=readNumber($('#temp-reading',host).value);
    if(v!==data().water)return feedback(fb,'hint','Lees het getal van de thermometer af en noteer het in °C. De instelling en de meting moeten bij deze proef horen.');
    recorded=v; const d=data(); step(4);
    $('#temp-table',host).innerHTML=`<table><caption>Jouw gegevens uit het model</caption><thead><tr><th>Hand</th><th>Vooraf</th><th>Gevoel in lauw water</th><th>Gemeten</th></tr></thead><tbody><tr><th>Links</th><td>15 °C</td><td>${d.leftFeeling}</td><td>${fmt(v)} °C</td></tr><tr><th>Rechts</th><td>35 °C</td><td>${d.rightFeeling}</td><td>${fmt(v)} °C</td></tr></tbody></table>`;
    $('#temp-results',host).hidden=false; feedback(fb,'goed','Je meetwaarde is vastgelegd. Vergelijk beide rijen en kies een conclusie.');
  };
  $('#conclude-temp',host).onclick=()=>{
    if(recorded!==data().water || !measured || !hands.every(Boolean))return feedback(fb,'hint','Verplaats beide handen, meet en leg eerst je eigen meetwaarde vast.');
    const choice=$('#temp-conclusion',host).value;
    if(!choice)return feedback(fb,'hint','Kies eerst een conclusie bij de tabel.');
    const ok=choice==='measure'; if(ok)step(5);
    feedback(fb,ok?'goed':'fout',ok?`Beide handen zitten in water van ${fmt(recorded)} °C. Links voelt een opwarming vanaf 15 °C; rechts een afkoeling vanaf 35 °C. Gevoel hangt dus af van de eerdere temperatuur. ${prediction==='different'?'Je voorspelling past bij het model.':'Je voorspelde hetzelfde gevoel. De resultaten van dit model laten iets anders zien.'} Een echte meting vraagt ook een geschikt instrument en zorgvuldig aflezen.`:'Eén bad heeft hier één temperatuur. Het gevoel verschilt door gewenning. Een thermometer geeft een getal, maar kan ook verkeerd worden gebruikt. Kijk opnieuw naar je gegevens.');
  };
  step(0); draw();
}
