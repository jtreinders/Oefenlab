export const MATERIALS = [
  [
    "maatcilinder",
    "Maatcilinder",
    "Een vloeistofvolume nauwkeurig afmeten.",
    "cilinder",
  ],
  [
    "bekerglas",
    "Bekerglas",
    "Vloeistoffen opvangen en mengen; de schaal is grof.",
    "beker",
  ],
  [
    "erlenmeyer",
    "Erlenmeyer",
    "Vloeistoffen mengen door voorzichtig te zwenken.",
    "erlenmeyer",
  ],
  [
    "kookkolf",
    "Kookkolf",
    "Vloeistoffen verwarmen in een bolvormige kolf.",
    "kolf",
  ],
  [
    "reageerbuis",
    "Reageerbuis",
    "Een proef met een kleine hoeveelheid stof uitvoeren.",
    "buis",
  ],
  [
    "knijper",
    "Reageerbuisknijper",
    "Een reageerbuis veilig vasthouden bij verwarmen.",
    "knijper",
  ],
  [
    "borstel",
    "Reageerbuisborstel",
    "Een reageerbuis van binnen schoonmaken.",
    "borstel",
  ],
  ["rek", "Reageerbuisrek", "Reageerbuizen rechtop neerzetten.", "rek"],
  [
    "statief",
    "Statief",
    "Een opstelling ondersteunen met voet, staaf en klem.",
    "statief",
  ],
  [
    "klem",
    "Statiefklem",
    "Een buis of ander onderdeel aan de statiefstaaf vastzetten.",
    "klem",
  ],
  ["voet", "Statiefvoet", "Een statief stevig laten staan.", "voet"],
  [
    "brander",
    "Brander",
    "Een stof verwarmen met een regelbare gasvlam.",
    "brander",
  ],
].map(([id, name, use, shape]) => ({ id, name, use, shape }));
export const CHANGES = [
  {
    id: "bevriezen",
    name: "Water bevriezen",
    before: "Vloeibaar water",
    after: "IJs",
    phase: "solid",
    chemical: false,
    explain: "Het water wordt vast. De waterdeeltjes blijven waterdeeltjes.",
  },
  {
    id: "smelten",
    name: "IJs smelten",
    before: "IJs",
    after: "Vloeibaar water",
    phase: "liquid",
    chemical: false,
    explain: "Het ijs wordt vloeibaar. De stof blijft water.",
  },
  {
    id: "verdampen",
    name: "Water verdampen",
    before: "Vloeibaar water",
    after: "Waterdamp",
    phase: "gas",
    chemical: false,
    explain:
      "Water wordt een gas. Waterdamp is onzichtbaar; de stippen zijn een model.",
  },
  {
    id: "verbranden",
    name: "Hout verbranden",
    before: "Hout + zuurstof",
    after: "Onder andere koolstofdioxide, water en as",
    phase: "burn",
    chemical: true,
    explain:
      "Hout reageert met zuurstof. Er ontstaan andere stoffen; dit is een scheikundige verandering.",
  },
  {
    id: "roesten",
    name: "IJzer roesten",
    before: "IJzer + zuurstof + water",
    after: "Roest",
    phase: "rust",
    chemical: true,
    explain:
      "IJzer reageert in aanwezigheid van water met zuurstof. Er ontstaat een andere stof: roest.",
  },
];
export const SENSES = [
  ["De vloeistof is blauw.", "zien"],
  ["De bel rinkelt.", "horen"],
  ["Buiten ruik je gemaaid gras.", "ruiken"],
  ["Je trui voelt zacht.", "voelen"],
  ["Thuis smaakt je appel zuur.", "proeven"],
];
export const SMELL = [
  "Alleen bij een geschikte stof en proef: vraag expliciete toestemming; houd afstand.",
  "Volg de voorbereiding van de docent; houd je gezicht weg van de opening.",
  "Wuif voorzichtig een beetje damp naar je neus.",
  "Neem slechts een klein beetje lucht waar; adem niet diep in.",
];
export const SAFETY = [
  {
    name: "Rennen en duwen",
    safe: false,
    why: "Loop rustig en houd afstand. Anders kun je stoffen omstoten.",
    tool: "lopen",
  },
  {
    name: "Eten of drinken op de werkbank",
    safe: false,
    why: "Eet en drink niet in het practicumlokaal. Stoffen kunnen in je mond komen.",
    tool: "eten",
  },
  {
    name: "Los haar naast een brander",
    safe: false,
    why: "Bind lang haar vast voordat je begint. Haar kan vlam vatten.",
    tool: "haar",
  },
  {
    name: "Tas in de looproute",
    safe: false,
    why: "Houd de werkplek en looproutes vrij. Zet de tas op de afgesproken plek.",
    tool: "tas",
  },
  {
    name: "Spatten zonder veiligheidsbril",
    safe: false,
    why: "Draag bij spatgevaar een veiligheidsbril en volg de docent.",
    tool: "bril",
  },
  {
    name: "Stof proeven",
    safe: false,
    why: "Proef nooit practicumstoffen. Ze kunnen giftig zijn.",
    tool: "proeven",
  },
  {
    name: "Incident meteen melden",
    safe: true,
    why: "Waarschuw de docent direct. Volg de aanwijzingen en blijf rustig.",
    tool: "docent",
  },
  {
    name: "Voorzichtig werken met stoffen",
    safe: true,
    why: "Lees het etiket en volg de instructies. Ruik alleen met toestemming en door te wuiven.",
    tool: "fles",
  },
];
export const EMERGENCY = [
  [
    "brandblusser",
    "Brandblusser",
    "Om een geschikte kleine brand te blussen; laat de docent handelen.",
  ],
  [
    "branddeken",
    "Branddeken",
    "Om vuur af te dekken, volgens de instructies van de docent.",
  ],
  [
    "oogdouche",
    "Oogdouche / oogwasfles",
    "Om ogen direct te spoelen bij een spat; waarschuw de docent.",
  ],
  [
    "nooddouche",
    "Nooddouche",
    "Om bij een incident lichaam en kleding met veel water te spoelen.",
  ],
  [
    "nooduitgang",
    "Nooduitgang / nooddeur",
    "Om het lokaal veilig te verlaten; houd de route vrij.",
  ],
  [
    "noodstop",
    "Noodstop",
    "Om de toevoer van energie of gas in een noodsituatie uit te schakelen volgens de lokaalafspraken.",
  ],
].map(([id, name, use]) => ({ id, name, use }));
export const INSTRUMENTS = [
  {
    id: "liniaal",
    name: "Liniaal",
    quantity: "lengte",
    unit: "cm",
    max: 20,
    step: 1,
  },
  {
    id: "analoog",
    name: "Analoge stopwatch",
    quantity: "tijd",
    unit: "s",
    max: 60,
    step: 1,
  },
  {
    id: "digitaal",
    name: "Digitale stopwatch",
    quantity: "tijd",
    unit: "s",
    max: 120,
    step: 1,
  },
  {
    id: "thermometer",
    name: "Thermometer",
    quantity: "temperatuur",
    unit: "°C",
    max: 50,
    step: 1,
  },
  {
    id: "weegschaal",
    name: "Weegschaal",
    quantity: "massa",
    unit: "g",
    max: 1000,
    step: 1,
  },
  {
    id: "maatcilinder",
    name: "Maatcilinder",
    quantity: "volume",
    unit: "mL",
    max: 100,
    step: 2,
  },
];
export const CONVERSIONS = [
  ["mm", "cm", 0.1],
  ["cm", "mm", 10],
  ["cm", "m", 0.01],
  ["m", "cm", 100],
  ["m", "km", 0.001],
  ["km", "m", 1000],
  ["g", "kg", 0.001],
  ["kg", "g", 1000],
  ["mL", "L", 0.001],
  ["L", "mL", 1000],
];

export const SHAPE_DESCRIPTIONS = {
  maatcilinder: "Smal glaswerk met een schaal en een voet",
  bekerglas: "Breed glaswerk met een schenktuit",
  erlenmeyer: "Kegelvormig glaswerk met een smalle hals",
  kookkolf: "Bolle onderkant met een smalle hals",
  reageerbuis: "Smal buisje met een ronde bodem",
  knijper: "Houten houder met een veer",
  borstel: "Steel met haren voor de binnenkant van glaswerk",
  rek: "Houder voor meerdere rechtopstaande buizen",
  statief: "Staaf op een stevige basis met een klem",
  klem: "Twee armen aan een bevestigingsschroef",
  voet: "Zware basis met een gat voor een staaf",
  brander: "Toestel met schoorsteen, luchtschijf en gaskraan",
};

