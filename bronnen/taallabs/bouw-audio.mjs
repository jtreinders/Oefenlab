// Vereist eSpeak NG en FFmpeg. Gebruik --check voor de controle zonder audiogereedschap.
// Met --alleen=id1,id2 maak je alleen die bestanden opnieuw (de rest blijft byte-gelijk).
// Voorbeelden in het Nederlands, Engels, Frans en Duits krijgen daarnaast Piper-stemmen (audio/<stem>/<id>.mp3), waaruit de leerling per taal kiest.
// Die maak je met --stemmen (vereist pip install piper-tts en de stemmodellen in OEFENLAB_PIPER_STEMMEN, zie README).
// --alleen-stemmen slaat eSpeak over. Zonder --stemmen blijven de stembestanden zoals ze zijn.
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
import { writeFile } from 'node:fs/promises';
const check = process.argv.includes('--check');
const alleenArg = process.argv.find(a => a.startsWith('--alleen='));
const alleen = alleenArg ? new Set(alleenArg.slice(9).split(',')) : null;
// Nadruk op één woord in een zin: SSML, zodat de twee ritmevoorbeelden echt verschillen.
const nadruk = (voor, woord, na) => `<speak>${voor} <emphasis level="strong"><prosody pitch="+40%" rate="75%" volume="+6dB">${woord}</prosody></emphasis> ${na}</speak>`;
const espeak = process.env.OEFENLAB_ESPEAK || 'espeak-ng';
const stemmen = { en:'en-gb', nl:'nl', fr:'fr-fr', de:'de' };
// Piper-stemmen per taal: naam in de keuzelijst → model (rhasspy/piper-voices). De eerste stem per taal is de standaard.
// Licenties (MODEL_CARD): pim, ronnie, nathalie, thorsten, kerstin CC0; cori, alba, siwis CC-BY 4.0; jessica (upmc) CC-BY-SA 4.0.
// '#n' achter een model kiest spreker n in een model met meer sprekers.
export const PIPER = {
  nl: { pim:'nl_NL-pim-medium', ronnie:'nl_NL-ronnie-medium', nathalie:'nl_BE-nathalie-medium' },
  en: { cori:'en_GB-cori-medium', alba:'en_GB-alba-medium' },
  fr: { siwis:'fr_FR-siwis-medium', jessica:'fr_FR-upmc-medium#0' },
  de: { thorsten:'de_DE-thorsten-medium', kerstin:'de_DE-kerstin-medium' }
};
const stemTaal = Object.fromEntries(Object.entries(PIPER).flatMap(([taal,lijst]) => Object.keys(lijst).map(naam => [naam,taal])));
const maakStemmen = process.argv.includes('--stemmen') || process.argv.includes('--alleen-stemmen');
const alleenStemmen = process.argv.includes('--alleen-stemmen');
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
// Alleen voor de eSpeak-versie: uitspraak met de juiste klemtoon, zonder het voorbeeld uit de Piper-stemmen te halen.
const espeakspraak = {
  // Onscheidbaar 'umfahren' (eromheen rijden): klemtoon op -fah-, niet op um-.
  'de-klem-0': 'Ich [[Umf\'A:R@]] die Baustelle.'
};
const bronnen = [
  ['nt2',lessen.flatMap(les => les.kaarten.map(k => [k.id,'nl',k.voorbeeld]))],
  // Ook de tweede reactie van de leerling (-slot) krijgt audio: de leerling kan zijn eigen antwoord laten voorlezen.
  ['gesprek',gesprekken()],
  ['uitspraak',uitspraak()]
];

// Piper leest de spraakbron via eSpeak-fonemen. Waar die de klemtoon verkeerd legt, staat de uitspraak hier expliciet.
const piperspraak = {
  // Onscheidbaar 'umfahren' (eromheen rijden): klemtoon op -fah-, niet op um-.
  'de-klem-0': 'Ich [[ʊmfˈaːrə]] die Baustelle.'
};
// Voorbeelden met een Piper-stem. Voorbeelden met een eigen spraakbron (klemtoon, nadruk) houden de eSpeak-versie.
function metStem(voorbeelden, taal) { return voorbeelden.filter(([id,t]) => PIPER[t] && (!taal || t === taal) && !lesspraak[id]); }
// Stemmen die in dit lab voorkomen: alleen voor talen met voorbeelden.
function labStemmen(voorbeelden) { return Object.keys(stemTaal).filter(naam => metStem(voorbeelden,stemTaal[naam]).length); }
function stemManifest(voorbeelden) {
  const lijst = metStem(voorbeelden);
  return `// Gemaakt door bronnen/taallabs/bouw-audio.mjs. Voorbeelden met een bestand per stem in audio/<stem>/.\n`
    + `export const stemmen = ${JSON.stringify(labStemmen(voorbeelden))};\n`
    + `export const metStem = new Set(${JSON.stringify(lijst.map(([id]) => id))});\n`
    + `// Taal per voorbeeld, voor de stemkeuze per taal.\n`
    + `export const stemtaal = new Map(${JSON.stringify(lijst.map(([id,taal]) => [id,taal]))});\n`;
}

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
    // Stemkeuze: per stem precies de voorbeelden in die taal zonder eigen spraakbron, en een kloppende stemmen.js.
    for (const naam of labStemmen(voorbeelden)) {
      const verwachtStem = metStem(voorbeelden,stemTaal[naam]).map(([id]) => `${id}.mp3`).sort();
      const lijst = (await readdir(join(map,naam)).catch(() => [])).filter(f=>f.endsWith('.mp3')).sort();
      if (JSON.stringify(lijst) !== JSON.stringify(verwachtStem)) throw new Error(`Stembestanden wijken af voor ${lab}/${naam}`);
    }
    const manifest = await readFile(join(map,'stemmen.js'),'utf8').catch(() => '');
    if (manifest !== stemManifest(voorbeelden)) throw new Error(`stemmen.js is niet actueel voor ${lab}`);
  } else if (alleenStemmen) {
    // eSpeak overslaan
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
          const bron = lesspraak[id] || espeakspraak[id] || tekst;
          await run(espeak,['-v',stemmen[taal],'-s','143',...(bron.startsWith('<speak>') ? ['-m'] : []),'-w',wav,bron]);
          await run('ffmpeg',['-loglevel','error','-y','-i',wav,'-ac','1','-b:a','32k',join(map,`${id}.mp3`)]);
        }
      } finally { await rm(temp,{ recursive:true,force:true }); }
    }));
  }
  if (!check && maakStemmen) {
    const modellen = process.env.OEFENLAB_PIPER_STEMMEN;
    if (!modellen) throw new Error('Zet OEFENLAB_PIPER_STEMMEN op de map met de .onnx-stemmodellen');
    for (const naam of labStemmen(voorbeelden)) {
      const model = PIPER[stemTaal[naam]][naam];
      const lijst = metStem(voorbeelden,stemTaal[naam]).filter(([id]) => !alleen || alleen.has(id));
      if (!lijst.length) continue;
      await mkdir(join(map,naam),{ recursive:true });
      const temp = await mkdtemp(join(tmpdir(),'oefenlab-piper-'));
      try {
        const json = join(temp,'lijst.json');
        await writeFile(json,JSON.stringify(lijst.map(([id,,tekst]) => [piperspraak[id] || tekst,join(map,naam,`${id}.mp3`)])));
        const helper = fileURLToPath(new URL('./piper-stemmen.py',import.meta.url));
        const [bestand,spreker] = model.split('#');
        const { stdout } = await run('python3',[helper,join(modellen,`${bestand}.onnx`),json,...(spreker ? [spreker] : [])],{ maxBuffer: 1 << 24 });
        process.stdout.write(`${lab}/${naam}: ${stdout}`);
      } finally { await rm(temp,{ recursive:true,force:true }); }
    }
    await writeFile(join(map,'stemmen.js'),stemManifest(voorbeelden));
  }
  console.log(`${lab}: ${voorbeelden.length} lokale audiovoorbeelden`);
}
