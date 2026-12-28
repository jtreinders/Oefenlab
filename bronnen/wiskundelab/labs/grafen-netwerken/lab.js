/* Grafen en netwerken: graden, Euler, Hamilton, kortste route, opspannende boom, vlakke grafen en kleuren.
   Een graaf is {p:[[x,y],…], e:[[i,j],…], w:[gewicht,…]}; knoop i heet NAAM[i]. Elke gemaakte graaf heeft geen kruisingen en geen tak door een knoop.
   Tekent met WisBeeld (site/wiskunde/uitlegbeeld.js). Getest met: node --test bronnen/tests/grafen-netwerken.test.mjs */
const WB=WisBeeld,{T,L,C}=WB,BLAUW='#1d4fd8',LICHT='#e1edf9',ORANJE='#f4b03c',ROZE='#e39bc4',BRUIN='#8a5a00',ZACHT='#4f5a6e',INKT='#16233b';
const NAAM='ABCDEFGHIJ',BR=480,HO=440,KLEUREN=['#fff','#7795e8',ORANJE,ROZE,'#d5dbe5','#c9b27a','#a9dbe0'];
const onder=n=>String(n).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]);
const enz=(l,w='en')=>l.length<2?l.join(''):`${l.slice(0,-1).join(', ')} ${w} ${l.at(-1)}`;
const mv=(n,een,meer)=>`${n} ${n===1?een:meer}`;
const som=l=>l.reduce((a,b)=>a+b,0);
// Bekende fouten: nooit een melding bij het goede antwoord of twee keer dezelfde waarde.
const fouten=(goed,l)=>{const z=new Set([goed]);return l.filter(([w])=>Number.isFinite(w)&&!z.has(w)&&z.add(w));};
const opties=(goed,l)=>{const z=new Set([goed]);return hussel([{t:goed,ok:true},...l.filter(([t])=>!z.has(t)&&z.add(t)).map(([t,f])=>({t,ok:false,f}))]);};
const janee=(ja,f)=>[{t:'Ja',ok:ja,f},{t:'Nee',ok:!ja,f}];
// Elke soort vraag komt aan de beurt voordat er een terugkomt.
const beurt=l=>{let z=[];return ()=>{if(!z.length)z=hussel(l);return z.pop()();};};

/* ---------- rekenen met grafen ---------- */
const takNaam=(G,k)=>{const [a,b]=G.e[k];return NAAM[Math.min(a,b)]+NAAM[Math.max(a,b)];};
const buren=(G,i)=>G.e.flatMap(([a,b],k)=>a===i?[[b,k]]:b===i?[[a,k]]:[]);
const graad=(G,i)=>buren(G,i).length;
const graden=G=>G.p.map((_,i)=>graad(G,i));
const oneven=G=>graden(G).flatMap((d,i)=>d%2?[i]:[]);
const zoekTak=(G,a,b)=>G.e.findIndex(([x,y])=>x===a&&y===b||x===b&&y===a);
// Nummer van het losse stuk waar elke knoop in zit; alleen takken in `welke` tellen mee.
function stukken(G,welke=G.e.map((_,k)=>k)){const s=G.p.map((_,i)=>i),top=i=>s[i]===i?i:(s[i]=top(s[i]));welke.forEach(k=>{s[top(G.e[k][0])]=top(G.e[k][1]);});return s.map((_,i)=>top(i));}
const aantalStukken=(G,w)=>new Set(stukken(G,w)).size;
/* Hierholzer: een wandeling over elke tak precies één keer, als rij takken en knopen; null als het niet kan. */
function eulerRoute(G,start){
  const o=oneven(G),met=G.p.flatMap((_,i)=>graad(G,i)?[i]:[]);if(!G.e.length||o.length>2)return null;
  if(new Set(met.map(i=>stukken(G)[i])).size>1)return null;
  const s=start??o[0]??met[0];if(o.length&&!o.includes(s)||!met.includes(s))return null;
  const op=new Set(),stapel=[[s,-1]],uit=[];
  while(stapel.length){const [v]=stapel.at(-1),n=buren(G,v).find(([,k])=>!op.has(k));if(n){op.add(n[1]);stapel.push(n);}else uit.push(stapel.pop());}
  uit.reverse();const kn=uit.map(x=>x[0]),tk=[];const vrij=new Set(G.e.map((_,k)=>k));
  for(let i=1;i<kn.length;i++){const k=[...vrij].find(q=>{const [a,b]=G.e[q];return a===kn[i-1]&&b===kn[i]||b===kn[i-1]&&a===kn[i];});vrij.delete(k);tk.push(k);}
  return {kn,tk};
}
/* Hamilton: alle knopen precies één keer, met of zonder terug naar het begin. */
function hamilton(G,kring,start){
  const n=G.p.length,b=G.p.map((_,i)=>[...new Set(buren(G,i).map(x=>x[0]))]);if(n<(kring?3:1)||kring&&b.some(x=>x.length<2)||b.some(x=>!x.length&&n>1))return null;
  const ga=(r,in_)=>{if(r.length===n)return !kring||b[r.at(-1)].includes(r[0])?r:null;for(const j of b[r.at(-1)])if(!in_[j]){in_[j]=1;const u=ga([...r,j],in_);if(u)return u;in_[j]=0;}return null;};
  for(const s of start!=null?[start]:kring?[0]:G.p.map((_,i)=>i)){const z=[];z[s]=1;const r=ga([s],z);if(r)return kring?[...r,r[0]]:r;}
  return null;
}
/* Dijkstra: fasen[i] = na het vastzetten van de i-de knoop: vast, voorlopige afstanden d en de gebruikte takken via. */
function dijkstra(G,s){
  const n=G.p.length,d=Array(n).fill(Infinity),via=Array(n).fill(null),vast=[],fasen=[];d[s]=0;
  while(true){let u=-1;for(let i=0;i<n;i++)if(!vast.includes(i)&&d[i]<Infinity&&(u<0||d[i]<d[u]))u=i;if(u<0)break;
    const voor=d.slice(),nieuw=[];vast.push(u);for(const [v,k] of buren(G,u))if(!vast.includes(v)&&d[u]+G.w[k]<d[v]){d[v]=d[u]+G.w[k];via[v]=k;nieuw.push(v);}
    fasen.push({u,vast:vast.slice(),voor,d:d.slice(),via:via.slice(),nieuw});}
  const route=t=>{if(d[t]===Infinity)return null;const r=[t],tk=[];while(r[0]!==s){const k=via[r[0]],[a,b]=G.e[k];r.unshift(a===r[0]?b:a);tk.unshift(k);}return {kn:r,tk};};
  return {d,via,fasen,route};
}
/* Kruskal: [tak, gekozen?] van goedkoop naar duur. */
function kruskal(G){const l=G.e.map((_,k)=>k).sort((a,b)=>G.w[a]-G.w[b]||a-b),in_=[],stap=[];for(const k of l){const [a,b]=G.e[k],s=stukken(G,in_),ok=s[a]!==s[b];if(ok)in_.push(k);stap.push([k,ok]);}return {tk:in_,stap,totaal:som(in_.map(k=>G.w[k]))};}
/* Prim: begin bij s, neem steeds de goedkoopste tak die naar buiten gaat. */
const primKeuze=(G,bin)=>{const l=G.e.map((_,k)=>k).filter(k=>bin.includes(G.e[k][0])!==bin.includes(G.e[k][1]));return l.sort((a,b)=>G.w[a]-G.w[b]||a-b);};
function prim(G,s){const bin=[s],tk=[];for(let l;(l=primKeuze(G,bin)).length;){const k=l[0],[a,b]=G.e[k];tk.push(k);bin.push(bin.includes(a)?b:a);}return {tk,bin};}
/* Kleuren met zo min mogelijk kleuren: rij met kleurnummers 1, 2, … */
function kleur(G){
  const n=G.p.length,b=G.p.map((_,i)=>buren(G,i).map(x=>x[0]));
  for(let k=1;k<=n;k++){const c=Array(n).fill(0),ga=i=>{if(i===n)return true;const mx=Math.min(k,Math.max(0,...c.slice(0,i))+1);for(let q=1;q<=mx;q++)if(b[i].every(j=>c[j]!==q)){c[i]=q;if(ga(i+1))return true;c[i]=0;}return false;};if(ga(0))return c;}
  return [];
}
const chroma=G=>G.p.length?Math.max(...kleur(G)):0;
/* De kortste kring met een oneven aantal knopen, of null: breed zoeken vanuit elke knoop. */
function onevenKring(G){
  let best=null;for(let s=0;s<G.p.length;s++){const d=[],van=[],rij=[s];d[s]=0;for(const v of rij)for(const [u] of buren(G,v))if(d[u]==null){d[u]=d[v]+1;van[u]=v;rij.push(u);}
    for(const [a,b] of G.e)if(d[a]!=null&&d[a]===d[b]){const pa=[a],pb=[b];while(pa.at(-1)!==pb.at(-1)){pa.push(van[pa.at(-1)]);pb.push(van[pb.at(-1)]);}const r=[...pa,...pb.slice(0,-1).reverse()];if(!best||r.length<best.length)best=r;}}
  return best;
}
const kliek=(G,k)=>{const n=G.p.length,ga=(r,v)=>{if(r.length===k)return r;for(let i=v;i<n;i++)if(r.every(j=>zoekTak(G,i,j)>=0)){const u=ga([...r,i],i+1);if(u)return u;}return null;};return ga([],0);};
/* Een knoop waarvan de buren samen een oneven kring bevatten (een wiel): dan zijn vier kleuren nodig. */
const wiel=G=>{for(let i=0;i<G.p.length;i++){const b=buren(G,i).map(x=>x[0]),H={p:b,e:G.e.filter(([x,y])=>b.includes(x)&&b.includes(y)).map(([x,y])=>[b.indexOf(x),b.indexOf(y)])},r=onevenKring(H);if(r)return [i,r.map(j=>b[j])];}return null;};
function waaromKleuren(G,c){
  if(c===1)return 'Er zijn geen takken, dus één kleur is genoeg.';if(c===2)return 'Eén kleur kan niet, want er zijn takken. Met twee kleuren lukt het: er is geen oneven kring.';
  if(c===3){const k=onevenKring(G);return k.length===3?`${enz(k.map(i=>NAAM[i]).sort())} zijn alle drie met elkaar verbonden. Dus je hebt er minstens 3 nodig, en met 3 lukt het.`:`De kring ${k.map(i=>NAAM[i]).join('')}${NAAM[k[0]]} heeft ${k.length} knopen. Dat is oneven, dus 2 kleuren is te weinig. Met 3 lukt het.`;}
  const q=kliek(G,c);if(q)return `${enz(q.map(i=>NAAM[i]))} zijn allemaal met elkaar verbonden. Dus je hebt ${c} kleuren nodig.`;const w=wiel(G);
  return w?`Rond ${NAAM[w[0]]} ligt een oneven kring. Die kring heeft 3 kleuren nodig en ${NAAM[w[0]]} een vierde.`:`Met ${c-1} kleuren loop je altijd vast.`;
}

/* ---------- meetkunde: geen kruisingen, geen tak door een knoop ---------- */
const kant=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const kruist=(a,b,c,d)=>kant(a,b,c)*kant(a,b,d)<0&&kant(c,d,a)*kant(c,d,b)<0;
const totLijn=(q,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,u=l?klem(((q[0]-a[0])*dx+(q[1]-a[1])*dy)/l,0,1):0;return Math.hypot(q[0]-a[0]-u*dx,q[1]-a[1]-u*dy);};
const afst=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const midden=(G,k)=>{const [a,b]=G.e[k].map(i=>G.p[i]);return [(a[0]+b[0])/2,(a[1]+b[1])/2];};
const STAND={
  4:[[[70,90],[400,70],[90,370],[410,350]],[[240,60],[60,350],[420,360],[240,250]]],
  5:[[[60,220],[190,70],[210,370],[370,110],[420,330]],[[70,90],[80,350],[240,215],[400,80],[410,360]],[[240,55],[425,195],[350,385],[130,385],[55,195]]],
  6:[[[50,215],[180,65],[190,375],[330,70],[320,365],[430,225]],[[70,75],[60,350],[235,150],[250,375],[415,90],[425,320]],[[240,55],[425,150],[395,375],[85,375],[55,150],[240,240]]],
  7:[[[50,215],[165,65],[160,375],[245,215],[335,65],[330,375],[430,220]],[[60,75],[55,370],[165,225],[250,60],[290,370],[420,110],[430,310]],[[70,210],[190,60],[180,370],[290,190],[370,60],[330,385],[435,270]]],
  8:[[[50,130],[55,335],[180,55],[170,225],[190,390],[320,130],[335,330],[435,225]],[[60,65],[55,240],[80,390],[215,140],[230,320],[370,60],[425,220],[380,390]]]
};
/* Alle takken die mogen: kort eerst (met wat toeval), geen kruising, ruimte rond knopen, getallen en hoeken. */
function mogelijk(p,gew){
  const l=[],n=p.length,e=[],lab=gew?76:42;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)l.push([i,j,afst(p[i],p[j])*(.6+Math.random()*.8)]);
  const G={p,e};l.sort((a,b)=>a[2]-b[2]);
  for(const [i,j] of l){const a=p[i],b=p[j],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(afst(a,b)<(gew?108:96)||p.some((q,k)=>k!==i&&k!==j&&(totLijn(q,a,b)<44||afst(q,m)<48)))continue;
    let ok=true;e.forEach(([x,y],k)=>{if(!ok)return;const c=p[x],d=p[y],s=[i,j].find(q=>q===x||q===y),mk=midden(G,k);
      if(afst(mk,m)<lab||totLijn(m,c,d)<24||totLijn(mk,a,b)<24){ok=false;return;}
      if(s==null){if(kruist(a,b,c,d))ok=false;}else{const u=p[i===s?j:i],v=p[x===s?y:x],h=Math.abs(Math.atan2(kant(p[s],u,v),(u[0]-p[s][0])*(v[0]-p[s][0])+(u[1]-p[s][1])*(v[1]-p[s][1])));if(h<.38)ok=false;}});
    if(ok)e.push([i,j]);}
  return e;
}
/* Een willekeurige leesbare graaf: n knopen, m takken (getallen, of functies die steeds opnieuw kiezen), k losse stukken; eis(G) moet waar zijn. */
function maakGraaf(nn,mm,{k=1,gew,eis=()=>true,van=2,tot=12,uniek}={}){
  for(let poging=0;poging<4000;poging++){
    const n=typeof nn==='function'?nn():nn,m=Math.min(typeof mm==='function'?mm(n):mm,{4:6,5:8,6:10,7:12,8:14}[n]);   // meer takken passen er niet leesbaar in
    let p=kies(STAND[n]).map(q=>[q[0]+rnd(-9,9),q[1]+rnd(-9,9)]);if(Math.random()<.5)p=p.map(([x,y])=>[BR-x,y]);if(Math.random()<.5)p=p.map(([x,y])=>[x,HO-y]);p.sort((a,b)=>a[0]-b[0]);
    const al=hussel(mogelijk(p,gew)),H={p,e:al},boom=[],s=new Set();if(al.length<m||m<n-k)continue;
    for(let i=0;i<al.length&&boom.length<n-1;i++)if(stukken(H,boom)[al[i][0]]!==stukken(H,boom)[al[i][1]])boom.push(i);if(boom.length<n-1)continue;
    const bos=boom.slice(0,n-k),st=stukken(H,bos);bos.forEach(i=>s.add(i));for(let i=0;i<al.length&&s.size<m;i++)if(st[al[i][0]]===st[al[i][1]])s.add(i);if(s.size<m)continue;
    const G={p,e:[...s].map(i=>al[i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
    if(gew){if(uniek){const z=hussel(Array.from({length:tot-van+1},(_,i)=>van+i));G.w=G.e.map(()=>z.pop());}else G.w=G.e.map(()=>rnd(van,tot));}
    if(eis(G))return G;
  }
  throw new Error(`geen graaf gevonden: ${nn} knopen, ${mm} takken`);
}
const kring=(n,r=165,x=240,y=220)=>Array.from({length:n},(_,i)=>[x+r*Math.sin(2*Math.PI*i/n),y-r*Math.cos(2*Math.PI*i/n)]);
const alleParen=n=>{const e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e;};
const volledig=(n,r=175)=>({p:kring(n,r),e:alleParen(n)});
const tweeRijen=(a,b)=>({p:[...Array.from({length:a},(_,i)=>[(i+.5)*BR/a,90]),...Array.from({length:b},(_,i)=>[(i+.5)*BR/b,350])],e:Array.from({length:a*b},(_,k)=>[Math.floor(k/b),a+k%b])});
/* De gebieden van een vlakke tekening met rechte takken. Eén is het buitengebied (buiten = true). plek = goede plaats voor een nummer. */
function gebieden(G){
  const hoek=(i,j)=>Math.atan2(G.p[j][1]-G.p[i][1],G.p[j][0]-G.p[i][0]),rond=G.p.map((_,i)=>buren(G,i).map(x=>x[0]).sort((a,b)=>hoek(i,a)-hoek(i,b))),op=new Set(),uit=[];
  for(const [a,b] of G.e)for(const [s,t] of [[a,b],[b,a]]){if(op.has(s+','+t))continue;const r=[];let i=s,j=t;while(!op.has(i+','+j)){op.add(i+','+j);r.push(i);const l=rond[j],q=l[(l.indexOf(i)+1)%l.length];[i,j]=[j,q];}
    uit.push({r,opp:som(r.map((v,q)=>{const w=r[(q+1)%r.length];return G.p[v][0]*G.p[w][1]-G.p[w][0]*G.p[v][1];}))/2});}
  const grootst=Math.max(...uit.map(g=>Math.abs(g.opp)));uit.forEach(g=>{g.buiten=Math.abs(g.opp)===grootst;});if(uit.length===1)uit[0].buiten=true;
  if(uit.filter(g=>g.buiten).length>1){const l=uit.filter(g=>g.buiten),t=Math.sign(som(uit.filter(g=>!g.buiten).map(g=>g.opp)))||1;l.forEach((g,i)=>{g.buiten=uit.length===2?i===0:Math.sign(g.opp)!==t;});}
  const binnen=(q,r)=>{let u=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=G.p[r[i]],b=G.p[r[j]];if(a[1]>q[1]!==b[1]>q[1]&&q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0])u=!u;}return u;};
  const bui=uit.find(g=>g.buiten);uit.forEach(g=>{g.ruimte=-1;});
  for(let x=20;x<=BR-20;x+=10)for(let y=20;y<=HO-20;y+=10){const q=[x,y],g=uit.find(g=>!g.buiten&&binnen(q,g.r))||bui,d=Math.min(...G.e.map(([a,b])=>totLijn(q,G.p[a],G.p[b])),...G.p.map(z=>afst(q,z)-22),g.buiten?Math.min(x,y,BR-x,HO-y)+4:999);if(d>g.ruimte){g.ruimte=d;g.plek=q;}}
  return uit.sort((a,b)=>a.buiten-b.buiten||a.plek[0]-b.plek[0]);
}

/* ---------- tekenen ---------- */
/* Punten op een tak. Loopt er meer dan één tak tussen dezelfde twee knopen, dan buigen ze uit elkaar. */
function takLijn(G,k){
  const [a,b]=G.e[k],lo=Math.min(a,b),hi=Math.max(a,b),z=G.e.flatMap(([x,y],q)=>Math.min(x,y)===lo&&Math.max(x,y)===hi?[q]:[]),P=G.p[lo],Q=G.p[hi];if(z.length<2)return [P,Q];
  const uit=(z.indexOf(k)-(z.length-1)/2)*(z.length>2?84:96),d=afst(P,Q)||1,nx=-(Q[1]-P[1])/d,ny=(Q[0]-P[0])/d;
  return Array.from({length:17},(_,i)=>{const u=i/16,h=2*u*(1-u)*uit;return [P[0]+(Q[0]-P[0])*u+nx*h,P[1]+(Q[1]-P[1])*u+ny*h];});
}
const takMidden=(G,k)=>{const l=takLijn(G,k);return l.length>2?l[8]:[(l[0][0]+l[1][0])/2,(l[0][1]+l[1][1])/2];};
// Plaats voor het getal op een tak: het midden, of een stukje ernaast als daar al een getal staat (bij kruisende takken).
function vrijePlek(l,bezet){const op=u=>l.length>2?l[Math.round(u*16)]:[l[0][0]+(l[1][0]-l[0][0])*u,l[0][1]+(l[1][1]-l[0][1])*u],q=[.5,.34,.66,.27,.73].map(op).find(q=>bezet.every(z=>afst(z,q)>=38))||op(.5);bezet.push(q);return q;}
const tikVak=(naam,label,x,y,binnen,o='')=>`<g class="gn-tik" role="button" tabindex="0" data-tik="${naam}" aria-label="${label}"${o}><circle class="gn-raak" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="37" fill="transparent"/>${binnen}</g>`;
/* o: tak{k:kleur} dik gekleurd, stip{k:1} gestreept, nr{k:tekst} getal op de tak, kn{i:kleur}, sub{i:tekst} in de knoop, gew: gewichten tonen,
      tik: 'knoop', 'tak' of 'beide' (aan te tikken), los: taknaam met nummer, gebied: nummers in de gebieden, geenTak: takken weglaten, extra: svg erbij, pijlen: gericht */
const omschrijf=(G,o={})=>`Graaf met ${mv(G.p.length,'knoop','knopen')}: ${G.p.map((_,i)=>NAAM[i]+(o.sub&&o.sub[i]!=null?` (${o.sub[i]})`:'')).join(', ')}.${o.geenTak?'':` ${G.e.length?`Takken: ${G.e.map((_,k)=>takNaam(G,k)+(o.gew?` (${G.w[k]})`:'')).join(', ')}.`:'Geen takken.'}`}`;
function graafBeeld(G,o={}){
  const {tak={},stip={},nr={},kn={},sub={},gew,tik,gebied,geenTak,extra='',alt,pijlen}=o;let onderL='',getal='',s='';const plekken=[];const r=Object.keys(sub).length?26:22;
  if(!geenTak)G.e.forEach((_,k)=>{const l=takLijn(G,k),kl=tak[k];
    onderL+=WB.lijnpad(l,{k:stip[k]?'#8a94a6':kl||INKT,d:kl?8:3,s:stip[k]});
    if(pijlen){const [A,B]=G.e[k].map(i=>G.p[i]),d=afst(A,B),e=[(B[0]-A[0])/d,(B[1]-A[1])/d];onderL+=WB.pijl(A[0]+e[0]*(d-60),A[1]+e[1]*(d-60),B[0]-e[0]*(r+4),B[1]-e[1]*(r+4),{k:kl||INKT,d:3.5});}
    const t=nr[k]??(gew?G.w[k]:null);
    if(t!=null){const [x,y]=vrijePlek(l,plekken),b=C(x,y,18,{k:kl?ORANJE:'#fff',d:kl?3:1.6,r:INKT})+`<text x="${x.toFixed(1)}" y="${(y+6.5).toFixed(1)}" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${t}</text>`;
      getal+=tik==='tak'||tik==='beide'?tikVak(takNaam(G,k)+(o.los?'-'+k:''),`Tak ${takNaam(G,k)}${gew?`, gewicht ${G.w[k]}`:''}${kl?', gekozen':''}`,x,y,b,` aria-pressed="${!!kl}"`):b;}
  });
  s=onderL+getal;if(gebied)gebied.forEach((g,i)=>{s+=WB.R(g.plek[0]-17,g.plek[1]-17,34,34,{k:LICHT,d:2,r:BLAUW})+`<text x="${g.plek[0]}" y="${g.plek[1]+7}" font-size="20" font-weight="700" text-anchor="middle" fill="${BLAUW}">${i+1}</text>`;});
  G.p.forEach(([x,y],i)=>{const t=sub[i],f=kn[i]||'#fff',b=C(x,y,r,{k:f,d:kn[i]&&kn[i]!==LICHT?4:2.5})+(t!=null?`<text x="${x.toFixed(1)}" y="${(y-3).toFixed(1)}" font-size="18" font-weight="700" text-anchor="middle" fill="${INKT}">${NAAM[i]}</text><text x="${x.toFixed(1)}" y="${(y+16).toFixed(1)}" font-size="17" font-weight="700" text-anchor="middle" fill="${f==='#fff'?BRUIN:INKT}">${t}</text>`:`<text x="${x.toFixed(1)}" y="${(y+7.5).toFixed(1)}" font-size="21" font-weight="700" text-anchor="middle" fill="${INKT}">${NAAM[i]}</text>`);
    s+=tik==='knoop'||tik==='beide'?tikVak(NAAM[i],`Knoop ${NAAM[i]}${o.tikTekst?.[i]?`, ${o.tikTekst[i]}`:''}`,x,y,b):b;});
  return {svg:s+extra,alt:alt||omschrijf(G,o),vb:`0 0 ${BR} ${HO}`,groep:!!tik};
}
const kl=(l,k)=>Object.fromEntries(l.map(i=>[i,k]));
/* Een wandeling in de graaf: gelopen takken blauw en genummerd, de laatste knoop oranje. */
function routeBeeld(G,r,o={}){
  const tak={},nr={},op=new Set();for(let i=1;i<r.length;i++){let k=G.e.findIndex(([a,b],q)=>!op.has(q)&&(a===r[i-1]&&b===r[i]||b===r[i-1]&&a===r[i]));if(k<0)k=zoekTak(G,r[i-1],r[i]);if(k<0)break;op.add(k);tak[k]=BLAUW;if(!o.gew)nr[k]=i;}
  return graafBeeld(G,{...o,tak,nr,kn:{...kl(r,LICHT),...(r.length?{[r.at(-1)]:ORANJE}:{})},alt:omschrijf(G,o)+(r.length?` Gelopen: ${r.map(i=>NAAM[i]).join(', ')}.`:'')});
}
/* Regels onder elkaar, elk in een vak. */
function bord(regels){
  const n=regels.length,h=Math.min(76,400/n),y0=HO/2-n*h/2;
  return {svg:regels.map((r,i)=>{const [t,k]=Array.isArray(r)?r:[r],m=Math.min(27,780/String(t).length);return WB.R(16,y0+i*h+5,BR-32,h-10,{k:k||'#fff',d:k?3:1.6})+`<text x="${BR/2}" y="${(y0+(i+.5)*h+m*.35).toFixed(1)}" font-size="${m.toFixed(1)}" font-weight="700" text-anchor="middle" fill="${INKT}">${esc(t)}</text>`;}).join(''),alt:regels.map(r=>Array.isArray(r)?r[0]:r).join('; '),vb:`0 0 ${BR} ${HO}`};
}

/* ---------- tikken in de graaf ----------
   Een stap met tik:{op(tekst,naam)→{t,m}, beeld(tekst)→scène} laat de leerling in het beeld tikken. Het antwoord staat ook in het invoerveld: typen mag. */
const leesRoute=t=>[...String(t).toUpperCase().replace(/[^A-Z]/g,'')].map(c=>NAAM.indexOf(c));
const schrijf=r=>r.map(i=>NAAM[i]).join('');
const leesTakken=(G,t)=>{const l=leesRoute(t),u=[];if(l.length%2)return null;for(let i=0;i<l.length;i+=2)u.push(l[i]===l[i+1]?-1:zoekTak(G,l[i],l[i+1]));return u;};
const leesKleuren=t=>{const u={};for(const [,l,c] of String(t).toUpperCase().matchAll(/([A-J])\s*[=:]?\s*([1-9])/g))u[NAAM.indexOf(l)]=+c;return u;};
const inGraaf=(G,r)=>r.every(i=>i>=0&&i<G.p.length);
const geenTakTussen=(G,r)=>{for(let i=1;i<r.length;i++)if(zoekTak(G,r[i-1],r[i])<0)return `Tussen ${NAAM[r[i-1]]} en ${NAAM[r[i]]} loopt geen tak.`;return '';};
const dubbeleTak=(G,r)=>{const z=new Set();for(let i=1;i<r.length;i++){const k=zoekTak(G,r[i-1],r[i]);if(z.has(k))return `Tak ${takNaam(G,k)} loop je twee keer.`;z.add(k);}return '';};
const tikRoute=(G,o={})=>({beeld:t=>routeBeeld(G,leesRoute(t).filter(i=>i>=0&&i<G.p.length),{...o,tik:'knoop'}),op:(t,naam)=>{const r=leesRoute(t),i=NAAM.indexOf(naam);
  if(!r.length)return o.start!=null&&i!==o.start?{t,m:`Begin bij knoop ${NAAM[o.start]}.`}:{t:schrijf([i])};
  if(r.at(-1)===i)return {t:schrijf(r.slice(0,-1))};const n=[...r,i],m=geenTakTussen(G,n.slice(-2))||(o.euler?dubbeleTak(G,n):'');return m?{t,m}:{t:schrijf(n)};}});
const tikTakken=(G,o={})=>({beeld:t=>{const l=(leesTakken(G,t)||[]).filter(k=>k>=0);return graafBeeld(G,{...o,gew:true,tik:'tak',tak:{...(o.tak||{}),...kl(l,BLAUW)}});},
  op:(t,naam)=>{const l=(leesTakken(G,t)||[]).filter(k=>k>=0).map(k=>takNaam(G,k));return {t:(l.includes(naam)?l.filter(x=>x!==naam):o.een?[naam]:[...l,naam]).join(' ')};}});
const tikKnopen=G=>({beeld:t=>{const r=leesRoute(t).filter(i=>i>=0&&i<G.p.length);return graafBeeld(G,{tik:'knoop',kn:kl(r,ORANJE),tikTekst:kl(r,'gekozen')});},op:(t,naam)=>{const s=new Set(leesRoute(t)),i=NAAM.indexOf(naam);s.has(i)?s.delete(i):s.add(i);return {t:schrijf([...s].sort((a,b)=>a-b))};}});
const kleurBeeld=(G,c,o={})=>graafBeeld(G,{...o,kn:Object.fromEntries(Object.entries(c).map(([i,k])=>[i,KLEUREN[k]||'#fff'])),sub:Object.fromEntries(G.p.map((_,i)=>[i,c[i]||'·'])),tikTekst:Object.fromEntries(Object.entries(c).map(([i,k])=>[i,`kleur ${k}`]))});
const tikKleur=(G,mx=4)=>({beeld:t=>kleurBeeld(G,leesKleuren(t),{tik:'knoop'}),op:(t,naam)=>{const c=leesKleuren(t),i=NAAM.indexOf(naam);c[i]=((c[i]||0)+1)%(mx+1);return {t:Object.entries(c).filter(([,k])=>k).map(([j,k])=>NAAM[j]+k).join(' ')};}});
/* Invoerveld met eigen controle. Het laatst goedgekeurde antwoord staat in veld.goed, zodat het beeld de route van de leerling zelf toont. */
const eigenVeld=(l,toon,past)=>{const v={l,a:0,tekst:true,toon,goed:toon,check:t=>{const ok=!!past(t);if(ok)v.goed=String(t);return ok;}};return v;};
const TIPRONDE='Tik op de knopen. Nog eens op de laatste knoop: stap terug.';

/* ---------- Oefenen ----------
   chk = de gegevens van de vraag, alleen voor de test. */
const GRAAD='De graad van een knoop is het aantal takken dat eruit komt.';
// Kies per poging opnieuw: a tot en met b knopen, c tot en met d takken.
const graafKnoop=(a,b,c,d,o)=>maakGraaf(()=>rnd(a,b),()=>rnd(c,d),o);
function vBuren(){
  const G=graafKnoop(5,7,6,8,{eis:G=>graden(G).some(d=>d>=2&&d<G.p.length-1)}),x=kies(G.p.map((_,i)=>i).filter(i=>graad(G,i)>=2&&graad(G,i)<G.p.length-1)),b=buren(G,x).map(q=>q[0]).sort((a,b)=>a-b),a=schrijf(b);
  const v=eigenVeld('buren (tik of typ)',a,t=>{const r=leesRoute(t);return r.length===b.length&&new Set(r).size===b.length&&r.every(i=>b.includes(i));});
  return {chk:{soort:'buren',G,x},tag:'knopen en takken',ask:'Een graaf bestaat uit knopen (de rondjes) en takken (de lijnen). Buren zijn knopen met een tak ertussen.',big:`Zoek alle buren van knoop ${NAAM[x]}.`,cap:['Buren','Tik op een knoop om hem te kiezen. Tik nog eens om hem los te laten.'],
    scene:f=>graafBeeld(G,f?{kn:{...kl(b,ORANJE),[x]:LICHT},tak:kl(buren(G,x).map(q=>q[1]),BLAUW)}:{}),
    steps:[{t:`Tik de buren van ${NAAM[x]} aan`,type:'getal',tik:tikKnopen(G),hint:`Volg elke lijn die in ${NAAM[x]} begint. Je mag de letters ook typen.`,velden:[v],
      diagFn:(w,inv)=>{const r=[...new Set(leesRoute(inv[0]))];if(!inGraaf(G,r))return `Gebruik alleen de letters A tot en met ${NAAM[G.p.length-1]}.`;if(r.includes(x))return `${NAAM[x]} is geen buur van zichzelf.`;const te=r.find(i=>!b.includes(i));return te!=null?`Tussen ${NAAM[x]} en ${NAAM[te]} loopt geen tak.`:'Je mist nog een buur.';},tip:`Volg elke lijn vanuit ${NAAM[x]}.`,uit:`${NAAM[x]} heeft ${b.length} buren: ${enz(b.map(i=>NAAM[i]))}. De graad van ${NAAM[x]} is dus ${b.length}.`}],res:`buren van ${NAAM[x]}: ${a}`};
}
function vGraad(){
  const G=graafKnoop(5,7,6,9),x=rnd(0,G.p.length-1),d=graad(G,x),m=G.e.length;
  return {chk:{soort:'graad',G,x},tag:'graad',ask:GRAAD,big:`Bekijk de graaf. Wat is de som van alle graden?`,cap:['Graden tellen','Tel bij elke knoop de takken.'],
    scene:f=>graafBeeld(G,{sub:f>1?graden(G):f?{[x]:d}:{},tak:f===1?kl(buren(G,x).map(q=>q[1]),BLAUW):{}}),
    steps:[{t:`Wat is de graad van knoop ${NAAM[x]}?`,tussen:true,type:'getal',hint:`Tel de takken die bij ${NAAM[x]} aankomen.`,velden:[{l:`graad van ${NAAM[x]}`,a:d}],diag:fouten(d,[[d+1,'Tel alleen de takken. De knoop zelf telt niet mee.'],[m,'Dat zijn alle takken van de graaf.']]),tip:`Kijk alleen naar de lijnen die ${NAAM[x]} raken.`,uit:`Er komen ${mv(d,'tak','takken')} uit ${NAAM[x]}, dus de graad is ${d}.`},
      {t:'Tel alle graden op',type:'getal',hint:'Elke tak heeft twee uiteinden. Hij telt dus bij twee knopen mee.',velden:[{l:'som van de graden',a:2*m}],diag:fouten(2*m,[[m,'Dat is het aantal takken. Elke tak telt bij twee knopen mee.'],[G.p.length,'Dat is het aantal knopen.'],[2*m-1,'Een som van graden is altijd even.'],[2*m+1,'Een som van graden is altijd even.']]),tip:'Tel het aantal takken en doe dat keer 2.',uit:`${graden(G).join(' + ')} = ${2*m}. Dat is 2 × ${m}, want er zijn ${m} takken.`}],res:`som van de graden: ${2*m}, met ${m} takken`};
}
function vTakkenUitGraden(){
  const G=graafKnoop(5,7,6,9),d=graden(G).sort((a,b)=>b-a),s=som(d);
  return {chk:{soort:'takkenUitGraden',d},tag:'som van de graden',ask:`${GRAAD} Samen zijn alle graden 2 keer het aantal takken.`,big:`Een graaf heeft knopen met graad ${enz(d)}. Hoeveel takken zijn er?`,cap:['Van graden naar takken','Je ziet de knopen met hun graad. De takken komen als je klaar bent.'],
    scene:f=>graafBeeld(G,{sub:graden(G),geenTak:f<2}),
    steps:[{t:'Tel de graden op',tussen:true,type:'getal',hint:d.join(' + '),velden:[{l:'som',a:s}],tip:'Reken nog eens rustig na.',uit:`${d.join(' + ')} = ${s}.`},
      {t:'Hoeveel takken zijn er?',type:'getal',hint:'Elke tak is twee keer geteld.',velden:[{l:'takken',a:s/2}],diag:fouten(s/2,[[s,'Je telt elke tak dubbel. Deel nog door 2.'],[2*s,'Deel door 2. Niet keer 2.'],[d.length,'Dat is het aantal knopen.']]),tip:'Deel de som door 2.',uit:`${s} : 2 = ${s/2} takken.`}],res:`graden ${d.join(', ')}: ${s/2} takken`};
}
function vGradenKan(){
  const G=graafKnoop(5,6,6,8),kan=Math.random()<.5,g=graden(G);if(!kan){const i=g.findIndex(x=>x>1);g[i]--;}const d=g.slice().sort((a,b)=>b-a),s=som(d);
  return {chk:{soort:'gradenKan',d,G},tag:'kan dit?',ask:`${GRAAD}`,big:`Kan er een graaf zijn met ${d.length} knopen met graad ${enz(d)}?`,cap:['Kan dit?','Denk aan de som van de graden.'],
    scene:f=>f>1&&kan?graafBeeld(G,{sub:graden(G)}):graafBeeld({p:kring(d.length),e:[]},{sub:d,geenTak:true}),
    steps:[{t:'Tel de graden op',tussen:true,type:'getal',hint:d.join(' + '),velden:[{l:'som',a:s}],tip:'Reken nog eens rustig na.',uit:`De som is ${s}.`},
      {t:'Kan deze graaf bestaan?',type:'keuze',hint:'De som van de graden is 2 keer het aantal takken. Welke getallen kunnen dan niet?',opts:janee(kan,kan?`De som is ${s}. Dat is even, en je kunt de graaf ook echt tekenen.`:`De som is ${s}. Dat is oneven. Dan heb je een halve tak nodig.`),uit:kan?`Ja. De som ${s} is even. In het beeld zie je een voorbeeld met ${s/2} takken.`:`Nee. De som ${s} is oneven, maar 2 keer het aantal takken is altijd even.`}],res:`graden ${d.join(', ')}: ${kan?'kan':'kan niet'}`};
}
const HANDEN=[n=>`${n} mensen geven elkaar allemaal één keer een hand. Hoeveel keer schudden er twee mensen de hand?`,n=>`${n} teams spelen allemaal één keer tegen elkaar. Hoeveel wedstrijden zijn dat?`,n=>`${n} computers krijgen allemaal een eigen kabel naar elke andere computer. Hoeveel kabels zijn dat?`,n=>`Hoeveel takken heeft de volledige graaf K${onder(n)}?`];
function vVolledig(){
  const n=rnd(4,9),a=n*(n-1)/2;
  return {chk:{soort:'volledig',n},tag:'volledige graaf',ask:`In een volledige graaf is elke knoop met elke andere knoop verbonden. Met ${n} knopen heet hij K${onder(n)}.`,big:kies(HANDEN)(n),cap:[`K${onder(n)}`,'Elke knoop is met alle andere verbonden.'],
    scene:f=>graafBeeld(f?volledig(n):{p:kring(n,175),e:[]},{alt:f<2?`${n} knopen op een cirkel${f?', allemaal met elkaar verbonden':''}`:undefined,tak:f===1?kl(buren(volledig(n),0).map(x=>x[1]),BLAUW):{}}),
    steps:[{t:'Hoeveel takken komen er uit één knoop?',tussen:true,type:'getal',hint:'Een knoop is met alle andere knopen verbonden, maar niet met zichzelf.',velden:[{l:'graad',a:n-1}],diag:fouten(n-1,[[n,'Een knoop is niet met zichzelf verbonden.']]),tip:`Er zijn ${n} knopen. Haal de knoop zelf eraf.`,uit:`Elke knoop heeft graad ${n-1}.`},
      {t:'Hoeveel takken zijn er samen?',type:'getal',hint:`Doe ${n} keer de graad. Elke tak telt dan dubbel.`,velden:[{l:'takken',a}],diag:fouten(a,[[n*(n-1),'Je telt elke tak dubbel. Deel nog door 2.'],[n*n,'Een knoop is niet met zichzelf verbonden, en je telt dubbel.'],[n*n/2,'Een knoop is niet met zichzelf verbonden: gebruik '+(n-1)+'.']]),tip:`${n} · ${n-1} = ${n*(n-1)}. Dat is twee keer zoveel als je zoekt.`,uit:`${n} · ${n-1} : 2 = ${a}.`}],res:`K${onder(n)} heeft ${a} takken`};
}
function vStukken(){
  const k=rnd(2,3),n=rnd(7,8),G=maakGraaf(n,rnd(n-k+1,n),{k}),st=stukken(G),lijst=[...new Set(st)].map(t=>st.flatMap((x,i)=>x===t?[i]:[])),kls=[LICHT,ORANJE,ROZE];
  return {chk:{soort:'stukken',G},tag:'samenhangend',ask:'Een graaf is samenhangend als je van elke knoop naar elke andere kunt lopen. Anders bestaat hij uit losse stukken.',big:'Hoeveel takken moet je minstens erbij tekenen om deze graaf samenhangend te maken?',cap:['Losse stukken','Kijk waar je kunt komen als je over de takken loopt.'],
    scene:f=>graafBeeld(G,f?{kn:Object.assign({},...lijst.map((l,i)=>kl(l,kls[i])))}:{}),
    steps:[{t:'Uit hoeveel losse stukken bestaat de graaf?',tussen:true,type:'getal',hint:'Begin bij een knoop en loop overal heen waar je kunt komen. Begin daarna opnieuw bij een knoop die je nog niet had. Een losse knoop telt ook als stuk.',velden:[{l:'losse stukken',a:k}],diag:fouten(k,[[n,'Dat zijn de knopen. Knopen met een tak ertussen horen bij elkaar.'],[1,'Je kunt niet overal komen. Kijk nog eens.']]),tip:'Volg de takken vanaf A. Welke knopen haal je niet?',uit:`Er zijn ${k} losse stukken: ${enz(lijst.map(schrijf))}.`},
      {t:'Hoeveel takken moeten erbij?',type:'getal',hint:'Elke nieuwe tak kan twee stukken aan elkaar maken.',velden:[{l:'takken erbij',a:k-1}],diag:fouten(k-1,[[k,'Eén tak maakt van twee stukken al één stuk.']]),tip:'Na elke goede tak is er één stuk minder.',uit:`Van ${k} stukken naar 1 stuk: ${mv(k-1,'tak','takken')}.`}],res:`${k} losse stukken, ${mv(k-1,'tak','takken')} erbij`};
}

/* Euler */
const EULER='Een Eulerwandeling loopt precies één keer over elke tak. Kom je weer uit waar je begon, dan is het een Eulerkring.';
const EOPT=['Ja, een Eulerkring: je eindigt waar je begon','Ja, een Eulerwandeling, maar je eindigt ergens anders','Nee, geen van beide'];
const eulerKeuze=o=>opties(EOPT[o===0?0:o===2?1:2],EOPT.map((t,i)=>[t,o===0?'Alle graden zijn even. Je kunt dus overal weer weg.':o===2?(i===0?'Er zijn twee oneven knopen. Daar moet je beginnen en eindigen, dus niet op dezelfde plek.':'Bij precies twee oneven knopen lukt het wel.'):'Er zijn te veel oneven knopen. Hoogstens twee mogen er: het begin en het eind.']));
const euUit=(o,l)=>o===0?'Er zijn geen knopen met een oneven graad. Dus er is een Eulerkring. Je mag overal beginnen.':o===2?`Er zijn twee oneven knopen: ${enz(l)}. Begin in de ene en eindig in de andere.`:`Er zijn ${o} oneven knopen: ${enz(l)}. Meer dan twee, dus het kan niet.`;
function vEulerKan(){
  const doel=kies([0,2,2,4]),G=graafKnoop(5,7,7,9,{eis:G=>oneven(G).length===doel}),o=oneven(G),l=o.map(i=>NAAM[i]);
  return {chk:{soort:'eulerKan',G},tag:'Eulerwandeling?',ask:EULER,big:'Kun je elke tak precies één keer lopen?',cap:['Graden tellen','Je mag knopen wel vaker bezoeken, takken niet.'],
    scene:f=>graafBeeld(G,f?{sub:graden(G),kn:kl(o,ORANJE)}:{}),
    steps:[{t:'Hoeveel knopen hebben een oneven graad?',tussen:true,type:'getal',hint:'Tel bij elke knoop de takken. Oneven is 1, 3, 5, …',velden:[{l:'oneven knopen',a:o.length}],diagFn:w=>w[0]%2?'Het aantal oneven knopen is altijd even. Tel nog eens.':w[0]===G.p.length-o.length?'Dat zijn de knopen met een even graad.':'',tip:'Tel elke knoop nog eens na.',uit:o.length?`Oneven zijn ${enz(l)}: ${o.length} knopen.`:'Alle graden zijn even, dus 0.'},
      {t:'Wat kan er?',type:'keuze',hint:'Kom je in een knoop aan, dan wil je ook weer weg. Alleen bij het begin en het eind hoeft dat niet.',opts:eulerKeuze(o.length),uit:euUit(o.length,l)}],res:`${o.length} oneven knopen: ${o.length===0?'Eulerkring':o.length===2?'Eulerwandeling':'kan niet'}`};
}
function vEulerLoop(){
  const kringetje=Math.random()<.4,G=graafKnoop(5,6,6,8,{eis:G=>oneven(G).length===(kringetje?0:2)}),o=oneven(G),m=G.e.length,s=kringetje?kies(G.p.map((_,i)=>i)):o[0],a=schrijf(eulerRoute(G,s).kn);
  const v=eigenVeld('route (tik of typ)',a,t=>{const r=leesRoute(t);return r.length===m+1&&inGraaf(G,r)&&!geenTakTussen(G,r)&&!dubbeleTak(G,r)&&(!kringetje||r[0]===s);});
  const loop={t:kringetje?`Loop de Eulerkring vanaf ${NAAM[s]}`:'Loop de route',type:'getal',tik:tikRoute(G,{euler:true,...(kringetje?{start:s}:{})}),hint:'Tik de knopen aan op volgorde, of typ de letters. Sluit jezelf niet op: ga pas naar een doodlopende hoek als de rest gedaan is.',velden:[v],
    diagFn:(w,inv)=>{const r=leesRoute(inv[0]);return !inGraaf(G,r)?`Gebruik alleen de letters A tot en met ${NAAM[G.p.length-1]}.`:geenTakTussen(G,r)||dubbeleTak(G,r)||(kringetje&&r[0]!==s?`Begin bij ${NAAM[s]}.`:r.length<m+1?`Je mist nog ${mv(m+1-r.length,'tak','takken')}. ${!kringetje&&!o.includes(r[0])?'Begin bij een knoop met een oneven graad.':'Ga een paar stappen terug en kies een andere kant.'}`:'');},tip:`Loop over alle ${m} takken.`,uit:`Alle ${m} takken zijn één keer gelopen. Bijvoorbeeld zo: ${a}.`};
  const goedStart=kies(o.length?o:[s]),mis=G.p.map((_,i)=>i).filter(i=>!o.includes(i));
  return {chk:{soort:'eulerLoop',G,kring:kringetje,s},tag:kringetje?'Eulerkring lopen':'Eulerwandeling lopen',ask:EULER,big:kringetje?`Loop een Eulerkring. Begin en eindig bij ${NAAM[s]}.`:'Loop een Eulerwandeling.',cap:['Zelf lopen',TIPRONDE],
    scene:f=>f>=(kringetje?1:2)?routeBeeld(G,leesRoute(v.goed)):graafBeeld(G,f?{sub:graden(G)}:{}),
    steps:kringetje?[loop]:[{t:'Bij welke knoop kun je beginnen?',tussen:true,type:'keuze',hint:'Zoek een knoop met een oneven graad.',opts:opties(NAAM[goedStart],hussel(mis).slice(0,3).map(i=>[NAAM[i],`${NAAM[i]} heeft graad ${graad(G,i)}. Dat is even. Begin je daar, dan loop je vast.`])),uit:`${enz(o.map(i=>NAAM[i]))} hebben een oneven graad. In de ene begin je, in de andere eindig je.`},loop],res:`Eulerroute ${a}`};
}
const STAD=['het eiland in het midden','de noordoever','de zuidoever','het oosten'];
const STADP=[[110,220],[220,55],[220,385],[415,220]];
function vBruggen(){
  let e;do{e=[];[[0,1,1,3],[0,2,1,3],[0,3,0,1],[1,3,0,2],[2,3,0,2]].forEach(([a,b,lo,hi])=>{for(let i=rnd(lo,hi);i>0;i--)e.push([a,b]);});}while(e.length<6||e.length>9||!e.some(x=>x.includes(3)));
  const G={p:STADP,e},o=oneven(G),l=o.map(i=>NAAM[i]);
  return {chk:{soort:'bruggen',G},tag:'bruggen',ask:`Een stad heeft vier delen: A is ${STAD[0]}, B ${STAD[1]}, C ${STAD[2]} en D ${STAD[3]}. Elke tak is een brug.`,big:`Kun je een wandeling maken over alle ${e.length} bruggen, elke brug precies één keer?`,cap:[`${e.length} bruggen`,'Elke knoop is een stadsdeel, elke tak een brug.'],
    scene:f=>graafBeeld(G,f?{sub:graden(G),kn:kl(o,ORANJE)}:{}),
    steps:[{t:'Hoeveel stadsdelen hebben een oneven aantal bruggen?',tussen:true,type:'getal',hint:'Tel bij elk stadsdeel de bruggen.',velden:[{l:'oneven stadsdelen',a:o.length}],diagFn:w=>w[0]%2?'Het aantal oneven knopen is altijd even. Tel nog eens.':'',tip:`Tel bij A, B, C en D. Samen moet je op ${2*e.length} komen.`,uit:`De aantallen zijn ${G.p.map((_,i)=>`${NAAM[i]}: ${graad(G,i)}`).join(', ')}. Oneven: ${o.length}.`},
      {t:'Wat kan er?',type:'keuze',hint:'Bij 0 oneven knopen is er een kring. Bij 2 een wandeling. Bij meer kan het niet.',opts:eulerKeuze(o.length),uit:euUit(o.length,l)}],res:`${e.length} bruggen, ${o.length} oneven: ${o.length===0?'Eulerkring':o.length===2?'Eulerwandeling':'kan niet'}`};
}
function vExtraTak(){
  const doel=kies([2,4,4]),G=graafKnoop(6,7,7,9,{eis:G=>oneven(G).length===doel}),o=oneven(G),kr=doel===2||Math.random()<.5,a=kr?doel/2:doel/2-1;
  return {chk:{soort:'extraTak',G,kr},tag:'takken erbij',ask:`${EULER} Je mag nieuwe takken tekenen tussen twee knopen, ook naast een tak die er al is.`,big:`Hoeveel takken moeten er minstens bij voor een ${kr?'Eulerkring':'Eulerwandeling'}?`,cap:['Takken erbij','Elke nieuwe tak verandert de graad van twee knopen.'],
    scene:f=>graafBeeld(G,f?{sub:graden(G),kn:kl(o,ORANJE)}:{}),
    steps:[{t:'Hoeveel knopen hebben een oneven graad?',tussen:true,type:'getal',hint:'Tel bij elke knoop de takken.',velden:[{l:'oneven knopen',a:doel}],diagFn:w=>w[0]%2?'Het aantal oneven knopen is altijd even. Tel nog eens.':'',tip:'Tel elke knoop nog eens na.',uit:`Oneven zijn ${enz(o.map(i=>NAAM[i]))}: ${doel} knopen.`},
      {t:'Hoeveel takken moeten erbij?',type:'getal',hint:`Eén tak tussen twee oneven knopen maakt ze allebei even. Voor een ${kr?'Eulerkring mogen er 0 oneven knopen over zijn':'Eulerwandeling mogen er 2 oneven knopen over zijn'}.`,velden:[{l:'takken erbij',a}],diag:fouten(a,[[doel,'Eén tak maakt twee knopen tegelijk even.'],[kr?doel/2-1:doel/2,kr?'Dan houd je twee oneven knopen over. Dat is wel een wandeling, maar geen kring.':'Dat is genoeg voor een kring. Voor een wandeling mag je twee oneven knopen overhouden.']]),tip:'Elke tak haalt twee oneven knopen weg.',uit:`Van ${doel} naar ${kr?0:2} oneven knopen: ${mv(a,'tak','takken')}.`}],res:`${doel} oneven knopen: ${mv(a,'tak','takken')} erbij`};
}

/* Hamilton */
const HAM='Een Hamiltonpad bezoekt elke knoop precies één keer. Kun je van de laatste knoop meteen terug naar het begin, dan is het een Hamiltonkring.';
function vHamLoop(){
  const kr=Math.random()<.6,G=graafKnoop(6,7,8,9,{eis:G=>kr?!!hamilton(G,true):!hamilton(G,true)&&!!hamilton(G,false)}),n=G.p.length,a=schrijf(hamilton(G,kr));
  const past=r=>r.length===n+(kr?1:0)&&inGraaf(G,r)&&!geenTakTussen(G,r)&&new Set(r).size===n&&(!kr||r[0]===r.at(-1)),v=eigenVeld('route (tik of typ)',a,t=>past(leesRoute(t)));
  return {chk:{soort:'hamLoop',G,kr},tag:kr?'Hamiltonkring lopen':'Hamiltonpad lopen',ask:HAM,big:kr?'Loop een Hamiltonkring.':'Loop een Hamiltonpad.',cap:['Elke knoop één keer',TIPRONDE],
    scene:f=>f?routeBeeld(G,leesRoute(v.goed)):graafBeeld(G),
    steps:[{t:kr?'Bezoek elke knoop en kom terug bij het begin':'Bezoek elke knoop één keer',type:'getal',tik:tikRoute(G),hint:`Je hoeft niet alle takken te gebruiken. ${kr?'Bij een knoop met graad 2 moet je beide takken nemen. Tik aan het eind weer op het begin.':'Begin bij een knoop met weinig takken.'}`,velden:[v],
      diagFn:(w,inv)=>{const r=leesRoute(inv[0]);if(!inGraaf(G,r))return `Gebruik alleen de letters A tot en met ${NAAM[n-1]}.`;const g=geenTakTussen(G,r);if(g)return g;const kern=kr&&r.length>1&&r[0]===r.at(-1)?r.slice(0,-1):r,d=kern.find((x,i)=>kern.indexOf(x)!==i);
        if(d!=null)return `Je bezoekt ${NAAM[d]} twee keer.`;const mist=G.p.map((_,i)=>i).filter(i=>!r.includes(i));return mist.length?`Je mist nog ${enz(mist.map(i=>NAAM[i]))}.`:kr?'Je hebt alle knopen. Loop nog terug naar het begin.':'';},tip:'Bezoek alle knopen, elke knoop één keer.',uit:`Alle ${n} knopen zijn bezocht. Bijvoorbeeld zo: ${a}.`}],res:`Hamilton${kr?'kring':'pad'} ${a}`};
}
function vHamKan(){
  const ja=Math.random()<.45,soort=kies(['blad','brug']);let G,x;
  if(ja)G=graafKnoop(5,7,7,9,{eis:G=>!!hamilton(G,true)&&graden(G).every(d=>d>1)});
  else if(soort==='blad'){G=graafKnoop(6,7,7,9,{eis:G=>graden(G).filter(d=>d===1).length===1});x=graden(G).indexOf(1);}
  else{const snij=G=>G.p.findIndex((_,i)=>aantalStukken({p:G.p,e:G.e.filter(t=>!t.includes(i))})>2);G=graafKnoop(6,7,7,9,{eis:G=>graden(G).every(d=>d>1)&&snij(G)>=0});x=snij(G);}
  const uitleg=ja?`Ja, bijvoorbeeld ${schrijf(hamilton(G,true))}.`:soort==='blad'?`Nee. ${NAAM[x]} heeft maar één tak. Je kunt er wel in, maar niet meer uit zonder terug te lopen.`:`Nee. Zonder ${NAAM[x]} valt de graaf in losse stukken. Je moet dus twee keer door ${NAAM[x]}.`;
  return {chk:{soort:'hamKan',G},tag:'Hamiltonkring?',ask:HAM,big:'Heeft deze graaf een Hamiltonkring?',cap:['Een rondje langs alle knopen','Zoek het rondje, of zoek waarom het niet kan.'],
    scene:f=>f?(ja?routeBeeld(G,hamilton(G,true)):graafBeeld(G,{kn:{[x]:ORANJE},tak:kl(buren(G,x).map(q=>q[1]),BLAUW)})):graafBeeld(G),
    steps:[{t:'Kan het?',type:'keuze',hint:'Kijk naar knopen met weinig takken. Kijk ook of er een knoop is waar alles langs moet.',opts:janee(ja,uitleg.replace(/^(Ja|Nee)[,.] /,'').replace(/^./,c=>c.toUpperCase())),uit:uitleg}],res:`Hamiltonkring: ${ja?'ja':'nee'}`};
}
const SITUATIE=[['Een postbode moet door elke straat van de wijk. Een straat dubbel lopen is zonde.','e','De straten zijn de takken. Je wilt elke tak één keer.'],['Een bezorger brengt pakjes naar twaalf adressen en gaat dan terug naar het magazijn.','h','De adressen zijn de knopen. Je wilt elke knoop één keer.'],
  ['Een strooiwagen moet over elke weg van het dorp, het liefst één keer.','e','De wegen zijn de takken. Je wilt elke tak één keer.'],['Een robot boort gaten in een plaat. Elk gat moet hij één keer bezoeken.','h','De gaten zijn de knopen. Je wilt elke knoop één keer.'],
  ['Je tekent een figuur zonder je pen op te tillen. Geen lijn mag dubbel.','e','De lijnen zijn de takken. Je wilt elke tak één keer.'],['Een vertegenwoordiger bezoekt elke stad één keer en gaat dan naar huis.','h','De steden zijn de knopen. Je wilt elke knoop één keer.'],
  ['Een museum wil een route door elke deur. Door elke deur loop je precies één keer.','e','De deuren zijn de takken tussen de zalen. Je wilt elke tak één keer.'],['Een schaakpaard springt over het bord en komt op elk veld precies één keer.','h','De velden zijn de knopen, de sprongen zijn de takken. Je wilt elke knoop één keer.'],
  ['Een inspecteur loopt langs alle buizen van een fabriek om lekken te zoeken.','e','De buizen zijn de takken. Je wilt elke tak één keer.'],['Een busje haalt acht kinderen thuis op en rijdt dan naar school. Het huis van elk kind is een stop.','h','De huizen zijn de knopen. Je wilt elke knoop één keer.']];
function vSituatie(){
  const [t,s,w]=kies(SITUATIE),G=volledig(5,150);
  return {chk:{soort:'situatie',t},tag:'Euler of Hamilton',ask:t,big:'Welk soort route zoek je?',cap:['Knopen of takken?','Bedenk wat de knopen zijn en wat de takken zijn.'],scene:f=>f?(s==='e'?graafBeeld(G,{tak:kl(G.e.map((_,k)=>k),BLAUW),alt:'Een graaf waarin alle takken gekleurd zijn'}):graafBeeld(G,{kn:kl([0,1,2,3,4],ORANJE),alt:'Een graaf waarin alle knopen gekleurd zijn'})):graafBeeld(G),
    steps:[{t:'Kies de route',type:'keuze',hint:'Moet je langs elke tak of langs elke knoop?',opts:opties(s==='e'?'Euler: elke tak één keer':'Hamilton: elke knoop één keer',[[s==='e'?'Hamilton: elke knoop één keer':'Euler: elke tak één keer',w],['De kortste route tussen twee knopen','Dan sla je veel over. Hier moet je overal langs.']]),uit:w}],res:`${s==='e'?'Euler':'Hamilton'}. ${t}`};
}
const K4P=[[60,60],[420,60],[240,205],[240,400]];
const rondrit=(G,r)=>som(r.slice(1).map((x,i)=>G.w[zoekTak(G,r[i],x)]));
const RITTEN=[[0,1,2,3,0],[0,1,3,2,0],[0,2,1,3,0]];
function vHandels(){
  const G={p:K4P,e:alleParen(4)};let d;do{G.w=G.e.map(()=>rnd(3,15));d=RITTEN.map(r=>rondrit(G,r));}while(new Set(d).size<3);
  const m=Math.min(...d),b=RITTEN[d.indexOf(m)],eerst=kies(RITTEN.filter(r=>r!==b)),e=rondrit(G,eerst);
  const v=eigenVeld('rondrit (tik of typ)',schrijf(b),t=>{const r=leesRoute(t);return r.length===5&&r[0]===r[4]&&new Set(r).size===4&&inGraaf(G,r)&&rondrit(G,r)===m;});
  return {chk:{soort:'handels',G,eerst},tag:'handelsreiziger',ask:'Een handelsreiziger bezoekt elke stad één keer en komt weer thuis. De getallen zijn de afstanden in km. De tekening is niet op schaal.',big:'Zoek de kortste rondrit langs alle vier de steden.',cap:['Handelsreiziger',TIPRONDE],
    scene:f=>f>=2?routeBeeld(G,leesRoute(v.goed),{gew:true}):f?routeBeeld(G,eerst,{gew:true}):graafBeeld(G,{gew:true}),
    steps:[{t:`Hoe lang is de rondrit ${schrijf(eerst)}?`,tussen:true,type:'getal',hint:'Tel de vier afstanden op. Vergeet de weg terug niet.',velden:[{l:'lengte',a:e,e:'km'}],diag:fouten(e,[[e-G.w[zoekTak(G,eerst[3],eerst[4])],'Je mist de weg terug naar het begin.']]),tip:'Vier takken: de laatste gaat terug naar A.',uit:`${eerst.slice(1).map((x,i)=>G.w[zoekTak(G,eerst[i],x)]).join(' + ')} = ${e} km.`},
      {t:'Tik de kortste rondrit aan',type:'getal',tik:tikRoute(G,{gew:true}),hint:'Er zijn maar drie verschillende rondritten: ABCDA, ABDCA en ACBDA. Achterstevoren telt als dezelfde.',velden:[v],diagFn:(w,inv)=>{const r=leesRoute(inv[0]);return !inGraaf(G,r)?'Gebruik alleen de letters A tot en met D.':geenTakTussen(G,r)||(r[0]!==r.at(-1)||r.length<2?'Ga aan het eind terug naar het begin.':r.length!==5||new Set(r).size!==4?'Bezoek elke stad precies één keer.':`Deze rondrit is ${rondrit(G,r)} km. Het kan korter.`);},tip:'Reken alle drie de rondritten uit.',uit:`De kortste is ${schrijf(b)}: ${m} km. De andere twee zijn ${enz(d.filter(x=>x!==m).sort((a,b)=>a-b))} km.`}],res:`kortste rondrit ${schrijf(b)}: ${m} km`};
}
const fac=n=>n<2?1:n*fac(n-1);
function vAantalRitten(){
  const n=rnd(4,8),f=fac(n-1);
  return {chk:{soort:'ritten',n},tag:'aantal rondritten',ask:'Je begint thuis, bezoekt elke andere stad één keer en gaat terug naar huis. Dezelfde ronde achterstevoren telt niet als nieuwe rondrit.',big:`Er zijn ${n} steden, je eigen stad telt mee. Hoeveel verschillende rondritten zijn er?`,cap:[`${n} steden`,'Tussen elke twee steden loopt een weg.'],scene:()=>graafBeeld(volledig(n),{alt:`${n} steden op een cirkel, allemaal met elkaar verbonden`}),
    steps:[{t:'Hoeveel volgordes zijn er voor de andere steden?',tussen:true,type:'getal',hint:`Voor de eerste stad heb je ${n-1} keuzes, daarna ${n-2}, enzovoort.`,velden:[{l:'volgordes',a:f}],diag:fouten(f,[[fac(n),'Je begint altijd thuis. Alleen de volgorde van de andere steden telt.'],[som(Array.from({length:n-1},(_,i)=>i+1)),'Vermenigvuldig de keuzes. Niet optellen.']]),tip:`${Array.from({length:n-1},(_,i)=>n-1-i).join(' · ')}`,uit:`${Array.from({length:n-1},(_,i)=>n-1-i).join(' · ')} = ${f}. Dat schrijf je ook als ${n-1}!`},
      {t:'Hoeveel rondritten zijn dat?',type:'getal',hint:'Elke ronde heb je nu twee keer geteld: heen en achterstevoren.',velden:[{l:'rondritten',a:f/2}],diag:fouten(f/2,[[f,'Elke ronde telt nu dubbel. Deel nog door 2.'],[fac(n),'Begin altijd thuis en deel door 2.'],[fac(n)/2,'Je begint altijd thuis. Laat die keuze weg.']]),tip:'Deel door 2.',uit:`${f} : 2 = ${f/2}.`}],res:`${n} steden: ${f/2} rondritten`};
}

/* Kortste route */
const afT=d=>d===Infinity?'∞':d;
const vanTot=(G)=>[0,G.p.length-1];
const korteGraaf=(o={})=>{const n=rnd(5,7);return maakGraaf(n,n===5?rnd(6,7):rnd(8,9),{gew:true,tot:14,eis:G=>{const D=dijkstra(G,0),r=D.route(n-1),b=buren(G,0);return b.length>1&&r.kn.length>=3&&new Set(b.map(x=>G.w[x[1]])).size===b.length&&(!o.eis||o.eis(G,D));}});};
const routeUit=(G,r)=>`${r.slice(1).map((x,i)=>G.w[zoekTak(G,r[i],x)]).join(' + ')} = ${rondrit(G,r)}`;
const DIJK='De getallen zijn afstanden in km. De tekening is niet op schaal. De kortste route heeft de kleinste som.';
function kortVeld(G,m,s,t){return eigenVeld('route (tik of typ)',schrijf(dijkstra(G,s).route(t).kn),x=>{const r=leesRoute(x);return r.length>1&&inGraaf(G,r)&&r[0]===s&&r.at(-1)===t&&!geenTakTussen(G,r)&&rondrit(G,r)===m;});}
const kortDiag=(G,m,s,t)=>(w,inv)=>{const r=leesRoute(inv[0]);return !inGraaf(G,r)?`Gebruik alleen de letters A tot en met ${NAAM[G.p.length-1]}.`:r[0]!==s?`Begin bij ${NAAM[s]}.`:r.at(-1)!==t?`Loop door tot ${NAAM[t]}.`:geenTakTussen(G,r)||`Deze route is ${rondrit(G,r)} km. Het kan korter.`;};
function vKortste(){
  const G=korteGraaf(),[s,t]=vanTot(G),D=dijkstra(G,s),m=D.d[t],b=buren(G,s).sort((a,b)=>G.w[a[1]]-G.w[b[1]]),v=kortVeld(G,m,s,t),e=b[0][0];
  const eindD=D.d,minst=(()=>{const H={...G,w:G.e.map(()=>1)},r=dijkstra(H,s).route(t).kn;return rondrit(G,r);})();
  return {chk:{soort:'kortste',G,s,t},tag:'kortste route',ask:DIJK,big:`Zoek de kortste route van ${NAAM[s]} naar ${NAAM[t]}.`,cap:[`Van ${NAAM[s]} naar ${NAAM[t]}`,TIPRONDE],
    scene:f=>f>=2?routeBeeld(G,leesRoute(v.goed),{gew:true,sub:f>2?eindD:{}}):graafBeeld(G,{gew:true,kn:{[s]:LICHT,[t]:LICHT,...(f?{[e]:ORANJE}:{})}}),
    steps:[{t:`Bij welke knoop weet je als eerste zeker wat de kortste afstand vanaf ${NAAM[s]} is?`,tussen:true,type:'keuze',hint:'Neem de buur die het dichtst bij is. Elke omweg is langer.',opts:opties(NAAM[e],[...b.slice(1,3).map(([i,k])=>[NAAM[i],`Rechtstreeks is dat ${G.w[k]} km. Misschien is er een kortere route via ${NAAM[e]}.`]),[NAAM[t],`Naar ${NAAM[t]} zijn er meer routes. Begin dicht bij ${NAAM[s]}.`]]),uit:`${NAAM[e]} is ${G.w[b[0][1]]} km van ${NAAM[s]}. Elke andere route begint met een langere tak.`},
      {t:'Tik de kortste route aan',type:'getal',tik:tikRoute(G,{gew:true,start:s}),hint:'Schrijf bij elke knoop de kortste afstand die je vindt. Werk van dichtbij naar ver weg.',velden:[v],diagFn:kortDiag(G,m,s,t),tip:'Vergelijk de routes. Tel de afstanden op.',uit:`De kortste route is ${m} km. Bijvoorbeeld ${v.toon}.`},
      {t:'Hoe lang is die route?',type:'getal',hint:'Tel de getallen langs de route op.',velden:[{l:'lengte',a:m,e:'km'}],diag:fouten(m,[[minst,'Dat is de route met de minste takken. Die is niet altijd de kortste.']]),tip:'Tel de getallen langs de route op.',uit:`${routeUit(G,leesRoute(v.toon))} km.`}],res:`${v.toon}: ${m} km`};
}
/* Een stand halverwege Dijkstra: de zojuist vaste knoop u, met een buur v die al een voorlopige afstand heeft. */
function vVoorlopig(){
  const wil=Math.random()<.6;let G,F,u,v,k,D;
  G=korteGraaf({eis:(G,D)=>D.fasen.some((f,i)=>i>0&&i<G.p.length-2&&buren(G,f.u).some(([j])=>!f.vast.includes(j)&&f.voor[j]<Infinity&&(f.nieuw.includes(j)===wil))&&new Set(G.p.map((_,j)=>j).filter(j=>!f.vast.includes(j)&&f.d[j]<Infinity).map(j=>f.d[j])).size===G.p.filter((_,j)=>!f.vast.includes(j)&&f.d[j]<Infinity).length&&G.p.filter((_,j)=>!f.vast.includes(j)&&f.d[j]<Infinity).length>1)});
  D=dijkstra(G,0);const goedF=(f,i)=>{const l=G.p.map((_,j)=>j).filter(j=>!f.vast.includes(j)&&f.d[j]<Infinity);return i>0&&i<G.p.length-2&&l.length>1&&new Set(l.map(j=>f.d[j])).size===l.length&&buren(G,f.u).some(([j])=>!f.vast.includes(j)&&f.voor[j]<Infinity&&f.nieuw.includes(j)===wil);};
  F=D.fasen.find(goedF);u=F.u;[v,k]=buren(G,u).find(([j])=>!F.vast.includes(j)&&F.voor[j]<Infinity&&F.nieuw.includes(j)===wil);
  const oud=F.voor[v],via=F.d[u]+G.w[k],a=Math.min(oud,via),los=G.p.map((_,j)=>j).filter(j=>!F.vast.includes(j)&&F.d[j]<Infinity).sort((x,y)=>F.d[x]-F.d[y]),vol=los[0];
  const st=d=>graafBeeld(G,{gew:true,sub:d.map(afT),kn:{...kl(F.vast,'#7795e8'),[u]:ORANJE}});
  return {chk:{soort:'voorlopig',G,vast:F.vast,u,v},tag:'stap van Dijkstra',ask:'Dit is een stand halverwege het algoritme van Dijkstra. In elke knoop staat de kortste afstand vanaf A die nu bekend is. Gekleurde knopen zijn vast. Bij ∞ is nog geen route bekend.',big:`Knoop ${NAAM[u]} is net vast geworden, met afstand ${F.d[u]}. Wat verandert er bij de buren van ${NAAM[u]}?`,cap:['Halverwege Dijkstra',`${NAAM[u]} is net vast. De witte knopen zijn nog voorlopig.`],
    scene:f=>st(f?F.d:F.voor),
    steps:[{t:`Welke afstand komt er nu bij ${NAAM[v]} te staan?`,type:'getal',hint:`Vergelijk de oude afstand met de route via ${NAAM[u]}. Houd de kleinste.`,velden:[{l:`afstand van ${NAAM[v]}`,a}],diag:fouten(a,[[Math.max(oud,via),oud<via?`Er stond al ${oud}. Dat is korter, dus dat blijft staan.`:`Via ${NAAM[u]} is het korter.`],[G.w[k],`Dat is alleen de tak ${takNaam(G,k)}. Tel de afstand van ${NAAM[u]} erbij.`],[oud+via,'Kies de kleinste van de twee. Niet optellen.']]),tip:`Oud: ${oud}. Via ${NAAM[u]}: ${F.d[u]} + ${G.w[k]}.`,uit:`Via ${NAAM[u]} is het ${F.d[u]} + ${G.w[k]} = ${via}. Er stond ${oud}. De kleinste is ${a}.`},
      {t:'Welke knoop wordt daarna vast?',type:'keuze',hint:`Werk eerst alle buren van ${NAAM[u]} bij. Kies dan de witte knoop met de kleinste afstand.`,opts:opties(NAAM[vol],[...los.slice(1,3).map(i=>[NAAM[i],`${NAAM[i]} staat op ${F.d[i]}. Er is een knoop met een kleinere afstand.`]),...F.vast.slice(-2,-1).map(i=>[NAAM[i],`${NAAM[i]} is al vast.`])]),uit:`${NAAM[vol]} heeft van de witte knopen de kleinste afstand: ${F.d[vol]}. Die kan niet meer korter worden.`}],res:`${NAAM[v]} krijgt ${a}, daarna wordt ${NAAM[vol]} vast`};
}
function vAfstand(){
  const G=korteGraaf(),n=G.p.length,D=dijkstra(G,0),t=kies([n-1,n-2].filter(t=>D.route(t).kn.length>2).concat(n-1)),r=D.route(t),l=r.kn.at(-2),kort=buren(G,t).map(([i,k])=>[i,D.d[i]+G.w[k]]).sort((a,b)=>a[1]-b[1]);
  return {chk:{soort:'afstand',G,t},tag:'kortste afstand',ask:`${DIJK} Naar ${NAAM[t]} kom je altijd via een buur van ${NAAM[t]}.`,big:`Hoe ver is het van A naar ${NAAM[t]}, langs de kortste route?`,cap:['Kortste afstand','Werk van dichtbij naar ver weg.'],
    scene:f=>f>1?routeBeeld(G,r.kn,{gew:true,sub:D.d}):graafBeeld(G,{gew:true,kn:{0:LICHT,[t]:LICHT,...(f?{[l]:ORANJE}:{})},sub:f?{[l]:D.d[l]}:{}}),
    steps:[{t:`Hoe ver is het van A naar ${NAAM[l]}?`,tussen:true,type:'getal',hint:`Zoek de kortste route naar ${NAAM[l]}. Vergelijk ook omwegen.`,velden:[{l:`A naar ${NAAM[l]}`,a:D.d[l],e:'km'}],tip:'Er is een kortere route, of je hebt je verteld.',uit:`De kortste route is ${schrijf(D.route(l).kn)}: ${D.d[l]} km.`},
      {t:`Hoe ver is het van A naar ${NAAM[t]}?`,type:'getal',hint:`Bekijk elke buur van ${NAAM[t]}: ${enz(kort.map(x=>NAAM[x[0]]).sort())}. Neem de kortste afstand tot die buur plus de laatste tak.`,velden:[{l:`A naar ${NAAM[t]}`,a:D.d[t],e:'km'}],diag:fouten(D.d[t],kort.slice(1).map(([i,d])=>[d,`Via ${NAAM[i]} is het ${d} km. Het kan korter.`])),tip:'Vergelijk alle laatste takken.',uit:`${enz(kort.map(([i,d])=>`Via ${NAAM[i]}: ${d}`)).replace(/ en Via/,' en via').replace(/, Via/g,', via')}. De kortste is ${D.d[t]} km.`}],res:`A naar ${NAAM[t]}: ${D.d[t]} km`};
}

/* Bomen */
const BOOM='Een boom is een samenhangende graaf zonder kring. Een kring is een rondje: je komt terug waar je begon zonder een tak dubbel te nemen.';
function vIsBoom(){
  const s=kies(['ja','kring','los']),n=rnd(6,8),G=s==='ja'?maakGraaf(n,n-1):s==='kring'?maakGraaf(n,n):maakGraaf(n,n-2,{k:2});
  const O={ja:'Ja',kring:'Nee, er zit een kring in',los:'Nee, de graaf is niet samenhangend'},los=stukken(G),kr=s==='kring'?(()=>{let e=G.e.map((_,k)=>k);for(let t=true;t;){t=false;for(const i of G.p.keys()){const l=e.filter(k=>G.e[k].includes(i));if(l.length===1){e=e.filter(k=>k!==l[0]);t=true;}}}return e;})():[];
  return {chk:{soort:'isBoom',G},tag:'boom of niet',ask:BOOM,big:'Is deze graaf een boom?',cap:['Boom?',`${n} knopen.`],
    scene:f=>graafBeeld(G,f?{tak:kl(kr,BLAUW),kn:s==='los'?Object.fromEntries(G.p.map((_,i)=>[i,los[i]===los[0]?LICHT:ORANJE])):{}}:{}),
    steps:[{t:'Kies het goede antwoord',type:'keuze',hint:'Kun je overal komen? Zit er ergens een rondje in?',opts:opties(O[s],Object.entries(O).filter(([k])=>k!==s).map(([k,t])=>[t,k==='ja'?(s==='kring'?'Er zit ergens een rondje in. Zoek het.':'Je kunt niet overal komen.'):k==='kring'?'Er is nergens een rondje.':'Je kunt vanuit elke knoop overal komen.'])),
      uit:s==='ja'?`Ja. Je kunt overal komen en er is geen rondje. Er zijn ${n} knopen en ${n-1} takken: altijd één minder.`:s==='kring'?`Nee. De gekleurde takken vormen een kring. Er zijn ${n} takken, één te veel.`:`Nee. De graaf bestaat uit twee losse stukken.`}],res:`boom? ${O[s].toLowerCase()}`};
}
function vBoomTel(){
  const n=rnd(5,7),m=rnd(n+1,n+3),G=maakGraaf(n,m),a=m-n+1,b=(()=>{const in_=[];for(let k=0;k<m;k++){const s=stukken(G,in_);if(s[G.e[k][0]]!==s[G.e[k][1]])in_.push(k);}return in_;})();
  return {chk:{soort:'boomTel',G},tag:'opspannende boom',ask:'Een opspannende boom gebruikt alle knopen, maar zo weinig mogelijk takken. Er zit geen kring in.',big:'Hoeveel takken moet je weghalen om een opspannende boom over te houden?',cap:['Takken weghalen','Je moet overal kunnen blijven komen.'],
    scene:f=>graafBeeld(G,f>1?{tak:kl(b,BLAUW),stip:kl(G.e.map((_,k)=>k).filter(k=>!b.includes(k)),1)}:{}),
    steps:[{t:`Hoeveel takken heeft een boom met ${n} knopen?`,tussen:true,type:'getal',hint:'Begin met één knoop. Elke nieuwe knoop kost één tak.',velden:[{l:'takken in de boom',a:n-1}],diag:fouten(n-1,[[n,'Dan is er een kring. Eén tak minder.'],[m,'Dat zijn alle takken van de graaf.']]),tip:'Altijd één minder dan het aantal knopen.',uit:`${n} knopen, dus ${n} − 1 = ${n-1} takken.`},
      {t:'Hoeveel takken haal je weg?',type:'getal',hint:'Tel de takken in het beeld. Haal er het aantal takken van de boom af.',velden:[{l:'takken weg',a}],diag:fouten(a,[[m-n,'Een boom heeft één tak minder dan er knopen zijn.'],[n-1,'Dat zijn de takken die blijven.']]),tip:`De graaf heeft ${m} takken.`,uit:`${m} − ${n-1} = ${a}. In het beeld zie je één mogelijke boom.`}],res:`${n} knopen, ${m} takken: ${a} weg`};
}
const KABEL='De getallen zijn kosten. Een minimale opspannende boom verbindt alle knopen met zo laag mogelijke kosten.';
const eersteUniek=G=>{const w=G.w.slice().sort((a,b)=>a-b);return w[0]<w[1];};
function boomVeld(G,m){const n=G.p.length;return eigenVeld('takken (tik of typ)',kruskal(G).tk.map(k=>takNaam(G,k)).sort().join(' '),t=>{const l=leesTakken(G,t);return l&&l.length===n-1&&l.every(k=>k>=0)&&new Set(l).size===n-1&&aantalStukken(G,l)===1&&som(l.map(k=>G.w[k]))===m;});}
function vMinBoom(){
  const n=rnd(5,6),G=maakGraaf(n,n+rnd(1,3),{gew:true,tot:15,eis:eersteUniek}),K=kruskal(G),v=boomVeld(G,K.totaal),eerst=K.tk[0],goed=()=>kl(leesTakken(G,v.goed),BLAUW),alle=som(G.w),blind=som(G.w.slice().sort((a,b)=>a-b).slice(0,n-1));
  const and=G.e.map((_,k)=>k).filter(k=>k!==eerst).sort((a,b)=>G.w[a]-G.w[b]);
  return {chk:{soort:'minBoom',G},tag:'minimale opspannende boom',ask:KABEL,big:'Verbind alle knopen zo goedkoop mogelijk.',cap:['Zo goedkoop mogelijk','Tik op een getal om die tak te kiezen. Tik nog eens om hem weg te halen.'],
    scene:f=>graafBeeld(G,{gew:true,tak:f>=2?goed():f?{[eerst]:BLAUW}:{},stip:f>=3?kl(G.e.map((_,k)=>k).filter(k=>!goed()[k]),1):{}}),
    steps:[{t:'Welke tak kies je als eerste met het algoritme van Kruskal?',tussen:true,type:'keuze',hint:'Kruskal neemt steeds de goedkoopste tak die geen kring maakt.',opts:opties(`${takNaam(G,eerst)} (${G.w[eerst]})`,[and[0],and[1],and.at(-1)].map(k=>[`${takNaam(G,k)} (${G.w[k]})`,'Er is een goedkopere tak.'])),uit:`${takNaam(G,eerst)} kost ${G.w[eerst]}. Dat is de goedkoopste.`},
      {t:'Tik alle takken van de boom aan',type:'getal',tik:tikTakken(G),hint:`Ga steeds verder met de goedkoopste tak die over is. Sla een tak over als er een kring ontstaat. Je hebt ${n-1} takken nodig.`,velden:[v],
        diagFn:(w,inv)=>{const l=leesTakken(G,inv[0]);if(!l||l.some(k=>k<0))return 'Schrijf elke tak met twee letters, bijvoorbeeld AB CD. De tak moet in het beeld staan.';const u=[...new Set(l)],s=aantalStukken(G,u);if(u.length>G.p.length-s)return 'Er zit een kring in je keuze. Haal daar de duurste tak uit.';if(s>1)return `Nog niet alles is verbonden. Je hebt ${mv(u.length,'tak','takken')}, je hebt er ${n-1} nodig.`;return `Alles is verbonden, voor ${som(u.map(k=>G.w[k]))}. Het kan goedkoper.`;},tip:'Kies van goedkoop naar duur en vermijd kringen.',uit:`Alles is verbonden met ${n-1} takken. Bijvoorbeeld ${v.toon}.`},
      {t:'Wat zijn de totale kosten?',type:'getal',hint:'Tel de getallen van je takken op.',velden:[{l:'kosten',a:K.totaal}],diag:fouten(K.totaal,[[alle,'Je telt alle takken. Tel alleen de gekozen takken.'],[blind,'Je nam de goedkoopste takken zonder op kringen te letten.']]),tip:'Tel alleen de gekozen takken.',uit:`${K.tk.map(k=>G.w[k]).join(' + ')} = ${K.totaal}.`}],res:`goedkoopste boom ${v.toon}: ${K.totaal}`};
}
const takVeld=(G,k,goed=[k])=>eigenVeld('tak (tik of typ)',takNaam(G,k),t=>{const l=leesTakken(G,t);return l&&l.length===1&&goed.includes(l[0]);});
function vKruskalStap(){
  let G,K,i;do{G=maakGraaf(6,rnd(8,9),{gew:true,tot:15,uniek:true});K=kruskal(G);i=K.stap.findIndex(([,ok],j)=>!ok&&K.stap.slice(j+1).some(x=>x[1]));}while(i<0);
  const bin=K.stap.slice(0,i).map(x=>x[0]),val=K.stap[i][0],nxt=K.stap.slice(i).find(x=>x[1])[0],v=takVeld(G,nxt),s=K.stap.slice(i).filter(x=>!x[1]&&G.w[x[0]]<G.w[nxt]).map(x=>x[0]);
  return {chk:{soort:'kruskalStap',G,bin},tag:'volgende stap van Kruskal',ask:`${KABEL} Kruskal neemt steeds de goedkoopste tak die geen kring maakt.`,big:'De blauwe takken zijn al gekozen. Welke tak kiest Kruskal nu?',cap:['Kruskal','Tik op het getal van de tak.'],
    scene:f=>graafBeeld(G,{gew:true,tak:{...kl(bin,BLAUW),...(f?{[nxt]:BLAUW}:{})},stip:f?kl(s,1):{}}),
    steps:[{t:'Tik de volgende tak aan',type:'getal',tik:tikTakken(G,{een:true,tak:kl(bin,BLAUW)}),hint:'Kijk naar de goedkoopste tak die nog over is. Maakt die een kring? Sla hem dan over.',velden:[v],
      diagFn:(w,inv)=>{const l=leesTakken(G,inv[0]);if(!l||l.length!==1||l[0]<0)return 'Kies één tak. Schrijf hem met twee letters, bijvoorbeeld AB.';const k=l[0];return bin.includes(k)?`${takNaam(G,k)} is al gekozen.`:aantalStukken(G,[...bin,k])===aantalStukken(G,bin)?`${takNaam(G,k)} maakt een kring met de blauwe takken.`:`${takNaam(G,k)} kost ${G.w[k]}. Er is een goedkopere tak die ook mag.`;},tip:'Goedkoopste tak zonder kring.',uit:`${enz(s.map(k=>`${takNaam(G,k)} (${G.w[k]})`))} ${s.length>1?'zijn goedkoper, maar maken':'is goedkoper, maar maakt'} een kring. Dus kies je ${takNaam(G,nxt)} (${G.w[nxt]}).`}],res:`Kruskal kiest ${takNaam(G,nxt)}`};
}
function vPrimStap(){
  let G,s,j,P,bin,tk,nxt,lok;do{G=maakGraaf(6,rnd(8,9),{gew:true,tot:15,uniek:true});s=rnd(0,5);j=rnd(1,3);P=prim(G,s);bin=P.bin.slice(0,j+1);tk=P.tk.slice(0,j);nxt=P.tk[j];lok=G.e.map((_,k)=>k).filter(k=>!tk.includes(k)&&G.w[k]<G.w[nxt]);}while(!lok.length);
  const v=takVeld(G,nxt),b=bin.map(i=>NAAM[i]).sort();
  return {chk:{soort:'primStap',G,s,tk},tag:'volgende stap van Prim',ask:`${KABEL} Prim laat één boom groeien. Hij neemt steeds de goedkoopste tak van de boom naar een nieuwe knoop.`,big:`De boom begon bij ${NAAM[s]} en bevat nu ${enz(b)}. Welke tak kiest Prim nu?`,cap:['Prim','Tik op het getal van de tak.'],
    scene:f=>graafBeeld(G,{gew:true,tak:{...kl(tk,BLAUW),...(f?{[nxt]:BLAUW}:{})},kn:kl(f?P.bin.slice(0,j+2):bin,LICHT)}),
    steps:[{t:'Tik de volgende tak aan',type:'getal',tik:tikTakken(G,{een:true,tak:kl(tk,BLAUW),kn:kl(bin,LICHT)}),hint:'Kijk alleen naar takken met één kant in de boom en één kant erbuiten.',velden:[v],
      diagFn:(w,inv)=>{const l=leesTakken(G,inv[0]);if(!l||l.length!==1||l[0]<0)return 'Kies één tak. Schrijf hem met twee letters, bijvoorbeeld AB.';const k=l[0],q=G.e[k].filter(i=>bin.includes(i)).length;return tk.includes(k)?`${takNaam(G,k)} is al gekozen.`:q===0?`${takNaam(G,k)} zit niet vast aan de boom. Dat mag bij Kruskal wel, bij Prim niet.`:q===2?`Beide kanten van ${takNaam(G,k)} zitten al in de boom. Dan ontstaat er een kring.`:`${takNaam(G,k)} kost ${G.w[k]}. Er is een goedkopere tak naar een nieuwe knoop.`;},tip:'Eén kant in de boom, één kant erbuiten, zo goedkoop mogelijk.',uit:`De takken naar buiten zijn ${enz(primKeuze(G,bin).map(k=>`${takNaam(G,k)} (${G.w[k]})`))}. De goedkoopste is ${takNaam(G,nxt)}.`}],res:`Prim kiest ${takNaam(G,nxt)}`};
}

/* Vlakke grafen */
const VLAK='Een graaf is vlak als je hem kunt tekenen zonder dat takken elkaar kruisen.';
function vGebieden(){
  let G,g;do{const n=rnd(5,7);G=maakGraaf(n,rnd(n+1,Math.min(n+4,9)),{eis:G=>graden(G).every(d=>d>1)});g=gebieden(G);}while(g.some(x=>x.ruimte<19));const V=G.p.length,E=G.e.length,F=g.length;
  return {chk:{soort:'gebieden',G},tag:'gebieden tellen',ask:`${VLAK} De takken verdelen het papier in gebieden. De buitenkant telt ook als gebied.`,big:'Hoeveel gebieden zijn er?',cap:['Vlak getekend','Geen enkele tak kruist een andere.'],
    scene:f=>graafBeeld(G,f>1?{gebied:g}:{}),
    steps:[{t:'Tel de knopen en de takken',tussen:true,type:'getal',hint:'V is het aantal knopen, E het aantal takken.',velden:[{l:'V (knopen)',a:V},{l:'E (takken)',a:E}],diagFn:w=>w[0]===E&&w[1]===V?'Je hebt knopen en takken omgewisseld.':'',tip:'Tel de rondjes en de lijnen.',uit:`V = ${V} en E = ${E}.`},
      {t:'Hoeveel gebieden zijn er?',type:'getal',hint:'Tel ze, of gebruik V − E + F = 2. F is het aantal gebieden.',velden:[{l:'F (gebieden)',a:F}],diag:fouten(F,[[F-1,'Je mist de buitenkant. Die telt ook mee.']]),tip:'Vergeet de buitenkant niet.',uit:`${V} − ${E} + F = 2, dus F = ${F}. Dat zijn ${F-1} gebieden binnen en 1 buiten.`}],res:`V = ${V}, E = ${E}, F = ${F}`};
}
function vFormule(){
  const V=rnd(5,14),E=rnd(V,3*V-6),F=2-V+E,x=kies(['F','E','V']),a={V,E,F}[x],N={V:'knopen',E:'takken',F:'gebieden, de buitenkant meegeteld'},rest=['V','E','F'].filter(k=>k!==x),w={V,E,F};
  return {chk:{soort:'formule',V,E,F,x},tag:'formule van Euler',ask:'Voor elke samenhangende vlakke graaf geldt V − E + F = 2. V = knopen, E = takken, F = gebieden met de buitenkant erbij.',big:`Een samenhangende vlakke graaf heeft ${enz(rest.map(k=>`${w[k]} ${N[k]}`))}. Bereken ${x}.`,cap:['V − E + F = 2','Vul in wat je weet.'],
    scene:f=>bord(['V − E + F = 2',[f||x!=='V'?`V = ${V}`:'V = ?',x==='V'?ORANJE:'#fff'],[f||x!=='E'?`E = ${E}`:'E = ?',x==='E'?ORANJE:'#fff'],[f||x!=='F'?`F = ${F}`:'F = ?',x==='F'?ORANJE:'#fff']]),
    steps:[{t:`Bereken ${x}`,type:'getal',hint:{F:'F = 2 − V + E',E:'E = V + F − 2',V:'V = 2 + E − F'}[x],velden:[{l:x,a}],diag:fouten(a,x==='F'?[[V-E+2,'Let op de tekens: F = 2 − V + E.'],[E-V,'Je vergeet de 2.'],[F-1,'Tel de buitenkant ook mee.']]:x==='E'?[[V+F,'Haal er nog 2 af.'],[V+F+2,'De 2 gaat eraf, niet erbij.']]:[[E-F,'Tel er nog 2 bij op.'],[E+F-2,'F gaat eraf, niet erbij.']]),tip:'Vul de getallen in V − E + F = 2 in.',uit:`${V} − ${E} + ${F} = 2.`}],res:`V = ${V}, E = ${E}, F = ${F}`};
}
const LICHAAM=[n=>({naam:`een prisma met een ${n}-hoek als grondvlak`,V:2*n,E:3*n,F:n+2,G:{p:[...kring(n,180),...kring(n,85)],e:Array.from({length:n},(_,i)=>[[i,(i+1)%n],[n+i,n+(i+1)%n],[i,n+i]]).flat()}}),n=>({naam:`een piramide met een ${n}-hoek als grondvlak`,V:n+1,E:2*n,F:n+1,G:{p:[...kring(n,180),[240,220]],e:Array.from({length:n},(_,i)=>[[i,(i+1)%n],[i,n]]).flat()}})];
function vVeelvlak(){
  const pr=Math.random()<.5,n=pr?rnd(3,5):rnd(3,8),l=LICHAAM[pr?0:1](n);
  return {chk:{soort:'veelvlak',pr,n},tag:'veelvlak',ask:'Druk een veelvlak plat zonder dat ribben kruisen. Dan krijg je een vlakke graaf. Het vlak dat je openduwt, wordt de buitenkant.',big:`Hoeveel zijvlakken heeft ${l.naam}? Gebruik V − E + F = 2.`,cap:['Plat gedrukt','Hoekpunten zijn knopen, ribben zijn takken.'],
    scene:f=>graafBeeld(l.G,f>1?{gebied:gebieden(l.G)}:{}),
    steps:[{t:'Tel de hoekpunten en de ribben',tussen:true,type:'getal',hint:'Tel ze in het beeld, of denk aan het lichaam.',velden:[{l:'V (hoekpunten)',a:l.V},{l:'E (ribben)',a:l.E}],diagFn:w=>w[0]===l.E&&w[1]===l.V?'Je hebt hoekpunten en ribben omgewisseld.':'',tip:'Tel de rondjes en de lijnen in het beeld.',uit:`V = ${l.V} en E = ${l.E}.`},
      {t:'Hoeveel zijvlakken zijn er?',type:'getal',hint:'Vul V en E in. Het grondvlak telt ook mee.',velden:[{l:'F (zijvlakken)',a:l.F}],diag:fouten(l.F,[[l.F-1,'Vergeet het buitenste vlak niet.'],[n,'Tel ook het grondvlak mee.']]),tip:`F = 2 − ${l.V} + ${l.E}.`,uit:`F = 2 − ${l.V} + ${l.E} = ${l.F}.`}],res:`${l.naam}: ${l.F} zijvlakken`};
}
function vGrens(){
  const V=rnd(6,10),g=3*V-6,te=Math.random()<.5,E=te?g+rnd(1,Math.min(5,V*(V-1)/2-g)):rnd(Math.max(10,g-4),g),O=['Nee, hij is zeker niet vlak','Ja, hij is zeker vlak','Dat zegt deze regel niet'];
  return {chk:{soort:'grens',V,E},tag:'te veel takken?',ask:'Een eenvoudige graaf heeft hoogstens één tak tussen twee knopen en geen tak van een knoop naar zichzelf. Is hij vlak en heeft hij minstens 3 knopen, dan is E ≤ 3V − 6.',big:`Een eenvoudige graaf heeft ${V} knopen en ${E} takken. Is hij vlak?`,cap:['E ≤ 3V − 6','Een vlakke graaf heeft niet te veel takken.'],
    scene:f=>bord([`V = ${V}`,`E = ${E}`,f?`3V − 6 = ${g}`:'3V − 6 = ?',...(f>1?[[`${E} ${te?'>':'≤'} ${g}`,ORANJE]]:[])]),
    steps:[{t:'Hoeveel takken mag een vlakke graaf hebben?',tussen:true,type:'getal',hint:`Reken 3 · ${V} − 6 uit.`,velden:[{l:'hoogstens',a:g}],diag:fouten(g,[[3*V,'Haal er nog 6 af.'],[3*(V-6),'Eerst keer 3, dan min 6.']]),tip:'Eerst keer 3, dan min 6.',uit:`3 · ${V} − 6 = ${g}.`},
      {t:'Wat weet je nu?',type:'keuze',hint:'De regel zegt: vlak, dus niet te veel takken. Mag je hem omdraaien?',opts:opties(te?O[0]:O[2],te?[[O[1],`${E} is meer dan ${g}. Een vlakke graaf kan dat niet hebben.`],[O[2],`${E} is meer dan ${g}. De regel zegt dat het dan niet kan.`]]:[[O[1],'Weinig takken is geen bewijs. K₃,₃ heeft maar 9 takken en is toch niet vlak.'],[O[0],`${E} is niet meer dan ${g}. Er zijn vlakke grafen met zoveel takken.`]]),uit:te?`${E} > ${g}, dus de graaf is zeker niet vlak.`:`${E} ≤ ${g}. De regel sluit niets uit. Er zijn vlakke en niet-vlakke grafen met deze aantallen.`}],res:`V = ${V}, E = ${E}: ${te?'niet vlak':'regel zegt niets'}`};
}
const NVLAK=[['K₅',volledig(5)],['K₆',volledig(6)],['K₃,₃',tweeRijen(3,3)],['K₃,₄',tweeRijen(3,4)]];
const WVLAK=[['K₄','Zet één knoop in het midden van een driehoek. Dan kruist er niets.',{p:K4P,e:alleParen(4)}],['K₂,₃','Zet de drie knopen op een rij tussen de andere twee. Dan kruist er niets.',{p:[[240,50],[240,390],[90,220],[240,220],[390,220]],e:[[0,2],[0,3],[0,4],[1,2],[1,3],[1,4]]}],['K₂,₄','Zet de vier knopen op een rij tussen de andere twee. Dan kruist er niets.'],['een boom met 9 knopen','Een boom heeft geen kringen en is altijd vlak.'],['een kring met 7 knopen','Een kring kun je als een rondje tekenen.'],['K₃','Dat is gewoon een driehoek.']];
function vNietVlak(){
  const g=kies(NVLAK),f3=hussel(WVLAK).slice(0,3);
  return {chk:{soort:'nietVlak',goed:g[0]},tag:'niet vlak',ask:`${VLAK} Kₙ is de volledige graaf met n knopen. Bij Kₘ,ₙ zijn er twee groepen, van m en n knopen. Elke knoop is verbonden met alle knopen van de andere groep.`,big:'Welke graaf is niet vlak?',cap:['Zonder kruisingen','Probeer elke graaf op papier zo te tekenen dat er niets kruist.'],
    scene:f=>f?graafBeeld(g[1]):bord(['Vlak: te tekenen zonder kruisingen','Verplaats de knopen gerust']),
    steps:[{t:'Kies de graaf die niet vlak is',type:'keuze',hint:'De twee bekende boosdoeners zijn K₅ en K₃,₃. Zit een van die twee in een graaf, dan is die graaf ook niet vlak.',opts:opties(g[0],f3.map(([n,t])=>[n,t])),uit:{'K₅':'K₅ heeft V = 5 en E = 10. Maar 3 · 5 − 6 = 9. Dus er is één tak te veel.','K₆':'K₆ heeft V = 6 en E = 15. Maar 3 · 6 − 6 = 12. Dus er zijn te veel takken.','K₃,₃':'Dit is de puzzel met drie huizen en water, gas en licht. Er kruist altijd iets.','K₃,₄':'Laat één knoop van de groep van vier weg. Dan houd je K₃,₃ over, en die is niet vlak.'}[g[0]]}],res:`${g[0]} is niet vlak`};
}

/* Kleuren */
const KLEUR='Bij een goede kleuring hebben twee knopen met een tak ertussen nooit dezelfde kleur.';
const kleurbaar=(G,c)=>c<4||kliek(G,4)||wiel(G);
function kleurVeld(G,c){const k=kleur(G);return eigenVeld('kleuren (tik of typ)',k.map((q,i)=>NAAM[i]+q).join(' '),t=>{const u=leesKleuren(t);return G.p.every((_,i)=>u[i])&&G.e.every(([a,b])=>u[a]!==u[b])&&new Set(Object.values(u)).size<=c;});}
const kleurDiag=(G,c)=>(w,inv)=>{const u=leesKleuren(inv[0]),m=G.p.map((_,i)=>i).filter(i=>!u[i]),f=G.e.find(([a,b])=>u[a]&&u[a]===u[b]);if(f)return `${NAAM[f[0]]} en ${NAAM[f[1]]} hebben een tak en toch dezelfde kleur.`;if(m.length)return `${enz(m.map(i=>NAAM[i]))} ${m.length>1?'hebben':'heeft'} nog geen kleur. Typ bijvoorbeeld A1 B2.`;return `Je gebruikt ${new Set(Object.values(u)).size} kleuren. Het kan met minder.`;};
function vKleur(){
  const c=kies([2,3,3,4]),G=maakGraaf(()=>c===4?rnd(6,7):rnd(5,7),n=>c===2?rnd(n-1,n+1):c===3?rnd(n,Math.min(n+3,9)):rnd(9,11),{eis:G=>chroma(G)===c&&kleurbaar(G,c)}),n=G.p.length,v=kleurVeld(G,c);
  return {chk:{soort:'kleur',G},tag:'graaf kleuren',ask:KLEUR,big:'Kleur deze graaf met zo min mogelijk kleuren.',cap:['Kleuren met nummers','Tik op een knoop voor kleur 1. Nog eens voor kleur 2, 3, 4 en weer leeg.'],
    scene:f=>f>1?kleurBeeld(G,leesKleuren(v.goed)):graafBeeld(G),
    steps:[{t:'Hoeveel kleuren heb je minstens nodig?',tussen:true,type:'getal',hint:'Zoek een driehoek: die kost al drie kleuren. Zoek anders een kring met een oneven aantal knopen.',velden:[{l:'kleuren',a:c}],diag:fouten(c,[[c+1,'Het lukt met minder.'],[c-1,'Dan krijgen ergens twee buren dezelfde kleur.'],[n,'Knopen zonder tak ertussen mogen dezelfde kleur hebben.']]),tip:'Begin bij de knoop met de meeste takken en probeer.',uit:waaromKleuren(G,c)},
      {t:'Kleur de knopen',type:'getal',tik:tikKleur(G),hint:'Begin met kleur 1. Geef een buur kleur 2. Gebruik een nieuwe kleur alleen als het moet.',velden:[v],diagFn:kleurDiag(G,c),tip:'Buren krijgen verschillende kleuren.',uit:`Gelukt met ${c} kleuren.`}],res:`${c} kleuren nodig`};
}
function vTweeKleur(){
  const ja=Math.random()<.5,lang=Math.random()<.5?5:3,G=maakGraaf(()=>rnd(6,7),n=>rnd(n,n+2),{eis:G=>(chroma(G)===2)===ja&&(ja||onevenKring(G).length>=lang)}),k=ja?null:onevenKring(G),O=['Ja, er is geen oneven kring','Nee, er is een oneven kring'];
  return {chk:{soort:'tweeKleur',G},tag:'twee kleuren genoeg?',ask:`${KLEUR} Een oneven kring is een rondje met een oneven aantal knopen.`,big:'Zijn twee kleuren genoeg?',cap:['Om en om','Loop een rondje en geef de knopen om en om kleur 1 en 2.'],
    scene:f=>f?(ja?kleurBeeld(G,Object.fromEntries(kleur(G).map((c,i)=>[i,c]))):graafBeeld(G,{kn:kl(k,ORANJE),tak:kl(k.map((i,j)=>zoekTak(G,i,k[(j+1)%k.length])),BLAUW)})):graafBeeld(G),
    steps:[{t:'Zijn twee kleuren genoeg?',type:'keuze',hint:'Begin bij een knoop met kleur 1. Geef alle buren kleur 2, en hun buren weer kleur 1. Gaat het ergens mis?',opts:opties(O[ja?0:1],[[O[ja?1:0],ja?'Tel bij elk rondje de knopen. Het is steeds een even aantal.':`Loop het rondje ${schrijf([...k,k[0]])}. Dat heeft ${k.length} knopen.`],['Nee, want er is een kring','Een kring met een even aantal knopen lukt wel met twee kleuren.']]),uit:ja?'Ja. Om en om kleuren lukt overal.':`Nee. ${schrijf([...k,k[0]])} is een kring met ${k.length} knopen. Om en om komt dan niet uit.`}],res:`twee kleuren genoeg: ${ja?'ja':'nee'}`};
}
const VAKKEN_=['wiskunde','Engels','biologie','economie','natuurkunde','muziek','scheikunde','filosofie','Frans'];
function vRooster(){
  const n=rnd(5,6),G=maakGraaf(n,rnd(n,n+2),{eis:G=>chroma(G)===3||chroma(G)===4&&kleurbaar(G,4)}),c=chroma(G),z=hussel(VAKKEN_).slice(0,n),k=kleur(G),m=G.e.length;
  return {chk:{soort:'rooster',G},tag:'toetsrooster',ask:'Er komen toetsen. Sommige leerlingen doen twee van die toetsen. Zulke toetsen mogen niet tegelijk. In de tabel staat welke niet samen mogen.',big:'Hoeveel tijdvakken heb je minstens nodig?',tabel:{rijen:G.p.map((_,i)=>[`${NAAM[i]}: ${z[i]}`,'niet met '+buren(G,i).map(x=>NAAM[x[0]]).sort().join(', ')])},cap:['Van rooster naar graaf','Elke toets is een knoop. Een tak betekent: niet tegelijk.'],
    scene:f=>f>1?kleurBeeld(G,Object.fromEntries(k.map((q,i)=>[i,q]))):graafBeeld(G,{geenTak:!f}),
    steps:[{t:'Hoeveel takken krijgt de graaf?',tussen:true,type:'getal',hint:'Teken een tak tussen elke twee toetsen die niet tegelijk mogen. Elk paar staat twee keer in de tabel.',velden:[{l:'takken',a:m}],diag:fouten(m,[[2*m,'Elk paar staat twee keer in de tabel: bij A staat B, en bij B staat A.']]),tip:'Tel alle letters achter "niet met" en deel door 2.',uit:`Er zijn ${m} paren die niet tegelijk mogen.`},
      {t:'Hoeveel tijdvakken zijn er minstens nodig?',type:'getal',hint:'Elk tijdvak is een kleur. Buren krijgen verschillende kleuren.',velden:[{l:'tijdvakken',a:c}],diag:fouten(c,[[c-1,'Dan vallen twee toetsen samen die niet samen mogen.'],[n,'Sommige toetsen mogen wel tegelijk.'],[c+1,'Het lukt met minder.']]),tip:'Zoek toetsen die alle drie niet samen mogen.',uit:`${waaromKleuren(G,c)} Tijdvak 1: ${enz(k.flatMap((q,i)=>q===1?[NAAM[i]]:[]))}.`}],res:`${n} toetsen, ${c} tijdvakken`};
}
const wielGraaf=n=>({p:[...kring(n,170),[240,220]],e:Array.from({length:n},(_,i)=>[[i,(i+1)%n],[i,n]]).flat()});
function vFamilie(){
  const s=kies(['kring','kring','volledig','wiel','boom','twee']),n=s==='wiel'?rnd(3,8):s==='kring'?rnd(4,9):s==='volledig'?rnd(4,7):rnd(3,4),q=rnd(2,4);
  const [naam,a,u,G]={kring:[`een kring met ${n} knopen`,n%2?3:2,n%2?`${n} is oneven. Om en om kleuren komt niet uit, dus er is een derde kleur nodig.`:`${n} is even. Om en om kleuren komt precies uit.`,{p:kring(n),e:Array.from({length:n},(_,i)=>[i,(i+1)%n])}],
    volledig:[`de volledige graaf K${onder(n)}`,n,'Alle knopen zijn met elkaar verbonden, dus ze hebben allemaal een eigen kleur.',volledig(n)],
    wiel:[`een wiel: een kring van ${n} knopen, met een knoop in het midden die met alle ${n} verbonden is`,n%2?4:3,`De kring heeft ${n%2?3:2} kleuren nodig, want ${n} is ${n%2?'oneven':'even'}. Het midden krijgt een eigen kleur.`,wielGraaf(n)],
    boom:[`een boom met ${n+4} knopen`,2,'Een boom heeft geen kringen. Om en om kleuren lukt altijd.',{p:[[240,50],[130,165],[350,165],[60,290],[190,290],[300,290],[420,290],[190,395]].slice(0,n+4),e:[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[4,7]].slice(0,n+3)}],
    twee:[`K${onder(n)},${onder(q)}: een groep van ${n} en een groep van ${q}, met alleen takken tussen de groepen`,2,'Geef elke groep een eigen kleur. Binnen een groep zijn er geen takken.',tweeRijen(n,q)]}[s];
  const G2=G,kk=kleur(G2);
  return {chk:{soort:'familie',G:G2},tag:'hoeveel kleuren?',ask:`${KLEUR}`,big:`Hoeveel kleuren zijn er minstens nodig voor ${naam}?`,cap:['Zo min mogelijk kleuren','Zoek eerst iets dat veel kleuren kost, zoals een driehoek.'],scene:f=>f?kleurBeeld(G2,Object.fromEntries(kk.map((c,i)=>[i,c]))):graafBeeld(G2,{alt:`Het beeld laat zien: ${naam}`}),
    steps:[{t:'Hoeveel kleuren?',type:'getal',hint:'Kleur om en om en kijk waar het misgaat.',velden:[{l:'kleuren',a}],diag:fouten(a,[[G2.p.length,'Knopen zonder tak ertussen mogen dezelfde kleur hebben.'],[a+1,'Het lukt met minder.'],[a-1,'Dan krijgen ergens twee buren dezelfde kleur.']]),tip:'Elke knoop verschilt van zijn buren, niet van alle knopen.',uit:u}],res:`${naam.split(':')[0]}: ${a} kleuren`};
}

const LEVELS=[
  {id:1,title:'Wat is een graaf?',desc:'Knopen, takken, buren en graden. Hier heb je niets voor nodig.',ex:'graden 2, 2, 2 → 3 takken',maak:beurt([vBuren,vGraad,vTakkenUitGraden,vGradenKan,vVolledig,vStukken])},
  {id:2,title:'Euler: elke tak één keer',desc:'Teken een figuur zonder je pen op te tillen. Wanneer kan dat?',ex:'0 of 2 oneven knopen',maak:beurt([vEulerLoop,vEulerKan,vBruggen,vEulerLoop,vExtraTak])},
  {id:3,title:'Hamilton: elke knoop één keer',desc:'Een rondje langs alle knopen. En de kortste rondrit.',ex:'ABCDA',maak:beurt([vHamLoop,vHamKan,vSituatie,vHandels,vHamLoop,vAantalRitten])},
  {id:4,title:'Kortste route',desc:'Het algoritme van Dijkstra, stap voor stap.',ex:'A naar F: 3 + 4 + 2 = 9',maak:beurt([vKortste,vVoorlopig,vAfstand])},
  {id:5,title:'Bomen',desc:'Alles verbinden met zo min mogelijk takken en kosten. Kruskal en Prim.',ex:'n knopen → n − 1 takken',maak:beurt([vIsBoom,vBoomTel,vMinBoom,vKruskalStap,vPrimStap,vMinBoom])},
  {id:6,title:'Vlakke grafen',desc:'Tekenen zonder kruisingen, en de formule van Euler.',ex:'V − E + F = 2',maak:beurt([vGebieden,vFormule,vNietVlak,vGrens,vVeelvlak])},
  {id:7,title:'Grafen kleuren',desc:'Buren krijgen verschillende kleuren. Handig voor een rooster.',ex:'driehoek → 3 kleuren',maak:beurt([vKleur,vTweeKleur,vRooster,vFamilie])},
  {id:8,title:'Alles door elkaar',desc:'Kies zelf de goede aanpak.',ex:'mix',maak:beurt([vGraad,vTakkenUitGraden,vVolledig,vStukken,vEulerKan,vEulerLoop,vExtraTak,vHamLoop,vHamKan,vSituatie,vHandels,vKortste,vVoorlopig,vAfstand,vBoomTel,vMinBoom,vKruskalStap,vPrimStap,vGebieden,vFormule,vGrens,vNietVlak,vKleur,vTweeKleur,vRooster,vFamilie])}
];
const VRAGEN={vBuren,vGraad,vTakkenUitGraden,vGradenKan,vVolledig,vStukken,vEulerKan,vEulerLoop,vBruggen,vExtraTak,vHamLoop,vHamKan,vSituatie,vHandels,vAantalRitten,vKortste,vVoorlopig,vAfstand,vIsBoom,vBoomTel,vMinBoom,vKruskalStap,vPrimStap,vGebieden,vFormule,vVeelvlak,vGrens,vNietVlak,vKleur,vTweeKleur,vRooster,vFamilie};
const HUIS={p:[[120,390],[360,390],[360,205],[120,205],[240,60]],e:[[0,1],[1,2],[2,3],[0,3],[0,2],[1,3],[2,4],[3,4]]};
const startBeeld=()=>routeBeeld(HUIS,[0,3,4,2,3,1,2,0,1],{alt:'Een huisje met een kruis erin, getekend zonder de pen op te tillen: elke lijn heeft een nummer'});

/* ---------- tikken in Oefenen: koppeling met de motor ---------- */
if(typeof toon==='function'){
  const kaal=toon;toon=function(sc){const a=document.activeElement,k=a&&svg.contains(a)&&a.dataset?a.dataset.tik:null;kaal(sc);svg.setAttribute('role',sc.groep?'group':'img');if(k)svg.querySelector(`[data-tik="${k}"]`)?.focus();};
  const tikStap=()=>{const s=TAB==='oefen'&&Q&&!Q.klaar?Q.steps[Q.stap]:null;return s&&s.tik?s:null;},veldNu=()=>$(`#in${Q.stap}_0`);
  const beeldKaal=beeldVraag;beeldVraag=function(){beeldKaal();const s=tikStap();if(s)toon(s.tik.beeld(veldNu()?.value||''));};
  const tikOp=naam=>{const s=tikStap(),el=s&&veldNu();if(!el)return false;const {t,m}=s.tik.op(el.value,naam),fb=$('#fb'+Q.stap);el.value=t;fb.className=m?'fb hint':'fb';fb.textContent=m||'';toon(s.tik.beeld(t));return true;};
  svg.addEventListener('click',e=>{const g=e.target.closest('[data-tik]');if(g&&!tikOp(g.dataset.tik))vrijTik(g.dataset.tik);});
  svg.addEventListener('keydown',e=>{const g=e.target.closest('[data-tik]');if(!g)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!tikOp(g.dataset.tik))vrijTik(g.dataset.tik);}else vrijToets(e,g.dataset.tik);});
  $('#left').addEventListener('input',e=>{const s=tikStap();if(s&&e.target===veldNu())toon(s.tik.beeld(e.target.value));});
}

/* ---------- Vrij proberen: de grafentekenaar ---------- */
const VMAX=10,WMAX=20,PMAX=3;
const VOORBEELD={
  huis:['Huisje',HUIS],
  brug:['Koningsbergen',{p:STADP,e:[[0,1],[0,1],[0,2],[0,2],[0,3],[1,3],[2,3]]}],
  weg:['Wegennet',{p:[[50,225],[165,75],[175,370],[285,225],[340,65],[355,385],[435,215]],e:[[0,1],[0,2],[1,2],[1,3],[1,4],[2,3],[2,5],[3,4],[3,5],[4,6],[5,6]],w:[4,7,2,9,12,5,11,3,4,6,8]}],
  warboel:['Warboel',{p:[[240,45],[415,130],[415,310],[240,395],[65,310],[65,130]],e:[[0,2],[2,4],[0,4],[1,3],[3,5],[1,5],[0,3],[1,4],[2,5]]}],
  k5:['K₅',volledig(5)],
  k33:['K₃,₃',tweeRijen(3,3)],
  kubus:['Kubus',{p:[[60,50],[420,50],[420,390],[60,390],[160,145],[320,145],[320,295],[160,295]],e:[[0,1],[1,2],[2,3],[0,3],[4,5],[5,6],[6,7],[4,7],[0,4],[1,5],[2,6],[3,7]]}]
};
const metW=G=>({p:G.p.map(q=>q.map(Math.round)),e:G.e.map(x=>x.slice()),w:G.w?G.w.slice():G.e.map((_,k)=>3+k*5%9)});
const vrijStart=()=>({naam:'huis',...metW(HUIS),mode:'loop',toon:'graden',van:0,naar:4});
const MODES=[['loop','Lopen'],['sleep','Slepen'],['verbind','Verbinden'],['gewicht','Gewicht'],['wis','Wissen']],TOON=[['graden','Graden en Euler'],['route','Kortste route'],['kruskal','Kruskal'],['prim','Prim'],['kleur','Kleuren']];
/* Oude of kapotte opslag: alles wat niet klopt, wordt de standaardgraaf. */
function leesVrij(){
  const o=lees('vrij',null),v=vrijStart(),heel=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;if(!o||typeof o!=='object'||!Array.isArray(o.p)||!Array.isArray(o.e)||!Array.isArray(o.w))return v;
  const n=o.p.length;if(n<1||n>VMAX||!o.p.every(q=>Array.isArray(q)&&q.length===2&&q.every(Number.isFinite))||o.w.length!==o.e.length||o.e.length>60||!o.w.every(x=>heel(x,1,WMAX))||!o.e.every(x=>Array.isArray(x)&&x.length===2&&x.every(i=>heel(i,0,n-1))&&x[0]!==x[1]))return v;
  const tel={};if(o.e.some(([a,b])=>(tel[Math.min(a,b)+','+Math.max(a,b)]=(tel[Math.min(a,b)+','+Math.max(a,b)]||0)+1)>PMAX))return v;
  return {naam:VOORBEELD[o.naam]?o.naam:'',p:o.p.map(([x,y])=>[klem(Math.round(x),28,BR-28),klem(Math.round(y),28,HO-28)]),e:o.e.map(x=>x.slice()),w:o.w.slice(),mode:MODES.some(m=>m[0]===o.mode)?o.mode:'loop',toon:TOON.some(m=>m[0]===o.toon)?o.toon:'graden',van:heel(o.van,0,n-1)?o.van:0,naar:heel(o.naar,0,n-1)?o.naar:n-1};
}
let V=leesVrij(),VF=0,VR=[],VK=null,VS=null,loopt=null;   // VF: stap van het algoritme, VR: zelf gelopen knopen, VK: eerste knoop bij verbinden, VS: slepen
const vrijStop=()=>{if(loopt){clearInterval(loopt);loopt=null;}};
const vrijTekst=(k,t)=>{const el=$(k);if(el&&el.textContent!==t)el.textContent=t;};
/* Aantal paren takken dat elkaar in de tekening kruist (takken met een gemeenschappelijke knoop tellen niet). */
function kruisingen(G){const l=G.e.map((_,k)=>takLijn(G,k));let n=0;for(let i=0;i<l.length;i++)for(let j=0;j<i;j++){if(G.e[i].some(x=>G.e[j].includes(x)))continue;let raak=false;for(let a=1;a<l[i].length&&!raak;a++)for(let b=1;b<l[j].length&&!raak;b++)raak=kruist(l[i][a-1],l[i][a],l[j][b-1],l[j][b]);if(raak)n++;}return n;}
const eulerTekst=G=>{const o=oneven(G),l=enz(o.map(i=>NAAM[i]));if(!G.e.length)return 'Teken eerst takken.';if(!eulerRoute(G))return o.length>2?`Kan niet: ${o.length} oneven knopen (${l}).`:'Kan niet: de takken hangen niet samen.';return o.length?`Eulerwandeling: begin bij ${enz(o.map(i=>NAAM[i]),'of')}.`:'Eulerkring: begin waar je wilt.';};
/* De stappen van het gekozen algoritme: [opties voor graafBeeld of een route, kop, zin]. */
function vrijStappen(){
  const G=V,uit=[];
  if(V.toon==='graden'){const r=eulerRoute(G);if(!r)return [[{},'Graden',eulerTekst(G)]];return r.kn.map((_,i)=>[{route:r.kn.slice(0,i),leeg:!i},i?`${i-1} van ${G.e.length} takken gelopen`:'Graden',i?`Je staat in ${NAAM[r.kn[i-1]]}.`:eulerTekst(G)]).concat([[{route:r.kn},'Klaar',`Alle ${G.e.length} takken één keer: ${schrijf(r.kn)}.`]]);}
  if(V.toon==='route'){const D=dijkstra(G,V.van),t=V.naar;uit.push([{gew:true,kn:{[V.van]:ORANJE,[t]:LICHT},sub:G.p.map((_,i)=>i===V.van?0:'∞')},`Van ${NAAM[V.van]} naar ${NAAM[t]}`,'Zet bij het begin 0 en bij de rest ∞ (oneindig).']);
    D.fasen.forEach(f=>{const tk=f.vast.map(i=>f.via[i]).filter(k=>k!=null);uit.push([{gew:true,sub:f.d.map(afT),kn:{...kl(f.vast,'#7795e8'),[f.u]:ORANJE},tak:kl(tk,BLAUW)},`${NAAM[f.u]} is vast: ${f.d[f.u]}`,f.nieuw.length?`Korter via ${NAAM[f.u]}: ${enz(f.nieuw.map(i=>`${NAAM[i]} wordt ${f.d[i]}`))}.`:'Er wordt geen buur korter.']);});
    const r=D.route(t);uit.push(r?[{gew:true,sub:D.d.map(afT),kn:{...kl(r.kn,LICHT),[t]:ORANJE},tak:kl(r.tk,BLAUW)},`Kortste route: ${D.d[t]}`,`${schrijf(r.kn)}.`]:[{gew:true,sub:D.d.map(afT)},'Geen route',`Je kunt van ${NAAM[V.van]} niet naar ${NAAM[t]} lopen.`]);return uit;}
  if(V.toon==='kruskal'){const K=kruskal(G),bin=[],weg=[];uit.push([{gew:true},'Kruskal','Bekijk de takken van goedkoop naar duur.']);K.stap.forEach(([k,ok])=>{(ok?bin:weg).push(k);uit.push([{gew:true,tak:kl(bin,BLAUW),stip:kl(weg,1)},`${takNaam(G,k)} kost ${G.w[k]}`,ok?'Geen kring, dus die kies je.':'Die maakt een kring. Sla hem over.']);});
    const s=aantalStukken(G);uit.push([{gew:true,tak:kl(K.tk,BLAUW),stip:kl(weg,1)},`Totaal: ${K.totaal}`,s===1?`Alle knopen zijn verbonden met ${mv(K.tk.length,'tak','takken')}.`:`De graaf bestaat uit ${s} stukken. Elk stuk heeft zijn eigen boom.`]);return uit;}
  if(V.toon==='prim'){const P=prim(G,V.van);uit.push([{gew:true,kn:{[V.van]:LICHT}},'Prim',`Begin bij ${NAAM[V.van]}. Zoek de goedkoopste tak naar buiten.`]);P.tk.forEach((k,i)=>uit.push([{gew:true,tak:kl(P.tk.slice(0,i+1),BLAUW),kn:{...kl(P.bin.slice(0,i+2),LICHT),[P.bin[i+1]]:ORANJE}},`${takNaam(G,k)} kost ${G.w[k]}`,`${NAAM[P.bin[i+1]]} hoort nu bij de boom.`]));
    const heel=P.bin.length===G.p.length;uit.push([{gew:true,tak:kl(P.tk,BLAUW),kn:kl(P.bin,LICHT)},`Totaal: ${som(P.tk.map(k=>G.w[k]))}`,heel?`Alle knopen zijn verbonden met ${mv(P.tk.length,'tak','takken')}.`:'De andere knopen zijn van hieruit niet te bereiken.']);return uit;}
  const c=kleur(G),n=Math.max(...c);uit.push([{kleur:{}},'Kleuren','Buren krijgen verschillende kleuren.']);c.forEach((q,i)=>uit.push([{kleur:Object.fromEntries(c.slice(0,i+1).map((x,j)=>[j,x]))},`${NAAM[i]} krijgt kleur ${q}`,(l=>l.length?`De buren ${enz(l)} hebben een andere kleur.`:'Er is nog geen gekleurde buur.')(buren(G,i).filter(([j])=>j<i).map(([j])=>j).filter((j,x,z)=>z.indexOf(j)===x).sort((a,b)=>a-b).map(j=>`${NAAM[j]} (${c[j]})`))]));
  uit.push([{kleur:Object.fromEntries(c.map((x,j)=>[j,x]))},`${mv(n,'kleur','kleuren')} nodig`,n<2?'Er zijn geen takken.':waaromKleuren(G,n)]);return uit;
}
const rw=(a,b)=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`;
const MTEKST={loop:{graden:'Tik op een knoop om te beginnen. Tik dan steeds op een buur. Elke tak mag één keer.',route:'Tik op het begin en dan op het eind.',prim:'Tik op de knoop waar Prim begint.',kruskal:'Druk op Speel. Of kies Gewicht om de kosten te veranderen.',kleur:'Druk op Speel om de knopen te kleuren.'},sleep:'Sleep een knoop. Of tik op een lege plek voor een nieuwe knoop. Met het toetsenbord: Tab en de pijltjes.',verbind:'Tik op twee knopen. Er komt een tak tussen. Nog eens geeft een tweede tak.',gewicht:'Tik op een getal: het gaat 1 omhoog. Na 20 komt 1. Met het toetsenbord ook pijltje omlaag.',wis:'Tik op een knoop of op het rondje van een tak om hem weg te halen.'};
function vrijBeeld(){
  bewaar('vrij',V);const S=vrijStappen();VF=klem(VF,0,S.length-1);const [o,kop,zin]=S[VF],G=V,takTik=V.mode==='gewicht'||V.mode==='wis',basis={gew:o.gew};let sc;
  const teken=x=>graafBeeld(G,{...x,gew:takTik||x.gew,tik:V.mode==='wis'?'beide':takTik?'tak':'knoop',los:true});
  if(V.toon==='graden'){const r=VR.length?VR:o.leeg?[]:o.route||[];sc=r.length&&!takTik?routeVrij(G,r):teken({...basis,sub:graden(G),kn:{...kl(oneven(G),ROZE),...(VK!=null?{[VK]:ORANJE}:{})}});}
  else if(o.kleur)sc=teken({kn:Object.fromEntries(Object.entries(o.kleur).map(([i,k])=>[i,KLEUREN[k]||'#fff'])),sub:Object.fromEntries(G.p.map((_,i)=>[i,o.kleur[i]||'·']))});
  else sc=teken({...o,kn:{...(o.kn||{}),...(VK!=null?{[VK]:ORANJE}:{})}});
  svg.classList.toggle('gn-sleep',V.mode==='sleep');toon({...sc,groep:true});
  if(VR.length&&V.toon==='graden'){const m=G.e.length,d=VR.length-1,vast=d<m&&!vrijeTak(VR.at(-1));caption(`${d} van ${m} takken gelopen`,d===m?(VR[0]===VR.at(-1)?'Gelukt! Je bent weer terug: een Eulerkring.':'Gelukt! Dat is een Eulerwandeling.'):vast?`Vastgelopen in ${NAAM[VR.at(-1)]}. Tik op die knoop om terug te gaan.`:`Je staat in ${NAAM[VR.at(-1)]}. Kies een buur.`);}
  else caption(esc(kop),esc(zin));
  const st=G.p.length?aantalStukken(G):0,x=kruisingen(G),h=hamilton(G,true),hp=h?null:hamilton(G,false),dg=graden(G);
  $('#vtab').innerHTML=rw('graden',G.p.map((_,i)=>`${NAAM[i]} ${dg[i]}`).join(', '))+rw('som van de graden',`${som(dg)} = 2 × ${mv(G.e.length,'tak','takken')}`)+rw('samenhangend',st===1?'ja':`nee, ${st} losse stukken`)+rw('Euler',eulerTekst(G))+rw('Hamilton',h?`kring: ${schrijf(h)}`:hp?`alleen een pad: ${schrijf(hp)}`:'geen pad en geen kring')+rw('kruisingen in de tekening',x?x:'0, dus deze graaf is vlak');
  vrijTekst('#vuitleg',typeof MTEKST[V.mode]==='string'?MTEKST[V.mode]:MTEKST.loop[V.toon]);vrijTekst('#vstand',`Stap ${VF} van ${S.length-1}`);$('#vplus').disabled=VF>=S.length-1;$('#vmin').disabled=VF<=0;$('#vspeel').disabled=S.length<2;vrijTekst('#vspeel',loopt?'Pauzeren':'▶ Speel');
  $('#left').querySelectorAll('[data-vb]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.vb===V.naam)));$('#left').querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===V.mode)));$('#left').querySelectorAll('[data-toon]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.toon===V.toon)));
  for(const id of ['#vvan','#vnaar']){const s=$(id);if(!s)continue;const w=id==='#vvan'?V.van:V.naar,h=G.p.map((_,i)=>`<option value="${i}"${i===w?' selected':''}>${NAAM[i]}</option>`).join('');if(s.dataset.h!==h){s.innerHTML=h;s.dataset.h=h;}}
  $('#verbij').disabled=G.p.length>=VMAX;$('#vwisk').disabled=G.p.length<2;
}
const routeVrij=(G,r)=>routeBeeld(G,r,{tik:'knoop',sub:graden(G)});
const vrijeTak=(van,naar)=>{const op=new Set();for(let i=1;i<VR.length;i++){const k=V.e.findIndex(([a,b],q)=>!op.has(q)&&(a===VR[i-1]&&b===VR[i]||b===VR[i-1]&&a===VR[i]));op.add(k);}return buren(V,van).some(([j,k])=>!op.has(k)&&(naar==null||j===naar));};
const vrijNieuw=()=>{vrijStop();VF=0;VR=[];VK=null;};
const vrijTak=(a,b,w)=>{const n=V.e.filter(([x,y])=>x===a&&y===b||x===b&&y===a).length;if(a===b||n>=PMAX)return false;V.e.push([a,b]);V.w.push(w);V.naam='';vrijNieuw();return true;};
const vrijWisTak=k=>{V.e.splice(k,1);V.w.splice(k,1);V.naam='';vrijNieuw();};
function vrijWisKnoop(i){if(V.p.length<2)return;V.w=V.w.filter((_,k)=>!V.e[k].includes(i));V.e=V.e.filter(t=>!t.includes(i)).map(t=>t.map(x=>x>i?x-1:x));V.p.splice(i,1);V.van=klem(V.van>i?V.van-1:V.van,0,V.p.length-1);V.naar=klem(V.naar>i?V.naar-1:V.naar,0,V.p.length-1);V.naam='';vrijNieuw();}
function vrijKnoop(x,y){if(V.p.length>=VMAX)return;if(x==null){let best=-1;for(let a=50;a<=BR-50;a+=20)for(let b=50;b<=HO-50;b+=20){const d=Math.min(999,...V.p.map(q=>afst(q,[a,b])));if(d>best){best=d;x=a;y=b;}}}V.p.push([klem(Math.round(x),28,BR-28),klem(Math.round(y),28,HO-28)]);V.naam='';vrijNieuw();}
function vrijTik(naam){
  if(TAB!=='vrij')return;const l=leesRoute(naam),i=l[0];
  if(l.length===2){const k=+naam.split('-')[1];if(!V.e[k])return;if(V.mode==='wis')vrijWisTak(k);else{V.w[k]=V.w[k]%WMAX+1;V.naam='';vrijNieuw();}}
  else if(V.mode==='wis')vrijWisKnoop(i);
  else if(V.mode==='verbind'){if(VK==null)VK=i;else if(VK===i)VK=null;else vrijTak(VK,i,5);}
  else if(V.mode==='loop'){
    if(V.toon==='graden'){vrijStop();VF=0;if(!VR.length)VR=[i];else if(VR.at(-1)===i)VR.pop();else if(vrijeTak(VR.at(-1),i))VR.push(i);else{caption('Dat kan niet',zoekTak(V,VR.at(-1),i)<0?`Tussen ${NAAM[VR.at(-1)]} en ${NAAM[i]} loopt geen tak.`:`Die tak tussen ${NAAM[VR.at(-1)]} en ${NAAM[i]} heb je al gelopen.`);return;}}
    else if(V.toon==='route'){vrijStop();VF=0;if(VK==null){VK=i;V.van=i;}else{V.naar=i;VK=null;VF=999;}}
    else if(V.toon==='prim'){vrijNieuw();V.van=i;}
  }
  vrijBeeld();
}
function vrijToets(e,naam){
  if(TAB!=='vrij')return;const d={ArrowUp:[0,-10],ArrowDown:[0,10],ArrowLeft:[-10,0],ArrowRight:[10,0]}[e.key];if(!d)return;const l=leesRoute(naam);
  if(l.length===2&&V.mode==='gewicht'){e.preventDefault();const k=+naam.split('-')[1],r=e.key==='ArrowUp'||e.key==='ArrowRight'?1:-1;V.w[k]=(V.w[k]-1+r+WMAX)%WMAX+1;V.naam='';vrijNieuw();vrijBeeld();}
  else if(l.length===1&&V.mode==='sleep'){e.preventDefault();const q=V.p[l[0]];V.p[l[0]]=[klem(q[0]+d[0],28,BR-28),klem(q[1]+d[1],28,HO-28)];vrijBeeld();}
}
if(typeof toon==='function'){
  const plek=e=>{const m=svg.getScreenCTM();return m?[(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d]:null;};
  svg.addEventListener('pointerdown',e=>{VS=null;if(TAB!=='vrij'||V.mode!=='sleep')return;const g=e.target.closest('[data-tik]');if(!g)return;VS={i:NAAM.indexOf(g.dataset.tik),weg:false};svg.setPointerCapture(e.pointerId);e.preventDefault();});
  svg.addEventListener('pointermove',e=>{if(!VS||VS.klaar||TAB!=='vrij')return;const q=plek(e);if(!q||!V.p[VS.i])return;VS.weg=true;V.p[VS.i]=[klem(Math.round(q[0]),28,BR-28),klem(Math.round(q[1]),28,HO-28)];vrijBeeld();});
  for(const n of ['pointerup','pointercancel'])svg.addEventListener(n,()=>{if(VS)VS.klaar=true;});
  svg.addEventListener('click',e=>{if(TAB!=='vrij'||V.mode!=='sleep'||VS||e.target.closest('[data-tik]'))return;const q=plek(e);if(q&&q[0]>=0&&q[0]<=BR&&q[1]>=0&&q[1]<=HO&&V.p.every(z=>afst(z,q)>50)){vrijKnoop(...q);vrijBeeld();}});
}
function renderVrij(){
  vrijStop();VR=[];VK=null;VF=0;const seg=(l,d,n)=>`<span class="seg" role="group" aria-label="${n}">${l.map(([k,t])=>`<button type="button" data-${d}="${k}">${t}</button>`).join('')}</span>`;
  $('#left').innerHTML=`<section class="card gn-vrij">${vrijKop('<p>Kies een voorbeeld of maak je eigen graaf. Kies daarna wat je wilt zien. Bij <b>Graden en Euler</b> staat in elke knoop de graad; knopen met een oneven graad zijn roze.</p><p><b>Speel</b> laat het algoritme stap voor stap zien. Je kunt altijd pauzeren.</p><p>Alles kan ook met het toetsenbord: ga met Tab naar een knoop en druk op Enter.</p>','Teken een graaf en kijk wat er kan.')}
    <div class="wex" role="group" aria-label="Voorbeelden">${Object.entries(VOORBEELD).map(([k,[t]])=>`<button type="button" class="chipbtn" data-vb="${k}">${t}</button>`).join('')}</div>
    <div class="pick"><h3>Wat doe je?</h3>${seg(MODES,'mode','Wat doe je in het beeld?')}<p class="small" id="vuitleg" aria-live="polite"></p></div>
    <h3>Wat wil je zien?</h3>${seg(TOON,'toon','Wat wil je zien?')}
    <div class="actions"><button type="button" class="btn" id="vspeel">▶ Speel</button><button type="button" class="btn sec" id="vmin" aria-label="Vorige stap">←</button><button type="button" class="btn sec" id="vplus" aria-label="Volgende stap">→</button><button type="button" class="btn sec" id="vreset">Opnieuw</button><span class="small" id="vstand"></span></div>
    <table class="telling"><tbody id="vtab"></tbody></table>
    <details class="uitklap gn-lijst"><summary>Bouwen met lijsten en knoppen</summary><div class="gn-rij"><label>van <select id="vvan"></select></label><label>naar <select id="vnaar"></select></label><label>gewicht <input id="vw" type="number" min="1" max="${WMAX}" value="5"></label></div>
      <div class="actions"><button type="button" class="btn sec" id="vverbind">Tak erbij</button><button type="button" class="btn sec" id="vwist">Tak weg</button><button type="button" class="btn sec" id="verbij">Knoop erbij</button><button type="button" class="btn sec" id="vwisk">Knoop “van” weg</button><button type="button" class="btn sec" id="vleeg">Alles wissen</button></div><p class="small" id="vmeld" aria-live="polite"></p></details>
    <p class="hand">Teken het huisje in één keer. Bij welke knoop moet je beginnen? Kies daarna Warboel en sleep de knopen tot er geen kruising meer is.</p></section>`;
  const L_=$('#left'),meld=t=>vrijTekst('#vmeld',t);
  L_.querySelectorAll('[data-vb]').forEach(b=>b.onclick=()=>{const k=b.dataset.vb,G=metW(VOORBEELD[k][1]);vrijNieuw();V={...V,...G,naam:k,van:0,naar:G.p.length-1,...(k==='warboel'?{mode:'sleep',toon:'graden'}:k==='weg'?{mode:'loop',toon:'route'}:k==='kubus'||k==='k5'||k==='k33'?{}:{mode:'loop',toon:'graden'})};vrijBeeld();});
  L_.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{V.mode=b.dataset.mode;vrijStop();VR=[];VK=null;vrijBeeld();});
  L_.querySelectorAll('[data-toon]').forEach(b=>b.onclick=()=>{V.toon=b.dataset.toon;vrijNieuw();vrijBeeld();});
  $('#vplus').onclick=()=>{vrijStop();VR=[];VF++;vrijBeeld();};$('#vmin').onclick=()=>{vrijStop();VR=[];VF--;vrijBeeld();};
  $('#vreset').onclick=()=>{const k=VOORBEELD[V.naam]?V.naam:null;vrijNieuw();if(k)V={...V,...metW(VOORBEELD[k][1])};vrijBeeld();};
  $('#vspeel').onclick=()=>{if(loopt){vrijStop();vrijBeeld();return;}VR=[];VK=null;if(VF>=vrijStappen().length-1)VF=0;loopt=setInterval(()=>{if(TAB!=='vrij'||!$('#vspeel')){vrijStop();return;}VF++;if(VF>=vrijStappen().length-1)vrijStop();vrijBeeld();},1100);vrijBeeld();};
  $('#vvan').onchange=e=>{V.van=+e.target.value;vrijNieuw();vrijBeeld();};$('#vnaar').onchange=e=>{V.naar=+e.target.value;vrijNieuw();vrijBeeld();};
  $('#vverbind').onclick=()=>{const w=klem(Math.round(+$('#vw').value)||1,1,WMAX),n=V.van===V.naar?'Kies twee verschillende knopen.':vrijTak(V.van,V.naar,w)?`Tak ${NAAM[V.van]}${NAAM[V.naar]} met gewicht ${w} staat erin.`:`Tussen twee knopen passen hoogstens ${PMAX} takken.`;vrijBeeld();meld(n);};
  $('#vwist').onclick=()=>{const k=zoekTak(V,V.van,V.naar),n=k<0?`Tussen ${NAAM[V.van]} en ${NAAM[V.naar]} loopt geen tak.`:`Tak ${takNaam(V,k)} is weg.`;if(k>=0)vrijWisTak(k);vrijBeeld();meld(n);};
  $('#verbij').onclick=()=>{vrijKnoop();vrijBeeld();meld(`Knoop ${NAAM[V.p.length-1]} staat erin.`);};
  $('#vwisk').onclick=()=>{const n=NAAM[V.van];vrijWisKnoop(V.van);vrijBeeld();meld(`Knoop ${n} is weg. De letters schuiven op.`);};
  $('#vleeg').onclick=()=>{V={...V,naam:'',p:[[110,110],[370,330]],e:[],w:[],van:0,naar:1,mode:'sleep',toon:'graden'};vrijNieuw();vrijBeeld();meld('Je begint met twee losse knopen.');};
  vrijBeeld();
}

/* ---------- Uitleg ----------
   UX: de grafen van de voorbeelden, voor de test. */
const UX={
  intro:{p:[[70,120],[230,60],[240,250],[410,130],[400,360],[90,370]],e:[[0,1],[0,2],[1,2],[1,3],[2,4],[0,5]]},
  los:{p:[[70,90],[210,60],[130,230],[330,130],[420,300],[250,370]],e:[[0,1],[0,2],[1,2],[3,4],[4,5]]},
  huis:HUIS,brug:{p:STADP,e:VOORBEELD.brug[1].e},
  strik:{p:[[70,80],[70,360],[240,220],[410,80],[410,360]],e:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,4]]},
  ring:{p:[[80,90],[400,90],[400,350],[80,350],[190,220],[300,220]],e:[[0,1],[1,2],[2,3],[0,3],[0,4],[3,4],[1,5],[2,5],[4,5]]},
  reis:{p:K4P,e:alleParen(4),w:[9,4,8,7,5,3]},
  weg:{p:[[60,220],[190,70],[190,370],[330,220],[425,70]],e:[[0,1],[0,2],[1,2],[1,3],[2,3],[1,4],[3,4]],w:[7,3,2,6,8,12,4]},
  kabel:{p:[[60,110],[245,55],[420,130],[400,345],[230,235],[80,350]],e:[[0,1],[1,2],[2,3],[3,5],[0,5],[0,4],[1,4],[3,4],[4,5]],w:[4,8,3,9,6,5,2,7,10]},
  vlak:{p:[[70,80],[400,80],[410,350],[80,350],[235,215]],e:[[0,1],[1,2],[2,3],[0,3],[0,4],[1,4],[2,4]]},
  zes:{p:[[240,50],[420,180],[355,385],[125,385],[60,180],[240,235]],e:[[0,1],[1,2],[2,3],[3,4],[0,4],[0,5],[2,5],[3,5]]},
  rooster:{p:[[80,90],[395,90],[240,215],[90,360],[400,350]],e:[[0,1],[0,2],[1,2],[2,3],[1,4],[3,4]]},
  gericht:{p:[[80,90],[390,90],[390,340],[80,340]],e:[[0,1],[1,2],[2,3],[3,0],[0,2]]}
};
const KAART='grafen-netwerken-beeld/koningsbergen-1652.jpg',KBRUG=[[244,182],[325,191],[195,271],[258,274],[406,238],[417,200],[431,350]],KDEEL=[[305,233],[314,158],[305,312],[474,262]];
/* De kaart uit 1652, uitgesneden rond het eiland, met de bruggen en stadsdelen erop. */
function kaart(x,y,b){
  const k=b/350,q=([a,c])=>[x+(a-150)*k,y+(c-140)*k],h=240*k;
  return `<svg x="${x}" y="${y}" width="${b}" height="${h.toFixed(1)}" viewBox="150 140 350 240"><image href="${KAART}" x="0" y="0" width="628" height="437"/></svg>`+WB.R(x,y,b,h,{k:'none'})+
    KBRUG.map((z,i)=>{const [a,c]=q(z);return C(a,c,14,{k:ORANJE})+T(a,c+6,i+1,{m:17});}).join('')+KDEEL.map((z,i)=>{const [a,c]=q(z);return WB.R(a-14,c-15,28,30,{k:LICHT,r:BLAUW})+T(a,c+7,NAAM[i],{m:20,k:BLAUW});}).join('');
}
const kaartBeeld=()=>({svg:kaart(4,8,472)+T(240,376,'oranje: de zeven bruggen',{m:22,k:BRUIN})+T(240,412,'blauw: de vier stadsdelen',{m:22,k:BLAUW}),alt:'Oude kaart van Koningsbergen uit 1652 in vogelvlucht. De rivier stroomt om een eiland. Zeven bruggen zijn genummerd. De stadsdelen heten A (eiland), B (noord), C (zuid) en D (oost).',vb:`0 0 ${BR} ${HO}`});
function kaartEnGraaf(){const G={p:[[100,430],[225,320],[225,540],[400,430]],e:UX.brug.e},b=graafBeeld(G,{sub:graden(G)});return {svg:kaart(55,4,370)+b.svg,alt:`Boven de kaart van Koningsbergen, onder de graaf ervan. ${b.alt}`,vb:'0 0 480 580'};}
/* Buurmatrix: rij i, kolom j is 1 als er een tak van i naar j loopt. */
const matrix=(G,ger)=>G.p.map((_,i)=>G.p.map((_,j)=>G.e.filter(([a,b])=>a===i&&b===j||!ger&&a===j&&b===i).length));
function matrixBeeld(G,ger){
  const n=G.p.length,S=Math.min(62,330/n),x0=240-n*S/2+20,y0=70,M=matrix(G,ger);let s=T(x0+n*S/2,24,'naar',{m:20,k:BRUIN})+T(34,y0+n*S/2+6,'van',{m:20,k:BRUIN});
  for(let i=0;i<n;i++){s+=T(x0-24,y0+(i+.5)*S+8,NAAM[i],{m:22,k:BLAUW})+T(x0+(i+.5)*S,y0-12,NAAM[i],{m:22,k:BLAUW});for(let j=0;j<n;j++)s+=WB.R(x0+j*S,y0+i*S,S,S,{k:M[i][j]?ORANJE:'#fff',d:1.6})+T(x0+(j+.5)*S,y0+(i+.5)*S+8,M[i][j],{m:22});}
  return {svg:s,alt:`Buurmatrix met ${n} rijen: ${M.map((r,i)=>`${NAAM[i]}: ${r.join(' ')}`).join('; ')}`,vb:`0 0 ${BR} ${HO}`};
}
const naastElkaar=(A,B,ta,tb,oA={},oB={})=>{const h=(G,x,t,o)=>graafBeeld({p:G.p.map(([a,b])=>[a/2+x,b/2+85]),e:G.e},o).svg+T(x+120,350,t,{m:21,k:BRUIN});return {svg:h(A,0,ta,oA)+h(B,240,tb,oB),alt:`Twee grafen naast elkaar: ${ta} en ${tb}`,vb:`0 0 ${BR} ${HO}`};};
const DU=dijkstra(UX.weg,0),KU=kruskal(UX.kabel),PU=prim(UX.kabel,0);
const dijkBeeld=i=>{const f=DU.fasen[i];return graafBeeld(UX.weg,{gew:true,sub:f.d.map(afT),kn:{...kl(f.vast,'#7795e8'),[f.u]:ORANJE},tak:kl(f.vast.map(j=>f.via[j]).filter(k=>k!=null),BLAUW)});};
const WALKS=[
  {n:'Wat is een graaf?',s:[
    {id:'gn-graaf',t:'Rondjes en lijnen',p:'Een <b>graaf</b> bestaat uit <b>knopen</b> (de rondjes) en <b>takken</b> (de lijnen). Een tak zegt: deze twee horen bij elkaar. Denk aan vrienden, steden met wegen of computers met kabels. Waar je een knoop tekent, maakt niet uit. Alleen de verbindingen tellen.',sc:()=>graafBeeld(UX.intro)},
    {id:'gn-graad',t:'De graad',p:'De <b>graad</b> van een knoop is het aantal takken dat eruit komt. Hier zijn de graden 3, 3, 3, 1, 1 en 1. Samen is dat 12. Er zijn 6 takken. Dat klopt altijd: <b>som van de graden = 2 × aantal takken</b>. Elke tak heeft twee uiteinden.',sc:()=>graafBeeld(UX.intro,{sub:graden(UX.intro)})},
    {id:'gn-samenhang',t:'Samenhangend',p:'Een graaf is <b>samenhangend</b> als je van elke knoop naar elke andere kunt lopen. Deze graaf is dat niet: hij heeft twee losse stukken, ABC en DEF. Eén extra tak, bijvoorbeeld van B naar D, maakt hem samenhangend.',sc:()=>graafBeeld(UX.los,{kn:{...kl([0,1,2],LICHT),...kl([3,4,5],ORANJE)}})},
    {id:'gn-volledig',t:'De volledige graaf',p:'In een <b>volledige graaf</b> is elke knoop met elke andere verbonden. Met 6 knopen heet hij K₆. Uit elke knoop komen 5 takken. Samen 6 · 5 = 30, maar dan telt elke tak dubbel. Er zijn dus <b>15 takken</b>. Algemeen: <b>n(n − 1) : 2</b>.',sc:()=>graafBeeld(volledig(6))}]},
  {n:'Euler',s:[
    {id:'gn-kaart',t:'De bruggen van Koningsbergen',p:'In de stad Koningsbergen lagen in de achttiende eeuw <b>zeven bruggen</b>. De bewoners vroegen zich af: kun je een wandeling maken over elke brug, precies één keer? Leonhard Euler schreef in 1736 het antwoord op. <br>Kaart: Merian-Erben, 1652, publiek domein, via <a href="https://commons.wikimedia.org/wiki/File:Image-Koenigsberg,_Map_by_Merian-Erben_1652.jpg" rel="noopener">Wikimedia Commons</a>.',sc:kaartBeeld},
    {id:'gn-model',t:'Van stad naar graaf',p:'Euler liet alles weg wat er niet toe doet. Elk stadsdeel wordt een <b>knoop</b>, elke brug een <b>tak</b>. Het eiland A heeft 5 bruggen. B, C en D hebben er elk 3. Meer hoef je niet te weten.',sc:kaartEnGraaf},
    {id:'gn-euler',t:'Waarom graden tellen werkt',p:'Loop je door een knoop, dan gebruik je <b>twee takken</b>: één om binnen te komen en één om weg te gaan. Alleen bij het begin en het eind mag er een tak overblijven. Dus: <b>0 oneven knopen</b> geeft een Eulerkring, <b>2 oneven knopen</b> een Eulerwandeling, meer kan niet. De graaf moet wel samenhangend zijn. Koningsbergen heeft 4 oneven knopen: het kan niet.',sc:()=>graafBeeld(UX.brug,{sub:graden(UX.brug),kn:kl([0,1,2,3],ORANJE)})},
    {id:'gn-kring',t:'Zelf een route vinden',p:'Bij deze strik zijn alle graden even. Er is dus een <b>Eulerkring</b>: je begint en eindigt op dezelfde plek. Loop bijvoorbeeld <b>CABCDEC</b>. Pas op: neem geen tak die het laatste stukje afsluit als er elders nog takken over zijn.',sc:()=>routeBeeld(UX.strik,leesRoute('CABCDEC'))}]},
  {n:'Hamilton',s:[
    {id:'gn-hamilton',t:'Elke knoop één keer',p:'Bij Euler loop je over alle takken. Bij Hamilton bezoek je alle <b>knopen</b>, elk precies één keer. Takken mag je overslaan. Dit heet een <b>Hamiltonpad</b>. Kom je weer terug bij het begin, dan is het een <b>Hamiltonkring</b>: hier ABCFEDA.',sc:()=>routeBeeld(UX.ring,hamilton(UX.ring,true))},
    {id:'gn-hamlastig',t:'Geen handige regel',p:'Voor Euler hoef je alleen graden te tellen. Voor Hamilton is er <b>geen snelle regel</b> bekend die altijd werkt. Soms zie je het wel meteen. De strik heeft geen Hamiltonkring: van links naar rechts en terug moet je twee keer door C.',sc:()=>graafBeeld(UX.strik,{kn:{2:ORANJE}})},
    {id:'gn-reiziger',t:'De handelsreiziger',p:'Een <b>handelsreiziger</b> zoekt de kortste Hamiltonkring. Bij vier steden zijn er 3 rondritten. ABCDA is 9 + 7 + 3 + 8 = 27. ABDCA is 9 + 5 + 3 + 4 = <b>21</b>. ACBDA is 4 + 7 + 5 + 8 = 24. Bij 10 steden zijn het er al 181.440.',sc:()=>routeBeeld(UX.reis,[0,1,3,2,0],{gew:true})}]},
  {n:'Kortste route',s:[
    {id:'gn-gewicht',t:'Takken met een getal',p:'Zet bij elke tak een getal: afstand, tijd of kosten. Dat heet het <b>gewicht</b>. De kortste route is de route met de kleinste som. Dat is niet altijd de route met de minste takken. Van A naar B is het rechtstreeks 7, maar via C maar 3 + 2 = <b>5</b>.',sc:()=>graafBeeld(UX.weg,{gew:true,tak:kl([1,2],BLAUW)})},
    {id:'gn-dijkstra',t:'Dijkstra: begin dichtbij',p:'Het algoritme van <b>Dijkstra</b> zet in elke knoop de kortste afstand die nu bekend is. Begin: A krijgt 0. De buren krijgen B 7 en C 3. De kleinste is C. Die is nu <b>vast</b>: elke andere route naar C begint met een langere tak.',sc:()=>dijkBeeld(0)},
    {id:'gn-bijwerken',t:'Buren bijwerken',p:'C is vast met 3. Kijk nu naar de buren van C. Naar B via C is 3 + 2 = 5. Er stond 7, dus <b>B wordt 5</b>. Naar D via C is 3 + 8 = <b>11</b>. Neem daarna weer de kleinste afstand die nog niet vast is: B.',sc:()=>dijkBeeld(1)},
    {id:'gn-aflezen',t:'Tot alles vast is',p:'Ga zo door. B is vast met 5. Via B is D 5 + 6 = 11, dat blijft dus 11. E wordt 5 + 12 = 17. Dan is D vast, en E wordt 11 + 4 = <b>15</b>. Loop terug vanaf E om de route te vinden. Hier zijn er zelfs twee even kort: ACBDE en ACDE.',sc:()=>dijkBeeld(4)}]},
  {n:'Bomen',s:[
    {id:'gn-boom',t:'Een boom',p:'Een <b>boom</b> is een samenhangende graaf zonder kring. Je kunt overal komen, maar er is maar één weg. Een boom met n knopen heeft altijd <b>n − 1 takken</b>. Hier: 6 knopen en 5 takken. Haal je er één weg, dan valt hij uit elkaar.',sc:()=>graafBeeld({p:UX.kabel.p,e:KU.tk.map(k=>UX.kabel.e[k])})},
    {id:'gn-kruskal',t:'Kruskal: goedkoopste eerst',p:'Je wilt alles zo goedkoop mogelijk verbinden: een <b>minimale opspannende boom</b>. <b>Kruskal</b> neemt steeds de goedkoopste tak die geen kring maakt. Hier: 2, 3, 4. Dan AE (5): die maakt een kring, dus overslaan. Daarna 6 en 7. Samen <b>22</b>.',sc:()=>graafBeeld(UX.kabel,{gew:true,tak:kl(KU.tk,BLAUW),stip:{5:1}})},
    {id:'gn-prim',t:'Prim: één boom laten groeien',p:'<b>Prim</b> begint bij één knoop, hier A. Neem steeds de goedkoopste tak van de boom naar een nieuwe knoop: AB (4), BE (2), AF (6), DE (7), CD (3). Een andere volgorde, maar dezelfde kosten: <b>22</b>. Je hoeft nooit op kringen te letten.',sc:()=>graafBeeld(UX.kabel,{gew:true,tak:kl(PU.tk.slice(0,3),BLAUW),kn:kl(PU.bin.slice(0,4),LICHT)})}]},
  {n:'Vlakke grafen',s:[
    {id:'gn-vlak',t:'Tekenen zonder kruisingen',p:'Een graaf is <b>vlak</b> als je hem kunt tekenen zonder dat takken elkaar kruisen. Het gaat om <b>kunnen</b>. Links kruisen twee takken van K₄. Rechts is het dezelfde graaf, maar nu zonder kruising. K₄ is dus vlak.',sc:()=>naastElkaar({p:[[60,60],[420,60],[420,400],[60,400]],e:alleParen(4)},{p:K4P,e:alleParen(4)},'K₄ met kruising','K₄ zonder')},
    {id:'gn-formule',t:'V − E + F = 2',p:'Een vlakke tekening verdeelt het papier in <b>gebieden</b>. De buitenkant telt ook mee. Hier zijn V = 5 knopen, E = 7 takken en F = 4 gebieden. 5 − 7 + 4 = <b>2</b>. Dat geldt voor elke samenhangende vlakke graaf. Dit is de <b>formule van Euler</b>.',sc:()=>graafBeeld(UX.vlak,{gebied:gebieden(UX.vlak)})},
    {id:'gn-grens',t:'Te veel takken',p:'Neem een <b>eenvoudige</b> graaf: hoogstens één tak tussen twee knopen en geen lussen. Is hij vlak en is V ≥ 3, dan is <b>E ≤ 3V − 6</b>. K₅ heeft V = 5 en E = 10, maar 3 · 5 − 6 = 9. Dus K₅ is <b>niet vlak</b>.',sc:()=>graafBeeld(volledig(5))},
    {id:'gn-k33',t:'Drie huizen, drie buizen',p:'Verbind drie huizen met water, gas en licht zonder kruising. Het lukt nooit. Deze graaf heet <b>K₃,₃</b>. V = 6 en E = 9. De regel E ≤ 3V − 6 = 12 helpt hier niet. Maar K₃,₃ heeft geen driehoeken. Dan geldt een strengere grens: E ≤ 2V − 4 = <b>8</b>. En 9 is te veel.',sc:()=>graafBeeld(tweeRijen(3,3),{extra:[['huis 1',80],['huis 2',240],['huis 3',400]].map(([t,x])=>T(x,48,t,{m:20,k:BRUIN})).join('')+[['water',80],['gas',240],['licht',400]].map(([t,x])=>T(x,406,t,{m:20,k:BRUIN})).join('')})}]},
  {n:'Kleuren',s:[
    {id:'gn-kleur',t:'Buren verschillend',p:'Geef elke knoop een kleur. Twee knopen met een tak ertussen krijgen <b>nooit dezelfde</b> kleur. Hoeveel kleuren heb je minstens nodig? Hier 3. ABC is een driehoek, dus met 2 kleuren lukt het niet.',sc:()=>kleurBeeld(UX.rooster,Object.fromEntries(kleur(UX.rooster).map((c,i)=>[i,c])))},
    {id:'gn-tijdvak',t:'Een rooster maken',p:'Vijf toetsen, A tot en met E. Een tak betekent: er is een leerling die beide toetsen doet. Die mogen dus niet tegelijk. Een kleur is een <b>tijdvak</b>. Drie kleuren, dus drie tijdvakken: A en D samen, B alleen en C en E samen.',sc:()=>kleurBeeld(UX.rooster,Object.fromEntries([1,2,3,1,3].map((c,i)=>[i,c])))},
    {id:'gn-twee',t:'Twee kleuren: geen oneven kring',p:'Loop een kring rond en kleur om en om: 1, 2, 1, 2. Bij een <b>even</b> aantal knopen klopt het. Bij een <b>oneven</b> aantal botsen de eerste en de laatste. Een graaf is met twee kleuren te kleuren als er <b>geen oneven kring</b> in zit, en anders niet.',sc:()=>naastElkaar({p:kring(6),e:Array.from({length:6},(_,i)=>[i,(i+1)%6])},{p:kring(5),e:Array.from({length:5},(_,i)=>[i,(i+1)%5])},'6 knopen: 2 kleuren','5 knopen: 3 kleuren',...[[1,2,1,2,1,2],[1,2,1,2,3]].map(c=>({kn:Object.fromEntries(c.map((k,i)=>[i,KLEUREN[k]])),sub:c})))},
    {id:'gn-vier',t:'De vierkleurenstelling',p:'Kleur een landkaart zo dat buurlanden verschillen. Elk land wordt een knoop, elke gezamenlijke grens een tak. Dat geeft een vlakke graaf. De <b>vierkleurenstelling</b> zegt: elke vlakke graaf kan met <b>hoogstens vier kleuren</b>. Het bewijs kwam in 1976, met hulp van een computer.',sc:()=>{const G=wielGraaf(5);return kleurBeeld(G,Object.fromEntries(kleur(G).map((c,i)=>[i,c])));}}]},
  {n:'Verdieping',s:[
    {id:'gn-matrix',t:'Een graaf als tabel',p:'Een computer slaat een graaf op als tabel: de <b>buurmatrix</b>. Een 1 betekent: er is een tak. Een 0 betekent: geen tak. De tabel is hier gelijk als je hem spiegelt, want AB is dezelfde tak als BA. Tel een rij op en je hebt de <b>graad</b>.',sc:()=>matrixBeeld(UX.intro)},
    {id:'gn-gericht',t:'Eenrichtingsverkeer',p:'In een <b>gerichte graaf</b> heeft elke tak een richting, zoals een eenrichtingsweg of een link naar een webpagina. Je telt dan twee graden: hoeveel pijlen gaan eruit en hoeveel komen erin? Uit A gaan er 2, in A komt er 1.',sc:()=>graafBeeld(UX.gericht,{pijlen:true,alt:'Gerichte graaf met pijlen van A naar B, B naar C, C naar D, D naar A en A naar C'})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'gn-f-som',t:'Takken dubbel tellen',p:'<b>Fout:</b> K₅ heeft 5 · 4 = 20 takken. Je telt elke tak bij allebei zijn knopen. Deel dus nog door 2.',sc:()=>foutBeeld('K₅: 5 · 4 = 20 takken','K₅: 5 · 4 : 2 = 10 takken')},
    {id:'gn-f-euler',t:'Euler en Hamilton door elkaar',p:'<b>Fout:</b> bij een Eulerwandeling mag je maar één keer in een knoop komen. Bij Euler gaat het om de <b>takken</b>. Knopen mag je vaker bezoeken.',sc:()=>foutBeeld('Euler: elke knoop één keer','Euler: elke tak één keer\nHamilton: elke knoop één keer')},
    {id:'gn-f-kort',t:'Steeds de kortste tak nemen',p:'<b>Fout:</b> loop steeds naar de dichtstbijzijnde buur. Zo let je niet op wat daarna komt. Vergelijk de <b>hele</b> afstand vanaf het begin.',sc:()=>foutBeeld('neem steeds de kortste tak','neem de knoop met de kleinste\nafstand vanaf het begin')},
    {id:'gn-f-grens',t:'De regel omdraaien',p:'<b>Fout:</b> E ≤ 3V − 6, dus de graaf is vlak. De regel werkt maar één kant op. K₃,₃ heeft 9 takken en 9 ≤ 12, en toch is hij niet vlak.',sc:()=>foutBeeld('E ≤ 3V − 6\ndus de graaf is vlak','E > 3V − 6\ndus de graaf is niet vlak')},
    {id:'gn-f-buiten',t:'De buitenkant vergeten',p:'<b>Fout:</b> een driehoek heeft 1 gebied. Bij V − E + F = 2 telt de buitenkant ook mee: 3 − 3 + <b>2</b> = 2.',sc:()=>foutBeeld('driehoek: F = 1\n3 − 3 + 1 = 1','driehoek: F = 2\n3 − 3 + 2 = 2')}]}
];

const LAB={id:'grafen-netwerken',titel:'Grafen en netwerken',LEVELS,startBeeld,startCap:'Grafen en netwerken',vb:`0 0 ${BR} ${HO}`,WALKS,HULP,renderVrij,
  leerpadNoot:'Bij sommige vragen tik je in het beeld. Je mag je antwoord ook typen.',
  uitlegInfo:['Waar is dit goed voor?','Grafen zitten in routeplanners, sociale netwerken, het internet, roosters en elektriciteitsnetten. Je hebt voor het eerste onderwerp geen voorkennis nodig.'],
  doelen:['Je kunt knopen, takken en graden aanwijzen en rekenen met de som van de graden.','Je kunt met de graden bepalen of er een Eulerwandeling of Eulerkring is en er een lopen.','Je kunt een Hamiltonpad of Hamiltonkring zoeken en de kortste rondrit bij een kleine graaf.','Je kunt de kortste route vinden met het algoritme van Dijkstra.','Je kunt een minimale opspannende boom maken met Kruskal of Prim.','Je kunt uitleggen wat een vlakke graaf is en rekenen met V − E + F = 2 en E ≤ 3V − 6.','Je kunt een graaf kleuren met zo min mogelijk kleuren en er een rooster mee maken.'],
  opRij:`<table><thead><tr><th>Wat</th><th>Regel</th></tr></thead><tbody>
    <tr><td>som van de graden</td><td>2 × aantal takken</td></tr>
    <tr><td>volledige graaf Kₙ</td><td>n(n − 1) : 2 takken</td></tr>
    <tr><td>Eulerkring</td><td>samenhangend, 0 oneven knopen</td></tr>
    <tr><td>Eulerwandeling</td><td>samenhangend, 2 oneven knopen: begin en eind</td></tr>
    <tr><td>Hamilton</td><td>elke knoop één keer; geen snelle regel</td></tr>
    <tr><td>Dijkstra</td><td>maak steeds de knoop met de kleinste afstand vast</td></tr>
    <tr><td>boom</td><td>n knopen, n − 1 takken, geen kring</td></tr>
    <tr><td>Kruskal</td><td>goedkoopste tak die geen kring maakt</td></tr>
    <tr><td>Prim</td><td>goedkoopste tak van de boom naar buiten</td></tr>
    <tr><td>vlak en samenhangend</td><td>V − E + F = 2</td></tr>
    <tr><td>vlak, eenvoudig, V ≥ 3</td><td>E ≤ 3V − 6</td></tr>
    <tr><td>twee kleuren genoeg</td><td>als er geen oneven kring is</td></tr></tbody></table>
    <p class="hand">Bij Dijkstra mogen de gewichten niet negatief zijn.</p>`};
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(speel&&e.target.closest('.uh-knop')){stopSpeel();const b=$('#wspeel');if(b)b.textContent='▶ Speel alles af';}});
