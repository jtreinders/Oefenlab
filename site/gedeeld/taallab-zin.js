// Taallab — het ontleden van een zin, los van de pagina. Gedeeld door de motor (taallab.js) en de bouw van de
// voorleesaudio (bronnen/taallab/bouw-audio.mjs), zodat beide precies dezelfde volledige zin maken.
// Notatie: zie taallab.js.
// klik: "She [is] my sister."   kies en vul: "I ___ from Spain.|am|regel|optie1,optie2"
// Een gat mag aan een woord vastzitten ("J'___ un chien.") en er mogen twee gaten zijn ("Ich ___ früh ___.|stehe+auf").
// Meer goede antwoorden: "a/b".
// orden (zet in volgorde): "She often plays tennis.||regel". Elk woord is een blokje; "in~the~park" blijft één blokje.
// Een tweede goede volgorde staat in het tweede veld: "Zin één.|Zin twee.|regel".
export function maakItem(stap, ruw, nr) {
  const [zin, antwoord, regel, opties, vraag] = ruw.split('|');
  if (stap.vorm === 'orden') {
    // Het leesteken aan het einde hoort niet bij een blokje: anders verraadt het welk blokje achteraan moet.
    const eind = (zin.match(/[.?!]$/) || [''])[0], kaal = t => t.trim().replace(/[.?!]$/, ''), los = t => kaal(t).split(' ').map(c => c.replace(/~/g, ' '));
    return { id: `${stap.id}:${nr}`, woorden: [], doel: [], gaten: 0, eind, stukken: los(zin), antwoord: [zin, ...(antwoord ? antwoord.split('/') : [])].map(a => [los(a).join(' ')]), regel, vraag };
  }
  const woorden = [], doel = []; let gaten = 0;
  for (const deel of zin.split(' ')) {
    const m = deel.match(/^\[(.+?)\]([.,!?]*)$/);
    if (m) { doel.push(woorden.length); woorden.push({ w: m[1], na: m[2] }); }
    else if (deel.includes('___')) { const g = deel.match(/^(.*?)___(.*?)([.,!?]*)$/); woorden.push({ w: '___', voor: g[1], achter: g[2], na: g[3], gat: true, gi: gaten++ }); }
    else { const n = deel.match(/^(.*?)([.,!?]*)$/); woorden.push({ w: n[1], na: n[2] }); }
  }
  return { id: `${stap.id}:${nr}`, woorden, doel, gaten, antwoord: antwoord ? antwoord.split('/').map(a => a.split('+')) : [], regel, vraag, opties: opties ? opties.split(',') : stap.opties, eigenOpties: !!opties };
}
export const hoofd = (t, i, x) => i === 0 && !x?.voor ? t[0].toUpperCase() + t.slice(1) : t;      // een antwoord vooraan in de zin krijgt een hoofdletter
export const zinTekst = (item, metAntwoord) => item.stukken ? (metAntwoord ? item.antwoord[0][0] + item.eind : [...item.stukken].sort((a, b) => a.localeCompare(b)).join(' · ')) : item.woorden.map((x, i) => (x.gat ? (x.voor || '') + (metAntwoord ? hoofd(item.antwoord[0][x.gi], i, x) : '…') + (x.achter || '') : x.w) + x.na).join(' ');
// De tekst die wordt voorgelezen: zonder hints tussen haakjes, zoals "(haben)", "(m)" of "(vinden)".
export const spreekTekst = t => t.replace(/\s*\([^)]*\)/g, '').replace(/\s+([.,!?;:])/g, '$1').replace(/\s{2,}/g, ' ').trim();
// Sleutel van een volledige zin: de naam van het audiobestand (FNV-1a, 32 bit, hexadecimaal). Gelijk in browser en bouw.
export function zinSleutel(tekst) {
  let h = 0x811c9dc5;
  for (const c of tekst.normalize('NFC')) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
