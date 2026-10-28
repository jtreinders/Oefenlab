import {titrate,curves,comparison,pKa} from './titratie.mjs';
import {apparatusSVG,zoomSVG} from './titratie-apparatuur.mjs';
import {maakBuffervenster,doelAantallen,hLabel,zetHModus,hModus} from './deeltjesbox.mjs';
const $=id=>document.getElementById(id);let config,series,r, timer=null,hints=0;
$('apparaat').innerHTML=apparatusSVG();
function stop(){clearInterval(timer);timer=null;}
function chart(data,keys,log=false,reference=false){
 const W=500,H=280,L=65,B=235,T=20,R=480;
 const vals=data.flatMap(d=>keys.map(k=>log?Math.log10(Math.max(1e-20,d[k])):d[k]));
 let min=log?Math.floor(Math.min(...vals)):0,max=log?Math.ceil(Math.max(...vals)):Math.max(reference?14:0,...vals)*1.05; if(max===min)max=min+1;
 const x=v=>L+v/50*(R-L), y=v=>B-((log?Math.log10(Math.max(1e-20,v)):v)-min)/(max-min)*(B-T);
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${reference?'pH':'Concentraties in mol/L'} tegen toegevoegd NaOH"><path d="M${L} ${T}V${B}H${R}" fill="none" stroke="currentColor"/>`;
 for(let i=0;i<=5;i++){let v=min+(max-min)*i/5;s+=`<text x="4" y="${B-(B-T)*i/5}">${log?'10^'+nl(v,1):String(Number(v.toPrecision(2))).replace('.',',')}</text><text x="${x(i*10)}" y="255">${i*10}</text>`;}
 keys.forEach((k,i)=>{s+=`<path d="${data.map((d,j)=>(j?'L':'M')+x(d.added)+','+y(d[k])).join(' ')}" fill="none" stroke="${i?'#17703f':'#6d28d9'}" stroke-width="2" ${i?'stroke-dasharray="6 4"':''}/><circle cx="${x(r.added)}" cy="${y(k==='comparison'?titrate(comparison(config),r.added).pH:r[k])}" r="4" fill="#b3261e"/>`;});
 if(reference&&config.kind!=='strong')s+=`<path d="M${L} ${y(pKa)}H${R}" stroke="#667085" stroke-dasharray="3 3"/><text x="350" y="${y(pKa)-5}">pKa = 4,76</text>`;
 return s+'<text x="180" y="277">Toegevoegd NaOH (mL)</text></svg>';
}
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const fmt=v=>{if(!Number.isFinite(v))return '—';if(v===0)return '0';const [m,e]=v.toExponential(2).split('e');return m.replace('.',',')+' × 10'+String(Number(e)).replace(/./g,c=>SUP[c]||c);};
const nl=(v,d)=>v.toFixed(d).replace('.',',');
let vorigeAdded=null;
function draw(){
 const added=+$('added').value;r=titrate(config,added);
 const soort=vorigeAdded!==null&&added>vorigeAdded?'base':null;vorigeAdded=added;
 $('ph').textContent='pH '+nl(r.pH,2);$('reading').textContent=nl(added,2)+' mL NaOH toegevoegd';$('zoom').innerHTML=zoomSVG(added);
 const y=40+5.4*added;$('burLiq').setAttribute('y',y);$('burLiq').setAttribute('height',320-y);$('flaskLbl').textContent=config.kind==='strong'?'zoutzuur':config.kind==='weak'?'azijnzuur':'buffer';
 $('flaskLiq').setAttribute('y',Math.max(450,500-added));$('flaskLiq').setAttribute('height',100);
 $('status').textContent=(timer?'Loopt. ':'Gepauzeerd. ')+(added===50?'Buret leeg. ':r.exhausted?'Nominale hoeveelheid zuur verbruikt. ':r.bufferRegion?'Verhouding binnen de bufferzone. ':'Buiten de bufferzone. ')+`${nl(r.progress*100,1)}% van het zuur heeft gereageerd.`;
 $('values').textContent=`V totaal = ${nl(r.volume*1000,2)} mL. Concentraties in evenwicht (mol/L): HA ${fmt(r.acid)}; A⁻ ${fmt(r.base)}; H₃O⁺ ${fmt(r.H)}; OH⁻ ${fmt(r.OH)}; Na⁺ ${fmt(r.Na)}; Cl⁻ ${fmt(r.Cl)}.`;
 const comp=comparison(config),a=titrate(config),b=titrate(comp);
 $('compare').disabled=config.kind!=='buffer';
 const comparing=$('compare').checked&&config.kind==='buffer';
 $('comparison').textContent=comparing?`Zelfde totale hoeveelheid: ${nl((config.acid+config.base)*config.volume,2)} mmol. Begin-pH: buffer ${nl(a.pH,2)}, zonder acetaat ${nl(b.pH,2)}. Ook de verhouding, Na⁺ en de hoeveelheid zuur die kan reageren zijn anders.`:'Vergelijken is beschikbaar bij de bufferbeginoplossing.';
 const data=comparing?series.map(d=>({...d,comparison:titrate(comp,d.added).pH})):series;
 $('curve').innerHTML='<h3>pH</h3>'+chart(data,comparing?['pH','comparison']:['pH'],false,true);
 $('concentrations').innerHTML='<h3>'+($('ions').checked?'log₁₀ concentraties (mol/L)':'Evenwichtsconcentraties (mol/L)')+'</h3>'+chart(series,$('ions').checked?['H','OH']:['acid','base'],$('ions').checked);
 try{localStorage.setItem('buffers_titratie',JSON.stringify({config,added,compare:$('compare').checked,ions:$('ions').checked}));}catch{}
 $('graphtext').textContent=`Nu: ${nl(added,2)} mL, pH ${nl(r.pH,2)}. Equivalentiepunt: ${nl(r.equivalence,2)} mL${r.equivalence>50?' (meer dan de buret bevat)':''}.${config.kind==='weak'?' Halverwege: '+nl(r.equivalence/2,2)+' mL.':''}`;
 tekenDeeltjes(soort);
}
const venster=maakBuffervenster($('deeltjes'));
const pk=$('pauze-deeltjes');pk.onclick=()=>{const aan=!venster.gepauzeerd();venster.pauzeer(aan);pk.setAttribute('aria-pressed',String(aan));pk.textContent=aan?'Beweging verder':'Beweging pauzeren';};
document.querySelectorAll('.hseg button').forEach(b=>b.onclick=()=>{zetHModus(b.dataset.h);document.querySelectorAll('.hseg button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.h===hModus())));if(config)tekenDeeltjes(null);});
document.querySelectorAll('.hseg button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.h===hModus())));
let laatsteDoel='';
function tekenDeeltjes(soort){
 // Toestand in mol, voor hetzelfde deeltjesvenster als op de hoofdpagina van Buffers.
 const V0=config.volume/1000,nZuur=config.acid*V0,nBase=(config.kind==='buffer'?config.base:0)*V0,nOH=config.titrant*r.added/1000;
 const strong=config.kind==='strong';
 const tot=strong?nZuur:nZuur+nBase;
 const unit=Math.max(1e-9,tot/24);
 const st={nTotal:strong?0:tot,strongAcid:strong?nZuur:0,strongBase:nOH+nBase};
 const res={H:r.H,OH:r.OH,volume:r.volume,acidMoles:strong?0:r.acid*r.volume,baseMoles:strong?0:r.base*r.volume};
 const d=doelAantallen(st,res,{unit,maxIon:30});
 if(strong){d.cl=Math.min(30,Math.round(nZuur/unit));}
 const sleutel=JSON.stringify(d);
 // alleen bijwerken als er echt iets verandert: zo kunnen lopende animaties afmaken
 if(sleutel!==laatsteDoel||!soort){venster.sync(d,soort);laatsteDoel=sleutel;}
 const items=[['w','water'],['h',hLabel()],...(strong?[['cl','Cl⁻']]:[['hz','CH₃COOH'],['z','CH₃COO⁻']]),['na','Na⁺'],['oh','OH⁻']];
 $('deeltjes-legenda').replaceChildren(...items.map(([k,t])=>{const sp=document.createElement('span'),i=document.createElement('i');i.className='pk '+k;sp.append(i,t);return sp;}));
 const mmol=String(Number((unit*1000).toPrecision(2))).replace('.',',');
 $('deeltjes-telling').textContent=strong?`${d.h} × los ${hLabel()} · ${d.oh} × los OH⁻ · ${d.na} × Na⁺ · 1 deeltje = ${mmol} mmol`:`${d.hz} × CH₃COOH · ${d.z} × CH₃COO⁻ · ${d.oh} × los OH⁻ · ${d.na} × Na⁺ · 1 deeltje = ${mmol} mmol`;
}
function configure(){stop();vorigeAdded=null;try{const c={kind:$('kind').value};for(const k of ['volume','acid','base','titrant']){if(k==='base'&&c.kind!=='buffer'){c[k]=0;continue;}if(!$(k).checkValidity()||$(k).value==='')throw Error('Controleer de beginwaarden en eenheden.');c[k]=+$(k).value;}config=c;$('base').disabled=c.kind!=='buffer';series=curves(c);$('added').value=0;$('error').textContent='';$('start').disabled=false;$('added').disabled=false;draw();}catch(e){config=null;$('start').disabled=true;$('added').disabled=true;$('error').textContent=e.message;$('status').textContent='Proef gestopt: herstel de beginwaarden. Getoonde grafieken horen bij de vorige geldige proef.';}}
for(const k of ['kind','volume','acid','base','titrant'])$(k).addEventListener('change',configure);
$('added').oninput=()=>{if(config)draw();};$('start').onclick=()=>{if(!config||timer)return;timer=setInterval(()=>{if(+$('added').value>=50){stop();draw();return;}$('added').value=Math.min(50,+$('added').value+.05);draw();},200);draw();};$('pause').onclick=()=>{stop();if(config)draw();};$('reset').onclick=configure;
for(const k of ['compare','ions'])$(k).onchange=()=>{if(config)draw();};
function kiesWeergave(v){document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.view===v)));for(const id of ['apparatus','charts','particles'])$(id).hidden=v!==id;try{localStorage.setItem('buffers_titratie_weergave',v);}catch{}}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>kiesWeergave(b.dataset.view));
try{const v=localStorage.getItem('buffers_titratie_weergave');if(['apparatus','charts','particles'].includes(v))kiesWeergave(v);}catch{}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));for(const t of ['oefenen','proberen','uitleg'])$('tab-'+t).classList.toggle('hidden',t!==b.dataset.tab);});
const qs=['Wat gebeurt er met de pH als je NaOH toevoegt? Antwoord: stijgt, daalt of blijft gelijk.','Schrijf de reactie van azijnzuur met OH⁻. Vergelijk daarna zelf met het modelantwoord.','Bereken de actuele verhouding [A⁻]/[HA] bij de bufferproef. Geef een getal.','Welke pH hoort bij gelijke evenwichtsconcentraties HA en A⁻?','Leg uit waarom de buffer bij veel NaOH zijn werking verliest. Vergelijk zelf met het modelantwoord.'];
const explanations=['De pH stijgt. Het zuur vangt OH⁻ op; binnen de bufferzone is de stijging meestal klein.','CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. HA neemt af en A⁻ neemt toe. Acetaat kan toegevoegd zuur opvangen.','Gebruik de actuele waarden: deel [CH₃COO⁻] door [CH₃COOH]. Uit pH = pKa + log(verhouding) volgt ook 10^(pH − pKa).','pH = pKa = 4,76. De bufferzone 0,1–10 is een vuistregel; de totale hoeveelheid bepaalt ook de capaciteit.','Wanneer bijna alle HA is verbruikt, blijft toegevoegd OH⁻ over. De pH stijgt dan sterk; bij equivalentie bepaalt acetaathydrolyse de pH.'];
function exercise(){hints=0;$('question').textContent=qs[$('exercise').selectedIndex];$('feedback').className='fb info';$('feedback').textContent='';$('answer').value='';}
$('exercise').onchange=exercise;$('hint').onclick=()=>{$('feedback').className='fb warn';$('feedback').textContent='! Hint '+(++hints)+': '+(hints===1?'Gebruik de reactie HA + OH⁻ → A⁻ + H₂O.':explanations[$('exercise').selectedIndex]);};$('explain').onclick=()=>{$('feedback').className='fb info';$('feedback').textContent=explanations[$('exercise').selectedIndex];};
$('check').onclick=()=>{const i=$('exercise').selectedIndex,v=$('answer').value.trim().toLowerCase();if(i===1||i===4){$('feedback').className='fb warn';$('feedback').textContent='! Vergelijk zelf: '+explanations[i]+' Controleer reactanten, producten en je verklaring; open tekst wordt niet automatisch beoordeeld.';return;}if(!config)return;let good=false;if(i===0)good=v==='stijgt';if(i===2){if(config.kind==='strong'||!r.acid){$('feedback').className='fb warn';$('feedback').textContent='! Kies eerst een azijnzuur/acetaatproef.';return;}const n=Number(v.replace(',','.'));good=v!==''&&Number.isFinite(n)&&Math.abs(n-r.ratio)<=.03*r.ratio;}if(i===3)good=Math.abs(Number(v.replace(',','.'))-pKa)<.02;$('feedback').className='fb '+(good?'good':'warn');$('feedback').textContent=good?'✓ Goed. '+explanations[i]:'✗ Nog niet goed. Kijk bij Vrij proberen naar de meetwaarden en vraag een hint.';};
exercise();
let saved;try{saved=JSON.parse(localStorage.getItem('buffers_titratie'));}catch{}
if(saved?.config){for(const k of ['kind','volume','acid','base','titrant'])if(saved.config[k]!==undefined)$(k).value=saved.config[k];}
configure();
if(config&&saved&&Number.isFinite(saved.added)&&saved.added>=0&&saved.added<=50){$('added').value=saved.added;$('compare').checked=!!saved.compare;$('ions').checked=!!saved.ions;draw();}
