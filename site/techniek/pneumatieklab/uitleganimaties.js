/* Animaties bij de hulpknoppen van Perslucht en pneumatiek (issue #2276, ronde 11): een fietspomp met je duim erop, het lezen van een
   ventielsymbool, een smal gat naast een deur, en de lucht die een zuignap vastdrukt. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, f1, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';

/** Vaste, verspreide plekken voor de deeltjes (0 tot 1). */
const PLEK = Array.from({ length: 16 }, (_, i) => [(i * .7549 + .5) % 1, (i * .5698 + .5) % 1]);
export const LENGTE = [210, 95];
export const fietspomp = maak({
  duur: 18000, hoogte: 178, naam: 'Een fietspomp met een duim op de opening. De zuiger gaat naar binnen en dezelfde deeltjes komen dichter op elkaar.',
  teksten: [
    'Je houdt je duim op de opening van een fietspomp. De lucht kan er niet uit.',
    'Je duwt de zuiger naar binnen. Er zijn nog evenveel deeltjes, maar ze hebben minder ruimte.',
    'De deeltjes botsen vaker tegen de wand en tegen je duim. Dat voel je: de druk is hoger.',
    'Voel daarna aan de pomp: hij is warm. Je duwt energie in de lucht, en de deeltjes gaan sneller.'
  ],
  teken(p, k) {
    const L = LENGTE[0] + (LENGTE[1] - LENGTE[0]) * k(1), rechts = 300, links = rechts - L, warm = k(3), v = 3 + 3 * warm;
    let s = vlak(rechts - 222, 50, 222, 70, warm > .5 ? '#fde4c8' : '#fff', 3, INKT, 4) + lijn(links - 70, 85, links - 8, 85, VAK, 9) + lijn(links - 70, 62, links - 70, 108, VAK, 9) + vlak(links - 10, 53, 10, 64, VAK, 1);
    PLEK.forEach(([a, b], i) => { s += `<circle data-deeltje cx="${f1(links + 10 + a * (L - 20) + v * Math.sin(p * 14 + i * 2))}" cy="${f1(62 + b * 46 + v * Math.cos(p * 17 + i))}" r="5" fill="${warm > .5 ? TWEE : WATER}" stroke="${INKT}" stroke-width="1.5"/>`; });
    s += `<path d="M302 70h26q18 0 18 15t-18 15h-26z" fill="#e0ac85" stroke="${INKT}" stroke-width="2"/>` + tekst(330, 122, 'duim', { b: 1 });
    if (k(2) > 0) s += `<g opacity="${f1(k(2))}">` + pijl(rechts - 34, 85, 30, 0, DONKER, 5) + tekst(rechts - 20, 38, 'druk hoger', { b: 1, k: DONKER }) + '</g>';
    if (warm > .5) s += tekst(150, 150, 'warm', { b: 1, k: DONKER });
    return s;
  }
});

/** Een 4/2-ventiel: dat zit niet in het lab, dus dit verklapt geen vraag. */
export const symbool = maak({
  duur: 20000, hoogte: 220, naam: 'Een symbool met twee vakken schuift langs vier leidingen die blijven staan.',
  teksten: [
    'Dit ventiel heeft 4 poorten en 2 standen. Elk vak is één stand.',
    'Kijk alleen naar het vak dat tegen de leidingen staat. Hier gaat de lucht van 1 naar 4.',
    'Schakelt het ventiel, dan schuif je de vakken in gedachten op. De leidingen blijven staan.',
    'Nu staat het andere vak ervoor. De lucht gaat van 1 naar 2.'
  ],
  teken(p, k) {
    const dx = 90 * k(2), kruis = 45 + dx, recht = 135 + dx, y = 68, h = 84, a = 160, b = 200, isRecht = dx < 45, stil = p > .5 && (dx === 0 || dx === 90);
    const vak = (x, actief) => vlak(x, y, 90, h, stil && actief ? '#e3f2fa' : '#fff', 0, INKT, 3);
    let s = vak(kruis, !isRecht) + vak(recht, isRecht);
    const pd = (x1, y1, x2, y2, k1) => pijl(x1, y1, x2 - x1, y2 - y1, k1, 4), aan = actief => stil && actief ? '#146481' : INKT;
    s += pd(recht + 25, y + h - 5, recht + 25, y + 6, aan(isRecht)) + pd(recht + 65, y + 6, recht + 65, y + h - 6, INKT);
    s += pd(kruis + 25, y + h - 5, kruis + 65, y + 6, aan(!isRecht)) + pd(kruis + 25, y + 6, kruis + 65, y + h - 6, INKT);
    for (const [x, boven, naam] of [[a, 1, '4'], [b, 1, '2'], [a, 0, '1'], [b, 0, '3']]) {
      const lucht = stil && (naam === '1' || naam === (isRecht ? '4' : '2'));
      s += lijn(x, boven ? y - 2 : y + h + 2, x, boven ? y - 26 : y + h + 26, lucht ? '#146481' : VAK, lucht ? 7 : 4) + tekst(x, boven ? y - 34 : y + h + 44, naam, { b: 1, s: 17 });
    }
    return s + tekst(146, 192, 'lucht erin →', { a: 'end' });
  }
});

export const deur = maak({
  duur: 18000, hoogte: 206, naam: 'Een muur met een smal gat en een brede deur die maar één kant op draait. Lucht komt eerst van links en daarna van rechts.',
  teksten: [
    'Boven zit een smal gat dat altijd open is. Onder zit een brede deur. Die kan maar één kant op draaien.',
    'De lucht komt van links en duwt de deur dicht. Alles moet door het smalle gat. Dat gaat langzaam.',
    'De lucht komt van rechts en duwt de deur open. Nu kan er veel tegelijk door. Dat gaat snel.'
  ],
  teken(p, k) {
    const x = 180, open = k(2), a = open * 75 * Math.PI / 180, heen = k(1) * (1 - k(2)), stip = (cx, cy) => rond(cx, cy, 4.5, WATER, INKT, 1.2);
    let s = vlak(8, 16, 344, 164, '#fff', 0, INKT, 3) + vlak(x - 5, 16, 10, 24, VAK, 0) + vlak(x - 5, 56, 10, 42, VAK, 0) + vlak(x - 5, 168, 10, 12, VAK, 0);
    if (heen > 0) {
      s += `<g opacity="${f1(heen)}">`;
      for (let i = 0; i < 9; i++) { const f = (i / 9 + p * .7) % 1, u = Math.min(1, f / .6), y0 = 48 + ((i * 47) % 116); s += f < .6 ? stip(20 + 150 * u, y0 + (48 - y0) * u * u) : stip(170 + (f - .6) / .4 * 165, 48); }
      s += pijl(118, 150, 44, 0, DONKER, 5) + '</g>';
    }
    if (open > 0) {
      s += `<g opacity="${f1(open)}">`;
      for (let i = 0; i < 24; i++) { const f = (i / 24 + p * 1.1) % 1; s += stip(342 - 324 * f, 121 + (i % 4) * 11); }
      for (let i = 0; i < 3; i++) s += stip(342 - 324 * ((i / 3 + p * 1.1) % 1), 48);
      s += '</g>';
    }
    s += lijn(x, 100, x - 66 * Math.sin(a), 100 + 66 * Math.cos(a), TWEE, 9) + rond(x, 100, 5, INKT) + vlak(x + 5, 160, 8, 8, INKT, 0);
    return s + tekst(x + 12, 34, 'smal gat', { a: 'start', b: 1 }) + tekst(x + 12, 92, 'deur', { a: 'start', b: 1 });
  }
});

/** Druk in kPa. Pijllengte is evenredig met de druk. */
export const DRUK = { buiten: 100, binnen: 40 };
export const zuignap = maak({
  duur: 18000, hoogte: 226, naam: 'Een zuignap op een plaat. Binnen wordt de druk lager. De buitenlucht duwt de plaat van onderen tegen de nap.',
  teksten: [
    'Binnen en buiten is de druk even hoog: 100 kPa. De lucht duwt aan beide kanten even hard op de plaat.',
    'De ejector haalt lucht uit de nap. Binnen daalt de druk naar 40 kPa. Daar duwt de lucht nu veel minder.',
    'Van onderen duwt de buitenlucht nog steeds met 100 kPa. Die lucht houdt de plaat vast. De nap zelf trekt niet.'
  ],
  teken(p, k) {
    const binnen = DRUK.buiten + (DRUK.binnen - DRUK.buiten) * k(1), op = 18 * k(2), y = 132 - op, per = .4;
    let s = vlak(60, 142, 26, 60, ZACHT, 0) + vlak(274, 142, 26, 60, ZACHT, 0) + lijn(40, 203, 320, 203, INKT, 3);
    s += `<path d="M${168} ${22 - op}h24v36q58 8 66 74h-156q8 -66 66 -74z" transform="translate(0 0)" fill="${k(1) > .5 ? '#eef7fb' : WATER}" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>`;
    s += vlak(56, y, 248, 10, VAK, 1);
    for (const x of [132, 164, 196, 228]) s += `<g data-binnen="${f1(binnen)}">${pijl(x, y - 3 - binnen * per, 0, binnen * per, DONKER, 4)}</g>` + pijl(x, y + 13 + DRUK.buiten * per, 0, -DRUK.buiten * per, '#146481', 4);
    s += tekst(288, 34, `binnen ${Math.round(binnen)} kPa`, { a: 'middle', b: 1, k: DONKER }) + tekst(180, 222, `buiten ${DRUK.buiten} kPa`, { b: 1, k: '#146481' });
    return s;
  }
});
registreer({ 'pneu-fietspomp': fietspomp, 'pneu-symbool': symbool, 'pneu-deur': deur, 'pneu-zuignap': zuignap });
