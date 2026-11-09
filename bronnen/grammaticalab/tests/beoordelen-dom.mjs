// Lokale reviewer en dashboard, DOM-simulatie zonder browser.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const { parseHTML } = await import(
  process.env.GRAMMATICALAB_DOM_MODULE || "linkedom"
);
const root = new URL("../bank/", import.meta.url),
  { window } = parseHTML(
    readFileSync(new URL("beoordelen.html", root), "utf8"),
  );
globalThis.document = window.document;
await import(new URL("review-ui.mjs", root));
const $ = (s) => document.querySelector(s),
  bank = JSON.parse(readFileSync(new URL("beoordelingsset.json", root)));
await $("#file").onchange({
  target: {
    files: [
      {
        size: 100,
        text: async () =>
          JSON.stringify({ ...bank, records: bank.records.slice(0, 2) }),
      },
    ],
  },
});
assert($("#review h2").textContent.length > 0);
$('#review [data-decision="approved"]').click();
assert($("#message").textContent.includes("Vul beoordelaar"));
$("#note").value = "Uitsluitend DOM-test, geen echt beoordelingsbesluit.";
$('#review [data-decision="approved"]').click();
assert($("#message").textContent.includes("ieder ondersteund"));
for (const box of document.querySelectorAll("[data-reviewed]"))
  box.setAttribute("checked", "");
$('#review [data-decision="approved"]').click();
assert($("#message").textContent.includes("1 afzonderlijke"));
let blob;
const original = URL.createObjectURL;
URL.createObjectURL = (b) => {
  blob = b;
  return "blob:test";
};
$("#download").click();
URL.createObjectURL = original;
const exported = JSON.parse(await blob.text());
assert.equal(exported.decisions.length, 1);
assert.equal(exported.decisions[0].id, bank.records[0].id);
assert.equal(
  exported.decisions[0].contentHash,
  bank.records[0].checks.contentHash,
);
const quality = readFileSync(new URL("kwaliteit.json", root), "utf8");
await $("#quality-file").onchange({
  target: { files: [{ size: quality.length, text: async () => quality }] },
});
assert.equal(document.querySelectorAll("#dashboard tbody tr").length, 27);
assert($("#dashboard").textContent.includes("Productie: 0"));
await $("#file").onchange({
  target: { files: [{ size: 1, text: async () => "{broken" }] },
});
assert($("#message").textContent.length);
console.log(
  "Lokale reviewer: afzonderlijke antwoordcontrole, besluitdownload, ongeldige import en dashboard met 27 combinaties geslaagd. Geen echt besluit opgeslagen.",
);
