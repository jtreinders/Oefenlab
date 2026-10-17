import {
  MATERIALS,
  SENSES,
  SMELL,
  CHANGES,
  SAFETY,
  EMERGENCY,
  INSTRUMENTS,
  CONVERSIONS,
  SHAPE_DESCRIPTIONS,
} from "./data.js";
import { LEARNING_GOALS } from "./learning-goals.js";
import { shuffle, pick, fmt } from "./core.js";
export const QUESTIONS = [];
function add(goal, type, prompt, answer, options, why, extra = {}) {
  const n = QUESTIONS.filter((q) => q.goals.includes(goal)).length;
  QUESTIONS.push({
    id: goal + "-" + n,
    goals: [goal],
    module: LEARNING_GOALS[goal].module,
    type,
    prompt,
    answer,
    options,
    why,
    hint: LEARNING_GOALS[goal].text,
    ...extra,
  });
}
const mc = (g, p, a, opts, w, e) => add(g, "choice", p, a, shuffle(opts), w, e);
for (const [name, answer, why] of [
  ["een groeiende plant", "Biologie", "Groei is een levensverschijnsel."],
  ["een hond die ademt", "Biologie", "Dieren zijn levende natuur."],
  [
    "een regenboog",
    "Natuurkunde",
    "Dit gaat over licht, zonder nieuwe stoffen.",
  ],
  ["een luidspreker die geluid maakt", "Natuurkunde", "Dit gaat over geluid."],
  ["bliksem", "Natuurkunde", "Dit is een elektrische ontlading."],
  ["roest op een fiets", "Scheikunde", "Er ontstaat een andere stof."],
  ["stroom door een lamp", "Natuurkunde", "Dit gaat over elektriciteit."],
])
  mc(
    "1.1.1",
    `Welk vak onderzoekt ${name}?`,
    answer,
    ["Biologie", "Natuurkunde", "Scheikunde"],
    why,
  );
for (const [thing, mat] of [
  ["een aluminium pan", "aluminium"],
  ["een glazen fles", "glas"],
  ["een houten stoel", "hout"],
  ["een koperen draad", "koper"],
  ["een stalen lepel", "staal"],
])
  mc(
    "1.1.2",
    `Wat is het materiaal van ${thing}?`,
    mat,
    [mat, "de vorm", "het voorwerp"],
    `${mat} wordt gebruikt om dit voorwerp te maken. Een materiaal is een stof die je ergens voor gebruikt.`,
  );
add(
  "1.1.2",
  "match",
  "Koppel elk voorwerp aan het materiaal.",
  ["glas", "hout", "koper"],
  ["glas", "hout", "koper"],
  "Een fles kan van glas zijn, een stoel van hout en draad van koper.",
  { rows: ["Glazen fles", "Houten stoel", "Koperen draad"] },
);
for (const c of CHANGES)
  mc(
    "1.1.3",
    `${c.name}: wat gebeurt er met de stoffen?`,
    c.chemical ? "Er ontstaan andere stoffen" : "Dezelfde stof blijft aanwezig",
    ["Er ontstaan andere stoffen", "Dezelfde stof blijft aanwezig"],
    c.explain,
    { visual: { kind: "change", change: c.id, progress: 1 } },
  );
for (const [sentence, sense] of SENSES)
  mc(
    "1.2.1",
    `Welk zintuig gebruik je? ${sentence}`,
    sense,
    ["zien", "horen", "ruiken", "voelen", "proeven"],
    `Hier gebruik je ${sense}. Tijdens een practicum mag je nooit proeven of zomaar aan stoffen voelen.`,
  );
for (const prompt of [
  "Zet veilig ruiken in de juiste volgorde.",
  "Je mag van de docent aan een stof ruiken. Wat is de volgorde?",
  "Hoe ruik je voorzichtig, nadat de docent toestemming geeft?",
])
  add(
    "1.2.2",
    "order",
    prompt,
    SMELL,
    null,
    "Houd de fles op afstand, haal de dop eraf, wuif en neem maar weinig lucht waar. Steek je neus nooit boven de fles.",
  );
for (const [p, a, opts, w] of [
  [
    "Een heldere vloeistof lijkt op water. Wat doe je?",
    "Niet proeven",
    ["Een druppel proeven", "Niet proeven", "Eerst aan je vinger likken"],
    "Ook een heldere vloeistof kan giftig zijn.",
  ],
  [
    "Een wit poeder lijkt op suiker. Wat weet je zeker?",
    "Je mag het niet proeven",
    ["Je mag het niet proeven", "Een klein beetje is veilig", "Het is suiker"],
    "Aan uiterlijk kun je niet zien of een stof veilig is.",
  ],
  [
    "Waarom proef je nooit in een practicum?",
    "Stoffen kunnen schadelijk zijn",
    [
      "Een docent kan altijd alles proeven",
      "Stoffen kunnen schadelijk zijn",
      "Alleen zuur is gevaarlijk",
    ],
    "Ook kleine hoeveelheden van een onbekende stof kunnen gevaarlijk zijn.",
  ],
])
  mc("1.2.3", p, a, opts, w);
for (const [p, a, opts, w] of [
  [
    "Welke zin is een onderzoeksvraag?",
    "Zijn de lijnen even lang?",
    [
      "Zijn de lijnen even lang?",
      "Beide lijnen meten 8 cm.",
      "De lijnen zijn dus even lang.",
    ],
    "Een onderzoeksvraag vertelt wat je wilt weten.",
  ],
  [
    "Je meet twee lijnen: beide 8 cm. Welke conclusie past?",
    "De lijnen zijn even lang.",
    [
      "De onderste lijkt langer.",
      "De lijnen zijn even lang.",
      "Een liniaal is digitaal.",
    ],
    "De conclusie beantwoordt de vraag met de meetresultaten.",
  ],
  [
    "Welke zin beschrijft een meting?",
    "De thermometer toont 25 °C.",
    ["Water voelt warm.", "De thermometer toont 25 °C.", "Is het water warm?"],
    "Een meting gebruikt een meetinstrument en een eenheid.",
  ],
  [
    "Twee handen voelen lauw water anders. Wat concludeer je?",
    "Gevoel is minder betrouwbaar dan een temperatuurmeting.",
    [
      "Lauw water heeft twee temperaturen tegelijk.",
      "Gevoel is minder betrouwbaar dan een temperatuurmeting.",
      "Meten is overbodig.",
    ],
    "Je eerdere ervaring beïnvloedt je temperatuurgevoel.",
  ],
])
  mc("1.2.4", p, a, opts, w);
for (const m of MATERIALS) {
  const opts = shuffle([
    m,
    ...shuffle(MATERIALS.filter((x) => x.id !== m.id)).slice(0, 3),
  ]);
  add(
    "1.3.1",
    "identify",
    "Wijs het juiste materiaal aan: " +
      m.name +
      ". Klik in het beeld of kies een vormbeschrijving.",
    m.id,
    opts.map((x) => x.id),
    `${m.name}: ${m.use}`,
    {
      visual: { kind: "collection", materials: opts.map((x) => x.id) },
      labels: opts.map((x, i) => i + 1 + ". " + SHAPE_DESCRIPTIONS[x.id]),
    },
  );
  mc(
    "1.3.2",
    `Wat kies je voor deze handeling? ${m.use}`,
    m.id,
    opts.map((x) => x.id),
    `${m.name} is hiervoor geschikt.`,
    { labels: opts.map((x) => x.name) },
  );
}
for (const s of SAFETY)
  mc(
    "1.3.3",
    `Wat vind je van: ${s.name.toLowerCase()}?`,
    s.safe ? "Veilig" : "Onveilig",
    ["Veilig", "Onveilig"],
    s.why,
    { visual: { kind: "safety", item: s.tool } },
  );
for (const e of EMERGENCY)
  mc(
    "1.3.3",
    `Welk veiligheidsmiddel past? ${e.use}`,
    e.name,
    shuffle([
      e.name,
      ...EMERGENCY.filter((x) => x.id !== e.id)
        .slice(0, 3)
        .map((x) => x.name),
    ]),
    `${e.name}: ${e.use}`,
    { visual: { kind: "emergency", item: e.id } },
  );
for (const [p, a, opts, w, gas, air] of [
  [
    "De luchtschijf is dicht. Welke vlam zie je?",
    "Geeloranje pauzevlam",
    ["Geeloranje pauzevlam", "Stille blauwe vlam", "Ruisende blauwe vlam"],
    "Met weinig lucht brandt de vlam geel. Gebruik deze zichtbare vlam als pauzevlam.",
    50,
    0,
  ],
  [
    "Je wilt rustig verwarmen. Welke vlam kies je?",
    "Stille blauwe vlam",
    ["Geeloranje pauzevlam", "Stille blauwe vlam", "Ruisende blauwe vlam"],
    "De stille blauwe vlam is geschikt voor rustig verwarmen.",
    50,
    45,
  ],
  [
    "De luchttoevoer staat ver open. Welke vlam ontstaat?",
    "Ruisende blauwe vlam",
    ["Geeloranje pauzevlam", "Stille blauwe vlam", "Ruisende blauwe vlam"],
    "Veel lucht geeft in dit model een ruisende blauwe vlam voor sterk verwarmen.",
    60,
    100,
  ],
  [
    "Wat regelt de gaskraan?",
    "De gasstroom en vlamgrootte",
    [
      "De gasstroom en vlamgrootte",
      "Alleen de kleur van de schoorsteen",
      "De hoeveelheid water",
    ],
    "Meer gas maakt de vlam groter.",
    80,
    45,
  ],
  [
    "Waar mengen gas en lucht?",
    "In de schoorsteen",
    ["In de gasfles", "In de schoorsteen", "Boven de veiligheidsbril"],
    "Gas en lucht mengen in de schoorsteen; zuurstof uit de lucht is nodig voor de verbranding.",
    60,
    50,
  ],
  [
    "Waarvoor dient de geeloranje vlam?",
    "Als zichtbare pauzevlam",
    [
      "Om sterk te verwarmen",
      "Als zichtbare pauzevlam",
      "Om glas snel te smelten",
    ],
    "De pauzevlam gebruik je niet voor verwarmen.",
    50,
    0,
  ],
])
  mc("1.3.4", p, a, opts, w, { visual: { kind: "burner", gas, air } });
for (const i of INSTRUMENTS)
  mc(
    "1.4.1",
    `Waarmee meet je ${i.quantity}?`,
    i.id,
    shuffle([
      i.id,
      ...INSTRUMENTS.filter((x) => x.quantity !== i.quantity)
        .slice(0, 3)
        .map((x) => x.id),
    ]),
    `Een ${i.name.toLowerCase()} meet ${i.quantity}.`,
    { labels: INSTRUMENTS.map((x) => [x.id, x.name]) },
  );
for (const [p, a, opts, w] of [
  [
    "Een instrument toont een wijzer bij een schaal. Wat is dit?",
    "Analoog",
    ["Analoog", "Digitaal"],
    "Je leest een wijzerstand af op een schaal.",
  ],
  [
    "Een scherm toont 00:15,0. Wat is dit?",
    "Digitaal",
    ["Analoog", "Digitaal"],
    "De meetwaarde staat in cijfers.",
  ],
  [
    "Is een digitaal instrument altijd nauwkeuriger?",
    "Nee",
    ["Ja", "Nee"],
    "De schaalstappen en kwaliteit bepalen hoe nauwkeurig je meet, niet alleen de cijfers.",
  ],
  [
    "Een wijzer staat op 15 s en een scherm toont 00:15,0. Wat klopt?",
    "Beide geven 15 seconden aan.",
    [
      "Beide geven 15 seconden aan.",
      "De wijzer geeft 15 minuten aan.",
      "De digitale klok geeft 150 seconden aan.",
    ],
    "Analoog en digitaal kunnen dezelfde tijd aangeven.",
  ],
])
  mc("1.4.2", p, a, opts, w, {
    visual: {
      kind: "instrument",
      instrument: "analoog",
      value: 15,
      pair: true,
    },
  });
for (const [name, units] of [
  ["tijd", "s / min / h"],
  ["lengte", "mm / cm / m / km"],
  ["temperatuur", "°C"],
  ["massa", "g / kg"],
  ["volume", "mL / L"],
])
  mc(
    "1.4.3",
    `Welke eenheden horen bij de grootheid ${name}?`,
    units,
    ["s / min / h", "mm / cm / m / km", "°C", "g / kg", "mL / L"],
    `${name} is wat je meet; ${units} zijn eenheden.`,
  );
add(
  "1.4.3",
  "match",
  "Koppel de onderdelen van: lengte = 24 cm.",
  ["grootheid", "meetwaarde", "eenheid"],
  ["grootheid", "meetwaarde", "eenheid"],
  "Lengte is wat je meet, 24 is het getal en cm is de maat.",
  { rows: ["lengte", "24", "cm"] },
);
for (const i of INSTRUMENTS.filter((x) => x.id !== "weegschaal"))
  for (let k = 0; k < 4; k++) {
    const value =
      i.id === "maatcilinder"
        ? 20 + 12 * k
        : i.id === "liniaal"
          ? 4 + 3 * k
          : i.id === "thermometer"
            ? 8 + 11 * k
            : 12 + 13 * k;
    add(
      "1.4.4",
      "number",
      `Lees de ${i.name.toLowerCase()} af. Geef de waarde in ${i.unit}.`,
      value,
      null,
      `De waarde is ${fmt(value)} ${i.unit}. ${i.id === "maatcilinder" ? "Lees de onderkant van het gebogen wateroppervlak op ooghoogte." : "Let op de nul, de schaalstappen en de eenheid."}`,
      { unit: i.unit, visual: { kind: "instrument", instrument: i.id, value } },
    );
  }
for (const [from, to, factor] of CONVERSIONS)
  for (const value of [2.5, 12, 350])
    add(
      "1.4.5",
      "number",
      `Reken om: ${fmt(value)} ${from} = … ${to}`,
      +(value * factor).toFixed(6),
      null,
      `${fmt(value)} ${from} ${factor >= 1 ? "×" : "÷"} ${fmt(factor >= 1 ? factor : 1 / factor)} = ${fmt(value * factor)} ${to}. De hoeveelheid verandert niet.`,
      { unit: to },
    );
export function makeRound(module) {
  const goals = Object.keys(LEARNING_GOALS).filter(
    (g) => module === "E" || LEARNING_GOALS[g].module === module,
  );
  // Elke moduleronde raakt ieder bijbehorend doel; gemengde ronde raakt alle vier modules.
  let chosen =
    module === "E"
      ? ["A", "B", "C", "D"].map((m) =>
          pick(QUESTIONS.filter((q) => q.module === m)),
        )
      : shuffle(goals).map((g) =>
          pick(QUESTIONS.filter((q) => q.goals.includes(g))),
        );
  const size = module === "E" ? 10 : 6;
  while (chosen.length < size) {
    const q = pick(
      QUESTIONS.filter(
        (q) =>
          (module === "E" || q.module === module) &&
          !chosen.some((x) => x.id === q.id),
      ),
    );
    if (q) chosen.push(q);
  }
  return shuffle(chosen).map((q) => ({
    ...q,
    options: q.options ? [...q.options] : null,
  }));
}
export function correct(q, value) {
  if (q.type === "number") {
    const s = String(value).trim();
    return (
      /^[-+]?\d+(?:[.,]\d+)?$/.test(s) &&
      Math.abs(Number(s.replace(",", ".")) - q.answer) <
        Math.max(1e-12, Math.abs(q.answer) * 1e-8)
    );
  }
  return JSON.stringify(value) === JSON.stringify(q.answer);
}
