// Vooraf vastgelegde schoolgrammaticale analyses, geen export van generatorantwoorden.
// S=onderwerp, P=PV (ook WG), W=overig WG, L=LV, M=MV, B=bepaling.
// b-prefix=bijzin; t-prefix=tweede hoofdzin. Woordsoorten staan per woord vast.
export const lexemes = {
  subject: "leerling",
  object: "boek",
  recipient: "docent",
  number: "sg",
  determiner: "het",
  subjectDeterminer: "de",
  recipientDeterminer: "de",
  dependentSubject: "docent",
  plain: true,
};
export const references = [
  ["p1", "S{De/lw leerling/zn} P{leest/ww} L{het/lw boek/zn} ./punct"],
  ["p2", "S{De/lw leerling/zn} P{las/ww} L{het/lw boek/zn} ./punct"],
  [
    "p3",
    "S{De/lw leerling/zn} P{geeft/ww} M{de/lw docent/zn} L{het/lw boek/zn} ./punct",
  ],
  [
    "p4",
    "S{De/lw leerling/zn} P{gaf/ww} M{de/lw docent/zn} L{het/lw boek/zn} ./punct",
  ],
  ["p5", "S{De/lw leerling/zn} P{lacht/ww} ./punct"],
  ["p6", "S{De/lw leerling/zn} P{lachte/ww} ./punct"],
  [
    "p7",
    "B{Vanavond/bw} P{leest/ww} S{de/lw leerling/zn} L{het/lw boek/zn} ./punct",
  ],
  ["p8", "P{leest/ww} S{de/lw leerling/zn} L{het/lw boek/zn} ?/punct"],
  [
    "p9",
    "B{Gisteren/bw} P{las/ww} S{de/lw leerling/zn} L{het/lw boek/zn} ./punct",
  ],
  ["p10", "P{las/ww} S{de/lw leerling/zn} L{het/lw boek/zn} ?/punct"],
  [
    "p11",
    "S{De/lw leerling/zn} P{heeft/ww} L{het/lw boek/zn} W{gelezen/ww} ./punct",
  ],
  [
    "p12",
    "B{Vandaag/bw} P{heeft/ww} S{de/lw leerling/zn} L{het/lw boek/zn} W{gelezen/ww} ./punct",
  ],
  [
    "p13",
    "P{heeft/ww} S{de/lw leerling/zn} L{het/lw boek/zn} W{gelezen/ww} ?/punct",
  ],
  [
    "p14",
    "S{De/lw leerling/zn} P{wil/ww} L{het/lw boek/zn} W{lezen/ww} ./punct",
  ],
  [
    "p15",
    "B{Vanavond/bw} P{wil/ww} S{de/lw leerling/zn} L{het/lw boek/zn} W{lezen/ww} ./punct",
  ],
  [
    "p16",
    "P{wil/ww} S{de/lw leerling/zn} L{het/lw boek/zn} W{lezen/ww} ?/punct",
  ],
  [
    "p17",
    "B{Vanavond/bw} P{geeft/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} ./punct",
  ],
  [
    "p18",
    "P{geeft/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} ?/punct",
  ],
  [
    "p19",
    "B{Gisteren/bw} P{gaf/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} ./punct",
  ],
  [
    "p20",
    "P{gaf/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} ?/punct",
  ],
  [
    "p21",
    "S{De/lw leerling/zn} P{heeft/ww} M{de/lw docent/zn} L{het/lw boek/zn} W{gegeven/ww} ./punct",
  ],
  [
    "p22",
    "B{Vandaag/bw} P{heeft/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} W{gegeven/ww} ./punct",
  ],
  [
    "p23",
    "P{heeft/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} W{gegeven/ww} ?/punct",
  ],
  [
    "p24",
    "S{De/lw leerling/zn} P{wil/ww} M{de/lw docent/zn} L{het/lw boek/zn} W{geven/ww} ./punct",
  ],
  [
    "p25",
    "B{Vanavond/bw} P{wil/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} W{geven/ww} ./punct",
  ],
  [
    "p26",
    "P{wil/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} W{geven/ww} ?/punct",
  ],
  ["p27", "B{Vanavond/bw} P{lacht/ww} S{de/lw leerling/zn} ./punct"],
  ["p28", "P{lacht/ww} S{de/lw leerling/zn} ?/punct"],
  ["p29", "B{Gisteren/bw} P{lachte/ww} S{de/lw leerling/zn} ./punct"],
  ["p30", "P{lachte/ww} S{de/lw leerling/zn} ?/punct"],
  ["p31", "S{De/lw leerling/zn} P{heeft/ww} W{gelachen/ww} ./punct"],
  [
    "p32",
    "B{Vandaag/bw} P{heeft/ww} S{de/lw leerling/zn} W{gelachen/ww} ./punct",
  ],
  ["p33", "P{heeft/ww} S{de/lw leerling/zn} W{gelachen/ww} ?/punct"],
  ["p34", "S{De/lw leerling/zn} P{wil/ww} W{lachen/ww} ./punct"],
  ["p35", "B{Vanavond/bw} P{wil/ww} S{de/lw leerling/zn} W{lachen/ww} ./punct"],
  ["p36", "P{wil/ww} S{de/lw leerling/zn} W{lachen/ww} ?/punct"],
  [
    "p37",
    "S{De/lw leerling/zn} P{heeft/ww} L{het/lw boek/zn} W{gelezen/ww} bC{nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ./punct",
  ],
  [
    "p38",
    "S{De/lw leerling/zn} P{heeft/ww} L{het/lw boek/zn} W{gelezen/ww} bC{terwijl/vw} bS{de/lw docent/zn} bP{lachte/ww} ./punct",
  ],
  [
    "p39",
    "bC{Nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ,/punct P{heeft/ww} S{de/lw leerling/zn} L{het/lw boek/zn} W{gelezen/ww} ./punct",
  ],
  [
    "p40",
    "S{De/lw leerling/zn} P{heeft/ww} L{het/lw boek/zn} W{gelezen/ww} en/vw tS{de/lw docent/zn} tP{werkt/ww} ./punct",
  ],
  [
    "p41",
    "S{De/lw leerling/zn} P{heeft/ww} M{de/lw docent/zn} L{het/lw boek/zn} W{gegeven/ww} bC{nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ./punct",
  ],
  [
    "p42",
    "S{De/lw leerling/zn} P{heeft/ww} M{de/lw docent/zn} L{het/lw boek/zn} W{gegeven/ww} bC{terwijl/vw} bS{de/lw docent/zn} bP{lachte/ww} ./punct",
  ],
  [
    "p43",
    "bC{Nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ,/punct P{heeft/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} W{gegeven/ww} ./punct",
  ],
  [
    "p44",
    "S{De/lw leerling/zn} P{heeft/ww} M{de/lw docent/zn} L{het/lw boek/zn} W{gegeven/ww} en/vw tS{de/lw docent/zn} tP{werkt/ww} ./punct",
  ],
  [
    "p45",
    "S{De/lw leerling/zn} P{heeft/ww} W{gelachen/ww} bC{nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ./punct",
  ],
  [
    "p46",
    "S{De/lw leerling/zn} P{heeft/ww} W{gelachen/ww} bC{terwijl/vw} bS{de/lw docent/zn} bP{lachte/ww} ./punct",
  ],
  [
    "p47",
    "bC{Nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ,/punct P{heeft/ww} S{de/lw leerling/zn} W{gelachen/ww} ./punct",
  ],
  [
    "p48",
    "S{De/lw leerling/zn} P{heeft/ww} W{gelachen/ww} en/vw tS{de/lw docent/zn} tP{werkt/ww} ./punct",
  ],
  [
    "p49",
    "S{De/lw leerling/zn} P{wil/ww} L{het/lw boek/zn} W{lezen/ww} bC{nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ./punct",
  ],
  [
    "p50",
    "S{De/lw leerling/zn} P{wil/ww} L{het/lw boek/zn} W{lezen/ww} bC{terwijl/vw} bS{de/lw docent/zn} bP{lacht/ww} ./punct",
  ],
  [
    "p51",
    "bC{Nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ,/punct P{wil/ww} S{de/lw leerling/zn} L{het/lw boek/zn} W{lezen/ww} ./punct",
  ],
  [
    "p52",
    "S{De/lw leerling/zn} P{wil/ww} L{het/lw boek/zn} W{lezen/ww} en/vw tS{de/lw docent/zn} tP{werkt/ww} ./punct",
  ],
  [
    "p53",
    "S{De/lw leerling/zn} P{wil/ww} M{de/lw docent/zn} L{het/lw boek/zn} W{geven/ww} bC{nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ./punct",
  ],
  [
    "p54",
    "S{De/lw leerling/zn} P{wil/ww} M{de/lw docent/zn} L{het/lw boek/zn} W{geven/ww} bC{terwijl/vw} bS{de/lw docent/zn} bP{lacht/ww} ./punct",
  ],
  [
    "p55",
    "bC{Nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ,/punct P{wil/ww} S{de/lw leerling/zn} M{de/lw docent/zn} L{het/lw boek/zn} W{geven/ww} ./punct",
  ],
  [
    "p56",
    "S{De/lw leerling/zn} P{wil/ww} M{de/lw docent/zn} L{het/lw boek/zn} W{geven/ww} en/vw tS{de/lw docent/zn} tP{werkt/ww} ./punct",
  ],
  [
    "p57",
    "S{De/lw leerling/zn} P{wil/ww} W{lachen/ww} bC{nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ./punct",
  ],
  [
    "p58",
    "S{De/lw leerling/zn} P{wil/ww} W{lachen/ww} bC{terwijl/vw} bS{de/lw docent/zn} bP{lacht/ww} ./punct",
  ],
  [
    "p59",
    "bC{Nadat/vw} bS{de/lw docent/zn} bP{heeft/ww} bW{gelachen/ww} ,/punct P{wil/ww} S{de/lw leerling/zn} W{lachen/ww} ./punct",
  ],
  [
    "p60",
    "S{De/lw leerling/zn} P{wil/ww} W{lachen/ww} en/vw tS{de/lw docent/zn} tP{werkt/ww} ./punct",
  ],
];
