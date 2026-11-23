/* =====================================================================
   Stereolab – kern: moleculen (SMILES), 3D-coördinaten, prioriteitsregels
   (Cahn-Ingold-Prelog, regel 1 en 2), R/S, spiegelen, groepen wisselen en
   het verband tussen twee moleculen. Geen DOM.
   Getest met: node --test bronnen/tests/stereo.test.mjs
   De verwachte R/S-waarden in de test zijn onafhankelijk gecontroleerd met
   RDKit (bronnen/stereolab/controleer-rdkit.py).
   Leerlijn: McMurry, Organic Chemistry (OpenStax), H5 en §25.3. Alleen als
   leerlijn gebruikt; geen tekst of figuren overgenomen.
   ===================================================================== */

/* ---------- elementen ---------- */
export const Z={H:1,B:5,C:6,N:7,O:8,F:9,S:16,Cl:17,Br:35,I:53};
const MASSA={H:1,B:11,C:12,N:14,O:16,F:19,S:32,Cl:35,Br:79,I:127};
const VALENTIE={B:3,C:4,N:3,O:2,S:2,F:1,Cl:1,Br:1,I:1,H:1};
const STRAAL={H:.31,B:.84,C:.76,N:.71,O:.66,F:.57,S:1.05,Cl:1.02,Br:1.2,I:1.39};
export const NAAM_ELEMENT={H:'waterstof',C:'koolstof',N:'stikstof',O:'zuurstof',F:'fluor',S:'zwavel',Cl:'chloor',Br:'broom',I:'jood'};

/* ---------- SMILES lezen ----------
   Ondersteund: atomen B C N O S F Cl Br I, [isotoop element @/@@ Hn],
   bindingen - = #, takken ( ), ringsluitingen 1-9. Alleen Kekulé-vorm
   (geen kleine letters voor aromaten). */
export function leesSmiles(s){
  const atomen=[],bindingen=[];let vorige=-1,orde=1;const stapel=[],ringen={};
  const nieuw=(e,extra={})=>{const i=atomen.push({e,iso:null,h:null,chir:null,buren:[],...extra})-1;
    if(vorige>=0){bindingen.push({a:vorige,b:i,o:orde});atomen[vorige].buren.push(i);atomen[i].buren.push(vorige);}
    orde=1;vorige=i;return i;};
  let k=0;
  while(k<s.length){
    const c=s[k];
    if(c==='('){stapel.push(vorige);k++;continue;}
    if(c===')'){vorige=stapel.pop();k++;continue;}
    if(c==='-'){orde=1;k++;continue;}
    if(c==='='){orde=2;k++;continue;}
    if(c==='#'){orde=3;k++;continue;}
    if(/[0-9]/.test(c)){
      const d=c;
      if(ringen[d]){const r=ringen[d];delete ringen[d];const o=Math.max(r.o,orde);
        bindingen.push({a:r.atoom,b:vorige,o,ring:true});
        const lijst=atomen[r.atoom].buren;lijst[lijst.indexOf('r'+d)]=vorige;atomen[vorige].buren.push(r.atoom);}
      else{ringen[d]={atoom:vorige,o:orde};atomen[vorige].buren.push('r'+d);}
      orde=1;k++;continue;
    }
    if(c==='['){
      const eind=s.indexOf(']',k);const m=/^(\d+)?(Cl|Br|[BCNOSFIH])(@@|@)?(H(\d?))?$/.exec(s.slice(k+1,eind));
      if(!m)throw new SyntaxError('Onbekend atoom: '+s.slice(k,eind+1));
      const voor=vorige;const i=nieuw(m[2],{iso:m[1]?Number(m[1]):null,chir:m[3]||null,h:m[4]?Number(m[5]||1):0,haak:true});
      if(m[4]&&voor<0)atomen[i].buren.unshift('H');else if(m[4])atomen[i].buren.splice(1,0,'H');
      k=eind+1;continue;
    }
    const twee=s.slice(k,k+2);
    if(twee==='Cl'||twee==='Br'){nieuw(twee);k+=2;continue;}
    if('BCNOSFI'.includes(c)){nieuw(c);k++;continue;}
    throw new SyntaxError(`Onbekend teken "${c}" in ${s}`);
  }
  if(Object.keys(ringen).length)throw new SyntaxError('Ring niet gesloten in '+s);
  // waterstofatomen expliciet maken
  const zwaar=atomen.length;
  for(let i=0;i<zwaar;i++){
    const a=atomen[i];if(a.e==='H')continue;
    const som=bindingen.filter(b=>b.a===i||b.b===i).reduce((t,b)=>t+b.o,0);
    const n=a.haak?a.h:Math.max(0,VALENTIE[a.e]-som);
    for(let j=0;j<n;j++){const h=atomen.push({e:'H',iso:null,h:0,chir:null,buren:[i]})-1;bindingen.push({a:i,b:h,o:1});
      const p=a.buren.indexOf('H');if(p>=0)a.buren[p]=h;else a.buren.push(h);}
  }
  for(const a of atomen){delete a.haak;delete a.h;}
  return {atomen,bindingen};
}

/* ---------- kleine vectorrekening ---------- */
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const min=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const maal=(a,f)=>[a[0]*f,a[1]*f,a[2]*f];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const kruis=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const lengte=a=>Math.hypot(a[0],a[1],a[2]);
const eenheid=a=>maal(a,1/lengte(a));
export const afstand=(a,b)=>lengte(min(a,b));
function draai(v,as,hoek){ // Rodrigues
  const k=eenheid(as),c=Math.cos(hoek),s=Math.sin(hoek);
  return plus(plus(maal(v,c),maal(kruis(k,v),s)),maal(k,dot(k,v)*(1-c)));
}
function loodrecht(p,ref){
  let u=ref?min(ref,maal(p,dot(ref,p))):null;
  if(!u||lengte(u)<1e-6){u=Math.abs(p[0])<.9?[1,0,0]:[0,1,0];u=min(u,maal(p,dot(u,p)));}
  return eenheid(u);
}

/* ---------- 3D-coördinaten ---------- */
const orde=(m,a,b)=>m.bindingen.find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a))?.o||0;
const bindingslengte=(m,a,b)=>{const o=orde(m,a,b),r=STRAAL[m.atomen[a].e]+STRAAL[m.atomen[b].e];return o===2?r*.87:o===3?r*.78:r;};
const hybride=(m,i)=>{const o=m.bindingen.filter(b=>b.a===i||b.b===i).map(b=>b.o);return o.includes(3)?'sp':o.includes(2)?'sp2':'sp3';};

function vindRingen(m){
  const ringen=[];
  for(const b of m.bindingen.filter(x=>x.ring)){
    // kortste pad van b.a naar b.b zonder de sluitbinding
    const vorig={[b.a]:-1},rij=[b.a];
    while(rij.length){const x=rij.shift();if(x===b.b)break;
      for(const y of m.atomen[x].buren){if(y in vorig)continue;if((x===b.a&&y===b.b))continue;vorig[y]=x;rij.push(y);}}
    const pad=[];for(let x=b.b;x!==-1;x=vorig[x])pad.push(x);
    ringen.push(pad.reverse());
  }
  return ringen;
}

// orientatie volgens SMILES: kijk van buren[0] naar het centrum; buren 1→2→3 tegen de klok in bij @
function klopt(pos,c,lijst,chir){
  const [n0,n1,n2,n3]=lijst.map(i=>pos[i]);
  const d0=min(n0,pos[c]),s1=min(n1,pos[c]),s2=min(n2,pos[c]),s3=min(n3,pos[c]);
  const tegen=dot(kruis(min(s1,s3),min(s2,s3)),d0)>0;
  return chir==='@'?tegen:!tegen;
}

export function bouw3D(m){
  const n=m.atomen.length,pos=new Array(n),ouder=new Array(n).fill(-1);
  const ringen=vindRingen(m);
  const ringVan=i=>ringen.find(r=>r.includes(i));
  const geplaatst=new Set();
  const zet=(i,p,o)=>{pos[i]=p;ouder[i]=o;geplaatst.add(i);};

  function plaatsRing(r,ingang){
    const A=ingang,P=ouder[A];
    const d=P>=0?eenheid(min(pos[P],pos[A])):[1,0,0];
    const gp=P>=0?ouder[P]:-1;
    const u=loodrecht(d,gp>=0?min(pos[gp],pos[P]):null);
    const L=1.39,c=min(pos[A],maal(d,L));
    const start=r.indexOf(A),volg=[...r.slice(start),...r.slice(0,start)];
    volg.forEach((x,k)=>{if(k===0)return;const h=k*Math.PI/3;zet(x,plus(c,maal(plus(maal(d,Math.cos(h)),maal(u,Math.sin(h))),L)),volg[k-1]);});
    for(const x of volg){
      const radiaal=eenheid(min(pos[x],c));
      for(const y of m.atomen[x].buren){if(geplaatst.has(y))continue;
        zet(y,plus(pos[x],maal(radiaal,bindingslengte(m,x,y))),x);plaatsBuren(y);}
    }
  }

  function plaatsBuren(A){
    const r=ringVan(A);
    if(r&&!r.every(x=>geplaatst.has(x))){plaatsRing(r,A);return;}
    const P=ouder[A];
    const kinderen=m.atomen[A].buren.filter(y=>!geplaatst.has(y));
    if(!kinderen.length)return;
    kinderen.sort((x,y)=>(m.atomen[x].e==='H')-(m.atomen[y].e==='H'));
    let p,eersteRichting=null,lijst=kinderen;
    if(P>=0)p=eenheid(min(pos[P],pos[A]));
    else{p=[-1,0,0];eersteRichting=p;lijst=kinderen.slice(1);}
    const gp=P>=0?ouder[P]:-1;
    const u=loodrecht(p,gp>=0?min(pos[gp],pos[P]):null);
    const hyb=hybride(m,A);
    let gleuven;
    if(hyb==='sp3')gleuven=[0,1,2].map(k=>plus(maal(p,-1/3),maal(draai(maal(u,-1),p,k*2*Math.PI/3),Math.sqrt(8/9))));
    else if(hyb==='sp2')gleuven=[plus(maal(p,-.5),maal(u,-Math.sqrt(3)/2)),plus(maal(p,-.5),maal(u,Math.sqrt(3)/2))];
    else gleuven=[maal(p,-1)];
    const richting={};
    if(eersteRichting)richting[kinderen[0]]=eersteRichting;
    lijst.forEach((y,k)=>{richting[y]=gleuven[k];});
    const plaats=()=>{for(const y of kinderen)pos[y]=plus(pos[A],maal(richting[y],bindingslengte(m,A,y)));};
    plaats();
    if(m.atomen[A].chir){
      if(m.atomen[A].buren.length!==4)throw new Error('Stereocentrum zonder vier buren');
      if(!klopt(pos,A,m.atomen[A].buren,m.atomen[A].chir)){
        const [x,y]=lijst.slice(-2);[richting[x],richting[y]]=[richting[y],richting[x]];plaats();
      }
    }
    for(const y of kinderen){ouder[y]=A;geplaatst.add(y);}
    for(const y of kinderen)if(m.atomen[y].e!=='H')plaatsBuren(y);
  }

  zet(0,[0,0,0],-1);plaatsBuren(0);
  if(geplaatst.size!==n)throw new Error('Niet alle atomen geplaatst');
  m.pos=pos;ontwar(m,ringen);
  // midden van de zware atomen in de oorsprong
  const zw=m.pos.filter((_,i)=>m.atomen[i].e!=='H');const mid=maal(zw.reduce(plus,[0,0,0]),1/zw.length);
  m.pos=m.pos.map(p=>min(p,mid));
  return m;
}

/* Draai om enkele bindingen (niet in een ring) tot atomen niet te dicht bij
   elkaar liggen. Een draaiing om een binding verandert nooit R/S. */
function ontwar(m,ringen){
  const n=m.atomen.length,inRing=new Set(ringen.flat());
  const gebonden=new Set(m.bindingen.flatMap(b=>[b.a*n+b.b,b.b*n+b.a]));
  const straf=pos=>{let s=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(gebonden.has(i*n+j))continue;
    const hi=m.atomen[i].e==='H',hj=m.atomen[j].e==='H',grens=hi&&hj?2.1:hi||hj?2.5:3.0;
    const d=afstand(pos[i],pos[j]);if(d<grens)s+=(grens-d)**2;}return s;};
  const draaibaar=m.bindingen.filter(b=>b.o===1&&!(inRing.has(b.a)&&inRing.has(b.b))&&m.atomen[b.a].buren.length>1&&m.atomen[b.b].buren.length>1);
  for(let ronde=0;ronde<3;ronde++)for(const b of draaibaar){
    const deel=tak(m,b.a,b.b);
    const o=m.pos[b.b],as=min(o,m.pos[b.a]);
    let best=m.pos,bs=straf(m.pos);
    for(const h of [60,120,180,240,300]){
      const p=m.pos.map(x=>x);for(const i of deel)p[i]=plus(o,draai(min(m.pos[i],o),as,h*Math.PI/180));
      const s=straf(p);if(s<bs-1e-9){bs=s;best=p;}
    }
    m.pos=best;
  }
}

/* ---------- prioriteitsregels (CIP regel 1a en 2) ----------
   Hiërarchische digraaf vanaf het centrum. Meervoudige bindingen en
   ringsluitingen geven duplicaatatomen (zonder eigen buren; ontbrekende
   plaatsen tellen als 0). Vergelijking per bol (sphere). */
function knoop(m,atoom,van,pad,dup=false){return {m,atoom,van,pad,dup};}
function kinderenVan(k){
  if(k.dup)return [];
  if(k._k)return k._k;
  const {m,atoom}=k,uit=[];
  for(const y of m.atomen[atoom].buren){
    const o=orde(m,atoom,y);
    if(y!==k.van){
      if(k.pad.has(y))uit.push(knoop(m,y,atoom,k.pad,true));
      else uit.push(knoop(m,y,atoom,new Set([...k.pad,y])));
    }
    for(let j=1;j<o;j++)uit.push(knoop(m,y,atoom,k.pad,true));
  }
  return k._k=uit;
}
const sleutelZ=k=>Z[k.m.atomen[k.atoom].e];
const sleutelMassa=k=>{const a=k.m.atomen[k.atoom];return a.iso||MASSA[a.e];};

function vergelijkLijst(a,b){const n=Math.max(a.length,b.length);
  for(let i=0;i<n;i++){const x=a[i]??0,y=b[i]??0;if(x!==y)return x>y?1:-1;}return 0;}

// >0: a heeft voorrang
function vergelijkTak(a,b,sleutel,diepte=0){
  let d=sleutel(a)-sleutel(b);if(d)return Math.sign(d);
  let ga=[[a]],gb=[[b]];
  for(let bol=0;bol<20;bol++){
    const volgA=[],volgB=[];
    for(const groep of ga)for(const k of groep)volgA.push(sorteer(kinderenVan(k),sleutel,diepte+1));
    for(const groep of gb)for(const k of groep)volgB.push(sorteer(kinderenVan(k),sleutel,diepte+1));
    const n=Math.max(volgA.length,volgB.length);
    for(let i=0;i<n;i++){const v=vergelijkLijst((volgA[i]||[]).map(sleutel),(volgB[i]||[]).map(sleutel));if(v)return v;}
    if(!volgA.some(g=>g.length)&&!volgB.some(g=>g.length))return 0;
    ga=volgA;gb=volgB;
  }
  return 0;
}
function sorteer(lijst,sleutel,diepte){
  if(diepte>8)return [...lijst].sort((x,y)=>sleutel(y)-sleutel(x));
  return [...lijst].sort((x,y)=>-vergelijkTak(x,y,sleutel,diepte));
}
function vergelijk(a,b){return vergelijkTak(a,b,sleutelZ)||vergelijkTak(a,b,sleutelMassa);}

/* Prioriteiten van de buren van atoom c: lijst atoomnummers van hoog (1) naar laag (4).
   Geeft null als twee buren gelijk zijn (dan is c geen stereocentrum). */
export function prioriteiten(m,c){
  const buren=m.atomen[c].buren;
  if(m.atomen[c].e!=='C'||buren.length!==4)return null;
  const takken=buren.map(y=>knoop(m,y,c,new Set([c,y])));
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(vergelijk(takken[i],takken[j])===0)return null;
  return takken.sort((x,y)=>-vergelijk(x,y)).map(k=>k.atoom);
}
export const isStereocentrum=(m,c)=>prioriteiten(m,c)!==null;
export const stereocentra=m=>m.atomen.map((_,i)=>i).filter(i=>isStereocentrum(m,i));

/* Bij welke bol (1 = direct gebonden atomen) wordt het verschil tussen twee
   buren beslist? Handig voor uitleg en voor het niveau van een vraag. */
export function beslisBol(m,c,x,y){
  const a=knoop(m,x,c,new Set([c,x])),b=knoop(m,y,c,new Set([c,y]));
  if(sleutelZ(a)!==sleutelZ(b))return 1;
  let ga=[[a]],gb=[[b]];
  for(let bol=2;bol<20;bol++){
    const volgA=[],volgB=[];
    for(const g of ga)for(const k of g)volgA.push(sorteer(kinderenVan(k),sleutelZ,1));
    for(const g of gb)for(const k of g)volgB.push(sorteer(kinderenVan(k),sleutelZ,1));
    const n=Math.max(volgA.length,volgB.length);
    for(let i=0;i<n;i++)if(vergelijkLijst((volgA[i]||[]).map(sleutelZ),(volgB[i]||[]).map(sleutelZ)))return bol;
    if(!volgA.some(g=>g.length)&&!volgB.some(g=>g.length))break;
    ga=volgA;gb=volgB;
  }
  return vergelijkTak(a,b,sleutelMassa)?'massa':null;
}

/* R of S uit de 3D-coördinaten: kijk met prioriteit 4 van je af;
   1→2→3 met de klok mee = R. */
export function rs(m,c){
  const p=prioriteiten(m,c);if(!p)return null;
  const [a,b,d,e]=p.map(i=>min(m.pos[i],m.pos[c]));
  return dot(kruis(min(a,d),min(b,d)),e)>0?'R':'S';
}
export const beschrijving=m=>stereocentra(m).map(c=>({atoom:c,rs:rs(m,c)}));

/* ---------- bewerkingen in 3D ---------- */
export function kopie(m){return {...m,atomen:m.atomen.map(a=>({...a,buren:[...a.buren]})),bindingen:m.bindingen.map(b=>({...b})),pos:m.pos.map(p=>[...p])};}
export function spiegel(m){const k=kopie(m);k.pos=k.pos.map(([x,y,z])=>[-x,y,z]);k.gespiegeld=!m.gespiegeld;return k;}
export function tak(m,c,start){ // alle atomen achter `start`, gezien vanaf c
  const gezien=new Set([c,start]),rij=[start];
  while(rij.length){const x=rij.pop();for(const y of m.atomen[x].buren)if(!gezien.has(y)){gezien.add(y);rij.push(y);}}
  gezien.delete(c);
  return [...gezien];
}
export function wissel(m,c,x,y){
  const k=kopie(m),o=k.pos[c];
  const ux=min(k.pos[x],o),uy=min(k.pos[y],o),as=kruis(ux,uy),hoek=Math.acos(Math.max(-1,Math.min(1,dot(eenheid(ux),eenheid(uy)))));
  const tx=tak(m,c,x),ty=tak(m,c,y);
  if(tx.some(i=>ty.includes(i)))throw new Error('Groepen zitten in een ring aan elkaar');
  for(const i of tx)k.pos[i]=plus(o,draai(min(m.pos[i],o),as,hoek));
  for(const i of ty)k.pos[i]=plus(o,draai(min(m.pos[i],o),as,-hoek));
  return k;
}

/* ---------- wig-streeptekening ----------
   Projectie van de 3D-vorm op het vlak waarin de zware atomen het meest
   uitgespreid liggen. Dat is een echte draaiing (geen spiegeling), dus de
   tekening heeft dezelfde R/S als het 3D-model. Bindingen vanaf een
   stereocentrum naar de kijker toe = wig, van de kijker af = streep.
   Koolstofatomen zonder label (skeletformule); heteroatomen met hun H's
   (OH, NH₂); bij een stereocentrum staat de H er los bij. */
function hoofdassen(punten){
  const n=punten.length,mid=maal(punten.reduce(plus,[0,0,0]),1/n);
  const C=[[0,0,0],[0,0,0],[0,0,0]];
  for(const p of punten){const d=min(p,mid);for(let i=0;i<3;i++)for(let j=0;j<3;j++)C[i][j]+=d[i]*d[j];}
  // Jacobi-rotaties voor een symmetrische 3×3-matrix
  const A=C.map(r=>[...r]),V=[[1,0,0],[0,1,0],[0,0,1]];
  for(let it=0;it<50;it++){
    let p=0,q=1;for(const [i,j] of [[0,1],[0,2],[1,2]])if(Math.abs(A[i][j])>Math.abs(A[p][q]))[p,q]=[i,j];
    if(Math.abs(A[p][q])<1e-12)break;
    const th=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(th),s=Math.sin(th);
    for(let k=0;k<3;k++){const akp=A[k][p],akq=A[k][q];A[k][p]=c*akp-s*akq;A[k][q]=s*akp+c*akq;}
    for(let k=0;k<3;k++){const apk=A[p][k],aqk=A[q][k];A[p][k]=c*apk-s*aqk;A[q][k]=s*apk+c*aqk;}
    for(let k=0;k<3;k++){const vkp=V[k][p],vkq=V[k][q];V[k][p]=c*vkp-s*vkq;V[k][q]=s*vkp+c*vkq;}
  }
  const ass=[0,1,2].map(i=>({w:A[i][i],v:[V[0][i],V[1][i],V[2][i]]})).sort((a,b)=>b.w-a.w);
  const e1=eenheid(ass[0].v);let e2=eenheid(min(ass[1].v,maal(e1,dot(ass[1].v,e1))));
  return {mid,e1,e2,e3:kruis(e1,e2)};
}
const HSUB=['','','₂','₃'];
/* Assen van het tekenvlak: e1 en e2 in het vlak, e3 naar de kijker.
   Ook gebruikt als beginbeeld in 3D, zodat 3D en tekening hetzelfde aanzicht hebben. */
export function tekenAssen(m){
  const centra=new Set(stereocentra(m));
  const zw=m.pos.filter((_,i)=>m.atomen[i].e!=='H');
  let as=zw.length>=3?hoofdassen(zw):{mid:[0,0,0],e1:[1,0,0],e2:[0,1,0],e3:[0,0,1]};
  if(centra.size){
    // tekenvlak = stereocentrum + zijn twee grootste groepen (de hoofdketen)
    const c=[...centra][0],P=m.pos[c];
    const grootte=y=>tak(m,c,y).filter(i=>m.atomen[i].e!=='H').length;
    const [a,b]=[...m.atomen[c].buren].sort((x,y)=>grootte(y)-grootte(x)||Z[m.atomen[y].e]-Z[m.atomen[x].e]);
    const va=min(m.pos[a],P),vb=min(m.pos[b],P),e1=eenheid(min(va,vb)),s=plus(va,vb);
    const e2=eenheid(min(s,maal(e1,dot(s,e1))));
    as={mid:as.mid,e1,e2:maal(e2,-1),e3:kruis(e1,maal(e2,-1))};
  }
  return as;
}
export function wigStreep(m){
  const centra=new Set(stereocentra(m));
  const zichtbaar=m.atomen.map((a,i)=>a.e!=='H'||a.iso||a.buren.some(y=>centra.has(y)));
  const {mid,e1,e2,e3}=tekenAssen(m);
  const atomen=m.atomen.map((a,i)=>{
    const d=min(m.pos[i],mid);
    let label='';
    if(a.e==='H')label=a.iso===2?'D':'H';
    else if(a.e!=='C'){const nh=a.buren.filter(y=>m.atomen[y].e==='H'&&!m.atomen[y].iso).length;label=a.e+(nh?'H'+HSUB[nh]:'');}
    return {i,e:a.e,x:dot(d,e1),y:dot(d,e2),z:dot(d,e3),label,zichtbaar:zichtbaar[i],stereo:centra.has(i)};
  });
  const bindingen=[];
  for(const b of m.bindingen){
    if(!zichtbaar[b.a]||!zichtbaar[b.b])continue;
    let [a,c]=[b.a,b.b];if(centra.has(c)&&!centra.has(a))[a,c]=[c,a];
    let soort='lijn';
    if(centra.has(a)){const dz=atomen[c].z-atomen[a].z;
      const dxy=Math.hypot(atomen[c].x-atomen[a].x,atomen[c].y-atomen[a].y);
      if(Math.abs(dz)>.35*Math.hypot(dz,dxy))soort=dz>0?'wig':'streep';}
    bindingen.push({a,b:c,o:b.o,soort});
  }
  // 2D-opbouw: elke binding even lang, richting uit de projectie. Wig- en
  // streepbindingen (en bindingen die bijna recht naar voren of achteren
  // wijzen) krijgen een plek in de grootste open hoek, in dezelfde volgorde.
  const L=1.5,proj=atomen.map(a=>[a.x,a.y]),xy=new Array(atomen.length).fill(null);
  const buren=i=>bindingen.filter(b=>b.a===i||b.b===i).map(b=>b.a===i?b.b:b.a);
  const soortVan=(i,j)=>{const b=bindingen.find(x=>(x.a===i&&x.b===j)||(x.a===j&&x.b===i));return b&&b.a===i?b.soort:'lijn';};
  const hoek=(v)=>Math.atan2(v[1],v[0]),norm=a=>((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
  const start=[...centra][0]??atomen.findIndex(a=>a.zichtbaar&&a.e!=='H');
  xy[start]=[...proj[start]];const rij=[start],ouder={[start]:-1};
  const ringen=vindRingen(m),ringMid={};
  while(rij.length){
    const u=rij.shift();
    // een ring voor het eerst bereikt: teken een regelmatige zeshoek
    const r=ringen.find(x=>x.includes(u));
    if(r&&ouder[u]>=0&&r.every(x=>x===u||xy[x]===null)){
      const s=r.indexOf(u),volg=[...r.slice(s),...r.slice(0,s)];
      const d=[xy[u][0]-xy[ouder[u]][0],xy[u][1]-xy[ouder[u]][1]],l=Math.hypot(...d);
      const M=[xy[u][0]+d[0]/l*L,xy[u][1]+d[1]/l*L];
      let opp=0;for(let k=0;k<volg.length;k++){const p1=proj[volg[k]],p2=proj[volg[(k+1)%volg.length]];opp+=p1[0]*p2[1]-p2[0]*p1[1];}
      const h0=hoek([xy[u][0]-M[0],xy[u][1]-M[1]]),richting=opp>=0?1:-1;
      volg.forEach((x,k)=>{ringMid[x]=M;if(k===0)return;const h=h0+richting*k*Math.PI/3;xy[x]=[M[0]+Math.cos(h)*L,M[1]+Math.sin(h)*L];ouder[x]=volg[k-1];rij.push(x);});
    }
    const kids=buren(u).filter(v=>xy[v]===null);
    const vast=[],los=[];
    for(const v of buren(u))if(xy[v]&&v!==u)vast.push(hoek([xy[v][0]-xy[u][0],xy[v][1]-xy[u][1]]));
    for(const v of kids){
      if(ringMid[u]){const d=[xy[u][0]-ringMid[u][0],xy[u][1]-ringMid[u][1]];vast.push(hoek(d));los.push({v,h:hoek(d),vast:true});continue;}
      const d=[proj[v][0]-proj[u][0],proj[v][1]-proj[u][1]],l=Math.hypot(...d);
      if(soortVan(u,v)!=='lijn'||l<.45*L)los.push({v,h:hoek(d)});else vast.push(hoek(d)),los.push({v,h:hoek(d),vast:true});}
    const lengte=v=>atomen[v].e==='H'?.8*L:L;
    for(const k of los.filter(k=>k.vast))xy[k.v]=[xy[u][0]+Math.cos(k.h)*lengte(k.v),xy[u][1]+Math.sin(k.h)*lengte(k.v)];
    const vrij=los.filter(k=>!k.vast);
    if(vrij.length){
      let g1=0,gap=2*Math.PI;
      if(vast.length){const s=vast.map(norm).sort((a,b)=>a-b);gap=-1;
        for(let i=0;i<s.length;i++){const a=s[i],b=i+1<s.length?s[i+1]:s[0]+2*Math.PI;if(b-a>gap){gap=b-a;g1=a;}}}
      vrij.sort((a,b)=>norm(a.h-g1)-norm(b.h-g1));
      vrij.forEach((k,i)=>{const h=g1+gap*(i+1)/(vrij.length+1);xy[k.v]=[xy[u][0]+Math.cos(h)*lengte(k.v),xy[u][1]+Math.sin(h)*lengte(k.v)];});
    }
    for(const v of kids){ouder[v]=u;rij.push(v);}
  }
  atomen.forEach((a,i)=>{if(xy[i]){a.x=xy[i][0]/L;a.y=xy[i][1]/L;}});
  return {atomen,bindingen};
}

/* ---------- Fischerprojectie ----------
   De koolstofketen staat verticaal, met de meest geoxideerde kant (COOH,
   CHO) boven. In elk kruispunt wijzen de verticale bindingen van je af en
   de horizontale naar je toe. Links of rechts volgt uit de echte 3D-vorm:
   de ruimtelijke volgorde (oriëntatie) van de vier groepen blijft gelijk.
   Alleen voor moleculen waarvan elk stereocentrum precies twee C-buren
   heeft en de stereocentra naast elkaar liggen; anders null. */
const orient=(a,b,c,d)=>Math.sign(dot(kruis(min(a,d),min(b,d)),min(c,d)));
export const FISCHER_MODEL={boven:[0,1,-1],onder:[0,-1,-1],links:[-1,0,1],rechts:[1,0,1]};
export function fischer(m){
  const cs=stereocentra(m);if(!cs.length)return null;
  const kool=c=>m.atomen[c].buren.filter(y=>m.atomen[y].e==='C');
  if(cs.some(c=>kool(c).length!==2))return null;
  // volgorde langs de keten
  const eind=cs.filter(c=>kool(c).filter(y=>cs.includes(y)).length<=1);
  if(cs.length>1&&eind.length!==2)return null;
  let rij=[eind[0]];
  while(rij.length<cs.length){const v=kool(rij.at(-1)).find(y=>cs.includes(y)&&!rij.includes(y));if(v==null)return null;rij.push(v);}
  const buiten=(c,ander)=>kool(c).find(y=>y!==ander&&!rij.includes(y));
  let boven=buiten(rij[0],rij[1]),onder=buiten(rij.at(-1),rij.at(-2));
  if(cs.length===1){[boven,onder]=kool(rij[0]);}
  // meest geoxideerde kant boven: tel bindingen naar O
  const ox=i=>m.atomen[i].buren.filter(y=>m.atomen[y].e==='O').reduce((t,y)=>t+orde(m,i,y),0);
  if(ox(onder)>ox(boven)){rij.reverse();[boven,onder]=[onder,boven];}
  const rijen=rij.map((c,k)=>{
    const op=k===0?boven:rij[k-1],neer=k===rij.length-1?onder:rij[k+1];
    const [h1,h2]=m.atomen[c].buren.filter(y=>y!==op&&y!==neer);
    const P=i=>m.pos[i],F=FISCHER_MODEL;
    const echt=orient(P(op),P(neer),P(h1),P(h2)),model=orient(F.boven,F.onder,F.links,F.rechts);
    return echt===model?{centrum:c,boven:op,onder:neer,links:h1,rechts:h2}:{centrum:c,boven:op,onder:neer,links:h2,rechts:h1};
  });
  return {rijen,boven,onder,
    bovenNaam:groepNaam(m,rij[0],boven),onderNaam:groepNaam(m,rij.at(-1),onder),
    naam:(r,kant)=>groepNaam(m,r.centrum,r[kant])};
}
/* D/L is een relatieve configuratie (Fischer-Rosanoff): vergeleken met
   D-glyceraldehyde. Alleen voor de stofklassen waarvoor de afspraak gangbaar is:
   - α-aminozuren: het C-atoom met NH₂ direct onder COOH;
   - α-hydroxyzuren met één stereocentrum (melkzuur): OH aan het C onder COOH;
   - aldosen (suikers met CHO boven): het onderste stereocentrum, met OH.
   Geeft {dl, klasse, centrum} of null (dan is D/L niet van toepassing). */
export function dlInfo(m){
  const f=fischer(m);if(!f)return null;
  const zijde=(r,el)=>m.atomen[r.links].e===el&&m.atomen[r.rechts].e==='H'?'L':m.atomen[r.rechts].e===el&&m.atomen[r.links].e==='H'?'D':null;
  const r0=f.rijen[0];
  if(f.bovenNaam==='COOH'&&zijde(r0,'N'))return {dl:zijde(r0,'N'),klasse:'aminozuur',centrum:r0.centrum};
  if(f.bovenNaam==='COOH'&&f.rijen.length===1&&zijde(r0,'O'))return {dl:zijde(r0,'O'),klasse:'hydroxyzuur',centrum:r0.centrum};
  const rn=f.rijen.at(-1);
  if(f.bovenNaam==='CHO'&&f.rijen.every(r=>zijde(r,'O'))&&f.onderNaam==='CH₂OH')return {dl:zijde(rn,'O'),klasse:'suiker',centrum:rn.centrum};
  return null;
}
export const dl=m=>dlInfo(m)?.dl??null;

/* Wig-streep aflezen zoals een student dat doet: uit de 2D-tekening de
   draairichting 1 → 2 → 3 bepalen, en dan kijken waar groep 4 staat.
   - streep (van je af): richting = antwoord;
   - wig (naar je toe): antwoord omdraaien;
   - lijn (in het vlak): geen antwoord met deze regel (rs: null).
   T mag worden meegegeven (voor tests met een andere tekening). */
export function leesWig(m,c,T=wigStreep(m)){
  const p=prioriteiten(m,c);if(!p)return null;
  const b=T.bindingen.find(x=>(x.a===c&&x.b===p[3])||(x.b===c&&x.a===p[3]));
  let soort=b?b.soort:'lijn';if(b&&b.a!==c&&soort!=='lijn')soort=soort==='wig'?'streep':'wig';
  const A=T.atomen,q=p.slice(0,3).map(i=>[A[i].x-A[c].x,A[i].y-A[c].y]);
  const opp=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);
  const richting=opp<0?'met':'tegen'; // y wijst omhoog: negatief = met de klok mee
  const rs=soort==='streep'?(richting==='met'?'R':'S'):soort==='wig'?(richting==='met'?'S':'R'):null;
  return {soort4:soort,richting,rs};
}

/* Fischerprojectie aflezen: draairichting 1 → 2 → 3 in de projectie, en waar
   groep 4 staat. Verticaal (van je af): richting = antwoord. Horizontaal
   (naar je toe): antwoord omdraaien. */
export function leesFischer(m,c){
  const f=fischer(m);if(!f)return null;const r=f.rijen.find(x=>x.centrum===c);if(!r)return null;
  const p=prioriteiten(m,c),xy={[r.boven]:[0,1],[r.onder]:[0,-1],[r.links]:[-1,0],[r.rechts]:[1,0]};
  const q=p.slice(0,3).map(i=>xy[i]);
  const opp=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);
  const richting=opp<0?'met':'tegen',soort4=(p[3]===r.links||p[3]===r.rechts)?'horizontaal':'verticaal';
  return {soort4,richting,rs:soort4==='verticaal'?(richting==='met'?'R':'S'):(richting==='met'?'S':'R')};
}

/* ---------- naam van een groep aan een stereocentrum ----------
   Verkorte structuurformule van alles achter `start`, gezien vanaf c:
   OH, NH₂, CH₃, CH₂CH₃, COOH, CHO, CH=CH₂, CH(OH)CH₃, C₆H₅, … */
export function groepNaam(m,c,start){
  const ringen=vindRingen(m);
  const H=(i,van)=>m.atomen[i].buren.filter(y=>y!==van&&m.atomen[y].e==='H'&&!m.atomen[y].iso).length;
  const zwaar=(i,van)=>m.atomen[i].buren.filter(y=>y!==van&&(m.atomen[y].e!=='H'||m.atomen[y].iso));
  const hs=n=>n?'H'+HSUB[n]:'';
  function naam(i,van){
    const a=m.atomen[i];
    if(a.e==='H')return a.iso===2?'D':'H';
    const r=ringen.find(x=>x.includes(i));
    if(r&&!r.includes(van)){ // ring vanaf de zijkant: fenyl met eventueel iets erop
      const zij=r.flatMap(x=>m.atomen[x].buren.filter(y=>!r.includes(y)&&y!==van&&m.atomen[y].e!=='H').map(y=>naam(y,x)));
      return zij.length?'C₆H₄'+zij.join(''):'C₆H₅';
    }
    const n=H(i,van),rest=zwaar(i,van);
    if(a.e==='C'){
      const dub=rest.filter(y=>orde(m,i,y)===2),O2=dub.filter(y=>m.atomen[y].e==='O');
      if(O2.length){const anders=rest.filter(y=>!O2.includes(y));
        if(anders.length===1&&m.atomen[anders[0]].e==='O'&&H(anders[0],i)===1&&n===0)return 'COOH';
        if(!anders.length&&n===1)return 'CHO';}
      if(dub.length===1&&m.atomen[dub[0]].e==='C')return 'C'+hs(n)+'='+naam(dub[0],i);
      const hetero=rest.filter(y=>m.atomen[y].e!=='C').map(y=>naam(y,i));
      const kool=rest.filter(y=>m.atomen[y].e==='C').map(y=>naam(y,i));
      const tak=g=>`(${g})`;
      let s='C'+hs(n);
      if(hetero.length===1&&!kool.length)return s+hetero[0];
      s+=hetero.map(tak).join('');
      if(kool.length>1&&kool.every(k=>k===kool[0])&&kool[0]==='CH₃')return s+'(CH₃)'+HSUB[kool.length];
      s+=kool.slice(0,-1).map(tak).join('')+(kool.at(-1)??'');
      return s;
    }
    return a.e+hs(n)+rest.map(y=>naam(y,i)).join('');
  }
  return naam(start,c);
}

/* ---------- formule en constitutie ---------- */
const SUB='₀₁₂₃₄₅₆₇₈₉';
const sub=n=>n===1?'':String(n).split('').map(d=>SUB[d]).join('');
export function formule(m){
  const tel={};for(const a of m.atomen){const s=a.e==='H'&&a.iso===2?'D':a.e;tel[s]=(tel[s]||0)+1;}
  const volgorde=['C','H','D',...Object.keys(tel).filter(x=>!['C','H','D'].includes(x)).sort()];
  return volgorde.filter(x=>tel[x]).map(x=>x+sub(tel[x])).join('');
}
function fnv(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h.toString(36);}
// klassen van gelijkwaardige atomen (Morgan-achtig); vergelijkbaar tussen moleculen
export function klassen(m){
  let k=m.atomen.map((a,i)=>fnv(`${a.e}${a.iso||''}:${a.buren.length}`));
  for(let r=0;r<8;r++)k=m.atomen.map((a,i)=>fnv(k[i]+'|'+a.buren.map(y=>orde(m,i,y)+k[y]).sort().join(',')));
  return k;
}
export const constitutie=m=>[...klassen(m)].sort().join('.');

/* Stereobeschrijving per klasse van gelijkwaardige stereocentra. */
function stereoSleutel(m,omdraaien=false){
  const kl=klassen(m),per={};
  for(const {atoom,rs:x} of beschrijving(m)){const v=omdraaien?(x==='R'?'S':'R'):x;(per[kl[atoom]]??=[]).push(v);}
  return Object.keys(per).sort().map(k=>k+':'+per[k].sort().join('')).join(';');
}
/* isMeso/isChiraal kijken alleen naar stereocentra (C met vier verschillende
   groepen). Chiraliteit zonder stereocentrum (as- of vlakchiraliteit) komt in
   de databank niet voor. */
export const isMeso=m=>stereocentra(m).length>1&&stereoSleutel(m)===stereoSleutel(m,true);
export const isChiraal=m=>stereocentra(m).length>0&&!isMeso(m);

export const VERBANDEN={identiek:'identiek (dezelfde stof)',enantiomeren:'spiegelbeeldisomeren (enantiomeren)',diastereomeren:'diastereomeren',constitutie:'constitutie-isomeren',anders:'verschillende stoffen'};
export function verband(a,b){
  if(formule(a)!==formule(b))return 'anders';
  if(constitutie(a)!==constitutie(b))return 'constitutie';
  const sa=stereoSleutel(a),sb=stereoSleutel(b);
  if(sa===sb)return 'identiek';
  if(stereoSleutel(a,true)===sb)return 'enantiomeren';
  return 'diastereomeren';
}

/* ---------- de moleculen ----------
   smiles: één vaste stereo-isomeer (Kekulé-vorm). De verwachte R/S per
   stereocentrum staat in de test en is gecontroleerd met RDKit.
   stof: naam zonder D/L, meso of R/S (voor vragen, zodat de naam niets verraadt). */
export const MOLECULEN=[
  {id:'bcfm',naam:'broomchloorfluormethaan',en:'bromochlorofluoromethane',smiles:'F[C@H](Cl)Br',groep:'start'},
  {id:'butaan-2-ol',naam:'butaan-2-ol',en:'butan-2-ol',smiles:'CC[C@@H](C)O',groep:'start'},
  {id:'2-chloorbutaan',naam:'2-chloorbutaan',en:'2-chlorobutane',smiles:'CC[C@@H](C)Cl',groep:'start'},
  {id:'3-methylhexaan',naam:'3-methylhexaan',en:'3-methylhexane',smiles:'CCC[C@@H](C)CC',groep:'verder'},
  {id:'2-methylbutaan-1-ol',naam:'2-methylbutaan-1-ol',en:'2-methylbutan-1-ol',smiles:'CC[C@H](C)CO',groep:'verder'},
  {id:'3-methylpent-1-een',naam:'3-methylpent-1-een',en:'3-methylpent-1-ene',smiles:'C=C[C@@H](C)CC',groep:'dubbel'},
  {id:'ethanol-1-d',naam:'1-deuterio-ethanol',en:'ethanol-1-d',smiles:'[2H][C@@H](C)O',groep:'isotoop',uitleg:'D is deuterium: waterstof met massagetal 2.'},
  {id:'melkzuur',stof:'2-hydroxypropaanzuur',naam:'L-melkzuur',en:'L-lactic acid',smiles:'C[C@@H](C(=O)O)O',groep:'dubbel',uitleg:'Deze vorm ontstaat in je spieren.'},
  {id:'glyceraldehyde',stof:'2,3-dihydroxypropanal',naam:'D-glyceraldehyde',en:'D-glyceraldehyde',smiles:'C([C@H](C=O)O)O',groep:'dubbel',fischer:true},
  {id:'alanine',stof:'alanine',naam:'L-alanine',en:'L-alanine',smiles:'C[C@@H](C(=O)O)N',groep:'aminozuur',fischer:true,uitleg:'Eiwitten bestaan uit L-aminozuren.'},
  {id:'serine',stof:'serine',naam:'L-serine',en:'L-serine',smiles:'C([C@@H](C(=O)O)N)O',groep:'aminozuur',fischer:true},
  {id:'cysteine',stof:'cysteïne',naam:'L-cysteïne',en:'L-cysteine',smiles:'C([C@@H](C(=O)O)N)S',groep:'aminozuur',fischer:true,uitleg:'Ook een L-aminozuur, maar toch R: zwavel geeft CH₂SH voorrang op COOH.'},
  {id:'threonine',stof:'threonine',naam:'L-threonine',en:'L-threonine',smiles:'C[C@H]([C@@H](C(=O)O)N)O',groep:'twee',fischer:true},
  {id:'allo-threonine',stof:'threonine',naam:'L-allo-threonine',en:'L-allothreonine',smiles:'C[C@@H]([C@@H](C(=O)O)N)O',groep:'twee',fischer:true},
  {id:'dibroombutaan-rr',naam:'2,3-dibroombutaan',en:'2,3-dibromobutane',smiles:'C[C@H]([C@@H](C)Br)Br',groep:'twee',fischer:true},
  {id:'dibroombutaan-meso',stof:'2,3-dibroombutaan',naam:'meso-2,3-dibroombutaan',en:'meso-2,3-dibromobutane',smiles:'C[C@@H]([C@@H](C)Br)Br',groep:'twee',fischer:true},
  {id:'wijnsteenzuur',stof:'2,3-dihydroxybutaandizuur',naam:'L-wijnsteenzuur',en:'L-tartaric acid',smiles:'[C@@H]([C@H](C(=O)O)O)(C(=O)O)O',groep:'twee',fischer:true},
  {id:'wijnsteenzuur-meso',stof:'2,3-dihydroxybutaandizuur',naam:'meso-wijnsteenzuur',en:'meso-tartaric acid',smiles:'[C@@H]([C@@H](C(=O)O)O)(C(=O)O)O',groep:'twee',fischer:true},
  {id:'efedrine',stof:'2-(methylamino)-1-fenylpropaan-1-ol',naam:'efedrine',en:'ephedrine',smiles:'C[C@@H]([C@@H](C1=CC=CC=C1)O)NC',groep:'twee'},
  {id:'pseudo-efedrine',stof:'2-(methylamino)-1-fenylpropaan-1-ol',naam:'pseudo-efedrine',en:'pseudoephedrine',smiles:'C[C@@H]([C@H](C1=CC=CC=C1)O)NC',groep:'twee'},
  {id:'1-fenylethanol',naam:'1-fenylethanol',en:'1-phenylethanol',smiles:'C[C@@H](O)C1=CC=CC=C1',groep:'ring'},
  {id:'ibuprofen',naam:'ibuprofen',en:'ibuprofen',smiles:'CC(C)CC1=CC=C(C=C1)[C@H](C)C(=O)O',groep:'ring',uitleg:'Vooral de (S)-vorm werkt tegen pijn.'},
  // zonder stereocentrum
  {id:'propaan-2-ol',naam:'propaan-2-ol',en:'propan-2-ol',smiles:'CC(C)O',groep:'achiraal'},
  {id:'pentaan-3-ol',naam:'pentaan-3-ol',en:'pentan-3-ol',smiles:'CCC(O)CC',groep:'achiraal'},
  {id:'glycine',naam:'glycine',en:'glycine',smiles:'NCC(=O)O',groep:'achiraal'},
  {id:'2-methylpropaan-1-ol',naam:'2-methylpropaan-1-ol',en:'2-methylpropan-1-ol',smiles:'CC(C)CO',groep:'achiraal'},
  {id:'butaan-1-ol',naam:'butaan-1-ol',en:'butan-1-ol',smiles:'CCCCO',groep:'achiraal'},
];
const cache={};
export function molecuul(id){
  if(!cache[id]){const d=MOLECULEN.find(x=>x.id===id);if(!d)throw new Error('Onbekend molecuul: '+id);
    cache[id]={...bouw3D(leesSmiles(d.smiles)),id,naam:d.naam,stof:d.stof||d.naam,en:d.en};}
  return kopie(cache[id]);
}
