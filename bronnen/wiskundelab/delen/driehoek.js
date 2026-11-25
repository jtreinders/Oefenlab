/* Gedeeld deel van de wiskundelabs: driehoeken en een balk tekenen (SVG). */
const VB=560,VH=520;
const f1=n=>+n.toFixed(1);
const tekst=(x,y,t,c,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
const LETTERS=[['A','B','C'],['P','Q','R'],['K','L','M'],['D','E','F'],['S','T','U']];
const rondaf=x=>nl(r1(x));

/* ---------- een driehoek tekenen ----------
   d = {pts:[[x,y]×3] (wiskundig, y omhoog), namen:[3], zijden:[label tegenover hoek 0,1,2],
        recht: index van de rechte hoek of null, kwadraten: [label per zijde] of null, hl: index van een gemarkeerde zijde} */
function driehoek(d){
  const P=d.pts,kw=d.kwadraten;
  // vierkanten naar buiten op elke zijde (zijde i ligt tegenover hoek i)
  const zijde=i=>[P[(i+1)%3],P[(i+2)%3]];
  const midden=[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3];
  const vierkant=i=>{const [p,q]=zijde(i),dx=q[0]-p[0],dy=q[1]-p[1];let n=[-dy,dx];
    const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if((m[0]+n[0]*.1-midden[0])**2+(m[1]+n[1]*.1-midden[1])**2<(m[0]-midden[0])**2+(m[1]-midden[1])**2)n=[dy,-dx];
    return [p,q,[q[0]+n[0],q[1]+n[1]],[p[0]+n[0],p[1]+n[1]]];};
  const alle=[...P];const vk=kw?[0,1,2].map(vierkant):[];vk.forEach(v=>alle.push(...v));
  const xs=alle.map(p=>p[0]),ys=alle.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const m=58,s=Math.min((VB-2*m)/(x1-x0||1),(VH-2*m-20)/(y1-y0||1));
  const ox=(VB-(x1-x0)*s)/2,oy=(VH-(y1-y0)*s)/2+10;
  const X=p=>ox+(p[0]-x0)*s,Y=p=>oy+(y1-p[1])*s,S=p=>[X(p),Y(p)];
  let o='';
  if(kw)vk.forEach((v,i)=>{if(kw[i]==null)return;o+=`<polygon class="p-vk${i===d.hl?' hl':''}" points="${v.map(p=>S(p).map(f1).join(',')).join(' ')}"/>`;
    const c=[(v[0][0]+v[2][0])/2,(v[0][1]+v[2][1])/2];o+=tekst(X(c),Y(c)+8,kw[i],'p-vktxt');});
  o+=`<polygon class="p-dh" points="${P.map(p=>S(p).map(f1).join(',')).join(' ')}"/>`;
  if(d.hl!=null&&!kw){const [p,q]=zijde(d.hl);o+=`<line class="p-hl" x1="${f1(X(p))}" y1="${f1(Y(p))}" x2="${f1(X(q))}" y2="${f1(Y(q))}"/>`;}
  if(d.recht!=null){const c=P[d.recht],a=P[(d.recht+1)%3],b=P[(d.recht+2)%3],u=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/l,(q[1]-p[1])/l];};
    const ua=u(c,a),ub=u(c,b),k=16/s,p1=[c[0]+ua[0]*k,c[1]+ua[1]*k],p2=[c[0]+(ua[0]+ub[0])*k,c[1]+(ua[1]+ub[1])*k],p3=[c[0]+ub[0]*k,c[1]+ub[1]*k];
    o+=`<polyline class="p-recht" points="${[p1,p2,p3].map(p=>S(p).map(f1).join(',')).join(' ')}"/>`;}
  if(d.boog){const i=d.boog.i,c=P[i],a=P[(i+1)%3],b=P[(i+2)%3],r=(d.boog.r||34),A=S(c),
      ang=p=>Math.atan2(-(Y(p)-A[1]),X(p)-A[0]),t1=ang(a),t2=ang(b);let d1=t2-t1;while(d1>Math.PI)d1-=2*Math.PI;while(d1<-Math.PI)d1+=2*Math.PI;
    const p1=[A[0]+r*Math.cos(t1),A[1]-r*Math.sin(t1)],p2=[A[0]+r*Math.cos(t1+d1),A[1]-r*Math.sin(t1+d1)],m=t1+d1/2;
    o+=`<path class="p-boog" d="M${f1(p1[0])} ${f1(p1[1])} A${r} ${r} 0 0 ${d1>0?0:1} ${f1(p2[0])} ${f1(p2[1])}"/>`;
    if(d.boog.t){const af=r+26+(Math.abs(d1)<.45?46:0);o+=tekst(A[0]+af*Math.cos(m),A[1]-af*Math.sin(m)+6,d.boog.t,'p-boogtxt');}}
  const cx=X(midden),cy=Y(midden);
  P.forEach((p,i)=>{const x=X(p),y=Y(p),l=Math.hypot(x-cx,y-cy)||1;o+=tekst(x+(x-cx)/l*24,y+(y-cy)/l*24+7,d.namen[i],'p-hoek');});
  if(!kw)[0,1,2].forEach(i=>{if(d.zijden[i]==null)return;const [p,q]=zijde(i),mx=(X(p)+X(q))/2,my=(Y(p)+Y(q))/2,l=Math.hypot(mx-cx,my-cy)||1;
    o+=tekst(mx+(mx-cx)/l*26,my+(my-cy)/l*26+6,d.zijden[i],'p-zijde');});
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:d.alt||`Driehoek ${d.namen.join('')}`};
}
// Rechthoekige driehoek met rechthoekszijden a en b, gedraaid over rot graden. De rechte hoek is hoek 2.
function rechth(a,b,rot,namen,zijden,extra={}){
  const r=rot*Math.PI/180,rt=([x,y])=>[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)];
  return driehoek({pts:[[0,b],[a,0],[0,0]].map(rt),namen,zijden,recht:2,...extra});
}
const zn=(n,i)=>[n[(i+1)%3],n[(i+2)%3]].sort().join(''); // naam van de zijde tegenover hoek i
/* balk in schuine projectie */
function balk(l,b,h,fa,labels,eigen){
  const k=.5,ax=Math.cos(Math.PI/4)*k,ay=Math.sin(Math.PI/4)*k;
  const P=(x,y,z)=>[x+y*ax,z+y*ay],H=[[0,0,0],[l,0,0],[l,b,0],[0,b,0],[0,0,h],[l,0,h],[l,b,h],[0,b,h]].map(p=>P(...p));
  const xs=H.map(p=>p[0]),ys=H.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),m=70;
  const s=Math.min((VB-2*m)/(x1-x0),(VH-2*m)/(y1-y0)),ox=(VB-(x1-x0)*s)/2,oy=(VH-(y1-y0)*s)/2;
  const S=p=>[f1(ox+(p[0]-x0)*s),f1(oy+(y1-p[1])*s)],ln=(i,j,c)=>`<line class="${c}" x1="${S(H[i])[0]}" y1="${S(H[i])[1]}" x2="${S(H[j])[0]}" y2="${S(H[j])[1]}"/>`;
  let o='';[[0,1],[1,5],[5,4],[4,0],[1,2],[2,6],[6,5],[6,7],[7,4]].forEach(([i,j])=>o+=ln(i,j,'p-rib'));[[0,3],[3,2],[3,7]].forEach(([i,j])=>o+=ln(i,j,'p-rib verborgen'));
  if(eigen){(eigen.lijnen||[]).forEach(([i,j,c])=>o+=ln(i,j,c));if(eigen.hoek){const p=S(H[eigen.hoek.i]);o+=tekst(p[0]+(eigen.hoek.dx||34),p[1]+(eigen.hoek.dy||-14),eigen.hoek.t,'p-boogtxt');}}
  else{if(fa>=1)o+=ln(0,2,'p-diag');if(fa>=2)o+=ln(0,6,'p-diag2');}
  const lab=(i,j,t,dx=0,dy=0)=>{const a=S(H[i]),b2=S(H[j]);o+=tekst((a[0]+b2[0])/2+dx,(a[1]+b2[1])/2+dy,t,'p-zijde');};
  lab(0,1,labels[0],0,28);lab(1,2,labels[1],34,18);lab(1,5,labels[2],36,0);
  ['A','B','C','D','E','F','G','H'].forEach((t,i)=>{const p=S(H[i]);o+=tekst(p[0]+(i%4===0||i%4===3?-16:16),p[1]+(i<4?22:-10),t,'p-hoek');});
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:`Balk ABCD.EFGH, ${labels.join(' bij ')}`};
}
