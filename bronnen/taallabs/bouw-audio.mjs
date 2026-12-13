// Vereist eSpeak NG en FFmpeg. Gebruik --check voor de controle zonder audiogereedschap.
import { mkdir, mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lessen } from '../../site/nederlands/taallabs/nt2/lessen.mjs';
import { audioLijst as gesprekken } from '../../site/nederlands/taallabs/gesprek/situaties.mjs';
import { audioLijst as uitspraak } from '../../site/nederlands/taallabs/uitspraak/voorbeelden.mjs';

const run = promisify(execFile);
const check = process.argv.includes('--check');
const espeak = process.env.OEFENLAB_ESPEAK || 'espeak-ng';
const stemmen = { en:'en-gb', nl:'nl', fr:'fr-fr', de:'de' };
const lesspraak = {
  // Bij dit homograafpaar moet de klemtoon expliciet in de spraakbron staan.
  'nl-klem-0': "[[v'O:rkom@n]]",
  'nl-klem-1': "[[vo:rk'om@n]]"
};
const bronnen = [
  ['nt2',lessen.flatMap(les => les.kaarten.map(k => [k.id,'nl',k.voorbeeld]))],
  ['gesprek',gesprekken().filter(([id]) => !id.endsWith('-slot'))],
  ['uitspraak',uitspraak()]
];

for (const [lab, voorbeelden] of bronnen) {
  const map = fileURLToPath(new URL(`../../site/nederlands/taallabs/${lab}/audio/`,import.meta.url));
  if (check) {
    const verwacht = voorbeelden.map(([id]) => `${id}.mp3`).sort();
    const werkelijk = (await readdir(map)).filter(f=>f.endsWith('.mp3')).sort();
    if (JSON.stringify(verwacht) !== JSON.stringify(werkelijk)) throw new Error(`Bestandslijst wijkt af voor ${lab}`);
    for (const bestand of werkelijk) {
      const buf = await readFile(join(map,bestand));
      if (buf.length < 400 || !(buf.subarray(0,3).toString() === 'ID3' || buf[0] === 255)) {
        throw new Error(`Ongeldige audio: ${lab}/${bestand}`);
      }
    }
  } else {
    await mkdir(map,{ recursive:true });
    let cursor = 0;
    await Promise.all(Array.from({ length: 5 }, async () => {
      const temp = await mkdtemp(join(tmpdir(),'oefenlab-taal-'));
      const wav = join(temp,'spraak.wav');
      try {
        while (cursor < voorbeelden.length) {
          const [id,taal,tekst] = voorbeelden[cursor++];
          await run(espeak,['-v',stemmen[taal],'-s','143','-w',wav,lesspraak[id] || tekst]);
          await run('ffmpeg',['-loglevel','error','-y','-i',wav,'-ac','1','-b:a','32k',join(map,`${id}.mp3`)]);
        }
      } finally { await rm(temp,{ recursive:true,force:true }); }
    }));
  }
  console.log(`${lab}: ${voorbeelden.length} lokale audiovoorbeelden`);
}
