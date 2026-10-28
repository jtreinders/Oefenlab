import { evidence13, secure13 } from './practicum-data.js';
import { report12, evidence12, secure12 } from './onderzoek-model.js';
import { report11 } from './nieuw-vak.js';
import { photo11 } from './afbeelding11.js';
import { $, $$, btn, shuffle, feedback, load, save, esc } from "./core.js";
import { makeRound, correct } from "./questions.js";
import { LEARNING_GOALS, MODULES } from "./learning-goals.js";
import { stage } from "./stage.js";
import { MATERIALS } from "./data.js";
export function exercise(host, module, onProgress, state) {
  let questions = [],
    index = 0,
    results = [],
    attempts = 0,
    help = false,
    done = false,
    selected = null,
    order = [],
    visual = null,
    completed = null;
  function start() {
    completed = null;
    questions = makeRound(module);
    index = 0;
    results = [];
    renderQuestion();
  }
  function label(q, opt) {
    if (!q.labels) return opt;
    if (Array.isArray(q.labels[0]))
      return q.labels.find((x) => x[0] === opt)?.[1] || opt;
    const k = q.options.indexOf(opt);
    return q.labels[k] || opt;
  }
  function renderQuestion(saved) {
    visual?.destroy();
    attempts = saved?.attempts ?? 0;
    help = saved?.help ?? false;
    done = saved?.done ?? false;
    selected = saved?.selected ?? null;
    const q = questions[index];
    host.dataset.question = q.id;
    order = saved?.order ?? (q.type === "order" ? shuffle(q.answer) : []);
    if (
      !saved && q.type === "order" &&
      JSON.stringify(order) === JSON.stringify(q.answer)
    )
      order.reverse();
    host.innerHTML = `<div class="workspace"><section class="ol-card"><div class="ol-row"><span class="badge">${MODULES[module]}</span><span>Vraag ${index + 1} van ${questions.length}</span></div><h2 id="question-title" tabindex="-1">${esc(q.prompt)}</h2><div id="answer" class="choices"></div><div class="ol-row">${btn("Controleer", 'id="check"', true)}${btn("Hint", 'id="hint"')}${btn("Opnieuw", 'id="retry"')}${btn("Volgende", 'id="next" disabled')}</div><div id="question-feedback" class="feedback" aria-live="polite"></div><p class="ol-muted" id="round-score">${results.filter((x) => x.independent).length} zelfstandig goed · ${index} afgerond</p></section><aside class="stack"><div class="stage" id="question-image"></div><p class="attention">Eerst zelf proberen. Na een fout krijg je een hint. Een antwoord na hulp telt mee als geoefend, maar niet als zelfstandig goed.</p></aside></div>`;
    const answer = $("#answer", host),
      fb = $("#question-feedback", host);
    if (q.type === "number")
      answer.innerHTML = `<label>Antwoord in ${esc(q.unit)}<input id="numeric" class="ol-input" type="text" inputmode="decimal" autocomplete="off"></label>`;
    else if (q.type === "match")
      answer.innerHTML = q.rows
        .map(
          (row, i) =>
            `<label class="match-row">${esc(row)}<select data-match="${i}"><option value="">Kies…</option>${(saved?.matchOptions?.[i] ?? shuffle(q.options))
              .map((x) => `<option>${esc(x)}</option>`)
              .join("")}</select></label>`,
        )
        .join("");
    else if (q.type === "order") renderOrder();
    else {
      answer.innerHTML = q.options
        .map(
          (opt) =>
            `<button type="button" class="choice" aria-pressed="false" data-answer="${esc(opt)}">${esc(label(q, opt))}</button>`,
        )
        .join("");
      $$("[data-answer]", answer).forEach(
        (b) =>
          (b.onclick = () => {
            if (done) return;
            selected = b.dataset.answer;
            $$("[data-answer]", answer).forEach((x) =>
              x.setAttribute("aria-pressed", String(x === b)),
            );
          }),
      );
    }
    if (q.visual) {
      visual = stage($("#question-image", host), q.visual, {
        title:
          q.type === "identify" ? "Herken het materiaal" : "Kijk en lees af",
        onPick: (id) => {
          if (q.type === "identify" && !done) {
            selected = id;
            $$("[data-answer]", answer).forEach((b) =>
              b.setAttribute("aria-pressed", String(b.dataset.answer === id)),
            );
            fb.textContent = "Voorwerp geselecteerd. Controleer nu je keuze.";
          }
        },
      });
    } else {
      $("#question-image", host).innerHTML =
        `<h3>Zelf onderzoeken</h3><p>Gebruik wat je hebt ontdekt in het lab. Denk aan het verschil tussen wat je ziet en wat je kunt meten.</p><p class="ol-muted">Je kunt na deze ronde gericht verder oefenen met de leerdoelen die nog lastig zijn.</p>`;
    }
    // In 1.1 verschijnt een verklarend model pas na het beantwoorden.
    if((q.module==='A' || q.module==='C'&&q.defer13) && q.visual)$('#question-image',host).hidden=true;
    if((q.module==='A' || q.module==='B') && q.image) {
      const image=document.createElement('div');image.className='ol-afbeelding-host';image.hidden=true;
      $('#question-image',host).before(image);photo11(image,q.image,true);
    }
    function renderOrder(focusIndex) {
      answer.innerHTML =
        "<p>Zet de eerste handeling bovenaan. Sleep de regels of gebruik de pijlen.</p>" +
        order
          .map(
            (x, i) =>
              `<div class="order-row" draggable="true" data-order="${i}"><span>${i + 1}. ${esc(x)}</span>${btn("↑", `data-up="${i}" aria-label="Stap ${i + 1} omhoog" ${i === 0 ? "disabled" : ""}`)}${btn("↓", `data-down="${i}" aria-label="Stap ${i + 1} omlaag" ${i === order.length - 1 ? "disabled" : ""}`)}</div>`,
          )
          .join("");
      const move = (i, j) => {
        if (done) return;
        [order[i], order[j]] = [order[j], order[i]];
        renderOrder(j);
      };
      $$("[data-up]", answer).forEach(
        (b) => (b.onclick = () => move(+b.dataset.up, +b.dataset.up - 1)),
      );
      $$("[data-down]", answer).forEach(
        (b) => (b.onclick = () => move(+b.dataset.down, +b.dataset.down + 1)),
      );
      let drag;
      $$("[data-order]", answer).forEach((row) => {
        row.ondragstart = () => (drag = +row.dataset.order);
        row.ondragover = (e) => e.preventDefault();
        row.ondrop = (e) => {
          e.preventDefault();
          if (Number.isInteger(drag)) move(drag, +row.dataset.order);
        };
      });
      if (focusIndex !== undefined)
        $(
          `[data-order="${focusIndex}"] button:not(:disabled)`,
          answer,
        )?.focus();
    }
    const getValue = () =>
      q.type === "number"
        ? $("#numeric", host).value
        : q.type === "order"
          ? order
          : q.type === "match"
            ? $$("[data-match]", host).map((x) => x.value)
            : selected;
    function hint(stronger = false) {
      help = true;
      feedback(
        fb,
        "hint",
        stronger ? `${q.why} Geef nu zelf het antwoord.` : q.hint,
      );
    }
    $("#hint", host).onclick = () => hint(attempts >= 1);
    $("#retry", host).onclick = () => {
      if (done) return;
      help = true;
      if (q.type === "number") $("#numeric", host).value = "";
      selected = null;
      $$("[data-answer]", host).forEach((x) =>
        x.setAttribute("aria-pressed", "false"),
      );
      feedback(
        fb,
        "hint",
        "Probeer opnieuw. Je eerdere poging blijft meetellen; dit antwoord is nu met hulp.",
      );
    };
    $("#check", host).onclick = () => {
      if (done) return;
      const value = getValue();
      if (
        value === null ||
        value === "" ||
        (Array.isArray(value) && value.some((x) => !x))
      ) {
        feedback(fb, "hint", "Vul eerst je antwoord in.");
        return;
      }
      if(q.module==='C' && q.visual && q.defer13)$('#question-image',host).hidden=false;
      if (correct(q, value)) {
        done = true;
        if(q.module==='A' && q.visual)$("#question-image",host).hidden=false;
        const independent = attempts === 0 && !help;
        results.push({ goals: q.goals, module: q.module, independent, ...(['B','C'].includes(q.module)?{id:q.id}:{}), ...(q.module==='C'?{kind:q.kind13}:{}) });
        feedback(
          fb,
          "goed",
          q.why +
            (independent ? " Zelfstandig goed." : " Goed geoefend met hulp."),
        );
        $("#next", host).disabled = false;
        $("#check", host).disabled = true;
        $("#hint", host).disabled = true;
        $("#retry", host).disabled = true;
        $$("input,select,[data-answer],[data-up],[data-down]", answer).forEach(
          (x) => (x.disabled = true),
        );
        $("#next", host).focus();
      } else {
        attempts++;
        help = true;
        feedback(
          fb,
          "fout",
          attempts === 1
            ? `Denk nog eens na. ${q.hint}`
            : `${q.why} Gebruik dit en geef zelf opnieuw antwoord.`,
        );
      }
    };
    $("#next", host).onclick = () => {
      index++;
      if (index < questions.length) renderQuestion();
      else finish();
    };
    $("#numeric", host)?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") $("#check", host).click();
    });
    if (saved) {
      if (q.type === "number") $("#numeric", host).value = saved.numeric;
      $$("[data-match]", host).forEach((x, i) => x.value = saved.matches[i]);
      $$("[data-answer]", host).forEach(x => x.setAttribute("aria-pressed", String(x.dataset.answer === selected)));
      fb.innerHTML = saved.feedback;
      $("#question-image", host).hidden = saved.imageHidden;
      if (done) {
        $$("#check,#hint,#retry,input,select,[data-answer],[data-up],[data-down]", host).forEach(x => x.disabled = true);
        $("#next", host).disabled = false;
      }
    }
    $("#question-title", host).focus();
  }
  function finish() {
    visual?.destroy();
    const good = results.filter((x) => x.independent).length,
      pass = good >= (module === "E" ? 8 : 5),
      progress = load("progress", {});
    const prior = progress[module] || {};
    progress[module] = {
      rounds: (prior.rounds || 0) + 1,
      best: Math.max(prior.best || 0, good),
      passed: !!prior.passed || pass,
      last: good,
      total: questions.length,
    };
    const goals = load("goals", {});
    for (const result of results)
      for (const g of result.goals) {
        const p = goals[g] || { total: 0, independent: 0 };
        goals[g] = {
          total: p.total + 1,
          independent: p.independent + (result.independent ? 1 : 0),
          last: result.independent,
        };
      }
    // Oude doelstatistieken hebben geen vraag-ID of bewijs zonder hulp: niet omzetten.
    const evidence = load('research-evidence-v1', {});
    for(const result of results.filter(r=>r.module==='B')) {
      for(const goal of result.goals) {
        evidence[goal]=evidence12(evidence[goal], result);
      }
    }
    const evidenceSaved=results.some(r=>r.module==='B') ? save('research-evidence-v1',evidence) : true;
    const researchReport=(module==='B'||module==='E') ? `<h3>Onderzoeken: bewijs per leerdoel</h3><ul id="goal-report12">${report12(results).map(r=>{
      const e=evidence[r.goal]||{ids:[],last:false};
      const secure=secure12(e);
      return `<li data-goal-report="${r.goal}"><strong>${r.goal}: ${LEARNING_GOALS[r.goal].title}</strong> — deze ronde ${r.independent}/${r.total} zelfstandig; ${e.ids.length} verschillende vragen zelfstandig goed sinds deze versie. ${secure?'Voldoende oefenbewijs: minstens twee verschillende vragen zelfstandig en de laatste poging zelfstandig goed.':'Nog onvoldoende zelfstandig bewijs; oefen dit doel verder.'} ${btn('Bekijk uitleg',`data-explain="${r.goal}"`)}</li>`;
    }).join('')}</ul><p class="ol-muted">Goed na een hint, fout of herkansing telt als geoefend. Een rondescore is geen beheersing van alle doelen. Vrij proberen en uitleg leveren geen zelfstandige punten op.</p>` : '';
    const practiceEvidence=load('practicum-evidence-v1',{});
    for(const result of results.filter(r=>r.module==='C'))for(const g of result.goals)practiceEvidence[g]=evidence13(practiceEvidence[g],result);
    const practiceSaved=results.some(r=>r.module==='C')?save('practicum-evidence-v1',practiceEvidence):true;
    const practiceReport=(module==='C'||module==='E')?`<h3>Practicum: bewijs per leerdoel</h3><ul id="goal-report13">${['1.3.1','1.3.2','1.3.3','1.3.4'].map(g=>{
      const e=practiceEvidence[g]||{ids:[],kinds:[],last:false},round=results.filter(r=>r.goals.includes(g));
      return `<li data-goal-report="${g}"><strong>${g}: ${LEARNING_GOALS[g].title}</strong> — deze ronde ${round.filter(r=>r.independent).length}/${round.length} zelfstandig; ${e.ids.length} verschillende vragen en ${e.kinds.length} soorten opdrachten zelfstandig goed. ${secure13(e)?'Voldoende oefenbewijs voor dit doel.':'Nog onvoldoende zelfstandig bewijs; oefen verschillende opdrachten voor dit doel.'} ${btn('Bekijk uitleg',`data-explain="${g}"`)}</li>`;
    }).join('')}</ul><p>Bewijs vraagt minstens twee verschillende zelfstandige antwoorden uit twee soorten opdrachten en een zelfstandig goede laatste poging. Na hulp telt het als geoefend. Een rondescore bewijst niet dat ieder doel wordt beheerst.</p>`:'';
    const persisted = save("progress", progress) && save("goals", goals) && evidenceSaved && practiceSaved;
    const attention = [
      ...new Set(results.filter((x) => !x.independent).flatMap((x) => x.goals)),
    ];
    const coverage=report11(results);
    const coverageHTML=module==='A'?`<h3>Per leerdoel in deze ronde</h3><ul id="goal-report11">${coverage.map(r=>`<li data-goal-report="${r.goal}"><strong>${r.goal}: ${LEARNING_GOALS[r.goal].title}</strong> — ${r.independent} van ${r.total} zelfstandig goed. ${r.secure?'Alle vragen over dit doel zelfstandig goed.':'Oefen dit doel nog eens; een goede totaalscore is niet genoeg voor dit doel.'} ${btn('Bekijk uitleg',`data-explain="${r.goal}"`)}</li>`).join('')}</ul>`:'';
    host.innerHTML = `<section class="ol-card"><h2>Ronde afgerond</h2><p class="readout">${good} van ${questions.length} zelfstandig goed</p><p>${pass ? ((module==='A'||module==='B'||module==='C'||module==='E')?"✓ Geslaagd voor de rondescore. Controleer hieronder ieder leerdoel afzonderlijk.":"✓ Geslaagd. Je kunt dit zelfstandig.") : `Verder oefenen helpt. Voor deze ronde heb je ${module === "E" ? 8 : 5} zelfstandig goede antwoorden nodig.`}</p>${coverageHTML}${researchReport}${practiceReport}<h3>${(module==='A'||module==='B'||module==='C'||module==='E')?'Zelfstandig goede antwoorden in deze ronde':'Dit beheers je in deze ronde'}</h3><ul>${[...new Set(results.filter((x) => x.independent).flatMap((x) => x.goals))].map((g) => `<li>${LEARNING_GOALS[g].title}</li>`).join("") || "<li>Nog geen doel zelfstandig behaald in deze ronde.</li>"}</ul><h3>Hier kun je verder mee oefenen</h3><ul>${attention.map((g) => `<li>${MODULES[LEARNING_GOALS[g].module]}: ${LEARNING_GOALS[g].title} ${btn("Bekijk uitleg", `data-explain="${g}"`)}</li>`).join("") || "<li>Alle vragen van deze ronde zelfstandig goed. Probeer een nieuwe ronde.</li>"}</ul><h3>Voortgang per module</h3><ul>${Object.entries(
      MODULES,
    )
      .filter(([m]) => m !== "E")
      .map(
        ([m, title]) =>
          `<li>${title}: ${progress[m]?.passed ? ((m==='A'||m==='B'||m==='C')?"rondescore behaald":"geslaagd") : progress[m] ? `${progress[m].best}/6 als beste score` : "nog geen ronde afgerond"}</li>`,
      )
      .join(
        "",
      )}</ul>${persisted ? "" : '<p class="attention">Opslaan is niet beschikbaar. Je kunt blijven oefenen; deze voortgang verdwijnt na herladen.</p>'}<div>${btn("Nieuwe ronde", 'id="new-round"', true)}</div></section>`;
    completed = host.innerHTML;
    bindReport();
    onProgress();
  }
  function bindReport() {
    $("#new-round", host).onclick = start;
    $$("[data-explain]", host).forEach(
      (b) =>
        (b.onclick = () =>
          host.dispatchEvent(
            new CustomEvent("explain-goal", {
              bubbles: true,
              detail: b.dataset.explain,
            }),
          )),
    );
  }
  host.innerHTML = `<section class="ol-card"><h2>${MODULES[module]}</h2><p>${module === "E" ? "Tien vragen uit alle vier modules. Geslaagd bij acht zelfstandig goed." : (module==='A'?"Zes vragen: twee per leerdoel. De rondescore is behaald bij vijf zelfstandig goed. Bekijk daarna ook welke leerdoelen nog oefening vragen.":"Zes vragen. Geslaagd bij vijf zelfstandig goed.")} Je begint zonder hulp. Na een fout krijg je uitleg en probeer je het zelf opnieuw.</p><p>Bekijk eerst de uitleg of probeer het lab. Start daarna een ronde om te zien wat je al weet.</p><div>${btn("Start oefenronde", 'id="start-round"', true)}</div></section>`;
  $("#start-round", host).onclick = start;
  if (state) {
    ({ questions, index, results, completed } = state);
    if (completed) { host.innerHTML = completed; bindReport(); }
    else if (questions.length) renderQuestion(state);
  }
  return {
    snapshot() {
      return {
        questions, index, results, completed, attempts, help, done, selected,
        order: [...order],
        numeric: $("#numeric", host)?.value ?? "",
        matches: $$("[data-match]", host).map(x => x.value),
        matchOptions: $$("[data-match]", host).map(x => [...x.options].slice(1).map(o => o.value)),
        feedback: $("#question-feedback", host)?.innerHTML ?? "",
        imageHidden: $("#question-image", host)?.hidden ?? false,
      };
    },
    destroy() {
      visual?.destroy();
    },
  };
}

