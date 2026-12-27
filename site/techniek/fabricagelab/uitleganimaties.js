/* Animaties bij de hulpknoppen van Gieten, vormen en 3D-printen (issue #2276, ronde 11): een wasmodel dat plaatsmaakt voor metaal, een lap deeg
   onder de roller, een gum met strepen die buigt, en een bout als veer. */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, tekst, lijn, vlak, rond, pijl, maat, maak, registreer } from '../mechanismenlab/animatiebasis.js';

/** Holte: een ronde penning met een gietkanaal. De was loopt weg met de opening omlaag, het metaal komt erin met de opening omhoog. */
const HOLTE = 'M170 34V78A38 38 0 1 0 190 78V34Z', BOVEN = 34, ONDER = 153;
export function wasgieten(p, k) { return { schaal: k(1), was: 1 - k(2), metaal: Math.max(0, (k(3) - .3) / .7), stuk: k(4), draai: 180 * (p < 2.5 ? k(2) : 1 - Math.min(1, Math.max(0, (p - 2.5) * 6))) }; }
export const wasmodel = maak({
  duur: 24000, hoogte: 214, naam: 'Een model van was krijgt een schaal van keramiek. De was smelt eruit, metaal komt erin, en de schaal gaat stuk.',
  teksten: [
    'Je maakt het product eerst van was. Hier is dat een penning met een kanaaltje.',
    'Om de was komt een schaal van keramiek. Die wordt hard.',
    'Je verwarmt de schaal. De was smelt en loopt eruit. In de schaal blijft een holte over.',
    'In de holte giet je vloeibaar metaal. Het vult precies de plek van de was.',
    'Het metaal is hard. Je slaat de schaal stuk. Voor elk product is dus een nieuw wasmodel nodig.'
  ],
  teken(p, k) {
    const { schaal, was, metaal, stuk, draai } = wasgieten(p, k), H = ONDER - BOVEN, WAS = '#f5dc8c', METAAL = metaal > .99 ? '#b8c4d0' : '#e2703a';
    const deel = (id, y, h, kleur) => h > .5 ? `<clipPath id="${id}"><rect x="120" y="${f1(y)}" width="120" height="${f1(h)}"/></clipPath><path d="${HOLTE}" fill="${kleur}" clip-path="url(#${id})"/>` : '';
    let s = `<g transform="rotate(${f1(draai)} 180 100)">`;
    if (schaal > 0) {
      const helft = (id, x, dx) => `<clipPath id="${id}"><rect x="${x}" y="0" width="100" height="200"/></clipPath><g transform="translate(${f1(dx * 52 * stuk)} 0)" opacity="${f1(schaal * (1 - .35 * stuk))}"><g clip-path="url(#${id})"><path d="${HOLTE}" fill="${stuk > 0 ? 'none' : '#fff'}" stroke="${VAK}" stroke-width="26" stroke-linejoin="round"/><path d="${HOLTE}" fill="#fff"/><rect x="172" y="14" width="16" height="22" fill="#fff"/></g></g>`;
      s += helft('was-l', 80, -1) + helft('was-r', 180, 1);
    }
    s += deel('was-w', BOVEN, H * was, WAS) + deel('was-m', ONDER - H * metaal, H * metaal, METAAL);
    if (!schaal || stuk > 0) s += `<path d="${HOLTE}" fill="none" stroke="${INKT}" stroke-width="2.5"/>`;
    s += '</g>';
    if (was < 1 && was > 0) s += [0, 1, 2].map(i => `<path d="M180 ${f1(176 + ((p * 60 + i * 12) % 34))}q-5 7 0 9q5 -2 0 -9Z" fill="${WAS}" stroke="${DONKER}" stroke-width="1"/>`).join('');
    if (metaal > 0 && metaal < 1) s += lijn(180, 2, 180, 36, '#e2703a', 7);
    const naam = p < .5 ? 'was' : p < 1.5 ? 'was in een schaal' : p < 2.5 ? 'holte' : p < 3.5 ? 'metaal' : 'product';
    return s + tekst(8, 24, naam, { a: 'start', b: 1, s: 17 });
  }
});

export const DEEG = { dik: 30, lang: 1, dun: 10 };
export const nieuweLengte = ({ dik, lang, dun }) => dik * lang / dun;
export const deeg = maak({
  duur: 16000, hoogte: 200, naam: 'Een lap deeg gaat tussen twee rollen door. Hij wordt drie keer zo dun en drie keer zo lang.',
  teksten: [
    'Een lap deeg is 30 mm dik en 1 m lang.',
    'De rollen maken hem 3 keer zo dun. Er verdwijnt geen deeg, dus het moet ergens heen.',
    'De lap is nu 10 mm dik en 3 m lang. Drie keer zo dun is drie keer zo lang.'
  ],
  teken(p, k) {
    const u = k(1), per = 74, J = 122, y = 98, h1 = DEEG.dik * 2, h2 = DEEG.dun * 2, b1 = DEEG.lang * per * (1 - u), b2 = nieuweLengte(DEEG) * per * u, R = 34;
    const rol = (cy, t) => rond(J, cy, R, ZACHT, INKT, 3) + lijn(J, cy, J + (R - 6) * Math.cos(t), cy + (R - 6) * Math.sin(t), VAK, 4) + rond(J, cy, 5, INKT);
    let s = `<g data-deeg><rect x="${f1(J - b1)}" y="${y - h1 / 2}" width="${f1(b1)}" height="${h1}" fill="${TWEE}"/><rect x="${J}" y="${y - h2 / 2}" width="${f1(b2)}" height="${h2}" fill="${TWEE}"/></g>`;
    s += rol(y - h2 / 2 - R, -u * b2 / R) + rol(y + h2 / 2 + R, u * b2 / R);
    if (u < .02) s += maat(J - b1, J, 172, '1 m', true, DONKER) + tekst(6, y - h1 / 2 - 10, '30 mm dik', { a: 'start', b: 1 });
    if (u > .98) s += maat(J, J + b2, 172, '3 m', true, DONKER) + tekst(J + 60, y - h2 / 2 - 10, '10 mm dik', { a: 'start', b: 1 });
    return s;
  }
});

/** Gum met strepen: de hartlijn houdt zijn lengte, elke streep blijft loodrecht op de hartlijn. */
export const GUM = { L: 230, dik: 46, hoek: 1.9 };
export function plek(s, d, a) { if (a < 1e-4) return [180 + s, -d]; const R = GUM.L / a, f = s / R; return [180 + (R + d) * Math.sin(f), R - (R + d) * Math.cos(f)]; }
export const vezel = (d, a) => a < 1e-4 ? GUM.L : (GUM.L / a + d) * a;
export const gum = maak({
  duur: 16000, hoogte: 206, naam: 'Een gum met rechte strepen buigt krom. Aan de buitenkant komen de strepen verder uit elkaar, aan de binnenkant dichter bij elkaar.',
  teksten: [
    'Teken rechte strepen op de zijkant van een gum.',
    'Buig de gum. Boven komen de strepen verder uit elkaar. Onder komen ze dichter bij elkaar.',
    'De bovenkant is uitgerekt, de onderkant ingedrukt. In het midden verandert de lengte niet. Bij plaat gaat het ook zo.'
  ],
  teken(p, k) {
    const a = GUM.hoek * k(1), y0 = 70 + 8 * k(1), h = GUM.dik / 2, N = 40, pt = (s, d) => { const [x, y] = plek(s, d, a); return `${f1(x)} ${f1(y0 + y)}`; };
    const rand = d => Array.from({ length: N + 1 }, (_, i) => pt(-GUM.L / 2 + GUM.L * i / N, d));
    let s = `<path d="M${rand(h).join('L')}L${rand(-h).reverse().join('L')}Z" fill="#f7c9c9" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`;
    for (let i = 0; i <= 8; i++) { const q = -GUM.L / 2 + GUM.L * (i + .5) / 9; s += `<path data-streep d="M${pt(q, h)}L${pt(q, -h)}" stroke="${INKT}" stroke-width="2"/>`; }
    if (k(1) > 0) s += `<g opacity="${f1(k(1))}"><path d="M${rand(h).join('L')}" fill="none" stroke="${TWEE}" stroke-width="6"/><path d="M${rand(-h).join('L')}" fill="none" stroke="#146481" stroke-width="6"/>` + tekst(180, 32, 'uitgerekt', { b: 1, k: DONKER }) + tekst(180, 152, 'ingedrukt', { b: 1, k: '#146481' }) + '</g>';
    if (k(2) > 0) s += `<path d="M${rand(0).join('L')}" fill="none" stroke="${INKT}" stroke-width="3" stroke-dasharray="7 6" opacity="${f1(k(2))}"/>`;
    return s;
  }
});

/** De bout als veer. Tussen kop en moer blijft de afstand gelijk; elke winding is na het aandraaien langer. */
export const bout = maak({
  duur: 20000, hoogte: 224, naam: 'Een bout is getekend als een veer door twee platen. Na het aandraaien is de veer uitgerekt en knijpt hij de platen samen.',
  teksten: [
    'Denk aan de bout als een heel stijve veer. De moer raakt de platen nog niet.',
    'Je draait de moer aan tot hij de platen raakt. De veer is nog ontspannen.',
    'Je draait verder. De moer kan niet verder omhoog, dus de bout rekt een klein beetje uit. In het beeld is dat overdreven.',
    'De veer wil terug naar zijn eigen lengte. Hij trekt kop en moer naar elkaar en klemt de platen vast.'
  ],
  teken(p, k) {
    const plaat = 74, onder = plaat + 72, moer = onder + 26 * (1 - k(1)), w = 7 + 2.4 * k(2), n = 15, x = 180;
    let s = vlak(66, plaat, 92, 36, ZACHT, 1) + vlak(202, plaat, 92, 36, ZACHT, 1) + vlak(66, plaat + 36, 92, 36, '#c5d2de', 1) + vlak(202, plaat + 36, 92, 36, '#c5d2de', 1);
    let d = `M${x} ${plaat}`; for (let i = 0; i < n; i++) d += `L${x + (i % 2 ? -10 : 10)} ${f1(plaat + (i + .5) * w)}`; d += `L${x} ${f1(plaat + n * w)}`;
    s += `<path data-veer="${f1(n * w)}" d="${d}" fill="none" stroke="${DONKER}" stroke-width="4" stroke-linejoin="round"/>`;
    s += vlak(x - 40, plaat - 20, 80, 19, VAK, 3) + vlak(x - 34, moer, 68, 22, VAK, 3);
    s += tekst(x, plaat - 5, 'kop', { b: 1, k: '#fff' }) + tekst(x, moer + 16, 'moer', { b: 1, k: '#fff' });
    if (k(3) > 0) s += `<g opacity="${f1(k(3))}">` + [112, 248].map(q => pijl(q, plaat - 36, 0, 33, '#146481', 6) + pijl(q, onder + 36, 0, -33, '#146481', 6)).join('') + tekst(306, plaat + 41, 'klem', { a: 'start', b: 1, k: '#146481' }) + '</g>';
    return s;
  }
});
registreer({ 'fabricage-was': wasmodel, 'fabricage-deeg': deeg, 'fabricage-gum': gum, 'fabricage-bout': bout });
