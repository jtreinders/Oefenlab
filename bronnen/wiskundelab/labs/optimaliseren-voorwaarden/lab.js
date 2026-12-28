/* Optimaliseren met voorwaarden: lineair programmeren, klassieke ongelijkheden en de discriminant.
   Volgorde: rekenen · beelden · vragen per onderdeel · Vrij proberen · Uitleg. Grafieken met OefenGrafiek, figuren met WisBeeld.
   Een voorwaarde is [a, b, c, op]: ax + by ≤ c of ax + by ≥ c. Getest met: node --test bronnen/tests/optimaliseren-voorwaarden.test.mjs */
const GR=OefenGrafiek,WB=WisBeeld,{T,L,C}=WB,vak=WB.R,veelhoek=WB.V,BLAUW='#1d4fd8',LICHT='#e1edf9',ORANJE='#f4b03c',ROZE='#e39bc4',BRUIN='#8a5a00',ZACHT='#4f5a6e';

/* ---------- schrijven ---------- */
const hk=n=>n<0?`(${nl(n)})`:nl(n);
const plus=(n,t='')=>`${n<0?'−':'+'} ${Math.abs(n)===1&&t?'':nl(Math.abs(n))}${t}`;
const term=(k,v)=>(Math.abs(k)===1?'':nl(Math.abs(k)))+v;
const lin=(a,b)=>a?(a<0?'−':'')+term(a,'x')+(b?` ${b<0?'−':'+'} ${term(b,'y')}`:''):(b<0?'−':'')+term(b,'y');
const vw=([a,b,c,op='≤'])=>`${lin(a,b)} ${op} ${nl(c)}`;
const invul=(a,b,x,y)=>`${a===1?'':a===-1?'−':nl(a)+' · '}${hk(x)} ${b<0?'−':'+'} ${Math.abs(b)===1?'':nl(Math.abs(b))+' · '}${hk(y)}`;
const MACHT=['','x','x²','x³'];
const veelt=(...k)=>{let s='';k.forEach((c,i)=>{const g=k.length-1-i;if(!c)return;const t=g?term(c,MACHT[g]):nl(Math.abs(c));s+=s?` ${c<0?'−':'+'} ${t}`:(c<0?'−':'')+t;});return s||'0';};
const derde=(p,q)=>veelt(1,0,p,q);
const punt=p=>`(${nl(p[0])}; ${nl(p[1])})`.replace(/;/,Number.isInteger(p[0])&&Number.isInteger(p[1])?',':';');
// Bekende rekenfouten: nooit een melding bij het goede antwoord of twee keer dezelfde waarde.
const fouten=(goed,l)=>{const z=[goed];return l.filter(([w])=>Number.isFinite(w)&&!z.some(q=>Math.abs(q-w)<.011)&&z.push(w));};
// Keuzeopties: de eerste is goed, dubbele teksten vallen weg.
const opties=(goed,l)=>{const z=new Set([goed]);return hussel([{t:goed,ok:true},...l.filter(([t])=>!z.has(t)&&z.add(t)).map(([t,f])=>({t,ok:false,f}))]);};
// Elke soort vraag komt aan de beurt voordat er een terugkomt.
const beurt=l=>{let z=[];return ()=>{if(!z.length)z=hussel(l);return z.pop()();};};
const kwadraat=n=>Number.isInteger(Math.sqrt(n));

/* ---------- rekenen met een gebied ---------- */
const NUL=[[1,0,0,'≥'],[0,1,0,'≥']],EPS=1e-7;
const norm=([a,b,c,op])=>op==='≥'?[-a,-b,-c]:[a,b,c];
const waar=([a,b,c,op],x,y)=>op==='≥'?a*x+b*y>=c-EPS:a*x+b*y<=c+EPS;
const binnen=(con,x,y)=>con.every(k=>waar(k,x,y));
const snij=([a,b,c],[d,e,f])=>{const n=a*e-d*b;return Math.abs(n)<1e-9?null:[(c*e-f*b)/n+0,(a*f-d*c)/n+0].map(v=>Math.round(v*1e8)/1e8+0);};
function knip(p,[a,b,c]){const u=[];p.forEach((P,i)=>{const Q=p[(i+1)%p.length],f=a*P[0]+b*P[1]-c,g=a*Q[0]+b*Q[1]-c;if(f<=1e-9)u.push(P);if((f<-1e-9&&g>1e-9)||(f>1e-9&&g<-1e-9)){const t=f/(f-g);u.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t]);}});return u;}
const gebiedIn=(v,con)=>con.reduce((p,k)=>p.length?knip(p,norm(k)):p,[[v.x0,v.y0],[v.x1,v.y0],[v.x1,v.y1],[v.x0,v.y1]]);
function hoeken(con){const u=[];con.forEach((k,i)=>con.slice(i+1).forEach(m=>{const p=snij(k,m);if(p&&binnen(con,...p)&&!u.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<1e-6))u.push(p);}));return u.sort((p,q)=>p[0]-q[0]||q[1]-p[1]);}
/* Het beste van Z = ax + by. soort: leeg · onbegrensd · punt · zijde. doel: 1 = grootste, −1 = kleinste. */
function optimum(con,[a,b],doel=1){
  const best=M=>{const p=gebiedIn({x0:-M,x1:M,y0:-M,y1:M},con);return p.length?Math.max(...p.map(([x,y])=>doel*(a*x+b*y))):null;},w=best(1000);
  if(w===null)return {soort:'leeg',punten:[]};if(best(2000)>w+.5)return {soort:'onbegrensd',punten:[]};
  const far=gebiedIn({x0:-1000,x1:1000,y0:-1000,y1:1000},con).some(([x,y])=>Math.max(Math.abs(x),Math.abs(y))>999&&Math.abs(doel*(a*x+b*y)-w)<1e-6),p=hoeken(con).filter(([x,y])=>Math.abs(doel*(a*x+b*y)-w)<1e-6);
  return {soort:p.length>1||far?'zijde':'punt',w:doel*w,punten:p};
}

/* ---------- beelden (560 breed, 520 hoog) ---------- */
const beeld=(svg,alt)=>({svg,alt,vb:'0 0 560 520'});
const lijnstuk=([a,b,c],v)=>{const p=[],op=(x,y)=>{if(x>=v.x0-1e-9&&x<=v.x1+1e-9&&y>=v.y0-1e-9&&y<=v.y1+1e-9&&!p.some(q=>Math.hypot(q[0]-x,q[1]-y)<1e-6))p.push([x,y]);};
  if(b){op(v.x0,(c-a*v.x0)/b);op(v.x1,(c-a*v.x1)/b);}if(a){op((c-b*v.y0)/a,v.y0);op((c-b*v.y1)/a,v.y1);}return p.length>1?p.slice(0,2):null;};
const kwadrant=(X,Y)=>{const x1=Math.ceil(X*1.14+.4),y1=Math.ceil(Y*1.14+.4);return {x0:-.07*x1,x1,y0:-.07*y1,y1};};
const nummer=(x,y,i)=>C(x,y,13,{k:'#fff',r:BLAUW,d:2.5})+`<text x="${x.toFixed(1)}" y="${(y+6).toFixed(1)}" font-size="17" font-weight="700" text-anchor="middle" fill="${BLAUW}">${i}</text>`;
/* Assenstelsel met grenslijnen, gebied en isolijnen. con: voorwaarden (lijnen met een nummer); assen: x ≥ 0 en y ≥ 0 doen mee; vul: gebied kleuren;
   iso: [{z:[a,b,c], dun}]; punten: [{x,y,t}]; kaal: zonder getallen; roosterpunten: gehele punten in het gebied; tekst: regels rechtsboven. */
function vlak(v,{con=[],assen=true,vul,iso=[],punten=[],handles,kaal,roosterpunten,tekst=[],alt,extra=''}={}){
  const seg=[];con.forEach(k=>{const p=lijnstuk(k,v);if(p)seg.push({x1:p[0][0],y1:p[0][1],x2:p[1][0],y2:p[1][1],cls:'ov-grens'});});
  iso.forEach(({z,dun})=>{const p=lijnstuk(z,v);if(p)seg.push({x1:p[0][0],y1:p[0][1],x2:p[1][0],y2:p[1][1],cls:dun?'ov-isodun':'ov-iso'});});
  const g=GR.grafiek({v,segment:seg,punten:punten.map(p=>({cls:'top',...p})),handles,alt});let s=g.svg;
  if(kaal)s=s.replace(/<text[^>]*class="g-num"[^>]*>[^<]*<\/text>/g,'').replace(/<line class="g-grid"[^>]*>/g,'');
  const alle=assen?[...con,...NUL]:con;
  if(vul){const p=gebiedIn(v,alle);if(p.length>2)s=s.replace('</defs>',`</defs><polygon points="${p.map(([x,y])=>`${GR.X(v,x).toFixed(1)},${GR.Y(v,y).toFixed(1)}`).join(' ')}" fill="#cfe0f7"/>`);}
  if(roosterpunten){let r='';for(let x=0;x<=v.x1;x++)for(let y=0;y<=v.y1;y++)if(binnen(alle,x,y))r+=C(GR.X(v,x),GR.Y(v,y),4.5,{k:'#fff',r:BLAUW,d:2});s=s.replace('<circle class="g-pt',r+'<circle class="g-pt');if(!s.includes(r))s+=r;}
  /* Het nummer bij een lijn komt op de plek die het verst van alle punten en andere nummers ligt. */
  const bezet=[...punten,...(handles||[])].map(p=>[GR.X(v,p.x),GR.Y(v,p.y)]);
  if(con.length>1)con.forEach((k,i)=>{const p=lijnstuk(k,v);if(!p)return;let best=null;for(const u of [.1,.2,.3,.4,.5,.6,.7,.8,.9]){const x=GR.X(v,p[0][0]+(p[1][0]-p[0][0])*u),y=GR.Y(v,p[0][1]+(p[1][1]-p[0][1])*u),d=Math.min(400,...bezet.map(q=>Math.hypot(q[0]-x,q[1]-y)));if(y>24&&x>GR.X(v,0)+34&&y<GR.Y(v,0)-34&&(!best||d>best[2]))best=[x,y,d];}if(best){s+=nummer(best[0],best[1],i+1);bezet.push(best);}});
  tekst.forEach((t,i)=>s+=T(534,44+i*28,t,{m:19,a:'end',k:/^Z/.test(t)?BRUIN:INKT_}));
  return {...g,svg:s+extra,alt:alt||g.alt};
}
const INKT_='#16233b';
const regels=con=>con.length>1?con.map((k,i)=>`${i+1}: ${vw(k)}`):con.map(vw);
/* Rekenregels onder elkaar, elk in een vak. */
function bord(l,alt){
  const n=l.length,h=Math.min(84,440/n),y0=260-n*h/2;
  return beeld(l.map((r,i)=>{const [t,k]=Array.isArray(r)?r:[r],m=Math.min(28,860/String(t).length);return vak(24,y0+i*h+5,512,h-10,{k:k||'#fff',d:k?3:1.6})+`<text x="280" y="${(y0+(i+.5)*h+m*.35).toFixed(1)}" font-size="${m.toFixed(1)}" font-weight="700" text-anchor="middle" fill="${INKT_}">${esc(t)}</text>`;}).join(''),alt||l.map(r=>Array.isArray(r)?r[0]:r).join('; '));
}
/* Hoeveel gaat er in één stuk: rijen met blokjes. onder: tekstregel eronder. */
function blokken(rijen,wat,onder,alt){
  const mx=Math.max(...rijen.map(r=>r[1])),b=Math.min(40,350/mx);
  return beeld(T(28,70,'per stuk nodig of geleverd',{m:20,a:'start',k:ZACHT})+rijen.map(([naam,n],i)=>{const y=120+i*120;return T(28,y+38,naam,{m:24,a:'start'})+Array.from({length:n},(_,j)=>vak(180+j*b,y+8,b-4,44,{k:i?2:1,d:1.8})).join('')+T(180,y+80,`${n} ${wat}`,{m:19,a:'start',k:ZACHT});}).join('')+(onder?vak(60,390,440,70,{k:LICHT,d:2.5})+T(280,434,onder,{m:Math.min(28,640/onder.length)}):T(280,434,'samen: ?',{m:26,k:ZACHT})),alt||`${rijen.map(r=>`${r[0]}: ${r[1]} ${wat}`).join('; ')}${onder?`. Samen: ${onder}`:''}`);
}
/* Tabel als beeld: rijen [kop, cel, …]. */
function tabelBeeld(rijen,titel){
  const n=rijen[0].length-1,b=Math.min(86,360/n),x0=170;return beeld(T(280,96,titel,{m:22,k:BLAUW})+rijen.map((r,i)=>T(x0-14,196+i*92,r[0],{m:21,a:'end'})+r.slice(1).map((c,j)=>vak(x0+j*b,160+i*92,b,60,{k:i?'#fff':LICHT,d:1.8})+T(x0+(j+.5)*b,198+i*92,c,{m:24})).join('')).join(''),`${titel}. ${rijen.map(r=>r.join(' ')).join('; ')}`);
}
/* Halve cirkel op a + b: de straal is het rekenkundig gemiddelde, de hoogte het meetkundig. toonR en toonH: getallen erbij. */
function halveCirkel(a,b,{toonR,toonH,handle,alt}={}){
  const s=a+b,B=440,x0=60,y0=366,px=x0+B*a/s,h=B*Math.sqrt(a*b)/s,rg=s/2,mg=Math.sqrt(a*b),links=px>395||(px>165&&px<=280),w=x=>nl(r2(x));
  let o=WB.punt(280,y0,B/2,0,180,{k:'#f6f9fe',d:2.5})+L(x0,y0,px,y0,{k:BLAUW,d:9})+L(px,y0,x0+B,y0,{k:ORANJE,d:9})+L(280,y0,280,y0-B/2,{k:BLAUW,d:3,s:1})+(h>1?L(px,y0,px,y0-h,{k:BRUIN,d:5}):'')+C(280,y0,4,{k:INKT_});
  o+=T((x0+px)/2,y0+36,`a = ${w(a)}`,{m:20,k:BLAUW,a:a/s<.12?'start':'middle'})+T((px+x0+B)/2,y0+(a/s<.2||b/s<.2?64:36),`b = ${w(b)}`,{m:20,k:BRUIN,a:b/s<.12?'end':'middle'});
  o+=T(280,y0-B/2-14,toonR?`(a + b) : 2 = ${w(rg)}`:'straal: ?',{m:22,k:BLAUW})+(h>40?['√(ab)',toonH?`${Math.abs(mg-r2(mg))<1e-9?'=':'≈'} ${w(mg)}`:'= ?'].map((t,i)=>T(px+(links?-14:14),y0-Math.min(h*.45,90)-10+i*26,t,{m:20,k:BRUIN,a:links?'end':'start'})).join(''):T(280,y0+100,toonH?`hoogte √(ab) ${Math.abs(mg-r2(mg))<1e-9?'=':'≈'} ${w(mg)}`:'hoogte: ?',{m:20,k:BRUIN}));
  if(handle)o+=`<circle class="handle" data-k="a" cx="${px.toFixed(1)}" cy="${y0}" r="15" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="${s}" aria-valuenow="${a}" aria-valuetext="a is ${w(a)}, b is ${w(b)}" aria-label="Punt tussen a en b. Verplaats met de pijltjes links en rechts."/>`;
  return {...beeld(o,alt||`Halve cirkel op een lijn die verdeeld is in a = ${w(a)} en b = ${w(b)}${toonR?`. De straal is ${w(rg)}`:''}${toonH?`, de hoogte bij het verdeelpunt is ${w(mg)}`:''}`),venster:{x0:0,x1:s,y0:-1,y1:1},omzet:sx=>[(sx-x0)/B*s,0]};
}
/* Rechthoeken op schaal naast elkaar: [breedte, hoogte, tekst]. */
function rechthoeken(l,{kop='',muur,alt}={}){
  const tot=l.reduce((s,r)=>s+r[0],0),mh=Math.max(...l.map(r=>r[1])),S=Math.min((520-(l.length-1)*26)/tot,300/mh);let x=280-(tot*S+(l.length-1)*26)/2,s=kop?T(280,60,kop,{m:22,k:BLAUW}):'';
  l.forEach(([b,h,t,k])=>{const y=muur?100:400-h*S;s+=vak(x,y,b*S,h*S,{k:k||1,d:3});if(muur)s+=vak(20,84,520,16,{k:'grijs'})+T(280,80,'muur',{m:18,k:ZACHT});String(t||'').split('\n').forEach((q,i)=>s+=T(x+b*S/2,(muur?y+h*S+30:430)+i*26,q,{m:18}));x+=b*S+26;});
  return beeld(s,alt||`${kop}. Rechthoeken: ${l.map(r=>String(r[2]).replace(/\n/g,' ')).join('; ')}`);
}
/* Cirkel x² + y² = r² met de lijn ax + by = c en de pijl naar het raakpunt. */
function cirkelLijn(r,a,b,c,{lijn,raak,alt}={}){
  const m=r*1.55,v={x0:-m*498/468,x1:m*498/468,y0:-m,y1:m},g=GR.grafiek({v,f:[{f:x=>Math.sqrt(r*r-x*x),van:-r,tot:r},{f:x=>-Math.sqrt(r*r-x*x),van:-r,tot:r}],
    segment:[...(lijn?(p=>p?[{x1:p[0][0],y1:p[0][1],x2:p[1][0],y2:p[1][1],cls:'ov-iso'}]:[])(lijnstuk([a,b,c],v)):[]),...(raak?[{x1:0,y1:0,x2:a*c/(a*a+b*b),y2:b*c/(a*a+b*b),cls:'g-seg'}]:[])],
    punten:raak?[{x:a*c/(a*a+b*b),y:b*c/(a*a+b*b),t:punt([r2(a*c/(a*a+b*b)),r2(b*c/(a*a+b*b))]),cls:'top'}]:[],alt:alt||`De cirkel x² + y² = ${nl(r*r)}${lijn?` met de lijn ${lin(a,b)} = ${nl(c)}${raak?', die de cirkel raakt':''}`:''}`});return g;
}
function driehoek(a,b,c,alt){ // zijden a en b onder een scharnier, c getekend als hij bekend is
  const S=Math.min(440/(a+b),220/Math.min(a,b)*.8,440/(c||b)),x=(c*c+b*b-a*a)/(2*c),h=Math.sqrt(Math.max(0,b*b-x*x)),y0=380,x0=280-c*S/2,A=[x0,y0],B=[x0+c*S,y0],P=[x0+x*S,y0-h*S];
  return beeld(veelhoek([A,B,P],{k:LICHT,d:3})+T((A[0]+P[0])/2-14,(A[1]+P[1])/2-8,nl(b),{m:24,k:BLAUW,a:'end'})+T((B[0]+P[0])/2+14,(B[1]+P[1])/2-8,nl(a),{m:24,k:BLAUW,a:'start'})+T(280,y0+38,alt?'?':nl(c),{m:24,k:BRUIN}),alt||`Driehoek met zijden ${a}, ${b} en ${nl(c)}`);
}
/* Oplossingen van x³ + px + q = 0: verschillende reële, met hoe vaak ze tellen. */
const Dder=(p,q)=>-4*p**3-27*q*q;
function derdeOpl(p,q){
  const D=Dder(p,q);if(Math.abs(D)<1e-6){if(Math.abs(p)<1e-9)return [{x:0,m:3}];const k=Math.cbrt(q/2);return [{x:k,m:2},{x:-2*k+0,m:1}].sort((a,b)=>a.x-b.x);}
  const f=x=>x**3+p*x+q,R=2+Math.abs(p)+Math.abs(q),k=p<0?Math.sqrt(-p/3):0,g=k?[-R,-k,k,R]:[-R,R],u=[];
  for(let i=1;i<g.length;i++){let a=g[i-1],b=g[i];if(f(a)*f(b)>0)continue;const op=f(a)<0;for(let j=0;j<80;j++){const m=(a+b)/2;if((f(m)<0)===op)a=m;else b=m;}u.push({x:(a+b)/2,m:1});}return u;
}
function derdeBeeld(p,q,{punten=true,alt,toppen}={}){
  const k=p<0?Math.sqrt(-p/3):0,u=derdeOpl(p,q),X=Math.max(3,...u.map(o=>Math.abs(o.x)+1),2*k+1),Y=Math.max(6,Math.abs(q)+2*k**3+3);
  return GR.grafiek({v:{x0:-Math.ceil(X),x1:Math.ceil(X),y0:-Math.ceil(Y),y1:Math.ceil(Y)},f:[{f:x=>x**3+p*x+q}],punten:[...(punten?u.map(o=>({x:o.x,y:0,cls:'top'})):[]),...(toppen&&k?[{x:-k,y:2*k**3+q,t:`top ${nl(r2(2*k**3+q))}`,cls:''},{x:k,y:-2*k**3+q,t:`dal ${nl(r2(-2*k**3+q))}`,cls:'',plaats:'onder'}]:[])],
    alt:alt||`Grafiek van y = ${derde(p,q)}. Hij heeft ${u.length} ${u.length===1?'punt':'punten'} op de x-as`});
}
const leeg=(X,Y,alt)=>GR.grafiek({v:{x0:-X,x1:X,y0:-Y,y1:Y},leeg:'De grafiek verschijnt als je klaar bent.',alt:alt||'Leeg assenstelsel'});

/* ---------- Oefenen ----------
   chk = de gegevens van de vraag, alleen voor de test. */
// Verhalen: x en y met een prijs per stuk en een totaal. le = hoogstens, ge = minstens.
const HOOG=[
  {x:'taarten',y:'cakes',X:'taart',Y:'cake',wat:'eieren',wie:'Een bakker maakt x taarten en y cakes.',per:(a,b)=>`In een taart gaan ${a} eieren, in een cake ${b}.`,tot:c=>kies([`Hij heeft ${c} eieren.`,`Hij gebruikt hoogstens ${c} eieren.`,`Hij gebruikt niet meer dan ${c} eieren.`])},
  {x:'stoelen',y:'tafels',X:'stoel',Y:'tafel',wat:'uur werk',wie:'Een timmerman maakt x stoelen en y tafels.',per:(a,b)=>`Een stoel kost ${a} uur werk, een tafel ${b} uur.`,tot:c=>kies([`Er is hoogstens ${c} uur.`,`Er is niet meer dan ${c} uur.`,`Er is maximaal ${c} uur.`])},
  {x:'truien',y:'sjaals',X:'trui',Y:'sjaal',wat:'bollen wol',wie:'Je breit x truien en y sjaals.',per:(a,b)=>`Voor een trui heb je ${a} bollen wol nodig, voor een sjaal ${b}.`,tot:c=>kies([`Je hebt ${c} bollen wol.`,`Je gebruikt hoogstens ${c} bollen.`])},
  {x:'kisten',y:'vaten',X:'kist',Y:'vat',wat:'kg',wie:'In een lift staan x kisten en y vaten.',per:(a,b)=>`Een kist weegt ${a} kg, een vat ${b} kg.`,tot:c=>kies([`De lift draagt hoogstens ${c} kg.`,`Samen mogen ze niet meer dan ${c} kg wegen.`])}];
const LAAG=[
  {x:'busjes',y:'bussen',X:'busje',Y:'bus',wat:'plaatsen',op:true,wie:'Een school huurt x busjes en y bussen.',per:(a,b)=>`In een busje is plaats voor ${a} leerlingen, in een bus voor ${b}.`,tot:c=>kies([`Er moeten minstens ${c} leerlingen mee.`,`Er moet plaats zijn voor ten minste ${c} leerlingen.`])},
  {x:'repen',y:'shakes',X:'reep',Y:'shake',wat:'gram eiwit',wie:'Een sporter neemt x repen en y shakes.',per:(a,b)=>`In een reep zit ${a} gram eiwit, in een shake ${b} gram.`,tot:c=>kies([`Hij wil minstens ${c} gram eiwit.`,`Hij wil niet minder dan ${c} gram eiwit.`])},
  {x:'kaarten',y:'posters',X:'kaart',Y:'poster',wat:'euro',wie:'Een klas verkoopt x kaarten en y posters.',per:(a,b)=>`Een kaart levert ${a} euro op, een poster ${b} euro.`,tot:c=>kies([`De klas wil minstens ${c} euro ophalen.`,`De opbrengst moet ten minste ${c} euro zijn.`])}];
const paarAB=(lo,hi)=>{let a,b;do{a=rnd(lo,hi);b=rnd(lo,hi);}while(a===b);return [a,b];};
function vVoorwaarde(){
  const ge=Math.random()<.45,v=kies(ge?LAAG:HOOG),[a,b]=v.op?[rnd(3,5),rnd(6,9)]:paarAB(2,9),s=rnd(2,4),t=rnd(2,4)+(Math.random()<.5?1:0),op=ge?'≥':'≤',om=ge?'≤':'≥';let c;do c=(a+b)*rnd(3,6)+rnd(-3,6);while(c===a*s+b*t);
  return {chk:{soort:'voorwaarde',a,b,c,op},tag:'verhaal → ongelijkheid',ask:`${v.wie} ${v.per(a,b)} ${v.tot(c)}`,big:'Welke ongelijkheid hoort erbij?',cap:['Van verhaal naar som','Elk blokje is 1. Tel per soort.'],
    scene:f=>blokken([[`1 ${v.X}`,a],[`1 ${v.Y}`,b]],v.wat,f>=2?vw([a,b,c,op]):''),
    steps:[{t:`Neem ${s} ${v.x} en ${t} ${v.y}. Hoeveel ${v.wat} is dat samen?`,tussen:true,type:'getal',hint:'Reken eerst per soort. Tel dan op.',velden:[{l:'samen',a:a*s+b*t}],diag:fouten(a*s+b*t,[[a+b,`Dat is voor 1 ${v.X} en 1 ${v.Y}.`],[(a+b)*(s+t),'Reken de twee soorten apart uit.'],[a*t+b*s,`Je hebt de aantallen omgewisseld. Er zijn ${s} ${v.x}.`]]),tip:`${s} ${v.x}: ${s} · ${a}. ${t} ${v.y}: ${t} · ${b}.`,uit:`${a} · ${s} + ${b} · ${t} = ${a*s+b*t}. Met letters: ${lin(a,b)}.`},
      {t:'Kies de ongelijkheid',type:'keuze',hint:`Is ${c} het meeste dat mag, of het minste dat nodig is?`,opts:opties(vw([a,b,c,op]),[[vw([a,b,c,om]),ge?`Hier staat dat het hoogstens ${c} is. Het moet minstens ${c} zijn.`:`Hier staat dat het minstens ${c} is. Het mag niet meer dan ${c} zijn.`],[vw([b,a,c,op]),`x is het aantal ${v.x}. Eén ${v.X} telt voor ${a}, niet voor ${b}.`],[`x + y ${op} ${c}`,`Hier tel je alleen de aantallen. Eén ${v.X} telt voor ${a}.`]]),uit:`x ${v.x} geven ${lin(a,0)}, y ${v.y} geven ${lin(0,b)}. ${ge?'Minstens':'Hoogstens'} betekent ${op}.`}],
    res:`${v.x} en ${v.y}: ${vw([a,b,c,op])}`};
}
function vVerhouding(){
  const k=rnd(2,5),n=rnd(2,6),v=kies([['katten','honden','In een asiel zijn x katten en y honden.'],['jongens','meisjes','In een koor zitten x jongens en y meisjes.'],['appels','peren','In een mand liggen x appels en y peren.'],['auto’s','fietsen','Op een plein staan x auto’s en y fietsen.']]),soort=kies(['keer','keer','keerOm','meer','minder']);
  const Z={keer:{z:`Er zijn minstens ${k} keer zoveel ${v[1]} als ${v[0]}.`,w:n*k,h:`minstens hoeveel ${v[1]}`,g:`y ≥ ${k}x`,o:[[`x ≥ ${k}y`,`Dit zegt dat er ${k} keer zoveel ${v[0]} zijn. Test x = ${n}, y = ${n*k}.`],[`y ≤ ${k}x`,'Dit is hoogstens, niet minstens.'],[`y ≥ x + ${k}`,`${k} keer zoveel is niet ${k} erbij.`]],u:`Bij x = ${n} moet y minstens ${n*k} zijn. y is dus minstens ${k} keer x.`},
    keerOm:{z:`Er zijn hoogstens ${k} keer zoveel ${v[1]} als ${v[0]}.`,w:n*k,h:`hoogstens hoeveel ${v[1]}`,g:`y ≤ ${k}x`,o:[[`x ≤ ${k}y`,`Dit gaat over ${k} keer zoveel ${v[0]}. Test x = ${n}, y = ${n*k+1}: dat mag niet.`],[`y ≥ ${k}x`,'Dit is minstens, niet hoogstens.'],[`y ≤ x + ${k}`,`${k} keer zoveel is niet ${k} erbij.`]],u:`Bij x = ${n} mag y hoogstens ${n*k} zijn. y is dus hoogstens ${k} keer x.`},
    meer:{z:`Er zijn minstens ${k} ${v[1]} meer dan ${v[0]}.`,w:n+k,h:`minstens hoeveel ${v[1]}`,g:`y ≥ x + ${k}`,o:[[`x ≥ y + ${k}`,`Dit zegt dat er meer ${v[0]} zijn.`],[`y ≥ ${k}x`,`${k} meer is niet ${k} keer zoveel.`],[`y ≤ x + ${k}`,'Dit is hoogstens, niet minstens.']],u:`Bij x = ${n} is y minstens ${n} + ${k} = ${n+k}.`},
    minder:{z:`Er zijn hoogstens ${k} ${v[1]} meer dan ${v[0]}.`,w:n+k,h:`hoogstens hoeveel ${v[1]}`,g:`y ≤ x + ${k}`,o:[[`x ≤ y + ${k}`,`Dit gaat over hoeveel ${v[0]} er meer zijn.`],[`y ≤ ${k}x`,`${k} meer is niet ${k} keer zoveel.`],[`y ≥ x + ${k}`,'Dit is minstens, niet hoogstens.']],u:`Bij x = ${n} is y hoogstens ${n} + ${k} = ${n+k}.`}}[soort];
  const t=[1,2,3,4,5],W=x=>soort.startsWith('keer')?k*x:x+k,wo=soort==='keer'||soort==='meer'?'minstens y':'hoogstens y';
  return {chk:{soort:'verhouding',s:soort,k},tag:'twee aantallen vergelijken',ask:`${v[2]} ${Z.z}`,big:'Welke ongelijkheid hoort erbij?',cap:['Eerst met getallen','Kies een x en bedenk welke y past.'],
    scene:f=>tabelBeeld([['x',...t],[wo,...t.map(x=>f>=2?W(x):f===1&&x===n?W(x):'?')]],`${v[0]} en ${v[1]}`),
    steps:[{t:`Stel er zijn ${n} ${v[0]}. ${Z.h[0].toUpperCase()+Z.h.slice(1)} zijn er dan?`,tussen:true,type:'getal',hint:soort.startsWith('keer')?'Keer zoveel: vermenigvuldig.':'Meer dan: tel op.',velden:[{l:v[1],a:Z.w}],diag:fouten(Z.w,[[soort.startsWith('keer')?n+k:n*k,soort.startsWith('keer')?`${k} keer zoveel is niet ${k} erbij.`:`${k} meer is niet ${k} keer zoveel.`],[Math.abs(n-k),`Van de ${v[1]} zijn er meer.`],[n/k,`Van de ${v[1]} zijn er meer, niet minder.`]]),tip:`Begin met ${n}.`,uit:Z.u},
      {t:'Kies de ongelijkheid',type:'keuze',hint:'Test elke mogelijkheid met jouw getallen.',opts:opties(Z.g,Z.o),uit:Z.u}],res:`${Z.z} ${Z.g}`};
}
const heel=(lo,hi)=>rnd(lo,hi);
function vVoldoet(){
  const doel=kies(['ja','ja','een','twee','geen']);let k1,k2,x,y,o1,o2;
  do{const [a,b]=paarAB(1,5),[d,e]=paarAB(1,5);k1=[a,b,heel(8,30),'≤'];k2=[d,e,heel(8,30),kies(['≤','≥'])];x=rnd(1,7);y=rnd(1,7);o1=waar(k1,x,y);o2=waar(k2,x,y);}while((o1?(o2?'ja':'twee'):(o2?'een':'geen'))!==doel||k1[0]*k2[1]===k1[1]*k2[0]||Math.abs(k1[0]*x+k1[1]*y-k1[2])>12||Math.abs(k2[0]*x+k2[1]*y-k2[2])>12);
  const w1=k1[0]*x+k1[1]*y,w2=k2[0]*x+k2[1]*y,N=['Ja','Nee, de eerste klopt niet','Nee, de tweede klopt niet','Nee, allebei kloppen ze niet'],g={ja:0,een:1,twee:2,geen:3}[doel],v=kwadrant(Math.max(x,8),Math.max(y,8));
  const zin=(k,w)=>`${w} ${k[3]} ${k[2]} is ${waar(k,x,y)?'waar':'niet waar'}`;
  return {chk:{soort:'voldoet',k1,k2,x,y},tag:'voorwaarden controleren',ask:'Een combinatie is alleen toegestaan als hij aan alle voorwaarden voldoet.',big:`${vw(k1)} en ${vw(k2)}. Mag x = ${x}, y = ${y}?`,cap:['Invullen','Vul x en y in elke voorwaarde in.'],
    scene:f=>f>=2?vlak(v,{con:[k1,k2],vul:true,punten:[{x,y,t:`(${x}, ${y})`}],tekst:regels([k1,k2])}):vlak(v,{punten:[{x,y,t:`(${x}, ${y})`}],alt:`Assenstelsel met het punt (${x}, ${y})`}),
    steps:[{t:'Vul x en y in',tussen:true,type:'getal',hint:`Vervang x door ${x} en y door ${y}.`,velden:[{l:`${lin(k1[0],k1[1])} =`,a:w1},{l:`${lin(k2[0],k2[1])} =`,a:w2}],diagFn:w=>w[0]===k1[0]*y+k1[1]*x&&w[0]!==w1?'Je hebt x en y omgewisseld.':'',tip:`Eerste: ${invul(k1[0],k1[1],x,y)}.`,uit:`${invul(k1[0],k1[1],x,y)} = ${w1} en ${invul(k2[0],k2[1],x,y)} = ${w2}.`},
      {t:'Mag deze combinatie?',type:'keuze',hint:'Bij ≤ en ≥ mag het ook precies gelijk zijn.',opts:N.map((t,i)=>({t,ok:i===g,f:i===g?undefined:`Kijk: ${zin(k1,w1)} en ${zin(k2,w2)}.`})),uit:`${zin(k1,w1)}. ${zin(k2,w2)}.`}],res:`(${x}, ${y}) bij ${vw(k1)} en ${vw(k2)}: ${N[g].toLowerCase()}`};
}
function vStelsel(){
  const v=kies(HOOG),[a,b]=paarAB(2,9),c=(a+b)*rnd(3,6),n=vw([a,b,c]);
  return {chk:{soort:'stelsel',a,b,c},tag:'alle voorwaarden',ask:`${v.wie} ${v.per(a,b)} ${v.tot(c)}`,big:'Welke voorwaarden horen er samen bij?',cap:['Ook wat vanzelf spreekt','Welke aantallen kunnen niet?'],
    scene:f=>f?vlak(kwadrant(c/a,c/b),{con:[[a,b,c,'≤']],vul:true,tekst:[n,'x ≥ 0 en y ≥ 0']}):blokken([[`1 ${v.X}`,a],[`1 ${v.Y}`,b]],v.wat,''),
    steps:[{t:'Kies het hele stelsel',type:'keuze',hint:'Mag x ook −3 zijn? En mag x gelijk zijn aan 0?',opts:opties(`${n}, x ≥ 0 en y ≥ 0`,[[`alleen ${n}`,`Dan mag x ook negatief zijn. −3 ${v.x} bestaan niet.`],[`${n}, x > 0 en y > 0`,`Dan is 0 ${v.x} verboden. Alleen ${v.y} maken mag ook.`],[`${n}, x ≤ 0 en y ≤ 0`,'Dan zijn alleen negatieve aantallen en 0 toegestaan.']]),uit:`Aantallen zijn nooit negatief. Nul mag wel. Dus x ≥ 0 en y ≥ 0 horen erbij.`}],res:`${n}, x ≥ 0, y ≥ 0`};
}

/* Onderdeel 2 */
function vKant(){
  let a,b,c,A,B,op;do{[a,b]=paarAB(1,5);if(Math.random()<.4)b=-b;op=kies(['≤','≥']);A=[rnd(0,8),rnd(0,8)];B=[rnd(0,8),rnd(0,8)];c=rnd(3,24);}while(waar([a,b,c,op],...A)===waar([a,b,c,op],...B)||a*A[0]+b*A[1]===c||a*B[0]+b*B[1]===c||(A[0]===B[0]&&A[1]===B[1])||Math.hypot(A[0]-B[0],A[1]-B[1])<3||!lijnstuk([a,b,c],{x0:0,x1:8,y0:0,y1:8}));
  const k=[a,b,c,op],goed=waar(k,...A)?'A':'B',wA=a*A[0]+b*A[1],wB=a*B[0]+b*B[1],v={x0:-1,x1:10,y0:-1,y1:10},pt_=[{x:A[0],y:A[1],t:'A'},{x:B[0],y:B[1],t:'B'}],W=goed==='A'?wA:wB;
  return {chk:{soort:'kant',k,A,B},tag:'welke kant',ask:'Een lijn verdeelt het vlak in twee halfvlakken. Eén punt invullen vertelt je welke kant bedoeld is.',big:`${vw(k)}. A${punt(A)} en B${punt(B)}`,cap:['Testpunt',`De lijn is ${lin(a,b)} = ${c}.`],
    scene:f=>vlak(v,{con:[k],assen:false,vul:f>=2,punten:pt_,tekst:f>=2?[vw(k)]:[],alt:`De lijn ${lin(a,b)} = ${c} met A${punt(A)} en B${punt(B)}${f>=2?`. De kant van ${goed} is gekleurd`:''}`}),
    steps:[{t:'Vul A en B in',tussen:true,type:'getal',hint:`Bereken ${lin(a,b)} in elk punt.`,velden:[{l:'bij A',a:wA},{l:'bij B',a:wB}],diagFn:w=>w[0]===a*A[1]+b*A[0]&&w[0]!==wA?'Je hebt x en y omgewisseld. Het eerste getal is x.':b<0&&w[0]===a*A[0]-b*A[1]?'Let op het minteken vóór de y.':'',tip:`Bij A: ${invul(a,b,...A)}.`,uit:`A: ${invul(a,b,...A)} = ${nl(wA)}. B: ${invul(a,b,...B)} = ${nl(wB)}.`},
      {t:`Welk punt ligt in het gebied ${vw(k)}?`,type:'keuze',hint:`Vergelijk de uitkomst met ${c}.`,opts:opties(goed,[[goed==='A'?'B':'A',`Daar is de uitkomst ${nl(goed==='A'?wB:wA)}. Dat voldoet niet aan ${op} ${c}.`],['Allebei','A en B liggen aan verschillende kanten van de lijn.']]),uit:`${nl(W)} ${op} ${c} klopt. De hele kant van ${goed} hoort bij het gebied, met de lijn erbij.`}],res:`${vw(k)}: punt ${goed}`};
}
function vAssen(){
  const p=rnd(2,9),q=rnd(2,9),m=ggd(p,q),f=kies([1,1,2]),a=q/m*f,b=p/m*f,c=p*q/m*f,v=kwadrant(p,q);if(a===b)return vAssen();
  return {chk:{soort:'assen',a,b,c},tag:'grenslijn tekenen',ask:'De grens teken je met twee punten. Kies de snijpunten met de assen: op de x-as is y = 0, op de y-as is x = 0.',big:`Teken ${lin(a,b)} = ${c}.`,cap:['Twee punten zijn genoeg','Vul een keer y = 0 in en een keer x = 0.'],
    scene:fa=>fa?vlak(v,{con:[[a,b,c]],punten:[{x:p,y:0,t:`(${p}, 0)`},{x:0,y:q,t:`(0, ${q})`}],alt:`De lijn ${lin(a,b)} = ${c} door (${p}, 0) en (0, ${q})`}):vlak(kwadrant(9,9),{alt:'Leeg assenstelsel'}),
    steps:[{t:'Bereken de snijpunten met de assen',type:'getal',hint:`Bij y = 0 staat er ${lin(a,0)} = ${c}.`,velden:[{l:'op de x-as: x =',a:p},{l:'op de y-as: y =',a:q}],diagFn:w=>w[0]===q&&w[1]===p?`Omgewisseld. Bij y = 0 blijft ${lin(a,0)} = ${c} over.`:w[0]===a&&w[1]===b?'Dat zijn de getallen voor x en y. Je moet nog delen.':'',tip:`${c} : ${a} geeft x.`,uit:`y = 0: ${a===1?'':`${lin(a,0)} = ${c}, dus `}x = ${p}. x = 0: ${b===1?'':`${lin(0,b)} = ${c}, dus `}y = ${q}.`}],res:`${lin(a,b)} = ${c} door (${p}, 0) en (0, ${q})`};
}
function vSnijpunt(){
  let a,b,d,e,x,y;do{[a,b]=[rnd(1,5),rnd(1,5)];[d,e]=[rnd(1,5),rnd(1,5)];x=rnd(1,7);y=rnd(1,7);}while(a*e===b*d||x===y||ggd(a,b)>1||ggd(d,e)>1);
  const c=a*x+b*y,f=d*x+e*y,m1=e/ggd(b,e),m2=b/ggd(b,e),[A,B,C1]=[a*m1,b*m1,c*m1],[D,,F]=[d*m2,e*m2,f*m2],v=kwadrant(Math.max(x+3,6),Math.max(y+3,6)),r=[`${m1===1?'1':`${m1} keer 1`}: ${lin(A,B)} = ${C1}`,`${m2===1?'2':`${m2} keer 2`}: ${lin(D,B)} = ${F}`],g=A>D;
  return {chk:{soort:'snijpunt',a,b,c,d,e,f},tag:'hoekpunt berekenen',ask:'Een hoekpunt van het gebied is het snijpunt van twee grenslijnen. Los het stelsel op.',big:`1: ${lin(a,b)} = ${c}   2: ${lin(d,e)} = ${f}`,cap:['Snijpunt S','Aflezen uit een schets is niet precies. Reken S uit.'],
    scene:fa=>fa>=2?vlak(v,{con:[[a,b,c],[d,e,f]],punten:[{x,y,t:`S(${x}, ${y})`}],alt:`Twee lijnen snijden elkaar in (${x}, ${y})`}):vlak(v,{kaal:true,con:[[a,b,c],[d,e,f]],punten:[{x,y,t:'S'}],alt:'Een schets zonder getallen: twee lijnen snijden elkaar in S'}),
    steps:[{t:'Bereken x',tussen:true,type:'getal',hint:B===b&&m2===1?'Trek de vergelijkingen van elkaar af. Dan valt y weg.':`Zorg voor evenveel y: ${r[0]} en ${r[1]}. Trek ze van elkaar af.`,velden:[{l:'x =',a:x}],diag:fouten(x,[[y,'Dat is y. Je zoekt eerst x.'],[(C1+F)/(A+D),'Trek de vergelijkingen van elkaar af. Bij optellen valt y niet weg.']]),tip:`Aftrekken geeft ${nl(Math.abs(A-D))}x = ${nl(Math.abs(C1-F))}.`,uit:`${r[0]} en ${r[1]}. Aftrekken: ${g?lin(A-D,0):lin(D-A,0)} = ${g?C1-F:F-C1}, dus x = ${x}.`},
      {t:'Schrijf het snijpunt op',type:'getal',hint:`Vul x in vergelijking 1 in: ${invul(a,b,x,0).replace(/ \+.*/,'')} + ${lin(0,b)} = ${c}.`,velden:[{l:'x =',a:x},{l:'y =',a:y}],diagFn:w=>w[0]===y&&w[1]===x?'Je hebt x en y omgewisseld.':w[0]===x?'x klopt. Vul x in een van de vergelijkingen in.':'',tip:'Het punt moet in allebei de vergelijkingen kloppen.',uit:`${invul(a,b,x,y)} = ${c} en ${invul(d,e,x,y)} = ${f}. S is (${x}, ${y}).`}],res:`${lin(a,b)} = ${c} en ${lin(d,e)} = ${f}: (${x}, ${y})`};
}
function vGebied(){
  let k1,k2,P,opp;do{const [a,b]=paarAB(1,4),[d,e]=paarAB(1,4);if(a*e===b*d)continue;const c=rnd(6,20),f=rnd(6,20);k1=[a,b,c,kies(['≤','≥'])];k2=[d,e,f,kies(['≤','≥'])];const V={x0:0,x1:10,y0:0,y1:10},g=gebiedIn(V,[k1,k2]);opp=Math.abs(g.reduce((s,p,i)=>{const q=g[(i+1)%g.length];return s+p[0]*q[1]-q[0]*p[1];},0))/2;
    const l=[];for(let x=1;x<9;x++)for(let y=1;y<9;y++)if(binnen([k1,k2],x,y)&&a*x+b*y!==c&&d*x+e*y!==f)l.push([x,y]);P=l.length?kies(l):null;}while(!P||opp<8||opp>70||!lijnstuk(k1,{x0:0,x1:8,y0:0,y1:8})||!lijnstuk(k2,{x0:0,x1:8,y0:0,y1:8}));
  const om=k=>[k[0],k[1],k[2],k[3]==='≤'?'≥':'≤'],t=(p,q)=>`${vw(p)} en ${vw(q)}`,v={x0:-.7,x1:10,y0:-.7,y1:10},w1=k1[0]*P[0]+k1[1]*P[1],w2=k2[0]*P[0]+k2[1]*P[1],m=(k,w,n)=>`In P is ${lin(k[0],k[1])} = ${w}. Voorwaarde ${n} klopt daar niet.`;
  return {chk:{soort:'gebied',k1,k2},tag:'gebied → voorwaarden',ask:`Het gekleurde gebied ligt rechts van de y-as en boven de x-as. Lijn 1 is ${lin(k1[0],k1[1])} = ${k1[2]}. Lijn 2 is ${lin(k2[0],k2[1])} = ${k2[2]}.`,big:'Welke voorwaarden horen bij het gebied?',cap:['Toegestaan gebied',`P(${P[0]}, ${P[1]}) ligt in het gebied.`],
    scene:()=>vlak(v,{con:[k1,k2],vul:true,punten:[{x:P[0],y:P[1],t:`P(${P[0]}, ${P[1]})`}],alt:`Lijn 1 en lijn 2 met een gekleurd gebied. Het punt P(${P[0]}, ${P[1]}) ligt in dat gebied`}),
    steps:[{t:'Vul P in',tussen:true,type:'getal',hint:`x = ${P[0]} en y = ${P[1]}.`,velden:[{l:`${lin(k1[0],k1[1])} =`,a:w1},{l:`${lin(k2[0],k2[1])} =`,a:w2}],diagFn:w=>w[0]===k1[0]*P[1]+k1[1]*P[0]&&w[0]!==w1?'Je hebt x en y omgewisseld.':'',tip:`Eerste: ${invul(k1[0],k1[1],...P)}.`,uit:`In P: ${lin(k1[0],k1[1])} = ${w1} en ${lin(k2[0],k2[1])} = ${w2}.`},
      {t:'Kies de voorwaarden',type:'keuze',hint:`Vergelijk ${w1} met ${k1[2]} en ${w2} met ${k2[2]}.`,opts:opties(t(k1,k2),[[t(om(k1),k2),m(k1,w1,1)],[t(k1,om(k2)),m(k2,w2,2)],[t(om(k1),om(k2)),'Dit is juist de andere kant van allebei de lijnen.']]),uit:`${w1} ${k1[3]} ${k1[2]} en ${w2} ${k2[3]} ${k2[2]}. Dat klopt in P, dus in het hele gebied.`}],res:t(k1,k2)};
}
function vInGebied(){
  let k1,k2,goed,mis;do{const [a,b]=paarAB(1,4),[d,e]=paarAB(1,4);k1=[a,b,rnd(9,22),'≤'];k2=[d,e,rnd(6,16),'≥'];mis=[];goed=null;if(a*e===b*d)continue;
    const l=hussel(Array.from({length:81},(_,i)=>[i%9,Math.floor(i/9)])),z=(p,q)=>l.find(([x,y])=>x+y>0&&waar(k1,x,y)===p&&waar(k2,x,y)===q);goed=z(true,true);mis=[z(true,false),z(false,true)];mis.push([-rnd(1,3),0]);const y=Math.ceil((k2[2]-k2[0]*mis[2][0])/k2[1]);mis[2][1]=y;}while(!goed||!mis[0]||!mis[1]||!waar(k1,...mis[2])||!waar(k2,...mis[2])||mis[2][1]>12);
  const v={x0:-4,x1:12,y0:-1.5,y1:13},P=[goed,...mis];
  return {chk:{soort:'inGebied',k1,k2},tag:'punt in het gebied',ask:'Een punt ligt in het toegestane gebied als alle voorwaarden kloppen. Eén keer mis is al genoeg om af te vallen.',big:`${vw(k1)}, ${vw(k2)}, x ≥ 0 en y ≥ 0`,cap:['Alle voorwaarden','Vul elk punt in.'],
    scene:f=>vlak(v,{con:[k1,k2],vul:f>=1,punten:f?P.map(p=>({x:p[0],y:p[1],t:punt(p)})):[],alt:f?`Het gebied met de vier punten. Alleen ${punt(goed)} ligt erin`:'De twee grenslijnen zonder gekleurd gebied'}),
    steps:[{t:'Welk punt ligt in het gebied?',type:'keuze',hint:'Kijk eerst of x en y niet negatief zijn. Reken dan de andere twee na.',opts:opties(punt(goed),[[punt(mis[0]),`Daar is ${lin(k2[0],k2[1])} = ${nl(k2[0]*mis[0][0]+k2[1]*mis[0][1])}. Dat is te weinig.`],[punt(mis[1]),`Daar is ${lin(k1[0],k1[1])} = ${nl(k1[0]*mis[1][0]+k1[1]*mis[1][1])}. Dat is te veel.`],[punt(mis[2]),'Daar is x negatief. x ≥ 0 is ook een voorwaarde.']]),uit:`${invul(k1[0],k1[1],...goed)} = ${k1[0]*goed[0]+k1[1]*goed[1]} ≤ ${k1[2]} en ${invul(k2[0],k2[1],...goed)} = ${k2[0]*goed[0]+k2[1]*goed[1]} ≥ ${k2[2]}.`}],res:`${punt(goed)} ligt in het gebied`};
}

/* Onderdeel 3: twee grenzen met gehele hoekpunten A(0, q), B(s, t) en C(p, 0). ge = beide ≥. */
function maakLP(ge){
  const u=[];for(let a=1;a<5;a++)for(let b=1;b<5;b++)for(let d=1;d<5;d++)for(let e=1;e<5;e++){if(a*e<=b*d||ggd(a,b)>1||ggd(d,e)>1)continue; // lijn 1 is steiler
    for(let s=1;s<8;s++)for(let t=1;t<8;t++){const c=a*s+b*t,f=d*s+e*t,p=ge?f/d:c/a,q=ge?c/b:f/e;if(Number.isInteger(p)&&Number.isInteger(q)&&p<=12&&q<=12&&p>=s+1&&q>=t+1)u.push({con:[[a,b,c,ge?'≥':'≤'],[d,e,f,ge?'≥':'≤']],A:[0,q],B:[s,t],C:[p,0],ge});}}return u;
}
const LPM={},lpLijst=ge=>LPM[ge]||(LPM[ge]=maakLP(ge));
const lpZ=(o,[a,b])=>[o.A,o.B,o.C].map(([x,y])=>a*x+b*y);
function kiesZ(o,hoe){ // hoe: 'B' of 'rand'; één duidelijk beste punt
  for(let i=0;i<200;i++){const z=paarAB(1,9),w=lpZ(o,z),beste=o.ge?Math.min(...w):Math.max(...w);if(w.filter(x=>x===beste).length>1)continue;const j=w.indexOf(beste);if((hoe==='B')===(j===1))return {z,w,j,beste};}return null;
}
const lpBeeld=(o,{f,n,z,w,j})=>{const v=kwadrant(Math.max(o.C[0],o.con[0][2]/o.con[0][0])*(o.ge?1.12:.95),Math.max(o.A[1],o.con[1][2]/o.con[1][1])*(o.ge?1.12:.95)),k=f<1,P=[['A',o.A],['B',o.B],['C',o.C]],klaar=f>=n,hoek=o.ge?[]:[{x:0,y:0,t:k?'O':undefined}];
  return vlak(v,{con:o.con,vul:true,kaal:k,punten:[...hoek,...P.map(([l,[x,y]],i)=>({x,y,t:k?l:l+punt([x,y])+(klaar&&w?`: ${w[i]}`:'')}))],iso:klaar?[{z:[...z,w[j]]}]:[],alt:`Het toegestane gebied met de hoekpunten ${o.ge?'':'O, '}${P.map(([l,p])=>k?l:l+punt(p)).join(', ')}${klaar?`. De isolijn door ${P[j][0]} raakt het gebied`:''}`});};
const WINST=[['Een bakker maakt x taarten en y cakes.',(a,b)=>`Een taart levert ${a} euro op, een cake ${b} euro.`,'opbrengst'],['Een maker verkoopt x stoelen en y krukken.',(a,b)=>`Een stoel geeft ${a} tientjes winst, een kruk ${b}.`,'winst'],['Een kweker plant x rozen en y tulpen in een vak.',(a,b)=>`Een roos levert ${a} euro op, een tulp ${b} euro.`,'opbrengst']];
const KOST=[['Een sporter neemt x repen en y shakes.',(a,b)=>`Een reep kost ${a} euro, een shake ${b} euro.`],['Een school koopt x dozen krijt en y dozen verf.',(a,b)=>`Een doos krijt kost ${a} euro, een doos verf ${b} euro.`],['Een boer koopt x zakken mest en y zakken kalk.',(a,b)=>`Een zak mest kost ${a} euro, een zak kalk ${b} euro.`]];
function vLP(ge){
  let o,k;do{o=kies(lpLijst(ge));k=kiesZ(o,Math.random()<.65?'B':'rand');}while(!k);
  const {z,w,j,beste}=k,P=[o.A,o.B,o.C],[wie,per]=kies(ge?KOST:WINST),N=['A','B','C'],[k1,k2]=o.con,woord=ge?'kleinste':'grootste',anders=ge?Math.max(...w):Math.min(...w);
  return {chk:{soort:'lp',con:o.con,z,ge},tag:ge?'kleinste waarde':'grootste waarde',ask:`${wie} ${per(...z)} Voorwaarden: ${vw(k1)}, ${vw(k2)}, x ≥ 0 en y ≥ 0.`,big:`Maak Z = ${lin(...z)} zo ${ge?'klein':'groot'} mogelijk.`,cap:['Kijk naar de hoekpunten',ge?'Boven en rechts loopt het gebied door.':'Het beste punt is een hoekpunt.'],
    scene:f=>lpBeeld(o,{f,n:3,z,w,j}),
    steps:[{t:'Bereken hoekpunt B',tussen:true,type:'getal',hint:`B is het snijpunt van ${lin(k1[0],k1[1])} = ${k1[2]} en ${lin(k2[0],k2[1])} = ${k2[2]}.`,velden:[{l:'x =',a:o.B[0]},{l:'y =',a:o.B[1]}],diagFn:q=>q[0]===o.B[1]&&q[1]===o.B[0]?'Je hebt x en y omgewisseld.':q[0]===o.C[0]||q[1]===o.A[1]?'Dat is een punt op een as. B ligt op allebei de lijnen.':'',tip:'Maak evenveel x of evenveel y en trek af.',uit:`B is (${o.B[0]}, ${o.B[1]}): ${invul(k1[0],k1[1],...o.B)} = ${k1[2]} en ${invul(k2[0],k2[1],...o.B)} = ${k2[2]}.`},
      {t:`Bereken Z in A${punt(o.A)}, B${punt(o.B)} en C${punt(o.C)}`,tussen:true,type:'getal',hint:`Vul elk punt in bij ${lin(...z)}.`,velden:N.map((l,i)=>({l:`Z in ${l}`,a:w[i]})),diagFn:q=>q[0]===w[2]&&q[2]===w[0]&&w[0]!==w[2]?'Je hebt A en C omgewisseld.':'',tip:`Bij B: ${invul(...z,...o.B)}.`,uit:`A: ${w[0]}. B: ${w[1]}. C: ${w[2]}.${ge?'':' In O(0, 0) is Z = 0.'}`},
      {t:`Welke x en y geven de ${woord} Z?`,type:'getal',hint:`Bereken Z in elk hoekpunt. Neem de ${woord} waarde.`,velden:[{l:'x =',a:P[j][0]},{l:'y =',a:P[j][1]}],diagFn:q=>{const i=P.findIndex(p=>p[0]===q[0]&&p[1]===q[1]);if(i>=0&&w[i]===anders&&anders!==beste)return `Daar is Z juist het ${ge?'grootst':'kleinst'} van deze drie: ${w[i]}.`;if(i>=0)return `Daar is Z = ${w[i]}. Er is een hoekpunt met een ${ge?'kleinere':'grotere'} Z.`;if(q[0]===0&&q[1]===0)return ge?'(0, 0) voldoet niet aan de voorwaarden.':'In (0, 0) is Z = 0.';return binnen([...o.con,...NUL],...q)?`Daar is Z = ${nl(z[0]*q[0]+z[1]*q[1])}. In een hoekpunt is het beter.`:'Dat punt ligt niet in het gebied.';},tip:`Vergelijk ${w.join(', ')}.`,uit:`In ${N[j]}(${P[j].join(', ')}) is Z = ${beste}. Dat is de ${woord} waarde.`}],
    res:`${ge?'Minimum':'Maximum'} van ${lin(...z)}: ${beste} in (${P[j].join(', ')})`};
}
const vMax=()=>vLP(false),vMin=()=>vLP(true);
function vUitersten(){
  let o,z,w,con,P;do{o=kies(lpLijst(false));z=[rnd(1,6),-rnd(1,6)];if(Math.random()<.4)z=[rnd(1,6),rnd(1,6)];const m=rnd(o.B[0]+1,o.C[0]);con=[...o.con,[1,0,m,'≤']];P=hoeken([...con,...NUL]);w=P.map(([x,y])=>z[0]*x+z[1]*y);}while(P.some(p=>p.some(q=>!Number.isInteger(q)))||P.length<5||new Set(w).size<w.length);
  const mn=Math.min(...w),mx=Math.max(...w),pn=P[w.indexOf(mn)],px=P[w.indexOf(mx)],l=P.map(punt).join(', '),v=kwadrant(o.C[0]*1.1,Math.max(o.A[1],o.con[1][2]/o.con[1][1])*1.05);
  return {chk:{soort:'uitersten',con,z},tag:'hoekpunten gegeven',ask:`Het gebied heeft de hoekpunten ${l}.`,big:`Wat zijn de kleinste en de grootste waarde van Z = ${lin(...z)}?`,cap:['Alle hoekpunten','Vul elk hoekpunt in.'],
    scene:f=>vlak(v,{con,vul:true,punten:P.map((p,i)=>({x:p[0],y:p[1],t:f?String(nl(w[i])):undefined})),iso:f?[{z:[...z,mn]},{z:[...z,mx]}]:[],alt:`Een vijfhoekig gebied met hoekpunten ${l}${f?`. De waarden van Z zijn ${w.map(nl).join(', ')}`:''}`}),
    steps:[{t:'Vul elk hoekpunt in',type:'getal',hint:`Bijvoorbeeld in ${punt(P[1])}: ${invul(...z,...P[1])}.`,velden:[{l:'kleinste Z',a:mn},{l:'grootste Z',a:mx}],diagFn:q=>q[0]===mx&&q[1]===mn?'Je hebt de kleinste en de grootste omgewisseld.':q[0]===0&&mn<0?'Z kan ook negatief zijn. Kijk naar punten met een grote y.':q[0]===w.filter(x=>x!==0).sort((a,b)=>a-b)[0]&&mn===0?'Vergeet het hoekpunt (0, 0) niet.':'',tip:`Er zijn ${P.length} hoekpunten. Sla er geen over.`,uit:`Z in de hoekpunten: ${w.map(nl).join(', ')}. Kleinste: ${nl(mn)} in ${punt(pn)}. Grootste: ${nl(mx)} in ${punt(px)}.`}],res:`${lin(...z)}: van ${nl(mn)} tot en met ${nl(mx)}`};
}

/* Onderdeel 4 */
function vIsolijn(){
  let a,b,p,q;do{[a,b]=paarAB(1,6);p=rnd(1,8);q=rnd(1,8);}while((a*p+b*q)%b||(a*p+b*q)%a||(a*p+b*q)/a>16||(a*p+b*q)/b>16);const Z=a*p+b*q,v=kwadrant(Z/a,Z/b);
  return {chk:{soort:'isolijn',a,b,p,q},tag:'isolijn door een punt',ask:'Op een isolijn (niveaulijn) heeft Z overal dezelfde waarde.',big:`Z = ${lin(a,b)}. De isolijn door P(${p}, ${q})`,cap:['Isolijn','Overal op de lijn is Z even groot.'],
    scene:f=>vlak(f>=2?v:kwadrant(9,9),{punten:[{x:p,y:q,t:`P(${p}, ${q})`},...(f>=2?[{x:Z/a,y:0,t:`(${Z/a}, 0)`},{x:0,y:Z/b,t:`(0, ${Z/b})`}]:[])],iso:f>=2?[{z:[a,b,Z]}]:[],tekst:f>=2?[`Z = ${Z}`]:[],alt:f>=2?`De isolijn ${lin(a,b)} = ${Z} gaat door P`:`Assenstelsel met het punt P(${p}, ${q})`}),
    steps:[{t:'Hoe groot is Z in P?',tussen:true,type:'getal',hint:'Vul de coördinaten van P in.',velden:[{l:'Z =',a:Z}],diag:fouten(Z,[[a*q+b*p,'Je hebt x en y omgewisseld.'],[p+q,`Vermenigvuldig x met ${a} en y met ${b}.`]]),tip:invul(a,b,p,q)+'.',uit:`Z = ${invul(a,b,p,q)} = ${Z}. De isolijn is ${lin(a,b)} = ${Z}.`},
      {t:'Waar snijdt deze isolijn de assen?',type:'getal',hint:`Overal op de lijn geldt ${lin(a,b)} = ${Z}. Neem een keer y = 0 en een keer x = 0.`,velden:[{l:'x-as: x =',a:Z/a},{l:'y-as: y =',a:Z/b}],diagFn:w=>w[0]===Z/b&&w[1]===Z/a?'Omgewisseld. Op de x-as is y = 0.':w[0]===p&&w[1]===q?'Dat is P zelf.':'',tip:`Bij y = 0: ${lin(a,0)} = ${Z}.`,uit:`${a===1?'':`${lin(a,0)} = ${Z} geeft `}x = ${Z/a}. ${b===1?'':`${lin(0,b)} = ${Z} geeft `}y = ${Z/b}.`}],res:`${lin(a,b)} = ${Z} door (${Z/a}, 0) en (0, ${Z/b})`};
}
function vSchuif(){
  let o,k;do{o=kies(lpLijst(false));k=kiesZ(o,Math.random()<.6?'B':'rand');}while(!k||k.z[1]===3||k.z[1]===6||k.z[1]===7||k.z[1]===9);
  const {z,w,j}=k,N=['A','B','C'],P=[o.A,o.B,o.C],rc=-z[0]/z[1],v=kwadrant(Math.max(o.C[0],o.con[0][2]/o.con[0][0]),Math.max(o.A[1],o.con[1][2]/o.con[1][1])),r=o.con.map(q=>-q[0]/q[1]),bv=z.map(x=>x*2),g=z[0]*z[1];
  return {chk:{soort:'schuif',con:o.con,z},tag:'isolijn schuiven',ask:`Je wilt Z = ${lin(...z)} zo groot mogelijk. Schuif de isolijn evenwijdig op tot hij het gebied nog net raakt.`,big:`A${punt(o.A)}, B${punt(o.B)}, C${punt(o.C)}: welk punt raak je het laatst?`,cap:['Schuiven','Alle isolijnen van Z zijn evenwijdig.'],
    scene:f=>vlak(v,{con:o.con,vul:true,punten:P.map(([x,y],i)=>({x,y,t:N[i]})),iso:f>=2?[{z:[...z,w[j]]},{z:[...z,w[j]*.35],dun:true},{z:[...z,w[j]*.68],dun:true}]:[],alt:`Het gebied met de hoekpunten A, B en C${f>=2?`. De laatste isolijn gaat door ${N[j]}`:''}`}),
    steps:[{t:'Wat is de richtingscoëfficiënt van de isolijnen?',tussen:true,type:'getal',hint:`Schrijf ${lin(...z)} = Z als y = … Een breuk zoals −3/4 mag.`,velden:[{l:'rc =',a:rc}],diag:fouten(rc,[[-rc,'De lijn daalt. Er hoort een minteken bij.'],[-z[1]/z[0],`Deel door ${z[1]}, het getal voor de y.`],[-z[0],`Deel nog door ${z[1]}.`]]),tip:`${lin(0,z[1])} = −${lin(z[0],0)} + Z.`,uit:`y = ${nl(rc)}x + Z : ${z[1]}. De rc is −${z[0]}/${z[1]} = ${nl(rc)}.`},
      {t:'Welk hoekpunt raak je het laatst?',type:'keuze',hint:`Vergelijk ${nl(r2(rc))} met de rc van de twee zijden: ${nl(r2(r[1]))} (AB) en ${nl(r2(r[0]))} (BC).`,opts:N.map((t,i)=>({t:`${t}${punt(P[i])}`,ok:i===j,f:i===j?undefined:`Daar is Z = ${w[i]}. In een ander hoekpunt is Z groter.`})),uit:`Z in A, B en C is ${w.join(', ')}. De isolijn Z = ${w[j]} raakt het gebied nog net in ${N[j]}.`}],res:`${lin(...z)} is het grootst in ${N[j]}${punt(P[j])}`};
}
function vZijde(){
  const o=kies(lpLijst(false)),i=kies([0,1]),k=o.con[i],m=rnd(2,5),b=k[1]*m,a=k[0]*m,nm=i?'AB':'BC',[P,Q]=i?[o.A,o.B]:[o.B,o.C],v=kwadrant(Math.max(o.C[0],o.con[0][2]/o.con[0][0])*.95,Math.max(o.A[1],o.con[1][2]/o.con[1][1])*.95),Z=k[2]*m;
  return {chk:{soort:'zijde',con:o.con,b,P,Q},tag:'hele zijde optimaal',ask:`Een gebied heeft de zijde ${nm} van ${punt(P)} naar ${punt(Q)}. Die zijde ligt op de lijn ${lin(k[0],k[1])} = ${k[2]}.`,big:`Bij welke a is Z = ax + ${term(b,'y')} op de hele zijde ${nm} het grootst?`,cap:['Evenwijdig','De isolijn moet precies op de zijde passen.'],
    scene:f=>vlak(v,{con:o.con,vul:true,punten:[{x:P[0],y:P[1],t:nm[0]},{x:Q[0],y:Q[1],t:nm[1]}],iso:f>=2?[{z:[a,b,Z]}]:[],alt:`Het gebied met de zijde ${nm}${f>=2?`. De isolijn ligt precies op ${nm}`:''}`}),
    steps:[{t:`Ga van ${punt(P)} naar ${punt(Q)}. Met hoeveel daalt ${term(b,'y')}?`,tussen:true,type:'getal',hint:`y gaat van ${P[1]} naar ${Q[1]}.`,velden:[{l:'daling',a:b*(P[1]-Q[1])}],diag:fouten(b*(P[1]-Q[1]),[[P[1]-Q[1],`Dat is de daling van y. Doe nog keer ${b}.`],[-b*(P[1]-Q[1]),'De daling zelf schrijf je zonder minteken.']]),tip:`${b} · (${P[1]} − ${Q[1]}).`,uit:`${b} · ${P[1]-Q[1]} = ${b*(P[1]-Q[1])}. De term ax moet precies zoveel stijgen. Dan blijft Z gelijk.`},
      {t:'Bereken a',type:'getal',hint:`De isolijn moet evenwijdig zijn met ${lin(k[0],k[1])} = ${k[2]}. Vergelijk de getallen voor y: ${k[1]} en ${b}.`,velden:[{l:'a =',a}],diag:fouten(a,[[k[0],`Dan is de lijn niet evenwijdig. Van ${k[1]} naar ${b} is keer ${m}.`],[k[0]+b-k[1],'Vermenigvuldig allebei de getallen met hetzelfde. Niet optellen.'],[b*k[1]/k[0],'Je hebt de verhouding omgedraaid.']]),tip:`Alles keer ${m}.`,uit:`${m} · (${lin(k[0],k[1])}) = ${lin(a,b)}. Dan is Z = ${Z} op de hele zijde ${nm}.`}],res:`${lin(a,b)} is op heel ${nm} gelijk aan ${Z}`};
}
/* Geheeltallig: het beste hoekpunt heeft halven, en afronden naar beneden is niet het beste. */
let GEHEEL=null;
function geheelLijst(){
  if(GEHEEL)return GEHEEL;GEHEEL=[];
  for(const [d,e] of [[1,3],[3,1],[1,2],[2,1],[3,2]])for(let a=2;a<7;a++)for(let b=2;b<8;b++)for(let c=11;c<33;c++)for(let f=5;f<16;f++){const S=snij([a,b,c],[d,e,f]);if(!S)continue;const [x,y]=S;if(x<1||y<1||x>6||y>6||(x*2)%1||(y*2)%1||(x%1===0&&y%1===0))continue;
    const con=[[a,b,c,'≤'],[d,e,f,'≤']],F=S.map(Math.floor),R=S.map(Math.ceil),alle=[];for(let i=0;i<17;i++)for(let j=0;j<17;j++)if(binnen(con,i,j))alle.push([i,j]);
    for(const z of [[2,3],[3,2],[3,4],[4,3],[5,4],[4,5],[5,3],[3,5]]){const Z=p=>z[0]*p[0]+z[1]*p[1],m=Math.max(...alle.map(Z)),g=alle.filter(p=>Z(p)===m);if(g.length>1||Z(F)>=m||binnen(con,...R)||hoeken([...con,...NUL]).some(p=>Z(p)>=Z(S)&&p.join()!==S.join()))continue;GEHEEL.push({con,z,S,F,R,I:g[0],m});}}
  return GEHEEL;
}
function vGeheel(){
  const o=kies(geheelLijst()),Z=p=>o.z[0]*p[0]+o.z[1]*p[1],{con,z,S,F,R,I,m}=o,v=kwadrant(Math.min(9,Math.max(6,S[0]+3,I[0]+2)),Math.min(9,Math.max(6,S[1]+3,I[1]+2)));
  let X=null;for(let i=0;i<9&&!X;i++)for(let j=0;j<9;j++)if(!binnen(con,i,j)&&Z([i,j])>m&&[i,j].join()!==R.join()&&Math.abs(i-S[0])<2&&Math.abs(j-S[1])<2){X=[i,j];break;}
  const te=p=>{const k=con.find(q=>!waar(q,...p));return `Daar is ${lin(k[0],k[1])} = ${k[0]*p[0]+k[1]*p[1]}. Dat mag niet: ${vw(k)}.`;};
  return {chk:{soort:'geheel',con,z},tag:'alleen gehele aantallen',ask:`Voorwaarden: ${vw(con[0])}, ${vw(con[1])}, x ≥ 0 en y ≥ 0. Het beste hoekpunt is (${nl(S[0])}; ${nl(S[1])}). Maar x en y moeten geheel zijn.`,big:`Welk geheel punt geeft de grootste Z = ${lin(...z)}?`,cap:['Gehele punten','Afronden kan verkeerd gaan. Test elk punt.'],
    scene:f=>vlak(v,{con,vul:true,roosterpunten:f>=1,punten:[{x:S[0],y:S[1],t:f?'hoekpunt':undefined,open:true},...(f?[{x:I[0],y:I[1],t:`Z = ${m}`}]:[])],iso:f>=2?[{z:[...z,m]}]:[],alt:`Het gebied met het hoekpunt (${nl(S[0])}; ${nl(S[1])})${f?`. Van de gehele punten is (${I.join(', ')}) het beste`:''}`}),
    steps:[{t:'Kies het beste gehele punt',type:'keuze',hint:'Kijk eerst welke punten in het gebied liggen. Reken dan Z uit.',opts:opties(punt(I),[[punt(R),te(R)],[punt(F),`Dit punt mag, maar Z = ${Z(F)}. Er is een geheel punt met een grotere Z.`],...(X?[[punt(X),te(X)]]:[])]),uit:`In (${I.join(', ')}) kloppen alle voorwaarden en is Z = ${m}. Beter kan niet met gehele getallen.`},
      {t:'Hoe groot is Z daar?',type:'getal',hint:`Vul (${I.join(', ')}) in.`,velden:[{l:'Z =',a:m}],diag:fouten(m,[[z[0]*I[1]+z[1]*I[0],'Je hebt x en y omgewisseld.'],[Z(S),'Dat is Z in het hoekpunt met halven. Dat punt mag niet.']]),tip:`${invul(...z,...I)}.`,uit:`Z = ${invul(...z,...I)} = ${m}. Dat is iets minder dan ${nl(Z(S))} in het hoekpunt.`}],res:`Geheel: ${lin(...z)} is hoogstens ${m} in (${I.join(', ')})`};
}
const SOORT={punt:'Eén punt is het beste',zijde:'Elk punt van een hele zijde is even goed',onbegrensd:'Er is geen beste punt: het kan steeds beter',leeg:'Er is geen oplossing: het gebied is leeg'};
function vSoort(){
  const s=kies(['punt','zijde','onbegrensd','leeg','leeg','punt2']);let con,z,doel=1;
  if(s==='punt'||s==='zijde'){const o=kies(lpLijst(false));con=o.con;if(s==='zijde'){const k=kies(con),m=rnd(2,4);z=[k[0]*m,k[1]*m];}else z=kiesZ(o,'B')?.z||paarAB(1,9);}
  else if(s==='leeg'){let k,e;do{const [a,b]=paarAB(1,4);k=[a,b,rnd(6,12),'≤'];const [d,f]=paarAB(1,4);e=[d,f,0,'≥'];const m=Math.max(d*k[2]/a,f*k[2]/b);e[2]=Math.ceil(m)+rnd(1,5);}while(e[2]>30||k[0]*e[1]===k[1]*e[0]);con=[k,e];z=paarAB(1,7);}
  else{const o=kies(lpLijst(true));con=o.con;if(s==='onbegrensd')z=paarAB(1,7);else{doel=-1;z=kiesZ(o,'B')?.z||paarAB(1,9);}}
  if(Math.random()<.5&&s==='leeg')doel=-1;
  const r=optimum([...con,...NUL],z,doel),v=kwadrant(Math.min(12,Math.max(...con.map(k=>k[2]/k[0]))),Math.min(12,Math.max(...con.map(k=>k[2]/k[1])))),W=doel>0?'grootste':'kleinste';
  const F={punt:'De isolijn raakt hier niet precies één hoekpunt.',zijde:`Dan moeten de getallen voor x en y in Z dezelfde verhouding hebben als in een grens. Dat is hier niet zo, of er is geen gebied.`,onbegrensd:doel>0?'Kijk of het gebied naar boven en naar rechts doorloopt.':'Z kan niet steeds kleiner worden, want x ≥ 0 en y ≥ 0.',leeg:'Er is een punt dat aan alles voldoet. Zoek er een.'};
  const U={punt:`${W[0].toUpperCase()+W.slice(1)} Z is ${nl(r2(r.w))} in ${r.punten.map(punt)[0]}.`,zijde:`De isolijnen van Z zijn evenwijdig met een zijde. Op die hele zijde is Z = ${nl(r2(r.w))}.`,onbegrensd:'Je mag x en y zo groot maken als je wilt. Z wordt dan ook steeds groter.',leeg:'Geen enkel punt met x ≥ 0 en y ≥ 0 voldoet aan allebei de voorwaarden.'};
  return {chk:{soort:'soort',con,z,doel},tag:'bijzondere gevallen',ask:'Niet elk probleem heeft precies één beste punt. Schets het gebied.',big:`${vw(con[0])}, ${vw(con[1])}, x ≥ 0, y ≥ 0. De ${W} Z = ${lin(...z)}?`,cap:['Eén, veel of geen','Kijk eerst of er een gebied is.'],
    scene:f=>vlak(v,{con,vul:f>=1,punten:f&&r.punten.length?r.punten.map(p=>({x:p[0],y:p[1],t:punt(p.map(r2))})):[],iso:f&&r.punten.length?[{z:[...z,r.w]}]:[],alt:f?`De grenslijnen en het gebied. ${SOORT[r.soort]}`:'De twee grenslijnen zonder gekleurd gebied'}),
    steps:[{t:'Wat klopt?',type:'keuze',hint:`Hoe liggen de isolijnen van ${lin(...z)} ten opzichte van de grenzen?`,opts:Object.entries(SOORT).map(([k,t])=>({t,ok:k===r.soort,f:k===r.soort?undefined:F[k]})),uit:U[r.soort]}],res:`${W} ${lin(...z)}: ${SOORT[r.soort].toLowerCase()}`};
}

/* Onderdeel 5 */
const KWP=[];for(let a=1;a<=50;a++)for(let b=a+1;b<=60;b++)if(kwadraat(a*b)&&a+b<=75)KWP.push([a,b]);
const w2=x=>`${Math.abs(x-r2(x))<1e-9?'=':'≈'} ${nl(r2(x))}`;
function vGemiddelden(){
  const [a,b]=kies(KWP),rg=(a+b)/2,mg=Math.sqrt(a*b);
  return {chk:{soort:'gemiddelden',a,b},tag:'twee gemiddelden',ask:'Rekenkundig gemiddelde: (a + b) : 2. Meetkundig gemiddelde: √(a · b).',big:`Bereken allebei de gemiddelden van ${a} en ${b}.`,cap:['Halve cirkel','De straal is het rekenkundig gemiddelde, de hoogte het meetkundig.'],
    scene:f=>halveCirkel(a,b,{toonR:f>=1,toonH:f>=2}),
    steps:[{t:'Rekenkundig gemiddelde',tussen:true,type:'getal',hint:'Tel op en deel door 2.',velden:[{l:'(a + b) : 2 =',a:rg}],diag:fouten(rg,[[a+b,'Deel nog door 2.'],[mg,'Dat is het meetkundig gemiddelde.'],[a+b/2,'Eerst optellen, dan delen.']]),tip:`${a} + ${b} = ${a+b}.`,uit:`(${a} + ${b}) : 2 = ${nl(rg)}.`},
      {t:'Schrijf ze allebei op',type:'getal',hint:`Meetkundig: vermenigvuldig ${a} en ${b} en neem de wortel.`,velden:[{l:'rekenkundig',a:rg},{l:'meetkundig',a:mg}],diagFn:w=>w[0]===mg&&w[1]===rg?'Je hebt ze omgewisseld. Het rekenkundig gemiddelde is nooit kleiner.':w[1]===a*b?'Neem nog de wortel.':w[1]===a*b/2?'Neem de wortel. Niet delen door 2.':'',tip:`${a} · ${b} = ${a*b}.`,uit:`(${a} + ${b}) : 2 = ${nl(rg)} en √${a*b} = ${mg}. Het rekenkundig gemiddelde is het grootst.`}],res:`${a} en ${b}: rekenkundig ${nl(rg)}, meetkundig ${mg}`};
}
function vVasteSom(){
  const t=kies(['getallen','rechthoek','rechthoek','muur']);
  if(t==='muur'){const x=rnd(3,20),l=4*x,A=2*x*x,m=2*x;return {chk:{soort:'muur',l},tag:'grootste oppervlakte',ask:`Je hebt ${l} meter hek. Eén kant van het veld is een muur. Daar hoeft geen hek. De twee zijkanten zijn x meter, de voorkant is y meter.`,big:`2x + y = ${l}. Wat is de grootste oppervlakte?`,cap:['Hek aan drie kanten','2x en y zijn samen altijd even groot.'],
      scene:f=>f>=2?rechthoeken([[m,x,`y = ${m}, x = ${x}\n${A} m²`]],{muur:true}):rechthoeken([[3,2,'x en y: ?']],{muur:true,alt:'Een rechthoekig veld tegen een muur'}),
      steps:[{t:'De som van 2x en y staat vast. Wanneer is hun product het grootst?',tussen:true,type:'getal',hint:`Een product met vaste som is het grootst als de twee getallen gelijk zijn: 2x = y.`,velden:[{l:'x =',a:x},{l:'y =',a:m}],diagFn:w=>w[0]===w[1]?'Niet x en y moeten gelijk zijn, maar 2x en y.':w[0]===m&&w[1]===x?'Omgewisseld: de voorkant y is het langst.':'',tip:`2x = y = ${l} : 2.`,uit:`2x = y = ${m}, dus x = ${x}.`},
        {t:'Bereken de oppervlakte',type:'getal',hint:'Oppervlakte is x · y. Zorg eerst dat 2x = y.',velden:[{l:'m²',a:A}],diag:fouten(A,[[4*x*x,'Dat is 2x · y. Deel nog door 2.'],[(l/3)**2,'Een vierkant is hier niet het beste. De muur telt mee.'],[(l/4)**2,'Je rekende met vier kanten hek. De muur is gratis.']]),tip:`${x} · ${m}.`,uit:`${x} · ${m} = ${A} m².`}],res:`Hek van ${l} m tegen een muur: ${A} m²`};}
  const z=rnd(3,20),h=t==='rechthoek',S=2*z,O=4*z,d=Math.max(1,Math.round(z*.4));
  return {chk:{soort:'som',S},tag:'vaste som, grootste product',ask:h?`Een rechthoek heeft een omtrek van ${O} cm. Lengte x en breedte y mag je kiezen.`:`Twee positieve getallen x en y zijn samen ${S}.`,big:h?'Wat is de grootste oppervlakte?':'Wat is het grootste product x · y?',cap:['Som vast','Het product is het grootst als de getallen gelijk zijn.'],
    scene:f=>f>=2?rechthoeken([[z+d,z-d,`${z+d} bij ${z-d}\n${z*z-d*d}`],[z,z,`${z} bij ${z}\n${z*z}`,2]],{kop:`som ${S}`}):rechthoeken([[7,2,''],[5,4,'']],{kop:'zelfde som, ander product',alt:'Twee rechthoeken met dezelfde omtrek en een andere oppervlakte'}),
    steps:[{t:'Hoe groot zijn x en y dan?',tussen:true,type:'getal',hint:h?`x + y is de helft van de omtrek: ${S}. Neem x en y gelijk.`:'Neem x en y gelijk.',velden:[{l:'x = y =',a:z}],diag:fouten(z,[[S,h?'Dat is lengte plus breedte. Verdeel dat nog.':'Verdeel de som over twee getallen.'],[O,'Verdeel de omtrek over de vier zijden.']]),tip:h?`${O} : 4.`:`${S} : 2.`,uit:h?`De rechthoek is dan een vierkant: ${O} : 4 = ${z}.`:`${S} : 2 = ${z}.`},
      {t:h?'Bereken de grootste oppervlakte':'Bereken het grootste product',type:'getal',hint:h?'Bij een vaste omtrek is een vierkant het beste.':'Neem de twee getallen gelijk.',velden:[{l:h?'cm²':'x · y =',a:z*z}],diag:fouten(z*z,[[S*S,h?'Dat is niet één zijde in het kwadraat.':'Verdeel eerst de som.'],[S*S/2,'De helft in het kwadraat is een kwart van S².'],[z*2,'Vermenigvuldig. Niet optellen.'],[(z-1)*(z+1),'Bijna. Met twee gelijke getallen is het 1 meer.']]),tip:`${z} · ${z}.`,uit:`${z} · ${z} = ${z*z}. Bij ${z+d} en ${z-d} is het maar ${z*z-d*d}.`}],res:h?`Omtrek ${O}: grootste oppervlakte ${z*z}`:`Som ${S}: grootste product ${z*z}`};
}
const hyperbool=(P,s,klaar,alt)=>{const z=Math.sqrt(P),m=z*3;return GR.grafiek({v:{x0:-.07*m,x1:Math.ceil(m),y0:-.07*m,y1:Math.ceil(m)},f:[{f:x=>P/x,van:P/m/1.05,tot:m}],segment:klaar?[{x1:0,y1:s,x2:s,y2:0,cls:'ov-iso'}]:[],punten:klaar?[{x:z,y:z,t:`(${nl(z)}, ${nl(z)})`,cls:'top'}]:[],alt:alt||`De kromme x · y = ${P}${klaar?` en de lijn x + y = ${s}. Ze raken elkaar in (${z}, ${z})`:''}`});};
function vVastProduct(){
  const z=rnd(2,15),P=z*z,h=Math.random()<.6;
  return {chk:{soort:'product',P},tag:'vast product, kleinste som',ask:h?`Een rechthoek heeft een oppervlakte van ${P} m². Lengte x en breedte y mag je kiezen.`:`Twee positieve getallen x en y hebben samen product ${P}.`,big:h?'Wat is de kleinste omtrek?':'Wat is de kleinste som x + y?',cap:['Product vast',`Elk punt op de kromme heeft x · y = ${P}.`],
    scene:f=>hyperbool(P,2*z,f>=2),
    steps:[{t:'Hoe groot zijn x en y dan?',tussen:true,type:'getal',hint:`Neem x = y. Dan is x² = ${P}.`,velden:[{l:'x = y =',a:z}],diag:fouten(z,[[P/2,'Niet delen door 2. Zoek het getal met dit kwadraat.'],[P/4,`Zoek het getal met kwadraat ${P}.`]]),tip:`√${P}.`,uit:`x = y = √${P} = ${z}.`},
      {t:h?'Bereken de kleinste omtrek':'Bereken de kleinste som',type:'getal',hint:h?'Een vierkant heeft vier gelijke zijden.':'(x + y) : 2 is minstens √(x · y).',velden:[{l:h?'omtrek in m':'x + y =',a:h?4*z:2*z}],diag:fouten(h?4*z:2*z,[[h?2*z:4*z,h?'Dat zijn twee zijden. Een rechthoek heeft er vier.':'Tel x en y één keer op.'],[z,h?'Dat is één zijde.':'Dat is x. Tel y er nog bij op.'],[h?2*(P+1):P+1,h?`Met zijden 1 en ${P}. Dat is juist lang.`:`1 en ${P}: die som is juist groot.`]]),tip:h?`4 · ${z}.`:`${z} + ${z}.`,uit:h?`4 · ${z} = ${4*z} m. Elke andere rechthoek met deze oppervlakte heeft een grotere omtrek.`:`${z} + ${z} = ${2*z}. Kleiner kan niet.`}],res:h?`Oppervlakte ${P}: kleinste omtrek ${4*z}`:`Product ${P}: kleinste som ${2*z}`};
}
function vFunctie(){
  const x=rnd(2,7),a=rnd(1,5),b=a*x*x,m=2*a*x,f=t=>a*t+b/t,X=Math.ceil(x*3),Y=Math.ceil(m*2.4);
  return {chk:{soort:'functie',a,b},tag:'som van twee termen',ask:'Voor positieve getallen p en q geldt: p + q ≥ 2√(p · q). Gelijk alleen als p = q.',big:`x > 0. Wat is de kleinste waarde van ${term(a,'x')} + ${b}/x?`,cap:['Twee termen','Neem p = '+term(a,'x')+` en q = ${b}/x.`],
    scene:g=>g>=2?GR.grafiek({v:{x0:-.07*X,x1:X,y0:-.07*Y,y1:Y},f:[{f,van:.05,tot:X}],punten:[{x,y:m,t:`(${x}, ${m})`,cls:'top',plaats:'onder'}],alt:`Grafiek van ${term(a,'x')} + ${b}/x voor x > 0 met het laagste punt (${x}, ${m})`}):GR.grafiek({v:{x0:-1,x1:10,y0:-1,y1:10},leeg:'De grafiek verschijnt als je klaar bent.',alt:'Leeg assenstelsel'}),
    steps:[{t:`Bereken het product van ${term(a,'x')} en ${b}/x`,tussen:true,type:'getal',hint:'De x valt weg.',velden:[{l:'p · q =',a:a*b}],diag:fouten(a*b,[[b,`Vergeet de ${a} niet.`],[a+b,'Vermenigvuldig. Niet optellen.']]),tip:`${a===1?'':a+' · '}x · ${b} : x.`,uit:`Het product is altijd ${a*b}, welke x je ook kiest.`},
      {t:'Voor welke x is de som het kleinst, en hoe groot is hij dan?',type:'getal',hint:`De twee termen moeten gelijk zijn: ${term(a,'x')} = ${b}/x.`,velden:[{l:'x =',a:x},{l:'kleinste waarde',a:m}],diagFn:w=>w[0]===x*x?`Neem nog de wortel: x² = ${x*x}.`:w[1]===a*x?'Dat is één term. Tel ze allebei op.':w[0]===-x?'x moet positief zijn.':'',tip:`2√${a*b} = 2 · ${a*x}.`,uit:`${term(a,'x')} = ${b}/x geeft x² = ${x*x}, dus x = ${x}. De som is ${a*x} + ${a*x} = ${m}.`}],res:`${term(a,'x')} + ${b}/x ≥ ${m}, gelijk bij x = ${x}`};
}
const PYT=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17]];
function vCauchy(){
  const [a,b,h]=kies(PYT),r=rnd(2,9),max=h*r;
  if(Math.random()<.6)return {chk:{soort:'cauchyMax',a,b,R:r*r},tag:'Cauchy-Schwarz',ask:'Voor alle getallen geldt: (ax + by)² ≤ (a² + b²)(x² + y²).',big:`x² + y² = ${r*r}. Wat is de grootste waarde van ${lin(a,b)}?`,cap:['Punten op een cirkel',`Alle punten met x² + y² = ${r*r} liggen op een cirkel.`],
    scene:f=>cirkelLijn(r,a,b,max,{lijn:f>=2,raak:f>=2}),
    steps:[{t:'Bereken a² + b²',tussen:true,type:'getal',hint:`a = ${a} en b = ${b}.`,velden:[{l:'a² + b² =',a:h*h}],diag:fouten(h*h,[[(a+b)**2,'Kwadrateer eerst apart. Tel dan op.'],[2*(a+b),'Kwadrateren is niet verdubbelen.'],[h,'Hier nog geen wortel nemen.']]),tip:`${a*a} + ${b*b}.`,uit:`${a*a} + ${b*b} = ${h*h}.`},
      {t:`Bereken de grootste waarde van ${lin(a,b)}`,type:'getal',hint:`(${lin(a,b)})² is hoogstens (a² + b²) · ${r*r}. Neem de wortel.`,velden:[{l:'grootste waarde',a:max}],diag:fouten(max,[[max*max,'Dat is het kwadraat. Neem nog de wortel.'],[h*r*r,`Neem ook de wortel van ${r*r}.`],[(a+b)*r,`x en y kunnen niet allebei ${r} zijn: dan is x² + y² te groot.`],[h*h*r,`Neem ook de wortel van ${h*h}.`]]),tip:`√(${h*h} · ${r*r}).`,uit:`√(${h*h} · ${r*r}) = ${h} · ${r} = ${max}. Dat lukt in (${nl(r2(a*r/h))}; ${nl(r2(b*r/h))}).`}],res:`x² + y² = ${r*r}: ${lin(a,b)} ≤ ${max}`};
  const c=h*r;
  return {chk:{soort:'cauchyMin',a,b,c},tag:'Cauchy-Schwarz andersom',ask:'Voor alle getallen geldt: (ax + by)² ≤ (a² + b²)(x² + y²).',big:`${lin(a,b)} = ${c}. Wat is de kleinste waarde van x² + y²?`,cap:['Zo dicht mogelijk bij O','x² + y² is het kwadraat van de afstand tot (0, 0).'],
    scene:f=>f>=2?cirkelLijn(r,a,b,c,{lijn:true,raak:true}):vlak({x0:-1,x1:Math.ceil(c/a*1.1)+1,y0:-1,y1:Math.ceil(c/b*1.1)+1},{iso:[{z:[a,b,c]}],alt:`De lijn ${lin(a,b)} = ${c}`}),
    steps:[{t:'Bereken a² + b²',tussen:true,type:'getal',hint:`a = ${a} en b = ${b}.`,velden:[{l:'a² + b² =',a:h*h}],diag:fouten(h*h,[[(a+b)**2,'Kwadrateer eerst apart. Tel dan op.'],[h,'Hier nog geen wortel nemen.']]),tip:`${a*a} + ${b*b}.`,uit:`${a*a} + ${b*b} = ${h*h}. Dus ${c}² ≤ ${h*h} · (x² + y²).`},
      {t:'Bereken de kleinste x² + y²',type:'getal',hint:`${c}² = ${c*c}. Deel door a² + b².`,velden:[{l:'x² + y² =',a:r*r}],diag:fouten(r*r,[[r,'Dat is de afstand. Je zoekt het kwadraat.'],[c*c,'Deel nog door a² + b².'],[c/(h*h),`Kwadrateer eerst ${c}.`],[(c/(a+b))**2*2,'x en y hoeven hier niet gelijk te zijn.']]),tip:`${c*c} : ${h*h}.`,uit:`${c*c} : ${h*h} = ${r*r}. Dat lukt in (${nl(r2(a*r/h))}; ${nl(r2(b*r/h))}).`}],res:`${lin(a,b)} = ${c}: x² + y² ≥ ${r*r}`};
}
function vDriehoek(){
  const a=rnd(2,9),b=a+rnd(1,8),lo=b-a+1,hi=a+b-1;
  return {chk:{soort:'driehoek',a,b},tag:'driehoeksongelijkheid',ask:'In een driehoek is elke zijde korter dan de andere twee samen.',big:`Twee zijden zijn ${a} en ${b}. De derde zijde is een geheel getal.`,cap:['Scharnier','Draai de twee zijden om hun gezamenlijke hoekpunt.'],
    scene:f=>f>=2?driehoek(a,b,r1((lo+hi)/2)):driehoek(a,b,r1((lo+hi)/2),`Een driehoek met zijden ${a} en ${b} en een onbekende derde zijde`),
    steps:[{t:'Wat is de grootste derde zijde?',tussen:true,type:'getal',hint:`Bij precies ${a} + ${b} ligt alles plat op één lijn. Dat is geen driehoek.`,velden:[{l:'grootste',a:hi}],diag:fouten(hi,[[a+b,'Dan liggen de zijden plat. Het moet echt korter zijn.'],[b,'Hij mag langer zijn dan elke zijde apart.']]),tip:`Kleiner dan ${a+b}.`,uit:`Kleiner dan ${a} + ${b} = ${a+b}, dus hoogstens ${hi}.`},
      {t:'Geef de kleinste en de grootste derde zijde',type:'getal',hint:`De derde zijde en ${a} moeten samen meer zijn dan ${b}. En ${a} + ${b} moet meer zijn dan de derde zijde.`,velden:[{l:'kleinste',a:lo},{l:'grootste',a:hi}],diagFn:w=>w[0]===b-a?`Met ${b-a} ligt het plat: ${b-a} + ${a} = ${b}.`:w[1]===a+b?`Met ${a+b} ligt het plat.`:w[0]===1&&lo!==1?`1 + ${a} is niet meer dan ${b}. Dan komen de zijden niet bij elkaar.`:'',tip:`Groter dan ${b} − ${a}, kleiner dan ${a} + ${b}.`,uit:`De derde zijde ligt tussen ${b-a} en ${a+b}. Geheel: van ${lo} tot en met ${hi}.`}],res:`Zijden ${a} en ${b}: derde zijde ${lo} tot en met ${hi}`};
}

/* Onderdeel 6 */
const parabool=(b,c,m,k,klaar,{alt}={})=>{const xs=[-(b-m)/2],top=-b/2,f=x=>x*x+b*x+c,p=[[top,f(top)],...xs.map(x=>[x,f(x)])],v=GR.venster([...p,[top-3,f(top)+9]],7);return GR.grafiek({v,f:[{f},...(klaar?[{f:x=>m*x+k,cls:'g-f2'}]:[])],punten:klaar===2?[{x:xs[0],y:f(xs[0]),t:'raakpunt',cls:'top'}]:[],alt:alt||`De parabool y = ${veelt(1,b,c)}${klaar?` en de lijn y = ${veelt(m,k)}`:''}`});};
function vRaak(){
  let b,m,c,h;do{h=kies([-3,-2,-1,1,2,3]);m=kies([-4,-3,-2,-1,1,2,3,4]);b=m+2*h;c=rnd(-3,8);}while(Math.abs(b)>6||b===0);const e=2*h,k=c-h*h;
  return {chk:{soort:'raak',b,c,m},tag:'lijn raakt parabool',ask:'Raken betekent: precies één gemeenschappelijk punt. Stel de formules gelijk. Dan moet D = 0.',big:`Voor welke k raakt y = ${veelt(m,0)} + k de parabool y = ${veelt(1,b,c)}?`,cap:['Raken','Schuif de lijn omhoog of omlaag.'],
    scene:f=>parabool(b,c,m,k,f>=2?2:0),
    steps:[{t:`Stel gelijk en breng alles naar links: x² + ex + (${nl(c)} − k) = 0. Wat is e?`,tussen:true,type:'getal',hint:`Trek ${veelt(m,0)} van ${veelt(b,0)} af.`,velden:[{l:'e =',a:e}],diag:fouten(e,[[b+m,`${veelt(m,0)} gaat naar de andere kant. Dan wisselt het teken.`],[-e,`Je hebt de aftrekking omgedraaid. Het is ${nl(b)} − ${hk(m)}.`],[b,`${veelt(m,0)} moet ook naar links.`]]),tip:`${nl(b)} − ${hk(m)}.`,uit:`${nl(b)} − ${hk(m)} = ${nl(e)}. Er staat x² ${plus(e,'x')} + (${nl(c)} − k) = 0.`},
      {t:'Los D = 0 op',type:'getal',hint:`D = ${hk(e)}² − 4 · (${nl(c)} − k).`,velden:[{l:'k =',a:k}],diag:fouten(k,[[c+h*h,'Let op het teken: −4 · (−k) is +4k.'],[c-e*e,'Deel ook door 4.'],[k-c,`Tel ${nl(c)} er nog bij.`],[-k,'Kijk nog eens naar het teken van k.']]),tip:`${e*e} − ${hk(4*c)} + 4k = 0.`,uit:`${e*e} = 4 · (${nl(c)} − k), dus ${nl(c)} − k = ${h*h} en k = ${nl(k)}. Het raakpunt heeft x = ${nl(-h)}.`}],res:`y = ${veelt(m,k)} raakt y = ${veelt(1,b,c)}`};
}
function vRaakRc(){
  const h=rnd(1,4),k=rnd(-5,4),c=k+h*h,v=GR.venster([[h+1,(h+1)**2+c],[-h-1,0],[0,k]],5);
  return {chk:{soort:'raakRc',c,k},tag:'raaklijn door een punt',ask:`Elke lijn door (0, ${nl(k)}) die niet verticaal is, heeft de vorm y = mx ${plus(k)}.`.replace('+ 0','').replace('mx .','mx.'),big:`Voor welke m raakt zo'n lijn de parabool y = ${veelt(1,0,c)}?`,cap:['Twee raaklijnen','De parabool is symmetrisch.'],
    scene:f=>GR.grafiek({v,f:[{f:x=>x*x+c},...(f>=2?[{f:x=>2*h*x+k,cls:'g-f2'},{f:x=>-2*h*x+k,cls:'g-f2'}]:[])],punten:[{x:0,y:k,t:`(0, ${nl(k)})`},...(f>=2?[{x:h,y:h*h+c,cls:'top'},{x:-h,y:h*h+c,cls:'top'}]:[])],alt:`De parabool y = ${veelt(1,0,c)} en het punt (0, ${nl(k)})${f>=2?` met de twee raaklijnen, rc ${2*h} en ${nl(-2*h)}`:''}`}),
    steps:[{t:`Gelijkstellen geeft x² − mx + r = 0. Wat is r?`,tussen:true,type:'getal',hint:`Breng ${nl(k)} naar links.`,velden:[{l:'r =',a:h*h}],diag:fouten(h*h,[[c+k,`${nl(k)} gaat naar de andere kant. Dan wisselt het teken.`],[k-c,'Andersom aftrekken.'],[c,`Trek ${nl(k)} er nog af.`]]),tip:`${nl(c)} − ${hk(k)}.`,uit:`${nl(c)} − ${hk(k)} = ${h*h}. Er staat x² − mx + ${h*h} = 0.`},
      {t:'Los D = 0 op. Geef allebei de waarden',type:'getal',paar:true,hint:'D = m² − 4r. Een kwadraat is twee keer mogelijk: positief en negatief.',velden:[{l:'m =',a:2*h},{l:'of m =',a:-2*h}],diagFn:w=>w[0]===w[1]?'Er zijn twee verschillende waarden. Denk aan de negatieve wortel.':Math.abs(w[0])===h&&Math.abs(w[1])===h?'Je vergat de 4 in D = m² − 4r.':w.includes(4*h*h)?'Neem nog de wortel.':'',tip:`m² = ${4*h*h}.`,uit:`m² = 4 · ${h*h} = ${4*h*h}, dus m = ${2*h} of m = ${nl(-2*h)}.`}],res:`Raaklijnen aan y = ${veelt(1,0,c)} door (0, ${nl(k)}): m = ±${2*h}`};
}
function vAantal(){
  let b,c,m,k,D;const doel=kies([0,1,2]);do{b=rnd(-5,5);m=rnd(-4,4);c=rnd(-5,6);k=rnd(-6,8);D=(b-m)**2-4*(c-k);}while((D>0?2:D===0?1:0)!==doel||D>40||D<-24||b===m||m===0||c===k);
  const e=b-m,r=c-k,A=['geen','één: de lijn raakt','twee'],g=doel;
  return {chk:{soort:'aantal',b,c,m,k},tag:'aantal snijpunten',ask:'D > 0: twee snijpunten. D = 0: raken. D < 0: geen gemeenschappelijk punt.',big:`Hoeveel punten hebben y = ${veelt(1,b,c)} en y = ${veelt(m,k)} samen?`,cap:['Lijn en parabool','D telt de snijpunten.'],
    scene:f=>f>=2?parabool(b,c,m,k,doel===1?2:1):leeg(8,8),
    steps:[{t:'Stel gelijk, breng alles naar links en bereken D',tussen:true,type:'getal',hint:`Er komt x² ${plus(e,'x')} ${plus(r)} = 0.`,velden:[{l:'D =',a:D}],diag:fouten(D,[[e*e+4*r,`Het is min 4 · ${hk(r)}.`],[b*b-4*c,'Dat is D van de parabool alleen. Trek eerst de lijn eraf.'],[-e*e-4*r,'Een kwadraat is nooit negatief.'],[e*e-r,'Vergeet de 4 niet.']]),tip:`D = ${hk(e)}² − 4 · ${hk(r)}.`,uit:`D = ${e*e} − ${hk(4*r)} = ${nl(D)}.`},
      {t:'Hoeveel gemeenschappelijke punten?',type:'keuze',hint:'Kijk naar het teken van D bij de vergelijking lijn = parabool.',opts:A.map((t,i)=>({t,ok:i===g,f:i===g?undefined:`D = ${nl(D)}. Dat is ${D>0?'groter dan 0':D<0?'kleiner dan 0':'precies 0'}.`})),uit:`D = ${nl(D)}, dus ${['er is geen snijpunt','de lijn raakt de parabool','er zijn twee snijpunten'][g]}.`}],res:`y = ${veelt(1,b,c)} en y = ${veelt(m,k)}: ${A[g].split(':')[0]}`};
}
function vParam(){
  let a,c;do{a=rnd(1,4);c=rnd(1,16);}while(!kwadraat(a*c)||c===a);const w=2*Math.sqrt(a*c);
  return {chk:{soort:'param',a,c},tag:'parameter en discriminant',ask:'De letter p staat voor een getal dat je mag kiezen: een parameter.',big:`Voor welke p heeft ${term(a,'x²')} + px + ${c} = 0 precies één oplossing?`,cap:['Precies één','Dan raakt de parabool de x-as.'],
    scene:f=>{const X=Math.max(4,Math.ceil(w/2/a)+2),Y=Math.max(8,c+4);return f>=1?GR.grafiek({v:{x0:-X,x1:X,y0:-3,y1:Y},f:[{f:x=>a*x*x+w*x+c},{f:x=>a*x*x-w*x+c,cls:'g-f2'}],punten:[{x:-w/2/a,y:0,cls:'top'},{x:w/2/a,y:0,cls:'top'}],alt:`Twee parabolen die de x-as raken: p = ${w} en p = ${nl(-w)}`}):leeg(X,Y);},
    steps:[{t:'Los D = 0 op. Geef allebei de waarden',type:'getal',paar:true,hint:`D = p² − 4 · ${a} · ${c}.`,velden:[{l:'p =',a:w},{l:'of p =',a:-w}],diagFn:q=>q[0]===q[1]?'Er zijn twee waarden: een positieve en een negatieve.':q.some(x=>Math.abs(x)===w/2)?'Je vergat de 4 in D = b² − 4ac.':q.some(x=>x===4*a*c)?'Neem nog de wortel.':'',tip:`p² = ${4*a*c}.`,uit:`p² = ${4*a*c}, dus p = ${w} of p = ${nl(-w)}.`}],res:`${term(a,'x²')} + px + ${c} = 0 met één oplossing: p = ±${w}`};
}
function vAltijd(){
  const h=rnd(1,6),c=h*h,w=2*h,strikt=Math.random()<.6,A=`−${w} < p < ${w}`,B=`−${w} ≤ p ≤ ${w}`,o=strikt?A:B;
  return {chk:{soort:'altijd',c,strikt},tag:'altijd positief',ask:strikt?'Boven de x-as betekent: groter dan 0. De parabool mag de x-as dus ook niet raken.':'Nergens onder de x-as betekent: groter dan of gelijk aan 0. Raken mag.',big:`Voor welke p ligt y = x² + px + ${c} ${strikt?'overal boven de x-as':'nergens onder de x-as'}?`,cap:['Parabool en x-as','Verander p. Dan schuift de parabool.'],
    scene:f=>GR.grafiek({v:{x0:-h-4,x1:h+4,y0:-Math.ceil(c*.3)-2,y1:c+6},f:f>=2?[{f:x=>x*x+(h/2)*x+c},{f:x=>x*x+w*x+c,cls:'g-f2'},{f:x=>x*x-w*x+c,cls:'g-f2'}]:[],leeg:f>=2?undefined:'De grafiek verschijnt als je klaar bent.',alt:f>=2?`Drie parabolen. Bij p = ${w} en p = ${nl(-w)} raakt de parabool de x-as. Daartussen ligt hij erboven`:'Leeg assenstelsel'}),
    steps:[{t:'Wat moet er gelden voor D = p² − 4 · '+c+'?',tussen:true,type:'keuze',hint:'Hoeveel punten op de x-as mogen er zijn?',opts:opties(strikt?'D < 0':'D ≤ 0',[[strikt?'D ≤ 0':'D < 0',strikt?'Bij D = 0 raakt de parabool de x-as. Daar is y = 0, niet groter dan 0.':'Raken mag ook. Dan is D = 0.'],['D > 0','Dan zijn er twee snijpunten met de x-as. Daartussen is y negatief.'],['D ≥ 0','Dan zijn er punten op de x-as. Bij D > 0 zelfs punten eronder.']]),uit:strikt?'Geen enkel punt op de x-as: D < 0.':'Hoogstens één punt op de x-as: D ≤ 0.'},
      {t:'Kies de waarden van p',type:'keuze',hint:`p² moet ${strikt?'kleiner zijn dan':'hoogstens'} ${4*c} zijn.`.replace('kleiner zijn dan '+4*c+' zijn','kleiner zijn dan '+4*c),opts:opties(o,[[strikt?B:A,strikt?`Bij p = ${w} raakt de parabool de x-as. Dat mag niet.`:`Bij p = ${w} raakt de parabool de x-as. Dat mag hier wel.`],[strikt?`p < −${w} of p > ${w}`:`p ≤ −${w} of p ≥ ${w}`,`Test p = 0: x² + ${c} ligt zeker boven de x-as.`],[strikt?`p < ${w}`:`p ≤ ${w}`,`Test p = −${w+2}: dan is p² groter dan ${4*c}.`]]),uit:`p² ${strikt?'<':'≤'} ${4*c} geldt voor ${o}.`}],res:`x² + px + ${c} ${strikt?'> 0':'≥ 0'} voor elke x: ${o}`};
}
function vBereik(){
  const c=rnd(1,3),h=kies([.5,1,1.5,2,3]),m=rnd(-2,5),a=2*c*h*kies([1,-1]),C2=c*c,lo=m-h,hi=m+h,T1=`${veelt(m,a,m*C2)}`,no=`x² + ${C2}`,x=c*(a>0?1:-1),f=t=>(m*t*t+a*t+m*C2)/(t*t+C2),v={x0:-4*c-2,x1:4*c+2,y0:Math.min(-1,lo-1.5),y1:Math.max(1,hi+1.5)},d=(s='−',k=4*C2)=>`D = ${a*a} ${s} ${k===1?'':k}(${nl(m)} − y)²`;
  return {chk:{soort:'bereik',m,a,C2},tag:'bereik van een breuk',ask:`Stel de breuk gelijk aan y en vermenigvuldig met ${no}. Dan staat er: (${nl(m)} − y)x² ${plus(a,'x')} + ${C2===1?'':C2}(${nl(m)} − y) = 0. Er is een x als D ≥ 0.`,big:`Welke waarden heeft y = (${T1}) / (${no})?`,cap:['Bereik','Het bereik zijn alle y-waarden die voorkomen.'],
    scene:g=>g>=2?GR.grafiek({v,f:[{f}],hlijn:[{y:lo,t:nl(lo)},{y:hi,t:nl(hi)}],punten:[{x,y:hi,cls:'top'},{x:-x,y:lo,cls:'top'}],alt:`De grafiek van de breuk ligt tussen y = ${nl(lo)} en y = ${nl(hi)}`}):leeg(6,6),
    steps:[{t:'Welke D hoort bij deze vergelijking in x?',tussen:true,type:'keuze',hint:'D = b² − 4ac. Hier bevatten a en c allebei de letter y.',opts:opties(d(),[[d('+'),'D is b² min 4ac, niet plus.'],[d('−',C2),'Je vergat de 4 uit 4ac.'],[`D = ${nl(Math.abs(a))} − ${4*C2}(${nl(m)} − y)²`,`Kwadrateer het getal voor de x: ${hk(a)}².`]]),uit:`a = ${nl(m)} − y, b = ${nl(a)} en c = ${C2===1?'':`${C2} · `}(${nl(m)} − y). Dus ${d()}.`},
      {t:'Los D ≥ 0 op. Wat zijn de kleinste en de grootste y?',type:'getal',hint:`(${nl(m)} − y)² is hoogstens ${a*a} : ${4*C2} = ${nl(h*h)}.`,velden:[{l:'kleinste y',a:lo},{l:'grootste y',a:hi}],diagFn:w=>w[0]===hi&&w[1]===lo?'Je hebt ze omgewisseld.':w[0]===-h&&w[1]===h?`Dat is ${nl(m)} − y. Reken nog om naar y.`:w[1]===m+h*h?'Neem nog de wortel.':'',tip:`y ligt hoogstens ${nl(h)} van ${nl(m)} af.`,uit:`${nl(m)} − y ligt tussen −${nl(h)} en ${nl(h)}. Dus y loopt van ${nl(lo)} tot en met ${nl(hi)}.`}],res:`(${T1}) / (${no}): van ${nl(lo)} tot en met ${nl(hi)}`};
}

/* Onderdeel 7 */
const OPL=['drie verschillende','twee verschillende (één telt dubbel)','één, en die telt één keer','één, en die telt drie keer'],soortD=(p,q)=>{const D=Dder(p,q);return D>0?0:D<0?2:p===0?3:1;};
function vDerde(){
  let p,q,D;const s=kies([0,0,1,1,2,2,3]);if(s===3)p=q=0;else if(s===1){const k=kies([1,2,-1,-2]);p=-3*k*k;q=2*k**3;}else do{p=rnd(-7,3);q=rnd(-6,6);}while(soortD(p,q)!==s||(p===0&&q===0));D=Dder(p,q);const A=-4*p**3+0,B=-27*q*q+0;
  return {chk:{soort:'derde',p,q},tag:'aantal oplossingen',ask:'Bij x³ + px + q = 0 hoort D = −4p³ − 27q². D > 0: drie verschillende reële oplossingen. D < 0: één. D = 0: er valt iets samen.',big:`${derde(p,q)} = 0`,cap:['Derdegraadsvergelijking',`p = ${nl(p)} en q = ${nl(q)}.`],
    scene:f=>f>=3?derdeBeeld(p,q):leeg(4,8),
    steps:[{t:'Bereken de twee delen van D',tussen:true,type:'getal',hint:`p = ${nl(p)} en q = ${nl(q)}. Een negatief getal tot de derde macht blijft negatief.`,velden:[{l:'−4p³ =',a:A},{l:'−27q² =',a:B}],diagFn:w=>w[0]===-A&&A?'Let op het teken van −4p³. Min keer min is plus.':w[1]===-B&&B?'q² is nooit negatief. −27q² is dus nooit positief.':w[0]===-12*p&&p?'p³ is p · p · p, niet 3 · p.':'',tip:`p³ = ${nl(p**3+0)} en q² = ${q*q}.`,uit:`−4 · ${hk(p**3+0)} = ${nl(A)} en −27 · ${q*q} = ${nl(B)}.`},
      {t:'Bereken D',tussen:true,type:'getal',hint:'Tel de twee delen bij elkaar op.',velden:[{l:'D =',a:D+0}],diag:fouten(D,[[A-B,`${nl(B)} is al negatief. Tel het erbij op.`],[-D,'Kijk nog eens naar het teken.']]),tip:`${nl(A)} + ${hk(B)}.`,uit:`D = ${nl(A)} ${B<0?`− ${nl(-B)}`:'− 0'} = ${nl(D)}.`},
      {t:'Hoeveel reële oplossingen zijn er?',type:'keuze',hint:'Bereken D en kijk naar het teken. Bij D = 0 kijk je ook of p en q allebei 0 zijn.',opts:OPL.map((t,i)=>({t,ok:i===soortD(p,q),f:i===soortD(p,q)?undefined:`D = ${nl(D)}.${D===0?(p?' p en q zijn niet 0, dus er is een dubbele en een losse oplossing.':' Er staat x³ = 0.'):D>0?' Dat is positief.':' Dat is negatief.'}`})),uit:[`D > 0: de grafiek snijdt de x-as drie keer.`,`D = 0: de grafiek raakt de x-as en snijdt hem op een andere plek.`,`D < 0: de grafiek snijdt de x-as één keer.`,'x³ = 0 heeft alleen x = 0. Die telt drie keer.'][soortD(p,q)]}],res:`${derde(p,q)} = 0: D = ${nl(D)}, ${OPL[soortD(p,q)]}`};
}
function vGrens(){
  const k=rnd(1,4),p=-3*k*k,q=2*k**3,om=Math.random()<.35;
  if(om)return {chk:{soort:'grensP',q},tag:'grens D = 0',ask:'D = −4p³ − 27q². Bij D = 0 heeft de vergelijking een dubbele oplossing (als q niet 0 is).',big:`Voor welke p heeft x³ + px + ${q} = 0 een dubbele oplossing?`,cap:['Raken','De grafiek raakt dan de x-as.'],
    scene:f=>f>=2?derdeBeeld(p,q):leeg(4,8),
    steps:[{t:'Hoe groot is dan p³?',tussen:true,type:'getal',hint:`−4p³ = 27 · ${q}².`,velden:[{l:'p³ =',a:p**3}],diag:fouten(p**3,[[-(p**3),'Let op het minteken: −4p³ moet positief zijn.'],[-27*q*q,'Deel nog door 4.'],[27*q*q,'Deel nog door −4.']]),tip:`27 · ${q*q} = ${27*q*q}. Deel door −4.`,uit:`p³ = −${27*q*q} : 4 = ${nl(p**3)}.`},
      {t:'Bereken p',type:'getal',hint:'Los D = 0 op en neem de derdemachtswortel.',velden:[{l:'p =',a:p}],diag:fouten(p,[[-p,'p³ is negatief, dus p ook.'],[p**3,'Neem nog de derdemachtswortel.']]),tip:`Welk getal tot de derde is ${nl(p**3)}?`,uit:`${hk(p)}³ = ${nl(p**3)}, dus p = ${nl(p)}. De dubbele oplossing is x = ${k}.`}],res:`x³ + px + ${q} = 0 met een dubbele oplossing: p = ${nl(p)}`};
  return {chk:{soort:'grensQ',p},tag:'grens D = 0',ask:'D = −4p³ − 27q². Bij D = 0 (en p niet 0) zijn er precies twee verschillende oplossingen.',big:`Voor welke q heeft x³ ${plus(p,'x')} + q = 0 precies twee verschillende oplossingen?`,cap:['Omhoog en omlaag','q schuift de grafiek op en neer.'],
    scene:f=>f>=2?GR.grafiek({v:{x0:-2*k-1,x1:2*k+1,y0:-Math.ceil(4.6*k**3)-1,y1:Math.ceil(4.6*k**3)+1},f:[{f:x=>x**3+p*x+q},{f:x=>x**3+p*x-q,cls:'g-f2'}],punten:[{x:k,y:0,cls:'top'},{x:-2*k,y:0,cls:'top'},{x:-k,y:0,cls:'top'},{x:2*k,y:0,cls:'top'}],alt:`Twee grafieken die de x-as raken: q = ${q} en q = ${nl(-q)}`}):leeg(4,8),
    steps:[{t:'Hoe groot is dan q²?',tussen:true,type:'getal',hint:`27q² = −4 · ${hk(p)}³.`,velden:[{l:'q² =',a:q*q}],diag:fouten(q*q,[[-4*p**3,'Deel nog door 27.'],[-q*q,'q² is nooit negatief. Let op: p³ is negatief.']]),tip:`−4 · ${hk(p**3)} = ${-4*p**3}.`,uit:`−4p³ = ${-4*p**3} en ${-4*p**3} : 27 = ${q*q}.`},
      {t:'Geef allebei de waarden van q',type:'getal',paar:true,hint:'Los D = 0 op. Neem de positieve en de negatieve wortel.',velden:[{l:'q =',a:q},{l:'of q =',a:-q}],diagFn:w=>w[0]===w[1]?'Er zijn twee waarden: een positieve en een negatieve.':w.includes(q*q)?'Neem nog de wortel.':'',tip:`√${q*q}.`,uit:`q = ${q} of q = ${nl(-q)}. Tussen die waarden zijn er drie oplossingen.`}],res:`x³ ${plus(p,'x')} + q = 0 met twee oplossingen: q = ±${q}`};
}
function vTeken(){
  const s=kies([0,1,2]);let p,q;if(s===1){const k=kies([1,-1,2,-2]);p=-3*k*k;q=2*k**3;}else do{p=rnd(-6,3);q=rnd(-6,6);}while(soortD(p,q)!==s||Math.abs(Dder(p,q))<60);
  const D=Dder(p,q),A=['D > 0','D = 0','D < 0'],n=derdeOpl(p,q).length;
  return {chk:{soort:'teken',p,q},tag:'grafiek → D',ask:'Dit is de grafiek van y = x³ + px + q. Je hoeft p en q niet te weten.',big:'Wat weet je van D = −4p³ − 27q²?',cap:['Kijk naar de x-as','Tel snijden en raken.'],
    scene:f=>derdeBeeld(p,q,{punten:f>=2,alt:f>=2?undefined:`Een derdegraads grafiek. ${s===1?'Hij raakt de x-as op de ene plek en snijdt hem op een andere plek':s===0?'Hij gaat drie keer door de x-as':'Hij gaat één keer door de x-as'}`}),
    steps:[{t:'Hoeveel verschillende punten heeft de grafiek op de x-as?',tussen:true,type:'getal',hint:'Raken telt als één punt.',velden:[{l:'aantal',a:n}],diag:fouten(n,[[s===1?3:NaN,'Het raakpunt is één punt. Het telt wel dubbel, maar het is één x.'],[s===2?3:NaN,'Kijk alleen naar de x-as, niet naar bochten.']]),tip:'Volg de grafiek van links naar rechts.',uit:s===1?'Eén keer raken en één keer snijden: twee punten.':`${n===1?'Eén punt':'Drie punten'}.`},
      {t:'Kies wat klopt',type:'keuze',hint:'Drie punten, een raakpunt of één snijpunt: wat hoort waarbij?',opts:A.map((t,i)=>({t,ok:i===s,f:i===s?undefined:['Dan zijn er drie verschillende snijpunten.','Dan raakt de grafiek de x-as, of er staat x³ = 0.','Dan is er maar één snijpunt, zonder raken.'][i]})),uit:['Drie snijpunten: D > 0.','Raken: D = 0.','Eén snijpunt en geen raakpunt: D < 0.'][s]}],res:`y = ${derde(p,q)}: ${A[s]} (D = ${nl(D)})`};
}
function vWortels(){
  let r,s,t;do{r=rnd(-4,4);s=rnd(-4,4);t=-(r+s);}while(r===s||r===t||s===t||!r||!s||!t||Math.abs(r-s)*Math.abs(r-t)*Math.abs(s-t)>90);const [a,b,c]=[Math.abs(r-s),Math.abs(r-t),Math.abs(s-t)],D=(a*b*c)**2,p=r*s+r*t+s*t,q=-r*s*t;
  return {chk:{soort:'wortels',r,s,p,q},tag:'D uit de oplossingen',ask:'Bij x³ + px + q = 0 zijn de drie oplossingen samen 0, want er is geen term met x². D is het kwadraat van het product van de drie verschillen.',big:`Twee oplossingen zijn ${nl(r)} en ${nl(s)}. Bereken D.`,cap:['Drie nulpunten','Hoe dichter bij elkaar, hoe kleiner D.'],
    scene:f=>f>=2?derdeBeeld(p,q):GR.grafiek({v:{x0:-9,x1:9,y0:-9,y1:9},punten:[{x:r,y:0,t:nl(r)},{x:s,y:0,t:nl(s)}],alt:`De x-as met de oplossingen ${nl(r)} en ${nl(s)}`}),
    steps:[{t:'Wat is de derde oplossing?',tussen:true,type:'getal',hint:'De drie oplossingen zijn samen 0.',velden:[{l:'x =',a:t}],diag:fouten(t,[[-t,'De som moet 0 worden. Wissel het teken.'],[r*s,'Tel op. Niet vermenigvuldigen.']]),tip:`${nl(r)} ${plus(s)} + x = 0.`,uit:`${nl(r)} ${plus(s)} ${plus(t)} = 0. De derde is ${nl(t)}.`},
      {t:'Bereken D',type:'getal',hint:`De derde oplossing vind je met som 0. Bereken de drie verschillen, vermenigvuldig ze en neem het kwadraat.`,velden:[{l:'D =',a:D}],diag:fouten(D,[[a*b*c,'Neem nog het kwadraat.'],[-D,'Een kwadraat is nooit negatief.'],[a*a+b*b+c*c,'Vermenigvuldig de verschillen. Niet optellen.']]),tip:`(${a} · ${b} · ${c})².`,uit:`De verschillen zijn ${a}, ${b} en ${c}. D = (${a} · ${b} · ${c})² = ${a*b*c}² = ${D}.`}],res:`Oplossingen ${nl(r)}, ${nl(s)} en ${nl(t)}: D = ${D}`};
}
function vDubbel(){
  const k=kies([1,2,3,4,-1,-2,-3,-4]),p=-3*k*k,q=2*k**3;
  return {chk:{soort:'dubbel',p,q},tag:'dubbele oplossing',ask:'Bij een dubbele oplossing k hoort x³ − 3k²x + 2k³ = (x − k)²(x + 2k).',big:`${derde(p,q)} = 0 heeft D = 0. Wat zijn de oplossingen?`,cap:['Raken en snijden','Bij de dubbele oplossing raakt de grafiek de x-as.'],
    scene:f=>f>=2?derdeBeeld(p,q):leeg(6,12),
    steps:[{t:'Hoe groot is k²?',tussen:true,type:'getal',hint:`Vergelijk −3k² met ${nl(p)}.`,velden:[{l:'k² =',a:k*k}],diag:fouten(k*k,[[-p,'Deel nog door 3.'],[p/3,'Een kwadraat is nooit negatief. Deel door −3.']]),tip:`${nl(p)} : −3.`,uit:`−3k² = ${nl(p)}, dus k² = ${k*k}.`},
      {t:'Geef de oplossingen',type:'getal',hint:`De dubbele is k. Het teken haal je uit 2k³ = ${nl(q)}. De andere is −2k.`,velden:[{l:'dubbele oplossing',a:k},{l:'andere oplossing',a:-2*k}],diagFn:w=>w[0]===-k&&w[1]===2*k?`Kijk naar het teken: 2k³ moet ${nl(q)} zijn.`:w[0]===-2*k&&w[1]===k?'Je hebt ze omgewisseld. Vul in: (x − k)² hoort bij de dubbele.':w[0]===k&&w[1]===2*k?'x + 2k = 0 geeft x = −2k.':'',tip:`k is ${Math.abs(k)} of −${Math.abs(k)}. Test 2k³.`,uit:`(x ${plus(-k)})²(x ${plus(2*k)}) = 0. Dubbel: x = ${nl(k)}. Los: x = ${nl(-2*k)}.`}],res:`${derde(p,q)} = 0: x = ${nl(k)} (dubbel) en x = ${nl(-2*k)}`};
}
const VRAGEN={vVoorwaarde,vVerhouding,vVoldoet,vStelsel,vKant,vAssen,vSnijpunt,vGebied,vInGebied,vMax,vMin,vUitersten,vIsolijn,vSchuif,vZijde,vGeheel,vSoort,vGemiddelden,vVasteSom,vVastProduct,vFunctie,vCauchy,vDriehoek,vRaak,vRaakRc,vAantal,vParam,vAltijd,vBereik,vDerde,vGrens,vTeken,vWortels,vDubbel};
const LEVELS=[
  {id:1,title:'Van verhaal naar voorwaarden',desc:'Maak ongelijkheden bij een verhaal. Denk ook aan x ≥ 0 en y ≥ 0.',ex:'hoogstens 20 kg: 4x + 3y ≤ 20',maak:beurt([vVoorwaarde,vVerhouding,vVoldoet,vStelsel])},
  {id:2,title:'Toegestaan gebied',desc:'Welke kant van de lijn? En waar liggen de hoekpunten?',ex:'x + y = 7 en x − y = 1 → (4, 3)',maak:beurt([vKant,vAssen,vSnijpunt,vGebied,vInGebied])},
  {id:3,title:'Lineair programmeren',desc:'Vul de hoekpunten in en kies de grootste of de kleinste waarde.',ex:'Z = 2x + 3y in (4, 3) is 17',maak:beurt([vMax,vMin,vUitersten])},
  {id:4,title:'Isolijnen',desc:'Schuif een lijn over het gebied. Eén beste punt, een hele zijde of geen.',ex:'2x + 3y = 6, 2x + 3y = 12, …',maak:beurt([vIsolijn,vSchuif,vZijde,vGeheel,vSoort])},
  {id:5,title:'Klassieke ongelijkheden',desc:'Gemiddelden, Cauchy-Schwarz en de driehoeksongelijkheid.',ex:'(a + b) : 2 ≥ √(ab)',maak:beurt([vGemiddelden,vVasteSom,vVastProduct,vFunctie,vCauchy,vDriehoek])},
  {id:6,title:'De discriminant als middel',desc:'Raken, een parameter en het bereik van een breuk.',ex:'x² + px + 1 = 0 met één oplossing: p = ±2',maak:beurt([vRaak,vRaakRc,vAantal,vParam,vAltijd,vBereik])},
  {id:7,title:'Discriminant van x³ + px + q',desc:'Drie, twee of één verschillende reële oplossing.',ex:'D = −4p³ − 27q²',maak:beurt([vDerde,vGrens,vTeken,vWortels,vDubbel])},
  {id:8,title:'Alles door elkaar',desc:'Kies zelf de goede aanpak.',ex:'mix',maak:beurt([vVoorwaarde,vVerhouding,vKant,vSnijpunt,vInGebied,vMax,vMin,vUitersten,vSchuif,vZijde,vGeheel,vSoort,vVasteSom,vVastProduct,vFunctie,vCauchy,vDriehoek,vRaak,vAantal,vAltijd,vBereik,vDerde,vGrens,vTeken,vDubbel])},
];
const TIMMER=[[2,5,40,'≤'],[1,1,11,'≤']],VTIM=kwadrant(19,11);
const startBeeld=()=>vlak(VTIM,{con:TIMMER,vul:true,punten:[{x:0,y:0},{x:0,y:8},{x:5,y:6,t:'beste punt'},{x:11,y:0}],iso:[{z:[3,5,45]},{z:[3,5,30],dun:true},{z:[3,5,15],dun:true}],alt:'Een gekleurd vierhoekig gebied tussen twee lijnen en de assen. Evenwijdige stippellijnen schuiven naar het beste hoekpunt'});

/* ---------- Vrij proberen ---------- */
const VM=14,VRIJ0={mode:'gebied',a1:6,b1:12,o1:'≤',a2:12,b2:8,o2:'≤',za:3,zb:2,x:3,y:2,heel:false,doel:1,s:10,a:2,p:-4,q:2};
function leesVrij(){
  const o=lees('vrij',null),v={...VRIJ0};if(!o||typeof o!=='object')return v;
  const g=(k,a,b,st=1)=>{if(typeof o[k]==='number'&&Number.isFinite(o[k]))v[k]=klem(Math.round(o[k]/st)*st,a,b);};
  for(const k of ['a1','b1','a2','b2'])g(k,1,13);g('za',0,9);g('zb',0,9);g('x',0,VM,.001);g('y',0,VM,.001);g('s',2,20);g('a',0,v.s,.5);g('p',-6,3,.5);g('q',-6,6,.5);if(!v.za&&!v.zb)v.za=1;
  for(const k of ['o1','o2'])if(o[k]==='≥')v[k]='≥';if(['gebied','gemiddelde','derde'].includes(o.mode))v.mode=o.mode;v.heel=o.heel===true;v.doel=o.doel===-1?-1:1;return v;
}
let V=leesVrij(),schuift=0;
const beeldRol=()=>svg.setAttribute('role',TAB==='vrij'?'group':'img');
tabs.forEach(b=>b.addEventListener('click',beeldRol));
/* Grens door (a, 0) en (0, b) als voorwaarde met gehele getallen. */
const grens=(a,b,o)=>{const g=ggd(a,b);return [b/g,a/g,a*b/g,o];};
const vrijCon=()=>[grens(V.a1,V.b1,V.o1),grens(V.a2,V.b2,V.o2)];
const rij2=(a,b,k='')=>`<tr${k}><td>${a}</td><td>${b}</td></tr>`;
function heelBeste(con,z,d){let m=null;for(let x=0;x<=VM;x++)for(let y=0;y<=VM;y++)if(binnen(con,x,y)){const w=z[0]*x+z[1]*y;if(!m||d*w>d*m.w+1e-9)m={x,y,w};}return m;}
const VV={x0:-1,x1:VM,y0:-1,y1:VM};
function vrijGebied(){
  const con=vrijCon(),alle=[...con,...NUL],z=[V.za,V.zb],Z=z[0]*V.x+z[1]*V.y,o=optimum(alle,z,V.doel),H=hoeken(alle),W=V.doel>0?'grootste':'kleinste',in_=binnen(alle,V.x,V.y),h=V.heel?heelBeste(alle,z,V.doel):null,raak=o.punten.length&&Math.abs(Z-o.w)<1e-6;
  toon(vlak(VV,{con,vul:true,roosterpunten:V.heel,punten:H.map(([x,y])=>({x,y})),iso:[{z:[...z,Z]}],
    handles:[{k:'a1',x:V.a1,y:0,naam:'Grens 1 op de x-as'},{k:'b1',x:0,y:V.b1,naam:'Grens 1 op de y-as'},{k:'a2',x:V.a2,y:0,naam:'Grens 2 op de x-as'},{k:'b2',x:0,y:V.b2,naam:'Grens 2 op de y-as'},{k:'z',x:V.x,y:V.y,naam:'Punt op de isolijn'}],
    alt:`Toegestaan gebied bij ${vw(con[0])} en ${vw(con[1])}, met ${H.length} hoekpunten. De isolijn heeft Z = ${nl(r2(Z))}`}));
  const t={leeg:'Geen enkel punt voldoet. Het gebied is leeg.',onbegrensd:'Het gebied loopt door. Z kan steeds groter worden.',zijde:`Een hele zijde is even goed: Z = ${nl(r2(o.w??0))}.`,punt:`De ${W} Z is ${nl(r2(o.w??0))} in ${punt((o.punten[0]||[0,0]).map(r2))}.`}[o.soort];
  caption(`Z = ${lin(...z)} = ${nl(r2(Z))}`,raak?`Je isolijn raakt het beste punt. ${t}`:in_?'Het bruine punt ligt in het gebied. Kan het beter? Schuif verder.':'Het bruine punt ligt buiten het gebied. Raakt de lijn het gebied nog?');
  $('#vtab').innerHTML=rij2('grens 1',vw(con[0]))+rij2('grens 2',vw(con[1]))+H.map(p=>rij2(`hoekpunt ${punt(p.map(r2))}`,`Z = ${nl(r2(z[0]*p[0]+z[1]*p[1]))}${o.punten.some(q=>q.join()===p.join())?' ✓ beste':''}`)).join('')+rij2(`${W} Z`,t)+(V.heel?rij2(`beste gehele punt tot en met ${VM}`,h?`(${h.x}, ${h.y}) met Z = ${h.w}`:'geen'):'');
  const b=$('#vbest');if(b)b.disabled=!o.punten.length;
}
function vrijGem(){
  const {s,a}=V,b=s-a,mg=Math.sqrt(a*b);
  toon(halveCirkel(a,b,{toonR:true,toonH:true,handle:true}));
  caption(`${nl(s/2)} ${a===b?'=':'≥'} ${nl(r2(mg))}`,a===b?'De twee gemiddelden zijn gelijk, want a = b.':'De hoogte past altijd onder de cirkel. Daarom is het meetkundig gemiddelde nooit groter.');
  $('#vtab').innerHTML=rij2('rekenkundig: (a + b) : 2',nl(s/2))+rij2('meetkundig: √(a · b)',nl(r2(mg)))+rij2('verschil',nl(r2(s/2-mg)))+rij2(`rechthoek van ${nl(a)} bij ${nl(b)}: omtrek`,nl(2*s))+rij2('en oppervlakte',nl(r2(a*b)));
}
/* Boven de grafiek van x³ + px + q, onder de kaart met p en q. De kromme is D = 0. */
const KP=p=>40+(p+6)*480/9,KQ=q=>420-q*14.6;
function derdeKaart(p,q,handle=true){
  const X=x=>280+x*62,Y=y=>150-y*8.6,u=derdeOpl(p,q),D=Dder(p,q);let s='';
  for(let x=-4;x<=4;x++)s+=L(X(x),14,X(x),286,{k:'#e3e8f0',d:1.2})+(x?T(X(x),170,nl(x),{m:15,k:ZACHT}):'');
  s+=L(16,150,544,150,{d:2})+L(280,14,280,286,{d:2})+T(538,138,'x',{m:18})+T(296,28,'y',{m:18});
  const l=[];for(let i=0;i<=300;i++){const x=-4.2+8.4*i/300,y=x**3+p*x+q;if(Math.abs(y)<=15.8)l.push([X(x),Y(y)]);}s+=WB.lijnpad(l,{k:BLAUW,d:4});
  s+=u.map(o=>Math.abs(o.x)<4.2?C(X(o.x),150,8,{k:o.m>1?2:1,d:2.5})+(o.m>1?T(X(o.x),132,`telt ${o.m} keer`,{m:16,k:BRUIN,a:o.x<0?'end':'start'}):''):'').join('');
  const r=[];for(let i=0;i<=60;i++){const a=-6+6*i/60;r.push([KP(a),KQ(2*Math.pow(-a/3,1.5))]);}const w=r.map(([a,b])=>[a,840-b]);
  s+=vak(40,KQ(6),480,KQ(-6)-KQ(6),{k:'#fff',d:1.5})+veelhoek([...r,...w.slice().reverse()],{k:'#cfe0f7',r:false})+L(40,KQ(0),520,KQ(0),{k:ZACHT,d:1.5})+L(KP(0),KQ(6),KP(0),KQ(-6),{k:ZACHT,d:1.5})+WB.lijnpad([...r,...w.slice().reverse()],{k:BLAUW,d:3});
  s+=T(KP(-4.6),KQ(0)+26,'drie',{m:18})+T(KP(1.6),KQ(-3.6)+6,'één oplossing',{m:18})+T(KP(-1.2),KQ(4)+6,'D = 0',{m:18,k:BLAUW})+T(512,KQ(0)-8,'p',{m:18,a:'end'})+T(KP(0)+12,KQ(6)+18,'q',{m:18,a:'start'});
  if(handle)s+=`<circle class="handle" data-k="pq" cx="${KP(p).toFixed(1)}" cy="${KQ(q).toFixed(1)}" r="14" tabindex="0" role="slider" aria-valuemin="-6" aria-valuemax="3" aria-valuenow="${p}" aria-valuetext="p is ${nl(p)}, q is ${nl(q)}" aria-label="Punt op de kaart van p en q. Verplaats met de pijltjes."/>`;else s+=C(KP(p),KQ(q),10,{k:2,d:3});
  return {...beeld(s,`Boven de grafiek van y = ${derde(p,q)} met ${u.length} ${u.length===1?'punt':'punten'} op de x-as. Onder een kaart met p en q: binnen de kromme zijn er drie oplossingen, erbuiten één. D is ${nl(r2(D))}`),venster:{x0:-6,x1:3,y0:-6,y1:6},omzet:(sx,sy)=>[(sx-40)*9/480-6,(420-sy)/14.6]};
}
function vrijDerde(){
  const {p,q}=V,D=Dder(p,q),u=derdeOpl(p,q);toon(derdeKaart(p,q));
  caption(`${derde(p,q)} = 0 · D = ${nl(r2(D))}`,D>0?'Drie verschillende oplossingen. Je punt ligt binnen de kromme.':D<0?'Eén reële oplossing. Je punt ligt buiten de kromme.':p?'D = 0: precies op de kromme. Twee oplossingen vallen samen.':'p = q = 0: x³ = 0. De enige oplossing telt drie keer.');
  $('#vtab').innerHTML=rij2('−4p³',nl(r2(-4*p**3+0)))+rij2('−27q²',nl(r2(-27*q*q+0)))+rij2('D',nl(r2(D+0)))+rij2('reële oplossingen',u.map(o=>`${Math.abs(o.x-r2(o.x))<1e-6?'':'≈ '}${nl(r2(o.x))}${o.m>1?` (telt ${o.m} keer)`:''}`).join(' en '));
  for(const k of ['p','q'])if($('#s_'+k))$('#s_'+k).value=V[k];
}
function vrijBeeld(){bewaar('vrij',V);({gebied:vrijGebied,gemiddelde:vrijGem,derde:vrijDerde})[V.mode]();for(const k of ['za','zb','s','a','p','q']){const o=$('#o_'+k);if(o)o.textContent=nl(V[k]);}if($('#s_a')){$('#s_a').max=V.s;$('#s_a').value=V.a;}}
/* De isolijn schuift in een korte beweging naar het beste punt. */
function schuifNaar([x,y]){
  const n=++schuift,x0=V.x,y0=V.y;let stil=true;try{stil=matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
  if(stil){V.x=x;V.y=y;vrijBeeld();return;}const t0=performance.now();
  const f=t=>{if(n!==schuift||TAB!=='vrij'||V.mode!=='gebied')return;const u=WB.glad(Math.min(1,(t-t0)/900));V.x=x0+(x-x0)*u;V.y=y0+(y-y0)*u;vrijBeeld();if(u<1)requestAnimationFrame(f);};requestAnimationFrame(f);
}
const VOORB=[['drie',-4,2],['D = 0',-3,2],['één',2,3],['p = q = 0',0,0]];
function renderVrij(){
  beeldRol();schuift++;const m=V.mode,druk=(k,v,t,aan)=>`<button type="button" class="chipbtn" data-${k}="${v}" aria-pressed="${aan}">${t}</button>`;
  const inh={gebied:()=>`<div class="pick"><h3>Maak je eigen gebied</h3><p>Sleep de vier blauwe punten op de assen. Zo verplaats je grens 1 en grens 2.</p>
      <div class="ov-rij"><span>Grens 1:</span>${druk('o1','≤','hoogstens (≤)',V.o1==='≤')}${druk('o1','≥','minstens (≥)',V.o1==='≥')}</div><div class="ov-rij"><span>Grens 2:</span>${druk('o2','≤','hoogstens (≤)',V.o2==='≤')}${druk('o2','≥','minstens (≥)',V.o2==='≥')}</div></div>
      <h3>Kies Z = ax + by</h3>${schuif('za','a',0,9,1,V.za)}${schuif('zb','b',0,9,1,V.zb)}
      <p>Sleep het bruine punt. De isolijn (stippellijn) gaat mee.</p>
      <div class="ov-rij">${druk('doel','1','grootste Z',V.doel>0)}${druk('doel','-1','kleinste Z',V.doel<0)}${druk('heel','1','gehele punten',V.heel)}</div>
      <div class="actions"><button type="button" class="btn" id="vbest">Schuif naar het beste punt</button><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>`,
    gemiddelde:()=>`<div class="pick"><h3>Verdeel een lijnstuk</h3><p>Sleep het punt op de lijn. Links ligt a, rechts ligt b.</p>${schuif('s','a + b',2,20,1,V.s)}${schuif('a','a',0,V.s,.5,V.a)}</div><div class="actions"><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>`,
    derde:()=>`<div class="pick"><h3>Kies p en q</h3><p>Sleep het punt op de kaart, of gebruik de schuiven.</p>${schuif('p','p',-6,3,.5,V.p)}${schuif('q','q',-6,6,.5,V.q)}</div><div class="ov-rij" role="group" aria-label="Voorbeelden"><span>Voorbeelden:</span>${VOORB.map(([t],i)=>`<button type="button" class="chipbtn" data-vb="${i}">${t}</button>`).join('')}</div><div class="actions"><button type="button" class="btn sec" id="vreset">Opnieuw</button></div>`};
  const tip={gebied:'Kun je een leeg gebied maken? En een gebied waarbij een hele zijde het beste is?',gemiddelde:'Waar is de hoogte het grootst? Wat is er dan met de rechthoek van a bij b?',derde:'Loop over de kromme. Wat doen twee van de drie oplossingen?'}[m];
  $('#left').innerHTML=`<section class="card ov-vrij">${vrijKop('<p><b>Gebied en isolijn:</b> verplaats de grenzen en zoek het beste punt.</p><p><b>Twee gemiddelden:</b> de straal van de halve cirkel is het rekenkundig gemiddelde van a en b. De hoogte is het meetkundig gemiddelde.</p><p><b>x³ + px + q:</b> kies p en q op een kaart en zie hoeveel oplossingen er zijn.</p>','Kies wat je wilt onderzoeken.')}
    <span class="seg" role="group" aria-label="Onderwerp">${[['gebied','Gebied en isolijn'],['gemiddelde','Twee gemiddelden'],['derde','x³ + px + q']].map(([k,t])=>`<button type="button" data-mode="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span>
    ${inh[m]()}<table class="telling"><tbody id="vtab"></tbody></table><p class="hand">${tip}</p></section>`;
  const opnieuw=(q)=>{renderVrij();$(q)?.focus();};
  $('#left').querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{V.mode=b.dataset.mode;opnieuw(`[data-mode="${V.mode}"]`);});
  for(const k of ['o1','o2'])$('#left').querySelectorAll(`[data-${k}]`).forEach(b=>b.onclick=()=>{V[k]=b.dataset[k];opnieuw(`[data-${k}="${V[k]}"]`);});
  $('#left').querySelectorAll('[data-doel]').forEach(b=>b.onclick=()=>{V.doel=+b.dataset.doel;opnieuw(`[data-doel="${V.doel}"]`);});
  $('#left').querySelectorAll('[data-heel]').forEach(b=>b.onclick=()=>{V.heel=!V.heel;opnieuw('[data-heel]');});
  $('#left').querySelectorAll('[data-vb]').forEach(b=>b.onclick=()=>{[,V.p,V.q]=VOORB[+b.dataset.vb];vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(i=>i.oninput=()=>{schuift++;const k=i.id.slice(2);V[k]=+i.value;if(k==='za'&&!V.za&&!V.zb){V.zb=1;$('#s_zb').value=1;}if(k==='zb'&&!V.za&&!V.zb){V.za=1;$('#s_za').value=1;}if(k==='s')V.a=Math.min(V.a,V.s);vrijBeeld();});
  $('#vreset').onclick=()=>{V={...VRIJ0,mode:V.mode};opnieuw('#vreset');};
  if($('#vbest'))$('#vbest').onclick=()=>{const o=optimum([...vrijCon(),...NUL],[V.za,V.zb],V.doel);if(o.punten.length)schuifNaar(o.punten[0]);};
  /* Grenzen lopen per 1, het punt op de isolijn per 0,5. */
  TK=m==='gebied'?{stap:.5,get:k=>k==='z'?[V.x,V.y]:k[0]==='a'?[V[k],0]:[0,V[k]],zet:(k,x,y)=>{schuift++;if(k==='z'){V.x=Math.max(0,x);V.y=Math.max(0,y);}else{const w=k[0]==='a'?x:y;V[k]=klem(sleepK!=null?Math.round(w):V[k]+Math.sign(w-V[k]),1,13);}vrijBeeld();},alleenX:{a1:1,a2:1},alleenY:{b1:1,b2:1}}
    :m==='gemiddelde'?{stap:.5,get:()=>[V.a,0],zet:(k,x)=>{V.a=klem(x,0,V.s);vrijBeeld();},alleenX:{a:1}}
    :{stap:.5,get:()=>[V.p,V.q],zet:(k,x,y)=>{V.p=klem(x,-6,3);V.q=klem(y,-6,6);vrijBeeld();}};
  vrijBeeld();
}

/* ---------- Uitleg ----------
   UX: de getallen van de voorbeelden, voor de test. */
const UX={con:TIMMER,z:[3,5],hoek:[5,6],best:45,zijde:[4,10,80],min:{con:[[3,1,9,'≥'],[1,2,8,'≥']],z:[4,3],p:[2,3],w:17},geheel:{con:[[2,4,15,'≤'],[3,1,10,'≤']],z:[3,4],S:[2.5,2.5],I:[1,3],w:15},leeg:[[1,1,3,'≤'],[1,2,8,'≥']],gem:[4,16],omtrek:24,product:49,cauchy:{a:1,b:2,r2:5,w:5,p:[1,2]},lagrange:{p:[4,2],c:8},raak:{b:-2,c:3,m:2,k:-1,x:2},bereik:[1/3,3],derde:{p:-5,q:2,D:392}};
const TP=[{x:0,y:8,t:'(0, 8)'},{x:5,y:6,t:'(5, 6)'},{x:11,y:0,t:'(11, 0)'}];
const niveau=(cs,alt)=>{const v=kwadrant(8.4,5.4);return GR.grafiek({v,segment:[{x1:0,y1:4,x2:8,y2:0,cls:'ov-grens'}],f:cs.map(c=>({f:x=>c/x,van:c/v.y1,tot:v.x1,cls:c===8?'g-f2':'g-spook'})),punten:[{x:4,y:2,t:'(4, 2): x · y = 8',cls:'top'},{x:1,y:3,t:'3',zonderStip:true},{x:1.4,y:5.5/1.4,t:'5,5',zonderStip:true}],alt});};
const WALKS=[
  {n:'Voorwaarden',s:[
    {id:'ov-letters',t:'Kies x en y',p:'Een timmerman maakt krukken en banken. Voor een kruk zijn 2 planken nodig, voor een bank 5. Eén meubel kost 1 uur. Schrijf eerst op wat je letters betekenen: <b>x is het aantal krukken</b> en <b>y is het aantal banken</b>. Dan kosten ze samen 2x + 5y planken en x + y uur.',sc:()=>blokken([['1 kruk',2],['1 bank',5]],'planken','2x + 5y')},
    {id:'ov-ongelijk',t:'Hoogstens is ≤, minstens is ≥',p:'Er zijn 40 planken en 11 uren. Meer mag niet, minder mag wel. Dat is <b>hoogstens</b>: 2x + 5y <b>≤</b> 40 en x + y ≤ 11. Staat er <b>minstens</b>, dan wordt het ≥. Precies 40 mag bij allebei. Zo’n regel heet een <b>voorwaarde</b>.',sc:()=>bord([['hoogstens 40 planken',LICHT],'2x + 5y ≤ 40',['hoogstens 11 uur',LICHT],'x + y ≤ 11'])},
    {id:'ov-nul',t:'Vergeet x ≥ 0 en y ≥ 0 niet',p:'Een computer denkt niet mee. Zonder extra regel mag hij −3 krukken kiezen. Daarom horen <b>x ≥ 0</b> en <b>y ≥ 0</b> erbij. Nul mag: alleen banken maken is ook een plan. Nu heb je vier voorwaarden.',sc:()=>bord(['2x + 5y ≤ 40','x + y ≤ 11',['x ≥ 0',ORANJE],['y ≥ 0',ORANJE]])}]},
  {n:'Toegestaan gebied',s:[
    {id:'ov-halfvlak',t:'Teken eerst de grens',p:'Neem 2x + 5y ≤ 40. De <b>grens</b> is de lijn 2x + 5y = 40. Twee punten zijn genoeg. Bij y = 0 is x = 20. Bij x = 0 is y = 8. De lijn verdeelt het vlak in twee <b>halfvlakken</b>.',sc:()=>vlak(kwadrant(21,11),{con:[TIMMER[0]],punten:[{x:20,y:0,t:'(20, 0)'},{x:0,y:8,t:'(0, 8)'}],alt:'De lijn 2x + 5y = 40 door (20, 0) en (0, 8)'})},
    {id:'ov-kant',t:'Welke kant? Vul een punt in',p:'Kies een punt dat niet op de lijn ligt. (0, 0) is het makkelijkst: 2 · 0 + 5 · 0 = 0, en 0 ≤ 40 klopt. Dus <b>de kant van (0, 0)</b> hoort erbij. Klopt het niet, dan is het de andere kant. Loopt de lijn door (0, 0)? Neem dan een ander punt.',sc:()=>vlak(kwadrant(21,11),{con:[TIMMER[0]],vul:true,punten:[{x:0,y:0,t:'0 ≤ 40 klopt'},{x:15,y:7,t:'65 ≤ 40 niet'}],alt:'De kant van (0, 0) is gekleurd. In (15, 7) is de uitkomst 65, dat is te veel'})},
    {id:'ov-gebied',t:'Alles tegelijk',p:'Doe hetzelfde met de andere voorwaarden. Het stuk waar <b>alles tegelijk</b> klopt, heet het <b>toegestane gebied</b>. Elk punt erin is een plan dat kan. Buiten het gebied klopt minstens één voorwaarde niet.',sc:()=>vlak(VTIM,{con:TIMMER,vul:true,punten:[{x:4,y:3,t:'kan'},{x:9,y:7,t:'kan niet'}],alt:'Het gebied onder allebei de lijnen is gekleurd. (4, 3) ligt erin, (9, 7) niet'})},
    {id:'ov-hoekpunt',t:'Hoekpunten uitrekenen',p:'Een <b>hoekpunt</b> is het snijpunt van twee grenzen. Los op: 2x + 5y = 40 en x + y = 11. Keer 2 geeft 2x + 2y = 22. Trek af: 3y = 18, dus <b>y = 6</b> en <b>x = 5</b>. Controleer: 10 + 30 = 40. De andere hoekpunten liggen op de assen.',sc:()=>vlak(VTIM,{con:TIMMER,vul:true,punten:[{x:0,y:0,t:'(0, 0)'},...TP],alt:'Het gebied met de hoekpunten (0, 0), (0, 8), (5, 6) en (11, 0)'})}]},
  {n:'Hoekpunten',s:[
    {id:'ov-doel',t:'Wat wil je zo groot mogelijk?',p:'Een kruk levert 3 tientjes op, een bank 5. De opbrengst is <b>Z = 3x + 5y</b>. Dat heet de <b>doelfunctie</b>. Zoek het punt in het gebied waar Z het grootst is. Dit heet <b>lineair programmeren</b>: alle formules geven rechte lijnen.',sc:()=>vlak(VTIM,{con:TIMMER,vul:true,punten:[{x:4,y:3,t:'Z = 27'},{x:1,y:5,t:'Z = 28'}],alt:'Het gebied met twee plannen: in (4, 3) is Z 27, in (1, 5) is Z 28'})},
    {id:'ov-hoek',t:'Kijk alleen naar de hoekpunten',p:'In het gebied liggen heel veel punten. Toch hoef je maar een paar te testen: heeft Z een grootste waarde, dan vind je die <b>ook in een hoekpunt</b>. (0, 0) geeft 0. (0, 8) geeft 40. (5, 6) geeft <b>45</b>. (11, 0) geeft 33. Het beste plan: 5 krukken en 6 banken.',sc:()=>vlak(VTIM,{con:TIMMER,vul:true,punten:[{x:0,y:0,t:'Z = 0'},{x:0,y:8,t:'Z = 40'},{x:5,y:6,t:'Z = 45'},{x:11,y:0,t:'Z = 33'}],alt:'De waarde van Z in elk hoekpunt: 0, 40, 45 en 33'})},
    {id:'ov-min',t:'Zo klein mogelijk',p:'Bij kosten zoek je de kleinste waarde. Neem 3x + y ≥ 9, x + 2y ≥ 8, x ≥ 0 en y ≥ 0. De kosten zijn Z = 4x + 3y. Het gebied loopt naar boven en rechts door. In (0, 9) is Z = 27, in (2, 3) is Z = <b>17</b>, in (8, 0) is Z = 32. Het minimum is 17.',sc:()=>vlak(kwadrant(10,10.5),{con:UX.min.con,vul:true,punten:[{x:0,y:9,t:'Z = 27'},{x:2,y:3,t:'Z = 17'},{x:8,y:0,t:'Z = 32'}],iso:[{z:[4,3,17]}],alt:'Een gebied dat naar rechtsboven doorloopt, met Z = 27, 17 en 32 in de hoekpunten'})}]},
  {n:'Isolijnen',s:[
    {id:'ov-iso',t:'Een lijn waarop Z gelijk is',p:'Alle punten met 3x + 5y = 15 geven Z = 15. Ze liggen op één lijn: een <b>isolijn</b> of <b>niveaulijn</b>. Voor Z = 30 krijg je een lijn die <b>evenwijdig</b> is. Schuif de lijn op tot hij het gebied nog net raakt. Dat gebeurt in (5, 6), bij Z = 45.',sc:startBeeld},
    {id:'ov-zijde',t:'Een hele zijde is even goed',p:'Verander de opbrengst in Z = 4x + 10y. Dat is 2 keer (2x + 5y). De isolijnen lopen nu <b>evenwijdig met een grens</b>. De laatste isolijn valt op de hele zijde van (0, 8) naar (5, 6). Overal op die zijde is Z = 80. Alle punten daar zijn even goed.',sc:()=>vlak(VTIM,{con:TIMMER,vul:true,punten:TP.slice(0,2),iso:[{z:[4,10,80]},{z:[4,10,50],dun:true},{z:[4,10,24],dun:true}],alt:'De isolijn van 4x + 10y = 80 valt samen met de zijde van (0, 8) naar (5, 6)'})},
    {id:'ov-geheel',t:'Alleen gehele getallen',p:'Neem 2x + 4y ≤ 15, 3x + y ≤ 10 en Z = 3x + 4y. Het beste hoekpunt is (2,5; 2,5) met Z = 17,5. Maar een halve kruk bestaat niet. Naar beneden afronden geeft (2, 2) met Z = 14. In <b>(1, 3)</b> is Z = <b>15</b>. Dat is beter. Kijk dus naar de gehele punten in het gebied, niet alleen naar afronden.',sc:()=>vlak(kwadrant(5,5),{con:UX.geheel.con,vul:true,roosterpunten:true,punten:[{x:2.5,y:2.5,open:true,t:'17,5'},{x:1,y:3,t:'15'},{x:2,y:2,t:'14',plaats:'onder'}],alt:'Gehele punten in het gebied. Het hoekpunt (2,5; 2,5) is niet geheel. (1, 3) geeft 15 en (2, 2) geeft 14'})},
    {id:'ov-soort',t:'Geen gebied of geen grens',p:'Bij x + y ≤ 3 en x + 2y ≥ 8 (met x en y niet negatief) is het gebied <b>leeg</b>: niets voldoet. Er is dan geen oplossing. Loopt een gebied door naar rechtsboven, dan is het <b>onbegrensd</b>. Z = x + y heeft daar geen grootste waarde. Een kleinste waarde kan er wel zijn.',sc:()=>vlak(kwadrant(8.5,6),{con:UX.leeg,vul:true,punten:[{x:1,y:1,t:'grens 2 klopt niet'},{x:4,y:3,t:'grens 1 klopt niet'}],alt:'Twee grenzen die samen geen gebied overlaten'})}]},
  {n:'Gemiddelden',s:[
    {id:'ov-gem',t:'Twee soorten gemiddelde',p:'Neem 4 en 16. Het <b>rekenkundig gemiddelde</b> is (4 + 16) : 2 = <b>10</b>. Het <b>meetkundig gemiddelde</b> is √(4 · 16) = √64 = <b>8</b>. Voor positieve getallen geldt altijd: (a + b) : 2 ≥ √(a · b). Ze zijn <b>alleen gelijk als a = b</b>.',sc:()=>halveCirkel(4,16,{toonR:true,toonH:true})},
    {id:'ov-rechthoek',t:'Vaste som: grootste product',p:'Een rechthoek heeft omtrek 24. Dan is x + y = 12, dus het gemiddelde is 6. De ongelijkheid zegt: √(x · y) ≤ 6, dus <b>x · y ≤ 36</b>. Gelijk alleen bij x = y = 6. Bij een vaste omtrek heeft het <b>vierkant</b> de grootste oppervlakte.',sc:()=>rechthoeken([[10,2,'10 bij 2\n20'],[8,4,'8 bij 4\n32'],[6,6,'6 bij 6\n36',2]],{kop:'omtrek steeds 24'})},
    {id:'ov-som',t:'Vast product: kleinste som',p:'Het werkt ook andersom. Zoek positieve x en y met x · y = 49. Dan is (x + y) : 2 ≥ √49 = 7, dus <b>x + y ≥ 14</b>. Gelijk alleen bij x = y = 7. Zo vind je ook de kleinste waarde van x + 49/x: dat is 14.',sc:()=>hyperbool(49,14,true)}]},
  {n:'Cauchy en driehoek',s:[
    {id:'ov-cauchy',t:'De ongelijkheid van Cauchy-Schwarz',p:'Voor alle getallen geldt: <b>(ax + by)² ≤ (a² + b²)(x² + y²)</b>. Neem x² + y² = 5 en zoek de grootste x + 2y. Hier is a = 1 en b = 2, dus (x + 2y)² ≤ 5 · 5 = 25. De grootste waarde is <b>5</b>, in (1, 2). Gelijk als (x, y) een veelvoud is van (a, b).',sc:()=>cirkelLijn(Math.sqrt(5),1,2,5,{lijn:true,raak:true,alt:'De cirkel x² + y² = 5 met de lijn x + 2y = 5, die raakt in (1, 2)'})},
    {id:'ov-driehoek',t:'De driehoeksongelijkheid',p:'Rechtdoor is het kortst. Daarom is in een driehoek elke zijde <b>korter dan de andere twee samen</b>. Twee zijden zijn 5 en 8? Dan ligt de derde tussen 8 − 5 = <b>3</b> en 8 + 5 = <b>13</b>. Bij precies 3 of 13 ligt alles plat op één lijn.',sc:()=>driehoek(5,8,9)},
    {id:'ov-lagrange',t:'Verdieping: de niveaulijn raakt',p:'Zoek de grootste x · y met x + 2y = 8. De niveaulijnen van x · y zijn krommen. Snijdt een kromme de lijn, dan kun je nog verder schuiven. In het beste punt <b>raken</b> ze elkaar: (4, 2) met x · y = <b>8</b>. Dit is het idee achter de <b>multiplicator van Lagrange</b>.',sc:()=>niveau([3,5.5,8],'De lijn x + 2y = 8 met niveaulijnen van x · y. Die van 8 raakt de lijn in (4, 2)')}]},
  {n:'Discriminant',s:[
    {id:'ov-raak',t:'Raken is D = 0',p:'Wanneer raakt y = 2x + k de parabool y = x² − 2x + 3? Stel gelijk: x² − 4x + (3 − k) = 0. Raken is precies één oplossing, dus <b>D = 0</b>: 16 − 4(3 − k) = 0. Dat geeft 3 − k = 4, dus <b>k = −1</b>. Het raakpunt is (2, 3).',sc:()=>GR.grafiek({v:{x0:-4,x1:7,y0:-4,y1:11},f:[{f:x=>x*x-2*x+3},{f:x=>2*x-1,cls:'g-f2'}],punten:[{x:2,y:3,t:'(2, 3)',cls:'top',plaats:'onder'}],alt:'De parabool y = x² − 2x + 3 en de lijn y = 2x − 1 raken elkaar in (2, 3)'})},
    {id:'ov-altijd',t:'Altijd boven de x-as',p:'x² + px + 49 is voor elke x groter dan 0 als de parabool de x-as nergens raakt of snijdt: <b>D &lt; 0</b>. Dus p² − 4 · 49 &lt; 0, dat is p² &lt; 196. Dat geldt voor <b>−14 &lt; p &lt; 14</b>. Bij p = 14 raakt de parabool de x-as. Dan is de uitkomst een keer 0.',sc:()=>GR.grafiek({v:{x0:-16,x1:16,y0:-15,y1:90},f:[{f:x=>x*x+6*x+49},{f:x=>x*x+14*x+49,cls:'g-f2'}],punten:[{x:-7,y:0,t:'p = 14',cls:'top',plaats:'onder'},{x:-3,y:40,t:'p = 6',cls:''}],alt:'Bij p = 6 ligt de parabool boven de x-as, bij p = 14 raakt hij de x-as'})},
    {id:'ov-bereik',t:'Het bereik van een breuk',p:'Welke waarden heeft y = (x² − x + 1) / (x² + x + 1)? De noemer is nooit 0. Vermenigvuldig: <b>(1 − y)x² − (1 + y)x + (1 − y) = 0</b>. Er is een x als D ≥ 0: (1 + y)² − 4(1 − y)² = (3 − y)(3y − 1) ≥ 0. Dus y loopt van <b>1/3 tot en met 3</b>. (Bij y = 1 is het geen tweedegraads, maar x = 0 voldoet.)',sc:()=>GR.grafiek({v:{x0:-8,x1:8,y0:-1,y1:4.5},f:[{f:x=>(x*x-x+1)/(x*x+x+1)}],hlijn:[{y:3,t:'3'},{y:1/3,t:'1/3'}],punten:[{x:-1,y:3,cls:'top'},{x:1,y:1/3,cls:'top'}],alt:'De grafiek van de breuk ligt tussen y = 1/3 en y = 3'})}]},
  {n:'x³ + px + q',s:[
    {id:'ov-derde',t:'Drie, twee of één',p:'De grafiek van y = x³ + px + q loopt van linksonder naar rechtsboven. Hij snijdt de x-as dus <b>altijd</b>. Is p negatief, dan heeft hij een top en een dal. Ligt de x-as ertussen, dan zijn er <b>drie</b> oplossingen. Raakt hij de top of het dal, dan <b>twee</b>. Anders <b>één</b>.',sc:()=>derdeBeeld(-5,2,{toppen:true})},
    {id:'ov-d3',t:'De discriminant D = −4p³ − 27q²',p:'Je hoeft niet te tekenen. Bij x³ − 5x + 2 = 0 is p = −5 en q = 2. D = −4 · (−125) − 27 · 4 = 500 − 108 = <b>392</b>. <b>D &gt; 0</b>: drie verschillende reële oplossingen. <b>D &lt; 0</b>: één. <b>D = 0</b>: er vallen oplossingen samen.',sc:()=>bord(['x³ − 5x + 2 = 0',['p = −5 en q = 2',LICHT],'D = −4 · (−125) − 27 · 4','D = 500 − 108 = 392',['D > 0: drie oplossingen',ORANJE]])},
    {id:'ov-kaart',t:'De kaart van p en q',p:'Elk punt op de kaart is één vergelijking. Op de kromme is D = 0. <b>Binnen</b> de kromme zijn er drie oplossingen, <b>erbuiten</b> één. Het punt (−3, 2) ligt erop: x³ − 3x + 2 = (x − 1)²(x + 2). Dus x = 1 telt <b>dubbel</b> en x = −2 één keer.',sc:()=>derdeKaart(-3,2,false)},
    {id:'ov-drie',t:'De punt van de kaart',p:'Bij <b>p = q = 0</b> staat er x³ = 0. D is 0, maar er is maar <b>één</b> oplossing: x = 0. Die telt <b>drie keer</b>. Bij D = 0 en p niet 0 zijn er precies twee verschillende oplossingen. Kijk bij D = 0 dus altijd of p en q allebei 0 zijn.',sc:()=>derdeKaart(0,0,false)}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'ov-f-keer',t:'Keer zoveel omgedraaid',p:'Er zijn minstens 3 keer zoveel banken (y) als krukken (x). <b>Fout:</b> 3y ≥ x. Test met getallen: bij 2 krukken horen minstens 6 banken. Het kleine aantal krijgt de 3: <b>y ≥ 3x</b>.',sc:()=>foutBeeld('3y ≥ x\n2 krukken en 1 bank mag dan ook','y ≥ 3x\n2 krukken: minstens 6 banken')},
    {id:'ov-f-teken',t:'Delen door een negatief getal',p:'Je schrijft x − 2y ≤ 6 als y = … <b>Fout:</b> y ≤ 0,5x − 3. Deel je door −2, dan <b>draait het teken om</b>: y ≥ 0,5x − 3. Test met (0, 0): 0 ≤ 6 klopt, en 0 ≥ −3 klopt ook.',sc:()=>foutBeeld('x − 2y ≤ 6\ny ≤ 0,5x − 3','x − 2y ≤ 6\ny ≥ 0,5x − 3')},
    {id:'ov-f-gelijk',t:'Een grens die je nooit haalt',p:'x² + 4 + 9/(x² + 4) is minstens 2√9 = 6. <b>Fout:</b> dus het minimum is 6. Gelijk kan alleen als x² + 4 = 3, en dat bestaat niet. Bij x = 0 krijg je 4 + 2,25 = <b>6,25</b>. Dat is het minimum. Controleer dus altijd of <b>gelijk</b> echt kan.',sc:()=>foutBeeld('som ≥ 6\ndus het minimum is 6','gelijk als x² + 4 = 3: kan niet\nminimum 6,25 bij x = 0')},
    {id:'ov-f-d3',t:'p³ en q² omwisselen',p:'Bij x³ − 6x + 4 = 0 is p = −6 en q = 4. <b>Fout:</b> −4 · 4³ − 27 · (−6)². De <b>p</b> hoort bij x en gaat tot de <b>derde</b>. De <b>q</b> staat los en gaat in het <b>kwadraat</b>. D = 864 − 432 = <b>432</b>.',sc:()=>foutBeeld('D = −4 · 4³ − 27 · (−6)²\nD = −1228','D = −4 · (−6)³ − 27 · 4²\nD = 864 − 432 = 432')}]}
];

const LAB={id:'optimaliseren-voorwaarden',titel:'Optimaliseren met voorwaarden',LEVELS,startBeeld,startCap:'Schuif naar het beste punt',WALKS,HULP,renderVrij,
  leerpadNoot:'Lijnen en stelsels herhaal je bij <a href="lijnenlab.html">Lijnen en stelsels</a>, ongelijkheden met één letter bij <a href="ongelijkhedenlab.html">Ongelijkheden</a>.',
  uitlegInfo:['Waar is dit goed voor?','Bijna elk bedrijf zoekt het beste plan binnen grenzen: zo veel mogelijk winst, zo weinig mogelijk afval, de kortste route. Computers lossen zulke problemen op met duizenden voorwaarden tegelijk. Hier leer je hoe dat werkt met twee.'],
  doelen:['Je kunt bij een verhaal voorwaarden opstellen, ook x ≥ 0 en y ≥ 0.','Je kunt het toegestane gebied tekenen en de hoekpunten berekenen.','Je kunt met de hoekpunten de grootste en de kleinste waarde van een lineaire formule vinden.','Je kunt met isolijnen zien welk punt het beste is, ook bij gehele getallen en bijzondere gebieden.','Je kunt ongelijkheden gebruiken om een grootste of kleinste waarde te vinden (gemiddelden, Cauchy-Schwarz, driehoek).','Je kunt met de discriminant een parameter of een bereik bepalen.','Je kunt met D = −4p³ − 27q² bepalen hoeveel reële oplossingen x³ + px + q = 0 heeft.'],
  opRij:`<table><thead><tr><th>Wat</th><th>Zo werkt het</th></tr></thead><tbody>
    <tr><td>hoogstens, minstens</td><td>≤ en ≥</td></tr>
    <tr><td>welke kant</td><td>vul een punt in dat niet op de lijn ligt</td></tr>
    <tr><td>beste punt</td><td>vul alle hoekpunten in, of schuif een isolijn</td></tr>
    <tr><td>twee gemiddelden</td><td>(a + b) : 2 ≥ √(ab), gelijk als a = b</td></tr>
    <tr><td>vaste som, vast product</td><td>het beste is x = y</td></tr>
    <tr><td>Cauchy-Schwarz</td><td>(ax + by)² ≤ (a² + b²)(x² + y²)</td></tr>
    <tr><td>driehoek</td><td>elke zijde &lt; de andere twee samen</td></tr>
    <tr><td>raken</td><td>D = 0</td></tr>
    <tr><td>x³ + px + q = 0</td><td>D = −4p³ − 27q²: positief 3, negatief 1 oplossing</td></tr></tbody></table>
    <p class="hand">Rekenkundig en meetkundig gemiddelde: voor getallen die niet negatief zijn.</p>`};
/* Wie tijdens "Speel alles af" de hulp opent, wil lezen: het afspelen stopt. */
document.addEventListener('click',e=>{if(speel&&e.target.closest('.uh-knop')){stopSpeel();const b=$('#wspeel');if(b)b.textContent='▶ Speel alles af';}});
