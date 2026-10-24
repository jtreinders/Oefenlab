(function(root){
'use strict';
const G=root.KwadratischeGrafiekRekenen,B=root.KwadratischeGrafiekBeeld;
function mount(host){
 const $=id=>host.querySelector('#'+id);let nextId=1,active=1,curves=[{...G.coefficients('1','-1','-6'),id:1,name:'P1',color:B.colors[0],dash:B.dashes[0],revealed:false,prediction:''}],level='0',view=null,invalid=false;
 host.innerHTML='<h2>Paraboolverkenner</h2><p>Voer een formule of a, b en c in. Voeg functies toe om te vergelijken. Voorspel het aantal snijpunten met y = k voordat je coördinaten onthult.</p><form id="functie-form"><label for="functie">Functie (bijvoorbeeld y = 2x² − 4x − 6)</label><div class="actions"><input id="functie" type="text" value="y = x² − x − 6" autocomplete="off"><button type="submit" class="primary">Teken formule</button></div></form><div class="inputs"><label>a <input id="a" type="text" inputmode="decimal" value="1" autocomplete="off"></label><label>b <input id="b" type="text" inputmode="decimal" value="-1" autocomplete="off"></label><label>c <input id="c" type="text" inputmode="decimal" value="-6" autocomplete="off"></label><label>Horizontale lijn k <input id="k" type="text" inputmode="decimal" value="0" autocomplete="off"></label></div><label for="k-schuif">Verschuif y = k</label><input id="k-schuif" type="range" min="-10" max="10" step="any" value="0"><output id="k-waarde" for="k k-schuif">y = 0</output><div class="actions"><button id="grafiek-toevoegen">Voeg functie toe</button><button id="grafiek-pas">Alles inpassen</button><button id="grafiek-in">Zoom in</button><button id="grafiek-uit">Zoom uit</button></div><div class="graph-options"><label><input id="grafiek-auto" type="checkbox" checked> Automatisch inpassen bij veranderingen</label><label><input id="grafiek-top" type="checkbox" checked> Top tonen (vierkant T)</label><label><input id="grafiek-sym" type="checkbox" checked> Symmetrieas tonen (stippellijn)</label></div><p class="muted">Schakel automatisch inpassen uit om de invloed van a bij een vaste schaal te vergelijken. De asschalen kunnen verschillen. N = nulpunt (open cirkel), S = snijpunt met y = k (gevulde cirkel). Coördinaten in de grafiek zijn benaderingen. Bij k = 0 vallen N en S samen.</p><ul id="grafiek-legenda" aria-label="Legenda en grafiekbediening"></ul><fieldset><legend>Voorspel voor de gekozen functie</legend><label for="verkenner-voorspelling">Aantal snijpunten met y = k</label> <select id="verkenner-voorspelling"><option value="">Kies eerst een voorspelling</option><option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="alle">Oneindig (samenvallende lijnen)</option></select><button id="grafiek-onthul">Onthul snijpunten</button></fieldset><p id="verkenner-status" role="status" aria-live="polite"></p><p id="grafiek-info" role="status"></p><svg id="grafiek" role="img" aria-label="Grafiek met numerieke assen"></svg><p id="grafiek-venster" class="muted"></p><div id="grafiek-beschrijving"></div><details><summary>Tekstalternatief: waarden en kenmerken</summary><div id="grafiek-tabel"></div></details><details><summary>Hulp bij invoer en schaal</summary><p>Gebruik x² of x^2, breuken zoals 1/3 en decimalen met komma of punt (maximaal zes decimalen). Getallen liggen tussen −1000000 en 1000000. Voor a is de kleinste niet-nul absolute waarde 0,000001. Bij a = 0 verschijnt een rechte lijn. Je kunt maximaal zes functies vergelijken.</p><p>Automatisch inpassen houdt toppen, nulpunten en snijpunten binnen beeld. Handmatig zoomen kan punten buiten het venster plaatsen; gebruik dan Alles inpassen of de knop Inpassen bij een functie. Bij een sterk ingezoomde schaal kan een as een verschoven schaal tonen: tel dan het genoemde basisgetal bij de schaalwaarden op. Notatie 1e−6 betekent 0,000001.</p></details>';
 const current=()=>curves.find(c=>c.id===active);
 const coefsFromFields=()=>G.coefficients($('a').value,$('b').value,$('c').value);
 const scalarText=p=>p[1]===1?String(p[0]):p[0]+'/'+p[1];
 function syncFields(){const c=current();if(c){for(const key of ['a','b','c'])$(key).value=scalarText(c[key]);$('functie').value=G.formula(c);}$('verkenner-voorspelling').value=c?.prediction||'';}
 function resetReveal(){for(const c of curves){c.revealed=false;c.prediction='';}$('verkenner-voorspelling').value='';}
 function fit(origin=true,only){view=G.bounds(only||curves,level,origin);}
 // De hoogte k zoals de leerling die typte (1/2, 0,5, −3), in nette notatie.
 function kText(){const s=String(level).trim(),F=root.KwadratischeFormule;try{return F.getal(s);}catch{return F.antwoord(s.replace(',','.'));}}
 function infoText(c){
  const i=G.analyze(c,level),z=G.analyze(c,0),base=c.name+': '+G.formula(c)+'. ';
  if(!i.vertex)return base+'Bij a = 0 is dit een rechte lijn, geen parabool. '+(c.revealed?'Aantal snijpunten met y = k: '+(i.count===Infinity?'oneindig':i.count)+'.':'Voorspel eerst de snijpunten.');
  let s=base+'a '+(i.a>0?'> 0':'< 0')+': de parabool opent '+i.direction+'. Top ≈ ('+G.fmt(i.axis)+'; '+G.fmt(i.vertex.y)+'). Symmetrieas x ≈ '+G.fmt(i.axis)+'. ';
  if(c.revealed){s+='Discriminant voor nulpunten D₀ = '+root.KwadratischeFormule.getal(z.exact.D)+'. '+(z.count===0?'Geen reële nulpunten.':z.count===1?'Eén nulpunt.':'Twee nulpunten.')+' Bij '+G.formula(c).slice(4)+' = '+kText()+' is Dₖ = b² − 4a(c − k) = '+root.KwadratischeFormule.getal(i.exact.D)+'. '+(i.count===0?'Geen snijpunten':i.count===1?'Eén snijpunt':'Twee snijpunten')+' met y = '+kText()+'.';}else s+='Onderzoek ax² + bx + c = k met Dₖ = b² − 4a(c − k). De aantallen en coördinaten worden pas na je voorspelling getoond.';
  return s;
 }
 function draw(){
  if(invalid){$('grafiek').hidden=true;return;}
  if(!view||$('grafiek-auto').checked)fit(true);
  const result=B.draw(curves,level,{width:Math.max(300,$('grafiek').clientWidth||host.clientWidth||360),view,showVertex:$('grafiek-top').checked,showAxis:$('grafiek-sym').checked,answerText:true,prefix:'verkenner'});
  const svg=$('grafiek');svg.hidden=false;svg.setAttribute('viewBox','0 0 '+result.width+' '+result.height);svg.setAttribute('aria-labelledby','verkenner-title verkenner-desc');svg.innerHTML=result.inner;
  const outside=G.features(curves,level).filter(p=>p.x<view.xmin||p.x>view.xmax||p.y<view.ymin||p.y>view.ymax).length;
  $('grafiek-venster').textContent='Venster x: '+G.fmt(view.xmin)+' tot '+G.fmt(view.xmax)+'; y: '+G.fmt(view.ymin)+' tot '+G.fmt(view.ymax)+'. '+(outside?'! '+outside+' bijzondere punten liggen buiten beeld. Gebruik Alles inpassen.':'Alle berekende bijzondere punten liggen binnen beeld.');
  $('grafiek-info').textContent=curves.length?infoText(current()||curves[0]):'Er staan geen functies in de grafiek. Voeg een functie toe.';
  $('grafiek-beschrijving').replaceChildren();for(const c of curves){const p=document.createElement('p');p.textContent=infoText(c);$('grafiek-beschrijving').append(p);}
  $('grafiek-tabel').replaceChildren();const p=document.createElement('p');p.textContent=result.description;$('grafiek-tabel').append(p);
  for(const c of curves.filter(c=>c.revealed)){
   const i=G.analyze(c,level),z=G.analyze(c,0),p=document.createElement('p');
   const xs=i.intersections.map(p=>G.fmt(p.x));const precise=new Set(xs).size<xs.length;
   p.textContent=c.name+' nulpunten ≈ '+(z.intersections.map(v=>'('+G.fmt(v.x)+'; 0)').join(', ')||(z.count===Infinity?'alle punten van de x-as':'geen'))+'; snijpunten met y = k ≈ '+(i.intersections.map(v=>'('+G.fmt(v.x,precise?15:5)+'; '+G.fmt(v.y)+')').join(', ')|| (i.count===Infinity?'alle punten van de lijn':'geen'))+'.';$('grafiek-tabel').append(p);
  }
 }
 function legend(){
  const list=$('grafiek-legenda');list.replaceChildren();
  for(const c of curves){
   const li=document.createElement('li'),sample=document.createElementNS('http://www.w3.org/2000/svg','svg');sample.setAttribute('viewBox','0 0 60 12');sample.setAttribute('aria-hidden','true');sample.classList.add('legend-line');
   const line=document.createElementNS('http://www.w3.org/2000/svg','line');for(const [k,v] of Object.entries({x1:0,y1:6,x2:60,y2:6,stroke:c.color,'stroke-width':3,'stroke-dasharray':c.dash}))line.setAttribute(k,String(v));sample.append(line);li.append(sample);
   const text=document.createElement('span');text.textContent=c.name+': '+G.formula(c);li.append(text);
   const edit=document.createElement('button');edit.type='button';edit.textContent='Bewerk '+c.name;edit.dataset.edit=String(c.id);edit.setAttribute('aria-pressed',String(c.id===active));edit.addEventListener('click',()=>{active=c.id;invalid=false;syncFields();render();list.querySelector('[data-edit="'+active+'"]').focus();});li.append(edit);
   const focus=document.createElement('button');focus.type='button';focus.textContent='Pas '+c.name+' in';focus.addEventListener('click',()=>{$('grafiek-auto').checked=false;fit(false,[c]);draw();});li.append(focus);
   const remove=document.createElement('button');remove.type='button';remove.textContent='Verwijder '+c.name;remove.addEventListener('click',()=>{curves=curves.filter(x=>x.id!==c.id);if(active===c.id)active=curves[0]?.id??null;invalid=false;syncFields();if($('grafiek-auto').checked)fit(true);render();(list.querySelector('[data-edit="'+active+'"]')||$('grafiek-toevoegen')).focus();});li.append(remove);list.append(li);
  }
 }
 function render(){const k=G.analyze({a:0,b:0,c:level}).c;$('k-waarde').textContent='y = '+kText();$('k-schuif').min=String(Math.min(-10,Math.floor(k-10)));$('k-schuif').max=String(Math.max(10,Math.ceil(k+10)));$('k-schuif').value=String(k);$('k-schuif').setAttribute('aria-valuetext','y = '+kText());legend();draw();}
 function input(){
  try{
   const parsed=coefsFromFields(),line=$('k').value.trim();G.analyze(parsed,line);const c=current(),changedLine=line!==level;
   if(c){Object.assign(c,parsed);c.revealed=false;c.prediction='';}$('verkenner-voorspelling').value='';level=line;if(changedLine)resetReveal();invalid=false;$('verkenner-status').textContent='';$('functie').value=G.formula(parsed);render();
  }catch(error){invalid=true;$('grafiek-info').textContent='Vul geldige getallen in. '+error.message;$('grafiek-beschrijving').replaceChildren();$('grafiek-tabel').replaceChildren();draw();}
 }
 for(const id of ['a','b','c','k'])$(id).addEventListener('input',input);
 $('k-schuif').addEventListener('input',()=>{$('k').value=String(Number(Number($('k-schuif').value).toFixed(6)));input();});
 $('functie-form').addEventListener('submit',event=>{event.preventDefault();try{const parsed=G.parseFormula($('functie').value);for(const key of ['a','b','c'])$(key).value=scalarText(parsed[key]);if(!current())add();else input();}catch(error){$('verkenner-status').textContent='! Formule niet getekend. '+error.message;}});
 function add(){try{const parsed=coefsFromFields();G.analyze(parsed,$('k').value);if(curves.length>=6){$('verkenner-status').textContent='! Je kunt maximaal zes functies tegelijk vergelijken.';return;}const id=++nextId;curves.push({...parsed,id,name:'P'+id,color:B.colors[(id-1)%6],dash:B.dashes[(id-1)%6],revealed:false,prediction:''});active=id;level=$('k').value.trim();invalid=false;syncFields();render();$('a').focus();}catch(error){$('verkenner-status').textContent='! '+error.message;}}
 $('grafiek-toevoegen').addEventListener('click',add);
 $('grafiek-onthul').addEventListener('click',()=>{const c=current(),prediction=$('verkenner-voorspelling').value;if(!c||invalid){$('verkenner-status').textContent='! Voer eerst een geldige functie in.';return;}if(!prediction){$('verkenner-status').textContent='! Kies eerst een voorspelling. Daarna kun je de snijpunten onderzoeken.';return;}c.prediction=prediction;c.revealed=true;const count=G.analyze(c,level).count;$('verkenner-status').textContent='Je voorspelling: '+prediction+'. De berekende uitkomst is '+(count===Infinity?'oneindig':count)+'. Dit is vrij onderzoek; er worden geen punten geteld.';draw();});
 $('verkenner-voorspelling').addEventListener('change',()=>{if(current())current().prediction=$('verkenner-voorspelling').value;});
 $('grafiek-pas').addEventListener('click',()=>{$('grafiek-auto').checked=true;fit(true);draw();});
 for(const [id,factor] of [['grafiek-in',.5],['grafiek-uit',2]])$(id).addEventListener('click',()=>{if(invalid)return;$('grafiek-auto').checked=false;const next=G.zoom(view,factor);if(next===view){$('verkenner-status').textContent='! Verder zoomen is binnen de numerieke schaal niet mogelijk.';return;}view=next;draw();});
 for(const id of ['grafiek-top','grafiek-sym','grafiek-auto'])$(id).addEventListener('change',draw);
 let width=0;if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{const w=host.clientWidth;if(w!==width){width=w;draw();}}).observe(host);
 render();return {getState:()=>({curves,level,view,active})};
}
root.KwadratischeGrafiekVerkenner=Object.freeze({mount});
})(globalThis);
