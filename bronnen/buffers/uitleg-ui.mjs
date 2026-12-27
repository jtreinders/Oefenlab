// Tabblad Uitleg: stap voor stap, met een bewegend deeltjesvenster ernaast.
import {maakVatbeeld,beginbuffer,voegToe,alleenWater} from './vat-beeld.mjs';
import {HULP} from './uitleghulp.mjs';
const $=id=>document.getElementById(id);
const begin=beginbuffer(),metZuur=voegToe(begin,'acid',3),metBase=voegToe(begin,'base',3),op=voegToe(begin,'acid',14);
// van = toestand waarmee de stap begint; naar = toestand na de toevoeging
export const STAPPEN=[
 {id:'bu-paar',t:'Een zuur en zijn base',p:'Een buffer is een mengsel van een zwak zuur en zijn geconjugeerde base. Dat is hetzelfde deeltje zonder één H⁺. Hier zijn dat azijnzuur (CH₃COOH) en acetaat (CH₃COO⁻). Van allebei is er veel.',f:'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺',b:'Evenveel zuur als base: de pH is gelijk aan pKz.',van:begin},
 {id:'bu-zuur',t:'Er komt zuur bij',p:'De base neemt de H⁺ op. Er ontstaat zuur. Er blijft bijna geen los H₃O⁺ over, dus de pH daalt maar een beetje.',f:'CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O',b:'3 mmol zoutzuur erbij. Een geel kringetje laat zien waar iets reageert.',van:begin,naar:metZuur,soort:'zuur'},
 {id:'bu-base',t:'Er komt base bij',p:'Nu werkt het zuur. Het staat een H⁺ af aan OH⁻. Er ontstaan base en water. De pH stijgt maar een beetje.',f:'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O',b:'3 mmol natronloog erbij.',van:begin,naar:metBase,soort:'base'},
 {id:'bu-zonder',t:'Zonder buffer',p:'Doe hetzelfde zuur in gewoon water. Er is geen acetaat dat de H⁺ opneemt. Alle H₃O⁺ blijft over en de pH daalt van 7 naar 1,8.',f:'HCl + H₂O → Cl⁻ + H₃O⁺',b:'Weer 3 mmol zoutzuur, nu in 200 mL water.',van:alleenWater(0),naar:alleenWater(3),soort:'zuur'},
 {id:'bu-verhouding',t:'De verhouding bepaalt de pH',p:'In het evenwicht geldt de zuurconstante Kz. Schrijf hem zo om dat [H₃O⁺] alleen staat. Dan zie je dat het gaat om de verhouding tussen zuur en base.',f:'Kz = [Z⁻] × [H₃O⁺] / [HZ]\n[H₃O⁺] = Kz × [HZ] / [Z⁻]',b:'HZ staat voor het zuur, Z⁻ voor de base.',van:begin},
 {id:'bu-reken',t:'Reken de pH uit',p:'Neem de buffer van stap 2. Er was 10 mmol van allebei. Na 3 mmol zoutzuur is er 13 mmol zuur en 7 mmol base. De pKz is 4,76. Het volume is voor allebei gelijk en valt weg.',f:'[H₃O⁺] = 10⁻⁴·⁷⁶ × 13 / 7 = 3,2 × 10⁻⁵ mol/L\npH = −log(3,2 × 10⁻⁵) = 4,49',b:'13 × zuur en 7 × base: tel maar na.',van:metZuur},
 {id:'bu-op',t:'Op is op',p:'Voeg je te veel zuur toe, dan raakt de base op. De rest van de H₃O⁺ blijft over en de pH daalt snel. De formule van stap 5 mag je dan niet meer gebruiken.',f:'n(H₃O⁺) toegevoegd > n(Z⁻)  →  geen buffer meer',b:'14 mmol zoutzuur op 10 mmol base: 4 mmol blijft over.',van:begin,naar:op,soort:'zuur'}
];
const DUUR=8500;
let stap=0,speelt=false,klok=null,beweeg=null,beeld=null;
function stop(){speelt=false;clearTimeout(klok);knop();}
function knop(){$('stap-speel').textContent=speelt?'⏸ Pauze':stap===STAPPEN.length-1?'↺ Speel opnieuw af':'▶ Speel alles af';}
function zichtbaar(){return !$('uitleg').classList.contains('hidden');}
function toon(){
 const s=STAPPEN[stap];clearTimeout(beweeg);
 $('stappen-teller').textContent=`Stap ${stap+1} van ${STAPPEN.length}`;
 $('stap-titel').textContent=s.t;$('stap-tekst').textContent=s.p;$('stap-formule').textContent=s.f;
 $('stap-hulp').innerHTML=UitlegHulp.html(s.id,HULP,{titel:s.t,laatste:stap===STAPPEN.length-1});
 $('vorige').disabled=stap===0;$('volgende').disabled=stap===STAPPEN.length-1;
 [...$('stap-stippen').children].forEach((b,i)=>{b.className=i<stap?'done':i===stap?'on':'';if(i===stap)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
 $('uitleg-bijschrift').textContent=s.b;
 beeld.begin(s.van);
 if(s.naar)beweeg=setTimeout(()=>beeld.toon(s.naar,s.soort),1200);
 knop();
}
function ga(i,zelf=true){if(zelf)stop();stap=Math.max(0,Math.min(STAPPEN.length-1,i));toon();}
// Hulpknoppen onder een stap (gedeeld/uitleghulp.js, als gewoon script in index.html): naar een stap springen via zijn vaste ID.
function gaNaarStap(id){const i=STAPPEN.findIndex(s=>s.id===id);if(i>=0)ga(i);return i>=0;}
// Terug van een link in een hulptekst: zet de stap klaar en meld dat Uitleg open moet.
export const hervatUitleg=()=>gaNaarStap(UitlegHulp.hervat());
function speel(){klok=setTimeout(()=>{if(!speelt)return;if(!zichtbaar()){stop();return;}ga(stap+1,false);if(stap<STAPPEN.length-1)speel();else stop();},DUUR);}
export function startUitleg(){
 beeld=maakVatbeeld({canvas:$('uitleg-vat'),ph:$('uitleg-ph'),telling:$('uitleg-telling'),legenda:$('uitleg-legenda')});
 $('stap-stippen').replaceChildren(...STAPPEN.map((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Stap ${i+1}: ${s.t}`);b.onclick=()=>ga(i);return b;}));
 $('vorige').onclick=()=>{ga(stap-1);if(stap===0)$('volgende').focus();};
 $('volgende').onclick=()=>{ga(stap+1);if(stap===STAPPEN.length-1)$('stap-speel').focus();};
 $('stap-speel').onclick=()=>{if(speelt){stop();return;}if(stap===STAPPEN.length-1)ga(0);speelt=true;knop();speel();};
 UitlegHulp.koppel({gaNaar:gaNaarStap});
 // hulp openen stopt Speel alles af: anders verdwijnt de hulp bij de volgende stap
 $('stap-hulp').addEventListener('click',e=>{if(e.target.closest('.uh-knop'))stop();});
 window.addEventListener('buffers-tab',()=>{if(zichtbaar())toon();else stop();});
 toon();
}
