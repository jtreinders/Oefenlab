/* Poolvorm en Euler: z = r · e^(iφ), de formule van Euler, rekenen in poolvorm, De Moivre en n-de-machtswortels.
   Gebruikt delen/complexvlak.js. Vervolg op Rekenen met complexe getallen. */
const RAD=Math.PI/180;
const P=(r,g)=>C(r*Math.cos(g*RAD),r*Math.sin(g*RAD));
const argD=z=>Math.atan2(z.im,z.re)/RAD;
const norm=g=>{let h=((g%360)+360)%360;if(h>180)h-=360;return Math.abs(h+180)<1e-9?180:h;};
const hoek=g=>`${nl(r1(g))}°`;
// Een hoek als veelvoud van π, als dat netjes kan (stappen van 15°).
function piS(g){
  if(Math.abs(g)<1e-9)return '0';const t=Math.round(g/15);if(Math.abs(t*15-g)>1e-9)return hoek(g);
  const k=ggd(Math.abs(t),12),a=t/k,n=12/k,teken=a<0?'−':'',A=Math.abs(a);
  return `${teken}${A===1?'':A}π${n===1?'':'/'+n}`;
}
const pool=(r,g)=>`${r===1?'':nl(r2(r))+' · '}e^(${g<0?'−':''}i·${piS(Math.abs(g))})`;
const past=(...ps)=>Math.min(1,4.6/Math.max(1,...ps.flatMap(p=>[Math.abs(p.re),Math.abs(p.im)])));
const hoekVeld=(l,g,tol=.06)=>({l,a:g,toon:nl(r1(g)),e:'°',tekst:true,check:t=>{const w=getal(t);if(w==null)return false;const d=((w-g)%360+540)%360-180;return Math.abs(d)<=tol;}});
const CART=z=>[{l:'reëel deel a',a:z.re,tol:.006,toon:nl(r2(z.re))},{l:'imaginair deel b',a:z.im,tol:.006,toon:nl(r2(z.im))}];
const NETTE=[30,45,60,90,120,135,150,180,-30,-45,-60,-90,-120,-135,-150];

/* ---------- Oefenen ---------- */
function vNaarPool(){
  const z=kies([C(3,4),C(-3,4),C(1,1),C(-2,2),C(0,3),C(-4,0),C(1,-1),C(-5,-12),C(2,-3),C(-1,2),C(4,1)]),r=absC(z),g=argD(z);
  return {tag:'naar poolvorm',ask:'Een complex getal kun je ook schrijven met de afstand r tot 0 en de hoek φ: z = r · e^(iφ).',big:`Schrijf ${cz(z)} in poolvorm.`,cap:['Naar poolvorm','r = |z| en φ = arg(z)'],
    scene:fa=>vlak({s:past(z),pijlen:[{z}],hoeken:[{z,r:.8/past(z)*.9,tekst:fa>=2?hoek(g):'φ'}],vlakken:[{pts:[C(0),C(z.re),z]}],punten:[{z,t:cz(z),links:z.re<0}],alt:`Het punt ${cz(z)}${fa>=2?`: r ≈ ${nl(r2(r))}, φ ≈ ${hoek(g)}`:''}`}),
    steps:[{t:'Bereken r',tussen:true,type:'getal',hint:'r is de modulus: √(a² + b²).',velden:[{l:'r',a:r,tol:.006,toon:nl(r2(r))}],diag:[[Math.abs(z.re)+Math.abs(z.im),'Gebruik Pythagoras.']].filter(d=>Math.abs(d[0]-r)>.01),tip:`√(${nl(z.re)}² + ${haak(C(z.im))}²)`,uit:`r = ${nl(r2(r))}`},
      {t:'Bereken r en φ',type:'getal',hint:'φ is het argument. Links van de imaginaire as tel je 180° bij tan⁻¹(b / a).',velden:[{l:'r',a:r,tol:.006,toon:nl(r2(r))},hoekVeld('φ (in graden)',g)],
        diagFn:v=>z.re<0&&z.im!==0&&Math.abs(v[1]-Math.atan(z.im/z.re)/RAD)<.06?'De hoek ligt aan de verkeerde kant. Links van de imaginaire as tel je 180° erbij.':'',tip:'r = √(a² + b²) en φ = arg(z)',uit:`${cz(z)} = ${pool(r2(r),g)} (φ ≈ ${hoek(g)})`}],
    res:`${cz(z)} = ${nl(r2(r))} · e^(i·${hoek(g)})`};
}
function vNaarCart(){
  const r=kies([1,2,3,4,1.5]),g=kies(NETTE),z=P(r,g);
  return {tag:'naar a + bi',ask:'r · e^(iφ) = r · cos φ + i · r · sin φ.',big:`Schrijf ${pool(r,g)} als a + bi. Rond af op twee decimalen.`,cap:['Naar a + bi','a = r · cos φ en b = r · sin φ'],
    scene:fa=>vlak({pijlen:[{z}],hoeken:[{z,r:.8,tekst:`${piS(g)}`}],vlakken:fa>=1?[{pts:[C(0),C(z.re),z]}]:[],punten:[...(fa>=1?[{z,t:cz(C(r2(z.re),r2(z.im))),links:z.re<0}]:[])],alt:`Pijl met lengte ${nl(r)} en hoek ${hoek(g)}`}),
    steps:[{t:'Bereken a en b',type:'getal',hint:`φ = ${piS(g)} = ${hoek(g)}. Reken r · cos φ en r · sin φ uit.`,velden:CART(z),
      diagFn:v=>Math.abs(v[0]-z.im)<.01&&Math.abs(v[1]-z.re)<.01?'Je hebt cos en sin verwisseld: a = r · cos φ.':Math.abs(v[0]-r*Math.cos(g))<.01?'Staat je rekenmachine op graden?':'',tip:`a = ${nl(r)} · cos ${hoek(g)} en b = ${nl(r)} · sin ${hoek(g)}`,uit:`${pool(r,g)} = ${cz(C(r2(z.re),r2(z.im)))}`}],
    res:`${pool(r,g)} = ${cz(C(r2(z.re),r2(z.im)))}`};
}
const EENH=[[0,'1'],[90,'i'],[180,'−1'],[-90,'−i']];
function vEuler(){
  const k=rnd(-4,8),g=k*90,uit=EENH.find(e=>e[0]===norm(g))[1];
  return {tag:'formule van Euler',ask:'De formule van Euler: e^(iφ) = cos φ + i · sin φ. Dat punt ligt op de eenheidscirkel, onder hoek φ.',big:`Hoeveel is e^(i·${piS(g)})?`,cap:['Euler','e^(iφ) ligt op de cirkel met straal 1.'],
    scene:fa=>{const pts=EENH.map(([h,t])=>({z:P(1,h),t,kleur:fa>=1&&t===uit?VAK:INKT,links:h===180}));return vlak({s:2.6,punten:pts,hoeken:fa>=1?[{z:P(1,norm(g)),r:.45,tekst:piS(g)}]:[],alt:fa>=1?`e^(i·${piS(g)}) = ${uit}`:'De eenheidscirkel met 1, i, −1 en −i'});},
    steps:[{t:'Kies de uitkomst',type:'keuze',hint:'π is 180°. Draai vanaf 1 linksom (een negatieve hoek: rechtsom).',opts:hussel(EENH.map(([,t])=>({t,ok:t===uit,f:`${piS(g)} is ${hoek(g)}. Tel de kwartslagen vanaf 1.`}))),uit:`e^(i·${piS(g)}) = cos ${hoek(g)} + i · sin ${hoek(g)} = ${uit}`}],
    res:`e^(i·${piS(g)}) = ${uit}`};
}
function vMaal(){
  const r1_=kies([2,3,1.5,4]),r2_=kies([2,.5,3,1.5]),g1=kies([30,45,60,90,120,150]),g2=kies([15,30,45,60,90,-30,-60]),maal=Math.random()<.6;
  const r=maal?r1_*r2_:r1_/r2_,g=norm(maal?g1+g2:g1-g2),z=P(r1_,g1),w=P(r2_,g2),u=P(r,g),op=maal?'·':':';
  return {tag:maal?'vermenigvuldigen':'delen',ask:maal?'In poolvorm: de moduli vermenigvuldigen en de argumenten optellen.':'In poolvorm: de moduli delen en de argumenten aftrekken.',big:`${pool(r1_,g1)} ${op} ${pool(r2_,g2)} = ?`,cap:[maal?'Vermenigvuldigen':'Delen','e^(ia) · e^(ib) = e^(i(a + b))'],
    scene:fa=>vlak({s:past(z,w,u),pijlen:[{z},{z:w,kleur:AMB},...(fa>=1?[{z:u,kleur:INKT}]:[])],hoeken:[{z,r:.5/past(z,w,u)*.8},{z:w,r:.8/past(z,w,u)*.8,kleur:AMB},...(fa>=1?[{z:u,r:1.15/past(z,w,u)*.8,kleur:INKT,tekst:hoek(g)}]:[])],
      punten:[{z,t:'z'},{z:w,t:'w',kleur:AMB},...(fa>=1?[{z:u,t:`z ${op} w`,kleur:INKT,links:u.re<0}]:[])],alt:fa>=1?`Uitkomst: modulus ${nl(r)}, argument ${hoek(g)}`:'De pijlen naar z en w'}),
    steps:[{t:'Bereken modulus en argument',type:'getal',hint:maal?`${nl(r1_)} × ${nl(r2_)} en ${hoek(g1)} + ${hoek(g2)}`:`${nl(r1_)} : ${nl(r2_)} en ${hoek(g1)} − ${g2<0?'('+hoek(g2)+')':hoek(g2)}`,velden:[{l:'modulus',a:r,tol:.006,toon:nl(r2(r))},hoekVeld('argument (in graden)',g)],
      diagFn:v=>maal&&Math.abs(v[0]-(r1_+r2_))<.01&&r1_+r2_!==r?'De moduli vermenigvuldig je.':!maal&&Math.abs(v[0]-r1_*r2_)<.01?'Bij delen deel je de moduli.':!maal&&Math.abs(((v[1]-(g1+g2))%360+540)%360-180)<.06&&g2!==0?'Bij delen trek je de argumenten af.':'',
      tip:maal?`${nl(r1_)} · ${nl(r2_)} en ${g1}° + ${g2}°`:`${nl(r1_)} : ${nl(r2_)} en ${g1}° − ${g2}°`,uit:`${pool(r1_,g1)} ${op} ${pool(r2_,g2)} = ${pool(r,g)}`}],
    res:`= ${pool(r,g)}`};
}
function vMacht(){
  const cart=Math.random()<.6;let r,g,label;
  if(cart){const z=kies([C(1,1),C(1,-1),C(0,2),C(-1,1),C(1,0)].slice(0,4));r=absC(z);g=argD(z);label=haak(z);}
  else{r=kies([1,2]);g=kies([30,45,60,90,120]);label=`(${pool(r,g)})`;}
  const n=rnd(2,8),R=r**n,G=norm(n*g),z=P(r,g),u=P(R,G),rS=Math.abs(r-Math.SQRT2)<1e-9?'√2':nl(r),heel=Math.abs(R-Math.round(R))<1e-9&&Math.abs(G%90)<1e-9;
  const stappen=[];
  if(cart)stappen.push({t:'Schrijf het grondtal in poolvorm',tussen:true,type:'getal',hint:'r = |z| en φ = arg(z).',velden:[{l:'r',a:r,tol:.006,toon:nl(r2(r))},hoekVeld('φ (in graden)',g)],tip:'Bereken modulus en argument.',uit:`${label} = ${r===1?'':rS+' · '}e^(i·${piS(g)})`});
  stappen.push({t:`Bereken de modulus en het argument van de ${n}e macht`,type:'getal',hint:`Modulus: ${rS.startsWith("√")?"("+rS+")":rS}${sup(n)}. Argument: ${n} × ${hoek(g)}, eventueel min een veelvoud van 360°.`,velden:[{l:'modulus',a:R,tol:Math.max(.006,R*1e-6),toon:nl(r2(R))},hoekVeld('argument (in graden)',G)],
    diagFn:v=>Math.abs(v[0]-r*n)<.01&&Math.abs(r*n-R)>.01?'Neem de modulus tot de macht, niet keer n.':'',tip:`${rS.startsWith("√")?"("+rS+")":rS}${sup(n)} ≈ ${nl(r2(R))} en ${n} × ${hoek(g)} = ${hoek(n*g)}`,uit:`${label}${sup(n)} = ${pool(R,G)}${heel?` = ${cz(C(Math.round(u.re),Math.round(u.im)))}`:''}`});
  return {tag:'machten (De Moivre)',ask:'De Moivre: (r · e^(iφ))ⁿ = rⁿ · e^(inφ). De modulus tot de macht, het argument keer n.',big:`Bereken ${label}${sup(n)} in poolvorm.`,cap:['Machten','Elke keer vermenigvuldigen: weer draaien en rekken.'],
    scene:fa=>{const klaar=fa>=(cart?2:1),alle=[];for(let k=1;k<=n;k++)alle.push(P(r**k,norm(k*g)));const s=past(...alle,C(1));
      const beeld=t=>{const m=klaar?Math.max(1,Math.min(n,1+Math.floor(t*(n-1)+1e-9))):1,pts=alle.slice(0,m);return vlak({s,pijlen:pts.map((p,i)=>({z:p,kleur:i===pts.length-1&&klaar?INKT:VAK,stippel:i>0&&i<pts.length-1})),punten:klaar&&m===n?[{z:u,t:`${label}${sup(n)}`,kleur:INKT,links:u.re<0}]:[{z,t:label}],alt:klaar?`${label} tot de ${n}e: modulus ${nl(r2(R))}, argument ${hoek(G)}`:`Het punt ${label}`});};
      return klaar?beweeg(beeld,500*n):beeld(0);},
    steps:stappen,res:`${label}${sup(n)} = ${pool(R,G)}`};
}
function vWortel(){
  const n=kies([2,3,4,5,6]),ri=kies([1,1,2,3]),G=kies([0,30,45,60,90,120,180,-90,-60]),R=ri**n,stap=360/n,g0=G/n;
  const ws=[...Array(n)].map((_,k)=>P(ri,g0+k*stap)),doel=P(R,G);
  // elke wortel telt goed: de hoek mag op een veelvoud van 360° / n na kloppen
  const wortelVeld={l:'argument van een wortel (in graden)',a:g0,toon:nl(r1(g0)),e:'°',tekst:true,check:t=>{const w=getal(t);if(w==null)return false;const d=((w-g0)%stap+stap*1.5)%stap-stap/2;return Math.abs(d)<=.06;}};
  return {tag:'n-de-machtswortels',ask:`Er zijn ${n} getallen z met zⁿ = ${pool(R,G)}. Ze liggen op een cirkel, als hoekpunten van een regelmatige ${n}-hoek.`,big:`Los op: z${sup(n)} = ${pool(R,G)}.`,cap:['Wortels','Allemaal even ver van 0, gelijk verdeeld over de cirkel.'],
    scene:fa=>{const s=past(...ws,doel);return vlak({s,vlakken:fa>=2&&n>2?[{pts:ws}]:[],pijlen:[{z:doel,kleur:AMB}],punten:[{z:doel,t:`z${sup(n)}`,kleur:AMB,links:doel.re<0},...ws.slice(0,fa>=2?n:fa>=1?1:0).map((p,k)=>({z:p,t:`z${'₀₁₂₃₄₅'[k]}`,links:p.re<-.1}))],hoeken:fa>=1?[{z:ws[0],r:.7*ri,tekst:hoek(g0)}]:[],alt:fa>=2?`${n} wortels op een cirkel met straal ${nl(ri)}`:`Het getal ${pool(R,G)}`});},
    steps:[{t:'Modulus en hoek van een wortel',tussen:true,type:'getal',hint:`De modulus is de ${n}e-machtswortel van ${nl(R)}. Een hoek is ${hoek(G)} : ${n}.`,velden:[{l:'modulus',a:ri,tol:.006},wortelVeld],
        diagFn:v=>Math.abs(v[0]-R/n)<.01&&Math.abs(R/n-ri)>.01?`Neem de ${n}e-machtswortel, niet delen door ${n}.`:Math.abs(v[1]-G)<.06&&G!==0?`Deel de hoek nog door ${n}.`:'',tip:`${nl(R)}^(1/${n}) en ${hoek(G)} : ${n}`,uit:`z₀ = ${pool(ri,g0)}`},
      {t:'Hoeveel graden liggen de wortels uit elkaar?',type:'getal',hint:`De ${n} wortels verdelen de hele cirkel (360°) in gelijke stukken.`,velden:[{l:'hoek tussen twee wortels',a:stap,tol:.06,e:'°'}],
        diag:[[n,`Je hebt ${n} wortels. Deel 360° door ${n}.`]].filter(d=>d[0]!==stap),tip:`360° : ${n}`,uit:`Om de ${hoek(stap)} een wortel: ${ws.map(p=>hoek(argD(p))).join(', ')}.`}],
    res:`z${sup(n)} = ${pool(R,G)}: ${n} wortels, modulus ${nl(ri)}`};
}
const LEVELS=[
  {id:1,title:'Naar poolvorm',desc:'Van a + bi naar r · e^(iφ): modulus en argument.',ex:'1 + i = √2 · e^(i·π/4)',maak:vNaarPool},
  {id:2,title:'Naar a + bi',desc:'Van r · e^(iφ) terug naar a + bi met cos en sin.',ex:'2 · e^(i·π/3) = 1 + 1,73i',maak:vNaarCart},
  {id:3,title:'Formule van Euler',desc:'e^(iφ) ligt op de eenheidscirkel. e^(iπ) = −1.',ex:'e^(i·π/2) = i',maak:vEuler},
  {id:4,title:'Vermenigvuldigen en delen',desc:'Moduli keer of gedeeld door, argumenten plus of min.',ex:'2e^(i·30°) · 3e^(i·45°) = 6e^(i·75°)',maak:vMaal},
  {id:5,title:'Machten (De Moivre)',desc:'Modulus tot de macht, argument keer n.',ex:'(1 + i)⁸ = 16',maak:vMacht},
  {id:6,title:'n-de-machtswortels',desc:'zⁿ = w heeft n oplossingen op een regelmatige n-hoek.',ex:'z³ = 8: 2, 2e^(i·2π/3), 2e^(i·4π/3)',maak:vWortel},
  {id:7,title:'Alles door elkaar',desc:'Kies zelf de goede aanpak.',ex:'mix',maak:()=>kies([vNaarPool,vNaarCart,vEuler,vMaal,vMacht,vWortel])()},
];
const startBeeld=()=>{const ws=[0,72,144,216,288].map(g=>P(2,g+18));return vlak({s:1.3,vlakken:[{pts:ws}],pijlen:ws.map(z=>({z})),punten:ws.map(z=>({z})),hoeken:[{z:ws[0],r:.6,tekst:'18°'}],kop:'z⁵ = 32i',alt:'De vijf oplossingen van z⁵ = 32i vormen een regelmatige vijfhoek'});};

/* ---------- Vrij proberen ---------- */
const MODI=[['macht','Machten zⁿ'],['wortel','Wortels'],['euler','Eenheidscirkel']];
let V=(()=>{const v=lees('vrij',null);return v&&v.z&&MODI.some(m=>m[0]===v.m)?v:{z:C(1,1),n:4,m:'macht',g:60};})();
function vrijBeeld(){
  bewaar('vrij',V);const {z,n,m,g}=V,rw=(a,c)=>`<tr><td>${a}</td><td>${esc(c)}</td></tr>`;
  if(m==='euler'){const e=P(1,g);TK=null;
    toon(vlak({s:2.6,pijlen:[{z:e},{van:C(e.re),z:e,kleur:AMB,stippel:true}],punten:[{z:e,t:`e^(i·${piS(g)})`,links:e.re<0},{z:C(e.re),t:`cos = ${nl(r2(e.re))}`,kleur:AMB,links:e.re>0}],hoeken:[{z:e,r:.35,tekst:hoek(g)}],vlakken:[{pts:[C(0),C(e.re),e]}],alt:`e^(iφ) bij φ = ${hoek(g)}: ${cz(C(r2(e.re),r2(e.im)))}`}));
    caption(esc(`e^(i·${piS(g)}) = ${cz(C(r2(e.re),r2(e.im)))}`),'cos φ is het reële deel, sin φ het imaginaire deel.');
    $('#vtab').innerHTML=rw('φ',`${hoek(g)} = ${piS(g)}`)+rw('cos φ',nl(r2(e.re)))+rw('sin φ',nl(r2(e.im)));return;}
  const r=absC(z),a=argD(z);
  let pts=[],o={handles:[{k:'z',z,naam:'Punt z',t:'z'}],pijlen:[],punten:[],vlakken:[]};
  if(m==='macht'){for(let k=2;k<=n;k++)pts.push(P(r**k,norm(k*a)));o.pijlen=[{z},...pts.map((p,i)=>({z:p,kleur:i===pts.length-1?INKT:VAK,stippel:i<pts.length-1}))];
    if(pts.length)o.punten.push({z:pts.at(-1),t:`z${'⁰¹²³⁴⁵⁶⁷⁸'[n]}`,kleur:INKT,links:pts.at(-1).re<0});}
  else{if(r>1e-9)pts=[...Array(n)].map((_,k)=>P(r**(1/n),(a+k*360)/n));o.vlakken=pts.length>2?[{pts}]:[];o.pijlen=[{z}];o.punten=pts.map(p=>({z:p,kleur:AMB}));}
  o.s=Math.max(.15,past(z,...pts,C(1.2)));o.alt=m==='macht'?`z = ${cz(C(r2(z.re),r2(z.im)))} en de machten tot en met ${n}`:`De ${n} wortels van z = ${cz(z)}`;
  TK={get:()=>[V.z.re,V.z.im],zet:(k,x,y)=>{V.z=C(x,y);vrijBeeld();},stap:.5};
  toon(vlak(o));
  const u=m==='macht'?(pts.at(-1)||z):pts[0];
  caption(esc(m==='macht'?`z${'⁰¹²³⁴⁵⁶⁷⁸'[n]} = ${u?pool(r2(absC(u)),r1(argD(u))):'0'}`:`${n} wortels met modulus ${nl(r2(r**(1/n)))}`),m==='macht'?'Elke keer: weer draaien over φ en rekken met r.':`Om de ${hoek(360/n)} een wortel.`);
  $('#vtab').innerHTML=rw('z',`${cz(z)} = ${r>1e-9?pool(r2(r),r1(a)):'0'}`)+(m==='macht'?rw(`z${'⁰¹²³⁴⁵⁶⁷⁸'[n]}`,u&&r>1e-9?`${pool(r2(absC(u)),r1(norm(n*a)))} ≈ ${cz(C(r2(u.re),r2(u.im)))}`:'0'):rw('wortels',pts.map(p=>hoek(argD(p))).join(' · ')||'—'));
}
function renderVrij(){
  const m=V.m;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies wat je onderzoekt. Bij Machten en Wortels sleep je het punt z (of Tab en de pijltjes). Bij de eenheidscirkel draai je de hoek φ.</p>','Bekijk machten, wortels en de eenheidscirkel.')}
    <div class="pick"><h3 id="mlbl">Kies wat je onderzoekt</h3><span class="seg" role="group" aria-labelledby="mlbl">${MODI.map(([k,t])=>`<button type="button" data-m="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span>
      ${m==='euler'?schuif('g','φ',-180,360,15,V.g):schuif('n','n',2,8,1,V.n)}</div>
    <table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{V.m=b.dataset.m;renderVrij();$(`[data-m="${V.m}"]`)?.focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);V[k]=+s.value;$('#o_'+k).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Poolvorm',s:[
    {id:'pe-afstand',t:'Afstand en hoek',p:'Je kunt een punt ook vastleggen met de afstand <b>r</b> tot 0 en de hoek <b>φ</b> met de positieve reële as. Voor 1 + i is r = √2 ≈ 1,41 en φ = 45°.',sc:()=>vlak({s:1.8,pijlen:[{z:C(1,1)}],hoeken:[{z:C(1,1),r:.5,tekst:'45°'}],vlakken:[{pts:[C(0),C(1),C(1,1)]}],punten:[{z:C(1,1),t:'1 + i'}],alt:'1 + i met afstand √2 en hoek 45°'})},
    {id:'pe-terug',t:'Terug naar a + bi',p:'Met cos en sin vind je a en b terug: <b>a = r · cos φ</b> en <b>b = r · sin φ</b>. Dus z = r(cos φ + i · sin φ).',sc:()=>vlak({pijlen:[{z:P(3,60)}],hoeken:[{z:P(3,60),r:.8,tekst:'60°'}],vlakken:[{pts:[C(0),C(1.5),P(3,60)]}],punten:[{z:P(3,60),t:'1,5 + 2,6i'},{z:C(1.5),t:'3 · cos 60°',kleur:AMB}],alt:'r = 3 en φ = 60° geven 1,5 + 2,6i'})},
    {id:'pe-radialen',t:'Hoeken in π',p:'In het hoger onderwijs schrijf je hoeken vaak in <b>radialen</b>: π is 180°. Dus 45° = π/4, 90° = π/2 en 360° = 2π.',sc:()=>vlak({s:2.6,punten:[[0,'0'],[45,'π/4'],[90,'π/2'],[180,'π'],[270,'3π/2']].map(([g,t])=>({z:P(1,g),t,links:g===180})),hoeken:[{z:P(1,90),r:.3}],alt:'Hoeken op de eenheidscirkel in radialen'})}]},
  {n:'Euler',s:[
    {id:'pe-euler',t:'e^(iφ)',p:'De <b>formule van Euler</b>: e^(iφ) = cos φ + i · sin φ. Het getal e^(iφ) ligt op de <b>eenheidscirkel</b> (straal 1), onder hoek φ.',sc:()=>vlak({s:2.6,pijlen:[{z:P(1,50)}],hoeken:[{z:P(1,50),r:.35,tekst:'φ'}],vlakken:[{pts:[C(0),C(Math.cos(50*RAD)),P(1,50)]}],punten:[{z:P(1,50),t:'e^(iφ)'}],alt:'e^(iφ) op de eenheidscirkel'})},
    {id:'pe-mooiste',t:'De mooiste formule',p:'Neem φ = π: e^(iπ) = cos π + i · sin π = −1 + 0i. Dus <b>e^(iπ) = −1</b>, of e^(iπ) + 1 = 0. Daarin staan de vijf belangrijkste getallen: 0, 1, e, i en π.',sc:()=>vlak({s:2.6,bogen:[{a:C(1),w:C(-1),tekst:'π'}],punten:[{z:C(1),t:'1'},{z:C(-1),t:'e^(iπ) = −1',links:true}],alt:'Een halve draai: e^(iπ) = −1'})},
    {id:'pe-poolvorm',t:'Poolvorm',p:'Zo wordt elk complex getal <b>z = r · e^(iφ)</b>. Voorbeeld: 1 + i = √2 · e^(i·π/4). Met e-machten wordt vermenigvuldigen heel eenvoudig.',sc:()=>vlak({s:1.8,pijlen:[{z:C(1,1)}],hoeken:[{z:C(1,1),r:.5,tekst:'π/4'}],punten:[{z:C(1,1),t:'√2 · e^(i·π/4)'}],alt:'1 + i in poolvorm'})}]},
  {n:'Rekenen in poolvorm',s:[
    {id:'pe-maal',t:'Vermenigvuldigen',p:'Met de rekenregels voor machten: r₁e^(ia) · r₂e^(ib) = <b>r₁r₂ · e^(i(a + b))</b>. Moduli keer, argumenten plus. Dat is het draaien en rekken van het begin.',sc:()=>{const z=P(2,30),w=P(1.5,45),u=mul(z,w);return vlak({pijlen:[{z},{z:w,kleur:AMB},{z:u,kleur:INKT}],hoeken:[{z,r:.6,tekst:'30°'},{z:w,r:1,kleur:AMB,tekst:'45°'},{z:u,r:1.5,kleur:INKT,tekst:'75°'}],alt:'2e^(i30°) keer 1,5e^(i45°) is 3e^(i75°)'});}},
    {id:'pe-moivre',t:'De Moivre',p:'Machten worden dan makkelijk: (r · e^(iφ))ⁿ = <b>rⁿ · e^(inφ)</b>. Voorbeeld: (1 + i)⁸ = (√2)⁸ · e^(i·8·π/4) = 16 · e^(i·2π) = <b>16</b>.',sc:()=>{const alle=[1,2,3,4,5,6,7,8].map(k=>P(Math.SQRT2**k,45*k));return beweeg(t=>{const m=1+Math.floor(t*7+1e-9),pts=alle.slice(0,m);return vlak({s:.27,pijlen:pts.map((p,i)=>({z:p,kleur:i===7?INKT:VAK,stippel:i<m-1})),punten:m===8?[{z:pts[7],t:'(1 + i)⁸ = 16',kleur:INKT,links:true}]:[],alt:'De machten van 1 + i draaien steeds 45° en rekken met √2'});},4000);}}]},
  {n:'Wortels',s:[
    {id:'pe-drie',t:'Drie wortels',p:'Los op: z³ = 8. Eén oplossing ken je: 2. Maar 8 = 8 · e^(i·2π) = 8 · e^(i·4π) ook. Delen door 3 geeft drie hoeken: <b>0, 2π/3 en 4π/3</b>.',sc:()=>{const ws=[0,120,240].map(g=>P(2,g));return vlak({s:1.3,vlakken:[{pts:ws}],pijlen:ws.map(z=>({z})),punten:ws.map((z,k)=>({z,t:['2','2e^(i·2π/3)','2e^(i·4π/3)'][k],links:k===2})),alt:'De drie oplossingen van z³ = 8 vormen een gelijkzijdige driehoek'});}},
    {id:'pe-nhoek',t:'Een regelmatige n-hoek',p:'zⁿ = w (met w ≠ 0) heeft altijd <b>n oplossingen</b>. Ze liggen allemaal op afstand ⁿ√|w| van 0 en <b>360° : n</b> uit elkaar. Vanaf n = 3 zijn het de hoekpunten van een regelmatige n-hoek.',sc:()=>startBeeld()},
    {id:'pe-eenheid',t:'Eenheidswortels',p:'De oplossingen van zⁿ = 1 heten de <b>eenheidswortels</b>. Bij n = 6: zes punten op de eenheidscirkel, om de 60°. 1 is er altijd een van.',sc:()=>{const ws=[0,60,120,180,240,300].map(g=>P(1,g));return vlak({s:2.6,vlakken:[{pts:ws}],punten:ws.map(z=>({z})),alt:'De zes zesdemachtswortels van 1'});}}]}
];

const LAB={id:'poolvorm-euler',titel:'Poolvorm en Euler',LEVELS,startBeeld,startCap:'Poolvorm en Euler',WALKS,HULP,renderVrij,
  leerpadNoot:'Eerst modulus en argument oefenen? Dat kan bij <a href="complexe-getallen.html">Rekenen met complexe getallen</a>.',
  uitlegInfo:['Wat is e?','e ≈ 2,718 is het grondtal van de natuurlijke logaritme. De formule van Euler laat zien dat e-machten met i erin precies draaien op de eenheidscirkel.'],
  doelen:['Je kunt een complex getal omzetten naar poolvorm r · e^(iφ) en terug naar a + bi.','Je kent de formule van Euler, e^(iφ) = cos φ + i · sin φ, en je weet dat e^(iπ) = −1.','Je kunt in poolvorm vermenigvuldigen en delen.','Je kunt machten berekenen met De Moivre.','Je kunt de n oplossingen van zⁿ = w vinden.'],
  opRij:`<table><thead><tr><th>Wat</th><th>Regel</th></tr></thead><tbody>
    <tr><td>poolvorm</td><td>z = r · e^(iφ), r = |z|, φ = arg(z)</td></tr>
    <tr><td>Euler</td><td>e^(iφ) = cos φ + i · sin φ</td></tr>
    <tr><td>vermenigvuldigen</td><td>r₁e^(ia) · r₂e^(ib) = r₁r₂ · e^(i(a + b))</td></tr>
    <tr><td>De Moivre</td><td>(r · e^(iφ))ⁿ = rⁿ · e^(inφ)</td></tr>
    <tr><td>wortels</td><td>zⁿ = R · e^(iΦ): z = ⁿ√R · e^(i(Φ + k · 360°)/n), k = 0 … n − 1</td></tr></tbody></table>
    <p class="hand">π rad = 180°.</p>`};
// Opent een leerling een hulpknop, dan stopt Speel alles af: anders springt de stap weg tijdens het lezen.
document.addEventListener('click',e=>{if(speel&&e.target.closest('.uh-knop')){stopSpeel();const b=$('#wspeel');if(b)b.textContent='▶ Speel alles af';}});
