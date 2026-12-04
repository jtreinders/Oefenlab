/* Rekenen met letters: termen samennemen, machten, haakjes en breuken (leerjaar 2, #563). */
const SUPL={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sup=n=>n===1?'':String(n).split('').map(c=>SUPL[c]).join('');
// term(c,'a',n): 8a⁵, a⁵, −a⁵, 7
const term=(c,l='',n=1)=>{if(!l||n===0)return nl(c).replace('-','−');const k=c===1?'':c===-1?'−':nl(c).replace('-','−');return k+l+sup(n);};
// som van termen [[c,'a',n],...] → "3a + 5b − 2a"
const som=ts=>ts.map((t,i)=>{const s=term(Math.abs(t[0]),t[1],t[2]??1);return i===0?(t[0]<0?'−'+s:s):(t[0]<0?' − ':' + ')+s;}).join('');
const LETTERS2=['a','b','x','p','t'];

/* ---------- beelden ---------- */
function blad(top,regels=[],alt){
  let o=tekst(280,120,top,'l-groot');
  regels.forEach((r,i)=>o+=tekst(280,210+i*62,r,'l-regel'));
  return {svg:o,vb:'0 0 560 460',alt:alt||(top+(regels.length?'. '+regels.join('. '):''))};
}
// rij factoren: groepen [{n,l,cls}] als blokjes
function factoren(groepen,kop,onder){
  const tot=groepen.reduce((s,g)=>s+g.n,0),w=Math.min(56,460/Math.max(tot,1)),x0=280-(tot*w+(groepen.length-1)*20)/2;
  let o=tekst(280,90,kop,'l-groot'),x=x0;
  groepen.forEach((g,gi)=>{for(let i=0;i<g.n;i++){o+=`<rect class="${g.cls||'l-fac'}" x="${f1(x+2)}" y="180" width="${f1(w-4)}" height="${f1(w-4)}" rx="8"/>`+tekst(x+w/2,180+w/2+8,g.l,'l-fact');x+=w;}
    if(gi<groepen.length-1){o+=tekst(x+10,180+w/2+8,'·','l-fact');x+=20;}});
  if(onder)o+=tekst(280,330,onder,'l-regel');
  return {svg:o,vb:'0 0 560 460',alt:`${kop}. ${onder||''}`};
}
const startBeeld=()=>factoren([{n:3,l:'a'},{n:2,l:'a',cls:'l-fac2'}],'a³ · a² = a⁵','5 keer a');

/* ---------- 1. termen samennemen ---------- */
function vSamen(){
  if(Math.random()<.5){const [p,q]=hussel(LETTERS2).slice(0,2).sort(),c=[rnd(1,9),rnd(1,9)*kies([1,-1]),rnd(1,9)*kies([1,-1]),rnd(1,9)*kies([1,-1])],A=c[0]+c[2],B=c[1]+c[3];
    const opg=som([[c[0],p],[c[1],q],[c[2],p],[c[3],q]]),uit=som([[A,p],[B,q]].filter(t=>t[0]!==0))||'0';
    return {tag:'termen samennemen',ask:'Neem gelijksoortige termen samen.',big:opg,cap:['Gelijksoortige termen','Termen met dezelfde letter(s) en dezelfde macht mag je samennemen. Het teken hoort bij de term erachter.'],
      scene:fa=>blad(opg,fa>=1?[`${p}-termen: ${som([[c[0],p],[c[2],p]])}`,`${q}-termen: ${som([[c[1],q],[c[3],q]])}`].concat(fa>=2?[`= ${uit}`]:[]):[]),
      steps:[{t:'Samennemen',type:'getal',hint:`Neem eerst de ${p}-termen samen, dan de ${q}-termen. Let op het teken vóór elke term.`,velden:[{l:`getal bij ${p}`,a:A},{l:`getal bij ${q}`,a:B}],
        diag:[[Math.abs(c[0])+Math.abs(c[2]),Math.abs(c[1])+Math.abs(c[3]),'Let op de mintekens: die horen bij de term erachter.']].filter(d=>d[0]!==A||d[1]!==B),uit:`${opg} = ${uit}`}],
      res:`= ${uit}`};}
  const l=kies(['x','a']);let c;do{c=[rnd(1,6),rnd(1,8)*kies([1,-1]),rnd(1,5)*kies([1,-1]),rnd(1,8)*kies([1,-1])];}while(c[0]+c[2]===0||c[1]+c[3]===0);const A=c[0]+c[2],B=c[1]+c[3];
  const opg=som([[c[0],l,2],[c[1],l],[c[2],l,2],[c[3],l]]),uit=som([[A,l,2],[B,l]].filter(t=>t[0]!==0))||'0';
  return {tag:'termen met machten',ask:`Neem gelijksoortige termen samen. ${l}² en ${l} zijn verschillende termen.`,big:opg,cap:['Gelijksoortig?',`${l}² en ${l} zijn niet gelijksoortig: die mag je niet samennemen.`],
    scene:fa=>blad(opg,fa>=1?[`${l}²-termen: ${som([[c[0],l,2],[c[2],l,2]])}`,`${l}-termen: ${som([[c[1],l],[c[3],l]])}`].concat(fa>=2?[`= ${uit}`]:[]):[]),
    steps:[{t:'Gelijksoortig?',tussen:true,type:'keuze',hint:'Gelijksoortig betekent: dezelfde letter met dezelfde macht.',opts:hussel([{t:`${l}² en ${l} zijn verschillend: apart samennemen`,ok:true},{t:`alles bij elkaar optellen`,f:`${l}² is ${l} · ${l}. Dat is iets anders dan ${l}.`}]),uit:`Neem de ${l}²-termen en de ${l}-termen apart samen.`},
      {t:'Samennemen',type:'getal',hint:`${l}²-termen: ${c[0]} en ${c[2]}. ${l}-termen: ${c[1]} en ${c[3]}.`,velden:[{l:`getal bij ${l}²`,a:A},{l:`getal bij ${l}`,a:B}],uit:`${opg} = ${uit}`}],
    res:`= ${uit}`};
}

/* ---------- 2. vermenigvuldigen ---------- */
function vKeer(){
  const c1=rnd(2,7),c2=rnd(2,6)*kies([1,1,-1]);
  if(Math.random()<.5){const [p,q]=hussel(LETTERS2).slice(0,2).sort(),opg=`${term(c1,p)} · ${c2<0?'('+term(c2,q)+')':term(c2,q)}`,r=c1*c2;
    return {tag:'vermenigvuldigen',ask:'Vermenigvuldig.',big:opg,cap:['Vermenigvuldigen','Getallen keer getallen, letters keer letters. 3a · 4b = 3 · 4 · a · b = 12ab.'],
      scene:fa=>blad(opg,fa>=1?[`= ${c1} · ${nl(c2)} · ${p} · ${q}`].concat(fa>=2?[`= ${term(r,p+q)}`]:[]):[]),
      steps:[{t:'Het getal ervoor',type:'getal',hint:`Vermenigvuldig ${c1} en ${nl(c2)}. De letters blijven: ${p}${q}.`,velden:[{l:`getal bij ${p}${q}`,a:r}],diag:[[c1+c2,'Bij vermenigvuldigen doe je keer, niet plus.']],uit:`${opg} = ${term(r,p+q)}`}],
      res:`= ${term(r,p+q)}`};}
  const l=kies(LETTERS2),opg=`${term(c1,l)} · ${c2<0?'('+term(c2,l)+')':term(c2,l)}`,r=c1*c2;
  return {tag:'vermenigvuldigen',ask:'Vermenigvuldig.',big:opg,cap:['Dezelfde letter',`${l} · ${l} = ${l}². Twee keer dezelfde letter geeft een kwadraat.`],
    scene:fa=>fa>=1?factoren([{n:1,l:nl(c1)},{n:1,l},{n:1,l:nl(c2)},{n:1,l,cls:'l-fac2'}],opg,fa>=2?`= ${term(r,l,2)}`:`${l} · ${l} = ?`):blad(opg),
    steps:[{t:'Getal en macht',type:'getal',hint:`${c1} · ${nl(c2)} = ? En ${l} · ${l} = ${l}².`,velden:[{l:'getal',a:r},{l:`macht van ${l}`,a:2}],diag:[[r,1,`${l} · ${l} is ${l}², niet ${l}.`],[c1+c2,2,'Getallen vermenigvuldig je.']],uit:`${opg} = ${term(r,l,2)}`}],
    res:`= ${term(r,l,2)}`};
}

/* ---------- 3. machten vermenigvuldigen ---------- */
function vMachtKeer(){
  const l=kies(LETTERS2),m=rnd(2,5),n=rnd(2,5),c1=rnd(1,5),c2=rnd(1,5),opg=`${term(c1,l,m)} · ${term(c2,l,n)}`,c=c1*c2;
  return {tag:'machten vermenigvuldigen',ask:'Schrijf zo kort mogelijk.',big:opg,cap:['Machten vermenigvuldigen',`${l}${sup(m)} · ${l}${sup(n)}: schrijf uit en tel de factoren. De exponenten tel je op.`],
    scene:fa=>factoren([{n:m,l},{n:n,l,cls:'l-fac2'}],opg,fa>=2?`${m} + ${n} = ${m+n} keer ${l}: ${term(c,l,m+n)}`:fa>=1?`${m} + ${n} = ? keer ${l}`:''),
    steps:[{t:'Getal en macht',type:'getal',hint:`Getallen: ${c1} · ${c2}. Letters: ${m} keer ${l} en nog ${n} keer ${l}.`,velden:[{l:'getal',a:c},{l:`macht van ${l}`,a:m+n}],
      diag:[[c,m*n,'Bij vermenigvuldigen tel je de exponenten op. Schrijf het uit om te zien waarom.'],[c1+c2,m+n,'De getallen vermenigvuldig je.']].filter(d=>!(d[0]===c&&d[1]===m+n)),uit:`${opg} = ${term(c,l,m+n)}`}],
    res:`= ${term(c,l,m+n)}`};
}

/* ---------- 4. macht van een macht en van een product ---------- */
function vMachtMacht(){
  const l=kies(LETTERS2),m=rnd(2,4),n=rnd(2,3),c=kies([1,1,2,3]),opg=c===1?`(${l}${sup(m)})${sup(n)}`:`(${term(c,l,m)})${sup(n)}`,C=c**n;
  return {tag:'macht van een macht',ask:'Schrijf zo kort mogelijk.',big:opg,cap:['Macht van een macht',`(${l}${sup(m)})${sup(n)} betekent ${n} keer ${l}${sup(m)}. De exponenten vermenigvuldig je.${c>1?` Ook het getal gaat tot de macht ${n}.`:''}`],
    scene:fa=>factoren(Array.from({length:n},(_,i)=>({n:m,l,cls:i%2?'l-fac2':'l-fac'})),opg,fa>=2?`${c>1?`${c}${sup(n)} = ${C}; `:''}${n} · ${m} = ${m*n} keer ${l}: ${term(C,l,m*n)}`:fa>=1?`${n} groepjes van ${m} keer ${l}`:''),
    steps:[{t:'Getal en macht',type:'getal',hint:`${c>1?`${c}${sup(n)} = ${C}. `:''}Je hebt ${n} groepjes van ${m} keer ${l}.`,velden:[{l:'getal',a:C},{l:`macht van ${l}`,a:m*n}],
      diag:[[C,m+n,'Bij een macht van een macht vermenigvuldig je de exponenten.'],[c,m*n,`Ook het getal ${c} gaat tot de macht ${n}.`],[c*n,m*n,`${c}${sup(n)} is niet ${c} · ${n}.`]].filter(d=>!(d[0]===C&&d[1]===m*n)),uit:`${opg} = ${term(C,l,m*n)}`}],
    res:`= ${term(C,l,m*n)}`};
}

/* ---------- 5. machten delen ---------- */
function vMachtDeel(){
  const l=kies(LETTERS2),n=rnd(1,4),m=n+rnd(1,4),c2=rnd(1,5),k=rnd(1,6),c1=c2*k,opg=`${term(c1,l,m)} : ${term(c2,l,n)}`;
  return {tag:'machten delen',ask:'Schrijf zo kort mogelijk.',big:opg,cap:['Machten delen',`Deel de getallen. Bij de letters streep je weg: de exponenten trek je af.`],
    scene:fa=>factoren([{n:m,l}],`${term(c1,l,m)} : ${term(c2,l,n)}`,fa>=2?`${m} − ${n} = ${m-n} keer ${l} over: ${term(k,l,m-n)}`:fa>=1?`streep ${n} keer ${l} weg`:''),
    steps:[{t:'Getal en macht',type:'getal',hint:`${c1} : ${c2} = ${k}. Van de ${m} keer ${l} streep je er ${n} weg.`,velden:[{l:'getal',a:k},{l:`macht van ${l}`,a:m-n}],
      diag:[[k,m/n,'Bij delen trek je de exponenten af, je deelt ze niet.'],[c1-c2,m-n,'De getallen deel je.']].filter(d=>!(d[0]===k&&d[1]===m-n)),uit:`${opg} = ${term(k,l,m-n)}`}],
    res:`= ${term(k,l,m-n)}`};
}

/* ---------- 6. optellen of vermenigvuldigen? ---------- */
function vOptelKeer(){
  const l=kies(LETTERS2),m=rnd(2,5);
  if(Math.random()<.5){const keer=Math.random()<.5,opg=keer?`${l}${sup(m)} · ${l}${sup(m)}`:`${l}${sup(m)} + ${l}${sup(m)}`,goed=keer?`${l}${sup(2*m)}`:`2${l}${sup(m)}`,fout=keer?`2${l}${sup(m)}`:`${l}${sup(2*m)}`;
    return {tag:'optellen of vermenigvuldigen?',ask:'Kies de goede uitkomst.',big:opg,cap:['Plus of keer?','Bij optellen blijft de macht gelijk: je telt hoeveel stuks. Bij vermenigvuldigen tel je de exponenten op.'],
      scene:fa=>keer?factoren([{n:m,l},{n:m,l,cls:'l-fac2'}],opg,fa>=1?`${2*m} keer ${l}`:''):blad(opg,fa>=1?[`= 1 · ${l}${sup(m)} + 1 · ${l}${sup(m)}`,`= ${goed}`]:[]),
      steps:[{t:'De uitkomst',type:'keuze',hint:keer?'Schrijf beide machten uit en tel alle factoren.':`Je hebt 2 stuks ${l}${sup(m)}, net als 3 appels + 3 appels.`,opts:hussel([{t:goed,ok:true},{t:fout,f:keer?'Dat is optellen. Bij keer tel je de exponenten op.':'Dat is vermenigvuldigen. Bij plus blijft de macht hetzelfde.'},{t:m*m===2*m?`2${l}${sup(2*m)}`:`${l}${sup(m*m)}`,f:'Dat klopt niet. Schrijf de machten uit en tel.'}]),uit:`${opg} = ${goed}`}],
      res:`= ${goed}`};}
  const c=[rnd(2,7),rnd(1,5)*kies([1,-1]),rnd(1,4)*kies([1,-1])],A=c[0]+c[1]+c[2],opg=som(c.map(x=>[x,l,m]));
  return {tag:'machten optellen',ask:'Neem samen.',big:opg,cap:['Machten optellen','Alle termen hebben dezelfde letter en macht. Tel alleen de getallen ervoor op. De macht blijft.'],
    scene:fa=>blad(opg,fa>=1?[`= (${c.map(nl).join(' + ').replace(/\+ -/g,'− ').replace(/-/g,'−')}) · ${l}${sup(m)}`,`= ${term(A,l,m)}`]:[]),
    steps:[{t:'Getal en macht',type:'getal',hint:'Tel de getallen op. De macht verandert niet.',velden:[{l:'getal',a:A},{l:`macht van ${l}`,a:m}],diag:[[A,3*m,'Bij optellen blijft de macht gelijk.']],uit:`${opg} = ${term(A,l,m)}`}],
    res:`= ${term(A,l,m)}`};
}

/* ---------- 7. haakjes wegwerken ---------- */
function vHaakjes(){
  const l=kies(['a','x','p']),soort=kies(['getal','getal','min','letter']);
  if(soort==='letter'){const q=rnd(1,8)*kies([1,-1]),opg=`${l}(${l} ${q<0?'−':'+'} ${Math.abs(q)})`,uit=som([[1,l,2],[q,l]]);
    return {tag:'haakjes wegwerken',ask:'Werk de haakjes weg.',big:opg,cap:['Haakjes wegwerken','Vermenigvuldig wat vóór de haakjes staat met elke term tussen de haakjes.'],
      scene:fa=>blad(opg,fa>=1?[`= ${l} · ${l} ${q<0?'−':'+'} ${l} · ${Math.abs(q)}`].concat(fa>=2?[`= ${uit}`]:[]):[]),
      steps:[{t:'Uitkomst',type:'getal',hint:`${l} · ${l} = ${l}² en ${l} · ${nl(q)} = ${term(q,l)}.`,velden:[{l:`getal bij ${l}²`,a:1},{l:`getal bij ${l}`,a:q}],diag:[[1,0,`Vergeet de tweede term niet: ook ${nl(q)} gaat keer ${l}.`]],uit:`${opg} = ${uit}`}],
      res:`= ${uit}`};}
  const c=soort==='min'?-rnd(1,6):rnd(2,7),p=rnd(1,6),q=rnd(1,9)*kies([1,-1]),opg=`${c===-1?'−':nl(c).replace('-','−')}(${term(p,l)} ${q<0?'−':'+'} ${Math.abs(q)})`,A=c*p,B=c*q,uit=som([[A,l],[B]].map(t=>t[1]?t:[t[0],'']));
  return {tag:'haakjes wegwerken',ask:'Werk de haakjes weg.',big:opg,cap:['Haakjes wegwerken',c<0?'Staat er een min vóór de haakjes, dan verandert het teken van élke term.':'Vermenigvuldig het getal met elke term tussen de haakjes.'],
    scene:fa=>blad(opg,fa>=1?[`= ${nl(c)} · ${term(p,l)} + ${nl(c)} · ${nl(q)}`.replace(/-/g,'−')].concat(fa>=2?[`= ${uit}`]:[]):[]),
    steps:[{t:'Uitkomst',type:'getal',hint:`${nl(c)} · ${term(p,l)} en ${nl(c)} · ${nl(q)}.`.replace(/-/g,'−'),velden:[{l:`getal bij ${l}`,a:A},{l:'los getal',a:B}],
      diag:[[A,q,`Vermenigvuldig ook het losse getal met ${nl(c)}.`],[A,-B,'Let op het teken: min keer min is plus.']].filter(d=>!(d[0]===A&&d[1]===B)),uit:`${opg} = ${uit}`}],
    res:`= ${uit}`};
}

/* ---------- 8. breuken met letters ---------- */
function vBreuk(){
  const l=kies(LETTERS2);
  if(Math.random()<.5){const n=kies([2,3,4,5,6]),k=kies([2,3,4]),c=rnd(1,4),opg=`${term(c,l)}/${n} : ${l}/${n*k}`,r=c*k;
    return {tag:'breuken delen',ask:'Bereken. Het antwoord is een getal.',big:opg,cap:['Delen door een breuk','Delen door een breuk is vermenigvuldigen met het omgekeerde.'],
      scene:fa=>blad(opg,fa>=1?[`= ${term(c,l)}/${n} · ${n*k}/${l}`].concat(fa>=2?[`= ${c*n*k}${l} / ${n}${l} = ${r}`]:[]):[]),
      steps:[{t:'Uitkomst',type:'getal',hint:`Keer de tweede breuk om: ${l}/${n*k} wordt ${n*k}/${l}. Vermenigvuldig dan.`,velden:[{l:'=',a:r}],diag:[[1/r,'Je deelde de verkeerde kant op. Keer de tweede breuk om.'],[c/k,'Keer de tweede breuk om en vermenigvuldig.']].filter(d=>Math.abs(d[0]-r)>1e-9),uit:`${opg} = ${r}`}],
      res:`= ${r}`};}
  const a=rnd(1,4),b=kies([3,5,7]),c=rnd(2,6),d=kies([2,4,6].filter(x=>x!==c)),opg=`${term(a,l)}/${b} · ${term(c,l)}/${d}`,num=a*c,den=b*d,g=ggd(num,den),fr=den/g===1?`${num/g}${l}²`:`${num/g===1?'':num/g}${l}²/${den/g}`;
  return {tag:'breuken vermenigvuldigen',ask:'Vermenigvuldig. Schrijf als één breuk: teller met l² en een noemer.'.replace('l²',l+'²'),big:opg,cap:['Breuken vermenigvuldigen','Teller keer teller, noemer keer noemer. Vereenvoudig daarna als het kan.'],
    scene:fa=>blad(opg,fa>=1?[`= (${term(a,l)} · ${term(c,l)}) / (${b} · ${d})`].concat(fa>=2?[`= ${term(num,l,2)}/${den}`].concat(g>1?[`= ${fr}`]:[]):[]):[]),
    steps:[{t:'Teller',type:'getal',hint:`${term(a,l)} · ${term(c,l)} = ? De letters geven ${l}².`,velden:[{l:`getal bij ${l}² in de teller`,a:num}],diag:[[a+c,'Vermenigvuldig de getallen in de tellers.']].filter(x=>x[0]!==num),uit:`teller: ${term(num,l,2)}`},
      {t:'Noemer',type:'getal',hint:`${b} · ${d} = ?`,velden:[{l:'noemer',a:den}],diag:[[b+d,'Vermenigvuldig de noemers, tel ze niet op.']],uit:`${opg} = ${term(num,l,2)}/${den}${g>1?` = ${fr}`:''}`}],
    res:`= ${fr}`};
}

/* ---------- leerpad ---------- */
const LEVELS=[
  {id:1,title:'Termen samennemen',ex:'3a + 5b − a = 2a + 5b',desc:'Neem gelijksoortige termen samen.',maak:vSamen},
  {id:2,title:'Vermenigvuldigen',ex:'3a · 4b = 12ab',desc:'Vermenigvuldig getallen en letters.',maak:vKeer},
  {id:3,title:'Machten vermenigvuldigen',ex:'a³ · a⁴ = a⁷',desc:'Bij keer tel je de exponenten op.',maak:vMachtKeer},
  {id:4,title:'Macht van een macht',ex:'(2a³)² = 4a⁶',desc:'De exponenten vermenigvuldig je.',maak:vMachtMacht},
  {id:5,title:'Machten delen',ex:'12a⁵ : 3a² = 4a³',desc:'Bij delen trek je de exponenten af.',maak:vMachtDeel},
  {id:6,title:'Plus of keer?',ex:'a³ + a³ = 2a³ · a³ · a³ = a⁶',desc:'Herken wanneer de macht verandert.',maak:vOptelKeer},
  {id:7,title:'Haakjes wegwerken',ex:'−2(3a − 5) = −6a + 10',desc:'Vermenigvuldig met elke term tussen de haakjes.',maak:vHaakjes},
  {id:8,title:'Breuken met letters',ex:'a/3 · 2a/5 = 2a²/15',desc:'Vermenigvuldig en deel breuken met letters.',maak:vBreuk},
  {id:9,title:'Alles door elkaar',ex:'welke regel past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vSamen,vKeer,vMachtKeer,vMachtMacht,vMachtDeel,vOptelKeer,vHaakjes,vBreuk])()}];

/* ---------- vrij proberen ---------- */
let V=Object.assign({op:'keer',m:3,n:2},lees('vrij',{}));
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies een bewerking en de exponenten. Je ziet de macht uitgeschreven als blokjes.</p>','Tel de blokjes: dan zie je de rekenregel.')}
    <div class="pick"><h3>Bewerking</h3><span class="seg" role="group" aria-label="Bewerking">${[['keer','aᵐ · aⁿ'],['macht','(aᵐ)ⁿ'],['deel','aᵐ : aⁿ'],['plus','aᵐ + aᵐ']].map(([k,t])=>`<button type="button" data-op="${k}" aria-pressed="${V.op===k}">${t}</button>`).join('')}</span></div>
    ${schuif('m','m',1,6,1,V.m)+(V.op==='plus'?'':schuif('n','n',1,V.op==='macht'?3:6,1,Math.min(V.n,V.op==='macht'?3:6)))}
    <p class="formule" id="vform" aria-live="polite"></p></section>`;
  $('#left').querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{V.op=b.dataset.op;if(V.op==='macht')V.n=Math.min(V.n,3);renderVrij();$(`[data-op="${V.op}"]`).focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const {op,m}=V,n=op==='macht'?Math.min(V.n,3):V.n;let sc,f,t;
  if(op==='keer'){sc=factoren([{n:m,l:'a'},{n,l:'a',cls:'l-fac2'}],`a${sup(m)} · a${sup(n)}`,`${m} + ${n} = ${m+n} keer a`);f=`a${sup(m)} · a${sup(n)} = a${sup(m+n)}`;t='Exponenten optellen.';}
  else if(op==='macht'){sc=factoren(Array.from({length:n},(_,i)=>({n:m,l:'a',cls:i%2?'l-fac2':'l-fac'})),`(a${sup(m)})${sup(n)}`,`${n} · ${m} = ${m*n} keer a`);f=`(a${sup(m)})${sup(n)} = a${sup(m*n)}`;t='Exponenten vermenigvuldigen.';}
  else if(op==='deel'){const k=Math.min(n,m);sc=factoren([{n:m-k,l:'a'},{n:k,l:'—',cls:'l-fac2'}],`a${sup(m)} : a${sup(k)}`,`${m} − ${k} = ${m-k} keer a over`);f=`a${sup(m)} : a${sup(k)} = ${m-k===0?'1':'a'+sup(m-k)}`;t='Exponenten aftrekken. Weggestreepte factoren zijn gemarkeerd met —.';}
  else {sc=blad(`a${sup(m)} + a${sup(m)}`,[`= 2 · a${sup(m)}`,`= 2a${sup(m)}`]);f=`a${sup(m)} + a${sup(m)} = 2a${sup(m)}`;t='Bij optellen blijft de macht gelijk.';}
  toon(sc);$('#vform').textContent=f;caption(f,t);
}

/* ---------- uitleg ---------- */
const WALKS=[
  {n:'Termen samennemen',s:[
    {t:'Gelijksoortige termen',p:'3a en 5a zijn <b>gelijksoortig</b>: dezelfde letter met dezelfde macht. 3a en 5b niet, en 3a en 5a² ook niet.',sc:()=>blad('3a + 5b − a + 2b',['a-termen: 3a − a','b-termen: 5b + 2b'])},
    {t:'Samennemen',p:'Tel de getallen vóór de letters op. Het teken hoort bij de term erachter: 3a − a = <b>2a</b> en 5b + 2b = <b>7b</b>.',sc:()=>blad('3a + 5b − a + 2b',['= 2a + 7b'])}]},
  {n:'Machten',s:[
    {t:'Wat is een macht?',p:'a³ betekent a · a · a. De 3 heet de <b>exponent</b>: hoe vaak a met zichzelf wordt vermenigvuldigd.',sc:()=>factoren([{n:3,l:'a'}],'a³','3 keer a')},
    {t:'Keer: optellen',p:'a³ · a² = (a · a · a) · (a · a) = a⁵. Bij vermenigvuldigen <b>tel je de exponenten op</b>.',sc:()=>factoren([{n:3,l:'a'},{n:2,l:'a',cls:'l-fac2'}],'a³ · a²','3 + 2 = 5 keer a: a⁵')},
    {t:'Macht van een macht',p:'(a³)² = a³ · a³ = a⁶. De exponenten <b>vermenigvuldig</b> je. Bij (2a³)² gaat ook het getal tot de macht: 2² = 4, dus 4a⁶.',sc:()=>factoren([{n:3,l:'a'},{n:3,l:'a',cls:'l-fac2'}],'(a³)²','2 · 3 = 6 keer a: a⁶')},
    {t:'Delen: aftrekken',p:'a⁵ : a² = a³: van de vijf factoren streep je er twee weg. Bij delen <b>trek je de exponenten af</b>.',sc:()=>factoren([{n:3,l:'a'},{n:2,l:'—',cls:'l-fac2'}],'a⁵ : a²','5 − 2 = 3 keer a over: a³')},
    {t:'Plus is anders',p:'a³ + a³ = 2a³: je hebt <b>2 stuks</b> a³. De macht blijft gelijk. Alleen bij keer verandert de macht.',sc:()=>blad('a³ + a³',['= 2a³','(niet a⁶)'])}]},
  {n:'Haakjes en breuken',s:[
    {t:'Haakjes wegwerken',p:'3(2a − 4): vermenigvuldig de 3 met <b>elke</b> term: 6a − 12. Bij een min vóór de haakjes verandert het teken van elke term: −2(a − 5) = −2a + 10.',sc:()=>blad('−2(a − 5)',['= −2 · a + −2 · −5','= −2a + 10'])},
    {t:'Breuken vermenigvuldigen',p:'Teller keer teller, noemer keer noemer: a/3 · 2a/5 = 2a²/15.',sc:()=>blad('a/3 · 2a/5',['= (a · 2a) / (3 · 5)','= 2a²/15'])},
    {t:'Delen door een breuk',p:'Delen door een breuk is vermenigvuldigen met het <b>omgekeerde</b>: a/4 : a/8 = a/4 · 8/a = 8a/4a = 2.',sc:()=>blad('a/4 : a/8',['= a/4 · 8/a','= 2'])}]},
  {n:'Veelgemaakte fouten',s:[
    {t:'Plus of keer',p:'Bij <b>optellen</b> blijft de macht gelijk, bij <b>vermenigvuldigen</b> tel je de exponenten op.',sc:()=>foutBeeld('a³ + a³ = a⁶','a³ + a³ = 2a³\na³ · a³ = a⁶')},
    {t:'Exponenten bij keer',p:'a³ · a⁴: tel de exponenten op, vermenigvuldig ze niet. Schrijf het uit als je twijfelt.',sc:()=>foutBeeld('a³ · a⁴ = a¹²','a³ · a⁴ = a⁷')},
    {t:'Getal tot de macht',p:'Bij (2a)³ gaat ook de 2 tot de derde macht: 2³ = 8.',sc:()=>foutBeeld('(2a)³ = 2a³','(2a)³ = 8a³')},
    {t:'Min voor haakjes',p:'De min geldt voor <b>alle</b> termen tussen de haakjes.',sc:()=>foutBeeld('−(a − 5) = −a − 5','−(a − 5) = −a + 5')}]}];

const LAB={id:'letterslab',titel:'Rekenen met letters',LEVELS,startBeeld,startCap:'Machten uitgeschreven',WALKS,renderVrij,vb:'0 0 560 460',
  leerpadNoot:'Twee haakjes, merkwaardige producten en wortels oefen je bij <a href="herleidlab.html">Herleiden</a>. De wetenschappelijke notatie oefen je bij <a href="eenhedenlab.html">Eenheden</a>.',
  uitlegInfo:['Waarom letters?','Met letters schrijf je een rekenregel op die voor elk getal geldt. Daarom rekenen we ermee, net als met getallen.'],
  doelen:['Je kunt gelijksoortige termen samennemen.','Je kunt termen met letters vermenigvuldigen.','Je kunt machten met dezelfde letter vermenigvuldigen en delen.','Je kunt een macht van een macht herleiden.','Je kunt het verschil zien tussen machten optellen en vermenigvuldigen.','Je kunt haakjes wegwerken.','Je kunt breuken met letters vermenigvuldigen en delen.'],
  opRij:`<table><thead><tr><th>regel</th><th>voorbeeld</th></tr></thead><tbody>
    <tr><td>keer: exponenten optellen</td><td>a³ · a⁴ = a⁷</td></tr><tr><td>macht van macht: vermenigvuldigen</td><td>(a³)² = a⁶</td></tr><tr><td>delen: aftrekken</td><td>a⁵ : a² = a³</td></tr><tr><td>plus: macht blijft</td><td>a³ + a³ = 2a³</td></tr></tbody></table>`};
