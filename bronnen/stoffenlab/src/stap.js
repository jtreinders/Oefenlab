/* ============================================================
   UITLEG: STAP VOOR STAP (geanimeerd)
   ============================================================ */
const vAnim=(fn,dur,capt)=>({html:'<div class="svgwrap wa"></div>',cap:capt,after:el=>animate(el.querySelector('.wa'),dur,fn)});
const easeIO=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const lerp=(a,b,t)=>a+(b-a)*t;

/* filter van heel dichtbij: kleine watermoleculen gaan door de gaatjes, klontjes niet */
function filterZoomSVG(t){
  const holes=[40,95,150,205,260], yM=130;
  const small=[[30,10],[70,40],[110,0],[150,30],[190,15],[230,45],[270,5],[60,70],[200,80],[130,60]].map(([x,y0],i)=>{ const hx=holes[i%holes.length]; const p=Math.min(1,Math.max(0,t*1.6-i*.05)); const y=lerp(y0+20,250,p); const xx=y<yM-8?lerp(x,hx,Math.min(1,Math.max(0,(y-y0-20)/(yM-y0-28)))):hx; return [xx,y]; });
  const big=[[70,30],[180,20],[250,50]].map(([x,y0],i)=>[x,Math.min(yM-26,y0+20+t*180)]);
  const w=(x,y)=>`<g transform="translate(${x},${y})"><circle r="7" fill="#d83a3a" stroke="#1d211c" stroke-width="1.4"/><circle cx="-7" cy="-5" r="4" fill="#fff" stroke="#1d211c" stroke-width="1"/><circle cx="7" cy="-5" r="4" fill="#fff" stroke="#1d211c" stroke-width="1"/></g>`;
  const k=(x,y)=>`<g transform="translate(${x},${y})">${[[0,0],[12,0],[-12,0],[6,10],[-6,10],[6,-10],[-6,-10]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6.5" fill="#f29a3a" stroke="#1d211c" stroke-width="1.2"/>`).join('')}</g>`;
  let mem=`<rect x="0" y="${yM-6}" width="300" height="12" fill="#e9e3d2" stroke="var(--ink)" stroke-width="1.5"/>`; holes.forEach(h=>mem+=`<rect x="${h-9}" y="${yM-7}" width="18" height="14" fill="var(--card)"/>`);
  return `<svg viewBox="0 0 300 270" role="img" aria-label="filter van dichtbij">${mem}${small.map(([x,y])=>w(x,y)).join('')}${big.map(([x,y])=>k(x,y)).join('')}
    <text x="4" y="${yM+26}" font-size="12" fill="var(--ink)">filtreerpapier met gaatjes</text><text x="296" y="262" text-anchor="end" font-size="12" fill="var(--ink)">filtraat</text><text x="4" y="20" font-size="12" fill="var(--ink)">krijtwater</text></svg>`; }
function crossSVG(dmm){ return `<svg viewBox="0 0 260 220" role="img" aria-label="doorsnede van de draad"><ellipse cx="130" cy="110" rx="80" ry="80" fill="#c9763f" stroke="var(--ink)" stroke-width="3"/>
  <line x1="130" y1="110" x2="210" y2="110" stroke="var(--red)" stroke-width="3"/><text x="170" y="100" text-anchor="middle" font-size="16" font-weight="700" fill="var(--red)">r</text>
  <text x="130" y="210" text-anchor="middle" font-size="14" fill="var(--ink)">doorsnede, d = ${nl(dmm,1)} mm, r = ${nl(dmm/2,2)} mm</text></svg>`; }
/* deeltjes + opwarmkromme samen, model-tijd van a naar b */
function phaseView(mp,bp,a,b,{pure=true,capt='',dur=3500,sp='water'}={}){
  const M=heatModel({mp,bp,t0:mp-20,tEnd:bp+30,pure}); const tm=M[M.length-1][0], A=a*tm, B=b*tm;
  return {html:'<div class="pv"><canvas class="pcan" role="img" aria-label="Deeltjesmodel" aria-describedby="caption"></canvas><div class="svgwrap pvc"></div></div>',cap:capt,after:el=>{
    const box=new PBox(el.querySelector('canvas'),{fill:0,s:9,lattice:!pure,groups:pure?[{sp,n:24,mode:'solid'}]:[{sp,n:16,mode:'solid'},{sp:'alcohol',n:8,mode:'solid'}],tint:'rgba(0,0,0,0)',border:false});
    const ph=t=>{ for(let i=1;i<M.length;i++){ const [x0,y0]=M[i-1],[x1,y1]=M[i]; if(t<=x1){ const f=(t-x0)/((x1-x0)||1), T=y0+(y1-y0)*f;
        if(pure&&y0===y1) return [y0===mp?'smelt':'kook',T,f]; if(!pure&&i===2) return ['smelt',T,f]; if(!pure&&i===4) return ['kook',T,f]; return [T<mp?'vast':T<bp?'vloeibaar':'gas',T,0]; } } return ['gas',M[M.length-1][1],0]; };
    const cv=el.querySelector('.pvc');
    const draw=t=>{ const [p,T,f]=ph(t); box.setPhase(p,f); box.set({temp:Math.min(1,Math.max(.1,(T-M[0][1])/(M[M.length-1][1]-M[0][1])))});
      const part=M.filter(q=>q[0]<=t).concat([[t,T]]); const pd=part.map((q,i)=>(i?'L':'M')+cx(q[0])+' '+cy(q[1])).join(' ');
      cv.innerHTML=curveSVG(M,{mp,bp,showVal:true}).replace(/(<path d="M[^"]*" fill="none" )stroke="#2f6fb0"/,'$1stroke="var(--line)"').replace('</svg>',`<path d="${pd}" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linejoin="round"/>${curveMark(t,T)}</svg>`); };
    const Ts=M.map(q=>q[1]), lo0=Math.min(...Ts), hi0=Math.max(...Ts), stp=(hi0-lo0)>400?100:(hi0-lo0)>150?50:(hi0-lo0)>80?20:10, lo=Math.floor(lo0/stp)*stp, hi=Math.ceil(hi0/stp)*stp;
    const curveMark=(t,T)=>`<circle cx="${cx(t)}" cy="${cy(T)}" r="7" fill="var(--red)" stroke="var(--card)" stroke-width="2"/><text x="${cx(t)}" y="${cy(T)-12}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--red)">${nl(T,0)} °C</text>`;
    const cx=t=>(46+t/tm*(360-46-14)).toFixed(1), cy=T=>(270-40-(T-lo)/(hi-lo)*(270-24-40)).toFixed(1);
    if(reduced){ draw(B); return; } const t0=window.OefenlabAnimatie.now(); const tick=now=>{ if(!el.isConnected) return; const k=Math.min(1,(now-t0)/dur); draw(lerp(A,B,k)); if(k<1) window.OefenlabAnimatie.frame(tick); }; draw(A); window.OefenlabAnimatie.timeout(()=>window.OefenlabAnimatie.frame(tick),300); }}; }
function gasStep(from,to,capt){ return {html:'<canvas class="gcan"></canvas>',cap:capt,after:el=>{ const g=new GasBox(el.querySelector('canvas'),Object.assign({V:1,T:293,n:30,fixedV:!(from.V||(to&&to.V))},from)); if(!to) return; let k=0; const st=Object.assign({V:1,T:293,n:30},from), en=Object.assign({},st,to);
  const tick=()=>{ if(!el.isConnected) return; k=Math.min(1,k+.012); const e=easeIO(k); g.set({V:lerp(st.V,en.V,e),T:lerp(st.T,en.T,e),n:lerp(st.n,en.n,e)}); if(k<1) window.OefenlabAnimatie.frame(tick); }; window.OefenlabAnimatie.timeout(()=>window.OefenlabAnimatie.frame(tick),600); }}; }

