import {leverModel,pulleyModel} from './ruimte-hefbomen.js';
import {apparatusModel} from './ruimte-apparatuur.js';
import {RuimteViewer,svgModel} from './ruimte-viewer.js';
import {pressureModel,moleculeModel,particleModel,titrationModel,trafficModel,circuitModel,radiationModel,reactionModel,indicatorModel} from './ruimte-modellen.js';
const script=document.querySelector('script[data-ruimte-app]');
const app=script?.dataset.ruimteApp;
if(app){
  const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('ruimte.css',import.meta.url);document.head.append(link);
  const $=s=>document.querySelector(s),floating=['circuit','reflections','straling'].includes(app);
  const root={druk:'#scene',hefbomen:'#scene',verkeer:'#scene',kracht:'#veld',stoffen:'#view',massa:'#mview',titreren:'#right',circuit:'#cv',reflections:'#stage',straling:'#stage'}[app];
  const anchor=$(root);
  if(anchor){
    const title=document.title.split('·')[0].trim();
    const descriptions={
      druk:'Bekijk de contactvlakken van boven en van opzij. Beide contactvlakken volgen dezelfde oppervlakteschaal. Bij een punt is het contactvlak rond. De pijl en indrukking blijven schematisch. De oorspronkelijke opgave bepaalt welke gegevens zichtbaar zijn.',
      hefbomen:'Ruimtelijk aanzicht van de actuele hefboom of katrolopstelling. Krachten en werklijnen blijven in hetzelfde vlak. Gebruik de bediening van de proef om de opstelling te veranderen.',
      kracht:'Bekijk je actuele krachtentekening vanuit een andere hoek. De krachten blijven in het vlak van de oorspronkelijke opgave: 3D voegt geen krachtcomponent toe. Teken en meet in het 2D-werkblad.',
      verkeer:'Het voertuig en de weg volgen de afstand uit dezelfde rit. Wegmarkeringen liggen steeds 10 m uit elkaar. De weergave verandert geen snelheid, reactieafstand of remweg.',
      stoffen:'Bekijk het actuele deeltjesmodel of schema in de ruimte. Bij een deeltjesbak volgen aantallen, soorten en beweging de bestaande proef. De verdeling in de diepte is schematisch; afmetingen zijn niet op ware grootte.',
      massa:'Dezelfde moleculen en formule-eenheden als in de actuele opgave, met dezelfde atoomaantallen. Bij een zout is dit een verhoudingsmodel, geen los molecuul. De massaberekening blijft in het werkblad.',
      titreren:'Bij indicatoren zie je reageerbuizen bij de gekozen pH. Draai rond de buret en erlenmeyer. Vloeistofniveau en indicatorkleur volgen de titratie. Gebruik de oorspronkelijke meniscusvergroting om nauwkeurig af te lezen. Apparatuur en vloeistofvorm zijn schematisch.',
      circuit:'Dezelfde onderdelen en verbindingen als op het werkblad. Lamphelderheid volgt het berekende vermogen. Blauwe bolletjes tonen elektronen schematisch; hun beeldsnelheid is geen echte driftsnelheid. Bouw en meet in 2D.',
      reflections:'Ruimtelijk aanzicht van het actuele lichtschema. Het spel en de lichtstralen blijven in hun oorspronkelijke vlak. Plaats of draai de onderdelen in het spel; de 3D-weergave volgt de gewijzigde puzzel.',
      straling:'Onderzoek een schematisch kernmodel en afscherming. Kleuren onderscheiden protonen (oranje) en neutronen (blauw). Deeltjes en afstanden zijn niet op schaal. De oorspronkelijke animatie blijft afzonderlijk bedienbaar.'
    };
    let radiationKind='alpha',beeld=0,beeldSelect=null;
    const visibleSvgs=()=>app==='stoffen'?[...anchor.querySelectorAll('svg')].filter(n=>!n.closest('[hidden]')):[anchor];
    const read=()=>{
      if(app==='druk'){const original=window.Druk.getState(),state={c:original.c,mode:original.mode,fraction:original.fraction,context:$('#context').value};return {key:JSON.stringify([state.c,state.mode,state.context]),build:()=>pressureModel(state)};}
      if(app==='hefbomen'){const state=window.Hefbomen.getState();if(state.topic!==3){const c={...state.c};delete c.pull;return {key:JSON.stringify([state.topic,state.mode,state.step,state.solved,c,state.task?.hide]),build:()=>state.topic===5?pulleyModel(()=>window.Hefbomen.getState()):leverModel(()=>window.Hefbomen.getState(),window.Hefbomen.model.arm)};}}
      if(app==='verkeer'){const s=window.Verkeerslab.getScene();return {key:s.vehicle,build:()=>trafficModel(()=>window.Verkeerslab.getScene()),note:(s.v*3.6).toLocaleString('nl-NL',{maximumFractionDigits:1})+' km/u · '+s.x.toLocaleString('nl-NL',{maximumFractionDigits:1})+' m'};}
      if(app==='massa'){
        const data=window.OefenlabRuimteData?.();if(!data?.length)return null;return {key:JSON.stringify(data)+(data.animation?.start||''),build:()=>data.animation?reactionModel(data.animation,()=>performance.now()):moleculeModel(data)};
      }
      if(app==='titreren'){
        const t=$('#app')?window.TL.T():null,level=t?window.TL.level():0,node=$('#flaskLiq'),color=node?.getAttribute('fill');
        if(!t){const ph=window.TL.getIndicatorPH();const data=window.TL.IND.map(ind=>({name:ind.name,...window.TL.colorAt(ind,ph)}));return {key:JSON.stringify(data),build:()=>indicatorModel(data,ph)};}
        const data={level,volume:t.vA+20+t.vB,color,flow:!!t.flow,showReading:false};
        return {key:JSON.stringify(data),build:()=>titrationModel(data)};
      }
      if(app==='circuit'){const data=window.OefenlabRuimteData?.()||[];return {key:JSON.stringify(data),build:()=>circuitModel(data)};}
      if(app==='straling')return {key:radiationKind,build:()=>radiationModel(radiationKind)};
      if(app==='stoffen'){
        const apparatus=[...anchor.querySelectorAll('svg[data-ruimte-model]')].filter(n=>!n.closest('[hidden]')).slice(0,4).map(n=>({kind:n.dataset.ruimteModel,data:JSON.parse(n.dataset.ruimteSpec)}));
        if(beeldSelect){const n=apparatus.length;beeldSelect.parentElement.hidden=n<2;if(beeldSelect.options.length!==n){beeld=0;beeldSelect.replaceChildren(...Array.from({length:n},(_,i)=>{const o=document.createElement('option');o.value=i;o.textContent='Beeld '+(i+1);return o;}));}}
        if(apparatus.length){const chosen=apparatus[Math.min(beeld,apparatus.length-1)];return {key:JSON.stringify(chosen),build:()=>apparatusModel([chosen])};}
        const native=anchor.querySelector('.v3d');if(native?._olBuild){return {key:native._olBuild,build:()=>native._olBuild(window.OefenlabThree),note:'Dit is het bestaande ruimtelijke deeltjesmodel van deze stap.'};}
        const canvas=anchor.querySelector('canvas');if(canvas?._olBox){const box=canvas._olBox;return {key:canvas.dataset.olId+JSON.stringify(box.o||box.spec)+box.parts.length+(box._olRevision||0),build:()=>particleModel(box)};}
      }
      const svgs=visibleSvgs();if(!svgs.length)return null;
      return {key:svgs.map(s=>s.outerHTML).join(''),build:()=>svgModel(svgs,app==='hefbomen'?'mechanics':app==='reflections'?'optics':'schema')};
    };
    // Dezelfde three.js-module wordt ook aan de bestaande molecuulbouwers gegeven.
    const {T}=await import('./ruimte-viewer.js');window.OefenlabThree=T;
    const placement=app==='stoffen'?'beforebegin':app==='titreren'?'afterend':'afterend';
    if(app==='titreren'){const column=document.createElement('div');column.style.minWidth='0';anchor.before(column);column.append(anchor);anchor.style.position='static';}
    const viewerAnchor=['druk','hefbomen','stoffen'].includes(app)?anchor.closest('.ol-uitleg-frame'):anchor;
    const viewer=new RuimteViewer({anchor:viewerAnchor,title,description:descriptions[app],floating,placement,read,keepSpace:app==='verkeer'});
    if(['massa','titreren'].includes(app))viewer.el.style.setProperty('--vak','#6d28d9');
    if(app==='stoffen'){const label=document.createElement('label');label.textContent='Opstelling ';beeldSelect=document.createElement('select');beeldSelect.setAttribute('aria-label','Kies een opstelling uit de huidige tekening');label.append(beeldSelect);label.hidden=true;viewer.panel.prepend(label);beeldSelect.onchange=()=>{beeld=Number(beeldSelect.value);viewer.update(true);};}
    if(app==='straling'){
      const label=document.createElement('label');label.textContent='3D-model ';const select=document.createElement('select');select.setAttribute('aria-label','Kies een ruimtelijk stralingsmodel');for(const [id,text] of [['alpha','Alfastraling'],['beta','Bètastraling'],['gamma','Gammastraling'],['shield','Afscherming']]){const o=document.createElement('option');o.value=id;o.textContent=text;select.append(o);}label.append(select);viewer.panel.prepend(label);select.onchange=()=>{radiationKind=select.value;viewer.update(true);};
    }
    window.OefenlabRuimte=viewer;
  }
}
