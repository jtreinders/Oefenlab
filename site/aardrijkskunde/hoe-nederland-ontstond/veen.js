// Doorsnede van zakkend veen. De dikte komt uit DIKTE in lab.js; het zand en de palen blijven op hun plek.
import { INKT, WATER, DIEP, lijnpad, stroom, stip, toeval, tekst } from '../beweging.js';
const ZAND = 376, BUITEN = 204, GROND = [152, 200, 296]; // hoogte van het grondwater per tijd
export function veen(k, dikte, t) {
  const top = ZAND - 226 * dikte / 100, gw = Math.max(GROND[k], top), v = 'fill="none" stroke-linecap="round"'; let s = '<rect width="900" height="430" fill="#dcebf5"/>';
  s += `<path d="M700 ${BUITEN}H900V430H700Z" fill="${WATER}"/><path d="M0 ${top}H${k ? 596 : 700}V${ZAND}H0Z" fill="#7a5233"/>`;
  s += `<path d="M0 ${gw}H${k ? 596 : 700}V${ZAND}H0Z" fill="#4a2f1c"/><path d="M0 ${gw}H${k ? 596 : 700}V${ZAND}H0Z" fill="${WATER}" opacity=".12"/>`;
  // plantenresten: onder water blijven ze heel, in de droge laag worden ze kleiner en verdwijnen ze
  for (let i = 0; i < 130; i++) { const x = 12 + toeval(i, 1) * (k ? 570 : 670), y = top + 8 + toeval(i, 2) * (ZAND - top - 16), droog = y < gw, l = droog ? 24 * (1 - (t * .09 + toeval(i, 3)) % 1) : 24, h = toeval(i, 4) * 3; if (l > 2) s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(Math.cos(h) * l * .5).toFixed(1)} ${(-5).toFixed(0)} ${(Math.cos(h) * l).toFixed(1)} ${(Math.sin(h) * 6).toFixed(1)}" ${v} stroke="#d2b06a" stroke-width="3.4"/>`; }
  if (k) for (let i = 0; i < 26; i++) { const u = (t * .22 + toeval(i, 5)) % 1, x = 20 + toeval(i, 6) * 550; if (i % 2) s += stip(x, top - 34 + u * (gw - top + 34), 5, '#fff'); else s += stip(x + Math.sin(t + i) * 5, gw - u * (gw - top + 60), 5, '#5b5f63'); }
  s += `<path d="M0 ${ZAND}H900V430H0Z" fill="#e2c27a" stroke="${INKT}" stroke-width="2"/>`;
  if (k) { const peil = k === 1 ? BUITEN : 300; // sloot, en bij Nu een dijk met pomp
    s += `<path d="M596 ${ZAND - 24}H712V${ZAND}H596Z" fill="#6b4a2d"/><path d="M596 ${peil}H712V${ZAND - 22}H596Z" fill="${WATER}"/>`;
    if (k === 2) s += `<path d="M672 ${ZAND}L690 150Q720 128 752 150L800 ${ZAND}Z" fill="#6f8f4a" stroke="${INKT}" stroke-width="3"/>`;
    for (let i = 0; i < 4; i++) { const y = gw + 12 + i * (ZAND - gw - 24) / 4; s += stroom([[330 + i * 40, y], [604, y + 4]], 5, t + i, { v: 34, r: 4, kleur: '#bfe6f7' }); }
    if (k === 1) s += stroom([[640, BUITEN + 26], [890, BUITEN + 26]], 6, t, { v: 40, r: 4.5, kleur: '#e6f6fd' });
    else { const l = [[646, 334], [646, 104], [826, 104], [826, 226]]; s += `<path d="${lijnpad(l)}" ${v} stroke="${INKT}" stroke-width="22"/><path d="${lijnpad(l)}" ${v} stroke="#cfe9f6" stroke-width="15"/>` + stroom(l, 14, t, { v: 70, r: 5, kleur: DIEP }) + `<circle cx="736" cy="104" r="27" fill="#e9ebe6" stroke="${INKT}" stroke-width="4"/><g transform="translate(736 104) rotate(${(t * 200 % 360).toFixed(0)})">${[0, 60, 120].map(a => `<path d="M-19 0H19" stroke="${INKT}" stroke-width="6" transform="rotate(${a})"/>`).join('')}</g>`; } }
  // het huis staat op palen in het zand en zakt dus niet mee
  s += `<g stroke="${INKT}" stroke-width="2"><path d="M130 146H142V404H130ZM250 146H262V404H250Z" fill="#b98f62"/><rect x="112" y="78" width="168" height="70" fill="#d9a583"/><path d="M98 80L196 22L294 80Z" fill="#a45a39"/><rect x="182" y="100" width="28" height="48" fill="#6c8794"/><rect x="132" y="98" width="28" height="24" fill="#dff1fa"/></g>`;
  if (k) { const n = Math.floor((top - 148) / 20); for (let i = 0; i < n; i++) s += `<path d="M178 ${top - (i + 1) * 20}H214V${top}H178Z" fill="none" stroke="${INKT}" stroke-width="3"/>`; s += `<path d="M330 152V${top - 4}M322 ${top - 14}L330 ${top - 3}L338 ${top - 14}" ${v} stroke="#b3261e" stroke-width="5"/><path d="M300 150H560" stroke="#b3261e" stroke-width="3" stroke-dasharray="9 8"/>` + tekst(346, 142, 'zo hoog was het', { m: 21, k: '#b3261e' }); }
  return s + tekst(450, 416, 'zand: zakt niet', { a: 'middle', m: 21 }) + tekst(20, ZAND - 10, 'nat veen', { m: 21 }) + (k ? '' : tekst(420, 142, 'land', { m: 21 })) + tekst(888, k === 2 ? 268 : 250, 'water', { a: 'end', m: 21 });
}
