/* Gedeeld deel van de wiskundelabs: tekenen in een plat vlak waar één stap opzij even groot is als één stap omhoog.
   Zo blijven cirkels rond en hoeken echt. Voor meetkunde, vectoren en kegelsneden. Hoeken in graden.
   meetvlak(venster, K=>svg, {alt, assen, rooster, marge}) geeft een scène voor toon(); venster = {x0,x1,y0,y1} of een lijst punten.
   K heeft: S, lijn, vorm, cirkel, boog, hoek, recht, tekst, punt, zijde, pijl, kromme, greep. */
const RAD=Math.PI/180,sin=g=>Math.sin(g*RAD),cos=g=>Math.cos(g*RAD),tan=g=>Math.tan(g*RAD);
const asin=x=>Math.asin(x)/RAD,acos=x=>Math.acos(x)/RAD,atan2=(y,x)=>Math.atan2(y,x)/RAD;
const f1=n=>+n.toFixed(1),rondaf=x=>nl(r1(x)),graden=g=>`${nl(r1(g))}°`;
const plus=(p,q)=>[p[0]+q[0],p[1]+q[1]],min=(p,q)=>[p[0]-q[0],p[1]-q[1]],maal=(k,p)=>[k*p[0],k*p[1]],lengte=p=>Math.hypot(p[0],p[1]),afst=(p,q)=>lengte(min(q,p)),pool=(r,g)=>[r*cos(g),r*sin(g)],midden=(p,q)=>maal(.5,plus(p,q));
const draaiP=(p,g)=>[p[0]*cos(g)-p[1]*sin(g),p[0]*sin(g)+p[1]*cos(g)];
function meetvlak(v,teken,{alt='Tekening',assen=false,rooster=assen,marge=assen?26:58,B=560,H=520,stap=1}={}){
  if(Array.isArray(v)){const xs=v.map(p=>p[0]),ys=v.map(p=>p[1]);v={x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};}
  const s=Math.min((B-2*marge)/((v.x1-v.x0)||1),(H-2*marge)/((v.y1-v.y0)||1)),ox=(B-(v.x1-v.x0)*s)/2,oy=(H-(v.y1-v.y0)*s)/2;
  const S=p=>[ox+(p[0]-v.x0)*s,oy+(v.y1-p[1])*s],xy=p=>S(p).map(f1).join(',');
  const txt=(x,y,t,c,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
  const lijn=(p,q,c='m-lijn')=>{const a=S(p),b=S(q);return `<line class="${c}" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>`;};
  const pad=(ps,c)=>`<polyline class="${c}" fill="none" points="${ps.map(xy).join(' ')}"/>`;
  const K={s,S,lijn,pad,
    vorm:(ps,c='m-vlak')=>`<polygon class="${c}" points="${ps.map(xy).join(' ')}"/>`,
    cirkel:(m,r,c='m-cirkel')=>{const a=S(m);return `<circle class="${c}" cx="${f1(a[0])}" cy="${f1(a[1])}" r="${f1(r*s)}"/>`;},
    boog:(m,r,g1,g2,c='m-boog')=>pad(Array.from({length:49},(_,i)=>plus(m,pool(r,g1+(g2-g1)*i/48))),c),
    // hoek bij p tussen de richtingen naar a en b (de kleinste); r in beeldpunten
    hoek:(p,a,b,t,{r=36,c='m-boog',vul=true,ct='m-hoektxt',ver=0}={})=>{const g1=atan2(a[1]-p[1],a[0]-p[0]);let d=atan2(b[1]-p[1],b[0]-p[0])-g1;while(d>180)d-=360;while(d<-180)d+=360;
      const ps=Array.from({length:25},(_,i)=>plus(p,pool(r/s,g1+d*i/24))),af=r+22+(Math.abs(d)<28?34:Math.abs(d)<45?14:0)+ver,q=S(plus(p,pool(af/s,g1+d/2)));
      return (vul?`<polygon class="m-hoekvlak" points="${[p,...ps].map(xy).join(' ')}"/>`:'')+pad(ps,c)+(t?txt(q[0],q[1]+7,t,ct):'');},
    recht:(p,a,b,m=15)=>{const e=q=>{const w=min(q,p);return maal(m/s/(lengte(w)||1),w);},u=e(a),w=e(b);return pad([plus(p,u),plus(plus(p,u),w),plus(p,w)],'m-recht');},
    tekst:(p,t,{dx=0,dy=0,c='m-txt',a='middle'}={})=>{const q=S(p);return txt(q[0]+dx,q[1]+dy,t,c,a);},
    punt:(p,t,{dx=0,dy=-14,c='m-pt',r=6,a='middle',ct='m-letter'}={})=>{const q=S(p);return `<circle class="${c}" cx="${f1(q[0])}" cy="${f1(q[1])}" r="${r}"/>`+(t?txt(q[0]+dx,q[1]+dy,t,ct,a):'');},
    // tekst naast het midden van pq, aan de kant die van `weg` af ligt
    zijde:(p,q,t,{weg=null,af=22,c='m-zijtxt'}={})=>{const a=S(p),b=S(q),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
      if(weg){const w=S(weg);if(n[0]*(w[0]-m[0])+n[1]*(w[1]-m[1])>0)n=[-n[0],-n[1]];}const br=String(t).length*4.4;
      return txt(m[0]+n[0]*(af+br*Math.abs(n[0])),m[1]+n[1]*af+7,t,c);},
    pijl:(p,q,c='m-pijl')=>{const a=S(p),b=S(q),l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1)return '';const u=[(b[0]-a[0])/l,(b[1]-a[1])/l],k=Math.min(17,l*.6),z=[b[0]-u[0]*k,b[1]-u[1]*k];
      return `<g class="${c}"><line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(z[0])}" y2="${f1(z[1])}"/><path d="M${f1(b[0])} ${f1(b[1])}L${f1(z[0]-u[1]*k*.5)} ${f1(z[1]+u[0]*k*.5)}L${f1(z[0]+u[1]*k*.5)} ${f1(z[1]-u[0]*k*.5)}Z"/></g>`;},
    kromme:(fn,t0,t1,c='m-kromme',n=160)=>{let d='',aan=false;for(let i=0;i<=n;i++){const p=fn(t0+(t1-t0)*i/n);if(!p||!p.every(Number.isFinite)||Math.abs(p[0])>1e4||Math.abs(p[1])>1e4){aan=false;continue;}d+=(aan?'L':'M')+S(p).map(f1).join(' ');aan=true;}return `<path class="${c}" fill="none" clip-path="url(#m-knip)" d="${d}"/>`;},
    greep:(k,p,naam)=>{const q=S(p),w=`(${nl(p[0])}, ${nl(p[1])})`;return `<circle class="handle" data-k="${k}" cx="${f1(q[0])}" cy="${f1(q[1])}" r="14" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-valuenow="${p[0]}" aria-valuetext="${esc(naam)} ${w}" aria-label="${esc(naam)}, nu ${w}. Verplaats met de pijltjes."/>`;}};
  // Het hele beeld is het venster, ook als de tekening smaller is dan het vak.
  const vv={x0:v.x0-(ox-marge)/s,x1:v.x1+(ox-marge)/s,y0:v.y0-(oy-marge)/s,y1:v.y1+(oy-marge)/s};let o=`<defs><clipPath id="m-knip"><rect x="${f1(marge-4)}" y="${f1(marge-4)}" width="${f1(B-2*marge+8)}" height="${f1(H-2*marge+8)}"/></clipPath></defs>`;
  if(rooster)for(const [as,a0,a1] of [[0,vv.x0,vv.x1],[1,vv.y0,vv.y1]])for(let g=Math.ceil(a0/stap-1e-6)*stap;g<=a1+1e-6;g+=stap)o+=as?lijn([vv.x0,g],[vv.x1,g],'m-rooster'):lijn([g,vv.y0],[g,vv.y1],'m-rooster');
  if(assen){const h=stap*(s*stap<24?2:1),X0=klem(0,vv.x0,vv.x1),Y0=klem(0,vv.y0,vv.y1);o+=K.pijl([vv.x0,Y0],[vv.x1,Y0],'m-as')+K.pijl([X0,vv.y0],[X0,vv.y1],'m-as');
    for(let g=Math.ceil(vv.x0/h)*h;g<vv.x1-h*.6;g+=h)if(Math.abs(g)>1e-6)o+=K.tekst([g,Y0],nl(g),{dy:18,c:'m-num'});
    for(let g=Math.ceil(vv.y0/h)*h;g<vv.y1-h*.6;g+=h)if(Math.abs(g)>1e-6)o+=K.tekst([X0,g],nl(g),{dx:-8,dy:5,c:'m-num',a:'end'});
    o+=K.tekst([X0,Y0],'O',{dx:-10,dy:18,c:'m-num'})+K.tekst([vv.x1,Y0],'x',{dx:-6,dy:-12,c:'m-asnaam'})+K.tekst([X0,vv.y1],'y',{dx:14,dy:10,c:'m-asnaam'});}
  return {svg:o+teken(K),vb:`0 0 ${B} ${H}`,alt,venster:vv,omzet:(x,y)=>[v.x0+(x-ox)/s,v.y1-(y-oy)/s]};
}
