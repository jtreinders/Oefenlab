// De vijf doelen van dit lab; practicum staat in natuurkunde/veilig-werken en meten in natuurkunde/meetinstrumenten, met uitvoerbare verwijzingen.
export const MODULES = {
  A: "Wat is NaSk?",
  B: "Onderzoeken",
  E: "Alles door elkaar",
};
export const LEARNING_GOALS = {
  "1.1.1": {
    module: "A",
    title: "Levende en niet-levende natuur",
    activity: "classificeren",
    text: "<b>Biologie</b> gaat over levende natuur, zoals planten en dieren. <b>NaSk</b> gaat over natuurkunde en scheikunde: bijvoorbeeld licht, geluid, elektriciteit en stoffen.",
    example:
      "Een plant groeit: biologie. Een regenboog ontstaat door licht: natuurkunde. IJzer roest: scheikunde.",
  },
  "1.1.2": {
    module: "A",
    title: "Stof en materiaal",
    activity: "materialen",
    text: "Een <b>stof</b> is waarvan iets gemaakt is. Een <b>materiaal</b> is een stof die je gebruikt om een voorwerp te maken. Hetzelfde glas is dus een stof én een materiaal voor een drinkglas.",
    example:
      "Voorwerp: een pan. Materiaal: aluminium. Het voorwerp heeft een vorm; de stof heeft eigenschappen.",
  },
  "1.1.3": {
    module: "A",
    title: "Veranderen: dezelfde stof of andere stoffen?",
    activity: "veranderlab",
    text: "Bij een <b>natuurkundige verandering</b> blijft dezelfde stof aanwezig. Bij een <b>scheikundige verandering</b> ontstaan andere stoffen.",
    example:
      "IJs, vloeibaar water en waterdamp zijn allemaal water. Bij verbranden en roesten ontstaan andere stoffen.",
  },
  "1.2.1": {
    module: "B",
    title: "Waarnemen met vijf zintuigen",
    activity: "zintuigen",
    text: "Met je ogen kun je <b>zien</b>, met je oren <b>horen</b>, met je neus <b>ruiken</b>, met je huid <b>voelen</b> en met je tong <b>proeven</b>. Niet elke waarneming is veilig in een practicum.",
    example:
      "Bekijk een stof zonder hem aan te raken. Proef nooit een practicumstof. Voel niet aan onbekende stoffen of hete voorwerpen.",
  },
  "1.2.4": {
    module: "B",
    title: "Van vraag naar conclusie",
    activity: "onderzoek",
    text: "Onderzoeken doe je in zes stappen: <b>onderzoeksvraag, voorspelling, werkwijze, waarnemen en meten, resultaten, conclusie</b>. Je conclusie geeft met de verzamelde resultaten antwoord op je onderzoeksvraag. Een voorspelling schrijf je vóór de proef op.",
    example:
      "Vraag: welke speelgoedauto rolt verder? Meting: auto A rolt 60 cm en auto B 45 cm. Conclusie: in deze proef rolt auto A verder.",
  },
};
export const EXPLANATIONS = Object.entries(LEARNING_GOALS).map(([goal, g]) => ({
  id: "u-" + goal,
  goals: [goal],
  ...g,
}));
export const ACTIVITIES = [
  { id: "classificeren", module: "A", goals: ["1.1.1"] },
  { id: "materialen", module: "A", goals: ["1.1.2"] },
  { id: "veranderlab", module: "A", goals: ["1.1.3"] },
  { id: "zintuigen", module: "B", goals: ["1.2.1"] },
  { id: "onderzoek", module: "B", goals: ["1.2.4"] },
];

