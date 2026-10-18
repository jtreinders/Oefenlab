import { PHENOMENA11, PRODUCTS11, MATERIAL_CHOICES11 } from './nieuw-vak.js';
import { photo11 } from './afbeelding11.js';
import { $, $$, btn, feedback } from "./core.js";
import { CHANGES } from "./data.js";
import { stage } from "./stage.js";
export function veranderlab(host, activity = "veranderlab") {
  let view;
  host.innerHTML = `<div class="workspace"><section class="ol-card"><h2>${activity === "classificeren" ? "Welke natuur onderzoek je?" : activity === "materialen" ? "Van stof naar voorwerp" : "NaSk-veranderlab"}</h2><div id="activity-controls"></div><div class="feedback" id="activity-feedback" aria-live="polite"></div></section><div class="stage" id="lab-image"></div></div>`;
  const controls = $("#activity-controls", host),
    fb = $("#activity-feedback", host);
  if (activity === "classificeren") {
    const examples=PHENOMENA11;
    controls.innerHTML=`<label>Kies een verschijnsel<select id="phenomenon">${examples.map((p,i)=>`<option value="${i}">${p.prompt}</option>`).join('')}</select></label><p id="phenomenon-question" class="attention"></p><p>Voorspel welk vak bij de precieze onderzoeksvraag past. Dezelfde situatie kan vanuit meer vakken worden bekeken.</p><div class="choices">${['Biologie','Natuurkunde','Scheikunde'].map(x=>btn(x,`data-class="${x}"`)).join('')}</div>`;
    view=stage($('#lab-image',host),{kind:'nature',example:'plant'},{title:'Bekijk de situatie'});
    const photo=document.createElement('div');photo.className='ol-afbeelding-host';photo.hidden=true;$('#lab-image',host).append(photo);
    const current=()=>examples[+$('#phenomenon',host).value];
    const show=()=>{
      const x=current();fb.replaceChildren();$('#phenomenon-question',host).textContent=x.prompt;
      // Foto bevat geen vaklabel; het model met uitkomst verschijnt pas na de keuze.
      const scene=$('.scene',host);scene.hidden=!!x.image||!!x.change;
      if(!x.change)view.update({kind:'nature',example:x.example});
      photo11(photo,x.image||'geen-herkenningsbeeld',true);
    };
    $$('[data-class]',host).forEach(b=>b.onclick=()=>{
      const x=current();feedback(fb,b.dataset.class===x.answer?'goed':'fout',`${x.why} Daarom staat ${x.answer.toLowerCase()} bij deze vraag centraal.`);
      if(x.change){$('.scene',host).hidden=false;view.update({kind:'change',change:x.change,progress:1});}
    });
    $('#phenomenon',host).onchange=show;show();
  } else if (activity === "materialen") {
    controls.innerHTML=`<p>Onderzoek een onderdeel en kies een materiaal. Meer dan één keuze kan passen: de eigenschap en toepassing bepalen wat bruikbaar is.</p><label>Voorwerp<select id="object">${PRODUCTS11.map((o,i)=>`<option value="${i}">${o.part}</option>`).join('')}</select></label><label>Welk materiaal past bij deze toepassing?<select id="material-choice">${MATERIAL_CHOICES11.map(m=>`<option>${m}</option>`).join('')}</select></label>${btn('Controleer','id="material-check"',true)}<p id="material-task" class="attention"></p><p>Een pan en een draad hebben verschillende onderdelen. Voor elk onderdeel kan een ander materiaal nodig zijn.</p><div class="ol-afbeelding-host" id="material-photo" hidden></div>`;
    view=stage($('#lab-image',host),{kind:'product',object:'pan',part:'bodem',material:'nog te kiezen'},{title:'Voorwerp, onderdeel en materiaal'});
    photo11($('#material-photo',host),'materialen-overzicht');
    const current=()=>PRODUCTS11[+$('#object',host).value];
    const show=()=>{fb.replaceChildren();$('#material-task',host).textContent=current().part;view.update({kind:'product',object:current().object,part:current().partLabel,material:'nog te kiezen'});};
    $('#object',host).onchange=show;show();
    $('#material-check',host).onclick=()=>{
      const o=current(),m=$('#material-choice',host).value,reason=o.choices[m];
      feedback(fb,reason?'goed':'fout',reason?`${reason} Dit is een verdedigbare keuze voor dit onderdeel. Vergelijk ook een ander materiaal.`:o.other);
      view.update({kind:'product',object:o.object,part:o.partLabel,material:m});
    };
  } else {
    controls.innerHTML = `<p>Kies een verandering. Voorspel eerst of er andere stoffen ontstaan. Speel het model af, of kies direct een stilstaand begin- of eindbeeld.</p><label>Verandering<select id="change">${CHANGES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}</select></label><div class="choices">${btn("Dezelfde stof blijft", 'data-predict="same"')}${btn("Er ontstaan andere stoffen", 'data-predict="new"')}</div><div class="ol-row">${btn("Beginbeeld", 'data-frame="0"')}${btn("Eindbeeld", 'data-frame="1"')}</div><p class="attention">Wat je ziet: bijvoorbeeld ijs dat smelt of een spijker die roest. Wat het model laat zien: sterk vergrote, schematische deeltjes. Kleuren en afstanden zijn niet echt. Waterdamp is onzichtbaar; witte nevel bestaat uit vloeibare waterdruppeltjes. Het model geeft geen exacte dichtheid van ijs en water weer.</p>`;
    view = stage(
      $("#lab-image", host),
      { kind: "change", change: CHANGES[0].id, progress: 0 },
      { animate: true, title: "Van begin naar eind" },
    );
    let predicted=false;
    const cue=document.createElement('p');cue.className='attention';cue.id='prediction-cue';
    cue.textContent='Voorspel eerst. Daarna kun je het begin- en eindbeeld en het deeltjesmodel bekijken.';
    $('#lab-image',host).prepend(cue);
    const lock=()=>{
      predicted=false;view.clock.seek(0);view.setMode('2d');
      $('.scene',host).hidden=true;cue.hidden=false;
      $$('[data-mode],[data-play],[data-pause],[data-reset],[data-frame]',host).forEach(b=>b.disabled=true);
    };
    const unlock=()=>{
      predicted=true;$('.scene',host).hidden=false;cue.hidden=true;
      $$('[data-mode],[data-play],[data-pause],[data-reset],[data-frame]',host).forEach(b=>b.disabled=false);
    };
    lock();
    const current = () =>
      CHANGES.find((c) => c.id === $("#change", host).value);
    $("#change", host).onchange = () => {
      view.clock.seek(0);
      view.update({ change: current().id, progress: 0 });
      fb.innerHTML = "";
      lock();
    };
    $$("[data-frame]", host).forEach(
      (b) =>
        (b.onclick = () => {
          if(!predicted)return;
          view.clock.seek(+b.dataset.frame);
          feedback(fb, "hint", current().explain);
        }),
    );
    $$("[data-predict]", host).forEach(
      (b) =>
        (b.onclick = () => {
          const c = current();
          unlock();
          feedback(
            fb,
            (b.dataset.predict === "new") === c.chemical ? "goed" : "fout",
            c.explain,
          );
          view.clock.play();
        }),
    );
  }
  return {
    destroy() {
      view?.destroy();
    },
  };
}
