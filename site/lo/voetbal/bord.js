// Borden voor Voetbal: de gedeelde bordhulp plus de buitenspellijn.
import {bordVoor as basis, maakExtraVoor} from '../sportbord.js';
import {VELD, buitenspel} from './regels.js';

export const bordVoor = bord => basis('voetbal', bord);

export const extraVoor = maakExtraVoor({grens: 3, hook(bord, actors, toon, extra) {
  if (!bord.buitenspel || !toon) return;
  const b = buitenspel(actors, 'A', bord.buitenspel);
  if (b.lijn > VELD.lengte / 2) extra.lijnen.push({x: b.lijn / VELD.lengte, label: 'buitenspellijn'});
  extra.spelerMarks = {...(extra.spelerMarks || {}), ...Object.fromEntries(Object.entries(b.spelers).filter(([, s]) => s.positie).map(([id]) => [id, 'fout']))};
  extra.nadruk.push(bord.buitenspel);
}});
