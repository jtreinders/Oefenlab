// Voorleesaudio voor de grammatica- en spellinglabs (taallab.js): per lab elke volledige zin als mp3,
// zodat de leerling na het antwoord de goede zin kan horen.
//
//   OEFENLAB_PIPER_STEMMEN=<map met stemmodellen> node bronnen/taallab/bouw-audio.mjs   # ontbrekende bestanden maken
//   node bronnen/taallab/bouw-audio.mjs --check                                          # alleen controleren
//
// Uitvoer per lab: site/<vak>/<map>/audio/<lab>.js (lijst met sleutels) en audio/<lab>/<sleutel>.mp3.
// De sleutel is een hash van de volledige zin (zinSleutel in gedeeld/taallab-zin.js): de motor maakt dezelfde.
// Een zin die verandert, krijgt dus vanzelf een nieuw bestand. Stemmen: Piper (zie bronnen/taallabs/piper-stemmen.py).
import { readFileSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { maakItem, zinTekst, zinSleutel, spreekTekst } from '../../site/gedeeld/taallab-zin.js';

const HIER = dirname(fileURLToPath(import.meta.url));
const SITE = join(HIER, '../../site');
// Eén stem per taal: de standaardstem van de taallabs (pim, cori, siwis, thorsten; CC0 of CC-BY 4.0).
export const STEM = { nl: 'nl_NL-pim-medium', en: 'en_GB-cori-medium', fr: 'fr_FR-siwis-medium', de: 'de_DE-thorsten-medium' };
const VAKKEN = { engels: ['grammatica', 'en'], frans: ['grammatica', 'fr'], duits: ['grammatica', 'de'], nederlands: ['spelling', 'nl'] };

// De labs staan in LABS in bouw.py: ('vak', 'lab', ...).
function labs() {
  const bron = readFileSync(join(HIER, 'bouw.py'), 'utf8').split('LABS = [')[1].split('\n]')[0];
  return [...bron.matchAll(/^\s*\('(engels|frans|duits|nederlands)', '([^']+)'/gm)].map(m => [m[1], m[2]]);
}

// Alle volledige zinnen van een lab: oefenzinnen, Tatoeba-zinnen en de voorbeelden uit Uitleg.
// Een "zin" met → is een vraag met antwoord (bijvoorbeeld een begrip en zijn betekenis), geen zin om voor te lezen.
export async function zinnen(vak, lab) {
  const map = join(SITE, vak, VAKKEN[vak][0]);
  const d = (await import(join(map, `${lab}.js`))).default;
  const extra = existsSync(join(map, `${lab}.tatoeba.js`)) ? (await import(join(map, `${lab}.tatoeba.js`))).default : null;
  const set = new Set();
  // Hints tussen haakjes, zoals (haben), worden niet voorgelezen.
  const voeg = t => { if (t && !t.includes('→')) set.add(spreekTekst(t)); };
  for (const s of d.stappen) {
    s.zinnen.forEach((z, k) => voeg(zinTekst(maakItem(s, z, k), true)));
    for (const [z] of extra?.[s.id] || []) voeg(zinTekst(maakItem(s, z, 't'), true));
  }
  for (const v of d.uitleg?.voorbeelden || []) voeg(zinTekst(maakItem({ id: 'vb' }, v.zin, 0), true));
  return [...set];
}

const check = process.argv.includes('--check');
// --taal=en,fr: alleen deze talen maken (handig om twee processen naast elkaar te draaien).
// Een gerichte herbouw laat audiobestanden van andere labs ongemoeid.
const alleenLab = process.argv.find(a => a.startsWith('--lab='))?.slice(6);
const selectie = labs().filter(([vak, lab]) => !alleenLab || alleenLab === `${vak}/${lab}`);
if (!selectie.length) {
  console.error(`Onbekend lab: ${alleenLab}`);
  process.exit(1);
}
const alleenTalen = process.argv.find(a => a.startsWith('--taal='))?.slice(7).split(',');
const fouten = [], taken = {};
let totaal = 0;
for (const [vak, lab] of selectie) {
  const [mapnaam, taal] = VAKKEN[vak];
  const audio = join(SITE, vak, mapnaam, 'audio'), labmap = join(audio, lab);
  const lijst = (await zinnen(vak, lab)).map(t => [t, zinSleutel(t)]);
  const sleutels = [...new Set(lijst.map(([, s]) => s))].sort();
  if (sleutels.length !== lijst.length) fouten.push(`${vak}/${lab}: twee zinnen met dezelfde sleutel`);
  totaal += sleutels.length;
  const manifest = `// Gemaakt door bronnen/taallab/bouw-audio.mjs: zinnen van dit lab met een voorleesbestand in audio/${lab}/<sleutel>.mp3.\nexport default ${JSON.stringify(sleutels)};\n`;
  const mpad = join(audio, `${lab}.js`);
  const ontbreekt = lijst.filter(([, s]) => !existsSync(join(labmap, `${s}.mp3`)));
  const oud = existsSync(labmap) ? readdirSync(labmap).filter(f => !sleutels.includes(f.replace(/\.mp3$/, ''))) : [];
  if (check) {
    if (!existsSync(mpad) || readFileSync(mpad, 'utf8') !== manifest) fouten.push(`${vak}/${lab}: audio/${lab}.js is niet actueel`);
    if (ontbreekt.length) fouten.push(`${vak}/${lab}: ${ontbreekt.length} mp3-bestanden ontbreken`);
    if (oud.length) fouten.push(`${vak}/${lab}: ${oud.length} oude mp3-bestanden`);
    continue;
  }
  mkdirSync(labmap, { recursive: true });
  for (const f of oud) rmSync(join(labmap, f));
  writeFileSync(mpad, manifest);
  if (ontbreekt.length && (!alleenTalen || alleenTalen.includes(taal))) (taken[taal] ||= []).push(...ontbreekt.map(([t, s]) => [t, join(labmap, `${s}.mp3`)]));
}

if (check) {
  if (fouten.length) { console.error(fouten.join('\n')); process.exit(1); }
  console.log(`Voorleesaudio taallabs: ${totaal} zinnen, alles actueel.`);
} else {
  const modellen = process.env.OEFENLAB_PIPER_STEMMEN;
  const helper = join(HIER, '../taallabs/piper-stemmen.py');
  for (const [taal, lijst] of Object.entries(taken)) {
    if (!modellen) { console.error('Zet OEFENLAB_PIPER_STEMMEN op de map met de stemmodellen.'); process.exit(1); }
    const json = join(tmpdir(), `taallab-audio-${taal}.json`);
    writeFileSync(json, JSON.stringify(lijst));
    console.log(`${taal}: ${lijst.length} zinnen maken met ${STEM[taal]} …`);
    execFileSync('python3', [helper, join(modellen, `${STEM[taal]}.onnx`), json], { stdio: 'inherit' });
  }
  if (fouten.length) console.error(fouten.join('\n'));
  console.log(`Voorleesaudio taallabs: ${totaal} zinnen.`);
}
