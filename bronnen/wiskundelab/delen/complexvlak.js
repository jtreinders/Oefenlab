/* Gedeeld deel van de labs over complexe getallen: rekenen met C(re, im) en het complexe vlak tekenen (SVG).
   Gebruikt door Imaginaire getallen en Rekenen met complexe getallen. */
const U=46,OX=280,OY=260,VAK='var(--green)',AMB='#b45309',INKT='#16233b',ZACHT='#5b6478';
const C=(re,im=0)=>({re,im});
const mul=(a,b)=>C(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re);
const absC=z=>Math.hypot(z.re,z.im);
const argC=z=>Math.atan2(z.im,z.re);
const gelijk=(a,b)=>Math.abs(a.re-b.re)<1e-9&&Math.abs(a.im-b.im)<1e-9;
const I=C(0,1);
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup=n=>String(n).split('').map(c=>SUP[+c]).join('');
// Een complex getal als tekst: 3 + 2i · −2 − i · i · 0
function cz(z){
  let a=r2(z.re),b=r2(z.im);if(Math.abs(a)<1e-9)a=0;if(Math.abs(b)<1e-9)b=0;
  const im=k=>(Math.abs(k)===1?'':nl(Math.abs(k)))+'i';
  if(b===0)return nl(a);
  if(a===0)return (b<0?'−':'')+im(b);
  return `${nl(a)} ${b<0?'−':'+'} ${im(b)}`;
}
const haak=z=>(z.re!==0&&z.im!==0)||z.re<0||z.im<0?`(${cz(z)})`:cz(z);
const graad=g=>`${nl(Math.round(g))}°`;
// Wat doet vermenigvuldigen met w? In woorden.
function doet(w){
  const r=absC(w),g=argC(w)*180/Math.PI,rek=Math.abs(r-1)<1e-9?'':r>1?`rekt uit met factor ${nl(r2(r))}`:`krimpt met factor ${nl(r2(r))}`;
  if(r<1e-9)return 'maakt alles 0';
  if(Math.abs(g)<1e-9)return rek||'verandert niets';
  const draai=Math.abs(Math.abs(g)-180)<1e-9?'draait een halve slag':Math.abs(Math.abs(g)-90)<1e-9?`draait een kwartslag ${g>0?'linksom':'rechtsom'}`:`draait ${graad(Math.abs(g))} ${g>0?'linksom':'rechtsom'}`;
  return rek?`${draai} en ${rek}`:draai;
}

/* ---------- het beeld: het complexe vlak ----------
   o.s     schaal (1 = 46 px per eenheid)
   o.T     de getallenlijn na vermenigvuldigen met T (null = geen getallenlijn)
   o.spook de getallenlijn vóór de laatste stap (licht)
   o.raster het hele vlak na vermenigvuldigen met deze T
   o.bogen [{a, w, t, tekst, stippel}] de baan van punt a bij vermenigvuldigen met w (t = deel van de baan)
   o.punten [{z, t, kleur, hulp}]  o.kop  tekst bovenin  o.handle [x,y] */
function vlak(o={}){
  const s=o.s||1,u=U*s,X=x=>OX+u*x,Y=y=>OY-u*y;
  let g=`<defs><marker id="pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${AMB}"/></marker>
    <marker id="pijlv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:${VAK}"/></marker>
    <clipPath id="kader"><rect x="6" y="6" width="548" height="508"/></clipPath></defs><rect x="0" y="0" width="560" height="520" fill="#fff"/>`;
  // stapgrootte van het raster: de labels mogen elkaar niet raken
  const st=[1,2,5,10,20,50,100,200,500].find(k=>u*k>=26)||1000,nx=Math.floor(270/u/st)*st,ny=Math.floor(254/u/st)*st;
  for(let k=-nx;k<=nx;k+=st)g+=`<line x1="${X(k)}" y1="6" x2="${X(k)}" y2="514" stroke="#e5e9f0"/>`;
  for(let k=-ny;k<=ny;k+=st)g+=`<line x1="6" y1="${Y(k)}" x2="554" y2="${Y(k)}" stroke="#e5e9f0"/>`;
  g+=`<line x1="8" y1="${OY}" x2="552" y2="${OY}" stroke="#8a94a6" stroke-width="1.6"/><line x1="${OX}" y1="8" x2="${OX}" y2="512" stroke="#8a94a6" stroke-width="1.6"/>`;
  for(let k=-nx;k<=nx;k+=st)if(k)g+=`<text x="${X(k)}" y="${OY+19}" font-size="13" text-anchor="middle" fill="${ZACHT}">${nl(k)}</text>`;
  for(let k=-ny;k<=ny;k+=st)if(k)g+=`<text x="${OX-7}" y="${Y(k)+4}" font-size="13" text-anchor="end" fill="${ZACHT}">${k===1?'i':k===-1?'−i':nl(k)+'i'}</text>`;
  g+=`<text x="550" y="${OY-8}" font-size="13" text-anchor="end" fill="${ZACHT}">reëel</text><text x="${OX+8}" y="${o.kop?76:22}" font-size="13" fill="${ZACHT}">imaginair</text>`;
  g+='<g clip-path="url(#kader)">';
  // o.kromme: grafiek y = f(x) in hetzelfde assenstelsel (reële as = x-as), bijvoorbeeld een parabool
  if(o.kromme){const pts=[];for(let i=0;i<=200;i++){const x=-6/s+i*12/s/200,y=o.kromme(x);if(Number.isFinite(y)&&Math.abs(y)<40/s)pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);}
    g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${AMB}" stroke-width="2.5"/>`;}
  (o.vlakken||[]).forEach(v=>{g+=`<polygon points="${v.pts.map(z=>`${X(z.re).toFixed(1)},${Y(z.im).toFixed(1)}`).join(' ')}" style="fill:${v.kleur||VAK}" fill-opacity=".1" stroke="${ZACHT}" stroke-dasharray="5 5"/>`;});
  (o.hoeken||[]).forEach(h=>{const r=(h.r||.9)*u,a=argC(h.z),n=30,pts=[];
    for(let i=0;i<=n;i++){const q=a*i/n;pts.push(`${(OX+r*Math.cos(q)).toFixed(1)},${(OY-r*Math.sin(q)).toFixed(1)}`);}
    g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${h.kleur||AMB}" stroke-width="2.5"/>`;
    if(h.tekst){const q=a/2,rr=r+18;g+=`<text x="${(OX+rr*Math.cos(q)).toFixed(1)}" y="${(OY-rr*Math.sin(q)+5).toFixed(1)}" font-size="15" font-weight="700" text-anchor="middle" fill="${h.kleur||AMB}" paint-order="stroke" stroke="#fff" stroke-width="4">${esc(h.tekst)}</text>`;}});
  (o.pijlen||[]).forEach(p=>{const v=p.van||C(0),d=Math.hypot((p.z.re-v.re)*u,(p.z.im-v.im)*u),k=d>16?(d-10)/d:1,e=C(v.re+(p.z.re-v.re)*k,v.im+(p.z.im-v.im)*k);
    g+=`<line x1="${X(v.re)}" y1="${Y(v.im)}" x2="${X(e.re).toFixed(1)}" y2="${Y(e.im).toFixed(1)}" style="stroke:${p.kleur||VAK}" stroke-width="2.5" ${p.stippel?'stroke-dasharray="6 5"':''} marker-end="url(#pijl${p.kleur===AMB?'':'v'})"/>`;});
  if(o.raster){const T=o.raster,m=8;
    for(let k=-m;k<=m;k++){const a=mul(T,C(k,-m)),b=mul(T,C(k,m)),c=mul(T,C(-m,k)),d=mul(T,C(m,k));
      g+=`<line x1="${X(a.re)}" y1="${Y(a.im)}" x2="${X(b.re)}" y2="${Y(b.im)}" style="stroke:${VAK}" stroke-opacity="${k?.22:.45}"/><line x1="${X(c.re)}" y1="${Y(c.im)}" x2="${X(d.re)}" y2="${Y(d.im)}" style="stroke:${VAK}" stroke-opacity="${k?.22:.45}"/>`;}}
  const lijn=(T,licht)=>{const a=mul(T,C(-9)),b=mul(T,C(9));let h=`<line x1="${X(a.re)}" y1="${Y(a.im)}" x2="${X(b.re)}" y2="${Y(b.im)}" stroke="${INKT}" stroke-width="2.4" ${licht?'stroke-opacity=".18"':''}/>`;
    const r=klem(.42*u*absC(T),4,12);
    for(let k=-4;k<=4;k++){const z=mul(T,C(k)),kl=k===1;
      h+=licht?`<circle cx="${X(z.re)}" cy="${Y(z.im)}" r="${r}" fill="${INKT}" fill-opacity=".14"/>`
        :`<circle cx="${X(z.re)}" cy="${Y(z.im)}" r="${r}" ${kl?`style="fill:${VAK}"`:`fill="${INKT}"`} stroke="#fff" stroke-width="1.5"/>`+(r>=9||k===0||kl?`<text x="${X(z.re)}" y="${Y(z.im)+4.5}" font-size="${r>=9?13:11}" font-weight="700" text-anchor="middle" fill="#fff">${nl(k)}</text>`:'');}
    return h;};
  if(o.spook)g+=lijn(o.spook,true);
  if(o.T)g+=lijn(o.T,false);
  (o.bogen||[]).forEach(b=>{const r=absC(b.w),th=argC(b.w),t=b.t??1,n=40,pts=[];
    for(let i=0;i<=n;i++){const q=t*i/n,f=C(r**q*Math.cos(th*q),r**q*Math.sin(th*q)),z=mul(b.a,f);pts.push([X(z.re),Y(z.im)]);}
    // de pijlpunt stopt net voor het bolletje, zodat het getal leesbaar blijft
    const eind=pts.at(-1);while(pts.length>2&&Math.hypot(pts.at(-1)[0]-eind[0],pts.at(-1)[1]-eind[1])<14)pts.pop();
    if(t>0&&pts.length>1)g+=`<polyline points="${pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="none" stroke="${AMB}" stroke-width="3" ${b.stippel?'stroke-dasharray="7 6"':''} marker-end="url(#pijl)"/>`;
    if(b.tekst&&t>=1){const q=.5,f=C(r**q*Math.cos(th*q)*1.18,r**q*Math.sin(th*q)*1.18),m=mul(b.a,f);
      g+=`<text x="${X(m.re)}" y="${Y(m.im)+5}" font-size="16" font-weight="700" text-anchor="middle" fill="${AMB}" paint-order="stroke" stroke="#fff" stroke-width="4">${b.tekst}</text>`;}});
  (o.punten||[]).forEach(p=>{const kl=p.kleur||VAK;
    if(p.hulp)g+=`<polyline points="${X(0)},${Y(p.z.im)} ${X(p.z.re)},${Y(p.z.im)} ${X(p.z.re)},${Y(0)}" fill="none" stroke="${ZACHT}" stroke-dasharray="5 5"/>`;
    g+=`<circle cx="${X(p.z.re)}" cy="${Y(p.z.im)}" r="${p.leeg?9:8}" ${p.leeg?`fill="#fff" stroke-width="3" style="stroke:${kl}"`:`style="fill:${kl}"`}/>`;
    if(p.t){const bw=p.t.length*9.5,x0=X(p.z.re);let links=!!p.links;if(links&&x0-12-bw<8)links=false;if(!links&&x0+12+bw>552)links=true;const dx=links?-12:12;g+=`<text x="${x0+dx}" y="${Y(p.z.im)-12}" font-size="17" font-weight="700" text-anchor="${links?'end':'start'}" style="fill:${kl}" paint-order="stroke" stroke="#fff" stroke-width="4">${esc(p.t)}</text>`;}});
  g+='</g>';
  const hs=(o.handles||[]).concat(o.handle?[{k:'p',z:C(o.handle[0],o.handle[1]),naam:'Punt'}]:[]);
  hs.forEach(h=>{const pt=cz(h.z);g+=`<circle class="handle" data-k="${h.k}" cx="${X(h.z.re)}" cy="${Y(h.z.im)}" r="13" tabindex="0" role="slider" aria-roledescription="verplaatsbaar punt" aria-valuenow="${h.z.re}" aria-valuetext="${esc(h.naam)} ${pt}" aria-label="${esc(h.naam)}, nu op ${pt}. Verplaats met de pijltjes."/>`;
    if(h.t)g+=`<text x="${X(h.z.re)+16}" y="${Y(h.z.im)-14}" font-size="17" font-weight="700" style="fill:${VAK}" paint-order="stroke" stroke="#fff" stroke-width="4">${esc(h.t)}</text>`;});
  if(o.kop){const b=Math.min(520,32+o.kop.length*13);g+=`<rect x="14" y="14" width="${b}" height="44" rx="10" fill="#fff" stroke="#d6dde8"/><text x="30" y="45" font-size="24" font-weight="700" fill="${INKT}">${esc(o.kop)}</text>`;}
  return {svg:g,vb:'0 0 560 520',alt:o.alt||'Het complexe vlak',venster:{x0:-5,x1:5,y0:-5,y1:5},omzet:(sx,sy)=>[(sx-OX)/u,(OY-sy)/u]};
}

/* ---------- beweging: een beeld dat zichzelf afspeelt ----------
   beweeg(fn, duur) geeft het eerste beeld terug en speelt daarna fn(t) af, van t = 0 tot t = 1.
   Onder het beeld staan "Speel opnieuw af" en "Pauzeren". Bij minder beweging staat meteen het eindbeeld.
   deelW(w, t): het deel van "keer w" na tijd t (t = 1 is helemaal): draaien én rekken tegelijk. */
const BW={id:0,raf:null,pauze:false,t:0,sc:null,fn:null,duur:1800};
const BW_STIL=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}})();
const toonKaal=toon;
toon=function(sc){toonKaal(sc);bwBalk(!!sc.beweeg);};
function bwBalk(aan){
  let b=document.getElementById('bwbalk');
  if(!b){const st=document.getElementById('stage');if(!st)return;b=document.createElement('div');b.id='bwbalk';b.className='vbar';
    b.innerHTML='<button type="button" class="chipbtn" id="bwopnieuw">▶ Speel opnieuw af</button><button type="button" class="chipbtn" id="bwpauze" aria-pressed="false">Pauzeren</button>';
    st.after(b);
    b.querySelector('#bwopnieuw').onclick=()=>{if(BW.fn)bwStart(BW.fn,BW.duur,true);};
    b.querySelector('#bwpauze').onclick=()=>{BW.pauze=!BW.pauze;bwKnop();};}
  b.style.display=aan?'':'none';
}
function bwKnop(){const p=document.getElementById('bwpauze');if(p){p.setAttribute('aria-pressed',String(BW.pauze));p.textContent=BW.pauze?'Verder':'Pauzeren';}}
const zacht=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);
function bwStart(fn,duur,nu){
  const id=++BW.id;cancelAnimationFrame(BW.raf);BW.fn=fn;BW.duur=duur;BW.t=BW_STIL?1:0;BW.pauze=false;bwKnop();
  let vorige=null,wacht=BW_STIL?0:600;
  const teken=()=>{const sc=fn(zacht(BW.t));sc.beweeg=true;BW.sc=sc;return sc;};
  const stap=ts=>{
    if(BW.id!==id||SCENE!==BW.sc)return;
    if(vorige!=null&&!BW.pauze){const dt=ts-vorige;if(wacht>0)wacht-=dt;else BW.t=Math.min(1,BW.t+dt/duur);}
    vorige=ts;toon(teken());
    if(BW.t<1)BW.raf=requestAnimationFrame(stap);};
  const sc=teken();if(nu)toon(sc);
  if(BW.t<1)BW.raf=requestAnimationFrame(stap);
  return sc;
}
const beweeg=(fn,duur=1800)=>bwStart(fn,duur,false);
const deelW=(w,t)=>{const r=absC(w),th=argC(w);return C(r**t*Math.cos(th*t),r**t*Math.sin(th*t));};
