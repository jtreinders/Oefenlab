/* ============================================================
   ATOMEN EN IONEN: kernbeeld als extra weergave (#1840)
   Alleen in Vrij proberen, bij het onderdeel Atoommodel. Alleen deeltjeslab.html krijgt dit bestand (zie build.py).
   Het beeld komt uit gedeeld/kernbeeld.js, de aantallen uit gedeeld/kernhulp.js (meest voorkomende isotoop).
   ============================================================ */
const KERN_EL=['H','He','C','O','Na','Al','Cl','Fe','Cu','Ag','Au','Pb'];
/* dezelfde kleuren als bij de ringen (#2038) */
const KERN_KLEUR={proton:'#2f6fb0',neutron:'#3f9b4f',elektron:'#d33b2f'};
Object.assign(dlSt,{atb:'ring',kern:'C'});
let KERN_MOD=null, KERN_NU=null;
const laadKern=()=>KERN_MOD||(KERN_MOD=Promise.all([import('../gedeeld/kernbeeld.js'),import('../gedeeld/kernhulp.js')]).catch(()=>{ KERN_MOD=null; return null; }));
/* Een ander beeld in de kaart: stop het kernbeeld en geef de knop Opnieuw terug. */
function stopKern(){ if(!KERN_NU) return; KERN_NU.beeld.stop(); window.OefenlabAnimatie.restart=KERN_NU.opnieuw; KERN_NU=null; }
showView=(function(oud){ return function(v){ stopKern(); oud(v); }; })(showView);
const aantal=(n,een,meer)=>`${n} ${n===1?een:meer}`;
function kernTekst(s,N){ const E=EL[s];
  return `Een <b>${E.n}atoom</b> (${s}). In de kern: ${aantal(E.z,'proton','protonen')} en ${aantal(N,'neutron','neutronen')}. In de wolk om de kern: ${aantal(E.z,'elektron','elektronen')}. Atoomnummer ${E.z}, massagetal ${E.z+N}.`; }
async function labKern(ui){
  ui.innerHTML=`<label class="partsel"><span class="small">Kies een element</span><select id="kernsel">${KERN_EL.map(s=>`<option value="${s}" ${s===dlSt.kern?'selected':''}>${EL[s].n} (${s})</option>`).join('')}</select></label><div class="fb good" id="kernfb" role="status"></div>`;
  showView({html:'<canvas class="kerncan" role="img" aria-label="Van stof naar atoom naar atoomkern"></canvas>',
    cap:cap('Volg de stippellijnen: van de stof naar één atoom, en dan naar de kern.','blauw = proton · groen = neutron · rood = elektron')});
  const canvas=$('#view .kerncan'), sel=$('#kernsel'), M=await laadKern();
  if(!canvas.isConnected||!sel.isConnected) return;   // intussen iets anders gekozen
  if(!M){ $('#kernfb').className='fb bad'; $('#kernfb').textContent='Dit beeld kan nu niet laden. Kies ringen, of laad de pagina opnieuw.'; return; }
  const [{maakKernbeeld},{atoomVoor}]=M, atoom=()=>atoomVoor(EL[dlSt.kern].z,undefined,{info:''});
  const tekst=a=>{ $('#kernfb').innerHTML=kernTekst(dlSt.kern,a.N); };
  const opnieuw=window.OefenlabAnimatie.restart, a=atoom();
  KERN_NU={beeld:maakKernbeeld(canvas,{element:a,kleuren:KERN_KLEUR}),opnieuw}; tekst(a);
  sel.onchange=()=>{ dlSt.kern=sel.value; const b=atoom(); KERN_NU.beeld.zet(b); tekst(b); };
}
LABFN.at=[function(ui){
  ui.innerHTML=`<div>${segHTML('atb',[['ring','ringen'],['kern','van stof naar kern']],dlSt.atb)}</div><div id="atsub" style="display:grid;gap:12px"></div>`;
  const toon=()=>dlSt.atb==='kern'?labKern($('#atsub')):labAtoom($('#atsub'));
  wireSeg('atb',k=>{ dlSt.atb=k; toon(); }); toon();
},'Bouw zelf een atoom met <i>ringen</i>. Of zoom in: <i>van stof naar kern</i>.'];
