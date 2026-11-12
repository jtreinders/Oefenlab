// node bronnen/taallab/controleer-zinnen.mjs
// Controleert alle taallabs: per stap 30 unieke zinnen, een bestaande regel, één gat (of twee bij tweedelige antwoorden),
// kloppende keuzes, en per lab of het antwoord bij de regel en het werkwoord past (vervoegingstabellen hieronder).
import { readdirSync } from 'node:fs';
const SITE = new URL('../../site/', import.meta.url);
let fout = 0, totaal = 0; const zeg = t => { console.log('FOUT', t); fout++; };
const tabel = (vormen, volgorde) => Object.fromEntries(volgorde.map((p, i) => [p, vormen.split(' ')[i]]));
const FR = ['je', 'tu', 'il', 'nous', 'vous', 'ils'], DE = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
const fr = v => tabel(v, FR), de = v => tabel(v, DE);
const klinkerFr = w => /^[aeiouhéèêâîôûœ]/i.test(w);
const STERK = { fahren: 'fährst fährt', schlafen: 'schläfst schläft', tragen: 'trägst trägt', waschen: 'wäschst wäscht', fallen: 'fällst fällt', laufen: 'läufst läuft', essen: 'isst isst', geben: 'gibst gibt', nehmen: 'nimmst nimmt', sprechen: 'sprichst spricht', helfen: 'hilfst hilft', treffen: 'triffst trifft', vergessen: 'vergisst vergisst', werfen: 'wirfst wirft', lesen: 'liest liest', sehen: 'siehst sieht' };
const STERKREGEL = { fahren: 'a', schlafen: 'a', tragen: 'a', waschen: 'a', fallen: 'a', laufen: 'au', essen: 'ei', geben: 'ei', nehmen: 'ei', sprechen: 'ei', helfen: 'ei', treffen: 'ei', vergessen: 'ei', werfen: 'ei', lesen: 'eie', sehen: 'eie' };
const MODAAL = { können: de('kann kannst kann können könnt können'), müssen: de('muss musst muss müssen müsst müssen'), wollen: de('will willst will wollen wollt wollen'), dürfen: de('darf darfst darf dürfen dürft dürfen'), sollen: de('soll sollst soll sollen sollt sollen') };
const inf = zin => (zin.match(/\(([^)]+)\)/) || [])[1];

// Per lab: geeft het verwachte antwoord (of undefined als er niets te controleren is).
const VERWACHT = {
  'engels/to-be': (z, r) => ({ i: 'am', ev: 'is', mv: 'are' })[r],
  'engels/a-an': (z, r) => r.endsWith('an') ? 'an' : 'a',
  'frans/lidwoorden': (z, r, s) => s.id === 'kies' ? { m: 'le', v: 'la', kl: "l'", mv: 'les' }[r] : { m: 'un', v: 'une', mv: 'des' }[r],
  'frans/etre': (z, r) => fr('suis es est sommes êtes sont')[r],
  'frans/avoir': (z, r) => fr('ai as a avons avez ont')[r],
  'frans/werkwoorden-er': (z, r, s) => s.id === 'vul' ? inf(z).slice(0, -2) + fr('e es e ons ez ent')[r] : undefined,
  'frans/aller-faire': (z, r) => (inf(z) === 'aller' ? fr('vais vas va allons allez vont') : fr('fais fais fait faisons faites font'))[r],
  'frans/ontkenning': (z, r, s) => s.id === 'kies' ? (klinkerFr(z.split('___ ')[1]) ? "n'" : 'ne') : (klinkerFr(inf(z)) ? `n'${inf(z)} pas` : `ne ${inf(z)} pas`),
  'frans/futur-proche': (z, r, s) => s.id === 'klik' ? undefined : fr('vais vas va allons allez vont')[r] + (s.id === 'vul' ? ' ' + inf(z) : ''),
  'frans/bijvoeglijk-naamwoord': (z, r, s) => { if (s.id === 'klik') return undefined; const b = inf(z); if (r === 'gelijk') return b.endsWith('e') ? b : '(gelijk past niet)'; return b.endsWith('e') ? '(eindigt op -e)' : b + { m: '', v: 'e', mmv: 's', vmv: 'es' }[r]; },
  'frans/bezittelijk': (z, r, s) => { if (s.id === 'klik') return undefined; const c = z.match(/\((mijn|jouw|zijn|haar|onze|jullie|hun)\)/)[1], T = { mijn: ['mon', 'ma', 'mes'], jouw: ['ton', 'ta', 'tes'], zijn: ['son', 'sa', 'ses'], haar: ['son', 'sa', 'ses'], onze: ['notre', 'notre', 'nos'], jullie: ['votre', 'votre', 'vos'], hun: ['leur', 'leur', 'leurs'] }[c]; const lang = ['onze', 'jullie', 'hun'].includes(c); if (lang !== (r === 'ev' || (lang && r === 'mv'))) return '(regel past niet bij het woord)'; return { m: T[0], kl: T[0], v: T[1], ev: T[0], mv: T[2] }[r]; },
  'frans/meervoud': (z, r, s) => { if (s.id !== 'vul') return undefined; const b = inf(z); return r === 's' ? b + 's' : r === 'x' ? (/(eau|eu)$/.test(b) ? b + 'x' : '(geen -eau/-eu)') : r === 'aux' ? (b.endsWith('al') ? b.slice(0, -2) + 'aux' : '(geen -al)') : (/[sxz]$/.test(b) ? b : '(eindigt niet op s/x/z)'); },
  'frans/passe-compose-avoir': (z, r, s) => { if (s.id === 'klik') return undefined; if (s.id === 'kies') return fr('ai as a avons avez ont')[r]; const v = inf(z), O = { faire: 'fait', prendre: 'pris', voir: 'vu', avoir: 'eu', 'être': 'été', boire: 'bu', lire: 'lu', mettre: 'mis', dire: 'dit', 'écrire': 'écrit' }; return O[v] ? (r === 'onr' ? O[v] : '(onregelmatig)') : v.endsWith('er') ? (r === 'er' ? v.slice(0, -2) + 'é' : '(regel er)') : (r === 'ir' ? v.slice(0, -1) : '(regel ir)'); },
  'frans/passe-compose-etre': (z, r, s) => { if (s.id === 'klik') return undefined; const P = { aller: 'allé', venir: 'venu', arriver: 'arrivé', partir: 'parti', entrer: 'entré', sortir: 'sorti', monter: 'monté', descendre: 'descendu', rester: 'resté', tomber: 'tombé', rentrer: 'rentré', retourner: 'retourné' }; return P[inf(z)] + { m: '', v: 'e', mmv: 's', vmv: 'es' }[r]; },
  'frans/delend-lidwoord': (z, r, s) => s.id === 'klik' ? undefined : { m: 'du', v: 'de la', kl: "de l'", mv: 'des' }[r],
  'frans/a-de-lidwoord': (z, r, s) => s.id === 'klik' ? undefined : s.id === 'kies' ? { m: 'au', v: 'à la', kl: "à l'", mv: 'aux' }[r] : { m: 'du', v: 'de la', kl: "de l'", mv: 'des' }[r],
  'frans/wederkerend': (z, r, s) => { if (s.id === 'klik') return undefined; const pr = fr('me te se nous vous se')[r]; if (s.id === 'kies') return pr; const v = inf(z).replace(/^s(e |')/, ''), vorm = v.slice(0, -2) + fr('e es e ons ez ent')[r]; return (klinkerFr(v) && pr.length === 2 ? pr[0] + "'" : pr + ' ') + vorm; },
  'duits/lidwoorden': (z, r, s) => s.id === 'kies' ? { m: 'der', v: 'die', o: 'das', mv: 'die' }[r] : { m: 'ein', v: 'eine', o: 'ein' }[r],
  'duits/sein-haben': (z, r) => (inf(z) === 'sein' ? de('bin bist ist sind seid sind') : de('habe hast hat haben habt haben'))[r],
  'duits/praesens': (z, r, s) => { if (s.id !== 'vul') return undefined; const st = inf(z).slice(0, -2), p = r.split('_')[0], e = /[td]$/.test(st) && ['du', 'er', 'ihr'].includes(p); if (e !== r.endsWith('_e')) return '(regel -e klopt niet)'; return st + (e ? 'e' : '') + de('e st t en t en')[p]; },
  'duits/sterke-werkwoorden': (z, r, s, a) => { if (s.id !== 'vul') return undefined; const v = inf(z), [du, er] = STERK[v].split(' '); if (r === 'geen') return [v.slice(0, -2) + 'e', v, v.slice(0, -2) + 't'].includes(a) ? a : '(geen wissel verwacht)'; if (r !== STERKREGEL[v]) return '(regel past niet bij werkwoord)'; return /^Du /.test(z) ? du : er; },
  'duits/modale-werkwoorden': (z, r, s) => s.id === 'klik' ? undefined : MODAAL[inf(z)][r],
  'duits/scheidbare-werkwoorden': (z, r, s, a) => { if (s.id === 'klik') return undefined; const v = inf(z), voor = a.split('+').pop(); return v.startsWith(voor) ? a : '(voorvoegsel past niet)'; }
};

for (const vak of ['engels', 'frans', 'duits']) for (const f of readdirSync(new URL(`${vak}/grammatica/`, SITE)).filter(n => n.endsWith('.js'))) {
  const id = `${vak}/${f.slice(0, -3)}`, L = (await import(new URL(`${vak}/grammatica/${f}`, SITE))).default;
  for (const veld of ['wat', 'stappen', 'letop', 'voorbeelden']) if (!L.uitleg?.[veld]?.length) zeg(`${id}: uitleg.${veld} ontbreekt`);
  if (L.stappen.length !== 3 || L.stappen.some(s => !['klik', 'kies', 'vul', 'orden'].includes(s.vorm)) || new Set(L.stappen.map(s => s.id)).size !== 3) zeg(`${id}: stappen`);
  for (const s of L.stappen) {
    if (s.zinnen.length < 20) zeg(`${id}/${s.id}: ${s.zinnen.length} zinnen (minstens 20)`);
    if (new Set(s.zinnen).size !== s.zinnen.length) zeg(`${id}/${s.id}: dubbele zin`);
    for (const z of s.zinnen) {
      totaal++;
      const [zin, a, r, o] = z.split('|');
      if (!L.regels[r]) zeg(`${id}/${s.id}: regel '${r}' in: ${z}`);
      if (/\s[?!.,]/.test(zin) || /  /.test(zin)) zeg(`${id}: spatie voor leesteken of dubbele spatie: ${z}`);
      if (s.vorm === 'klik') { if (!zin.includes('[') || a) zeg(`${id}: klik ${z}`); continue; }
      if (s.vorm === 'orden') { if (zin.split(' ').length < 3 || zin.includes('___') || zin.includes('[')) zeg(`${id}: orden ${z}`); for (const alt of (a ? a.split('/') : [])) if (alt.trim().split(' ').sort().join() !== zin.split(' ').sort().join()) zeg(`${id}: andere volgorde gebruikt andere woorden: ${z}`); continue; }
      const gaten = (zin.match(/___/g) || []).length, delen = (a || '').split('/')[0].split('+').length;
      if (!a || gaten !== delen) zeg(`${id}: gaten ${z}`);
      const op = o ? o.split(',') : s.opties;
      if (s.vorm === 'kies' && (!op || !op.includes(a) || new Set(op).size !== op.length)) zeg(`${id}: keuzes ${z}`);
      if (['frans/delend-lidwoord', 'frans/a-de-lidwoord', 'frans/lidwoorden'].includes(id)) { const m = (zin.match(/\((m|v|mv)\)/) || [])[1], na = zin.split('___ ')[1] || ''; if (m && ((m === 'mv') !== (r === 'mv') || (!(id === 'frans/lidwoorden' && s.id === 'vul') && (r === 'kl') !== (m !== 'mv' && klinkerFr(na))) || (r === 'm' && m !== 'm') || (r === 'v' && m !== 'v'))) zeg(`${id}: (m)/(v)/(mv) past niet bij regel of beginletter: ${z}`); }
      const verw = VERWACHT[id]?.(zin, r, s, a);
      if (verw !== undefined && verw !== a) zeg(`${id}/${s.id}: verwacht '${verw}', staat '${a}': ${z}`);
    }
  }
}
// Engels present simple: -s, -es, -ies of geen uitgang
{
  const L = (await import(new URL('engels/grammatica/present-simple-s.js', SITE))).default;
  for (const s of L.stappen.filter(x => x.vorm !== 'klik')) for (const z of s.zinnen) { const [, a, r] = z.split('|');
    if ((r === 'geen') === /s$/.test(a) && a !== 'miss') zeg(`present simple: ${z}`); if (r === 'es' && !a.endsWith('es')) zeg(`present simple -es: ${z}`); if (r === 'ies' && !a.endsWith('ies')) zeg(`present simple -ies: ${z}`); }
}
console.log(fout ? `${fout} fouten` : `Zinnen in orde (${totaal})`);
process.exit(fout ? 1 : 0);
