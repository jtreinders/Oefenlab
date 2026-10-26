import {titrate,curves,comparison,pKa} from './titratie.mjs';
import {apparatusSVG,zoomSVG} from './titratie-apparatuur.mjs';
const $=id=>document.getElementById(id);let config,series,r, timer=null,hints=0;
$('apparaat').innerHTML=apparatusSVG();
const svgNS='http://www.w3.org/2000/svg', flaskParticles=document.createElementNS(svgNS,'g');
flaskParticles.setAttribute('clip-path','url(#flaskClip)');$('app').append(flaskParticles);
function stop(){clearInterval(timer);timer=null;}
function chart(data,keys,log=false,reference=false){
 const W=500,H=280,L=65,B=235,T=20,R=480;
 const vals=data.flatMap(d=>keys.map(k=>log?Math.log10(Math.max(1e-20,d[k])):d[k]));
 let min=log?Math.floor(Math.min(...vals)):0,max=log?Math.ceil(Math.max(...vals)):Math.max(reference?14:0,...vals)*1.05; if(max===min)max=min+1;
 const x=v=>L+v/50*(R-L), y=v=>B-((log?Math.log10(Math.max(1e-20,v)):v)-min)/(max-min)*(B-T);
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${reference?'pH':'Concentraties in mol/L'} tegen toegevoegd NaOH"><path d="M${L} ${T}V${B}H${R}" fill="none" stroke="currentColor"/>`;
 for(let i=0;i<=5;i++){let v=min+(max-min)*i/5;s+=`<text x="4" y="${B-(B-T)*i/5}">${log?'10^'+v.toFixed(1):v.toPrecision(2)}</text><text x="${x(i*10)}" y="255">${i*10}</text>`;}
 keys.forEach((k,i)=>{s+=`<path d="${data.map((d,j)=>(j?'L':'M')+x(d.added)+','+y(d[k])).join(' ')}" fill="none" stroke="${i?'#17703f':'#6d28d9'}" stroke-width="2" ${i?'stroke-dasharray="6 4"':''}/><circle cx="${x(r.added)}" cy="${y(k==='comparison'?titrate(comparison(config),r.added).pH:r[k])}" r="4" fill="#b3261e"/>`;});
 if(reference&&config.kind!=='strong')s+=`<path d="M${L} ${y(pKa)}H${R}" stroke="#667085" stroke-dasharray="3 3"/><text x="350" y="${y(pKa)-5}">pKa = 4,76</text>`;
 return s+'<text x="180" y="277">Toegevoegd NaOH (mL)</text></svg>';
}
const fmt=v=>v.toExponential(3);
function draw(){
 const added=+$('added').value;r=titrate(config,added);
 $('ph').textContent='pH '+r.pH.toFixed(3);$('reading').textContent=added.toFixed(2)+' mL NaOH';$('zoom').innerHTML=zoomSVG(added);
 const y=40+5.4*added;$('burLiq').setAttribute('y',y);$('burLiq').setAttribute('height',320-y);$('flaskLbl').textContent=config.kind==='strong'?'HCl':'azijnzuur/acetaat';
 $('flaskLiq').setAttribute('y',Math.max(450,500-added));$('flaskLiq').setAttribute('height',100);
 $('status').textContent=(timer?'Loopt. ':'Gepauzeerd. ')+(added===50?'Buret leeg. ':r.exhausted?'Nominale hoeveelheid zuur verbruikt. ':r.bufferRegion?'Verhouding binnen de bufferzone. ':'Buiten de bufferzone. ')+`Reactievoortgang: ${(r.progress*100).toFixed(1)}% van beginmol zuur.`;
 $('values').textContent=`V totaal = ${(r.volume*1000).toFixed(2)} mL; actuele concentraties (mol/L): HA ${fmt(r.acid)}; A⁻ ${fmt(r.base)}; H₃O⁺ ${fmt(r.H)}; OH⁻ ${fmt(r.OH)}; Na⁺ ${fmt(r.Na)}; Cl⁻ ${fmt(r.Cl)}.`;
 const comp=comparison(config),a=titrate(config),b=titrate(comp);
 $('compare').disabled=config.kind!=='buffer';
 const comparing=$('compare').checked&&config.kind==='buffer';
 $('comparison').textContent=comparing?`Gelijke totale hoeveelheid: ${((config.acid+config.base)*config.volume).toFixed(2)} mmol. Begin-pH verschilt: buffer ${a.pH.toFixed(3)}, zonder toegevoegd acetaat ${b.pH.toFixed(3)}. De verhouding, Na⁺ en hoeveelheid titreerbaar zuur verschillen dus ook.`:'Vergelijken is beschikbaar bij de bufferbeginoplossing.';
 const data=comparing?series.map(d=>({...d,comparison:titrate(comp,d.added).pH})):series;
 $('curve').innerHTML='<h3>pH</h3>'+chart(data,comparing?['pH','comparison']:['pH'],false,true);
 $('concentrations').innerHTML='<h3>'+($('ions').checked?'log₁₀ concentraties (mol/L)':'Evenwichtsconcentraties (mol/L)')+'</h3>'+chart(series,$('ions').checked?['H','OH']:['acid','base'],$('ions').checked);
 try{localStorage.setItem('buffers_titratie',JSON.stringify({config,added,compare:$('compare').checked,ions:$('ions').checked}));}catch{}
 $('graphtext').textContent=`Actueel: ${added.toFixed(2)} mL, pH ${r.pH.toFixed(3)}. Nominaal equivalentiepunt: ${r.equivalence.toFixed(2)} mL${r.equivalence>50?' (buiten buretbereik)':''}. ${config.kind==='weak'?'Nominaal half-equivalentiepunt: '+(r.equivalence/2).toFixed(2)+' mL.':''}`;
 const n=r.acid+r.base,na=n?Math.round(60*r.acid/n):0;
 flaskParticles.innerHTML=Array.from({length:n?60:0},(_,i)=>`<circle cx="${96+i%12*10}" cy="${493+Math.floor(i/12)*9}" r="2.8" fill="${i<na?'#6d28d9':'#17703f'}"/>`).join('');
 $('particleview').innerHTML='<svg viewBox="0 0 420 140" role="img" aria-label="Schematische verhouding zuur en acetaat"><path d="M30 5V135H390V5" fill="none" stroke="#45556b"/>'+Array.from({length:n?60:0},(_,i)=>`<circle cx="${45+i%15*23}" cy="${35+Math.floor(i/15)*27}" r="7" fill="${i<na?'#6d28d9':'#17703f'}"/>`).join('')+'</svg>';
}
function configure(){stop();try{const c={kind:$('kind').value};for(const k of ['volume','acid','base','titrant']){if(k==='base'&&c.kind!=='buffer'){c[k]=0;continue;}if(!$(k).checkValidity()||$(k).value==='')throw Error('Controleer de beginwaarden en eenheden.');c[k]=+$(k).value;}config=c;$('base').disabled=c.kind!=='buffer';series=curves(c);$('added').value=0;$('error').textContent='';$('start').disabled=false;$('added').disabled=false;draw();}catch(e){config=null;$('start').disabled=true;$('added').disabled=true;$('error').textContent=e.message;$('status').textContent='Proef gestopt: herstel de beginwaarden. Getoonde grafieken horen bij de vorige geldige proef.';}}
for(const k of ['kind','volume','acid','base','titrant'])$(k).addEventListener('change',configure);
$('added').oninput=()=>{if(config)draw();};$('start').onclick=()=>{if(!config||timer)return;timer=setInterval(()=>{if(+$('added').value>=50){stop();draw();return;}$('added').value=Math.min(50,+$('added').value+.05);draw();},200);draw();};$('pause').onclick=()=>{stop();if(config)draw();};$('reset').onclick=configure;
for(const k of ['compare','ions'])$(k).onchange=()=>{if(config)draw();};
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));for(const id of ['apparatus','charts','particles'])$(id).hidden=b.dataset.view!=='all'&&b.dataset.view!==id;});
const qs=['Wat gebeurt er met de pH als je NaOH toevoegt? Antwoord: stijgt, daalt of blijft gelijk.','Schrijf de reactie van azijnzuur met OH⁻. Vergelijk daarna zelf met het modelantwoord.','Bereken de actuele verhouding [A⁻]/[HA] bij de bufferproef. Geef een getal.','Welke pH hoort bij gelijke evenwichtsconcentraties HA en A⁻?','Leg uit waarom de buffer bij veel NaOH zijn werking verliest. Vergelijk zelf met het modelantwoord.'];
const explanations=['De pH stijgt. Het zuur vangt OH⁻ op; binnen de bufferzone is de stijging meestal klein.','CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. HA neemt af en A⁻ neemt toe. Acetaat kan toegevoegd zuur opvangen.','Gebruik de actuele waarden: deel [CH₃COO⁻] door [CH₃COOH]. Uit pH = pKa + log(verhouding) volgt ook 10^(pH − pKa).','pH = pKa = 4,76. De bufferzone 0,1–10 is een vuistregel; de totale hoeveelheid bepaalt ook de capaciteit.','Wanneer bijna alle HA is verbruikt, blijft toegevoegd OH⁻ over. De pH stijgt dan sterk; bij equivalentie bepaalt acetaathydrolyse de pH.'];
function exercise(){hints=0;$('question').textContent=qs[$('exercise').selectedIndex];$('feedback').textContent='';$('answer').value='';}
$('exercise').onchange=exercise;$('hint').onclick=()=>{$('feedback').textContent='! Hint '+(++hints)+': '+(hints===1?'Gebruik de reactie HA + OH⁻ → A⁻ + H₂O.':explanations[$('exercise').selectedIndex]);};$('explain').onclick=()=>{$('feedback').textContent=explanations[$('exercise').selectedIndex];};
$('check').onclick=()=>{const i=$('exercise').selectedIndex,v=$('answer').value.trim().toLowerCase();if(i===1||i===4){$('feedback').textContent='! Vergelijk zelf: '+explanations[i]+' Controleer reactanten, producten en je verklaring; open tekst wordt niet automatisch beoordeeld.';return;}if(!config)return;let good=false;if(i===0)good=v==='stijgt';if(i===2){if(config.kind==='strong'||!r.acid){$('feedback').textContent='! Kies eerst een azijnzuur/acetaatproef.';return;}const n=Number(v.replace(',','.'));good=v!==''&&Number.isFinite(n)&&Math.abs(n-r.ratio)<=.03*r.ratio;}if(i===3)good=Math.abs(Number(v.replace(',','.'))-pKa)<.02;$('feedback').textContent=good?'✓ Goed. '+explanations[i]:'✗ Nog niet goed. Bekijk de actuele meetwaarden en gebruik een hint.';};
exercise();
let saved;try{saved=JSON.parse(localStorage.getItem('buffers_titratie'));}catch{}
if(saved?.config){for(const k of ['kind','volume','acid','base','titrant'])if(saved.config[k]!==undefined)$(k).value=saved.config[k];}
configure();
if(config&&saved&&Number.isFinite(saved.added)&&saved.added>=0&&saved.added<=50){$('added').value=saved.added;$('compare').checked=!!saved.compare;$('ions').checked=!!saved.ions;draw();}
