import {titrate,curves,comparison,pKa} from './titratie.mjs';
import {apparatusSVG,zoomSVG} from './titratie-apparatuur.mjs';
import {maakWerkvormen} from './werkvorm.mjs';
import {maakStapper} from './stapper.mjs';
import {STAPPEN,BUFFER} from './titratie-uitleg.mjs';
import {HULP} from './titratie-uitleghulp.mjs';
import {startOefenen} from './titratie-oefen-ui.mjs';
import {maakBuffervenster,doelAantallen,hLabel,zetHModus,hModus} from './deeltjesbox.mjs';
const $=id=>document.getElementById(id);let config,series,r, timer=null, verberg=[], bewaard=null;
// Alleen Vrij proberen wordt bewaard; Oefenen en Uitleg lenen het beeld.
const vrij=()=>(document.body.dataset.werkvorm||'proberen')==='proberen';
$('apparaat').innerHTML=apparatusSVG();
function stop(){clearInterval(timer);timer=null;}
function chart(data,keys,log=false,reference=false){
 const W=500,H=280,L=65,B=235,T=20,R=480;
 const vals=data.flatMap(d=>keys.map(k=>log?Math.log10(Math.max(1e-20,d[k])):d[k]));
 let min=log?Math.floor(Math.min(...vals)):0,max=log?Math.ceil(Math.max(...vals)):Math.max(reference?14:0,...vals)*1.05; if(reference){min=0;max=14;}else if(max===min)max=min+1;const n=reference?7:5;
 const x=v=>L+v/50*(R-L), y=v=>B-((log?Math.log10(Math.max(1e-20,v)):v)-min)/(max-min)*(B-T);
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${reference?'pH':'Concentraties in mol/L'} tegen toegevoegd NaOH"><path d="M${L} ${T}V${B}H${R}" fill="none" stroke="currentColor"/>`;
 for(let i=0;i<=n;i++){let v=min+(max-min)*i/n;s+=`<text x="${reference?40:4}" y="${B-(B-T)*i/n+4}">${log?'10^'+nl(v,1):String(Number(v.toPrecision(2))).replace('.',',')}</text>`;}for(let i=0;i<=5;i++)s+=`<text x="${x(i*10)}" y="255">${i*10}</text>`;
 keys.forEach((k,i)=>{s+=`<path d="${data.map((d,j)=>(j?'L':'M')+x(d.added)+','+y(d[k])).join(' ')}" fill="none" stroke="${i?'#17703f':'#6d28d9'}" stroke-width="2" ${i?'stroke-dasharray="6 4"':''}/><circle cx="${x(r.added)}" cy="${y(k==='comparison'?titrate(comparison(config),r.added).pH:r[k])}" r="4" fill="#b3261e"/>`;});
 if(reference&&config.kind!=='strong')s+=`<path d="M${L} ${y(pKa)}H${R}" stroke="#667085" stroke-dasharray="3 3"/><text x="402" y="${y(pKa)+15}">pKz = 4,76</text>`;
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
 $('values').textContent=`V totaal = ${nl(r.volume*1000,2)} mL. Concentraties in evenwicht (mol/L): CH₃COOH ${fmt(r.acid)}; CH₃COO⁻ ${fmt(r.base)}; H₃O⁺ ${fmt(r.H)}; OH⁻ ${fmt(r.OH)}; Na⁺ ${fmt(r.Na)}; Cl⁻ ${fmt(r.Cl)}.`;
 const comp=comparison(config),a=titrate(config),b=titrate(comp);
 $('compare').disabled=config.kind!=='buffer';
 const comparing=$('compare').checked&&config.kind==='buffer';
 $('comparison').textContent=comparing?`Zelfde totale hoeveelheid: ${nl((config.acid+config.base)*config.volume,2)} mmol. Begin-pH: buffer ${nl(a.pH,2)}, zonder acetaat ${nl(b.pH,2)}. Ook de verhouding, Na⁺ en de hoeveelheid zuur die kan reageren zijn anders.`:'Vergelijken is beschikbaar bij de bufferbeginoplossing.';
 const data=comparing?series.map(d=>({...d,comparison:titrate(comp,d.added).pH})):series;
 $('curve').innerHTML='<h3>pH</h3>'+chart(data,comparing?['pH','comparison']:['pH'],false,true);
 $('concentrations').innerHTML='<h3>'+($('ions').checked?'log₁₀ concentraties (mol/L)':'Evenwichtsconcentraties (mol/L)')+'</h3>'+chart(series,$('ions').checked?['H','OH']:['acid','base'],$('ions').checked);
 if(vrij())try{localStorage.setItem('buffers_titratie',JSON.stringify({config,added,compare:$('compare').checked,ions:$('ions').checked}));}catch{}
 $('graphtext').textContent=`Nu: ${nl(added,2)} mL, pH ${nl(r.pH,2)}. Equivalentiepunt: ${nl(r.equivalence,2)} mL${r.equivalence>50?' (meer dan de buret bevat)':''}.${config.kind==='weak'?' Halverwege: '+nl(r.equivalence/2,2)+' mL.':''}`;
 for(const [k,id] of [['ph','ph'],['ph','reading'],['grafiektekst','graphtext'],['telling','deeltjes-telling']])$(id).classList.toggle('hidden',verberg.includes(k)||(id==='graphtext'&&verberg.includes('ph')));
 $('verborgen').hidden=!verberg.length;
 tekenDeeltjes(soort);
}
const venster=maakBuffervenster($('deeltjes')),WATER=venster.box.count('h2o');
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
function kiesWeergave(v){document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.view===v)));for(const id of ['apparatus','charts','particles'])$(id).hidden=v!==id;if(vrij())try{localStorage.setItem('buffers_titratie_weergave',v);}catch{}}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>kiesWeergave(b.dataset.view));
try{const v=localStorage.getItem('buffers_titratie_weergave');if(['apparatus','charts','particles'].includes(v))kiesWeergave(v);}catch{}
let saved;try{saved=JSON.parse(localStorage.getItem('buffers_titratie'));}catch{}
function herstel(saved){
if(saved?.config){for(const k of ['kind','volume','acid','base','titrant'])if(saved.config[k]!==undefined)$(k).value=saved.config[k];}
configure();
if(config&&saved&&Number.isFinite(saved.added)&&saved.added>=0&&saved.added<=50){$('added').value=saved.added;$('compare').checked=!!saved.compare;$('ions').checked=!!saved.ions;draw();}
if(saved?.view)kiesWeergave(saved.view);
}
herstel(saved);

/* ---------- het beeld bij Oefenen en Uitleg ---------- */
const rustig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// Een proef laten zien: c = beginoplossing, van/naar = mL natronloog, nu = direct naar de eindstand bewegen
let start=null;
function toonProef({c=BUFFER,van=0,naar=null,view='apparatus',vergelijk=false,verberg:weg=[],nu=true}){
 stop();clearTimeout(start);verberg=weg;config=c;series=curves(c);vorigeAdded=null;$('added').value=van;$('compare').checked=vergelijk;$('ions').checked=false;
 // leeg vat, zodat er geen reactie van het vorige beeld overblijft
 for(const p of [...venster.box.P])venster.box.remove(p);for(let i=0;i<WATER;i++)venster.box.add('h2o');laatsteDoel='';
 kiesWeergave(view);draw();
 if(naar===null||!nu)return;
 if(rustig()){$('added').value=naar;draw();return;}
 const stapje=Math.max(.05,(naar-van)/50);
 start=setTimeout(()=>{timer=setInterval(()=>{const v=Math.min(naar,+$('added').value+stapje);$('added').value=v;if(v>=naar)stop();draw();},90);},900);
}
const oefenen=startOefenen(p=>{if(document.body.dataset.werkvorm==='oefenen')toonProef(p);});
const uitleg=maakStapper({stappen:STAPPEN,hulp:HULP,zichtbaar:()=>werk.nu()==='uitleg',beeld:s=>{if(werk.nu()==='uitleg')toonProef(s);}});
const werk=maakWerkvormen((nieuw,oud)=>{
 stop();clearTimeout(start);if(nieuw!=='uitleg')uitleg.stop();
 if(oud==='proberen'||oud===null)bewaard={config:config?{...config}:null,added:+$('added').value,compare:$('compare').checked,ions:$('ions').checked,view:document.querySelector('[data-view][aria-pressed=true]').dataset.view};
 if(nieuw==='uitleg')uitleg.toon();else if(nieuw==='oefenen')oefenen.toon();
 else if(oud){verberg=[];$('compare').checked=$('ions').checked=false;bewaard.config?herstel(bewaard):configure();}
});
if(uitleg.hervat())werk.kies('uitleg');else werk.begin();
