// Vereist eSpeak NG en FFmpeg. Gebruik --check voor de controle zonder audiogereedschap.
// Met --alleen=id1,id2 maak je alleen die bestanden opnieuw (de rest blijft byte-gelijk).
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
const alleenArg = process.argv.find(a => a.startsWith('--alleen='));
const alleen = alleenArg ? new Set(alleenArg.slice(9).split(',')) : null;
// Nadruk op één woord in een zin: SSML, zodat de twee ritmevoorbeelden echt verschillen.
const nadruk = (voor, woord, na) => `<speak>${voor} <emphasis level="strong"><prosody pitch="+40%" rate="75%" volume="+6dB">${woord}</prosody></emphasis> ${na}</speak>`;
const espeak = process.env.OEFENLAB_ESPEAK || 'espeak-ng';
const stemmen = { en:'en-gb', nl:'nl', fr:'fr-fr', de:'de' };
const lesspraak = {
  // Bij dit homograafpaar moet de klemtoon expliciet in de spraakbron staan.
  'nl-klem-0': "[[v'O:rkom@n]]",
  'nl-klem-1': "[[vo:rk'om@n]]",
  // Zinsritme: dezelfde zin met nadruk op een ander woord.
  'nl-ritme-0': nadruk('Ik wil','morgen','fietsen.'),
  'nl-ritme-1': nadruk('Ik wil morgen','fietsen.',''),
  'de-ritme-0': nadruk('Wir fahren morgen nach','Bonn.',''),
  'de-ritme-1': nadruk('Wir fahren','morgen','nach Bonn.')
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
    // Een paar (…-0 en …-1) moet hoorbaar verschillen: twee byte-gelijke bestanden zijn een fout.
    if (lab === 'uitspraak') {
      for (const bestand of werkelijk.filter(f => f.endsWith('-0.mp3'))) {
        const tweede = bestand.replace(/-0\.mp3$/,'-1.mp3');
        if (!werkelijk.includes(tweede)) continue;
        const [a,b] = await Promise.all([readFile(join(map,bestand)),readFile(join(map,tweede))]);
        if (a.equals(b)) throw new Error(`Gelijke audio in een paar: ${lab}/${bestand} en ${tweede}`);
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
          if (alleen && !alleen.has(id)) continue;
          const bron = lesspraak[id] || tekst;
          await run(espeak,['-v',stemmen[taal],'-s','143',...(bron.startsWith('<speak>') ? ['-m'] : []),'-w',wav,bron]);
          await run('ffmpeg',['-loglevel','error','-y','-i',wav,'-ac','1','-b:a','32k',join(map,`${id}.mp3`)]);
        }
      } finally { await rm(temp,{ recursive:true,force:true }); }
    }));
  }
  console.log(`${lab}: ${voorbeelden.length} lokale audiovoorbeelden`);
}
