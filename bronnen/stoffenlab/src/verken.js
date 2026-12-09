/* ============================================================
   VERKEN: vrije labs
   ============================================================ */
const segHTML=(id,opts,cur)=>`<div class="seg" id="${id}">${opts.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${v===cur}">${t}</button>`).join('')}</div>`;
function wireSeg(id,fn){ document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#'+id+' button').forEach(x=>x.setAttribute('aria-pressed',x===b)); fn(b.dataset.v); }); }

/* ---------- mengbeker ---------- */
const MENG={
 zout:{n:'zout',soort:'oplossing',look:'zoutwater',z:[{sp:'na',n:4,mode:'liquid'},{sp:'cl',n:4,mode:'liquid'}],staan:'zoutwater',uit:'Het zout lost op: je ziet het niet meer. Een heldere oplossing.'},
 suiker:{n:'suiker',soort:'oplossing',look:'suiker',z:[{sp:'suiker',n:5,mode:'liquid'}],staan:'suiker',uit:'De suiker lost op. Een heldere oplossing.'},
 kleur:{n:'kleurstof',soort:'oplossing',look:'limonade',z:[{sp:'kleur',n:6,mode:'liquid'}],staan:'limonade',uit:'De kleurstof lost op: helder, maar gekleurd.'},
 alcohol:{n:'alcohol',soort:'oplossing',look:'water',z:[{sp:'alcohol',n:8,mode:'liquid'}],staan:'water',uit:'Alcohol mengt helemaal met water: een heldere oplossing.'},
 krijt:{n:'krijtpoeder',soort:'suspensie',look:'krijt',z:[{sp:'krijt',n:3,mode:'cluster'}],staan:'bezonken',uit:'Krijt lost niet op: troebel. Laat je het staan, dan zakt het krijt naar de bodem.'},
 zand:{n:'zand',soort:'suspensie',look:'modder',z:[{sp:'zand',n:3,mode:'cluster'}],staan:'bezonken',uit:'Zand lost niet op en zakt snel naar de bodem.'},
 olie:{n:'olie',soort:'emulsie',look:'emulsie',z:[{sp:'druppel',n:3,mode:'drop'}],staan:'ontmengd',uit:'Na schudden: kleine oliedruppeltjes in het water (emulsie). Laat je het staan, dan ontmengt het: olie boven.'},
 lucht:{n:'lucht + zeep',soort:'schuim',look:'schuim',z:[{sp:'bel',n:4,mode:'drop'}],staan:'schuim',uit:'Kloppen met zeep: luchtbelletjes in de vloeistof. Dat is schuim.'},
 rook:{n:'roet in lucht',gas:1,soort:'rook',look:'rook',z:[{sp:'roet',n:3,mode:'cluster'}],staan:'rook',uit:'Kleine korreltjes vaste stof (roet) zweven in de lucht. Dat is rook.'},
 nevel:{n:'druppels in lucht',gas:1,soort:'nevel',look:'nevel',z:[{sp:'wdrup',n:3,mode:'cluster'}],staan:'nevel',uit:'Kleine druppeltjes water zweven in de lucht. Dat is nevel, zoals mist.'},
};
let mengSt={s:'suiker',state:'leeg',emu:false};
function labMeng(ui){
  ui.innerHTML=`<div><div class="small">Kies wat je mengt (met water, of de laatste twee met lucht):</div><div class="opts" id="mstof">${Object.entries(MENG).map(([k,m])=>`<button class="opt" data-k="${k}" aria-pressed="${k===mengSt.s}">${m.n}</button>`).join('')}</div></div>
   <label class="chk"><input type="checkbox" id="emu" ${mengSt.emu?'checked':''}> emulgator erbij (bijvoorbeeld eigeel)</label>
   <div class="actions"><button class="btn" id="mroer">Roer / schud</button><button class="btn sec" id="mstaan">Laat een uur staan</button><button class="link" id="mleeg">Opnieuw</button></div>
   <div class="fb" id="mfb"></div>`;
  const show=()=>{ const m=MENG[mengSt.s]; const water=m.gas?[{sp:'n2',n:9,mode:'gas'},{sp:'o2',n:3,mode:'gas'}]:[{sp:'water',n:22,mode:'liquid'}], gz=m.gas?{fill:1,dense:0,tint:'rgba(0,0,0,0)'}:{};
    if(mengSt.state==='leeg'){ showView(m.gas?vBeaker({gasOnly:true,smoke:'#eef2f5'},water,cap('Een afgesloten pot met lucht.','Ingezoomd: stikstof (blauw) en zuurstof (rood).'),gz):vBeaker(LOOK.water,water,cap('Een bekerglas met water.','Ingezoomd: watermoleculen.'))); fbSet($('#mfb'),'',''); return; }
    const staan=mengSt.state==='staan', emu=mengSt.emu&&mengSt.s==='olie';
    const look=staan&&!emu?(m.staan==='bezonken'?Object.assign({},LOOK.bezonken,{sediment:mengSt.s==='zand'?'#c9a15a':'#e2ddd0'}):LOOK[m.staan]):LOOK[m.look];
    showView(Object.assign(vBeaker(look,[...water,...m.z.map(g=>Object.assign({},g))],cap(`${m.soort}${staan?' — na een uur':''}`,`${HOMHET[m.soort]} mengsel · rechts ingezoomd op de deeltjes`),Object.assign({settle:staan&&!emu?(m.gas?.25:.7):0},gz))));
    fbSet($('#mfb'),'good',`<b>${cap1(m.soort)}.</b> ${m.uit}${mengSt.s==='olie'?(emu?' Met een emulgator blijft het gemengd: het ontmengt niet.':''):''}`); };
  ui.querySelectorAll('#mstof .opt').forEach(b=>b.onclick=()=>{ mengSt.s=b.dataset.k; mengSt.state='leeg'; ui.querySelectorAll('#mstof .opt').forEach(x=>x.setAttribute('aria-pressed',x===b)); show(); });
  $('#emu').onchange=e=>{ mengSt.emu=e.target.checked; if(mengSt.state!=='leeg') show(); };
  $('#mroer').onclick=()=>{ mengSt.state='geroerd'; show(); };
  $('#mstaan').onclick=()=>{ if(mengSt.state==='leeg') mengSt.state='geroerd'; mengSt.state='staan'; show(); };
  $('#mleeg').onclick=()=>{ mengSt.state='leeg'; show(); };
  show();
}

/* ---------- scheidingslab ---------- */
const SMIX={
 'zand + water':{t:'susp',want:'zand',liq:'#c4a77d'},
 'krijt + water':{t:'susp',want:'krijt',liq:'#e8e4da'},
 'zout water':{t:'opl',want:'zout of water',liq:'#bfe0f5'},
 'suikerwater':{t:'opl',want:'suiker of water',liq:'#cfe6f7'},
 'alcohol + water':{t:'2vl',want:'beide vloeistoffen',liq:'#dfe9f2'},
 'olie + water (geschud)':{t:'emu',want:'olie en water apart',liq:'#f7f2dc'},
 'theeblaadjes':{t:'blad',want:'kleur- en smaakstoffen',liq:'#bfe0f5'},
 'water met kleurstof':{t:'kleur',want:'schoon water',liq:'#c9a3e0'},
};
const SRES={ // [werkt?, uitleg]
 filtreren:{susp:[1,'Het residu blijft in het filter; het filtraat is helder.'],opl:[0,'De opgeloste stof gaat door het filter: het filtraat is nog steeds een oplossing.'],'2vl':[0,'Beide vloeistoffen gaan door het filter.'],emu:[0,'De druppeltjes gaan door het filter.'],blad:[1,'Je haalt de blaadjes eruit, maar er is nog niets uit opgelost. Eerst extraheren!'],kleur:[0,'De kleurstof is opgelost en gaat door het filter.']},
 bezinken:{susp:[1,'Na een tijdje ligt de vaste stof op de bodem. Schenk het heldere water af.'],opl:[0,'Een opgeloste stof zakt niet uit.'],'2vl':[0,'Alcohol en water mengen helemaal: er komen geen lagen.'],emu:[1,'Zonder emulgator ontmengt het: olie boven, water onder. Afschenken!'],blad:[0,'De blaadjes zinken misschien, maar de smaakstoffen zitten er nog in.'],kleur:[0,'Opgeloste kleurstof zakt niet uit.']},
 centrifugeren:{susp:[1,'Snel draaien: de vaste stof wordt naar de bodem van de buis geslingerd.'],opl:[0,'Een opgeloste stof kun je niet afcentrifugeren.'],'2vl':[0,'Alcohol en water mengen helemaal.'],emu:[1,'De olie en het water scheiden snel in twee lagen.'],blad:[0,'Daar haal je de smaakstoffen niet mee uit de blaadjes.'],kleur:[0,'Opgeloste kleurstof kun je niet afcentrifugeren.']},
 extraheren:{susp:[0,'Er is niets op te lossen dat je wilt hebben.'],opl:[0,'Het is al opgelost.'],'2vl':[0,'Dat helpt hier niet.'],emu:[0,'Dat helpt hier niet.'],blad:[1,'Heet water lost de kleur- en smaakstoffen op uit de blaadjes. Daarna filtreren.'],kleur:[0,'De kleurstof zit al in het water.']},
 adsorberen:{susp:[0,'Daar blijven de klontjes niet aan plakken.'],opl:[0,'Zout en suiker blijven niet aan actieve kool plakken.'],'2vl':[0,'Alcohol plakt niet goed genoeg aan kool.'],emu:[0,'Dat helpt hier niet.'],blad:[0,'Dat helpt hier niet.'],kleur:[1,'De kleurstof plakt aan de actieve kool: het water wordt kleurloos.']},
 indampen:{susp:[1,'Het water verdampt en de vaste stof blijft over (maar het water ben je kwijt).'],opl:[1,'Het water verdampt, de opgeloste stof blijft over.'],'2vl':[0,'Beide vloeistoffen verdampen: je houdt niets over.'],emu:[0,'Water verdampt, olie blijft als vieze laag achter.'],blad:[0,'Je krijgt alleen droge blaadjes.'],kleur:[1,'De kleurstof blijft over; het water ben je kwijt.']},
 destilleren:{susp:[1,'Het water verdampt en wordt opgevangen: helder destillaat.'],opl:[1,'Het water verdampt en vang je op (destillaat). De opgeloste stof blijft in de kolf (residu).'],'2vl':[1,'Het eerste destillaat is rijker aan alcohol dan het beginmengsel. Er kan ook water in zitten.'],emu:[1,'Water kookt eerder dan olie: water wordt het destillaat.'],blad:[0,'Er zitten nog geen smaakstoffen in het water.'],kleur:[1,'Het water verdampt en wordt schoon opgevangen.']},
};
let schSt={m:'zand + water',meth:null};
function labScheid(ui){
  ui.innerHTML=`<div><div class="small" id="lbl-smix">Mengsel</div><select id="smix" aria-labelledby="lbl-smix">${Object.keys(SMIX).map(k=>`<option ${k===schSt.m?'selected':''}>${k}</option>`).join('')}</select></div>
   <div><div class="small">Scheidingsmethode</div><div class="opts" id="smeth">${Object.keys(METH).map(k=>`<button class="opt" data-k="${k}">${k}</button>`).join('')}</div></div>
   <div class="fb" id="sfb"></div>`;
  const run=()=>{ const M=SMIX[schSt.m], k=schSt.meth, kind=ZKIND[schSt.m]; if(!k){ const look=M.t==='blad'?null:{liquid:M.liq,clear:!(M.t==='susp'||M.t==='emu')};
      showView(vPair(look?beakerSVG(look):APP.extraheren({t:0}),zoomMix(kind,'bezinken',0),cap(schSt.m+' · rechts ingezoomd','Je wilt: '+M.want))); fbSet($('#sfb'),'',''); return; }
    const [ok,why]=SRES[k][M.t]; const o={labels:true,liq:M.liq,filt:M.t==='susp'?'#d9eef8':M.liq,res:M.t==='susp'?(schSt.m.startsWith('zand')?'#c9a15a':'#f2f0ea'):'rgba(0,0,0,0)'};
    showView(vDuo(t=>APP[k](Object.assign({},o,{t,temp:k==='destilleren'?(M.t==='2vl'?85:105):null})),t=>zoomMix(kind,k,t),k==='destilleren'?5000:4000,cap(`${cap1(k)} berust op verschil in ${METH[k].op}.`,'Links de opstelling, rechts ingezoomd op de deeltjes.')));
    fbSet($('#sfb'),ok?'good':'bad',`<b>${ok?'Dit werkt.':'Dit werkt niet.'}</b> ${why}`); };
  $('#smix').onchange=e=>{ schSt.m=e.target.value; schSt.meth=null; ui.querySelectorAll('#smeth .opt').forEach(x=>x.setAttribute('aria-pressed',false)); run(); };
  ui.querySelectorAll('#smeth .opt').forEach(b=>b.onclick=()=>{ schSt.meth=b.dataset.k; ui.querySelectorAll('#smeth .opt').forEach(x=>x.setAttribute('aria-pressed',x===b)); run(); });
  run();
}

/* ---------- dichtheidsbak ---------- */
let dSt={liq:'water',blocks:['kurk','ijzer'],mode:'bak'};
function labDicht(ui){
  ui.innerHTML=`<div>${segHTML('dmode',[['bak','Drijven of zinken'],['blok','Blokje opmeten']],dSt.mode)}</div><div id="dsub" style="display:grid;gap:12px"></div>`;
  wireSeg('dmode',v=>{ dSt.mode=v; labDicht(ui); });
  (dSt.mode==='blok'?labBlok:labBak)($('#dsub'));
}
function labBak(ui){
  const sol=['kurk','eikenhout','ijs','paraffine','aluminium','ijzer','lood','goud'], rhoOf=s=>s==='paraffine'?.85:DENS[s];
  ui.innerHTML=`<div><div class="small">Vloeistof</div>${segHTML('dliq',Object.keys(LIQ).map(k=>[k,LIQ[k].n]),dSt.liq)}</div>
   <div><div class="small">Blokjes (kies er maximaal 4)</div><div class="opts" id="dblk">${sol.map(s=>`<button class="opt" data-k="${s}" aria-pressed="${dSt.blocks.includes(s)}">${s} <small>${nl(rhoOf(s),2)}</small></button>`).join('')}</div></div>
   <div class="actions"><button class="btn" id="ddrop">Loslaten</button></div><div class="fb" id="dfb"></div>`;
  const blk=()=>dSt.blocks.map(s=>({n:s,rho:rhoOf(s),c:BLOCKC[s]||'#ddd'}));
  const still=()=>{ showView(vSVG(tankSVG(dSt.liq,blk(),{dropped:false}),cap('Voorspel eerst: welke blokjes drijven?'))); fbSet($('#dfb'),'',''); };
  wireSeg('dliq',v=>{ dSt.liq=v; still(); });
  ui.querySelectorAll('#dblk .opt').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; if(dSt.blocks.includes(k)) dSt.blocks=dSt.blocks.filter(x=>x!==k); else { dSt.blocks.push(k); if(dSt.blocks.length>4) dSt.blocks.shift(); } ui.querySelectorAll('#dblk .opt').forEach(x=>x.setAttribute('aria-pressed',dSt.blocks.includes(x.dataset.k))); still(); });
  $('#ddrop').onclick=()=>{ const L=LIQ[dSt.liq]; showView({html:'<div class="svgwrap" id="tk"></div>',cap:cap(`ρ ${L.n} = ${nl(L.rho,2)} g/cm³`),after:el=>animate(el.querySelector('#tk'),1400,t=>tankSVG(dSt.liq,blk(),{t:1-Math.pow(1-t,3)}))});
    fbSet($('#dfb'),'good',blk().map(b=>`${b.n} (${nl(b.rho,2)}) ${stoffenOnderbouwBeeld()?onderDrijfstand(b.rho,L.rho):b.rho<L.rho?'drijft':'zinkt'}`).join(' · ')+'. <span class="hand">Kleinere dichtheid dan de vloeistof → drijven.</span>'); };
  still();
}

/* ---------- deeltjes en kooktraject ---------- */
const FSTOF={water:[0,100,'water'],alcohol:[-114,78,'alcohol'],'stof C':[80,210,'grijs']};
let fSt={s:'water',pure:true};
function labFase(ui){
  const [mp,bp,sp]=FSTOF[fSt.s];
  ui.innerHTML=`<div><div class="small">Stof</div>${segHTML('fstof',Object.keys(FSTOF).map(k=>[k,k]),fSt.s)}</div>
   <label class="chk"><input type="checkbox" id="fmix" ${fSt.pure?'':'checked'}> maak er een modelmengsel van (met een beetje andere stof)</label>
   <p class="small">Sterk vergroot en vereenvoudigd. ${fSt.pure?`Alle deeltjes stellen ${fSt.s} voor. De molecuulsoort blijft bij verwarmen gelijk.`:`Je ziet ${fSt.s} en een andere modelstof. De gekleurde bolletjes stellen de andere stof voor, geen atomen van ${fSt.s}. De grafiek is een voorbeeld van een traject, geen meetcurve van een bepaald mengsel.`}</p>
   <div class="actions"><button class="btn" id="fplay">▶ Verwarm</button><button class="btn sec" id="fpause">Pauze</button><button class="link" id="freset">Opnieuw</button></div>
   <div id="fcurve" class="svgwrap"></div><div class="fb good" id="fstate"></div>`;
  const t0=fSt.s==='alcohol'?-130:mp-25, tEnd=bp+40, M=heatModel({mp,bp,t0,tEnd,pure:fSt.pure,rate:(bp-t0)>200?25:12}); const tmax=M[M.length-1][0];
  let t=0, playing=false, box=null, last=null;
  const groups=fSt.pure?[{sp,n:26,mode:'liquid'}]:[{sp,n:22,mode:'liquid'},{sp:sp==='grijs'?'kleur':'grijs',n:4,mode:'liquid'}];
  showView({html:'<canvas class="pcan" role="img" aria-label="Deeltjesmodel" aria-describedby="caption"></canvas>',cap:cap(`${fSt.s}: smeltpunt ${mp} °C, kookpunt ${bp} °C${fSt.pure?'':' (waarden van de zuivere stof; modelmengsel met twee deeltjessoorten)'}`),after:el=>{ box=new PBox(el.querySelector('canvas'),{fill:.55,s:fSt.s==='water'?10:11,groups,temp:.2,tint:'rgba(0,0,0,0)'}); upd(); }});
  const label={vast:'vast',smelt:'smelten (vast + vloeibaar)',vloeibaar:'vloeibaar',kook:'koken (vloeibaar + gas)',gas:'gas'};
  function phase(){ for(let i=1;i<M.length;i++){ const [a,A]=M[i-1],[b,B]=M[i]; if(t<=b){ const T=A+(B-A)*(t-a)/(b-a||1), f=(t-a)/(b-a||1);
      if(fSt.pure&&A===B) return [A===mp?'smelt':'kook',T,f]; if(!fSt.pure&&i===2&&B-A<=8) return ['smelt',T,f]; if(!fSt.pure&&i===4&&B-A<=16) return ['kook',T,f];
      return [T<mp?'vast':T<bp?'vloeibaar':'gas',T,0]; } } return ['gas',tEnd,0]; }
  // grafiek: het hele model licht, het stuk tot nu toe blauw (zelfde assen)
  const fullCurve=()=>{ const part=M.filter(p=>p[0]<=t); const T=phase()[1]; const pts=part.concat([[t,T]]); return curveSVG(M,{marks:[{t,l:''}]}).replace(/<path d="M[^"]*" fill="none" stroke="#2f6fb0"[^>]*\/>/,m=>m.replace('stroke="#2f6fb0"','stroke="var(--line)"')+pathFor(pts)); };
  const pathFor=pts=>{ const W=360,H=270,ml=46,mr=14,mt=24,mb=40, Ts=M.map(p=>p[1]), Tmin=Math.min(...Ts),Tmax=Math.max(...Ts), step=(Tmax-Tmin)>400?100:(Tmax-Tmin)>150?50:(Tmax-Tmin)>80?20:10, lo=Math.floor(Tmin/step)*step, hi=Math.ceil(Tmax/step)*step;
    const X=v=>ml+v/tmax*(W-ml-mr), Y=v=>H-mb-(v-lo)/(hi-lo)*(H-mt-mb); return `<path d="${pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linejoin="round"/>`; };
  function upd(){ const [ph,T,f]=phase(); if($('#fcurve')) $('#fcurve').innerHTML=fullCurve(); if(box){ box.setPhase(ph,f); box.set({temp:Math.min(1,Math.max(.1,(T-t0)/(tEnd-t0)))}); } if($('#fstate')) $('#fstate').innerHTML=`<b>${nl(T,0)} °C</b> · ${label[ph]}`; }
  const loop=()=>{ if(!playing||!$('#fcurve')) return; t=Math.min(tmax,t+tmax/600); upd(); if(t>=tmax){ playing=false; return; } window.OefenlabAnimatie.frame(loop); };
  $('#fplay').onclick=()=>{ if(t>=tmax) t=0; if(!playing){ playing=true; loop(); } };
  $('#fpause').onclick=()=>{ playing=false; };
  $('#freset').onclick=()=>{ playing=false; t=0; upd(); };
  wireSeg('fstof',v=>{ fSt.s=v; labFase(ui); });
  $('#fmix').onchange=e=>{ fSt.pure=!e.target.checked; labFase(ui); };
  upd();
}

/* ---------- gascilinder ---------- */
let gSt={V:.8,T:293,n:30};
function labGas(ui){
  const havo=NIV==='havo';
  ui.innerHTML=`<div class="sliders">
    <label>Volume (zuiger) <input type="range" id="gV" min="0.3" max="1" step="0.01" value="${gSt.V}"></label>
    <label>Temperatuur <input type="range" id="gT" min="150" max="700" step="1" value="${gSt.T}"></label>
    <label>Hoeveelheid gas <input type="range" id="gn" min="5" max="70" step="1" value="${gSt.n}"></label></div>
    <div class="fb good" id="gfb"></div>`;
  let g=null; const p0=30*293/.8;
  showView({html:'<canvas class="gcan"></canvas>',cap:cap('Druk ontstaat doordat de deeltjes tegen de wand botsen.'),after:el=>{ g=new GasBox(el.querySelector('canvas'),gSt); upd(); }});
  const upd=()=>{ if(g) g.set(gSt); const p=gSt.n*gSt.T/gSt.V, rel=p/p0;
    const Vl=gSt.V*2.0, nmol=gSt.n/30*0.083, P=nmol*Rgas*gSt.T/(Vl*1e-3);
    $('#gfb').innerHTML=havo?`V = ${nl(Vl,2)} L · T = ${Math.round(gSt.T)} K (${Math.round(gSt.T-273)} °C) · n = ${nl(nmol,3)} mol → <b>p = ${sci(P,3)} Pa</b><br><span class="small">p = n · R · T / V</span>`
      :`Druk: <b>${rel>1.15?'hoger':rel<.87?'lager':'ongeveer gelijk'}</b> dan aan het begin (×${nl(rel,1)}). Temperatuur: ${Math.round(gSt.T-273)} °C. <span class="small">Warmer → deeltjes sneller → vaker en harder botsen.</span>`; };
  for(const [id,k] of [['gV','V'],['gT','T'],['gn','n']]) $('#'+id).oninput=e=>{ gSt[k]=+e.target.value; upd(); };
  upd();
}

/* ---------- trekproef ---------- */
const TMET={koper:[1.2e11,2.1e8,'#c9763f'],aluminium:[7.0e10,9.0e7,'#c8ccd2'],staal:[2.0e11,5.0e8,'#8a8d91'],messing:[1.0e11,4.9e8,'#d4b04a']};
let tSt={m:'koper',d:1.0,l0:2.0,mass:10};
function labTrek(ui){
  ui.innerHTML=`<div><div class="small">Metaal</div>${segHTML('tmet',Object.keys(TMET).map(k=>[k,k]),tSt.m)}</div>
    <div class="sliders"><label>Diameter: <b id="td">${nl(tSt.d,1)} mm</b><input type="range" id="tdi" min="0.2" max="3" step="0.1" value="${tSt.d}"></label>
    <label>Massa: <b id="tm">${tSt.mass} kg</b><input type="range" id="tma" min="0" max="200" step="1" value="${tSt.mass}"></label></div>
    <div class="fb" id="tfb"></div><p class="small" style="margin:0">Lengte zonder kracht: ℓ₀ = 2,0 m. Afgeronde waarden voor E en treksterkte.</p>`;
  const upd=()=>{ const [E,Rm,c]=TMET[tSt.m], A=Math.PI*(tSt.d/2000)**2, F=tSt.mass*G, s=F/A, eps=s/E, dl=eps*tSt.l0, br=s>Rm;
    showView(vSVG(wireSVG({l0:'2,0 m',dl:br?'gebroken!':nl(dl*1000,2)+' mm',m:tSt.mass+' kg',stretch:br?.6:Math.min(.5,eps*800)}).replace(/#c98a4a/g,c),cap(`σ = F / A = ${sci(s,2)} Pa`,`treksterkte ${tSt.m}: ${sci(Rm,2)} Pa`)));
    fbSet($('#tfb'),br?'bad':'good',br?`<b>De draad breekt!</b> De spanning (${sci(s,2)} Pa) is groter dan de treksterkte (${sci(Rm,2)} Pa).`:`F = ${nl(F,1)} N · A = ${sci(A,2)} m² · σ = ${sci(s,2)} Pa · ε = σ / E = ${sci(eps,2)} · Δℓ = ${nl(dl*1000,3)} mm`);
    $('#td').textContent=nl(tSt.d,1)+' mm'; $('#tm').textContent=tSt.mass+' kg'; };
  wireSeg('tmet',v=>{ tSt.m=v; upd(); });
  $('#tdi').oninput=e=>{ tSt.d=+e.target.value; upd(); }; $('#tma').oninput=e=>{ tSt.mass=+e.target.value; upd(); };
  upd();
}

/* ---------- dichtheid: een geheim blokje opmeten ---------- */
const BLOKSTOF=['aluminium','ijzer','koper','eikenhout','kurk','lood','goud','glas'];
let bSt={s:'aluminium',l:5,b:4,h:2,show:false};
function labBlok(ui){
  ui.innerHTML=`<p class="small" style="margin:0">Je krijgt een blokje van een onbekende stof. Meet het op, weeg het en bereken de dichtheid. Welke stof is het?</p>
   <div class="sliders"><label>lengte l: <b id="bl"></b><input type="range" id="bli" min="1" max="10" step="0.5" value="${bSt.l}"></label>
   <label>breedte b: <b id="bb"></b><input type="range" id="bbi" min="1" max="10" step="0.5" value="${bSt.b}"></label>
   <label>hoogte h: <b id="bh"></b><input type="range" id="bhi" min="1" max="10" step="0.5" value="${bSt.h}"></label></div>
   <div class="actions"><button class="btn sec" id="bnew">Ander blokje</button><button class="btn" id="bshow">Welke stof is het?</button></div><div class="fb" id="bfb"></div>`;
  const upd=()=>{ const V=bSt.l*bSt.b*bSt.h, rho=DENS[bSt.s], m=rho*V;
    $('#bl').textContent=nl(bSt.l,1)+' cm'; $('#bb').textContent=nl(bSt.b,1)+' cm'; $('#bh').textContent=nl(bSt.h,1)+' cm';
    showView({html:`<div class="duo2"><div class="svgwrap">${boxSVG(nl(bSt.l,1)+' cm',nl(bSt.b,1)+' cm',nl(bSt.h,1)+' cm').replace(/#d8b46a|#c79d4e|#a8843f/g,BLOCKC[bSt.s]||'#ccc')}</div><div class="svgwrap">${scaleSVG(nl(m,1),'g',`<rect x="92" y="56" width="44" height="24" fill="${BLOCKC[bSt.s]||'#ccc'}" stroke="var(--ink)" stroke-width="2"/>`)}</div></div>`,
      cap:`<div class="vboard"><div class="cline">V = l × b × h = ${nl(bSt.l,1)} × ${nl(bSt.b,1)} × ${nl(bSt.h,1)} = ${nl(+V.toPrecision(4))} cm³</div><div class="cline">m = ${nl(m,1)} g</div><div class="cline${bSt.show?' new':''}">ρ = m : V = ${bSt.show?`${nl(m,1)} : ${nl(+V.toPrecision(4))} = <b>${nl(rho,2)} g/cm³</b>`:'?'}</div></div>`});
    fbSet($('#bfb'),bSt.show?'good':'',bSt.show?`<b>${cap1(bSt.s)}</b>: ${nl(rho,2)} g/cm³. Een groter of kleiner blokje van dezelfde stof heeft dezelfde dichtheid. Probeer het maar!`:''); };
  for(const [id,k] of [['bli','l'],['bbi','b'],['bhi','h']]) $('#'+id).oninput=e=>{ bSt[k]=+e.target.value; upd(); };
  $('#bnew').onclick=()=>{ bSt.s=pick(BLOKSTOF.filter(x=>x!==bSt.s)); bSt.show=false; upd(); };
  $('#bshow').onclick=()=>{ bSt.show=true; upd(); };
  upd();
}

/* ---------- stofeigenschappen: proefjes doen ---------- */
const TESTS=[['kijk','Bekijk'],['ruik','Ruik (wapperen)'],['brand','Vlammetje'],['stroom','Stroomkring'],['mag','Magneet'],['opl','In water']];
let eSt={s:'koper',done:{},geheim:false};
function labEig(ui){
  const S=STOF.find(x=>x.n===eSt.s);
  ui.innerHTML=`<div>${segHTML('emode',[['kies','Kies een stof'],['geheim','Geheime stof']],eSt.geheim?'geheim':'kies')}</div>
   ${eSt.geheim?`<p class="small" style="margin:0">Doe proefjes en raad welke stof het is.</p>`:`<div><div class="small" id="lbl-estof">Stof</div><select id="estof" aria-labelledby="lbl-estof">${STOF.map(x=>`<option ${x.n===eSt.s?'selected':''}>${x.n}</option>`).join('')}</select></div>`}
   <div><div class="small">Proefje</div><div class="opts" id="etest">${TESTS.map(([k,t])=>`<button class="opt" data-k="${k}">${t}</button>`).join('')}</div></div>
   <div class="tbl"><table class="ctab"><thead><tr><th>proefje</th><th>waarneming</th></tr></thead><tbody id="eobs"></tbody></table></div>
   ${eSt.geheim?`<div class="inrow2"><select id="eguess"><option value="">— welke stof is het? —</option>${STOF.map(x=>`<option>${x.n}</option>`).join('')}</select><button class="btn" id="echeck" type="button">Controleer</button></div><div class="fb" id="efb"></div>`:''}`;
  const obs={kijk:()=>`${S.kleur}, ${stFase(S)}`,ruik:()=>S.geur,brand:()=>S.brand,stroom:()=>S.stroom,mag:()=>S.mag,opl:()=>S.opl};
  const paint=()=>{ $('#eobs').innerHTML=TESTS.filter(([k])=>eSt.done[k]).map(([k,t])=>`<tr><td>${t}</td><td>${obs[k]()}</td></tr>`).join('')||'<tr><td colspan="2" class="small">Nog geen proefjes gedaan.</td></tr>'; };
  const nm=eSt.geheim?{...S,n:'?'}:S;
  const run=k=>{ eSt.done[k]=1; paint();
    if(k==='kijk'||k==='ruik') showView({html:`<div class="cards">${eSt.geheim?`<figure class="stofkaart big">${jarSVG(S.c,S.s,{w:110})}<figcaption><b>?</b><span class="small">${obs[k]()}</span></figcaption></figure>`:stofCard(S,{big:true,props:[k==='kijk'?'kleur':'geur']})}</div>`,cap:cap(k==='ruik'?'Ruik voorzichtig: wapper de lucht naar je neus.':'Goed kijken: kleur en fase.')});
    if(k==='brand') showView(vAnim(t=>brandSVG(nm,t),2200,cap('Houd er een vlammetje bij.')));
    if(k==='stroom') showView(vSVG(stroomSVG(nm,true),cap('Brandt het lampje?')));
    if(k==='mag') showView(vAnim(t=>magneetSVG(nm,t),1800,cap('Houd er een magneet bij.')));
    if(k==='opl') showView(vAnim(t=>oplosSVG(S,t),2000,cap('Een beetje in water doen en roeren.')));
  };
  ui.querySelectorAll('#etest .opt').forEach(b=>b.onclick=()=>run(b.dataset.k));
  wireSeg('emode',v=>{ eSt.geheim=v==='geheim'; eSt.done={}; if(eSt.geheim) eSt.s=pick(STOF).n; labEig(ui); });
  if(!eSt.geheim) $('#estof').onchange=e=>{ eSt.s=e.target.value; eSt.done={}; labEig(ui); };
  else $('#echeck').onclick=()=>{ const g=$('#eguess').value; if(!g){ fbSet($('#efb'),'bad','Kies eerst een stof.'); return; }
    const G=STOF.find(x=>x.n===g), same=['kleur','geur','brand','stroom','mag','opl','s'].every(k=>G[k]===S[k]);
    fbSet($('#efb'),g===S.n||same?'good':'bad',g===S.n?`<b>Goed!</b> Het is ${S.n}.`:same?`<b>Klopt met je proefjes!</b> Het was ${S.n}, maar ${g} heeft precies dezelfde eigenschappen. Dan heb je nog een proefje nodig, zoals het smeltpunt of de dichtheid.`:`Nog niet. ${Object.keys(eSt.done).length<3?'Doe nog meer proefjes. ':''}Vergelijk je waarnemingen nog eens.`);
    if(g===S.n||same){ const b=document.createElement('button'); b.className='btn sec'; b.type='button'; b.textContent='Nieuwe geheime stof'; b.onclick=()=>{ eSt.s=pick(STOF.filter(x=>x.n!==S.n)).n; eSt.done={}; labEig(ui); }; $('#efb').appendChild(document.createElement('br')); $('#efb').appendChild(b); } };
  paint(); showView({html:`<div class="cards">${stoffenOnderbouwBeeld()&&!eSt.geheim?stofCard(S,{big:true,props:[]}):`<figure class="stofkaart big">${jarSVG(S.c,S.s,{w:110})}<figcaption><b>${eSt.geheim?'?':esc(S.n)}</b></figcaption></figure>`}</div>`,cap:cap('Kies een proefje.')});
}

/* ---------- fasen: temperatuur instellen ---------- */
const FAS_ST={water:{mp:0,bp:100,lo:-40,hi:140,sp:'water'},alcohol:{mp:-114,bp:78,lo:-140,hi:110,sp:'alcohol'},'koolstofdioxide (droogijs)':{mp:-78,bp:-78,lo:-120,hi:20,sp:'co2',sub:1}};
let faSt={s:'water',T:-20,last:null,prev:null};
function labFasen(ui){
  const F=FAS_ST[faSt.s]; faSt.T=Math.max(F.lo,Math.min(F.hi,faSt.T));
  ui.innerHTML=`<div><div class="small">Stof</div>${segHTML('fas',Object.keys(FAS_ST).map(k=>[k,k]),faSt.s)}</div>
   <div class="sliders"><label>Temperatuur: <b id="fat"></b><input type="range" id="fai" min="${F.lo}" max="${F.hi}" step="1" value="${faSt.T}"></label></div>
   <div class="fb good" id="fafb"></div><p class="small" style="margin:0">${F.sub?'Droogijs smelt niet: bij −78 °C gaat het van vast meteen naar gas.':`Smeltpunt ${F.mp} °C, kookpunt ${F.bp} °C.`}</p>`;
  const phase=T=>F.sub?(T<F.mp?'vast':'gas'):T<F.mp?'vast':T<F.bp?'vloeibaar':'gas';
  let box=null; faSt.prev=phase(faSt.T);
  showView({html:'<div class="duo2"><canvas class="pcan" role="img" aria-label="Deeltjesmodel" aria-describedby="caption"></canvas><div class="svgwrap" id="fatri"></div></div>',cap:cap('Links de moleculen, rechts de faseovergang.'),after:el=>{ box=new PBox(el.querySelector('canvas'),{fill:0,s:9,groups:[{sp:F.sp,n:18,mode:'solid'}],tint:'rgba(0,0,0,0)'}); upd(); }});
  function upd(){ const ph=phase(faSt.T); if(ph!==faSt.prev){ faSt.last=Object.keys(TRANS).find(k=>TRANS[k][0]===faSt.prev&&TRANS[k][1]===ph)||null; faSt.prev=ph; }
    if(box){ box.setPhase(ph); box.set({temp:clamp01((faSt.T-F.lo)/(F.hi-F.lo))*.9+.1}); }
    const tri=$('#fatri'); if(tri) tri.innerHTML=triangleSVG({hi:faSt.last});
    $('#fat').textContent=faSt.T+' °C'; $('#fafb').innerHTML=`<b>${faSt.T} °C</b> · ${ph}${faSt.last?` · laatste faseovergang: <b>${faSt.last}</b>`:''}`; }
  $('#fai').oninput=e=>{ faSt.T=+e.target.value; upd(); };
  wireSeg('fas',v=>{ faSt.s=v; faSt.last=null; faSt.T=FAS_ST[v].lo+10; labFasen(ui); });
  upd();
}

/* ---------- zuivere stof of mengsel: deeltjes in een bakje ---------- */
const DST={water:{n:'water',sp:'water',vl:1},alcohol:{n:'alcohol',sp:'alcohol',vl:1},suiker:{n:'suiker',sp:'suiker'},kleur:{n:'kleurstof',sp:'kleur'},krijt:{n:'krijt',sp:'krijt',het:1},olie:{n:'olie',sp:'olie',vl:1}};
let zSt={on:['water']};
function labDeeltjes(ui){
  ui.innerHTML=`<div><div class="small">Welke stoffen doe je in het bakje?</div><div class="opts" id="zst">${Object.entries(DST).map(([k,d])=>`<button class="opt" data-k="${k}" aria-pressed="${zSt.on.includes(k)}">${d.n}</button>`).join('')}</div></div><div class="fb" id="zfb"></div>`;
  const show=()=>{ const on=zSt.on, liq=on.filter(k=>DST[k].vl&&k!=='olie'), hasW=on.includes('water');
    if(!on.length){ showView({html:'<canvas class="pcan" role="img" aria-label="Deeltjesmodel" aria-describedby="caption"></canvas>',cap:cap('Het bakje is leeg.')}); fbSet($('#zfb'),'','Kies minstens één stof.'); return; }
    const anyLiq=on.some(k=>DST[k].vl), G=[];
    on.forEach(k=>{ const d=DST[k];
      if(k==='olie'&&(hasW||on.includes('alcohol'))) G.push({sp:'druppel',n:3,mode:'drop'});
      else if(k==='olie') G.push({sp:'olie',n:20,mode:'liquid'});
      else if(k==='krijt') G.push(anyLiq?{sp:'krijt',n:3,mode:'cluster'}:{sp:'krijt',n:16,mode:'solid'});
      else if(!d.vl&&!anyLiq) G.push({sp:d.sp,n:20,mode:'solid'});
      else G.push({sp:d.sp,n:d.vl?Math.round(22/Math.max(1,liq.length)):5,mode:'liquid'}); });
    const het=on.length>1&&(on.includes('krijt')||(on.includes('olie')&&on.length>1)), n=on.length;
    const bij=cap(on.map(k=>DST[k].n).join(' + '), stoffenOnderbouwBeeld()?'Je ziet links hoe het monster eruitziet en rechts hetzelfde monster in het deeltjesmodel.':'');
    if(stoffenOnderbouwBeeld()){
      const look=on.includes('krijt')&&anyLiq?{...LOOK.krijt,lumps:'#d6c6b6'}:on.includes('olie')&&n>1?{...LOOK.emulsie,drops:'#d8a747'}:on.includes('olie')?{liquid:'#edcc72',clear:true}:on.includes('kleur')?LOOK.limonade:LOOK.water;
      const beeld=anyLiq?vBeaker(look,G,bij,{fill:.9,s:10,dense:.2,settle:0})
        :{...vBox(G,{fill:0,s:10,settle:0},bij),html:`<div class="ob-macro-model"><div class="svgwrap">${jarSVG(on.includes('krijt')?'#e1ddc8':'#e9edf0','vast',{w:120})}</div><canvas class="pcan" role="img" aria-label="Deeltjesmodel"></canvas></div>`};
      showView(beeld);
    }else showView(vBox(G,{fill:anyLiq?.9:0,s:10,dense:anyLiq?.2:0,settle:0},cap(on.map(k=>DST[k].n).join(' + '))));
    fbSet($('#zfb'),'good',n===1?`<b>Zuivere stof.</b> Er zit maar één soort moleculen in het bakje.`:`<b>Mengsel</b> van ${n} stoffen: ${n} soorten deeltjes. <b>${het?'Heterogeen':'Homogeen'}</b>: ${het?'de deeltjes zitten in klontjes of druppels.':'de deeltjes zijn perfect verdeeld.'}${!anyLiq?' (Twee vaste stoffen door elkaar: ook een mengsel.)':''}`); };
  ui.querySelectorAll('#zst .opt').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; zSt.on=zSt.on.includes(k)?zSt.on.filter(x=>x!==k):[...zSt.on,k]; b.setAttribute('aria-pressed',zSt.on.includes(k)); show(); });
  show();
}

/* ---------- capillaire werking ---------- */
let cSt={liq:'water',d:2};
function labCap(ui){
  ui.innerHTML=`<div><div class="small">Vloeistof</div>${segHTML('cliq',[['water','water'],['kwik','kwik']],cSt.liq)}</div>
   <div class="sliders"><label>Diameter van het buisje: <b id="cd"></b><input type="range" id="cdi" min="0.5" max="5" step="0.1" value="${cSt.d}"></label></div><div class="fb good" id="cfb"></div>`;
  const upd=()=>{ $('#cd').textContent=nl(cSt.d,1)+' mm'; showView(vSVG(capSVG(cSt.d,cSt.liq),cap(cSt.liq==='water'?'Water: veel adhesie met glas → het stijgt.':'Kwik: veel cohesie → het zakt en krijgt een bolle rand.')));
    $('#cfb').innerHTML=cSt.liq==='water'?`Hoe dunner het buisje, hoe hoger het water stijgt. <span class="small">Adhesie trekt het water langs het glas omhoog, cohesie trekt de rest mee.</span>`:`Kwik trekt zich terug van het glas: hoe dunner het buisje, hoe lager. <span class="small">De cohesie is groter dan de adhesie.</span>`; };
  wireSeg('cliq',v=>{ cSt.liq=v; upd(); }); $('#cdi').oninput=e=>{ cSt.d=+e.target.value; upd(); }; upd();
}

/* ---------- eenheden omrekenen ---------- */
let uSt={kind:'massa',v:2.5,from:'kg',to:'g',tien:false};
function labEenheden(ui){
  const U=uSt.kind==='massa'?['t','kg','g','mg']:['m³','dm³','L','cm³','mL'], F=uSt.kind==='massa'?MF:Object.assign({},VF,{L:1e3,'dm³':1e3});
  if(!U.includes(uSt.from)) uSt.from=U[1]; if(!U.includes(uSt.to)) uSt.to=U[2];
  ui.innerHTML=`<div>${segHTML('ukind',[['massa','massa'],['volume','volume']],uSt.kind)}</div>
   <div class="inrow2"><label class="nf"><input class="nin" id="uv" inputmode="decimal" value="${nl(uSt.v)}" style="width:7em" aria-label="getal"></label>
   <select id="ufrom" aria-label="van">${U.map(u=>`<option ${u===uSt.from?'selected':''}>${u}</option>`).join('')}</select><span>→</span>
   <select id="uto" aria-label="naar">${U.map(u=>`<option ${u===uSt.to?'selected':''}>${u}</option>`).join('')}</select></div>
   ${uSt.kind==='massa'?`<label class="chk"><input type="checkbox" id="utien" ${uSt.tien?'checked':''}> laat de stapjes van × 10 zien (kg tot mg)</label>`:''}<div class="fb good" id="ufb"></div>`;
  const upd=()=>{ const v=num($('#uv').value); const fac=F[uSt.from]/F[uSt.to];
    const svg=uSt.tien&&uSt.kind==='massa'&&uSt.from!=='t'&&uSt.to!=='t'?ladder10SVG('massa',{from:uSt.from,to:uSt.to}):ladderSVG(uSt.kind,uSt.from,uSt.to);
    const op=fac>=1?`× ${nl(fac)}`:`: ${nl(1/fac)}`, res=Number.isFinite(v)?v*fac:NaN;
    showView({html:`<div class="svgwrap">${svg}</div>`,cap:`<div class="vboard"><div class="cline new">${Number.isFinite(v)?`${nl(v)} ${uSt.from} ${op} = <b>${nl(+res.toPrecision(6))} ${uSt.to}</b>`:'Typ een getal.'}</div></div>${cap(fac===1?'Dezelfde grootte: 1 mL = 1 cm³ en 1 L = 1 dm³.':fac>1?'Naar een kleinere eenheid: het getal wordt groter.':'Naar een grotere eenheid: het getal wordt kleiner.')}`});
    $('#ufb').innerHTML=Number.isFinite(v)?`${nl(v)} ${uSt.from} = <b>${nl(+res.toPrecision(6))} ${uSt.to}</b>`:'Typ een getal.'; uSt.v=Number.isFinite(v)?v:uSt.v; };
  wireSeg('ukind',k=>{ uSt.kind=k; uSt.from=k==='massa'?'kg':'L'; uSt.to=k==='massa'?'g':'mL'; labEenheden(ui); });
  $('#uv').oninput=upd; $('#ufrom').onchange=e=>{ uSt.from=e.target.value; upd(); }; $('#uto').onchange=e=>{ uSt.to=e.target.value; upd(); };
  if($('#utien')) $('#utien').onchange=e=>{ uSt.tien=e.target.checked; upd(); };
  upd();
}

/* ---------- percentage: zelf mengen ---------- */
let pSt={kind:'massa',a:25,b:225};
function labProcent(ui){
  const M=pSt.kind==='massa', u=M?'g':'mL', s=M?'suiker':'siroop';
  ui.innerHTML=`<div>${segHTML('pkind',[['massa','massapercentage'],['volume','volumepercentage']],pSt.kind)}</div>
   <div class="sliders"><label>${s}: <b id="pa"></b><input type="range" id="pai" min="0" max="100" step="1" value="${pSt.a}"></label>
   <label>water: <b id="pb"></b><input type="range" id="pbi" min="20" max="500" step="5" value="${pSt.b}"></label></div><div class="fb good" id="pfb"></div>`;
  const upd=()=>{ const tot=pSt.a+pSt.b, p=tot?pSt.a/tot*100:0;
    $('#pa').textContent=pSt.a+' '+u; $('#pb').textContent=pSt.b+' '+u;
    const look=M?{liquid:`rgba(240,230,200,${(.3+p/60).toFixed(2)})`,clear:true}:{liquid:`rgba(226,71,90,${(.15+p/40).toFixed(2)})`,clear:true};
    showView({html:`<div class="svgwrap">${beakerSVG(look)}</div>`,cap:`${pctBar(p,`${nl(p,1)}% ${s}`,M?'#b5651d':'#e2475a')}<div class="vboard"><div class="cline">${M?'massa':'volume'} mengsel = ${pSt.a} + ${pSt.b} = ${tot} ${u}</div><div class="cline new">${M?'massa':'volume'}% = ${pSt.a} : ${tot} × 100% = <b>${nl(p,1)}%</b></div></div>`});
    $('#pfb').innerHTML=`Deel de ${s} door het <b>hele</b> mengsel (${s} + water), niet door het water alleen.`; };
  wireSeg('pkind',k=>{ pSt.kind=k; labProcent(ui); });
  $('#pai').oninput=e=>{ pSt.a=+e.target.value; upd(); }; $('#pbi').oninput=e=>{ pSt.b=+e.target.value; upd(); };
  upd();
}

/* ---------- veilig werken: brander en chemiekaarten ---------- */
let vwSt={mode:'brander',l:0,k:0};
function labVeilig(ui){
  ui.innerHTML=`<div>${segHTML('vwm',[['brander','De brander'],['kaart','Chemiekaarten']],vwSt.mode)}</div><div id="vwsub" style="display:grid;gap:12px"></div>`;
  wireSeg('vwm',v=>{ vwSt.mode=v; labVeilig(ui); });
  const sub=$('#vwsub');
  if(vwSt.mode==='kaart'){
    sub.innerHTML=`<div><div class="small" id="lbl-vwk">Stof</div><select id="vwk" aria-labelledby="lbl-vwk">${KAART.map((K,i)=>`<option value="${i}" ${i===vwSt.k?'selected':''}>${esc(K.n)}</option>`).join('')}</select></div><div class="fb good" id="vwfb"></div>`;
    const show=()=>{ const K=KAART[vwSt.k]; showView({html:kaartHTML(K),cls:'scrollview',cap:cap('Lees de kaart: welke gevaren, en wat doe je bij een ongeluk?')}); $('#vwfb').innerHTML=`<b>${cap1(K.n)}</b> is ${K.sym.map(x=>SYM[x].n).join(' en ')}. ${K.sym.map(x=>SYM[x].b).join(' ')}`; };
    $('#vwk').onchange=e=>{ vwSt.k=+e.target.value; show(); }; show(); return; }
  sub.innerHTML=`<div class="sliders"><label>Luchttoevoer: <b id="vwl"></b><input type="range" id="vwli" min="0" max="1" step="0.01" value="${vwSt.l}"></label></div><div class="fb good" id="vwfb"></div>`;
  let raf=null; showView({html:'<div class="svgwrap wa"></div>',cap:cap('Draai aan de luchtregeling.'),after:el=>{ const box=el.querySelector('.wa'); const tick=()=>{ if(!box.isConnected) return; box.innerHTML=branderSVG(vwSt.l,window.OefenlabAnimatie.now()/1000); if(!reduced) window.OefenlabAnimatie.timeout(()=>window.OefenlabAnimatie.frame(tick),90); }; tick(); }});
  const upd=()=>{ const k=vlamSoort(vwSt.l), V=VLAM[k]; $('#vwl').textContent=vwSt.l<.25?'dicht':vwSt.l<.75?'half open':'helemaal open'; $('#vwfb').innerHTML=`<b>${cap1(V.n)}</b>: ${V.eig}. Gebruik: ${V.gebruik}.`; };
  $('#vwli').oninput=e=>{ vwSt.l=+e.target.value; upd(); }; upd();
}

/* ---------- reactie of niet? ---------- */
let prSt={k:'ijs'};
function labProef(ui){
  ui.innerHTML=`<div><div class="small">Kies een proefje</div><div class="opts" id="prk">${Object.entries(PROEF).map(([k,P])=>`<button class="opt" data-k="${k}" aria-pressed="${k===prSt.k}">${P.n}</button>`).join('')}</div></div>
    <div class="actions"><button class="btn" id="prgo" type="button">▶ Doe de proef</button></div><div id="prq"></div><div class="fb" id="prfb"></div>`;
  const P=()=>PROEF[prSt.k];
  const still=()=>{ showView(vSVG(proefSVG(prSt.k,0),cap('Voorspel: ontstaat er een nieuwe stof?'))); $('#prq').innerHTML=''; fbSet($('#prfb'),'',''); };
  ui.querySelectorAll('#prk .opt').forEach(b=>b.onclick=()=>{ prSt.k=b.dataset.k; ui.querySelectorAll('#prk .opt').forEach(x=>x.setAttribute('aria-pressed',x===b)); still(); });
  $('#prgo').onclick=()=>{ showView(vAnim(t=>proefSVG(prSt.k,t),4500,cap(P().obs)));
    $('#prq').innerHTML=`<div class="small">Wat denk jij?</div><div class="opts"><button class="opt" data-r="1">reactie</button><button class="opt" data-r="0">geen reactie</button></div>`;
    $('#prq').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.r===P().r; fbSet($('#prfb'),ok?'good':'bad',`<b>${ok?'Goed!':'Niet goed.'}</b> ${P().r?'Het is een reactie.':'Het is geen reactie.'} ${P().why}${P().schema?`<br><span class="small">Reactieschema: ${P().schema}</span>`:''}`); }); };
  still();
}
