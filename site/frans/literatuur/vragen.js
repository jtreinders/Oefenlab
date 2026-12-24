// Vragen voor de literatuurtijdlijn, los van de pagina zodat ze te testen zijn (bronnen/frans-literatuur/vragen.test.mjs).
import { STROMINGEN, GEBEURTENISSEN, WERKEN } from './gegevens.js';
export const ROUND_LEN = 10, MASTER = 8, SUPPORT = ['full', 'medium', 'none'];
export const schud = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const S = Object.fromEntries(STROMINGEN.map(s => [s.id, s]));
const periode = s => `${s.van}–${s.id === 'he' ? 'nu' : s.tot}`, IDS = STROMINGEN.map(s => s.id);
// Drie foute stromingen, liefst uit de buurt in de tijd; nooit een stroming die ook goed kan zijn.
function afleiders(goed, ook) {
  const i = IDS.indexOf(goed), pool = IDS.filter(x => x !== goed && !ook.includes(x));
  const dichtbij = pool.filter(x => Math.abs(IDS.indexOf(x) - i) <= 4), rest = pool.filter(x => !dichtbij.includes(x));
  return [...schud(dichtbij), ...schud(rest)].slice(0, 3);
}
const kies = (lijst, sleutel, gehad) => { const vers = lijst.filter(x => !gehad.has(sleutel(x))); const x = schud(vers.length ? vers : lijst)[0]; gehad.add(sleutel(x)); return x; };
const tijdHint = s => `Zoek een stroming uit de periode ${periode(s)}.`;
const MAAK = {
  kenmerk(gehad) {
    const [s, k] = kies(STROMINGEN.flatMap(s => s.kenmerken.map(k => [s, k])), x => x[1][0], gehad);
    return { type: 'kenmerk', vraag: 'Bij welke stroming past dit kenmerk het best?', groot: k[0], antwoord: s.id, opties: schud([s.id, ...afleiders(s.id, k[1])]), hintTekst: tijdHint(s), uitleg: `Het antwoord is <b>${s.naam}</b> (${periode(s)}). ${s.kern}`, samen: `${k[0]} → ${s.naam}`, beeld: s.id };
  },
  gebeurtenis(gehad) {
    const g = kies(GEBEURTENISSEN, x => x[2], gehad), s = S[g[3]];
    return { type: 'gebeurtenis', vraag: 'Welke stroming of periode hoort bij de tijd van deze gebeurtenis?', groot: `${g[2]} (${g[1]})`, antwoord: s.id, opties: schud([s.id, ...afleiders(s.id, g[4])]), hintTekst: `Let op dit kenmerk: ${s.kenmerken[0][0]}`, uitleg: `<b>${s.naam}</b> loopt van ${s.van} tot ${s.id === 'he' ? 'nu' : s.tot}. ${s.kern}`, samen: `${g[2]} (${g[1]}) → ${s.naam}`, beeld: s.id };
  },
  werk(gehad) {
    const w = kies(WERKEN, x => x.werk, gehad), s = S[w.s], i = WERKEN.indexOf(w), wie = w.naam === 'onbekend' ? 'schrijver onbekend' : w.naam;
    const audio = { audio: `w${i}`, audioWat: w.werk };
    if (w.naam !== 'onbekend' && Math.random() < .5) {
      const anders = schud(WERKEN.filter(x => x.naam !== 'onbekend' && x !== w)).slice(0, 3).map(x => x.naam);
      return { type: 'schrijver', vraag: 'Wie schreef dit werk?', groot: `<i lang="fr">${w.werk}</i> (${w.jaar})`, antwoord: w.naam, opties: schud([w.naam, ...anders]), hintTekst: `Het is een schrijver uit deze stroming: ${s.naam.toLowerCase()}.`, uitleg: `<b><span lang="fr">${w.naam}</span></b> schreef dit in ${w.jaar}. ${w.over}`, samen: `${w.werk} → ${w.naam}`, beeld: s.id, ...audio };
    }
    return { type: 'werk', vraag: 'Bij welke stroming of periode hoort dit werk?', groot: `<i lang="fr">${w.werk}</i><br><span lang="fr">${wie}</span>`, antwoord: s.id, opties: schud([s.id, ...afleiders(s.id, w.ook)]), hintTekst: `Het is van ${w.jaar}. ${w.over}`, uitleg: `Het antwoord is <b>${s.naam}</b> (${periode(s)}). ${w.over}`, samen: `${w.werk} (${wie}) → ${s.naam}`, beeld: s.id, ...audio };
  },
  volgorde(gehad) {
    let rij; do { rij = []; for (const s of schud(STROMINGEN)) if (rij.length < 4 && rij.every(r => r.tot <= s.van || s.tot <= r.van)) rij.push(s); rij.sort((a, b) => a.van - b.van); } while (rij.length < 4 || (gehad.has(rij.map(s => s.id).join()) && gehad.size < 40));
    const ids = rij.map(s => s.id); gehad.add(ids.join());
    let opties; do opties = schud(ids); while (opties.join() === ids.join());
    return { type: 'volgorde', vraag: 'Zet op volgorde.', groot: 'Klik de oudste stroming het eerst aan.', antwoord: ids.join(), opties, hintTekst: `De oudste is ${rij[0].naam}.`, uitleg: `De volgorde is: ${rij.map(s => `${s.naam} (${periode(s)})`).join(', ')}.`, samen: rij.map(s => s.naam).join(' → '), beeld: ids[0] };
  }
};
export function maakVraag(soort, gehad = new Set()) { return MAAK[soort === 'mix' ? schud(Object.keys(MAAK))[0] : soort](gehad); }
