/* Kansverdelingen voor de labs Kansverdelingen en Steekproef en toetsen: rekenkern en grafieken. Zet in meta.json na "kans" in "delen". */
const VD=(()=>{
  const {T,L,R,V,C,lijnpad,INKT,BRUIN,VAK,GRIJS,ROOD,nCr}=KB;
  /* ---------- rekenen ---------- */
  const dicht=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
  const phi=z=>{if(z>8)return 1;if(z<-8)return 0;let t=z,s=z;for(let i=3;i<400&&Math.abs(t)>1e-17;i+=2){t*=z*z/i;s+=t;}return .5+s*dicht(z);};
  const omkeer=(f,p,a,b)=>{for(let i=0;i<200;i++){const m=(a+b)/2;f(m)<p?a=m:b=m;}return (a+b)/2;};
  const phiInv=p=>omkeer(phi,p,-8,8),norm=(l,r,mu,sd)=>(r===Infinity?1:phi((r-mu)/sd))-(l===-Infinity?0:phi((l-mu)/sd));
  const bin=(n,p,k)=>k<0||k>n?0:nCr(n,k)*p**k*(1-p)**(n-k),som=(f,a,b)=>{let s=0;for(let k=a;k<=b;k++)s+=f(k);return s;},binCum=(n,p,k)=>som(i=>bin(n,p,i),0,Math.min(k,n));
  const pois=(l,k)=>{if(k<0)return 0;let u=Math.exp(-l);for(let i=1;i<=k;i++)u*=l/i;return u;},poisCum=(l,k)=>som(i=>pois(l,i),0,k);
  const lnGamma=x=>{let s=0;while(x<8){s-=Math.log(x);x++;}return s+(x-.5)*Math.log(x)-x+.5*Math.log(2*Math.PI)+1/(12*x)-1/(360*x**3)+1/(1260*x**5);};
  /* Chi-kwadraat: P(X ≤ x) met de reeks van de onvolledige gammafunctie. */
  const chi=(x,v)=>{if(x<=0)return 0;const a=v/2,z=x/2;let t=1/a,s=t;for(let i=1;i<600&&t>1e-17*s;i++){t*=z/(a+i);s+=t;}return Math.min(1,s*Math.exp(-z+a*Math.log(z)-lnGamma(a)));};
  const chiDicht=(x,v)=>x<=0?0:Math.exp((v/2-1)*Math.log(x)-x/2-v/2*Math.log(2)-lnGamma(v/2)),chiInv=(p,v)=>omkeer(x=>chi(x,v),p,0,400);
  const tDicht=(t,v)=>Math.exp(lnGamma((v+1)/2)-lnGamma(v/2)-.5*Math.log(v*Math.PI)-(v+1)/2*Math.log(1+t*t/v));
  const student=(t,v)=>{const n=400,h=Math.abs(t)/n;let s=tDicht(0,v)+tDicht(Math.abs(t),v);for(let i=1;i<n;i++)s+=(i%2?4:2)*tDicht(i*h,v);s*=h/3;return t<0?.5-s:.5+s;},tInv=(p,v)=>omkeer(t=>student(t,v),p,-60,60);
  /* ---------- tekenen: vak van 300 bij h op het vel van 360 ---------- */
  const l=34,w=310;
  /* Staafdiagram. f(k) = kans; hl(k) = kleur of null; kromme: [mu, sd] tekent de klokvorm erbij; lijn: [[x, tekst], …] */
  function staven({f,van=0,tot,hl=()=>null,kromme,lijn=[],b=24,h=190,xnaam='k',getal=false,max}){
    const n=tot-van+1,st=w/n,X=k=>l+(k-van+.5)*st,ks=Array.from({length:n},(_,i)=>van+i),mx=max||Math.max(...ks.map(f),1e-9)*1.08,Y=p=>b+h*(1-p/mx),elk=Math.ceil(n/12);
    return ks.map(k=>f(k)/mx*h<.3?'':R(X(k)-st*.42,Y(f(k)),st*.84,b+h-Y(f(k)),{k:hl(k)??1,d:st<10?.8:1.4})).join('')+(kromme?lijnpad(Array.from({length:91},(_,i)=>{const x=van-.5+n*i/90;return [X(x),Y(dicht((x-kromme[0])/kromme[1])/kromme[1])];}),{k:ROOD,d:3}):'')
      +L(l-4,b+h,l+w+4,b+h,{d:2.5})+ks.filter(k=>(k-van)%elk===0).map(k=>T(X(k),b+h+18,k,{m:14})).join('')+(getal?ks.map(k=>T(X(k),Y(f(k))-6,KB.kd(f(k),2),{m:14})).join(''):'')+T(l+w+2,b+h+36,xnaam,{m:14,a:'end',k:BRUIN})
      +lijn.map(([x,t])=>L(X(x),b-6,X(x),b+h,{k:ROOD,s:1,d:2.5})+T(X(x)+6,b+4,t,{m:14,k:ROOD,a:'start'})).join('');}
  /* Klokvorm (of een andere dichtheid g). vlak: [[van, tot, kleur], …] in echte waarden; merk: [[x, tekst], …] onder de as. */
  function klok({mu=0,sd=1,a=-3.6,z=3.6,vlak=[],merk=[],b=20,h=170,g,x0,x1,lijn=[],tweede,mx}){
    const lo=x0??mu+a*sd,hi=x1??mu+z*sd,f=g||(x=>dicht((x-mu)/sd)/sd),X=x=>l+w*(x-lo)/(hi-lo),pt=(p,q,n=80)=>Array.from({length:n+1},(_,i)=>p+(q-p)*i/n),top=mx||Math.max(...pt(lo,hi,160).map(x=>Math.min(f(x),1e6)))*1.06,Y=y=>b+h*(1-Math.min(y,top)/top),kl=x=>Math.max(lo,Math.min(hi,x));
    return vlak.map(([p,q,k=2])=>{const u=kl(p),v=kl(q);return v-u<1e-9?'':V([[X(u),b+h],...pt(u,v).map(x=>[X(x),Y(f(x))]),[X(v),b+h]],{k,r:false});}).join('')+(tweede?lijnpad(pt(lo,hi,160).map(x=>[X(x),Y(tweede(x))]),{k:ROOD,d:3,s:1}):'')+lijnpad(pt(lo,hi,240).filter(x=>f(x)>0&&f(x)<=top).map(x=>[X(x),Y(f(x))]),{k:VAK,d:3.5})+L(l-4,b+h,l+w+4,b+h,{d:2.5})
      +merk.map(([x,t,k,dy=0])=>L(X(x),b+h-5,X(x),b+h+6,{d:2})+T(X(x),b+h+23+dy,t,{m:14,k:k||INKT})).join('')+lijn.map(([x,t])=>L(X(x),b-4,X(x),b+h,{k:ROOD,s:1,d:2.5})+(t?T(X(x)+(X(x)>250?-6:6),b+8,t,{m:14,k:ROOD,a:X(x)>250?'end':'start'}):'')).join('');}
  return {dicht,phi,phiInv,norm,bin,binCum,pois,poisCum,chi,chiDicht,chiInv,tDicht,student,tInv,som,staven,klok};
})();
