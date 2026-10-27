import {FASEN,fase} from './model.mjs';
import {toestand} from './animatie.mjs';
const $=id=>document.getElementById(id);
const ns='http://www.w3.org/2000/svg';
const vragen=[
 {vraag:'Welke fase toont het enzym-substraatcomplex?',opties:['E + S','ES','E + P'],goed:1,uitleg:'In ES zit het substraat tijdelijk gebonden aan het actieve centrum.'},
 {vraag:'Wat gebeurt doorgaans met het enzym na de reactie?',opties:['Het wordt volledig verbruikt.','Het is opnieuw beschikbaar voor katalyse.','Het wordt altijd een product.'],goed:1,uitleg:'Een enzym wordt bij de totale katalytische cyclus niet verbruikt.'},
 {vraag:'Wat verandert een enzym aan het chemisch evenwicht?',opties:['De evenwichtsconstante wordt groter.','De reactie-energie wordt per definitie nul.','De ligging van het evenwicht verandert niet.'],goed:2,uitleg:'Een katalysator verandert de ligging van het evenwicht niet; beide richtingen kunnen sneller verlopen.'},
 {vraag:'Welke uitspraak over het sleutel-slotmodel is juist?',opties:['Het is een vereenvoudiging; het actieve centrum kan van vorm veranderen.','Het actieve centrum is altijd volledig star.','Alle substraten passen in ieder enzym.'],goed:0,uitleg:'Het sleutel-slotmodel vereenvoudigt de werkelijkheid; induced fit beschrijft mogelijke vormverandering.'}
];
let index=0,question=0,playing=false,timer=null,voortgang=0;
function node(name,attrs,text){const el=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs||{}))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;return el}
function paint(){const svg=$('animatie');svg.replaceChildren();const st=toestand(voortgang);
svg.append(node('rect',{x:12,y:12,width:626,height:346,rx:16,fill:'#f3f5fc'}));
svg.append(node('text',{x:28,y:40,'font-size':15,fill:'#475569'},'Schematisch reactieverloop'));
const path='M 268 80 C 230 66 182 91 172 135 C 158 176 175 220 214 253 C 254 286 337 277 374 232 C 397 207 403 185 389 156 C 372 141 352 158 330 162 C 301 168 303 142 316 125 C 331 103 300 88 268 80 Z';
svg.append(node('path',{d:path,fill:'#607dba',stroke:'#344e8b','stroke-width':3}));
// Didactische 'induced fit': het actieve centrum vormt een zichtbare flexibele rand.
svg.append(node('path',{d:`M ${318-14*st.passing} 125 Q ${336-18*st.passing} ${145-16*st.passing} ${352+7*st.passing} ${156+10*st.passing} Q 379 171 391 155`,fill:'none',stroke:'#fef08a','stroke-width':5,'stroke-linecap':'round'}));
svg.append(node('text',{x:258,y:307,'text-anchor':'middle','font-size':18,fill:'#334155'},'Enzym (E)'));
svg.append(node('text',{x:432,y:80,'font-size':14,fill:'#334155'},'Actief centrum'));
svg.append(node('path',{d:'M 442 87 L 374 147',fill:'none',stroke:'#64748b','stroke-width':2}));
const productKleur=st.product>0.5?'#f9bd6b':'#e49b52';
svg.append(node('path',{d:'M -24 -14 Q -3 -31 16 -12 Q 27 3 8 20 Q -12 24 -25 6 Z',transform:`translate(${st.substraatX} ${st.substraatY}) scale(${1-0.13*st.passing})`,fill:productKleur,stroke:'#ad5c23','stroke-width':3}));
if(st.passing>0.15)svg.append(node('text',{x:418,y:230,'font-size':16,fill:'#334155'},'Actief centrum past zich aan'));
if(st.product>0.5)svg.append(node('text',{x:510,y:185,'font-size':16,'text-anchor':'middle'},'Product (P)'));
else if(st.passing<0.5)svg.append(node('text',{x:500,y:255,'font-size':16,'text-anchor':'middle'},'Substraat (S)'));
else svg.append(node('text',{x:493,y:255,'font-size':16,'text-anchor':'middle'},'ES-complex'));
$('faseLabel').textContent=fase(index).titel;$('vergelijking').textContent=fase(index).code;$('faseTekst').textContent=fase(index).tekst;
document.querySelectorAll('[data-phase]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.phase)===index)));
}
function stop(){playing=false;if(timer!==null)clearTimeout(timer);timer=null;$('play').textContent='Speel animatie af'}
function tick(){if(!playing)return;voortgang=Math.min(2,voortgang+0.05);index=Math.min(2,Math.floor(voortgang+0.001));paint();if(voortgang>=2){stop();return}timer=setTimeout(tick,Number($('snelheid').value)/20)}
function play(){if(playing){stop();return}if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){index=2;voortgang=2;paint();return}if(voortgang>=2){index=0;voortgang=0}playing=true;$('play').textContent='Pauzeer';tick()}
function showQuestion(){const q=vragen[question%vragen.length];$('vraag').textContent=q.vraag;$('antwoorden').replaceChildren();q.opties.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{$('feedback').textContent=(i===q.goed?'Goed. ':'Nog niet juist. ')+q.uitleg};$('antwoorden').append(b)});$('feedback').textContent='Kies het juiste antwoord.'}
function init(){document.querySelectorAll('[data-phase]').forEach(b=>b.addEventListener('click',()=>{stop();index=Number(b.dataset.phase);voortgang=index;paint()}));$('play').addEventListener('click',play);$('reset').addEventListener('click',()=>{stop();index=0;voortgang=0;paint()});$('volgende').addEventListener('click',()=>{question++;showQuestion()});document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{stop();for(const x of document.querySelectorAll('[data-tab]'))x.setAttribute('aria-selected',String(x===b));for(const name of ['oefenen','proberen','uitleg'])$(name).classList.toggle('hidden',name!==b.dataset.tab);$('energiePanel').classList.toggle('hidden',b.dataset.tab!=='proberen');$('kinetiekPanel').classList.toggle('hidden',b.dataset.tab!=='proberen');$('omgevingPanel').classList.toggle('hidden',b.dataset.tab!=='proberen')}));document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});paint();showQuestion()}
if(typeof document!=='undefined')init();
