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
let bank = null,
  index = 0,
  decisions = [];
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
function filtered() {
  return (
    bank?.records.filter(
      (r) =>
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
    `<p>${index + 1} van ${rows.length} · ${esc(s.level)} · ${esc(r.constructionId)} · ${esc(r.status)}</p><h2>${esc(s.text)}</h2><p>${esc(JSON.stringify(s.construction))}</p><p>Stabiel ID: ${esc(r.id)}</p><p>Woordsoorten: hele zin. Zinsdelen: uitsluitend de deelzin ${esc(s.targetClause)}.</p><h3>Controleer ieder ondersteund antwoord</h3>${available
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
      )}<details open><summary>Automatische controles en risicosignalen</summary><pre>${esc(JSON.stringify(r.checks, null, 2))}</pre></details><label>Opmerking / reden (verplicht bij een besluit)<textarea id="note" maxlength="1000" rows="3"></textarea></label><div class="actions">${[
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
      b.records.some((r) => !r.sentence || !Array.isArray(r.sentence.tokens))
    )
      throw Error("Ongeldige bank");
    bank = b;
    index = 0;
    decisions = [];
    $("#construction").innerHTML = opts(
      [...new Set(b.records.map((r) => r.constructionId))].sort(),
    );
    render();
  } catch (e) {
    $("#message").textContent = e.message;
  }
};
$("#filters").onchange = () => {
  index = 0;
  render();
};
$("#next").onclick = () => {
  index = (index + 1) % Math.max(1, filtered().length);
  render();
};
$("#review").onclick = (e) => {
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
      status,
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
      new Blob([JSON.stringify({ schemaVersion: 1, decisions }, null, 2)], {
        type: "application/json",
      }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = "grammaticalab-beoordelingen.json";
  a.click();
  URL.revokeObjectURL(url);
};
$("#quality-file").onchange = async (e) => {
  try {
    const f = e.target.files[0];
    if (f.size > 20000000) throw Error("Rapport te groot");
    const r = JSON.parse(await f.text());
    if (r.schemaVersion !== 1 || !Array.isArray(r.coverage) || !r.statuses)
      throw Error("Ongeldig rapport");
    $("#dashboard").innerHTML =
      `<h2>Aantallen per status</h2><pre>${esc(JSON.stringify(r.statuses, null, 2))}</pre><p>Gemelde zinnen: ${esc(r.reportedSentences)}. Productie: ${esc(r.production)}.</p><div class="scroll"><table><thead><tr><th>Onderwerp/niveau</th><th>Kandidaten</th><th>Individueel</th><th>Constructie</th><th>Automatisch</th><th>Productie</th><th>Reeksen 5/10/15/20/30</th></tr></thead><tbody>${r.coverage
        .map(
          (c) =>
            `<tr><th>${esc(c.topic)} ${esc(c.level)}</th>${["candidates", "individual", "construction", "automatic", "production"].map((k) => `<td>${esc(c[k])}</td>`).join("")}<td>${Object.entries(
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
