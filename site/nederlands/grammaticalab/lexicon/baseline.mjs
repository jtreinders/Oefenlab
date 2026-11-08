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

export { people, plurals, objects, verbs, transfer };
