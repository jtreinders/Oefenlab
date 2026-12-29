import {forceModel} from './ruimte-krachten.js';
import {leverModel,pulleyModel} from './ruimte-hefbomen.js';
import {apparatusModel} from './ruimte-apparatuur.js';
import {RuimteViewer} from './ruimte-viewer.js';
import {pressureModel,moleculeModel,particleModel,titrationModel,trafficModel,reactionModel} from './ruimte-modellen.js';
const script=document.querySelector('script[data-ruimte-app]');
const app=script?.dataset.ruimteApp;
if(app){
  const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('ruimte.css',import.meta.url);document.head.append(link);
  const $=s=>document.querySelector(s);
  const root={druk:'#scene',hefbomen:'#scene',verkeer:'#scene',kracht:'#veld',stoffen:'#view',massa:'#mview',titreren:'#right'}[app];
  const anchor=$(root);
  if(anchor){
    const title=document.title.split(/ [·|–] /)[0].trim();
    const descriptions={
      druk:'Bekijk de contactvlakken van boven en van opzij. Beide contactvlakken volgen dezelfde oppervlakteschaal. Bij een punt is het contactvlak rond. De pijlen zijn op schaal, behalve bij Oefenen: het lijntje links van elke pijl geeft aan hoeveel newton die lengte voorstelt. De indrukking blijft schematisch. De oorspronkelijke opgave bepaalt welke gegevens zichtbaar zijn.',
      hefbomen:'Ruimtelijk aanzicht van de actuele hefboom of katrolopstelling. Krachten en werklijnen blijven in hetzelfde vlak. Het lijntje geeft aan hoeveel newton die lengte voorstelt. Bij een open opgave zijn de pijlen niet op schaal. Gebruik de bediening van de proef om de opstelling te veranderen.',
      kracht:'Bekijk de romp en het ondergedompelde deel van de boot, of het blok op de helling. Krachtpijlen volgen jouw tekening. Het lijntje is 1 cm uit de tekening. Teken en meet in 2D. Het water is transparant; golfjes zijn schematisch.',
      verkeer:'Het voertuig en de weg volgen de afstand uit dezelfde rit. Wegmarkeringen liggen steeds 10 m uit elkaar. De weergave verandert geen snelheid, reactieafstand of remweg.',
      stoffen:'Bekijk het actuele deeltjesmodel of schema in de ruimte. Bij een deeltjesbak volgen aantallen, soorten en beweging de bestaande proef. De verdeling in de diepte is schematisch; afmetingen zijn niet op ware grootte.',
      massa:'Dezelfde moleculen en formule-eenheden als in de actuele opgave, met dezelfde atoomaantallen. Bij een zout is dit een verhoudingsmodel, geen los molecuul. De massaberekening blijft in het werkblad.',
      titreren:'Draai rond de buret en erlenmeyer. Iedere druppel volgt de bestaande volumeteller van 0,05 mL. Vloeistofniveau en indicatorkleur volgen de titratie. Gebruik de oorspronkelijke meniscusvergroting om nauwkeurig af te lezen. Apparatuur en vloeistofvorm zijn schematisch.'
    };
    let beeld=0,beeldSelect=null;
    const read=()=>{
      if(app==='druk'){const original=window.Druk.getState(),state={c:original.c,mode:original.mode,fraction:original.fraction,context:$('#context').value};return {key:JSON.stringify([state.c,state.mode,state.context]),build:()=>pressureModel(state)};}
      if(app==='kracht')return forceModel(window.KT,true);
      if(app==='hefbomen'){const state=window.Hefbomen.getState();if(state.topic!==3&&state.topic!==7){const c={...state.c};delete c.pull;return {key:JSON.stringify([state.topic,state.mode,state.step,state.solved,c,state.task?.hide]),build:()=>state.topic===5?pulleyModel(()=>window.Hefbomen.getState()):leverModel(()=>window.Hefbomen.getState(),window.Hefbomen.model.arm)};}}
      if(app==='verkeer'){const s=window.Verkeerslab.getScene();return {key:s.vehicle,build:()=>trafficModel(()=>window.Verkeerslab.getScene()),note:(s.v*3.6).toLocaleString('nl-NL',{maximumFractionDigits:1})+' km/u · '+s.x.toLocaleString('nl-NL',{maximumFractionDigits:1})+' m'};}
      if(app==='massa'){
        const data=window.OefenlabRuimteData?.();if(!data?.length)return null;return {key:JSON.stringify(data)+(data.animation?.start||''),build:()=>data.animation?reactionModel(data.animation,()=>window.OefenlabAnimatie.now()):moleculeModel(data)};
      }
      if(app==='titreren'){
        const t=$('#app')?window.TL.T():null;
        if(!t)return null;
        return {key:t,build:()=>titrationModel(()=>window.TL.scene())};
      }
      if(app==='stoffen'){
        const apparatus=[...anchor.querySelectorAll('svg[data-ruimte-model]')].filter(n=>!n.closest('[hidden]')).slice(0,4).map(n=>({kind:n.dataset.ruimteModel,data:JSON.parse(n.dataset.ruimteSpec)}));
        if(beeldSelect){const n=apparatus.length;beeldSelect.parentElement.hidden=n<2;if(beeldSelect.options.length!==n){beeld=0;beeldSelect.replaceChildren(...Array.from({length:n},(_,i)=>{const o=document.createElement('option');o.value=i;o.textContent='Beeld '+(i+1);return o;}));}}
        if(apparatus.length){const chosen=apparatus[Math.min(beeld,apparatus.length-1)];return {key:JSON.stringify(chosen),build:()=>apparatusModel([chosen])};}
        const native=anchor.querySelector('.v3d');if(native?._olBuild){return {key:native._olBuild,build:()=>native._olBuild(window.OefenlabThree),note:'Dit is het bestaande ruimtelijke deeltjesmodel van deze stap.'};}
        const canvas=anchor.querySelector('canvas');if(canvas?._olBox){const box=canvas._olBox;return {key:canvas.dataset.olId+JSON.stringify(box.o||box.spec)+box.parts.length+(box._olRevision||0),build:()=>particleModel(box)};}
      }
      return null;
    };
    // Dezelfde three.js-module wordt ook aan de bestaande molecuulbouwers gegeven.
    const {T}=await import('./ruimte-viewer.js');window.OefenlabThree=T;
    const viewer=new RuimteViewer({anchor,title,description:descriptions[app],read,keepSpace:app==='verkeer',visual:()=>app==='titreren'?($('#app')||anchor):anchor});
    if(['massa','titreren'].includes(app))viewer.el.style.setProperty('--vak','#6d28d9');
    if(app==='stoffen'){const label=document.createElement('label');label.textContent='Opstelling ';beeldSelect=document.createElement('select');beeldSelect.setAttribute('aria-label','Kies een opstelling uit de huidige tekening');label.append(beeldSelect);label.hidden=true;viewer.panel.prepend(label);beeldSelect.onchange=()=>{beeld=Number(beeldSelect.value);viewer.update(true);};}
    window.OefenlabRuimte=viewer;
  }
}
