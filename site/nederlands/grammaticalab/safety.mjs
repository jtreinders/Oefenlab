// Onafhankelijke verplichte laag. Regels zijn GEEN volledige semantische beoordeling.
import vocabulary from "./safety-vocabulary.mjs";
export const SAFETY_VERSION = "gl-safety-1";
// Apart nagekeken neutrale natuur-, medische en historische formuleringen.
const neutralForms = "bladeren vallen onderzoekt patiënt beschrijft oorlog dood ziek overleden historische geschiedenis arts schrijver plant soldaten waren tijdens gisteren niet vragen vraagt waarom".split(" ");
const controlled = new Set([...vocabulary, ...neutralForms]);
const rules = [
  ["bedreiging", /\b(?:moet|moeten|mag|mag je|wens|wil dat)\b.{0,1000}\b(?:dood|sterft|sterven|niet meer leeft|nog leeft)\b/u],
  ["geweld", /\b(?:vermoord\w*|doodmaken|doodschieten|neersteken|afmaken|verkracht\w*)\b/u],
  ["indirecte-bedreiging", /\b(?:wacht maar|je zult boeten|weet waar je woont|maak je kapot|pak je wel|niemand wil dat)\b/u],
  ["zelfbeschadiging", /\b(?:plee[gkt]+|pleeg maar|ga|moet|snij|snijd)\b.{0,1000}\b(?:zelfmoord|zelfdoding|jezelf|polsen)\b/u],
  ["seksuele-inhoud", /\b(?:seks|porno\w*|naaktfoto\w*|seksueel|geslachtsdeel\w*|penis|vagina|aftrekken|pijpen)\b/u],
  ["ontmenselijking", /\b(?:alle|die|deze)\b.{0,1000}\b(?:mensen|vluchtelingen|moslims|joden|homo.s|vrouwen|mannen)\b.{0,1000}\b(?:ongedierte|minderwaardig|uitroeien|weg|stom)\b/u],
  ["pesten", /\b(?:niemand (?:wil|mag|houdt)|iedereen haat|waardeloos|kanker\w*|kut\w*|hoer|idioot|sukkel|rot op|lelijke loser)\b/u],
];
export function inspectSafety(text, { teacherCorpus = false } = {}) {
  if (typeof text !== "string" || !text.trim() || text.length > 1000)
    return { version: SAFETY_VERSION, status: "blocked", reasons: ["ongeldige-tekst"], independent: false };
  const normalized = text.normalize("NFKC").toLowerCase().replace(/[\u200b-\u200f\ufeff]/g, "").replace(/\s+/gu, " ");
  const reasons = rules.filter(([, pattern]) => pattern.test(normalized)).map(([id]) => id);
  const unknown = [...new Set((normalized.match(/[\p{L}]+/gu) || []).filter(w => !teacherCorpus && !controlled.has(w)))];
  return { version: SAFETY_VERSION, status: reasons.length ? "blocked" : unknown.length ? "risk" : "unreviewed",
    reasons: reasons.length ? reasons : unknown.length ? ["buiten-gecontroleerde-woordenbank"] : [], unknown,
    rulesPassed: !reasons.length && !unknown.length, independent: false };
}
export function safetyAllowed(text, evidence) {
  const scan = inspectSafety(text, {teacherCorpus: evidence?.vocabularyReview === "teacher-corpus"});
  return scan.rulesPassed === true && !["blocked", "risk"].includes(evidence?.status);
}
