// Borden voor Volleybal: de gedeelde bordhulp plus de opstellingsfout.
import {bordVoor as basis, maakExtraVoor} from '../sportbord.js';
import {opstellingsfouten} from './regels.js';

export const SPELER_MARGE = 1; // de opslaggever staat achter de achterlijn
export const bordVoor = bord => basis('volleybal', bord, 2, SPELER_MARGE);

export const extraVoor = maakExtraVoor({grens: 1, hook(bord, actors, toon, extra) {
  if (!bord.fouten || !toon) return;
  const f = opstellingsfouten(actors, 'A', bord.rotA || 0);
  extra.spelerMarks = {...(extra.spelerMarks || {}), ...Object.fromEntries(f.flatMap(x => x.spelers).map(id => [id, 'fout']))};
}});
