import {FASEN,fase} from './model.mjs';
const $=id=>document.getElementById(id);
const ns='http://www.w3.org/2000/svg';
const vragen=[
 {vraag:'Welke fase toont het enzym-substraatcomplex?',opties:['E + S','ES','E + P'],goed:1,uitleg:'In ES zit het substraat tijdelijk gebonden aan het actieve centrum.'},
 {vraag:'Wat gebeurt doorgaans met het enzym na de reactie?',opties:['Het wordt volledig verbruikt.','Het is opnieuw beschikbaar voor katalyse.','Het wordt altijd een product.'],goed:1,uitleg:'Een enzym wordt bij de totale katalytische cyclus niet verbruikt.'},
 {vraag:'Wat verandert een enzym aan het chemisch evenwicht?',opties:['De evenwichtsconstante wordt groter.','De reactie-energie wordt per definitie nul.','De ligging van het evenwicht verandert niet.'],goed:2,uitleg:'Een katalysator verandert de ligging van het evenwicht niet; beide richtingen kunnen sneller verlopen.'},
 {vraag:'Welke uitspraak over het sleutel-slotmodel is juist?',opties:['Het is een vereenvoudiging; het actieve centrum kan van vorm veranderen.','Het actieve centrum is altijd volledig star.','Alle substraten passen in ieder enzym.'],goed:0,uitleg:'Het sleutel-slotmodel vereenvoudigt de werkelijkheid; induced fit beschrijft mogelijke vormverandering.'}
];
let index=0,question=0,playing=false,timer=null;
function node(name,attrs,text){const el=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs||{}))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;return el}
function paint(){const svg=$('animatie');svg.replaceChildren();
svg.append(node('rect',{x:12,y:12,width:626,height:346,rx:16,fill:'#f3f5fc'}));
svg.append(node('text',{x:28,y:40,'font-size':15,fill:'#475569'},'Schematisch reactieverloop'));
const path='M 268 80 C 230 66 182 91 172 135 C 158 176 175 220 214 253 C 254 286 337 277 374 232 C 397 207 403 185 389 156 C 372 141 352 158 330 162 C 301 168 303 142 316 125 C 331 103 300 88 268 80 Z';
svg.append(node('path',{d:path,fill:'#607dba',stroke:'#344e8b','stroke-width':3}));
svg.append(node('text',{x:258,y:307,'text-anchor':'middle','font-size':18,fill:'#334155'},'Enzym (E)'));
svg.append(node('text',{x:432,y:80,'font-size':14,fill:'#334155'},'Actief centrum'));
svg.append(node('path',{d:'M 442 87 L 374 147',fill:'none',stroke:'#64748b','stroke-width':2}));
if(index===0){svg.append(node('path',{d:'M 499 178 Q 470 156 453 187 Q 450 213 484 223 Q 507 218 521 199 Z',fill:'#e49b52',stroke:'#ad5c23','stroke-width':3}));svg.append(node('text',{x:490,y:255,'font-size':16,'text-anchor':'middle'},'Substraat (S)'))}
if(index===1){svg.append(node('path',{d:'M 335 157 Q 346 122 370 137 Q 384 153 370 176 L 345 185 Q 325 178 335 157 Z',fill:'#e49b52',stroke:'#ad5c23','stroke-width':3}));svg.append(node('text',{x:485,y:230,'font-size':17},'ES-complex'));svg.append(node('path',{d:'M 451 218 L 380 173',stroke:'#64748b','stroke-width':2}))}
if(index===2){svg.append(node('path',{d:'M 492 112 Q 514 105 528 126 Q 531 144 506 155 Q 489 149 492 112 Z',fill:'#e49b52',stroke:'#ad5c23','stroke-width':3}));svg.append(node('text',{x:511,y:185,'font-size':16,'text-anchor':'middle'},'Product (P)'))}
$('faseLabel').textContent=fase(index).titel;$('vergelijking').textContent=fase(index).code;$('faseTekst').textContent=fase(index).tekst;
document.querySelectorAll('[data-phase]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.phase)===index)));
}
function stop(){playing=false;if(timer!==null)clearTimeout(timer);timer=null;$('play').textContent='Speel animatie af'}
function tick(){if(!playing)return;index++;paint();if(index>=2){stop();return}timer=setTimeout(tick,Number($('snelheid').value))}
function play(){if(playing){stop();return}if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){index=2;paint();return}if(index===2)index=0;paint();playing=true;$('play').textContent='Pauzeer';timer=setTimeout(tick,Number($('snelheid').value))}
function showQuestion(){const q=vragen[question%vragen.length];$('vraag').textContent=q.vraag;$('antwoorden').replaceChildren();q.opties.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{$('feedback').textContent=(i===q.goed?'Goed. ':'Nog niet juist. ')+q.uitleg};$('antwoorden').append(b)});$('feedback').textContent='Kies het juiste antwoord.'}
function init(){document.querySelectorAll('[data-phase]').forEach(b=>b.addEventListener('click',()=>{stop();index=Number(b.dataset.phase);paint()}));$('play').addEventListener('click',play);$('reset').addEventListener('click',()=>{stop();index=0;paint()});$('volgende').addEventListener('click',()=>{question++;showQuestion()});document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{stop();for(const x of document.querySelectorAll('[data-tab]'))x.setAttribute('aria-selected',String(x===b));for(const name of ['oefenen','proberen','uitleg'])$(name).classList.toggle('hidden',name!==b.dataset.tab);$('energiePanel').classList.toggle('hidden',b.dataset.tab!=='proberen');$('kinetiekPanel').classList.toggle('hidden',b.dataset.tab!=='proberen');$('omgevingPanel').classList.toggle('hidden',b.dataset.tab!=='proberen')}));document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});paint();showQuestion()}
if(typeof document!=='undefined')init();
