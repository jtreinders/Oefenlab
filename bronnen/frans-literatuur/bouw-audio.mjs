// Uitspraak van namen en titels in de literatuurtijdlijn, met dezelfde Franse stem als de taallabs (Piper, Siwis).
//   OEFENLAB_PIPER_STEMMEN=<map> node bronnen/frans-literatuur/bouw-audio.mjs     (of --check)
// Nieuw werk in gegevens.js? Zet het achteraan bij zijn stroming en maak alle audio opnieuw: de bestandsnaam volgt de plek in de lijst.
import { existsSync, mkdirSync, readdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STROMINGEN, WERKEN } from '../../site/frans/literatuur/gegevens.js';
const HIER = dirname(fileURLToPath(import.meta.url)), DOEL = join(HIER, '../../site/frans/literatuur/audio'), LIJST = join(HIER, 'audio.json');
const taken = [...STROMINGEN.map(s => [`s-${s.id}`, s.fr.replace(/’/g, "'") + '.']), ...WERKEN.map((w, i) => [`w${i}`, `${w.naam === 'onbekend' ? '' : w.naam + '. '}${w.werk.replace(/’/g, "'")}.`])];
if (process.argv.includes('--check')) {
  const oud = existsSync(LIJST) ? readFileSync(LIJST, 'utf8') : '', mis = taken.filter(([n]) => !existsSync(join(DOEL, n + '.mp3'))), over = readdirSync(DOEL).filter(f => !taken.some(([n]) => n + '.mp3' === f));
  if (oud !== JSON.stringify(taken, null, 1) + '\n' || mis.length || over.length) { console.error('Audio van de literatuurtijdlijn is niet actueel.'); process.exit(1); }
  console.log(`Audio literatuurtijdlijn: ${taken.length} bestanden actueel.`);
} else {
  mkdirSync(DOEL, { recursive: true }); const json = join(tmpdir(), 'franslit-audio.json');
  writeFileSync(json, JSON.stringify(taken.map(([n, t]) => [t, join(DOEL, n + '.mp3')])));
  execFileSync('python3', [join(HIER, '../taallabs/piper-stemmen.py'), join(process.env.OEFENLAB_PIPER_STEMMEN, 'fr_FR-siwis-medium.onnx'), json], { stdio: 'inherit' });
  writeFileSync(LIJST, JSON.stringify(taken, null, 1) + '\n');
}
