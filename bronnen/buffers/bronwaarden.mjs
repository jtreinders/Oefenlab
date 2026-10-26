// Literatuurcontrole en controle van aangeleverde BINAS-screenshots, 25 oktober 2026.
// Verwijzingen zijn naslaglinks, geen geladen bronnen.
export const SOURCES = Object.freeze({
  crc:{title:'CRC: Dissociation constants of organic acids and bases (water, 25 °C)',url:'https://upjv.q4md-forcefieldtools.org/Tutorial/PyRED/pH/organic_acids.pdf'},
  lumen:{title:'Lumen: Selected acid dissociation constants at 25 °C',url:'https://courses.lumenlearning.com/suny-introductory-chemistry/back-matter/appendix-selected-acid-dissociation-constants-at-25c/'},
  chemkit:{title:'Chemkit: Common Ka/Kb (verwijst naar Harris/CRC)',url:'https://chemkit.org/cheatsheets/common-ka-kb/'}
});
export const REFERENCES = Object.freeze({
  methaan:{source:'crc',reference:3.75},azijn:{source:'crc',reference:4.756},
  melk:{source:'crc',reference:3.86},benzo:{source:'crc',reference:4.204},
  ammonium:{source:'chemkit',reference:9.24},fosfaat2:{source:'lumen',reference:7.21},
  fosfaat3:{source:'chemkit',reference:12.35},carbonaat:{source:'lumen',reference:10.33}
});

// Alleen de acht benodigde feiten overgenomen uit de twee aangeleverde afbeeldingen
// van tabel 49; geen scan of andere tabelinhoud wordt meegepubliceerd.
export const BINAS = Object.freeze({
  edition:'7e editie (door de gebruiker aangeduid)',table:'49',temperatureK:298,
  provenance:'Twee leesbare screenshots aangeleverd op 25 oktober 2026; de eerdere PDF was vrijwel leeg.',
  values:{
    methaan:{ka:1.8e-4,pKa:3.75},azijn:{ka:1.7e-5,pKa:4.76},melk:{ka:1.4e-4,pKa:3.86},
    benzo:{ka:6.3e-5,pKa:4.20},ammonium:{ka:5.6e-10,pKa:9.25},
    fosfaat2:{ka:6.2e-8,pKa:7.21},fosfaat3:{ka:4.8e-13,pKa:12.32},
    carbonaat:{ka:4.7e-11,pKa:10.33}
  },
  auxiliary:{phosphate1:{ka:6.9e-3,pKa:2.16},carbonate1:{ka:4.5e-7,pKa:6.35}}
});
