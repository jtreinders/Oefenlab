/* Maakt de schema's met nummers voor de Toetslab-vragenbank hart-en-bloedvaten.
   Gebruik (vanaf de repositoryroot): node bronnen/bloedsomlooplab/maak-toetsfiguren.cjs
   Schrijft drie regels (const SCHEMA_BB/K/TL = 'svg:…') naar de standaarduitvoer.
   De tekening komt uit site/biologie/bloedsomloop/bloedsomloop-plaat.js (hetzelfde schema als in het lab). */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = {window: {}}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../../site/biologie/bloedsomloop/bloedsomloop-plaat.js'), 'utf8'), ctx);
const PL = ctx.window.PLAAT;
const STIJL = '<style>.bsv text{font-family:inherit;fill:#16233b;font-size:14px}.bsv .pl-lijn{fill:none;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}' +
  '.bsv [data-o2="rijk"] .pl-lijn{stroke:#c0262d}.bsv [data-o2="arm"] .pl-lijn{stroke:#1d56b3}.bsv .pl-hit,.bsv .pl-namen,.bsv .pl-pijlen,.bsv .pl-cellen{display:none}' +
  '.bsv .pl-box{fill:#fff;stroke:#b8c3d6;stroke-width:1.5}.bsv .pl-net{fill:none;stroke:#8a6fa8;stroke-width:2}.bsv .pl-onaam{font-weight:700}' +
  '.bsv .pl-kamer{fill:#fff;stroke:none}.bsv .pl-hartrand{fill:none;stroke:#7c2430;stroke-width:4}.bsv .pl-hartlijn{fill:none;stroke:#7c2430;stroke-width:2}.bsv .pl-hartlijn.dik{stroke-width:5}.bsv .pl-hartlijn.wand{stroke-width:18}.bsv .pl-brug{fill:none;stroke:#fff;stroke-width:17}.bsv .pl-kort{font-weight:700;font-size:15px}.bsv .pl-klein{font-size:12px}' +
  '.bsv .pl-nr circle{fill:#fff;stroke:#16233b;stroke-width:2}.bsv .pl-nr text{font-weight:700;font-size:15px}</style>';
function schema(niv) {
  let s = PL.svg({niv, alt: 'Schema van de bloedsomloop met genummerde bloedvaten. Links de aders, rechts de slagaders, in het midden het hart met RB, RK, LB en LK.'});
  s = s.replace('<svg class="plaat"', '<svg class="qfig bsv" style="width:min(100%,440px)"').replace(/<defs>[\s\S]*?<\/defs>/, '');
  s = s.replace(/stroke="url\(#[^)]+\)"/g, '').replace('">', '">' + STIJL);
  return 'svg:' + s.replace(/'/g, "\\'");
}
console.log("const SCHEMA_BB='" + schema('bb') + "';");
console.log("const SCHEMA_K='" + schema('k') + "';");
console.log("const SCHEMA_TL='" + schema('tl') + "';");
