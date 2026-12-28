/* Gedeeld door de labs over kans en statistiek: rekenkern en tekenhulp. Tekent met uitlegbeeld.js (WisBeeld) op een vel van 360 breed,
   zodat het grote beeld en de animaties onder de hulpknoppen er hetzelfde uitzien. Zet in meta.json "scripts": ["uitlegbeeld.js"]. */
const KB=(()=>{
  const {T,L,V,R,C,lijnpad,boog,rij,INKT,BRUIN,VAK}=globalThis.WisBeeld,GRIJS='#8a94a6',ROOD='#c2410c';
  /* ---------- rekenen ---------- */
  const fac=n=>{let u=1;for(let i=2;i<=n;i++)u*=i;return u;};
  const nPr=(n,k)=>{let u=1;for(let i=0;i<k;i++)u*=n-i;return u;};
  const nCr=(n,k)=>{if(k<0||k>n)return 0;let u=1;for(let i=1;i<=k;i++)u=u*(n-k+i)/i;return Math.round(u);};
  const kd=(x,d=3)=>(Math.abs(x)<.5*10**-d?0:x).toFixed(d).replace('.',',').replace('-','−');
  const rond=(x,d=3)=>Math.round((x+Number.EPSILON)*10**d)/10**d;
  const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹',SUBS='₀₁₂₃₄₅₆₇₈₉',sup=n=>String(n).replace('-','⁻').replace(/\d/g,d=>SUPS[d]),sub=n=>String(n).replace(/\d/g,d=>SUBS[d]);
  /* Een invoerveld voor een kans: afgerond op d decimalen; een breuk of een nauwkeuriger antwoord mag ook. */
  const kans=(l,a,d=3)=>({l,a,tol:.5001*10**-d+1e-9,toon:kd(a,d)});
  /* Veelgemaakte fout bij kansen: een percentage of een getal buiten 0 tot 1. */
  const kansDiag=(a,extra)=>w=>{const x=w[0];if(x==null)return null;if(Math.abs(x-100*a)<.06)return 'Geef de kans als getal tussen 0 en 1, niet als percentage.';if(x>1)return 'Een kans is nooit groter dan 1.';if(x<0)return 'Een kans is nooit negatief.';return (extra||[]).reduce((u,[g,t])=>u||(Math.abs(x-g)<.0011?t:null),null);};
  /* ---------- tekenen ---------- */
  const beeld=(svg,alt,h=300)=>({svg,alt,vb:`0 0 360 ${h}`});
  const tekst=(regels,y=120,o={})=>[].concat(regels).map((t,i)=>T(180,y+i*30,t,{m:20,...o})).join('');
  /* Vakjes met het aantal keuzes: 5 × 4 × 3. toon = hoeveel er al ingevuld zijn. */
  function vakjes(a,{y=60,toon=a.length,onder,k=1,m=22}={}){const n=a.length,b=Math.min(54,300/n-14),st=b+16,x0=180-(n*st-16)/2;
    return a.map((g,i)=>R(x0+i*st,y,b,50,{k:i<toon?k:0})+T(x0+i*st+b/2,y+33,i<toon?g:'?',{m:String(g).length>2?16:m})+(i<n-1?T(x0+i*st+b+8,y+32,'×',{m:18}):'')+(onder?T(x0+i*st+b/2,y+70,onder[i]??'',{m:14,k:BRUIN}):'')).join('');}
  /* Gekleurde ballen met een letter. lijst: [[letter, kleur], …] */
  const bal=(x,y,t,k,r=13,o)=>C(x,y,r,{k,o})+T(x,y+5,t,{m:14,o});
  function vaas(groepen,{x=70,y=40,b=220,per=8,r=11}={}){const l=groepen.flatMap(([n,k,t])=>Array.from({length:n},()=>[t,k])),rijen=Math.ceil(l.length/per),h=rijen*(2*r+6)+26;
    return `<path d="M${x} ${y}v${h-14}q0 14 14 14h${b-28}q14 0 14 -14v${-(h-14)}" fill="#f7f9fd" stroke="${INKT}" stroke-width="3"/>`+l.map(([t,k],i)=>{const c=i%per,q=Math.floor(i/per);return bal(x+b/2+(c-(Math.min(per,l.length-q*per)-1)/2)*Math.min(2*r+4,(b-2*r-12)/(per-1)),y+h-10-r-q*(2*r+6),t,k,r);}).join('');}
  /* Rooster met kortste routes van linksonder naar rechtsboven. getal(i,j) geeft tekst of null; route is een tekst als 'RROOR'. */
  function rooster(b,h,{getal=()=>null,route='',u=Math.min(52,280/b,190/h),y=34,hl=()=>null}={}){const x0=180-b*u/2,Y=j=>y+(h-j)*u,X=i=>x0+i*u;let i=0,j=0;const p=[[X(0),Y(0)]];for(const s of route){s==='R'?i++:j++;p.push([X(i),Y(j)]);}
    return rij(b+1,q=>L(X(q),Y(0),X(q),Y(h),{k:GRIJS,d:1.5}))+rij(h+1,q=>L(X(0),Y(q),X(b),Y(q),{k:GRIJS,d:1.5}))+(route?lijnpad(p,{k:ROOD,d:5}):'')
      +rij(b+1,q=>rij(h+1,w=>{const t=getal(q,w),k=hl(q,w);return t==null?'':C(X(q),Y(w),u<40?13:15,{k:k||'licht',d:1.5})+T(X(q),Y(w)+5,t,{m:String(t).length>2?14:15});}))+(getal(0,0)==null?C(X(0),Y(0),6,{k:VAK}):'')+(getal(b,h)==null?C(X(b),Y(h),6,{k:ROOD}):'')+T(X(0)-6,Y(0)+28,'start',{m:14})+T(X(b)+4,Y(h)-19,'eind',{m:14});}
  /* Driehoek van Pascal tot en met rij n. toon(r,k) → getal of null, hl(r,k) → kleur. */
  function pascal(n,{toon=(r,k)=>nCr(r,k),hl=()=>null,y=24,dy=32,dx=42,rand=true}={}){const X=(r,k)=>180+(k-r/2)*dx+(rand?10:0);
    return rij(n+1,r=>(rand?T(16,y+r*dy+5,r,{m:14,k:BRUIN}):'')+rij(r+1,k=>{const t=toon(r,k),c=hl(r,k);return (c?C(X(r,k),y+r*dy,15,{k:c}):'')+(t==null?'':T(X(r,k),y+r*dy+5,t,{m:15}));}));}
  /* Tabel op het vel. rijen: arrays met tekst; hl: {'r,k': kleur}. De eerste rij en kolom zijn koppen. */
  function tabel(rijen,{y=30,h=40,hl={},b0=100,m=16}={}){const n=rijen[0].length,b=(344-b0)/(n-1),X=k=>8+(k?b0+(k-1)*b:0),B=k=>k?b:b0;
    return rijen.map((r,i)=>r.map((c,k)=>R(X(k),y+i*h,B(k),h,{k:hl[i+','+k]??(i&&k?0:'licht'),d:1.2})+(c==null?'':T(X(k)+B(k)/2,y+i*h+h/2+6,c,{m:i&&k?m:14}))).join('')).join('');}
  /* Venndiagram. t: teksten voor de vier gebieden; hl: 'A','B','en','of','A-','B-','niet' */
  function venn({a,ab,b,buiten,A='A',B='B',hl='',y=0,kl=2}){const cy=138+y,h=63.7,lens=`M180 ${cy-h}A78 78 0 0 1 180 ${cy+h}A78 78 0 0 1 180 ${cy-h}`,links=`M180 ${cy-h}A78 78 0 1 0 180 ${cy+h}A78 78 0 0 1 180 ${cy-h}`,rechts=`M180 ${cy-h}A78 78 0 1 1 180 ${cy+h}A78 78 0 0 0 180 ${cy-h}`;
    const F=(d,aan)=>`<path d="${d}" fill="${aan?globalThis.WisBeeld.KLEUR[kl]:'#fff'}" stroke="${INKT}" stroke-width="2"/>`,heeft=(...x)=>x.includes(hl);
    return R(14,30+y,332,212,{k:heeft('niet')?kl:'#f7f9fd'})+F(links,heeft('A','of','A-'))+F(rechts,heeft('B','of','B-'))+F(lens,heeft('A','B','of','en'))
      +T(76,50+y,A,{m:15,k:VAK})+T(284,50+y,B,{m:15,k:BRUIN})+T(108,cy+7,a??'?',{m:20})+T(180,cy+7,ab??'?',{m:20})+T(252,cy+7,b??'?',{m:20})+T(326,232+y,buiten??'?',{m:18,a:'end'});}
  /* Kansboom met twee lagen. t1: [[naam, bij de tak]], t2: per tak [[naam, bij de tak, uitkomst achteraan]] */
  function boom(wortel,t1,t2,{hl=[],y=20,h=250}={}){const n=t2.reduce((s,x)=>s+x.length,0),st=h/n,xa=26,xb=138,xc=252;let i=0,uit='';const y0=y+h/2;
    t1.forEach(([naam,p],q)=>{const e=t2[q].length,ym=y+(i+e/2)*st,aan=hl.some(z=>z[0]===q);uit+=L(xa+28,y0,xb-28,ym,{k:aan?ROOD:GRIJS,d:aan?4:2})+T((xa+xb)/2+2,(y0+ym)/2+(ym<y0?-10:18),p??'?',{m:15,k:BRUIN});
      t2[q].forEach(([nm,p2,u],w)=>{const yk=y+(i+.5)*st,a=hl.some(z=>z[0]===q&&(z[1]===undefined||z[1]===w));uit+=L(xb+28,ym,xc-22,yk,{k:a?ROOD:GRIJS,d:a?4:2})+T((xb+xc)/2+2,(ym+yk)/2+(yk<ym?-7:17),p2??'?',{m:14,k:BRUIN})+R(xc-24,yk-14,48,28,{k:a?2:0,d:1.5})+T(xc,yk+5,nm,{m:14})+(u!=null?T(xc+30,yk+6,u,{m:15,a:'start',k:a?ROOD:INKT}):'');i++;});
      uit+=R(xb-29,ym-14,58,28,{k:aan?2:'licht',d:1.5})+T(xb,ym+5,naam,{m:14});});
    return uit+R(2,y0-15,52,30,{k:'licht',d:1.5})+T(28,y0+5,wortel,{m:14});}
  return {T,L,V,R,C,lijnpad,boog,rij,INKT,BRUIN,VAK,GRIJS,ROOD,fac,nPr,nCr,kd,rond,sup,sub,kans,kansDiag,beeld,tekst,vakjes,bal,vaas,rooster,pascal,tabel,venn,boom};
})();
