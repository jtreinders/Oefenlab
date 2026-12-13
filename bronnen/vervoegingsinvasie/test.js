// Controle van de vormen in site/speelhal/vervoegingsinvasie/data.js (komt niet online).
// Gebruik: node bronnen/vervoegingsinvasie/test.js
// 1. Regelmatige werkwoorden: de vorm moet kloppen met de vervoegingsregel (eigen regelmaker hieronder).
// 2. Tweede bron: elke vorm (met onderwerp) wordt gezocht in de grammaticalabs van de taal
//    (site/<taal>/grammatica/*.js, eigen zinnen en Tatoeba-zinnen). Een vorm die daar met een ander
//    werkwoord van hetzelfde onderwerp staat, is geen fout; maar een vorm die de labs nergens noemen en
//    die ook geen regel bevestigt, wordt getoond in de lijst "met de hand nagekeken".
// 3. Nakijkregels: hoofdletters, spaties, accenten (Frans), ß/ss en umlaut (Duits).
// 4. Kiezen: elke opdracht heeft minstens 2 foute vormen en geen foute vorm wordt goed gerekend.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const VI = require(path.join(ROOT, 'site/speelhal/vervoegingsinvasie/data.js'));
let fouten = 0;
const fout = m => { fouten++; console.error('FOUT:', m); };

/* ---------- 1. regels ---------- */
const regels = {
  frans(w) {   // -er présent (geen spellingsuitzonderingen in de lijst)
    if (!w.endsWith('er') || /(ger|cer|yer)$/.test(w)) return null;
    const s = w.slice(0, -2); return [s + 'e', s + 'es', s + 'e', s + 'ons', s + 'ez', s + 'ent'];
  },
  duits(w) {   // regelmatig Präsens
    if (!w.endsWith('en')) return null;
    const s = w.slice(0, -2), e = /[td]$/.test(s) ? 'e' : '';
    return [s + 'e', s + e + 'st', s + e + 't', w, s + e + 't', w];
  },
  engels3(w) {   // he/she/it-vorm
    if (/(s|sh|ch|x|o)$/.test(w)) return w + 'es';
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies';
    return w + 's';
  },
  engelsEd(w) {
    if (/e$/.test(w)) return w + 'd';
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ied';
    if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w)) return w + w.slice(-1) + 'ed';   // stop → stopped
    return w + 'ed';
  }
};
const REGELMATIG = {
  frans: ['parler', 'aimer', 'regarder', 'écouter', 'habiter', 'jouer', 'chanter', 'travailler', 'danser', 'arriver'],
  duits: ['spielen', 'wohnen', 'machen', 'lernen', 'kaufen', 'hören', 'kochen', 'fragen', 'arbeiten', 'warten'],
  engels3: ['play', 'work', 'live', 'like', 'read', 'watch', 'go', 'do', 'study', 'wash', 'swim'],
  engelsEd: ['play', 'walk', 'watch', 'live', 'stop', 'study', 'visit']
};
const T = VI.TALEN;
let regelOk = 0;
REGELMATIG.frans.forEach(w => { const v = T.frans.levels[1].vervoeg[w], r = regels.frans(w); if (JSON.stringify(v) !== JSON.stringify(r)) fout(`frans ${w}: ${v} ≠ regel ${r}`); else regelOk += 6; });
REGELMATIG.duits.forEach(w => { const v = T.duits.levels[1].vervoeg[w], r = regels.duits(w); if (JSON.stringify(v) !== JSON.stringify(r)) fout(`duits ${w}: ${v} ≠ regel ${r}`); else regelOk += 6; });
REGELMATIG.engels3.forEach(w => { const v = T.engels.levels[1].vervoeg[w]; const r = [w, w, regels.engels3(w), w, w, w]; if (JSON.stringify(v) !== JSON.stringify(r)) fout(`engels ${w}: ${v} ≠ ${r}`); else regelOk += 6; });
REGELMATIG.engelsEd.forEach(w => {
  const ps = T.engels.levels[2].vervoeg[w], pp = T.engels.levels[3].pc.met[w];
  if (ps && ps[0] !== regels.engelsEd(w)) fout(`engels past ${w}: ${ps[0]} ≠ ${regels.engelsEd(w)}`); else if (ps) regelOk++;
  if (pp && pp[1] !== regels.engelsEd(w)) fout(`engels pp ${w}: ${pp[1]} ≠ ${regels.engelsEd(w)}`); else if (pp) regelOk++;
});
// past simple: één vorm voor alle personen
for (const w in T.engels.levels[2].vervoeg) if (new Set(T.engels.levels[2].vervoeg[w]).size !== 1) fout('past simple ' + w + ' niet gelijk voor alle personen');
// onregelmatig Engels: past simple en voltooid deelwoord moeten passen bij elkaar waar ze gelijk horen te zijn
const ENG_ONR = { go: ['went', 'gone'], see: ['saw', 'seen'], buy: ['bought', 'bought'], eat: ['ate', 'eaten'], have: ['had', 'had'], make: ['made', 'made'],
  take: ['took', 'taken'], come: ['came', 'come'], write: ['wrote', 'written'], drink: ['drank', 'drunk'], think: ['thought', 'thought'], get: ['got', 'got'],
  find: ['found', 'found'], swim: ['swam', 'swum'], do: ['did', 'done'], be: ['was', 'been'], break: ['broke', 'broken'], speak: ['spoke', 'spoken'] };
for (const w in ENG_ONR) {
  const ps = T.engels.levels[2].vervoeg[w], pp = T.engels.levels[3].pc.met[w];
  if (ps && ps[0] !== ENG_ONR[w][0]) fout(`engels past ${w}: ${ps[0]} ≠ ${ENG_ONR[w][0]}`);
  if (pp && pp[1] !== ENG_ONR[w][1]) fout(`engels pp ${w}: ${pp[1]} ≠ ${ENG_ONR[w][1]}`);
}
// hulpwerkwoorden in passé composé / Perfekt / present perfect gelijk aan de vervoeging in level 1
const gelijk = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) fout(m + ': ' + a + ' ≠ ' + b); };
gelijk(T.frans.levels[3].pc.avoir, T.frans.levels[0].vervoeg.avoir, 'frans avoir');
gelijk(T.frans.levels[3].pc['être'], T.frans.levels[0].vervoeg['être'], 'frans être');
gelijk(T.duits.levels[3].pc.haben, T.duits.levels[0].vervoeg.haben, 'duits haben');
gelijk(T.duits.levels[3].pc.sein, T.duits.levels[0].vervoeg.sein, 'duits sein');
gelijk(T.engels.levels[3].pc.have, T.engels.levels[0].vervoeg.have, 'engels have');
// Duits Perfekt: zwakke deelwoorden = ge + stam + t
['machen', 'spielen', 'kaufen', 'lernen'].forEach(w => { const d = T.duits.levels[3].pc.met[w][1]; if (d !== 'ge' + w.slice(0, -2) + 't') fout('duits deelwoord ' + w + ': ' + d); else regelOk++; });
// Frans passé composé: -er → é
for (const w in T.frans.levels[3].pc.met) if (w.endsWith('er') && T.frans.levels[3].pc.met[w][1] !== w.slice(0, -2) + 'é') fout('frans deelwoord ' + w);
// Duits sterke werkwoorden: ich/wir/ihr/sie(mv) regelmatig vanuit de infinitief
for (const w in T.duits.levels[2].vervoeg) {
  const v = T.duits.levels[2].vervoeg[w], s = w.slice(0, -2);
  if (v[0] !== s + 'e' || v[3] !== w || v[5] !== w) fout('duits sterk ' + w + ': ich/wir/sie klopt niet');
  if (v[4] !== s + 't') fout('duits sterk ' + w + ': ihr ' + v[4]);
}

/* ---------- 2. tweede bron: de grammaticalabs ---------- */
const MAP = { frans: 'frans', duits: 'duits', engels: 'engels' };
const ONDERWERP_ALT = {
  frans: { je: ['je', "j'"], tu: ['tu'], il: ['il', 'elle', 'on'], elle: ['elle', 'il', 'on'], nous: ['nous'], vous: ['vous'], ils: ['ils', 'elles'], elles: ['elles', 'ils'] },
  duits: { ich: ['ich'], du: ['du'], er: ['er', 'sie', 'es'], 'sie (ev.)': ['sie', 'er', 'es'], es: ['es', 'er', 'sie'], wir: ['wir'], ihr: ['ihr'], 'sie (mv.)': ['sie'] },
  engels: { I: ['i'], you: ['you'], he: ['he', 'she', 'it'], she: ['she', 'he', 'it'], it: ['it', 'he', 'she'], we: ['we'], they: ['they'] }
};
function corpus(taal) {
  const dir = path.join(ROOT, 'site', MAP[taal], 'grammatica');
  let tekst = '';
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.js')) tekst += '\n' + fs.readFileSync(path.join(dir, f), 'utf8');
  // labnotatie weg: [vorm], <b>…</b>, ___|vorm|
  tekst = tekst.replace(/<[^>]+>/g, '').replace(/[\[\]]/g, '').replace(/’/g, "'").toLowerCase();
  // invulzinnen "Je ___ fatigué.|suis|je" → "je suis fatigué."
  tekst = tekst.replace(/([^'"|\n]*?)___([^|'"\n]*)\|([^|'"\n]+)\|/g, (_, a, b, v) => a + v.split(',')[0] + b + ' ');
  return ' ' + tekst.replace(/\s+/g, ' ') + ' ';
}
const bevestigd = { frans: 0, duits: 0, engels: 0 }, handmatig = [];
let totaal = 0;
for (const taal of Object.keys(T)) {
  const C = corpus(taal);
  const gevonden = (ond, vorm) => ONDERWERP_ALT[taal][ond].some(o => {
    const v = vorm.toLowerCase();
    const zoek = o.endsWith("'") ? o + v : o + ' ' + v;
    return new RegExp('[^a-zäöüßàâçéèêëîïôûù]' + zoek.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[^a-zäöüßàâçéèêëîïôûù]').test(C);
  });
  T[taal].levels.forEach((L, i) => {
    VI.maakItems(taal, i).concat(VI.maakUfo(taal, i)).forEach(it => {
      totaal++;
      if (!it.a.length || it.a.some(a => !a || a !== a.trim())) fout(`${taal} ${it.o} · ${it.w}: lege vorm`);
      if (it.a.some(a => gevonden(it.o, a))) bevestigd[taal]++;
      else handmatig.push(`${taal} L${i + 1}${it.ufo ? ' UFO' : ''}: ${it.o} · ${it.w} → ${it.a.join(' / ')}`);
    });
  });
}

/* ---------- 3. nakijkregels ---------- */
const item = (a) => ({ a });
const verwacht = (taal, invoer, it, ok, extra, m) => {
  const r = VI.vergelijk(invoer, it, taal);
  if (r.ok !== ok) return fout(`nakijken ${m}: ${JSON.stringify(r)}`);
  if (extra === 'accent' && !r.accent) fout(`nakijken ${m}: accent verwacht`);
  if (extra === 'ss' && !r.ss) fout(`nakijken ${m}: ss-melding verwacht`);
};
verwacht('frans', '  Sommes ', item(['sommes']), true, '', 'hoofdletter en spaties');
verwacht('frans', 'nous sommes', item(['sommes']), true, '', 'onderwerp ervoor');
verwacht('frans', "j'ai", item(['ai']), true, '', "j'ai");
verwacht('frans', 'j’ai', item(['ai']), true, '', 'j’ai met krul');
verwacht('frans', 'etes', item(['êtes']), false, 'accent', 'accent ê');
verwacht('frans', 'ecoutez', item(['écoutez']), false, 'accent', 'accent é');
verwacht('frans', 'suis allee', item(['suis allé', 'suis allée']), false, 'accent', 'accent allée');
verwacht('frans', 'suis  allée', item(['suis allé', 'suis allée']), true, '', 'dubbele spatie');
verwacht('frans', 'sont', item(['sommes']), false, '', 'fout blijft fout');
verwacht('duits', 'heisst', item(['heißt']), true, 'ss', 'ss voor ß');
verwacht('duits', 'heißt', item(['heißt']), true, '', 'ß');
verwacht('duits', 'fahrst', item(['fährst']), false, 'accent', 'umlaut vergeten');
verwacht('duits', 'Ich bin gefahren', item(['bin gefahren']), true, '', 'Perfekt met onderwerp');
verwacht('engels', 'Went', item(['went']), true, '', 'Engels hoofdletter');
verwacht('engels', 'she has gone', item(['has gone']), true, '', 'Engels met onderwerp');
verwacht('engels', 'have gone', item(['has gone']), false, '', 'have/has');
// passé composé met être: geslacht
const pc = VI.maakItems('frans', 3);
const zoekPc = (o, w) => pc.find(x => x.o === o && x.w === w).a.join('/');
gelijk(zoekPc('elle', 'aller'), 'est allée', 'elle · aller');
gelijk(zoekPc('ils', 'venir'), 'sont venus', 'ils · venir');
gelijk(zoekPc('je', 'aller'), 'suis allé/suis allée', 'je · aller');
gelijk(zoekPc('elles', 'partir'), 'sont parties', 'elles · partir');
gelijk(zoekPc('il', 'manger'), 'a mangé', 'il · manger');

/* ---------- 4. Kiezen: foute vormen ---------- */
let foutTotaal = 0;
for (const taal of Object.keys(T)) T[taal].levels.forEach((L, i) => VI.maakItems(taal, i).forEach(it => {
  const f = VI.foutVormen(taal, i, it);
  if (f.length < 2) fout(`kiezen ${taal} L${i + 1} ${it.o} · ${it.w}: maar ${f.length} foute vormen`);
  f.forEach(x => { if (VI.vergelijk(x.v, it, taal).ok) fout(`kiezen ${taal} ${it.o} · ${it.w}: "${x.v}" wordt goed gerekend`); });
  foutTotaal += f.length;
}));
// de Engelse tabel voor foute keuzes moet kloppen met de controle hierboven
for (const w in ENG_ONR) if (VI.ENG[w] && JSON.stringify(VI.ENG[w]) !== JSON.stringify(ENG_ONR[w])) fout('ENG-tabel ' + w + ': ' + VI.ENG[w]);
for (const w of REGELMATIG.engelsEd) if (VI.ENG[w] && VI.ENG[w][0] !== regels.engelsEd(w)) fout('ENG-tabel ' + w);
// voorbeelden van typische fouten
const heeft = (taal, i, o, w, v) => { const it = VI.maakItems(taal, i).find(x => x.o === o && x.w === w); if (!VI.foutVormen(taal, i, it).some(x => x.v === v)) fout(`kiezen: ${o} · ${w} mist foute vorm ${v}`); };
heeft('engels', 2, 'I', 'go', 'goed'); heeft('engels', 2, 'I', 'see', 'seen'); heeft('duits', 2, 'er', 'fahren', 'fahrt');
heeft('duits', 2, 'er', 'sprechen', 'sprecht'); heeft('frans', 0, 'nous', 'être', 'sont'); heeft('frans', 3, 'elle', 'aller', 'est allé');
heeft('engels', 3, 'she', 'go', 'has went'); heeft('duits', 3, 'ich', 'fahren', 'habe gefahren');

console.log(`Kiezen: ${foutTotaal} foute vormen gemaakt, geen enkele wordt goed gerekend.`);
console.log(`${totaal} opdrachten (levels + UFO).`);
console.log(`Bevestigd door een vervoegingsregel: ${regelOk} vormen.`);
console.log(`Gevonden in de grammaticalabs (tweede bron): Frans ${bevestigd.frans}, Duits ${bevestigd.duits}, Engels ${bevestigd.engels}.`);
if (process.argv.includes('--lijst')) { console.log('Niet in de labs gevonden (met de hand nagekeken):'); handmatig.forEach(x => console.log('  ' + x)); }
else console.log(`${handmatig.length} opdrachten niet letterlijk in de labs gevonden (met de hand nagekeken; toon met --lijst).`);
if (fouten) { console.error(fouten + ' fout(en).'); process.exit(1); }
console.log('Alles klopt.');
