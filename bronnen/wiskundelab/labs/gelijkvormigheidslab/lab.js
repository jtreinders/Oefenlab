/* Gelijkvormigheidslab: vergrotingsfactor, verhoudingstabel, gelijke hoeken, zandloper en snavel. */
const VB=560,VH=520,f1=n=>+n.toFixed(1);
const tk=(x,y,t,c,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
const T=.051;
/* ---------- een figuur tekenen ----------
   P: {naam:[x,y]} (y omhoog), lijnen: [['A','B',label,klasse]], vlakken: [[namen…, klasse]], bogen: [{p,a,b,t,k}] */
function figuur(P,lijnen,{vlakken=[],bogen=[],titel='',alt='',extra=[]}={}){
  const pts=Object.values(P).concat(extra),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const m=64,top=titel?70:40,s=Math.min((VB-2*m)/(x1-x0||1),(VH-top-m)/(y1-y0||1)),ox=(VB-(x1-x0)*s)/2,oy=top+(VH-top-m-(y1-y0)*s)/2;
  const X=p=>ox+(p[0]-x0)*s,Y=p=>oy+(y1-p[1])*s,S=n=>[X(P[n]),Y(P[n])];
  const cx=xs.reduce((a,b)=>a+b,0)/xs.length,cy=ys.reduce((a,b)=>a+b,0)/ys.length,C=[X([cx,cy]),Y([cx,cy])];
  let o=titel?tk(VB/2,40,titel,'gv-titel'):'';
  vlakken.forEach(v=>{const k=v.at(-1),n=v.slice(0,-1);o+=`<polygon class="gv-vlak ${k}" points="${n.map(q=>S(q).map(f1).join(',')).join(' ')}"/>`;});
  lijnen.forEach(([a,b,lab,k])=>{const [ax,ay]=S(a),[bx,by]=S(b);o+=`<line class="gv-lijn ${k||''}" x1="${f1(ax)}" y1="${f1(ay)}" x2="${f1(bx)}" y2="${f1(by)}"/>`;
    if(lab){const mx=(ax+bx)/2,my=(ay+by)/2,dx=by-ay,dy=-(bx-ax),l=Math.hypot(dx,dy)||1;let nx=dx/l,ny=dy/l;if((mx+nx*10-C[0])**2+(my+ny*10-C[1])**2<(mx-C[0])**2+(my-C[1])**2){nx=-nx;ny=-ny;}
      o+=tk(mx+nx*24,my+ny*24+6,lab,'gv-maat');}});
  bogen.forEach(g=>{const A=S(g.p),hk=q=>Math.atan2(-(Y(P[q])-A[1]),X(P[q])-A[0]),t1=hk(g.a);let d=hk(g.b)-t1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
    const r=g.r||26,p1=[A[0]+r*Math.cos(t1),A[1]-r*Math.sin(t1)],p2=[A[0]+r*Math.cos(t1+d),A[1]-r*Math.sin(t1+d)],mm=t1+d/2;
    o+=`<path class="gv-boog ${g.k||''}" d="M${f1(p1[0])} ${f1(p1[1])} A${r} ${r} 0 0 ${d>0?0:1} ${f1(p2[0])} ${f1(p2[1])}"/>`;if(g.t)o+=tk(A[0]+(r+18)*Math.cos(mm),A[1]-(r+18)*Math.sin(mm)+6,g.t,'gv-hoektxt '+(g.k||''));});
  Object.keys(P).forEach(n=>{if(n.startsWith('_'))return;const [x,y]=S(n),l=Math.hypot(x-C[0],y-C[1])||1;o+=`<circle class="gv-pt" cx="${f1(x)}" cy="${f1(y)}" r="4"/>`+tk(x+(x-C[0])/l*20,y+(y-C[1])/l*20+7,n,'gv-naam');});
  /* Naam voor schermlezers: wat de figuur is plus de gegeven maten (LABSTIJL §10). */
  const namen=Object.keys(P).filter(n=>!n.startsWith('_')),maten=lijnen.filter(l=>l[2]&&!l[0].startsWith('_')).map(([a,b,lab])=>`${a}${b} = ${lab}`);
  if(!alt)alt=(titel||'Figuur')+(namen.length?' met de punten '+namen.join(', '):'');
  if(maten.length)alt+='. Gegeven: '+maten.join(', ');
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt};
}
// Driehoek uit drie zijden: hoekpunt P0 in de oorsprong, P1 op de x-as.
function uitZijden(a01,a02,a12){const c=(a01*a01+a02*a02-a12*a12)/(2*a01*a02),h=Math.acos(klem(c,-1,1));return [[0,0],[a01,0],[a02*Math.cos(h),a02*Math.sin(h)]];}
const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]],add=(p,q)=>[p[0]+q[0],p[1]+q[1]],mul=(p,k)=>[p[0]*k,p[1]*k];
const FACT=[1.5,2,2.5,3,0.5,4];
const zijden=()=>{let a,b,c;do{a=rnd(3,9);b=rnd(3,9);c=rnd(3,9);}while(a+b<=c+1||a+c<=b+1||b+c<=a+1);return [a,b,c];};

/* ---------- zandloper en snavel ---------- */
// Zandloper: AB ∥ CD, AC en BD snijden in S. Driehoek SAB ~ SCD met factor f.
function zandloper(SA,SB,AB,f){const [s,a,b]=uitZijden(SA,SB,AB).map(p=>[p[0],p[1]]);const hm=Math.PI/2-Math.atan2((a[1]+b[1])/2,(a[0]+b[0])/2),rot=p=>[p[0]*Math.cos(hm)-p[1]*Math.sin(hm),p[0]*Math.sin(hm)+p[1]*Math.cos(hm)];
  const A=rot(a),B=rot(b);return {S:[0,0],A,B,C:mul(A,-f),D:mul(B,-f)};}
// Snavel: driehoek ABC met DE ∥ BC, D op AB, E op AC, AD = f · AB.
function snavel(AB,AC,BC,f){const [b,c,a0]=uitZijden(BC,AB,AC);// B in oorsprong, C op x-as, A boven
  const B=b,C=c,A=a0,D=add(A,mul(sub(B,A),f)),E=add(A,mul(sub(C,A),f));return {A,B,C,D,E};}

/* ---------- Oefenen ---------- */
function vFactor(){
  const [a,b,c]=zijden(),f=kies(FACT),nm=kies([['A','B','C','P','Q','R'],['K','L','M','X','Y','Z']]),zoek=rnd(1,2);
  const L1=[a,b,c],L2=L1.map(x=>x*f),pts=uitZijden(c,b,a),sh=c*1.4;
  const P={[nm[0]]:pts[0],[nm[1]]:pts[1],[nm[2]]:pts[2]};const Q={[nm[3]]:add(mul(pts[0],f),[sh,0]),[nm[4]]:add(mul(pts[1],f),[sh,0]),[nm[5]]:add(mul(pts[2],f),[sh,0])};
  const zn=[`${nm[1]}${nm[2]}`,`${nm[0]}${nm[2]}`,`${nm[0]}${nm[1]}`],zn2=[`${nm[4]}${nm[5]}`,`${nm[3]}${nm[5]}`,`${nm[3]}${nm[4]}`];
  const bek=[0,1,2].filter(i=>i!==zoek)[0];
  const lab1=[nl(a),zoek===1?nl(b):nl(b),nl(c)],lab2=[0,1,2].map(i=>i===zoek?'?':i===bek?nl(L2[i]):null);
  const lijnen=fa=>[[nm[1],nm[2],lab1[0]],[nm[0],nm[2],lab1[1]],[nm[0],nm[1],lab1[2]],[nm[4],nm[5],fa>=2&&zoek===0?nl(r1(L2[0])):lab2[0]],[nm[3],nm[5],fa>=2&&zoek===1?nl(r1(L2[1])):lab2[1]],[nm[3],nm[4],fa>=2&&zoek===2?nl(r1(L2[2])):lab2[2]]];
  return {tag:'vergrotingsfactor',ask:`Driehoek ${nm.slice(3).join('')} is een vergroting (of verkleining) van driehoek ${nm.slice(0,3).join('')}. ${zn[bek]} = ${nl(L1[bek])} en ${zn2[bek]} = ${nl(L2[bek])}.`,big:`Bereken ${zn2[zoek]}.`,cap:['Vergrotingsfactor','Deel een zijde van de beeldfiguur door de bijbehorende zijde.'],
    scene:fa=>figuur({...P,...Q},lijnen(fa),{vlakken:[[...nm.slice(0,3),'v1'],[...nm.slice(3),'v2']],alt:'Twee gelijkvormige driehoeken'}),
    steps:[{t:'Vergrotingsfactor',type:'getal',hint:`${zn2[bek]} : ${zn[bek]}`,velden:[{l:'factor',a:f,tol:.005}],diag:[[1/f,'Je hebt omgekeerd gedeeld: nieuw gedeeld door oud.'],[L2[bek]-L1[bek],'Gelijkvormig is keer, niet plus.']],tip:`${nl(L2[bek])} : ${nl(L1[bek])}`,uit:`factor = ${nl(L2[bek])} : ${nl(L1[bek])} = ${nl(f)}`},
      {t:`Bereken ${zn2[zoek]}`,type:'getal',hint:`${zn2[zoek]} = ${nl(f)} × ${zn[zoek]}`,velden:[{l:zn2[zoek],a:L2[zoek],tol:T}],diag:[[L1[zoek]/f,'Bij een vergroting vermenigvuldig je met de factor.',T],[L1[zoek]+L2[bek]-L1[bek],'Gelijkvormig is keer, niet plus.',T]].filter(d=>Math.abs(d[0]-L2[zoek])>T),tip:`${nl(f)} × ${nl(L1[zoek])}`,uit:`${zn2[zoek]} = ${nl(f)} × ${nl(L1[zoek])} = ${nl(L2[zoek])}`}],
    res:`factor ${nl(f)}: ${zn2[zoek]} = ${nl(L2[zoek])}`};
}
function tabelBeeld(boven,onder,titel,vraag){
  const w=120,x0=(VB-2*w)/2,y0=200;let o=tk(VB/2,120,titel,'gv-titel');
  [[0,0],[1,0],[0,1],[1,1]].forEach(([i,j])=>{o+=`<rect class="gv-cel" x="${x0+i*w}" y="${y0+j*70}" width="${w}" height="70"/>`;o+=tk(x0+i*w+w/2,y0+j*70+44,[boven,onder][j][i],'gv-celtxt'+([boven,onder][j][i]==='x'?' x':''));});
  if(vraag)o+=`<path class="gv-pijl" d="M${x0+w/2} ${y0+35} L${x0+w*1.5} ${y0+105}"/><path class="gv-pijl" d="M${x0+w*1.5} ${y0+35} L${x0+w/2} ${y0+105}"/>`+tk(VB/2,y0+190,vraag,'gv-maat');
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:`Verhoudingstabel ${boven.join(' en ')} boven, ${onder.join(' en ')} onder`};
}
function vTabel(){
  const a=rnd(2,9),b=rnd(2,12),k=kies([1.5,2,2.5,3,4,0.5,1.2]),c=r1(a*k);if(!Number.isInteger(c*10)||a===b)return vTabel();const x=b*k,pos=rnd(0,1);
  const boven=pos?[nl(a),nl(b)]:[nl(b),nl(a)],onder=pos?[nl(c),'x']:['x',nl(c)];
  return {tag:'verhoudingstabel',ask:'Gegeven is een verhoudingstabel.',big:'Bereken x met kruislings vermenigvuldigen.',cap:['Kruislings vermenigvuldigen','In een verhoudingstabel zijn de kruisproducten gelijk.'],
    scene:fa=>tabelBeeld(boven,fa>=2?onder.map(t=>t==='x'?nl(r2(x)):t):onder,'Verhoudingstabel',fa>=1?`${nl(a)} · x = ${nl(b)} · ${nl(c)}`:''),
    steps:[{t:'Kruisproducten',tussen:true,type:'keuze',hint:'Vermenigvuldig schuin over.',opts:hussel([{t:`${nl(a)} · x = ${nl(b)} · ${nl(c)}`,ok:true},{t:`${nl(b)} · x = ${nl(a)} · ${nl(c)}`,f:'Vermenigvuldig de getallen die schuin tegenover elkaar staan.'}]),uit:`${nl(a)} · x = ${nl(b*c)}`},
      {t:'Bereken x',type:'getal',hint:`Deel ${nl(b*c)} door ${nl(a)}.`,velden:[{l:'x =',a:x,tol:T}],diag:[[a*c/b,'Kijk welke getallen schuin tegenover elkaar staan.',T],[b+c-a,'In een verhoudingstabel vermenigvuldig je, je telt niet op.',T]].filter(d=>Math.abs(d[0]-x)>T),tip:`${nl(b*c)} : ${nl(a)}`,uit:`x = ${nl(b*c)} : ${nl(a)} = ${nl(x)}`}],
    res:`x = ${nl(x)}`};
}
/* gelijke hoeken bij twee evenwijdige lijnen en een snijlijn */
function hoekenBeeld(h,mark,vraag,toonVraag){
  const P={_a1:[-6,2],_a2:[6,2],_b1:[-6,-2],_b2:[6,-2]},r=h*Math.PI/180,d=[Math.cos(r),Math.sin(r)],k=2/Math.sin(r);
  P.S1=mul(d,k*.5);P.S2=mul(d,-k*.5);P.S1=[P.S1[0],2];P.S2=[P.S2[0],-2];const s1=add(P.S1,mul(d,2.6)),s2=sub(P.S2,mul(d,2.6));P._t1=s1;P._t2=s2;
  // hoeken 1–4 bij S1 en 5–8 bij S2: 1 rechtsboven, 2 linksboven, 3 linksonder, 4 rechtsonder
  const dir={1:['_a2','_t1'],2:['_t1','_a1'],3:['_a1','_t2'],4:['_t2','_a2'],5:['_b2','_t1'],6:['_t1','_b1'],7:['_b1','_t2'],8:['_t2','_b2']};
  const boog=(n,t,k)=>{const [a,b]=dir[n],p=n<=4?'S1':'S2';return {p,a:a==='_t2'&&p==='S1'?'S2':a==='_t1'&&p==='S2'?'S1':a,b:b==='_t2'&&p==='S1'?'S2':b==='_t1'&&p==='S2'?'S1':b,t,k,r:30};};
  const val=n=>n%2===1?h:180-h,bogen=[boog(mark,`${val(mark)}°`,'gegeven')];if(toonVraag)bogen.push(boog(vraag,toonVraag,'vraag'));
  return figuur({...P},[['_a1','_a2',null,'ev'],['_b1','_b2',null,'ev'],['_t1','_t2']],{bogen,alt:'Twee evenwijdige lijnen en een snijlijn'});
}
function vHoeken(){
  const h=rnd(35,75),mark=rnd(1,8),vraag=kies([1,2,3,4,5,6,7,8].filter(n=>n!==mark));
  const zelfde=(mark+vraag)%2===0,hk=n=>n%2===1?h:180-h,w=hk(vraag),g=hk(mark);
  const rel=(()=>{const a=Math.min(mark,vraag),b=Math.max(mark,vraag),zij=n=>n<=4?0:1;
    if(!zelfde)return 'samen een gestrekte hoek van 180°';
    if(zij(a)===zij(b))return 'overstaande hoeken';
    if(b-a===4)return 'F-hoeken';
    if((a===3&&b===5)||(a===4&&b===6))return 'Z-hoeken';
    return 'een F-hoek en een overstaande hoek';})();
  const nummer=n=>`hoek ${n<=4?'S1':'S2'}${(n-1)%4+1}`;
  return {tag:'gelijke hoeken',ask:`Twee evenwijdige lijnen worden gesneden door een snijlijn. De gemarkeerde hoek is ${g}°.`,big:'Hoe groot is de hoek met het vraagteken?',cap:['Hoeken bij evenwijdige lijnen','Overstaande hoeken, F-hoeken en Z-hoeken zijn gelijk.'],
    scene:fa=>hoekenBeeld(h,mark,vraag,fa>=1?`${w}°`:'?'),
    steps:[{t:'Bereken de hoek',type:'getal',hint:'Is de gevraagde hoek even groot als de gegeven hoek, of vormen ze samen een gestrekte hoek (180°)?',velden:[{l:'hoek',a:w,e:'°'}],diag:[[180-w,'Kijk goed: is de hoek scherp of stomp?']],tip:zelfde?'Deze hoeken zijn gelijk.':`180° − ${g}°`,uit:`De hoek is ${w}°: ${rel}.`}],
    res:`${w}° (${rel})`};
}
function vZandloper(){
  const [SA,SB,AB]=zijden(),f=kies([1.5,2,2.5,0.5,0.75]),z=zandloper(SA,SB,AB,f),SC=SA*f,SD=SB*f,CD=AB*f;
  const opties=[['SC',SC,'SA',SA],['SD',SD,'SB',SB],['CD',CD,'AB',AB]],gi=rnd(0,2),[gn,gw,on,ow]=opties[gi],ki=(gi+rnd(1,2))%3,[kn,kw,kon,kow]=opties[ki];
  // gegeven: drie zijden van SAB en één zijde van SCD (de bekende, kn); gevraagd: gn
  const lab={SA:nl(SA),SB:nl(SB),AB:nl(AB),SC:null,SD:null,CD:null};lab[kn]=nl(kw);lab[gn]='?';
  const L=fa=>[['A','B',lab.AB],['C','D',fa>=3&&gn==='CD'?nl(r1(CD)):lab.CD],['A','S',lab.SA],['S','C',fa>=3&&gn==='SC'?nl(r1(SC)):lab.SC],['B','S',lab.SB],['S','D',fa>=3&&gn==='SD'?nl(r1(SD)):lab.SD]];
  return {tag:'zandloper',ask:`AB is evenwijdig aan CD. SA = ${nl(SA)}, SB = ${nl(SB)}, AB = ${nl(AB)} en ${kn} = ${nl(kw)}.`,big:`Bereken ${gn}.`,cap:['Zandloperfiguur','Driehoek SAB en driehoek SCD zijn gelijkvormig.'],
    scene:fa=>figuur({A:z.A,B:z.B,S:z.S,C:z.C,D:z.D},L(fa),{vlakken:[['S','A','B','v1'],['S','C','D','v2']],bogen:fa>=1?[{p:'S',a:'A',b:'B',k:'gegeven'},{p:'S',a:'C',b:'D',k:'gegeven'}]:[],alt:'Zandloperfiguur'}),
    steps:[{t:'Waarom gelijkvormig?',tussen:true,type:'keuze',hint:'Bij S liggen twee hoeken tegenover elkaar. En AB ∥ CD.',opts:hussel([{t:'overstaande hoeken bij S en Z-hoeken bij A en C',ok:true},{t:'F-hoeken bij A en C',f:'A en C liggen aan verschillende kanten van de snijlijn: dat zijn Z-hoeken.'},{t:'alle zijden zijn even lang',f:'Gelijkvormig betekent: gelijke hoeken, niet gelijke zijden.'}]),uit:'∠ASB = ∠CSD (overstaand) en ∠A = ∠C (Z-hoeken): de driehoeken zijn gelijkvormig.'},
      {t:'Welke zijden horen bij elkaar?',tussen:true,type:'keuze',hint:'SA ligt in het verlengde van SC, SB in dat van SD.',opts:hussel([{t:`${on} hoort bij ${gn}`,ok:true},...opties.filter((o,i)=>i!==gi).map(o=>({t:`${o[2]} hoort bij ${gn}`,f:`${o[2]} hoort bij ${o[0]}.`}))]),uit:`${on} ↔ ${gn} en ${kon} ↔ ${kn}`},
      {t:`Bereken ${gn}`,type:'getal',hint:`Verhoudingstabel: ${kon} : ${kn} = ${on} : ${gn}. Of: factor = ${kn} : ${kon}.`,velden:[{l:gn,a:gw,tol:T}],diag:[[ow/f,'Je hebt door de factor gedeeld in plaats van vermenigvuldigd.',T],[ow+kw-kow,'Gelijkvormig is keer, niet plus.',T]].filter(d=>Math.abs(d[0]-gw)>T),
        tip:`factor = ${nl(kw)} : ${nl(kow)} = ${nl(f)}`,uit:`${gn} = ${nl(f)} × ${nl(ow)} = ${nl(gw)}`}],
    res:`${gn} = ${nl(gw)}`};
}
function vSnavel(xStellen=false){
  const [AB,AC,BC]=zijden(),f=kies([0.25,0.4,0.5,0.6,0.75,1/3,2/3]),s=snavel(AB,AC,BC,f),AD=AB*f,DE=BC*f,DB=AB-AD;
  if(xStellen){ // AD = x, DB gegeven, DE en BC gegeven
    const x=AD,L=fa=>[['A','D',fa>=2?nl(r1(x)):'x'],['D','B',nl(r2(DB))],['B','C',nl(BC)],['D','E',nl(r2(DE))],['A','E',null],['E','C',null]];
    return {tag:'x stellen',ask:`DE is evenwijdig aan BC. DB = ${nl(r2(DB))}, DE = ${nl(r2(DE))} en BC = ${nl(BC)}.`,big:'Bereken AD.',cap:['x stellen','Noem AD = x. Dan is AB = x + DB.'],
      scene:fa=>figuur(s,L(fa),{vlakken:[['A','B','C','v1'],['A','D','E','v2']],alt:'Snavelfiguur'}),
      steps:[{t:'Stel de verhoudingstabel op',tussen:true,type:'keuze',hint:'Driehoek ADE hoort bij driehoek ABC: AD ↔ AB en DE ↔ BC.',opts:hussel([{t:`x : (x + ${nl(r2(DB))}) = ${nl(r2(DE))} : ${nl(BC)}`,ok:true},{t:`x : ${nl(r2(DB))} = ${nl(r2(DE))} : ${nl(BC)}`,f:'AD hoort bij AB, en AB is x + DB, niet DB.'}]),uit:`x : (x + ${nl(r2(DB))}) = ${nl(r2(DE))} : ${nl(BC)}`},
        {t:'Los op',type:'getal',hint:`Kruislings: ${nl(BC)} · x = ${nl(r2(DE))} · (x + ${nl(r2(DB))}). Breng de x'en naar één kant.`,velden:[{l:'AD = x =',a:x,tol:T}],diag:[[DB*DE/BC,'AD hoort bij AB = x + DB, niet bij DB.',T]].filter(d=>Math.abs(d[0]-x)>T),
          tip:`${nl(BC)}x − ${nl(r2(DE))}x = ${nl(r2(DE*DB))}`,uit:`${nl(r2(BC-DE))}x = ${nl(r2(DE*DB))}, dus x ≈ ${nl(r1(x))}`}],
      res:`AD ≈ ${nl(r1(x))}`};}
  const zoekDE=Math.random()<.5,L=fa=>[['A','D',nl(r2(AD))],['D','B',null],['A','B',null],['B','C',zoekDE?nl(BC):(fa>=2?nl(r1(BC)):'?')],['D','E',zoekDE?(fa>=2?nl(r1(DE)):'?'):nl(r2(DE))],['A','E',null],['E','C',null]];
  const doel=zoekDE?DE:BC;
  return {tag:'snavel',ask:`DE is evenwijdig aan BC. AD = ${nl(r2(AD))}, AB = ${nl(AB)} en ${zoekDE?`BC = ${nl(BC)}`:`DE = ${nl(r2(DE))}`}.`,big:`Bereken ${zoekDE?'DE':'BC'}.`,cap:['Snavelfiguur','Driehoek ADE en driehoek ABC zijn gelijkvormig (F-hoeken).'],
    scene:fa=>figuur(s,L(fa).concat([['A','B',null]]),{vlakken:[['A','B','C','v1'],['A','D','E','v2']],bogen:fa>=1?[{p:'D',a:'A',b:'E',k:'gegeven'},{p:'B',a:'A',b:'C',k:'gegeven'}]:[],alt:'Snavelfiguur'}),
    steps:[{t:'Welke zijden horen bij elkaar?',tussen:true,type:'keuze',hint:'De kleine driehoek ADE zit in de grote driehoek ABC.',opts:hussel([{t:'AD ↔ AB en DE ↔ BC',ok:true},{t:'AD ↔ DB en DE ↔ BC',f:'DB is geen zijde van driehoek ABC. AD hoort bij de hele zijde AB.'}]),uit:'AD ↔ AB en DE ↔ BC'},
      {t:`Bereken ${zoekDE?'DE':'BC'}`,type:'getal',hint:`factor = AD : AB of AB : AD`,velden:[{l:zoekDE?'DE':'BC',a:doel,tol:T}],diag:[[zoekDE?BC*DB/AB:DE*AB/DB,'Gebruik AB, niet DB.',T],[zoekDE?BC/f:DE*f,'Vergroten of verkleinen? Kijk of de gevraagde zijde in de kleine of de grote driehoek ligt.',T]].filter(d=>Math.abs(d[0]-doel)>T),
        tip:zoekDE?`${nl(BC)} × ${nl(r2(AD))} : ${nl(AB)}`:`${nl(r2(DE))} × ${nl(AB)} : ${nl(r2(AD))}`,uit:`${zoekDE?'DE':'BC'} ≈ ${nl(r1(doel))}`}],
    res:`${zoekDE?'DE':'BC'} ≈ ${nl(r1(doel))}`};
}
function piramide(a,f,lab){
  // vierkante piramide T.ABCD in schuine projectie; doorsnede PQRS op fractie f van T af
  const k=.45,P3=(x,y,z)=>[x+y*k*.7,z+y*k*.7],h=a*1.1,B3=[[0,0,0],[a,0,0],[a,a,0],[0,a,0]],T3=[a/2,a/2,h];
  const pt3=(p,q)=>p.map((v,i)=>v+(q[i]-v)*f),pts={A:P3(...B3[0]),B:P3(...B3[1]),C:P3(...B3[2]),D:P3(...B3[3]),T:P3(...T3)};
  ['P','Q','R','S'].forEach((n,i)=>pts[n]=P3(...pt3(T3,B3[i])));
  const L=[['A','B',lab.AB],['B','C'],['C','D',null,'verborgen'],['D','A',null,'verborgen'],['T','A',lab.TA],['T','B'],['T','C'],['T','D',null,'verborgen'],['P','Q',lab.PQ,'ev'],['Q','R',null,'ev'],['R','S',null,'ev verborgen'],['S','P',null,'ev verborgen']];
  if(lab.TP)L.push(['T','P',lab.TP,'deel']);
  return figuur(pts,L,{vlakken:[['T','A','B','v1'],['T','P','Q','v2']],alt:'Piramide T.ABCD met doorsnede PQRS evenwijdig aan het grondvlak'});
}
function vRuimte(){
  const a=kies([4,6,8,10,12]),TA=rnd(6,15),f=kies([.25,.4,.5,.6,.75,1/3,2/3]),TP=r2(TA*f),PQ=a*f;
  return {tag:'in de ruimte',ask:`Piramide T.ABCD heeft een vierkant grondvlak met AB = ${a}. TA = ${TA}. Het vlak PQRS is evenwijdig aan het grondvlak, met TP = ${nl(TP)}.`,big:'Bereken PQ.',cap:['Gelijkvormigheid in de ruimte','Zoek in een zijvlak een snavelfiguur: driehoek TPQ en driehoek TAB.'],
    scene:fa=>piramide(a,f,{AB:String(a),TA:String(TA),TP:nl(TP),PQ:fa>=2?nl(r1(PQ)):'?'}),
    steps:[{t:'Welke driehoeken zijn gelijkvormig?',tussen:true,type:'keuze',hint:'PQ ligt in het zijvlak TAB en is evenwijdig aan AB.',opts:hussel([{t:'driehoek TPQ en driehoek TAB',ok:true},{t:'driehoek TPQ en driehoek ABC',f:'ABC ligt in het grondvlak. Kijk in het zijvlak TAB.'},{t:'vierkant PQRS en driehoek TAB',f:'Een vierkant en een driehoek zijn niet gelijkvormig.'}]),uit:'Driehoek TPQ ~ driehoek TAB (snavel in het zijvlak).'},
      {t:'Bereken PQ',type:'getal',hint:`TP : TA = PQ : AB`,velden:[{l:'PQ',a:PQ,tol:T}],diag:[[a*(TA-TP)/TA,'Gebruik TP, niet PA: TP hoort bij TA.',T],[a*TA/TP,'Omgekeerd: PQ is kleiner dan AB.',T]].filter(d=>Math.abs(d[0]-PQ)>T),tip:`${a} × ${nl(TP)} : ${TA}`,uit:`PQ = ${a} × ${nl(TP)} : ${TA} ≈ ${nl(r1(PQ))}`}],
    res:`PQ ≈ ${nl(r1(PQ))}`};
}
function vBewijs(){
  const zand=Math.random()<.5;
  const st=zand?[
    ['∠ASB = ∠CSD',[['overstaande hoeken',1],['F-hoeken',0],['Z-hoeken',0]]],
    ['∠BAS = ∠DCS',[['Z-hoeken, want AB ∥ CD',1],['F-hoeken, want AB ∥ CD',0],['overstaande hoeken',0]]],
    ['dus △SAB ~ △SCD',[['twee paar gelijke hoeken (hh)',1],['alle zijden zijn gelijk',0],['de driehoeken zijn even groot',0]]]]
   :[
    ['∠DAE = ∠BAC',[['gemeenschappelijke hoek',1],['overstaande hoeken',0],['Z-hoeken',0]]],
    ['∠ADE = ∠ABC',[['F-hoeken, want DE ∥ BC',1],['Z-hoeken, want DE ∥ BC',0],['gemeenschappelijke hoek',0]]],
    ['dus △ADE ~ △ABC',[['twee paar gelijke hoeken (hh)',1],['DE is half zo lang als BC',0],['de driehoeken hebben dezelfde oppervlakte',0]]]];
  const fig=zand?(()=>{const z=zandloper(5,4,6,1.5);return figuur({A:z.A,B:z.B,S:z.S,C:z.C,D:z.D},[['A','B'],['C','D'],['A','S'],['S','C'],['B','S'],['S','D']],{vlakken:[['S','A','B','v1'],['S','C','D','v2']],alt:'Zandloper met AB evenwijdig aan CD'});})()
    :figuur(snavel(8,7,7,.5),[['A','B'],['A','C'],['B','C'],['D','E']],{vlakken:[['A','B','C','v1'],['A','D','E','v2']],alt:'Snavel met DE evenwijdig aan BC'});
  return {tag:'bewijzen',ask:zand?'Gegeven: AB ∥ CD. Te bewijzen: △SAB ~ △SCD.':'Gegeven: DE ∥ BC. Te bewijzen: △ADE ~ △ABC.',big:'Geef bij elke stap de reden.',cap:['Bewijzen','Een bewijs is een rij stappen. Bij elke stap hoort een reden.'],
    scene:()=>fig,
    steps:st.map(([bewering,opts])=>({t:bewering,type:'keuze',hint:'Welke regel zegt dat dit waar is?',opts:hussel(opts.map(([t,ok])=>({t,ok:!!ok,f:'Dat is hier niet de reden. Kijk naar de figuur en naar wat gegeven is.'}))),uit:`${bewering} (${opts.find(o=>o[1])[0]})`})),
    res:zand?'bewijs zandloper':'bewijs snavel'};
}
const svgBeeld=(binnen,alt,vb='0 0 600 300')=>({svg:binnen,vb,alt});
const sT=(x,y,t,a='middle',w='')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="currentColor" font-size="20"${w?` font-weight="${w}"`:''}>${t}</text>`;
const sL=(x1,y1,x2,y2,d='',b=3)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${b}"${d?` stroke-dasharray="${d}"`:''}/>`;

/* ---------- Schaal en vergroten (4 TL: 6Q–6V, 8G, 8H) ---------- */
function vSchaal(){
  const soort=kies(['kaart','terug','lijn','model']);
  if(soort==='model'){
    const n=kies([87,43.5,25,100,160]),m=kies([4.2,12.5,23,18.4,6.8]),echt=m*n/100;
    return {tag:'schaalmodel',ask:`Een modeltrein is gemaakt op schaal 1 : ${nl(n)}. Een wagon van het model is ${nl(m)} cm lang.`,big:'Hoe lang is de echte wagon in meter? Rond af op één decimaal.',cap:['Schaalmodel',`1 : ${nl(n)} betekent: alles is in het echt ${nl(n)} keer zo groot.`],
      scene:()=>svgBeeld(sL(60,200,540,200,'',6)+sT(300,160,`model ${nl(m)} cm`)+sT(300,250,`schaal 1 : ${nl(n)}`),'Schaalmodel'),
      steps:[{t:'Echte lengte in cm',tussen:true,type:'getal',hint:`${nl(m)} × ${nl(n)}`,velden:[{l:'cm',a:m*n,tol:.51}],uit:`${nl(m)} × ${nl(n)} = ${nl(Math.round(m*n*10)/10)} cm`},
        {t:'In meter',type:'getal',hint:'100 cm = 1 m: deel door 100.',velden:[{l:'m',a:Math.round(echt*10)/10,tol:.051}],diag:[[Math.round(m*n*10)/10,'Dat is in cm. Deel door 100.',.6]],uit:`≈ ${nl(Math.round(echt*10)/10)} m`}],
      res:`${nl(m)} cm op 1 : ${nl(n)} ≈ ${nl(Math.round(echt*10)/10)} m`};
  }
  if(soort==='lijn'){
    const cm=kies([2,4,5]),km=kies([1,2,5,10]),n=km*100000/cm,d=kies([3,6,7.5,9]);
    const w=cm*80;
    return {tag:'schaallijn',ask:`Onder een kaart staat een schaallijn: ${cm} cm op de kaart is ${km} km in het echt.`,big:`Wat is de schaal? En hoeveel km is ${nl(d)} cm op de kaart?`,cap:['Schaallijn','Reken eerst om naar dezelfde eenheid: 1 km = 100 000 cm.'],
      scene:()=>svgBeeld(sL(80,150,80+w,150,'',6)+sL(80,135,80,165)+sL(80+w,135,80+w,165)+sT(80+w/2,120,`${km} km`)+sT(80+w/2,200,`${cm} cm op de kaart`),'Schaallijn'),
      steps:[{t:'Schaal 1 : …',type:'getal',hint:`${km} km = ${nl(km*100000)} cm. Deel door ${cm}.`,velden:[{l:'1 :',a:n}],diag:[[km/cm,'Reken km eerst om naar cm.'],[km*1000/cm,'1 km is 100 000 cm, niet 1000.']],uit:`schaal 1 : ${nl(n)}`},
        {t:`${nl(d)} cm op de kaart`,type:'getal',hint:`${cm} cm is ${km} km. Hoeveel is dan 1 cm, en ${nl(d)} cm?`,velden:[{l:'km',a:d*km/cm}],uit:`${nl(d)} cm is ${nl(d*km/cm)} km`}],
      res:`1 : ${nl(n)}; ${nl(d)} cm = ${nl(d*km/cm)} km`};
  }
  const n=kies([25000,50000,100000,200000]),kaart=kies([2.4,3.5,4,6.2,8]),echtKm=kaart*n/100000;
  if(soort==='kaart')return {tag:'schaal',ask:`Een wandelkaart heeft schaal 1 : ${nl(n)}. Op de kaart is een route ${nl(kaart)} cm.`,big:'Hoeveel km is de route in het echt?',cap:['Schaal',`1 cm op de kaart is ${nl(n)} cm in het echt.`],
    scene:()=>svgBeeld(sL(80,150,80+kaart*55,150,'',6)+sT(80+kaart*27,120,`${nl(kaart)} cm`)+sT(300,230,`schaal 1 : ${nl(n)}`),'Kaartafstand'),
    steps:[{t:'In het echt in cm',tussen:true,type:'getal',hint:`${nl(kaart)} × ${nl(n)}`,velden:[{l:'cm',a:kaart*n}],uit:`${nl(kaart*n)} cm`},
      {t:'In km',type:'getal',hint:'1 km = 100 000 cm.',velden:[{l:'km',a:echtKm}],diag:[[kaart*n/1000,'1 km is 100 000 cm, niet 1000 cm.'],[kaart*n/100,'Dat is in meter. Deel nog door 1000.']],uit:`${nl(echtKm)} km`}],
    res:`${nl(kaart)} cm op 1 : ${nl(n)} = ${nl(echtKm)} km`};
  const echt=kies([1.5,3,4.5,6,12]),k=echt*100000/n;
  return {tag:'schaal',ask:`Een fietsroute is ${nl(echt)} km lang. Je tekent hem op een kaart met schaal 1 : ${nl(n)}.`,big:'Hoeveel cm wordt de route op de kaart?',cap:['Schaal',`Deel de echte lengte (in cm) door ${nl(n)}.`],
    scene:()=>svgBeeld(sT(300,140,`${nl(echt)} km`,'middle','700')+sT(300,200,`schaal 1 : ${nl(n)}`),'Schaal'),
    steps:[{t:'Echte lengte in cm',tussen:true,type:'getal',hint:'1 km = 100 000 cm.',velden:[{l:'cm',a:echt*100000}],uit:`${nl(echt*100000)} cm`},
      {t:'Op de kaart',type:'getal',hint:`Deel door ${nl(n)}.`,velden:[{l:'cm',a:k}],diag:[[echt*1000/n,'1 km is 100 000 cm, niet 1000 cm.']],uit:`${nl(k)} cm`}],
    res:`${nl(echt)} km op 1 : ${nl(n)} = ${nl(k)} cm`};
}
function vVergroten(){
  const k=kies([2,3,4,0.5,1.5]),dim=kies([2,2,3,3]),terug=Math.random()<.4,wat=dim===2?'oppervlakte':'inhoud',e=dim===2?'cm²':'cm³';
  if(terug){const keer=k**dim;return {tag:`van ${wat} naar factor`,ask:`Een figuur wordt ${k<1?'verkleind':'vergroot'}. De ${wat} wordt ${nl(keer)} keer zo ${k<1?'groot (dus kleiner)':'groot'}.`,big:'Wat is de vergrotingsfactor?',cap:[`Van ${wat} naar factor`,`De ${wat} gaat keer factor${dim===2?'²':'³'}. Terug: neem de ${dim===2?'wortel':'derdemachtswortel'}.`],
    scene:()=>svgBeeld(sT(300,150,`${wat} × ${nl(keer)}`,'middle','700'),'Vergroting'),
    steps:[{t:'Factor',type:'getal',hint:dim===2?`Welk getal keer zichzelf is ${nl(keer)}? √${nl(keer)}`:`Welk getal drie keer met zichzelf is ${nl(keer)}? ∛${nl(keer)}`,velden:[{l:'factor',a:k}],diag:[[keer,'Dat is hoeveel keer de '+wat+' groter wordt, niet de factor.'],[keer/dim,'Niet delen: neem de wortel.']],uit:`factor ${nl(k)}`}],
    res:`${wat} × ${nl(keer)} → factor ${nl(k)}`};}
  const oud=kies(dim===2?[12,20,35,48]:[8,15,60,250]),nieuw=oud*k**dim;
  return {tag:`${wat} bij vergroten`,ask:`Een ${dim===2?'tegel':'doos'} heeft een ${wat} van ${nl(oud)} ${e}. Hij wordt ${k<1?'verkleind':'vergroot'} met factor ${nl(k)}.`,big:`Bereken de nieuwe ${wat}.`,cap:[`${wat[0].toUpperCase()+wat.slice(1)} bij vergroten`,`Lengte × k, ${wat} × k${dim===2?'²':'³'}.`],
    scene:()=>svgBeeld(`<rect x="70" y="${dim===2?140:150}" width="80" height="80" fill="none" stroke="currentColor" stroke-width="3"/><rect x="250" y="${230-80*Math.min(k,2.5)}" width="${80*Math.min(k,2.5)}" height="${80*Math.min(k,2.5)}" fill="none" stroke="currentColor" stroke-width="3"/>`+sT(110,265,'oud')+sT(250+40*Math.min(k,2.5),265,`× ${nl(k)}`),'Oud en vergroot'),
    steps:[{t:`Hoeveel keer zo groot wordt de ${wat}?`,type:'keuze',hint:`Bij ${wat} vermenigvuldig je ${dim===2?'lengte en breedte':'lengte, breedte en hoogte'} allemaal met ${nl(k)}.`,opts:hussel([{t:`${nl(k)} keer`,f:`Dat geldt voor lengtes. Bij ${wat} vermenigvuldig je ${dim} keer.`},{t:`${nl(k**2)} keer`,ok:dim===2,f:dim===3?'Een inhoud heeft drie richtingen: factor³.':''},{t:`${nl(k**3)} keer`,ok:dim===3,f:dim===2?'Een oppervlakte heeft twee richtingen: factor².':''}])},
      {t:`Nieuwe ${wat}`,type:'getal',hint:`${nl(oud)} × ${nl(k**dim)}`,velden:[{l:e,a:nieuw}],diag:[[oud*k,`Vergeet niet: ${wat} gaat keer factor${dim===2?'²':'³'}.`]],uit:`${nl(oud)} × ${nl(k**dim)} = ${nl(nieuw)} ${e}`}],
    res:`${nl(oud)} ${e} × ${nl(k**dim)} = ${nl(nieuw)} ${e}`};
}

/* ---------- Middenparallel en zwaartelijn (vwo 3, 2.4 plus) ---------- */
function middenFig(soort,lab){
  const [A,B,C]=uitZijden(9,7,8),P={A,B,C};
  if(soort==='mp'){P.P=mul(add(A,C),.5);P.Q=mul(add(B,C),.5);
    return figuur(P,[['A','B',lab.AB],['A','C'],['B','C'],['P','Q',lab.PQ,'ev'],['A','P',null,'deel'],['P','C',null,'deel']],{vlakken:[['A','B','C','v1'],['P','Q','C','v2']],alt:'Driehoek ABC met middenparallel PQ'});}
  const M=mul(add(A,B),.5),N=mul(add(B,C),.5),Z=mul(add(add(A,B),C),1/3);P.M=M;P.N=N;P.Z=Z;
  return figuur(P,[['A','B'],['A','C'],['B','C'],['C','M',lab.CM],['A','N',null,'deel'],['C','Z',lab.CZ,'ev'],['Z','M',lab.ZM,'ev']],{vlakken:[['A','B','C','v1']],alt:'Driehoek ABC met zwaartelijnen CM en AN die elkaar snijden in Z'});
}
function vMidden(){
  const soort=kies(['mp','mp','zw','zw']);
  if(soort==='mp'){const ab=rnd(5,20),omgekeerd=Math.random()<.5,pq=ab/2;
    return {tag:'middenparallel',ask:`In driehoek ABC is P het midden van AC en Q het midden van BC. ${omgekeerd?`PQ = ${nl(pq)}.`:`AB = ${ab}.`}`,big:`Bereken ${omgekeerd?'AB':'PQ'}.`,cap:['Middenparallel','Een middenparallel verbindt de middens van twee zijden. Hij is evenwijdig aan de derde zijde en half zo lang.'],
      scene:fa=>middenFig('mp',{AB:omgekeerd?(fa>=2?String(ab):'?'):String(ab),PQ:omgekeerd?nl(pq):(fa>=2?nl(pq):'?')}),
      steps:[{t:'Waarom?',tussen:true,type:'keuze',hint:'Kijk naar driehoek CPQ en driehoek CAB.',opts:hussel([{t:'driehoek CPQ ~ driehoek CAB met factor ½',ok:true},{t:'PQ is even lang als AB',f:'P en Q liggen halverwege: de kleine driehoek is een verkleining met factor ½.'},{t:'driehoek CPQ ~ driehoek CAB met factor 2',f:'De kleine driehoek is kleiner: de factor is ½.'}]),uit:'CP : CA = CQ : CB = ½, dus PQ = ½ AB.'},
        {t:omgekeerd?'AB':'PQ',type:'getal',hint:omgekeerd?'AB is twee keer zo lang als PQ.':'PQ is de helft van AB.',velden:[{l:omgekeerd?'AB':'PQ',a:omgekeerd?ab:pq}],diag:[[omgekeerd?pq/2:ab*2,'Andersom: de middenparallel is de kortste van de twee.']],uit:omgekeerd?`AB = 2 × ${nl(pq)} = ${ab}`:`PQ = ${ab} : 2 = ${nl(pq)}`}],
      res:omgekeerd?`AB = ${ab}`:`PQ = ${nl(pq)}`};}
  const cm=3*rnd(2,8),cz=2*cm/3,zm=cm/3,vraag=kies(['CZ','ZM','CM']);
  const geg=vraag==='CM'?`ZM = ${nl(zm)}`:`CM = ${cm}`,ant={CZ:cz,ZM:zm,CM:cm}[vraag];
  return {tag:'zwaartelijn',ask:`CM en AN zijn zwaartelijnen van driehoek ABC: M is het midden van AB en N het midden van BC. Ze snijden elkaar in het zwaartepunt Z. ${geg}.`,big:`Bereken ${vraag}.`,
    cap:['Zwaartelijn','De zwaartelijnen van een driehoek gaan door één punt: het zwaartepunt Z. Z verdeelt elke zwaartelijn in de verhouding 2 : 1.'],
    scene:fa=>middenFig('zw',{CM:vraag==='CM'?(fa>=2?String(cm):'?'):String(cm),CZ:vraag==='CZ'&&fa>=2?nl(cz):null,ZM:vraag==='CM'?nl(zm):(vraag==='ZM'&&fa>=2?nl(zm):null)}),
    steps:[{t:'De verhouding',tussen:true,type:'keuze',hint:'Het stuk van het hoekpunt naar Z is het langste stuk.',opts:hussel([{t:'CZ : ZM = 2 : 1',ok:true},{t:'CZ : ZM = 1 : 1',f:'Z ligt niet in het midden van CM. Het zwaartepunt ligt dichter bij de zijde.'},{t:'CZ : ZM = 1 : 2',f:'Andersom: het stuk vanaf het hoekpunt is het langst.'}]),uit:'CZ = ⅔ CM en ZM = ⅓ CM'},
      {t:vraag,type:'getal',hint:vraag==='CM'?'CM = 3 × ZM.':vraag==='CZ'?`CZ = ⅔ × ${cm}.`:`ZM = ⅓ × ${cm}.`,velden:[{l:vraag,a:ant}],diag:[[cm/2,'Z ligt niet in het midden: de verhouding is 2 : 1.']].filter(d=>d[0]!==ant),uit:`${vraag} = ${nl(ant)}`}],
    res:`${vraag} = ${nl(ant)}`};
}

const LEVELS=[
  {id:1,title:'Vergrotingsfactor',ex:'nieuw : oud',desc:'Bereken de factor en een ontbrekende zijde.',maak:vFactor},
  {id:2,title:'Verhoudingstabel',ex:'kruislings vermenigvuldigen',desc:'Bereken x in een verhoudingstabel.',maak:vTabel},
  {id:3,title:'Gelijke hoeken',ex:'overstaand · F · Z',desc:'Hoeken bij twee evenwijdige lijnen en een snijlijn.',maak:vHoeken},
  {id:4,title:'Zandloper',ex:'AB ∥ CD, snijpunt S',desc:'Bereken een zijde in een zandloperfiguur.',maak:vZandloper},
  {id:5,title:'Snavel',ex:'DE ∥ BC',desc:'Bereken een zijde in een snavelfiguur.',maak:()=>vSnavel(false)},
  {id:11,title:'Schaal en schaallijn',ex:'1 : 50 000 · 1 km = 100 000 cm',desc:'Reken met schaal, schaallijn en schaalmodel.',maak:vSchaal},
  {id:12,title:'Oppervlakte en inhoud vergroten',ex:'oppervlakte × k² · inhoud × k³',desc:'Wat gebeurt er met oppervlakte en inhoud als je vergroot?',maak:vVergroten},
  {id:6,niv:['havo', 'vwo'],title:'x stellen',ex:'AD = x, AB = x + DB',desc:'Noem een onbekende lengte x en los op.',maak:()=>vSnavel(true)},
  {id:8,niv:['havo', 'vwo'],title:'In de ruimte',ex:'snavel in een zijvlak',desc:'Bereken een lengte in een piramide met een doorsnede.',maak:vRuimte},
  {id:9,niv:['vwo'],title:'Bewijzen (plus)',ex:'stap + reden',desc:'Geef bij elke stap van een bewijs de reden.',maak:vBewijs},
  {id:13,niv:['vwo'],title:'Middenparallel en zwaartelijn (plus)',ex:'PQ = ½ AB · CZ : ZM = 2 : 1',desc:'Reken met de middenparallel en het zwaartepunt.',maak:vMidden},
  {id:7,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vFactor,vTabel,vHoeken,vZandloper,()=>vSnavel(false),()=>vSnavel(true),vRuimte,vSchaal,vVergroten])()},
  {id:10,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Vergroten, verhoudingstabel, hoeken, zandloper en snavel door elkaar.',maak:()=>kies([vFactor,vTabel,vHoeken,vZandloper,()=>vSnavel(false),vSchaal,vVergroten])()},
];
const startBeeld=()=>{const z=zandloper(5,4,6,1.5);return figuur({A:z.A,B:z.B,S:z.S,C:z.C,D:z.D},[['A','B','6'],['C','D','9'],['A','S','5'],['S','C','7,5'],['B','S','4'],['S','D','6']],{vlakken:[['S','A','B','v1'],['S','C','D','v2']],alt:'Zandloperfiguur'});};

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'snavel',f:.5,ab:7,ac:6,bc:8},lees('vrij',{}));
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Kies een figuur en verander de factor. De twee driehoeken blijven gelijkvormig: de hoeken blijven gelijk, de zijden worden allemaal met dezelfde factor vermenigvuldigd.</p>','Verander de factor en de zijden, en kijk in de verhoudingstabel.')}
    <div class="pick"><h3>Kies de figuur</h3><span class="seg" role="group" aria-label="Figuur">${[['snavel','Snavel'],['zandloper','Zandloper']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${V.modus===k}">${t}</button>`).join('')}</span></div>
    ${schuif('f','factor',.1,V.modus==='snavel'?.9:3,.1,V.f)+schuif('ab','AB',3,10,1,V.ab)+schuif('ac',V.modus==='snavel'?'AC':'SB',3,10,1,V.ac)+schuif('bc',V.modus==='snavel'?'BC':'SA',3,10,1,V.bc)}
    <table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;if(V.modus==='snavel')V.f=Math.min(V.f,.9);renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(...c)=>`<tr>${c.map(x=>`<td>${x}</td>`).join('')}</tr>`,[a,b,c]=[V.ab,V.ac,V.bc];
  if(a+b<=c||a+c<=b||b+c<=a){toon({svg:tk(VB/2,VH/2,'Met deze zijden kun je geen driehoek maken.','gv-maat'),alt:'Geen driehoek'});$('#vtab').innerHTML='';caption('Geen driehoek','Maak een zijde korter of langer.');return;}
  const f=V.f;
  if(V.modus==='snavel'){const s=snavel(a,b,c,f);
    toon(figuur(s,[['A','B',nl(a)],['A','C',nl(b)],['B','C',nl(c)],['D','E',nl(r2(c*f))]],{vlakken:[['A','B','C','v1'],['A','D','E','v2']],alt:'Snavelfiguur'}));
    $('#vtab').innerHTML=rw('<b>ADE</b>',nl(r2(a*f)),nl(r2(b*f)),nl(r2(c*f)))+rw('<b>ABC</b>',nl(a),nl(b),nl(c))+rw('factor',nl(f),nl(f),nl(f));
    caption('Snavelfiguur',`AD : AB = DE : BC = ${nl(f)}`);return;}
  const z=zandloper(c,b,a,f);
  toon(figuur({A:z.A,B:z.B,S:z.S,C:z.C,D:z.D},[['A','B',nl(a)],['C','D',nl(r2(a*f))],['A','S',nl(c)],['S','C',nl(r2(c*f))],['B','S',nl(b)],['S','D',nl(r2(b*f))]],{vlakken:[['S','A','B','v1'],['S','C','D','v2']],alt:'Zandloperfiguur'}));
  $('#vtab').innerHTML=rw('<b>SAB</b>','SA '+nl(c),'SB '+nl(b),'AB '+nl(a))+rw('<b>SCD</b>','SC '+nl(r2(c*f)),'SD '+nl(r2(b*f)),'CD '+nl(r2(a*f)))+rw('factor',nl(f),nl(f),nl(f));
  caption('Zandloperfiguur',`SC : SA = SD : SB = CD : AB = ${nl(f)}`);
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Gelijkvormig',s:[
    {id:'vergroten',t:'Vergroten',p:'Twee figuren zijn <b>gelijkvormig</b> als de ene een vergroting of verkleining is van de andere. De hoeken blijven gelijk. Alle zijden worden met hetzelfde getal vermenigvuldigd: de <b>vergrotingsfactor</b>.',sc:()=>{const p=uitZijden(4,3,5);return figuur({A:p[0],B:p[1],C:p[2],P:add(mul(p[0],2),[6,0]),Q:add(mul(p[1],2),[6,0]),R:add(mul(p[2],2),[6,0])},[['A','B','4'],['A','C','3'],['B','C','5'],['P','Q','8'],['P','R','6'],['Q','R','10']],{vlakken:[['A','B','C','v1'],['P','Q','R','v2']]});}},
    {id:'factor',t:'Factor uitrekenen',p:'PQ = 8 hoort bij AB = 4. De factor is 8 : 4 = <b>2</b>. Dan is QR = 2 × 5 = 10.',sc:()=>tabelBeeld(['4','5'],['8','10'],'× 2','')}]},
  {n:'Verhoudingstabel',s:[
    {id:'kruislings',t:'Kruislings',p:'In een verhoudingstabel zijn de <b>kruisproducten gelijk</b>. 4 | 6 boven, 10 | x onder: 4 · x = 6 · 10 = 60, dus x = <b>15</b>.',sc:()=>tabelBeeld(['4','6'],['10','x'],'Verhoudingstabel','4 · x = 6 · 10')}]},
  {n:'Gelijke hoeken',s:[
    {id:'overstaand',t:'Overstaande hoeken',p:'Twee lijnen snijden elkaar. Hoeken die tegenover elkaar liggen, heten <b>overstaande hoeken</b>. Die zijn gelijk.',sc:()=>hoekenBeeld(60,1,3,'60°')},
    {id:'f-hoeken',t:'F-hoeken',p:'Bij twee <b>evenwijdige</b> lijnen en een snijlijn zitten op dezelfde plek bij beide snijpunten gelijke hoeken. Teken je ze, dan zie je een F.',sc:()=>hoekenBeeld(60,1,5,'60°')},
    {id:'z-hoeken',t:'Z-hoeken',p:'Hoeken aan verschillende kanten van de snijlijn, tussen de evenwijdige lijnen, zijn ook gelijk: <b>Z-hoeken</b>. Naast elkaar op één lijn vormen twee hoeken samen 180°.',sc:()=>hoekenBeeld(60,3,5,'60°')}]},
  {n:'Zandloper',s:[
    {id:'zandloper',t:'De figuur',p:'AB ∥ CD en de lijnen AC en BD snijden elkaar in S. Bij S zijn de hoeken overstaand, bij A en C zijn het Z-hoeken. Driehoek SAB en driehoek SCD zijn dus <b>gelijkvormig</b>.',sc:()=>startBeeld()},
    {id:'zandloper-rekenen',t:'Rekenen',p:'SA = 5 hoort bij SC = 7,5. De factor is 7,5 : 5 = 1,5. Dan CD = 1,5 × AB = 1,5 × 6 = <b>9</b>.',sc:()=>startBeeld()}]},
  {n:'Snavel',s:[
    {id:'snavel',t:'De figuur',p:'In driehoek ABC is DE ∥ BC. Bij D en B zijn het F-hoeken. Driehoek ADE en driehoek ABC zijn gelijkvormig. Let op: <b>AD hoort bij AB</b>, niet bij DB.',sc:()=>{const s=snavel(8,6,7,.5);return figuur(s,[['A','B','8'],['A','D','4'],['B','C','7'],['D','E','?'],['A','C',null]],{vlakken:[['A','B','C','v1'],['A','D','E','v2']]});}},
    {id:'x-stellen',t:'x stellen',p:'Is AD onbekend en DB = 4, noem AD = x. Dan AB = x + 4. Met DE = 3 en BC = 7: x : (x + 4) = 3 : 7, dus 7x = 3x + 12 en <b>x = 3</b>.',sc:()=>{const s=snavel(7,6,7,3/7);return figuur(s,[['A','D','x'],['D','B','4'],['B','C','7'],['D','E','3'],['A','C',null]],{vlakken:[['A','B','C','v1'],['A','D','E','v2']]});}}]},
  {n:'Gelijkvormig aantonen',s:[
    {id:'hh',t:'Twee paar gelijke hoeken',p:'Twee driehoeken zijn gelijkvormig als <b>twee paar hoeken</b> gelijk zijn. Het derde paar is dan vanzelf gelijk, want de hoeken zijn samen 180°. Dit heet het kenmerk <b>hh</b>.',sc:()=>startBeeld()},
    {id:'opschrijven',t:'Zo schrijf je het op',p:'Zandloper: ∠ASB = ∠CSD (overstaande hoeken) en ∠BAS = ∠DCS (Z-hoeken, want AB ∥ CD). <b>Dus △SAB ~ △SCD (hh)</b>. Zet de letters in dezelfde volgorde: A hoort bij C, B bij D.',sc:()=>startBeeld()},
    {id:'bewijs',t:'Een bewijs (plus)',p:'Bij een bewijs geef je bij <b>elke stap een reden</b>: gegeven, overstaande hoeken, F-hoeken, Z-hoeken of een gemeenschappelijke hoek. De laatste stap is de conclusie.',sc:()=>figuur(snavel(8,7,7,.5),[['A','B'],['A','C'],['B','C'],['D','E']],{vlakken:[['A','B','C','v1'],['A','D','E','v2']],alt:'Snavel met DE evenwijdig aan BC'})}]},
  {n:'Schaal en vergroten',s:[
    {id:'schaal',t:'Schaal',p:'Schaal 1 : 25 000 betekent: 1 cm op de kaart is 25 000 cm in het echt. 6 cm op de kaart is 6 × 25 000 = 150 000 cm = <b>1,5 km</b>. Onthoud: 1 km = 100 000 cm.',sc:()=>tabelBeeld(['1 cm','6 cm'],['25 000 cm','x'],'Schaal 1 : 25 000','x = 150 000 cm = 1,5 km')},
    {id:'oppervlakte-k2',t:'Oppervlakte × k²',p:'Vergroot je met factor k, dan wordt een lengte k keer zo groot, maar een oppervlakte <b>k² keer</b> zo groot. Factor 3: oppervlakte × 9. Een vierkant van 2 bij 2 wordt 6 bij 6: van 4 naar 36.',sc:()=>tabelBeeld(['lengte','oppervlakte'],['× 3','× 9'],'Vergroten met factor 3','')},
    {id:'inhoud-k3',t:'Inhoud × k³',p:'Een inhoud wordt <b>k³ keer</b> zo groot. Factor 2: inhoud × 8. Terugrekenen: inhoud 27 keer zo groot? Dan is k = ∛27 = 3.',sc:()=>tabelBeeld(['lengte','inhoud'],['× 2','× 8'],'Vergroten met factor 2','')}]},
  {n:'In de ruimte',s:[
    {id:'vlakke-figuur',t:'Zoek een vlakke figuur',p:'In piramide T.ABCD is PQRS evenwijdig aan het grondvlak. In het zijvlak TAB zie je een <b>snavel</b>: PQ ∥ AB.',sc:()=>piramide(8,.5,{AB:'8',TA:'10',TP:'5',PQ:'?'})},
    {id:'snavel-ruimte',t:'Reken in de snavel',p:'△TPQ ~ △TAB. TP = 5 hoort bij TA = 10: factor ½. Dus PQ = ½ × 8 = <b>4</b>.',sc:()=>piramide(8,.5,{AB:'8',TA:'10',TP:'5',PQ:'4'})}]},
  {n:'Middenparallel en zwaartelijn',s:[
    {id:'middenparallel',t:'Middenparallel',p:'P is het midden van AC en Q het midden van BC. PQ heet een <b>middenparallel</b>. △CPQ ~ △CAB met factor ½. Dus PQ ∥ AB en <b>PQ = ½ AB</b>.',sc:()=>middenFig('mp',{AB:'9',PQ:'4,5'})},
    {id:'zwaartelijn',t:'Zwaartelijn',p:'Een <b>zwaartelijn</b> gaat van een hoekpunt naar het midden van de overstaande zijde. De drie zwaartelijnen gaan door één punt: het <b>zwaartepunt</b> Z.',sc:()=>middenFig('zw',{CM:'12',CZ:null,ZM:null})},
    {id:'twee-een',t:'De verhouding 2 : 1',p:'Z verdeelt elke zwaartelijn in de verhouding <b>2 : 1</b>, met het lange stuk aan de kant van het hoekpunt. CM = 12 geeft CZ = 8 en ZM = 4.',sc:()=>middenFig('zw',{CM:'12',CZ:'8',ZM:'4'})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-hele-zijde',t:"Hele zijde gebruiken",p:"Snavel: AD = 4, DB = 6, DE = 5. De grote driehoek heeft zijde AB = 4 + 6 = 10. Factor 10 : 4, dus BC = <b>12,5</b>.",sc:()=>foutBeeld("BC = 5 · 6 : 4 = 7,5","AB = 4 + 6 = 10\nBC = 5 · 10 : 4 = 12,5")},
    {id:'fout-oppervlakte',t:"Oppervlakte × k²",p:"Vergroot je met factor 3, dan wordt de oppervlakte <b>9 keer</b> zo groot. Een lengte gaat × 3, een oppervlakte × 3².",sc:()=>foutBeeld("opp. 20 cm², k = 3\nnieuw = 60 cm²","opp. 20 cm², k = 3\nnieuw = 20 · 9 = 180 cm²")},
    {id:'fout-letters',t:"Letters in de goede volgorde",p:"Bij △ABC ~ △PQR hoort A bij P, B bij Q en C bij R. Koppel zijden via de <b>hoeken</b>, niet via de plek in de tekening.",sc:()=>foutBeeld("AB hoort bij QR","AB hoort bij PQ")}]},
];
const LAB={id:'gelijkvormigheidslab',uitlegNiv:{havo:['x-stellen','vlakke-figuur','snavel-ruimte'],vwo:['bewijs','middenparallel','zwaartelijn','twee-een']},NIVEAUS:[['vmbo','vmbo'],['havo','havo'],['vwo','vwo']],titel:'Gelijkvormigheid',LEVELS,startBeeld,startCap:'Gelijkvormigheid',WALKS,HULP,renderVrij,
  leerpadNoot:'Rekenen in rechthoekige driehoeken oefen je bij <a href="pythagoraslab.html">Stelling van Pythagoras</a> en het onderdeel <a href="goniometrielab.html">Sinus, cosinus, tangens</a>.',
  uitlegInfo:['Wat is gelijkvormig?','Twee figuren zijn gelijkvormig als ze dezelfde vorm hebben: de hoeken zijn gelijk en de zijden hebben dezelfde verhouding. De grootte mag verschillen.'],
  doelen:['Je kunt de vergrotingsfactor berekenen en gebruiken.','Je kunt kruislings vermenigvuldigen in een verhoudingstabel.','Je kunt overstaande hoeken, F-hoeken en Z-hoeken herkennen.','Je kunt zijden berekenen in een zandloperfiguur.','Je kunt zijden berekenen in een snavelfiguur.','Je kunt een lengte berekenen door x te stellen.','Je kunt gelijkvormigheid gebruiken in een ruimtefiguur.','Je kunt bij een bewijs met gelijkvormigheid de redenen geven (plusstof).'],
  opRij:`<table><thead><tr><th>Figuur</th><th>Waarom gelijkvormig</th><th>Let op</th></tr></thead><tbody>
    <tr><td>zandloper</td><td>overstaande hoeken + Z-hoeken</td><td>SA hoort bij SC</td></tr>
    <tr><td>snavel</td><td>gemeenschappelijke hoek + F-hoeken</td><td>AD hoort bij AB (niet bij DB)</td></tr></tbody></table>
    <p class="hand">factor = nieuwe zijde : bijbehorende oude zijde · in een verhoudingstabel zijn de kruisproducten gelijk.</p>`};
