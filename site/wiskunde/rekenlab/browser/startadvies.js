// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
export const startNames = {
 'a.mul':'Rekenen met tafels',
 'a.divide':'Delen zonder rest',
 'b.recognize':'Breuken aflezen',
 'b.equivalent':'Breuken met dezelfde waarde herkennen',
 'c.read':'Een tabel aflezen',
 'c.interpret':'Een grafiek lezen',
 'rk.g.003':'De waarde van cijfers in een heel getal',
 'rk.g.004':'Getallen vergelijken',
 'rk.g.036':'De waarde van cijfers in een kommagetal',
 'rk.g.037':'Kommagetallen vergelijken',
 'rk.v.001':'Een verhouding lezen',
 'rk.v.009':'Procenten als honderdsten herkennen',
 'rk.m.003':'Lengtematen omrekenen',
 'rk.m.004':'Gewichtsmaten omrekenen',
};

// Voorbeelden van oefeningen die bijdragen aan de twee richtdoelen.
// Het zijn geen genormeerde toetsitems. Zie bronnen/rekenlab/inventarisatie/starttoets-1473.md.
const targetRoutes = new Map([
 ['vmbo', {target:'2F', examples:[
  ['a.context','Rekenen met gegevens uit een verhaal'],
  ['rk.v.011','Een percentage van een bedrag berekenen'],
  ['rk.m.022','Een passende rit in een dienstregeling zoeken'],
  ['rk.b.002','Een verandering uit een tabel halen'],
 ]}],
 ['havo-vwo', {target:'1S', examples:[
  ['b.add','Breuken met verschillende noemers optellen'],
  ['rk.v.022','De hoeveelheden in een recept aanpassen'],
  ['rk.m.014','Oppervlakte berekenen door een figuur op te delen'],
  ['c.fill','Een getallenpatroon in een tabel aanvullen'],
 ]}],
]);

export const startTarget = schoolType => targetRoutes.get(schoolType);

export function startAdvice(results) {
 const groups = new Map();
 for (const {skillId, correct, helped} of results) {
  if (!groups.has(skillId)) groups.set(skillId, {id:skillId, total:0, independent:0, errors:0, withHelp:0});
  const entry = groups.get(skillId);
  entry.total++;
  if (!correct) entry.errors++;
  else if (helped) entry.withHelp++;
  else entry.independent++;
 }
 return {
  total:results.length,
  independent:[...groups.values()].reduce((sum, entry) => sum + entry.independent, 0),
  skills:[...groups.values()].sort((a,b) => b.errors - a.errors || b.withHelp - a.withHelp),
 };
}
