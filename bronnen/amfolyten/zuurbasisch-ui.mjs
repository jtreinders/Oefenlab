// Vrij proberen: "Zuur of basisch?". Kies een amfolyt, voorspel eerst, vergelijk dan Kz en Kb
// en laat het model de pH berekenen (massabalans en ladingsbalans, 25 °C, ideaal).
import {AMFOLYTEN,constanten,amfolytOplossing,benadering} from './stelsels.mjs';
import {wet,komma} from './leerpad.mjs';

if(typeof document!=='undefined'&&document.getElementById('zbKeuze')){
 const $=id=>document.getElementById(id);
 const NAMEN={hco3:'NaHCO₃ (HCO₃⁻)',h2po4:'NaH₂PO₄ (H₂PO₄⁻)',hpo4:'Na₂HPO₄ (HPO₄²⁻)',hgly:'glycine (HGly, zwitterion)',hso4:'NaHSO₄ (HSO₄⁻)'};
 $('zbKeuze').replaceChildren(...AMFOLYTEN.map(a=>{const o=document.createElement('option');o.value=a.id;o.textContent=NAMEN[a.id];return o}));
 let voorspelling=null;
 function reset(){voorspelling=null;$('zbUitkomst').hidden=true;$('zbFb').textContent='Voorspel eerst: wordt de oplossing zuur of basisch?';document.querySelectorAll('[data-zb]').forEach(b=>{b.setAttribute('aria-pressed','false');b.disabled=false})}
 function toon(){
  const id=$('zbKeuze').value,c=Number(String($('zbC').value).trim().replace(',','.'));
  let r;try{if(!Number.isFinite(c)||c<.001||c>1)throw RangeError();r=amfolytOplossing(id,c)}catch{$('zbFb').textContent='Hint. Kies een concentratie van 0,001 tot en met 1 mol/L.';return}
  const k=constanten(id),a=AMFOLYTEN.find(x=>x.id===id),zuur=r.pH<7,b=benadering(id);
  $('zbK').textContent=`Kz (${a.formule} staat H⁺ af) = ${wet(k.kz)} · Kb (${a.formule} neemt H⁺ op) = ${wet(k.kb)} → ${k.overheerst==='zuur'?'Kz is groter: zuurgedrag wint.':'Kb is groter: basegedrag wint.'}`;
  $('zbPh').textContent=`Berekende pH: ${komma(r.pH)}`;
  $('zbBenadering').textContent=id==='hso4'?`De benadering ½(pKz₁ + pKz₂) = ${komma(b)} werkt hier niet: H₂SO₄ is een sterk zuur.`:`Benadering ½(pKz₁ + pKz₂) = ${komma(b)}.${Math.abs(b-r.pH)>.1?' Die wijkt hier merkbaar af: water telt mee.':''}`;
  $('zbUitkomst').hidden=false;
  const goed=(voorspelling==='zuur')===zuur;
  $('zbFb').textContent=(goed?'Goed. ':'Nog niet juist. ')+`Je voorspelde ${voorspelling}. De oplossing is ${zuur?'zuur':'basisch'} (pH ${komma(r.pH)}).`;
 }
 document.querySelectorAll('[data-zb]').forEach(b=>b.addEventListener('click',()=>{voorspelling=b.dataset.zb;document.querySelectorAll('[data-zb]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));toon()}));
 $('zbKeuze').addEventListener('change',reset);
 $('zbC').addEventListener('change',()=>{if(voorspelling)toon()});
 reset();
}
