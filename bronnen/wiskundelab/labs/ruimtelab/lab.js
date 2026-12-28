/* Ruimtelab: ruimtefiguren, tekenen op roosterpapier, uitslagen, aanzichten, perspectief, diagonaalvlak, doorsneden, inhoud,
   coördinaten in de ruimte, hoogtelijnen en de doorsnede van een landschap.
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

/* ---------- Vlakke figuren en maten (voor uitslagen, doorsneden en inhoud) ---------- */
// items: {p:[[x,y]…],c} veelhoek · {r:[x,y,straal],c} cirkel · {s:[x,y,R,van,tot],c} cirkelsector (graden) · {l:[p,q],c} lijn · {t:[x,y,tekst,dx,dy,uitlijning],c}. y omhoog; past zich aan het vak aan.
const sectorPunten=([x,y,R,a,b])=>[[x,y],...Array.from({length:41},(_,i)=>{const h=(a+(b-a)*i/40)*Math.PI/180;return [x+R*Math.cos(h),y+R*Math.sin(h)];})];
function vlak2D(items,{B=560,H=460,m=56,s=null}={}){
  const alle=[];items.forEach(i=>{if(i.p)alle.push(...i.p);if(i.s)alle.push(...sectorPunten(i.s));if(i.r){const [x,y,r]=i.r;alle.push([x-r,y-r],[x+r,y+r]);}});
  const xs=alle.map(p=>p[0]),ys=alle.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  s=s||Math.min((B-2*m)/((x1-x0)||1),(H-2*m)/((y1-y0)||1));
  const S=([x,y])=>[f1(B/2+(x-(x0+x1)/2)*s),f1(H/2-(y-(y0+y1)/2)*s)],pad=(p,c)=>`<polygon class="${c||'r-vak vol'}" points="${p.map(q=>S(q).join(',')).join(' ')}"/>`;
  return items.map(i=>{if(i.p)return pad(i.p,i.c);if(i.s)return pad(sectorPunten(i.s),i.c);
    if(i.r){const a=S(i.r);return `<circle class="${i.c||'r-vak vol'}" cx="${a[0]}" cy="${a[1]}" r="${f1(i.r[2]*s)}"/>`;}
    if(i.l){const a=S(i.l[0]),b=S(i.l[1]);return `<line class="${i.c||'r-hulp'}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;}
    const [x,y,t,dx=0,dy=0,an='middle']=i.t,a=S([x,y]);return tekst(a[0]+dx,a[1]+dy,t,i.c||'r-txt',an);}).join('');
}
const cm=x=>x==='?'?'?':`${typeof x==='number'?rondaf(x):x} cm`;
/* Een figuur met maten. k: balk {l,b,h} · prisma {a,b,h} (grondvlak: rechthoekige driehoek) · piramide {z,h} (vierkant grondvlak) · cilinder, kegel {r,h}.
   t = hoogte van een doorsnede evenwijdig aan het grondvlak, rechtop = doorsnede recht door het midden, lab = maten erbij, straal/diameter erbij met rond. */
function maatFiguur(k,m,{t=null,rechtop=false,lab=true,rond='r',B=560,H=460,alt}={}){
  const naam=alt||`${k} met maten`;
  if(k==='cilinder'||k==='kegel'){
    const {r,h}=m,s=Math.min((B-150)/(2*r),(H-110)/(h+.6*r)),cx=B/2,rx=r*s,ry=.26*rx,yo=H/2+h*s/2-(lab?8:0),yb=yo-h*s,by=t==null?0:yo-t*s,f=k==='kegel'&&t!=null?(h-t)/h:1;
    const ov=(y,q,c)=>`<ellipse class="${c}" cx="${f1(cx)}" cy="${f1(y)}" rx="${f1(rx*q)}" ry="${f1(ry*q)}"/>`,ln=(x,y,X,Y,c)=>`<line class="${c}" x1="${f1(x)}" y1="${f1(y)}" x2="${f1(X)}" y2="${f1(Y)}"/>`,boog=(y,q,v,c)=>`<path fill="none" class="${c}" d="M${f1(cx-rx*q)} ${f1(y)} A${f1(rx*q)} ${f1(ry*q)} 0 0 ${v} ${f1(cx+rx*q)} ${f1(y)}"/>`;
    let o='';
    if(rechtop)o+=k==='kegel'?`<polygon class="r-snede" points="${f1(cx-rx)},${f1(yo)} ${f1(cx+rx)},${f1(yo)} ${f1(cx)},${f1(yb)}"/>`:`<rect class="r-snede" x="${f1(cx-rx)}" y="${f1(yb)}" width="${f1(2*rx)}" height="${f1(h*s)}"/>`;
    if(t!=null)o+=ov(by,f,'r-snede');
    o+=boog(yo,1,1,'r-hulp')+boog(yo,1,0,'r-hl')+(k==='kegel'?ln(cx-rx,yo,cx,yb,'r-as')+ln(cx+rx,yo,cx,yb,'r-as'):ov(yb,1,'r-hl')+ln(cx-rx,yo,cx-rx,yb,'r-as')+ln(cx+rx,yo,cx+rx,yb,'r-as'));
    if(lab){o+=ln(cx,yo,cx,yb,'r-hulp')+(rond==='d'?ln(cx-rx,yo,cx+rx,yo,'r-maat')+tekst(cx,yo+ry+26,`diameter ${cm(2*r)}`,'r-txt'):ln(cx,yo,cx+rx,yo,'r-maat')+tekst(cx+rx/2,yo+ry+26,`straal ${cm(r)}`,'r-txt'))+tekst(k==='kegel'?cx+8:cx+rx+12,k==='kegel'?yo-h*s*.2:(yo+yb)/2,`${rondaf(h)} cm`,'r-txt','start')+(k==='kegel'?'':ln(cx+rx,yo,cx+rx,yb,'r-as'));}
    return {svg:o,vb:`0 0 ${B} ${H}`,alt:naam};}
  let M;
  if(k==='balk'){const {l,b,h}=m;M=balkModel(l,b,h,{letters:false});if(lab)M.letters=[[[l/2,0,0],cm(l),0,28,'r-txt'],[[l,b/2,0],cm(b),40,16,'r-txt'],[[0,0,h/2],cm(h),-36,6,'r-txt']];if(t!=null)M.vlakken=[[[[0,0,t],[l,0,t],[l,b,t],[0,b,t]],'r-snede']];}
  if(k==='prisma'){const {a,b,h}=m,P=[[0,0,0],[a,0,0],[0,b,0],[0,0,h],[a,0,h],[0,b,h]],v='p-rib verborgen';
    M={lijnen:[[P[0],P[1]],[P[0],P[3]],[P[1],P[4]],[P[3],P[4]],[P[4],P[5]],[P[5],P[3]],[P[0],P[2],v],[P[1],P[2],v],[P[2],P[5],v]],vlakken:t!=null?[[[[0,0,t],[a,0,t],[0,b,t]],'r-snede']]:[],
      letters:lab?[[[a/2,0,0],cm(a),0,28,'r-txt'],[[0,b/2,h],cm(b),-34,-6,'r-txt'],[[a,0,h/2],cm(h),38,6,'r-txt']]:[],extra:S=>{const e=Math.min(a,b)*.16,q=[[e,0,h],[e,e,h],[0,e,h]].map(S);return `<polyline class="p-recht" fill="none" points="${q.map(p=>p.join(',')).join(' ')}"/>`;}};}
  if(k==='piramide'){const {z,h}=m,P=[[0,0,0],[z,0,0],[z,z,0],[0,z,0],[z/2,z/2,h]],v='p-rib verborgen',f=t==null?0:t/h*z/2;
    M={lijnen:[[P[0],P[1]],[P[1],P[2]],[P[0],P[4]],[P[1],P[4]],[P[2],P[4]],[P[3],P[0],v],[P[3],P[2],v],[P[3],P[4],v]],
      vlakken:rechtop?[[[[0,z/2,0],[z,z/2,0],P[4]],'r-snede']]:t!=null?[[[[f,f,t],[z-f,f,t],[z-f,z-f,t],[f,z-f,t]],'r-snede']]:[],letters:lab?[[[z/2,0,0],cm(z),0,28,'r-txt'],[[z,z/2,0],cm(z),42,16,'r-txt'],[[z*.5,z*.5,h*.2],cm(h),30,0,'r-txt']]:[]};
    if(lab)M.lijnen.push([[z/2,z/2,0],P[4],'r-hulp']);}
  return ruimte(M,naam,{B,H,m:62});
}
/* Links de figuur, rechts de doorsnede recht van voren. */
const naast=(links,items,alt,opt={})=>({svg:`<g transform="translate(0,40)">${links.svg}</g><line class="r-scheid" x1="340" y1="60" x2="340" y2="420"/>`+tekst(170,34,'de figuur','r-txt')+tekst(470,34,'de doorsnede plat','r-txt')+`<g transform="translate(345,40)">${vlak2D(items,{B:255,H:400,m:44,...opt})}</g>`,vb:'0 0 600 460',alt});
const LINKS={B:340,H:400};

/* ---------- 9. Tekenen op roosterpapier ---------- */
// Afspraak: het voorvlak op ware grootte; 2 cm naar achteren = 1 hokje naar rechts en 1 hokje omhoog. Eén hokje is 1 cm.
const RZ=38,RB=14,RH=12;
function roosterBeeld({W=RB,R=RH,z=RZ,p,lijnen=[],vlak=null,handle=null,naam='punt',alt,toon=null,extra=''}){
  const X=x=>14+x*z,Y=y=>12+(R-y)*z,pl=q=>typeof q==='string'?p[q]:q;let o='';
  for(let i=0;i<=W;i++)o+=`<line class="r-rooster" x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(R)}"/>`;for(let i=0;i<=R;i++)o+=`<line class="r-rooster" x1="${X(0)}" y1="${Y(i)}" x2="${X(W)}" y2="${Y(i)}"/>`;
  if(vlak)o+=`<polygon class="r-vlakvul" points="${vlak.map(q=>pl(q).map((v,i)=>f1(i?Y(v):X(v))).join(',')).join(' ')}"/>`;
  lijnen.forEach(([a,b,c])=>{const A=pl(a),B=pl(b);o+=`<line class="${c||'p-rib'}" x1="${f1(X(A[0]))}" y1="${f1(Y(A[1]))}" x2="${f1(X(B[0]))}" y2="${f1(Y(B[1]))}"/>`;});
  o+=extra;
  const D={A:[-13,20],B:[8,22],C:[22,24],D:[-14,-7],E:[-15,-3],F:[15,18],G:[14,-7],H:[-13,-8],M:[14,20],T:[0,-14]};
  (toon||Object.keys(p)).forEach(k=>{const q=p[k];o+=tekst(X(q[0])+D[k][0],Y(q[1])+D[k][1],k,'r-txt');});
  if(handle)o+=`<circle class="handle" data-k="p" cx="${X(handle[0])}" cy="${Y(handle[1])}" r="13" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-label="${naam}" aria-valuenow="${handle[0]}" aria-valuetext="${handle[0]} hokjes naar rechts, ${handle[1]} omhoog"/>`;
  return {svg:o,vb:`0 0 ${28+W*z} ${24+R*z}`,alt,venster:{x0:0,x1:W,y0:0,y1:R},omzet:(sx,sy)=>[(sx-14)/z,R-(sy-12)/z]};
}
function roosterBalk(l,b,h,x=1,y=1){const d=b/2;return {A:[x,y],B:[x+l,y],C:[x+l+d,y+d],D:[x+d,y+d],E:[x,y+h],F:[x+l,y+h],G:[x+l+d,y+h+d],H:[x+d,y+h+d]};}
const VOORVLAK=[['A','B'],['B','F'],['F','E'],['E','A']],VERB='p-rib verborgen';
const BALKAF=[...VOORVLAK,['B','C'],['C','G'],['F','G'],['G','H'],['E','H'],['A','D',VERB],['D','C',VERB],['D','H',VERB]];
const hok=n=>`${nl(n)} hokje${n===1?'':'s'}`;
function vTekenen(){
  if(Math.random()<.35)return vTekenPiramide();
  const kub=Math.random()<.2,b=kub?4:kies([2,4,6]),l=kub?4:rnd(3,7),h=kub?4:rnd(2,6),d=b/2,p=roosterBalk(l,b,h,rnd(1,2),1),wat=kub?'kubus':'balk';
  const deel=(x,y)=>[p.B[0]+x,p.B[1]+y];
  return {tag:'tekenen op roosterpapier',ask:kub?'Teken een kubus met ribben van 4 cm. Eén hokje is 1 cm. Het voorvlak ABFE staat er al.':`Teken een balk: ${l} cm lang, ${b} cm breed (naar achteren) en ${h} cm hoog. Eén hokje is 1 cm. Het voorvlak ABFE staat er al.`,big:`Maak de ${wat} ABCD.EFGH af.`,
    cap:['Tekenen op roosterpapier','Afspraak: 2 cm naar achteren teken je als 1 hokje naar rechts en 1 hokje omhoog.'],
    scene:fa=>roosterBeeld({p,alt:`${wat} op roosterpapier`,vlak:['A','B','F','E'],lijnen:fa>=3?BALKAF.map(([a,c,v])=>[a,c,fa===3?'p-rib':v]):fa===2?[...VOORVLAK,['B','C']]:VOORVLAK,toon:fa>=3?null:fa===2?['A','B','C','E','F']:['A','B','E','F']}),
    steps:[{t:'Hoe teken je ribbe BC?',tussen:true,type:'getal',hint:`BC is ${b} cm en loopt naar achteren. Bij 2 cm hoort 1 hokje naar rechts en 1 hokje omhoog.`,velden:[{l:'hokjes naar rechts',a:d},{l:'hokjes omhoog',a:d}],
        diagFn:w=>w[0]===b&&w[1]===b?'Dat is de echte lengte. Naar achteren teken je de helft van het aantal hokjes.':w[0]===b&&w[1]===0?'Een ribbe naar achteren loopt schuin: ook omhoog.':'',tip:`Deel ${b} door 2.`,uit:`${b} : 2 = ${d}. Dus ${hok(d)} naar rechts en ${hok(d)} omhoog.`},
      {t:'Sleep het punt naar hoekpunt C',type:'teken',hint:`Begin bij B. Ga ${hok(d)} naar rechts en ${hok(d)} omhoog. Met het toetsenbord: Tab naar het punt en dan de pijltjes.`,tk:{start:p.B.slice(),doel:p.C},
        beeld:q=>roosterBeeld({p,toon:['A','B','E','F'],alt:'Sleep het punt naar C',vlak:['A','B','F','E'],lijnen:[...VOORVLAK,['B',q,'r-tek']],handle:q,naam:'Hoekpunt C'}),
        fout:([x,y])=>{const q=deel(b,b);return x===q[0]&&y===q[1]?'Zo wordt BC te lang. Teken naar achteren de helft van het aantal hokjes.':y===p.B[1]?'BC loopt schuin naar achteren. Ga ook omhoog.':x===p.B[0]?'Dit punt ligt recht boven B. BC loopt schuin: ga ook naar rechts.':`Tel vanaf B: ${hok(d)} naar rechts en ${hok(d)} omhoog.`;},uit:`C ligt ${hok(d)} rechts van B en ${hok(d)} hoger.`},
      {t:'Sleep het punt van C naar hoekpunt G',type:'teken',hint:'Ribbe CG staat rechtop, net als BF. De twee ribben zijn even lang.',tk:{start:p.C.slice(),doel:p.G},
        beeld:q=>roosterBeeld({p,toon:['A','B','C','E','F'],alt:'Sleep het punt naar G',vlak:['A','B','F','E'],lijnen:[...VOORVLAK,['B','C'],['C',q,'r-tek'],['F',q,'r-tek']],handle:q,naam:'Hoekpunt G'}),
        fout:([x,y])=>x!==p.C[0]?'CG staat recht omhoog. Blijf recht boven C.':`CG is even lang als BF: ${hok(h)}. Tel vanaf C.`,uit:`G ligt ${hok(h)} recht boven C.`},
      {t:'Welk hoekpunt zie je in het echt niet?',type:'keuze',hint:'Kijk waar drie ribben samenkomen die achter de andere vlakken liggen.',opts:hussel([{t:'hoekpunt D',ok:true},{t:'hoekpunt H',f:'H ligt op het bovenvlak. Dat vlak zie je.'},{t:'hoekpunt C',f:'C ligt op het rechterzijvlak. Dat vlak zie je.'}]),uit:'D ligt achter de andere vlakken. De ribben AD, CD en DH stippel je.'}],
    res:`${wat}: ${b} cm naar achteren = ${hok(d)} schuin`};
}
function piramideRooster(l,h,x=2,y=1){const p={A:[x,y],B:[x+l,y],C:[x+l+2,y+2],D:[x+2,y+2],M:[x+l/2+1,y+1]};p.T=[p.M[0],p.M[1]+h];return p;}
const GRONDV=[['A','B'],['B','C'],['A','D',VERB],['D','C',VERB]],DIAG=[['A','C','r-hulp'],['B','D','r-hulp']];
function vTekenPiramide(){
  const l=kies([4,6,8]),h=rnd(4,8),p=piramideRooster(l,h,rnd(1,3)),af=[...GRONDV,['A','T'],['B','T'],['C','T'],['D','T',VERB]];
  return {tag:'tekenen op roosterpapier',ask:`Teken een piramide van ${h} cm hoog. De top T ligt recht boven het midden van het grondvlak. Het grondvlak ABCD van ${l} bij 4 cm staat er al. Eén hokje is 1 cm.`,big:'Zet de top T op de goede plek.',cap:['Tekenen op roosterpapier','Zoek eerst het midden van het grondvlak. Ga daarna recht omhoog.'],
    scene:fa=>roosterBeeld({p,alt:'Piramide op roosterpapier',lijnen:fa>=3?[...af,...DIAG,['M','T','r-hulp']]:fa>=1?[...GRONDV,...DIAG]:GRONDV,toon:fa>=3?null:fa===2?['A','B','C','D','M']:['A','B','C','D']}),
    steps:[{t:'Hoe vind je het midden van het grondvlak?',tussen:true,type:'keuze',hint:'Welke twee lijnen snijden elkaar precies in het midden van een rechthoek?',opts:hussel([{t:'teken de diagonalen AC en BD',ok:true},{t:'neem het midden van AB',f:'Dat punt ligt op de rand van het grondvlak, niet in het midden.'},{t:'neem hoekpunt D',f:'D is een hoek van het grondvlak.'}])},
      {t:'Sleep het punt naar het midden M',type:'teken',hint:'De diagonalen snijden elkaar in M. Met het toetsenbord: Tab naar het punt en dan de pijltjes.',tk:{start:p.A.slice(),doel:p.M},
        beeld:q=>roosterBeeld({p,toon:['A','B','C','D'],alt:'Sleep het punt naar het midden',lijnen:[...GRONDV,...DIAG],handle:q,naam:'Midden M'}),fout:()=>'Zoek het snijpunt van de stippellijnen AC en BD.',uit:'M is het snijpunt van AC en BD.'},
      {t:'Sleep het punt van M naar de top T',type:'teken',hint:`Ga recht omhoog, ${hok(h)}.`,tk:{start:p.M.slice(),doel:p.T},
        beeld:q=>roosterBeeld({p,toon:['A','B','C','D','M'],alt:'Sleep het punt naar de top',lijnen:[...GRONDV,...DIAG,['M',q,'r-hulp'],['A',q,'r-tek'],['B',q,'r-tek'],['C',q,'r-tek']],handle:q,naam:'Top T'}),
        fout:([x,y])=>x!==p.M[0]?'De top ligt recht boven M. Ga niet opzij.':y===p.A[1]+h?'Je telde vanaf de onderste lijn. Tel de hoogte vanaf M.':`Tel vanaf M: ${hok(h)} omhoog.`,uit:`T ligt ${hok(h)} recht boven M.`},
      {t:'Welke ribben stippel je?',type:'keuze',hint:'Eén hoekpunt ligt achteraan. Alle ribben naar dat punt zie je in het echt niet.',opts:hussel([{t:'AD, CD en DT',ok:true},{t:'AB, BC en BT',f:'Die ribben liggen aan de voorkant. Je ziet ze gewoon.'},{t:'BC, CD en CT',f:'CD is goed, maar BC en CT zie je gewoon.'}])}],
    res:`top ${hok(h)} recht boven M`};
}

/* ---------- 10. Uitslag van andere figuren ---------- */
const midT=(a,b,t,dx,dy,an)=>({t:[(a[0]+b[0])/2,(a[1]+b[1])/2,t,dx,dy,an]});
// Uitslag als lijst voor vlak2D. weg = 'boven' | 'laatste' | 'eerste' laat bij de balk één vlak weg. lab = {…} teksten bij de maten.
function netItems(k,m,lab={},weg=''){
  const o=[],re=(x,y,b,h)=>o.push({p:[[x,y],[x+b,y],[x+b,y+h],[x,y+h]]});
  if(k==='balk'){const {l,b,h}=m,x=weg==='eerste'?l:0;if(weg!=='eerste')re(0,0,l,h);re(l,0,b,h);re(l+b,0,l,h);if(weg!=='laatste')re(2*l+b,0,b,h);const u=l+b;re(u,-b,l,b);if(weg!=='boven')re(u,h,l,b);
    if(lab.l)o.push(midT([u,-b],[u+l,-b],lab.l,0,26));if(lab.b)o.push(midT([l,h],[l+b,h],lab.b,0,-10));if(lab.h)o.push(midT([x,0],[x,h],lab.h,-10,6,'end'));if(lab.strook)o.push({l:[[0,-.35*b],[2*l+2*b,-.35*b]],c:'r-maat'},{t:[l/2+b/3,-.35*b,lab.strook,0,26]});}
  if(k==='prisma'){const {a,b,h}=m,c=Math.hypot(a,b);re(0,0,a,h);re(a,0,b,h);re(a+b,0,c,h);o.push({p:[[0,h],[a,h],[a,h+b]]},{p:[[0,0],[a,0],[a,-b]]});
    if(lab.a)o.push(midT([0,0],[a,0],lab.a,0,-10));if(lab.b)o.push(midT([a,0],[a+b,0],lab.b,0,-10));if(lab.c)o.push(midT([a+b,0],[a+b+c,0],lab.c,0,-10));if(lab.h)o.push(midT([a+b+c,0],[a+b+c,h],lab.h,10,6,'start'));
    if(lab.strook)o.push({l:[[0,h/2],[a+b+c,h/2]],c:'r-maat'},{t:[(a+b+c)/2,h/2,lab.strook,0,-12]});}
  if(k==='piramide'){const {z,p}=m;re(0,0,z,z);o.push({p:[[0,0],[z,0],[z/2,-p]]},{p:[[0,z],[z,z],[z/2,z+p]]},{p:[[0,0],[0,z],[-p,z/2]]},{p:[[z,0],[z,z],[z+p,z/2]]});
    if(lab.z)o.push(midT([0,0],[z,0],lab.z,0,-10));if(lab.k)o.push(midT([z,z],[z/2,z+p],lab.k,14,-4,'start'));}
  if(k==='cilinder'){const {r,h}=m,w=2*Math.PI*r;re(0,0,w,h);o.push({r:[w/2,h+r,r]},{r:[w/2,-r,r]});
    if(lab.r)o.push({l:[[w/2,h+r],[w/2+r,h+r]],c:'r-maat'},{t:[w/2+r,h+r,lab.r,10,6,'start']});if(lab.h)o.push(midT([w,0],[w,h],lab.h,-10,6,'end'));if(lab.w)o.push({l:[[0,h/2],[w*(lab.h?.8:1),h/2]],c:'r-leeg'},{l:[[0,0],[w,0]],c:'r-maat'},{t:[w*.2,0,lab.w,0,28]});}
  if(k==='kegel'){const {r,R}=m,g=180*r/R;o.push({s:[0,0,R,270-g,270+g]},{r:[0,-R-r,r]});
    if(lab.r)o.push({l:[[0,-R-r],[r,-R-r]],c:'r-maat'},{t:[r,-R-r,lab.r,12,6,'start']});if(lab.R)o.push({t:[R*Math.cos((270+g)*Math.PI/180)/2,R*Math.sin((270+g)*Math.PI/180)/2,lab.R,g>75?0:16,g>75?-20:-10,g>75?'middle':'start']});
    if(lab.boog){const q=[...sectorPunten([0,0,R,270-g,270+g])].slice(1);for(let i=1;i<q.length;i++)o.push({l:[q[i-1],q[i]],c:'r-maat'});const e=(270-g*.62)*Math.PI/180;o.push({t:[R*Math.cos(e),R*Math.sin(e),lab.boog,-14,18,'end']});}}
  return o;
}
const uitslagBeeld=(k,m,lab,alt,weg)=>({svg:vlak2D(netItems(k,m,lab,weg)),vb:'0 0 560 460',alt});
const NETNAAM={balk:'balk',prisma:'driezijdig prisma',piramide:'vierzijdige piramide',cilinder:'cilinder',kegel:'kegel'};
const NETHINT={balk:'Tel de vlakken: zes rechthoeken.',prisma:'Er zijn twee gelijke driehoeken en drie rechthoeken.',piramide:'Er is één vierkant. De driehoeken klappen omhoog naar één punt.',cilinder:'Er zijn twee gelijke cirkels en één rechthoek.',kegel:'Er is één cirkel en een stuk van een grotere cirkel.'};
const NETNODIG={balk:'zes rechthoeken',prisma:'twee driehoeken en drie rechthoeken',piramide:'één vierkant en vier driehoeken',cilinder:'twee cirkels en één rechthoek',kegel:'één cirkel en een deel van een grotere cirkel'};
const RD=[[3,4,5],[4,3,5],[6,8,10],[8,6,10]];
function vUitslagAnders(){
  const k=kies(['balk','prisma','piramide','cilinder','kegel','vlak']);
  if(k==='vlak'){
    const l=rnd(6,9),b=rnd(2,3),h=rnd(4,5),weg=kies(['boven','laatste','eerste']),ok={boven:[l,b],laatste:[b,h],eerste:[l,h]}[weg],F=[[l,b],[b,h],[l,h]],m={l,b,h};
    return {tag:'uitslag van een balk',ask:`Van een doos (balk) van ${l} bij ${b} bij ${h} cm zie je een uitslag. Er ontbreekt nog één vlak.`,big:'Hoe groot is het vlak dat ontbreekt?',cap:['Uitslag van een balk','Een balk heeft drie paren gelijke vlakken. Welk vlak heeft nog geen partner?'],
      scene:fa=>uitslagBeeld('balk',m,{l:cm(l),b:cm(b),h:cm(h)},'Uitslag van een balk',fa>=2?'':weg),
      steps:[{t:'Hoeveel vlakken heeft een balk?',tussen:true,type:'getal',hint:'Boven en onder, voor en achter, links en rechts.',velden:[{l:'vlakken',a:6}],tip:'Tel in paren: 2 + 2 + 2.',uit:'Een balk heeft 6 vlakken. Er staan er 5.'},
        {t:'Welk vlak ontbreekt?',type:'keuze',hint:'Zoek bij elk vlak een gelijk vlak. Eén vlak blijft alleen over.',opts:hussel(F.map(f=>({t:`${f[0]} bij ${f[1]} cm`,ok:f===F.find(x=>x[0]===ok[0]&&x[1]===ok[1]),f:'Van dat vlak zijn er al twee.'})))}],
      res:`het vlak van ${ok[0]} bij ${ok[1]} cm`};}
  let m,vraag,a,geg,hint,uit,diag,lab,lab2,tip,opl='lengte';
  if(k==='balk'){const l=rnd(4,8),b=rnd(2,4),h=rnd(3,6);m={l,b,h};a=2*(l+b);lab={l:cm(l),b:cm(b),h:cm(h)};lab2={...lab,strook:cm(a)};lab2.l='';geg=`${l} cm lang, ${b} cm breed en ${h} cm hoog`;
    vraag='Hoe lang is de strook van vier rechthoeken naast elkaar?';hint=`De strook loopt één keer om de balk heen: ${l} + ${b} + ${l} + ${b}.`;uit=`${l} + ${b} + ${l} + ${b} = ${a} cm`;diag=[[l+b,'Dat is maar een half rondje om de balk.'],[2*(l+b)+h,'De hoogte telt niet mee in de lengte van de strook.']];tip='Tel vier zijden op: lengte, breedte, lengte, breedte.';}
  if(k==='prisma'){const [p,q,c]=kies(RD),h=c>8?rnd(6,9):rnd(3,6);m={a:p,b:q,h};a=p+q+c;lab={a:cm(p),b:cm(q),h:cm(h)};lab2={...lab,strook:cm(a)};geg=`${h} cm hoog. De twee korte zijden van de driehoek zijn ${p} en ${q} cm`;
    vraag='Hoe lang is de strook van drie rechthoeken naast elkaar?';hint=`De strook loopt één keer om de driehoek heen. Bereken eerst de schuine zijde: √(${p}² + ${q}²).`;uit=`De schuine zijde is √(${p}² + ${q}²) = ${c} cm. ${p} + ${q} + ${c} = ${a} cm`;diag=[[p+q,'Vergeet de rechthoek bij de schuine zijde niet.'],[2*(p+q),'De derde rechthoek hoort bij de schuine zijde. Die bereken je met Pythagoras.']];tip='Tel de drie zijden van de driehoek op.';}
  if(k==='piramide'){const z=2*rnd(2,4),rib=z+rnd(1,4),p=Math.sqrt(rib*rib-z*z/4);m={z,p};a=8*rib;lab={z:cm(z),k:cm(rib)};lab2=lab;geg=`gemaakt van een vierkant van ${z} bij ${z} cm. De schuine ribben zijn ${rib} cm`;
    vraag='Hoe lang is de rand van de hele uitslag?';opl='rand';hint='Loop met je vinger langs de buitenkant. Je komt alleen langs schuine ribben. Hoeveel?';uit=`8 × ${rib} = ${a} cm`;diag=[[4*rib,'Elke driehoek heeft twee schuine zijden aan de buitenkant.'],[8*rib+4*z,'De zijden van het vierkant liggen binnenin. Die tellen niet mee.'],[4*rib+4*z,'De zijden van het vierkant liggen binnenin. Tel alleen de buitenkant.']];tip='Tel de zijden aan de buitenkant.';}
  if(k==='cilinder'){const r=rnd(2,5),h=rnd(4,9);m={r,h};a=2*Math.PI*r;lab={r:`${r} cm`,h:cm(h),w:'?'};lab2={...lab,w:'≈ '+cm(a)};geg=`${h} cm hoog. De straal van de cirkels is ${r} cm`;
    vraag='Hoe lang is de rechthoek? Rond af op één decimaal.';hint=`De rechthoek past precies één keer om de cirkel. Bereken dus de omtrek van de cirkel: π × diameter = π × ${2*r}.`;uit=`π × ${2*r} ≈ ${rondaf(a)} cm`;diag=[[Math.PI*r,'Gebruik de diameter. Die is twee keer de straal.',.06],[Math.PI*r*r,'Dat is de oppervlakte van de cirkel. Je hebt de omtrek nodig.',.06],[2*r,'Dat is de diameter. Hoe lang is de rand van de cirkel?']];tip='Bereken de omtrek van de cirkel.';}
  if(k==='kegel'){const r=rnd(2,4),R=r*2+rnd(1,5);m={r,R};a=2*Math.PI*r;lab={r:`${r} cm`,R:cm(R),boog:'?'};lab2={...lab,boog:'≈ '+cm(a)};geg=`gemaakt van een cirkel met een straal van ${r} cm en een deel van een cirkel met een straal van ${R} cm`;
    vraag='Hoe lang is de ronde rand van het grote stuk? Rond af op één decimaal.';opl='ronde rand';hint=`Die rand zit straks precies om de kleine cirkel. Bereken de omtrek van de kleine cirkel: π × ${2*r}.`;uit=`π × ${2*r} ≈ ${rondaf(a)} cm`;diag=[[2*Math.PI*R,'Dat is een hele grote cirkel. Je hebt maar een deel ervan.',.06],[Math.PI*r,'Gebruik de diameter. Die is twee keer de straal.',.06],[Math.PI*r*r,'Dat is de oppervlakte van de kleine cirkel. Je hebt de omtrek nodig.',.06]];tip='Bereken de omtrek van de kleine cirkel.';}
  diag=diag.filter(d=>Math.abs(d[0]-a)>.1);const rondF=k==='cilinder'||k==='kegel';
  const anderen=hussel(Object.keys(NETNAAM).filter(x=>x!==k)).slice(0,2);
  return {tag:'uitslag',ask:`Je ziet een uitslag. De figuur is ${geg}.`,big:vraag,cap:['Uitslag','Vouw in gedachten: welke randen komen tegen elkaar?'],
    scene:fa=>uitslagBeeld(k,m,fa>=2?lab2:lab,fa>=1?`Uitslag van een ${NETNAAM[k]}`:'Een uitslag'),
    steps:[{t:'Welke figuur vouw je hiervan?',type:'keuze',hint:NETHINT[k],opts:hussel([{t:`een ${NETNAAM[k]}`,ok:true},...anderen.map(x=>({t:`een ${NETNAAM[x]}`,f:`Voor een ${NETNAAM[x]} heb je ${NETNODIG[x]} nodig.`}))])},
      {t:vraag.replace(/\?.*/,'?'),type:'getal',hint,tip,velden:[{l:`${opl} (cm)`,a,tol:rondF?.051:.005,toon:rondaf(a)}],diag,uit}],
    res:`${NETNAAM[k]}: ${uit}`};
}

/* ---------- 11. Doorsnede op ware grootte ---------- */
const VORM={vierkant:'een vierkant',rechthoek:'een rechthoek',cirkel:'een cirkel',driehoek:'een driehoek',ovaal:'een ovaal',par:'een parallellogram met scheve hoeken'};
function snedeItems(soort,b,h,lab={}){
  const o=[],c='r-snede';
  if(soort==='cirkel'){o.push({r:[0,0,b/2],c},{l:[[-b/2,0],[b/2,0]],c:'r-maat'});if(lab.b)o.push({t:[0,0,lab.b,0,-12],c:'r-groot'});return o;}
  if(soort==='driehoek'){o.push({p:[[0,0],[b,0],[b/2,h]],c});if(lab.hl)o.push({l:[[b/2,0],[b/2,h]]},{t:[b/2,h*.1,lab.hl,6,0,'start'],c:'r-groot'});if(lab.s)o.push({t:[b*.75,h/2,lab.s,8,-4,'start'],c:'r-groot'});}
  else if(soort==='rechte driehoek'){o.push({p:[[0,0],[b,0],[0,h]],c});if(lab.hl)o.push({t:[0,h/2,lab.hl,-8,6,'end'],c:'r-groot'});}
  else{o.push({p:[[0,0],[b,0],[b,h],[0,h]],c});if(lab.hl)o.push({t:[b,h/2,lab.hl,-10,6,'end'],c:'r-groot'});}
  if(lab.b)o.push({t:[b/2,0,lab.b,0,32],c:'r-groot'});return o;
}
function vDoorsnede(){
  const w=kies(['evenwijdig','evenwijdig','top','balk','as']);
  const opt=(ok,...f)=>hussel([{t:VORM[ok],ok:true},...f.map(([k,t])=>({t:VORM[k],f:t}))]),scheef='In de tekening lijkt het vlak scheef. Kijk er in gedachten recht op.';
  if(w==='evenwijdig'){
    const k=kies(['piramide','kegel']),h=kies([8,12]),deel=kies([[1,2],[1,4],[3,4]]),boven=h*deel[0]/deel[1],t=h-boven,z=k==='piramide'?kies([4,8,12]):kies([8,12,16]),a=z*boven/h,m=k==='piramide'?{z,h}:{r:z/2,h},wat=k==='piramide'?'zijde':'diameter';
    const vorm=k==='piramide'?'vierkant':'cirkel',links=()=>maatFiguur(k,m,{t,rond:'d',...LINKS});
    return {tag:'doorsnede',ask:k==='piramide'?`Een piramide is ${h} cm hoog. Het grondvlak is een vierkant van ${z} bij ${z} cm. Je snijdt hem ${t} cm boven het grondvlak door. De snede is evenwijdig aan het grondvlak.`:`Een kegel is ${h} cm hoog. De diameter van het grondvlak is ${z} cm. Je snijdt hem ${t} cm boven het grondvlak door. De snede is evenwijdig aan het grondvlak.`,big:`Welke vorm heeft de doorsnede en hoe groot is de ${wat}?`,cap:['Doorsnede','Een doorsnede is het vlak dat je ziet als je de figuur doorsnijdt.'],
      scene:fa=>fa<1?maatFiguur(k,m,{t,rond:'d',alt:`${k} met doorsnede`}):naast(links(),snedeItems(vorm,a,a,{b:fa>=3?cm(a):'?'}),`${k} met doorsnede`,{s:150/z}),
      steps:[{t:'Vorm van de doorsnede',type:'keuze',hint:'De snede is evenwijdig aan het grondvlak. Dan heeft hij dezelfde vorm als het grondvlak.',opts:k==='piramide'?opt('vierkant',['driehoek','Dat krijg je als je rechtop snijdt, door de top.'],['par',scheef]):opt('cirkel',['driehoek','Dat krijg je als je rechtop snijdt, door de top.'],['ovaal',scheef])},
        {t:'Hoeveel cm zit er boven de snede?',tussen:true,type:'getal',hint:`De hele hoogte is ${h} cm. Onder de snede zit ${t} cm.`,tip:`Doe ${h} − ${t}.`,velden:[{l:'boven de snede (cm)',a:boven}],uit:`${h} − ${t} = ${boven} cm. Dat is ${deel[0]}/${deel[1]} deel van de hoogte.`},
        {t:`Bereken de ${wat}`,type:'getal',hint:`Het stuk boven de snede is ${boven} van de ${h} cm hoog: ${deel[0]}/${deel[1]} deel. De ${wat} is dan ook ${deel[0]}/${deel[1]} deel van ${z}.`,tip:`Neem ${deel[0]}/${deel[1]} deel van ${z}.`,velden:[{l:`${wat} (cm)`,a}],diag:[[z,`Dat is de ${wat} van het grondvlak. Hoger in de figuur is de doorsnede kleiner.`],[z*t/h,'Je rekende met het stuk onder de snede. Reken met het stuk erboven.']].filter(d=>Math.abs(d[0]-a)>.01),uit:`${deel[0]}/${deel[1]} × ${z} = ${nl(a)} cm`}],
      res:`${VORM[vorm]}, ${wat} ${nl(a)} cm`};}
  if(w==='top'){
    const k=kies(['piramide','kegel']),z=2*rnd(2,6),h=rnd(4,12),a=Math.hypot(z/2,h),m=k==='piramide'?{z,h}:{r:z/2,h};
    return {tag:'doorsnede',ask:k==='piramide'?`Een piramide is ${h} cm hoog. Het grondvlak is een vierkant van ${z} bij ${z} cm. Je snijdt hem rechtop doormidden: door de top en evenwijdig aan de voorkant.`:`Een kegel is ${h} cm hoog. De diameter van het grondvlak is ${z} cm. Je snijdt hem rechtop doormidden, door de top.`,big:'Hoe lang zijn de schuine zijden van de doorsnede? Rond af op één decimaal.',cap:['Doorsnede op ware grootte','Teken de doorsnede plat. Dan kun je erin rekenen.'],
      scene:fa=>fa<1?maatFiguur(k,m,{rechtop:true,rond:'d',alt:`${k} met doorsnede`}):naast(maatFiguur(k,m,{rechtop:true,rond:'d',...LINKS}),snedeItems('driehoek',z,h,{b:cm(z),hl:cm(h),s:fa>=3?'≈ '+rondaf(a):'?'}),`${k} met doorsnede`),
      steps:[{t:'Vorm van de doorsnede',type:'keuze',hint:'De snede gaat door de top en staat rechtop.',opts:opt('driehoek',['rechthoek','Bovenaan komt de figuur uit in één punt.'],k==='piramide'?['vierkant','Dat krijg je als je evenwijdig aan het grondvlak snijdt.']:['cirkel','Dat krijg je als je evenwijdig aan het grondvlak snijdt.'])},
        {t:'Hoe lang is de helft van de onderkant?',tussen:true,type:'getal',hint:'De hoogtelijn deelt de driehoek in twee gelijke rechthoekige driehoeken.',tip:`Neem de helft van ${z}.`,velden:[{l:'helft (cm)',a:z/2}],uit:`${z} : 2 = ${z/2} cm`},
        {t:'Bereken de schuine zijde',type:'getal',hint:`Gebruik Pythagoras in de helft van de driehoek: √(${z/2}² + ${h}²).`,tip:`Bereken √(${z/2}² + ${h}²).`,velden:[{l:'schuine zijde (cm)',a,tol:.051,toon:rondaf(a)}],diag:[[Math.hypot(z,h),'Gebruik de helft van de onderkant. De hoogtelijn staat in het midden.',.06],[z/2+h,'Tel de zijden niet op. Gebruik Pythagoras.'],[h,'Dat is de hoogte. De schuine zijde is langer.']].filter(d=>Math.abs(d[0]-a)>.12),uit:`√(${z/2}² + ${h}²) ≈ ${rondaf(a)} cm`}],
      res:`schuine zijde ≈ ${rondaf(a)} cm`};}
  if(w==='as'){
    const r=rnd(2,6),h=rnd(4,12)+(Math.random()<.5?0:1),m={r,h},H=h===2*r?h+1:h;m.h=H;
    return {tag:'doorsnede',ask:`Een cilinder is ${H} cm hoog. De straal van het grondvlak is ${r} cm. Je snijdt hem rechtop doormidden, door het midden van de cirkels.`,big:'Welke vorm heeft de doorsnede en hoe groot is hij?',cap:['Doorsnede op ware grootte','Kijk in gedachten recht op het vlak dat je hebt gesneden.'],
      scene:fa=>fa<1?maatFiguur('cilinder',m,{rechtop:true,alt:'cilinder met doorsnede'}):naast(maatFiguur('cilinder',m,{rechtop:true,...LINKS}),snedeItems('rechthoek',2*r,H,{b:fa>=2?cm(2*r):'?',hl:fa>=2?cm(H):'?'}),'cilinder met doorsnede'),
      steps:[{t:'Vorm van de doorsnede',type:'keuze',hint:'De snede gaat recht naar beneden. Kijk naar de vier randen.',opts:opt('rechthoek',['cirkel','Dat krijg je als je evenwijdig aan het grondvlak snijdt.'],['ovaal','De randen van deze doorsnede zijn recht.'])},
        {t:'Maten van de doorsnede',type:'getal',hint:'De breedte loopt van rand tot rand door het midden van de cirkel. Dat is de diameter.',tip:'De breedte is twee keer de straal.',velden:[{l:'breedte (cm)',a:2*r},{l:'hoogte (cm)',a:H}],diagFn:x=>x[0]===r?'Je hebt de straal gebruikt. De snede loopt van rand tot rand.':x[0]===H&&x[1]===2*r?'Je hebt breedte en hoogte verwisseld.':'',uit:`breedte 2 × ${r} = ${2*r} cm, hoogte ${H} cm`}],
      res:`rechthoek van ${2*r} bij ${H} cm`};}
  const l=rnd(6,9),b=rnd(4,6),h=rnd(3,6),p=rnd(2,l-2),q=rnd(2,b-2),a=Math.hypot(p,q),P=[[l-p,0,0],[l,q,0],[l,q,h],[l-p,0,h]],mod=()=>{const M=balkModel(l,b,h);M.vlakken=[[P,'r-snede']];M.letters.push([P[0],'K',-4,24],[P[1],'L',12,26],[P[2],'M',13,22],[P[3],'N',-6,-10]);return M;};
  return {tag:'doorsnede',ask:`Balk ABCD.EFGH is ${h} cm hoog. Je snijdt er rechtop een hoek af. KB = ${p} cm en BL = ${q} cm. De doorsnede is KLMN.`,big:'Bereken de breedte KL van de doorsnede. Rond af op één decimaal.',cap:['Doorsnede op ware grootte','Teken de doorsnede plat. Zoek van elke zijde de echte lengte.'],
    scene:fa=>fa<1?ruimte(mod(),'Balk met doorsnede KLMN'):naast(ruimte(mod(),'Balk met doorsnede KLMN',{...LINKS,m:44}),snedeItems('rechthoek',a,h,{b:fa>=2?`KL ≈ ${rondaf(a)}`:'KL = ?',hl:h>=3?cm(h):''}),'Balk met doorsnede KLMN'),
    steps:[{t:'Vorm van de doorsnede',type:'keuze',hint:'De ribben KN en LM staan rechtop op het grondvlak.',opts:opt('rechthoek',['par',scheef],['driehoek','Tel de hoekpunten: K, L, M en N.'])},
      {t:'Bereken KL',type:'getal',hint:`Driehoek KBL ligt in het grondvlak en heeft een rechte hoek bij B: KL = √(${p}² + ${q}²).`,tip:`Bereken √(${p}² + ${q}²).`,velden:[{l:'KL (cm)',a,tol:.051,toon:rondaf(a)}],diag:[[p+q,'Tel de zijden niet op. Gebruik Pythagoras.'],[p*p+q*q,'Neem nog de wortel.']],uit:`√(${p}² + ${q}²) ≈ ${rondaf(a)} cm`}],
    res:`rechthoek van ${rondaf(a)} bij ${h} cm`};
}

/* ---------- 12. Doorsnede van een landschap ---------- */
// d = {n, stap, basis, steil:'links'|'rechts', dal}. Lijn A–B loopt van x = 40 tot 520. De k-de lijn snijdt A–B in l en r.
function landSnij(d,k){const rx=215-k*(185/d.n),s=(d.steil==='rechts'?1:-1)*(d.n===4?30:24)*k,cx=280+(d.steil==='rechts'?-12:12)+s;return {l:cx-rx,r:cx+rx,cx,rx};}
const landHoogte=(d,k)=>d.basis+(d.dal?d.n-1-k:k)*d.stap;
function landPunten(d){const L=[],R=[],e=d.dal?1:-1;for(let k=0;k<d.n;k++){const s=landSnij(d,k);L.push([s.l,landHoogte(d,k)]);R.unshift([s.r,landHoogte(d,k)]);}
  const top=landSnij(d,d.n-1);return [[40,landHoogte(d,0)+e*.45*d.stap],...L,[top.cx,landHoogte(d,d.n-1)-e*.5*d.stap],...R,[520,landHoogte(d,0)+e*.45*d.stap]];}
// vloeiende lijn door de punten (monotoon: geen extra bulten)
function vloeiend(p){const n=p.length,h=[],m=[];for(let i=0;i<n-1;i++)h.push((p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]));m.push(h[0]);for(let i=1;i<n-1;i++)m.push(h[i-1]*h[i]<=0?0:2/(1/h[i-1]+1/h[i]));m.push(h[n-2]);
  let o=`M${f1(p[0][0])} ${f1(p[0][1])}`;for(let i=0;i<n-1;i++){const d=(p[i+1][0]-p[i][0])/3;o+=`C${f1(p[i][0]+d)} ${f1(p[i][1]+d*m[i])} ${f1(p[i+1][0]-d)} ${f1(p[i+1][1]-d*m[i+1])} ${f1(p[i+1][0])} ${f1(p[i+1][1])}`;}return o;}
function landKaart(d,punten=[]){
  const cy=112;let o='';for(let k=0;k<d.n;k++){const s=landSnij(d,k);o+=`<ellipse class="r-hl" cx="${f1(s.cx)}" cy="${cy}" rx="${f1(s.rx)}" ry="${f1(98-k*(80/d.n))}"/>`;}
  o+=`<line class="r-maat" x1="40" y1="${cy}" x2="520" y2="${cy}"/>`+tekst(24,cy+7,'A','r-txt')+tekst(537,cy+7,'B','r-txt');
  for(let k=0;k<d.n;k++){const s=landSnij(d,k);o+=tekst(d.steil==='rechts'?s.l:s.r,cy-9,String(landHoogte(d,k)),'r-klein');}
  punten.forEach(([x,t])=>o+=`<circle class="r-pt" cx="${f1(x)}" cy="${cy}" r="7"/>`+tekst(x,cy+27,t,'r-txt'));return o;
}
// Het profiel in een vak: x van 40..520 naar ox..ox+b, hoogte naar oy (onder) en oy−h (boven).
function profielPad(d,ox,oy,b,h){const q=landPunten(d),lo=d.basis-d.stap,hi=d.basis+d.n*d.stap,X=x=>ox+(x-40)/480*b,Y=z=>oy-(z-lo)/(hi-lo)*h;return {X,Y,pad:vloeiend(q.map(([x,z])=>[X(x),Y(z)])),dicht:` L${f1(ox+b)} ${oy} L${ox} ${oy} Z`};}
function landVraagBeeld(d,opties,punten,alt){let o=landKaart(d,punten);
  opties.forEach((e,i)=>{const x=20+i*180,p=profielPad(e,x+4,400,152,120);o+=`<rect class="r-vak" x="${x}" y="262" width="160" height="140"/><path class="r-land" d="${p.pad+p.dicht}"/>`+tekst(x+14,278+3,'A','r-klein')+tekst(x+146,281,'B','r-klein')+tekst(x+80,430,`profiel ${i+1}`,'r-txt');});
  return {svg:o,vb:'0 0 560 450',alt};}
function landUitwerking(d,punten,alt,lijnen=true){let o='';const p=profielPad(d,40,440,480,190);
  for(let k=0;k<d.n;k++){const z=d.basis+k*d.stap;o+=`<line class="r-rooster" x1="40" y1="${f1(p.Y(z))}" x2="520" y2="${f1(p.Y(z))}"/>`;}
  o+=`<path class="r-land" d="${p.pad+p.dicht}"/>`;
  if(lijnen)for(let k=0;k<d.n;k++){const s=landSnij(d,k);[s.l,s.r].forEach(x=>o+=`<line class="r-hulp" x1="${f1(x)}" y1="112" x2="${f1(x)}" y2="${f1(p.Y(landHoogte(d,k)))}"/><circle class="r-pt" cx="${f1(x)}" cy="${f1(p.Y(landHoogte(d,k)))}" r="4.5"/>`);}
  for(let k=0;k<d.n;k++){const z=d.basis+k*d.stap;o+=tekst(36,p.Y(z)+5,String(z),'r-klein','end');}
  return {svg:landKaart(d,punten)+o,vb:'0 0 560 450',alt};}
function vLandschap(){
  const dal=Math.random()<.35,n=rnd(4,5),stap=kies([5,10,20]),basis=stap*rnd(1,4),steil=kies(['links','rechts']),d={n,stap,basis,steil,dal},om=steil==='links'?'rechts':'links';
  const fout=hussel([{e:{...d,steil:om},f:`Kijk waar de lijnen dicht bij elkaar liggen: daar is het steil. Dat is hier ${steil==='links'?'bij A':'bij B'}.`},{e:{...d,dal:!dal},f:dal?'Kijk naar de getallen: naar binnen toe worden ze kleiner. Het landschap gaat omlaag.':'Kijk naar de getallen: naar binnen toe worden ze groter. Het landschap gaat omhoog.'}]);
  const opties=hussel([{e:d,ok:true},...fout]);let k1=rnd(0,n-1),k2;do k2=rnd(0,n-1);while(k2===k1);
  const h1=landHoogte(d,k1),h2=landHoogte(d,k2),v=Math.abs(h1-h2),pt=[[landSnij(d,k1).l,'P'],[landSnij(d,k2).r,'Q']],alt=`Kaart met hoogtelijnen en lijn A–B`;
  return {tag:'doorsnede landschap',ask:'Je ziet een kaart met hoogtelijnen. De hoogtes zijn in meters. Je snijdt het landschap recht naar beneden door langs de lijn AB.',big:'Welk profiel hoort bij de doorsnede? En hoeveel hoogteverschil is er tussen P en Q?',cap:['Doorsnede van een landschap','Een profiel is het landschap van opzij gezien.'],
    scene:fa=>fa>=1?landUitwerking(d,pt,'Kaart met daaronder het profiel'):landVraagBeeld(d,opties.map(o=>o.e),pt,alt),
    steps:[{t:'Kies het profiel',type:'keuze',hint:'Kijk eerst of de getallen naar binnen toe groter of kleiner worden. Kijk daarna aan welke kant de lijnen dicht bij elkaar liggen.',opts:opties.map((o,i)=>({t:`profiel ${i+1}`,ok:!!o.ok,f:o.f||''}))},
      {t:'Hoogteverschil tussen P en Q',type:'getal',hint:`Lees de hoogte van P en van Q af. Trek de kleinste van de grootste af.`,tip:'Lees bij elk punt het getal van de hoogtelijn af.',velden:[{l:'hoogteverschil (m)',a:v}],diag:[[Math.abs(k1-k2),`Je telde de lijnen. Tussen twee lijnen zit ${stap} m.`],[h1+h2,'Trek de hoogtes van elkaar af.'],[h1,'Dat is de hoogte van P. Je zoekt het verschil met Q.'],[h2,'Dat is de hoogte van Q. Je zoekt het verschil met P.']].filter(x=>x[0]!==v),uit:`P: ${h1} m, Q: ${h2} m. ${Math.max(h1,h2)} − ${Math.min(h1,h2)} = ${v} m`}],
    res:`profiel ${opties.findIndex(o=>o.ok)+1}, verschil ${v} m`};
}

/* ---------- 13. Inhoud ---------- */
const INH={balk:m=>m.l*m.b*m.h,prisma:m=>m.a*m.b/2*m.h,piramide:m=>m.z*m.z*m.h/3,cilinder:m=>Math.PI*m.r*m.r*m.h,kegel:m=>Math.PI*m.r*m.r*m.h/3};
// π-knop en 3,14 zijn allebei goed, afgerond op één decimaal.
const metPi=(l,a)=>({l,a,toon:rondaf(a),check:t=>{const w=getal(t);return w!=null&&[a,a/Math.PI*3.14].some(x=>Math.abs(w-x)<=.0501);}});
function vInhoud(){
  const k=kies(['prisma','cilinder','piramide','kegel']),punt=k==='piramide'||k==='kegel',rond=k==='cilinder'||k==='kegel',h=rnd(4,12),r=rnd(2,6),viaD=rond&&Math.random()<.4;
  let m,G,gsom,geg;
  if(k==='prisma'){const [a,b]=kies([[4,3],[5,4],[6,3],[6,5],[7,4],[8,5],[5,3]]);m={a,b,h};G=a*b/2;gsom=`0,5 × ${a} × ${b}`;geg=`Het grondvlak van dit prisma is een rechthoekige driehoek. De rechthoekszijden zijn ${a} en ${b} cm. Het prisma is ${h} cm hoog.`;}
  else if(k==='piramide'){const z=rnd(3,9);m={z,h};G=z*z;gsom=`${z} × ${z}`;geg=`Het grondvlak van deze piramide is een vierkant van ${z} bij ${z} cm. De piramide is ${h} cm hoog.`;}
  else{m={r,h};G=Math.PI*r*r;gsom=`π × ${r} × ${r}`;geg=`Deze ${k} is ${h} cm hoog. ${viaD?`De diameter van het grondvlak is ${2*r} cm.`:`De straal van het grondvlak is ${r} cm.`}`;}
  const I=INH[k](m),is=Math.abs(I-Math.round(I*10)/10)<1e-9?'=':'≈',deel=punt?'1/3 × ':'',goed=punt?'1/3 × oppervlakte grondvlak × hoogte':'oppervlakte grondvlak × hoogte',veld=(l,a)=>rond?metPi(l,a):{l,a,tol:.051,toon:rondaf(a)};
  const diag=[punt?[I*3,'Een figuur met een top is 1/3 van de figuur zonder top. Deel nog door 3.']:[I/3,'Alleen bij een figuur met een top neem je 1/3.'],...(rond?[[I*4,'Je rekende met de diameter. Neem eerst de straal: de helft.'],[2*Math.PI*r*h/(punt?3:1),'Je gebruikte de omtrek van de cirkel. Je hebt de oppervlakte nodig: π × straal × straal.']]:k==='prisma'?[[I*2,'Het grondvlak is een driehoek. Neem de helft van lengte × breedte.']]:[[I*3/2,'Bij een piramide deel je door 3, niet door 2.']])].map(d=>[d[0],d[1],Math.max(.06,d[0]*.0006)]).filter(d=>Math.abs(d[0]-I)>.2);
  return {tag:'inhoud',ask:geg,big:'Bereken de inhoud. Rond af op één decimaal.',cap:['Inhoud',punt?'Deze figuur loopt naar een top. Hij is kleiner dan de figuur met rechte zijkanten.':'De figuur is van onder tot boven even breed.'],
    scene:()=>maatFiguur(k,m,{rond:viaD?'d':'r',alt:`${k} met maten`}),
    steps:[{t:'Welke regel past erbij?',tussen:true,type:'keuze',hint:'Loopt de figuur naar een top? Dan past hij drie keer in de figuur met rechte zijkanten.',opts:hussel([{t:'oppervlakte grondvlak × hoogte',ok:!punt,f:'Deze figuur loopt naar een top. Hij is kleiner.'},{t:'1/3 × oppervlakte grondvlak × hoogte',ok:punt,f:'Dat is de regel voor een figuur met een top.'},{t:'omtrek grondvlak × hoogte',f:'Dan bereken je de oppervlakte van de zijkant. Voor de inhoud heb je de oppervlakte van het grondvlak nodig.'}])},
      {t:'Oppervlakte van het grondvlak',tussen:true,type:'getal',hint:k==='prisma'?'Driehoek: 0,5 × zijde × hoogte.':k==='piramide'?'Vierkant: zijde × zijde.':`Cirkel: π × straal × straal.${viaD?` De straal is de helft van ${2*r}.`:''}`,tip:`Bereken ${gsom}.`,velden:[veld('grondvlak (cm²)',G)],diag:(rond?[[G*4,'Dat is met de diameter. Neem de straal.',.2],[2*Math.PI*r,'Dat is de omtrek. Bereken π × straal × straal.',.06]]:k==='prisma'?[[G*2,'Neem nog de helft: het grondvlak is een driehoek.']]:[[4*m.z,'Dat is de omtrek van het vierkant.']]).filter(d=>Math.abs(d[0]-G)>.2),uit:`${gsom} ${rond?'≈':'='} ${rondaf(G)} cm²`},
      {t:'Inhoud',type:'getal',hint:`Inhoud = ${goed}. Rond pas op het eind af.`,tip:`Bereken ${deel}${gsom} × ${h}.`,velden:[veld('inhoud (cm³)',I)],diag,uit:`${deel}${gsom} × ${h} ${is} ${rondaf(I)} cm³`}],
    res:`${deel}${gsom} × ${h} ${is} ${rondaf(I)} cm³`};
}

/* ---------- Leerpad ---------- */
// Elke rekenstap krijgt een tip bij een fout antwoord; zonder eigen tip is dat de hint.
const metTip=f=>()=>{const v=f();v.steps.forEach(s=>{if(s.type==='getal'&&!s.tip)s.tip=s.hint;});return v;};
const LEVELS=[
  {id:1,title:'Ruimtefiguren',ex:'prisma · piramide · cilinder · kegel · bol',desc:'Herken de figuur en tel hoekpunten, ribben en zijvlakken.',maak:vNamen},
  {id:2,title:'Uitslag van een kubus',ex:'vouwt het, of niet?',desc:'Beslis of zes vierkanten een kubus vouwen.',maak:vUitslag},
  {id:3,title:'Aanzichten',ex:'voor · rechts · boven',desc:'Kies het juiste aanzicht van een bouwsel van blokjes.',maak:vAanzicht},
  {id:4,title:'Perspectief',ex:'horizon · verdwijnpunt',desc:'Vind het verdwijnpunt en ken de regels van perspectief.',maak:vPerspectief},
  {id:5,title:'Diagonaalvlak',ex:'rechthoek: diagonaal × ribbe',desc:'Bereken de oppervlakte van een diagonaalvlak in een balk.',maak:vDiagonaalvlak},
  {id:6,title:'Coördinaten in de ruimte',ex:'(x, y, z)',desc:'Geef de coördinaten van een hoekpunt of een midden.',maak:vCoordinaten},
  {id:7,title:'Hoogtelijnen',ex:'dicht bij elkaar = steil',desc:'Lees hoogtes af op een kaart met hoogtelijnen.',maak:vHoogtelijnen},
  {id:9,title:'Tekenen op roosterpapier',ex:'2 cm naar achteren = 1 hokje schuin',desc:'Maak een balk, kubus of piramide af op roosterpapier.',maak:vTekenen},
  {id:10,title:'Uitslag van andere figuren',ex:'balk · prisma · piramide · cilinder · kegel',desc:'Herken de figuur en bereken een lengte in de uitslag.',maak:vUitslagAnders},
  {id:11,title:'Doorsnede op ware grootte',ex:'vorm + echte lengtes',desc:'Bepaal de vorm van een doorsnede en bereken een zijde.',maak:vDoorsnede},
  {id:12,title:'Doorsnede van een landschap',ex:'kaart → profiel',desc:'Kies het profiel bij een lijn op de kaart.',maak:vLandschap},
  {id:13,title:'Inhoud',ex:'grondvlak × hoogte, met top: 1/3',desc:'Bereken de inhoud van een prisma, cilinder, piramide of kegel.',maak:vInhoud},
  {id:8,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vNamen,vUitslag,vAanzicht,vPerspectief,vDiagonaalvlak,vCoordinaten,vHoogtelijnen,vTekenen,vUitslagAnders,vDoorsnede,vLandschap,vInhoud])()}];
LEVELS.forEach(l=>{l.maak=metTip(l.maak);});

const startBeeld=()=>ruimte(balkModel(6,4,4,{vlak:[0,2,6,4]}),'Balk ABCD.EFGH met diagonaalvlak ACGE');

/* ---------- Vrij proberen ---------- */
const VFIG={balk:[['l','lengte',10],['b','breedte',10],['h','hoogte',10]],prisma:[['a','zijde 1',8],['c','zijde 2',8],['h','hoogte',10]],piramide:[['z','zijde',10],['h','hoogte',10]],cilinder:[['r','straal',6],['h','hoogte',10]],kegel:[['r','straal',6],['h','hoogte',10]]};
const VBEELD={figuur:'Figuur',rooster:'Roosterpapier',uitslag:'Uitslag',snede:'Doorsnede'};
let V=Object.assign({fig:'balk',l:6,b:4,h:4,vlak:false,ass:false,a:5,c:4,z:6,r:3,t:2,beeld:'figuur'},lees('vrij',{}));
if(!VFIG[V.fig])V.fig='balk';if(!VBEELD[V.beeld]||(V.beeld==='rooster'&&V.fig!=='balk'))V.beeld='figuur';
const vrijMaat=()=>V.fig==='balk'?{l:V.l,b:V.b,h:V.h}:V.fig==='prisma'?{a:V.a,b:V.c,h:V.h}:V.fig==='piramide'?{z:V.z,h:V.h}:{r:V.r,h:V.h};
function renderVrij(){
  V.t=Math.min(V.t,V.h);const figuur=V.beeld==='figuur';
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies een figuur en verander de maten. Kies daarna wat je wilt zien: de figuur, de uitslag of een doorsnede. De balk kun je ook op roosterpapier zien. Bij de balk kun je een diagonaalvlak en een assenstelsel aanzetten. Bij de doorsnede bepaal je zelf hoe hoog je snijdt.</p>','Verander de maten en kijk hoe de figuur verandert.')}
    <div class="pick"><h3>Kies een figuur</h3><span class="seg" role="group" aria-label="Figuur">${Object.keys(VFIG).map(k=>`<button type="button" data-fig="${k}" aria-pressed="${V.fig===k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</span></div>
    <div class="actions"><span class="seg" role="group" aria-label="Wat wil je zien?">${Object.entries(VBEELD).filter(([k])=>k!=='rooster'||V.fig==='balk').map(([k,t])=>`<button type="button" data-beeld="${k}" aria-pressed="${V.beeld===k}">${t}</button>`).join('')}</span></div>
    ${VFIG[V.fig].map(([k,n,max])=>schuif(k,n,1,max,1,V[k])).join('')}${V.beeld==='snede'?schuif('t','snijden op',0,V.h,.5,V.t):''}
    ${V.fig==='balk'&&figuur?`<div class="actions"><button type="button" class="chipbtn" id="vvl" aria-pressed="${V.vlak}">Diagonaalvlak ACGE</button><button type="button" class="chipbtn" id="vas" aria-pressed="${V.ass}">Assenstelsel</button></div>`:''}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-fig]').forEach(b=>b.onclick=()=>{V.fig=b.dataset.fig;if(V.beeld==='rooster'&&V.fig!=='balk')V.beeld='figuur';renderVrij();$(`[data-fig="${V.fig}"]`).focus();});
  $('#left').querySelectorAll('[data-beeld]').forEach(b=>b.onclick=()=>{V.beeld=b.dataset.beeld;renderVrij();$(`[data-beeld="${V.beeld}"]`).focus();});
  $('#vvl')&&($('#vvl').onclick=()=>{V.vlak=!V.vlak;$('#vvl').setAttribute('aria-pressed',String(V.vlak));vrijBeeld();});
  $('#vas')&&($('#vas').onclick=()=>{V.ass=!V.ass;$('#vas').setAttribute('aria-pressed',String(V.ass));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);V[k]=+s.value;$('#o_'+k).textContent=nl(+s.value);
    if(k==='h'&&$('#s_t')){V.t=Math.min(V.t,V.h);$('#s_t').max=V.h;$('#s_t').value=V.t;$('#o_t').textContent=nl(V.t);}vrijBeeld();});
  vrijBeeld();
}
const VSOM={balk:m=>`${m.l} × ${m.b} × ${m.h}`,prisma:m=>`0,5 × ${m.a} × ${m.b} × ${m.h}`,piramide:m=>`1/3 × ${m.z} × ${m.z} × ${m.h}`,cilinder:m=>`π × ${m.r} × ${m.r} × ${m.h}`,kegel:m=>`1/3 × π × ${m.r} × ${m.r} × ${m.h}`};
const isOf=x=>Math.abs(x-Math.round(x*10)/10)<1e-9?'=':'≈';
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,k=V.fig,m=vrijMaat(),I=INH[k](m),inhoud=rw('inhoud',`${VSOM[k](m)} ${isOf(I)} ${rondaf(I)} cm³`),F=FIGUREN[k],Naam=F.naam[0].toUpperCase()+F.naam.slice(1);
  if(V.beeld==='rooster'){const {l,b,h}=m;toon(roosterBeeld({W:17,R:16,z:31,p:roosterBalk(l,b,h),lijnen:BALKAF,vlak:['A','B','F','E'],alt:'Balk op roosterpapier'}));
    $('#vform').textContent=`${b} cm naar achteren: ${hok(b/2)} schuin`;$('#vtab').innerHTML=rw('voorvlak ABFE',`${l} bij ${h} hokjes, op ware grootte`)+rw('van B naar C',`${nl(b/2)} naar rechts en ${nl(b/2)} omhoog`);
    caption('Balk op roosterpapier','Eén hokje is 1 cm. Naar achteren teken je schuin en half zo lang.');return;}
  if(V.beeld==='uitslag'){const w=2*Math.PI*m.r,R=Math.hypot(m.r,m.h),p=Math.hypot(m.z/2,m.h),rib=Math.hypot(p,m.z/2),c=Math.hypot(m.a,m.b);
    const [mm,lab,vorm,rij]={balk:[m,{l:cm(m.l),b:cm(m.b),h:cm(m.h)},`strook: 2 × ${m.l} + 2 × ${m.b} = ${2*(m.l+m.b)} cm`,rw('vlakken','6 rechthoeken, in paren gelijk')],
      prisma:[m,{a:cm(m.a),b:cm(m.b),c:cm(c),h:cm(m.h)},`strook: ${m.a} + ${m.b} + ${rondaf(c)} ${isOf(c)} ${rondaf(m.a+m.b+c)} cm`,rw('vlakken','2 gelijke driehoeken en 3 rechthoeken')],
      piramide:[{z:m.z,p},{z:cm(m.z),k:cm(rib)},`schuine ribbe ${isOf(rib)} ${rondaf(rib)} cm`,rw('vlakken','1 vierkant en 4 driehoeken')+rw('hoogte van een driehoek',`${isOf(p)} ${rondaf(p)} cm`)],
      cilinder:[m,{r:cm(m.r),h:cm(m.h),w:'≈ '+cm(w)},`rechthoek: π × ${2*m.r} ≈ ${rondaf(w)} cm lang`,rw('vlakken','2 gelijke cirkels en 1 rechthoek')],
      kegel:[{r:m.r,R},{r:cm(m.r),R:cm(R),boog:'≈ '+cm(w)},`ronde rand: π × ${2*m.r} ≈ ${rondaf(w)} cm`,rw('vlakken','1 cirkel en een deel van een grotere cirkel')+rw('straal van het grote stuk',`${isOf(R)} ${rondaf(R)} cm`)]}[k];
    toon(uitslagBeeld(k,mm,lab,`Uitslag van een ${F.naam}`));$('#vform').textContent=vorm;$('#vtab').innerHTML=rij;caption(`Uitslag: ${F.naam}`,'Vouw in gedachten: welke randen komen tegen elkaar?');return;}
  if(V.beeld==='snede'){const t=V.t,f=(m.h-t)/m.h,groot=k==='balk'?Math.max(m.l,m.b):k==='prisma'?Math.max(m.a,m.b):k==='piramide'?m.z:2*m.r,punt=k==='piramide'||k==='kegel',q=punt?groot*f:0;
    const [soort,b,h,lab,tek]=k==='balk'?['rechthoek',m.l,m.b,{b:cm(m.l)},`rechthoek van ${m.l} bij ${m.b} cm`]:k==='prisma'?['rechte driehoek',m.a,m.b,{b:cm(m.a)},`driehoek met zijden ${m.a} en ${m.b} cm`]:k==='piramide'?['vierkant',q,q,{b:cm(q)},`vierkant van ${rondaf(q)} bij ${rondaf(q)} cm`]:['cirkel',punt?q:groot,0,{b:cm(punt?q:groot)},`cirkel met diameter ${rondaf(punt?q:groot)} cm`];
    const top=punt&&f<1e-9;toon(naast(maatFiguur(k,m,{t,rond:'d',alt:F.naam,...LINKS}),top?[{r:[0,0,.05],c:'r-pt'}]:snedeItems(soort,b,h,lab),`${Naam} met doorsnede op ${nl(t)} cm hoogte`,{s:145/groot}));
    $('#vform').textContent=top?'alleen de top: één punt':tek;$('#vtab').innerHTML=rw('boven de snede',`${nl(m.h-t)} cm`)+(punt?rw(k==='kegel'?'diameter':'zijde',`${nl(m.h-t)} : ${m.h} × ${groot} ${isOf(q)} ${rondaf(q)} cm`):rw('elke hoogte','precies dezelfde doorsnede'));
    caption(`Doorsnede: ${F.naam}`,punt?'Hoe hoger je snijdt, hoe kleiner de doorsnede. De vorm blijft gelijk.':'Op elke hoogte is de doorsnede gelijk aan het grondvlak.');return;}
  if(k!=='balk'){toon(maatFiguur(k,m,{alt:F.naam}));$('#vform').textContent=`${Naam}: inhoud ${isOf(I)} ${rondaf(I)} cm³`;
    $('#vtab').innerHTML=inhoud+(F.tel?rw('hoekpunten',F.tel[0])+rw('ribben',F.tel[1])+rw('zijvlakken',F.tel[2])+rw('hoekpunten + zijvlakken − ribben',F.tel[0]+F.tel[2]-F.tel[1]):rw('ronde vlakken',k==='cilinder'?'2 cirkels en een gebogen vlak':'1 cirkel en een gebogen vlak'));
    caption(Naam,F.tel?'Tel ook de verborgen ribben (stippellijnen).':'Verdubbel de straal. Hoeveel keer zo groot wordt de inhoud?');return;}
  const {l,b,h}=V,M=balkModel(l,b,h,{vlak:V.vlak?[0,2,6,4]:null});if(V.ass){const ax=assen(l,b,h);M.lijnen.push(...ax.lijnen);M.letters.push(...ax.letters);}
  toon(ruimte(M,'Balk ABCD.EFGH'));const ac=Math.sqrt(l*l+b*b);
  $('#vform').textContent=V.vlak?`ACGE: ${rondaf(ac)} × ${h} ≈ ${rondaf(ac*h)}`:`balk ${l} × ${b} × ${h}`;
  $('#vtab').innerHTML=inhoud+rw('AC (diagonaal grondvlak)',rondaf(ac))+rw('AG (lichaamsdiagonaal)',rondaf(Math.sqrt(l*l+b*b+h*h)))+(V.ass?rw('G',`(${l}, ${b}, ${h})`):'');
  caption('Balk ABCD.EFGH',V.ass?'A ligt in de oorsprong: x opzij, y naar achteren, z omhoog.':'Een diagonaalvlak is een rechthoek.');
}

/* ---------- Uitleg ---------- */
const RBV=roosterBalk(6,4,3,2,2);
const WALKS=[
  {n:'Ruimtefiguren',s:[
    {id:'prisma-piramide',t:'Prisma en piramide',p:'Een <b>prisma</b> heeft een grondvlak en een bovenvlak die precies gelijk zijn, zoals dit prisma, dat op zijn zij ligt. Een <b>piramide</b> loopt vanaf het grondvlak naar één punt: de <b>top</b>.',sc:()=>figuurBeeld('prisma')},
    {id:'tellen',t:'Tellen',p:'Een balk heeft <b>8 hoekpunten</b>, <b>12 ribben</b> en <b>6 zijvlakken</b>. De stippellijnen zijn ribben die je niet ziet: tel ze mee.',sc:()=>ruimte(balkModel(6,3,3.5),'Balk')},
    {id:'ronde-figuren',t:'Ronde figuren',p:'Een <b>cilinder</b> heeft twee ronde vlakken, een <b>kegel</b> één rond vlak en een top, een <b>bol</b> is helemaal rond.',sc:()=>rondFiguur('kegel')}]},
  {n:'Tekenen op roosterpapier',s:[
    {id:'rooster-voorvlak',t:'Het voorvlak',p:'Zo teken je een balk van 6 cm lang, 4 cm breed en 3 cm hoog. Eén hokje is 1 cm. Begin met het <b>voorvlak</b> ABFE. Dat teken je op <b>ware grootte</b>: 6 hokjes breed en 3 hokjes hoog.',sc:()=>roosterBeeld({p:RBV,vlak:['A','B','F','E'],lijnen:VOORVLAK,toon:['A','B','F','E'],alt:'Voorvlak van een balk op roosterpapier'})},
    {id:'rooster-achter',t:'Naar achteren',p:'Ribben naar achteren teken je <b>schuin</b> en korter. Hier spreken we af: 2 cm naar achteren is 1 hokje naar rechts en 1 hokje omhoog. BC is 4 cm. Ga dus vanaf B 2 naar rechts en 2 omhoog.',sc:()=>roosterBeeld({p:RBV,vlak:['A','B','F','E'],lijnen:[...VOORVLAK,['B','C','r-tek'],['F','G','r-tek'],['E','H','r-tek']],toon:['A','B','C','E','F','G','H'],alt:'Drie ribben lopen schuin naar achteren'})},
    {id:'rooster-af',t:'Afmaken',p:'Verbind C, G en H. Teken daarna de ribben bij D. Die zie je in het echt niet: maak er <b>stippellijnen</b> van. Ribben die evenwijdig zijn, zijn in je tekening ook evenwijdig.',sc:()=>roosterBeeld({p:RBV,vlak:['A','B','F','E'],lijnen:BALKAF,alt:'Balk op roosterpapier'})},
    {id:'rooster-piramide',t:'Een piramide',p:'Teken eerst het grondvlak. Trek de <b>diagonalen</b>: ze snijden elkaar in het midden M. Ga vanaf M recht omhoog. Bij een hoogte van 6 cm zijn dat 6 hokjes. Daar ligt de top T.',sc:()=>roosterBeeld({p:piramideRooster(6,6),lijnen:[...GRONDV,...DIAG,['M','T','r-tek'],['A','T'],['B','T'],['C','T'],['D','T',VERB]],alt:'Piramide op roosterpapier'})}]},
  {n:'Uitslag en aanzicht',s:[
    {id:'uitslag-kubus',t:'Uitslag van een kubus',p:'Een <b>uitslag</b> is de figuur die je krijgt als je de ruimtefiguur openvouwt. Bij een kubus zijn het zes vierkanten. Vier op een rij met aan elke kant één extra vierkant werkt altijd.',sc:()=>netBeeld([[0,1],[1,1],[2,1],[3,1],[1,0],[2,2]],'Uitslag van een kubus')},
    {id:'aanzichten',t:'Aanzichten',p:'Een <b>vooraanzicht</b> teken je zoals je het van voren ziet: van elke kolom de hoogste stapel. Het <b>bovenaanzicht</b> laat zien welke plekken bezet zijn. Het <b>rechterzijaanzicht</b> zie je van rechts.',sc:()=>bouwselBeeld([[2,1],[1,0],[3,1]])}]},
  {n:'Andere uitslagen',s:[
    {id:'uitslag-balk',t:'Balk en prisma',p:'Knip een doos open. Vier vlakken vormen samen een <b>strook</b>. Die loopt één keer om de doos heen. De bodem en de deksel zitten eraan vast. Bij een prisma met een driehoek bestaat de strook uit drie rechthoeken.',sc:()=>uitslagBeeld('balk',{l:7,b:3,h:4},{l:'7 cm',b:'3 cm',h:'4 cm'},'Uitslag van een balk')},
    {id:'uitslag-piramide',t:'Piramide',p:'In het midden ligt het <b>grondvlak</b>. Aan elke zijde zit een <b>driehoek</b>. Klap de driehoeken omhoog: hun punten komen samen in de top.',sc:()=>uitslagBeeld('piramide',{z:6,p:5},{z:'6 cm'},'Uitslag van een piramide')},
    {id:'uitslag-cilinder',t:'Cilinder',p:'De uitslag bestaat uit <b>twee cirkels</b> en <b>één rechthoek</b>. De rechthoek zat om de cirkel heen. Zijn lengte is dus de omtrek van de cirkel: π × diameter.<br>π × 6 ≈ 18,8 cm',sc:()=>uitslagBeeld('cilinder',{r:3,h:7},{r:'3 cm',h:'7 cm',w:'≈ 18,8 cm'},'Uitslag van een cilinder')},
    {id:'uitslag-kegel',t:'Kegel',p:'De uitslag bestaat uit <b>één cirkel</b> en een <b>deel van een grotere cirkel</b>. De ronde rand van het grote stuk zit straks om de kleine cirkel. Die twee zijn dus even lang.<br>π × 6 ≈ 18,8 cm',sc:()=>uitslagBeeld('kegel',{r:3,R:9},{r:'3 cm',R:'9 cm',boog:'≈ 18,8 cm'},'Uitslag van een kegel')}]},
  {n:'Perspectief',s:[
    {id:'perspectief-regels',t:'Drie regels',p:'1. Evenwijdige lijnen die van je af lopen, snijden elkaar in het <b>verdwijnpunt</b>. 2. Het verdwijnpunt ligt op de <b>horizon</b>, op ooghoogte. 3. Verticale lijnen blijven verticaal.',sc:()=>perspectiefBeeld(420,140,[[420,140,'V']])}]},
  {n:'Rekenen in de balk',s:[
    {id:'diagonaalvlak',t:'Diagonaalvlak',p:'Het vlak <b>ACGE</b> gaat door twee tegenover elkaar liggende ribben. Het is een <b>rechthoek</b> met zijden AC en AE. AC bereken je met Pythagoras in het grondvlak.',sc:()=>startBeeld()},
    {id:'coordinaten',t:'Coördinaten in de ruimte',p:'Zet A in de oorsprong. Dan heeft G de coördinaten (lengte, breedte, hoogte). Eerst x (opzij), dan y (naar achteren), dan z (omhoog).',sc:()=>{const m=balkModel(5,3,4);const ax=assen(5,3,4);m.lijnen.push(...ax.lijnen);m.letters=m.letters.slice(1).concat(ax.letters);return ruimte(m,'Balk in assenstelsel');}}]},
  {n:'Doorsnede',s:[
    {id:'doorsnede-evenwijdig',t:'Evenwijdig aan het grondvlak',p:'Snijd een piramide door, evenwijdig aan het grondvlak. De <b>doorsnede</b> heeft dezelfde vorm als het grondvlak, maar is kleiner. Hier zit 6 van de 9 cm boven de snede: 2/3 deel. De zijde is dan ook 2/3 deel van 6 cm: <b>4 cm</b>.',sc:()=>naast(maatFiguur('piramide',{z:6,h:9},{t:3,...LINKS}),snedeItems('vierkant',4,4,{b:'4 cm'}),'Piramide met een vierkante doorsnede',{s:25})},
    {id:'doorsnede-rechtop',t:'Recht door de top',p:'Snijd je rechtop door de top, dan krijg je een <b>driehoek</b>. Teken hem plat, op <b>ware grootte</b>. De helft van de onderkant is 5 cm en de hoogte is 9 cm. Met Pythagoras: √(5² + 9²) ≈ <b>10,3 cm</b>.',sc:()=>naast(maatFiguur('piramide',{z:10,h:9},{rechtop:true,...LINKS}),snedeItems('driehoek',10,9,{b:'10 cm',hl:'9 cm',s:'≈ 10,3'}),'Piramide met een driehoekige doorsnede')}]},
  {n:'Inhoud',s:[
    {id:'inhoud-prisma',t:'Prisma en cilinder',p:'Een prisma en een cilinder zijn van onder tot boven even breed.<br><b>inhoud = oppervlakte grondvlak × hoogte</b><br>Hier: 0,5 × 6 × 4 = 12 cm². 12 × 8 = <b>96 cm³</b>.',sc:()=>maatFiguur('prisma',{a:6,b:4,h:8})},
    {id:'inhoud-piramide',t:'Piramide en kegel',p:'Een piramide en een kegel lopen naar een top. Hun inhoud is 1/3 van een prisma of cilinder met hetzelfde grondvlak en dezelfde hoogte.<br><b>inhoud = 1/3 × oppervlakte grondvlak × hoogte</b><br>Hier: 1/3 × 6 × 6 × 7 = <b>84 cm³</b>.',sc:()=>maatFiguur('piramide',{z:6,h:7})},
    {id:'inhoud-rond',t:'Met een cirkel als grondvlak',p:'Bij een cilinder en een kegel is het grondvlak een cirkel: <b>π × straal × straal</b>. Deze kegel heeft een straal van 4 cm en is 9 cm hoog.<br>1/3 × π × 4 × 4 × 9 ≈ <b>150,8 cm³</b>. Rond pas op het eind af.',sc:()=>maatFiguur('kegel',{r:4,h:9})}]},
  {n:'Hoogtelijnen',s:[
    {id:'hoogtelijnen',t:'Kaart lezen',p:'Een <b>hoogtelijn</b> verbindt punten die even hoog liggen. Bij elke lijn staat de hoogte. Liggen de lijnen <b>dicht bij elkaar</b>, dan is de helling <b>steil</b>.',sc:()=>hoogteBeeld(5,10,0,20,[0,0],false)},
    {id:'landschap-profiel',t:'Van kaart naar profiel',p:'Snijd het landschap recht naar beneden door langs de lijn AB. Van opzij zie je het <b>profiel</b>. Ga bij elk snijpunt met een hoogtelijn recht naar beneden, tot de goede hoogte. Zet daar een punt. Verbind de punten met een vloeiende lijn.',sc:()=>landUitwerking({n:4,stap:25,basis:50,steil:'links',dal:false},[],'Kaart met daaronder het profiel')}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-vooraanzicht',t:"Vooraanzicht of bovenaanzicht",p:"Het <b>vooraanzicht</b> zie je als je recht van voren kijkt. Het bovenaanzicht zie je van boven. Een blokje achteraan zie je in het vooraanzicht niet apart.",sc:()=>foutBeeld("vooraanzicht = wat je\nvan boven ziet","vooraanzicht = wat je\nrecht van voren ziet")},
    {id:'fout-uitslag',t:"Uitslag met overlap",p:"Bij een uitslag van een kubus mogen twee vlakken na het vouwen <b>niet op elkaar</b> komen. Een rij van 4 met boven en onder elk één vlak werkt wel.",sc:()=>foutBeeld("5 vlakken op een rij","4 op een rij\n+ 1 erboven en 1 eronder")},
    {id:'fout-volgorde',t:"Volgorde van coördinaten",p:"Een punt in de ruimte schrijf je als <b>(x, y, z)</b>. De z-coördinaat is de hoogte en staat altijd als laatste.",sc:()=>foutBeeld("P = (hoogte, x, y)","P = (x, y, z)\nz = hoogte")},
    {id:'fout-derde',t:'1/3 vergeten',p:'Bij een figuur met een <b>top</b> neem je 1/3. Een piramide met een grondvlak van 20 cm² en een hoogte van 6 cm heeft een inhoud van 1/3 × 20 × 6 = 40 cm³.',sc:()=>foutBeeld('piramide: 20 × 6 = 120 cm³','1/3 × 20 × 6 = 40 cm³')},
    {id:'fout-diameter',t:'Diameter in plaats van straal',p:'In π × straal × straal staat de <b>straal</b>. Is de diameter gegeven? Neem dan eerst de helft.',sc:()=>foutBeeld('diameter 10 cm:\nπ × 10 × 10','straal = 10 : 2 = 5 cm\nπ × 5 × 5')}]},
];

const LAB={id:'ruimtelab',titel:'Ruimtefiguren',LEVELS,startBeeld,startCap:'Ruimtefiguren',WALKS,HULP,renderVrij,
  leerpadNoot:'De oppervlakte van ruimtefiguren oefen je bij <a href="oppervlaktelab.html">Oppervlakte</a>. De lichaamsdiagonaal en "over drie ribben" bij <a href="pythagoraslab.html">Stelling van Pythagoras</a>, hoeken in de ruimte bij <a href="goniometrielab.html">Sinus, cosinus, tangens</a>.',
  uitlegInfo:['Wat is ruimtemeetkunde?','Rekenen en tekenen met figuren die lengte, breedte én hoogte hebben, zoals een balk, prisma of piramide.'],
  doelen:['Je kunt ruimtefiguren herkennen en hun hoekpunten, ribben en zijvlakken tellen.','Je kunt een balk, kubus en piramide tekenen op roosterpapier.','Je kunt beslissen of een figuur een uitslag van een kubus is.','Je kunt de uitslag van een balk, prisma, piramide, cilinder en kegel herkennen en er lengtes in berekenen.','Je kunt het voor-, boven- en zijaanzicht van een bouwsel kiezen.','Je kent de regels van perspectief: horizon, verdwijnpunt, verticale lijnen.','Je kunt de oppervlakte van een diagonaalvlak berekenen.','Je kunt een doorsnede op ware grootte tekenen en de zijden berekenen.','Je kunt de inhoud van een prisma, cilinder, piramide en kegel berekenen.','Je kunt coördinaten in de ruimte geven.','Je kunt hoogtes aflezen op een kaart met hoogtelijnen.','Je kunt bij een lijn op de kaart het profiel van het landschap kiezen.'],
  opRij:`<table><thead><tr><th>figuur</th><th>hoekpunten</th><th>ribben</th><th>zijvlakken</th></tr></thead><tbody>
    <tr><td>balk, kubus</td><td>8</td><td>12</td><td>6</td></tr><tr><td>driezijdig prisma</td><td>6</td><td>9</td><td>5</td></tr><tr><td>vierzijdige piramide</td><td>5</td><td>8</td><td>5</td></tr><tr><td>driezijdige piramide</td><td>4</td><td>6</td><td>4</td></tr></tbody></table>
    <table><thead><tr><th>figuur</th><th>uitslag</th><th>inhoud</th></tr></thead><tbody>
    <tr><td>prisma, balk</td><td>strook + 2 gelijke grondvlakken</td><td>grondvlak × hoogte</td></tr><tr><td>cilinder</td><td>rechthoek + 2 cirkels</td><td>π × r × r × hoogte</td></tr><tr><td>piramide</td><td>grondvlak + driehoeken</td><td>1/3 × grondvlak × hoogte</td></tr><tr><td>kegel</td><td>cirkel + deel van een grotere cirkel</td><td>1/3 × π × r × r × hoogte</td></tr></tbody></table>
    <p class="hand">Roosterpapier: voorvlak op ware grootte, 2 cm naar achteren = 1 hokje schuin · doorsnede evenwijdig aan het grondvlak = zelfde vorm.</p>
    <p class="hand">Perspectief: lijnen van je af → verdwijnpunt op de horizon · hoogtelijnen dicht bij elkaar = steil.</p>`};
