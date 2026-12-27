/* Een te grote tijdstap — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Dezelfde satelliet, dezelfde beginsnelheid, drie keer doorgerekend over één omlooptijd: met 12, 50 en 500 stappen.
   Binnen een stap gaat de satelliet rechtdoor; pas aan het eind wordt bijgestuurd. Met 12 stappen zie je de rechte
   stukken en mist de baan het beginpunt ruim. Met 500 stappen sluit de cirkel bijna.

   Gebruik, in uitleghulp.js van dit lab:
     import { tijdstapAnimatie } from './tijdstap.js';
     tijdstapAnimatie('tijdstap');
   Een variant is een instelling, geen kopie: tijdstapAnimatie('naam', { hoogte: 400e3, stappen: [8, 40, 400] }).

   Het rekenmodel is het computermodel van het lab zelf: `modelStap()` uit model.js. De animatie rekent niets anders uit
   dan het lab; ze legt alleen drie uitkomsten over elkaar. De baan en de aarde zijn op schaal.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/gravitatie-animaties.test.mjs */
import { HL, gm, vCirkel, omloop, modelStap } from './model.js';

const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', GRIJS = '#5b6578';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);

export const STANDAARD = { lichaam: 'aarde', hoogte: 2000e3, stappen: [12, 50, 500] };
export const FASEN = 4;
const model = inst => ({ ...STANDAARD, ...inst });

/** Rekent één omlooptijd door in n stappen, met het model van het lab. Geeft de punten (m) en hoe ver het eind van het begin ligt. */
export function reken(n, inst) {
  const m = model(inst), b = HL[m.lichaam], r = b.R + m.hoogte, T = omloop(b, r), s = { x: r, y: 0, vx: 0, vy: vCirkel(b, r), t: 0 }, punten = [{ x: r, y: 0 }];
  for (let i = 0; i < n; i++) { modelStap(s, gm(b), T / n); punten.push({ x: s.x, y: s.y }); }
  return { n, r, T, dt: T / n, punten, mis: Math.hypot(s.x - r, s.y), verst: Math.max(...punten.map(p => Math.hypot(p.x, p.y))) };
}
const geheugen = new Map();
export function alle(inst) {
  const m = model(inst), sleutel = JSON.stringify(m);
  if (!geheugen.has(sleutel)) {
    const R = m.stappen.map(n => reken(n, inst));
    /* een grove baan die door het hemellichaam heen gaat, is geen eerlijk voorbeeld: kies dan een hogere baan of meer stappen */
    if (R.some(r => Math.min(...r.punten.map(p => Math.hypot(p.x, p.y))) <= HL[m.lichaam].R * 1.02)) throw new Error('tijdstap: met deze hoogte en stappen gaat een baan door het hemellichaam');
    geheugen.set(sleutel, R);
  }
  return geheugen.get(sleutel);
}

/* Draaiboek: elke baan wordt in 0,26 van de animatie getekend; daarna staat het beeld stil. */
export const DRAAIBOEK = { begin: [.04, .37, .7], duur: .26 };
/** Per baan hoeveel stappen er al gezet zijn (met een deel van de lopende stap), en de fase. */
export function toestand(t, inst) {
  const R = alle(inst), D = DRAAIBOEK; t = klem(t);
  return { R, fase: D.begin.filter(b => t >= b).length, gezet: R.map((r, i) => r.n * klem((t - D.begin[i]) / D.duur)) };
}
/** Een afstand in km met twee cijfers: 8500 · 520 · 5,1 */
export function km(x) { const k = x / 1000, m = 10 ** (Math.floor(Math.log10(k)) - 1), a = Math.round(k / m) * m; return a < 10 ? a.toFixed(1).replace('.', ',') : String(Math.round(a)); }
const stapduur = s => s < 90 ? `${Math.round(s)} seconden` : `${(s / 60).toFixed(s < 600 ? 1 : 0).replace('.', ',')} minuten`;

/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const R = alle(inst), m = model(inst);
  return [
    `De satelliet hoort een cirkel te maken op ${Math.round(m.hoogte / 1000)} km hoogte. Het model rekent in stappen: een stukje rechtdoor, dan pas bijsturen.`,
    `Met ${R[0].n} stappen per omloop duurt één stap ${stapduur(R[0].dt)}. Je ziet de rechte stukken. Het bijsturen komt steeds te laat. Na één omlooptijd mist de satelliet het beginpunt met ${km(R[0].mis)} km.`,
    `Met ${R[1].n} stappen is één stap ${stapduur(R[1].dt)}. De baan lijkt al op een cirkel, maar hij sluit nog niet: ${km(R[1].mis)} km ernaast.`,
    `Met ${R[2].n} stappen is één stap ${stapduur(R[2].dt)}. Nu sluit de baan bijna: ${km(R[2].mis)} km ernaast. De natuurkunde was drie keer dezelfde. Alleen de tijdstap verschilde.`
  ];
}

/* Maten van de tekening (viewBox 360 × 300). De verste punt van de grofste baan past net in het beeld. */
const CX = 172, CY = 150, RMAX = 132, STIJL = [[VAK, 3, ''], [BLAUW, 2.5, '7 4'], [INKT, 2, '']];
export const schaal = inst => RMAX / Math.max(...alle(inst).map(r => r.verst));
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = toestand(t, inst), s0 = schaal(inst), b = HL[model(inst).lichaam], px = p => ({ x: CX + p.x * s0, y: CY - p.y * s0 });
  let s = `<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<circle cx="${CX}" cy="${CY}" r="${f1(b.R * s0)}" fill="${b.kl}" stroke="${INKT}" stroke-width="2"/><text x="${CX}" y="${CY + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${b.N}</text>`;
  let kop = px(S.R[0].punten[0]);
  S.R.forEach((r, i) => {
    const gezet = S.gezet[i]; if (gezet <= 0) return;
    const heel = Math.floor(gezet + 1e-9), rest = gezet - heel, [kleur, dik, streep] = STIJL[i];
    const P = r.punten.slice(0, heel + 1).map(px);
    if (rest > 1e-9) { const a = r.punten[heel], c = r.punten[heel + 1]; P.push(px({ x: a.x + (c.x - a.x) * rest, y: a.y + (c.y - a.y) * rest })); }   // binnen een stap: rechtdoor
    s += `<path data-pad="${r.n}" data-stappen="${gezet.toFixed(3)}" d="${P.map((p, k) => `${k ? 'L' : 'M'}${f1(p.x)} ${f1(p.y)}`).join('')}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linejoin="round"${streep ? ` stroke-dasharray="${streep}"` : ''}/>`;
    if (r.n <= 20) s += r.punten.slice(1, heel + 1).map(px).map(p => `<circle data-knik cx="${f1(p.x)}" cy="${f1(p.y)}" r="3.2" fill="#fff" stroke="${kleur}" stroke-width="2"/>`).join('');
    if (gezet < r.n) kop = P.at(-1); else if (i === S.fase - 1) kop = P.at(-1);
  });
  const start = px(S.R[0].punten[0]);
  s += `<circle data-start cx="${f1(start.x)}" cy="${f1(start.y)}" r="5" fill="#fff" stroke="${INKT}" stroke-width="2.5"/><text x="${f1(start.x + 9)}" y="${f1(start.y + 19)}" font-size="14" fill="${INKT}" stroke="#fff" stroke-width="4" paint-order="stroke">begin</text>`;
  s += `<circle data-satelliet cx="${f1(kop.x)}" cy="${f1(kop.y)}" r="6" fill="${INKT}" stroke="#fff" stroke-width="1.5"/>`;
  /* de legenda, met hoe ver elke baan naast het beginpunt uitkomt */
  s += `<text x="8" y="18" font-size="14" fill="${INKT}">stappen per omloop</text><text x="352" y="18" font-size="14" text-anchor="end" fill="${INKT}">mist het begin met</text>`;
  S.R.forEach((r, i) => {
    const y = 40 + i * 22, [kleur, dik, streep] = STIJL[i], bezig = S.gezet[i] > 0, klaar = S.gezet[i] >= r.n;
    s += `<g opacity="${bezig ? 1 : .35}"><line x1="8" y1="${y - 5}" x2="34" y2="${y - 5}" stroke="${kleur}" stroke-width="${dik}"${streep ? ` stroke-dasharray="${streep}"` : ''}/><text x="40" y="${y}" font-size="15" font-weight="700" fill="${INKT}">${r.n}</text>`
      + `<text data-mis="${r.n}" x="352" y="${y}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">${klaar ? `${km(r.mis)} km` : '…'}</text></g>`;
  });
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function tijdstapAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 22000, fasen: FASEN,
    naam: 'Dezelfde baan om de aarde, drie keer doorgerekend: met 12, met 50 en met 500 stappen per omloop. Hoe meer stappen, hoe beter de baan sluit.',
    teken: t => beeld(t, inst)
  };
}
