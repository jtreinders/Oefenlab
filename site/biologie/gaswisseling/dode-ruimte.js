/* De dode ruimte — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Eén teug lucht als kolom in twee kleuren (vers en gebruikt). De kolom schuift naar binnen en weer naar buiten.
   Te zien is welk deel van de teug in de longblaasjes komt en welk deel in de luchtwegen blijft staan.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { doodAnimatie } from './dode-ruimte.js';
     doodAnimatie('dode-ruimte');
   en in de hulptekst: <div data-uh-anim="dode-ruimte"></div>
   Een variant is een instelling, geen kopie:
     doodAnimatie('dode-ruimte-diep', { model: { teug: 1.1 } });
   `model` verandert getallen van het rekenmodel (zie STANDAARD). De volumes komen altijd uit `lucht`.

   Geen DOM: `lucht`, `standen`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/dode-ruimte.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', VERS = '#7cc0ea', GEBRUIKT = '#f2b58a', BLOED = '#c93a2e';   // vers en gebruikt zoals in het labbeeld
const klem = x => Math.max(0, Math.min(1, x));
const glad = x => (1 - Math.cos(Math.PI * klem(x))) / 2;

/** De getallen van het model, in liter.
    teug: het ademvolume · dood: de inhoud van de luchtwegen (de dode ruimte) · rest: het stuk van de lucht die altijd in de
    longblaasjes blijft dat getekend wordt. `rest` doet niet mee in de som; het is alleen het begin van de tekening. */
export const STANDAARD = { teug: .8, dood: .15, rest: .3 };
export const FASEN = 6;
/** Het deel van elke overgang waarin het beeld eerst stilstaat (zo is de zin te lezen voordat de kolom weer schuift). */
export const WACHT = .3;

/** Het hele rekenmodel in één regel: van elke teug blijft de inhoud van de luchtwegen onderweg staan. */
export const verseLucht = (m = STANDAARD) => Math.max(0, m.teug - m.dood);

function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) };
  if (!(m.dood > 0 && m.teug > m.dood && m.rest > 0)) throw new Error('dode-ruimte.js: de teug moet groter zijn dan de dode ruimte (de zinnen gaan ervan uit dat er verse lucht aankomt)');
  return m;
}

/** De kolom lucht. De as loopt van buiten naar binnen, in liter: de mond ligt op 0, de luchtwegen lopen van 0 tot `dood`,
    daarachter liggen de longblaasjes. s = hoeveel er op dit moment is ingeademd (0 tot teug), g = hoe ver de gaswisseling is (0 tot 1).
    Geeft de pakketten van links naar rechts, en per ruimte hoeveel verse en gebruikte lucht er zit.
    Lucht verandert alleen van soort in de longblaasjes: wat in de luchtwegen staat, blijft wat het was. */
export function lucht(s, g = 0, m = STANDAARD) {
  const links = s - m.teug, grens = g > 0 ? links + Math.min(m.dood, m.teug) : s, eind = s + m.dood + m.rest;
  const pakketten = [{ van: links, tot: grens, soort: 'vers', mate: 0 }];
  if (g > 0) pakketten.push({ van: grens, tot: s, soort: g >= 1 ? 'gebruikt' : 'wissel', mate: klem(g) });
  pakketten.push({ van: s, tot: eind, soort: 'gebruikt', mate: 1 });
  const ruimtes = { buiten: [-Infinity, 0], wegen: [0, m.dood], blaasjes: [m.dood, Infinity] }, delen = {};
  for (const [naam, [a, b]] of Object.entries(ruimtes)) {
    delen[naam] = { vers: 0, gebruikt: 0 };
    for (const p of pakketten) { const v = Math.max(0, Math.min(p.tot, b) - Math.max(p.van, a)); delen[naam].vers += v * (1 - p.mate); delen[naam].gebruikt += v * p.mate; }
  }
  /* bereikt: hoeveel van de teug tot nu toe in de longblaasjes is gekomen */
  return { pakketten: pakketten.filter(p => p.tot - p.van > 1e-12), delen, eind, bereikt: g > 0 ? verseLucht(m) : Math.max(0, s - m.dood) };
}

/** De zes stilstaande beelden: net uitgeademd · de gebruikte lucht is terug in de longblaasjes · de teug is binnen ·
    de gaswisseling is klaar · de verse lucht uit de luchtwegen is weer buiten · uitgeademd. */
export const standen = (m = STANDAARD) => [
  { s: 0, g: 0 }, { s: m.dood, g: 0 }, { s: m.teug, g: 0 }, { s: m.teug, g: 1 }, { s: m.teug - m.dood, g: 1 }, { s: 0, g: 1 }
];

/** Wat er op tijdstip t (0 tot 1) te zien is. Een fase begint op haar stilstaande beeld (t = 0, 0,2, … , 1): het beeld staat
    eerst stil en schuift daarna naar het volgende. richting: 1 = lucht gaat naar binnen, −1 = naar buiten, 0 = staat stil. */
export function toestand(t, inst) {
  const m = model(inst), S = standen(m), p = klem(t) * (FASEN - 1), fase = Math.min(FASEN - 1, Math.floor(p + 1e-9));
  const k = Math.min(FASEN - 2, fase), u = glad((p - k - WACHT) / (1 - WACHT)), A = S[k], B = S[k + 1];
  const s = A.s + (B.s - A.s) * u, g = A.g + (B.g - A.g) * u, loopt = u > 0 && u < 1;
  const richting = loopt ? Math.sign(B.s - A.s) : 0;
  return { ...lucht(s, g, m), s, g, fase, richting, wisselt: g > 0 && richting === 0 && s === m.teug, binnen: fase >= 2 };
}

/** Een volume zoals het in het beeld en in de zinnen staat: twee decimalen, met een komma. */
export const liter = x => x.toFixed(2).replace('.', ',');

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = model(inst), T = liter(m.teug), D = liter(m.dood), V = liter(verseLucht(m));
  return [
    `Je hebt net uitgeademd. De luchtwegen zitten nog vol gebruikte lucht: ${D} L. Buiten staat een teug van ${T} L verse lucht klaar.`,
    `Je ademt in. De ${D} L gebruikte lucht uit de luchtwegen gaat als eerste de longblaasjes in. Verse lucht is daar nog niet.`,
    `De teug is binnen. Er kwam ${V} L verse lucht in de longblaasjes. De laatste ${D} L bleef in de luchtwegen staan.`,
    `In de longblaasjes gaat O₂ naar het bloed. Die lucht is nu gebruikt. In de luchtwegen is geen gaswisseling: die ${D} L blijft vers.`,
    `Je ademt uit. De verse lucht uit de luchtwegen gaat als eerste naar buiten: ${D} L, ongebruikt.`,
    `Je hebt uitgeademd. De luchtwegen zitten weer vol gebruikte lucht. Van de teug van ${T} L kwam ${V} L in de longblaasjes en ${D} L niet.`
  ];
}
const TITELS = ['Net uitgeademd', 'Inademen', 'Ingeademd', 'Gaswisseling', 'Uitademen', 'Uitgeademd'];

/* Maten van de tekening (viewBox 360 × 250). Overal is de buis even hoog: een lengte is dus een volume. */
const X0 = 14, X1 = 346, BOVEN = 62, H = 42, ONDER = BOVEN + H, MIDY = BOVEN + H / 2, HAAK = 50, BAND = ONDER + 6, BANDH = 13;
/** Plek op de as: een volume in liter wordt een x in de tekening. Links staat de hele teug buiten, rechts is ze helemaal binnen. */
export const opAs = (v, m = STANDAARD) => X0 + (v + m.teug) * (X1 - X0) / (2 * m.teug + m.dood + m.rest);
const f1 = x => x.toFixed(1);
const meng = mate => '#' + [0, 1, 2].map(i => { const a = parseInt(VERS.substr(1 + 2 * i, 2), 16), b = parseInt(GEBRUIKT.substr(1 + 2 * i, 2), 16); return Math.round(a + (b - a) * mate).toString(16).padStart(2, '0'); }).join('');

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), X = v => opAs(v, m), mond = X(0), wand = X(m.dood), kap = X(S.eind);
  const titel = S.richting > 0 ? TITELS[1] : S.richting < 0 ? TITELS[4] : S.wisselt ? TITELS[3] : TITELS[S.fase];
  let s = `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<defs><pattern id="dr-arcering" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#8a4a14" stroke-width="1.6"/></pattern></defs>`;
  s += `<text data-stand="${S.richting}" x="${X0}" y="22" font-size="17" font-weight="700" fill="${INKT}">${titel}</text>`;
  /* de drie ruimtes */
  for (const [naam, x] of [['buiten', (X0 + mond) / 2], ['luchtwegen', (mond + wand) / 2], ['longblaasjes', (wand + X(m.dood + m.rest + m.teug)) / 2]])
    s += `<text x="${f1(x)}" y="44" font-size="14" text-anchor="middle" fill="${INKT}">${naam}</text>`;
  /* de kolom: verse lucht effen, gebruikte lucht ook gearceerd (kleur is niet de enige drager) */
  for (const p of S.pakketten) {
    const a = Math.max(X0, X(p.van)), b = X(p.tot), w = b - a; if (w <= 0) continue;
    s += `<rect data-pakket="${p.soort}" x="${f1(a)}" y="${BOVEN}" width="${f1(w)}" height="${H}" fill="${meng(p.mate)}"/>`;
    if (p.mate > 0) s += `<rect x="${f1(a)}" y="${BOVEN}" width="${f1(w)}" height="${H}" fill="url(#dr-arcering)" fill-opacity="${(p.mate * .55).toFixed(2)}"/>`;
    if (a > X0 + .5) s += `<line x1="${f1(a)}" y1="${BOVEN}" x2="${f1(a)}" y2="${ONDER}" stroke="${INKT}" stroke-width="1.5"/>`;
  }
  /* buiten: geen wand, alleen een stippellijn om de lucht die bij deze teug hoort */
  const buitenVan = Math.max(X0, X(S.s - m.teug));
  if (mond - buitenVan > 1) for (const y of [BOVEN, ONDER]) s += `<line x1="${f1(buitenVan)}" y1="${y}" x2="${f1(mond)}" y2="${y}" stroke="${ZACHT}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  /* de luchtwegen: een dikke wand (hier gaat niets doorheen), open naar buiten en open naar de longblaasjes */
  for (const [y, r] of [[BOVEN, -1], [ONDER, 1]]) {
    s += `<path d="M${f1(mond - 6)} ${y + 6 * r}L${f1(mond)} ${y}L${f1(wand)} ${y}" fill="none" stroke="${INKT}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<line x1="${f1(wand)}" y1="${y}" x2="${f1(wand)}" y2="${y + 7 * r}" stroke="${INKT}" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  /* de longblaasjes: een dunne wand die meerekt met wat er in zit, met het bloed er vlak achter */
  s += `<path data-kap d="M${f1(wand)} ${BOVEN}L${f1(kap - 6)} ${BOVEN}Q${f1(kap)} ${BOVEN} ${f1(kap)} ${BOVEN + 6}L${f1(kap)} ${ONDER - 6}Q${f1(kap)} ${ONDER} ${f1(kap - 6)} ${ONDER}L${f1(wand)} ${ONDER}" fill="none" stroke="${INKT}" stroke-width="1.8"/>`;
  s += `<rect x="${f1(wand)}" y="${BAND}" width="${f1(kap - wand)}" height="${BANDH}" rx="4" fill="${BLOED}" fill-opacity=".22" stroke="${BLOED}" stroke-width="1.5"/>`;
  s += `<text x="${f1(wand)}" y="${BAND + BANDH + 14}" font-size="14" fill="${INKT}">bloed</text>`;
  /* gaswisseling: O₂ gaat alleen door de dunne wand van de longblaasjes, uit de lucht die daar vers aankwam */
  if (S.wisselt) {
    const a = X(m.dood) + 12, b = X(S.s) - 12, n = Math.max(1, Math.round((b - a) / 26));
    for (let j = 0; j <= n; j++) { const x = a + (b - a) * j / n; s += `<path data-o2 d="M${f1(x)} ${ONDER - 12}V${BAND + 4}m-5 -6l5 7l5 -7" fill="none" stroke="${BLOED}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`; }
  }
  /* stroming: pijlpunten die aan de lucht vastzitten. Ze schuiven dus precies zo ver op als de kolom, en alleen als die beweegt. */
  if (S.richting) for (let c = -m.teug + .1; c < m.dood + m.rest - .05; c += .2) {
    const x = X(c + S.s), r = S.richting; if (x < X0 + 8 || x > kap - 8) continue;
    s += `<path data-stroom="${r}" d="M${f1(x - 3 * r)} ${MIDY - 6}l${6 * r} 6l${-6 * r} 6" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  /* haken boven de kolom: het deel van de teug dat in de longblaasjes kwam, en (als de teug binnen is) het deel dat bleef staan */
  const haak = (naam, van, tot, streep) => { const a = Math.max(X0, X(van)), b = X(tot); return b - a < 1 ? '' : `<path data-haak="${naam}" d="M${f1(a)} ${HAAK + 5}V${HAAK}H${f1(b)}V${HAAK + 5}" fill="none" stroke="${INKT}" stroke-width="2.5"${streep ? ' stroke-dasharray="4 3"' : ''} stroke-linejoin="round"/>`; };
  s += haak('bereikt', S.s - S.bereikt, S.s);
  if (S.binnen) s += haak('niet', S.s - m.teug, S.s - S.bereikt, true);
  /* de drie getallen: de teug, wat in de longblaasjes kwam en wat in de luchtwegen bleef */
  const rij = (y, naam, tekst, waarde, streep) => `${streep === undefined ? '' : `<path d="M${X0} ${y - 1}v-6h16v6" fill="none" stroke="${INKT}" stroke-width="2.5"${streep ? ' stroke-dasharray="4 3"' : ''} stroke-linejoin="round"/>`}<text x="${X0 + 24}" y="${y}" font-size="14" fill="${INKT}">${tekst}</text><text x="${X1}" y="${y}" text-anchor="end" fill="${INKT}"><tspan data-vol="${naam}" font-size="19" font-weight="700">${liter(waarde)}</tspan><tspan font-size="14"> L</tspan></text>`;
  s += rij(160, 'teug', 'Eén teug verse lucht', m.teug);
  s += rij(182, 'bereikt', 'Kwam in de longblaasjes', S.bereikt, false);
  if (S.binnen) s += rij(204, 'niet', 'Bleef in de luchtwegen', m.teug - S.bereikt, true);
  /* legenda */
  s += `<rect x="${X0}" y="216" width="16" height="12" fill="${VERS}" stroke="${INKT}" stroke-width="1.2"/><text x="${X0 + 22}" y="227" font-size="14" fill="${INKT}">verse lucht</text>`;
  s += `<rect x="150" y="216" width="16" height="12" fill="${GEBRUIKT}" stroke="${INKT}" stroke-width="1.2"/><rect x="150" y="216" width="16" height="12" fill="url(#dr-arcering)" fill-opacity=".55"/><text x="172" y="227" font-size="14" fill="${INKT}">gebruikte lucht</text>`;
  s += `<path d="M${X0 + 8} 233v10m-5 -6l5 7l5 -7" fill="none" stroke="${BLOED}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="${X0 + 22}" y="245" font-size="14" fill="${INKT}">O₂ gaat naar het bloed</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, eventueel met andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function doodAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);   // een instelling die niet bij de zinnen past, wordt hier al geweigerd
  window.UitlegHulp.animaties[naam] = {
    duur: 26000, fasen: FASEN,
    naam: 'Eén teug lucht als kolom in twee kleuren: verse en gebruikte lucht. De kolom schuift door de luchtwegen de longblaasjes in en weer naar buiten.',
    teken: t => beeld(t, inst)
  };
}
