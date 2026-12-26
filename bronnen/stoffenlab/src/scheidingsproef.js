/* Alleen Scheidingsmethoden: één tijdlijn voor glaswerk en het deeltjesmodel. */
{
  const kinds={zand:'vast',zandzout:'vast',krijt:'vast',olie:'olie',thee:'blad',kleur:'kleur',zout:'opgelost',suiker:'opgelost',alcohol:'mengbaar'};
  const begrens=t=>Math.max(0,Math.min(1,t));
  const mixKleur={zand:'#c4a77d',zandzout:'#c4a77d',krijt:'#e8e4da',zout:'#bfe0f5',suiker:'#cfe6f7',olie:'#d4e5e9',alcohol:'#dcecf2',thee:'#cce2ec',kleur:'#b9a2d0'};
  const residukleur={zand:'#bda16e',zandzout:'#bda16e',krijt:'#ebe7db',suiker:'#fff1d2',kleur:'#9062a8',thee:'#64824e',olie:'#d5a84e'};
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
    return {labels:true,liq:mixKleur[k],sed:residukleur[k],filt:k==='zandzout'?mixKleur.zout:k==='zand'||k==='krijt'?'#d9eef8':mixKleur[k],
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
    if(!cache.has(k))cache.set(k,k==='zandzout'
      ?[...oorspronkelijkeDeeltjes('zout'),...oorspronkelijkeDeeltjes('zand').filter(p=>p.k==='z')]
      :oorspronkelijkeDeeltjes(k));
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

  function proef(m,k,captekst,o={},naAfloop=()=>{}){
    const duur=m==='destilleren'?5600:4400;
    const {lesFasen,...beeldOpties}=o;
    const omschrijving=opties(m,k,beeldOpties);
    const fase=lesFasen||status[m];
    return {html:`<div class="duo2 scheidings-duo"><div class="svgwrap wa"></div><div class="svgwrap wb"></div></div>`,
      cap:captekst+(`<div class="scheidings-stap" data-scheidings-stap role="status" aria-atomic="true">${fase[0]}</div>`),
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
        if(reduced||o.vastBeeld){paint(1);naAfloop();return;}
        paint(0);
        const frame=nu=>{
          if(!a.isConnected)return;
          const t=begrens((nu-begin)/duur);
          if(nu-eerder>=38||t===1){paint(t);eerder=nu;}
          if(t<1)klok.frame(frame);else naAfloop();
        };
        klok.frame(frame);
      }};
  }

  const ZOUTWATER='zout water', KETEN='zand + zout + water';
  let zoutdoel='zout';
  // De uitvoer van stap 1 is letterlijk de invoer voor stap 2.
  const routes={
    zandzout:{m:'filtreren',product:'zout',terug:'Zand blijft als residu in het filter. Het filtraat is helder, maar bevat nog opgelost zout.'},
    zout:{m:'indampen',product:'kristallen',terug:'Het water verdampt. Zout blijft als kristallen in de schaal achter. Nu heb je het zand en zout apart.'},
  };
  let materiaal='zandzout', ketenmethode=null;

  function zoutResultaat(m,doel){
    if(m==='indampen')return doel==='zout'
      ?[1,'Water verdampt en het zout blijft als kristallen achter.']
      :[0,'Het water verdampt, maar je vangt de damp niet op. Je houdt alleen zout over.'];
    if(m==='destilleren')return doel==='water'
      ?[1,'Water verdampt en condenseert in de koeler. Je vangt het op als destillaat.']
      :[0,'Bij deze destillatie vang je het water op. Het zout zit nog in de vloeistof in de kookkolf.'];
    return SRES[m].opl;
  }

  function vrijScheiden(ui){
    ui.innerHTML=`<label class="partsel"><span class="small">Mengsel</span><select id="smix">${[...Object.keys(SMIX),KETEN].map(k=>`<option ${k===schSt.m?'selected':''}>${esc(k)}</option>`).join('')}</select></label>
       <label class="partsel" id="zoutdoel-label" hidden><span class="small">Wat wil je terugwinnen?</span><select id="zoutdoel"><option value="zout">Zout</option><option value="water">Water</option></select></label>
       <p id="ketenstatus" class="small" role="status" hidden></p>
       <div id="methodes-groep"><div class="small" id="scheidings-methodes">Scheidingsmethode</div><div class="opts" id="smeth" role="group" aria-labelledby="scheidings-methodes">${Object.keys(METH).map(k=>`<button type="button" class="opt" data-k="${k}" aria-pressed="false">${k}</button>`).join('')}</div></div>
       <div class="fb" id="sfb" aria-live="polite"></div>
       <button type="button" class="btn" id="keten-opnieuw" hidden>Opnieuw met zand, zout en water</button>`;
    const knoppen=[...ui.querySelectorAll('#smeth button')];
    const doel=$('#zoutdoel'), eind=$('#keten-opnieuw'), ketenstatus=$('#ketenstatus'), feedback=$('#sfb');
    doel.value=zoutdoel;
    function toonStatus(){
      const keten=schSt.m===KETEN;
      $('#zoutdoel-label').hidden=schSt.m!==ZOUTWATER;
      ketenstatus.hidden=!keten;
      eind.hidden=!keten;
      $('#methodes-groep').hidden=keten&&materiaal==='kristallen';
      ketenstatus.textContent=!keten?'':materiaal==='zandzout'?'Stap 1 van 2: haal eerst het zand uit het mengsel.':
        materiaal==='zout'?'Stap 2 van 2: haal zout uit het filtraat van stap 1.':'Klaar: het zand en zout zijn apart.';
      knoppen.forEach(b=>{
        b.setAttribute('aria-pressed',String(b.dataset.k===(keten?ketenmethode:schSt.meth)));
        b.setAttribute('aria-disabled',String(keten&&!!ketenmethode));
      });
    }
    function runKeten(m){
      const stap=routes[materiaal];
      if(!stap)return;
      if(!m){
        showView(vPair(beakerSVG({liquid:mixKleur[materiaal],clear:materiaal==='zout'}),zoomMix(materiaal,'begin',0),
          cap(materiaal==='zandzout'?KETEN:'Filtraat van stap 1',materiaal==='zandzout'?'Je wilt: zand en zout apart.':'Je wilt: zout terugwinnen uit dit zoute water.')));
        return;
      }
      if(m!==stap.m){
        const uitleg=materiaal==='zandzout'
          ?(m==='indampen'?'Na indampen zitten het zand en het zout nog bij elkaar. Kies een methode die het zand eerst apart houdt.':'Kies voor deze proef een methode die het zand in een filter opvangt en de zoutoplossing doorlaat.')
          :(m==='destilleren'?'Met destilleren vang je het water op. Je wilt hier juist het zout als kristallen overhouden.':'Het zout is opgelost in het filtraat. Kies een methode waarmee je het water laat verdampen.');
        fbSet(feedback,'bad',uitleg);
        return;
      }
      ketenmethode=m;
      toonStatus();
      fbSet(feedback,'','');
      showView(proef(m,materiaal,cap(cap1(m),materiaal==='zout'?'In de schaal zit het filtraat van stap 1.':'In de trechter gaat het mengsel van zand en zout water.'),{},()=>{
        materiaal=stap.product;
        ketenmethode=null;
        toonStatus();
        fbSet(feedback,'good',stap.terug);
        if(materiaal==='kristallen'&&knoppen.includes(document.activeElement))eind.focus();
      }));
    }
    function run(){
      toonStatus();
      const M=SMIX[schSt.m], m=schSt.meth, k=ZKIND[schSt.m];
      if(schSt.m===KETEN){
        if(materiaal==='kristallen'){
          showView(proef('indampen','zout',cap('Zand en zout apart','Het filtraat van stap 1 is ingedampt.'),{vastBeeld:true}));
          return;
        }
        runKeten(ketenmethode);
        return;
      }
      const gewenst=schSt.m===ZOUTWATER?zoutdoel:M.want;
      if(!m){
        const blik={liquid:M.liq,clear:!(M.t==='susp'||M.t==='emu')};
        showView(vPair(M.t==='blad'?APP.extraheren({t:0}):beakerSVG(blik),zoomMix(k,'begin',0),cap(schSt.m,'Je wilt: '+gewenst)));
        fbSet(feedback,'','');
        return;
      }
      showView(proef(m,k,cap(`${cap1(m)} berust op verschil in ${METH[m].op}.`,'In het dubbelbeeld zie je links de opstelling en rechts de deeltjes.')));
      const [ok,waarom]=schSt.m===ZOUTWATER?zoutResultaat(m,zoutdoel):
        m==='filtreren'&&M.t==='blad'?[0,'Een filter houdt de blaadjes tegen, maar om de smaakstoffen in water te krijgen moet je eerst extraheren.']:
        m==='destilleren'&&M.t==='emu'?[0,'Voor olie en water is ontmengen en afschenken eenvoudiger.']:
        SRES[m][M.t];
      fbSet(feedback,ok?'good':'bad',`<b>${ok?'Dit werkt.':'Hiermee bereik je je doel niet.'}</b> ${waarom}`);
    }
    $('#smix').onchange=e=>{schSt.m=e.target.value;schSt.meth=null;fbSet(feedback,'','');run();};
    doel.onchange=()=>{zoutdoel=doel.value;schSt.meth=null;run();};
    eind.onclick=()=>{materiaal='zandzout';ketenmethode=null;fbSet(feedback,'','');run();};
    knoppen.forEach(b=>b.onclick=()=>{
      if(schSt.m===KETEN){if(!ketenmethode)runKeten(b.dataset.k);}
      else{schSt.meth=b.dataset.k;run();}
    });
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
    stel('sf','Filtreren werkt niet bij een oplossing','filtreren','zout',{
      lesFasen:['Voorspel: blijft het opgeloste zout achter?','Water en opgeloste zoutdeeltjes gaan door het filter.','Het filtraat is helder, maar bevat nog opgelost zout.']
    });
    const oplossing=w.sf.find(x=>x.h==='Filtreren werkt niet bij een oplossing');
    if(oplossing)oplossing.p='Filter je zout water, dan gaan de opgeloste zoutdeeltjes met het water door het filter. De opgeloste deeltjes zijn veel kleiner dan de openingen in het papier. <b>Helder is niet hetzelfde als zuiver:</b> het heldere filtraat bevat nog steeds opgelost zout.';
    stel('sf','Bezinken en afschenken','bezinken','zand');
    stel('sf','Centrifugeren','centrifugeren','krijt');
    stel('se','Extraheren','extraheren','thee');
    stel('se','Adsorberen','adsorberen','kleur');
    stel('sk','Indampen','indampen','zout');
    stel('sk','Destilleren','destilleren','alcohol');
    // De keten hoort alleen bij Scheidingsmethoden; de gedeelde Stoffenlab-uitleg blijft intact.
    // Eerst de filteropstelling met de deeltjes, daarna het filtraat in de indampschaal.
    const twee=w.sch.find(x=>x.h==='Twee stappen');
    if(twee){
      twee.h='Twee stappen: eerst filtreren';
      twee.p='Je hebt zand, zout en water gemengd en geroerd. Het zout is opgelost, het zand niet. <b>Voorspel:</b> wat blijft in het filter achter en wat komt in de opvangkolf? Kijk naar de tekening en de deeltjes.';
      twee.c='Stap 1: filtreren';
      twee.v=()=>proef('filtreren','zandzout',cap('Eerst filtreren','Links de opstelling. Rechts: klontjes zijn zand, + en − zijn zoutionen, deeltjes met drie bolletjes zijn water.'),{
        lesFasen:['Mengsel: zand, opgelost zout en water','Water en opgelost zout gaan door het filter.','Filter (residu): zand. Opvangkolf (filtraat): helder zout water.']
      });
      w.sch.splice(w.sch.indexOf(twee)+1,0,{
        uid:'sch-indampen',h:'Twee stappen: dan indampen',
        p:'In de opvangkolf zit helder filtraat. Het zout zit daar nog in, opgelost in het water. Giet dit filtraat in de indampschaal. <b>Voorspel:</b> welke stof verdwijnt en welke stof blijft achter?',
        c:'Stap 2: indampen',
        v:()=>proef('indampen','zout',cap('Dan indampen','In de indampschaal zit het filtraat uit stap 1. Rechts: + en − zijn zoutionen, deeltjes met drie bolletjes zijn water.'),{
          lesFasen:['Indampschaal: helder zout water','Water verdampt; de zoutdeeltjes blijven achter.','Indampschaal: zoutkristallen. Water is als damp verdwenen.']
        })
      });
    }
    return w;
  };
}
