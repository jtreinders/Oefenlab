/* Eigen Toetslab-renderers voor gegevens die in de lesapp custom stappen waren.
   De preview bevat alleen de werkelijke leerlingpunten; nooit correcties/snap
   naar het model. Het halve rooster en coördinaatinvoer zijn gelijkwaardig. */
(()=>{
'use strict';
const A=window.ToetslabAlgebra,E=A.esc,$=s=>document.querySelector(s),num=s=>A.number(String(s??'')),fmt=s=>A.fmt(num(s));
const dims={W:440,H:330,ml:48,mr:22,mt:22,mb:46};
function projection(g){const {W,H,ml,mr,mt,mb}=dims;return {X:x=>ml+(x-g.x0)/(g.x1-g.x0)*(W-ml-mr),Y:y=>H-mb-(y-g.y0)/(g.y1-g.y0)*(H-mt-mb),ix:x=>g.x0+(x-ml)/(W-ml-mr)*(g.x1-g.x0),iy:y=>g.y0+(H-mb-y)/(H-mt-mb)*(g.y1-g.y0)};}
function clipped(g,a,b){if(!Number.isFinite(a)||!Number.isFinite(b))return null;let lo=g.x0,hi=g.x1;if(a===0){if(b<g.y0||b>g.y1)return null;}else{const t=[(g.y0-b)/a,(g.y1-b)/a].sort((x,y)=>x-y);lo=Math.max(lo,t[0]);hi=Math.min(hi,t[1]);}return hi>lo?[[lo,a*lo+b],[hi,a*hi+b]]:null;}
A.plot=(g,{lijnen=[],punten=[],cursor=null,labelX='x',labelY='y'}={})=>{
  const {W,H,ml,mr,mt,mb}=dims,{X,Y}=projection(g),axesX=g.y0<=0&&g.y1>=0?Y(0):H-mb,axesY=g.x0<=0&&g.x1>=0?X(0):ml;
  let s=`<svg class="alg-plot" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Assenstelsel. Horizontaal ${E(labelX)} van ${g.x0} tot ${g.x1}; verticaal ${E(labelY)} van ${g.y0} tot ${g.y1}."><title>Assenstelsel bij de opdracht</title>`;
  for(let x=Math.ceil(g.x0/g.xstap)*g.xstap;x<=g.x1+1e-9;x+=g.xstap)s+=`<line x1="${X(x)}" x2="${X(x)}" y1="${mt}" y2="${H-mb}" class="alg-grid"/><text x="${X(x)}" y="${H-mb+22}" text-anchor="middle">${E(fmt(x))}</text>`;
  for(let y=Math.ceil(g.y0/g.ystap)*g.ystap;y<=g.y1+1e-9;y+=g.ystap)s+=`<line x1="${ml}" x2="${W-mr}" y1="${Y(y)}" y2="${Y(y)}" class="alg-grid"/><text x="${ml-8}" y="${Y(y)+5}" text-anchor="end">${E(fmt(y))}</text>`;
  s+=`<path d="M${ml} ${axesX}H${W-mr}M${axesY} ${mt}V${H-mb}" class="alg-axis"/><text x="${W-mr}" y="${H-10}" text-anchor="end">${E(labelX)} →</text><text x="${ml}" y="21">↑ ${E(labelY)}</text>`;
  lijnen.forEach(([a,b],i)=>{const c=clipped(g,a,b);if(c)s+=`<path d="M${X(c[0][0])} ${Y(c[0][1])}L${X(c[1][0])} ${Y(c[1][1])}" fill="none" stroke="${i?'var(--ol-ink)':'var(--vak)'}" stroke-width="3" ${i?'stroke-dasharray="8 4"':''}/>`;});
  punten.forEach((p,i)=>{if(p&&p.every(Number.isFinite)&&p[0]>=g.x0&&p[0]<=g.x1&&p[1]>=g.y0&&p[1]<=g.y1)s+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="var(--vak)"/><text x="${Math.min(W-mr-18,X(p[0])+10)}" y="${Math.max(mt+16,Y(p[1])-10)}">P${i+1}</text>`;});
  if(cursor)s+=`<path d="M${X(cursor.x)-7} ${Y(cursor.y)}h14M${X(cursor.x)} ${Y(cursor.y)-7}v14" stroke="var(--ol-ink)" stroke-width="2"/>`;
  return 'svg:'+s+'</svg>';
};
const inp=(id,label,value,done)=>`<label>${E(label)}<input class="ol-input alg-input" id="${id}" value="${E(value??'')}" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="160" ${done?'disabled':''}></label>`;
function setup(type,render,score,good,show){RENDER[type]=render;SCORE[type]=score;TOETSLAB.vraagtypen[type]={goed:good,antwoord:show};}
setup('getal-exact',(q,el,v,set,done)=>{
  el.innerHTML=inp('alg-antwoord',`${q.variabele} =${q.eenheid?' ('+q.eenheid+')':''}`,v,done)+'<p class="ol-muted small">Geef een exact antwoord. Een breuk, zoals 7/3 of 2 1/3, mag ook. Komma en punt mogen allebei.</p>';
  const read=()=>$('#alg-antwoord').value.trim()||null;COLLECT['getal-exact']=read;$('#alg-antwoord').oninput=()=>set(read());
  $('#alg-antwoord').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();($('#chk')||$('#next'))?.click();}};
},A.beoordeelExact,q=>`${E(q.variabele)} = ${E(fmt(q.a))} ${E(q.eenheid||'')}`,(q,v)=>E(v));
setup('vergelijking-stappen',(q,el,v,set,done)=>{
  v=v&&typeof v==='object'?v:{};
  el.innerHTML=`<label for="alg-stappen">Jouw vergelijkingen, één per regel</label><textarea id="alg-stappen" class="ol-input alg-stappen" rows="4" maxlength="2000" spellcheck="false" ${done?'disabled':''}>${E(v.stappen||'')}</textarea><p class="ol-muted small">Gebruik =, haakjes en eventueel * of /. Bijvoorbeeld 3(x + 2) = 21. Geldige andere routes mogen.</p>`+inp('alg-eind',`${q.variabele} =${q.eenheid?' ('+q.eenheid+')':''}`,v.antwoord,done);
  const read=()=>{const stappen=$('#alg-stappen').value,antwoord=$('#alg-eind').value;return stappen.trim()||antwoord.trim()?{stappen,antwoord}:null;};
  COLLECT['vergelijking-stappen']=read;for(const id of ['#alg-stappen','#alg-eind'])$(id).oninput=()=>set(read());
},A.beoordeelStappen,q=>q.stappenModel.map(E).join(' → '),(q,v)=>`${E(v?.stappen||'Geen regels')}<br>${E(q.variabele)} = ${E(v?.antwoord||'…')}`);
setup('tabel',(q,el,v,set,done)=>{
  const values=Array.isArray(v?.cellen)?v.cellen:[];
  el.innerHTML=`<table class="alg-table"><caption>Tabel bij de formule</caption><tr><th scope="row">${E(q.variabele)}</th>${q.xs.map(x=>`<th scope="col">${E(fmt(x))}</th>`).join('')}</tr><tr><th scope="row">${E(q.labelY||'y')}</th>${q.xs.map((x,i)=>`<td><input class="ol-input" data-cel="${i}" aria-label="${E(q.labelY||'y')} bij ${E(q.variabele)} = ${E(fmt(x))}" value="${E(values[i]||'')}" maxlength="160" inputmode="text" autocomplete="off" ${done?'disabled':''}></td>`).join('')}</tr></table><p class="ol-muted small">Vul alle open cellen in. Gelijkwaardige breuken of decimalen zijn goed.</p>`;
  const read=()=>{const cellen=[...el.querySelectorAll('[data-cel]')].map(e=>e.value);return cellen.some(x=>x.trim())?{cellen}:null;};COLLECT.tabel=read;
  el.querySelectorAll('[data-cel]').forEach(e=>e.oninput=()=>set(read()));
},A.beoordeelTabel,q=>q.xs.map((x,i)=>`${E(fmt(x))} → ${E(fmt(q.a[i]))}`).join('; '),(q,v)=>q.xs.map((x,i)=>`${E(fmt(x))} → ${E(v?.cellen?.[i]||'…')}`).join('; '));
function graphPoints(v){return [0,1].map(i=>{const p=v?.punten?.[i],x=num(p?.x),y=num(p?.y);return x&&y?[A.value(x),A.value(y)]:null;});}
function studentLine(ps){if(!ps[0]||!ps[1]||ps[0][0]===ps[1][0])return [];const a=(ps[1][1]-ps[0][1])/(ps[1][0]-ps[0][0]);return [[a,ps[0][1]-a*ps[0][0]]];}
setup('grafiek',(q,el,v,set,done)=>{
  const points=[0,1].map(i=>({x:v?.punten?.[i]?.x??'',y:v?.punten?.[i]?.y??''}));let active=0,cursor={x:Math.max(0,q.grenzen.x0),y:Math.max(0,q.grenzen.y0)};
  el.innerHTML=`<p id="alg-plot-tip" class="ol-muted small">Tik op het halve rooster of vul coördinaten in. Toetsenbord op het rooster: pijltjes verplaatsen het kruisje met 0,5; Enter of spatie plaatst het gekozen punt.</p><div id="alg-plotvak"></div><label>Punt kiezen <select id="alg-puntkeuze" ${done?'disabled':''}><option value="0">Punt 1</option><option value="1">Punt 2</option></select></label><div class="alg-punten">${points.map((p,i)=>`<fieldset><legend>Punt ${i+1}</legend>${inp('alg-x'+i,q.variabele,p.x,done)}${inp('alg-y'+i,q.labelY||'y',p.y,done)}</fieldset>`).join('')}</div><button type="button" class="ol-btn-ghost" id="alg-wis" ${done?'disabled':''}>Wis de punten</button><p id="alg-plot-status" role="status" class="ol-muted small"></p>`;
  const read=()=>{const punten=[0,1].map(i=>({x:$('#alg-x'+i).value,y:$('#alg-y'+i).value}));return punten.some(p=>p.x.trim()||p.y.trim())?{punten}:null;};COLLECT.grafiek=read;
  const draw=(focus=false)=>{
    const p=graphPoints(read());$('#alg-plotvak').innerHTML=A.plot(q.grenzen,{punten:p,lijnen:studentLine(p),cursor:done?null:cursor,labelX:q.variabele,labelY:q.labelY||'y'}).slice(4);
    const svg=$('#alg-plotvak svg');
    if(done)return;
    svg.tabIndex=0;svg.setAttribute('role','group');svg.setAttribute('aria-describedby','alg-plot-tip');
    const place=()=>{
      $('#alg-x'+active).value=String(cursor.x).replace('.',',');$('#alg-y'+active).value=String(cursor.y).replace('.',',');set(read());
      $('#alg-plot-status').textContent=`Punt ${active+1} geplaatst op (${N(cursor.x)}; ${N(cursor.y)}).`;
      active=1-active;$('#alg-puntkeuze').value=String(active);draw(true);
    };
    svg.onclick=ev=>{const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse()),g=projection(q.grenzen);
      cursor={x:Math.max(q.grenzen.x0,Math.min(q.grenzen.x1,Math.round(g.ix(p.x)*2)/2)),y:Math.max(q.grenzen.y0,Math.min(q.grenzen.y1,Math.round(g.iy(p.y)*2)/2))};place();};
    svg.onkeydown=ev=>{
      if(['Enter',' '].includes(ev.key)){ev.preventDefault();place();return;}
      const d={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,.5],ArrowDown:[0,-.5]}[ev.key];if(!d)return;ev.preventDefault();cursor={x:Math.max(q.grenzen.x0,Math.min(q.grenzen.x1,cursor.x+d[0])),y:Math.max(q.grenzen.y0,Math.min(q.grenzen.y1,cursor.y+d[1]))};draw(true);
    };
    if(focus)svg.focus({preventScroll:true});
  };
  const N=x=>A.fmt(A.number(String(x)));
  $('#alg-puntkeuze').onchange=ev=>active=Number(ev.target.value);
  for(let i=0;i<2;i++)for(const k of ['x','y'])$('#alg-'+k+i).oninput=()=>{set(read());$('#alg-plot-status').textContent='Coördinaten bijgewerkt.';draw();};
  $('#alg-wis').onclick=()=>{for(let i=0;i<2;i++)for(const k of ['x','y'])$('#alg-'+k+i).value='';active=0;cursor={x:Math.max(0,q.grenzen.x0),y:Math.max(0,q.grenzen.y0)};$('#alg-puntkeuze').value='0';$('#alg-plot-status').textContent='Punten gewist.';set(null);draw();$('#alg-x0').focus();};
  draw();
},A.beoordeelGrafiek,q=>`${E(q.model)}<br>${A.plot(q.grenzen,{lijnen:[q.coefficienten.map(x=>A.value(num(x)))],punten:q.a.map(p=>p.map(x=>A.value(num(x)))),labelX:q.variabele,labelY:q.labelY||'y'}).slice(4)}`,(q,v)=>{const p=graphPoints(v);return `${(v?.punten||[]).slice(0,2).map((p,i)=>`P${i+1}: (${E(p.x)}; ${E(p.y)})`).join('; ')}${A.plot(q.grenzen,{punten:p,lijnen:studentLine(p),labelX:q.variabele,labelY:q.labelY||'y'}).slice(4)}`;});
setup('puntpaar',(q,el,v,set,done)=>{
  el.innerHTML=`<div class="alg-punten">${inp('alg-snij-x',q.variabele+(q.eenheid?' (maanden)':''),v?.x,done)}${inp('alg-snij-y',q.eenheid?'kosten (euro)':'y',v?.y,done)}</div>`;
  const read=()=>{const x=$('#alg-snij-x').value,y=$('#alg-snij-y').value;return x.trim()||y.trim()?{x,y}:null;};COLLECT.puntpaar=read;for(const s of ['#alg-snij-x','#alg-snij-y'])$(s).oninput=()=>set(read());
},A.beoordeelPuntpaar,q=>`(${E(fmt(q.a[0]))}; ${E(fmt(q.a[1]))})`,(q,v)=>`(${E(v?.x||'…')}; ${E(v?.y||'…')})`);
setup('inklemmen',(q,el,v,set,done)=>{
  let proeven=Array.isArray(v?.proeven)?v.proeven.slice(0,20):[];
  el.innerHTML=`<div class="alg-proeven">${inp('alg-proef',`Probeer ${q.variabele} =`,'',done)}<button type="button" class="ol-btn-ghost" id="alg-voeg" ${done?'disabled':''}>Bereken proefwaarde</button></div><p id="alg-proef-status" role="status"></p><div id="alg-proeftabel"></div><div class="alg-punten">${inp('alg-onder','Ondergrens',v?.onder,done)}${inp('alg-boven','Bovengrens',v?.boven,done)}</div>`;
  const read=()=>{const onder=$('#alg-onder').value,boven=$('#alg-boven').value;return onder.trim()||boven.trim()||proeven.length?{onder,boven,proeven:proeven.slice()}:null;};COLLECT.inklemmen=read;
  const table=()=>{$('#alg-proeftabel').innerHTML=proeven.length?`<table class="alg-table"><caption>Jouw berekende proefwaarden</caption><tr><th scope="col">${E(q.variabele)}</th><th scope="col">Linkerlid</th><th scope="col">Rechterlid</th></tr>${proeven.map(s=>A.proef(q,s)).filter(Boolean).map(r=>`<tr><td>${E(r.x)}</td><td>${E(r.links)}</td><td>${E(r.rechts)}</td></tr>`).join('')}</table>`:'';};
  const add=()=>{const input=$('#alg-proef').value,p=A.proef(q,input);if(!p){$('#alg-proef-status').textContent='Vul een geldig getal of een breuk in.';return;}if(proeven.length>=20){$('#alg-proef-status').textContent='Er staan al twintig proefwaarden. Gebruik de bestaande tabel of begin een nieuwe toets.';return;}proeven.push(A.key(num(input)));set(read());table();$('#alg-proef-status').textContent='Proefwaarde toegevoegd. De tabel toont alleen jouw ingevulde waarden.';$('#alg-proef').value='';$('#alg-proef').focus();};
  $('#alg-voeg').onclick=add;$('#alg-proef').onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();add();}};for(const s of ['#alg-onder','#alg-boven'])$(s).oninput=()=>set(read());table();
},A.beoordeelInklemmen,q=>{const v=A.voorbeeldInterval(q);return `Bijvoorbeeld [${E(fmt(v.onder))}; ${E(fmt(v.boven))}]. De uitkomsten aan beide grenzen moeten de oplossing insluiten.`;},(q,v)=>`[${E(v?.onder||'…')}; ${E(v?.boven||'…')}]. Proefwaarden: ${(v?.proeven||[]).map(E).join('; ')}`);
})();
