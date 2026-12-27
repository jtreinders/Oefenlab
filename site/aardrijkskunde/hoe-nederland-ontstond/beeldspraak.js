// Animaties bij vergelijkingen in de hulpteksten van Hoe Nederland ontstond (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, plant, huisje } from '../beweging.js';
import { klem, deel, f, doek, pijl, hand, zie, maak, kop } from '../beeldspraak-basis.js';

/* het water is óf ijs op het land, óf zee */
function verdeel(t) {
  const u = t < .5 ? deel(t, .08, .42) : 1 - deel(t, .56, .92), y = 188 + u * 82, h = 12 + u * 120; let s = `<path d="M320 ${f(y)}H900V340H320Z" fill="${WATER}"/><path d="M0 360V200Q120 176 300 180Q380 184 430 230L520 330H900V360Z" fill="#c9a873" stroke="${INKT}" stroke-width="3"/><path d="M0 206Q120 176 300 181Q300 ${f(190 - h * .5)} 200 ${f(186 - h * .9)}Q100 ${f(186 - h * 1.1)} 0 ${f(188 - h)}Z" fill="#eef7fb" stroke="#8fb9c9" stroke-width="4"/>`;
  s += zie(t > .08 && t < .42, pijl(700, y - 20, -380, -90 + u * 20, '#1c5f82')) + zie(t > .56 && t < .92, pijl(260, 130, 380, 60, '#1c5f82')) + kop(136, 40, 'ijs op het land') + kop(740, 40, 'zee') + `<path d="M560 188H880" stroke="#b3261e" stroke-width="4" stroke-dasharray="12 10"/>`;
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .5 ? 'IJstijd: sneeuw blijft als ijs op het land liggen. Er is minder over voor de zee.' : 'Het ijs smelt. De zee loopt weer vol. Het totaal is gelijk gebleven.' };
}
/* strandwal, moeras, veen */
function drie(t) {
  const w = deel(t, .02, .3), m = deel(t, .34, .56), v = deel(t, .6, .96); let s = `<path d="M0 300H900V360H0Z" fill="#d9b36b"/><path d="M0 230H${f(330 - w * 20)}L380 300H0Z" fill="${WATER}"/><path d="M330 302Q400 ${f(296 - w * 130)} 470 302Z" fill="#ead29a" stroke="${INKT}" stroke-width="3"/>`;
  s += `<path d="M456 ${f(300 - m * 62)}H900V300H470Z" fill="#7fb3bf" opacity="${f(m)}"/><path d="M462 ${f(300 - v * 58)}Q700 ${f(294 - v * 70)} 900 ${f(300 - v * 60)}V302H470Z" fill="#5b4030"/>`;
  for (let i = 0; i < 4; i++) { const u = (t * 7 + i / 4) % 1; s += `<path d="M${f(20 + u * 270)} 234q-28 -30 -44 0" fill="#fff" stroke="#2f7da6" stroke-width="4"/>`; } if (t < .3) for (let i = 0; i < 9; i++) { const u = (t * 7 + i / 9) % 1; s += `<circle cx="${f(200 + u * 190)}" cy="${f(276 - u * w * 90)}" r="5" fill="#b98f4a"/>`; }
  if (m > .5) for (let i = 0; i < 6; i++) { const val = v > 0 && i % 2 ? klem((t * 4 + i * .17) % 1) : 0; s += `<g transform="rotate(${f(val * 80)} ${540 + i * 66} ${f(252 - v * 8)})" opacity="${f(1 - val * .7)}">${plant(540 + i * 66, f(252 - v * 14), .75)}</g>`; }
  s += kop(130, 60, 'zee', 24) + zie(w > .7, kop(400, 130, 'strandwal', 24)) + zie(m > .7 && v < .5, kop(700, 130, 'moeras', 24)) + zie(v >= .5, kop(700, 130, 'veen', 24));
  return { svg: doek(s, 360, '#eaf2f7'), tekst: t < .32 ? '1. De golven leggen een richel van zand neer.' : t < .58 ? '2. Erachter kan het water moeilijk weg. Het wordt moeras.' : '3. Dode planten zinken in het water en rotten niet weg. Zo groeit het veen.' };
}
/* natte spons uitknijpen, naast veen */
function knijpen(t) {
  const u = deel(t, .18, .85), h = 120 - u * 56; let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/><path d="M40 306H410" stroke="#b98f62" stroke-width="10"/>';
  s += `<rect x="${f(110 - u * 8)}" y="${f(300 - h)}" width="${f(230 + u * 16)}" height="${f(h)}" rx="16" fill="${u > .6 ? '#f2c94c' : '#c9b95a'}" stroke="${INKT}" stroke-width="4"/>${[...Array(14)].map((_, i) => `<ellipse cx="${f(130 + toeval(i, 1) * 190)}" cy="${f(300 - h * (.15 + toeval(i, 2) * .7))}" rx="8" ry="${f(6 - u * 3)}" fill="${toeval(i, 3) > u ? WATER : '#a8841c'}"/>`).join('')}<g transform="rotate(90 225 ${f(300 - h - 26)})">${hand(225, 300 - h - 26, 1.2)}</g>`;
  if (u > 0 && u < 1) for (let i = 0; i < 8; i++) { const w = (t * 7 + i / 8) % 1, k = i % 2 ? 1 : -1; s += `<circle cx="${f(225 + k * (120 + w * 55))}" cy="${f(282 + w * 20)}" r="6" fill="${WATER}"/>`; }
  s += `<path d="M480 ${f(180 + u * 56)}H730V306H480Z" fill="#6b4a36" stroke="${INKT}" stroke-width="3"/><path d="M730 306V${f(200 + u * 74)}H790V306Z" fill="${WATER}"/><path d="M790 306V150Q820 110 850 150L880 306Z" fill="#7d9a5a" stroke="${INKT}" stroke-width="3"/><path d="M480 306H890" stroke="${INKT}" stroke-width="4"/><path d="M480 180H722" stroke="#b3261e" stroke-width="4" stroke-dasharray="12 9"/>` + huisje(600, 180 + u * 56, 1) + kop(225, 40, 'spons') + kop(600, 40, 'veen') + zie(t > .2, kop(764, 344, 'sloot', 22)) + kop(836, 100, 'dijk', 22);
  return { svg: doek(s), tekst: t < .2 ? 'Een natte spons is dik. Nat veen ook.' : t < .86 ? 'Het water gaat eruit. De spons wordt dunner en het land zakt.' : 'Het land ligt nu lager. De dijk is dus nog harder nodig.' };
}
/* buiten de oever: zand dichtbij, klei ver weg */
function oever(t) {
  const n = Math.round(t * 60); let s = `<path d="M0 230H350Q370 320 450 320T550 230H900V360H0Z" fill="#c9a873"/><path d="M0 206H900V230H550Q530 320 450 320T350 230H0Z" fill="#8cc3de"/>`;
  for (const k of [-1, 1]) s += `<path d="M${450 + k * 100} 231Q${450 + k * 130} ${f(228 - t * 26)} ${450 + k * 210} 231Z" fill="#e2bd68" stroke="#a37d42" stroke-width="2"/><path d="M${450 + k * 230} 231Q${450 + k * 330} ${f(230 - t * 12)} ${450 + k * 450} ${f(230 - t * 13)}V232Z" fill="#7f8a86" stroke="#59635f" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) { const u = klem((t * 60 - i) / 14), k = i % 2 ? 1 : -1, zand = i % 4 < 2, eind = zand ? 110 + toeval(i, 1) * 85 : 250 + toeval(i, 1) * 180; if (u >= 1) continue; const d = eind * (1 - (1 - u) ** 1.6), y = 212 + u ** 3 * 14 - Math.sin(u * 3) * 4; s += `<circle cx="${f(450 + k * d)}" cy="${f(y)}" r="${zand ? 7 : 3.5}" fill="${zand ? '#e2bd68' : '#59635f'}" stroke="${INKT}" stroke-width="1"/>`; }
  s += kop(450, 280, 'rivier', 24) + zie(t > .35, kop(615, 180, 'zand', 25) + kop(285, 180, 'zand', 25)) + zie(t > .5, kop(800, 180, 'klei', 25) + kop(100, 180, 'klei', 25)) + zie(t < .4, pijl(560, 120, 130, 0, '#1c5f82') + pijl(340, 120, -130, 0, '#1c5f82'));
  return { svg: doek(s, 360, '#eaf2f7'), tekst: t < .35 ? 'Het water komt buiten de rivier en stroomt daar langzamer.' : t < .7 ? 'Het zware zand zakt als eerste, vlak naast de rivier.' : 'De lichte klei drijft verder mee en zakt waar het water stilstaat.' };
}
/* polder tegenover droogmakerij */
function polder(t) {
  const p = deel(t, .5, .9); let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>'; const dijk = x => `<path d="M${x - 34} 290L${x - 10} 170H${x + 10}L${x + 34} 290Z" fill="#7d9a5a" stroke="${INKT}" stroke-width="3"/>`;
  s += `<path d="M20 240H430V320H20Z" fill="#8a6a4a"/>` + dijk(64) + dijk(386) + `<path d="M150 240h40v26h-40ZM270 240h40v26h-40Z" fill="${WATER}"/>` + huisje(230, 240, 1) + plant(112, 240, .5) + plant(338, 240, .5);
  s += `<path d="M470 276H880V320H470Z" fill="#8a6a4a"/><path d="M546 ${f(196 + p * 80)}H804V276H546Z" fill="${WATER}"/>` + dijk(514) + dijk(836) + zie(p > .95, huisje(675, 276, 1) + plant(600, 276, .5) + plant(750, 276, .5)) + zie(p > 0 && p < 1, `<path d="M790 ${f(210 + p * 60)}Q820 120 868 230" fill="none" stroke="${WATER}" stroke-width="12"/><circle cx="836" cy="150" r="20" fill="#c4473a" stroke="${INKT}" stroke-width="3"/>`);
  s += kop(225, 50, 'polder') + kop(675, 50, 'droogmakerij') + kop(225, 346, 'was al land', 22) + kop(675, 346, t < .5 ? 'eerst een meer' : p > .95 ? 'nu ook een polder' : 'leegpompen', 22);
  return { svg: doek(s, 360, '#eef6fb'), tekst: t < .45 ? 'Links: land met een dijk eromheen en een geregeld waterpeil. Dat is een polder.' : 'Rechts was eerst een meer. Dat is leeggepompt: een droogmakerij. Daarna is het ook een polder.' };
}
export const BEELDSPRAAK = maak('nl', {
  verdeel: [verdeel, 12000, 'Water verhuist van de zee naar het landijs en terug'],
  drie: [drie, 12000, 'Een strandwal, een moeras en daarna veen'],
  knijpen: [knijpen, 10000, 'Een natte spons wordt uitgeknepen, het veenland zakt'],
  oever: [oever, 11000, 'Zand zakt naast de rivier, klei verder weg'],
  polder: [polder, 11000, 'Een polder naast een meer dat wordt leeggepompt'],
});
