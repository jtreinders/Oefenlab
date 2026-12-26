// Uitspraak van de begrippen en de teksten, met dezelfde Franse stem als de taallabs (Piper, Siwis).
//   OEFENLAB_PIPER_STEMMEN=<map> node bronnen/literaire-begrippen/bouw-audio.mjs     (of --check)
// Begrip of tekst gewijzigd? Maak de audio opnieuw.
import { existsSync, mkdirSync, readdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BEGRIPPEN, TEKSTEN } from '../../site/frans/literaire-begrippen/inhoud.js';
const HIER = dirname(fileURLToPath(import.meta.url)), DOEL = join(HIER, '../../site/frans/literaire-begrippen/audio'), LIJST = join(HIER, 'audio.json');
const taken = [...BEGRIPPEN.map(b => [`b-${b.id}`, b.fr.replace(/’/g, "'") + '.']), ...Object.entries(TEKSTEN).map(([id, t]) => [`t-${id}`, t.regels.join(' ').replace(/’/g, "'")])];
if (process.argv.includes('--check')) {
  const oud = existsSync(LIJST) ? readFileSync(LIJST, 'utf8') : '', mis = taken.filter(([n]) => !existsSync(join(DOEL, n + '.mp3'))), over = readdirSync(DOEL).filter(f => !taken.some(([n]) => n + '.mp3' === f));
  if (oud !== JSON.stringify(taken, null, 1) + '\n' || mis.length || over.length) { console.error('Audio van de literaire begrippen is niet actueel.'); process.exit(1); }
  console.log(`Audio literaire begrippen: ${taken.length} bestanden actueel.`);
} else {
  mkdirSync(DOEL, { recursive: true }); const json = join(tmpdir(), 'fransbegrip-audio.json');
  writeFileSync(json, JSON.stringify(taken.map(([n, t]) => [t, join(DOEL, n + '.mp3')])));
  execFileSync('python3', [join(HIER, '../taallabs/piper-stemmen.py'), join(process.env.OEFENLAB_PIPER_STEMMEN, 'fr_FR-siwis-medium.onnx'), json], { stdio: 'inherit' });
  writeFileSync(LIJST, JSON.stringify(taken, null, 1) + '\n');
}
