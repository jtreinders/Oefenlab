// Voetafdruk: National Ecological Footprint and Biocapacity Accounts, editie 2026 (York University, University of Iceland,
// Footprint Data Foundation), CC BY-SA 4.0. Jaar 2023, consumptie, in globale hectare per persoon.
// Nederland staat niet in die openbare editie; die waarden (2022) komen uit de factsheet van Global Footprint Network.
// [naam, voetafdruk per persoon, biocapaciteit per persoon, inwoners in miljoenen]
export const LANDEN = {
  ARG: ["Argentinië", 2.81, 4.91, 45.5],
  BGD: ["Bangladesh", 0.92, 0.33, 171.5],
  BEL: ["België", 5.13, 0.99, 11.7],
  BRA: ["Brazilië", 2.44, 8.17, 211.1],
  CAN: ["Canada", 6.86, 13.76, 39.3],
  CHL: ["Chili", 3.62, 3.14, 19.7],
  CHN: ["China", 3.57, 0.79, 1454.1],
  COL: ["Colombia", 1.92, 3.14, 52.3],
  COD: ["Congo-Kinshasa", 0.69, 1.69, 105.8],
  DEU: ["Duitsland", 4.03, 1.59, 84.5],
  EGY: ["Egypte", 1.39, 0.26, 114.5],
  ETH: ["Ethiopië", 0.91, 0.5, 128.7],
  FRA: ["Frankrijk", 4.54, 2.51, 66.5],
  GHA: ["Ghana", 1.98, 1.03, 33.8],
  GRC: ["Griekenland", 3.45, 1.38, 10.2],
  IND: ["India", 1.15, 0.38, 1438.1],
  IDN: ["Indonesië", 1.67, 1.17, 281.2],
  ITA: ["Italië", 4.09, 0.98, 59.5],
  JPN: ["Japan", 4.01, 0.67, 124.4],
  KEN: ["Kenia", 1.03, 0.52, 55.3],
  MEX: ["Mexico", 2.62, 1.19, 129.7],
  NLD: ["Nederland", 6.02, 1.1, 17.9],
  NPL: ["Nepal", 0.87, 0.41, 29.7],
  NER: ["Niger", 1.26, 0.96, 26.2],
  NGA: ["Nigeria", 0.77, 0.43, 227.9],
  NOR: ["Noorwegen", 4.38, 6.52, 5.5],
  UZB: ["Oezbekistan", 2.31, 0.83, 35.7],
  PER: ["Peru", 2.37, 3.52, 33.8],
  POL: ["Polen", 4.34, 2.06, 38.8],
  ROU: ["Roemenië", 3.05, 2.58, 19.1],
  RUS: ["Rusland", 5.36, 7.31, 145.4],
  ESP: ["Spanje", 3.21, 1.23, 47.9],
  TUN: ["Tunesië", 1.68, 0.73, 12.2],
  TUR: ["Turkije", 3.24, 1.52, 87.3],
  GBR: ["Verenigd Koninkrijk", 3.65, 1.09, 68.7],
  USA: ["Verenigde Staten", 7.14, 3.73, 343.5],
  VNM: ["Vietnam", 2.31, 0.91, 100.4],
  ZAF: ["Zuid-Afrika", 2.7, 1.19, 63.2],
  SWE: ["Zweden", 5.16, 8.3, 10.6],
  CHE: ["Zwitserland", 4.02, 1.07, 8.9]
};
// [jaar, voetafdruk per persoon, biocapaciteit per persoon]; 2024 en 2025 zijn schattingen.
export const WERELD = [[1961, 2.2, 3.17],[1962, 2.21, 3.13],[1963, 2.15, 3.06],[1964, 2.15, 3.01],[1965, 2.16, 2.95],[1966, 2.28, 2.91],[1967, 2.4, 2.86],[1968, 2.41, 2.82],[1969, 2.43, 2.76],[1970, 2.62, 2.72],[1971, 2.63, 2.68],[1972, 2.57, 2.62],[1973, 2.71, 2.59],[1974, 2.67, 2.53],[1975, 2.63, 2.49],[1976, 2.67, 2.46],[1977, 2.67, 2.42],[1978, 2.72, 2.4],[1979, 2.77, 2.35],[1980, 2.54, 2.31],[1981, 2.5, 2.29],[1982, 2.42, 2.27],[1983, 2.33, 2.22],[1984, 2.44, 2.21],[1985, 2.48, 2.18],[1986, 2.48, 2.15],[1987, 2.5, 2.11],[1988, 2.54, 2.07],[1989, 2.54, 2.05],[1990, 2.52, 2.04],[1991, 2.43, 2],[1992, 2.34, 1.99],[1993, 2.32, 1.95],[1994, 2.38, 1.94],[1995, 2.4, 1.9],[1996, 2.44, 1.9],[1997, 2.42, 1.88],[1998, 2.38, 1.86],[1999, 2.45, 1.84],[2000, 2.5, 1.82],[2001, 2.53, 1.81],[2002, 2.42, 1.78],[2003, 2.46, 1.76],[2004, 2.56, 1.75],[2005, 2.59, 1.73],[2006, 2.61, 1.71],[2007, 2.67, 1.69],[2008, 2.66, 1.69],[2009, 2.54, 1.67],[2010, 2.67, 1.65],[2011, 2.71, 1.65],[2012, 2.69, 1.62],[2013, 2.71, 1.62],[2014, 2.66, 1.61],[2015, 2.6, 1.59],[2016, 2.56, 1.58],[2017, 2.63, 1.58],[2018, 2.63, 1.56],[2019, 2.6, 1.55],[2020, 2.43, 1.53],[2021, 2.57, 1.52],[2022, 2.59, 1.51],[2023, 2.56, 1.5],[2024, 2.53, 1.49],[2025, 2.51, 1.48]];
// Water in liter per kg: Mekonnen en Hoekstra, 2011 (gewassen, CC BY 3.0) en 2010 (dieren, afgerond). Land in m² per kg: Poore en Nemecek, 2018.
// delen = [regenwater, water uit rivier of grond, water om vervuiling te verdunnen]
export const SPULLEN = [
  { id: 'shirt', naam: 'katoenen T-shirt', kg: .25, water: 9982, delen: [5384, 3253, 1344], foto: 'katoen', weet: 'Katoen groeit vaak in droge gebieden. Daar komt veel water uit rivieren.' },
  { id: 'broek', naam: 'spijkerbroek', kg: .8, water: 9982, delen: [5384, 3253, 1344], foto: 'veld', weet: 'Voor 1 kilo katoenen stof is bijna 10 000 liter water nodig.' },
  { id: 'koffie', naam: 'kop koffie', kg: .007, water: 18925, delen: [18153, 139, 633], foto: 'koffie', weet: 'Er zit maar 7 gram koffie in een kop. Koffie groeit vooral op regenwater.' },
  { id: 'chocola', naam: 'reep chocolade', kg: .1, water: 17196, delen: [16805, 198, 193], foto: 'koffie', geenfoto: true, weet: 'Cacaobomen krijgen vooral regenwater.' },
  { id: 'burger', naam: 'hamburger van rundvlees', kg: .15, water: 15400, foto: 'vee', weet: 'Bijna al dit water is nodig voor het voer van de koe.' },
  { id: 'appel', naam: 'appel', kg: .15, water: 822, delen: [561, 133, 127], foto: 'katoen', geenfoto: true, weet: 'Fruit bevat veel water en groeit met weinig water per kilo.' },
  { id: 'brood', naam: 'snee brood', kg: .035, water: 1608, delen: [1124, 301, 183], foto: 'brood', weet: 'Tarwe krijgt vooral regenwater.' }
];
// [naam, kg per portie, liter water per kg, m² land per kg]
export const MENU = {
  hoofd: { rund: ['rundvlees', .1, 15400, 43.24], varken: ['varkensvlees', .1, 6000, 17.36], kip: ['kip', .1, 4300, 12.22], ei: ['eieren', .1, 3300, 6.27], bonen: ['bonen of linzen', .06, 4000, 15.57] },
  bij: { aardappel: ['aardappelen', .25, 287, .88], rijst: ['rijst', .075, 2172, 2.8], brood: ['brood', .1, 1608, 3.85] },
  drink: { water: ['water', 0, 0, 0], melk: ['een glas melk', .2, 1000, 8.95] }
};

/* Voetafdruktest. Uitstoot in kg CO2-equivalent per persoon per jaar.
   Gemiddelden: Milieu Centraal, factsheet CO2-voetafdruk (augustus 2024), per huishouden van 2,15 personen.
   vast = wat je als leerling niet zelf kiest: collectieve voorzieningen, het gebouw waarin je woont, sport en cultuur.
   Een keuze met een * is een aanname van Oefenlab, geen cijfer uit de bron. */
export const VAST = Math.round((1400 + 1100 + 600) / 2.15);
export const TEST = [
  { id: 'eten', kort: 'eten', vraag: 'Hoe vaak eet je vlees of vis?', over: 'Hoe vaak eet # vlees of vis?', keuzes: [['Elke dag', 2013], ['Bijna elke dag', 1907], ['Een paar dagen per week', 1589], ['Bijna nooit', 1324], ['Nooit, alleen plantaardig eten', 791]], gem: 1 },
  { id: 'auto', kort: 'auto en ov', vraag: 'Hoe vaak ga je met de auto? Meerijden telt ook.', over: 'Hoe vaak gaat # met de auto? Meerijden telt ook.', keuzes: [['Bijna nooit', 326], ['Soms', 1093], ['Vaak', 1860], ['Bijna elke dag een lange rit *', 2790]], gem: 2 },
  { id: 'vliegen', kort: 'vliegen', vraag: 'Hoe vaak ga je met het vliegtuig?', over: 'Hoe vaak gaat # met het vliegtuig?', keuzes: [['Nooit', 0], ['Eens in de paar jaar *', 250], ['Elk jaar een keer binnen Europa *', 791], ['Elk jaar een verre reis *', 2500]], gem: 2 },
  { id: 'huis', kort: 'verwarmen en stroom', vraag: 'Hoe is het huis waar je woont?', over: 'Hoe is het huis van #?', keuzes: [['Nieuw of goed geïsoleerd *', 770], ['Gewoon, of ik weet het niet', 1535], ['Oud, het tocht er *', 2150]], gem: 1 },
  { id: 'zuinig', kort: 'verwarmen en stroom', factor: true, vraag: 'Hoe ga je om met warmte en warm water?', over: 'Hoe gaat # om met warmte en warm water?', keuzes: [['Trui aan, kort douchen', .85], ['Gewoon', 1], ['Verwarming hoog, lang douchen *', 1.15]], gem: 1 },
  { id: 'kleding', kort: 'kleding', vraag: 'Hoeveel nieuwe kleding krijg je?', over: 'Hoeveel nieuwe kleding krijgt #?', keuzes: [['Bijna niets, of tweedehands', 37], ['Af en toe iets', 370], ['Heel vaak iets nieuws *', 740]], gem: 1 },
  { id: 'spullen', kort: 'spullen', vraag: 'Hoelang doe je met je telefoon en andere spullen?', over: 'Hoelang doet # met een telefoon en andere spullen?', keuzes: [['Tot het echt stuk is', 350], ['Een paar jaar', 700], ['Graag steeds het nieuwste *', 1050]], gem: 1 }
];
// Verzonnen leerlingen, zodat niemand over thuis hoeft te vertellen.
export const WIE = {
  zelf: null,
  sam: { naam: 'Sam', tekst: 'Sam woont in een oud huis waar het tocht. Hij eet bijna elke dag vlees. Zijn vader brengt hem vaak met de auto. Vliegen doet het gezin nooit. Sam doucht lang. Hij krijgt af en toe nieuwe kleren en doet met zijn telefoon tot die echt stuk is.' },
  noor: { naam: 'Noor', tekst: 'Noor woont in een nieuw huis. Ze eet bijna nooit vlees en pakt altijd de fiets. Elk jaar maakt ze met haar ouders een verre vliegreis. Ze doucht kort. Ze krijgt heel vaak nieuwe kleren en heeft graag de nieuwste telefoon.' }
};
// Index van menselijke ontwikkeling (HDI) in 2023: UNDP, Human Development Report 2025, tabel 1. Loopt van 0 tot 1.
export const HDI = {ARG: .865, BGD: .685, BEL: .951, BRA: .786, CAN: .939, CHL: .878, CHN: .797, COL: .788, COD: .522, DEU: .959, EGY: .754, ETH: .497, FRA: .92, GHA: .628, GRC: .908, IND: .685, IDN: .728, ITA: .915, JPN: .925, KEN: .628, MEX: .789, NLD: .955, NPL: .622, NER: .419, NGA: .56, NOR: .97, UZB: .74, PER: .794, POL: .906, ROU: .845, RUS: .832, ESP: .918, TUN: .746, TUR: .853, GBR: .946, USA: .938, VNM: .766, ZAF: .741, SWE: .959, CHE: .97};
