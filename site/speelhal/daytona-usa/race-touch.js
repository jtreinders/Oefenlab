(() => {
 'use strict';
 // The ring has a fixed centre; neutral is never tied to a random first touch.
 function curve(dx,radius,rap=false){
   const dead=radius*.075, n=Math.max(0,Math.min(1,(Math.abs(dx)-dead)/(radius-dead)));
   return Math.sign(dx)*Math.pow(n,rap?1.12:1.55);
 }
 function mount({ring,canvas,pedals,reading,enabled,changed}){
   let steer=null, pedal=new Map();
   const mouseOK=e=>e.pointerType!=='mouse'||e.button===0;
   function capture(el,id){try{el.setPointerCapture(id)}catch(_){}}
   function drop(el,id){try{if(el.hasPointerCapture(id))el.releasePointerCapture(id)}catch(_){}}
   function draw(value=0){ring.style.setProperty('--pin',value.toFixed(2)+'px');ring.classList.toggle('ingedrukt',!!steer)}
   function end(id){
     if(steer&&steer.id===id){const old=steer;steer=null;draw();drop(old.el,id)}
     if(pedal.has(id)){const old=pedal.get(id);pedal.delete(id);old.classList.remove('in');drop(old,id)}
   }
   function clear(){if(steer)end(steer.id);for(const id of pedal.keys())end(id)}
   function recalibrate(e){
     if(!steer||steer.id!==e.pointerId)return;
     if(!enabled()){clear();return}
     if(e.cancelable)e.preventDefault();
     const edge=steer.r, max=Math.max(-edge,Math.min(edge,e.clientX-steer.center));
     steer.value=curve(max,edge,reading().gevoel==='direct');
     draw(max*.78);
   }
   [ring,canvas].forEach(el=>{
     el.addEventListener('pointerdown',e=>{
       const settings=reading();
       if(!enabled()||steer||!mouseOK(e)||(el===canvas&&(settings.sturen!=='slepen'||e.pointerType!=='touch'))||
        (el===ring&&settings.sturen==='slepen'))return;
       const box=el.getBoundingClientRect();
       if(e.cancelable)e.preventDefault();
       steer={el,id:e.pointerId,center:el===ring?box.left+box.width*.5:e.clientX,r:el===ring?box.width*.35:Math.max(58,Math.min(120,box.width*.22)),value:0};
       capture(el,e.pointerId);
       if(el===ring)recalibrate(e); else draw();
     },{passive:false});
     el.addEventListener('pointermove',recalibrate,{passive:false});
   });
   for(const el of pedals){
     el.addEventListener('pointerdown',e=>{
       if(!enabled()||!mouseOK(e)||[...pedal.values()].includes(el))return;
       if(e.cancelable)e.preventDefault();
       pedal.set(e.pointerId,el);el.classList.add('in');capture(el,e.pointerId);
     },{passive:false});
   }
   [ring,canvas,...pedals].forEach(el=>['lostpointercapture','pointerup','pointercancel'].forEach(type=>el.addEventListener(type,e=>end(e.pointerId))));
   ['pointerup','pointercancel'].forEach(type=>window.addEventListener(type,e=>end(e.pointerId)));
   window.addEventListener('blur',clear);
   window.addEventListener('orientationchange',clear);
   document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
   return {clear,read(){
     if(!enabled())clear();
     const p=[...pedal.values()].map(e=>e.dataset.aanraak);
     return {stuur:steer?.value??null,gas:Number(p.includes('gas')),rem:Number(p.includes('rem'))};
   }};
 }
 globalThis.RaceTouch={mount,curve};
})();
