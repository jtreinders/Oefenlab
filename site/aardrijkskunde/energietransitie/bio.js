import { toon, seg, balken, koppel, nl, $ } from '../fotolab.js';
import { filmvak, film, stroom, lijnpad, tekst, plant, boom, legenda, INKT } from '../beweging.js';
import { BIO, uitstoot, hectare, zonHectare, terugverdien } from './biomodel.js';

const V = { bio: 'koolzaad', akker: 'oud' }, ROND = '#8d99a6', NIEUW = '#1a1a1a', BOSK = '#a4582a';
// routes: a = lucht naar plant, b = plant naar fabriek, c = fabriek naar auto, d = uitlaat naar lucht, e = aardolie naar fabriek, f = schoorsteen naar lucht
const W = { a: [[600, 80], [460, 52], [300, 58], [190, 84], [150, 150], [150, 262]], b: [[150, 268], [210, 292], [330, 292], [400, 280]], c: [[470, 280], [560, 292], [660, 292], [712, 286]], d: [[716, 292], [672, 262], [660, 170], [600, 80]], e: [[330, 400], [330, 340], [420, 340], [420, 290]], f: [[438, 196], [438, 130], [420, 70]], g: [[330, 400], [330, 340], [150, 340], [150, 300]], h: [[186, 262], [230, 200], [250, 70]] };
const auto = '<path d="M722 298v-18q2-10 16-12l22-24h72l26 24q16 2 16 14v16Z" fill="#b3261e" stroke="#1d211c" stroke-width="2"/><path d="M766 266l14-16h22v16ZM808 250h20l18 16h-38Z" fill="#dcecf6"/><circle cx="756" cy="298" r="15" fill="#2b2b2b"/><circle cx="842" cy="298" r="15" fill="#2b2b2b"/><path d="M722 292h-8" stroke="#1d211c" stroke-width="5"/>';
const fabriek = '<rect x="396" y="246" width="92" height="56" fill="#9aa5b1" stroke="#1d211c" stroke-width="2"/><rect x="428" y="194" width="20" height="54" fill="#9aa5b1" stroke="#1d211c" stroke-width="2"/><rect x="456" y="226" width="26" height="22" rx="8" fill="#c3cbd4" stroke="#1d211c" stroke-width="2"/>';
function links(k, bos) {
  if (k === 'aardolie') return tekst(150, 250, 'geen planten nodig', { a: 'middle' });
  if (k === 'vet') return `<path d="M96 262h96v26q0 14-14 14h-68q-14 0-14-14Z" fill="#6b7280" stroke="${INKT}" stroke-width="2"/><rect x="188" y="266" width="62" height="10" rx="4" fill="#3b3f46"/><ellipse cx="144" cy="262" rx="48" ry="9" fill="#d9a441" stroke="${INKT}" stroke-width="2"/>` + plant(60, 302, .8);
  if (k === 'alg') return [0, 1, 2].map(i => `<rect x="${84 + i * 46}" y="196" width="32" height="104" rx="14" fill="#6fae52" stroke="${INKT}" stroke-width="2"/><rect x="${90 + i * 46}" y="206" width="6" height="80" rx="3" fill="#b9dca6"/>`).join('');
  return [0, 1, 2, 3, 4, 5, 6].map(i => plant(52 + i * 32, 302, .82, k === 'koolzaad' ? '#8a9a1e' : '#3f8a3c') + (k === 'koolzaad' ? `<circle cx="${52 + i * 32}" cy="238" r="9" fill="#f2c71b" stroke="${INKT}" stroke-width="1"/>` : `<path d="M${42 + i * 32} 303h20l-10 24Z" fill="#efe3cf" stroke="${INKT}" stroke-width="1.5"/>`)).join('') + (bos ? `<g opacity=".95"><path d="M262 300l26-4M286 306l22-8" stroke="#6b4a2d" stroke-width="9"/><rect x="246" y="292" width="13" height="10" fill="#8b6237" stroke="${INKT}"/></g>` : '');
}
export function biobeeld(k, bos, t) {
  const b = BIO[k], bio = k !== 'aardolie', rest = b.spaart === null ? 0 : 1 - b.spaart / 100, dik = { v: 62, r: 6 }, z = (l, n, kl) => stroom(l, n, t, { ...dik, kleur: kl, breed: 14 });
  const s = bio ? z(W.a, 18, ROND) + z(W.b, 8, ROND) + z(W.c, 8, ROND) + z(W.d, 8, ROND) : z(W.e, 8, NIEUW) + z(W.c, 8, NIEUW) + z(W.d, 8, NIEUW);
  const o = bio && rest ? (b.voedsel ? z(W.g, 8 * rest * .55, NIEUW) + z(W.h, 8 * rest * .55, NIEUW) : '') + z(W.e, 8 * rest * .55, NIEUW) + z(W.f, 8 * rest * .55, NIEUW) : '';
  const pijp = l => `<path d="${lijnpad(l)}" fill="none" stroke="#4a4f57" stroke-width="22" stroke-linejoin="round"/><path d="${lijnpad(l)}" fill="none" stroke="#e9e4d8" stroke-width="15" stroke-linejoin="round"/>`;
  return `<rect width="900" height="304" fill="#e6f1f7"/><rect y="302" width="900" height="128" fill="#a98d6b"/><path d="M200 404Q330 372 470 404Q500 424 460 430H210Q176 424 200 404Z" fill="#221d1a"/>
    ${!bio || rest ? pijp(W.e) : ''}${b.voedsel ? pijp(W.g) : ''}${bio ? '' : '<rect x="6" y="290" width="288" height="12" fill="#8bb36f"/>'}${links(k, bos)}${fabriek}${auto}${bos ? stroom(W.h, 10, t, { ...dik, kleur: BOSK, breed: 30 }) + boom(300, 302, .7) : ''}${s}${o}
    ${tekst(14, 30, 'Lucht')}${tekst(330, 424, 'aardolie', { a: 'middle', k: '#fff', rand: '#221d1a' })}${tekst(450, 332, bio ? 'fabriek' : 'raffinaderij')}${tekst(800, 340, 'auto', { a: 'middle' })}${bio ? tekst(150, b.voedsel ? 382 : 336, { koolzaad: 'koolzaad', biet: 'suikerbieten', vet: 'frituurvet', alg: 'algen in buizen' }[k], { a: 'middle' }) : ''}`;
}
const LEG = bos => legenda([[ROND, 'koolstof die rondgaat'], [NIEUW, 'nieuwe koolstof uit de grond'], ...(bos ? [[BOSK, 'koolstof uit het gekapte bos']] : [])]);
const naam = k => k === 'aardolie' ? 'Koolstof gaat van aardolie via de raffinaderij en de auto naar de lucht.' : 'Koolstof gaat van de lucht naar planten, een fabriek, een auto en weer naar de lucht. Bij het maken komt ook koolstof uit aardolie vrij.';
export const biostil = k => `<div class="film"><svg viewBox="0 0 900 430" role="img" aria-label="${naam(k)}">${biobeeld(k, false, 3)}</svg></div>${LEG(false)}`; // stilstaand, voor de uitleg en de vragen
export function biobrandstof(el) {
  el.innerHTML = `<p>Een auto kan rijden op brandstof uit planten. Volg de koolstof. Waar komen de zwarte stippen vandaan?</p>
    ${seg('bio', Object.entries(BIO).map(([k, b]) => [k, b.naam]), 'Waarvan maak je de brandstof?', V.bio)}<div id="akkervak">${seg('akker', [['oud', 'een akker die er al was'], ['bos', 'een nieuw stuk grond: bos gekapt']], 'Waar groeit het?', V.akker)}</div>
    <div id="uit"></div><div class="fb info" id="zin" aria-live="polite"></div>`;
  const f = () => { const b = BIO[V.bio], u = uitstoot(b), ha = hectare(b), bos = b.voedsel && V.akker === 'bos'; $('#akkervak').hidden = !b.voedsel;
    $('#uit').innerHTML = `<h3>CO₂ van een jaar rijden</h3>${balken(Object.entries(BIO).map(([k, x]) => { const v = uitstoot(x); return [k === V.bio ? `<b>${x.naam}</b>` : x.naam, v ?? 0, v === null ? 'nog onzeker' : `${nl(v, 1)} ton`, k === V.bio ? '#7a5a12' : '#b9a67c']; }))}<p class="small">15 000 kilometer. Alles telt mee: telen, maken, vervoeren en rijden.</p>
      <h3>Grond voor een jaar rijden</h3>${balken([['koolzaad', hectare(BIO.koolzaad) * 1e4, `${nl(Math.round(hectare(BIO.koolzaad) * 100) * 100)} m²`, V.bio === 'koolzaad' ? '#7a5a12' : '#b9a67c'], ['suikerbiet', hectare(BIO.biet) * 1e4, `${nl(Math.round(hectare(BIO.biet) * 100) * 100)} m²`, V.bio === 'biet' ? '#7a5a12' : '#b9a67c'], ['zonnepanelen, elektrische auto', zonHectare * 1e4, `${nl(Math.round(zonHectare * 1e4 / 10) * 10)} m²`, '#1f6f8b']])}`;
    $('#zin').innerHTML = { aardolie: '<b>Alle koolstof is nieuw.</b> Hij zat miljoenen jaren onder de grond en komt nu in de lucht.',
      koolzaad: `<b>De koolstof in de brandstof gaat rond.</b> Toch komt er nieuwe bij: voor kunstmest, tractoren en de fabriek. Je spaart ${b.spaart}%. Op de akker groeit nu geen voedsel.`,
      biet: `<b>Suikerbieten leveren veel brandstof per hectare.</b> Je spaart ${b.spaart}%. Ook hier gebruik je grond waarop voedsel kan groeien.`,
      vet: `<b>Je gebruikt afval.</b> Daar is geen extra akker voor nodig. Je spaart ${b.spaart}%. Maar er is niet genoeg oud frituurvet voor alle auto’s.`,
      alg: '<b>Algen groeien in water en hebben geen landbouwgrond nodig.</b> Pompen, oogsten en drogen kost nog veel energie. Hoeveel CO₂ je spaart, verschilt sterk per proef.' }[V.bio] + (bos ? `<br><b>Het gekapte bos telt ook.</b> Pas na ongeveer ${nl(Math.round(terugverdien(b) / 10) * 10)} jaar heb je die CO₂ terugverdiend.` : '');
    toon('', { kop: b.gen ? `${b.naam}: ${b.gen}e generatie` : 'Rijden op aardolie', onder: ['Dit is de vergelijking voor de andere brandstoffen.', '1e generatie: gemaakt van gewassen die je ook kunt eten.', '2e generatie: gemaakt van afval en resten.', '3e generatie: gemaakt van algen of wieren. Dit is nog vooral onderzoek.'][b.gen], grafiek: filmvak(naam(V.bio), 430) + LEG(bos) }); film(t => biobeeld(V.bio, bos, t)); };
  koppel(V, ['bio', 'akker'], f); f();
}
