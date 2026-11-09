import { parseReports } from "../../../site/nederlands/grammaticalab/bank-runtime.mjs";
import { runValidation, transition, GENERATOR } from "./model.mjs";
export function processReports(
  bank,
  input,
  { holdSerious = true, maxHolds = 10, at = new Date().toISOString() } = {},
) {
  if (!Number.isInteger(maxHolds) || maxHolds < 0 || maxHolds > 100)
    throw Error("Ongeldig veiligheidsplafond");
  const { reports } = parseReports(input),
    byId = new Map(bank.records.map((r) => [r.id, r]));
  const result = {
    imported: 0,
    duplicates: 0,
    unknown: [],
    versionMismatch: [],
    held: [],
    pending: [],
    related: [],
  };
  const serious = new Set(["grammar", "answer", "safety"]);
  let held = bank.records.filter(
    (r) => r.status === "flagged" && r.audit.at(-1)?.actor === "reports-import",
  ).length;
  const productionCeiling = Math.min(
    maxHolds,
    Math.floor(
      (bank.records.filter((r) => r.status === "approved").length + held) * 0.1,
    ),
  );
  for (const m of reports) {
    const r = byId.get(m.sentenceId);
    if (!r) {
      result.unknown.push(m.sentenceId);
      continue;
    }
    if (
      m.generatorVersion !== r.generatorVersion ||
      m.generatorVersion !== GENERATOR
    ) {
      result.versionMismatch.push(m.id);
      continue;
    }
    // Zelfde installatie en zin tellen hoogstens eenmaal per categorie;
    // opnieuw exporteren levert geen nieuwe onafhankelijke melder op.
    if (
      r.reports.some(
        (x) =>
          x.id === m.id ||
          (x.installationId === m.installationId && x.type === m.type),
      )
    ) {
      result.duplicates++;
      continue;
    }
    r.reports.push(m);
    result.imported++;
    if (serious.has(m.type)) {
      r.needsReview = true;
      runValidation(r, at);
      const related = bank.records.filter(
        (x) => x.id !== r.id && x.constructionId === r.constructionId,
      );
      result.related.push({
        sentenceId: r.id,
        constructionId: r.constructionId,
        relatedCount: related.length,
        relatedIds: related.slice(0, 100).map((x) => x.id),
        checks: r.checks,
      });
      // Alleen de gemelde zin kan worden vastgehouden. Geen constructiebrede
      // uitsluiting en een absoluut batchoverstijgend plafond tegen leegmelding.
      if (
        holdSerious &&
        held < maxHolds &&
        (r.status !== "approved" || held < productionCeiling) &&
        ["validated", "approved", "candidate"].includes(r.status)
      ) {
        transition(r, "flagged", {
          actor: "reports-import",
          basis:
            "ernstige melding; herbeoordeling nodig, geen vastgestelde taalfout",
          at,
        });
        held++;
        result.held.push(r.id);
      } else result.pending.push(r.id);
    }
  }
  return result;
}
