// Leerpad onder Oefenen: stappen kiezen, rondes van 6 vragen, hulp die meegroeit.
// Goed zonder hint → minder hulp; fout → weer meer hulp. Voortgang per stap in localStorage.
import {STAPPEN,RONDE,BEHEERST,maakVraag} from './leerpad.mjs';
import {toetsAntwoord} from './rekenen.mjs';
import {leesVoortgang,bewaarVoortgang} from './voortgang.mjs';

const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const HULP=['veel','minder','zelf'],HULPTEKST={veel:'Met hulp',minder:'Minder hulp',zelf:'Zelfstandig'};
let P=leesVoortgang('leerpad');if(!P.stappen||typeof P.stappen!=='object')P={stappen:{}};
let R=null; // ronde: {stap,i,goed,res:[],hulp,seed,q,klaar,antwoord,hint}
const bewaar=()=>bewaarVoortgang('leerpad',P);
const basis=Math.floor(Date.now()%100000)*7+1;

function overzicht(){
 const box=$('leerpad');const volgende=STAPPEN.find(s=>!P.stappen[s.id]?.beheerst)||STAPPEN.at(-1);
 box.innerHTML=`<p class="note">Werk van boven naar beneden. Een ronde heeft ${RONDE} vragen; met ${BEHEERST} foutloos heb je de stap beheerst. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder.</p>
 <ol class="path">${STAPPEN.map((s,i)=>{const p=P.stappen[s.id]||{};return `<li class="${p.beheerst?'mastered':''} ${s===volgende?'next':''}">
  <span class="lvnum">${p.beheerst?'✓':i+1}</span>
  <div class="lvtxt"><strong>${esc(s.titel)}</strong><span class="small">${esc(s.zin)}</span><span class="ex">${esc(s.ex)}</span></div>
  <div class="lvact"><button type="button" class="btn sec" data-start="${s.id}" aria-label="Start ${esc(s.titel)}">Start</button><span class="small">${p.beheerst?'beheerst':p.best!=null?'beste: '+p.best+' van '+RONDE:'nog niet gedaan'}</span></div></li>`}).join('')}</ol>`;
 box.querySelectorAll('[data-start]').forEach(b=>b.addEventListener('click',()=>start(b.dataset.start)));
}
function start(id){R={stap:id,i:0,goed:0,res:[],hulp:'veel',seed:basis+Math.floor(Math.random()*1e6)};nieuweVraag();}
function nieuweVraag(){R.q=maakVraag(R.stap,R.seed+R.i*7919);R.klaar=false;R.antwoord=null;R.hint=false;vraag(true)}
function titel(){const s=STAPPEN.find(x=>x.id===R.stap);return `${STAPPEN.indexOf(s)+1}. ${s.titel}`}
function vraag(focus){
 const q=R.q,box=$('leerpad');
 const stippen=[0,1,2].map(k=>`<i class="${k<=2-HULP.indexOf(R.hulp)?'on':''}"></i>`).join('');
 let hint='';
 if(!R.klaar){if(R.hulp==='veel')hint=`<p class="hand">${esc(q.hint)}</p>`;else if(R.hulp==='minder')hint=R.hint?`<p class="hand">${esc(q.hint)}</p>`:`<button type="button" class="link hintbtn" id="lpHint">Hint</button>`;}
 let invoer;
 if(q.soort==='keuze')invoer=`<div class="choices lp-keuzes">${q.opties.map((o,j)=>`<button type="button" class="choice ${R.klaar&&j===q.goed?'ok':''} ${R.klaar&&j===R.antwoord&&j!==q.goed?'no':''}" data-k="${j}" ${R.klaar?'disabled':''}>${esc(o)}</button>`).join('')}</div>`;
 else invoer=`<form id="lpForm" class="lp-getal" novalidate><label for="lpIn">Jouw antwoord (getal; e-notatie mag, bijvoorbeeld 6,2e-8)</label><div class="actions"><input id="lpIn" type="text" inputmode="decimal" autocomplete="off" ${R.klaar?'disabled':''} value="${R.klaar&&R.antwoord!=null?esc(R.antwoord):''}"><button class="primary" ${R.klaar?'disabled':''}>Controleer</button></div></form>`;
 const laatste=R.i===RONDE-1;
 box.innerHTML=`<div class="lp-kop"><span>${esc(titel())} · vraag ${R.i+1} van ${RONDE}</span><span class="sup" title="Hoeveel hulp je krijgt">${stippen} ${HULPTEKST[R.hulp]}</span></div>
  <p class="lp-vraag"><strong>${esc(q.vraag)}</strong></p>${hint}${invoer}
  <div class="feedback" id="lpFb" aria-live="polite">${R.klaar?esc(R.fb):''}</div>
  ${R.klaar?`<div class="actions"><button type="button" class="primary" id="lpVerder">${laatste?'Bekijk je resultaat':'Volgende vraag'}</button></div>`:''}
  <div class="actions"><button type="button" class="link" id="lpStop">Stop deze ronde</button></div>`;
 if(!R.klaar){
  box.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',()=>controleer(Number(b.dataset.k))));
  $('lpForm')?.addEventListener('submit',e=>{e.preventDefault();controleer($('lpIn').value)});
  $('lpHint')?.addEventListener('click',()=>{R.hint=true;vraag(false);$('leerpad').querySelector('.hand')?.focus?.()});
 }else $('lpVerder').addEventListener('click',()=>{R.i++;if(R.i>=RONDE)resultaat();else nieuweVraag()});
 $('lpStop').addEventListener('click',()=>{R=null;overzicht()});
 if(focus){const f=R.klaar?$('lpVerder'):(box.querySelector('[data-k]')||$('lpIn'));f?.focus()}
}
function controleer(waarde){
 const q=R.q;
 if(q.soort==='getal'&&!String(waarde).trim()){$('lpFb').textContent='Hint. Vul eerst een getal in.';return}
 const ok=q.soort==='keuze'?waarde===q.goed:toetsAntwoord(String(waarde),q.antwoord,q.rel,q.abs);
 R.klaar=true;R.antwoord=waarde;R.res.push({ok,vraag:q.vraag});
 if(ok){R.goed++;if(!R.hint)R.hulp=HULP[Math.min(2,HULP.indexOf(R.hulp)+1)];}
 else R.hulp='veel';
 R.fb=(ok?'Goed. ':'Nog niet juist. ')+q.uitleg;
 vraag(true);
}
function resultaat(){
 const s=STAPPEN.find(x=>x.id===R.stap),p=P.stappen[s.id]||(P.stappen[s.id]={});
 p.best=Math.max(p.best||0,R.goed);if(R.goed>=BEHEERST)p.beheerst=true;bewaar();
 const box=$('leerpad');
 box.innerHTML=`<h3>${esc(titel())}: ${R.goed} van ${RONDE} goed</h3>
  <div class="feedback">${R.goed>=BEHEERST?'Goed. Stap beheerst. Ga verder met de volgende stap.':'Nog niet juist. Je hebt '+BEHEERST+' van de '+RONDE+' vragen goed nodig. Oefen deze stap nog een keer.'}</div>
  <ul class="reslist">${R.res.map(x=>`<li><span class="mk ${x.ok?'ok':'no'}">${x.ok?'✓':'✗'}</span>${esc(x.vraag)}</li>`).join('')}</ul>
  <div class="actions"><button type="button" class="primary" id="lpTerug">Naar het leerpad</button><button type="button" id="lpOpnieuw">Nog een ronde</button></div>`;
 const id=R.stap;R=null;
 $('lpTerug').addEventListener('click',()=>{overzicht();$('leerpad').querySelector('.next [data-start]')?.focus()});
 $('lpOpnieuw').addEventListener('click',()=>start(id));
 $('lpTerug').focus();
}
if(typeof document!=='undefined'&&$('leerpad'))overzicht();
// Voor tests: het juiste antwoord van de huidige vraag.
if(typeof window!=='undefined')window.__amfolytLeerpad={vraag:()=>R&&R.q,stappen:()=>P.stappen};
