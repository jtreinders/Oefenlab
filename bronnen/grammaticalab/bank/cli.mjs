#!/usr/bin/env node
import {importTeacherFeedback} from "./teacher-feedback.mjs";
import { migrateAnnotations, assertAnnotations, reviewAnnotation, correctTopic } from "./annotation-review.mjs";
import { amend } from "./amend.mjs";
import { importAI, packageBatch, planBatches, checkpoint } from "./ai-review.mjs";
import { gzipSync, gunzipSync } from "node:zlib";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  renameSync,
  existsSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  assertBank,
  emptyBank,
  produce,
  reviewSet,
  runValidation,
  transition,
  contentHash,
  exportProduction,
  timestamp,
  hash,
} from "./model.mjs";
import { processReports } from "./reports.mjs";
import { report } from "./report.mjs";
const [command, ...args] = process.argv.slice(2),
  options = {};
for (let i = 0; i < args.length; i += 2) {
  if (!args[i].startsWith("--") || !args[i + 1] || args[i + 1].startsWith("--"))
    throw Error("Gebruik --optie waarde");
  options[args[i].slice(2)] = args[i + 1];
}
const root = fileURLToPath(new URL("../../../", import.meta.url)),
  local = (path) => resolve(root, path);
const read = (path) => {
  const bytes = readFileSync(local(path));
  const raw = (
    path.endsWith(".gz")
      ? gunzipSync(bytes, { maxOutputLength: 250000000 })
      : bytes
  ).toString("utf8");
  if (raw.length > 250000000) throw Error("Import te groot");
  return JSON.parse(raw);
};
const write = (path, data) => {
  const target = local(path);
  mkdirSync(dirname(target), { recursive: true });
  const raw =
    typeof data === "string"
      ? data
      : !path.endsWith(".gz") && Array.isArray(data?.records)
        ? "{\n" +
          Object.entries(data)
            .map(
              ([key, value]) =>
                JSON.stringify(key) +
                ":" +
                (key === "records"
                  ? "[\n" +
                    value.map((r) => JSON.stringify(r)).join(",\n") +
                    "\n]"
                  : JSON.stringify(value)),
            )
            .join(",\n") +
          "\n}\n"
        : JSON.stringify(data, null, path.endsWith(".gz") ? 0 : 2) + "\n";
  writeFileSync(
    target + ".tmp",
    path.endsWith(".gz") ? gzipSync(raw, { level: 9 }) : raw,
  );
  renameSync(target + ".tmp", target);
};
const bankPath =
    options.bank || "bronnen/grammaticalab/bank/kandidaten.json.gz",
  at = options.at || new Date().toISOString();
function decide(bank, decisions) {
  if (
    decisions?.schemaVersion !== 1 ||
    !Array.isArray(decisions.decisions) ||
    decisions.decisions.length > 500
  )
    throw Error(
      "Ongeldig beoordelingsbestand (maximaal 500 individuele besluiten)",
    );
  const seen = new Set();
  for (const d of decisions.decisions) {
    const r = bank.records.find((r) => r.id === d.id);
    if (
      !r ||
      seen.has(d.id) ||
      d.contentHash !== contentHash(r) ||
      !["approved", "rejected", "flagged", "note"].includes(d.status) ||
      typeof d.note !== "string" ||
      d.note.length > 1000 ||
      (d.safetyBlocked !== undefined && typeof d.safetyBlocked !== "boolean") ||
      (d.sample !== undefined && (!/^sample-[a-f0-9]{16}$/.test(d.sample.id) || d.sample.strategy!=="coverage-v1" || !Number.isInteger(d.sample.size) || d.sample.size<1 || d.sample.size>100 || typeof d.sample.aiBatchId!=="string" || d.sample.aiBatchId.length>100)) ||
      (d.proposedText !== undefined && (d.status !== "flagged" || typeof d.proposedText !== "string" || !d.proposedText.trim() || d.proposedText.length>1000))
    )
      throw Error("Onbekend, dubbel of gewijzigd beoordelingsrecord");
    seen.add(d.id);
    if(d.safetyBlocked) (r.safetyReviews ||= []).push({status:"blocked",actor:d.actor,at:d.at,basis:d.note,contentHash:d.contentHash});
    if (d.status === "note") {
      if (
        !d.actor?.trim() ||
        !d.note.trim() ||
        !Number.isFinite(Date.parse(d.at))
      )
        throw Error("Ongeldige opmerking");
      r.notes ||= [];
      r.notes.push({ actor: d.actor, note: d.note, at: d.at });
      continue;
    }
    if(d.proposedText) (r.amendments ||= []).push({text:d.proposedText,actor:d.actor,at:d.at,originalHash:d.contentHash,status:"requires-new-record-validation-and-review"});
    transition(r, d.status, {
      actor: d.actor,
      basis: d.note,
      at: d.at,
      reviewedTopics: d.reviewedTopics,
    });
    if(d.sample && r.teacherReviews?.length) r.teacherReviews.at(-1).sample=d.sample;
  }
}
try {
  if (command === "generate") {
    if (
      existsSync(local(bankPath)) &&
      options.append !== "yes" &&
      options.replace !== "yes"
    )
      throw Error(
        "Bank bestaat al. Gebruik --append yes voor aanvullen; --replace yes alleen voor bewuste reproductie.",
      );
    const { bank, report: stats } = produce({
      count: Number(options.count || 10000),
      seed: Number(options.seed || 420),
      at,
      existing:
        options.append === "yes" ? assertBank(read(bankPath)) : emptyBank(),
    });
    migrateAnnotations(bank);
    write(bankPath, bank);
    write(bankPath + ".generation.json", stats);
    console.log(stats);
  } else {
    const bank = assertBank(read(bankPath));
    if (command === "migrate-annotations") {
      migrateAnnotations(bank); assertAnnotations(bank);write(bankPath,bank);
      console.log({migrated:bank.records.length,annotationVersion:bank.annotationVersion});
    } else if (command === "annotation-review") {
      const input=read(options.input);
      if(Array.isArray(input.annotationDecisions))input.decisions=input.annotationDecisions;
      if(input?.schemaVersion!==1 || !Array.isArray(input.decisions) || input.decisions.length>500)throw Error("Ongeldig annotatiebesluitenbestand");
      for(const d of input.decisions) {
        const r=bank.records.find(r=>r.id===d.id);if(!r)throw Error("Onbekende zin");
        if(d.action==="correct")correctTopic(r,d);
        else if(d.action==="review")reviewAnnotation(r,{...d,kind:"teacher"});
        else throw Error("Onbekende annotatieactie");
      }
      write(bankPath,bank);
    } else if (command === "teacher-feedback") {
      console.log(importTeacherFeedback(bank,read(options.input)));
      write(bankPath,bank);
    } else if (command === "amend") {
      const result=amend(bank,read(options.input));
      write(bankPath,bank); console.log(result);
    } else if (command === "ai-packages") {
      const first = assertBank(read(options.first || "bronnen/grammaticalab/bank/beoordelingsset.json"));
      const folder = options.out || "bronnen/grammaticalab/bank/batches";
      for (const [letter, records] of planBatches(bank, first)) {
        const revision=Number(options.revision || 1);
        if(!Number.isInteger(revision)||revision<1||revision>1000) throw Error("Ongeldige batchrevisie");
        const batchId = `${letter}-${records.length}-v${revision}`, packed = packageBatch(records, batchId, options["review-version"] || "independent-nl-2");
        const manifestPath=`${folder}/${letter}/manifest.json`;
        if(existsSync(local(manifestPath))) {
          const previous=read(manifestPath);
          if(previous.batchId!==batchId || previous.reviewVersion!==packed.reviewVersion || hash(previous.items)!==hash(packed.items))
            throw Error("Bestaand batchpakket wijkt af. Bewaar het en kies nieuwe --out map en --revision.");
        }
        write(`${folder}/${letter}/manifest.json`, {schemaVersion:1,batchId,reviewVersion:packed.reviewVersion,items:packed.items,procedure:packed.procedure});
        // Kleine pakketten: maximaal 25 zinnen per onafhankelijke lees-/modelaanroep.
        for(let i=0;i<records.length;i+=25) {
          const part=String(Math.floor(i/25)+1).padStart(3,'0');
          write(`${folder}/${letter}/${part}-blind.json`, packed.blind.slice(i,i+25));
          write(`${folder}/${letter}/${part}-comparison.json`, packed.comparison.slice(i,i+25));
        }
        write(`${folder}/${letter}/checkpoint.json`, checkpoint(bank,packed));
      }
    } else if (command === "ai-import") {
      const manifest=read(options.manifest), input=read(options.input);
      const result=importAI(bank,input,manifest);
      write(bankPath,bank);
      write(options.out || options.manifest.replace(/manifest\.json$/, "checkpoint.json"),checkpoint(bank,manifest));
      console.log(result);
    } else if (command === "ai-checkpoint") {
      write(options.out || "bronnen/grammaticalab/bank/checkpoint.json",checkpoint(bank,read(options.manifest)));
    } else if (command === "validate") {
      for (const r of bank.records) runValidation(r, at);
      write(bankPath, bank);
    } else if (command === "review") {
      if (options.decisions) {
        decide(bank, read(options.decisions));
        write(bankPath, bank);
      } else
        write(
          options.out || "bronnen/grammaticalab/bank/beoordelingsset.json",
          reviewSet(bank, Number(options.count || 270)),
        );
    } else if (command === "reports") {
      const result = processReports(bank, read(options.input), {
        at,
        holdSerious: options.hold !== "no",
        maxHolds: Number(options["max-holds"] || 10),
      });
      write(bankPath, bank);
      write(
        options.out || "bronnen/grammaticalab/bank/meldrapport.json",
        result,
      );
    } else if (command === "report")
      write(
        options.out || "bronnen/grammaticalab/bank/kwaliteit.json",
        report(bank),
      );
    else if (command === "export") {
      const out = exportProduction(bank);
      write(
        options.out || "site/nederlands/grammaticalab/production.mjs",
        "// Technisch gevalideerd; verplichte veiligheid en kwaliteitsselectie. Gegenereerd met bank/cli.mjs.\nexport default " +
          JSON.stringify(out) +
          ";\n",
      );
      console.log({ exported: out.sentences.length });
    } else if (command === "maintain") {
      const generated = produce({
        count: Number(options.count || 270),
        seed: Number(options.seed || 1000420),
        at,
        existing: bank,
      });
      if (options.input)
        processReports(generated.bank, read(options.input), { at });
      for (const r of generated.bank.records) runValidation(r, at);
      write(bankPath, generated.bank);
      write(
        "bronnen/grammaticalab/bank/beoordelingsset.json",
        reviewSet(generated.bank),
      );
      write("bronnen/grammaticalab/bank/risicozinnen.json", {
        schemaVersion: 1,
        ids: generated.bank.records
          .filter(
            (r) =>
              r.checks.errors.length ||
              r.checks.risks.some(
                (x) => x.category !== "menselijke-beoordeling-nodig",
              ),
          )
          .map((r) => r.id),
      });
      write(
        "bronnen/grammaticalab/bank/kwaliteit.json",
        report(generated.bank),
      );
      write(
        "site/nederlands/grammaticalab/production.mjs",
        "export default " +
          JSON.stringify(exportProduction(generated.bank)) +
          ";\n",
      );
    } else
      throw Error(
        "Opdrachten: generate, validate, review, amend, ai-packages, ai-import, ai-checkpoint, reports, report, export, maintain",
      );
  }
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
