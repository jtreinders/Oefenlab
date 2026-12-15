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
  const r=n=>Number(n.toFixed(3));
  function raster(naam,x,y,w,h,extra=''){
    return '<image data-krachten-raster="beeld/kracht-'+naam+'.webp" aria-hidden="true" x="'+r(x)+'" y="'+r(y)+'" width="'+r(w)+'" height="'+r(h)+'" preserveAspectRatio="none" '+extra+'/>';
  }
  function laag(naam,orig,modern){
    return '<g data-krachten-beeld="'+naam+'" pointer-events="none"><g data-krachten-schema="">'+orig+
      '</g><g data-krachten-modern="" aria-hidden="true" visibility="hidden">'+modern+'</g></g>';
  }
  // Bronankers werden in het originele beeld gemeten. Rekenankers veranderen niet.
  const ankers={
    slee:{pixel:[428,185],model:[610,411],s:.62},
    sleepauto:{pixel:[468,245],model:[660,370],s:.70},
    'boot-romp':{pixel:[256,286],model:[600,362],s:.56},
    'verzwaarde-bol':{pixel:[278,218],model:[600,330],s:55/87},
    parachutist:{pixel:[289,11],model:[600,235],s:205/224}
  };
  function ankerProject(naam,x,y){
    const a=ankers[naam];
    return {x:a.model[0]+(x-a.pixel[0])*a.s,y:a.model[1]+(y-a.pixel[1])*a.s};
  }
  function vanuit(naam,w=579,h=385){
    const a=ankers[naam], p=ankerProject(naam,0,0);
    return raster(naam,p.x,p.y,w*a.s,h*a.s);
  }
  function baan(d){return '<path d="'+d+'" fill="none" stroke="#30455b" stroke-width="2" stroke-dasharray="6 5"/>'}
  function lijn(d,k='lijn'){return '<path class="'+k+'" fill="none" d="'+d+'"/>'}
  function positie(x,y,r=5){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" stroke="#30455b" stroke-width="2"/>'}
  function posities(a){return a.map(p=>positie(...p)).join('')}
  function sleep(naam,orig,al){
    const a=al*Math.PI/180, [x,y]=ankers[naam].model, L=naam==='slee'?125:150;
    const g=naam==='slee'?480:415;
    let s=lijn('M325 '+g+'H860')+vanuit(naam)+'<line class="touw" x1="'+x+'" y1="'+y+'" x2="'+r(x+L*Math.cos(a))+'" y2="'+r(y-L*Math.sin(a))+'"/>';
    if(naam==='slee')s+=lijn('M610 411H700','dun')+'<text class="scenetekst" x="'+r(610+62*Math.cos(a/2))+'" y="'+r(416-62*Math.sin(a/2))+'">'+al+'°</text>';
    return laag(naam,orig,s);
  }
  function helling(orig,al,h){
    const t=r(480-400*Math.tan(al*Math.PI/180));
    return laag('helling',orig,'<defs><clipPath id="kt-hout-masker"><path d="M420 480H820V'+t+'Z"/></clipPath></defs>'+
      raster('helling-hout',420,t,400,480-t,'clip-path="url(#kt-hout-masker)"')+
      '<path d="M420 480H820V'+t+'Z" fill="none" stroke="#836045" stroke-width="2"/>'+
      '<g transform="translate('+h.Z.x+' '+h.Z.y+') rotate('+(-al)+')">'+
      // Het midden van het oog op de foto (373,90) landt op x=52, y=0.
      raster('helling-doos',-63,-39,119.3,71)+' </g>'+
      lijn('M'+h.P.x+' '+h.P.y+'L'+r(h.P.x+70*h.u[0])+' '+r(h.P.y+70*h.u[1]),'touw')+
      '<text class="scenetekst" x="462" y="469">'+al+'°</text>');
  }
  function boot(orig,dy){
    return laag('boot',orig,'<defs>'+
      '<linearGradient id="kt-water-achter" x2="0" y2="100%"><stop stop-color="#f4fafb"/><stop offset="1" stop-color="#c5e1e7"/></linearGradient>'+
      '<linearGradient id="kt-water-voor" x2="0" y2="100%"><stop stop-color="#7dc0ca" stop-opacity=".34"/><stop offset="1" stop-color="#376f88" stop-opacity=".8"/></linearGradient>'+
      '</defs><rect x="400" y="165" width="500" height="415" rx="8" fill="url(#kt-water-achter)"/>'+
      '<g data-kt-romp="" transform="translate(0 '+r(dy)+')">'+vanuit('boot-romp',488,392)+'</g>'+
      '<rect class="f-water" x="400" y="340" width="500" height="240" style="fill:url(#kt-water-voor)"/>'+
      '<path d="M400 340H900 M442 389h79m102 24h110m40 34h80m-392 38h143m88 36h159" fill="none" stroke="#eefcfc" stroke-width="2" opacity=".8"/>');
  }
  function waterbol(orig){
    return laag('verzwaarde-bol',orig,vanuit('verzwaarde-bol')+
      '<text class="scenetekst" x="695" y="363">zware kern</text>');
  }
  function parachute(orig){return laag('parachutist',orig,vanuit('parachutist'))}
  function beeldenEffect(i,orig){
    switch(i){
      case 0: return laag('voetbal',orig,baan('M513 351Q650 321 808 248')+
        raster('voetbal-contact',332,235,229,167)+posities([[580,334],[654,309],[729,280]])+
        raster('voetbal',765,203,87,90,'opacity=".72"'));
      case 1: return laag('fietser',orig,raster('fietser',333,115,534,355)+
        baan('M357 506H839')+posities([[365,506],[545,506],[680,506],[770,506],[815,506]]));
      case 2: return laag('tennisbal',orig,raster('tennis-muur',778,140,51,282)+
        baan('M427 259L761 330L443 424')+
        raster('tennisbal',748,315,30,31)+
        raster('tennisbal',412,244,30,31,'opacity=".55"')+
        raster('tennisbal',428,409,30,31,'opacity=".55"'));
      case 3: return laag('auto-bocht',orig,raster('auto-bocht',332,111,536,356)+
        // Drie opeenvolgende afstanden van gelijke orde langs de middellijn, geen krachtpijlen.
        '<g transform="translate(460 379) rotate(28)">'+raster('auto-bocht-sprite',-63,-50.5,126,101,'opacity=".38"')+'</g>'+
        '<g transform="translate(563 360) rotate(16)">'+raster('auto-bocht-sprite',-63,-50.5,126,101,'opacity=".52"')+'</g>'+
        '<g transform="translate(744 241) rotate(-21)">'+raster('auto-bocht-sprite',-63,-50.5,126,101,'opacity=".52"')+'</g>');
      case 4: return laag('klei',orig,raster('klei',332,146,536,304)+
        '<text class="scenetekst" text-anchor="middle" x="455" y="482">voor</text><text class="scenetekst" text-anchor="middle" x="718" y="482">na</text>');
      case 5: return laag('elastiek',orig,raster('elastiek',332,146,536,304)+
        '<text class="scenetekst" text-anchor="middle" x="438" y="482">voor</text><text class="scenetekst" text-anchor="middle" x="750" y="482">na</text>');
      case 6: return laag('hoefijzermagneet',orig,raster('hoefijzermagneet',735,322,141,96)+
        raster('stalen-kogel',411,354,35,35)+baan('M450 372H731')+
        posities([[476,372],[527,372],[612,372],[731,372]]));
      case 7: return laag('appel',orig,raster('appeltak',339,140,440,80)+
        raster('appel',557,204,44,57)+baan('M579 261V541')+
        [270,302,355,429,524].map((y,i)=>raster('appel',557,y,44,57,'opacity="'+(.25+i*.12)+'"')).join(''));
      case 8: {
        const c=[600,320], rr=171;
        const gps=[-90,-45,0,45,90,135,180,225].map(t=>[r(c[0]+rr*Math.cos(t*Math.PI/180)),r(c[1]+rr*Math.sin(t*Math.PI/180))]);
        return laag('satelliet',orig,raster('aarde',512,232,176,176)+
          '<circle cx="600" cy="320" r="'+rr+'" fill="none" stroke="#30455b" stroke-width="1.8" stroke-dasharray="6 5"/>'+
          posities(gps.filter((_,k)=>k!==2))+raster('satelliet',734,299,74,41));
      }
      default:return orig;
    }
  }
  function polen(orig,mag,L,R){
    const letter=(q,x,y,grootte)=>'<text class="scenetekst" text-anchor="middle" x="'+x+'" y="'+y+
      '" style="fill:#fff;stroke:#182834;stroke-width:1.9;paint-order:stroke;font-weight:700;font-size:'+grootte+'px">'+q+'</text>';
    if(mag){
      function staaf(x,q){
        const sp=q==='N';
        return raster('staafmagneet',x,374,156,50,sp?'transform="translate('+(2*x+156)+' 0) scale(-1 1)"':'')+
          letter(sp?'Z':'N',x+(sp?34:43),409,25)+letter(q,x+(sp?113:121),409,25);
      }
      return laag('staafmagneten',orig,staaf(365,L)+staaf(679,R==='N'?'Z':'N'));
    }
    function bol(x,q){return lijn('M'+x+' 150V301','dun')+raster('geladen-bal',x-40,300,80,82)+letter(q,x,352,34)}
    return laag('geladen-balletjes',orig,bol(470,L)+bol(730,R));
  }
  function start(veld){
    function plaats(){
      for(const img of veld.querySelectorAll('image[data-krachten-raster]:not([href])')){
        img.addEventListener('load',()=>{
          if(!img.isConnected)return;
          const modern=img.closest('[data-krachten-modern]');
          if(modern){
            img.setAttribute('data-krachten-geladen','');
            if(modern.querySelector('image[data-krachten-raster]:not([data-krachten-geladen])'))return;
            modern.parentNode.querySelector('[data-krachten-schema]').setAttribute('display','none');
            modern.removeAttribute('visibility');
          }else{
            img.parentNode.querySelector('[data-krachten-schema]').setAttribute('display','none');
            img.removeAttribute('visibility');
          }
        },{once:true});
        img.setAttribute('href',img.dataset.krachtenRaster);
      }
    }
    const observer=new MutationObserver(plaats);
    observer.observe(veld,{childList:true});
    plaats();
  }
  const api={specs,project,omhul,start,ankers,ankerProject,sleep,helling,boot,waterbol,parachute,beeldenEffect,polen};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.KrachtenBeeldlaag=api;
})(typeof window==='object'?window:globalThis);
