/* Symmetrie en verplaatsen: spiegelen, verschuiven, draaien, symmetrie en vlakvullingen op een rooster.
   Punten zijn [x, y] met y omhoog. Hoeken in graden, positief is linksom (tegen de klok in). */
const f1=n=>+n.toFixed(1);
const BR=560,HO=520,HOK=32,VEN={x0:-8,x1:8,y0:-7,y1:7};
const px=x=>280+x*HOK,py=y=>250-y*HOK;
const letter=(x,y,t,c='s-letter',a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
const L4=['A','B','C','D','E','F'];

/* ---------- verplaatsingen ---------- */
const schuifP=(dx,dy)=>([x,y])=>[x+dx,y+dy];
const spiegelP=as=>([x,y])=>as.s==='v'?[2*as.k-x,y]:as.s==='h'?[x,2*as.k-y]:as.s==='op'?[y-as.k,x+as.k]:[as.k-y,as.k-x]; // op: y = x + k; neer: y = −x + k
const draaiP=(g,[ox,oy])=>([x,y])=>{const c=[1,0,-1,0][((g/90)%4+4)%4],s=[0,1,0,-1][((g/90)%4+4)%4];return [ox+(x-ox)*c-(y-oy)*s,oy+(x-ox)*s+(y-oy)*c];};
const draaiVrij=(g,[ox,oy])=>([x,y])=>{const c=Math.cos(g*Math.PI/180),s=Math.sin(g*Math.PI/180);return [ox+(x-ox)*c-(y-oy)*s,oy+(x-ox)*s+(y-oy)*c];};
const opAs=(as,[x,y])=>as.s==='v'?x-as.k:as.s==='h'?y-as.k:as.s==='op'?y-x-as.k:y+x-as.k; // 0 = op de spiegelas, het teken zegt aan welke kant
const zelfde=(p,q)=>Math.abs(p[0]-q[0])<1e-6&&Math.abs(p[1]-q[1])<1e-6;

/* ---------- het rooster ---------- */
function rooster({figs=[],assen=[],punten=[],lijnen=[],pijlen=[],handle=null,extra='',alt='Figuur op een rooster',getallen=true}={}){
  let o='';
  for(let x=VEN.x0;x<=VEN.x1;x++)o+=`<line class="g-grid" x1="${px(x)}" y1="${py(VEN.y1)}" x2="${px(x)}" y2="${py(VEN.y0)}"/>`;
  for(let y=VEN.y0;y<=VEN.y1;y++)o+=`<line class="g-grid" x1="${px(VEN.x0)}" y1="${py(y)}" x2="${px(VEN.x1)}" y2="${py(y)}"/>`;
  if(getallen){o+=`<line class="g-as" x1="${px(VEN.x0)}" y1="${py(0)}" x2="${px(VEN.x1)}" y2="${py(0)}"/><line class="g-as" x1="${px(0)}" y1="${py(VEN.y0)}" x2="${px(0)}" y2="${py(VEN.y1)}"/>`;
    for(let x=VEN.x0+1;x<VEN.x1;x++)if(x)o+=`<text class="g-num" x="${px(x)}" y="${py(0)+16}" text-anchor="middle">${nl(x)}</text>`;
    for(let y=VEN.y0+1;y<VEN.y1;y++)if(y)o+=`<text class="g-num" x="${px(0)-6}" y="${py(y)+5}" text-anchor="end">${nl(y)}</text>`;
    o+=`<text class="g-asnaam" x="${px(8)+8}" y="${py(0)+5}">x</text><text class="g-asnaam" x="${px(0)}" y="${py(7)-8}" text-anchor="middle">y</text>`;}
  figs.forEach(f=>o+=`<polygon class="${f.cls||'s-fig'}" points="${f.pts.map(([x,y])=>f1(px(x))+','+f1(py(y))).join(' ')}"/>`);
  assen.forEach(a=>{const [p,q]=asEinden(a);o+=`<line class="s-as" x1="${px(p[0])}" y1="${py(p[1])}" x2="${px(q[0])}" y2="${py(q[1])}"/>`;});
  lijnen.forEach(([p,q])=>o+=`<line class="s-hulp" x1="${f1(px(p[0]))}" y1="${f1(py(p[1]))}" x2="${f1(px(q[0]))}" y2="${f1(py(q[1]))}"/>`);
  pijlen.forEach(([p,q])=>{const h=Math.atan2(py(q[1])-py(p[1]),px(q[0])-px(p[0])),e=d=>`${f1(px(q[0])-11*Math.cos(h+d))} ${f1(py(q[1])-11*Math.sin(h+d))}`;o+=`<path class="s-pijl" d="M${f1(px(p[0]))} ${f1(py(p[1]))}L${f1(px(q[0]))} ${f1(py(q[1]))}M${e(.5)}L${f1(px(q[0]))} ${f1(py(q[1]))}L${e(-.5)}"/>`;});
  figs.forEach(f=>{if(!f.letters)return;const m=midden(f.pts);f.pts.forEach((p,i)=>{const t=f.letters[i];if(!t)return;const dx=p[0]-m[0],dy=p[1]-m[1],l=Math.hypot(dx,dy)||1;const u=f.ver||17;o+=letter(px(p[0])+dx/l*u,py(p[1])-dy/l*u+7,t,'s-letter'+(f.cls==='s-beeld'?' b':''));});});
  punten.forEach(([x,y,t,c=''])=>{o+=`<circle class="s-punt ${c}" cx="${f1(px(x))}" cy="${f1(py(y))}" r="6"/>`+(t?letter(px(x)+12,py(y)-10,t,'s-letter'+(c?' b':''),'start'):'');});
  o+=extra;
  if(handle){const {k='p',x,y,t,naam}=handle,w=pt(x,y);o+=`<circle class="handle" data-k="${k}" cx="${px(x)}" cy="${py(y)}" r="13" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-valuenow="${x}" aria-valuetext="${esc(naam||t)} ${w}" aria-label="${esc(naam||t)}, nu ${w}. Verplaats met de pijltjes."/>`+letter(px(x)+(x>6?-18:18),py(y)-14,t,'s-letter b',x>6?'end':'start');}
  return {svg:o,vb:`0 0 ${BR} ${HO}`,alt,venster:VEN,omzet:(sx,sy)=>[(sx-280)/HOK,(250-sy)/HOK]};
}
const midden=p=>[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length];
function asEinden(a){if(a.s==='v')return [[a.k,-7],[a.k,7]];if(a.s==='h')return [[-8,a.k],[8,a.k]];
  const m=a.s==='op'?1:-1,x0=[-8,8].map(x=>[x,m*x+a.k]),u=[...x0.filter(p=>Math.abs(p[1])<=7),...[-7,7].map(y=>[(y-a.k)*m,y]).filter(p=>Math.abs(p[0])<=8)];
  const v=u.filter((p,i)=>u.findIndex(q=>zelfde(p,q))===i);return [v[0],v.at(-1)];}
const asNaam=a=>a.s==='v'?(a.k?`de lijn x = ${nl(a.k)}`:'de y-as'):a.s==='h'?(a.k?`de lijn y = ${nl(a.k)}`:'de x-as'):'de schuine stippellijn';

/* ---------- figuren zonder symmetrie, om te verplaatsen ---------- */
const VORMEN=[[[0,0],[3,0],[1,2]],[[0,0],[4,1],[1,3]],[[0,0],[3,0],[2,2],[0,1]],[[0,0],[3,0],[3,1],[1,1],[1,2],[0,2]],[[0,0],[2,0],[3,2],[0,3]]];
const kwart=()=>{let p=kies(VORMEN);const g=kies([0,90,180,270]);p=p.map(draaiP(g,[0,0]));if(Math.random()<.5)p=p.map(([x,y])=>[-x,y]);const i=rnd(0,p.length-1);return p.slice(i).concat(p.slice(0,i));};
const past=p=>p.every(([x,y])=>Math.abs(x)<=7&&Math.abs(y)<=6);
const vak=p=>{const x=p.map(q=>q[0]),y=p.map(q=>q[1]);return [Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y)];};
const los=(p,q)=>{const a=vak(p),b=vak(q);return a[1]<b[0]||b[1]<a[0]||a[3]<b[2]||b[3]<a[2];};
// Zet een figuur neer zó dat figuur en beeld in het rooster passen en elkaar niet raken.
function plaats(f,extra=()=>true){for(let i=0;i<9000;i++){const v=kwart().map(schuifP(rnd(-6,6),rnd(-5,5)));if(!past(v))continue;const b=v.map(f);if(past(b)&&los(v,b)&&extra(v,b))return [v,b];}return null;}
const letters=(p,a='')=>p.map((_,i)=>L4[i]+a);
const beginplek=(doel,v)=>[[-7,-6],[7,-6],[-7,6],[7,6]].map(p=>[p,Math.min(...v.concat([doel]).map(q=>Math.hypot(p[0]-q[0],p[1]-q[1])))]).sort((a,b)=>b[1]-a[1])[0][0];
const xyStap=(naam,p,hint,uit,diagFn)=>({t:`Waar komt ${naam}?`,type:'getal',hint,velden:[{l:`x van ${naam}`,a:p[0]},{l:`y van ${naam}`,a:p[1]}],tip:hint,diagFn,uit});
const hokjes=n=>n===1?'1 hokje':`${n} hokjes`;

/* ---------- 1. Spiegelen ---------- */
function vSpiegelen(){
  let as,r;do{as={s:kies(['v','h']),k:rnd(-2,2)};r=plaats(spiegelP(as),v=>v.every(p=>opAs(as,p)!==0)&&new Set(v.map(p=>Math.sign(opAs(as,p)))).size===1);}while(!r);
  const [v,b]=r,A=v[0],B=v[1],d=Math.abs(opAs(as,A)),n=asNaam(as),ander=as.s==='v'?'h':'v',P={s:ander,k:0};
  const basis=x=>rooster({figs:[{pts:v,letters:letters(v)}],assen:[as],alt:`Figuur ${letters(v).join('')} en spiegelas ${n}`,...x});
  return {tag:'spiegelen',ask:`Spiegel de figuur in ${n}. Dat is de gestippelde lijn.`,big:'Zet A′ op de goede plek. Zoek daarna B′.',cap:['Spiegelen','A′ is het spiegelbeeld van A. De spiegelas ligt precies midden tussen A en A′.'],
    scene:fa=>fa>=3?basis({figs:[{pts:v,letters:letters(v)},{pts:b,cls:'s-beeld',letters:letters(b,'′')}]}):fa===2?basis({punten:[[...b[0],'A′','mid']],lijnen:[[A,b[0]]]}):basis(),
    steps:[{t:'Hoe ver ligt A van de spiegelas?',tussen:true,type:'getal',hint:'Tel de hokjes van A naar de stippellijn. Loop recht op de lijn af.',velden:[{l:'aantal hokjes',a:d}],diag:[[2*d,'Dat is de afstand van A naar A′. Tel alleen tot de spiegelas.']],tip:'Tel recht naar de stippellijn.',uit:`A ligt ${hokjes(d)} van de spiegelas.`},
      {t:'Sleep A′ naar de goede plek',type:'teken',hint:'A′ ligt aan de andere kant van de spiegelas, even ver als A.',tk:{start:beginplek(b[0],v),doel:b[0]},beeld:([x,y])=>basis({handle:{x,y,t:'A′'}}),
        fout:p=>zelfde(p,spiegelP(P)(A))?'Je hebt in de verkeerde richting gespiegeld. Steek de stippellijn over.':Math.sign(opAs(as,p))===Math.sign(opAs(as,A))||opAs(as,p)===0?'A′ ligt aan de andere kant van de spiegelas.':(as.s==='v'?p[1]===A[1]:p[0]===A[0])?`Goede richting, maar niet de goede afstand. A ligt ${hokjes(d)} van de as. A′ ligt daar even ver vandaan.`:'Loop vanaf A recht naar de spiegelas en ga aan de andere kant recht door.',uit:`A ligt ${hokjes(d)} van de as. A′ dus ook: A′${pt(...b[0])}.`},
      xyStap('B′',b[1],as.s==='v'?'De as staat rechtop. Dan blijft de y gelijk en verandert de x.':'De as ligt plat. Dan blijft de x gelijk en verandert de y.',`B${pt(...B)} wordt B′${pt(...b[1])}.`,w=>w[0]===b[1][1]&&w[1]===b[1][0]?'Je hebt x en y verwisseld. De x staat voorop.':w[0]===B[0]&&w[1]===B[1]?'Dat is B zelf. Zoek het spiegelbeeld aan de andere kant.':w[0]===(as.s==='v'?B[0]:-B[0])&&w[1]===(as.s==='v'?-B[1]:B[1])?'Je hebt het verkeerde getal veranderd.':as.k&&w[0]===(as.s==='v'?-B[0]:B[0])&&w[1]===(as.s==='v'?B[1]:-B[1])?`Let op: de spiegelas is ${n}, niet de ${as.s==='v'?'y-as':'x-as'}.`:'')],
    res:`spiegelen in ${n}: A′${pt(...b[0])}`};
}

/* ---------- 2. Schuine spiegelas ---------- */
function vSchuin(){
  let as,r;do{as={s:kies(['op','neer']),k:rnd(-2,2)};r=plaats(spiegelP(as),v=>v.every(p=>opAs(as,p)!==0)&&new Set(v.map(p=>Math.sign(opAs(as,p)))).size===1&&Math.abs(opAs(as,v[0]))<=7);}while(!r);
  const [v,b]=r,A=v[0],d=Math.abs(opAs(as,A)),h=d/2,basis=x=>rooster({figs:[{pts:v,letters:letters(v)}],assen:[as],alt:`Figuur ${letters(v).join('')} en een schuine spiegelas`,...x});
  const recht=[[A[0],as.s==='op'?A[0]+as.k:as.k-A[0]],[as.s==='op'?A[1]-as.k:as.k-A[1],A[1]]]; // recht op en neer en recht opzij naar de as
  return {tag:'schuine spiegelas',ask:'De spiegelas (stippellijn) loopt schuin door de hoeken van de hokjes.',big:'Spiegel punt A. Zet A′ op de goede plek.',cap:['Schuine spiegelas','Ook bij een schuine as kruist de lijn van A naar A′ de spiegelas onder een rechte hoek.'],
    scene:fa=>fa>=2?basis({figs:[{pts:v,letters:letters(v)},{pts:b,cls:'s-beeld',letters:letters(b,'′')}],lijnen:[[A,b[0]]]}):basis(),
    steps:[{t:'Hoe loop je van A naar de spiegelas?',tussen:true,type:'keuze',hint:'De kortste weg naar een lijn staat loodrecht op die lijn.',opts:hussel([{t:'schuin door de hokjes, loodrecht op de as',ok:true},{t:'recht omhoog of omlaag',f:'Die weg maakt geen rechte hoek met de schuine as.'},{t:'recht naar links of rechts',f:'Die weg maakt geen rechte hoek met de schuine as.'}])},
      {t:'Sleep A′ naar de goede plek',type:'teken',hint:'Ga vanaf A schuin door de hoekpunten van de hokjes naar de as. Ga aan de andere kant net zo ver door.',tk:{start:beginplek(b[0],v),doel:b[0]},beeld:([x,y])=>basis({handle:{x,y,t:'A′'}}),
        fout:p=>recht.some(q=>zelfde(p,[2*q[0]-A[0],2*q[1]-A[1]]))?'Je bent recht overgestoken. Steek de as loodrecht over, dus schuin door de hokjes.':Math.sign(opAs(as,p))===Math.sign(opAs(as,A))||opAs(as,p)===0?'A′ ligt aan de andere kant van de spiegelas.':(as.s==='op'?p[0]+p[1]===A[0]+A[1]:p[0]-p[1]===A[0]-A[1])?'Goede richting, maar niet de goede afstand. A en A′ liggen even ver van de as.':'Steek de as loodrecht over: schuin door de hoekpunten van de hokjes.',
        uit:`Van A naar de as is ${nl(h)} ${h===1?'schuin hokje':'schuine hokjes'}. Aan de andere kant ook: A′${pt(...b[0])}.`}],
    res:`schuine spiegelas: A${pt(...A)} → A′${pt(...b[0])}`};
}

/* ---------- figuren met en zonder symmetrie ---------- */
const reg=(n,start=90,r=1)=>Array.from({length:n},(_,i)=>[r*Math.cos((start+i*360/n)*Math.PI/180),r*Math.sin((start+i*360/n)*Math.PI/180)]);
const zaag=(n,uitH,binR)=>Array.from({length:n},(_,i)=>[[binR,i*360/n],[1,i*360/n+uitH]]).flat().map(([r,h])=>[r*Math.cos(h*Math.PI/180),r*Math.sin(h*Math.PI/180)]);
const VORM={
  vierkant:['vierkant',[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]]],rechthoek:['rechthoek',[[-1.1,-.65],[1.1,-.65],[1.1,.65],[-1.1,.65]]],ruit:['ruit',[[0,-1],[.62,0],[0,1],[-.62,0]]],
  parallellogram:['parallellogram',[[-1.1,-.6],[.6,-.6],[1.1,.6],[-.6,.6]]],driehoek3:['gelijkzijdige driehoek',reg(3)],driehoek2:['gelijkbenige driehoek',[[-.6,-.8],[.6,-.8],[0,1]]],
  vijfhoek:['regelmatige vijfhoek',reg(5)],zeshoek:['regelmatige zeshoek',reg(6,0)],achthoek:['regelmatige achthoek',reg(8,22.5)],ster:['vijfpuntige ster',Array.from({length:10},(_,i)=>{const r=i%2?.42:1,h=(90+36*i)*Math.PI/180;return [r*Math.cos(h),r*Math.sin(h)];})],
  vlieger:['vlieger',[[0,-1.1],[.7,.35],[0,.9],[-.7,.35]]],trapezium:['gelijkbenig trapezium',[[-1.1,-.6],[1.1,-.6],[.55,.6],[-.55,.6]]],plus:['plusteken',[[-.3,-1],[.3,-1],[.3,-.3],[1,-.3],[1,.3],[.3,.3],[.3,1],[-.3,1],[-.3,.3],[-1,.3],[-1,-.3],[-.3,-.3]]],
  pijl:['pijl',[[-1,-.3],[.2,-.3],[.2,-.75],[1.1,0],[.2,.75],[.2,.3],[-1,.3]]],T:['letter T',[[-.2,-1],[.2,-1],[.2,.6],[.8,.6],[.8,1],[-.8,1],[-.8,.6],[-.2,.6]]],E:['letter E',[[-.6,-1],[.6,-1],[.6,-.65],[-.2,-.65],[-.2,-.18],[.45,-.18],[.45,.18],[-.2,.18],[-.2,.65],[.6,.65],[.6,1],[-.6,1]]],
  H:['letter H',[[-.75,-1],[-.35,-1],[-.35,-.2],[.35,-.2],[.35,-1],[.75,-1],[.75,1],[.35,1],[.35,.2],[-.35,.2],[-.35,1],[-.75,1]]],N:['letter N',[[-.75,-1],[-.35,-1],[-.35,.35],[.35,-1],[.75,-1],[.75,1],[.35,1],[.35,-.35],[-.35,1],[-.75,1]]],
  Z:['trapvorm',[[-1.05,-.7],[.35,-.7],[.35,0],[1.05,0],[1.05,.7],[-.35,.7],[-.35,0],[-1.05,0]]],molen:['molen met vier wieken',zaag(4,38,.3)],propeller:['propeller met drie bladen',zaag(3,45,.24)]};
const G=Math.PI/180,spiegelHoek=(h,[x,y])=>{const c=Math.cos(2*h*G),s=Math.sin(2*h*G);return [x*c+y*s,x*s-y*c];};
const dicht=(a,b)=>a.every(p=>b.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-6));
// Reken de symmetrie van een figuur uit: hoeken van de assen (0 tot 180) en hoe vaak hij past in een hele draai.
function symmetrie(k){
  const [naam,ruw]=VORM[k],m=midden(ruw),p=ruw.map(([x,y])=>[x-m[0],y-m[1]]),kand=new Set();
  p.forEach((a,i)=>p.forEach((b,j)=>{if(j<i)return;const q=[a[0]+b[0],a[1]+b[1]];if(Math.hypot(...q)>1e-6)kand.add((((Math.atan2(q[1],q[0])/G)%180+180)%180).toFixed(4));const d=[a[1]-b[1],b[0]-a[0]];if(Math.hypot(...d)>1e-6)kand.add((((Math.atan2(d[1],d[0])/G)%180+180)%180).toFixed(4));}));
  const assen=[...new Set([...kand].map(h=>+h>179.999?'0.0000':h))].map(Number).filter(h=>dicht(p.map(q=>spiegelHoek(h,q)),p)).sort((a,b)=>a-b);
  let orde=1;for(const n of [2,3,4,5,6,8])if(dicht(p.map(draaiVrij(360/n,[0,0])),p))orde=n;
  return {naam,p,assen,orde};
}
const SYM=Object.fromEntries(Object.keys(VORM).map(k=>[k,symmetrie(k)]));
const groot=(p,s=170,[cx,cy]=[280,255])=>p.map(([x,y])=>`${f1(cx+s*x)},${f1(cy-s*y)}`).join(' ');
const aslijn=(h,l=228,c='s-as')=>`<line class="${c}" x1="${f1(280-l*Math.cos(h*G))}" y1="${f1(255+l*Math.sin(h*G))}" x2="${f1(280+l*Math.cos(h*G))}" y2="${f1(255-l*Math.sin(h*G))}"/>`;
// Een grote figuur zonder rooster. draai = een gedraaide kopie erover.
function figuur(k,{assen=[],lijn=null,draai=null,punt=false,tekstje=''}={}){const S=SYM[k];
  return {svg:`<polygon class="s-fig" points="${groot(S.p)}"/>`+(draai===null?'':`<polygon class="s-beeld" points="${groot(S.p.map(draaiVrij(draai,[0,0])))}"/>`)+assen.map(h=>aslijn(h)).join('')+(lijn===null?'':aslijn(lijn))+(punt?`<circle class="s-punt mid" cx="280" cy="255" r="7"/>`:'')+(tekstje?letter(280,502,tekstje,'s-tekst'):''),vb:`0 0 ${BR} ${HO}`,alt:`Figuur: ${S.naam}`};}

/* ---------- 3. Symmetrieassen ---------- */
function vAssen(){
  const k=kies(Object.keys(SYM)),S=SYM[k],n=S.assen.length;
  // een lijn om te beoordelen: een echte as, of een lijn die er door het midden loopt en op een as lijkt
  const m=S.p,schijn=[...new Set(m.map(q=>(((Math.atan2(q[1],q[0])/G)%180+180)%180).toFixed(3)).concat(['0.000','90.000','45.000']))].map(Number).filter(h=>S.assen.every(a=>{const d=Math.abs(a-h)%180;return Math.min(d,180-d)>8;}));
  const wel=n&&(Math.random()<.5||!schijn.length),lijn=wel?kies(S.assen):kies(schijn);
  const uitleg={rechthoek:[4,'De diagonalen zijn geen symmetrieassen. Vouw maar: de hoeken komen niet op elkaar.'],parallellogram:[2,'Vouw langs een diagonaal of door het midden: de helften passen niet op elkaar.'],ruit:[4,'Alleen de twee diagonalen zijn symmetrieassen.'],N:[2,'Vouw de N: de schuine streep komt verkeerd terecht.'],Z:[2,'Deze figuur past na een halve draai, maar niet na vouwen.'],molen:[4,'De wieken wijzen na vouwen de andere kant op.'],propeller:[3,'De bladen wijzen na vouwen de andere kant op.'],vlieger:[2,'Alleen de lange lijn van top naar top werkt.'],vierkant:[2,'Vergeet de diagonalen niet. Een vierkant kun je op vier manieren vouwen.'],driehoek3:[1,'Elke hoek heeft een eigen symmetrieas.'],zeshoek:[3,'Er zijn assen door de hoeken én assen door het midden van de zijden.'],achthoek:[4,'Er zijn assen door de hoeken én assen door het midden van de zijden.'],plus:[2,'Kijk ook schuin: je kunt een plusteken langs de diagonalen vouwen.'],trapezium:[2,'Boven en onder zijn niet even lang.']}[k];
  return {tag:'symmetrieassen',ask:'Een symmetrieas is een vouwlijn. De twee helften passen dan precies op elkaar.',big:'Hoeveel symmetrieassen heeft deze figuur?',cap:['Symmetrieassen','Vouw in gedachten langs de lijn. Passen de twee helften precies op elkaar?'],
    scene:fa=>fa===0?figuur(k,{lijn}):fa>=2?figuur(k,{assen:S.assen}):figuur(k),
    steps:[{t:'Is de stippellijn een symmetrieas?',tussen:true,type:'keuze',hint:'Vouw in gedachten langs de stippellijn. Kijk waar de hoekpunten terechtkomen.',opts:[{t:'ja, de helften passen op elkaar',ok:!!wel,f:'Spiegel één hoekpunt in de lijn. Kom je op een ander hoekpunt uit?'},{t:'nee, de helften passen niet',ok:!wel,f:'Kijk nog eens: elk hoekpunt komt na het vouwen precies op een hoekpunt.'}]},
      {t:'Hoeveel symmetrieassen zijn er samen?',type:'getal',hint:'Probeer een vouwlijn rechtop, een vouwlijn die plat ligt en de schuine vouwlijnen. Soms zijn het er nul.',velden:[{l:'aantal symmetrieassen',a:n}],diag:uitleg?[uitleg]:[],tip:n?'Zoek een as door elk hoekpunt en door het midden van elke zijde.':'Probeer elke vouwlijn. Werkt er echt één?',uit:n?`Er ${n===1?'is 1 symmetrieas':`zijn ${n} symmetrieassen`}: ${S.naam}.`:`Er is geen enkele symmetrieas: ${S.naam}.`}],
    res:`${S.naam}: ${n} ${n===1?'symmetrieas':'symmetrieassen'}`};
}

/* ---------- 4. Verschuiven ---------- */
const richtX=d=>d>0?'naar rechts':'naar links',richtY=d=>d>0?'omhoog':'omlaag';
const schuifTekst=(dx,dy)=>`${Math.abs(dx)} ${richtX(dx)} en ${Math.abs(dy)} ${richtY(dy)}`;
function vVerschuiven(){
  let dx,dy,r;do{dx=rnd(2,7)*kies([-1,1]);dy=rnd(1,6)*kies([-1,1]);r=Math.abs(dx)!==Math.abs(dy)&&plaats(schuifP(dx,dy));}while(!r);
  const [v,b]=r,A=v[0],B=v[1],lv=letters(v),F={pts:v,letters:lv};
  if(Math.random()<.5)return {tag:'verschuiven',ask:`Verschuif de figuur ${schuifTekst(dx,dy)}.`,big:'Zet A′ op de goede plek. Zoek daarna B′.',cap:['Verschuiven','Elk punt maakt precies dezelfde stappen. De figuur draait niet en wordt niet groter.'],
    scene:fa=>fa>=2?rooster({figs:[F,{pts:b,cls:'s-beeld',letters:letters(b,'′')}],pijlen:[[A,b[0]]],alt:'Figuur en verschoven beeld'}):rooster({figs:[F],punten:fa===1?[[...b[0],'A′','mid']]:[],alt:`Figuur ${lv.join('')}`}),
    steps:[{t:'Sleep A′ naar de goede plek',type:'teken',hint:`Begin bij A. Tel ${Math.abs(dx)} hokjes ${richtX(dx)} en dan ${Math.abs(dy)} hokjes ${richtY(dy)}.`,tk:{start:beginplek(b[0],v),doel:b[0]},beeld:([x,y])=>rooster({figs:[F],handle:{x,y,t:'A′'},alt:`Figuur ${lv.join('')}`}),
        fout:p=>zelfde(p,[A[0]-dx,A[1]-dy])?'Je bent de verkeerde kant op gegaan.':zelfde(p,[A[0]+Math.sign(dx)*Math.abs(dy),A[1]+Math.sign(dy)*Math.abs(dx)])?'Je hebt de twee getallen verwisseld. Lees nog eens hoeveel hokjes je opzij gaat.':v.slice(1).some(q=>zelfde(p,schuifP(dx,dy)(q)))?'Je bent bij een ander hoekpunt begonnen. Begin bij A.':'Tel opnieuw. Begin op het punt A zelf. Het eerste hokje eindigt één roosterlijn verder.',uit:`A${pt(...A)} gaat ${schuifTekst(dx,dy)}: A′${pt(...b[0])}.`},
      xyStap('B′',b[1],'Elk punt maakt dezelfde stappen. Doe bij B dus hetzelfde als bij A.',`B${pt(...B)} wordt B′${pt(...b[1])}.`,w=>w[0]===B[0]-dx&&w[1]===B[1]-dy?'Je bent de verkeerde kant op gegaan.':w[0]===b[1][1]&&w[1]===b[1][0]?'Je hebt x en y verwisseld. De x staat voorop.':'')],
    res:`verschuiven: ${schuifTekst(dx,dy)}`};
  const V=vak(v),W=vak(b),gat=dx>0?W[0]-V[1]:V[0]-W[1];
  return {tag:'verschuiven',ask:'De blauwe figuur is verschoven. Het beeld is oranje met een stippelrand.',big:'Hoeveel hokjes is de figuur verschoven?',cap:['Verschuiven','Volg één hoekpunt: van A naar A′.'],
    scene:fa=>rooster({figs:[F,{pts:b,cls:'s-beeld',letters:letters(b,'′')}],pijlen:fa>=2?[[A,b[0]]]:[],alt:'Figuur en verschoven beeld'}),
    steps:[{t:'Welke kant is de figuur op gegaan?',type:'keuze',hint:'Kijk van A naar A′.',opts:hussel([[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,c])=>({t:`${richtX(a)} en ${richtY(c)}`,ok:a===Math.sign(dx)&&c===Math.sign(dy),f:a===-Math.sign(dx)&&c===-Math.sign(dy)?'Dat is de weg terug. De blauwe figuur is het begin.':'Volg punt A naar punt A′.'})))},
      {t:'Tel de hokjes',type:'getal',hint:'Tel van A naar A′. Eerst opzij, dan omhoog of omlaag. Schrijf geen minteken.',velden:[{l:richtX(dx),a:Math.abs(dx)},{l:richtY(dy),a:Math.abs(dy)}],tip:'Tel van een hoekpunt naar hetzelfde hoekpunt van het beeld.',
        diagFn:w=>gat>0&&w[0]===gat&&gat!==Math.abs(dx)?'Je hebt de ruimte tussen de figuren geteld. Tel van A naar A′.':w[0]===Math.abs(dy)&&w[1]===Math.abs(dx)?'Je hebt opzij en op en neer verwisseld.':w[0]===-Math.abs(dx)||w[1]===-Math.abs(dy)?'De richting staat er al bij. Laat het minteken weg.':'',uit:`Van A${pt(...A)} naar A′${pt(...b[0])}: ${schuifTekst(dx,dy)}.`}],
    res:`verschoven: ${schuifTekst(dx,dy)}`};
}

/* ---------- 5. Draaien ---------- */
const DRAAI={90:'een kwartslag linksom (90°)',270:'een kwartslag rechtsom (90°)',180:'een halve slag (180°)'};
function vDraaien(){
  let g,O,r;do{g=kies([90,270,180,90,270]);O=[rnd(-2,2),rnd(-2,2)];r=plaats(draaiP(g,O),v=>!zelfde(v[0],O)&&!zelfde(v[1],O)&&v.every(p=>!zelfde(p,O)));}while(!r);
  const [v,b]=r,A=v[0],B=v[1],F={pts:v,letters:letters(v)},stap=(p)=>{const a=p[0]-O[0],c=p[1]-O[1];return [a&&`${Math.abs(a)} ${richtX(a)}`,c&&`${Math.abs(c)} ${richtY(c)}`].filter(Boolean).join(' en ');};
  const basis=x=>rooster({figs:[F],punten:[[...O,'M','mid'],...(x?.punten||[])],lijnen:x?.lijnen,handle:x?.handle,alt:`Figuur ${letters(v).join('')} en draaipunt M`});
  return {tag:'draaien',ask:`Draai de figuur ${DRAAI[g]} om punt M.`,big:'Zet A′ op de goede plek. Zoek daarna B′.',cap:['Draaien','Punt M blijft liggen. A en A′ liggen even ver van M.'],
    scene:fa=>fa>=3?rooster({figs:[F,{pts:b,cls:'s-beeld',letters:letters(b,'′')}],punten:[[...O,'M','mid']],lijnen:[[O,A],[O,b[0]]],alt:'Figuur en gedraaid beeld'}):fa===2?basis({punten:[[...b[0],'A′','mid']],lijnen:[[O,A],[O,b[0]]]}):fa===1?basis({lijnen:[[O,A]]}):basis(),
    steps:[{t:'Hoe loop je van M naar A?',tussen:true,type:'getal',hint:'Tel vanaf M. Eerst opzij, dan omhoog of omlaag. Naar links of omlaag is negatief.',velden:[{l:'opzij',a:A[0]-O[0]},{l:'omhoog',a:A[1]-O[1]}],tip:'Begin bij M, niet bij het punt (0, 0).',diagFn:w=>w[0]===A[0]&&w[1]===A[1]?'Dat zijn de coördinaten van A. Tel vanaf M.':Math.abs(w[0])===Math.abs(A[0]-O[0])&&Math.abs(w[1])===Math.abs(A[1]-O[1])?'Let op de tekens: naar links en omlaag zijn negatief.':'',uit:`Van M naar A: ${stap(A)}.`},
      {t:'Sleep A′ naar de goede plek',type:'teken',hint:g===180?'Bij een halve slag ga je vanaf M precies de andere kant op, even ver.':`Draai de weg van M naar A een kwartslag ${g===90?'linksom':'rechtsom'}. ${g===90?'Naar rechts wordt dan omhoog, en omhoog wordt naar links.':'Naar rechts wordt dan omlaag, en omhoog wordt naar rechts.'}`,tk:{start:beginplek(b[0],v.concat([O])),doel:b[0]},beeld:([x,y])=>basis({handle:{x,y,t:'A′'}}),
        fout:p=>g!==180&&zelfde(p,draaiP(360-g,O)(A))?`Dat is de andere kant op. ${g===90?'Linksom is tegen de klok in.':'Rechtsom is met de klok mee.'}`:g!==180&&zelfde(p,draaiP(180,O)(A))?'Dat is een halve slag. Draai maar een kwartslag.':zelfde(p,draaiP(g,[0,0])(A))?'Je hebt om het punt (0, 0) gedraaid. Draai om M.':zelfde(p,spiegelP({s:'v',k:O[0]})(A))||zelfde(p,spiegelP({s:'h',k:O[1]})(A))?'Je hebt gespiegeld in plaats van gedraaid.':Math.abs(Math.hypot(p[0]-O[0],p[1]-O[1])-Math.hypot(A[0]-O[0],A[1]-O[1]))<1e-6?'De afstand tot M klopt. De hoek klopt nog niet.':'A′ moet even ver van M liggen als A.',uit:`Van M naar A: ${stap(A)}. Na het draaien: ${stap(b[0])}. Dus A′${pt(...b[0])}.`},
      xyStap('B′',b[1],'Loop van M naar B en draai die weg op dezelfde manier.',`Van M naar B: ${stap(B)}. Na het draaien: ${stap(b[1])}. Dus B′${pt(...b[1])}.`,w=>w[0]===b[1][0]-O[0]&&w[1]===b[1][1]-O[1]?'Dat is de weg vanaf M. Tel er de coördinaten van M nog bij op.':zelfde(w,draaiP(360-g,O)(B))&&g!==180?'Dat is de andere kant op gedraaid.':'')],
    res:`${DRAAI[g]}: A′${pt(...b[0])}`};
}

/* ---------- 6. Draaisymmetrie ---------- */
function vDraaisym(){
  const ks=Object.keys(SYM),geen=Math.random()<.25,k=kies(ks.filter(k=>(SYM[k].orde===1)===geen)),S=SYM[k],n=S.orde,h=360/n;
  const ja={t:'ja, hij past al voordat hij helemaal rond is',ok:n>1,f:'Draai de figuur in gedachten. Hij past pas weer na een hele draai van 360°. Dat telt niet.'},nee={t:'nee, hij past pas na een hele draai',ok:n===1,f:`Draai de figuur in gedachten langzaam rond. Hij past eerder dan na 360°.`};
  const steps=[{t:'Is de figuur draaisymmetrisch?',type:'keuze',hint:'Prik in gedachten een punaise in het midden en draai. Past de figuur op zichzelf voordat je helemaal rond bent?',opts:[ja,nee]}];
  if(n>1)steps.push({t:'Hoe vaak past de figuur in één hele draai?',type:'getal',hint:'Tel de gelijke delen rond het midden. De beginstand telt één keer mee.',velden:[{l:'aantal keer',a:n}],diag:[[n-1,'Tel de laatste stand ook mee: na 360° past de figuur weer.'],[2*n,'Dat is het dubbele. Je telt ook standen waarin de figuur niet past.']],tip:'Tel de gelijke delen rond het midden.',uit:`De figuur past ${n} keer in één hele draai.`},
    {t:'Wat is de kleinste draaihoek?',type:'getal',hint:'Een hele draai is 360°. Deel die door het aantal keer dat de figuur past.',velden:[{l:'kleinste draaihoek',a:h,e:'°'}],diag:[[180/n,'Een hele draai is 360°, niet 180°.'],[360,'Dat is een hele draai. Het kan met een kleinere hoek.'],[2*h,'De figuur past dan wel, maar het kan met een kleinere hoek.']],tip:'Reken 360 : aantal.',uit:`360° : ${n} = ${nl(h)}°`});
  return {tag:'draaisymmetrie',ask:'Draai de figuur om zijn middelpunt.',big:'Past de figuur op zichzelf voordat hij helemaal rond is?',cap:['Draaisymmetrie','Een hele draai is 360°.'],scene:fa=>n>1&&fa>=3?figuur(k,{draai:h,punt:true,tekstje:`gedraaid over ${nl(h)}°`}):figuur(k,{punt:true}),steps,res:n>1?`${S.naam}: ${n} keer, ${nl(h)}°`:`${S.naam}: niet draaisymmetrisch`};
}

/* ---------- 7. Puntsymmetrie ---------- */
function vPunt(){
  if(Math.random()<.5){
    const wel=Math.random()<.5,k=kies(wel?Object.keys(SYM).filter(k=>SYM[k].orde%2===0):['driehoek3','propeller','ster','vijfhoek','driehoek2','vlieger','trapezium','pijl','T','E','driehoek3','propeller']),S=SYM[k],past=S.orde%2===0;
    return {tag:'puntsymmetrie',ask:'Een figuur is puntsymmetrisch als hij na een halve draai (180°) op zichzelf past.',big:'Is deze figuur puntsymmetrisch?',cap:['Puntsymmetrie','Zet je scherm in gedachten op zijn kop. Zie je precies dezelfde figuur?'],
      scene:fa=>fa>=1?figuur(k,{draai:180,punt:true,tekstje:'gedraaid over 180°'}):figuur(k,{punt:true}),
      steps:[{t:'Is de figuur puntsymmetrisch?',type:'keuze',hint:'Kies een hoekpunt. Ga er vandaan recht door het midden en even ver door. Kom je weer op een hoekpunt?',opts:hussel([{t:past?'ja, na een halve draai past hij op zichzelf':'ja, want hij past op zichzelf na 180°',ok:past,f:S.orde>1?`De figuur is wel draaisymmetrisch, maar hij past bij ${nl(360/S.orde)}°. Bij 180° past hij niet.`:'Zet hem op zijn kop: de punt wijst dan de andere kant op.'},{t:'nee, op zijn kop ziet hij er anders uit',ok:!past,f:'Zet hem nog eens op zijn kop. Elk hoekpunt komt op een hoekpunt terecht.'}]),uit:past?'Na een halve draai past de figuur precies op zichzelf.':'Na een halve draai ligt de figuur anders.'}],
      res:`${S.naam}: ${past?'wel':'niet'} puntsymmetrisch`};
  }
  let O,r;do{O=[rnd(-2,2),rnd(-2,2)];r=plaats(draaiP(180,O),v=>v.every(p=>!zelfde(p,O)));}while(!r);
  const [v,b]=r,A=v[0],F={pts:v,letters:letters(v)},w=[O[0]-A[0],O[1]-A[1]],tekstW=[w[0]&&`${Math.abs(w[0])} ${richtX(w[0])}`,w[1]&&`${Math.abs(w[1])} ${richtY(w[1])}`].filter(Boolean).join(' en ');
  const basis=x=>rooster({figs:[F],punten:[[...O,'M','mid']],alt:`Figuur ${letters(v).join('')} en punt M`,...x});
  return {tag:'spiegelen in een punt',ask:'Spiegel de figuur in punt M. Dat is hetzelfde als een halve draai om M.',big:'Zet A′ op de goede plek.',cap:['Spiegelen in een punt','M ligt precies midden tussen A en A′.'],
    scene:fa=>fa>=1?basis({figs:[F,{pts:b,cls:'s-beeld',letters:letters(b,'′')}],lijnen:[[A,b[0]]]}):basis(),
    steps:[{t:'Sleep A′ naar de goede plek',type:'teken',hint:'Tel hoe je van A naar M loopt. Maak daarna vanaf M nog een keer dezelfde stappen.',tk:{start:beginplek(b[0],v.concat([O])),doel:b[0]},beeld:([x,y])=>basis({handle:{x,y,t:'A′'}}),
      fout:p=>zelfde(p,spiegelP({s:'v',k:O[0]})(A))||zelfde(p,spiegelP({s:'h',k:O[1]})(A))?'Je hebt in een lijn gespiegeld. Ga recht door het punt M.':zelfde(p,[-A[0],-A[1]])?'Je hebt gespiegeld in (0, 0). Ga door M.':zelfde(p,O)?'M is pas de helft. Ga even ver door.':'M moet precies midden tussen A en A′ liggen.',uit:`Van A naar M: ${tekstW}. Nog een keer dezelfde stappen: A′${pt(...b[0])}.`}],
    res:`spiegelen in M: A′${pt(...b[0])}`};
}

/* ---------- 8. Welke verplaatsing? ---------- */
function vWelke(){
  const soort=kies(['spiegel','schuif','draai','spiegel','schuif','draai']);let v,b,r,uitS,stap2;
  if(soort==='spiegel'){let as;do{as={s:kies(['v','h']),k:rnd(-2,2)};r=plaats(spiegelP(as),v=>v.every(p=>opAs(as,p)!==0)&&new Set(v.map(p=>Math.sign(opAs(as,p)))).size===1);}while(!r);[v,b]=r;const c=as.s==='v'?0:1;
    uitS={assen:[as]};stap2={t:`De spiegelas is de lijn ${as.s==='v'?'x':'y'} = …`,type:'getal',hint:'De spiegelas ligt precies midden tussen A en A′.',velden:[{l:as.s==='v'?'x =':'y =',a:as.k}],diag:[[b[0][c]-v[0][c],'Dat is de afstand tussen A en A′. Zoek het midden.']],tip:'Tel de hokjes tussen A en A′ en neem de helft.',uit:`Midden tussen ${nl(v[0][c])} en ${nl(b[0][c])} ligt ${nl(as.k)}.`};}
  else if(soort==='schuif'){let dx,dy;do{dx=rnd(-7,7);dy=rnd(-6,6);r=dx&&dy&&plaats(schuifP(dx,dy));}while(!r);[v,b]=r;
    uitS={pijlen:[[v[0],b[0]]]};stap2={t:'Hoe is de figuur verschoven?',type:'getal',hint:'Tel van A naar A′. Naar links en omlaag zijn negatief.',velden:[{l:'opzij',a:dx},{l:'omhoog',a:dy}],tip:'Volg A naar A′.',diagFn:w=>w[0]===-dx&&w[1]===-dy?'Dat is de weg terug.':Math.abs(w[0])===Math.abs(dx)&&Math.abs(w[1])===Math.abs(dy)?'Let op de tekens: naar links en omlaag zijn negatief.':'',uit:`De figuur gaat ${schuifTekst(dx,dy)}.`};}
  else{let g,O;do{g=kies([90,180,270]);O=[rnd(-2,2),rnd(-2,2)];r=plaats(draaiP(g,O),v=>v.every(p=>!zelfde(p,O)));}while(!r);[v,b]=r;
    uitS={punten:[[...O,'M','mid']],lijnen:[[O,v[0]],[O,b[0]]]};stap2={t:'Hoeveel is de figuur gedraaid om M?',type:'keuze',m:O,hint:'Trek in gedachten een lijn van M naar A en van M naar A′. Welke hoek zit ertussen?',opts:hussel([90,180,270].map(x=>({t:DRAAI[x],ok:x===g,f:x!==180&&g!==180?'De hoek klopt, maar de draairichting niet. Linksom is tegen de klok in.':'Kijk naar de hoek AMA′.'}))),uit:`De figuur is ${DRAAI[g]} gedraaid.`};}
  const f={spiegel:'Bij spiegelen wordt links rechts: de letters A, B, C lopen dan de andere kant op.',schuif:'Bij verschuiven wijst elke zijde nog dezelfde kant op.',draai:'Bij draaien wijzen de zijden een andere kant op, maar blijft de volgorde van de letters gelijk.'};
  const F=[{pts:v,letters:letters(v)},{pts:b,cls:'s-beeld',letters:letters(b,'′')}],T={spiegel:'spiegelen in een lijn',schuif:'verschuiven',draai:'draaien om een punt'};
  return {tag:'welke verplaatsing?',ask:'Blauw is de figuur. Oranje met een stippelrand is het beeld.',big:'Met welke verplaatsing is het beeld gemaakt?',cap:['Welke verplaatsing?','Lees de letters A, B, C in volgorde. Loop je linksom of rechtsom?'],
    scene:fa=>rooster({figs:F,alt:'Een figuur en zijn beeld',...(fa>=2?uitS:fa===1&&stap2.m?{punten:uitS.punten}:{})}),
    steps:[{t:'Welke verplaatsing is het?',type:'keuze',hint:'Ligt het beeld precies hetzelfde? Dan is het verschoven. Lopen de letters de andere kant om? Dan is het gespiegeld.',opts:hussel(Object.keys(T).map(k=>({t:T[k],ok:k===soort,f:f[k]})))},stap2],
    res:`${T[soort]}: ${stap2.uit}`};
}

/* ---------- 9. Patronen en vlakvullingen ---------- */
// Een rij motieven. w = breedte van een motief in hokjes, om = om en om op zijn kop. Geeft svg.
function strook(w,om,{schuif=0,cls='s-fig',y=2}={}){let o='';const n=om?2:1;
  for(let i=-8;i<=16;i++){const x=-8+i*w+schuif,kop=om&&(((i%n)+n)%n)===1,p=[[0,0],[w-.5,0],[.5,2]].map(([a,c])=>[x+a,kop?2-c:c]);if(p.some(([a])=>a<-8.01||a>8.01))continue;o+=`<polygon class="${cls}" points="${p.map(([a,c])=>f1(px(a))+','+f1(py(c+y-1))).join(' ')}"/>`;}
  return o;}
const HOEKNAAM={3:'gelijkzijdige driehoek',4:'vierkant',5:'regelmatige vijfhoek',6:'regelmatige zeshoek',8:'regelmatige achthoek',10:'regelmatige tienhoek'};
// k regelmatige n-hoeken met één hoekpunt in het midden, tegen elkaar aan.
function rondom(n,k,{gat=false,hoekT=''}={}){
  const h=180-360/n,z=n>6?78:n===6?105:n===5?112:150,c=[280,250];let o='';
  const veel=a=>{let p=[...c],r=a;const u=[];for(let i=0;i<n;i++){u.push(p);p=[p[0]+z*Math.cos(r*G),p[1]-z*Math.sin(r*G)];r+=180-h;}return u;};
  for(let i=0;i<k;i++)o+=`<polygon class="s-fig" points="${veel(i*h).map(q=>q.map(f1).join(',')).join(' ')}"/>`;
  if(gat&&360-k*h>.5){const a=k*h,m=(a+360)/2,R=n>6?50:62;o+=`<path class="s-pijl" d="M${f1(c[0]+44*Math.cos(a*G))} ${f1(c[1]-44*Math.sin(a*G))}A44 44 0 0 0 ${f1(c[0]+44)} ${c[1]}"/>`+letter(c[0]+(R+20)*Math.cos(m*G),c[1]-(R+20)*Math.sin(m*G)+6,`${nl(360-k*h)}° over`,'s-tekst',Math.cos(m*G)>.3?'start':'middle');}
  if(hoekT){const m=h/2;o+=`<path class="s-pijl" d="M${c[0]+30} ${c[1]}A30 30 0 0 0 ${f1(c[0]+30*Math.cos(h*G))} ${f1(c[1]-30*Math.sin(h*G))}"/>`+letter(c[0]+56*Math.cos(m*G),c[1]-52*Math.sin(m*G)+6,hoekT,'s-tekst');}
  return {svg:o+`<circle class="s-punt mid" cx="280" cy="250" r="6"/>`,vb:`0 0 ${BR} ${HO}`,alt:`${k===1?'Een':k} ${HOEKNAAM[n]}${k===1?'':' rond één punt'}`};
}
function vPatroon(){
  if(Math.random()<.5){
    const w=rnd(2,4),om=Math.random()<.6,p=om?2*w:w,tw=['twee','drie','vier'][w-2];
    const beeld=fa=>rooster({getallen:false,extra:strook(w,om)+(fa>=1?strook(w,om,{schuif:p,cls:'s-beeld',y:-3})+letter(280,py(-5)+4,`${hokjes(p)} verschoven: past`,'s-tekst'):''),alt:`Een patroon van driehoeken, elk motief is ${tw} hokjes breed`});
    return {tag:'schuifsymmetrie',ask:'Dit patroon loopt links en rechts eindeloos door.',big:'Over hoeveel hokjes moet je het minstens verschuiven tot het weer precies past?',cap:['Schuifsymmetrie','Volg één driehoek naar rechts tot je precies dezelfde tegenkomt.'],scene:beeld,
      steps:[{t:'Kleinste verschuiving',type:'getal',hint:om?'Zoek een driehoek die precies hetzelfde ligt, dus niet op zijn kop. Tel de hokjes tot daar.':'Tel van de punt van een driehoek naar dezelfde punt van de volgende driehoek.',velden:[{l:'aantal hokjes',a:p}],diag:[om?[w,'Dan komt een driehoek op een driehoek die op zijn kop ligt. Dat past niet.']:[w-1,'Tel van punt tot dezelfde punt, niet alleen de driehoek zelf.'],[2*p,'Dan past het ook, maar het kan met een kleinere verschuiving.']],tip:'Tel van een punt naar hetzelfde punt van de volgende gelijke driehoek.',uit:`Na ${hokjes(p)} ligt elke driehoek weer op precies dezelfde driehoek.`}],
      res:`patroon past na ${hokjes(p)}`};
  }
  const n=kies([3,4,5,6,8,10]),som=(n-2)*180,h=som/n,k=Math.floor(360/h+1e-9),ok=Math.abs(k*h-360)<1e-6;
  return {tag:'vlakvulling',ask:'Je legt allemaal dezelfde tegels tegen elkaar, met de hoekpunten bij elkaar.',big:`Kun je met alleen een ${HOEKNAAM[n]} een vloer vullen zonder gaten?`,cap:['Vlakvulling','Rond elk punt moet het samen precies 360° zijn.'],
    scene:fa=>fa>=3?rondom(n,k,{gat:true}):fa>=1?rondom(n,1,{hoekT:`${nl(h)}°`}):rondom(n,1),
    steps:[{t:'Hoe groot is één hoek van de tegel?',type:'getal',hint:`De hoeken zijn samen (${n} − 2) × 180° = ${som}°. Ze zijn allemaal even groot.`,velden:[{l:'één hoek',a:h,e:'°'}],diag:[[som,`Dat zijn alle hoeken samen. Deel nog door ${n}.`],[360/n,n===4?'':'360° : het aantal hoeken geeft de hoek in het midden, niet de hoek bij een hoekpunt.']].filter(d=>Math.abs(d[0]-h)>.01),tip:`Reken ${som} : ${n}.`,uit:`${som}° : ${n} = ${nl(h)}°`},
      {t:'Hoeveel tegels passen er hoogstens rond één punt?',tussen:true,type:'getal',hint:`Rond een punt is 360° ruimte. Hoe vaak past ${nl(h)}° daarin? Je mag geen stuk tegel tellen.`,velden:[{l:'aantal hele tegels',a:k}],diag:ok?[]:[[k+1,'Dan heb je meer dan 360° nodig. De tegels liggen dan over elkaar.']],tip:`Reken 360 : ${nl(h)} en rond af naar beneden.`,uit:`${k} × ${nl(h)}° = ${nl(k*h)}°`},
      {t:'Vult deze tegel de vloer?',type:'keuze',hint:`Kom je precies op 360° uit? ${ok?'':'Of blijft er ruimte over?'}`.trim(),opts:[{t:'ja, rond elk punt past het precies',ok,f:`${k} tegels zijn samen ${nl(k*h)}°. Er blijft ${nl(360-k*h)}° over: een gat.`},{t:'nee, er blijft een gat over',ok:!ok,f:`${k} × ${nl(h)}° is precies 360°. Er blijft geen gat over.`}]}],
    res:`${HOEKNAAM[n]}: ${ok?'vult het vlak':'vult het vlak niet'}`};
}

/* ---------- Leerpad ---------- */
const SOORTEN=[vSpiegelen,vSchuin,vAssen,vVerschuiven,vDraaien,vDraaisym,vPunt,vWelke,vPatroon];
const LEVELS=[
  {id:1,title:'Spiegelen',ex:'even ver, andere kant',desc:'Spiegel een figuur in een lijn die rechtop staat of plat ligt.',maak:vSpiegelen},
  {id:2,title:'Schuine spiegelas',ex:'steek de as loodrecht over',desc:'Spiegel een punt in een schuine lijn.',maak:vSchuin},
  {id:3,title:'Symmetrieassen',ex:'vouwen: passen de helften?',desc:'Zoek alle symmetrieassen van een figuur.',maak:vAssen},
  {id:4,title:'Verschuiven',ex:'4 naar rechts en 2 omhoog',desc:'Verschuif een figuur of vertel hoe hij is verschoven.',maak:vVerschuiven},
  {id:5,title:'Draaien',ex:'90° linksom om M',desc:'Draai een figuur een kwartslag of een halve slag.',maak:vDraaien},
  {id:6,title:'Draaisymmetrie',ex:'360° : aantal keer passen',desc:'Vind de kleinste draaihoek van een figuur.',maak:vDraaisym},
  {id:7,title:'Puntsymmetrie',ex:'een halve draai: 180°',desc:'Spiegel in een punt en herken puntsymmetrie.',maak:vPunt},
  {id:8,title:'Welke verplaatsing?',ex:'gespiegeld, verschoven of gedraaid',desc:'Kijk naar figuur en beeld. Vertel precies wat er is gebeurd.',maak:vWelke},
  {id:9,title:'Patronen en vlakvullingen',ex:'rond een punt: 360°',desc:'Onderzoek schuifsymmetrie en welke tegels een vloer vullen.',maak:vPatroon},
  {id:10,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies(SOORTEN)()}];

const VB1=[[-6,1],[-2,2],[-4,5]];
const startBeeld=()=>rooster({figs:[{pts:VB1,letters:['A','B','C']},{pts:VB1.map(spiegelP({s:'v',k:0})),cls:'s-beeld',letters:['A′','B′','C′']}],assen:[{s:'v',k:0}],alt:'Een driehoek en zijn spiegelbeeld in de y-as'});

/* ---------- Vrij proberen ---------- */
const STANDAARD={soort:'spiegel',p:VB1,as:'v',k:0,dx:6,dy:-3,g:90,M:[0,0],fig:'zeshoek',h:0,assen:false};
let V=Object.assign({},STANDAARD,lees('vrij',{}));
if(!SYM[V.fig]||!Array.isArray(V.p)||V.p.length!==3)V=Object.assign({},STANDAARD);
function renderVrij(){
  const S=[['spiegel','Spiegelen'],['schuif','Verschuiven'],['draai','Draaien'],['sym','Symmetrie']];
  const deel={spiegel:`<div class="vrij-keuze"><label for="vas"><b>Spiegelas</b></label> <select id="vas">${[['v','rechtop'],['h','plat'],['op','schuin omhoog'],['neer','schuin omlaag']].map(([k,t])=>`<option value="${k}" ${V.as===k?'selected':''}>${t}</option>`).join('')}</select></div>${schuif('k','plek van de as',-4,4,1,V.k)}`,
    schuif:schuif('dx','opzij',-8,8,1,V.dx)+schuif('dy','omhoog',-7,7,1,V.dy),
    draai:schuif('g','draaihoek (°)',-360,360,15,V.g),
    sym:`<div class="vrij-keuze"><label for="vfig"><b>Figuur</b></label> <select id="vfig">${Object.keys(SYM).map(k=>`<option value="${k}" ${V.fig===k?'selected':''}>${SYM[k].naam}</option>`).join('')}</select></div>${schuif('h','draaihoek (°)',0,360,5,V.h)}<div class="actions"><button type="button" class="chipbtn" id="vassen" aria-pressed="${V.assen}">Symmetrieassen</button></div>`}[V.soort];
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Sleep de hoekpunten A, B en C. Je kunt ook op een punt klikken en de pijltjestoetsen gebruiken. Bij draaien kun je ook het draaipunt M verslepen. Een positieve draaihoek is linksom.</p>',V.soort==='sym'?'Kies een figuur en draai hem. Wanneer past hij op zichzelf?':'Sleep de blauwe driehoek en kijk wat het beeld doet.')}
    <div class="pick"><h3>Kies wat je doet</h3><span class="seg" role="group" aria-label="Verplaatsing">${S.map(([k,t])=>`<button type="button" data-so="${k}" aria-pressed="${V.soort===k}">${t}</button>`).join('')}</span></div>
    ${deel}<p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table>
    ${V.soort==='sym'?'':'<div class="actions"><button type="button" class="btn sec" id="vweer">Begin opnieuw</button></div>'}</section>`;
  $('#left').querySelectorAll('[data-so]').forEach(b=>b.onclick=()=>{V.soort=b.dataset.so;renderVrij();$(`[data-so="${V.soort}"]`).focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{const k=s.id.slice(2);V[k]=+s.value;$('#o_'+k).textContent=nl(+s.value);vrijBeeld();});
  if($('#vas'))$('#vas').onchange=e=>{V.as=e.target.value;vrijBeeld();};
  if($('#vfig'))$('#vfig').onchange=e=>{V.fig=e.target.value;vrijBeeld();};
  if($('#vassen'))$('#vassen').onclick=()=>{V.assen=!V.assen;$('#vassen').setAttribute('aria-pressed',String(V.assen));vrijBeeld();};
  if($('#vweer'))$('#vweer').onclick=()=>{V=Object.assign({},STANDAARD,{soort:V.soort,p:VB1});renderVrij();$('#vweer').focus();};
  vrijBeeld();
}
const vrijHandle=(k,[x,y],naam)=>`<circle class="handle" data-k="${k}" cx="${px(x)}" cy="${py(y)}" r="12" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-valuenow="${x}" aria-valuetext="${naam} ${pt(x,y)}" aria-label="${naam}, nu ${pt(x,y)}. Verplaats met de pijltjes."/>`;
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  if(V.soort==='sym'){TK=null;const S=SYM[V.fig],n=S.orde,past=dicht(S.p.map(draaiVrij(V.h,[0,0])),S.p);toon(figuur(V.fig,{draai:V.h,punt:true,assen:V.assen?S.assen:[]}));
    $('#vform').textContent=V.h%360===0?'Draai aan de schuif.':past?`✓ ${V.h}°: de figuur past op zichzelf.`:`✗ ${V.h}°: de figuur past niet.`;
    $('#vtab').innerHTML=rw('gedraaid over',`${V.h}°`)+(V.assen?rw('aantal symmetrieassen',S.assen.length):'');
    caption(esc(S.naam),'De oranje figuur met de stippelrand is de gedraaide kopie.');return;}
  const as={s:V.as,k:V.k},f=V.soort==='spiegel'?spiegelP(as):V.soort==='schuif'?schuifP(V.dx,V.dy):draaiVrij(V.g,V.M),b=V.p.map(f);
  TK={get:k=>k==='M'?V.M:V.p[+k],zet:(k,x,y)=>{if(k==='M')V.M=[x,y];else V.p=V.p.map((q,i)=>i===+k?[x,y]:q);vrijBeeld();},stap:1};
  toon(rooster({figs:[{pts:b,cls:'s-beeld',letters:['A′','B′','C′']},{pts:V.p,letters:['A','B','C'],ver:26}],assen:V.soort==='spiegel'?[as]:[],pijlen:V.soort==='schuif'&&(V.dx||V.dy)?[[V.p[0],b[0]]]:[],lijnen:V.soort==='spiegel'?[[V.p[0],b[0]]]:V.soort==='draai'?[[V.M,V.p[0]],[V.M,b[0]]]:[],
    extra:V.p.map((q,i)=>vrijHandle(i,q,'Punt '+L4[i])).join('')+(V.soort==='draai'?vrijHandle('M',V.M,'Draaipunt M')+letter(px(V.M[0])+16,py(V.M[1])-14,'M','s-letter b','start'):''),alt:'Driehoek ABC en zijn beeld'}));
  const g=V.g,as2=V.as==='op'?`y = x ${V.k<0?'−':'+'} ${Math.abs(V.k)}`:V.as==='neer'?`y = −x ${V.k<0?'−':'+'} ${Math.abs(V.k)}`:`${V.as==='v'?'x':'y'} = ${nl(V.k)}`;
  $('#vform').textContent=V.soort==='spiegel'?`Spiegelen in de lijn ${V.k||V.as==='v'||V.as==='h'?as2:V.as==='op'?'y = x':'y = −x'}`:V.soort==='schuif'?`${Math.abs(V.dx)} ${V.dx<0?'naar links':'naar rechts'} en ${Math.abs(V.dy)} ${V.dy<0?'omlaag':'omhoog'}`:`${Math.abs(g)}° ${g<0?'rechtsom':'linksom'} om M`;
  const c=q=>pt(r1(q[0]),r1(q[1]));$('#vtab').innerHTML=[0,1,2].map(i=>rw(`${L4[i]}${c(V.p[i])}`,`${L4[i]}′${c(b[i])}`)).join('');
  caption({spiegel:'Spiegelen',schuif:'Verschuiven',draai:'Draaien'}[V.soort],{spiegel:'Elk punt ligt even ver van de as als zijn spiegelbeeld.',schuif:'Alle punten maken dezelfde stappen.',draai:'M blijft liggen. Elk punt houdt zijn afstand tot M.'}[V.soort]);
}

/* ---------- Uitleg ---------- */
const LV=[[1,0],[4,1],[2,3]],LVb=LV.map(schuifP(-7,2)),DR=[[1,1],[5,2],[2,4]],paarBeeld=(v,f,x={})=>rooster({figs:[{pts:v,letters:letters(v)},{pts:v.map(f),cls:'s-beeld',letters:letters(v,'′')}],...x});
const WALKS=[
  {n:'Spiegelen',s:[
    {id:'spiegelen',t:'Spiegelen in een lijn',p:'De lijn waarin je spiegelt heet de <b>spiegelas</b>. Een punt en zijn spiegelbeeld liggen <b>even ver</b> van de spiegelas, recht tegenover elkaar. A′ (zeg: A-accent) is het beeld van A.',sc:()=>paarBeeld(VB1,spiegelP({s:'v',k:0}),{assen:[{s:'v',k:0}],lijnen:VB1.map(p=>[p,spiegelP({s:'v',k:0})(p)]),alt:'Driehoek ABC gespiegeld in de y-as'})},
    {id:'schuine-as',t:'Een schuine spiegelas',p:'Loopt de spiegelas schuin? Steek hem dan <b>loodrecht</b> over. Op een rooster ga je schuin door de hoekpunten van de hokjes. Aan de andere kant ga je even ver door.',sc:()=>{const v=[[-4,1],[-1,3],[-5,4]],a={s:'op',k:0};return paarBeeld(v,spiegelP(a),{assen:[a],lijnen:v.map(p=>[p,spiegelP(a)(p)]),alt:'Driehoek gespiegeld in een schuine lijn'});}}]},
  {n:'Symmetrieassen',s:[
    {id:'lijnsymmetrie',t:'Lijnsymmetrie',p:'Kun je een figuur zó vouwen dat de twee helften precies op elkaar passen? Dan is de figuur <b>lijnsymmetrisch</b>. De vouwlijn heet de <b>symmetrieas</b>.',sc:()=>figuur('vlieger',{assen:SYM.vlieger.assen})},
    {id:'assen-tellen',t:'Alle assen vinden',p:'Zoek assen door de <b>hoekpunten</b> en door het <b>midden van de zijden</b>. Een vierkant heeft er 4. Een gelijkzijdige driehoek heeft er 3. Een parallellogram heeft er geen.',sc:()=>figuur('vierkant',{assen:SYM.vierkant.assen})}]},
  {n:'Verschuiven',s:[
    {id:'verschuiven',t:'Verschuiven',p:'Bij <b>verschuiven</b> maakt elk punt dezelfde stappen. Hier gaat elk punt 7 naar links en 2 omhoog. De vorm, de grootte en de stand blijven gelijk.',sc:()=>paarBeeld(LV,schuifP(-7,2),{pijlen:LV.map((p,i)=>[p,LVb[i]]),alt:'Driehoek verschoven naar links en omhoog'})}]},
  {n:'Draaien',s:[
    {id:'draaien',t:'Draaien om een punt',p:'Je draait om een <b>draaipunt</b> M. Bij een draai hoort een <b>hoek</b> en een <b>richting</b>. Linksom is tegen de klok in. Hier draait de driehoek 90° linksom.',sc:()=>paarBeeld(DR,draaiP(90,[0,0]),{punten:[[0,0,'M','mid']],lijnen:[[[0,0],DR[1]],[[0,0],draaiP(90,[0,0])(DR[1])]],alt:'Driehoek 90 graden linksom gedraaid om M'})},
    {id:'draaisymmetrie',t:'Draaisymmetrie',p:'Past een figuur op zichzelf voordat hij helemaal rond is? Dan is hij <b>draaisymmetrisch</b>. De <b>kleinste draaihoek</b> is 360° : het aantal keer dat hij past. Bij deze propeller: 360° : 3 = 120°.',sc:()=>figuur('propeller',{punt:true})},
    {id:'puntsymmetrie',t:'Puntsymmetrie',p:'Past een figuur na een <b>halve draai</b> (180°) op zichzelf? Dan is hij <b>puntsymmetrisch</b>. Je kunt ook zeggen: elk punt heeft een maatje precies aan de andere kant van het midden.',sc:()=>figuur('parallellogram',{punt:true,tekstje:'op zijn kop: precies hetzelfde'})}]},
  {n:'Patronen',s:[
    {id:'schuifsymmetrie',t:'Schuifsymmetrie',p:'Een patroon dat eindeloos doorloopt, kan na <b>verschuiven</b> weer op zichzelf passen. Dat heet <b>schuifsymmetrie</b>. Je ziet het bij behang, hekken en stoeptegels. Hier past het patroon na 6 hokjes.',sc:()=>rooster({getallen:false,extra:strook(3,true)+strook(3,true,{schuif:6,cls:'s-beeld',y:-3})+letter(280,py(-5)+4,'6 hokjes verschoven: past','s-tekst'),alt:'Een patroon van driehoeken die om en om op hun kop staan'})},
    {id:'vlakvulling',t:'Vlakvulling',p:'Een <b>vlakvulling</b> bedekt een vloer zonder gaten en zonder overlap. Rond elk punt is het samen <b>360°</b>. Een zeshoek heeft hoeken van 120°. Er passen er precies 3, want 3 × 120° = 360°.',sc:()=>rondom(6,3)}]},
  {n:'Herkennen',s:[
    {id:'herkennen',t:'Welke verplaatsing is het?',p:'Ligt het beeld precies hetzelfde? Dan is het <b>verschoven</b>. Lopen de letters A, B, C de andere kant om? Dan is het <b>gespiegeld</b>. Lopen ze dezelfde kant om, maar ligt het anders? Dan is het <b>gedraaid</b>.',sc:()=>{const v=[[-6,1],[-3,2],[-5,5]],a=v.map(spiegelP({s:'v',k:0}));return rooster({figs:[{pts:v,letters:letters(v)},{pts:a,cls:'s-beeld',letters:letters(v,'′')}],alt:'Een figuur en zijn beeld; de letters lopen de andere kant om'});}}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-diagonaal',t:'Diagonaal van een rechthoek',p:'De diagonaal van een <b>rechthoek</b> is geen symmetrieas. Je hebt dan wel twee gelijke helften, maar ze passen na het <b>vouwen</b> niet op elkaar.',sc:()=>foutBeeld('rechthoek: 4 symmetrieassen','rechthoek: 2 symmetrieassen\nde diagonalen tellen niet')},
    {id:'fout-tussenruimte',t:'De ruimte tussen de figuren',p:'Tel bij verschuiven niet de ruimte <b>tussen</b> de figuren. Tel van een hoekpunt naar <b>hetzelfde</b> hoekpunt van het beeld.',sc:()=>foutBeeld('tel van de rand\nnaar de volgende rand','tel van A naar A′')},
    {id:'fout-recht-over',t:'Recht oversteken bij een schuine as',p:'Bij een schuine spiegelas steek je niet recht omlaag of opzij over. De weg van A naar A′ staat <b>loodrecht</b> op de as.',sc:()=>foutBeeld('van A recht omlaag\nover de schuine as','van A loodrecht\nover de schuine as')},
    {id:'fout-draai-punt',t:'Draaisymmetrie is niet altijd puntsymmetrie',p:'Een gelijkzijdige driehoek past na 120° op zichzelf, maar niet na <b>180°</b>. Hij is dus draaisymmetrisch en <b>niet</b> puntsymmetrisch.',sc:()=>figuur('driehoek3',{draai:180,punt:true,tekstje:'180° gedraaid: past niet'})}]},
];

const LAB={id:'symmetrie-en-verplaatsen',titel:'Symmetrie en verplaatsen',LEVELS,startBeeld,startCap:'Spiegelen, verschuiven en draaien',WALKS,HULP,renderVrij,
  leerpadNoot:'Eigenschappen van driehoeken en vierhoeken oefen je bij <a href="vlakke-figuren/index.html">Vlakke figuren</a>.',
  uitlegInfo:['Wat is een verplaatsing?','Je legt een figuur ergens anders neer door te spiegelen, te verschuiven of te draaien. De vorm en de grootte blijven gelijk.'],
  doelen:['Je kunt een figuur spiegelen in een lijn, ook in een schuine lijn.','Je kunt de symmetrieassen van een figuur vinden.','Je kunt een figuur verschuiven en vertellen hoe een figuur is verschoven.','Je kunt een figuur een kwartslag of een halve slag draaien om een punt.','Je kunt de kleinste draaihoek van een figuur berekenen.','Je weet wat puntsymmetrie is en je kunt spiegelen in een punt.','Je kunt herkennen welke verplaatsing is gebruikt.','Je kunt schuifsymmetrie herkennen en onderzoeken of een tegel het vlak vult.'],
  opRij:`<table><thead><tr><th>figuur</th><th>symmetrieassen</th><th>kleinste draaihoek</th><th>puntsymmetrisch</th></tr></thead><tbody>${['vierkant','rechthoek','ruit','parallellogram','driehoek3','vijfhoek','zeshoek','vlieger'].map(k=>{const S=SYM[k];return `<tr><td>${S.naam}</td><td>${S.assen.length}</td><td>${S.orde>1?nl(360/S.orde)+'°':'geen'}</td><td>${S.orde%2?'nee':'ja'}</td></tr>`;}).join('')}</tbody></table>
    <p class="hand">Spiegelen: even ver, loodrecht oversteken · verschuiven: elk punt dezelfde stappen · draaien: even ver van M · vlakvulling: rond elk punt 360°.</p>`};
