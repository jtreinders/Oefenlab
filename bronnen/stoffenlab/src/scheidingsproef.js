/* Alleen Scheidingsmethoden: één tijdlijn voor glaswerk en het deeltjesmodel. */
{
  const kinds={zand:'vast',krijt:'vast',olie:'olie',thee:'blad',kleur:'kleur',zout:'opgelost',suiker:'opgelost',alcohol:'mengbaar'};
  const begrens=t=>Math.max(0,Math.min(1,t));
  const mixKleur={zand:'#c4a77d',krijt:'#e8e4da',zout:'#bfe0f5',suiker:'#cfe6f7',olie:'#d4e5e9',alcohol:'#dcecf2',thee:'#cce2ec',kleur:'#b9a2d0'};
  const residukleur={zand:'#bda16e',krijt:'#ebe7db',suiker:'#fff1d2',kleur:'#9062a8',thee:'#64824e',olie:'#d5a84e'};
  const status={
    filtreren:['Mengsel boven het filter','Vloeistof door de openingen','Kijk naar het filter en de opvangkolf'],
    bezinken:['Vers gemengd','Wachten op bezinken of ontmengen','Kijk of er een laag of bezinksel is'],
    centrifugeren:['Buisjes in balans','Draaien om de as','Rotor staat stil: kijk naar de buisjes'],
    extraheren:['Stof en oplosmiddel bij elkaar','Oplosbare stoffen gaan in het oplosmiddel','Het vaste materiaal kun je daarna uitfilteren'],
    adsorberen:['Contact met actieve kool','Deeltjes kunnen aan het oppervlak hechten','Kijk of de kleur veranderd is'],
    indampen:['Schaal met mengsel','Vloeistof gaat over in damp','Kijk wat er achterblijft'],
    destilleren:['Mengsel verwarmen','Damp door de koeler; condensaat loopt af','Vergelijk residu en destillaat'],
  };
  const soortVoor=(m,k)=>{
    const a=kinds[k];
    if(m==='bezinken'||m==='centrifugeren')return a==='vast'||a==='olie'?a:'geen';
    if(m==='extraheren')return a==='blad'?'blad':'geen';
    if(m==='adsorberen')return a==='kleur'?'kleur':'geen';
    if(m==='indampen')return k==='alcohol'?'geen':a;
    return a;
  };
  const opties=(m,k,o)=>{
    const soort=soortVoor(m,k);
    return {labels:true,liq:mixKleur[k],sed:residukleur[k],filt:k==='zand'||k==='krijt'?'#d9eef8':mixKleur[k],
      res:k==='thee'?'#5c8053':kinds[k]==='vast'?residukleur[k]:'rgba(0,0,0,0)',residu:residukleur[k],soort,...o};
  };
  // Het eerste destillaat van dit ethanol-watermengsel is alcoholrijker, niet zuiver.
  // Laat beide soorten naar de koeler gaan én in de kolf achterblijven; aantallen zijn illustratief.
  function alcoholZoom(t){
    const R=srng(127), P=Array.from({length:18},(_,i)=>({k:i<9?'a':'w',x:26+R()*248,y:112+R()*108,a:R()*6.28}));
    const uit=new Set([0,2,4,5,8,10,14]);
    const vloeistof=78+46*t;
    const punten=P.map(({k,x,y,a},i)=>{
      const q=uit.has(i)?begrens((t-(.16+(i%6)*.084))/.33):0;
      if(q===1)return '';
      const x1=lerp(x,158+(i%4)*19,q), y1=lerp(y+14*t,-22,q);
      return ZM[k](x1,y1,a+t*2);
    }).join('');
    return `<svg viewBox="0 0 300 240" role="img" aria-label="Ingezoomd in de kolf en damp: zowel alcohol als water" data-zoom="alcohol">
      <defs><clipPath id="sch-alc"><rect x="3" y="3" width="294" height="234" rx="14"/></clipPath></defs>
      <g clip-path="url(#sch-alc)"><rect x="3" y="3" width="294" height="234" fill="#f3f8fa"/>
      <path d="M3 ${vloeistof}Q152 ${vloeistof+13} 297 ${vloeistof}V237H3Z" fill="#c4e2eb"/>
      <path d="M3 ${vloeistof}Q152 ${vloeistof+13} 297 ${vloeistof}" fill="none" stroke="#688ca5" stroke-width="2"/>${punten}</g>
      ${t>.1?lbl(15,26,t<.96?'damp: rijker aan alcohol':'in de kolf: water én alcohol'):lbl(15,26,'alcohol en water')}
      <rect x="3" y="3" width="294" height="234" rx="14" fill="none" stroke="#47657b" stroke-width="2"/></svg>`;
  }
  const oorspronkelijkeDeeltjes=zParts, cache=new Map();
  zParts=function(k){
    if(!cache.has(k))cache.set(k,oorspronkelijkeDeeltjes(k));
    // De kristalweergave wijzigt de lokale kopie van een ion, niet het beginmengsel.
    return cache.get(k).map(p=>({...p}));
  };
  const oudZoom=zoomMix;
  zoomMix=function(k,m,t){
    if(k==='alcohol'&&m==='destilleren')return alcoholZoom(t);
    const tekening=oudZoom(k,m,t);
    if(m==='centrifugeren')return tekening.replace('↓ snel ronddraaien: zware deeltjes naar beneden','in het buisje: van de draai-as af');
    return tekening;
  };

  function proef(m,k,captekst,o={}){
    const duur=m==='destilleren'?5600:4400;
    const omschrijving=opties(m,k,o);
    const fase=status[m];
    return {html:`<div class="duo2 scheidings-duo"><div class="svgwrap wa"></div><div class="svgwrap wb"></div></div>`,
      cap:captekst+(`<div class="scheidings-stap" data-scheidings-stap>${fase[0]}</div>`),
      after:el=>{
        const a=el.querySelector('.wa'), b=el.querySelector('.wb'), tekst=document.querySelector('[data-scheidings-stap]');
        const klok=window.OefenlabAnimatie;
        const begin=klok.now();
        let eerder=-1000, vorig=-1;
        const paint=t=>{
          const faseNr=t>=.97?2:t>=.13?1:0;
          const beweging=begrens((t-.10)/.88);
          a.innerHTML=APP[m]({...omschrijving,t:beweging});
          b.innerHTML=zoomMix(k,m,beweging);
          a.parentElement.dataset.voortgang=t.toFixed(3);
          if(faseNr!==vorig&&tekst){tekst.textContent=fase[faseNr];vorig=faseNr;}
        };
        if(reduced){paint(1);return;}
        paint(0);
        const frame=nu=>{
          if(!a.isConnected)return;
          const t=begrens((nu-begin)/duur);
          if(nu-eerder>=38||t===1){paint(t);eerder=nu;}
          if(t<1)klok.frame(frame);
        };
        klok.frame(frame);
      }};
  }

  function vrijScheiden(ui){
    ui.innerHTML=`<label class="partsel"><span class="small">Mengsel</span><select id="smix">${Object.keys(SMIX).map(k=>`<option ${k===schSt.m?'selected':''}>${esc(k)}</option>`).join('')}</select></label>
       <div><div class="small" id="scheidings-methodes">Scheidingsmethode</div><div class="opts" id="smeth" role="group" aria-labelledby="scheidings-methodes">${Object.keys(METH).map(k=>`<button type="button" class="opt" data-k="${k}" aria-pressed="${schSt.meth===k}">${k}</button>`).join('')}</div></div>
       <div class="fb" id="sfb" aria-live="polite"></div>`;
    function run(){
      const M=SMIX[schSt.m], m=schSt.meth, k=ZKIND[schSt.m];
      if(!m){
        const blik={liquid:M.liq,clear:!(M.t==='susp'||M.t==='emu')};
        showView(vPair(M.t==='blad'?APP.extraheren({t:0}):beakerSVG(blik),zoomMix(k,'begin',0),cap(schSt.m,'Je wilt: '+M.want)));
        fbSet($('#sfb'),'','');
        return;
      }
      showView(proef(m,k,cap(`${cap1(m)} berust op verschil in ${METH[m].op}.`,'In het dubbelbeeld zie je links de opstelling en rechts de deeltjes.')));
      const [ok,waarom]=m==='filtreren'&&M.t==='blad'?[0,'Een filter houdt de blaadjes tegen, maar om de smaakstoffen in water te krijgen moet je eerst extraheren.']:
        m==='destilleren'&&M.t==='emu'?[0,'Voor olie en water is ontmengen en afschenken eenvoudiger.']:
        SRES[m][M.t];
      fbSet($('#sfb'),ok?'good':'bad',`<b>${ok?'Dit werkt.':'Hiermee bereik je je doel niet.'}</b> ${waarom}`);
    }
    const knoppen=[...ui.querySelectorAll('#smeth button')];
    const druk=()=>knoppen.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===schSt.meth)));
    $('#smix').onchange=e=>{schSt.m=e.target.value;schSt.meth=null;druk();run();};
    knoppen.forEach(b=>b.onclick=()=>{schSt.meth=b.dataset.k;druk();run();});
    run();
  }
  Object.values(LABFN).forEach(l=>{if(l[0]===labScheid)l[0]=vrijScheiden;});
  const bouw=buildWalks;
  buildWalks=function(){
    const w=bouw();
    function stel(groep,kop,m,k,o){
      const stap=w[groep].find(x=>x.h===kop);
      if(stap)stap.v=()=>proef(m,k,cap(kop,'In het dubbelbeeld zie je links de opstelling en rechts de deeltjes.'),o);
    }
    stel('sf','Filtreren','filtreren','krijt');
    stel('sf','Filtreren werkt niet bij een oplossing','filtreren','zout');
    stel('sf','Bezinken en afschenken','bezinken','zand');
    stel('sf','Centrifugeren','centrifugeren','krijt');
    stel('se','Extraheren','extraheren','thee');
    stel('se','Adsorberen','adsorberen','kleur');
    stel('sk','Indampen','indampen','zout');
    stel('sk','Destilleren','destilleren','alcohol');
    return w;
  };
}
