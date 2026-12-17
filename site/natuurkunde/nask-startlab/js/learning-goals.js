// De tien doelen van dit lab; practicum, ruiken en proeven staan in natuurkunde/veilig-werken, met uitvoerbare verwijzingen.
export const MODULES = {
  A: "Wat is NaSk?",
  B: "Onderzoeken",
  D: "Meten",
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
  "1.4.1": {
    module: "D",
    title: "Een meetapparaat kiezen",
    activity: "instrumenten",
    text: "Een <b>stopwatch</b> of klok meet tijd. Een <b>liniaal</b> meet lengte. Een <b>thermometer</b> meet temperatuur. Een <b>weegschaal</b> meet massa. Een <b>maatcilinder</b> meet volume.",
    example:
      "Kies niet alleen een instrument, maar ook een geschikte schaal. Een maatcilinder is geschikt voor een klein volume vloeistof.",
  },
  "1.4.2": {
    module: "D",
    title: "Analoog en digitaal",
    activity: "analoog",
    text: "Een <b>analoog</b> instrument heeft een wijzer of vloeistofstand bij een schaalverdeling. Een <b>digitaal</b> instrument toont cijfers. Beide kunnen dezelfde grootheid meten.",
    example:
      "Een wijzer op 15 s en de cijfers 00:15,0 geven dezelfde tijd. Digitaal betekent niet automatisch nauwkeuriger.",
  },
  "1.4.3": {
    module: "D",
    title: "Grootheid, meetwaarde en eenheid",
    activity: "grootheden",
    text: "De <b>grootheid</b> is wat je meet. De <b>meetwaarde</b> is het getal. De <b>eenheid</b> is de maat waarin je het uitdrukt.",
    example:
      "Lengte = 24 cm: lengte is de grootheid, 24 de meetwaarde en cm de eenheid. Tijd: s/min/h · lengte: mm/cm/m/km · temperatuur: °C · massa: g/kg · volume: mL/L.",
  },
  "1.4.4": {
    module: "D",
    title: "Meetinstrumenten aflezen",
    activity: "aflezen",
    text: "Zoek eerst de <b>nul</b>. Bepaal hoeveel één klein schaaldeel voorstelt. Lees recht voor de schaal af. Bij water in een maatcilinder lees je op ooghoogte de <b>onderkant van het gebogen oppervlak</b> af.",
    example:
      "Leg bij lengte de nul tegen het begin van het voorwerp. Bij een thermometer lees je de bovenkant van de vloeistofkolom. Bij een stopwatch let je ook op minuten en seconden.",
  },
  "1.4.5": {
    module: "D",
    title: "Eenheden omrekenen",
    activity: "omrekenen",
    text: "Naar een kleinere eenheid wordt het getal groter. Naar een grotere eenheid wordt het getal kleiner. De <b>hoeveelheid blijft gelijk</b>.",
    example:
      "1 cm = 10 mm · 1 m = 100 cm · 1 km = 1000 m · 1 kg = 1000 g · 1 L = 1000 mL. Bijvoorbeeld: 2,5 L = 2500 mL.",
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
  { id: "instrumenten", module: "D", goals: ["1.4.1"] },
  { id: "analoog", module: "D", goals: ["1.4.2"] },
  { id: "grootheden", module: "D", goals: ["1.4.3"] },
  { id: "aflezen", module: "D", goals: ["1.4.4"] },
  { id: "omrekenen", module: "D", goals: ["1.4.5"] },
];

