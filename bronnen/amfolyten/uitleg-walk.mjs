// Uitleg stap voor stap: drie uitgewerkte voorbeelden (HCO₃⁻, H₂PO₄⁻, HPO₄²⁻) en twee uitbreidingen
// (glycine, HSO₄⁻). Het beeld rechts loopt mee. Geen bewegende animatie; "Speel alles af" bladert
// automatisch en is te pauzeren.
import {constanten,amfolytOplossing,benadering} from './stelsels.mjs';
import {wet,komma} from './leerpad.mjs';

const k=id=>constanten(id),ph=id=>amfolytOplossing(id,.1).pH;
export const STAPPEN=[
 {kop:'Voorbeeld 1 · HCO₃⁻',titel:'Herken de amfolyt',tekst:'HCO₃⁻ staat in de zuur-basetabel in de kolom met zuren én in de kolom met basen. Het kan een H⁺ afstaan (en wordt CO₃²⁻) en een H⁺ opnemen (en wordt H₂CO₃). Daarom is HCO₃⁻ een amfolyt. Let op: een minlading alleen is niet genoeg. Cl⁻ neemt in water geen H⁺ op, en H₂O is zonder lading toch een amfolyt.',beeld:{type:'schema',midden:'HCO₃⁻',links:'H₂CO₃',rechts:'CO₃²⁻'}},
 {kop:'Voorbeeld 1 · HCO₃⁻',titel:'Als zuur',tekst:'HCO₃⁻ staat een H⁺ af aan water. Water wordt H₃O⁺.',vergelijking:'HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺',beeld:{type:'reactie',a:'HCO₃⁻',b:'H₂O',c:'CO₃²⁻',d:'H₃O⁺',zuur:true}},
 {kop:'Voorbeeld 1 · HCO₃⁻',titel:'Als base',tekst:'HCO₃⁻ neemt een H⁺ op van water. Er blijft OH⁻ over.',vergelijking:'HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻',beeld:{type:'reactie',a:'HCO₃⁻',b:'H₂O',c:'H₂CO₃',d:'OH⁻',zuur:false}},
 {kop:'Voorbeeld 1 · HCO₃⁻',titel:'Vergelijk Kz en Kb',tekst:`Kz van HCO₃⁻ = 10^(−10,33) = ${wet(k('hco3').kz)}. Kb = Kw / Kz₁ = 10⁻¹⁴ / 10^(−6,35) = ${wet(k('hco3').kb)}. Kb is veel groter: de oplossing is basisch. Het model geeft pH ≈ ${komma(ph('hco3'))} bij 0,10 mol/L.`,beeld:{type:'k',id:'hco3',naam:'HCO₃⁻'}},
 {kop:'Voorbeeld 2 · H₂PO₄⁻',titel:'Zuur wint',tekst:`Kz = 10^(−7,21) = ${wet(k('h2po4').kz)}. Kb = 10⁻¹⁴ / 10^(−2,16) = ${wet(k('h2po4').kb)}. Nu is Kz groter: een oplossing van NaH₂PO₄ is zuur. Benadering: pH ≈ ½(2,16 + 7,21) = ${komma(benadering('h2po4'))}; het model geeft ${komma(ph('h2po4'))}.`,beeld:{type:'k',id:'h2po4',naam:'H₂PO₄⁻'}},
 {kop:'Voorbeeld 3 · HPO₄²⁻',titel:'Ook een amfolyt, maar basisch',tekst:`HPO₄²⁻ kan naar PO₄³⁻ (Kz = ${wet(k('hpo4').kz)}) of naar H₂PO₄⁻ (Kb = ${wet(k('hpo4').kb)}). Kb is groter: Na₂HPO₄ geeft een basische oplossing, pH ≈ ${komma(ph('hpo4'))}. Let op: je vergelijkt Kz van de volgende stap met Kb via de vorige stap.`,beeld:{type:'k',id:'hpo4',naam:'HPO₄²⁻'}},
 {kop:'Uitbreiding · glycine',titel:'Een aminozuur als amfolyt',tekst:`Glycine bestaat in water vooral als zwitterion ⁺H₃N–CH₂–COO⁻ (HGly). De ⁺NH₃-groep kan H⁺ afstaan, de COO⁻-groep kan H⁺ opnemen. Kz = ${wet(k('hgly').kz)} en Kb = ${wet(k('hgly').kb)}: een glycine-oplossing is een beetje zuur, pH ≈ ${komma(ph('hgly'))}. Dat is ook het iso-elektrisch punt: de gemiddelde lading is nul.`,beeld:{type:'schema',midden:'HGly',links:'H₂Gly⁺',rechts:'Gly⁻'}},
 {kop:'Bijzonder geval · HSO₄⁻',titel:'Formeel een amfolyt, in water bijna alleen zuur',tekst:`HSO₄⁻ is formeel een amfolyt: het kan een H⁺ opnemen. Maar H₂SO₄ is een sterk zuur. Kb is daardoor rond ${wet(k('hso4').kb,1)}: verwaarloosbaar. De formule ½(pKz₁ + pKz₂) werkt hier niet. Het model geeft voor 0,10 mol/L NaHSO₄ pH ≈ ${komma(ph('hso4'))}.`,beeld:{type:'k',id:'hso4',naam:'HSO₄⁻'}}
];

const NS='http://www.w3.org/2000/svg';
/* Wat het beeld laat zien, in woorden (voor schermlezers, LABSTIJL §10) */
function beschrijfBeeld(b){
 if(!b)return 'Beeld';
 if(b.type==='schema')return `Schema: ${b.midden} wordt als base ${b.links} (+ H⁺) en als zuur ${b.rechts} (− H⁺)`;
 if(b.type==='reactie')return `Reactie: ${b.a} + ${b.b} → ${b.c} + ${b.d}. ${b.zuur?'H⁺ gaat van de amfolyt naar water':'H⁺ gaat van water naar de amfolyt'}`;
 if(b.type==='k'){const c=constanten(b.id);return `Staafjes op logaritmische schaal voor ${b.naam}: Kz = ${wet(c.kz,2)} en Kb = ${wet(c.kb,2)}, ${c.overheerst==='zuur'?'zuur wint':'base wint'}`;}
 return 'Beeld';
}
function tekenBeeld(svg,b){
 svg.replaceChildren();
 const el=(tag,attrs,t)=>{const e=document.createElementNS(NS,tag);for(const [x,v] of Object.entries(attrs))e.setAttribute(x,v);if(t!==undefined)e.textContent=t;svg.append(e);return e};
 const vak=(x,y,t,kleur,w=120)=>{el('rect',{x:x-w/2,y:y-24,width:w,height:48,rx:16,fill:kleur});el('text',{x,y:y+7,'text-anchor':'middle','font-size':19,'font-weight':700,fill:'#fff'},t)};
 el('rect',{x:2,y:2,width:476,height:236,rx:12,fill:'#f6f4fd',stroke:'#ddd7f6'});
 if(b.type==='schema'){
  vak(240,120,b.midden,'#6d28d9');vak(80,120,b.links,'#0e7490');vak(400,120,b.rechts,'#c2410c');
  el('path',{d:'M180 112 L142 112',stroke:'#334155','stroke-width':3,'marker-end':'url(#pijl)'});el('path',{d:'M300 112 L338 112',stroke:'#334155','stroke-width':3,'marker-end':'url(#pijl)'});
  el('text',{x:160,y:96,'text-anchor':'middle','font-size':15,fill:'#0f172a'},'+ H⁺');el('text',{x:320,y:96,'text-anchor':'middle','font-size':15,fill:'#0f172a'},'− H⁺');
  el('text',{x:80,y:175,'text-anchor':'middle','font-size':14,fill:'#334155'},'als base');el('text',{x:400,y:175,'text-anchor':'middle','font-size':14,fill:'#334155'},'als zuur');
 }else if(b.type==='reactie'){
  vak(80,90,b.a,'#6d28d9',110);vak(200,90,b.b,'#0e7490',90);vak(300,170,b.c,'#6d28d9',110);vak(420,170,b.d,'#0e7490',90);
  el('text',{x:140,y:97,'text-anchor':'middle','font-size':20},'+');el('text',{x:360,y:177,'text-anchor':'middle','font-size':20},'+');
  el('path',{d:'M245 110 L265 145',stroke:'#334155','stroke-width':3,'marker-end':'url(#pijl)'});
  el('circle',{cx:b.zuur?140:170,cy:44,r:14,fill:'#f59e0b',stroke:'#fff','stroke-width':3});el('text',{x:b.zuur?140:170,y:50,'text-anchor':'middle','font-size':14,'font-weight':700},'H⁺');
  el('text',{x:240,y:40,'font-size':14,fill:'#334155'},b.zuur?'H⁺ gaat van de amfolyt naar water':'H⁺ gaat van water naar de amfolyt');
 }else if(b.type==='k'){
  const c=constanten(b.id),y=v=>Math.max(30,Math.min(200,200-(Math.log10(v)+18)*(170/17)));
  el('line',{x1:60,x2:440,y1:200,y2:200,stroke:'#94a3b8'});
  for(const [x,v,naam,kleur] of [[160,c.kz,'Kz (zuur)','#c2410c'],[320,c.kb,'Kb (base)','#0e7490']]){
   const top=y(v);el('rect',{x:x-45,y:top,width:90,height:200-top,rx:6,fill:kleur});
   el('text',{x,y:top-8,'text-anchor':'middle','font-size':15,'font-weight':700},wet(v,2));el('text',{x,y:222,'text-anchor':'middle','font-size':15},naam);
  }
  el('text',{x:240,y:30,'text-anchor':'middle','font-size':16,'font-weight':700},`${b.naam}: ${c.overheerst==='zuur'?'zuur wint':'base wint'} (logaritmische schaal)`);
 }
 const defs=document.createElementNS(NS,'defs');defs.innerHTML='<marker id="pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#334155"/></marker>';svg.prepend(defs);
}

if(typeof document!=='undefined'&&document.getElementById('walk')){
 const $=id=>document.getElementById(id);let i=0,timer=null;
 const reduce=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 function toon(){const s=STAPPEN[i];
  $('walkKop').textContent=s.kop+' · stap '+(i+1)+' van '+STAPPEN.length;$('walkTitel').textContent=s.titel;$('walkTekst').textContent=s.tekst;
  $('walkVgl').textContent=s.vergelijking||'';$('walkVgl').hidden=!s.vergelijking;
  $('walkStippen').replaceChildren(...STAPPEN.map((_,j)=>{const b=document.createElement('button');b.type='button';b.className=j===i?'on':j<i?'done':'';b.setAttribute('aria-label','Stap '+(j+1));if(j===i)b.setAttribute('aria-current','step');b.addEventListener('click',()=>{stop();i=j;toon()});return b}));
  $('walkVorige').disabled=i===0;$('walkVolgende').disabled=i===STAPPEN.length-1;
  tekenBeeld($('walkBeeld'),s.beeld);$('walkBeeld').setAttribute('aria-label',s.titel+'. '+beschrijfBeeld(s.beeld));
 }
 function stop(){clearInterval(timer);timer=null;$('walkSpeel').textContent='Speel alles af'}
 $('walkVorige').addEventListener('click',()=>{stop();if(i>0){i--;toon()}});
 $('walkVolgende').addEventListener('click',()=>{stop();if(i<STAPPEN.length-1){i++;toon()}});
 $('walkSpeel').addEventListener('click',()=>{if(timer){stop();return}if(i===STAPPEN.length-1)i=0;toon();$('walkSpeel').textContent='Pauzeer';timer=setInterval(()=>{if(i<STAPPEN.length-1){i++;toon()}else stop()},reduce()?6000:4500)});
 document.querySelectorAll('[data-tab]').forEach(t=>t.addEventListener('click',()=>{if(t.dataset.tab!=='uitleg')stop()}));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 toon();
}
