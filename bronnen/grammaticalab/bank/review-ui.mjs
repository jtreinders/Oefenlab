import { inventory, topicHash, sentenceHash, effectiveAnswer, grammarTopics, inventoryComponents, componentHash } from "../../../site/nederlands/grammaticalab/annotations.mjs";
import { digest } from "../../../site/nederlands/grammaticalab/quality.mjs";
import { inspectSafety } from "../../../site/nederlands/grammaticalab/safety.mjs";
import { topics } from "../../../site/nederlands/grammaticalab/catalog.mjs";
const $ = (s) => document.querySelector(s),
  esc = (x) =>
    String(x).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
let sampled = new Set(), sampleId="";
let bank = null,
  index = 0,
  decisions = [], annotationDecisions = [];
const opts = (items) =>
  '<option value="">Alle</option>' +
  items.map((x) => `<option>${esc(x)}</option>`).join("");
$("#topic").innerHTML =
  '<option value="">Alle</option>' +
  topics.map((t) => `<option value="${t.id}">${esc(t.name)}</option>`).join("");
$("#status").innerHTML = opts([
  "candidate",
  "validated",
  "approved",
  "rejected",
  "flagged",
  "retired",
]);
const ai = r => (r.aiReviews || []).filter(x=>x.contentHash===r.checks?.contentHash).at(-1);
function riskMatch(r) {
  const f=$("#risk-filter").value, a=ai(r);
  return !f || (f==="ai-approved" && a?.verdict==="approved") || (f==="ai-rejected" && a?.verdict==="rejected") ||
    (f==="doubtful" && a?.verdict==="doubtful") || (f==="safety" && (r.reports.some(m=>m.type==="safety") || !inspectSafety(r.sentence.text).rulesPassed || ["risk","blocked"].includes(a?.safety))) ||
    (f==="differences" && (a?.differences.length || r.reviewRisks?.length)) || (f==="reports" && r.reports.length) || (f==="sample" && sampled.has(r.id));
}
function makeSample() {
  const used=new Set(),chosen=[];
  const rows=bank.records.filter(r=>ai(r)?.verdict==="approved");
  const keys=r=>[r.sentence.level,r.constructionId,...Object.keys(r.checks.supported).filter(t=>r.checks.supported[t]),
    ...r.sentence.clauses.map(c=>c.verb),...r.categories,...r.sentence.tokens.map(t=>t.domain).filter(Boolean),ai(r).batchId];
  const target=Math.min(100,rows.length);
  while(chosen.length<target) {
    rows.sort((a,b)=>keys(b).filter(k=>!used.has(k)).length-keys(a).filter(k=>!used.has(k)).length || a.id.localeCompare(b.id));
    const next=rows.shift();chosen.push(next.id);keys(next).forEach(k=>used.add(k));
  }
  sampled=new Set(chosen);sampleId="sample-"+digest(chosen).slice(0,16);
}
function filtered() {
  return (
    bank?.records.filter(
      (r) =>
        riskMatch(r) &&
        (!$("#level").value || r.sentence.level === $("#level").value) &&
        (!$("#topic").value || r.checks?.supported[$("#topic").value]) &&
        (!$("#construction").value ||
          r.constructionId === $("#construction").value) &&
        (!$("#status").value || r.status === $("#status").value),
    ) || []
  );
}
function render() {
  const rows = filtered(),
    r = rows[index];
  if (!r) {
    $("#review").textContent = "Geen zinnen binnen dit filter.";
    return;
  }
  const s = r.sentence,
    available = topics.filter((t) => r.checks?.supported[t.id]);
  $("#review").innerHTML =
    `<p>${index + 1} van ${rows.length} · ${esc(s.level)} · ${esc(r.constructionId)} · ${esc(r.status)}</p><h2>${esc(s.text)}</h2><p>${esc(JSON.stringify(s.construction))}</p><p>Stabiel ID: ${esc(r.id)}</p><p>Woordsoorten: hele zin. Zinsdelen: uitsluitend de deelzin ${esc(s.targetClause)}.</p><details><summary>Volledige grammaticale inventaris met tokenposities</summary><pre>${esc(JSON.stringify(r.annotations || inventory(s),null,2))}</pre></details><details><summary>Goedkeuring en verschillen per onderdeel</summary><pre>${esc(JSON.stringify({topics:r.topicReviews||[],components:r.componentReviews||[],sentence:r.sentenceReviews||[]},null,2))}</pre></details><h3>Onafhankelijke AI-beoordeling naast het oorspronkelijke model</h3><pre>${esc(JSON.stringify(ai(r) || {status:"Nog niet onafhankelijk beoordeeld"}, null, 2))}</pre><p>Gerichte herbeoordeling (geen inhoudelijk oordeel): ${esc((r.reviewRisks || []).join(", ") || "geen extra signaal")}</p><p>Veiligheidsregels: ${esc(JSON.stringify(inspectSafety(s.text)))}. Regelcontrole is geen volledige semantische beoordeling.</p><h3>Controleer ieder ondersteund antwoord</h3>${available
      .map(
        (t) =>
          `<section><h3>${esc(t.name)}</h3>${Object.entries(s.answers[t.id])
            .map(
              ([key, ids]) =>
                `<p>${esc(key)}: ${s.tokens.map((w) => (ids.includes(w.id) ? `<mark>${esc(w.text)}</mark>` : esc(w.text))).join(" ")} ${ids.length ? "" : "(niet aanwezig)"}</p>`,
            )
            .join(
              "",
            )}<label><input type="checkbox" data-reviewed="${t.id}"> Antwoord en opdracht voor ${esc(t.name)} bekeken</label></section>`,
      )
      .join(
        "",
      )}<details open><summary>Automatische controles en risicosignalen</summary><pre>${esc(JSON.stringify(r.checks, null, 2))}</pre></details><details><summary>Per onderwerp beoordelen of antwoord corrigeren</summary><label>Volledige zin<select id="sentence-verdict"><option value="">Niet beoordelen</option><option value="approved">Goedkeuren</option><option value="rejected">Afkeuren</option><option value="doubtful">Onzeker</option></select></label>${grammarTopics.map(t=>`<section><h3>${esc(t)}</h3><select data-topic-verdict="${t}"><option value="">Niet beoordelen</option><option value="approved">Antwoord goedkeuren</option><option value="rejected">Antwoord afkeuren</option><option value="doubtful">Onduidelijk</option></select>${Object.entries(effectiveAnswer(r,t)).map(([key,ids])=>`<label>${esc(key)}: tokenposities (vanaf 0)<input data-correct-topic="${t}" data-correct-key="${key}" value="${ids.map(id=>s.tokens.findIndex(w=>w.id===id)).join(',')}"></label>`).join('')}<button class="btn sec" data-correct="${t}">Bewaar correctie; opnieuw beoordelen</button></section>`).join('')}<details><summary>Extra grammaticaonderdelen beoordelen of als onzeker markeren</summary>${Object.keys(inventoryComponents(r.annotations || inventory(s))).map(key=>`<label>${esc(key)}<select data-component-verdict="${esc(key)}"><option value="">Niet beoordelen</option><option value="approved">Analyse goedkeuren</option><option value="rejected">Analyse afkeuren</option><option value="doubtful">Onduidelijk</option></select></label>`).join('')}</details><button class="btn sec" data-annotation-review>Bewaar zin-, onderwerp- en onderdeelbesluiten</button><p>Correcties verliezen uitsluitend de eerdere goedkeuring voor dit onderwerp. Importeer eerst en laad de bank opnieuw vóór herbeoordeling. Posities verwijzen naar de inventaris hierboven. Aanwezigheid of overeenstemming bewijst geen juistheid.</p></details><label>Aangepaste zin (alleen voorstel; nieuwe validatie en beoordeling vereist)<textarea id="proposed-text" maxlength="1000" rows="2">${esc(s.text)}</textarea></label><button class="btn sec" data-decision="edit">Aanpassen en opnieuw laten controleren</button><label><input id="confirm-safety" type="checkbox"> Ernstige veiligheidsfout inhoudelijk bevestigd: definitief blokkeren</label><label>Opmerking / reden (verplicht bij een besluit)<textarea id="note" maxlength="1000" rows="3"></textarea></label><div class="actions">${[
      ["approved", "Goedkeuren"],
      ["rejected", "Afkeuren"],
      ["flagged", "Nader onderzoek"],
    ]
      .map(
        ([id, label]) =>
          `<button class="btn sec" data-decision="${id}">${label}</button>`,
      )
      .join(
        "",
      )}<button class="btn sec" data-decision="note">Opmerking toevoegen</button></div>`;
}
$("#file").onchange = async (e) => {
  try {
    const file = e.target.files[0];
    if (file.size > 250000000) throw Error("Bestand te groot");
    const b = JSON.parse(await file.text());
    if (
      b.schemaVersion !== 1 ||
      !Array.isArray(b.records) ||
      b.records.length > 50000 ||
      b.records.some((r) => !r.sentence || !Array.isArray(r.sentence.tokens) || !Array.isArray(r.reports) || (r.aiReviews && (!Array.isArray(r.aiReviews) || r.aiReviews.some(a=>!Array.isArray(a.differences)))))
    )
      throw Error("Ongeldige bank");
    bank = b;
    makeSample();
    index = 0;
    decisions = []; annotationDecisions=[];
    $("#construction").innerHTML = opts(
      [...new Set(b.records.map((r) => r.constructionId))].sort(),
    );
    render();
  } catch (e) {
    $("#message").textContent = e.message;
  }
};
$("#risk-filter").onchange = () => {index=0;render();};
$("#filters").onchange = () => {
  index = 0;
  render();
};
$("#next").onclick = () => {
  index = (index + 1) % Math.max(1, filtered().length);
  render();
};
$("#review").onclick = (e) => {
  if(e.target.hasAttribute("data-annotation-review") || e.target.dataset.correct) {
    try {
      const r=filtered()[index],actor=$("#actor").value.trim(),rationale=$("#note").value.trim(),at=new Date().toISOString();
      if(!actor||!rationale)throw Error("Vul beoordelaar en motivering in.");
      if(annotationDecisions.some(d=>d.id===r.id))throw Error("Importeer eerst het bestaande annotatiebesluit voor deze zin.");
      if(e.target.dataset.correct) {
        const topic=e.target.dataset.correct,answer={};
        for(const box of document.querySelectorAll(`[data-correct-topic="${topic}"]`)) {
          const indices=box.value.trim()?box.value.split(',').map(x=>Number(x.trim())):[];
          if(indices.some(i=>!Number.isInteger(i)||!r.sentence.tokens[i]||r.sentence.tokens[i].pos==='punct'))throw Error("Ongeldige tokenpositie");
          answer[box.dataset.correctKey]=indices.map(i=>r.sentence.tokens[i].id);
        }
        annotationDecisions.push({id:r.id,action:"correct",topic,hash:topicHash(r,topic),answer,actor,at,reason:rationale});
      } else {
        const topics=[...document.querySelectorAll('[data-topic-verdict]')].filter(b=>b.value).map(b=>({topic:b.dataset.topicVerdict,hash:topicHash(r,b.dataset.topicVerdict),verdict:b.value,analysis:effectiveAnswer(r,b.dataset.topicVerdict),differences:[],uncertainties:b.value==='doubtful'?[rationale]:[]}));
        const generated=inventoryComponents(r.annotations || inventory(r.sentence));
        const components=[...document.querySelectorAll('[data-component-verdict]')].filter(b=>b.value).map(b=>({key:b.dataset.componentVerdict,hash:componentHash(r.sentence,b.dataset.componentVerdict,generated[b.dataset.componentVerdict]),verdict:b.value,analysis:generated[b.dataset.componentVerdict],uncertainties:b.value==='doubtful'?[rationale]:[]}));
        const verdict=$("#sentence-verdict").value;
        if(!topics.length&&!components.length&&!verdict)throw Error("Kies een zin- of onderwerpbesluit.");
        annotationDecisions.push({id:r.id,action:"review",actor,at,rationale,sourceVersion:"teacher-annotation-1",topics,components,...(verdict?{sentence:{hash:sentenceHash(r.sentence),verdict}}:{})});
      }
      $("#message").textContent=`${annotationDecisions.length} annotatiebesluiten klaar. Download en verwerk met annotation-review; laad daarna de bank opnieuw.`;
    }catch(error){$("#message").textContent=error.message;}
    return;
  }
  const status = e.target.dataset.decision;
  if (!status) return;
  try {
    const r = filtered()[index],
      note = $("#note").value.trim(),
      actor = $("#actor").value.trim(),
      reviewedTopics = [
        ...document.querySelectorAll("[data-reviewed]:checked"),
      ].map((x) => x.dataset.reviewed);
    if (!note || !actor) throw Error("Vul beoordelaar en opmerking in.");
    if (
      status === "approved" &&
      reviewedTopics.length !==
        topics.filter((t) => r.checks?.supported[t.id]).length
    )
      throw Error("Bekijk en vink ieder ondersteund antwoord aan.");
    if (!r.checks?.contentHash)
      throw Error("Voer eerst automatische validatie uit.");
    if (decisions.some((d) => d.id === r.id))
      throw Error(
        "Voor deze zin staat al een besluit klaar. Verwerk het bestand eerst.",
      );
    decisions.push({
      id: r.id,
      contentHash: r.checks.contentHash,
      status: status === "edit" ? "flagged" : status,
      ...(status === "edit" ? {proposedText:$("#proposed-text").value.trim()} : {}),
      safetyBlocked: $("#confirm-safety").checked,
      ...($("#risk-filter").value==="sample" ? {sample:{id:sampleId,strategy:"coverage-v1",size:sampled.size,aiBatchId:ai(r).batchId}} : {}),
      note,
      actor,
      reviewedTopics,
      at: new Date().toISOString(),
    });
    $("#message").textContent =
      `${decisions.length} afzonderlijke besluiten of opmerkingen klaar voor download.`;
    $("#next").click();
  } catch (e) {
    $("#message").textContent = e.message;
  }
};
$("#download").onclick = () => {
  const url = URL.createObjectURL(
      new Blob([JSON.stringify({ schemaVersion: 1, decisions, annotationDecisions }, null, 2)], {
        type: "application/json",
      }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = "grammaticalab-beoordelingen.json";
  a.click();
  URL.revokeObjectURL(url);
};
document.addEventListener("keydown", e=>{
  if(!e.altKey || e.ctrlKey || e.metaKey) return;
  const key=e.key.toLowerCase(), code={g:"approved",a:"rejected",o:"flagged"}[key];
  if(key==="n") {e.preventDefault();$("#next").click();}
  else if(code) {e.preventDefault();document.querySelector(`[data-decision="${code}"]`)?.click();}
});
$("#quality-file").onchange = async (e) => {
  try {
    const f = e.target.files[0];
    if (f.size > 20000000) throw Error("Rapport te groot");
    const r = JSON.parse(await f.text());
    if (r.schemaVersion !== 1 || !Array.isArray(r.coverage) || !r.statuses)
      throw Error("Ongeldig rapport");
    $("#dashboard").innerHTML =
      `<h2>Volledige annotatie en onderwerpsdekking</h2><pre>${esc(JSON.stringify({inventoried:r.inventoried,independentlyInventoried:r.independentlyInventoried,topics:r.annotationCoverage},null,2))}</pre><h2>Drie kwaliteitsdimensies</h2><pre>${esc(JSON.stringify(r.dimensions, null, 2))}</pre><h3>Steekproef en verschillen AI/docent</h3><pre>${esc(JSON.stringify({sample:r.teacherSample,comparison:r.aiTeacherComparison}, null, 2))}</pre><h3>Gerichte herbeoordeling</h3><pre>${esc(JSON.stringify(r.targetedReviewCategories, null, 2))}</pre><h3>Foutcategorieën AI</h3><pre>${esc(JSON.stringify(r.aiErrorCategories, null, 2))}</pre><h2>Aantallen per status</h2><pre>${esc(JSON.stringify(r.statuses, null, 2))}</pre><p>Gemelde zinnen: ${esc(r.reportedSentences)}. Productie: ${esc(r.production)}.</p><div class="scroll"><table><thead><tr><th>Onderwerp/niveau</th><th>Kandidaten</th><th>Individueel</th><th>Constructie</th><th>Automatisch</th><th>Productie</th><th>Reeksen 5/10/15/20/30</th></tr></thead><tbody>${r.coverage
        .map(
          (c) =>
            `<tr><th>${esc(c.topic)} ${esc(c.level)}</th>${["candidates", "individual", "construction", "automatic", "production"].map((k) => `<td>${esc(c[k])}</td>`).join("")}<td>${esc(JSON.stringify(c.qualities || {}))}<br>${Object.entries(
              c.series,
            )
              .map(([n, ok]) => `${esc(n)}: ${ok ? "ja" : "nee"}`)
              .join(" · ")}</td></tr>`,
        )
        .join(
          "",
        )}</tbody></table></div><h3>Constructies</h3><pre>${esc(JSON.stringify(r.constructions, null, 2))}</pre><h3>Foutcategorieën en meldingen</h3><pre>${esc(JSON.stringify(r.errorCategories, null, 2))}</pre><h3>Variatie</h3><pre>${esc(JSON.stringify(r.variation, null, 2))}</pre>`;
  } catch (e) {
    $("#message").textContent = e.message;
  }
};
