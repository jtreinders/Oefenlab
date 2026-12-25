/* De spuit met NO₂ — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een afgesloten spuit met het bruine mengsel 2 NO₂ ⇌ N₂O₄. De zuiger gaat erin: het gas wordt eerst donkerder
   (dezelfde moleculen in de helft van de ruimte) en daarna iets lichter (het evenwicht verschuift naar het kleurloze N₂O₄).

   Gebruik, in uitleghulp.js van dit lab (na `gedeeld/uitleghulp.js`, dat app.js al laadt):
     import { spuitAnimatie } from './spuit.js';
     spuitAnimatie('spuit-no2');
   en in de hulptekst: <div data-uh-anim="spuit-no2"></div>
   Een variant is een instelling, geen kopie:
     spuitAnimatie('spuit-ander', { model: { K: 60, no2: 0.02, volume: 50, factor: 0.55, bol: 0.15 } });
   De concentraties komen altijd uit `mengsel`: ze worden nergens met de hand ingevuld.

   Geen DOM: `mengsel`, `evenwicht`, `bollen`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/spuit-no2.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', DUW = '#c2410c', BRUIN = [139, 69, 19];   // inkt, bijtekst, duwpijl, de kleur van het gas (zoals het vat in het lab)
const MOL = { no2: '#8a4b0f', n2o4: '#fff' };                                          // één bolletje per NO₂ in de kleur van de stof; N₂O₄ is kleurloos
const klem = x => Math.max(0, Math.min(1, x));

/** De getallen van het model. Concentraties in mol/L, volume in mL, hoeveelheden in mmol.
    K: de evenwichtsconstante van 2 NO₂ ⇌ N₂O₄ (in L/mol) · no2: [NO₂] aan het begin; [N₂O₄] volgt daaruit, want het begin is een
    evenwicht · volume: het volume aan het begin · factor: het deel van het volume dat overblijft · tempo: de snelheidsconstante van
    de heenreactie (alleen het tempo hangt ervan af, niet waar het evenwicht komt te liggen) · half, eind: de reactietijd bij het
    derde en het laatste stilstaande beeld · bol: hoeveel mmol één getekend molecuul voorstelt · kleurMax: de [NO₂] waarbij het
    getekende gas helemaal bruin is. */
export const STANDAARD = { K: 170, no2: .01, volume: 60, factor: .5, tempo: 170, half: .1, eind: .9, bol: .1, kleurMax: .024 };
export const FASEN = 4;
const STAPPEN = 4000;

/* Het draaiboek: wanneer wat gebeurt, in de tijd van de animatie (0 tot 1). Elke fase begint op haar stilstaande beeld
   (0, 1/3, 2/3 en 1), staat daar even stil en loopt dan naar het volgende beeld toe. */
export const DRAAIBOEK = { duw: [.14, 1 / 3], eerst: [.43, 2 / 3], dan: [.73, 1] };
const deel = (x, [a, b]) => klem((x - a) / (b - a));
const vloeiend = u => u * u * (3 - 2 * u);

/** Het volume op tijdstip x, in mL. De zuiger gaat er één keer in en blijft dan staan. */
export const volume = (x, m = STANDAARD) => m.volume * (1 - (1 - m.factor) * vloeiend(deel(x, DRAAIBOEK.duw)));
/** Hoe lang de reactie op tijdstip x al loopt in het kleine volume. Tijdens het indrukken staat deze klok nog op nul:
    het indrukken gaat zo snel dat er nog niets reageert. Daarna loopt de film eerst vertraagd en dan versneld. */
export const reactietijd = (x, m = STANDAARD) => m.half * deel(x, DRAAIBOEK.eerst) + (m.eind - m.half) * deel(x, DRAAIBOEK.dan);

/** De twee reactiesnelheden bij een mengsel (in mol/L per tijdseenheid): heen botsen twee NO₂, terug valt één N₂O₄ uit elkaar. */
export const snelheden = (no2, n2o4, m = STANDAARD) => ({ heen: m.tempo * no2 * no2, terug: m.tempo / m.K * n2o4 });
/** De concentratiebreuk Q = [N₂O₄] / [NO₂]². */
export const Q = (no2, n2o4) => n2o4 / (no2 * no2);
/** Het evenwicht dat hoort bij een hoeveelheid stikstof (mol N per liter, in welke vorm ook): de oplossing van Q = K. */
export function evenwicht(stikstof, m = STANDAARD) {
  const no2 = (Math.sqrt(1 + 8 * m.K * stikstof) - 1) / (4 * m.K);
  return { no2, n2o4: (stikstof - no2) / 2 };
}
/** Het mengsel aan het begin: een evenwicht, dus [N₂O₄] = K · [NO₂]². */
export const begin = (m = STANDAARD) => ({ no2: m.no2, n2o4: m.K * m.no2 * m.no2 });

const tabellen = new Map();
/* Rekent de reactie in het kleine volume één keer door, in 4000 kleine stappen (middelpuntsmethode).
   Per stap: wat er heen reageert min wat er terug reageert. Uit twee NO₂ ontstaat één N₂O₄. */
function tabel(m) {
  const sleutel = JSON.stringify(m); if (tabellen.has(sleutel)) return tabellen.get(sleutel);
  const B = begin(m), h = m.eind / STAPPEN, no2 = [B.no2 / m.factor], n2o4 = [B.n2o4 / m.factor];
  const netto = (a, b) => { const s = snelheden(a, b, m); return s.heen - s.terug; };
  for (let i = 0; i < STAPPEN; i++) {
    const k1 = netto(no2[i], n2o4[i]), k2 = netto(no2[i] - h * k1, n2o4[i] + h / 2 * k1);
    no2.push(no2[i] - 2 * h * k2); n2o4.push(n2o4[i] + h * k2);
  }
  const T = { no2, n2o4 }; tabellen.set(sleutel, T); return T;
}
const lees = (lijst, u) => { const p = klem(u) * STAPPEN, i = Math.min(STAPPEN - 1, Math.floor(p)); return lijst[i] + (lijst[i + 1] - lijst[i]) * (p - i); };

/** Rekenmodel: het mengsel op tijdstip x (0 tot 1). Het volume, de twee concentraties, de hoeveelheden in mmol,
    de twee reactiesnelheden en Q. Tot de zuiger stilstaat verandert alleen het volume; daarna alleen het mengsel. */
export function mengsel(x, m = STANDAARD) {
  const V = volume(x, m), s = reactietijd(x, m), B = begin(m), T = tabel(m);
  const no2 = s > 0 ? lees(T.no2, s / m.eind) : B.no2 * m.volume / V, n2o4 = s > 0 ? lees(T.n2o4, s / m.eind) : B.n2o4 * m.volume / V;
  return { V, no2, n2o4, mmol: { no2: no2 * V, n2o4: n2o4 * V }, ...snelheden(no2, n2o4, m), Q: Q(no2, n2o4) };
}

/** De getekende moleculen. Eén bolletje stelt `bol` mmol voor. Aan het begin: de hoeveelheden, afgerond.
    Daarna telt `samen` hoe vaak twee NO₂ één N₂O₄ zijn geworden: de NO₂ die volgens het model verdween, gedeeld door twee, afgerond.
    Zo blijft het aantal atomen in het beeld altijd gelijk. `naar` zegt hoe ver het volgende paar al naar elkaar toe is (0 tot 1),
    `gloed` hoe vers de laatste botsing is (1 = net gebeurd, 0 = voorbij). */
export function bollen(x, m = STANDAARD) {
  const B = begin(m), no2 = Math.round(B.no2 * m.volume / m.bol), n2o4 = Math.round(B.n2o4 * m.volume / m.bol);
  const r = v => reactietijd(v, m) > 0 ? Math.max(0, (B.no2 * m.volume - mengsel(v, m).mmol.no2) / (2 * m.bol)) : 0,   // zolang er niets reageert: precies nul
  nu = r(x), totaal = Math.round(r(1)), samen = Math.min(totaal, Math.round(nu));
  const van = Math.max(0, samen - .5);
  return { no2: no2 - 2 * samen, n2o4: n2o4 + samen, samen, totaal,
    naar: samen < totaal ? klem((nu - van) / (samen + .5 - van)) : 0, gloed: samen ? klem(1 - (nu - (samen - .5)) / .2) : 0 };
}

const model = inst => {
  const m = { ...STANDAARD, ...(inst && inst.model) }, b = bollen(0, m), rijen = Math.ceil((b.no2 + b.n2o4) / KOLOMMEN);
  if (!(m.factor > 0 && m.factor < 1)) throw new Error('spuit: de zuiger moet erin gaan (factor tussen 0 en 1)');
  if (b.no2 < 2 || bollen(1, m).totaal < 1) throw new Error('spuit: met deze getallen is er geen botsing te zien; kies een kleinere bol');
  if (Math.floor(b.no2 / 2) > rijen || rijen > 6 || (GB * m.factor - 2 * RAND) / KOLOMMEN < 2 * (HALF + RB) + 3) throw new Error('spuit: de moleculen passen niet in de tekening; kies een grotere bol of druk de zuiger minder ver in');
  return m;
};
/** Wat er op tijdstip t te zien is: de fase (welke zin), het mengsel, de moleculen, of de zuiger beweegt en de stand:
    begin · duwen · ingedrukt (de reactie loopt nog niet) · verschuift · nieuw (het nieuwe evenwicht). */
export function toestand(t, inst) {
  const m = model(inst), u = deel(t, DRAAIBOEK.duw);
  const s = reactietijd(t, m), duwt = u > 0 && u < 1;
  return { ...mengsel(t, m), fase: Math.min(FASEN - 1, Math.floor(t * (FASEN - 1) + 1e-9)), bollen: bollen(t, m), duwt,
    stand: duwt ? 'duwen' : u < 1 ? 'begin' : s === 0 ? 'ingedrukt' : s < m.eind ? 'verschuift' : 'nieuw' };
}

/** Een concentratie zoals hij in het beeld en in de zinnen staat: vier decimalen, met een komma. */
export const molL = x => x.toFixed(4).replace('.', ',');
/** Hoe bruin het getekende gas is: recht evenredig met [NO₂]. Je kijkt van opzij door de spuit, dus de laag gas blijft even dik. */
export const dekking = (no2, m = STANDAARD) => klem(no2 / m.kleurMax);

const STIL = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model: [NO₂] op het stilstaande beeld van die fase. */
export function teksten(inst) {
  const m = model(inst), c = STIL.map(x => molL(mengsel(x, m).no2));
  return [
    `Er is evenwicht. Aan het begin is [NO₂] ${c[0]} mol/L: het gas is lichtbruin. Dan gaat de zuiger erin.`,
    `Vlak na het indrukken is er nog niets gereageerd. Dezelfde moleculen zitten in minder ruimte: [NO₂] is ${c[1]} mol/L. Het gas is donkerder. Dan verschuift het evenwicht.`,
    `Twee NO₂ botsen en vormen samen één N₂O₄. Dat gebeurt nu vaker dan andersom. Er verdwijnt bruin NO₂: [NO₂] is al gezakt naar ${c[2]} mol/L. Het gas wordt lichter.`,
    `Er is een nieuw evenwicht: [NO₂] is ${c[3]} mol/L. Dat is minder dan vlak na het indrukken (${c[1]}), maar meer dan aan het begin (${c[0]}). Het gas blijft donkerder dan aan het begin.`
  ];
}
const TITELS = { begin: 'Evenwicht', duwen: 'De zuiger gaat erin', ingedrukt: 'Net ingedrukt', verschuift: 'Het evenwicht verschuift', nieuw: 'Nieuw evenwicht' };
const STALEN = ['begin', 'net ingedrukt', 'nieuw evenwicht'];

/* Maten van de tekening (viewBox 360 × 266). De spuit ligt op zijn kant: links de afgesloten punt, rechts de zuiger. */
const GX = 28, GB = 170, Y0 = 36, HG = 96, MIDY = Y0 + HG / 2, EIND = 214, ZUIGER = 9, STANG = 96, KOLOMMEN = 3, RAND = 12, RB = 4.2, HALF = 3.4;
/** De plek van de zuiger (de kant van het gas) bij een volume. */
export const zuigerX = (V, m = STANDAARD) => GX + GB * V / m.volume;
const f1 = x => x.toFixed(1);
const bal = (x, y, kleur, dek = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${RB}" fill="${kleur}" fill-opacity="${dek}" stroke="${INKT}" stroke-width="1.3"/>`;
/* Eén NO₂ is één bruin bolletje. Eén N₂O₄ is twee bolletjes aan elkaar, zonder kleur. */
const no2Vorm = (x, y) => bal(x, y, MOL.no2);
const n2o4Vorm = (x, y) => bal(x - HALF, y, MOL.n2o4, .85) + bal(x + HALF, y, MOL.n2o4, .85);

/** De plekken van de moleculen in het gas, als deel van de breedte en de hoogte (0 tot 1). Paren NO₂ die samen N₂O₄ kunnen worden,
    staan naast elkaar. Geeft { paren: [[links, rechts], …], los: […], dubbel: […] }. */
export function plekken(m = STANDAARD) {
  const b = bollen(0, m), rijen = Math.ceil((b.no2 + b.n2o4) / KOLOMMEN), plek = (k, r) => ({ u: (k + .5) / KOLOMMEN + (r % 2 ? .045 : -.045), v: (r + .5) / rijen });   // de rijen verspringen een beetje
  const midden = (rijen - 1) / 2 - .1, opAfstand = (a, c) => Math.abs(a - midden) - Math.abs(c - midden), alle = [...Array(rijen).keys()];
  /* de paren staan verspreid: eerst de even rijen (vanaf het midden), dan de oneven, om en om links en rechts */
  const paarRijen = [...alle.filter(r => r % 2 === 0).sort(opAfstand), ...alle.filter(r => r % 2 === 1).sort(opAfstand)].slice(0, Math.floor(b.no2 / 2));
  const kolom = i => i % 2, paren = paarRijen.map((r, i) => [plek(kolom(i), r), plek(kolom(i) + 1, r)]), vrij = [];
  for (let r = 0; r < rijen; r++) for (let k = 0; k < KOLOMMEN; k++) { const i = paarRijen.indexOf(r); if (i < 0 || k < kolom(i) || k > kolom(i) + 1) vrij.push(plek(k, r)); }
  return { paren, los: vrij.splice(0, b.no2 % 2), dubbel: vrij.slice(0, b.n2o4) };
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), xp = zuigerX(S.V, m), P = plekken(m), b = S.bollen;
  const px = p => GX + RAND + p.u * (xp - GX - 2 * RAND), py = p => Y0 + 4 + p.v * (HG - 8);
  let s = `<svg viewBox="0 0 360 266" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-stand="${S.stand}" x="14" y="22" font-size="17" font-weight="700" fill="${INKT}">${TITELS[S.stand]}</text>`;
  /* het gas: hoe meer NO₂ per liter, hoe bruiner */
  s += `<rect data-gas="${molL(S.no2)}" x="${GX}" y="${Y0}" width="${f1(xp - GX)}" height="${HG}" fill="rgb(${BRUIN})" fill-opacity="${dekking(S.no2, m).toFixed(3)}"/>`;
  /* de moleculen: N₂O₄ die er al was, NO₂ die los blijft, en de paren NO₂ (al samen, onderweg of nog los) */
  for (const p of P.dubbel) s += `<g data-mol="n2o4">${n2o4Vorm(px(p), py(p))}</g>`;
  for (const p of P.los) s += `<g data-mol="no2">${no2Vorm(px(p), py(p))}</g>`;
  P.paren.forEach(([a, c], i) => {
    const mx = (px(a) + px(c)) / 2, y = py(a);
    if (i < b.samen) {
      if (i === b.samen - 1 && b.gloed > 0) s += `<circle data-gloed cx="${f1(mx)}" cy="${f1(y)}" r="13" fill="rgb(240,180,20)" fill-opacity="${(.55 * b.gloed).toFixed(3)}"/>`;
      s += `<g data-mol="n2o4" data-nieuw>${n2o4Vorm(mx, y)}</g>`;
    } else {
      const n = i === b.samen ? vloeiend(b.naar) : 0, xa = px(a) + (mx - HALF - px(a)) * n, xc = px(c) + (mx + HALF - px(c)) * n;
      s += `<g data-mol="no2"${n ? ' data-naar' : ''}>${no2Vorm(xa, y)}</g><g data-mol="no2"${n ? ' data-naar' : ''}>${no2Vorm(xc, y)}</g>`;
    }
  });
  /* de spuit: links dicht (een dop op de punt), rechts open voor de zuiger. Maatstreepjes onder de cilinder. */
  s += `<rect x="6" y="${MIDY - 7}" width="9" height="14" rx="2" fill="${INKT}"/><path d="M${GX} ${MIDY - 5}H15M${GX} ${MIDY + 5}H15" stroke="${INKT}" stroke-width="2.5"/>`;
  s += `<path d="M${EIND} ${Y0 - 9}V${Y0}H${GX}V${Y0 + HG}H${EIND}V${Y0 + HG + 9}" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`;
  for (let i = 0; i <= 6; i++) { const x = GX + GB * i / 6, lang = i % 3 === 0; s += `<line x1="${f1(x)}" y1="${Y0 + HG + 2}" x2="${f1(x)}" y2="${Y0 + HG + (lang ? 10 : 6)}" stroke="${lang ? INKT : ZACHT}" stroke-width="${lang ? 2 : 1.2}"/>`; }
  for (const deelV of [.5, 1]) s += `<text x="${f1(GX + GB * deelV)}" y="${Y0 + HG + 26}" font-size="14" text-anchor="middle" fill="${INKT}"><tspan data-ml>${Math.round(m.volume * deelV)}</tspan> mL</text>`;
  /* de zuiger met stang en duimplaat; een pijl zolang er geduwd wordt */
  s += `<rect data-zuiger x="${f1(xp)}" y="${Y0 + 1.5}" width="${ZUIGER}" height="${HG - 3}" fill="${ZACHT}" stroke="${INKT}" stroke-width="2"/>`;
  s += `<rect x="${f1(xp + ZUIGER)}" y="${MIDY - 5}" width="${STANG}" height="10" fill="#fff" stroke="${INKT}" stroke-width="2"/><line x1="${f1(xp + ZUIGER + STANG)}" y1="${MIDY - 22}" x2="${f1(xp + ZUIGER + STANG)}" y2="${MIDY + 22}" stroke="${INKT}" stroke-width="4.5" stroke-linecap="round"/>`;
  if (S.duwt) { const x = xp + ZUIGER + STANG + 9; s += `<g data-duw><line x1="${f1(x + 10)}" y1="${MIDY}" x2="${f1(x + 34)}" y2="${MIDY}" stroke="${DUW}" stroke-width="4"/><path d="M${f1(x)} ${MIDY}l11 -8v16z" fill="${DUW}"/></g>`; }
  /* de twee concentraties, met het molecuul erbij */
  for (const [k, naam, bij, cx] of [['no2', '[NO₂]', 'bruin', 92], ['n2o4', '[N₂O₄]', 'kleurloos', 268]]) {
    s += k === 'no2' ? no2Vorm(cx - 58, 175) : n2o4Vorm(cx - 72, 175);
    s += `<text x="${cx + 8}" y="180" font-size="15" text-anchor="middle" fill="${INKT}">${naam} <tspan font-size="14">(${bij})</tspan></text>`;
    s += `<text x="${cx}" y="202" text-anchor="middle" fill="${INKT}"><tspan data-conc="${k}" font-size="19" font-weight="700">${molL(S[k])}</tspan><tspan font-size="14"> mol/L</tspan></text>`;
  }
  /* de kleur op de drie momenten, om te vergelijken: een staal verschijnt zodra dat moment bereikt is */
  STALEN.forEach((naam, i) => {
    const x = 14 + i * 116, er = S.fase >= [0, 1, 3][i], c = mengsel([0, 1 / 3, 1][i], m).no2;
    s += er ? `<rect data-staal="${i}" data-no2="${molL(c)}" x="${x}" y="216" width="100" height="22" fill="rgb(${BRUIN})" fill-opacity="${dekking(c, m).toFixed(3)}" stroke="${INKT}" stroke-width="1.5"/>`
      : `<rect x="${x}" y="216" width="100" height="22" fill="none" stroke="${ZACHT}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
    s += `<text x="${x + 50}" y="255" font-size="14" text-anchor="middle" fill="${er ? INKT : ZACHT}">${naam}</text>`;
  });
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met eventueel andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function spuitAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);
  window.UitlegHulp.animaties[naam] = {
    duur: 21000, fasen: FASEN,
    naam: 'Een afgesloten spuit met bruin gas. De zuiger gaat erin: het gas wordt eerst donkerder en daarna iets lichter, doordat twee NO₂ samen één kleurloos N₂O₄ vormen.',
    teken: t => beeld(t, inst)
  };
}
