/* Grote losse handvatten en fijnregeling naar de actuele Krachten tekenen-app.
   Alleen leerlingstaat bewaren; geen snap naar of correctie met het model. */
(()=>{
'use strict';
const K=window.ToetslabKrachten,E=K.esc,$=s=>document.querySelector(s),copy=v=>v==null?null:JSON.parse(JSON.stringify(v));
const inp=(id,label,value,done)=>`<label class="fy-invoer">${E(label)}<input id="${id}" class="ol-input" value="${E(value??'')}" maxlength="180" inputmode="text" autocomplete="off" spellcheck="false" ${done?'disabled':''}></label>`;
function setup(type,render,score,good,show){RENDER[type]=render;SCORE[type]=score;TOETSLAB.vraagtypen[type]={goed:good,antwoord:show};}
setup('fysica-getal',(q,el,v,set,done)=>{
 el.innerHTML=inp('fy-getal',`Antwoord (${q.eenheid})`,v,done)+'<p class="ol-muted small">Komma, punt en breuken mogen. Je mag ook een gelijkwaardige eenheid typen. Gebruik geen duizendtalscheiding.</p>';
 const read=()=>$('#fy-getal').value.trim()||null;COLLECT['fysica-getal']=read;$('#fy-getal').oninput=()=>set(read());$('#fy-getal').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();($('#chk')||$('#next'))?.click();}};
},K.scoreGetal,q=>E(q.model),(q,v)=>E(v));
setup('fysica-velden',(q,el,v,set,done)=>{
 el.innerHTML=q.velden.map((f,i)=>inp('fy-veld'+i,`${f.label} (${f.eenheid})`,v?.waarden?.[i],done)).join('');
 const read=()=>{const waarden=q.velden.map((_,i)=>$('#fy-veld'+i).value);return waarden.some(x=>x.trim())?{waarden}:null;};COLLECT['fysica-velden']=read;el.querySelectorAll('input').forEach(e=>e.oninput=()=>set(read()));
},K.scoreVelden,q=>E(q.model),(q,v)=>q.velden.map((f,i)=>E(f.label)+': '+E(v?.waarden?.[i]||'…')).join('; '));
setup('kracht-vector',(q,el,v,set,done)=>{
 el.innerHTML='<p>Rechts en omhoog zijn positief. Links en omlaag zijn negatief. Een nulvector is (0; 0); die heeft geen richting.</p>'+['Horizontale component (N)','Verticale component (N)'].map((f,i)=>inp('fy-component'+i,f,v?.componenten?.[i],done)).join('');
 const read=()=>{const componenten=[0,1].map(i=>$('#fy-component'+i).value);return componenten.some(x=>x.trim())?{componenten}:null;};COLLECT['kracht-vector']=read;el.querySelectorAll('input').forEach(e=>e.oninput=()=>set(read()));
},K.scoreVector,q=>E(q.model),(q,v)=>'('+[0,1].map(i=>E(v?.componenten?.[i]||'…')).join('; ')+') N');
function interactive(pijl){return (q,el,v,set,done)=>{
 const ids=pijl?['begin','eind']:['punt'],history=[];let mode=ids[0],active=null,zoom=1;
 let state=Object.fromEntries(ids.map(id=>[id,[String(v?.[id]?.[0]??''),String(v?.[id]?.[1]??'')]]));
 const read=()=>ids.some(id=>state[id].some(s=>String(s).trim()))?copy(state):null;
 const parsed=()=>{const ps=ids.map(id=>K.leesPunt(state[id]));return ps.every(K.inVeld)?Object.fromEntries(ids.map((id,i)=>[id,ps[i]])):null;};
 const fallback=()=>pijl?{begin:[2,8],eind:[4,8]}:{punt:[2,8]};
 const snapshot=()=>{history.push(read());if(history.length>40)history.shift();};
 el.innerHTML=`<p id="fy-tip" class="ol-muted small">${pijl?'Kies begin of pijlpunt en tik in het werkvlak. Sleep het vierkante beginhandvat om de hele pijl te verplaatsen. Sleep het ronde handvat om te draaien en langer of korter te maken.':'Tik op het aangrijpingspunt of verplaats het ronde handvat.'} Je kunt ook alle coördinaten invullen. Het halve rooster en de cijfers zijn model-cm; een schermcentimeter kan afwijken.</p><p class="ol-muted small">${pijl?(q.vrij?'De vrije vector mag je verschuiven. ':'Het begin mag maximaal 0,2 model-cm van het modelpunt liggen. ')+'Marge voor de richting én zin: 4°. Voor de lengte: 0,1 model-cm.':'Je mag maximaal 0,2 model-cm van het modelpunt afwijken.'}</p><label class="fy-zoom">Werkvlak <select id="fy-zoom"><option value="1">Normaal</option><option value="1.5">Vergroot 150%</option><option value="2">Vergroot 200%</option></select></label><div class="fy-pan" id="fy-pan">${K.plot(q).slice(4).replace('</svg>','<g id="fy-mark"></g><g id="fy-grips"><path id="fy-leider0" class="fy-leider"/><path id="fy-leider1" class="fy-leider"/><rect id="fy-begin" class="fy-grip"/><circle id="fy-punt" class="fy-grip"/></g></svg>')}</div><div class="fy-tools">${ids.map(id=>`<button type="button" class="ol-btn-ghost" data-fy-mode="${id}" aria-pressed="${mode===id}" ${done?'disabled':''}>${id==='begin'?'Begin kiezen':pijl?'Pijlpunt kiezen':'Punt kiezen'}</button>`).join('')}</div><div class="fy-coords">${ids.map(id=>`<fieldset><legend>${id==='begin'?'Begin':pijl?'Pijlpunt':'Punt'}</legend>${[0,1].map(i=>inp('fy-'+id+i,(i?'y':'x')+' (cm)',state[id][i],done)).join('')}</fieldset>`).join('')}</div>${pijl?'<p class="ol-muted small" id="fy-keytip">Toetsenbord: beginhandvat met pijltjes verplaatsen. Rond handvat: links/rechts draait 1°, omhoog/omlaag verandert lengte 0,1 cm. Shift maakt de stap vijf keer groter.</p><div class="fy-tools">'+[['draai-l','Draai +1°'],['draai-r','Draai −1°'],['langer','Lengte +0,1 cm'],['korter','Lengte −0,1 cm']].map(([id,t])=>`<button type="button" class="ol-btn-ghost" data-fy-fijn="${id}" ${done?'disabled':''}>${t}</button>`).join('')+'</div>':'<p class="ol-muted small">Op het handvat verplaatsen de pijltjes het punt met 0,1 cm; met Shift met 0,5 cm.</p>'}<div class="fy-tools"><button id="fy-undo" type="button" class="ol-btn-ghost" ${done?'disabled':''}>Ongedaan maken</button><button id="fy-reset" type="button" class="ol-btn-ghost" ${done?'disabled':''}>Wis ${pijl?'pijl':'punt'}</button></div><p id="fy-status" role="status" class="ol-muted small"></p>`;
 const svg=el.querySelector('.fy-plot'),pan=$('#fy-pan'),grips=$('#fy-grips'),begin=$('#fy-begin'),tip=$('#fy-punt');
 const changeMode=id=>{mode=id;el.querySelectorAll('[data-fy-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fyMode===id));};
 const round=x=>Math.round(x*1e6)/1e6,limit=x=>Math.max(0,x);
 const fields=()=>{for(const id of ids)for(let i=0;i<2;i++)$('#fy-'+id+i).value=state[id][i];};
 const publish=p=>{state=Object.fromEntries(ids.map(id=>[id,p[id].map(x=>String(round(x)).replace('.',','))]));fields();set(read());draw();};
 const pos=ev=>{const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());return [K.project.x(p.x),K.project.y(p.y)];};
 const clamp=p=>[Math.max(0,Math.min(12,p[0])),Math.max(0,Math.min(10,p[1]))];
 function draw(){
   const p=parsed(),show=p||fallback();$('#fy-mark').innerHTML=p?(pijl?K.pijlSVG(p.begin,p.eind):`<circle cx="${K.project.X(p.punt[0])}" cy="${K.project.Y(p.punt[1])}" r="6" class="fy-leerlingpunt"/>`):'';
   const sc=svg.getBoundingClientRect().width/480||1,r=22/sc,margin=24/sc;
   const anchors=pijl?[show.begin,show.eind]:[show.punt],nodes=pijl?[begin,tip]:[tip];
   begin.style.display=pijl?'':'none';$('#fy-leider1').style.display=pijl?'':'none';
   const points=anchors.map((p,i)=>{const other=pijl?(i?show.begin:show.eind):[p[0]+1,p[1]],dx=other[0]-p[0],dy=other[1]-p[1],len=Math.hypot(dx,dy)||1,off=48/sc;return [Math.max(margin,Math.min(480-margin,K.project.X(p[0])+dy/len*off)),Math.max(margin,Math.min(400-margin,K.project.Y(p[1])+dx/len*off))];});
   if(points.length===2&&Math.hypot(points[0][0]-points[1][0],points[0][1]-points[1][1])*sc<50)points[1][1]=Math.max(margin,Math.min(400-margin,points[0][1]+55/sc));
   nodes.forEach((node,i)=>{const [x,y]=points[i],a=anchors[i];if(node===begin){node.setAttribute('x',x-r);node.setAttribute('y',y-r);node.setAttribute('width',r*2);node.setAttribute('height',r*2);}else{node.setAttribute('cx',x);node.setAttribute('cy',y);node.setAttribute('r',r);}const leader=$('#fy-leider'+i);leader.setAttribute('d',`M${K.project.X(a[0])} ${K.project.Y(a[1])}L${x} ${y}`);});
   grips.style.display=done?'none':'';
   $('#fy-undo').disabled=done||!history.length;
   if(p){const txt=pijl?`Jouw pijl: lengte ${K.f(K.afstand(p.begin,p.eind))} cm; kracht ${K.f(K.afstand(p.begin,p.eind)*q.schaal)} N; hoek ${K.f(K.hoek(p.eind.map((x,i)=>x-p.begin[i])))}°.`:`Jouw punt: (${K.f(p.punt[0])}; ${K.f(p.punt[1])}) cm.`;$('#fy-status').textContent=txt;}else $('#fy-status').textContent=read()?'Vul geldige coördinaten binnen het werkvlak in.':'Nog geen antwoord. De handvatten staan op een vaste parkeerplek.';
 }
 function translate(p,delta){if(!pijl){p.punt=clamp(p.punt.map((x,i)=>x+delta[i]));return p;}const min=[0,1].map(i=>Math.min(p.begin[i],p.eind[i])),max=[0,1].map(i=>Math.max(p.begin[i],p.eind[i]));delta=delta.map((d,i)=>Math.max(-min[i],Math.min((i?10:12)-max[i],d)));for(const id of ids)p[id]=p[id].map((x,i)=>x+delta[i]);return p;}
 function fine(action,large=false){const p=parsed()||fallback(),d=p.eind.map((x,i)=>x-p.begin[i]),a=K.hoek(d),l=K.len(d),step=large?5:1;let angle=a,length=l;
   if(action==='draai-l')angle+=step;if(action==='draai-r')angle-=step;if(action==='langer')length+=.1*step;if(action==='korter')length=Math.max(.1,length-.1*step);
   p.eind=[p.begin[0]+length*Math.cos(K.rad(angle)),p.begin[1]+length*Math.sin(K.rad(angle))];if(!K.inVeld(p.eind)){ $('#fy-status').textContent='Deze stap zou buiten het werkvlak vallen. Verplaats eerst het begin.';return;}snapshot();publish(p);
 }
 function stop(){if(!active)return;const {node,id,move,up}=active;active=null;node.removeEventListener('pointermove',move);for(const t of ['pointerup','pointercancel','lostpointercapture'])node.removeEventListener(t,up);if(node.hasPointerCapture(id))node.releasePointerCapture(id);}
 const cleanup=()=>{stop();window.removeEventListener('blur',stop);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',hidden);if(TOETSLAB.ruimInvoerOp===cleanup)TOETSLAB.ruimInvoerOp=null;};
 const resize=()=>{svg.style.width=pan.clientWidth*zoom+'px';draw();},hidden=()=>{if(document.hidden)stop();};
 if(!done){
  for(const [node,id] of (pijl?[[begin,'begin'],[tip,'eind']]:[[tip,'punt']])){
   node.setAttribute('tabindex','0');node.setAttribute('role','button');node.setAttribute('aria-label',id==='begin'?'Verplaats begin en hele pijl':pijl?'Draai en verleng de pijl':'Verplaats het aangrijpingspunt');node.setAttribute('aria-describedby',pijl?'fy-tip fy-keytip':'fy-tip');
   node.onpointerdown=ev=>{if(ev.button!==0||!ev.isPrimary||active)return;ev.preventDefault();node.focus({preventScroll:true});const start=pos(ev),original=parsed()||fallback();let moved=false;
    const move=e=>{if(e.pointerId!==ev.pointerId)return;if(!moved&&Math.hypot(e.clientX-ev.clientX,e.clientY-ev.clientY)<3)return;if(!moved){snapshot();moved=true;}e.preventDefault();const at=pos(e),p=copy(original),delta=at.map((x,i)=>x-start[i]);if(id==='begin'||!pijl)publish(translate(p,delta));else {p.eind=clamp(original.eind.map((x,i)=>x+delta[i]));publish(p);}};
    const up=e=>{if(e&&e.pointerId!==ev.pointerId)return;if(e?.type==='pointerup')move(e);stop();};active={node,id:ev.pointerId,move,up};node.addEventListener('pointermove',move);for(const t of ['pointerup','pointercancel','lostpointercapture'])node.addEventListener(t,up);try{node.setPointerCapture(ev.pointerId)}catch(e){stop();}
   };
   node.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(pijl&&id==='eind'){fine({ArrowLeft:'draai-l',ArrowRight:'draai-r',ArrowUp:'langer',ArrowDown:'korter'}[e.key],e.shiftKey);return;}const step=e.shiftKey?.5:.1,delta={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,step],ArrowDown:[0,-step]}[e.key];snapshot();publish(translate(parsed()||fallback(),delta));};
  }
  svg.onclick=ev=>{if(ev.target.closest('#fy-grips'))return;const at=clamp(pos(ev)).map(x=>Math.round(x*10)/10),p=parsed()||fallback();snapshot();if(!pijl)p.punt=at;else if(mode==='begin'){translate(p,at.map((x,i)=>x-p.begin[i]));changeMode('eind');}else p.eind=at;publish(p);};
  svg.addEventListener('touchstart',e=>{if(e.target.closest('.fy-grip'))e.preventDefault();},{passive:false});
  el.querySelectorAll('input').forEach(input=>input.oninput=()=>{snapshot();for(const id of ids)for(let i=0;i<2;i++)state[id][i]=$('#fy-'+id+i).value;set(read());draw();});
  el.querySelectorAll('[data-fy-mode]').forEach(b=>b.onclick=()=>changeMode(b.dataset.fyMode));el.querySelectorAll('[data-fy-fijn]').forEach(b=>b.onclick=()=>fine(b.dataset.fyFijn));
  $('#fy-undo').onclick=()=>{stop();if(!history.length)return;const old=history.pop();state=Object.fromEntries(ids.map(id=>[id,old?.[id]?.slice()||['','']]));fields();set(read());draw();};
  $('#fy-reset').onclick=()=>{stop();snapshot();state=Object.fromEntries(ids.map(id=>[id,['','']]));changeMode(ids[0]);fields();set(null);draw();};
  window.addEventListener('blur',stop);document.addEventListener('visibilitychange',hidden);
 }
 $('#fy-zoom').onchange=ev=>{stop();zoom=Number(ev.target.value);resize();};window.addEventListener('resize',resize);TOETSLAB.ruimInvoerOp=cleanup;
 COLLECT[pijl?'kracht-pijl':'kracht-punt']=read;resize();
};}
const show=(q,v)=>{const a=v?.begin?{begin:K.leesPunt(v.begin),eind:K.leesPunt(v.eind)}:{punt:K.leesPunt(v?.punt)};const valid=a.begin?K.inVeld(a.begin)&&K.inVeld(a.eind):K.inVeld(a.punt);return E(v?Object.entries(v).map(([k,p])=>k+': ('+p.join('; ')+')').join('; '):'Niet ingevuld')+(valid?K.plot(q,{antwoord:a}).slice(4):'');};
setup('kracht-punt',interactive(false),K.scorePunt,q=>E(q.model)+K.plot(q,{antwoord:q.a,model:true}).slice(4),show);
setup('kracht-pijl',interactive(true),K.scorePijl,q=>E(q.model)+K.plot(q,{antwoord:q.a,model:true}).slice(4),show);
})();
