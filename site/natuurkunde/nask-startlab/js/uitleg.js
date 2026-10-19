import { LESSONS13 } from './practicum-lessen.js';
import { LESSONS12 } from './onderzoek-lessen.js';
import { LESSONS11 } from './nieuw-vak.js';
import { photo11 } from './afbeelding11.js';
import { $, $$, btn, player, feedback, load, save } from "./core.js";
import { CHECKS } from "./uitlegcontroles.js";
import { EXPLANATIONS } from "./learning-goals.js";
import { stage } from "./stage.js";
export function explanation(host, module, openActivity, goal = null) {
  const steps = EXPLANATIONS.filter((x) => x.module === module);
  let i = Math.max(
      0,
      steps.findIndex((x) => x.goals.includes(goal)),
    ),
    view,
    clock;
  host.innerHTML = `<div class="workspace"><section class="ol-card"><p class="step-count" id="explain-count"></p><h2 id="explain-title"></h2><p id="explain-text"></p><p class="attention" id="explain-example"></p><div class="step-dots">${steps.map((s, n) => btn(String(n + 1), `data-explain-step="${n}" aria-label="Uitlegstap ${n + 1}: ${s.title}"`)).join("")}</div><div class="ol-row">${btn("Vorige", 'id="explain-prev"')}${btn("Volgende", 'id="explain-next"')}${btn("Speel alles af", 'id="explain-all"')}</div><div class="playback" id="explain-player"></div><div>${btn("Probeer dit zelf", 'id="explain-lab"', true)}</div></section><section class="stage" id="explain-image"></section></div>`;
  const playback = $("#explain-player", host);
  function visualFor(g) {
    const id = g.goals[0];
    if(id.startsWith('1.3'))return id==='1.3.4'?{kind:'burner',gas:50,air:45,practicum13:true}:id==='1.3.3'?{kind:'emergency',item:'oogdouche',practicum13:true}:{kind:'material',material:'erlenmeyer',practicum13:true,imageId13:'erlenmeyer-lijntekening'};
    if (id === "1.1.1") return { kind: "vakken" };
    if (id === "1.1.2")
      return { kind: "product", object: "fles", material: "glas" };
    if (id === "1.4.3") return { kind: "quantity" };
    if (id === "1.3.3") return { kind: "emergency", item: "oogdouche" };
    if (id === "1.2.3") return { kind: "safety", item: "proeven" };
    if (id.startsWith("1.1"))
      return {
        kind: "change",
        change: id === "1.1.3" ? "smelten" : "roesten",
        progress: 1,
      };
    if (id === "1.2.1") return { kind: "zintuigen" };
    if (id === "1.2.4") return { kind: "onderzoek" };
    if (id === "1.2.2") return { kind: "smell", step: 2 };
    if (id.startsWith("1.2")) return { kind: "smell", step: 0 };
    if (id === "1.3.4") return { kind: "burner", gas: 50, air: 45 };
    if (id.startsWith("1.3"))
      return {
        kind: "material",
        material: id === "1.3.3" ? "brander" : "erlenmeyer",
      };
    if (id === "1.4.2")
      return {
        kind: "instrument",
        instrument: "analoog",
        value: 15,
        pair: true,
      };
    if (id === "1.4.4")
      return { kind: "instrument", instrument: "maatcilinder", value: 46 };
    return { kind: "instrument", instrument: "liniaal", value: 12 };
  }
  function show(n) {
    i = Math.max(0, Math.min(steps.length - 1, n));
    const s = steps[i];
    $("#explain-count", host).textContent = `Stap ${i + 1} van ${steps.length}`;
    $("#explain-title", host).textContent = s.title;
    $("#explain-text", host).innerHTML = s.text;
    $("#explain-example", host).textContent = s.example;
    let detailHost = $('#explain-details',host);
    if (!detailHost) {
      detailHost=document.createElement('div');detailHost.id='explain-details';
      $('#explain-example',host).after(detailHost);
    }
    detailHost.replaceChildren();
    for(const lesson of LESSONS11[s.goals[0]] || LESSONS12[s.goals[0]] || LESSONS13[s.goals[0]] || []) {
      const section=document.createElement('section');section.className=(module==='C'?'lesson13':module==='B'?'lesson12':'lesson11')+' stack';
      section.innerHTML=`<h3>${lesson.title}</h3>${module==='B'?`<div>${lesson.text}</div>`:`<p>${lesson.text}</p>`}<p class="attention">${lesson.example}</p><p><b>Denkvraag:</b> ${lesson.think}</p><details><summary>Vergelijk je gedachte</summary><p>${lesson.reason}</p></details>`;
      if(lesson.image) {
        const image=document.createElement('div');image.className='ol-afbeelding-host';image.hidden=true;
        section.querySelector('h3').after(image);photo11(image,lesson.image);
      }
      const tryButton=document.createElement('button');tryButton.type='button';tryButton.className='ol-btn-ghost';
      tryButton.textContent='Probeer dit in de activiteit';tryButton.onclick=()=>openActivity(s.activity);
      section.append(tryButton);detailHost.append(section);
    }
    let checkHost = $("#explain-check", host);
    if (!checkHost) {
      checkHost = document.createElement('section');
      checkHost.id = 'explain-check';
      detailHost.after(checkHost);
    }
    const code = s.goals[0], [question, options, answer, why] = CHECKS[code];
    const completed = load('explanation-checks', {});
    const count = () => steps.filter(x => completed[x.goals[0]] === true).length;
    checkHost.innerHTML = `<p id="explain-check-progress">${count()} van ${steps.length} uitlegcontroles goed</p><fieldset><legend>${question}</legend>${options.map((text, n) => `<label class="choice"><input type="radio" name="explain-answer" value="${n}"> ${text}</label>`).join('')}</fieldset>${btn('Controleer', 'id="explain-check-button"', true)}<div id="explain-check-feedback" role="status"></div>`;
    $("#explain-check-button", host).onclick = () => {
      const selected = $("input[name=explain-answer]:checked", host);
      const target = $("#explain-check-feedback", host);
      if (!selected) return feedback(target, 'hint', 'Kies eerst een antwoord. Lees het voorbeeld nog eens.');
      const ok = +selected.value === answer;
      feedback(target, ok ? 'goed' : 'fout', why + (ok ? ' Ga verder of probeer dit zelf.' : ' Lees de uitleg en probeer opnieuw.'));
      if (ok) {
        completed[code] = true; save('explanation-checks', completed);
        $("#explain-check-progress", host).textContent = `${count()} van ${steps.length} uitlegcontroles goed`;
      }
    };
    $$("[data-explain-step]", host).forEach((b) =>
      b.setAttribute(
        "aria-current",
        +b.dataset.explainStep === i ? "step" : "false",
      ),
    );
    $("#explain-prev", host).disabled = i === 0;
    $("#explain-next", host).disabled = i === steps.length - 1;
    view?.destroy();
    view = stage($("#explain-image", host), visualFor(s), { title: s.title });
    $(".stage-head", $("#explain-image", host)).append(playback);
  }
  const initialStep = i;
  clock = player(
    $("#explain-player", host),
    (p) => {
      const n = Math.min(steps.length - 1, Math.floor(p * steps.length));
      if (n !== i) show(n);
    },
    { duration: steps.length * 8000 },
  );
  show(initialStep);
  const go = (n) => {
    clock.pause();
    show(n);
  };
  $("#explain-prev", host).onclick = () => go(i - 1);
  $("#explain-next", host).onclick = () => go(i + 1);
  $$("[data-explain-step]", host).forEach(
    (b) => (b.onclick = () => go(+b.dataset.explainStep)),
  );
  $("#explain-all", host).onclick = () => {
    show(0);
    clock.seek(0);
    clock.play();
  };
  $("#explain-lab", host).onclick = () => openActivity(steps[i].activity);
  return {
    destroy() {
      clock.destroy();
      view?.destroy();
    },
  };
}

