const pilot = {
  aarde: 'Illustratie van de aarde',
  jupiter: 'Illustratie van Jupiter',
  'rode-bloedcel': 'Medische illustratie van een rode bloedcel',
  voetbal: 'Illustratie van een voetbal',
};

export const beelden = Object.fromEntries(Object.entries(pilot).map(([id, alt]) => [id, {
  src: 'assets/' + id + '.webp',
  fallback: 'assets/' + id + '.svg',
  alt,
  goedgekeurd: true,
  credit: 'Oefenlab / OpenAI · origineel beeld uit de goedgekeurde beeldpilot',
  bron: 'https://github.com/jtreinders/Oefenlab/commit/b486fd82eb25b7ffe2c786e49eaed6910594807d',
}]));

for (const id of ['mercurius', 'venus', 'mars', 'saturnus', 'uranus', 'neptunus', 'maan', 'zon']) {
  beelden[id] = {
    src: 'assets/' + id + '.webp',
    alt: 'Schijfmodel met Solar System Scope-textuur',
    goedgekeurd: false,
    credit: 'Solar System Scope · CC BY 4.0 · textuur geprojecteerd op een schijf',
    bron: 'https://www.solarsystemscope.com/textures/',
  };
}

const waarnemingen = {
  orionnevel: ['heic0601a', 'Gas en stof in het centrum van de Orionnevel', 'NASA, ESA, M. Robberto (STScI/ESA) en Hubble Space Telescope Orion Treasury Project Team', 620, 620],
  krabnevel: ['heic0515a', 'Filamenten in de Krabnevel', 'NASA, ESA, Allison Loll en Jeff Hester (Arizona State University), met dank aan Davide De Martin (ESA/Hubble)', 620, 620],
  andromeda: ['heic1502a', 'Mozaïek van een gedeelte van Andromeda', 'NASA, ESA, J. Dalcanton, B. F. Williams en L. C. Johnson (University of Washington, USA), het PHAT-team en R. Gendler', 768, 245],
  triangulum: ['heic1901a', 'Hubble-mozaïek van het Driehoekstelsel', 'NASA, ESA, M. Durbin, J. Dalcanton en B. F. Williams (University of Washington)', 768, 432],
};
for (const [id,[hubble,alt,maker,width,height]] of Object.entries(waarnemingen)) {
  beelden[id] = {
    foto: true, src: 'assets/' + id + '.webp', alt, width, height, goedgekeurd: false,
    credit: maker + ' · CC BY 4.0 · verkleind',
    bron: 'https://esahubble.org/images/' + hubble + '/',
  };
}
