/* Logica, verzamelingen en bewijzen. Volgorde van dit bestand: kern (formules lezen en uitrekenen) · beelden · vragen per onderdeel · Vrij proberen · Uitleg.
   De kern geldt voor logica (p, q, r) én verzamelingen (A, B, C): ∪ is of, ∩ is en, ∖ is en-niet, ᶜ is niet. Getest in bronnen/tests/logica-bewijzen.test.mjs */

/* ---------- Kern: formules ---------- */
const RANG={'↔':1,'→':2,'∨':3,'∧':4,'∪':3,'∩':4,'∖':4};
function normaal(s,soort){
  s=String(s);
  if(soort==='verz')return s.replace(/['’]|\^c/g,'ᶜ').replace(/[U|+]/g,'∪').replace(/[&^]/g,'∩').replace(/[\\\-−/]/g,'∖').replace(/[abc]/g,c=>c.toUpperCase()).replace(/\s+/g,'');
  return s.toLowerCase().replace(/<-+>|<=+>|⇔/g,'↔').replace(/-+>|=+>|⇒/g,'→').replace(/\bniet\b|[!~\-−]/g,'¬').replace(/&&?|\ben\b|\^/g,'∧').replace(/\|\|?|\bof\b|v|\+/g,'∨').replace(/\s+/g,'');
}
/* Leest een formule. Geeft een boom {l} (letter), {o:'¬',a} of {o,a,b}; bij een fout een Error met een zin voor de leerling. */
function ontleed(s,soort='logica'){
  const L=soort==='verz'?'ABC':'pqr',t=normaal(s,soort);let i=0;
  if(!t)throw Error('Typ een formule.');
  const mis=t.split('').find(c=>!(L+'()¬ᶜ').includes(c)&&!(c in RANG));if(mis)throw Error(`Het teken “${mis}” ken ik hier niet. Gebruik de knoppen.`);
  const vreemd=t.split('').find(c=>(soort==='verz'?'¬∧∨→↔':'ᶜ∪∩∖').includes(c));if(vreemd)throw Error(`Het teken “${vreemd}” hoort hier niet bij.`);
  function deel(){
    let c=t[i],n;
    if(c===undefined)throw Error('De formule is nog niet af.');
    if(c==='¬'){i++;return {o:'¬',a:deel()};}
    if(c==='('){i++;n=binnen(1);if(t[i]!==')')throw Error('Er mist een haakje sluiten.');i++;n={...n,h:true};}
    else if(L.includes(c)){i++;n={l:c};}
    else throw Error(c===')'?'Er staat een haakje sluiten te veel, of er mist iets voor het haakje.':`Voor “${c}” mist een ${soort==='verz'?'verzameling':'letter'}.`);
    while(t[i]==='ᶜ'){i++;n={o:'¬',a:n};}
    return n;
  }
  function binnen(min){
    let a=deel();
    while(t[i] in RANG&&RANG[t[i]]>=min){
      const o=t[i++],b=binnen(o==='→'?RANG[o]:RANG[o]+1),los=n=>n.b&&!n.h&&n.o!==o;
      if([o,!a.h&&a.o,!b.h&&b.o].includes('∖')&&(los(a)||los(b)))throw Error('Zet haakjes. Bij ∖ is anders niet duidelijk wat je eerst doet.');
      a={o,a,b};
    }
    return a;
  }
  const n=binnen(1);
  if(i<t.length)throw Error(t[i]===')'?'Er staat een haakje sluiten te veel.':`Tussen twee delen mist een teken, bij “${t[i]}”.`);
  return n;
}
const isVerz=n=>n.l?'ABC'.includes(n.l):isVerz(n.a);
function schrijf(n){
  if(n.l)return n.l;
  if(!n.b)return isVerz(n)?(n.a.b?`(${schrijf(n.a)})`:schrijf(n.a))+'ᶜ':'¬'+(n.a.b?`(${schrijf(n.a)})`:schrijf(n.a));
  const d=(k)=>k.b&&!(k.o===n.o&&'∧∨∪∩'.includes(n.o))?`(${schrijf(k)})`:schrijf(k);
  return `${d(n.a)} ${n.o} ${d(n.b)}`;
}
const waarde=(n,v)=>n.l?!!v[n.l]:!n.b?!waarde(n.a,v):({'∧':(a,b)=>a&&b,'∩':(a,b)=>a&&b,'∨':(a,b)=>a||b,'∪':(a,b)=>a||b,'∖':(a,b)=>a&&!b,'→':(a,b)=>!a||b,'↔':(a,b)=>a===b})[n.o](waarde(n.a,v),waarde(n.b,v));
const lettersVan=n=>n.l?[n.l]:[...new Set([...lettersVan(n.a),...(n.b?lettersVan(n.b):[])])].sort();
/* Alle gevallen in de volgorde 00, 01, 10, 11. Geval i is ook het nummer van een stuk in het Venndiagram. */
const gevallen=L=>Array.from({length:2**L.length},(_,i)=>Object.fromEntries(L.map((l,j)=>[l,!!((i>>(L.length-1-j))&1)])));
const kolom=(n,L)=>gevallen(L).map(v=>waarde(n,v));
const maskerVan=(n,L)=>kolom(n,L).reduce((m,w,i)=>w?m|1<<i:m,0);
const deelformules=n=>n.l?[]:[...deelformules(n.a),...(n.b?deelformules(n.b):[]),n];
const uniekF=ns=>ns.filter((n,i)=>ns.findIndex(m=>schrijf(m)===schrijf(n))===i);
/* De kortste formule voor elk gebied van een Venndiagram: van klein naar groot opbouwen. */
const KORTSTE={};
function kortste(L){
  if(KORTSTE[L.length])return KORTSTE[L.length];
  const vol=2**2**L.length-1,best=new Map([...L.map(l=>[maskerVan({l},L),{l}])]),laag=[[],[...best.keys()]];
  const zet=(m,n,c)=>{if(m&&m!==vol&&!best.has(m)){best.set(m,n);(laag[c]=laag[c]||[]).push(m);}};
  for(let c=2;c<14&&best.size<vol-1;c++){
    (laag[c-1]||[]).slice().forEach(m=>zet(vol&~m,{o:'¬',a:best.get(m)},c));
    for(let i=1;i<c;i++)for(const x of laag[i]||[])for(const y of laag[c-i]||[]){const a=best.get(x),b=best.get(y);zet(x&y,{o:'∩',a,b},c);zet(x|y,{o:'∪',a,b},c);zet(x&~y,{o:'∖',a,b},c);}
  }
  return KORTSTE[L.length]=best;
}

/* ---------- Kleine hulpjes ---------- */
const WO=b=>b?'waar':'onwaar',BIT=b=>b?'1':'0',SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const macht=n=>String(n).replace(/\d/g,d=>SUP[d]);
const vz=(a,eerste='')=>a===0?'':a<0?` − ${-a}`:` + ${a}`;              // + 3 of − 3 achter een term
const verz=a=>a.length?`{${a.join(', ')}}`:'∅';
const priem=n=>{if(n<2||n%1)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
const mod=(a,n)=>((a%n)+n)%n;
const stapel=fs=>{let r=[];return()=>{if(!r.length)r=hussel(fs);return r.pop()();};};
/* Een keuzestap: eerst het goede antwoord, dan [tekst, feedback]. Dubbele opties vallen weg. */
function KZ(t,hint,goed,fouten,o={}){
  const opts=[{t:goed,ok:true}];fouten.forEach(([x,f])=>{if(!opts.some(y=>y.t===x))opts.push({t:x,f});});
  return {t,type:'keuze',hint,...(o.tussen?{tussen:true}:{}),...(o.uit?{uit:o.uit}:{}),opts:o.vast?opts.sort((a,b)=>o.vast.indexOf(a.t)-o.vast.indexOf(b.t)):hussel(opts.slice(0,o.max||4))};
}
const JN=(t,hint,goed,f,o={})=>KZ(t,hint,goed?'waar':'onwaar',[[goed?'onwaar':'waar',f]],{...o,vast:['waar','onwaar']});
/* Een getalstap. Een melding die op het goede antwoord valt, of een tweede melding bij hetzelfde getal, vervalt. */
const GT=(t,hint,velden,uit,tip,o={})=>({t,type:'getal',hint,velden,uit,tip,...o,...(o.diag?{diag:o.diag.filter((d,i,A)=>d[0]!==velden[0].a&&A.findIndex(e=>e[0]===d[0])===i)}:{})});

/* ---------- Beelden ---------- */
const INKT='#16233b',LICHT='#e1edf9',VAKK='#1d4fd8',ORANJE='#f4b03c',ROZE='#e39bc4',BRUIN='#8a5a00';
const tx=(x,y,t,{m=18,k=INKT,a='middle',w=700}={})=>`<text x="${r1(x)}" y="${r1(y)}" font-size="${m}" font-weight="${w}" text-anchor="${a}" fill="${k}">${esc(t)}</text>`;
const vak=(x,y,b,h,{k='#fff',r=INKT,d=1.5,s='',ro=6}={})=>`<rect x="${r1(x)}" y="${r1(y)}" width="${r1(b)}" height="${r1(h)}" rx="${ro}" fill="${k}" stroke="${r}" stroke-width="${d}"${s?` stroke-dasharray="${s}"`:''}/>`;
const strp=(x1,y1,x2,y2,{k=INKT,d=2,s=''}={})=>`<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${k}" stroke-width="${d}" stroke-linecap="round"${s?` stroke-dasharray="${s}"`:''}/>`;
/* Regels afbreken op een spatie, maar liever niet midden in een formule. */
function breek(t,n){
  const vast=String(t).replace(/ ([=+−·<>≤≥∈⊆∪∩∖∧∨→↔≈/]) /g,'\u00a0$1\u00a0'),uit=[];let r='';
  vast.split(' ').flatMap(w=>w.length>n?w.split('\u00a0'):[w]).forEach(w=>{if(r&&(r+' '+w).length>n){uit.push(r);r=w;}else r=r?r+' '+w:w;});
  uit.push(r);return uit;
}
/* Een vel papier met genummerde regels. null = nog leeg (?). */
function blad(kop,regels,{los=false}={}){
  let y=34,o='';breek(kop,40).forEach(r=>{o+=tx(24,y,r,{a:'start',m:19,k:VAKK});y+=25;});y+=6;const top=y-14;
  regels.forEach((r,i)=>{
    const L=r==null?['?']:breek(r,40);
    o+=`<circle cx="36" cy="${y+12}" r="13" fill="${r==null?'#fff':LICHT}" stroke="${VAKK}" stroke-width="2"/>`+tx(36,y+18,los?'·':i+1,{m:16});
    L.forEach((x,j)=>o+=tx(62,y+18+j*24,x,{a:'start',m:18,w:r==null?700:400,k:r==null?'#5b6b82':INKT}));
    y+=L.length*24+18;o+=strp(24,y-7,436,y-7,{k:'#d5dbe5',d:1.5});
  });
  const H=Math.max(300,y+14);
  return {svg:`<rect x="6" y="6" width="448" height="${H-12}" rx="12" fill="#fff" stroke="${INKT}" stroke-width="2"/>`+o,vb:`0 0 460 ${H}`,alt:`Blad. ${kop} ${regels.map((r,i)=>`Regel ${i+1}: ${r==null?'nog leeg':r}`).join('. ')}`};
}
/* Een tabel: kop = teksten, rijen = lijsten met true/false/null/tekst. rij = aangewezen rij, anders = rijen met ≠. */
function tabelBeeld(kop,rijen,{rij=-1,anders=[],naam='Waarheidstabel'}={}){
  const br=kop.map((t,j)=>Math.max(50,...[t,...rijen.map(r=>typeof r[j]==='string'?r[j]:'')].map(x=>x.length*10.5+22))),W=br.reduce((a,b)=>a+b,0),rand=30,h=Math.min(44,Math.max(34,400/(rijen.length+1)));let o='',x=rand;
  const B=Math.max(300,W+2*rand),H=Math.max(230,(rijen.length+1)*h+40),dy=(H-(rijen.length+1)*h)/2;x=(B-W)/2;const x0=x;
  kop.forEach((t,j)=>{o+=vak(x,dy,br[j],h,{k:LICHT,ro:0})+tx(x+br[j]/2,dy+h/2+6,t,{m:18});
    rijen.forEach((r,i)=>{const c=r[j],y=dy+(i+1)*h;o+=vak(x,y,br[j],h,{k:c===true?'#c9d6f7':'#fff',ro:0})+tx(x+br[j]/2,y+h/2+6,c==null?'?':c===true?'1':c===false?'0':c,{m:18,w:c===true?700:400,k:c==null?'#5b6b82':INKT});});x+=br[j];});
  if(rij>=0){const y=dy+(rij+1)*h;o+=`<rect x="${r1(x0-3)}" y="${r1(y)}" width="${r1(W+6)}" height="${h}" fill="none" stroke="${BRUIN}" stroke-width="4"/>`+tx(x0-15,y+h/2+6,'▶',{k:BRUIN});}
  anders.forEach(i=>o+=tx(x0+W+15,dy+(i+1)*h+h/2+7,'≠',{m:22,k:BRUIN}));
  return {svg:o,vb:`0 0 ${r1(B)} ${r1(H)}`,alt:`${naam}. Kolommen: ${kop.join(', ')}. ${rijen.map((r,i)=>`Rij ${i+1}: ${r.map(c=>c==null?'onbekend':c===true?'1':c===false?'0':c).join(', ')}`).join('. ')}`};
}
/* Venndiagram met 2 of 3 verzamelingen. Stuk i (bits A, B, C) staat aan als bit i van `aan` 1 is. */
const VENN={2:{vb:[460,340],c:[[175,175,108],[285,175,108]],l:[[84,72],[376,72]],p:{0:[52,306],2:[122,180],1:[338,180],3:[230,180]}},
  3:{vb:[460,420],c:[[178,152,102],[282,152,102],[230,246,102]],l:[[80,66],[380,66],[352,330]],p:{0:[52,386],4:[132,130],2:[328,130],1:[230,306],6:[230,104],5:[166,216],3:[294,216],7:[230,186]}}};
const stukNaam=(i,n)=>{const L=['A','B','C'].slice(0,n),inn=L.filter((_,j)=>(i>>(n-1-j))&1),uit=L.filter(l=>!inn.includes(l));return !inn.length?`buiten ${uit.join(n===2?' en ':', ').replace(/, (?=[^,]*$)/,' en ')}`:!uit.length?`in ${inn.join(', ').replace(/, (?=[^,]*$)/,' en ')}`:`wel in ${inn.join(' en ')}, niet in ${uit.join(' en ')}`;};
function venn(n,aan,{inhoud={},klik=false,alt}={}){
  const G=VENN[n],[B,H]=G.vb,L=['A','B','C'].slice(0,n);
  let o=`<defs><pattern id="lb${n}-str" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#c9d6f7"/><line x1="0" y1="0" x2="0" y2="10" stroke="${VAKK}" stroke-width="3" opacity=".55"/></pattern>${G.c.map(([x,y,r],j)=>`<clipPath id="lb${n}-in${j}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><mask id="lb${n}-uit${j}"><rect width="${B}" height="${H}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r}" fill="#000"/></mask>`).join('')}</defs>`;
  o+=`<rect x="8" y="8" width="${B-16}" height="${H-16}" rx="12" fill="#fff"/>`;
  const vul=i=>{let g=`<rect x="8" y="8" width="${B-16}" height="${H-16}" rx="12" fill="url(#lb${n}-str)"/>`;L.forEach((_,j)=>{const inn=(i>>(n-1-j))&1;g=`<g ${inn?`clip-path="url(#lb${n}-in${j})"`:`mask="url(#lb${n}-uit${j})"`}>${g}</g>`;});return g;};
  for(let i=0;i<2**n;i++)if(aan>>i&1)o+=vul(i);
  o+=`<rect x="8" y="8" width="${B-16}" height="${H-16}" rx="12" fill="none" stroke="${INKT}" stroke-width="2"/>`+G.c.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INKT}" stroke-width="3"/>`).join('')+G.l.map(([x,y],j)=>tx(x,y,L[j],{m:26,k:VAKK})).join('');
  for(let i=0;i<2**n;i++){const t=inhoud[i],b=t?Math.max(20,String(t).length*5.4+10):20,x=Math.max(G.p[i][0],b+16),y=G.p[i][1];
    const lab=t?`<rect x="${r1(x-b)}" y="${y-17}" width="${r1(2*b)}" height="34" rx="17" fill="#fff" class="v-ring" stroke="${klik?'#6b7a90':'none'}" stroke-width="1.5"/>`+tx(x,y+6,t,{m:17}):klik?`<circle cx="${x}" cy="${y}" r="16" fill="#fff" class="v-ring" stroke="#6b7a90" stroke-width="1.5"/>`:'';
    if(klik)o+=`<g class="v-geb" role="button" tabindex="0" data-stuk="${i}" aria-pressed="${!!(aan>>i&1)}" aria-label="Stuk ${stukNaam(i,n)}${t?`: ${t}`:''}">${lab}</g>`;else o+=lab;}
  const lijst=[...Array(2**n).keys()].filter(i=>aan>>i&1).map(i=>stukNaam(i,n));
  return {svg:o,vb:`0 0 ${B} ${H}`,alt:alt||`Venndiagram met ${L.join(', ').replace(/, (?=[^,]*$)/,' en ')}. ${lijst.length?`Gekleurd: ${lijst.join('; ')}`:'Er is niets gekleurd'}.${Object.keys(inhoud).length?` Inhoud: ${Object.entries(inhoud).filter(e=>e[1]).map(([i,t])=>`${stukNaam(+i,n)}: ${t}`).join('; ')}.`:''}`};
}
const inStuk=(x,y,n)=>VENN[n].c.reduce((m,[a,b,r],j)=>Math.hypot(x-a,y-b)<=r?m|1<<(n-1-j):m,0);
/* Kaartjes met getallen; merk = ✓ of ✗ per kaartje. */
function kaarten(kop,ts,merk){
  const n=ts.length,b=Math.min(76,400/n),x0=(460-n*b)/2;let o=tx(230,70,kop,{m:20,k:VAKK});
  ts.forEach((t,i)=>{o+=vak(x0+i*b+4,120,b-8,80,{k:merk&&merk[i]?'#c9d6f7':'#fff',ro:10,d:2})+tx(x0+i*b+b/2,170,t,{m:26})+tx(x0+i*b+b/2,236,merk?(merk[i]?'wel':'niet'):'?',{m:17,k:merk?INKT:'#5b6b82'});});
  return {svg:o,vb:'0 0 460 280',alt:`${kop}. Getallen: ${ts.map((t,i)=>`${t}${merk?merk[i]?' wel':' niet':''}`).join(', ')}.`};
}
/* Getallenlijn met stukken [van, tot, vanDicht, totDicht]; null = loopt door. */
function lijnBeeld(a,b,rijen){
  const X=v=>40+(v-a)/(b-a)*380;let o='',alt=[];
  rijen.forEach(([naam,stukken],j)=>{const y=80+j*110;o+=tx(24,y-34,naam,{a:'start',m:18,k:VAKK})+strp(24,y,436,y,{k:INKT,d:2});
    for(let v=a;v<=b;v++)o+=strp(X(v),y-5,X(v),y+5,{d:1.5})+tx(X(v),y+27,nl(v),{m:15,w:400});
    if(!stukken){o+=tx(230,y-12,'?',{m:24,k:'#5b6b82'});alt.push(`${naam}: nog leeg`);return;}
    stukken.forEach(([u,v,du,dv])=>{o+=strp(u==null?24:X(u),y,v==null?436:X(v),y,{k:VAKK,d:9});if(u!=null)o+=`<circle cx="${r1(X(u))}" cy="${y}" r="9" fill="${du?VAKK:'#fff'}" stroke="${VAKK}" stroke-width="4"/>`;if(v!=null)o+=`<circle cx="${r1(X(v))}" cy="${y}" r="9" fill="${dv?VAKK:'#fff'}" stroke="${VAKK}" stroke-width="4"/>`;});
    alt.push(`${naam}: ${stukken.map(([u,v,du,dv])=>`${u==null?'van links':nl(u)+(du?' (doet mee)':' (doet niet mee)')} tot ${v==null?'heel ver rechts':nl(v)+(dv?' (doet mee)':' (doet niet mee)')}`).join(' en ')}`);});
  return {svg:o,vb:`0 0 460 ${50+rijen.length*110}`,alt:`Getallenlijn. ${alt.join('. ')}`};
}
/* Dominostenen: gevallen = lijst nummers die omliggen. Een vallende steen leunt tegen de volgende die nog staat. */
function domino(van,tot,om,kop){
  const n=tot-van+1,b=Math.min(44,410/n),x0=(460-n*b)/2+b/2;let o=tx(230,44,kop,{m:19,k:VAKK})+strp(16,200,444,200,{d:3});
  for(let i=0;i<n;i++){const w=van+i,x=x0+i*b,ligt=om.includes(w),h=!ligt?0:om.includes(w+1)?62:29;o+=`<g transform="rotate(${h} ${r1(x+5)} 200)">${vak(x-5,130,10,70,{k:ligt?ORANJE:'#fff',ro:3,d:2})}</g>`+tx(x,226,w,{m:16})+(ligt?tx(x,248,'✓',{m:16,k:BRUIN}):'');}
  return {svg:o,vb:'0 0 460 270',alt:`Dominostenen ${van} tot en met ${tot}. Omgevallen: ${om.length?om.join(', '):'geen'}.`};
}
/* Sprongen: vakjes met nummers; bewezen vakjes gekleurd, met bogen ertussen. */
function sprongen(van,tot,om,kop){
  const n=tot-van+1,b=420/n,X=i=>20+(i-van+.5)*b;let o=tx(230,40,kop,{m:19,k:VAKK});
  om.slice(1).forEach((w,j)=>o+=`<path d="M${r1(X(om[j]))} 126Q${r1((X(om[j])+X(w))/2)} 62 ${r1(X(w)-3)} 122" fill="none" stroke="${BRUIN}" stroke-width="3"/><path d="M${r1(X(w)-13)} 114L${r1(X(w)-2)} 125L${r1(X(w)+1)} 110" fill="none" stroke="${BRUIN}" stroke-width="3" stroke-linejoin="round"/>`);
  for(let w=van;w<=tot;w++){const a=om.includes(w);o+=vak(X(w)-b/2+3,130,b-6,46,{k:a?ORANJE:'#fff',d:2})+tx(X(w),160,w,{m:19})+tx(X(w),202,a?'✓':'?',{m:17,k:a?BRUIN:'#5b6b82'});}
  return {svg:o,vb:'0 0 460 240',alt:`Getallen ${van} tot en met ${tot}. Bewezen: ${om.length?om.join(', '):'nog niets aangegeven'}.`};
}
/* Hotel met tien kamers in beeld; gast(kamer) = tekst of null (leeg). */
function hotel(kop,gast,{nr=k=>k}={}){
  let o=tx(230,34,kop,{m:19,k:VAKK}),alt=[];
  for(let i=0;i<10;i++){const x=20+(i%5)*80,y=52+Math.floor(i/5)*122,g=gast(i+1);o+=vak(x,y,72,104,{k:g?LICHT:'#fff',ro:4,d:2,s:g?'':'6 5'})+tx(x+36,y+92,nr(i+1),{m:17})+strp(x,y+72,x+72,y+72,{d:1.5})+
    (g?`<circle cx="${x+36}" cy="${y+17}" r="8" fill="${ORANJE}" stroke="${INKT}" stroke-width="1.5"/><path d="M${x+22} ${y+42}q0 -14 14 -14t14 14z" fill="${ORANJE}" stroke="${INKT}" stroke-width="1.5"/>`+tx(x+36,y+62,g,{m:16}):tx(x+36,y+44,'vrij',{m:16,w:400}));alt.push(`kamer ${i+1}: ${g||'vrij'}`);}
  return {svg:o+tx(434,240,'…',{m:26}),vb:'0 0 460 300',alt:`${kop}. ${alt.join(', ')}, enzovoort.`};
}
/* Rooster met breuken teller/noemer; diagonalen genummerd. merk = [teller, noemer], tot = laatste diagonaal die gekleurd is. */
function breukRooster(merk,tot,{pad=false}={}){
  const m=6,b=62,x0=66,y0=62;let lab='',o=tx(x0+m*b/2,24,'teller →',{m:16,k:VAKK})+tx(6,46,'noemer ↓',{m:16,k:VAKK,a:'start'});
  for(let n=1;n<=m;n++){o+=tx(x0+(n-.5)*b,50,n,{m:16,w:400})+tx(44,y0+(n-.5)*b+6,n,{m:16,w:400});for(let t=1;t<=m;t++){const x=x0+(t-1)*b,y=y0+(n-1)*b,d=t+n-1,ik=merk&&merk[0]===t&&merk[1]===n;o+=vak(x+3,y+3,b-6,b-6,{k:ik?ORANJE:d<=tot?'#c9d6f7':'#fff',ro:8,d:ik?3:1.5});lab+=tx(x+b/2,y+b/2+6,`${t}/${n}`,{m:18}).replace('<text','<text stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"');}}
  if(pad)for(let d=2;d<=Math.min(tot,m);d++){const [xa,ya]=[x0+.18*b,y0+(d-.18)*b],[xb,yb]=[x0+(d-.18)*b,y0+.18*b];o+=strp(xa,ya,xb,yb,{k:BRUIN,d:2.5,s:'5 5'});}
  return {svg:o+lab,vb:'0 0 460 450',alt:`Rooster met breuken, teller en noemer van 1 tot en met ${m}.${merk?` Aangewezen: ${merk[0]}/${merk[1]}.`:''}${tot?` Gekleurd zijn de eerste ${tot} diagonalen.`:''}`};
}
/* De lijst van Cantor: rijen met cijfers, de diagonaal omlijnd, onderaan het nieuwe getal. */
function cantorBeeld(C,nieuw,{diag=true}={}){
  const n=C.length,b=50,x0=118,h=44;let o='';
  C.forEach((r,i)=>{const y=30+i*h;o+=tx(40,y+28,`${i+1}`,{m:18,k:VAKK})+tx(92,y+28,'0,',{m:20});r.forEach((c,j)=>{const d=diag&&i===j;o+=(d?`<circle cx="${x0+j*b+b/2-6}" cy="${y+21}" r="19" fill="${ORANJE}" stroke="${INKT}" stroke-width="2"/>`:'')+tx(x0+j*b+b/2-6,y+28,c,{m:20,w:d?700:400});});o+=tx(x0+n*b+14,y+28,'…',{m:20});});
  const y=30+n*h+18;o+=tx(230,y+6,'⋮',{m:20})+strp(24,y+16,436,y+16,{k:BRUIN,d:2})+tx(40,y+52,'nieuw',{m:16,k:BRUIN})+tx(92,y+52,'0,',{m:20});
  C.forEach((_,j)=>o+=vak(x0+j*b,y+27,b-12,38,{k:nieuw&&nieuw[j]!=null?LICHT:'#fff',ro:6})+tx(x0+j*b+b/2-6,y+53,nieuw&&nieuw[j]!=null?nieuw[j]:'?',{m:20}));
  return {svg:o+tx(x0+n*b+14,y+52,'…',{m:20}),vb:`0 0 460 ${y+80}`,alt:`Lijst met getallen. ${C.map((r,i)=>`Getal ${i+1}: 0,${r.join('')}…`).join(' ')} Nieuw getal: 0,${C.map((_,j)=>nieuw&&nieuw[j]!=null?nieuw[j]:'?').join('')}…`};
}

/* ---------- 1. Beweringen en waarheidstabellen ---------- */
const REGEL={'¬':'“Niet” draait de waarde om.','∧':'“En” is alleen waar als beide delen waar zijn.','∨':'“Of” is waar zodra minstens één deel waar is. Allebei mag ook.','→':'Een als-dan is alleen onwaar als het eerste deel waar is en het tweede deel onwaar.','↔':'“Dan en slechts dan als” is waar als beide delen dezelfde waarde hebben.'};
const lit=l=>rnd(0,1)?{l}:{o:'¬',a:{l}};
function vRij(){
  const o=kies(['∧','∨','→','→','↔']);let f={o,a:lit('p'),b:lit('q')};if(rnd(0,3)===0)f={o:'¬',a:f};
  const v={p:!!rnd(0,1),q:!!rnd(0,1)},D=uniekF(deelformules(f)),kop=['p','q',...D.map(schrijf)];
  const steps=D.map((d,i)=>JN(`Is ${schrijf(d)} waar?`,REGEL[d.o],waarde(d,v),REGEL[d.o],{tussen:i<D.length-1,uit:`${schrijf(d)} is ${WO(waarde(d,v))}. ${REGEL[d.o]}`}));
  return {tag:'één rij',ask:`p is ${WO(v.p)} en q is ${WO(v.q)}.`,big:`Is ${schrijf(f)} waar?`,cap:['Eén rij van de tabel','1 betekent waar, 0 betekent onwaar. Werk van binnen naar buiten.'],
    scene:fa=>tabelBeeld(kop,[[v.p,v.q,...D.map((d,i)=>i<fa?waarde(d,v):null)]],{naam:'Eén rij van een waarheidstabel'}),steps,res:`${schrijf(f)} is ${WO(waarde(f,v))}`};
}
function vKolom(){
  const L=['p','q'],o=kies(['∧','∨','→','→','↔']),f=kies([()=>({o,a:lit('p'),b:lit('q')}),()=>({o,a:lit('q'),b:lit('p')})])(),K=n=>kolom(n,L).map(BIT).join(' '),goed=K(f);
  const fout=['∧','∨','→','↔'].filter(x=>x!==o).map(x=>[K({...f,o:x}),`Dat is de kolom van ${schrijf({...f,o:x})}. ${REGEL[o]}`]);if(o==='→')fout.unshift([K({o,a:f.b,b:f.a}),`Dat is de kolom van ${schrijf({o,a:f.b,b:f.a})}. Bij een als-dan maakt de volgorde uit.`]);
  const n=kolom(f,L).filter(Boolean).length;
  return {tag:'waarheidstabel',ask:'Vul de laatste kolom in. De rijen zijn p q = 0 0, 0 1, 1 0 en 1 1.',big:schrijf(f),cap:['Waarheidstabel','Bij twee letters zijn er vier rijen: alle mogelijke gevallen.'],
    scene:fa=>tabelBeeld(['p','q',schrijf(f)],gevallen(L).map(v=>[v.p,v.q,fa>0?waarde(f,v):null])),
    steps:[KZ('Welke kolom hoort erbij, van boven naar beneden?',REGEL[o],goed,fout.filter(x=>x[0]!==goed),{uit:`${goed}. ${REGEL[o]}`}),
      GT('In hoeveel rijen is de formule waar?','Tel de enen in de kolom.',[{l:'aantal rijen',a:n}],`In ${n} van de 4 rijen staat een 1.`,'Tel alleen de enen in de laatste kolom.',{diag:[[4-n,'Dat is het aantal nullen. Tel de enen.']]})],res:`${schrijf(f)}: ${goed}`};
}
/* Eigenschappen van een getal: “n a is b” in een bijzin, “is n a b” na dan, “n is a b” als losse zin. */
const E_=(a,b,na,nb,f,s='n')=>({a,b,na,nb,f,s});
const EIG={even:()=>E_('even','','oneven','',n=>mod(n,2)===0),oneven:()=>E_('oneven','','even','',n=>mod(n,2)===1),deel:d=>E_('deelbaar',`door ${d}`,'niet deelbaar',`door ${d}`,n=>mod(n,d)===0),groter:c=>E_('groter',`dan ${c}`,'hoogstens',`${nl(c)}`,n=>n>c),kwadraat:()=>E_('een kwadraat','','geen kwadraat','',n=>n>=0&&Number.isInteger(Math.sqrt(n))),priem:()=>E_('een priemgetal','','geen priemgetal','',priem)};
const nietE=e=>({...e,a:e.na,b:e.nb,na:e.a,nb:e.b,f:n=>!e.f(n)});
const plak=(...w)=>w.filter(Boolean).join(' ');
const bijz=(e,s=e.s)=>e.a==='hoogstens'?plak(s,'hoogstens',e.b,'is'):plak(s,e.a,'is',e.b),na_=(e,s=e.s)=>plak('is',s,e.a,e.b),los=(e,s=e.s)=>plak(s,'is',e.a,e.b);
const alsdan=(p,q)=>`Als ${bijz(p)}, dan ${na_(q)}.`;
function vFeit(){
  const n=rnd(3,40),maakE=()=>kies([EIG.even,EIG.oneven,()=>EIG.deel(rnd(3,5)),()=>EIG.groter(kies([10,20,30])),EIG.kwadraat,EIG.priem])();let P=maakE(),Q=maakE();while(Q.a+Q.b===P.a+P.b||Q.a===P.na&&Q.b===P.nb)Q=maakE();
  const o=kies(['→','→','→','∨','∨','∧','↔']),a=P.f(n),b=Q.f(n),s=String(n),w=waarde({o,a:{l:'p'},b:{l:'q'}},{p:a,q:b});
  const zin=o==='→'?`Als ${bijz(P,s)}, dan ${na_(Q,s)}.`:o==='↔'?`${los(P,s)} dan en slechts dan als ${bijz(Q,s)}.`:`${los(P,s)} ${o==='∧'?'en':'of'} ${los(Q,s)}.`;
  const nooit=['Dat kun je niet weten.','Elke bewering is waar of onwaar. Je weet hier van beide delen de waarde, dus ook van het geheel.'];let goed,fout;
  if(o==='→'){if(!a){goed='Waar, want het eerste deel is onwaar.';fout=[['Onwaar, want het eerste deel is onwaar.','Een als-dan belooft alleen iets als het eerste deel waar is. Is het eerste deel onwaar, dan is de belofte niet gebroken.'],nooit];}
    else if(b){goed='Waar, want beide delen zijn waar.';fout=[['Onwaar, want de delen hebben niets met elkaar te maken.','In de logica tellen alleen de waarden van de delen. Een oorzaak is niet nodig.'],nooit];}
    else{goed='Onwaar, want het eerste deel is waar en het tweede niet.';fout=[['Waar, want het eerste deel is waar.','Als het eerste deel waar is, moet het tweede ook waar zijn. Dat is hier niet zo.'],nooit];}}
  else if(o==='∨'){goed=w?(a&&b?'Waar, want beide delen zijn waar.':'Waar, want één deel is waar.'):'Onwaar, want beide delen zijn onwaar.';fout=a&&b?[['Onwaar, want ze zijn allebei waar.','In de wiskunde betekent “of” minstens één van de twee. Allebei mag ook.'],nooit]:w?[['Onwaar, want één deel is onwaar.','Dat is de regel voor “en”. Bij “of” is één waar deel genoeg.'],nooit]:[['Waar, want de delen zijn gelijk.','Dat is de regel voor “dan en slechts dan als”. Bij “of” moet minstens één deel waar zijn.'],nooit];}
  else if(o==='∧'){goed=w?'Waar, want beide delen zijn waar.':'Onwaar, want niet beide delen zijn waar.';fout=[w?['Onwaar, want de delen hebben niets met elkaar te maken.','In de logica tellen alleen de waarden van de delen.']:a||b?['Waar, want één deel is waar.','Dat is de regel voor “of”. Bij “en” moeten beide delen waar zijn.']:['Waar, want de delen zijn gelijk.','Dat is de regel voor “dan en slechts dan als”. Bij “en” moeten beide delen waar zijn.'],nooit];}
  else{goed=w?'Waar, want beide delen hebben dezelfde waarde.':'Onwaar, want de delen hebben niet dezelfde waarde.';fout=[w?(a?['Onwaar, want de delen hebben niets met elkaar te maken.','Alleen de waarden tellen. Die zijn gelijk.']:['Onwaar, want beide delen zijn onwaar.','Twee keer onwaar is ook gelijk. Dan is “dan en slechts dan als” waar.']):['Waar, want één deel is waar.','Dat is de regel voor “of”. Hier moeten de waarden gelijk zijn.'],nooit];}
  const f=`p ${o} q`;
  return {tag:'zin met getallen',ask:'Is deze bewering waar?',big:zin,cap:['Twee delen, één bewering',`p is het eerste deel, q is het tweede deel. De vorm is ${f}.`],
    scene:fa=>tabelBeeld(['p','q',f],[[fa>0?a:null,fa>1?b:null,fa>2?w:null]],{naam:'De waarden van de delen'}),
    steps:[JN(`Eerste deel: ${los(P,s)}. Is dat waar?`,`Kijk alleen naar dit deel.`,a,`Kijk nog eens naar ${n}.`,{tussen:true,uit:`Het eerste deel is ${WO(a)}.`}),JN(`Tweede deel: ${los(Q,s)}. Is dat waar?`,'Kijk alleen naar dit deel.',b,`Kijk nog eens naar ${n}.`,{tussen:true,uit:`Het tweede deel is ${WO(b)}.`}),
      KZ('Is de hele bewering waar?',REGEL[o],goed,fout,{uit:`${goed} ${REGEL[o]}`})],res:`${zin} ${WO(w)}`};
}
const SITS=[['het regent','het regent niet','het regent','het niet regent','regent het','het waait','het waait niet','het waait','waait het','waait het niet'],
  ['Sam fietst','Sam fietst niet','Sam fietst','Sam niet fietst','fietst Sam','Sam draagt een helm','Sam draagt geen helm','Sam een helm draagt','draagt Sam een helm','draagt Sam geen helm'],
  ['de lamp brandt','de lamp brandt niet','de lamp brandt','de lamp niet brandt','brandt de lamp','de schakelaar staat aan','de schakelaar staat niet aan','de schakelaar aanstaat','staat de schakelaar aan','staat de schakelaar niet aan'],
  ['de trein is te laat','de trein is op tijd','de trein te laat is','de trein op tijd is','is de trein te laat','het spoor is glad','het spoor is niet glad','het spoor glad is','is het spoor glad','is het spoor niet glad'],
  ['de deur is open','de deur is dicht','de deur open is','de deur dicht is','is de deur open','het alarm gaat af','het alarm gaat niet af','het alarm afgaat','gaat het alarm af','gaat het alarm niet af']].map(([P,nP,Pb,nPb,Pv,Q,nQ,Qb,Qv,nQv])=>({P,nP,Pb,nPb,Pv,Q,nQ,Qb,Qv,nQv}));
const hoofd=s=>s[0].toUpperCase()+s.slice(1);
function vVertaal(){
  const s=kies(SITS),OMK=['q → p','Dat is de omkering: die gaat de andere kant op.'],W=kies([
    [`${s.P} en ${s.Q}.`,'p ∧ q',[['p ∨ q','“En” betekent: allebei. Dat is ∧.'],['p → q','Er staat geen als-dan in de zin.']]],
    [`${s.nP}, maar ${s.Q}.`,'¬p ∧ q',[['¬(p ∧ q)','Hier geldt “niet” alleen voor het eerste deel.'],['¬p ∨ q','“Maar” betekent hier: allebei waar. Dat is ∧.']]],
    [`${s.P} of ${s.Q}, of allebei.`,'p ∨ q',[['p ∧ q','Er hoeft maar één deel waar te zijn.'],['p ↔ q','Eén van de twee waar is hier al genoeg.']]],
    [`als ${s.Pb}, dan ${s.Qv}.`,'p → q',[OMK,['p ∧ q','De zin zegt niet dat p waar is. Er staat “als”.']]],
    [`als ${s.nPb}, dan ${s.Qv}.`,'¬p → q',[['¬(p → q)','“Niet” hoort alleen bij het eerste deel.'],['q → ¬p','Dat is de omkering: die gaat de andere kant op.']]],
    [`als ${s.Pb}, dan ${s.nQv}.`,'p → ¬q',[['¬p → q','“Niet” hoort bij het tweede deel.'],['¬(p → q)','“Niet” hoort alleen bij het tweede deel.']]],
    [`${s.P}, maar alleen als ${s.Qb}.`,'p → q',[['q → p','“Alleen als” betekent: zonder q ook geen p. Is p waar, dan is q dus zeker waar.'],['q → ¬p','Er staat geen “niet” in de zin.']]],
    [`${s.P} dan en slechts dan als ${s.Qb}.`,'p ↔ q',[['p → q','Dit is maar één kant. “Dan en slechts dan als” werkt twee kanten op.'],['p ∧ q','De zin zegt niet dat ze waar zijn, wel dat ze gelijk oplopen.']]],
    [`${s.nP} en ${s.nQ}.`,'¬p ∧ ¬q',[['¬(p ∧ q)','Dat betekent: niet allebei. Dan mag één van de twee nog wel waar zijn.'],['¬p ∨ ¬q','Beide delen gelden, dus je hebt ∧ nodig.']]]]);
  const [zin,goed,fout]=W;
  return {tag:'zin naar formule',ask:'Welke formule past bij deze zin?',big:hoofd(zin),cap:['Van zin naar formule',`p: ${s.P}. q: ${s.Q}.`],scene:fa=>blad('Wat betekenen de letters?',[`p: ${s.P}`,`q: ${s.Q}`,fa?`De zin: ${goed}`:null],{los:true}),
    steps:[KZ('Kies de formule','¬ is niet, ∧ is en, ∨ is of, → is als-dan, ↔ is dan en slechts dan als.',goed,fout,{uit:`De zin betekent ${goed}.`})],res:`${hoofd(zin)} ${goed}`};
}
const SOORT=['p ∨ ¬p','p ∧ ¬p','p → ¬p','(p ∧ q) → p','p → (p ∨ q)','(p → q) ∧ (p ∧ ¬q)','(p → q) ↔ (¬q → ¬p)','(p → q) → (q → p)','(p ∧ q) ∧ ¬p','(p ∨ q) → p','¬(p ∧ q) ↔ (¬p ∨ ¬q)','(p → q) ∨ (q → p)','(p ∨ q) ∧ (¬p ∧ ¬q)','p ∧ (q ∨ ¬q)','(p ∧ (p → q)) → q','(p ↔ q) ∧ (p ∧ ¬q)'];
function vSoort(){
  let s=kies(SOORT);if(rnd(0,1)&&s.includes('q'))s=s.replace(/[pq]/g,c=>c==='p'?'q':'p');const f=ontleed(s),L=lettersVan(f),K=kolom(f,L),n=K.filter(Boolean).length,N=K.length,i=n===N?0:n===0?1:2;
  const O=['altijd waar','nooit waar','soms waar, soms niet'];
  return {tag:'altijd waar?',ask:'Vul in gedachten de hele tabel in.',big:schrijf(f),cap:['Altijd, nooit of soms','Een formule die altijd waar is, heet een tautologie. Een formule die nooit waar is, heet een tegenspraak.'],
    scene:fa=>tabelBeeld([...L,schrijf(f)],gevallen(L).map((v,j)=>[...L.map(l=>v[l]),fa>0?K[j]:null])),
    steps:[GT(`In hoeveel van de ${N} rijen is de formule waar?`,'Reken per rij eerst de delen tussen haakjes uit.',[{l:'aantal rijen',a:n}],`De formule is waar in ${n} van de ${N} rijen.`,`Loop de ${N} rijen één voor één langs. Begin tussen de haakjes.`,{tussen:true}),
      KZ('Wat voor formule is dit?','Staat er in elke rij een 1, in geen enkele rij, of in sommige rijen?',O[i],O.filter((_,j)=>j!==i).map(x=>[x,x==='soms waar, soms niet'?'Dan moet je een rij met een 1 én een rij met een 0 kunnen aanwijzen. Zoek ze.':x==='altijd waar'?'Er is minstens één rij met een 0.':'Er is minstens één rij met een 1.']),{uit:`De kolom is ${K.map(BIT).join(' ')}: ${O[i]}.`})],res:`${schrijf(f)}: ${O[i]}`};
}
const m1=stapel([vRij,vKolom,vFeit,vVertaal,vFeit,vSoort]);

/* ---------- 2. Omkeren en ontkennen ---------- */
const metS=(e,s,g)=>({...e,s,f:n=>e.f(g(n))});
function paar(){return kies([
  ()=>{const a=rnd(2,6),m=rnd(2,4);return [EIG.deel(a*m),EIG.deel(a)];},
  ()=>{const c=rnd(2,9),d=rnd(2,6);return [EIG.groter(c+d),EIG.groter(c)];},
  ()=>[EIG.deel(2*rnd(2,6)),EIG.even()],
  ()=>{const d=kies([3,5,7]);return [EIG.deel(d),metS(EIG.deel(d),'n²',n=>n*n)];},
  ()=>[kies([EIG.even,EIG.oneven])()].map(e=>[e,metS(e,'n²',n=>n*n)])[0],
  ()=>{const b=2*rnd(0,4)+1;return [EIG.even(),metS(EIG.oneven(),`n + ${b}`,n=>n+b)];},
  ()=>{const c=rnd(2,9);return [EIG.groter(c),metS(EIG.groter(c*c),'n²',n=>n*n)];}])();}
const tegenvoorbeeld=(P,Q)=>{for(let i=0;i<4000;i++){const n=i%2?-(i+1)/2:i/2;if(P.f(n)&&!Q.f(n))return n;}return null;};
const geheel=t=>{const g=getal(t);return g!=null&&Number.isInteger(g)?g:null;};
/* Een invoerveld voor een tegenvoorbeeld: elk getal met P waar en Q onwaar is goed. */
function tegenveld(P,Q,uit){const vb=tegenvoorbeeld(P,Q);return GT('Geef een tegenvoorbeeld',`Zoek een geheel getal n waarvoor het eerste deel klopt en het tweede deel niet.`,[{l:'n',check:t=>{const n=geheel(t);return n!=null&&P.f(n)&&!Q.f(n);},toon:nl(vb),a:vb}],uit||`Bijvoorbeeld n = ${nl(vb)}: ${los(P)}, maar ${los(nietE(Q))}.`,'Het eerste deel moet waar zijn en het tweede onwaar.',
  {diagFn:(w,inv)=>{const n=geheel(inv[0]);return n==null?'Vul een geheel getal in.':!P.f(n)?`Bij n = ${nl(n)} klopt het eerste deel niet. Dan zegt de bewering niets over n.`:`Bij n = ${nl(n)} klopt ook het tweede deel. Dan is het geen tegenvoorbeeld.`;}});}
function vOmkeren(){
  const [P,Q]=paar(),wat=kies(['omkering','contrapositie']),orig=alsdan(P,Q),V={omkering:alsdan(Q,P),contrapositie:alsdan(nietE(Q),nietE(P)),inverse:alsdan(nietE(P),nietE(Q))},ok=tegenvoorbeeld(Q,P)===null;
  const F={omkering:'Hier zijn de delen alleen omgewisseld. Bij de contrapositie zet je ook in beide delen “niet”.',contrapositie:'Hier staat ook “niet” in beide delen. Bij de omkering wissel je alleen de delen om.',inverse:'Hier zijn de delen niet omgewisseld.'};
  const andere=wat==='omkering'?'contrapositie':'omkering';
  const steps=[KZ(`Wat is de ${wat}?`,wat==='omkering'?'Omkering: wissel het deel na “als” en het deel na “dan” om.':'Contrapositie: wissel de delen om en ontken ze allebei.',V[wat],[[V[andere],F[andere]],[V.inverse,F.inverse]],{uit:V[wat]}),
    KZ('Wat weet je zonder verder rekenwerk zeker, als de bewering waar is?','Denk aan de tabel: p → q heeft dezelfde kolom als ¬q → ¬p.','De contrapositie is dan ook waar.',[['De omkering is dan ook waar.','Dat hoeft niet. q → p heeft een andere kolom dan p → q.'],['De omkering is dan onwaar.','Dat hoeft ook niet. Soms zijn een bewering en haar omkering allebei waar.']],{tussen:true,uit:'Een bewering en haar contrapositie zijn altijd samen waar of samen onwaar.'}),
    JN(`En de omkering: “${V.omkering}” Is die waar voor elk geheel getal n?`,'Probeer een paar getallen, ook negatieve.',ok,ok?'Probeer een tegenvoorbeeld te vinden. Dat lukt niet.':'Er is een getal waarvoor het misgaat. Probeer ook negatieve getallen en kleine getallen.',{uit:ok?'Hier is de omkering ook waar. Dat moet je apart bewijzen.':'De omkering is niet waar, ook al is de bewering zelf wel waar.'})];
  if(!ok)steps.push({...tegenveld(Q,P),tussen:true});
  return {tag:wat,ask:'Deze bewering is waar voor elk geheel getal n.',big:orig,cap:['Omkeren is niet hetzelfde','Schrijf p voor het deel na “als” en q voor het deel na “dan”.'],
    scene:fa=>blad(orig,[wat==='omkering'?'Vorm van de omkering: q → p':'Vorm van de contrapositie: ¬q → ¬p',fa>0?`${hoofd(wat)}: ${V[wat]}`:null]),steps,res:`${hoofd(wat)}: ${V[wat]}`};
}
function vOntkenAls(){
  const [P,Q]=paar(),orig=`Voor elk geheel getal n geldt: ${alsdan(P,Q).replace(/^A/,'a')}`,er=(a,b)=>`Er is een n waarvoor geldt: ${los(a)} en ${los(b)}.`,goed=er(P,nietE(Q));
  return {tag:'ontkennen',ask:'Wat is de ontkenning van deze bewering?',big:orig,cap:['Een als-dan ontkennen','Een ontkenning is waar als de bewering onwaar is, en onwaar als de bewering waar is.'],scene:fa=>blad('De ontkenning opbouwen',['“Voor elk” wordt “er is een”.',fa>0?'Als-dan wordt: het eerste deel wel, het tweede deel niet.':null,fa>1?goed:null]),
    steps:[KZ('Wanneer is p → q onwaar?','Denk aan de ene rij met een 0.','Als p waar is en q onwaar.',[['Als p onwaar is en q waar.','Dan is p → q juist waar: het eerste deel is onwaar.'],['Als p en q allebei onwaar zijn.','Dan is p → q juist waar.']],{tussen:true,uit:'p → q is alleen onwaar als p waar is en q niet. De ontkenning is dus p ∧ ¬q.'}),
      KZ('Kies de ontkenning','Je zoekt de vorm: er is een n met p en niet q.',goed,[[`Voor elk geheel getal n geldt: ${alsdan(P,nietE(Q)).replace(/^A/,'a')}`,'Eén getal waarvoor het misgaat, is genoeg. Het hoeft niet altijd mis te gaan.'],[er(nietE(P),Q),'Hier is het verkeerde deel ontkend. Het eerste deel moet juist kloppen.'],[`Voor elk geheel getal n geldt: ${alsdan(Q,P).replace(/^A/,'a')}`,'Dat is de omkering, geen ontkenning.']],{uit:goed})],res:goed};
}
function vMorgan(){
  if(rnd(0,1)){
    const o=kies(['∧','∨']),a=lit('p'),b=lit('q'),f={o:'¬',a:{o,a,b}},nt=n=>n.l?{o:'¬',a:n}:n.a,an=o==='∧'?'∨':'∧',goed={o:an,a:nt(a),b:nt(b)},L=['p','q'],w=[{o,a:nt(a),b:nt(b)},{o:an,a,b},{o:an,a:nt(a),b}];
    return {tag:'De Morgan',ask:'Werk de haakjes weg.',big:schrijf(f),cap:['Regel van De Morgan','“Niet” voor haakjes: ontken elk deel én wissel ∧ en ∨ om.'],scene:fa=>tabelBeeld(['p','q',schrijf(f),fa?schrijf(goed):'?'],gevallen(L).map(v=>[v.p,v.q,waarde(f,v),fa?waarde(goed,v):null])),
      steps:[KZ('Welk teken komt er tussen de twee delen?','Niet (allebei) betekent: minstens één niet. Niet (minstens één) betekent: allebei niet.',an,[[o,'Bij het wegwerken van “niet” wissel je ∧ en ∨ om.']],{tussen:true,uit:`${o} wordt ${an}.`}),KZ('Welke formule is gelijkwaardig?','Gelijkwaardig betekent: dezelfde kolom in de waarheidstabel.',schrijf(goed),[[schrijf(w[0]),`Je hebt de delen ontkend, maar ${o} moet ook ${an} worden.`],[schrijf(w[1]),'Je hebt het teken omgewisseld, maar de delen moet je ook ontkennen.'],[schrijf(w[2]),'Ontken beide delen, niet alleen het eerste.']],{uit:`${schrijf(f)} en ${schrijf(goed)} hebben dezelfde kolom.`})],res:`${schrijf(f)} is ${schrijf(goed)}`};
  }
  const a=rnd(-2,2),b=a+rnd(2,4),bin=rnd(0,1),d1=rnd(0,1),d2=rnd(0,1),lt=d=>d?'≤':'<',gt_=d=>d?'≥':'>';
  // binnen: a < x en x < b · buiten: x < a of x > b
  const orig=bin?[`x ${gt_(d1)} ${nl(a)}`,`x ${lt(d2)} ${nl(b)}`]:[`x ${lt(d1)} ${nl(a)}`,`x ${gt_(d2)} ${nl(b)}`],neg=bin?[`x ${lt(!d1)} ${nl(a)}`,`x ${gt_(!d2)} ${nl(b)}`]:[`x ${gt_(!d1)} ${nl(a)}`,`x ${lt(!d2)} ${nl(b)}`],w=bin?'en':'of',v=bin?'of':'en',half=bin?[`x ${lt(d1)} ${nl(a)}`,`x ${gt_(d2)} ${nl(b)}`]:[`x ${gt_(d1)} ${nl(a)}`,`x ${lt(d2)} ${nl(b)}`];
  const st=(inn,x,y)=>inn?[[a,b,x,y]]:[[null,a,0,x],[b,null,y,0]];
  return {tag:'De Morgan',ask:'x is een getal. Wat is de ontkenning?',big:`${orig[0]} ${w} ${orig[1]}`,cap:['Ontkennen op de getallenlijn','Een dicht rondje doet mee, een open rondje niet. De ontkenning is precies de rest van de lijn.'],scene:fa=>lijnBeeld(a-2,b+2,[['bewering',st(bin,d1,d2)],['ontkenning',fa>1?st(!bin,!d1,!d2):null]]),
    steps:[KZ(`Wat wordt “${w}” in de ontkenning?`,'Denk aan de regel van De Morgan.',v,[[w,'Bij ontkennen wissel je “en” en “of” om.']],{tussen:true,uit:`“${w}” wordt “${v}”.`}),
      KZ('Kies de ontkenning','De ontkenning van x > 3 is x ≤ 3. Let op of de grens zelf meedoet.',`${neg[0]} ${v} ${neg[1]}`,[[`${neg[0]} ${w} ${neg[1]}`,`De delen kloppen, maar “${w}” moet “${v}” worden.`],[`${half[0]} ${v} ${half[1]}`,'De grens hoort bij precies één van de twee: bij de bewering of bij de ontkenning.'],[`${orig[0]} ${v} ${orig[1]}`,'Ontken ook de twee delen zelf.']],{uit:`${neg[0]} ${v} ${neg[1]}. Samen met de bewering is dat de hele lijn.`})],res:`niet (${orig.join(` ${w} `)}): ${neg.join(` ${v} `)}`};
}
function vKwantor(){
  const E=kies([EIG.even,EIG.oneven,()=>EIG.deel(3),()=>EIG.groter(rnd(4,9)),EIG.priem])(),alle=!!rnd(0,1),wil=!!rnd(0,1);let D;
  for(let i=0;i<500;i++){D=hussel([...Array(18).keys()].map(x=>x+2)).slice(0,5).sort((a,b)=>a-b);const n=D.filter(E.f).length;if(alle?(wil?n===5:n===4||n===3):(wil?n===1||n===2:n===0))break;}
  const m=D.map(E.f),w=alle?m.every(Boolean):m.some(Boolean),x={...E,s:'x'},nx=nietE(x),A='Voor elke x in D geldt',R='Er is een x in D waarvoor geldt',zin=`${alle?A:R}: ${los(x)}.`,goed=`${alle?R:A}: ${los(nx)}.`;
  const uitz=D.find((d,i)=>!m[i]),vb=D.find((d,i)=>m[i]);
  return {tag:alle?'voor alle':'er is een',ask:`D = ${verz(D)}`,big:zin,cap:['Voor alle (∀) en er is een (∃)','“Er is een” betekent: minstens één. Meer mag ook.'],scene:fa=>kaarten(`Is x ${plak(E.a,E.b)}?`,D,fa>0?m:null),
    steps:[JN('Is deze bewering waar?',alle?'Ga alle getallen na. Eén uitzondering maakt de bewering onwaar.':'Eén getal dat voldoet, is genoeg.',w,alle?(w?'Zoek een uitzondering. Die is er niet.':`Kijk eens naar ${uitz}.`):(w?`Kijk eens naar ${vb}.`:'Zoek een getal dat voldoet. Dat is er niet.'),{uit:alle?(w?'Alle getallen in D voldoen.':`${uitz} is een uitzondering.`):(w?`${vb} voldoet.`:'Geen enkel getal in D voldoet.')}),
      KZ('Wat is de ontkenning?',`Ontkennen wisselt “voor elke” en “er is een” om, en ontkent wat erachter staat.`,goed,[[`${alle?A:R}: ${los(nx)}.`,alle?'Dat is te sterk. De bewering is al onwaar bij één uitzondering.':'Dat kan samen met de bewering waar zijn. Een ontkenning mag dat niet.'],[`${alle?R:A}: ${los(x)}.`,'Ontken ook wat er na “geldt” staat.']],{uit:goed})],res:`Ontkenning: ${goed}`};
}
function kinderen(R,merk){
  const K=['Aya','Bo','Cas'],G=['soep','rijst','taart','vis'];let o='';G.forEach((g,j)=>o+=tx(140+j*84,60,g,{m:18,k:VAKK}));
  R.forEach((r,i)=>{o+=tx(20,122+i*72,K[i],{a:'start',m:20,k:VAKK});r.forEach((l,j)=>o+=vak(104+j*84,86+i*72,72,58,{k:l?'#c9d6f7':'#fff',ro:8})+tx(140+j*84,122+i*72,l?'lust':'–',{m:17,w:l?700:400}));});
  return {svg:o,vb:'0 0 460 316',alt:`Tabel: wie lust wat? ${R.map((r,i)=>`${K[i]}: ${r.map((l,j)=>l?G[j]:null).filter(Boolean).join(', ')||'niets'}`).join('. ')}.`};
}
function vVolgordeKwant(){
  let R;const wil=rnd(0,2);for(let i=0;i<4000;i++){R=Array.from({length:3},()=>Array.from({length:4},()=>Math.random()<.4));const a=R.every(r=>r.some(Boolean)),b=[0,1,2,3].some(j=>R.every(r=>r[j]));if((wil===0&&a&&!b)||(wil===1&&a&&b)||(wil===2&&!a&&!b))break;}
  const a=R.every(r=>r.some(Boolean)),b=[0,1,2,3].some(j=>R.every(r=>r[j])),K=['Aya','Bo','Cas'],G=['soep','rijst','taart','vis'],leeg=R.findIndex(r=>!r.some(Boolean)),vast=[0,1,2,3].find(j=>R.every(r=>r[j]));
  return {tag:'volgorde van ∀ en ∃',ask:'Kijk in de tabel wie wat lust.',big:'“Voor elk kind is er een gerecht” of “er is een gerecht voor elk kind”?',cap:['De volgorde maakt uit','Mag het gerecht per kind anders zijn, of moet het één vast gerecht zijn?'],scene:()=>kinderen(R),
    steps:[JN('Voor elk kind is er een gerecht dat het kind lust.','Kijk per rij. Staat er in elke rij minstens één keer “lust”?',a,a?'Het gerecht mag per kind anders zijn. Kijk per rij.':`Kijk naar ${K[Math.max(leeg,0)]}.`,{uit:a?'In elke rij staat minstens één keer “lust”.':`${K[Math.max(leeg,0)]} lust niets van deze vier.`}),
      JN('Er is een gerecht dat elk kind lust.','Kijk per kolom. Is er een kolom die helemaal vol is?',b,b?`Kijk naar de kolom ${G[vast??0]}.`:'Het moet voor alle kinderen hetzelfde gerecht zijn. Geen enkele kolom is vol.',{uit:b?`De kolom ${G[vast??0]} is helemaal vol.`:'Geen enkele kolom is helemaal vol.'}),
      KZ('k is een kind, g is een gerecht. Welke formule hoort bij “er is een gerecht dat elk kind lust”?','∀ is “voor alle”, ∃ is “er is een”. Lees van links naar rechts.','∃g ∀k: k lust g',[['∀k ∃g: k lust g','Hier staat: voor elk kind is er een gerecht. Dat gerecht mag per kind anders zijn.'],['∀g ∃k: k lust g','Hier staat: elk gerecht wordt door iemand gelust.']],{uit:'Eerst ∃g (kies één gerecht), daarna ∀k (dat werkt voor elk kind).'})],res:`elk kind iets: ${WO(a)}, één gerecht voor allemaal: ${WO(b)}`};
}
const m2=stapel([vOmkeren,vMorgan,vKwantor,vOntkenAls,vVolgordeKwant,vOmkeren,vMorgan]);

/* ---------- 3. Verzamelingen ---------- */
const NAMEN2=['A ∩ B','A ∪ B','A ∖ B','B ∖ A','(A ∪ B)ᶜ','(A ∩ B)ᶜ'];
function vReken(){
  const U=[...Array(10).keys()].map(x=>x+1);let A,B,R;for(;;){const h=hussel(U),[x,y,z]=[rnd(1,3),rnd(1,3),rnd(1,2)];A=[...h.slice(0,x),...h.slice(x,x+z)].sort((a,b)=>a-b);B=[...h.slice(x,x+z),...h.slice(x+z,x+z+y)].sort((a,b)=>a-b);if(x+y+z<=8)break;}
  R=s=>{const f=ontleed(s,'verz');return U.filter(u=>waarde(f,{A:A.includes(u),B:B.includes(u)}));};
  const s=kies(NAMEN2),goed=R(s),deel=R('A ∩ B'),UITL={'A ∩ B':'A ∩ B (doorsnede): alles wat in A én in B zit.','A ∪ B':'A ∪ B (vereniging): alles wat in A of in B zit, of in allebei.','A ∖ B':'A ∖ B (verschil): alles wat wel in A zit, maar niet in B.','B ∖ A':'B ∖ A (verschil): alles wat wel in B zit, maar niet in A.','(A ∪ B)ᶜ':'(A ∪ B)ᶜ: alles uit U dat niet in A en niet in B zit.','(A ∩ B)ᶜ':'(A ∩ B)ᶜ: alles uit U dat niet in allebei zit.'};
  const inhoud={};[0,1,2,3].forEach(i=>inhoud[i]=U.filter(u=>(A.includes(u)?2:0)+(B.includes(u)?1:0)===i).join(' '));
  return {tag:'rekenen met verzamelingen',ask:`U = {1, 2, …, 10}, A = ${verz(A)} en B = ${verz(B)}.`,big:`Wat is ${s}?`,cap:['Verzamelingen','U is de verzameling van alle getallen die hier meedoen.'],scene:fa=>fa>1?venn(2,maskerVan(ontleed(s,'verz'),['A','B']),{inhoud}):venn(2,0,{inhoud:fa>0?{3:inhoud[3]}:{},alt:fa?undefined:'Leeg Venndiagram met A en B'}),
    steps:[GT('Hoeveel getallen zitten in A én in B?','Vergelijk de twee lijstjes.',[{l:'aantal',a:deel.length}],`In allebei: ${verz(deel)}.`,'Zoek de getallen die in beide lijstjes staan.',{tussen:true,diag:[[A.length+B.length-deel.length,'Dat is het aantal in A of B. Tel alleen wat in allebei zit.']]}),
      KZ(`Kies ${s}`,UITL[s],verz(goed),[...hussel(NAMEN2.filter(x=>x!==s)).map(x=>[verz(R(x)),`Dat is ${x}. ${UITL[s]}`])].filter(x=>x[0]!==verz(goed)),{uit:`${s} = ${verz(goed)}. ${UITL[s]}`})],res:`${s} = ${verz(goed)}`};
}
function vTellen(){
  const [groep,p,q]=kies([['leerlingen','voetbalt','tennist'],['studenten','leest een krant','luistert naar podcasts'],['bezoekers','heeft een hond','heeft een kat'],['klanten','koopt brood','koopt kaas'],['reizigers','spreekt Frans','spreekt Spaans']]);
  const b=rnd(3,8),x=rnd(3,12),y=rnd(2,11),g=rnd(1,9),a1=x+b,b1=y+b,N=x+y+b+g,om=!!rnd(0,1),u=x+y+b;const T={2:String(x),1:String(y),3:String(b),0:String(g)};
  const ask=`A: wie ${p.includes(' ')?p.split(' ').slice(1).join(' ')+' '+p.split(' ')[0]:p}. B: wie ${q.includes(' ')?q.split(' ').slice(1).join(' ')+' '+q.split(' ')[0]:q}.`;
  if(om)return {tag:'tellen',ask,big:`Er zijn ${N} ${groep}. |A| = ${a1}, |B| = ${b1}. In geen van beide: ${g}. Hoeveel in allebei?`,cap:['Tellen in een Venndiagram','|A| is het aantal elementen van A.'],scene:fa=>venn(2,0,{inhoud:fa>1?T:{0:T[0]},alt:fa>1?undefined:`Venndiagram. Buiten A en B: ${g}.`}),
    steps:[GT('Hoeveel zitten er in A ∪ B?',`Haal de ${groep} die nergens in zitten van het totaal af.`,[{l:'|A ∪ B|',a:u}],`${N} − ${g} = ${u}`,'Neem het totaal min het aantal in geen van beide.',{tussen:true,diag:[[a1+b1,'Zo tel je wie in allebei zit dubbel. Gebruik het totaal.']]}),GT('Hoeveel zitten er in allebei?','|A| + |B| telt wie in allebei zit dubbel. Hoeveel is dat te veel?',[{l:'|A ∩ B|',a:b}],`${a1} + ${b1} − ${u} = ${b}`,'Trek |A ∪ B| af van |A| + |B|.',{diag:[[a1+b1-N,`Je bent de ${g} vergeten die nergens in zitten.`],[a1+b1,'Dat is de som. Trek |A ∪ B| er nog af.']]})],res:`|A ∩ B| = ${b}`};
  return {tag:'tellen',ask,big:`Er zijn ${N} ${groep}. |A| = ${a1}, |B| = ${b1} en |A ∩ B| = ${b}. Hoeveel zitten in geen van beide?`,cap:['Tellen in een Venndiagram','|A| is het aantal elementen van A.'],scene:fa=>venn(2,0,{inhoud:fa>2?T:fa>0?{3:T[3],2:T[2]}:{3:T[3]},alt:fa>2?undefined:`Venndiagram. In A en B: ${b}${fa>0?`, alleen in A: ${x}`:''}.`}),
    steps:[GT('Hoeveel zitten er alleen in A?','Haal wie in allebei zit van |A| af.',[{l:'alleen A',a:x}],`${a1} − ${b} = ${x}`,'Trek de overlap af.',{tussen:true,diag:[[a1,'Daar zit de overlap nog bij.']]}),GT('Hoeveel zitten er in A ∪ B?','|A| + |B| telt de overlap dubbel. Trek die er één keer af.',[{l:'|A ∪ B|',a:u}],`${a1} + ${b1} − ${b} = ${u}`,'Tel |A| en |B| op en trek de overlap er één keer af.',{diag:[[a1+b1,'Wie in allebei zit, telt nu dubbel.'],[a1+b1-2*b,'Je hebt de overlap er twee keer af gehaald. Eén keer is genoeg.']]}),GT('Hoeveel zitten in geen van beide?','Neem het totaal min |A ∪ B|.',[{l:'geen van beide',a:g}],`${N} − ${u} = ${g}`,'Neem het totaal min |A ∪ B|.')],res:`|A ∪ B| = ${u}, geen van beide: ${g}`};
}
const GEB={2:['A ∩ B','A ∪ B','A ∖ B','B ∖ A','(A ∪ B)ᶜ','(A ∩ B)ᶜ','Aᶜ','Bᶜ','(A ∖ B) ∪ (B ∖ A)'],3:['A ∩ B ∩ C','(A ∪ B) ∖ C','A ∩ (B ∪ C)','A ∪ (B ∩ C)','(A ∩ B) ∖ C','A ∖ (B ∪ C)','C ∖ (A ∪ B)','(A ∩ B) ∪ C','(A ∪ B) ∩ C','(A ∪ B ∪ C)ᶜ','(A ∩ C) ∖ B','(B ∪ C) ∖ A','B ∩ (A ∪ C)','B ∪ (A ∩ C)']};
function vGebied(){
  const n=kies([2,3,3]),L=['A','B','C'].slice(0,n),M=s=>maskerVan(ontleed(s,'verz'),L),s=kies(GEB[n]),m=M(s),bits=k=>{let t=0;for(;k;k&=k-1)t++;return t;};
  const fout=hussel(GEB[n]).filter(x=>M(x)!==m).sort((a,b)=>bits(M(a)^m)-bits(M(b)^m)).slice(0,3).map(x=>{const d=M(x)^m,i=[...Array(2**n).keys()].find(j=>d>>j&1);return [x,M(x)>>i&1?`Bij ${x} hoort ook het stuk ${stukNaam(i,n)}. Dat is niet gekleurd.`:`Bij ${x} mist het stuk ${stukNaam(i,n)}. Dat is wel gekleurd.`];});
  const st=kies([...Array(2**n).keys()].slice(1)),zit=!!(m>>st&1),nm=stukNaam(st,n);
  return {tag:'gebied naar formule',ask:'Een deel van het Venndiagram is gekleurd met strepen.',big:'Welke formule hoort bij het gekleurde deel?',cap:['Venndiagram','∩ is en, ∪ is of, ∖ is “zonder”, ᶜ is “niet in”.'],scene:()=>venn(n,m),
    steps:[KZ(`Is het stuk ${nm} gekleurd?`,'Zoek eerst dat ene stuk op.',zit?'gekleurd':'niet gekleurd',[[zit?'niet gekleurd':'gekleurd',`Zoek het stuk nog eens op: ${nm}.`]],{tussen:true,vast:['gekleurd','niet gekleurd'],uit:`Het stuk ${nm} is ${zit?'':'niet '}gekleurd.`}),KZ('Kies de formule','Ga elk stuk na: hoort het erbij of niet?',s,fout,{uit:`${s} hoort bij precies de gekleurde stukken.`})],res:`gekleurd: ${s}`};
}
function vMacht(){
  const n=rnd(3,6),A=['a','b','c','d','e','f'].slice(0,n),soort=kies(['met','twee','zonder']),x=kies(A),N=2**n;
  const T={met:[`Hoeveel daarvan bevatten ${x}?`,'De keuze voor dit element ligt al vast. Voor de andere elementen kies je wel of niet.',2**(n-1),`2${macht(n-1)} = ${2**(n-1)}: de helft van alle deelverzamelingen.`,[[n,'Dat is het aantal elementen.'],[1,`Ook {${x}, …} met andere elementen erbij telt mee.`]]],twee:['Hoeveel daarvan hebben precies 2 elementen?','Kies het eerste en dan het tweede element. Let op: {a, b} en {b, a} zijn gelijk.',n*(n-1)/2,`${n} · ${n-1} : 2 = ${n*(n-1)/2}`,[[n*(n-1),'Je telt nu elk paar dubbel: {a, b} = {b, a}.'],[n*n,'Een element mag er niet twee keer in zitten, en de volgorde telt niet.']]],zonder:['Hoeveel daarvan zijn niet leeg?','Welke deelverzameling heeft geen elementen?',N-1,`${N} − 1 = ${N-1}: alleen ∅ valt af.`,[[N,'De lege verzameling telt nu nog mee.'],[n,'Dat is het aantal elementen.']]]}[soort];
  return {tag:'deelverzamelingen',ask:`A = ${verz(A)}. P(A) is de verzameling van alle deelverzamelingen van A.`,big:'Hoeveel deelverzamelingen heeft A?',cap:['Machtsverzameling','Ook ∅ (de lege verzameling) en A zelf zijn deelverzamelingen van A.'],scene:fa=>blad(`Elk element: doet mee of niet`,[...A.map(e=>`${e}: wel of niet, dus 2 mogelijkheden`).slice(0,3),...(n>3?[`enzovoort, voor alle ${n} elementen`]:[]),fa>0?`Samen ${Array(n).fill(2).join(' · ')} = ${N}`:null],{los:true}),
    steps:[GT('Aantal deelverzamelingen','Voor elk element zijn er 2 keuzes: het doet mee of het doet niet mee.',[{l:'|P(A)|',a:N}],`2${macht(n)} = ${N}`,`Vermenigvuldig ${n} keer met 2.`,{diag:[[2*n,`Niet 2 · ${n}, maar 2 · 2 · … (${n} keer).`],[n*n,`Niet ${n}², maar 2${macht(n)}.`],[N-1,'Tel ook de lege verzameling mee.'],[N-2,'Tel ook ∅ en A zelf mee.'],[n,'Dat is het aantal elementen van A.']].filter(d=>d[0]!==N)}),GT(T[0],T[1],[{l:'aantal',a:T[2]}],T[3],T[1],{diag:T[4].filter(d=>d[0]!==T[2])})],res:`2${macht(n)} = ${N} deelverzamelingen`};
}
function vElement(){
  const A=hussel([...Array(9).keys()].map(x=>x+1)).slice(0,4).sort((a,b)=>a-b),[a,b]=hussel(A),x=kies([...Array(9).keys()].map(y=>y+1).filter(y=>!A.includes(y)));
  const goed=kies([`${a} ∈ A`,`{${a}} ⊆ A`,'∅ ⊆ A',`{${a}, ${b}} ⊆ A`,'A ⊆ A',`${x} ∉ A`]),F=[[`{${a}} ∈ A`,`{${a}} is een verzameling. In A zitten alleen losse getallen.`],[`${a} ⊆ A`,`${a} is een getal, geen verzameling. Gebruik ∈.`],['∅ ∈ A','∅ staat niet in het lijstje van A. ∅ is wel een deelverzameling: ∅ ⊆ A.'],[`{${a}, ${x}} ⊆ A`,`${x} zit niet in A, dus dit is geen deelverzameling.`],[`${x} ∈ A`,`${x} staat niet in het lijstje.`]];
  const goedP=kies([`{${b}} ∈ P(A)`,'∅ ∈ P(A)','A ∈ P(A)',`{${a}, ${b}} ∈ P(A)`]),FP=[[`${b} ∈ P(A)`,'In P(A) zitten verzamelingen, geen losse getallen.'],[`{${b}} ⊆ P(A)`,`Dan zou ${b} zelf in P(A) moeten zitten. In P(A) zitten alleen verzamelingen.`],[`{${x}} ∈ P(A)`,`${x} zit niet in A, dus {${x}} is geen deelverzameling van A.`]];
  return {tag:'∈ of ⊆',ask:`A = ${verz(A)}. P(A) bestaat uit alle deelverzamelingen van A.`,big:'Wat klopt?',cap:['Element of deelverzameling','∈ betekent “zit in”. ⊆ betekent “is een deelverzameling van”: elk element links zit ook rechts.'],scene:fa=>blad(`A = ${verz(A)}`,['∈: links staat één element','⊆: links staat een verzameling',fa>0?`Klopt: ${goed}`:null,fa>1?`Klopt: ${goedP}`:null],{los:true}),
    steps:[KZ('Eén van deze uitspraken over A is waar. Welke?','Kijk eerst: staat er links een los getal of een verzameling?',goed,hussel(F).slice(0,3),{uit:goed}),KZ('En welke uitspraak over P(A) is waar?','De elementen van P(A) zijn zelf verzamelingen.',goedP,FP,{uit:goedP})],res:`${goed} en ${goedP}`};
}
const m3=stapel([vReken,vGebied,vTellen,vMacht,vElement,vGebied]);

/* ---------- 4. Direct bewijs en tegenvoorbeeld ---------- */
const PAR=r=>r?'oneven':'even',VOORB=['Het klopt voor de eerste tien getallen, dus het klopt altijd.','Tien voorbeelden zijn geen bewijs. Het elfde getal kan misgaan.'],CIRKEL='Dat wil je juist bewijzen. Als je het al aanneemt, redeneer je in een cirkel.';
const EENVB='Eén voorbeeld zegt niets over alle andere getallen. Werk met een letter.';
/* n = 2k + e, dus an + b = 2ak + c met c = ae + b, en dat is 2(ak + h) + r. */
const pariteit=(a,b,e)=>{const c=a*e+b,h=Math.floor(c/2),r=c%2;return {a,b,e,c,h,r,start:`n = 2k${e?' + 1':''}`,in_:`${a}n + ${b} = ${2*a}k + ${c}`,uit:`${2*a}k + ${c} = 2(${a}k + ${h})${r?' + 1':''}`};};
function vPariteit(){
  const e=rnd(0,1),a=rnd(2,9),b=rnd(2,9),X=pariteit(a,b,e),{c,h,r}=X,S=`Als n ${PAR(e)} is, dan is ${a}n + ${b} ${PAR(r)}.`,re=r?' + 1':'';
  const L=[`Neem ${X.start}, met k een geheel getal.`,`Dan is ${X.in_}.`,`${X.uit}.`,`Dat is 2 keer een geheel getal${r?', plus 1':''}. Dus ${a}n + ${b} is ${PAR(r)}.`];
  return {tag:'bewijs bouwen',ask:'Bewijs dit voor elk geheel getal n.',big:S,cap:['Bewijs met letters','Even betekent: 2 keer een geheel getal. Oneven betekent: 2 keer een geheel getal, plus 1.'],scene:fa=>blad(S,L.map((x,i)=>i<fa?x:null)),
    steps:[KZ('Hoe begin je?','Schrijf op wat je weet over n, maar dan voor elk zulk getal tegelijk.',L[0],[[`Neem bijvoorbeeld n = ${e?5:4}.`,EENVB],[`Neem aan dat ${a}n + ${b} ${PAR(r)} is.`,CIRKEL],[`Neem n = 2k${e?'':' + 1'}, met k een geheel getal.`,`Dat is de vorm van een ${PAR(1-e)} getal. Hier is n ${PAR(e)}.`]]),
      KZ('Vul n in',`Zet 2k${e?' + 1':''} op de plek van n en werk de haakjes weg.`,L[1],[e?[`Dan is ${a}n + ${b} = ${2*a}k + ${b+1}.`,`Vermenigvuldig ook de 1 met ${a}: ${a} · 1 = ${a}.`]:[`Dan is ${a}n + ${b} = ${2*a}k + ${a+b}.`,`Er is geen extra ${a}: n = 2k, zonder plus 1.`],[`Dan is ${a}n + ${b} = ${a+2}k + ${c}.`,`${a} · 2k is ${2*a}k. Vermenigvuldig, niet optellen.`]],{tussen:true}),
      KZ('Haal 2 buiten haakjes','Deel elk stuk door 2. Blijft er 1 over, zet die er los achter.',L[2],[[`${2*a}k + ${c} = 2(${2*a}k + ${h})${re}.`,`Deel ook ${2*a}k door 2.`],[`${2*a}k + ${c} = 2(${a}k + ${c}).`,`2 · ${c} is ${2*c}, geen ${c}. Deel ook ${c} door 2.`],[`${2*a}k + ${c} = 2(${a}k + ${h+1})${re}.`,`2 · ${h+1} = ${2*h+2}. Dat is te veel.`]]),
      KZ('Wat is de conclusie?','Tussen de haakjes staat een geheel getal.',L[3],[VOORB,[`Of ${a}n + ${b} even of oneven is, hangt van k af.`,`Wat k ook is, er staat altijd 2 keer een geheel getal${r?', plus 1':''}.`]],{tussen:true})],res:S};
}
const dk=(d,l,r)=>`${d}${l}${r?` + ${r}`:''}`;
function vTweeGetallen(){
  const d=rnd(0,2)?rnd(2,7):2,maal=!!rnd(0,1);let r,s;do{r=rnd(0,d-1);s=rnd(0,d-1);}while(maal?!r||!s:d>2&&!r&&!s);
  const u=maal?r*s:r+s,q=Math.floor(u/d),t=u%d,som=maal?'n · m':'n + m',R=x=>d===2?PAR(x):`rest ${x}`,soort=(l,x)=>d===2?`${l} is ${PAR(x)}`:`${l} heeft rest ${x}`;
  const S=d===2?`Als n ${PAR(r)} is en m ${PAR(s)}, dan is ${som} ${PAR(t)}.`:`n heeft rest ${r} en m heeft rest ${s} bij delen door ${d}. Dan heeft ${som} rest ${t}.`;
  const haak=(l,x)=>x?`(${dk(d,l,x)})`:dk(d,l,x),lin=maal?`${haak('k',r)} · ${haak('l',s)}`:`${dk(d,'k',r)} + ${dk(d,'l',s)}`,bin=maal?`${d}kl + ${s===1?'':s}k + ${r===1?'':r}l${q?` + ${q}`:''}`:`k + l${q?` + ${q}`:''}`;
  const L=[`Neem n = ${dk(d,'k',r)} en m = ${dk(d,'l',s)}, met k en l gehele getallen.`,`Dan is ${som} = ${lin}.`,`Dat is ${d}(${bin})${t?` + ${t}`:''}.`,`Dus ${soort(som,t)}.`];
  const fA=(maal?[`Dat is ${d}(${d}kl)${u?` + ${u}`:''}.`,'Bij haakjes wegwerken krijg je vier stukken. Hier missen de stukken met alleen k en alleen l.']:[`Dat is ${d*2}(${bin})${t?` + ${t}`:''}.`,`${d}k + ${d}l = ${d}(k + l), niet ${2*d}(k + l).`]);
  return {tag:'twee getallen',ask:d===2?'Bewijs dit voor alle gehele getallen n en m.':`Bewijs dit. “Rest” is hier steeds: de rest bij delen door ${d}.`,big:S,cap:['Twee getallen, twee letters',`Rest r bij delen door ${d} betekent: het getal is ${d} keer een geheel getal, plus r.`],scene:fa=>blad(d===2?S:`Rest ${r} en rest ${s} bij delen door ${d}`,L.map((x,i)=>i<fa?x:null)),
    steps:[KZ('Hoe begin je?','n en m hoeven niet gelijk te zijn.',L[0],[[`Neem n = ${dk(d,'k',r)} en m = ${dk(d,'k',s)}, met k een geheel getal.`,'Met dezelfde letter k leg je een vast verband tussen n en m. Dan bewijs je het alleen voor bijzondere paren.'],[`Neem n = ${d+r} en m = ${2*d+s}.`,EENVB],[`Neem aan dat geldt: ${soort(som,t)}.`,CIRKEL]]),
      KZ('Vul in',maal?'Zet haakjes om wat uit meer stukken bestaat.':'Tel de twee vormen op.',L[1],[[maal?`Dan is ${som} = ${dk(d,'k',r)} · ${dk(d,'l',s)}.`:`Dan is ${som} = ${dk(d,'k',r)} · ${dk(d,'l',s)}.`,maal?'Zonder haakjes vermenigvuldig je maar een deel.':'Je moet optellen, niet vermenigvuldigen.'],[`Dan is ${som} = ${d}k + ${d}l.`,'De resten zijn verdwenen. Die horen er ook bij.']].filter(x=>x[0]!==L[1]),{tussen:true}),
      KZ(`Schrijf dit als ${d} keer een geheel getal, plus een rest`,maal?`Werk de haakjes weg en haal ${d} buiten haakjes.`:`Neem de stukken met ${d} samen.${q?` Samen zijn de resten ${u}. Daar past nog een ${d} in.`:''}`,L[2],[fA,[`Dat is ${d}(${bin})${t+1<d?` + ${t+1}`:t?'':' + 1'}.`,`Kijk naar de resten: ${r} ${maal?'·':'+'} ${s} = ${u}. Hoeveel blijft over als je er zo vaak mogelijk ${d} af haalt?`]].filter(x=>x[0]!==L[2])),
      KZ('Wat is de conclusie?','Kijk naar de laatste vorm.',L[3],[VOORB,[`Dus ${soort(som,(t+1)%d)}.`,`Het deel ${d}(…) is deelbaar door ${d}. ${t?`Daarna blijft ${t} over.`:'Er blijft niets over.'}`]],{tussen:true})],res:S};
}
const TEGEN=[
  ()=>{const [a,b]=kies([[4,6],[6,9],[6,10],[4,10],[6,8],[2,6],[3,9]]);return {S:`Als n deelbaar is door ${a} en door ${b}, dan is n deelbaar door ${a*b}.`,P:n=>n%a===0&&n%b===0,Q:n=>n%(a*b)===0,vb:a*b/ggd(a,b),w:`zoek een getal in de tafel van ${a} én in de tafel van ${b}`};},
  ()=>{const p=kies([5,11,17]);return {S:`Voor elk geheel getal n ≥ 0 is n² + n + ${p} een priemgetal.`,P:n=>Number.isInteger(n)&&n>=0,Q:n=>priem(n*n+n+p),vb:p-1,w:`schrijf n² + n als n(n + 1) en kies n zo dat alles deelbaar is door ${p}`};},
  ()=>{const c=rnd(2,9);return {S:`Als n² groter is dan ${c*c}, dan is n groter dan ${c}.`,P:n=>n*n>c*c,Q:n=>n>c,vb:-c-1,w:'denk aan negatieve getallen'};},
  ()=>{const a=rnd(2,6),m=rnd(2,4);return {S:`Als n deelbaar is door ${a}, dan is n deelbaar door ${a*m}.`,P:n=>n%a===0,Q:n=>n%(a*m)===0,vb:a,w:`kijk naar de tafel van ${a}`};},
  ()=>{const c=kies([3,5,7,9]);return {S:`Elk oneven getal groter dan ${c} is een priemgetal.`,P:n=>mod(n,2)===1&&n>c,Q:priem,vb:[9,15,21].find(x=>x>c),w:'loop de tafel van 3 af'};},
  ()=>{const m=2*rnd(1,5);let vb=2;for(let n=3;n<200;n++)if(priem(n)&&!priem(n+m)){vb=n;break;}return {S:`Als n een priemgetal is, dan is n + ${m} dat ook.`,P:priem,Q:n=>priem(n+m),vb,w:'probeer de kleine priemgetallen'};},
  ()=>{const a=rnd(2,5);let vb=1;while(2**vb>a*vb)vb++;return {S:`Voor elk geheel getal n ≥ 1 is 2ⁿ groter dan ${a}n.`,P:n=>Number.isInteger(n)&&n>=1,Q:n=>2**n>a*n,vb,w:'probeer de kleinste getallen'};}];
function vTegen(){
  const X=kies(TEGEN)(),ok=t=>{const n=geheel(t);return n!=null&&!!X.P(n)&&!X.Q(n);};
  return {tag:'tegenvoorbeeld',ask:'Deze bewering is niet waar. Laat dat zien.',big:X.S,cap:['Tegenvoorbeeld','Een tegenvoorbeeld voldoet aan de voorwaarde, maar niet aan de conclusie.'],scene:fa=>blad(X.S,[fa>0?'Eén tegenvoorbeeld is genoeg.':null,fa>1?`Bijvoorbeeld n = ${nl(X.vb)}.`:null,fa>1?'De bewering is dus onwaar.':null]),
    steps:[KZ('Wat heb je nodig om te laten zien dat de bewering onwaar is?','De bewering gaat over alle getallen.','Eén getal waarvoor het misgaat.',[['Een bewijs dat het altijd misgaat.','Dat is te veel. De bewering zegt “voor alle”, dus één uitzondering is genoeg.'],['Veel getallen waarvoor het misgaat.','Eén is genoeg. Een tweede uitzondering voegt niets toe.'],['Veel getallen waarvoor het goed gaat.','Goede gevallen zeggen niets over een uitzondering.']],{tussen:true}),
      GT('Geef een tegenvoorbeeld',`Een geheel getal is genoeg. Tip: ${X.w}.`,[{l:'n',check:ok,toon:nl(X.vb),a:X.vb}],`n = ${nl(X.vb)} is er één. Er zijn er meer.`,'Dit getal moet wel voldoen aan de voorwaarde, maar niet aan de conclusie.',{diagFn:(w,inv)=>{const n=geheel(inv[0]);return n==null?'Vul een geheel getal in.':!X.P(n)?`Bij n = ${nl(n)} klopt de voorwaarde niet. Dan zegt de bewering niets over dit getal.`:`Voor n = ${nl(n)} klopt de bewering juist.`;}})],res:`${X.S} Onwaar, bijvoorbeeld n = ${nl(X.vb)}`};
}
function vAanpak(){
  const alle=!!rnd(0,1),wil=!!rnd(0,1);let d,a,b,w;for(let i=0;i<900;i++){d=rnd(2,5);a=rnd(1,9);b=rnd(1,9);const t=[0,1,2,3,4,5].slice(0,d).map(n=>(a*n+b)%d===0);w=alle?t.every(Boolean):t.some(Boolean);if(w===wil&&(alle||a%d))break;}
  const vorm=`${a===1?'':a}n + ${b}`,S=alle?`Voor elk geheel getal n is ${vorm} deelbaar door ${d}.`:`Er is een geheel getal n waarvoor ${vorm} deelbaar is door ${d}.`;
  const A=['één voorbeeld laten zien','één tegenvoorbeeld laten zien','een redenering geven die voor elk getal werkt'],i=alle?(w?2:1):(w?0:2);
  const f=['Een voorbeeld bewijst alleen een bewering met “er is een”. '+(alle?'Hier staat “voor elk”.':'Maar hier bestaat zo’n getal niet.'),'Een tegenvoorbeeld gebruik je om een bewering met “voor elk” te weerleggen. '+(alle?'Hier is er geen, want de bewering is waar.':'Hier staat “er is een”.'),alle?'Dat lukt niet: de bewering is onwaar. Eén getal waarvoor het misgaat, is genoeg.':'Dat is niet nodig. Eén getal dat werkt, is al genoeg.'];
  const vb=[...Array(d).keys()].find(n=>((a*n+b)%d===0)===!alle);
  return {tag:'welke aanpak?',ask:'Is de bewering waar? En hoe laat je dat zien?',big:S,cap:['Kies je aanpak','Let op de eerste woorden: “voor elk” of “er is een”.'],scene:fa=>tabelBeeld(['n',vorm,`deelbaar door ${d}?`],[...Array(Math.max(d,4)).keys()].map(n=>[String(n),fa>0?String(a*n+b):null,fa>0?((a*n+b)%d===0?'ja':'nee'):null]),{naam:'Eerste gevallen'}),
    steps:[JN('Is de bewering waar?',`Reken de vorm uit voor n = 0, 1, 2, … Na ${d} getallen komen dezelfde resten terug.`,w,alle?(w?`Zoek een uitzondering. Reken alle resten na.`:`Kijk eens naar n = ${vb}.`):(w?`Kijk eens naar n = ${vb}.`:'Reken de resten na. Geen enkel getal werkt.'),{uit:alle?(w?`${a} en ${b} zijn allebei deelbaar door ${d}, dus de som ook.`:`Bij n = ${vb} is de uitkomst ${a*vb+b}. Dat is niet deelbaar door ${d}.`):(w?`Bij n = ${vb} is de uitkomst ${a*vb+b}.`:`De resten bij n = 0 tot en met ${d-1} zijn nooit 0, en daarna herhalen ze zich.`)}),
      KZ('Hoe laat je dat zien?','“Voor elk” weerleg je met één geval. “Er is een” bewijs je met één geval.',A[i],A.map((x,j)=>[x,f[j]]).filter((_,j)=>j!==i),{uit:`Je kunt ${A[i]}.`})],res:`${S} ${hoofd(WO(w))}`};
}
function vFoutRegel(){
  const soort=kies(['letter','reken','haakjes','conclusie']);let S,L,fout,wat,anders;
  if(soort==='letter'){const d=rnd(2,9);S=`De som van twee veelvouden van ${d} is een veelvoud van ${d}.`;L=[`Neem n = ${d}k en m = ${d}k, met k een geheel getal.`,`Dan is n + m = ${2*d}k.`,`${2*d}k = ${d} · 2k.`,`Dus n + m is een veelvoud van ${d}.`];fout=0;wat='n en m krijgen dezelfde letter, dus zijn ze gelijk.';anders=[['Er had een getal moeten staan in plaats van k.','Een letter is juist goed: dan geldt het voor elk getal.'],[`${d}k is geen veelvoud van ${d}.`,`${d}k is wel een veelvoud van ${d}. Kijk naar n en m samen.`]];}
  else{
    let a=2*rnd(1,4),b=rnd(2,9),X=pariteit(a,b,1);S=`Als n oneven is, dan is ${a}n + ${b} ${PAR(X.r)}.`;L=[`Neem n = 2k + 1, met k een geheel getal.`,`Dan is ${X.in_}.`,`${X.uit}.`,`Dus ${a}n + ${b} is ${PAR(X.r)}.`];
    if(soort==='reken'){const h=Math.floor(b/2);L[1]=`Dan is ${a}n + ${b} = ${2*a}k + ${b}.`;L[2]=`${2*a}k + ${b} = 2(${a}k + ${h})${X.r?' + 1':''}.`;fout=1;wat=`${a} · 1 is vergeten: ${a}(2k + 1) = ${2*a}k + ${a}.`;anders=[['Je mag 2k + 1 niet invullen voor n.','Dat mag wel: n is oneven.'],['Aan het eind moet een getal staan, geen letter.','Juist door de letter geldt het voor elk oneven getal.']];}
    if(soort==='haakjes'){L[2]=`${2*a}k + ${X.c} = 2(${2*a}k + ${X.h})${X.r?' + 1':''}.`;fout=2;wat=`2 · ${2*a}k is ${4*a}k, geen ${2*a}k.`;anders=[['Je mag 2 hier niet buiten haakjes halen.','Dat mag wel, als je elk stuk goed deelt.'],['Er moet k + 1 tussen de haakjes staan.','Dat hoeft niet. Werk de haakjes eens weg.']];}
    if(soort==='conclusie'){L[3]=`Dus als ${a}n + ${b} ${PAR(X.r)} is, dan is n oneven.`;fout=3;wat='Dat is de omkering. Die is niet bewezen.';anders=[['De conclusie moet over k gaan.','k is een hulpletter. De conclusie gaat over n.'],['Er mist nog een voorbeeld.','Een voorbeeld voegt niets toe aan een bewijs met letters.']];}
  }
  const F=['Deze regel klopt. n en m hebben hier de goede vorm.','Reken deze regel na met de regel erboven. Hij volgt daaruit.','Werk de haakjes weg. Deze regel klopt met de regel erboven.','Deze regel volgt uit de regel erboven. De fout zit eerder.'];if(soort!=='letter')F[0]='Deze regel klopt: elk oneven getal heeft deze vorm.';if(soort==='conclusie')F[2]='Werk de haakjes weg. Deze regel klopt.';
  return {tag:'vind de fout',ask:'In dit bewijs staat één foute regel. Lees het bewijs in het beeld.',big:S,cap:['Vind de fout','De eerste regel die niet klopt of niet volgt uit wat erboven staat, is de foute regel.'],scene:()=>blad(S,L),
    steps:[KZ('Welke regel is fout?','Reken regel voor regel na. Volgt hij uit de regel erboven?',`regel ${fout+1}`,L.map((_,i)=>[`regel ${i+1}`,F[i]]).filter((_,i)=>i!==fout),{vast:['regel 1','regel 2','regel 3','regel 4'],uit:`Regel ${fout+1}: ${L[fout]}`}),KZ('Wat is er mis?','Zeg precies wat er in die regel niet klopt.',wat,anders,{uit:wat})],res:`fout in regel ${fout+1}`};
}
const m4=stapel([vPariteit,vTweeGetallen,vTegen,vAanpak,vFoutRegel,vTegen]);

/* ---------- 5. Bewijs uit het ongerijmde ---------- */
function vWortel(){
  const p=kies([2,3,5,7,11,13]),S=`√${p} is geen breuk van gehele getallen.`,L=[`Stel: √${p} = a/b, met a en b geheel en de breuk zo ver mogelijk vereenvoudigd.`,`Dan is a² = ${p}b².`,`a² is deelbaar door ${p}, dus a ook. Schrijf a = ${p}m.`,`Dan is ${p*p}m² = ${p}b², dus b² = ${p}m². Dus b is ook deelbaar door ${p}. Tegenspraak: a/b was al vereenvoudigd.`];
  return {tag:'√ is geen breuk',ask:'Bewijs uit het ongerijmde:',big:S,cap:['Uit het ongerijmde','Neem aan dat het niet zo is. Redeneer door tot er iets staat dat niet kan.'],scene:fa=>blad(S,L.map((x,i)=>i<fa?x:null)),
    steps:[KZ('Waarmee begin je?','Je neemt het tegendeel aan van wat je wilt bewijzen.',L[0],[[`Stel: √${p} is geen breuk.`,'Dat wil je juist bewijzen. Neem hier het tegendeel aan.'],[`√${p} ≈ ${nl(Math.round(Math.sqrt(p)*100)/100)}, en de decimalen stoppen niet.`,'Een rekenmachine toont maar een paar decimalen. Bovendien stopt 1/3 = 0,333… ook niet, en dat is wel een breuk.']]),
      KZ('Kwadrateer en vermenigvuldig met b²',`Uit √${p} = a/b volgt ${p} = a²/b².`,L[1],[[`Dan is a² = ${p*p}b².`,`(√${p})² = ${p}, niet ${p*p}.`],[`Dan is b² = ${p}a².`,'a en b zijn verwisseld. Vermenigvuldig beide kanten met b².'],[`Dan is a = ${p}b².`,'Ook a moet in het kwadraat.']],{tussen:true}),
      KZ('Wat weet je nu over a?',`${p} is een priemgetal. Zit ${p} in a · a, dan zit ${p} in a.`,L[2],[[`a² is deelbaar door ${p}, dus a² = ${p}a.`,`Deelbaar door ${p} betekent: ${p} keer een geheel getal. Dat hoeft niet a te zijn.`],[`a is een priemgetal.`,`Dat volgt nergens uit. Je weet alleen dat ${p} in a² zit.`],['a en b zijn gelijk.',`Dan zou √${p} = 1 zijn. Dat volgt niet uit de regel erboven.`]],{tussen:true}),
      KZ(`Vul a = ${p}m in. Dan is b² = ${p}m², dus ook b is deelbaar door ${p}. Waarom kan dat niet?`,'Kijk terug naar regel 1.','De breuk a/b was al zo ver mogelijk vereenvoudigd.',[[`Een kwadraat is nooit deelbaar door ${p}.`,`Dat kan best: ${p*p} is deelbaar door ${p}.`],[`Een breuk met teller en noemer in de tafel van ${p} bestaat niet.`,`Zo’n breuk bestaat wel, bijvoorbeeld ${p}/${2*p}. Maar hij is niet zo ver mogelijk vereenvoudigd.`],['b mag geen 0 zijn.','Dat klopt, maar b = 0 kwam hier niet voor.']],{uit:`a en b zijn allebei deelbaar door ${p}. Dan kon je de breuk nog vereenvoudigen. Dat is de tegenspraak.`})],res:S};
}
function vSamen(){
  const p=kies([2,3,5,7]),r=rnd(2,9),[x,terug,reden,mis,mf]=kies([[`√${p} + ${r}`,`√${p} = q − ${r}`,`q − ${r}`,`√${p} = q + ${r}`,`Haal ${r} aan beide kanten weg.`],[`${r}√${p}`,`√${p} = q/${r}`,`q/${r}`,`√${p} = q − ${r}`,`${r}√${p} betekent ${r} keer √${p}. Deel dus door ${r}.`],[`${r} − √${p}`,`√${p} = ${r} − q`,`${r} − q`,`√${p} = q − ${r}`,`Let op de volgorde: ${r} − √${p} = q.`]]);
  const S=`${x} is geen breuk.`,L=[`Stel: ${x} is wel een breuk. Noem die q.`,`Dan is ${terug}.`,`${reden} is een breuk, dus √${p} ook. Maar √${p} is geen breuk. Tegenspraak.`];
  return {tag:'verder bouwen',ask:`Je weet al dat √${p} geen breuk is. Bewijs uit het ongerijmde:`,big:S,cap:['Bouwen op een ouder bewijs','“Breuk” betekent hier: een geheel getal gedeeld door een geheel getal (niet 0). Zulke getallen heten rationaal.'],scene:fa=>blad(S,L.map((y,i)=>i<fa?y:null)),
    steps:[KZ('Waarmee begin je?','Neem het tegendeel aan van wat je wilt bewijzen.',L[0],[[`Stel: ${x} is geen breuk.`,'Dat wil je juist bewijzen. Neem het tegendeel aan.'],[`Stel: √${p} is wel een breuk.`,`Je weet al dat dat niet zo is. De aanname gaat over ${x}.`]]),
      KZ(`Maak √${p} vrij`,`Zorg dat √${p} alleen aan één kant staat.`,L[1],[[`Dan is ${mis}.`,mf],[`Dan is √${p} = ${r}q.`,`Werk ${r} aan de juiste manier weg: doe het omgekeerde van wat er staat.`]],{tussen:true}),
      KZ('Waar zit de tegenspraak?','Wat voor getal staat er rechts? En wat weet je over links?',`Rechts staat een breuk, maar √${p} is geen breuk.`,[['q is geen geheel getal.','Dat hoeft ook niet. q is een breuk.'],[`√${p} is positief en q niet.`,'Over het teken van q is niets gezegd.'],['Er is geen tegenspraak.',`Een breuk plus, min, keer of gedeeld door ${r} is weer een breuk. En √${p} is dat niet.`]],{uit:L[2]})],res:S};
}
function vNietPriem(){
  const m=rnd(2,6),n=m*m,vb=m,S=`√${n} is geen breuk.`,L=[`Stel: √${n} = a/b, en de breuk is vereenvoudigd.`,`Dan is a² = ${n}b².`,`a² is deelbaar door ${n}, dus a is deelbaar door ${n}.`,`Dan is ook b deelbaar door ${n}. Tegenspraak.`];
  return {tag:'vind de fout',ask:`√${n} = ${m}, dus deze stelling is onwaar. Toch staat er een “bewijs”.`,big:`“Bewijs” dat √${n} geen breuk is: waar gaat het mis?`,cap:['Vind de fout',`Bij √2 werkt dezelfde redenering wel. Wat is er anders aan ${n}?`],scene:()=>blad(S,L),
    steps:[KZ('Welke regel is fout?',`Vul in gedachten a = ${m} en b = 1 in.`,'regel 3',[['regel 1','De aanname mag. En hij is hier zelfs waar.'],['regel 2',`Kwadrateren klopt: ${m}² = ${n} · 1².`],['regel 4','Als regel 3 klopte, dan volgde deze regel daaruit. De fout zit eerder.']],{vast:['regel 1','regel 2','regel 3','regel 4'],uit:`${n} is geen priemgetal. Dan hoeft ${n} niet in a te zitten.`}),
      GT(`Geef een positief getal a waarvoor a² wel deelbaar is door ${n}, maar a zelf niet`,`${n} = ${m} · ${m}. Hoeveel daarvan moet er in a zitten?`,[{l:'a',check:t=>{const a=geheel(t);return a!=null&&a>0&&a*a%n===0&&a%n!==0;},toon:String(vb),a:vb}],`a = ${vb}: ${vb}² = ${vb*vb} is deelbaar door ${n}, maar ${vb} niet.`,`Kwadrateer je getal en deel door ${n}.`,{diagFn:(w,inv)=>{const a=geheel(inv[0]);return a==null||a<=0?'Vul een positief geheel getal in.':a*a%n?`${a}² = ${a*a} is niet deelbaar door ${n}.`:`${a} is zelf ook deelbaar door ${n}. Zoek een kleiner getal.`;}})],res:`${n} is geen priemgetal: regel 3 is fout`};
}
const kleinsteDeler=n=>{let d=2;while(n%d)d++;return d;};
function vPriemlijst(){
  let P,N;do{P=hussel([2,3,5,7,11,13]).slice(0,rnd(2,4)).sort((a,b)=>a-b);N=P.reduce((a,b)=>a*b,1)+1;}while(N>1200);
  const p=kies(P),d=kleinsteDeler(N),isP=d===N,prod=P.join(' · ');
  return {tag:'oneindig veel priemgetallen',ask:`Stel: ${P.join(', ')} zijn alle priemgetallen die er zijn. Neem N = ${prod} + 1.`,big:'Laat zien dat er een priemgetal ontbreekt.',cap:['Het bewijs van Euclides','Vermenigvuldig alle getallen uit de lijst en tel er 1 bij op.'],scene:fa=>blad(`De lijst: ${P.join(', ')}`,[fa>0?`N = ${prod} + 1 = ${N}`:null,fa>1?`Delen door ${P.join(', ')}: steeds rest 1.`:null,fa>2?'Een priemdeler van N staat dus niet in de lijst.':null]),
    steps:[GT('Bereken N','Eerst vermenigvuldigen, dan plus 1.',[{l:'N',a:N}],`${prod} + 1 = ${N}`,`Bereken ${prod} en tel er 1 bij op.`,{tussen:true,diag:[[N-1,'Tel er nog 1 bij op.'],[P.reduce((a,b)=>a+b,1),'Vermenigvuldig de getallen, tel ze niet op.']]}),
      GT(`Wat is de rest als je N deelt door ${p}?`,`${N-1} zit in de tafel van ${p}. N is er één meer.`,[{l:'rest',a:1}],`${N} = ${p} · ${(N-1)/p} + 1. Bij elk getal uit de lijst is de rest 1.`,`${p} zit in het product. Wat komt er daarna nog bij?`,{diag:[[0,`Dan zou ${p} zowel N als N − 1 delen. Dat kan niet.`]]}),
      KZ('Wat volgt hieruit?','Elk geheel getal groter dan 1 heeft een priemdeler.','N heeft een priemdeler die niet in de lijst staat.',[['N is altijd zelf een priemgetal.',isP?'Hier toevallig wel, maar niet altijd: 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509.':`Hier al niet: ${N} = ${d} · ${N/d}.`],['Eén van de getallen uit de lijst deelt N.','De rest is steeds 1, dus geen enkel getal uit de lijst deelt N.']],{uit:isP?`${N} is zelf een priemgetal en staat niet in de lijst.`:`${N} = ${d} · ${N/d}, en ${d} staat niet in de lijst.`})],res:`N = ${N}, nieuwe priemdeler ${d}`};
}
function vGrootste(){
  const X=kies([()=>{const d=rnd(3,12);return {wat:`grootste veelvoud van ${d}`,v:`N + ${d}`,r:`N + ${d} is ook een veelvoud van ${d}, en groter.`,f:[['N + 1 is groter.',`N + 1 is geen veelvoud van ${d}. Je hebt een groter veelvoud van ${d} nodig.`],[`N − ${d} is ook een veelvoud van ${d}.`,'Dat is kleiner. Dat is geen tegenspraak met “grootste”.']]};},
    ()=>{const m=rnd(2,9);return {wat:`kleinste breuk groter dan ${m}`,r:`(N + ${m})/2 is ook een breuk groter dan ${m}, en kleiner dan N.`,f:[['N − 1 is kleiner.',`N − 1 hoeft niet groter dan ${m} te zijn. Dan telt hij niet mee.`],[`${m} zelf is kleiner.`,`${m} is niet groter dan ${m}.`]]};},
    ()=>{const m=rnd(2,9);return {wat:`grootste breuk kleiner dan ${m}`,r:`(N + ${m})/2 is ook een breuk kleiner dan ${m}, en groter dan N.`,f:[['N + 1 is groter.',`N + 1 hoeft niet kleiner dan ${m} te zijn. Dan telt hij niet mee.`],[`${m} zelf is groter.`,`${m} is niet kleiner dan ${m}.`]]};},
    ()=>{const g=kies([2,3,5,10]);return {wat:`grootste macht van ${g}`,r:`${g}N is ook een macht van ${g}, en groter.`,f:[['N + 1 is groter.',`N + 1 is geen macht van ${g}. Je hebt een grotere macht van ${g} nodig.`],[`N/${g} is ook een macht van ${g}.`,'Dat is kleiner. Dat is geen tegenspraak met “grootste”.']].slice(g===2?1:0)};}])();
  const w=X.wat.split(' ')[0],S=`Er is geen ${X.wat}.`,L=[`Stel: er is wel een ${X.wat}. Noem die N.`,X.r,`Dat kan niet, want N was de ${w}. De aanname is dus onwaar.`];
  return {tag:'geen grootste of kleinste',ask:'Bewijs uit het ongerijmde:',big:S,cap:['Uit het ongerijmde','Neem het tegendeel aan. Laat zien dat er dan toch één is die het beter doet.'],scene:fa=>blad(S,[fa>0?L[0]:null,fa>1?L[1]:null,fa>1?L[2]:null]),
    steps:[KZ('Wat neem je aan?','Ontken de stelling.',L[0],[[`Stel: er is geen ${X.wat}.`,'Dat wil je bewijzen. Neem het tegendeel aan.'],[`Stel: elk getal is de ${X.wat}.`,'De ontkenning van “er is geen” is “er is een”, niet “elk getal is”.']]),KZ('Hoe kom je op een tegenspraak?',`Maak met N een nieuw getal van dezelfde soort dat nog ${w==='grootste'?'groter':'kleiner'} is.`,L[1],X.f,{uit:`${X.r} Tegenspraak: N was de ${w}.`})],res:S};
}
function vAlsOnger(){
  const o=rnd(0,1),a=2*rnd(1,4)+1,b=rnd(2,9),X=pariteit(a,b,1-o),r=(a*o+b)%2; // n heeft pariteit o precies als an + b pariteit r heeft
  const S=`Als ${a}n + ${b} ${PAR(r)} is, dan is n ${PAR(o)}.`,L=[`Stel: ${a}n + ${b} is ${PAR(r)} en toch is n ${PAR(1-o)}.`,`Dan is ${X.start}, dus ${X.in_}.`,`Dat is 2(${a}k + ${X.h})${X.r?' + 1':''}, dus ${PAR(X.r)}. Tegenspraak.`];
  return {tag:'als-dan',ask:'Bewijs uit het ongerijmde, voor elk geheel getal n:',big:S,cap:['Een als-dan uit het ongerijmde','p → q is alleen onwaar als p waar is en q onwaar. Neem dus dat geval aan.'],scene:fa=>blad(S,L.map((x,i)=>i<fa?x:null)),
    steps:[KZ('Wat neem je aan?','Het eerste deel klopt, maar het tweede deel niet.',L[0],[[`Stel: ${a}n + ${b} is ${PAR(1-r)} en n is ${PAR(o)}.`,'Hier is het verkeerde deel ontkend. Het deel na “als” moet waar blijven.'],[`Stel: ${a}n + ${b} is ${PAR(r)} en n is ${PAR(o)}.`,'Dat is wat je wilt bewijzen. Ontken het deel na “dan”.']]),
      KZ('Vul de vorm van n in',`n is nu ${PAR(1-o)}.`,L[1],[[`Dan is n = 2k${o?' + 1':''}, dus ${pariteit(a,b,o).in_}.`,`In de aanname is n ${PAR(1-o)}.`],[`Dan is ${X.start}, dus ${a}n + ${b} = ${2*a}k + ${X.c+(o?a:1-a)}.`,`Reken na: ${a} · (2k${o?'':' + 1'}) + ${b}.`]],{tussen:true}),
      KZ('Waar zit de tegenspraak?',`${X.uit}. Is dat even of oneven?`,`${a}n + ${b} is nu ${PAR(X.r)}, maar je nam aan: ${PAR(r)}.`,[[`n is nu ${PAR(o)}, maar je nam aan: ${PAR(1-o)}.`,`Over n is niets nieuws gevonden. Kijk naar ${a}n + ${b}.`],['Er is geen tegenspraak, want k kan alles zijn.',`Voor elke k is ${a}n + ${b} hier ${PAR(X.r)}. Dat botst met de aanname.`]],{uit:L[2]})],res:S};
}
function vDuiven(){
  const [wie,bak,n,per]=kies([['mensen','weekdagen',7,'op dezelfde weekdag geboren'],['mensen','maanden',12,'in dezelfde maand geboren'],['woorden','letters van het alfabet',26,'met dezelfde letter beginnen'],['sokken','kleuren',rnd(3,6),'dezelfde kleur hebben'],['brieven','postvakken',rnd(5,20),'in hetzelfde postvak liggen']]),k=rnd(1,3),N=k*n+1;
  const zin=per.includes('geboren')?`zijn er minstens ${k+1} ${per}`:`zijn er minstens ${k+1} die ${per}`,bv={weekdagen:'weekdag',maanden:'maand','letters van het alfabet':'letter',kleuren:'kleur',postvakken:'postvak'}[bak],elk=bv==='postvak'?'elk':'elke';
  const inl=bak==='kleuren'?`In een la liggen sokken in ${n} kleuren.`:bak==='postvakken'?`Er zijn ${n} postvakken.`:`Er zijn ${n} ${bak}.`,L=[`Stel: bij ${elk} ${bv} ${k===1?'hoort':'horen'} er hoogstens ${k}.`,`Dan zijn er samen hoogstens ${n} · ${k} = ${n*k} ${wie}.`,`Maar er zijn er ${N}. Tegenspraak.`];
  return {tag:'verdelen',ask:inl,big:`Bij ${N} ${wie} ${zin}.`,cap:['Het duiventilprincipe',`Verdeel ${wie} over ${bak}. Zijn er te veel, dan moet er ergens een groep groter zijn.`],scene:fa=>blad(`${N} ${wie}, ${n} ${bak}`,L.map((x,i)=>i<fa?x:null)),
    steps:[KZ('Wat neem je aan?',`Het tegendeel van “ergens minstens ${k+1}”.`,L[0],[[`Stel: bij ${elk} ${bv} horen er minstens ${k+1}.`,`Het tegendeel van “ergens minstens ${k+1}” is “nergens meer dan ${k}”.`],[`Stel: bij één ${bv} ${k===1?'hoort':'horen'} er hoogstens ${k}.`,`Dan kan er bij een andere ${bv} nog steeds een grote groep zijn.`]].map(x=>bv==='postvak'?[x[0],x[1].replace('een andere','een ander')]:x)),
      GT(`Hoeveel ${wie} zijn er dan hoogstens?`,`${n} groepen van hoogstens ${k}.`,[{l:'hoogstens',a:n*k}],`${n} · ${k} = ${n*k}`,'Vermenigvuldig het aantal groepen met de grootste groep.',{tussen:true,diag:[[N,'Dat is het echte aantal. Reken uit wat er volgens de aanname hoogstens kan.'],[n+k,'Vermenigvuldig: elke groep heeft er hoogstens zo veel.']].filter(d=>d[0]!==n*k)}),
      KZ('Waar zit de tegenspraak?','Vergelijk met het echte aantal.',`Er zijn ${N} ${wie}, en dat is meer dan ${n*k}.`,[[`Er zijn meer ${bak} dan ${wie}.`,`Vergelijk de aantallen: ${N} en ${n}.`],[`${N} is niet deelbaar door ${n}.`,'Dat klopt, maar dat is niet waarom het misgaat. Het zijn er te veel.']],{uit:L[2]})],res:`${n} · ${k} = ${n*k} < ${N}`};
}
const m5=stapel([vWortel,vPriemlijst,vGrootste,vAlsOnger,vDuiven,vSamen,vNietPriem]);

/* ---------- 6. Volledige inductie ---------- */
/* Somformules. t(k) = de k-de term, s(n) = de som. Teksten: l linkerkant, rn/rk/rv rechterkant bij n, k en k + 1, tk en tv de term bij k en bij k + 1. */
const maal_=c=>c===1?'':c;
function rekensom(){                      // a + (a + 2e) + …: de som is e·n² + (a − e)·n
  const e=rnd(1,4),a=rnd(1,8),b=a-e,R=x=>x==='k + 1'?`${maal_(e)}(k + 1)²${b?` ${b<0?'−':'+'} ${maal_(Math.abs(b))}(k + 1)`:''}`:`${maal_(e)}${x}²${b?` ${b<0?'−':'+'} ${maal_(Math.abs(b))}${x}`:''}`,T=x=>`${2*e}${x}${vz(a-2*e)}`;
  return {l:`${a} + ${a+2*e} + ${a+4*e} + … + (${T('n')})`.replace(/\((\d+n)\)/,'$1'),rn:R('n'),rk:R('k'),rv:R('k + 1'),tk:T('k'),tv:`${2*e}k + ${a}`,t:k=>2*e*k+a-2*e,s:n=>e*n*n+b*n,frv:[`${maal_(e)}k²${b?` ${b<0?'−':'+'} ${maal_(Math.abs(b))}k`:''} + 1`]};
}
const SOMMEN=[
  ()=>({l:'1 + 2 + 3 + … + n',rn:'½n(n + 1)',rk:'½k(k + 1)',rv:'½(k + 1)(k + 2)',tk:'k',tv:'k + 1',t:k=>k,s:n=>n*(n+1)/2,frv:['½k(k + 1) + 1']}),
  ()=>({l:'1² + 2² + 3² + … + n²',rn:'n(n + 1)(2n + 1)/6',rk:'k(k + 1)(2k + 1)/6',rv:'(k + 1)(k + 2)(2k + 3)/6',tk:'k²',tv:'(k + 1)²',t:k=>k*k,s:n=>n*(n+1)*(2*n+1)/6,frv:['(k + 1)(k + 2)(2k + 2)/6']}),
  ()=>({l:'1³ + 2³ + 3³ + … + n³',rn:'n²(n + 1)²/4',rk:'k²(k + 1)²/4',rv:'(k + 1)²(k + 2)²/4',tk:'k³',tv:'(k + 1)³',t:k=>k**3,s:n=>n*n*(n+1)**2/4,frv:['k²(k + 2)²/4']}),
  ()=>({l:'1 · 2 + 2 · 3 + 3 · 4 + … + n(n + 1)',rn:'n(n + 1)(n + 2)/3',rk:'k(k + 1)(k + 2)/3',rv:'(k + 1)(k + 2)(k + 3)/3',tk:'k(k + 1)',tv:'(k + 1)(k + 2)',t:k=>k*(k+1),s:n=>n*(n+1)*(n+2)/3,frv:['k(k + 1)(k + 3)/3']}),
  ()=>{const g=rnd(2,6),d=g-1,D=d===1?'':`/${d}`,H=x=>d===1?`${g}${x} − 1`:`(${g}${x} − 1)${D}`;return {l:`1 + ${g} + ${g}² + … + ${g}ⁿ⁻¹`,rn:H('ⁿ'),rk:H('ᵏ'),rv:H('ᵏ⁺¹'),tk:`${g}ᵏ⁻¹`,tv:`${g}ᵏ`,t:k=>g**(k-1),s:n=>(g**n-1)/d,frv:[d===1?`${g}ᵏ + 1`:`(${g}ᵏ + 1)${D}`]};},
  rekensom,rekensom,rekensom];
const plusT=t=>/^\(k \+ 1\)([²³]|\(k \+ 2\))?$|^\d+ᵏ(⁻¹)?$|^k(\(k \+ 1\)|[²³])?$/.test(t)?t:/ /.test(t)?`(${t})`:t;
const plusS=(r,t)=>`${r} + ${plusT(t)}`;
function vSom(){
  const X=kies(SOMMEN)(),S=`${X.l} = ${X.rn}`,b=X.t(1),b2=X.t(2);
  const L=[`Basisstap n = 1: links ${b}, rechts ${b}. Klopt.`,`Aanname: de formule klopt voor n = k. De som van k termen is dus ${X.rk}.`,`Voor n = k + 1 komt er links ${X.tv} bij: ${plusS(X.rk,X.tv)}.`,`Dat is gelijk aan ${X.rv}. Dus de formule klopt ook voor n = k + 1.`];
  return {tag:'somformule',ask:'Bewijs met inductie voor elk geheel getal n ≥ 1:',big:S,cap:['Volledige inductie','Eerst de basisstap. Daarna laat je zien: klopt het voor k, dan ook voor k + 1.'],scene:fa=>blad(S,L.map((x,i)=>i<fa?x:null)),
    steps:[GT('De basisstap: vul n = 1 in','Links staat bij n = 1 alleen de eerste term. Vul rechts 1 in voor n.',[{l:'links',a:b},{l:'rechts',a:X.s(1)}],`Links ${b}, rechts ${X.rn} met n = 1: ook ${b}.`,'Bij n = 1 is er links maar één term.',{diagFn:w=>w[0]===b+b2?'Links staat nu de som van twee termen. Bij n = 1 is er maar één term.':''}),
      KZ('Wat is de aanname (inductiehypothese)?','Je neemt aan dat één steen valt, en kijkt dan naar de volgende.',`De formule klopt voor n = k.`,[['De formule klopt voor elke n.','Dat wil je juist bewijzen.'],['De formule klopt voor n = k + 1.','Dat moet je juist uit de aanname afleiden.'],['De formule klopt voor n = 1.','Dat is de basisstap. Die heb je al gedaan.']],{tussen:true}),
      KZ('Ga naar n = k + 1. Wat staat er links, met de aanname ingevuld?',`Er komt één term bij: de term met nummer k + 1.`,plusS(X.rk,X.tv),[[plusS(X.rk,X.tk),`Dat is de term met nummer k. Die zat er al bij. Vul k + 1 in.`],[plusS(X.rv,X.tv),'Je begint met de som van k termen. Dat is de rechterkant met k, niet met k + 1.'],[`${X.rk} + 1`,'Er komt niet 1 bij, maar de volgende term.']].filter(x=>x[0]!==plusS(X.rk,X.tv))),
      KZ('Wat moet daar na herleiden uitkomen?','Vul op elke plek van n nu k + 1 in de rechterkant in.',X.rv,[[X.rk,'Dat is de rechterkant voor n = k. Je bent nu bij n = k + 1.'],...X.frv.map(x=>[x,'Vervang elke n door k + 1, en werk dan pas uit.'])],{uit:`${X.rv}. Controleer het door de haakjes weg te werken.`})],res:S};
}
const uit2=(a,b)=>b===1?`${a}ᵏ − 1`:`${a}ᵏ − ${b}ᵏ`;
function vDeelbaar(){
  const B=kies([1,1,rnd(2,6)]),d=rnd(2,9),A=B+d,S=`${A}ⁿ − ${B===1?'1':`${B}ⁿ`} is deelbaar door ${d}.`,q=uit2(A,B),r=B===1?`${d}`:`${d} · ${B}ᵏ`,vol=B===1?`${A}ᵏ⁺¹ − 1`:`${A}ᵏ⁺¹ − ${B}ᵏ⁺¹`,goed=`${A}(${q}) + ${r}`;
  const L=[`Basisstap n = 1: ${A} − ${B} = ${d}. Deelbaar door ${d}.`,`Aanname: ${q} is deelbaar door ${d}.`,`${vol} = ${goed}.`,`Beide stukken zijn deelbaar door ${d}, dus de som ook.`];
  return {tag:'deelbaarheid',ask:'Bewijs met inductie voor elk geheel getal n ≥ 1:',big:S,cap:['Deelbaarheid met inductie','Maak in de uitdrukking met k + 1 de uitdrukking met k zichtbaar.'],scene:fa=>blad(S,L.map((x,i)=>i<fa?x:null)),
    steps:[GT('De basisstap: vul n = 1 in',`Iets tot de macht 1 is het getal zelf.`,[{l:'uitkomst',a:d}],`${A} − ${B} = ${d}, en dat is deelbaar door ${d}.`,`Bereken ${A} − ${B}.`,{diag:[[0,'Bij n = 1 is de macht het getal zelf, niet 1.']]}),
      KZ('Wat neem je aan?','De uitspraak voor één waarde k.',`${q} is deelbaar door ${d}.`,[[`${vol} is deelbaar door ${d}.`,'Dat is de uitspraak voor k + 1. Die moet je juist bewijzen.'],[`${A}ᵏ is deelbaar door ${d}.`,`Je weet alleen iets over het verschil, niet over ${A}ᵏ zelf.`]],{tussen:true}),
      KZ(`Welke uitdrukking is gelijk aan ${vol}?`,`${A} · ${A}ᵏ = ${A}ᵏ⁺¹. Reken na wat je te veel hebt afgetrokken.`,goed,[[`${A}(${q})`,`Dan trek je ${A}${B===1?'':` · ${B}ᵏ`} af in plaats van ${B===1?'1':`${B} · ${B}ᵏ`}. Dat verschil moet erbij.`],[`${A}(${q}) − ${r}`,`Je hebt al te veel afgetrokken. Er moet ${r} bij, niet af.`],[`${A}(${q}) + ${B===1?B:`${B}ᵏ`}`,`Werk uit: er moet ${A} − ${B} = ${d} keer ${B===1?'1':`${B}ᵏ`} bij.`]]),
      KZ('Waarom is de som deelbaar?','Kijk naar de twee stukken apart.',`Het eerste stuk door de aanname, het tweede stuk door de factor ${d}.`,[['Omdat het voor n = 1, 2 en 3 klopt.','Drie gevallen zijn geen bewijs voor alle n.'],[`Omdat ${A} deelbaar is door ${d}.`,A%d===0?`Dat klopt hier toevallig, maar je hebt het niet nodig. Gebruik de aanname.`:`${A} is niet deelbaar door ${d}. Gebruik de aanname.`]],{tussen:true,uit:L[3]})],res:S};
}
function vVolgorde(){
  const X=kies(SOMMEN)(),S=`${X.l} = ${X.rn}`,b=X.t(1),L=[`Voor n = 1 staat links ${b} en rechts ${b}. De basisstap klopt.`,`Neem aan dat de formule klopt voor n = k.`,`Tel aan beide kanten de volgende term op: ${X.tv}.`,`Herschrijf de rechterkant tot ${X.rv}.`,`Dus de formule klopt ook voor n = k + 1, en zo voor elke n ≥ 1.`];
  const F=['Begin met de basisstap: het eerste geval.','Voordat je iets optelt, heb je de aanname voor k nodig.','Eerst tel je de volgende term op. Daarna kun je herschrijven.','Voor de conclusie moet je eerst laten zien dat de rechterkant de goede vorm heeft.'],W=['Waarmee begin je?','Wat komt daarna?','En dan?','Wat is de vierde regel?'];
  return {tag:'op volgorde',ask:'De regels van dit bewijs staan door elkaar. Zet ze in de gebruikelijke volgorde.',big:S,cap:['De opbouw van een inductiebewijs','Basisstap, aanname, stap van k naar k + 1, conclusie.'],scene:fa=>blad(S,L.map((x,i)=>i<fa||fa===4?x:null)),
    steps:W.map((t,i)=>({...KZ(t,['Welk geval reken je gewoon uit?','Van welk geval ga je uit in de inductiestap?','Hoe kom je van k termen naar k + 1 termen?','Waar werk je naartoe?'][i],L[i],L.slice(i+1).map(x=>[x,F[i]]),{max:5})})),res:S};
}
function vValseSom(){
  const X=kies(SOMMEN)(),c=rnd(1,9),b=X.t(1),S=`${X.l} = ${X.rn} + ${c}`;
  return {tag:'vind de fout',ask:'Iemand zegt dat hij deze formule met inductie heeft bewezen, voor elke n ≥ 1.',big:S,cap:['Is het bewijs af?','Een inductiebewijs heeft twee delen nodig. Controleer ze allebei.'],scene:fa=>blad(S,[fa>0?`n = 1: links ${b}, rechts ${b+c}.`:null,fa>1?`Stap van k naar k + 1: links en rechts komt ${X.tv} erbij.`:null,fa>2?'Zonder basisstap is er niets bewezen.':null],{los:true}),
    steps:[GT('Controleer de basisstap: vul n = 1 in',`Links staat alleen de eerste term. Rechts vul je 1 in.`,[{l:'links',a:b},{l:'rechts',a:b+c}],`Links ${b}, rechts ${b+c}. Dat is niet gelijk.`,`Vergeet de + ${c} rechts niet.`),
      KZ('En de inductiestap: volgt het geval k + 1 uit het geval k?',`Zonder + ${c} was de formule goed. Wat verandert er als je aan beide kanten hetzelfde optelt?`,`Ja, links en rechts komt er evenveel bij.`,[['Nee, de stap mislukt ook.',`Van k naar k + 1 groeien beide kanten met ${X.tv}. Een vast verschil van ${c} verandert daar niets aan.`]],{tussen:true}),
      KZ('Wat is de conclusie?','Denk aan dominostenen: valt er een eerste steen?','De formule is onwaar: de basisstap mislukt.',[['De formule is waar, want de inductiestap klopt.','De stap zegt alleen: áls het voor k klopt, dan ook voor k + 1. Maar voor n = 1 klopt het niet.'],['De formule is waar vanaf n = 2.',`Bij n = 2 is het verschil tussen links en rechts ook ${c}.`]],{uit:`Het verschil blijft altijd ${c}. De formule klopt voor geen enkele n.`})],res:`onwaar: links ${b}, rechts ${b+c} bij n = 1`};
}
const VANAF=[()=>{const a=rnd(3,12),b=rnd(0,9);return {S:`2ⁿ > ${a}n${b?` + ${b}`:''}`,f:n=>2**n>a*n+b,g:n=>2**n,h:n=>a*n+b,l:'2ⁿ',r:`${a}n${b?` + ${b}`:''}`};},()=>({S:'2ⁿ > n²',f:n=>2**n>n*n,g:n=>2**n,h:n=>n*n,l:'2ⁿ',r:'n²'}),()=>{const g=rnd(2,4);return {S:`n! > ${g}ⁿ`,f:n=>[...Array(n).keys()].reduce((p,i)=>p*(i+1),1)>g**n,g:n=>[...Array(n).keys()].reduce((p,i)=>p*(i+1),1),h:n=>g**n,l:'n!',r:`${g}ⁿ`};},()=>{const a=rnd(5,30);return {S:`3ⁿ > ${a}n`,f:n=>3**n>a*n,g:n=>3**n,h:n=>a*n,l:'3ⁿ',r:`${a}n`};},()=>{const a=rnd(2,9);return {S:`n² > ${a}n + ${a}`,f:n=>n*n>a*n+a,g:n=>n*n,h:n=>a*n+a,l:'n²',r:`${a}n + ${a}`};}];
function vVanaf(){
  let X,b;do{X=kies(VANAF)();b=40;while(b>1&&X.f(b-1))b--;}while(b<3||b>10);
  const van=Math.max(1,b-3),rij=[...Array(5).keys()].map(i=>van+i),vroeg=[...Array(b-1).keys()].map(i=>i+1).find(X.f);
  return {tag:'waar begin je?',ask:'De basisstap hoeft niet bij n = 1 te zijn.',big:`Voor welke n geldt ${X.S}?`,cap:['Het beginpunt',`Reken een paar waarden uit en vergelijk.${X.l==='n!'?' n! betekent 1 · 2 · 3 · … · n.':''}`],scene:fa=>tabelBeeld(['n',X.l,X.r,'groter?'],rij.map(n=>[String(n),String(X.g(n)),fa>0?String(X.h(n)):null,fa>1?(X.f(n)?'ja':'nee'):null]),{naam:'Tabel met waarden'}),
    steps:[GT(`Hoe groot is ${X.r} bij n = ${b}?`,`Vul ${b} in voor n.`,[{l:X.r,a:X.h(b)}],`Bij n = ${b}: ${X.l} = ${X.g(b)} en ${X.r} = ${X.h(b)}.`,`Vul ${b} in en reken na.`,{tussen:true}),
      GT(`Vanaf welke n is ${X.S} steeds waar?`,`Zoek het kleinste getal waar het daarna nooit meer misgaat.${vroeg?' Pas op: een klein getal kan toevallig ook kloppen.':''}`,[{l:'vanaf n =',a:b}],`Bij n = ${b-1} klopt het niet: ${X.g(b-1)} is niet groter dan ${X.h(b-1)}. Vanaf n = ${b} klopt het steeds.`,'Reken links en rechts uit voor n = 1, 2, 3, … en vergelijk.',{diag:[[b-1,X.g(b-1)===X.h(b-1)?'Hier zijn links en rechts gelijk. Er staat “groter dan”.':'Hier klopt het nog niet. Reken na.'],...(vroeg?[[vroeg,`Bij n = ${vroeg} klopt het, maar bij n = ${b-1} niet meer.`]]:[])].filter((d,i,A)=>A.findIndex(e=>e[0]===d[0])===i)}),
      KZ('Wat wordt dan de basisstap?','De basisstap is het eerste geval waarvoor je de bewering wilt bewijzen.',`Laat zien dat het klopt voor n = ${b}.`,[['Laat zien dat het klopt voor n = 1.',vroeg===1?`Bij n = 1 klopt het wel, maar bij n = ${b-1} niet. Vanaf n = 1 kun je het dus niet voor alles bewijzen.`:'Bij n = 1 klopt het niet eens.'],[`Laat zien dat het klopt voor n = ${b-1}.`,`Bij n = ${b-1} klopt het niet.`]],{tussen:true})],res:`${X.S} vanaf n = ${b}`};
}
function vSprong(){
  const b=rnd(1,4),s=rnd(2,3),n=9,om=[];for(let i=b;i<b+n;i+=s)om.push(i);const nog=[...Array(n).keys()].map(i=>b+i).find(x=>!om.includes(x)),m=rnd(4,9),N=b+m*s;
  return {tag:'hoe ver kom je?',ask:`Basisstap: P(${b}) is waar. Inductiestap: is P(k) waar, dan is P(k + ${s}) ook waar (voor elke k ≥ ${b}).`,big:'Voor welke n is P(n) nu bewezen?',cap:['Van geval naar geval',`P(n) is een bewering over het getal n. Met de inductiestap spring je steeds ${s} plekken verder.`],scene:fa=>sprongen(b,b+n-1,fa>0?om:[],fa>0?'✓ = bewezen':'Welke gevallen zijn bewezen?'),
    steps:[KZ('Kies de goede rij',`Begin bij ${b} en doe steeds een stap van ${s}.`,`${b}, ${b+s}, ${b+2*s}, ${b+3*s}, …`,[[`${b}, ${b+1}, ${b+2}, ${b+3}, …`,`De stap gaat van k naar k + ${s}. De getallen daartussen sla je over.`],[`${s}, ${2*s}, ${3*s}, ${4*s}, …`,`Je begint bij de basisstap: ${b}.`],[`alleen ${b}`,'De inductiestap mag je steeds opnieuw gebruiken.']].filter(x=>x[0]!==`${b}, ${b+s}, ${b+2*s}, ${b+3*s}, …`)),
      GT(`Hoe vaak gebruik je de inductiestap om bij P(${N}) te komen?`,`Van ${b} naar ${N}, met stappen van ${s}.`,[{l:'aantal keer',a:m}],`(${N} − ${b}) : ${s} = ${m}`,`Hoeveel stappen van ${s} passen er tussen ${b} en ${N}?`,{tussen:true,diag:[[N-b,`Elke stap is ${s} groot. Deel nog door ${s}.`],[m+1,'Je telt de basisstap mee. Tel alleen de sprongen.']].filter((d,i,A)=>d[0]!==m&&A.findIndex(e=>e[0]===d[0])===i)}),
      KZ('Hoe maak je het bewijs af voor elke n vanaf de basisstap?',`P(${nog}) is nog niet bewezen.`,s===2?`Bewijs ook P(${b+1}).`:`Bewijs ook P(${b+1}) en P(${b+2}).`,[[`Bewijs ook P(${b+s}).`,`Die volgt al uit P(${b}).`],['Er hoeft niets bij.',`P(${nog}) is niet bewezen.`],...(s===3?[[`Bewijs ook P(${b+1}).`,`Dan mis je nog P(${b+2}).`]]:[])],{uit:`Met ${s} basisgevallen op een rij bereik je elk geval.`})],res:`bewezen: ${b}, ${b+s}, ${b+2*s}, …`};
}
const m6=stapel([vSom,vDeelbaar,vVolgorde,vValseSom,vVanaf,vSprong,vSom]);

/* ---------- 7. Oneindige verzamelingen ---------- */
function vHotel(){
  if(rnd(0,1)){
    const k=rnd(1,6),g=rnd(3,60);
    return {tag:'Hilberts hotel',ask:'Het hotel heeft kamers 1, 2, 3, … Alle kamers zijn bezet.',big:`${k===1?'Er komt 1 nieuwe gast':`Er komen ${k} nieuwe gasten`}. Hoe krijgt iedereen een eigen kamer?`,cap:['Hotel met oneindig veel kamers','De portier roept één regel om. Die geldt voor alle gasten tegelijk.'],scene:fa=>hotel(fa>0?`De eerste ${k===1?'kamer is':`${k} kamers zijn`} vrij`:'Alle kamers zijn bezet',i=>fa>0?(i>k?`g${i-k}`:null):`g${i}`),
      steps:[KZ('Wat roep je om?',`Er ${k===1?'moet één kamer':`moeten ${k} kamers`} vooraan vrijkomen.`,`Gast in kamer n: ga naar kamer n + ${k}.`,[['Nieuwe gasten: neem de laatste kamers.','Er is geen laatste kamer.'],[`Gast in kamer n: ga naar kamer n − ${k}.`,k===1?'Dan heeft de gast uit kamer 1 geen kamer meer. Schuif de andere kant op.':`Dan hebben de gasten uit kamer 1 tot en met ${k} geen kamer meer. Schuif de andere kant op.`],['Het hotel is vol, dus het kan niet.','Bij oneindig veel kamers kan iedereen opschuiven. Niemand valt eraf.']]),
        GT(`Naar welke kamer gaat de gast uit kamer ${g}?`,`Vul n = ${g} in.`,[{l:'kamer',a:g+k}],`${g} + ${k} = ${g+k}`,`Tel ${k} op bij het kamernummer.`,{diag:[[g*k,`Tel ${k} erbij op, niet keer ${k}.`]].filter(d=>d[0]!==g+k)}),
        KZ('Wat zegt dit over oneindig?','Er zijn gasten bij gekomen, maar het aantal kamers is gelijk.',`De verzamelingen ℕ en {${k+1}, ${k+2}, ${k+3}, …} zijn even groot.`,[['Oneindig plus iets is een groter soort oneindig.','Elke gast past precies op één kamer. De aantallen zijn dus even groot.'],['Er waren eigenlijk nog kamers vrij.','Alle kamers waren bezet. De ruimte komt door het opschuiven.']],{tussen:true,uit:'Je kunt ze één op één koppelen: n hoort bij n + '+k+'.'})],res:`kamer ${g} wordt ${g+k}`};
  }
  const b=rnd(1,3),c=b+1,g=rnd(3,40),j=rnd(1,b),m=rnd(2,20),nr=c*m-j;
  return {tag:'Hilberts hotel',ask:'Alle kamers 1, 2, 3, … zijn bezet.',big:`Er ${b===1?"komt een bus met":`komen ${b} bussen met elk`} oneindig veel stoelen, allemaal bezet. Past dat?`,cap:['Hotel met oneindig veel kamers',b===1?'De stoelen in de bus zijn genummerd: 1, 2, 3, …':'In elke bus zijn de stoelen genummerd: 1, 2, 3, …'],scene:fa=>hotel(fa>0?`Alleen de kamers ${c}, ${2*c}, ${3*c}, … zijn bezet`:'Alle kamers zijn bezet',i=>fa>0?(i%c===0?`g${i/c}`:null):`g${i}`),
    steps:[KZ('Wat roep je om voor de gasten in het hotel?',`Je hebt nu oneindig veel vrije kamers nodig${b>1?`, en wel ${b} rijen`:''}.`,`Gast in kamer n: ga naar kamer ${c}n.`,[[`Gast in kamer n: ga naar kamer n + ${c}.`,`Dan komen er maar ${c} kamers vrij.`],['Gast in kamer n: ga oneindig veel kamers verder.','Elke gast moet een echt kamernummer krijgen. Oneindig is geen kamer.'],['Dat past niet: het hotel is vol.','Met een slimme verhuizing past het wel.']]),
      GT(`Naar welke kamer gaat de gast uit kamer ${g}?`,`Vul n = ${g} in.`,[{l:'kamer',a:c*g}],`${c} · ${g} = ${c*g}`,`Vermenigvuldig het kamernummer met ${c}.`,{tussen:true,diag:[[g+c,`Keer ${c}, niet plus ${c}.`]].filter(d=>d[0]!==c*g)}),
      GT(`Stoel m van bus${b>1?` ${j}`:''} krijgt kamer ${c}m − ${j}. Welke kamer krijgt stoel ${m}?`,`Vul m = ${m} in.`,[{l:'kamer',a:nr}],`${c} · ${m} − ${j} = ${nr}`,`Bereken ${c} · ${m} en trek er ${j} af.`,{diag:[[c*m,`Trek er nog ${j} af. Kamer ${c*m} is al bezet.`]]}),
      KZ('Krijgen twee mensen dezelfde kamer?',`Kijk naar de rest bij delen door ${c}.`,'Nee, iedereen krijgt een eigen kamer.',[['Ja, als de nummers groot genoeg zijn.',`De gasten zitten in de tafel van ${c}, de anderen in kamers met een andere rest. Binnen één rij is elk nummer anders.`],['Dat kun je niet weten bij oneindig.','Dat kan wel: de formules geven nooit twee keer hetzelfde nummer.']],{tussen:true})],res:`gast ${g}: kamer ${c*g}, stoel ${m}: kamer ${nr}`};
}
const plekZ=z=>z>0?2*z:-2*z+1;
function vZ(){
  const z=rnd(4,40)*kies([1,-1]),p=rnd(12,90),op=p%2?-(p-1)/2:p/2,T=[0,1,-1,2,-2,3,-3];
  return {tag:'ℤ aftellen',ask:'We zetten alle gehele getallen in één rij: 0, 1, −1, 2, −2, 3, −3, …',big:`Op welke plek staat ${nl(z)}? En wat staat er op plek ${p}?`,cap:['Aftelbaar','Een oneindige verzameling is aftelbaar als je alle elementen in één rij kunt zetten: een eerste, een tweede, een derde, enzovoort.'],
    scene:fa=>tabelBeeld(['plek','getal'],[...T.map((t,i)=>[String(i+1),nl(t)]),['…','…'],...(fa>0?[[String(plekZ(z)),nl(z)]]:[]),...(fa>1?[[String(p),nl(op)]]:[])],{naam:'De rij van alle gehele getallen'}),
    steps:[GT(`Plek van ${nl(z)}`,z>0?'De positieve getallen staan op de plekken 2, 4, 6, …':'De negatieve getallen staan op de plekken 3, 5, 7, …',[{l:'plek',a:plekZ(z)}],z>0?`2 · ${z} = ${plekZ(z)}`:`2 · ${-z} + 1 = ${plekZ(z)}`,'Kijk naar het patroon: 1 staat op plek 2, −1 op plek 3, 2 op plek 4, −2 op plek 5.',{diag:[[z>0?2*z+1:-2*z,'Bijna. Controleer je regel met de eerste paar getallen: 0 staat op plek 1.'],[Math.abs(z),'Positieve en negatieve getallen staan om en om. Je hebt dus twee keer zo veel plekken nodig.']]}),
      GT(`Getal op plek ${p}`,p%2?'Een oneven plek (vanaf 3) hoort bij een negatief getal.':'Een even plek hoort bij een positief getal.',[{l:'getal',a:op}],p%2?`(${p} − 1) : 2 = ${-op}, dus ${nl(op)}`:`${p} : 2 = ${op}`,'Even plek: positief. Oneven plek: negatief.',{diag:[[-op,'Let op het teken. Kijk of de plek even of oneven is.']]}),
      KZ('Wat bewijst deze rij?','Komt elk geheel getal ergens aan de beurt?','ℤ is aftelbaar: elk geheel getal heeft een plek.',[['ℤ is twee keer zo groot als ℕ.','Elk getal uit ℤ hoort bij precies één plek uit ℕ. Dan zijn ze even groot.'],['ℤ is eindig.','De rij stopt nooit. Aftelbaar kan ook oneindig zijn.']],{tussen:true})],res:`${nl(z)} op plek ${plekZ(z)}, plek ${p}: ${nl(op)}`};
}
function vQ(){
  const t=rnd(1,5),n=rnd(1,6-t),d=t+n-1,voor=d*(d-1)/2,plek=voor+t;
  return {tag:'breuken aftellen',ask:'Zet alle positieve breuken in een rooster. Loop per schuine lijn: 1/1 · 1/2, 2/1 · 1/3, 2/2, 3/1 · … Elke plek telt mee, ook dubbele.',big:`Op welke plek in de rij staat ${t}/${n}?`,cap:['Breuken aftellen','Op één schuine lijn is teller + noemer steeds gelijk. Elke lijn begint bij teller 1.'],scene:fa=>breukRooster([t,n],fa>1?d:fa>0?d-1:0,{pad:fa>0}),
    steps:[GT(`Op welke schuine lijn staat ${t}/${n}?`,'Lijn 1 is 1/1. Lijn 2 is 1/2, 2/1. Tel teller + noemer en trek er 1 af.',[{l:'lijn',a:d}],`${t} + ${n} − 1 = ${d}`,'Lijn 1 heeft teller + noemer = 2. Lijn 2 heeft teller + noemer = 3.',{tussen:true,diag:[[d+1,'Dat is teller + noemer. Lijn 1 heeft som 2, dus trek er 1 af.']]}),
      GT('Hoeveel breuken staan er op alle lijnen daarvoor?',d===1?'Er is geen lijn voor lijn 1.':`Lijn 1 heeft 1 breuk, lijn 2 heeft er 2, enzovoort. Tel lijn 1 tot en met ${d-1} op.`,[{l:'aantal ervoor',a:voor}],d<3?`Er ${voor===1?'staat 1 breuk':'staan 0 breuken'} voor.`:`${[...Array(d-1).keys()].map(i=>i+1).join(' + ')} = ${voor}`,'Tel alleen de hele lijnen die ervoor komen.',{diag:[[voor+d,`Tel lijn ${d} zelf nog niet mee.`]]}),
      GT(`Op welke plek staat ${t}/${n}?`,`Op lijn ${d} is dit nummer ${t}, want de teller loopt op vanaf 1.`,[{l:'plek',a:plek}],`${voor} + ${t} = ${plek}`,`Tel bij ${voor} de plek op de lijn zelf op.`,{diag:[[voor+n,'Kijk naar de teller, niet naar de noemer: elke lijn begint bij teller 1.']].filter(x=>x[0]!==plek)}),
      KZ('Wat bewijst dit?','Komt elke positieve breuk na een eindig aantal stappen aan de beurt?','De positieve breuken zijn aftelbaar.',[['Er zijn meer breuken dan gehele getallen.','Elke breuk krijgt een plek 1, 2, 3, … Er zijn dus niet meer breuken.'],['Er zijn maar eindig veel breuken.','Het rooster loopt door naar rechts en naar beneden.']],{tussen:true})],res:`${t}/${n} staat op plek ${plek}`};
}
function vCantor(){
  const [x,y]=hussel([1,2,3,4,5,6,7,8]).slice(0,2),n=4,C=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j&&rnd(0,1)?x:rnd(0,9))),N=C.map((r,i)=>r[i]===x?y:x);
  return {tag:'diagonaalbewijs',ask:`Stel: alle getallen tussen 0 en 1 staan in één rij. Regel: is het cijfer op de diagonaal een ${x}, schrijf dan ${y}. Anders schrijf je ${x}.`,big:'Welk getal staat zeker niet in de lijst?',cap:['Het diagonaalbewijs van Cantor','Kijk bij getal 1 naar decimaal 1, bij getal 2 naar decimaal 2, enzovoort.'],scene:fa=>cantorBeeld(C,fa>0?N:null),
    steps:[GT('Maak de eerste vier decimalen van het nieuwe getal','Volg de oranje cijfers. Verander elk cijfer met de regel.',N.map((c,i)=>({l:`decimaal ${i+1}`,a:c})),`Het nieuwe getal begint met 0,${N.join('')}…`,`Diagonaal: ${C.map((r,i)=>r[i]).join(', ')}. Een ${x} wordt ${y}, al het andere wordt ${x}.`,{diagFn:w=>w.every((c,i)=>c===C[i][i])?'Dit is de diagonaal zelf. Verander elk cijfer nog met de regel.':w.every((c,i)=>c===(C[0][i]===x?y:x))?'Je hebt de eerste rij gebruikt. Ga schuin naar beneden: elke rij één decimaal verder.':''}),
      KZ('Waarom staat het nieuwe getal niet in de lijst?','Vergelijk het met getal 1, met getal 2, met getal 3, …','Het verschilt van getal n in decimaal n, voor elke n.',[['Het verschilt van elk getal in de eerste decimaal.','Dat hoeft niet. Het verschil zit bij elk getal op een andere plek.'],['Het staat misschien verderop in de lijst.','Ook van getal nummer honderd verschilt het, in decimaal honderd.'],['Het is geen getal tussen 0 en 1.','Het begint met 0, en is dus wel zo’n getal.']]),
      KZ('Je zet het nieuwe getal er alsnog bij, bovenaan. Is de lijst nu compleet?','Wat gebeurt er als je dezelfde truc nog eens doet?','Nee, met de nieuwe diagonaal maak je weer een getal dat ontbreekt.',[['Ja, nu staat alles erin.','Doe de truc opnieuw met de nieuwe lijst. Er ontbreekt weer een getal.'],['Ja, als je oneindig vaak een getal toevoegt.','Ook die lijst is een rij met een eerste, tweede, derde getal. De truc werkt daar ook op.']],{tussen:true,uit:'De truc werkt bij elke lijst. De getallen tussen 0 en 1 zijn dus niet aftelbaar: overaftelbaar.'})],res:`nieuw getal 0,${N.join('')}…`};
}
const AFT=[['de even getallen',1,'Koppel n aan 2n.'],['de gehele getallen ℤ',1,'Zet ze om en om: 0, 1, −1, 2, −2, …'],['de breuken ℚ',1,'Loop schuin door het rooster.'],['de priemgetallen',1,'Zet ze op volgorde van klein naar groot: 2, 3, 5, 7, …'],['alle paren (a, b) van positieve gehele getallen',1,'Dat is hetzelfde rooster als bij de breuken.'],['alle eindige woorden met de letters a en b',1,'Zet eerst alle woorden van 1 letter, dan van 2 letters, enzovoort. Van elke lengte zijn er eindig veel.'],['alle kwadraten 1, 4, 9, …',1,'Koppel n aan n².'],
  ['de reële getallen ℝ',0,'Het diagonaalbewijs laat zien dat er altijd een getal ontbreekt.'],['de getallen tussen 0 en 1',0,'Dit zijn de getallen van het diagonaalbewijs.'],['alle oneindige rijen van nullen en enen',0,'Draai op de diagonaal elke 0 en 1 om: die rij ontbreekt.'],['alle deelverzamelingen van ℕ',0,'Elke deelverzameling is een oneindige rij: wel of niet voor 1, 2, 3, … Daar werkt het diagonaalbewijs op.'],['de getallen die geen breuk zijn',0,'Waren ze aftelbaar, dan was ℝ dat ook: om en om met de breuken.']];
function vWelk(){
  const goedA=hussel(AFT.filter(x=>x[1])),goedN=hussel(AFT.filter(x=>!x[1])),zoekN=!!rnd(0,1),X=zoekN?goedN[0]:goedA[0],F=(zoekN?goedA:goedN).slice(0,zoekN?3:2),Y=kies(AFT.filter(x=>x!==X&&!F.includes(x)));
  return {tag:'aftelbaar of niet',ask:'Aftelbaar oneindig betekent: je kunt alle elementen in één rij zetten.',big:`Welke van deze verzamelingen is ${zoekN?'niet ':''}aftelbaar?`,cap:['Twee soorten oneindig','Past alles in één rij met een eerste, tweede, derde, …?'],scene:fa=>blad('Aftelbaar of niet?',[fa>0?`${hoofd(X[0])}: ${X[1]?'aftelbaar':'niet aftelbaar'}.`:null,fa>1?`${hoofd(Y[0])}: ${Y[1]?'aftelbaar':'niet aftelbaar'}.`:null],{los:true}),
    steps:[KZ('Kies de verzameling',zoekN?'Bij drie ervan kun je een rij bedenken.':'Bij één ervan kun je een rij bedenken.',X[0],F.map(x=>[x[0],zoekN?`Die is wel aftelbaar. ${x[2]}`:`Die is niet aftelbaar. ${x[2]}`]),{uit:`${hoofd(X[0])}: ${X[1]?'aftelbaar':'niet aftelbaar'}. ${X[2]}`}),
      KZ(`En ${Y[0]}?`,'Zoek een rij, of denk aan het diagonaalbewijs.',Y[1]?'aftelbaar':'niet aftelbaar',[[Y[1]?'niet aftelbaar':'aftelbaar',Y[2]]],{vast:['aftelbaar','niet aftelbaar'],uit:Y[2]})],res:`${hoofd(X[0])}: ${X[1]?'aftelbaar':'niet aftelbaar'}`};
}
const m7=stapel([vHotel,vCantor,vZ,vQ,vWelk,vHotel]);

/* ---------- Leerpad ---------- */
const MIX=stapel([m1,m2,m3,m4,m5,m6,m7]);
const LEVELS=[
  {id:1,title:'Beweringen en waarheidstabellen',ex:'¬ niet · ∧ en · ∨ of · → als-dan',desc:'Bepaal of een bewering waar is en vul een waarheidstabel in.',maak:m1},
  {id:2,title:'Omkeren en ontkennen',ex:'p → q  en  ¬q → ¬p',desc:'Werk met de omkering, de contrapositie, De Morgan, voor alle en er is een.',maak:m2},
  {id:3,title:'Verzamelingen',ex:'∈ · ⊆ · ∪ · ∩ · ∖ · Aᶜ',desc:'Reken met verzamelingen en tel in een Venndiagram.',maak:m3},
  {id:4,title:'Direct bewijs en tegenvoorbeeld',ex:'n = 2k + 1',desc:'Bouw een bewijs regel voor regel, of weerleg een bewering met één getal.',maak:m4},
  {id:5,title:'Bewijs uit het ongerijmde',ex:'stel dat het niet zo is …',desc:'Neem het tegendeel aan en zoek de tegenspraak.',maak:m5},
  {id:6,title:'Volledige inductie',ex:'eerst n = 1, dan van k naar k + 1',desc:'Doe de basisstap en de inductiestap, en vind fouten in een bewijs.',maak:m6},
  {id:7,title:'Oneindige verzamelingen',ex:'ℕ · ℤ · ℚ · ℝ',desc:'Tel oneindige verzamelingen af en gebruik het diagonaalbewijs.',maak:m7},
  {id:8,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>MIX()}];
const GENS={vRij,vKolom,vFeit,vVertaal,vSoort,vOmkeren,vOntkenAls,vMorgan,vKwantor,vVolgordeKwant,vReken,vTellen,vGebied,vMacht,vElement,vPariteit,vTweeGetallen,vTegen,vAanpak,vFoutRegel,vWortel,vSamen,vNietPriem,vPriemlijst,vGrootste,vAlsOnger,vDuiven,vSom,vDeelbaar,vVolgorde,vValseSom,vVanaf,vSprong,vHotel,vZ,vQ,vCantor,vWelk};

/* ---------- Vrij proberen ---------- */
const VB_L=['p → q','¬q → ¬p','q → p','¬p ∨ q','¬(p ∧ q)','¬p ∨ ¬q','p ∧ (q ∨ r)','(p ∧ q) ∨ (p ∧ r)'],VB_V=['A ∩ B','A ∪ B','A ∖ B','(A ∪ B)ᶜ','Aᶜ ∩ Bᶜ','(A ∪ B) ∩ C','A ∪ (B ∩ C)'];
const V=(()=>{const std={soort:'tabel',f:'p → q',g:'¬q → ¬p',twee:true,w:{p:false,q:true,r:false},n:2,aan:8,vf:'A ∩ B'},o=lees('vrij',{})||{},r={...std},leesbaar=(t,s)=>{try{ontleed(t,s);return true;}catch(e){return false;}};
  if(o.soort==='venn')r.soort='venn';if(o.n===3)r.n=3;r.twee=o.twee!==false;
  if(typeof o.f==='string'&&leesbaar(o.f))r.f=o.f;if(typeof o.g==='string'&&leesbaar(o.g))r.g=o.g;if(o.w&&typeof o.w==='object')for(const l of 'pqr')r.w[l]=!!o.w[l];
  if(Number.isInteger(o.aan)&&o.aan>=0&&o.aan<2**2**r.n){r.aan=o.aan;r.vf=typeof o.vf==='string'?o.vf:'';}else if(r.n===3)r.aan=maskerVan(ontleed('A ∩ B','verz'),['A','B','C']);return r;})();
const INH={2:{0:[1,8],2:[2,3,5],1:[7,9],3:[4,6]},3:{0:[1],4:[2,5],2:[3],1:[7,8],6:[4],5:[9],3:[10],7:[6]}};
const beeldRol=()=>svg.setAttribute('role',TAB==='vrij'&&V.soort==='venn'?'group':'img');
tabs.forEach(b=>b.addEventListener('click',beeldRol));
const gebiedNaam=()=>{const vol=2**2**V.n-1;if(V.aan===0)return '∅';if(V.aan===vol)return 'U';return schrijf(kortste(['A','B','C'].slice(0,V.n)).get(V.aan));};
function knoppenrij(id,ts){return `<div class="actions toetsen" role="group" aria-label="Tekens invoegen">${ts.map(t=>`<button type="button" class="chipbtn" data-tk="${t}" data-voor-veld="${id}" aria-label="${({'¬':'niet','∧':'en','∨':'of','→':'als-dan','↔':'dan en slechts dan als','∪':'vereniging','∩':'doorsnede','∖':'verschil','ᶜ':'complement'})[t]||t}">${t}</button>`).join('')}</div>`;}
let veldNu=null;
function renderVrij(){
  const T=V.soort==='tabel';beeldRol();
  $('#left').innerHTML=`<section class="card">${vrijKop(T?'<p>Typ een formule met p, q en r, of gebruik de knoppen. Je mag ook <b>niet</b>, <b>en</b>, <b>of</b>, <b>-&gt;</b> en <b>&lt;-&gt;</b> typen. Twee formules zijn gelijkwaardig als ze in elke rij dezelfde waarde hebben.</p>':'<p>Tik in het Venndiagram op een stuk om het te kleuren. Met het toetsenbord: Tab naar een rondje en dan Enter of spatie. Je kunt ook een formule kiezen of typen.</p>',T?'Maak een formule en kijk welke tabel erbij hoort.':'Kleur stukken en kijk welke formule erbij hoort.')}
    <span class="seg" role="group" aria-label="Kies een beeld"><button type="button" data-soort="tabel" aria-pressed="${T}">Waarheidstabel</button><button type="button" data-soort="venn" aria-pressed="${!T}">Venndiagram</button></span>
    ${T?`<div class="l-in"><label for="f1">Formule 1</label><input id="f1" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(V.f)}" aria-describedby="fmeld"></div>
      ${V.twee?`<div class="l-in"><label for="f2">Formule 2</label><input id="f2" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(V.g)}" aria-describedby="fmeld"></div>`:''}
      ${knoppenrij('f1',['p','q','r','¬','∧','∨','→','↔','(',')'])}
      <div class="actions"><button type="button" class="chipbtn" id="twee" aria-pressed="${V.twee}">Vergelijk twee formules</button></div>
      <div id="fmeld" aria-live="polite"></div>
      <h3>Zet p, q en r op waar of onwaar</h3><div class="actions" id="schak"></div>
      <h3>Voorbeelden voor <span id="vbdoel">formule 1</span></h3><div class="actions">${VB_L.map(x=>`<button type="button" class="chipbtn" data-vb="${x}">${x}</button>`).join('')}</div>`
    :`<span class="seg" role="group" aria-label="Aantal verzamelingen"><button type="button" data-n="2" aria-pressed="${V.n===2}">A en B</button><button type="button" data-n="3" aria-pressed="${V.n===3}">A, B en C</button></span>
      <p class="formule" id="vform" aria-live="polite"></p><p class="l-tel" id="vtel"></p>
      <div class="l-in"><label for="v1">Typ een formule</label><input id="v1" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(V.vf)}" aria-describedby="fmeld"></div>
      ${knoppenrij('v1',['A','B',...(V.n===3?['C']:[]),'∪','∩','∖','ᶜ','(',')'])}<div id="fmeld" aria-live="polite"></div>
      <div class="actions"><button type="button" class="chipbtn" id="omk">Draai om (complement)</button><button type="button" class="chipbtn" id="wis">Alles leeg</button></div>
      <h3>Voorbeelden</h3><div class="actions">${VB_V.filter(x=>V.n===3||!x.includes('C')).map(x=>`<button type="button" class="chipbtn" data-vb="${x}">${x}</button>`).join('')}</div>`}</section>`;
  const L=$('#left');
  L.querySelectorAll('[data-soort]').forEach(b=>b.onclick=()=>{V.soort=b.dataset.soort;veldNu=null;renderVrij();$(`[data-soort="${V.soort}"]`)?.focus();});
  L.querySelectorAll('.l-in input').forEach(el=>{el.onfocus=()=>{veldNu=el.id;const d=$('#vbdoel');if(d)d.textContent=el.id==='f2'?'formule 2':'formule 1';};el.oninput=()=>leesVeld(el.id,el.value);});
  L.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{const el=$('#'+(veldNu&&$('#'+veldNu)?veldNu:b.dataset.voorVeld)),p=el.selectionStart??el.value.length,q=el.selectionEnd??p;el.value=el.value.slice(0,p)+b.dataset.tk+el.value.slice(q);el.focus();el.setSelectionRange(p+b.dataset.tk.length,p+b.dataset.tk.length);leesVeld(el.id,el.value);});
  L.querySelectorAll('[data-vb]').forEach(b=>b.onclick=()=>{const el=$('#'+(veldNu&&$('#'+veldNu)?veldNu:T?'f1':'v1'));el.value=b.dataset.vb;leesVeld(el.id,el.value);});
  if(T){$('#twee').onclick=()=>{V.twee=!V.twee;veldNu=null;renderVrij();$('#twee')?.focus();};}
  else{L.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n!==V.n){const f=(()=>{try{return ontleed(gebiedNaam(),'verz');}catch(e){return null;}})();V.n=n;V.aan=f&&(n===3||!lettersVan(f).includes('C'))?maskerVan(f,['A','B','C'].slice(0,n)):0;V.vf=V.aan?gebiedNaam():'';}renderVrij();$(`[data-n="${n}"]`)?.focus();});
    $('#omk').onclick=()=>zetGebied((2**2**V.n-1)&~V.aan);$('#wis').onclick=()=>zetGebied(0);}
  vrijBeeld();
}
/* Leest een veld live. Bij een halve formule blijft het laatste goede beeld staan. */
const FOUT={};
function leesVeld(id,t){
  try{
    const n=ontleed(t,id==='v1'?'verz':'logica');delete FOUT[id];
    if(id==='f1')V.f=t;if(id==='f2')V.g=t;
    if(id==='v1'){if(V.n===2&&lettersVan(n).includes('C'))throw Error('C doet alleen mee als je A, B en C kiest.');V.vf=t;V.aan=maskerVan(n,['A','B','C'].slice(0,V.n));}
  }catch(e){FOUT[id]=e.message;}
  $('#'+id)?.setAttribute('aria-invalid',String(!!FOUT[id]));vrijBeeld();
}
function zetGebied(m,focus){V.aan=m;V.vf=m&&m!==2**2**V.n-1?gebiedNaam():'';delete FOUT.v1;const el=$('#v1');if(el){el.value=V.vf;el.setAttribute('aria-invalid','false');}vrijBeeld();if(focus!=null)svg.querySelector(`[data-stuk="${focus}"]`)?.focus();}
function meld(){const m=['f1','f2','v1'].filter(k=>FOUT[k]&&$('#'+k)).map(k=>`${k==='v1'?'':k==='f1'?'Formule 1: ':'Formule 2: '}${FOUT[k]}`);return m.length?`<div class="fb hint">${esc(m.join(' '))} Het beeld toont de laatste goede formule.</div>`:'';}
function vrijBeeld(){
  if(V.soort==='tabel'){
    const f=ontleed(V.f),g=V.twee?ontleed(V.g):null,L=[...new Set([...lettersVan(f),...(g?lettersVan(g):[])])].sort(),G=gevallen(L),a=G.map(v=>waarde(f,v)),b=g?G.map(v=>waarde(g,v)):null,rij=G.findIndex(v=>L.every(l=>v[l]===V.w[l])),anders=g?G.map((_,i)=>i).filter(i=>a[i]!==b[i]):[];
    const D=g?[]:uniekF(deelformules(f).slice(0,-1)).slice(-3);
    toon(tabelBeeld([...L,...D.map(schrijf),schrijf(f),...(g?[schrijf(g)]:[])],G.map((v,i)=>[...L.map(l=>v[l]),...D.map(d=>waarde(d,v)),a[i],...(g?[b[i]]:[])]),{rij,anders}));
    const n=a.filter(Boolean).length,soort=n===a.length?'altijd waar (een tautologie)':n===0?'nooit waar (een tegenspraak)':`waar in ${n} van de ${a.length} rijen`;
    $('#fmeld').innerHTML=meld()+(Object.keys(FOUT).some(k=>$('#'+k))?'':g?(anders.length?`<div class="fb info"><b>Niet gelijkwaardig.</b> De waarden verschillen in ${anders.length===1?'1 rij':anders.length+' rijen'}. Die rijen hebben het teken ≠.</div>`:'<div class="fb info"><b>Gelijkwaardig.</b> In elke rij hebben ze dezelfde waarde.</div>'):`<div class="fb info">Ik lees: <b>${esc(schrijf(f))}</b>. De formule is ${soort}.</div>`);
    $('#schak').innerHTML=L.map(l=>`<button type="button" class="chipbtn" data-w="${l}" aria-pressed="${V.w[l]}">${l} = ${V.w[l]?'1 (waar)':'0 (onwaar)'}</button>`).join('');
    $('#schak').querySelectorAll('[data-w]').forEach(k=>k.onclick=()=>{const l=k.dataset.w;V.w[l]=!V.w[l];vrijBeeld();$(`#schak [data-w="${l}"]`)?.focus();});
    caption(esc(L.map(l=>`${l} = ${BIT(V.w[l])}`).join(' · ')),esc(`${schrijf(f)} is dan ${WO(a[rij])}${g?`, en ${schrijf(g)} is ${WO(b[rij])}`:''}.`));
  }else{
    const I=INH[V.n],inh=Object.fromEntries(Object.entries(I).map(([i,x])=>[i,x.join(' ')])),els=Object.entries(I).filter(([i])=>V.aan>>i&1).flatMap(e=>e[1]).sort((x,y)=>x-y),naam=gebiedNaam();
    toon({...venn(V.n,V.aan,{inhoud:inh,klik:true}),vennKlik:V.n});beeldRol();
    $('#vform').textContent=`Gekleurd: ${naam}`;$('#vtel').textContent=naam==='∅'?'Er is niets gekleurd: de lege verzameling.':`${naam} = ${verz(els)} · ${els.length} ${els.length===1?'element':'elementen'}`;
    $('#fmeld').innerHTML=meld();
    caption(esc(naam),naam==='∅'?'∅ is de lege verzameling: er zit niets in.':naam==='U'?'Alles is gekleurd. U is de hele verzameling.':'Dit is een kortste formule voor het gekleurde deel.');
  }
  bewaar('vrij',V);
}
svg.addEventListener('click',e=>{if(!SCENE||!SCENE.vennKlik||TAB!=='vrij')return;const g=e.target.closest('.v-geb');let i=g?+g.dataset.stuk:null;
  if(i==null){const m=svg.getScreenCTM();if(!m)return;const x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d,[B,H]=VENN[V.n].vb;if(x<8||y<8||x>B-8||y>H-8)return;i=inStuk(x,y,V.n);}
  zetGebied(V.aan^(1<<i),g?i:null);});
svg.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('.v-geb');if(!g||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();const i=+g.dataset.stuk;zetGebied(V.aan^(1<<i),i);});

/* ---------- Uitleg ---------- */
const TB=(fs,o)=>{const f=fs.map(x=>ontleed(x)),L=[...new Set(f.flatMap(lettersVan))].sort();return tabelBeeld([...L,...f.map(schrijf)],gevallen(L).map(v=>[...L.map(l=>v[l]),...f.map(x=>waarde(x,v))]),o);};
const VN=(s,n=2,o)=>venn(n,maskerVan(ontleed(s,'verz'),['A','B','C'].slice(0,n)),o);
/* De voorbeelden met getallen in de uitleg. De test rekent ze na. */
const UX={pariteit:{a:4,b:7},twee:{p:7,q:13},tegen:{a:8,b:12},euclides:[3,5,7],som:{n:5},cantor:[[4,1,7,2],[3,7,9,0],[8,2,6,5],[1,4,4,1]],macht:['x','y'],tel:{a:12,b:9,ab:4}};
UX.nieuw=UX.cantor.map((r,i)=>r[i]===7?2:7);
const WALKS=[
  {n:'Beweringen',s:[
    {id:'bewering',t:'Waar of onwaar',p:'Een <b>bewering</b> is een zin die waar of onwaar is. “12 is even” is een bewering. “Doe de deur dicht” niet. We geven beweringen een letter: p, q of r. In een tabel is <b>1</b> waar en <b>0</b> onwaar. <b>¬p</b> betekent <i>niet p</i>: dat draait de waarde om.',sc:()=>TB(['¬p'])},
    {id:'en-of',t:'En, of',p:'<b>p ∧ q</b> betekent <i>p en q</i>. Dat is alleen waar als ze allebei waar zijn. <b>p ∨ q</b> betekent <i>p of q</i>. Dat is waar als minstens één van de twee waar is. In de wiskunde mag het dus ook allebei zijn.',sc:()=>TB(['p ∧ q','p ∨ q'])},
    {id:'als-dan',t:'Als-dan',p:'<b>p → q</b> betekent <i>als p, dan q</i>. Dat is een belofte. De belofte is alleen gebroken als p waar is en q niet. Is p onwaar, dan is er niets beloofd en is p → q <b>waar</b>. Dat heet een <b>lege waarheid</b>.',sc:()=>TB(['p → q'],{rij:2})},
    {id:'desda',t:'Dan en slechts dan als',p:'<b>p ↔ q</b> betekent: <i>p dan en slechts dan als q</i>. Het werkt twee kanten op: p → q én q → p. De bewering is waar als p en q dezelfde waarde hebben. Vaak kort men het af tot <i>desda</i>.',sc:()=>TB(['p → q','q → p','p ↔ q'])}]},
  {n:'Omkeren en ontkennen',s:[
    {id:'omkering',t:'De omkering',p:'Wissel je de delen van p → q om, dan krijg je de <b>omkering</b>: q → p. Die zegt iets anders. “Als n deelbaar is door 10, dan is n even” is waar. “Als n even is, dan is n deelbaar door 10” niet: kijk naar n = 4.',sc:()=>TB(['p → q','q → p'],{anders:[1,2]})},
    {id:'contrapositie',t:'De contrapositie',p:'Wissel de delen om <b>en</b> ontken ze allebei: ¬q → ¬p. Dat is de <b>contrapositie</b>. Die is altijd gelijkwaardig met p → q: de kolommen zijn gelijk. “Als n oneven is, dan is n niet deelbaar door 10” zegt dus precies hetzelfde.',sc:()=>TB(['p → q','¬q → ¬p'])},
    {id:'de-morgan',t:'De Morgan',p:'Staat er <i>niet</i> voor haakjes? Ontken elk deel en wissel ∧ en ∨ om. ¬(p ∧ q) wordt ¬p ∨ ¬q. En ¬(p ∨ q) wordt ¬p ∧ ¬q. Dat zijn de <b>regels van De Morgan</b>.',sc:()=>TB(['¬(p ∧ q)','¬p ∨ ¬q'])},
    {id:'alle-er-is',t:'Voor alle en er is een',p:'<b>∀x</b> betekent <i>voor alle x</i>. <b>∃x</b> betekent <i>er is een x</i>, minstens één. Bij ontkennen wisselen ze om. De ontkenning van “alle getallen in D zijn even” is: “er is een getal in D dat niet even is”.',sc:()=>kaarten('Is x even?',[4,8,11,16,20],[true,true,false,true,true])}]},
  {n:'Verzamelingen',s:[
    {id:'element',t:'Element en deelverzameling',p:'Een <b>verzameling</b> is een groep dingen, de <b>elementen</b>. Neem A = {2, 5, 8}. Dan is <b>5 ∈ A</b>: 5 zit in A. En <b>{2, 8} ⊆ A</b>: {2, 8} is een <b>deelverzameling</b>, want elk element zit ook in A. De <b>lege verzameling</b> ∅ heeft geen elementen. Ze is een deelverzameling van elke verzameling.',sc:()=>blad('A = {2, 5, 8}',['5 ∈ A: links staat één element.','{2, 8} ⊆ A: links staat een verzameling.','3 ∉ A: 3 zit er niet in.','∅ ⊆ A: dat klopt altijd.'],{los:true})},
    {id:'bewerkingen',t:'Doorsnede, vereniging, verschil',p:'<b>A ∩ B</b> (doorsnede): in A én in B. <b>A ∪ B</b> (vereniging): in A of in B, of allebei. <b>A ∖ B</b> (verschil): wel in A, niet in B. <b>Aᶜ</b> (complement): alles wat niet in A zit. Je ziet hier A ∖ B.',sc:()=>VN('A ∖ B')},
    {id:'aantallen',t:'Aantallen tellen',p:`<b>|A|</b> is het aantal elementen van A. Tel je |A| en |B| op, dan tel je de overlap dubbel. Trek die er dus één keer af: |A ∪ B| = |A| + |B| − |A ∩ B|. Hier: ${UX.tel.a} + ${UX.tel.b} − ${UX.tel.ab} = ${UX.tel.a+UX.tel.b-UX.tel.ab}.`,sc:()=>VN('A ∪ B',2,{inhoud:{2:String(UX.tel.a-UX.tel.ab),3:String(UX.tel.ab),1:String(UX.tel.b-UX.tel.ab)}})},
    {id:'machtsverzameling',t:'De machtsverzameling',p:`<b>P(A)</b> is de verzameling van alle deelverzamelingen van A: de <b>machtsverzameling</b>. Is A = {x, y}, dan is P(A) = {∅, {x}, {y}, {x, y}}. Dat zijn er 2² = 4. Bij n elementen zijn het er <b>2ⁿ</b>: elk element doet mee of niet.`,sc:()=>tabelBeeld(['x','y','deelverzameling'],[[false,false,'∅'],[false,true,'{y}'],[true,false,'{x}'],[true,true,'{x, y}']],{naam:'Alle deelverzamelingen van {x, y}'})}]},
  {n:'Direct bewijs',s:[
    {id:'wat-is-bewijs',t:'Wat is een bewijs?',p:'Een <b>bewijs</b> laat zien dat iets altijd waar is, zonder gaten. Voorbeelden zijn niet genoeg: het volgende getal kan misgaan. Daarom werk je met een letter. Even schrijf je als <b>2k</b>, oneven als <b>2k + 1</b>, met k een geheel getal.',sc:()=>blad('De vorm van een getal',['n is even: n = 2k','n is oneven: n = 2k + 1','n is deelbaar door 5: n = 5k','n heeft rest 3 bij delen door 5: n = 5k + 3'],{los:true})},
    {id:'direct',t:'Een direct bewijs',p:`Begin met wat je weet, en werk naar de conclusie. Hier: <i>als n oneven is, dan is ${UX.pariteit.a}n + ${UX.pariteit.b} oneven</i>. Vul de vorm van n in, werk de haakjes weg en haal 2 buiten haakjes. Omdat k elk geheel getal mag zijn, geldt het voor <b>alle</b> oneven getallen.`,sc:()=>{const X=pariteit(UX.pariteit.a,UX.pariteit.b,1);return blad(`Als n oneven is, dan is ${X.a}n + ${X.b} oneven.`,['Neem n = 2k + 1, met k een geheel getal.',`Dan is ${X.in_}.`,`${X.uit}.`,`Dat is 2 keer een geheel getal, plus 1. Dus ${X.a}n + ${X.b} is oneven.`]);}},
    {id:'tegenvoorbeeld',t:'Een tegenvoorbeeld',p:`Wil je laten zien dat een bewering over <i>alle</i> getallen onwaar is? Dan is <b>één tegenvoorbeeld</b> genoeg. “Als n deelbaar is door ${UX.tegen.a} en door ${UX.tegen.b}, dan is n deelbaar door ${UX.tegen.a*UX.tegen.b}.” Neem n = 24. Dat is deelbaar door ${UX.tegen.a} en door ${UX.tegen.b}, maar niet door ${UX.tegen.a*UX.tegen.b}. De bewering is dus onwaar.`,sc:()=>tabelBeeld(['n',`door ${UX.tegen.a}?`,`door ${UX.tegen.b}?`,`door ${UX.tegen.a*UX.tegen.b}?`],[96,48,24].map(n=>[String(n),...[UX.tegen.a,UX.tegen.b,UX.tegen.a*UX.tegen.b].map(d=>n%d===0?'ja':'nee')]),{rij:2,naam:'Is n deelbaar?'})}]},
  {n:'Uit het ongerijmde',s:[
    {id:'ongerijmd',t:'Het idee',p:'Je wilt laten zien dat iets waar is. Neem aan dat het <b>niet</b> waar is. Redeneer netjes door tot er iets staat dat niet kan: een <b>tegenspraak</b>. Dan was de aanname fout, dus is de bewering waar. Dat heet een <b>bewijs uit het ongerijmde</b>.',sc:()=>blad('Er is geen grootste geheel getal.',['Stel: er is wel een grootste geheel getal. Noem het N.','Dan is N + 1 ook een geheel getal, en groter.','Dat kan niet: N was de grootste. Tegenspraak.','Dus er is geen grootste geheel getal.'])},
    {id:'wortel-twee',t:'√2 is geen breuk',p:'Stel dat √2 = a/b, zo ver mogelijk vereenvoudigd. Dan is a² = 2b². Dus a² is even, en dan is a even: a = 2m. Vul in: 4m² = 2b², dus b² = 2m². Dan is b ook even. Maar dan kon je a/b nog door 2 delen. <b>Tegenspraak</b>. √2 is dus geen breuk: √2 is <b>irrationaal</b>.',sc:()=>blad('√2 is geen breuk.',['Stel: √2 = a/b, en de breuk is vereenvoudigd.','a² = 2b², dus a is even: a = 2m.','4m² = 2b², dus b² = 2m². Dus b is ook even.','a en b zijn allebei even. Dan was a/b niet vereenvoudigd. Tegenspraak.'])},
    {id:'priemgetallen',t:'Oneindig veel priemgetallen',p:`Stel dat er maar eindig veel <b>priemgetallen</b> zijn. Vermenigvuldig ze allemaal en tel er 1 bij op. Met alleen ${UX.euclides.join(', ').replace(/, (?=[^,]*$)/,' en ')} in de lijst krijg je ${UX.euclides.join(' · ')} + 1 = 106. Deel je dat door een getal uit de lijst, dan is de rest steeds 1. Een <b>priemdeler</b> van dit getal staat dus niet in de lijst: 106 = 2 · 53. Er ontbreekt altijd een priemgetal.`,sc:()=>tabelBeeld(['delen door','uitkomst','rest'],UX.euclides.map(p=>[String(p),String(105/p),'1']),{naam:'106 delen door de priemgetallen uit de lijst'})}]},
  {n:'Volledige inductie',s:[
    {id:'dominostenen',t:'Dominostenen',p:'Met <b>volledige inductie</b> bewijs je iets voor alle n = 1, 2, 3, … Denk aan een rij dominostenen. Weet je dat de eerste valt, en dat elke steen de volgende omgooit? Dan vallen ze allemaal. Je hebt dus twee dingen nodig: de <b>basisstap</b> en de <b>inductiestap</b>.',sc:()=>domino(1,9,[1,2,3,4],'Elke steen gooit de volgende om')},
    {id:'basisstap',t:'De basisstap',p:'We bewijzen: 1 + 2 + 3 + … + n = ½n(n + 1). Begin met het eerste geval, <b>n = 1</b>. Links staat dan alleen 1. Rechts staat ½ · 1 · 2 = 1. Dat klopt.',sc:()=>blad('1 + 2 + 3 + … + n = ½n(n + 1)',['Basisstap n = 1: links 1, rechts ½ · 1 · 2 = 1. Klopt.',null,null,null])},
    {id:'inductiestap',t:'De inductiestap',p:'Neem aan dat de formule klopt voor n = k. Dat is de <b>inductiehypothese</b>. Laat nu zien dat hij dan ook klopt voor n = k + 1. Links komt er k + 1 bij. Rechts wordt het ½k(k + 1) + (k + 1) = ½(k + 1)(k + 2). Dat is precies de formule met k + 1.',sc:()=>blad('1 + 2 + 3 + … + n = ½n(n + 1)',['Basisstap n = 1: links 1, rechts 1. Klopt.','Aanname: 1 + 2 + … + k = ½k(k + 1).','Voor k + 1: ½k(k + 1) + (k + 1) = (½k + 1)(k + 1).','Dat is ½(k + 1)(k + 2). Dus het klopt voor alle n ≥ 1.'])},
    {id:'deelbaar-inductie',t:'Deelbaarheid met inductie',p:'Ook deelbaarheid kun je zo bewijzen. Voorbeeld: 6ⁿ − 1 is deelbaar door 5. <b>Truc:</b> maak in de vorm met k + 1 de vorm met k zichtbaar. 6ᵏ⁺¹ − 1 = 6 · 6ᵏ − 1 = 6(6ᵏ − 1) + 5. Het eerste stuk is deelbaar door 5 door de aanname, het tweede stuk ook.',sc:()=>blad('6ⁿ − 1 is deelbaar door 5.',['Basisstap n = 1: 6 − 1 = 5. Klopt.','Aanname: 6ᵏ − 1 is deelbaar door 5.','6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5.','Beide stukken zijn deelbaar door 5, dus de som ook.'])}]},
  {n:'Oneindig',s:[
    {id:'even-groot',t:'Even groot zonder tellen',p:'Twee verzamelingen zijn <b>even groot</b> als je ze één op één kunt koppelen. Koppel n aan 2n: 1 bij 2, 2 bij 4, 3 bij 6. Zo zijn er even veel even getallen als gewone getallen 1, 2, 3, … (die noemen we ℕ). Kun je een oneindige verzameling zo met ℕ koppelen, dan heet ze <b>aftelbaar</b>.',sc:()=>tabelBeeld(['n','2n'],[1,2,3,4,5,6].map(n=>[String(n),String(2*n)]).concat([['…','…']]),{naam:'Koppeling van n aan 2n'})},
    {id:'hilbert',t:'Het hotel van Hilbert',p:'Een hotel heeft oneindig veel kamers en alle kamers zijn bezet. Er komt één gast bij. Iedereen schuift één kamer op: van kamer n naar kamer n + 1. Dan is kamer 1 vrij. Bij een bus met oneindig veel mensen gaat iedereen van kamer n naar kamer 2n. Alle <b>oneven kamers</b> komen dan vrij.',sc:()=>hotel('Iedereen is één kamer opgeschoven',i=>i>1?`g${i-1}`:null)},
    {id:'breuken',t:'De breuken zijn aftelbaar',p:'Tussen 0 en 1 zitten al oneindig veel breuken. Toch kun je ze allemaal in één rij zetten. Zet ze in een rooster met teller en noemer, en loop over de <b>schuine lijnen</b>. Elke lijn is eindig, dus elke breuk komt een keer aan de beurt. Dubbele breuken, zoals 2/4, sla je over.',sc:()=>breukRooster(null,4,{pad:true})},
    {id:'cantor',t:'Het diagonaalbewijs van Cantor',p:`De getallen tussen 0 en 1 zijn <b>niet</b> aftelbaar. Stel dat ze toch in één rij staan. Kijk naar decimaal 1 van getal 1, decimaal 2 van getal 2, enzovoort. Verander elk van die cijfers. Hier: een 7 wordt een 2, al het andere wordt een 7. Het nieuwe getal verschilt van elk getal in de lijst. <b>Tegenspraak</b>. Zo’n verzameling heet <b>overaftelbaar</b>.`,sc:()=>cantorBeeld(UX.cantor,UX.nieuw)}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-omkering',t:'De omkering gebruiken',p:'Uit p → q volgt <b>niet</b> q → p. Wil je iets omgekeerd gebruiken, dan moet je dat apart bewijzen. Wat wel altijd mag: de contrapositie ¬q → ¬p.',sc:()=>foutBeeld('uit p → q\nvolgt q → p','uit p → q\nvolgt ¬q → ¬p')},
    {id:'fout-of',t:'Bij “niet” het teken vergeten',p:'Bij het wegwerken van <i>niet</i> voor haakjes veranderen de delen <b>en</b> het teken ertussen. Niet (p en q) betekent: minstens één van de twee klopt niet.',sc:()=>foutBeeld('¬(p ∧ q) = ¬p ∧ ¬q','¬(p ∧ q) = ¬p ∨ ¬q')},
    {id:'fout-voorbeeld',t:'Voorbeelden als bewijs',p:`Honderd voorbeelden bewijzen niets over alle getallen. n² + n + 41 is een priemgetal voor n = 0 tot en met 39. Bij n = 40 gaat het mis: dan is het 41 · 41. Eén tegenvoorbeeld is wél genoeg om iets te weerleggen.`,sc:()=>foutBeeld('klopt voor n = 1, 2, 3\ndus voor alle n','neem n = 2k + 1\ndus voor alle oneven n')},
    {id:'fout-letter',t:'Twee getallen, één letter',p:'Neem je twee oneven getallen, gebruik dan <b>twee letters</b>: n = 2k + 1 en m = 2l + 1. Met dezelfde k zijn n en m gelijk. Je bewijst dan veel minder dan je wilde.',sc:()=>foutBeeld('n = 2k + 1\nm = 2k + 1','n = 2k + 1\nm = 2l + 1')},
    {id:'fout-basis',t:'De basisstap vergeten',p:'Een inductiestap zonder basisstap bewijst niets. “n = n + 1” heeft een inductiestap die klopt: tel aan beide kanten 1 op. Toch is de bewering voor geen enkel getal waar, want er valt nooit een <b>eerste steen</b>.',sc:()=>foutBeeld('alleen: van k naar k + 1','eerst: het klopt voor n = 1\ndan: van k naar k + 1')}]}
];

const startBeeld=()=>VN('A ∩ B',3,{alt:'Venndiagram met A, B en C. De overlap van A en B is gekleurd.'});
const LAB={id:'logica-bewijzen',titel:'Logica, verzamelingen en bewijzen',LEVELS,startBeeld,startCap:'Redeneren zonder gaten',WALKS,HULP,renderVrij,
  leerpadNoot:'Wil je met waarheidstabellen een schakeling bouwen? Ga dan naar <a href="../techniek/logische-schakelingen/index.html">Logische schakelingen</a>.',
  uitlegInfo:['Wat is een bewijs?','Een rij stappen waarvan elke stap zeker volgt uit de vorige. Aan het eind staat wat je wilde laten zien. Zo weet je dat iets altijd waar is, ook voor getallen die niemand heeft geprobeerd.'],
  doelen:['Je kunt bepalen of een samengestelde bewering waar is, ook als het deel na “als” onwaar is.','Je kunt de omkering, de contrapositie en de ontkenning van een bewering geven, ook met “voor alle” en “er is een”.','Je kunt rekenen met verzamelingen, tellen in een Venndiagram en deelverzamelingen tellen.','Je kunt een direct bewijs met letters opbouwen en een bewering weerleggen met een tegenvoorbeeld.','Je kunt een bewijs uit het ongerijmde opbouwen.','Je kunt een bewijs met volledige inductie opbouwen en fouten erin vinden.','Je kunt uitleggen waarom ℤ en ℚ aftelbaar zijn en de getallen tussen 0 en 1 niet.'],
  opRij:`<table><thead><tr><th>teken</th><th>betekenis</th></tr></thead><tbody>
    <tr><td>¬p</td><td>niet p</td></tr><tr><td>p ∧ q · p ∨ q</td><td>p en q · p of q (of allebei)</td></tr><tr><td>p → q</td><td>als p, dan q</td></tr><tr><td>p ↔ q</td><td>p dan en slechts dan als q</td></tr>
    <tr><td>∀ · ∃</td><td>voor alle · er is een</td></tr><tr><td>∈ · ⊆</td><td>zit in · is een deelverzameling van</td></tr><tr><td>∩ · ∪</td><td>in allebei · in minstens één</td></tr><tr><td>A ∖ B · Aᶜ</td><td>wel in A en niet in B · niet in A</td></tr><tr><td>|A| · P(A)</td><td>aantal elementen · alle deelverzamelingen</td></tr></tbody></table>
    <h3>Welke aanpak?</h3><table><thead><tr><th>Je wilt laten zien …</th><th>Dan</th></tr></thead><tbody><tr><td>voor alle … geldt het</td><td>een bewijs met een letter</td></tr><tr><td>niet voor alle …</td><td>één tegenvoorbeeld</td></tr><tr><td>er is een …</td><td>één voorbeeld</td></tr><tr><td>er is geen …, of … kan niet</td><td>uit het ongerijmde</td></tr><tr><td>voor alle n = 1, 2, 3, …</td><td>volledige inductie</td></tr></tbody></table>`};
