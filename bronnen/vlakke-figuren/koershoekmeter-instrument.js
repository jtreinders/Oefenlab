/* Dezelfde schaal en onderdelen voor de losse koershoekmeter en driehoeken. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  function maak(parent) {
    const el = (tag, attrs, into, text) => {
      const n = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k,v]) => n.setAttribute(k,v));
      if (text !== undefined) n.textContent = text;
      into.appendChild(n); return n;
    };
    const g = el('g', {class:'meter'}, parent);
    const disc = el('circle', {r:170,class:'m-disc',fill:'var(--k-disc,#fff)','fill-opacity':'.3',stroke:'var(--k-ink,#17324a)','stroke-width':1.2}, g);
    const scale = el('g', {'pointer-events':'none'}, g);
    let d='';
    for(let i=0;i<360;i++) {
      const a=i*Math.PI/180, s=Math.sin(a), c=-Math.cos(a), len=i%10===0?16:i%5===0?11:7;
      d+=`M${s*170} ${c*170}L${s*(170-len)} ${c*(170-len)}`;
    }
    el('path',{d,fill:'none',stroke:'var(--k-ink,#17324a)','stroke-width':.7},scale);
    for(let i=0;i<360;i+=10) el('text',{x:0,y:-143,'text-anchor':'middle','font-size':9.5,fill:'var(--k-ink,#17324a)',transform:`rotate(${i})`},scale,i);
    ['N','NO','O','ZO','Z','ZW','W','NW'].forEach((w,k)=>{
      const a=k*Math.PI/4,s=Math.sin(a),c=-Math.cos(a);
      if(k)el('line',{x1:s*8,y1:c*8,x2:s*96,y2:c*96,stroke:'var(--k-ink,#17324a)','stroke-width':.8},scale);
      el('text',{x:s*110,y:c*110+4.5,'text-anchor':'middle','font-size':k?11:14,'font-weight':k?400:700,fill:'var(--k-ink,#17324a)'},scale,w);
    });
    el('path',{d:'M0 -8V-98M0 -120V-138',stroke:'var(--k-ink,#17324a)','stroke-width':2.2},scale);
    el('path',{d:'M0 -134l-5 12h10z',fill:'var(--k-ink,#17324a)'},scale);
    const ring=el('circle',{r:153,class:'m-ring',fill:'none',stroke:'transparent','stroke-width':34,'pointer-events':'stroke'},g);
    const grip=el('circle',{cx:0,cy:184,r:12,class:'m-grip',fill:'var(--k-ink,#17324a)',stroke:'#fff','stroke-width':2},g);
    el('text',{x:0,y:189,'text-anchor':'middle','font-size':14,fill:'#fff','pointer-events':'none'},g,'↻');
    const arm=el('g',{},g);
    el('line',{x1:0,y1:0,x2:0,y2:-184,class:'m-red',stroke:'#d1124e','stroke-width':2,'pointer-events':'none'},arm);
    const armhit=el('line',{x1:0,y1:-14,x2:0,y2:-184,class:'m-armhit',stroke:'transparent','stroke-width':26,'pointer-events':'stroke'},arm);
    const knob=el('circle',{cx:0,cy:-184,r:10,class:'m-knob',fill:'#d1124e',stroke:'#fff','stroke-width':2},arm);
    el('circle',{r:6,class:'m-hub',fill:'none',stroke:'#b8923a','stroke-width':2.5,'pointer-events':'none'},g);
    el('circle',{r:1.2,fill:'var(--k-ink,#17324a)','pointer-events':'none'},g);
    return {g,disc,ring,grip,arm,armhit,knob};
  }
  window.OefenlabKoershoekmeter = {maak};
})();
