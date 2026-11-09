import { admitted, qualityLevels, freezeSentence } from './quality.mjs';
import { topics, random } from "./catalog.mjs";
import { answer } from "./answers.mjs";
export const reportTypes = {
  logic: "De zin is onlogisch.",
  grammar: "De zin bevat een taalfout.",
  answer: "Het juiste antwoord klopt niet.",
  instruction: "De opdracht is onduidelijk.",
  safety: "Ongepaste of kwetsende inhoud.",
  other: "Anders.",
};
export function assertProduction(bank) {
  if (
    bank?.schemaVersion !== 1 ||
    bank.policy !== "quality-safety-v1" ||
    !Array.isArray(bank.sentences) ||
    bank.sentences.length > 50000
  )
    throw Error("Ongeldige productiebank");
  const seen = new Set(),
    texts = new Set();
  for (const s of bank.sentences) {
    if (
      !/^gl-[a-f0-9]{32}$/.test(s.id) ||
      seen.has(s.id) ||
      texts.has(s.text) ||
      !["individual", "ai", "experimental"].includes(s.quality) ||
      !s.generatorVersion ||
      typeof s.text !== "string" ||
      typeof s.pattern !== "string" ||
      typeof s.fingerprint !== "string" ||
      !s.fingerprint ||
      typeof s.mainVerb !== "string" ||
      !Array.isArray(s.domains) ||
      s.domains.some((d) => typeof d !== "string") ||
      !["1F", "2F", "3F"].includes(s.level) ||
      !Array.isArray(s.supportedTopics) ||
      !s.supportedTopics.length ||
      !Array.isArray(s.tokens) ||
      !s.tokens.length ||
      !Array.isArray(s.clauses)
    )
      throw Error("Ongeldige productiegegevens");
    seen.add(s.id);
    texts.add(s.text);
    const ids = new Set(s.tokens.map((t) => t.id));
    if (
      ids.size !== s.tokens.length ||
      s.tokens.some(
        (t, i) => t.id !== `${s.id}:${i}` || typeof t.text !== "string",
      )
    )
      throw Error("Ongeldige productietokens");
    const rebuilt = s.tokens
      .map((t, i) => (i && t.pos !== "punct" ? " " : "") + t.text)
      .join("");
    if (rebuilt !== s.text || !s.clauses.some((c) => c.id === s.targetClause))
      throw Error("Ongeldige productiezin");
    for (const c of s.clauses)
      for (const role of ["subject", "pv", "wg", "lv", "mv", "tokens"]) {
        if (
          !Array.isArray(c[role]) ||
          new Set(c[role]).size !== c[role].length ||
          c[role].some((id) => !ids.has(id))
        )
          throw Error("Ongeldige productiedeelzin");
      }
    for (const t of s.supportedTopics) {
      if (
        !topics.some((x) => x.id === t) ||
        !s.answers[t] ||
        JSON.stringify(Object.keys(s.answers[t]).sort()) !== JSON.stringify(t === "og" ? ["gezegde","onderwerp"] : ["woorden"]) ||
        Object.values(s.answers[t]).some(v=>!Array.isArray(v)) ||
        Object.values(s.answers[t])
          .flat()
          .some((id) => !ids.has(id))
      )
        throw Error("Ongeldig productieantwoord");
    }
  }
  bank.sentences = bank.sentences.filter(s => admitted(s, "experimental")).map(freezeSentence);
  return bank;
}
export function selectSentences(
  bank,
  { topic, level, count = 10, seed = 1, exclude = [], history = [], quality = "ai", features = [], construction, safety } = {},
) {
  if (
    !Object.hasOwn(qualityLevels, quality) ||
    !Array.isArray(features) || features.some(f=>typeof f!=="string") ||
    !topics.some((t) => t.id === topic) ||
    !["1F", "2F", "3F"].includes(level) ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > 30
  )
    throw Error("Ongeldige selectie");
  const denied = new Set([
    ...exclude,
    ...history.map((h) => (typeof h === "string" ? h : h.id)),
  ]);
  const near = new Set(history.map((h) => h.fingerprint).filter(Boolean)),
    out = [],
    usage = {},
    vs = {},
    ds = {};
  const r = random(seed);
  let pool = bank.sentences.filter(
    (s) =>
      admitted(s, quality, topic) &&
      s.level === level &&
      (!construction || s.pattern === construction) &&
      (!safety || s.admission.safety.status === safety) &&
      features.every(f=>s.features?.includes(f)) &&
      s.supportedTopics.includes(topic) &&
      !denied.has(s.id),
  );
  // Sorteer eens op een vaste toevalswaarde; de verdere keuze spreidt constructie,
  // hoofdwerkwoord en domein. Een historie wordt nooit stilzwijgend losgelaten.
  pool = pool.map((s) => ({ s, tie: r() }));
  while (out.length < count) {
    let best = -1,
      cost = Infinity;
    for (let i = 0; i < pool.length; i++) {
      const { s, tie } = pool[i];
      if (near.has(s.fingerprint)) continue;
      const value =
        (usage[s.pattern] || 0) * 100 +
        (vs[s.mainVerb] || 0) * 10 +
        s.domains.reduce((n, d) => n + (ds[d] || 0), 0) +
        tie;
      if (value < cost) {
        best = i;
        cost = value;
      }
    }
    if (best < 0)
      throw Error(
        `Er zijn onvoldoende toegelaten, nog niet gebruikte zinnen voor dit kwaliteitsniveau voor ${topic} op ${level}. Kies bewust een ander kwaliteitsniveau, een kortere reeks of wacht op aanvulling.`,
      );
    const s = pool.splice(best, 1)[0].s;
    out.push(structuredClone(s));
    near.add(s.fingerprint);
    usage[s.pattern] = (usage[s.pattern] || 0) + 1;
    vs[s.mainVerb] = (vs[s.mainVerb] || 0) + 1;
    for (const d of s.domains) ds[d] = (ds[d] || 0) + 1;
  }
  return out;
}
export function parseReports(data) {
  if (typeof data === "string") {
    if (data.length > 2000000) throw Error("Meldbestand te groot");
    data = JSON.parse(data);
  }
  if (
    data?.schemaVersion !== 1 ||
    !Array.isArray(data.reports) ||
    data.reports.length > 2000
  )
    throw Error("Ongeldig meldbestand");
  return {
    schemaVersion: 1,
    reports: data.reports.map((r) => {
      if (
        !r ||
        !/^gl-[a-f0-9]{32}$/.test(r.sentenceId) ||
        !/^local-[a-f0-9]{32}$/.test(r.installationId) ||
        !/^report-[a-f0-9]{32}$/.test(r.id) ||
        !Object.hasOwn(reportTypes, r.type) ||
        typeof r.generatorVersion !== "string" ||
        r.generatorVersion.length > 80 ||
        typeof r.note !== "string" ||
        r.note.length > 300 ||
        typeof r.at !== "string" ||
        !Number.isFinite(Date.parse(r.at))
      )
        throw Error("Ongeldige melding");
      return {
        id: r.id,
        installationId: r.installationId,
        sentenceId: r.sentenceId,
        generatorVersion: r.generatorVersion,
        type: r.type,
        note: r.note,
        at: r.at,
      };
    }),
  };
}
const localId = (prefix) =>
  prefix +
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
export function reportStore(storage) {
  let data = { schemaVersion: 1, reports: [] },
    installationId;
  try {
    const saved = JSON.parse(storage.getItem("grammaticalab-meldingen-v1"));
    data = parseReports(saved);
    installationId = saved.installationId;
  } catch {}
  if (!/^local-[a-f0-9]{32}$/.test(installationId))
    installationId = localId("local-");
  let durable = false;
  function persist() {
    try {
      storage.setItem(
        "grammaticalab-meldingen-v1",
        JSON.stringify({ ...data, installationId }),
      );
      durable = true;
    } catch {
      durable = false;
    }
  }
  return {
    get reports() {
      return data.reports;
    },
    get durable() {
      return durable;
    },
    add(s, type, note = "") {
      if (data.reports.some((r) => r.sentenceId === s.id)) return false;
      if (data.reports.length >= 2000)
        throw Error(
          "De lokale meldingenopslag is vol. Exporteer en wis de meldingen.",
        );
      const r = {
        id: localId("report-"),
        installationId,
        sentenceId: s.id,
        generatorVersion: s.generatorVersion,
        type,
        note: note.trim(),
        at: new Date().toISOString(),
      };
      parseReports({ schemaVersion: 1, reports: [r] });
      data.reports.push(r);
      persist();
      return true;
    },
    export() {
      return JSON.stringify(data, null, 2);
    },
    clear() {
      data = { schemaVersion: 1, reports: [] };
      persist();
    },
  };
}
export function replaceReported(bank, round, denied, history = []) {
  if ((round.replacements || 0) >= 30)
    throw Error(
      "Je hebt in deze reeks 30 zinnen overgeslagen. Stop deze reeks en probeer later opnieuw.",
    );
  const s = selectSentences(bank, {
    quality: round.quality || "ai",
    topic: round.topic,
    level: round.level,
    count: 1,
    seed: round.seed || 1,
    exclude: [
      ...denied,
      ...round.sentences.map((s) => s.id),
      ...(round.skipped || []),
    ],
    history,
  })[0];
  round.skipped ||= [];
  round.skipped.push(round.sentences[round.index].id);
  round.sentences[round.index] = s;
  round.replacements = (round.replacements || 0) + 1;
  // Score, index, resultaten, hulpstand, streak en voortgang worden niet aangeraakt.
  return s;
}
