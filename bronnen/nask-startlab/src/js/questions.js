import { addResearchQuestions } from './onderzoek-vragen.js';
import {
  SENSES,
  CHANGES,
  INSTRUMENTS,
  CONVERSIONS,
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
// Aanvullingen alleen voor 1.1; bestaande vraag-IDs blijven stabiel.
for(const [prompt,answer,why,image] of [
 ['Je onderzoekt de luchtdruk in de fietsband op de foto. Welk vak staat centraal?','Natuurkunde','De vraag gaat over luchtdruk, niet over de fietser.','fietsband-oppompen'],
 ['Je onderzoekt hoe de luidspreker op de foto geluid maakt. Welk vak staat centraal?','Natuurkunde','Geluid en trillingen horen bij natuurkunde.','oordopjes-en-luidspreker'],
 ['Bij deze beller onderzoek je hoe de oren werken. Welk vak staat centraal?','Biologie','Het oor is een orgaan van een levend mens.','smartphone-bellen'],
 ['Bij dezelfde beller onderzoek je het elektrische signaal in de telefoon. Welk vak staat centraal?','Natuurkunde','Het beschreven verschijnsel is elektriciteit, niet het gehoor.','smartphone-bellen'],
]) mc('1.1.1',prompt,answer,['Biologie','Natuurkunde','Scheikunde'],why,{image,hint:'Lees precies wat wordt onderzocht. Een mens op de foto maakt niet elke vraag een vraag over levende natuur.'});
add('1.1.1','match','Koppel elke onderzoeksvraag aan het vak dat centraal staat.',['Biologie','Natuurkunde','Scheikunde'],['Biologie','Natuurkunde','Scheikunde'],'Ademen is een levensverschijnsel; geluid is natuurkunde; bij roesten ontstaan andere stoffen.',{rows:['Hoe werken longen?','Hoe ontstaat geluid uit een bel?','Welke stoffen ontstaan bij roesten?'],hint:'Zoek per regel naar leven, een natuurkundig verschijnsel of het ontstaan van andere stoffen.'});
for(const [prompt,answer,options,why,hint] of [
 ['Een pan heeft een metalen bodem en een kunststof handvat. Welke verklaring past?','Onderdelen hebben verschillende functies',['Elk voorwerp moet uit één materiaal bestaan','Onderdelen hebben verschillende functies','De pan is geen voorwerp meer'],'De bodem moet warmte doorgeven; een geschikt handvat moet warmte juist minder goed geleiden.','Kijk apart naar de taak van de bodem en het handvat.'],
 ['Een fles en een drinkglas zijn allebei van glas. Wat klopt?','Eén materiaal kan in verschillende voorwerpen zitten',['Eén materiaal kan in verschillende voorwerpen zitten','Elk materiaal hoort bij één voorwerp','Een fles is altijd van kunststof'],'Het materiaal glas kan voor verschillende vormen en functies worden gebruikt.','Vergelijk het materiaal met de vorm en functie van het voorwerp.'],
 ['Wat kun je uit de materialenfoto afleiden?','Je herkent materialen, maar bewijst geen stofzuiverheid',['Alle voorwerpen bestaan uit zuivere stoffen','Je herkent materialen, maar bewijst geen stofzuiverheid','Kunststof is een voorwerp'],'De foto toont voorbeelden van materialen, geen analyse van hun samenstelling.','Denk aan wat een foto wel en niet kan aantonen.'],
]) mc('1.1.2',prompt,answer,options,why,{hint,image:'materialen-overzicht'});
add('1.1.2','match','Koppel de woorden aan hun betekenis.',['voorwerp','materiaal','eigenschap'],['voorwerp','materiaal','eigenschap'],'Een lepel is een voorwerp, het gebruikte staal een materiaal, en sterkte is een eigenschap.',{rows:['Lepel met een vorm en functie','Staal waaruit de lepel is gemaakt','Hoe sterk het staal is'],hint:'Maak onderscheid tussen het ding, waarvan het gemaakt is en wat dat materiaal kan.'});
for(const [prompt,answer,options,why,hint] of [
 ['Een leerling zegt: de witte wolk bij een ketel is gasvormig water. Welke reactie klopt?','De zichtbare wolk bestaat uit vloeibare druppeltjes',['Gasvormig water is wit','De zichtbare wolk bestaat uit vloeibare druppeltjes','Er is een nieuwe stof ontstaan'],'Waterdamp is onzichtbaar. Kleine gecondenseerde waterdruppeltjes vormen de witte nevel.','Vraag je af wat je echt kunt zien en welke toestand kleine druppeltjes hebben.'],
 ['Een bolletjesmodel van verdampend water wordt getoond. Wat stellen de bolletjes voor?','Sterk vergrote, schematische waterdeeltjes',['Zichtbare druppels op ware grootte','Sterk vergrote, schematische waterdeeltjes','Andere stoffen die bij verdampen ontstaan'],'Een model maakt onzichtbare deeltjes voorstelbaar. Het is geen foto op ware grootte.','Vergelijk wat je met je ogen kunt waarnemen met wat een model voorstelt.'],
 ['Een stuk hout breekt in tweeën. Welke verklaring klopt?','Het blijft hout; alleen de vorm verandert',['Er ontstaat altijd een andere stof','Het blijft hout; alleen de vorm verandert','Alleen een kleur bepaalt het soort verandering'],'Bij breken verandert de vorm. Bij verbranden ontstaan juist andere stoffen.','Is er alleen een andere vorm, of is het materiaal een andere stof geworden?'],
 ['Een nat shirt droogt. Wat gebeurt er met het water?','Het verdampt en blijft water',['Het verdampt en blijft water','Het verdwijnt als stof','Het wordt een nieuwe stof'],'Bij verdampen gaat vloeibaar water over in onzichtbare waterdamp; de stof blijft water.','Bedenk het verschil tussen een stof die verandert en een toestand die verandert.'],
]) mc('1.1.3',prompt,answer,options,why,{hint});
for (const [sentence, sense] of SENSES)
  mc(
    "1.2.1",
    `Welk zintuig gebruik je? ${sentence}`,
    sense,
    ["zien", "horen", "ruiken", "voelen", "proeven"],
    `Hier gebruik je ${sense}. Tijdens een practicum mag je nooit proeven of zomaar aan stoffen voelen.`,
  );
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
addResearchQuestions(add, mc);
for(const q of QUESTIONS.filter(q=>q.module==='A')) {
 if(q.hint===LEARNING_GOALS[q.goals[0]].text)q.hint={
  '1.1.1':'Lees precies welk verschijnsel wordt onderzocht: leven, licht/geluid/elektriciteit, of andere stoffen.',
  '1.1.2':'Zoek het verschil tussen het voorwerp, het materiaal en de eigenschap die nodig is.',
  '1.1.3':'Ga na of alleen vorm of toestand verandert, of dat andere stoffen ontstaan.',
 }[q.goals[0]];
}
for (const q of QUESTIONS.filter(q=>q.module==='B')) {
 if(q.hint===LEARNING_GOALS[q.goals[0]].text)q.hint={
  '1.2.1':'Wat neem je direct waar? Welk zintuig hoort daarbij? Een verklaring is een volgende stap.',
  '1.2.4':'Zoek de vraag, verwachting, gegevens en het antwoord op basis van de gegevens.',
 }[q.goals[0]];
}
export function makeRound(module) {
  const goals = Object.keys(LEARNING_GOALS).filter(
    (g) => module === "E" || LEARNING_GOALS[g].module === module,
  );
  // In 1.1 precies twee vragen per doel; een totaalscore kan geen doel overslaan.
  if(module==='A')return shuffle(goals.flatMap(g=>shuffle(QUESTIONS.filter(q=>q.goals.includes(g))).slice(0,2)))
   .map(q=>({...q,options:q.options?[...q.options]:null}));
  // Elke moduleronde raakt ieder bijbehorend doel; gemengde ronde raakt alle drie modules.
  let chosen =
    module === "E"
      ? ["A", "B", "D"].map((m) =>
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

