/* Voorstellingen zijn decor. De pijl, punten en meting blijven in de modelcoördinaten.
   Elke koppeling gebruikt één gelijkmatige schaal en één vertaalslag; spiegelen
   gebeurt uitsluitend met de bestaande groepsspiegeling van de hele scène. */
(function(root){
  'use strict';
  const w=579,h=385;
  const specs={
    doos:{pixel:[291,319],model:[600,390],s:45/98,tweede:[[291,221],[600,345]]},
    lamp:{pixel:[290,178],model:[600,230],s:32/101,tweede:[[290,279],[600,262]]},
    boek:{pixel:[290,300],model:[600,390],s:.6,tweede:[[290,270],[600,372]]},
    bloempot:{pixel:[289,43],model:[600,270],s:66/244,tweede:[[289,287],[600,336]]},
    lift:{pixel:[292,357],model:[600,400],s:70/187,tweede:[[292,170],[600,330]]},
    kar:{pixel:[409,225],model:[610,378],s:62/118,tweede:[[409,343],[610,440]]},
    winkelwagen:{pixel:[430,53],model:[680,300],s:140/302,tweede:[[430,355],[680,440]]},
    kist:{pixel:[289,347],model:[600,400],s:.38}
  };
  function project(naam,x,y){
    const b=specs[naam];
    return {x:b.model[0]+(x-b.pixel[0])*b.s,y:b.model[1]+(y-b.pixel[1])*b.s};
  }
  function omhul(naam,orig){
    if(!Object.prototype.hasOwnProperty.call(specs,naam))return orig;
    const b=specs[naam],links=project(naam,0,0),r=n=>Number(n.toFixed(3));
    return '<g data-krachten-beeld="'+naam+'" pointer-events="none"><g data-krachten-schema="">'+orig+
      '</g><image data-krachten-raster="beeld/kracht-'+naam+'.webp" aria-hidden="true" visibility="hidden" x="'+r(links.x)+'" y="'+r(links.y)+
      '" width="'+r(w*b.s)+'" height="'+r(h*b.s)+'" preserveAspectRatio="xMidYMid meet"/></g>';
  }
  function start(veld){
    function plaats(){
      for(const img of veld.querySelectorAll('image[data-krachten-raster]:not([href])')){
        img.addEventListener('load',()=>{
          if(!img.isConnected)return;
          img.parentNode.querySelector('[data-krachten-schema]').setAttribute('display','none');
          img.removeAttribute('visibility');
        },{once:true});
        img.setAttribute('href',img.dataset.krachtenRaster);
      }
    }
    const observer=new MutationObserver(plaats);
    observer.observe(veld,{childList:true});
    plaats();
  }
  const api={specs,project,omhul,start};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.KrachtenBeeldlaag=api;
})(typeof window==='object'?window:globalThis);
