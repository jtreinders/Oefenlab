<script>
"use strict";
const NS='http://www.w3.org/2000/svg';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function E(tag,a,p){const e=document.createElementNS(NS,tag);for(const k in a){if(k==='text')e.textContent=a[k];else e.setAttribute(k,a[k]);}if(p)p.appendChild(e);return e;}
function T(p,x,y,s,o={}){return E('text',Object.assign({x,y,'font-family':'Atkinson Hyperlegible,sans-serif','font-size':12,fill:'var(--ink)',text:s},o),p);}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- afspeelknop (play / pauze / opnieuw) voor elk animatieblok ---------- */
const ICON={play:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5 L16.5 10 L6 16.5 Z" fill="currentColor"/></svg>',
 pause:'<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4.5" y="3.5" width="4" height="13" rx="1" fill="currentColor"/><rect x="11.5" y="3.5" width="4" height="13" rx="1" fill="currentColor"/></svg>',
 replay:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.6 11.2A6 6 0 1 1 13.8 5.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M11.2 2.6 L16.4 4.2 L13.4 8.8 Z" fill="currentColor"/></svg>'};
function makePP(host,onClick,start){
  const b=document.createElement('button');b.type='button';b.className='pp';host.appendChild(b);let st='playing';
  const set=s=>{st=s;b.innerHTML=ICON[s==='playing'?'pause':s==='done'?'replay':'play'];
    b.setAttribute('aria-label',s==='playing'?'Pauzeer de animatie':s==='done'?'Speel de uitleg opnieuw af':'Speel de animatie af');b.title=b.getAttribute('aria-label');};
  b.onclick=e=>{e.stopPropagation();onClick(st);};set(start||(RM?'paused':'playing'));return {el:b,set,get:()=>st};
}
/* klok die stilstaat als de animatie gepauzeerd is */
function makeClock(){return {t:0,last:0,on:!RM,step(now){if(this.last&&this.on)this.t+=Math.min(.1,(now-this.last)/1000);this.last=now;return this.t;}};}
/* navigatie onderaan: pas hier aan als er meer biologie-onderdelen bijkomen */
const PNAV={vorige:{href:'../../index.html#biologie',tekst:'← Alle onderdelen'},volgende:null};
(function(){const p=document.getElementById('navPrev'),n=document.getElementById('navNext');
  if(p){p.href=PNAV.vorige.href;p.textContent=PNAV.vorige.tekst;}
  if(n&&PNAV.volgende){n.href=PNAV.volgende.href;n.textContent=PNAV.volgende.tekst;n.hidden=false;}})();
const store={get(k,d){try{const v=localStorage.getItem('spijsvertering-'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('spijsvertering-'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- niveau: onderbouw ziet enzym 1/2/3, bovenbouw de echte namen ---------- */
let LEVEL=store.get('niveau','boven');
const ENZN={amy:['speekselamylase','enzym 1'],amy2:['amylase','enzym 1'],pep:['pepsine','enzym 2'],prot:['protease','enzym 2'],lip:['lipase','enzym 3'],malt:['maltase','darmenzymen']};
function en(k){const low=k.toLowerCase(),n=ENZN[low][LEVEL==='boven'?0:1];return k[0]!==low[0]?n[0].toUpperCase()+n.slice(1):n;}
function tx(s){return s.replace(/\{(\w+)\}/g,(m,k)=>ENZN[k.toLowerCase()]?en(k):m);}
const onLevel=[];
function setLevel(lv){LEVEL=lv;store.set('niveau',lv);$$('#level button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lv===lv));onLevel.forEach(f=>{try{f()}catch(e){console.error(e)}});}
$$('#level button').forEach(b=>b.onclick=()=>setLevel(b.dataset.lv));

/* ---------- tabbladen ---------- */
const onTab=[];
function openTab(name){
  $$('.tab').forEach(x=>x.setAttribute('aria-selected',x.dataset.tab===name));
  $$('.panel').forEach(p=>p.classList.toggle('on',p.id==='p-'+name));
  store.set('tab',name); onTab.forEach(f=>f(name));
}
$$('.tab').forEach(b=>b.onclick=()=>openTab(b.dataset.tab));
function openSub(name){$$('.subnav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sub===name));$('#sub-lichaam').hidden=name!=='lichaam';$('#sub-enzym').hidden=name!=='enzym';store.set('sub',name);}
$$('.subnav button').forEach(b=>b.onclick=()=>openSub(b.dataset.sub));

/* ---------- gegevens per orgaan ---------- */
const CH={mech:['c-mech','mechanisch'],chem:['c-chem','chemisch'],opn:['c-opn','opname'],tr:['c-tr','transport'],help:['c-help','hulporgaan'],uit:['c-tr','uitscheiding']};
const ORG={
 mond:{n:'Mond',t:['mech','chem'],tijd:'ongeveer een halve minuut kauwen',kort:'Kauwen en speeksel: de vertering van zetmeel begint.',s:[
  'Snijtanden bijten af, kiezen malen het voedsel fijn. Dat is mechanische vertering: de stof zelf verandert niet.',
  'Drie paar speekselklieren maken samen ongeveer een liter speeksel per dag. De tong mengt het voedsel ermee.',
  'Speeksel maakt het voedsel glad en bevat een enzym: <b>{amy}</b>. Dat knipt zetmeel in stukjes van twee glucose (maltose). Dat is chemische vertering.',
  'Bij het slikken sluit het strotklepje de luchtpijp af.']},
 slokdarm:{n:'Slokdarm',t:['tr'],tijd:'5 tot 10 seconden',kort:'Peristaltiek duwt de hap naar de maag.',s:[
  'Een gespierde buis van ongeveer 25 cm. Hij loopt achter de luchtpijp en het hart en gaat door het middenrif naar de maag.',
  'Kringspieren knijpen achter de hap samen, vóór de hap ontspannen ze. Die golf heet <b>peristaltiek</b>. Daarom kun je zelfs op je hoofd slikken.',
  'Slijm maakt de wand glad. In de slokdarm wordt niets verteerd.']},
 maag:{n:'Maag',t:['mech','chem'],tijd:'2 tot 4 uur',kort:'Kneden en maagsap: de vertering van eiwit begint.',s:[
  'De maag ligt links in je buik, net onder het middenrif en deels achter de onderste ribben. Er past ruim een liter in.',
  'Drie spierlagen kneden het voedsel tot een dikke brij: maagbrij (mechanisch).',
  'Maagsap bevat <b>zoutzuur</b> (pH ongeveer 2). Dat doodt bacteriën en zorgt dat {pep} kan werken.',
  '<b>{Pep}</b> knipt lange eiwitten in kortere stukjes (chemisch).',
  'Een slijmlaag beschermt de maagwand tegen het zuur. De maagportier laat de maagbrij beetje bij beetje door.']},
 twaalf:{n:'Twaalfvingerige darm',t:['chem','help'],tijd:'enkele minuten',kort:'Gal en alvleessap komen erbij.',s:[
  'Het eerste stuk van de dunne darm, ongeveer 25 cm, in een C-vorm om de kop van de alvleesklier.',
  'Via één opening komen hier <b>gal</b> (uit lever en galblaas) en <b>alvleessap</b> (uit de alvleesklier) bij de maagbrij.',
  'Gal maakt grote vetdruppels klein: emulgeren. Gal is <b>geen</b> enzym.',
  'Alvleessap bevat {amy2}, {prot} en {lip}. Het maakt de zure maagbrij ook minder zuur, tot ongeveer pH 8.']},
 dunne:{n:'Dunne darm',t:['chem','opn'],tijd:'3 tot 5 uur',kort:'Vertering afmaken en opnemen in het bloed.',s:[
  'Ongeveer 6 meter lang en opgerold midden in je buik, binnen de lijst van de dikke darm.',
  'Enzymen maken de vertering af: zetmeel wordt <b>glucose</b>, eiwit wordt <b>aminozuren</b>, vet wordt <b>vetzuren en glycerol</b>.',
  'De binnenwand zit vol <b>darmvlokken</b>: kleine uitstulpingen die het oppervlak enorm groot maken.',
  'In elke darmvlok lopen haarvaten. De kleine voedingsstoffen gaan door de wand het bloed in. Ook het meeste water wordt hier opgenomen.',
  'De meeste vetten nemen een omweg: ze gaan eerst een <b>lymfevat</b> in en komen later in het bloed.']},
 dikke:{n:'Dikke darm',t:['opn'],tijd:'12 tot 48 uur',kort:'Het laatste water gaat terug het bloed in.',s:[
  'Ongeveer 1,5 meter. Hij ligt als een lijst om de dunne darm: rechts omhoog, dwars, links omlaag.',
  'Aan het begin zit de blinde darm met het wormvormig aanhangsel.',
  'De dikke darm neemt water en zouten op. De resten worden steeds dikker.',
  'Miljarden darmbacteriën breken een deel van de vezels af en maken onder andere vitamine K.']},
 endel:{n:'Endeldarm en anus',t:['uit'],tijd:'tot je naar de wc gaat',kort:'Ontlasting opslaan en naar buiten.',s:[
  'De endeldarm slaat de ontlasting op: onverteerbare resten zoals vezels, bacteriën en wat water.',
  'Raakt hij vol, dan voel je aandrang.',
  'De kringspier van de anus blijft dicht tot je hem zelf ontspant.']},
 lever:{n:'Lever',t:['help'],tijd:'er gaat geen voedsel doorheen',kort:'Maakt gal.',s:[
  'Het grootste orgaan in je buik. Hij ligt rechts, direct onder het middenrif en grotendeels achter de ribben. Op de tekening zie je hem links, omdat je de persoon aankijkt.',
  'De lever maakt <b>gal</b>: een halve tot een hele liter per dag.',
  'Bloed uit de darmen gaat eerst naar de lever. De lever slaat glucose op als glycogeen en maakt giftige stoffen onschadelijk.']},
 galblaas:{n:'Galblaas',t:['help'],tijd:'er gaat geen voedsel doorheen',kort:'Bewaart gal.',s:[
  'Een zakje van een paar centimeter onder de lever.',
  'De galblaas bewaart gal en dikt die in.',
  'Komt er vet in de twaalfvingerige darm, dan knijpt de galblaas samen en spuit gal door de galgang naar de darm.']},
 alvleesklier:{n:'Alvleesklier',t:['help','chem'],tijd:'er gaat geen voedsel doorheen',kort:'Maakt alvleessap met enzymen.',s:[
  'Ligt achter de maag, met zijn kop in de bocht van de twaalfvingerige darm.',
  'Maakt per dag ruim een liter <b>alvleessap</b> met enzymen voor zetmeel ({amy2}), eiwit ({prot}) en vet ({lip}).',
  'Alvleessap bevat ook een stof die het maagzuur neutraliseert.',
  'Kleine eilandjes maken het hormoon insuline. Dat is geen verteringsenzym: het regelt de hoeveelheid suiker in je bloed.']}
};
const ORDER=['mond','slokdarm','maag','twaalf','dunne','dikke','endel'];
const HELP=['lever','galblaas','alvleesklier'];
/* labels: [orgaan, wijspunt x,y, kant, label-y, tekst, tweede regel] */
const LAB=[['mond',258,150,'L',140,'Mond'],['mond',322,207,'L',212,'Speekselklieren'],['lever',282,545,'L',505,'Lever'],
 ['galblaas',286,588,'L',575,'Galblaas'],['twaalf',300,660,'L',645,'Twaalfvingerige','darm'],['dikke',232,760,'L',745,'Dikke darm'],
 ['dikke',252,850,'L',840,'Blinde darm'],['slokdarm',366,380,'R',370,'Slokdarm'],['maag',452,560,'R',540,'Maag'],
 ['alvleesklier',440,612,'R',612,'Alvleesklier'],['dunne',420,790,'R',780,'Dunne darm'],['endel',360,925,'R',915,'Endeldarm'],['endel',360,968,'R',968,'Anus']];
function drawLabels(svg,grp){
  grp.innerHTML='';
  LAB.forEach(([k,px,py,side,ly,a,b])=>{
    const L=side==='L', lx=L?150:568, g=E('g',{'data-l':k},grp);
    E('line',{x1:px,y1:py,x2:L?lx+6:lx-6,y2:ly-5},g);
    E('circle',{cx:px,cy:py,r:4},g);
    const t=E('text',{x:lx,y:ly,'text-anchor':L?'end':'start'},g);
    E('tspan',{text:a},t); if(b)E('tspan',{x:lx,dy:19,text:b},t);
  });
}
const body=$('#body'), labG=$('#labels');
drawLabels(body,labG);
$('#names').onchange=e=>{body.classList.toggle('hidelab',!e.target.checked);if(window.V3&&V3.ready)V3.labels(e.target.checked);};
</script>
