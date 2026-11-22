// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Een lineaire tekening op basis van zichtbare labelposities. Start/stap/antwoord
// zijn niet nodig voor tekenen of bedienen. De telhulp toont alleen een index.
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
export function mountIntegerLine(container,data,onHelp=()=>{},{onSelect=null,initialTick=null}={}){
 let cursor=0,width=0,disposed=false,used=false,selected=false;
 const placing=typeof onSelect==='function';
 if(placing&&Number.isInteger(initialTick)&&initialTick>=0&&initialTick<=data.intervals){
  cursor=initialTick;selected=true;
 }
 container.innerHTML='<div class="integer-line-drawing"></div><p class="ol-muted">Telhulp: tik op de lijn of gebruik de pijltjestoetsen. De telhulp toont de plaats, niet het getal. Met de telhulp oefen je met ondersteuning.</p><div class="line-actions"><button type="button" class="ol-btn-ghost" data-line-left>Tel een stap naar links</button><button type="button" class="ol-btn-ghost" data-line-right>Tel een stap naar rechts</button></div><p id="line-cursor-status" role="status" aria-live="polite"></p><details><summary>Getallenlijn in woorden</summary><p id="line-description">'+esc(data.description)+'</p></details>';
 if(placing){
  container.querySelector('.ol-muted').textContent='Wijs zelf een streepje aan. Tik of sleep op de lijn, of gebruik de pijltjestoetsen. Het linker streepje is nummer 0.';
  container.querySelector('[data-line-left]').textContent='Een streepje naar links';
  container.querySelector('[data-line-right]').textContent='Een streepje naar rechts';
 }
 const holder=container.querySelector('.integer-line-drawing'),status=container.querySelector('#line-cursor-status');
 function x(i){return 28+(width-56)*i/data.intervals;}
 function update(){
  const svg=holder.querySelector('svg');if(!svg)return;
  svg.setAttribute('aria-valuenow',cursor);svg.setAttribute('aria-valuetext',placing&&!selected?'Nog geen positie gekozen':`Streepje ${cursor} van ${data.intervals}; dit is een plaats, geen getalwaarde`);
  holder.querySelector('.line-cursor').setAttribute('cx',x(cursor));
  holder.querySelector('.line-cursor').setAttribute('visibility',placing&&!selected?'hidden':'visible');
  const label=holder.querySelector('.line-cursor-label');label.setAttribute('x',x(cursor));label.setAttribute('text-anchor',cursor===0?'start':cursor===data.intervals?'end':'middle');
  status.textContent=placing?(selected?`Jouw positie: streepje ${cursor} van ${data.intervals}.`:'Nog geen positie gekozen.'):`Telhulp: streepje ${cursor} van ${data.intervals}.`;
  label.textContent=placing?(selected?'Jouw positie':''):'Telhulp';
 }
 function move(i){
  if(!used&&!placing){used=true;onHelp();}
  const next=Math.max(0,Math.min(data.intervals,i));
  if(selected&&next===cursor)return;
  cursor=next;selected=true;if(placing)onSelect(cursor);update();
 }
 function draw(){
  if(disposed)return;const next=Math.max(280,Math.round(container.getBoundingClientRect().width));if(next===width)return;width=next;
  const hadFocus=holder.contains(document.activeElement);
  let s=`<svg id="integer-line" class="integer-line" viewBox="0 0 ${width} 210" role="slider" tabindex="0" aria-label="${placing?'Kies jouw positie op de getallenlijn. Gebruik de pijltjestoetsen.':'Getallenlijn met telhulp. Gebruik de pijltjestoetsen om intervallen te tellen.'}" aria-describedby="line-description" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="${data.intervals}"><title>Getallenlijn met ${data.intervals} gelijke intervallen</title><line x1="28" x2="${width-28}" y1="70" y2="70" stroke="var(--ol-ink)" stroke-width="2"/>`;
  for(let i=0;i<=data.intervals;i++)s+=`<line x1="${x(i)}" x2="${x(i)}" y1="61" y2="79" stroke="var(--ol-ink)" stroke-width="2"/>`;
  let numericRow=0;Object.entries(data.labels).forEach(([i,v])=>{const k=Number(i),anchor=k===0?'start':k===data.intervals?'end':'middle',y=v==='?'?103:(numericRow++%2?157:125);s+=`<line x1="${x(k)}" x2="${x(k)}" y1="80" y2="${y-18}" stroke="var(--ol-line)"/><text class="line-label" data-tick="${k}" x="${x(k)}" y="${y}" text-anchor="${anchor}">${v==='?'?'?':esc(fmt(v))}</text>`;});
  if(data.marker!==null){const px=x(data.marker);s+=`<text x="${px}" y="23" text-anchor="middle">Pijl</text><path d="M${px} 30 V52 M${px-6} 45 L${px} 54 L${px+6} 45" fill="none" stroke="var(--ol-ink)" stroke-width="2"/>`;}
  s+='<circle class="line-cursor" r="6" cy="70" fill="var(--vak)"/><text class="line-cursor-label" y="194">Telhulp</text></svg>';holder.innerHTML=s;
  const svg=holder.querySelector('svg');
  const selectAt=e=>{
   const transform=svg.getScreenCTM();
   if(!transform)return;
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(transform.inverse());
   move(Math.round((p.x-28)/(width-56)*data.intervals));
  };
  if(placing){
   svg.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    svg.setPointerCapture(e.pointerId);
    selectAt(e);
   };
   svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))selectAt(e);};
   svg.onpointerup=e=>{if(svg.hasPointerCapture(e.pointerId))selectAt(e);};
  }else svg.onclick=selectAt;
  svg.onkeydown=e=>{let n;if(['ArrowRight','ArrowUp'].includes(e.key))n=cursor+1;else if(['ArrowLeft','ArrowDown'].includes(e.key))n=cursor-1;else if(e.key==='Home')n=0;else if(e.key==='End')n=data.intervals;else return;e.preventDefault();move(n);};
  update();if(hadFocus)svg.focus({preventScroll:true});
 }
 container.querySelector('[data-line-left]').onclick=()=>move(cursor-1);container.querySelector('[data-line-right]').onclick=()=>move(cursor+1);
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(draw):null;
 observer?.observe(container);if(!observer)window.addEventListener('resize',draw);draw();
 const dispose=()=>{disposed=true;observer?.disconnect();window.removeEventListener('resize',draw);};dispose.reset=()=>{cursor=0;selected=false;if(placing)onSelect(null);update();};return dispose;
}
