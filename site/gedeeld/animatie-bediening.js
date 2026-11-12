/* Eén pauzeerbare klok voor bestaande demonstraties; geen wijziging van rekenmodellen. */
(()=>{
 'use strict';if(window.OefenlabAnimatie)return;
 let paused=false,stoppedAt=0,offset=0,serial=0;const jobs=new Map();
 const now=()=> (paused?stoppedAt:performance.now())-offset;
 const A=window.OefenlabAnimatie={get paused(){return paused;},now,
  pause(value=true){if(value===paused)return;if(value)stoppedAt=performance.now();else offset+=performance.now()-stoppedAt;paused=value;
   // Volgorde (#138): bij pauzeren eerst de lopende animaties onthouden, dán de klasse zetten. Andersom staan ze al stil en wordt er niets onthouden.
   const zet=()=>document.getAnimations().forEach(a=>{if(value&&a.playState==='running'){a._olPaused=true;a.pause();}else if(!value&&a._olPaused){a._olPaused=false;a.play();}});
   if(value){zet();document.documentElement.classList.add('ol-animatie-pauze');}else{document.documentElement.classList.remove('ol-animatie-pauze');zet();}
   document.querySelectorAll('[data-animatie-pauze]').forEach(b=>{b.textContent=value?'▶ Afspelen':'⏸ Pauzeren';b.setAttribute('aria-pressed',String(value));});
  },
  timeout(fn,ms=0){const id=++serial;const job={at:now()+ms,fn};jobs.set(id,job);job.timer=setInterval(()=>{if(!paused&&now()>=job.at){clearInterval(job.timer);jobs.delete(id);fn();}},20);return id;},
  interval(fn,ms=0){const id=++serial;const job={at:now()+ms,fn};jobs.set(id,job);job.timer=setInterval(()=>{if(!paused&&now()>=job.at){job.at=now()+ms;fn();}},Math.max(20,Math.min(ms,100)));return id;},
  clear(id){const job=jobs.get(id);if(job){if(job.frame)cancelAnimationFrame(job.timer);else clearInterval(job.timer);jobs.delete(id);}},
  frame(fn){const id=++serial,job={frame:true};jobs.set(id,job);const tick=()=>{if(!jobs.has(id))return;if(paused){job.timer=requestAnimationFrame(tick);return;}jobs.delete(id);fn(now());};job.timer=requestAnimationFrame(tick);return id;},
  cancelFrame(id){const job=jobs.get(id);if(job){cancelAnimationFrame(job.timer);jobs.delete(id);}},
  restart:null
 };
 document.addEventListener('DOMContentLoaded',()=>{
  const script=document.querySelector('script[data-animatie-anchor]');if(!script)return;
  const anchor=document.querySelector(script.dataset.animatieAnchor);if(!anchor)return;
  const bar=document.createElement('div');bar.className='ol-animatie-bediening';bar.setAttribute('role','group');bar.setAttribute('aria-label','Animatiebediening');
  bar.innerHTML='<button type="button" data-animatie-pauze aria-pressed="false">⏸ Pauzeren</button><button type="button" data-animatie-opnieuw>↺ Opnieuw</button>';
  const parent=anchor.parentElement;if(getComputedStyle(parent).display==='grid'&&parent.children.length>1){const column=document.createElement('div');column.className='ol-animatie-kolom';column.style.minWidth='0';anchor.before(column);column.append(bar,anchor);}else anchor.before(bar);if(getComputedStyle(anchor).position==='absolute'){bar.style.cssText='position:fixed;right:12px;top:8px;z-index:80;max-width:calc(100vw - 24px)';if(anchor.id==='cv')bar.style.cssText='position:fixed;left:148px;bottom:54px;z-index:80;max-width:calc(100vw - 160px)';}
  bar.querySelector('[data-animatie-pauze]').onclick=()=>A.pause(!paused);
  bar.querySelector('[data-animatie-opnieuw]').onclick=()=>{A.pause(false);if(A.restart)A.restart();else{const button=document.querySelector(script.dataset.animatieRestart||'[data-geen-herstart]');button?.click();}};
  const refresh=()=>{const v=window.OefenlabRuimte;bar.hidden=!(paused||jobs.size||v?.mode==='3d'&&v.current?.tick||document.getAnimations().some(a=>a.playState==='running'||a._olPaused));};setInterval(refresh,250);refresh();
  const style=document.createElement('style');style.textContent='.ol-animatie-bediening{position:relative;z-index:4;display:flex;flex-wrap:wrap;gap:8px;padding:6px 0}.ol-animatie-bediening button{font:inherit;min-height:44px;padding:6px 12px;color:var(--ol-ink,#16233b);background:white;border:2px solid var(--ol-line,#c9d4e5);border-radius:8px;cursor:pointer}.ol-animatie-bediening button:focus-visible{outline:3px solid var(--ol-ink,#16233b);outline-offset:2px}.ol-animatie-pauze *{animation-play-state:paused!important}';document.head.append(style);
 });
 window.addEventListener('pagehide',e=>{if(e.persisted)return;for(const id of jobs.keys())A.clear(id);});
})();
