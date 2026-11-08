// Gesloten grammatica: woordgroepen worden alleen in passende valentieframes geplaatst.
export const topics = [
  ["wg", "Werkwoordelijk gezegde", "zinsdeel"],
  ["zn", "Zelfstandig naamwoord", "woordsoort"],
  ["lw", "Lidwoord", "woordsoort"],
  ["bn", "Bijvoeglijk naamwoord", "woordsoort"],
  ["vn", "Voornaamwoord", "woordsoort"],
  ["og", "Onderwerp en gezegde", "zinsdeel"],
  ["pv", "Persoonsvorm", "zinsdeel"],
  ["lv", "Lijdend voorwerp", "zinsdeel"],
  ["mv", "Meewerkend voorwerp", "zinsdeel"],
].map(([id, name, kind]) => ({ id, name, kind }));
export function random(seed = 1) {
  let x = seed >>> 0;
  return () => {
    x += 0x6d2b79f5;
    let t = x;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const w = (text, pos, subtype) => ({
  text,
  pos,
  ...(subtype ? { subtype } : {}),
});
const people = [
  "leerling",
  "docent",
  "buurvrouw",
  "trainer",
  "vader",
  "moeder",
  "vriend",
  "jongen",
  "dochter",
  "muzikant",
  "student",
  "zus",
];
const plurals = [
  "leerlingen",
  "docenten",
  "buren",
  "trainers",
  "ouders",
  "vrienden",
  "kinderen",
  "studenten",
];
const objects = [
  ["boek", "het", "dikke"],
  ["schrift", "het", "nieuwe"],
  ["brief", "de", "korte"],
  ["tekening", "de", "mooie"],
  ["kaart", "de", "kleurrijke"],
  ["foto", "de", "mooie"],
  ["verslag", "het", "korte"],
  ["verhaal", "het", "spannende"],
];
// Alle transitieve frames accepteren uitsluitend de hierboven gekozen lees-/maakproducten.
const verbs = [
  {
    inf: "bekijken",
    sg: "bekijkt",
    pl: "bekijken",
    past: "bekeek",
    pastpl: "bekeken",
    pp: "bekeken",
  },
  {
    inf: "maken",
    sg: "maakt",
    pl: "maken",
    past: "maakte",
    pastpl: "maakten",
    pp: "gemaakt",
  },
  {
    inf: "bewaren",
    sg: "bewaart",
    pl: "bewaren",
    past: "bewaarde",
    pastpl: "bewaarden",
    pp: "bewaard",
  },
  {
    inf: "zoeken",
    sg: "zoekt",
    pl: "zoeken",
    past: "zocht",
    pastpl: "zochten",
    pp: "gezocht",
  },
];
const transfer = [
  {
    inf: "geven",
    sg: "geeft",
    pl: "geven",
    past: "gaf",
    pastpl: "gaven",
    pp: "gegeven",
  },
  {
    inf: "tonen",
    sg: "toont",
    pl: "tonen",
    past: "toonde",
    pastpl: "toonden",
    pp: "getoond",
  },
  {
    inf: "sturen",
    sg: "stuurt",
    pl: "sturen",
    past: "stuurde",
    pastpl: "stuurden",
    pp: "gestuurd",
  },
];
// 24 bouwplannen: per niveau acht expliciete constructies, geen vrije woordhusseling.
export const patterns = Array.from({ length: 24 }, (_, i) => ({
  id: `p${i + 1}`,
  level: `${Math.floor(i / 8) + 1}F`,
  mode: [
    "simple",
    "past",
    "adjective",
    "plural",
    "pronoun",
    "possessive",
    "transfer",
    "intransitive",
  ][i % 8],
  compound: i >= 8,
  inversion: i >= 8 && i % 2 === 0,
  subordinate: i >= 16,
  modal: i >= 16 && i % 3 === 0,
  subordinateFirst: i >= 16 && i % 2 === 1,
}));
function pick(r, a) {
  return a[Math.floor(r() * a.length)];
}
function np(noun, article, adj, poss = false) {
  return [
    w(
      poss ? "mijn" : article,
      poss ? "vn" : "lw",
      poss ? "bezittelijk" : undefined,
    ),
    ...(adj ? [w(adj, "bn")] : []),
    w(noun, "zn"),
  ];
}
export function generate({ seed = 1, level = "1F", patternId } = {}) {
  const r = random(seed),
    p =
      patterns.find((x) => x.id === patternId) ||
      pick(
        r,
        patterns.filter((x) => x.level === level),
      );
  if (patternId && !patterns.some((x) => x.id === patternId))
    throw Error("Onbekend patroon");
  const plural = p.mode === "plural",
    pron = p.mode === "pronoun";
  const s = pron
    ? [w(plural ? "zij" : "hij", "vn", "persoonlijk")]
    : np(
        pick(r, plural ? plurals : people),
        "de",
        p.mode === "adjective" ? "aardige" : null,
      );
  const obj = pick(r, objects),
    o = np(
      obj[0],
      obj[1],
      p.mode === "adjective" || p.compound ? obj[2] : null,
      p.mode === "possessive",
    );
  const hasMV = p.mode === "transfer",
    intrans = p.mode === "intransitive";
  const v = intrans
    ? {
        inf: "lachen",
        sg: "lacht",
        pl: "lachen",
        past: "lachte",
        pastpl: "lachten",
        pp: "gelachen",
      }
    : pick(r, hasMV ? transfer : verbs);
  const indirect = np(pick(r, ["vriendin", "leraar", "buurman", "oma"]), "de");
  const tokens = [],
    clauses = [];
  function add(parts, role, clause) {
    const ids = [];
    for (const a of parts) {
      const id = `s${seed}-${tokens.length}`;
      tokens.push({ ...a, id, clause, roles: role ? [role] : [] });
      ids.push(id);
    }
    return ids;
  }
  function clause(
    id,
    type,
    subject,
    verb,
    { inv = false, sub = false, complex = false } = {},
  ) {
    const c = { id, type, subject: [], pv: [], wg: [], lv: [], mv: [] };
    clauses.push(c);
    const put = (a, key) => {
      const ids = add(a, key, id);
      if (c[key]) c[key].push(...ids);
      return ids;
    };
    const past = p.mode === "past";
    const finite = complex
      ? p.modal
        ? plural
          ? "willen"
          : "wil"
        : plural
          ? "hebben"
          : "heeft"
      : verb[past ? (plural ? "pastpl" : "past") : plural ? "pl" : "sg"];
    const pv = () => {
      const ids = put([w(finite, "ww", "persoonsvorm")], "pv");
      c.wg.push(...ids);
    };
    if (inv) put([w(past ? "gisteren" : "vandaag", "bw")], "bwb");
    if (!inv || sub) c.subject = put(subject, "subject");
    if (!sub) pv();
    if (inv && !sub) c.subject = put(subject, "subject");
    if (hasMV) put(indirect, "mv");
    if (!intrans) put(o, "lv");
    else if (complex) put([w("hartelijk", "bw")], "bwb");
    if (sub) pv();
    if (complex)
      put(
        [
          w(
            p.modal ? verb.inf : verb.pp,
            "ww",
            p.modal ? "infinitief" : "voltooid deelwoord",
          ),
        ],
        "wg",
      );
    c.tokens = tokens.filter((t) => t.clause === id).map((t) => t.id);
    return c;
  }
  function dependent() {
    const [noun, aux, participle] = [
      ["bel", "heeft", "geklonken"],
      ["les", "is", "begonnen"],
      ["docent", "heeft", "gesproken"],
      ["klas", "heeft", "gezongen"],
    ][((seed >>> 0) + 3) % 4];
    add([w("nadat", "vw", "onderschikkend")], null, "bijzin");
    // Eigen persoonsgetal en eenvoudig intransitief werkwoord: geen gedeelde objecten.
    const c = {
      id: "bijzin",
      type: "bijzin",
      subject: add([w("de", "lw"), w(noun, "zn")], "subject", "bijzin"),
      pv: add([w(aux, "ww", "persoonsvorm")], "pv", "bijzin"),
      wg: add([w(participle, "ww", "voltooid deelwoord")], "wg", "bijzin"),
      lv: [],
      mv: [],
    };
    c.wg = [...c.pv, ...c.wg];
    c.tokens = tokens.filter((t) => t.clause === "bijzin").map((t) => t.id);
    clauses.push(c);
  }
  if (p.subordinateFirst) {
    dependent();
    add([w(",", "punct")], null, null);
  }
  clause("hoofdzin", "hoofdzin", s, v, {
    inv: p.inversion,
    complex: p.compound,
  });
  // Bijzin voorop bezet de eerste zinsplaats: hoofdzin moet met de persoonsvorm starten.
  if (p.subordinateFirst) {
    const c = clauses.find((x) => x.id === "hoofdzin");
    const start = tokens.findIndex((t) => t.clause === "hoofdzin");
    const n = c.subject.length;
    const group = tokens.splice(start, n);
    tokens.splice(start + 1, 0, ...group);
  }
  if (p.subordinate && !p.subordinateFirst) dependent();
  add([w(".", "punct")], null, null);
  tokens[0].text = tokens[0].text[0].toUpperCase() + tokens[0].text.slice(1);
  const text = tokens
    .map((t, i) => (i && t.pos !== "punct" ? " " : "") + t.text)
    .join("");
  for (const c of clauses)
    c.tokens = tokens.filter((t) => t.clause === c.id).map((t) => t.id);
  const result = {
    id: `s${seed}`,
    seed,
    level: p.level,
    pattern: p.id,
    tokens,
    clauses,
    text,
    targetClause: "hoofdzin",
  };
  result.answers = Object.fromEntries(
    topics.map((t) => [t.id, answer(result, t.id)]),
  );
  return result;
}
export function answer(sentence, topic, clauseId = sentence.targetClause) {
  const c = sentence.clauses.find((x) => x.id === clauseId);
  if (!c) throw Error("Onbekende deelzin");
  if (["zn", "lw", "bn", "vn"].includes(topic))
    return {
      woorden: sentence.tokens.filter((t) => t.pos === topic).map((t) => t.id),
    };
  if (topic === "og") return { onderwerp: c.subject, gezegde: c.wg };
  if (!["pv", "wg", "lv", "mv"].includes(topic))
    throw Error("Onbekend onderwerp");
  return { woorden: c[topic] };
}
export function check(expected, selected) {
  const details = Object.fromEntries(
    Object.entries(expected).map(([key, ids]) => {
      const got = new Set(selected[key] || []),
        want = new Set(ids);
      const missing = [...want].filter((x) => !got.has(x)),
        extra = [...got].filter((x) => !want.has(x));
      return [
        key,
        { correct: !missing.length && !extra.length, missing, extra },
      ];
    }),
  );
  const unknown = Object.keys(selected).some(
    (k) => !Object.hasOwn(expected, k) && (selected[k] || []).length,
  );
  return {
    correct: !unknown && Object.values(details).every((x) => x.correct),
    details,
  };
}
export function series({
  seed = 1,
  level = "1F",
  topic = "wg",
  count = 10,
} = {}) {
  if (
    !topics.some((t) => t.id === topic) ||
    !["1F", "2F", "3F"].includes(level) ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > 1000
  )
    throw Error("Ongeldige reeks");
  const seen = new Set(),
    out = [];
  let attempt = 0;
  while (out.length < count && attempt < count * 200) {
    const s = generate({ seed: (seed + attempt++) >>> 0, level });
    // Instap LV/MV: geen afwezige doelen; hogere niveaus leren ook afwezigheid herkennen.
    if (
      level === "1F" &&
      ["lv", "mv"].includes(topic) &&
      !s.answers[topic].woorden.length
    )
      continue;
    if (["bn", "vn"].includes(topic) && !s.answers[topic].woorden.length)
      continue;
    if (!seen.has(s.text)) {
      seen.add(s.text);
      out.push(s);
    }
  }
  if (out.length < count) throw Error("Onvoldoende unieke betrouwbare zinnen");
  return out;
}
export const words = (s, ids) =>
  s.tokens
    .filter((t) => ids.includes(t.id))
    .map((t) => t.text)
    .join(" ") || "niet aanwezig";
