import '../../gedeeld/uitleghulp.js';
import {onderwerpen,bronnen,nl,marge,vector,ronde,afbouw,lichtSector,ontmoeten} from './model.mjs';
import {extraCases,extraOnderwerpen,situatieNaam} from './verdieping.mjs';
import {extraBeeld} from './verdieping-beeld.mjs';
import {HULP} from './uitleghulp.mjs';
const $=s=>document.querySelector(s);
const werk=$('#werkblad'),stage=$('#stage'),cap=$('#caption'),score=$('#score');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=()=>{try{return JSON.parse(localStorage.getItem('vaarbewijs-voortgang')||'{}')}catch(e){return {}}};
let voortgang=read();
const save=()=>{try{localStorage.setItem('vaarbewijs-voortgang',JSON.stringify(voortgang))}catch(e){}};
let TAB=['vrij','uitleg','oefen'].includes(new URLSearchParams(location.search).get('tab'))?new URLSearchParams(location.search).get('tab'):'vrij';
let extraGroep='daglicht', extraIndex=0;
let les=0, V={type:'diepte',ruimte:2.4,boot:1.3,vaart:5,stroom:2,koers:0,stroomrichting:90,peil:1,hoek:45}, R=null;
const controls=[{id:'diepte',label:'Vrije ruimte onder de kiel'},{id:'brug',label:'Vrije ruimte onder een brug'},{id:'vector',label:'Koers en stroom'},{id:'sluis',label:'Waterstand in een sluis'},{id:'licht',label:'Navigatieverlichting rondom een schip'}, {id:'extra',label:'Vaarregels en seinen'}];
const svg=(inner,desc)=>`<svg viewBox="0 0 480 300" role="img" aria-label="${esc(desc)}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4 0 8Z" fill="#334155"/></marker></defs><rect width="480" height="300" fill="#eef5fb" rx="8"/>${inner}</svg>`;
const boot=(x,y,w=100)=>`<g transform="translate(${x} ${y})"><path d="M0 0 H${w} L${w-12} 18 H12Z" fill="#475569"/><rect x="${w*.3}" y="-18" width="${w*.4}" height="18" rx="3" fill="#f3f6fb" stroke="#475569"/></g>`;
const label=(x,y,t,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="sans-serif" font-size="15" font-weight="600" fill="#25364b">${esc(t)}</text>`;
const line=(x,y,x2,y2,stroke='#334155',dash='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2" ${dash?'stroke-dasharray="6 4"':''}/>`;
function draw(v,show=true){
  let inner='',desc='';
  if(v.type==='extra'){({inner,desc}=extraBeeld(v));}
  else if(v.type==='diepte'||v.type==='brug'){
    const brug=v.type==='brug', schaal=38, y=brug?240:95, grens=brug?y-v.ruimte*schaal:y+v.ruimte*schaal, schip=brug?y-v.boot*schaal:y+v.boot*schaal;
    if(brug){inner=`<rect x="0" y="${y}" width="480" height="${300-y}" fill="#b9dded"/><rect x="40" y="${grens-19}" width="400" height="19" fill="#82929e"/><rect x="40" y="${grens}" width="22" height="${y-grens+30}" fill="#82929e"/><rect x="418" y="${grens}" width="22" height="${y-grens+30}" fill="#82929e"/><rect x="204" y="${schip}" width="66" height="${y-schip}" fill="#748ca3"/>${boot(180,y-12,112)}`;}
    else{inner=`<rect x="0" y="${y}" width="480" height="${grens-y}" fill="#b9dded"/><rect x="0" y="${grens}" width="480" height="${300-grens}" fill="#b9aa89"/><path d="M175 ${y-15} H300 L280 ${schip} H195Z" fill="#475569"/><rect x="210" y="${y-38}" width="60" height="23" fill="#f3f6fb" stroke="#475569"/>`;}
    inner+=line(100,y,100,grens)+line(90,y,110,y)+line(90,grens,110,grens)+label(92,(y+grens)/2,`${nl(v.ruimte)} m`,'end')+line(340,y,340,schip)+line(330,y,350,y)+line(330,schip,350,schip)+label(352,(y+schip)/2,`${nl(v.boot)} m`,'start');
    if(show){inner+=line(300,grens,315,grens,'#15803d',true)+line(300,schip,315,schip,'#15803d',true)+line(312,grens,312,schip,'#15803d');inner+=label(240,286,`Verschil: ${nl(marge(v.ruimte,v.boot),2)} m`);}
    desc=`${brug?'Beschikbare doorvaarthoogte':'Waterdiepte'} ${nl(v.ruimte)} m; ${brug?'boothoogte':'diepgang'} ${nl(v.boot)} m.`+(show?` Theoretisch verschil ${nl(marge(v.ruimte,v.boot),2)} m.`:'');
  }else if(v.type==='vector'||v.type==='kompas'){
    const c=vector(v.koers??0,v.vaart??4,v.stroomrichting??90,v.stroom??0), basis=vector(v.koers??0,v.vaart??0,0,0), stroom=vector(v.stroomrichting??90,v.stroom??0,0,0), cx=240,cy=150,k=9;
    inner=`<circle cx="240" cy="150" r="115" fill="#dbeaf3" stroke="#94a3b8"/>${line(cx,35,cx,265,'#94a3b8',true)}${line(125,cy,355,cy,'#94a3b8',true)}${label(cx,25,'N')}${label(375,155,'O')}${label(cx,286,'Z')}${label(106,155,'W')}`;
    const arr=(x,y,xx,yy,col)=>`<line x1="${x}" y1="${y}" x2="${xx}" y2="${yy}" stroke="${col}" stroke-width="4" marker-end="url(#arr)"/>`;
    if(show){if(v.type==='kompas'){const a=(v.koers??0)*Math.PI/180;inner+=arr(cx,cy,cx+80*Math.sin(a),cy-80*Math.cos(a),'#475569');}
      else {inner+=arr(cx,cy,cx+k*basis.x,cy-k*basis.y,'#475569');if(v.stroom>0)inner+=arr(cx+k*basis.x,cy-k*basis.y,cx+k*(basis.x+stroom.x),cy-k*(basis.y+stroom.y),'#c2410c');if(c.snelheid>1e-8)inner+=arr(cx,cy,cx+k*c.x,cy-k*c.y,'#15803d');inner+=label(20,18,'Boot','start')+label(20,38,'Stroom','start')+label(20,58,'Resultaat','start');}}
    desc=v.type==='kompas'?'Kompas met vier windrichtingen.':`Vaart door het water ${v.vaart} knopen; stroom ${v.stroom} knopen.`+(show?` Snelheid over de grond ${nl(c.snelheid,2)} knopen, koers ${c.koers===null?'niet bepaald':nl(c.koers)+' graden'}.`:'');
  }else if(v.type==='licht'){
    const a=v.hoek??45,c=lichtSector(a),r=106,cx=240,cy=150;
    const pos=(hoek,straal)=>[cx+Math.sin(hoek*Math.PI/180)*straal,cy-Math.cos(hoek*Math.PI/180)*straal];
    const sector=(begin,eind,col)=>{const [x,y]=pos(begin,r),[xx,yy]=pos(eind,r);return `<path d="M${cx} ${cy}L${x} ${y} A${r} ${r} 0 ${eind-begin>180?1:0} 1 ${xx} ${yy}Z" fill="${col}" opacity=".72"/>`;};
    const [ox,oy]=pos(a,123);
    inner=`<rect width="480" height="300" fill="#13243a" rx="8"/>${sector(0,112.5,'#387e5d')}${sector(112.5,247.5,'#d0dbe6')}${sector(247.5,360,'#bd584e')}<circle cx="240" cy="150" r="106" fill="none" stroke="#fff" stroke-dasharray="4 5"/><path d="M240 101 Q260 121 258 174 Q240 186 222 174 Q220 121 240 101Z" fill="#8da8b9" stroke="#f3f6fb" stroke-width="2"/><circle cx="224" cy="125" r="6" fill="#f35f5f" stroke="#fff"/><circle cx="256" cy="125" r="6" fill="#68e9a1" stroke="#fff"/><circle cx="240" cy="112" r="6" fill="#fff"/><circle cx="240" cy="176" r="6" fill="#fff"/><line x1="${cx}" y1="${cy}" x2="${ox}" y2="${oy}" stroke="#fef3c7" stroke-width="3"/><circle cx="${ox}" cy="${oy}" r="8" fill="#fef3c7"/><g fill="#fff" font-family="sans-serif" font-size="15" font-weight="600"><text x="240" y="17" text-anchor="middle">Boeg · 000°</text><text x="70" y="100">Bakboord</text><text x="70" y="120">rood</text><text x="350" y="100">Stuurboord</text><text x="350" y="120">groen</text><text x="240" y="290" text-anchor="middle">Hek · 180°</text></g>`;
    const gezien=[c.bakboord?'rood boordlicht':null,c.stuurboord?'groen boordlicht':null,c.top?'wit toplicht':null,c.hek?'wit heklicht':null].filter(Boolean).join(' en ');
    desc=`Een waarnemer op ${a}° vanaf de boeg ziet in het ideale sectorenmodel ${gezien}. De witte toplichtsector omvat rood en groen samen; de witte achtersector hoort bij het heklicht. Grenshoeken zijn in werkelijkheid geen scherpe zichtgrens.`;
  }else if(v.type==='lichtquiz'){
    inner=`<rect width="480" height="300" fill="#13243a" rx="8"/><path d="M95 180 H385 L342 220 H155Z" fill="#3c4f67"/><circle cx="240" cy="160" r="10" fill="${{rood:'#ff6363',groen:'#73f7a8',wit:'#fff'}[v.lamp]}" stroke="#fff" stroke-width="2"/>`;
    desc=`Een ${v.lamp} licht op een schematische boot. De plaats van het licht in deze losse quizillustratie is niet bepalend.`;
  }else if(v.type==='ontmoeten'){
    const typen={motor:'Motorboot',spier:'Roeiboot',zeil:'Zeilschip',groot:'Groot motorschip'};
    const vorm=(x,y,kleur,hoek,soort)=>`<g transform="translate(${x} ${y}) rotate(${hoek})"><path d="M0 -43Q18 -29 18 34H-18Q-18 -29 0 -43Z" fill="${kleur}" stroke="#25364b" stroke-width="2"/>${soort==='zeil'?'<path d="M0 -32V22H-25Z" fill="#fff" stroke="#475569"/>':soort==='spier'?'<path d="M-35 2H35" stroke="#6b4f37" stroke-width="5"/>':'<rect x="-10" y="-8" width="20" height="22" fill="#e2e8f0"/>'}</g>`;
    inner=`<rect width="480" height="300" fill="#b9dded"/><rect width="70" height="300" fill="#b7cba1"/><rect x="410" width="70" height="300" fill="#b7cba1"/>${vorm(240,219,'#8eabc0',0,v.a)}${vorm(240,78,'#6f8394',180,v.b)}${label(90,263,'A: '+typen[v.a],'start')}${label(90,30,'B: '+typen[v.b],'start')}${line(240,166,240,133,'#34445c',true)}`;
    if(show&&v.res==='beide')inner+=`<path d="M240 174 Q300 158 300 120" fill="none" stroke="#166534" stroke-width="4" marker-end="url(#arr)"/><path d="M240 121Q180 140 180 173" fill="none" stroke="#166534" stroke-width="4" marker-end="url(#arr)"/>`;
    desc=`Twee schepen varen op tegengestelde koersen: A ${typen[v.a]}, B ${typen[v.b]}.`+(show?(v.res==='beide'?' Beide wijken naar hun eigen stuurboordzijde.':` Schip ${v.res.toUpperCase()} geeft ruimte; de exacte manoeuvre hangt van de omstandigheden af.`):'');
  }else if(v.type==='teken'){
    const t=v.teken;
    if(t==='rood'||t==='groen')inner=`<rect x="30" y="115" width="420" height="28" fill="#718096"/><rect x="30" y="143" width="52" height="157" fill="#9ba6ad"/><rect x="398" y="143" width="52" height="157" fill="#9ba6ad"/><rect x="82" y="215" width="316" height="85" fill="#b9dded"/><rect x="410" y="58" width="40" height="52" rx="6" fill="#273447"/><circle cx="430" cy="84" r="13" fill="${t==='rood'?'#ff5252':'#65ef97'}"/>`;
    else if(t==='max')inner=`<rect x="176" y="55" width="128" height="114" fill="#fff" stroke="#bf2727" stroke-width="10"/><text x="240" y="133" font-size="60" font-family="sans-serif" text-anchor="middle" fill="#28384d">${v.getal}</text><rect x="236" y="175" width="8" height="70" fill="#718096"/>`;
    else inner=`<rect x="150" y="135" width="60" height="30" rx="4" fill="#475569"/><path d="M210 130L290 100V200L210 170Z" fill="#82929e"/><path d="M310 118Q340 150 310 182M330 100Q375 150 330 200" stroke="#475569" stroke-width="5" fill="none"/>`;
    desc=t==='rood'||t==='groen'?`Enkel ${t} doorvaartlicht bij een brug.`:t==='max'?`Snelheidsbord met getal ${v.getal}.`:'Schematische scheepstoeter. Er wordt geen geluid afgespeeld in deze proef.';
  }else if(v.type==='sluis'){
    const peil=v.peil??v.van??1, y=230-peil*45;
    inner=`<rect x="0" y="0" width="70" height="300" fill="#8e989e"/><rect x="410" y="0" width="70" height="300" fill="#8e989e"/><rect x="70" y="${y}" width="340" height="${300-y}" fill="#b9dded"/>${boot(190,y-8)}${line(70,50,195,y-8, '#5d4c38')}${label(240,286,`Waterniveau: ${nl(peil)} m`)}`;
    desc=`Een boot drijft in de sluis op waterniveau ${nl(peil)} m; de getekende lijn is een vereenvoudiging.`;
  }else {
    inner=`<rect x="0" y="50" width="480" height="225" fill="#b9dded"/><rect x="0" y="0" width="480" height="50" fill="#bfd0aa"/>${boot(180,164,120)}`;
    if(v.type==='regels'&&v.snel)inner+=label(240,235,`Kan ${v.snel} km/u varen · ${v.lengte} m lang`);
    if(v.type==='veilig'){const n=v.aantal??1;for(let i=0;i<n;i++)inner+=`<circle cx="${195+i*25}" cy="140" r="8" fill="#bd8b64"/><rect x="${187+i*25}" y="148" width="16" height="15" rx="3" fill="#e1a95e"/>`;}
    if(v.type==='ruim')inner+=label(240,235,v.plek||'Ruim vaarwater');
    if(v.type==='stop')inner+=label(240,235,`Beginsnelheid ${v.vaart} km/u`);
    desc='Schematisch beeld van een recreatieboot.'+(v.plek?` Vaargebied: ${v.plek}.`:'');
  }
  stage.innerHTML=svg(inner,desc);
  cap.textContent=desc+(show?' Vereenvoudigd oefenbeeld; niet voor echte navigatie.':'');
}
function setTab(tab){
  TAB=tab;document.querySelectorAll('nav.tabs button').forEach(b=>{b.setAttribute('aria-selected',String(b.dataset.tab===tab));b.tabIndex=b.dataset.tab===tab?0:-1;});
  werk.setAttribute('aria-labelledby','tab-'+tab);
  document.body.classList.toggle('vrij',tab==='vrij');
  document.body.classList.toggle('vraag-actief',tab==='oefen'&&!!R&&!R.klaar);
  score.textContent=tab==='oefen'&&R&&!R.klaar?`${R.goed} foutloos`:'';
  if(tab==='vrij')renderVrij();else if(tab==='uitleg')renderUitleg();else renderOefen();
}
document.querySelectorAll('nav.tabs button').forEach(b=>{
 b.onclick=()=>setTab(b.dataset.tab);
 b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const btns=[...document.querySelectorAll('nav.tabs button')];let i=btns.indexOf(b);i=e.key==='Home'?0:e.key==='End'?2:(i+(e.key==='ArrowRight'?1:2))%3;btns[i].click();btns[i].focus()};
});
function range(id,naam,min,max,step,v,unit){return `<label for="${id}">${naam} <output id="${id}-out" class="vstand">${nl(v,2)} ${unit}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;}
function renderVrij(){
  const s=V.type;
  if(s==='extra'){renderExtra();return;}
  werk.innerHTML=`<section class="card"><div class="kop"><h2>Vrij proberen</h2><details class="info"><summary aria-label="Wat doe je hier?">?</summary><div><p>Verander de instellingen en kijk meteen wat er in het model gebeurt.</p></div></details></div><p>Hier zijn geen opgaven en geen score.</p><div class="pick"><label for="model" class="picklabel">Kies een model</label><select id="model" data-onderdeel>${controls.map(t=>`<option value="${t.id}" ${t.id===s?'selected':''}>${t.label}</option>`).join('')}</select></div><div class="vcontrols">${s==='diepte'||s==='brug'?range('ruimte',s==='diepte'?'Waterdiepte':'Beschikbare brughoogte',1,5,.1,V.ruimte,'m')+range('boot',s==='diepte'?'Diepgang':'Boothoogte',.5,4,.1,V.boot,'m'):s==='licht'?range('hoek','Waarnemingshoek vanaf de boeg',0,359,1,V.hoek,'°'):s==='vector'?range('koers','Ware koers',0,359,1,V.koers,'°')+range('vaart','Vaart door het water',0,8,1,V.vaart,'kn')+range('stroomrichting','Stroomrichting (waarheen)',0,359,1,V.stroomrichting,'°')+range('stroom','Stroomsnelheid',0,4,.5,V.stroom,'kn'):range('peil','Waterniveau',1,3,.1,V.peil,'m')}</div><div id="vrijresultaat" class="fb info"></div><button class="btn sec" id="reset">Beginwaarden</button></section>`;
  function update(){
    draw(V,true);
    let t='';
    if(s==='diepte'||s==='brug'){const m=marge(V.ruimte,V.boot);t=`Theoretisch verschil: ${nl(m,2)} m. ${m<=0?'In dit vereenvoudigde model is er geen vrije ruimte.':'Dit zegt niet dat passeren veilig is.'}`;}
    else if(s==='vector'){const c=vector(V.koers,V.vaart,V.stroomrichting,V.stroom);t=`Over de grond: ${nl(c.snelheid,2)} knopen. Richting: ${c.koers===null?'niet bepaald':nl(c.koers,1)+'° waar'}.`;}
    else if(s==='licht'){const c=lichtSector(V.hoek);t='Zichtbare lampen: '+[c.bakboord?'rood':null,c.stuurboord?'groen':null,c.top?'wit toplicht':null,c.hek?'wit heklicht':null].filter(Boolean).join(', ')+'. Dit model tekent de basislichtsectoren, niet alle wettelijke combinaties.';}
    else t='De boot verandert met het waterniveau van hoogte. De lengte van de lijn moet meeveranderen.';
    $('#vrijresultaat').textContent=t;
  }
  $('#model').onchange=e=>{V.type=e.target.value;renderVrij();};
  werk.querySelectorAll('input[type=range]').forEach(i=>i.oninput=()=>{V[i.id]=Number(i.value);i.previousElementSibling.textContent=nl(V[i.id],2)+' '+(i.id.includes('koers')||i.id==='stroomrichting'||i.id==='hoek'?'°':i.id==='vaart'||i.id==='stroom'?'kn':'m');update();});
  $('#reset').onclick=()=>{V={type:s,ruimte:2.4,boot:1.3,vaart:5,stroom:2,koers:0,stroomrichting:90,peil:1,hoek:45};renderVrij()};
  update();
}
function renderExtra(){
 const cases=extraCases[extraGroep], vraag=cases[extraIndex];
 werk.innerHTML=`<section class="card"><h2>Vrij proberen</h2><p>Verken voorbeelden van tekens en voorrangsregels. Geen score; wissel de situatie om verschillen te zien.</p><div class="pick"><label for="model" class="picklabel">Kies een model</label><select id="model" data-onderdeel>${controls.map(t=>`<option value="${t.id}" ${t.id==='extra'?'selected':''}>${t.label}</option>`).join('')}</select></div><div class="pick"><label for="extra-groep">Onderwerp</label><select id="extra-groep">${extraOnderwerpen.map(t=>`<option value="${t.id}" ${t.id===extraGroep?'selected':''}>${t.titel}</option>`).join('')}</select></div><div class="pick"><label for="extra-situatie">Situatie</label><select id="extra-situatie">${cases.map((t,i)=>`<option value="${i}" ${i===extraIndex?'selected':''}>${i+1}. ${esc(situatieNaam(t))}</option>`).join('')}</select></div><p>${esc(vraag.tekst)}</p><div class="fb info"><strong>${esc(vraag.opties[vraag.goed])}</strong><p>${esc(vraag.feedback)}</p></div><p class="small"><a href="${bronnen[extraOnderwerpen.find(o=>o.id===extraGroep).bron]}">Bekijk de officiële bron</a></p></section>`;
 $('#model').onchange=e=>{V.type=e.target.value;renderVrij()};
 $('#extra-groep').onchange=e=>{extraGroep=e.target.value;extraIndex=0;renderExtra();$('#extra-groep').focus()};
 $('#extra-situatie').onchange=e=>{extraIndex=Number(e.target.value);renderExtra();$('#extra-situatie').focus()};
 draw(vraag.beeld,true);
}
function renderUitleg(){
 const o=onderwerpen[les], voorbeeld={regels:{type:'regels',lengte:6,snel:25},lichten:{type:'licht',hoek:45},ontmoeten:{type:'ontmoeten',a:'motor',b:'motor',res:'beide'},tekens:{type:'teken',teken:'rood'},veilig:{type:'veilig',aantal:3},ruimte:{type:'diepte',ruimte:2.4,boot:1.3},manoeuvre:{type:'sluis',peil:2},ruim:{type:'ruim',plek:'IJsselmeer'},navigatie:{type:'vector',koers:0,vaart:5,stroomrichting:90,stroom:2}}[o.id] || extraCases[o.id][0].beeld;
 werk.innerHTML=`<section class="card walk"><h2>Stap voor stap</h2><div class="pick"><label for="les" class="picklabel">Kies examendomein</label><select id="les" data-onderdeel>${onderwerpen.map((t,i)=>`<option value="${i}" ${i===les?'selected':''}>${t.code} · KVB ${t.examen} · ${t.titel}</option>`).join('')}</select></div><p>Stap ${les+1} van ${onderwerpen.length}</p><div class="stepdots">${onderwerpen.map((t,i)=>`<button type="button" class="btn sec" data-les="${i}" ${i===les?'aria-current="step"':''} aria-label="Stap ${i+1}: ${t.titel}">${i+1}</button>`).join('')}</div><div class="wstep"><h3>${o.titel}</h3><p>${o.uitleg}</p></div>${window.UitlegHulp.html(o.id,HULP,{titel:o.titel,laatste:les===onderwerpen.length-1,groep:'vaarbewijs'})}<p class="small"><a href="${bronnen[o.bron]}">Bekijk de bron</a></p><div class="question-controls"><button class="btn sec" id="vorige" ${les===0?'disabled':''}>← Vorige</button><button class="btn" id="volgende" ${les===onderwerpen.length-1?'disabled':''}>Volgende →</button></div></section>`;
 $('#les').onchange=e=>{les=Number(e.target.value);renderUitleg()};
 werk.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>{les=Number(b.dataset.les);renderUitleg();werk.querySelector('[aria-current=step]')?.focus()});
 $('#vorige').onclick=()=>{les--;renderUitleg();$('#vorige').disabled?$('#volgende').focus():$('#vorige').focus()};
 $('#volgende').onclick=()=>{les++;renderUitleg();$('#volgende').disabled?$('#vorige').focus():$('#volgende').focus()};
 window.UitlegHulp.koppel({gaNaar:id=>{const i=onderwerpen.findIndex(o=>o.id===id);if(i>=0){les=i;renderUitleg()}}});
 draw(voorbeeld,true);
 if(extraCases[o.id]){const caseSelect=document.createElement('select');caseSelect.id='uitleg-situatie';caseSelect.setAttribute('aria-label','Kies een uitlegvoorbeeld');caseSelect.innerHTML=extraCases[o.id].map((q,i)=>'<option value="'+i+'">'+(i+1)+'. '+esc(situatieNaam(q))+'</option>').join('');const box=document.createElement('div');box.className='step';const label=document.createElement('label');label.htmlFor=caseSelect.id;label.textContent='Bekijk een voorbeeld';const uitleg=document.createElement('p');const show=()=>{const q=extraCases[o.id][Number(caseSelect.value)];uitleg.textContent=q.tekst+' '+q.feedback;draw(q.beeld,true)};caseSelect.onchange=show;box.append(label,caseSelect,uitleg);werk.querySelector('.wstep').after(box);show();}
}
function start(id){R={id,vragen:ronde(id),i:0,goed:0,fout:0,hints:0,s:0,streak:0,antwoord:null,hadFout:false,gezienHint:false,klaar:false,res:[]};setTab('oefen');werk.querySelector('.choice')?.focus()}
function renderOefen(){
 if(!R){werk.innerHTML=`<section class="card"><h2>Leerpad</h2><p>Begin met de basis. Bij een reeks goede antwoorden neemt de hulp af; bij een fout neemt de hulp weer toe. Iedere ronde heeft zes vragen. Vijf foutloos betekent voor deze oefenronde dat je de gekozen onderwerpen goed hebt geoefend, niet dat je voor het echte examen klaar bent.</p><ol class="lesson-list">${[...onderwerpen,{id:'mix',titel:'Alles door elkaar',code:'★',examen:'I + II'}].map(o=>`<li><div><strong>${o.code} · ${o.titel}</strong><small>KVB ${o.examen} · ${voortgang[o.id]?'beste '+voortgang[o.id]+'/6':'nog niet gedaan'}</small></div><button type="button" class="btn sec" data-start="${o.id}">Start</button></li>`).join('')}</ol></section>`;werk.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>start(b.dataset.start));draw({type:'regels'});return;}
 if(R.klaar){werk.innerHTML=`<section class="card"><h2>Resultaat van je oefenronde</h2><div class="sumgrid"><div><b>${R.goed}</b>foutloos</div><div><b>${R.fout}</b>met fout</div><div><b>${R.hints}</b>hints geopend</div></div><p>${R.goed>=5?'Goed geoefend in deze ronde.':'Herhaal dit onderdeel nog eens.'} Dit is geen officiële examenuitslag.</p><ol class="resultlist">${R.res.map(x=>`<li>${x.ok?'✓':'✗'} ${esc(x.tekst)} <br><strong>${esc(x.antwoord)}</strong></li>`).join('')}</ol><button class="btn" id="leerpad">Naar het leerpad</button></section>`;$('#leerpad').onclick=()=>{R=null;setTab('oefen')};draw({type:'regels'});return;}
 const q=R.vragen[R.i],o=onderwerpen.find(t=>t.id===q.onderwerp),beantwoord=R.antwoord!==null,goed=R.antwoord===q.goed;
 werk.innerHTML=`<section class="card"><div class="qhead"><span>Vraag ${R.i+1} van 6</span><span class="tag">${o.code}</span><span class="sup">${['Met hulp','Minder hulp','Zelfstandig'][R.s]}</span><button class="link" id="stop">Stoppen</button></div><h2>${o.titel}</h2><div class="prompt"><p>${esc(q.tekst)}</p></div><section class="step"><h3><span class="num">1</span>Lees de situatie</h3>${R.s===0?`<p class="hand">${o.hint}</p>`:R.s===1?`<button class="btn sec" id="hint" ${R.gezienHint?'hidden':''}>Hint</button><p class="hand" id="hinttekst" ${R.gezienHint?'':'hidden'}>${o.hint}</p>`:''}</section><section class="step"><h3><span class="num">2</span>Kies het antwoord</h3><div class="choices">${q.opties.map((t,i)=>`<button class="choice ${beantwoord&&i===R.antwoord?(goed?'ok':'no'):''}" data-optie="${i}" ${beantwoord?'disabled':''}>${esc(t)}</button>`).join('')}</div><div class="fb ${beantwoord?(goed?'good':'bad'):''}" aria-live="polite">${beantwoord?(goed?'Goed! '+esc(q.feedback):'Nog niet goed. '+esc(q.feedback)):' '}</div><div class="question-controls">${beantwoord?`<button class="btn" id="next">${R.i===5?'Bekijk je resultaat':'Volgende vraag →'}</button>`:''}</div></section></section>`;
 $('#stop').onclick=()=>{R=null;setTab('oefen')};
 if($('#hint'))$('#hint').onclick=()=>{R.gezienHint=true;R.hints++;$('#hint').hidden=true;$('#hinttekst').hidden=false};
 werk.querySelectorAll('[data-optie]').forEach(b=>b.onclick=()=>{R.antwoord=Number(b.dataset.optie);const ok=R.antwoord===q.goed;R.res.push({ok,tekst:q.tekst,antwoord:q.opties[q.goed]});if(ok)R.goed++;else R.fout++;renderOefen();score.textContent=R.goed+' foutloos';$('#next').focus()});
 if($('#next'))$('#next').onclick=()=>{const a=afbouw(R.s,goed,R.streak);R.s=a.s;R.streak=a.streak;R.i++;if(R.i>=6){R.klaar=true;voortgang[R.id]=Math.max(voortgang[R.id]||0,R.goed);save()}else{R.antwoord=null;R.gezienHint=false}setTab('oefen');werk.querySelector('.choice, #leerpad')?.focus()};
 draw(q.beeld,beantwoord);
}
const hervat=window.UitlegHulp.hervat();if(hervat){const i=onderwerpen.findIndex(o=>o.id===hervat);if(i>=0){les=i;TAB='uitleg'}}
setTab(TAB);
