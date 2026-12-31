/* Warmte: de bewegende delen van het beeld (issue #2147). Zuivere functies: tijd en toestand erin, svg eruit, zodat bronnen/tests/warmtelab.test.mjs ze kan narekenen.
   Snelheden zijn voor het beeld gekozen: lucht in een kamer stroomt in het echt rustiger, straling onvoorstelbaar veel sneller. */
const INK='#16233b',WARM='#dc2626',KOUD='#2563eb',GRIJS='#64748b';
const f1=n=>Math.round(n*10)/10,mod=(x,m)=>(x%m+m)%m;
/** Kleur van koud (0, blauw) via licht naar warm (1, rood). */
export function luchtKleur(u){const t=Math.max(0,Math.min(1,u)),a=t<.5?[37,99,235]:[250,204,170],b=t<.5?[250,204,170]:[220,38,38],q=t<.5?t*2:t*2-1;return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*q)).join(',')})`;}

/* ---------- stroming: een kamer met een radiator ---------- */
export function kamerMaat(x,y,w,h,klein){const kx=x+w*(klein?.07:.12),ky=y+(klein?34:32),kw=w*(klein?.86:.76),kh=h-(klein?50:76);
  return {kx,ky,kw,kh,rad:{x:kx+kw*.035,b:kw*.15,h:kh*.32,y:ky+kh*.64}};}
/* De luchtkring: een afgeronde rechthoek, met de klok mee (links omhoog, langs het plafond, rechts omlaag). Lengte vooraf gemeten, zodat de lucht overal even snel gaat. */
function kring(M,laan){
  const in_=M.kh*(.07+laan*.085),A=M.kw/2-M.kw*.045-in_*.8,H=M.kh/2-in_,cx=M.kx+M.kw/2,cy=M.ky+M.kh/2,macht=v=>Math.sign(v)*Math.sqrt(Math.abs(v));
  const p=Array.from({length:121},(_,i)=>{const a=i/120*2*Math.PI;return [cx-A*macht(Math.cos(a)),cy-H*macht(Math.sin(a))];}),L=[0];
  for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  return {p,L,totaal:L.at(-1)};
}
const opKring=(K,d)=>{d=mod(d,K.totaal);let i=1;while(K.L[i]<d)i++;const u=(d-K.L[i-1])/(K.L[i]-K.L[i-1]||1);return [K.p[i-1][0]+(K.p[i][0]-K.p[i-1][0])*u,K.p[i-1][1]+(K.p[i][1]-K.p[i-1][1])*u];};
/** Luchtdeeltjes op tijd t. warm 1 = net langs de radiator, 0 = helemaal afgekoeld. */
export function luchtDeeltjes(x,y,w,h,t,klein){
  const M=kamerMaat(x,y,w,h,klein),uit=[],n=klein?13:20;
  for(let laan=0;laan<3;laan++){const K=kring(M,laan),v=(klein?16:42);
    for(let i=0;i<n;i++){const d=mod((i+laan/3)/n*K.totaal+v*t,K.totaal),u=d/K.totaal;   // u = 0 halverwege de linkerwand, 1 = weer terug
      const warm=u>.9?(u-.9)*6:u<.06?.6+u*6.6:Math.max(0,1-(u-.06)/.72);uit.push({x:opKring(K,d)[0],y:opKring(K,d)[1],warm});}}
  return uit;
}
export function kamer(x,y,w,h,klein){
  const M=kamerMaat(x,y,w,h,klein),R=M.rad,n=5;
  return `<rect x="${f1(M.kx)}" y="${f1(M.ky)}" width="${f1(M.kw)}" height="${f1(M.kh)}" fill="#fdf8f0" stroke="${INK}" stroke-width="2"/>`+
    `<rect x="${f1(M.kx+M.kw*.42)}" y="${f1(M.ky+M.kh*.24)}" width="${f1(M.kw*.2)}" height="${f1(M.kh*.34)}" fill="#dbeafe" stroke="${GRIJS}" stroke-width="1.5"/><path d="M${f1(M.kx+M.kw*.52)} ${f1(M.ky+M.kh*.24)}v${f1(M.kh*.34)}" stroke="${GRIJS}" stroke-width="1.5"/>`+
    `<rect x="${f1(R.x)}" y="${f1(R.y)}" width="${f1(R.b)}" height="${f1(R.h)}" rx="4" fill="#f87171" stroke="${INK}" stroke-width="1.5"/>${Array.from({length:n-1},(_,i)=>`<path d="M${f1(R.x+R.b*(i+1)/n)} ${f1(R.y+4)}v${f1(R.h-8)}" stroke="${INK}" stroke-width="1"/>`).join('')}`+
    (klein?'':`<text x="${f1(R.x)}" y="${f1(M.ky+M.kh+16)}" font-size="13" fill="${INK}" font-family="Atkinson Hyperlegible, sans-serif">radiator</text>`);
}
export const lucht=(x,y,w,h,t,klein)=>luchtDeeltjes(x,y,w,h,t,klein).map(p=>`<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${klein?3:5}" fill="${luchtKleur(p.warm)}" stroke="${INK}" stroke-width=".8"/>`).join('');

/* ---------- straling: van de zon tot in de huid ---------- */
export function stralingMaat(x,y,w,h){const cy=y+h/2;return {zon:x+w*.17,cy,van:x+w*.27,tot:x+w*.775,mens:x+w*.82};}
/** Hoe warm de zonkant van de persoon is, 0..1: loopt op zodra de straling aankomt. Begint na 9 s opnieuw. */
export const huid=t=>{const q=mod(t,9);return Math.min(1,Math.max(0,(q-1.6)/5));};
export function straling(x,y,w,h,t,klein){
  const M=stralingMaat(x,y,w,h),s=klein?.55:1,L=M.tot-M.van,front=Math.min(L,mod(t,9)/1.6*L),u=huid(t);let g='';
  for(const i of [-1,0,1]){let d='';for(let q=0;q<=front;q+=2)d+=`${q?'L':'M'}${f1(M.van+q)} ${f1(M.cy+i*20*s-5*s*Math.sin((q-t*70*s)/(9*s)))}`;
    if(front>2)g+=`<path d="${d}" fill="none" stroke="${WARM}" stroke-width="${f1(2.6*s)}"/>`;}
  const px=M.mens,b=11*s,id=`huid-${Math.round(x)}`;
  g+=`<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${u>.02?`rgb(${Math.round(147+73*u)},${Math.round(197-120*u)},${Math.round(253-190*u)})`:'#93c5fd'}"/><stop offset="${f1(.35+.45*u)}" stop-color="#93c5fd"/></linearGradient></defs>`;
  g+=`<circle cx="${f1(px)}" cy="${f1(M.cy-30*s)}" r="${f1(12*s)}" fill="${u>.5?'#fbc4a4':'#fde0c0'}" stroke="${INK}"/><rect x="${f1(px-b)}" y="${f1(M.cy-17*s)}" width="${f1(2*b)}" height="${f1(38*s)}" rx="${f1(6*s)}" fill="url(#${id})" stroke="${INK}"/><path d="M${f1(px-5*s)} ${f1(M.cy+21*s)}v${f1(24*s)}M${f1(px+5*s)} ${f1(M.cy+21*s)}v${f1(24*s)}" stroke="${INK}" stroke-width="${f1(5*s)}" stroke-linecap="round"/>`;
  if(!klein)g+=`<text x="${f1(px)}" y="${f1(M.cy+66)}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}" font-family="Atkinson Hyperlegible, sans-serif">${u<.05?'koel':u<.6?'warmer':'warm'}</text>`;
  return g;
}

/* ---------- isoleren: doorsnede van spouwmuur en raam ---------- */
const pijl=(x,y,l,d,k=WARM)=>`<path d="M${f1(x)} ${f1(y)}h${f1(l)}" stroke="${k}" stroke-width="${f1(d)}" opacity=".8"/><path d="M${f1(x+l-1)} ${f1(y-d*.9-2)}l${f1(d*.9+5)} ${f1(d*.9+2)}l${f1(-d*.9-5)} ${f1(d*.9+2)}z" fill="${WARM}" opacity=".9"/>`;
/** Lucht in een spouw: stroomt rond (los = true) of zit vast in kleine holtes. Geeft punten binnen b × h. */
export function spouwLucht(b,h,t,los,n=16){return Array.from({length:n},(_,i)=>{
  if(!los){const kol=2,x=(i%kol+.5)*b/kol,y=(Math.floor(i/kol)+.5)*h/Math.ceil(n/kol);return {x:x+1.5*Math.sin(t*5+i*2),y:y+1.5*Math.cos(t*4+i),warm:1-x/b};}
  const A=b/2-7,H=h/2-7,o=2*(2*H)+4*A,d=mod(i/n*o+t*26,o);   // omhoog langs de warme kant, omlaag langs de koude kant
  const [x,y]=d<2*H?[-A,H-d]:d<2*H+2*A?[-A+d-2*H,-H]:d<4*H+2*A?[A,-H+d-2*H-2*A]:[A-(d-4*H-2*A),H];
  return {x:b/2+x,y:h/2+y,warm:.5-x/(2*A)*.9};});}
export function doorsnede(soort,x,y,t,iso){
  const h=92,T=(tx,ty,s,m=13,v='')=>`<text x="${tx}" y="${ty}" font-size="${m}" fill="${INK}" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" ${v}>${s}</text>`;
  let g=`<rect x="${x}" y="${y}" width="248" height="${h}" fill="#fff" stroke="${GRIJS}"/><rect x="${x}" y="${y}" width="70" height="${h}" fill="#fee2e2"/><rect x="${x+178}" y="${y}" width="70" height="${h}" fill="#dbeafe"/>`,b=0,sx=0;
  if(soort==='muur'){sx=x+94;b=60;for(const q of [x+70,x+154])g+=`<rect x="${q}" y="${y}" width="24" height="${h}" fill="#d98b6a" stroke="${INK}"/>${[1,2,3].map(i=>`<path d="M${q} ${y+i*h/4}h24" stroke="${INK}" stroke-width=".8"/>`).join('')}`;
    if(iso)g+=`<rect x="${sx}" y="${y}" width="${b}" height="${h}" fill="#fde68a"/>${Array.from({length:7},(_,i)=>`<path d="M${sx} ${y+7+i*13}q15 -9 30 0t30 0" fill="none" stroke="#b98a1f" stroke-width="1.4"/>`).join('')}`;}
  else if(iso){sx=x+104;b=40;for(const q of [x+96,x+144])g+=`<rect x="${q}" y="${y}" width="8" height="${h}" fill="#bae6fd" stroke="${INK}"/>`;}
  else g+=`<rect x="${x+120}" y="${y}" width="8" height="${h}" fill="#bae6fd" stroke="${INK}"/>`;
  if(b)g+=spouwLucht(b,h,t,soort==='muur'&&!iso,soort==='muur'?16:12).map(p=>`<circle cx="${f1(sx+p.x)}" cy="${f1(y+p.y)}" r="4" fill="${luchtKleur(p.warm)}" stroke="${INK}" stroke-width=".8"/>`).join('');
  const d=iso?3:9;g+=pijl(x+8,y+h/2,34,9)+pijl(x+186,y+h/2,34,d);
  return g+T(x+124,y-7,soort==='muur'?(iso?'spouwmuur met isolatie':'spouwmuur zonder isolatie'):(iso?'dubbel glas':'enkel glas'),14,'font-weight="700"')+T(x+124,y+h+16,soort==='muur'?(iso?'lucht zit vast in de wol':'lucht stroomt rond en neemt warmte mee'):(iso?'stilstaande lucht remt de warmte':'alleen een dunne ruit'))+T(x+35,y+16,'binnen')+T(x+213,y+16,'buiten');
}

/* ---------- radiatorfolie: straling van de radiator kaatst terug ---------- */
/** Doorsnede van opzij, links buiten, rechts de kamer. aan = folie op de muur. */
export function folie(x,y,w,h,t,aan){
  const m=x+w*.24,mb=w*.15,r=x+w*.5,rb=w*.055,b=y+h-34,T=(tx,ty,s,a='middle',v='')=>`<text x="${f1(tx)}" y="${f1(ty)}" font-size="15" fill="${INK}" text-anchor="${a}" font-family="Atkinson Hyperlegible, sans-serif" ${v}>${s}</text>`;
  const golf=(x1,x2,yy,s,op=1)=>{const L=Math.abs(x2-x1),ri=Math.sign(x2-x1);let d='';for(let q=0;q<=L;q+=2)d+=`${q?'L':'M'}${f1(x1+ri*q)} ${f1(yy+4.5*Math.sin((q-t*60)/7))}`;return `<path d="${d}" fill="none" stroke="${WARM}" stroke-width="${s}" opacity="${op}"/><path d="M${f1(x2)} ${f1(yy)}l${-ri*10} -7v14z" fill="${WARM}" opacity="${op}"/>`;};
  let g=`<rect x="${f1(x+14)}" y="${f1(y+34)}" width="${f1(w-28)}" height="${f1(h-68)}" fill="#fdf8f0"/><rect x="${f1(x+14)}" y="${f1(y+34)}" width="${f1(m-x-14)}" height="${f1(h-68)}" fill="#dbeafe"/>`;
  g+=`<rect x="${f1(m)}" y="${f1(y+34)}" width="${f1(mb)}" height="${f1(h-68)}" fill="#d98b6a" stroke="${INK}" stroke-width="2"/>`+(aan?'':`<rect x="${f1(m+mb*.55)}" y="${f1(y+84)}" width="${f1(mb*.45)}" height="${f1(h-134)}" fill="${WARM}" opacity="${f1(.35+.1*Math.sin(t*2))}"/>`);
  g+=[1,2,3,4,5].map(i=>`<path d="M${f1(m)} ${f1(y+34+i*(h-68)/6)}h${f1(mb)}" stroke="${INK}" stroke-width=".8"/>`).join('');
  if(aan)g+=`<rect x="${f1(m+mb)}" y="${f1(y+74)}" width="6" height="${f1(h-116)}" fill="#e5e9ef" stroke="${INK}" stroke-width="1.2"/>`;
  g+=`<rect x="${f1(r)}" y="${f1(y+88)}" width="${f1(rb)}" height="${f1(h-150)}" rx="6" fill="#f87171" stroke="${INK}" stroke-width="2"/>`;
  const wand=m+mb+(aan?8:2);
  for(const i of [0,1,2]){const yy=y+112+i*46;g+=golf(r-4,wand,yy,3);if(aan)g+=golf(wand+2,r-6,yy+19,2.6,.8);g+=golf(r+rb+4,x+w*.8,yy,3);}
  const d=aan?4:12;g+=[0,1].map(i=>pijl(m-12,y+136+i*52,-54,d).replace(/<path d="M[^"]*z"[^>]*>/,'')).join('')+[0,1].map(i=>`<path d="M${f1(m-66-d)} ${f1(y+136+i*52)}l${f1(d+6)} ${f1(-d-3)}v${f1(2*d+6)}z" fill="${WARM}" opacity=".9"/>`).join('');
  return g+T(x+22+(m-x-14)/2-4,y+58,'buiten')+T(m+mb/2,y+28,'buitenmuur')+T(r+rb/2,y+76,'radiator')+T(x+w*.86,y+58,'kamer')+(aan?T(m+mb+12,y+62,'folie','start','font-weight="700"'):'')+T(x+w/2,b+22,aan?'De straling kaatst terug. Er lekt minder warmte weg.':'De muur neemt de straling op. Er lekt veel warmte weg.');
}

/* ---------- opwarmen: bellen en damp zodra het kookpunt is bereikt ---------- */
/** Bellen in een beker met middelpunt x en vloeistof van y = 190 tot 284. Ze ontstaan onderin en worden groter. */
export function bellen(x,t){return Array.from({length:14},(_,i)=>{const u=mod(t*.9+i*.618,1);return {x:x-40+80*mod(i*.7549+.1,1)+3*Math.sin(u*9+i),y:279-u*84,r:2+u*4.5};});}
export function koken(x,t){
  return bellen(x,t).map(b=>`<circle cx="${f1(b.x)}" cy="${f1(b.y)}" r="${f1(b.r)}" fill="#fff" fill-opacity=".75" stroke="${INK}" stroke-width="1"/>`).join('')+
    [-24,0,24].map((d,i)=>{const u=mod(t*.45+i/3,1);return `<path d="M${x+d} ${f1(184-u*50)}q7 -9 0 -18t0 -18" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" opacity="${f1(.9*(1-u)*Math.min(1,u*6))}"/>`;}).join('');
}

/* ---------- smelten en koken: hoeveel deeltjes zitten vast, zijn los of zijn gas? ---------- */
/** deel = 0..1: hoe ver de faseovergang is. Geeft {vast, los, gas}, samen n. */
export function verdeling(fase,deel,n){const q=Math.round(Math.max(0,Math.min(1,deel))*n);
  return fase==='vast'?{vast:n,los:0,gas:0}:fase==='smelten'?{vast:n-q,los:q,gas:0}:fase==='vloeibaar'?{vast:0,los:n,gas:0}:fase==='koken'?{vast:0,los:n-q,gas:q}:{vast:0,los:0,gas:n};}
/** Zet de toestand van elk deeltje: de bovenste komen het eerst los; bij koken verdwijnt telkens het hoogste deeltje als gas. */
export function verdeel(p,V){
  const telt=s=>p.filter(q=>q.st===s).length;
  if(p.some(q=>!q.st)||telt('gas')>V.gas||telt('vast')<V.vast)p.forEach((q,i)=>{q.x=q.hx;q.y=q.hy;q.st=i<V.vast?'vast':i<V.vast+V.los?'los':'gas';});
  while(telt('vast')>V.vast)[...p].reverse().find(q=>q.st==='vast').st='los';
  while(telt('gas')<V.gas){const q=p.filter(q=>q.st==='los').sort((a,b)=>a.y-b.y)[0];q.st='gas';q.vy=-1.5;}
  return p;
}
