/* Ruimtelab: ruimtefiguren, uitslagen, aanzichten, perspectief, diagonaalvlak, coördinaten in de ruimte en hoogtelijnen.
   Tekeningen in schuine parallelprojectie (diepte schuin naar rechtsboven, verkort). */

/* ---------- Tekenen in de ruimte ---------- */
const DK=.5,DH=Math.PI/6;
const proj=([x,y,z])=>[x+y*DK*Math.cos(DH),z+y*DK*Math.sin(DH)];
// model: {lijnen:[[p,q,cls]], vlakken:[[[p…],cls]], letters:[[p,t,dx,dy,cls]], extra:fn(S)}; geeft {svg,vb,alt}
function ruimte(model,alt,{B=560,H=460,m=60}={}){
  const alle=[];(model.lijnen||[]).forEach(([p,q])=>alle.push(p,q));(model.vlakken||[]).forEach(([ps])=>alle.push(...ps));(model.letters||[]).forEach(([p])=>alle.push(p));
  const P=alle.map(proj),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const s=Math.min((B-2*m)/((x1-x0)||1),(H-2*m)/((y1-y0)||1)),ox=(B-(x1-x0)*s)/2,oy=(H-(y1-y0)*s)/2;
  const S=p=>{const q=proj(p);return [f1(ox+(q[0]-x0)*s),f1(oy+(y1-q[1])*s)];};
  let o='';
  (model.vlakken||[]).forEach(([ps,c])=>o+=`<polygon class="${c}" points="${ps.map(p=>S(p).join(',')).join(' ')}"/>`);
  (model.lijnen||[]).forEach(([p,q,c])=>{const a=S(p),b=S(q);o+=`<line class="${c||'p-rib'}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;});
  if(model.extra)o+=model.extra(S);
  (model.letters||[]).forEach(([p,t,dx=0,dy=0,c='p-hoek'])=>{const a=S(p);o+=tekst(a[0]+dx,a[1]+dy,t,c);});
  return {svg:o,vb:`0 0 ${B} ${H}`,alt};
}
const HOEK8=(l,b,h)=>[[0,0,0],[l,0,0],[l,b,0],[0,b,0],[0,0,h],[l,0,h],[l,b,h],[0,b,h]];
const NAAM8=['A','B','C','D','E','F','G','H'];
const RIB8=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
// Balk ABCD.EFGH: D (achter links onder) is verborgen.
function balkModel(l,b,h,{letters=true,vlak=null,extraLijnen=[]}={}){
  const V=HOEK8(l,b,h);
  return {lijnen:RIB8.map(([i,j])=>[V[i],V[j],i===3||j===3?'p-rib verborgen':'p-rib']).concat(extraLijnen.map(([i,j,c])=>[V[i],V[j],c])),
    vlakken:vlak?[[vlak.map(i=>V[i]),'r-vlak']]:[],
    letters:letters?NAAM8.map((t,i)=>[V[i],t,i%4===0||i%4===3?-16:16,i<4?22:-10]):[]};
}
const FIGUREN={
  balk:{naam:'balk',tel:[8,12,6],model:()=>balkModel(6,3,3.5,{letters:false})},
  kubus:{naam:'kubus',tel:[8,12,6],model:()=>balkModel(4,4,4,{letters:false})},
  prisma:{naam:'driezijdig prisma',tel:[6,9,5],model:()=>{const w=5,d=5,h=3.5,V=[[0,0,0],[w,0,0],[w/2,0,h],[0,d,0],[w,d,0],[w/2,d,h]];
    return {lijnen:[[V[0],V[1]],[V[1],V[2]],[V[2],V[0]],[V[1],V[4]],[V[2],V[5]],[V[4],V[5]],[V[0],V[3],'p-rib verborgen'],[V[3],V[4],'p-rib verborgen'],[V[3],V[5],'p-rib verborgen']]};}},
  piramide:{naam:'vierzijdige piramide',tel:[5,8,5],model:()=>{const s=5,h=5,V=[[0,0,0],[s,0,0],[s,s,0],[0,s,0],[s/2,s/2,h]];
    return {lijnen:[[V[0],V[1]],[V[1],V[2]],[V[0],V[4]],[V[1],V[4]],[V[2],V[4]],[V[3],V[0],'p-rib verborgen'],[V[3],V[2],'p-rib verborgen'],[V[3],V[4],'p-rib verborgen']]};}},
  tetra:{naam:'driezijdige piramide',tel:[4,6,4],model:()=>{const V=[[0,0,0],[5,0,0],[2,4.5,0],[2.4,1.6,4.5]];
    return {lijnen:[[V[0],V[1]],[V[0],V[3]],[V[1],V[3]],[V[2],V[3]],[V[1],V[2]],[V[0],V[2],'p-rib verborgen']]};}},
  cilinder:{naam:'cilinder',rond:true},kegel:{naam:'kegel',rond:true},bol:{naam:'bol',rond:true}};
function rondFiguur(k){
  const cx=280,ry=34,rx=120;let o='';
  if(k==='bol')o+=`<circle cx="${cx}" cy="230" r="140" class="r-hl dik"/><path d="M${cx-140} 230 A140 40 0 0 0 ${cx+140} 230" class="r-hl"/><path d="M${cx-140} 230 A140 40 0 0 1 ${cx+140} 230" class="r-hulp" fill="none"/>`;
  if(k==='cilinder')o+=`<ellipse cx="${cx}" cy="110" rx="${rx}" ry="${ry}" class="r-hl dik"/><line x1="${cx-rx}" y1="110" x2="${cx-rx}" y2="350" class="r-as"/><line x1="${cx+rx}" y1="110" x2="${cx+rx}" y2="350" class="r-as"/><path d="M${cx-rx} 350 A${rx} ${ry} 0 0 0 ${cx+rx} 350" class="r-hl dik"/><path d="M${cx-rx} 350 A${rx} ${ry} 0 0 1 ${cx+rx} 350" class="r-hulp" fill="none"/>`;
  if(k==='kegel')o+=`<line x1="${cx}" y1="70" x2="${cx-rx}" y2="350" class="r-as"/><line x1="${cx}" y1="70" x2="${cx+rx}" y2="350" class="r-as"/><path d="M${cx-rx} 350 A${rx} ${ry} 0 0 0 ${cx+rx} 350" class="r-hl dik"/><path d="M${cx-rx} 350 A${rx} ${ry} 0 0 1 ${cx+rx} 350" class="r-hulp" fill="none"/>`;
  return {svg:o,vb:'0 0 560 460',alt:FIGUREN[k].naam};
}
const figuurBeeld=k=>FIGUREN[k].rond?rondFiguur(k):ruimte(FIGUREN[k].model(),FIGUREN[k].naam);

/* ---------- 1. Ruimtefiguren ---------- */
function vNamen(){
  const k=kies(Object.keys(FIGUREN)),F=FIGUREN[k],andere=hussel(Object.keys(FIGUREN).filter(x=>x!==k&&!(k==='balk'&&x==='kubus')&&!(k==='kubus'&&x==='balk'))).slice(0,2);
  const steps=[{t:'Hoe heet deze figuur?',type:'keuze',hint:F.rond?'Kijk naar de gebogen vlakken: rond grondvlak met een punt, twee ronde vlakken, of helemaal rond?':'Tel de hoekpunten en kijk naar het grondvlak en de bovenkant.',
    opts:hussel([{t:F.naam,ok:true},...andere.map(x=>({t:FIGUREN[x].naam,f:x==='piramide'||x==='tetra'?'Een piramide loopt naar één punt (de top).':x==='prisma'||x==='balk'||x==='kubus'?'Een prisma heeft een gelijk grondvlak en bovenvlak.':'Kijk of de figuur gebogen vlakken heeft.'}))])}];
  if(!F.rond){const w=rnd(0,2),wat=['hoekpunten','ribben','zijvlakken'][w];
    steps.push({t:`Hoeveel ${wat}?`,type:'getal',hint:w===0?'Hoekpunten zijn de punten waar ribben samenkomen. Tel ook de verborgen punten.':w===1?'Ribben zijn de lijnen. Tel de stippellijnen (verborgen ribben) mee.':'Zijvlakken zijn de platte vlakken. Tel grondvlak en bovenvlak mee.',velden:[{l:wat,a:F.tel[w]}],
      diag:[[F.tel[w]-(w===1?3:1),'Vergeet de verborgen ribben en punten niet.']],uit:`${F.tel[0]} hoekpunten · ${F.tel[1]} ribben · ${F.tel[2]} zijvlakken`});}
  return {tag:'ruimtefiguren',ask:'Bekijk de ruimtefiguur.',big:F.rond?'Hoe heet deze figuur?':'Hoe heet deze figuur, en hoeveel heeft hij er?',cap:['Ruimtefiguren','Stippellijnen zijn ribben die je in het echt niet ziet.'],scene:()=>figuurBeeld(k),steps,res:F.naam};
}

/* ---------- 2. Uitslag van een kubus ---------- */
// Rol een kubus over de vakjes; geldig als elk vakje een ander vlak krijgt.
function vouwtKubus(cel){
  const sleutel=c=>c.join(','),set=new Set(cel.map(sleutel)),vlak={};
  const st={o:0,b:1,n:2,z:3,w:4,e:5},rol={e:s=>({o:s.e,b:s.w,e:s.b,w:s.o,n:s.n,z:s.z}),w:s=>({o:s.w,b:s.e,w:s.b,e:s.o,n:s.n,z:s.z}),n:s=>({o:s.n,b:s.z,n:s.b,z:s.o,e:s.e,w:s.w}),z:s=>({o:s.z,b:s.n,z:s.b,n:s.o,e:s.e,w:s.w})};
  const stap={e:[1,0],w:[-1,0],n:[0,-1],z:[0,1]},q=[[cel[0],st]];vlak[sleutel(cel[0])]=st.o;const gezien=new Set([sleutel(cel[0])]);
  while(q.length){const [c,s]=q.shift();for(const r of 'ewnz'){const d=[c[0]+stap[r][0],c[1]+stap[r][1]],k=sleutel(d);if(set.has(k)&&!gezien.has(k)){gezien.add(k);const ns=rol[r](s);vlak[k]=ns.o;q.push([d,ns]);}}}
  return gezien.size===6&&new Set(Object.values(vlak)).size===6;
}
function hexomino(){const c=[[0,0]],s=new Set(['0,0']);while(c.length<6){const b=kies(c),d=kies([[1,0],[-1,0],[0,1],[0,-1]]),n=[b[0]+d[0],b[1]+d[1]];if(!s.has(n.join(','))){s.add(n.join(','));c.push(n);}}
  const mx=Math.min(...c.map(p=>p[0])),my=Math.min(...c.map(p=>p[1]));return c.map(p=>[p[0]-mx,p[1]-my]);}
function netBeeld(cel,alt){
  const w=Math.max(...cel.map(p=>p[0]))+1,h=Math.max(...cel.map(p=>p[1]))+1,z=Math.min(440/w,380/h,90),ox=(560-w*z)/2,oy=(460-h*z)/2;
  return {svg:cel.map(([x,y])=>`<rect class="r-vak vol" x="${f1(ox+x*z)}" y="${f1(oy+y*z)}" width="${f1(z)}" height="${f1(z)}"/>`).join(''),vb:'0 0 560 460',alt};
}
function vUitslag(){
  const wil=Math.random()<.5;let cel;for(let i=0;i<4000;i++){cel=hexomino();if(vouwtKubus(cel)===wil)break;}
  const ok=vouwtKubus(cel);
  return {tag:'uitslag',ask:'Je ziet zes vierkanten aan elkaar.',big:'Kun je hiervan een kubus vouwen?',cap:['Uitslag van een kubus','Vouw in gedachten: kies één vierkant als grondvlak en klap de andere omhoog. Komen er twee op dezelfde plek?'],
    scene:()=>netBeeld(cel,`Zes vierkanten: ${ok?'wel':'geen'} uitslag van een kubus`),
    steps:[{t:'Uitslag van een kubus?',type:'keuze',hint:'Vier op een rij vormen de zijkanten rondom. Daarnaast mag aan elke kant precies één vierkant zitten. Vijf op een rij of een blok van 2 × 2 kan nooit.',
      opts:[{t:'ja, dit is een uitslag van een kubus',ok:ok,f:'Vouw nog eens: twee vierkanten komen op dezelfde plek, of er blijft een vlak open.'},{t:'nee, dit vouwt geen kubus',ok:!ok,f:'Deze vouwt wel: elk vierkant komt op een ander vlak.'}]}],
    res:ok?'wel een kubus':'geen kubus'};
}

/* ---------- 3. Aanzichten ---------- */
function bouwsel(){const nx=rnd(2,3),ny=rnd(2,3),h=[];for(let x=0;x<nx;x++){h.push([]);for(let y=0;y<ny;y++)h[x].push(Math.random()<.2?0:rnd(1,3));}if(!h.flat().some(v=>v))h[0][0]=1;return h;}
function bouwselBeeld(h){
  const blokken=[];for(let y=h[0].length-1;y>=0;y--)for(let x=0;x<h.length;x++)for(let z=0;z<h[x][y];z++)blokken.push([x,y,z]);
  const kant=p=>p;const vl=[];
  blokken.forEach(([x,y,z])=>{const V=(a,b,c)=>[x+a,y+b,z+c];
    vl.push([[V(0,0,0),V(1,0,0),V(1,0,1),V(0,0,1)],'r-voor'],[[V(1,0,0),V(1,1,0),V(1,1,1),V(1,0,1)],'r-zij'],[[V(0,0,1),V(1,0,1),V(1,1,1),V(0,1,1)],'r-top']);});
  // tekenvolgorde: van achter naar voor, van links naar rechts, van onder naar boven
  const m=ruimte({vlakken:vl.map(kant),letters:[[[h.length/2,-.15,0],'voorkant',0,30,'r-klein']]},'Bouwsel van blokjes',{B:420,H:400,m:40});
  return m;
}
function aanzicht(h,wat){
  const nx=h.length,ny=h[0].length;
  if(wat==='voor')return {k:nx,r:3,vol:(c,r)=>Math.max(...h[c].map(v=>v))>r};
  if(wat==='zij')return {k:ny,r:3,vol:(c,r)=>Math.max(...h.map(col=>col[c]))>r};
  return {k:nx,r:ny,vol:(c,r)=>h[c][ny-1-r]>0,boven:true};
}
const sleutelA=a=>{let s='';for(let r=0;r<a.r;r++)for(let c=0;c<a.k;c++)s+=a.vol(c,r)?1:0;return a.k+':'+s;};
function aanzichtSvg(a,ox,oy,z,naam){let o='';for(let r=0;r<a.r;r++)for(let c=0;c<a.k;c++){if(a.vol(c,r))o+=`<rect class="r-vak vol" x="${f1(ox+c*z)}" y="${f1(oy+(a.boven?r:(a.r-1-r))*z)}" width="${z}" height="${z}"/>`;}
  return o+tekst(ox+a.k*z/2,oy+a.r*z+28,naam,'r-txt');}
function vAanzicht(){
  let h,wat,goed,fout;for(let i=0;i<200;i++){h=bouwsel();wat=kies(['voor','zij','boven']);goed=aanzicht(h,wat);
    const anderen=['voor','zij','boven'].filter(w=>w!==wat).map(w=>aanzicht(h,w));
    const spiegel={k:goed.k,r:goed.r,boven:goed.boven,vol:(c,r)=>goed.vol(goed.k-1-c,r)};
    fout=[...anderen,spiegel].filter(a=>sleutelA(a)!==sleutelA(goed));fout=fout.filter((a,j)=>fout.findIndex(b=>sleutelA(b)===sleutelA(a))===j);if(fout.length>=2)break;}
  const opties=hussel([{a:goed,ok:true},{a:fout[0]},{a:fout[1]}]),L=['A','B','C'],naam={voor:'vooraanzicht',zij:'rechterzijaanzicht',boven:'bovenaanzicht'}[wat];
  const bb=bouwselBeeld(h);
  const z=26;let rechts='';opties.forEach((o,i)=>rechts+=aanzichtSvg(o.a,450,20+i*150,z,L[i]));
  return {tag:'aanzichten',ask:'Links zie je een bouwsel van blokjes. Rechts staan drie tekeningen.',big:`Welke tekening is het ${naam}?`,cap:['Aanzichten',wat==='voor'?'Vooraanzicht: je kijkt recht van voren. Je ziet van elke kolom de hoogste stapel.':wat==='zij'?'Rechterzijaanzicht: je kijkt van rechts. De voorkant zit dan links in je tekening.':'Bovenaanzicht: je kijkt recht van boven. De voorkant zit onderaan.'],
    scene:()=>({svg:`<g transform="translate(0,40)">${bb.svg}</g>`+rechts,vb:'0 0 600 480',alt:`Bouwsel en drie mogelijke ${naam}en`}),
    steps:[{t:`Kies het ${naam}`,type:'keuze',hint:wat==='boven'?'Kijk welke plekken op de grond bezet zijn. Hoe hoog maakt niet uit.':'Kijk per kolom naar de hoogste stapel.',opts:opties.map((o,i)=>({t:'tekening '+L[i],ok:!!o.ok,f:'Vergelijk kolom voor kolom met het bouwsel.'}))}],
    res:`${naam}: tekening ${L[opties.findIndex(o=>o.ok)]}`};
}

/* ---------- 4. Perspectief ---------- */
function perspectiefBeeld(vx,vy,toon){
  // een doos in centraal perspectief: voorvlak + lijnen naar het verdwijnpunt
  const x0=150,y0=260,w=150,h=110,t=.4,naar=(x,y)=>[x+(vx-x)*t,y+(vy-y)*t];
  const vk=[[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]],ak=vk.map(([x,y])=>naar(x,y));
  let o=`<line class="r-hor" x1="20" y1="${vy}" x2="580" y2="${vy}"/>`+tekst(30,vy-10,'horizon','r-klein','start');
  vk.forEach(([x,y])=>o+=`<line class="r-hulp" x1="${x}" y1="${y}" x2="${vx}" y2="${vy}"/>`);
  o+=`<polygon class="r-voor" points="${vk.map(p=>p.join(',')).join(' ')}"/>`;
  o+=`<polyline class="p-rib" fill="none" points="${[vk[0],ak[0],ak[1],vk[1]].map(p=>p.map(f1).join(',')).join(' ')}"/><line class="p-rib" x1="${vk[1][0]}" y1="${vk[1][1]}" x2="${f1(ak[1][0])}" y2="${f1(ak[1][1])}"/><line class="p-rib" x1="${f1(ak[1][0])}" y1="${f1(ak[1][1])}" x2="${f1(ak[2][0])}" y2="${f1(ak[2][1])}"/><line class="p-rib" x1="${vk[2][0]}" y1="${vk[2][1]}" x2="${f1(ak[2][0])}" y2="${f1(ak[2][1])}"/>`;
  toon.forEach(([x,y,t])=>o+=`<circle class="r-pt" cx="${f1(x)}" cy="${f1(y)}" r="7"/>`+tekst(x+14,y-10,t,'r-txt','start'));
  return {svg:o,vb:'0 0 600 460',alt:'Doos in perspectief met horizon en verdwijnpunt'};
}
function vPerspectief(){
  const vx=rnd(360,480),vy=rnd(110,180),kand=hussel([[vx,vy,true],[vx-rnd(120,180),vy+rnd(150,200)],[vx+rnd(20,60),vy+rnd(160,220)]]),L=['P','Q','R'];
  const goedL=L[kand.findIndex(k=>k[2])],vraag=kies([
    {t:'Waar ligt de horizon in een perspectieftekening?',opts:[{t:'op ooghoogte van de tekenaar',ok:true},{t:'altijd bovenaan het papier',f:'De horizon ligt op ooghoogte. Kijk je laag, dan ligt hij laag.'},{t:'onder het voorwerp',f:'Alleen als je ogen lager zijn dan het voorwerp.'}]},
    {t:'Wat gebeurt er met verticale lijnen in een perspectieftekening?',opts:[{t:'ze blijven verticaal',ok:true},{t:'ze lopen naar het verdwijnpunt',f:'Alleen lijnen die van je af lopen gaan naar het verdwijnpunt.'},{t:'ze worden horizontaal',f:'Verticale lijnen blijven verticaal.'}]},
    {t:'Evenwijdige lijnen die van je af lopen …',opts:[{t:'snijden elkaar in het verdwijnpunt op de horizon',ok:true},{t:'blijven evenwijdig in de tekening',f:'In perspectief lopen ze naar elkaar toe.'},{t:'snijden elkaar onder de horizon',f:'Het verdwijnpunt ligt óp de horizon.'}]}]);
  return {tag:'perspectief',ask:'Je ziet een doos in perspectief. De stippellijnen verlengen de ribben die van je af lopen.',big:`Welk punt is het verdwijnpunt? ${vraag.t}`,cap:['Perspectief','Ribben die van je af lopen snijden elkaar in het verdwijnpunt. Dat ligt op de horizon, op ooghoogte.'],
    scene:()=>perspectiefBeeld(vx,vy,kand.map((k,i)=>[k[0],k[1],L[i]])),
    steps:[{t:'Het verdwijnpunt',type:'keuze',hint:'Waar komen de stippellijnen samen? Dat punt ligt op de horizon.',opts:L.map(l=>({t:'punt '+l,ok:l===goedL,f:'Dat punt ligt niet waar de stippellijnen samenkomen.'}))},
      {t:vraag.t,type:'keuze',hint:'Denk aan de drie regels: horizon op ooghoogte, lijnen van je af naar het verdwijnpunt, verticaal blijft verticaal.',opts:hussel(vraag.opts)}],
    res:`verdwijnpunt ${goedL}`};
}

/* ---------- 5. Diagonaalvlak ---------- */
function vDiagonaalvlak(){
  const l=rnd(3,9),b=rnd(2,7),h=rnd(2,8),V=kies([
    {n:'ACGE',p:[0,2,6,4],z1:['AC',Math.sqrt(l*l+b*b),`√(${l}² + ${b}²)`],z2:['AE',h]},
    {n:'BDHF',p:[1,3,7,5],z1:['BD',Math.sqrt(l*l+b*b),`√(${l}² + ${b}²)`],z2:['BF',h]},
    {n:'ABGH',p:[0,1,6,7],z1:['BG',Math.sqrt(b*b+h*h),`√(${b}² + ${h}²)`],z2:['AB',l]},
    {n:'ADGF',p:[0,3,6,5],z1:['AF',Math.sqrt(l*l+h*h),`√(${l}² + ${h}²)`],z2:['AD',b]}]);
  const d=V.z1[1],A=d*V.z2[1];
  return {tag:'diagonaalvlak',ask:`Balk ABCD.EFGH heeft AB = ${l}, BC = ${b} en AE = ${h}. Het vlak ${V.n} is een diagonaalvlak.`,big:'Bereken de oppervlakte van het diagonaalvlak. Rond af op één decimaal.',cap:['Diagonaalvlak','Een diagonaalvlak van een balk is altijd een rechthoek. Eén zijde is een diagonaal van een zijvlak.'],
    scene:fa=>ruimte(balkModel(l,b,h,{vlak:V.p}),`Balk met diagonaalvlak ${V.n}`),
    steps:[{t:'Welke vorm heeft het vlak?',tussen:true,type:'keuze',hint:'Het vlak gaat door twee evenwijdige ribben van de balk.',opts:[{t:'een rechthoek',ok:true},{t:'een vierkant',f:'De zijden zijn niet even lang: één zijde is een diagonaal.'},{t:'een parallellogram met scheve hoeken',f:'De ribben staan loodrecht op het grondvlak of op een zijvlak: de hoeken zijn recht.'}]},
      {t:`Bereken ${V.z1[0]}`,type:'getal',hint:`${V.z1[0]} is de diagonaal van een zijvlak. Gebruik Pythagoras: ${V.z1[2]}.`,velden:[{l:V.z1[0],a:d,tol:.051,toon:rondaf(d)}],uit:`${V.z1[0]} = ${V.z1[2]} ≈ ${rondaf(d)}`},
      {t:'Oppervlakte',type:'getal',hint:`Rechthoek: ${V.z1[0]} × ${V.z2[0]} = ${rondaf(d)} × ${V.z2[1]}. Reken met de niet-afgeronde waarde.`,velden:[{l:'oppervlakte',a:A,tol:.051,toon:rondaf(A)}],diag:[[Math.round(d*10)/10*V.z2[1],'Bijna: reken met de niet-afgeronde lengte.',.0001]],uit:`${rondaf(d)} × ${V.z2[1]} ≈ ${rondaf(A)}`}],
    res:`${V.n}: oppervlakte ≈ ${rondaf(A)}`};
}

/* ---------- 6. Coördinaten in de ruimte ---------- */
function assen(l,b,h){const X=[l+2,0,0],Y=[0,b+2,0],Z=[0,0,h+2],O=[0,0,0];
  return {lijnen:[[O,X,'r-as'],[O,Y,'r-as'],[O,Z,'r-as']],letters:[[X,'x',14,6,'r-txt'],[Y,'y',10,-6,'r-txt'],[Z,'z',-12,-6,'r-txt'],[O,'O',-18,18,'r-txt']]};}
function vCoordinaten(){
  const l=rnd(2,8),b=rnd(2,6),h=rnd(2,7),V=HOEK8(l,b,h),m=balkModel(l,b,h),ax=assen(l,b,h);
  m.lijnen.push(...ax.lijnen);m.letters=m.letters.filter((x,i)=>i!==0).concat(ax.letters);
  const soort=kies(['hoek','hoek','midden']);
  let naam,c;
  if(soort==='hoek'){const i=rnd(1,7);naam=NAAM8[i];c=V[i];}
  else{const [i,j]=kies([[5,6],[6,7],[4,5],[2,6],[1,5]]);naam=`M, het midden van ${NAAM8[i]}${NAAM8[j]}`;c=V[i].map((v,k)=>(v+V[j][k])/2);m.letters.push([c,'M',14,-8,'r-txt']);}
  return {tag:'coördinaten in de ruimte',ask:`Balk ABCD.EFGH staat in een assenstelsel. A ligt in de oorsprong O. AB = ${l} langs de x-as, AD = ${b} langs de y-as en AE = ${h} langs de z-as.`,big:`Geef de coördinaten van ${naam}.`,cap:['Coördinaten in de ruimte','Een punt heeft drie coördinaten: eerst x (opzij), dan y (naar achteren), dan z (omhoog).'],
    scene:()=>ruimte(m,'Balk in een assenstelsel'),
    steps:[{t:'Coördinaten',type:'getal',hint:'Hoeveel stappen ga je vanaf O in de x-richting, de y-richting en de z-richting?',velden:[{l:'x',a:c[0]},{l:'y',a:c[1]},{l:'z',a:c[2]}],
      diagFn:w=>w[0]===c[1]&&w[1]===c[0]&&c[0]!==c[1]?'Je hebt x en y verwisseld. x gaat opzij, y gaat naar achteren.':'',uit:`${naam.split(',')[0]}(${c.map(nl).join(', ')})`}],
    res:`${naam.split(',')[0]}(${c.map(nl).join(', ')})`};
}

/* ---------- 7. Hoogtelijnen ---------- */
function hoogteBeeld(n,stap,basis,schuif,P,toonP){
  let o='';for(let k=0;k<n;k++){const rx=230-k*(200/n),ry=160-k*(140/n),cx=270+k*schuif;o+=`<ellipse class="r-hl" cx="${f1(cx)}" cy="230" rx="${f1(rx)}" ry="${f1(ry)}"/>`+tekst(cx,230-ry+18,`${basis+k*stap} m`,'r-klein');}
  o+=`<line class="r-hulp" x1="40" y1="230" x2="520" y2="230"/>`+tekst(30,256,'A','r-txt')+tekst(530,256,'B','r-txt');
  if(toonP){const [x,y]=P;o+=`<circle class="r-pt" cx="${f1(x)}" cy="${f1(y)}" r="7"/>`+tekst(x+12,y-10,'P','r-txt','start');}
  return {svg:o,vb:'0 0 560 460',alt:'Kaart met hoogtelijnen'};
}
function vHoogtelijnen(){
  const n=rnd(4,6),stap=kies([5,10,20]),basis=kies([0,10,20,50]),schuif=kies([14,18,22]),k=rnd(1,n-1),rechts=Math.random()<.5;
  const rx=230-k*(200/n),cx=270+k*schuif,P=[rechts?cx+rx:cx-rx,230];
  return {tag:'hoogtelijnen',ask:`Op de kaart zie je hoogtelijnen van een heuvel. Tussen twee lijnen zit steeds ${stap} m hoogteverschil.`,big:'Hoe hoog ligt punt P? En aan welke kant is de helling het steilst?',cap:['Hoogtelijnen','Een hoogtelijn verbindt punten die even hoog liggen. Liggen de lijnen dicht bij elkaar, dan is het steil.'],
    scene:()=>hoogteBeeld(n,stap,basis,schuif,P,true),
    steps:[{t:'Hoogte van P',type:'getal',hint:'P ligt op een hoogtelijn. Lees het getal bij die lijn af.',velden:[{l:'hoogte (m)',a:basis+k*stap}],diag:[[basis+(k+1)*stap,'Dat is de volgende lijn. Kijk welke lijn door P gaat.'],[basis+(k-1)*stap,'Dat is de lijn eronder. Kijk welke lijn door P gaat.']],uit:`P ligt op ${basis+k*stap} m`},
      {t:'Steilste kant',type:'keuze',hint:'Aan welke kant liggen de hoogtelijnen het dichtst bij elkaar?',opts:[{t:'kant B (rechts)',ok:true,f:''},{t:'kant A (links)',f:'Links liggen de lijnen ver uit elkaar: daar is het flauw.'}]}],
    res:`P: ${basis+k*stap} m, steil bij B`};
}

/* ---------- Leerpad ---------- */
const LEVELS=[
  {id:1,title:'Ruimtefiguren',ex:'prisma · piramide · cilinder · kegel · bol',desc:'Herken de figuur en tel hoekpunten, ribben en zijvlakken.',maak:vNamen},
  {id:2,title:'Uitslag van een kubus',ex:'vouwt het, of niet?',desc:'Beslis of zes vierkanten een kubus vouwen.',maak:vUitslag},
  {id:3,title:'Aanzichten',ex:'voor · rechts · boven',desc:'Kies het juiste aanzicht van een bouwsel van blokjes.',maak:vAanzicht},
  {id:4,title:'Perspectief',ex:'horizon · verdwijnpunt',desc:'Vind het verdwijnpunt en ken de regels van perspectief.',maak:vPerspectief},
  {id:5,title:'Diagonaalvlak',ex:'rechthoek: diagonaal × ribbe',desc:'Bereken de oppervlakte van een diagonaalvlak in een balk.',maak:vDiagonaalvlak},
  {id:6,title:'Coördinaten in de ruimte',ex:'(x, y, z)',desc:'Geef de coördinaten van een hoekpunt of een midden.',maak:vCoordinaten},
  {id:7,title:'Hoogtelijnen',ex:'dicht bij elkaar = steil',desc:'Lees hoogtes af op een kaart met hoogtelijnen.',maak:vHoogtelijnen},
  {id:8,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vNamen,vUitslag,vAanzicht,vPerspectief,vDiagonaalvlak,vCoordinaten,vHoogtelijnen])()}];

const startBeeld=()=>ruimte(balkModel(6,4,4,{vlak:[0,2,6,4]}),'Balk ABCD.EFGH met diagonaalvlak ACGE');

/* ---------- Vrij proberen ---------- */
let V=Object.assign({fig:'balk',l:6,b:4,h:4,vlak:false,ass:false},lees('vrij',{}));
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies een figuur en verander de maten. Bij de balk kun je een diagonaalvlak en een assenstelsel aanzetten.</p>','Verander de maten en kijk hoe de figuur verandert.')}
    <div class="pick"><h3>Kies een figuur</h3><span class="seg" role="group" aria-label="Figuur">${[['balk','Balk'],['prisma','Prisma'],['piramide','Piramide']].map(([k,t])=>`<button type="button" data-fig="${k}" aria-pressed="${V.fig===k}">${t}</button>`).join('')}</span></div>
    ${V.fig==='balk'?schuif('l','lengte',1,10,1,V.l)+schuif('b','breedte',1,10,1,V.b)+schuif('h','hoogte',1,10,1,V.h)+`<div class="actions"><button type="button" class="chipbtn" id="vvl" aria-pressed="${V.vlak}">Diagonaalvlak ACGE</button><button type="button" class="chipbtn" id="vas" aria-pressed="${V.ass}">Assenstelsel</button></div>`:''}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-fig]').forEach(b=>b.onclick=()=>{V.fig=b.dataset.fig;renderVrij();$(`[data-fig="${V.fig}"]`).focus();});
  $('#vvl')&&($('#vvl').onclick=()=>{V.vlak=!V.vlak;$('#vvl').setAttribute('aria-pressed',String(V.vlak));vrijBeeld();});
  $('#vas')&&($('#vas').onclick=()=>{V.ass=!V.ass;$('#vas').setAttribute('aria-pressed',String(V.ass));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  if(V.fig!=='balk'){const F=FIGUREN[V.fig];toon(figuurBeeld(V.fig));$('#vform').textContent=F.naam;
    $('#vtab').innerHTML=rw('hoekpunten',F.tel[0])+rw('ribben',F.tel[1])+rw('zijvlakken',F.tel[2])+rw('hoekpunten + zijvlakken − ribben',F.tel[0]+F.tel[2]-F.tel[1]);
    caption(F.naam,'Tel ook de verborgen ribben (stippellijnen).');return;}
  const {l,b,h}=V,m=balkModel(l,b,h,{vlak:V.vlak?[0,2,6,4]:null});if(V.ass){const ax=assen(l,b,h);m.lijnen.push(...ax.lijnen);m.letters.push(...ax.letters);}
  toon(ruimte(m,'Balk ABCD.EFGH'));const ac=Math.sqrt(l*l+b*b);
  $('#vform').textContent=V.vlak?`ACGE: ${rondaf(ac)} × ${h} ≈ ${rondaf(ac*h)}`:`balk ${l} × ${b} × ${h}`;
  $('#vtab').innerHTML=rw('inhoud',`${l*b*h}`)+rw('AC (diagonaal grondvlak)',rondaf(ac))+rw('AG (lichaamsdiagonaal)',rondaf(Math.sqrt(l*l+b*b+h*h)))+(V.ass?rw('G',`(${l}, ${b}, ${h})`):'');
  caption('Balk ABCD.EFGH',V.ass?'A ligt in de oorsprong: x opzij, y naar achteren, z omhoog.':'Een diagonaalvlak is een rechthoek.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Ruimtefiguren',s:[
    {id:'prisma-piramide',t:'Prisma en piramide',p:'Een <b>prisma</b> heeft een grondvlak en een bovenvlak die precies gelijk zijn, zoals dit prisma, dat op zijn zij ligt. Een <b>piramide</b> loopt vanaf het grondvlak naar één punt: de <b>top</b>.',sc:()=>figuurBeeld('prisma')},
    {id:'tellen',t:'Tellen',p:'Een balk heeft <b>8 hoekpunten</b>, <b>12 ribben</b> en <b>6 zijvlakken</b>. De stippellijnen zijn ribben die je niet ziet: tel ze mee.',sc:()=>ruimte(balkModel(6,3,3.5),'Balk')},
    {id:'ronde-figuren',t:'Ronde figuren',p:'Een <b>cilinder</b> heeft twee ronde vlakken, een <b>kegel</b> één rond vlak en een top, een <b>bol</b> is helemaal rond.',sc:()=>rondFiguur('kegel')}]},
  {n:'Uitslag en aanzicht',s:[
    {id:'uitslag-kubus',t:'Uitslag van een kubus',p:'Een <b>uitslag</b> is de figuur die je krijgt als je de ruimtefiguur openvouwt. Bij een kubus zijn het zes vierkanten. Vier op een rij met aan elke kant één extra vierkant werkt altijd.',sc:()=>netBeeld([[0,1],[1,1],[2,1],[3,1],[1,0],[2,2]],'Uitslag van een kubus')},
    {id:'aanzichten',t:'Aanzichten',p:'Een <b>vooraanzicht</b> teken je zoals je het van voren ziet: van elke kolom de hoogste stapel. Het <b>bovenaanzicht</b> laat zien welke plekken bezet zijn. Het <b>rechterzijaanzicht</b> zie je van rechts.',sc:()=>bouwselBeeld([[2,1],[1,0],[3,1]])}]},
  {n:'Perspectief',s:[
    {id:'perspectief-regels',t:'Drie regels',p:'1. Evenwijdige lijnen die van je af lopen, snijden elkaar in het <b>verdwijnpunt</b>. 2. Het verdwijnpunt ligt op de <b>horizon</b>, op ooghoogte. 3. Verticale lijnen blijven verticaal.',sc:()=>perspectiefBeeld(420,140,[[420,140,'V']])}]},
  {n:'Rekenen in de balk',s:[
    {id:'diagonaalvlak',t:'Diagonaalvlak',p:'Het vlak <b>ACGE</b> gaat door twee tegenover elkaar liggende ribben. Het is een <b>rechthoek</b> met zijden AC en AE. AC bereken je met Pythagoras in het grondvlak.',sc:()=>startBeeld()},
    {id:'coordinaten',t:'Coördinaten in de ruimte',p:'Zet A in de oorsprong. Dan heeft G de coördinaten (lengte, breedte, hoogte). Eerst x (opzij), dan y (naar achteren), dan z (omhoog).',sc:()=>{const m=balkModel(5,3,4);const ax=assen(5,3,4);m.lijnen.push(...ax.lijnen);m.letters=m.letters.slice(1).concat(ax.letters);return ruimte(m,'Balk in assenstelsel');}}]},
  {n:'Hoogtelijnen',s:[
    {id:'hoogtelijnen',t:'Kaart lezen',p:'Een <b>hoogtelijn</b> verbindt punten die even hoog liggen. Bij elke lijn staat de hoogte. Liggen de lijnen <b>dicht bij elkaar</b>, dan is de helling <b>steil</b>.',sc:()=>hoogteBeeld(5,10,0,20,[0,0],false)}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-vooraanzicht',t:"Vooraanzicht of bovenaanzicht",p:"Het <b>vooraanzicht</b> zie je als je recht van voren kijkt. Het bovenaanzicht zie je van boven. Een blokje achteraan zie je in het vooraanzicht niet apart.",sc:()=>foutBeeld("vooraanzicht = wat je\nvan boven ziet","vooraanzicht = wat je\nrecht van voren ziet")},
    {id:'fout-uitslag',t:"Uitslag met overlap",p:"Bij een uitslag van een kubus mogen twee vlakken na het vouwen <b>niet op elkaar</b> komen. Een rij van 4 met boven en onder elk één vlak werkt wel.",sc:()=>foutBeeld("5 vlakken op een rij","4 op een rij\n+ 1 erboven en 1 eronder")},
    {id:'fout-volgorde',t:"Volgorde van coördinaten",p:"Een punt in de ruimte schrijf je als <b>(x, y, z)</b>. De z-coördinaat is de hoogte en staat altijd als laatste.",sc:()=>foutBeeld("P = (hoogte, x, y)","P = (x, y, z)\nz = hoogte")}]},
];

const LAB={id:'ruimtelab',titel:'Ruimtefiguren',LEVELS,startBeeld,startCap:'Ruimtefiguren',WALKS,HULP,renderVrij,
  leerpadNoot:'Oppervlakte en inhoud oefen je bij <a href="oppervlaktelab.html">Oppervlakte</a>. De lichaamsdiagonaal en "over drie ribben" bij <a href="pythagoraslab.html">Stelling van Pythagoras</a>, hoeken in de ruimte bij <a href="goniometrielab.html">Sinus, cosinus, tangens</a>.',
  uitlegInfo:['Wat is ruimtemeetkunde?','Rekenen en tekenen met figuren die lengte, breedte én hoogte hebben, zoals een balk, prisma of piramide.'],
  doelen:['Je kunt ruimtefiguren herkennen en hun hoekpunten, ribben en zijvlakken tellen.','Je kunt beslissen of een figuur een uitslag van een kubus is.','Je kunt het voor-, boven- en zijaanzicht van een bouwsel kiezen.','Je kent de regels van perspectief: horizon, verdwijnpunt, verticale lijnen.','Je kunt de oppervlakte van een diagonaalvlak berekenen.','Je kunt coördinaten in de ruimte geven.','Je kunt hoogtes aflezen op een kaart met hoogtelijnen.'],
  opRij:`<table><thead><tr><th>figuur</th><th>hoekpunten</th><th>ribben</th><th>zijvlakken</th></tr></thead><tbody>
    <tr><td>balk, kubus</td><td>8</td><td>12</td><td>6</td></tr><tr><td>driezijdig prisma</td><td>6</td><td>9</td><td>5</td></tr><tr><td>vierzijdige piramide</td><td>5</td><td>8</td><td>5</td></tr><tr><td>driezijdige piramide</td><td>4</td><td>6</td><td>4</td></tr></tbody></table>
    <p class="hand">Perspectief: lijnen van je af → verdwijnpunt op de horizon · hoogtelijnen dicht bij elkaar = steil.</p>`};
