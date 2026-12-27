/* Scherpstellen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Kringspier (in het straalvormig lichaam), lensbandjes en lens samen in beeld, van ver naar dichtbij. Links van voren: de spier is een ring om de lens.
   Rechts van opzij: de lens en het licht. De spier trekt samen, de ring wordt nauwer, de bandjes worden slap en de lens
   veert terug naar zijn eigen bolle vorm. Samentrekken geeft hier dus juist slappe bandjes.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { scherpstelAnimatie } from './scherpstellen.js';
     scherpstelAnimatie('scherpstellen');
   en in de hulptekst: <div data-uh-anim="scherpstellen"></div>
   Een variant is een instelling, geen kopie:
     scherpstelAnimatie('scherpstellen-stijf', { spier: 'de ringspier', model: { lensVrij: 4.65, dikVrij: 3.93, band: 1.5 } });   // een lens die minder bol kan worden
   `spier` is de naam van de spier met lidwoord, `model` verandert getallen van het rekenmodel.
   De bolling van de lens en de plek van het beeld komen altijd uit `evenwicht` en `oog`.

   Geen DOM: `evenwicht`, `oog`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/scherpstellen.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e';
/* Kleuren uit het procesbeeld van het lab (processen.js, scherpstellen). */
const SPIER = '#d8665c', SPIERRAND = '#8e2f28', BAND = '#8a6a3a', LENS = '#b9dcef', LENSRAND = '#1d5fb8', LICHT = '#e0a800', VLIES = '#46658f', NET = '#c65a4a';
const klem = x => Math.max(0, Math.min(1, x)), zacht = u => u * u * (3 - 2 * u), EPS = 1e-9;

/** De getallen van het model. Lengtes in mm, sterktes in dioptrie.
    ringWijd, ringNauw: de straal van de opening in de kringspier, ontspannen en samengetrokken · band: de lengte van een lensbandje
    als er niet aan getrokken wordt · lensVrij, dikVrij: de straal en de dikte van de lens als niets eraan trekt (zijn eigen vorm) ·
    stijf: hoeveel stijver de bandjes zijn dan de lens · nLens, nVocht: de brekingsindex van de lens en van het vocht eromheen ·
    hoornvlies: de sterkte van het hoornvlies. */
export const STANDAARD = { ringWijd: 6.5, ringNauw: 6, band: 1.65, lensVrij: 4.5, dikVrij: 4.2, stijf: 6, nLens: 1.42, nVocht: 1.336, hoornvlies: 43 };

function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, s = slapVanaf(m);
  if (!(m.ringWijd > m.ringNauw && m.stijf > 0 && m.nLens > m.nVocht)) throw new Error('scherpstellen: de ring moet nauwer kunnen worden en de lens moet het licht breken');
  if (!(s > .5 && s < .9)) throw new Error('scherpstellen: de bandjes moeten strak staan bij een ontspannen spier en slap worden voordat de spier helemaal is samengetrokken');
  return m;
}

/** De opening in de kringspier (straal) bij een aanspanning van 0 (ontspannen) tot 1 (helemaal samengetrokken). Dit is de aandrijving van het model. */
export const ring = (aan, m = STANDAARD) => m.ringWijd - klem(aan) * (m.ringWijd - m.ringNauw);
/** De aanspanning waarbij de bandjes precies slap worden: de ruimte tussen ring en vrije lens is dan zo lang als een bandje. */
export const slapVanaf = (m = STANDAARD) => (m.ringWijd - m.lensVrij - m.band) / (m.ringWijd - m.ringNauw);

/** Rekenmodel, deel 1: de krachten. De lens is veerkrachtig en wil terug naar zijn eigen vorm (straal lensVrij).
    De bandjes zitten tussen de ring en de rand van de lens. Ze kunnen alleen trekken, niet duwen.
    - Is de ruimte tussen ring en lens groter dan een bandje lang is, dan staan de bandjes strak. Ze rekken de lens op tot
      de trekkracht van de bandjes even groot is als de veerkracht van de lens: stijf × rek = lens − lensVrij.
    - Is de ruimte kleiner, dan hangen de bandjes slap (speling > 0). Er trekt niets: de lens heeft zijn eigen vorm.
    De hoeveelheid lens blijft gelijk: wordt de straal kleiner, dan wordt de lens dikker (dikte × straal² is constant).
    `sterkte` volgt uit de bolling: een dunne lens met twee gelijke bolle kanten, kromtestraal = straal² / halve dikte. */
export function evenwicht(aan, m = STANDAARD) {
  const r = ring(aan, m), strak = r - m.lensVrij > m.band;
  const lens = strak ? (m.lensVrij + m.stijf * (r - m.band)) / (1 + m.stijf) : m.lensVrij;
  const rek = strak ? r - lens - m.band : 0, dikte = m.dikVrij * (m.lensVrij / lens) ** 2, kromte = lens * lens / (dikte / 2);
  return { ring: r, lens, rek, kracht: m.stijf * rek, speling: strak ? 0 : m.band - (r - lens), dikte, kromte, sterkte: 2 * (m.nLens - m.nVocht) / (kromte / 1000) };
}

/** De plek van het netvlies (mm achter de lens): daar valt het beeld van iets ver weg als de spier ontspannen is. Een oog zonder bril. */
export const netvlies = (m = STANDAARD) => 1000 * m.nVocht / (m.hoornvlies + evenwicht(0, m).sterkte);
/** Hoeveel sterker het oog wordt als de bandjes slap zijn, en de afstand (in m) waarop je dan scherp ziet. Die afstand is het voorwerp dichtbij. */
export const bereik = (m = STANDAARD) => evenwicht(1, m).sterkte - evenwicht(0, m).sterkte;
export const dichtbij = (m = STANDAARD) => 1 / bereik(m);

/** Rekenmodel, deel 2: het beeld. Hoornvlies en lens samen breken het licht. `nabij` is 1 / de afstand van het voorwerp in m
    (0 = heel ver weg). Het beeld valt waar de gebroken stralen samenkomen: nVocht / (sterkte − nabij), in mm achter de lens.
    `achter` is hoeveel mm dat achter het netvlies is; bij 0 is het beeld scherp. */
export function oog(aan, nabij, m = STANDAARD) {
  const E = evenwicht(aan, m), beeld = 1000 * m.nVocht / (m.hoornvlies + E.sterkte - nabij), achter = beeld - netvlies(m);
  return { ...E, nabij, beeld, achter, scherp: Math.abs(achter) < .05 };
}

export const FASEN = 4;
/* De tijdlijn: het voorwerp komt dichtbij tussen KOMT[0] en KOMT[1], de spier trekt samen tussen TREKT[0] en TREKT[1]. */
const KOMT = [.12, .3], TREKT = [.42, .86];
/** De grenzen tussen de vier fasen: het voorwerp komt dichtbij, de spier gaat samentrekken, de bandjes worden slap.
    De laatste grens komt uit het model. Bij "minder beweging" toont de leerling t = 0, 1/3, 2/3 en 1:
    met de standaardgetallen is dat precies één beeld per fase (de test bewaakt dat). */
export const grenzen = (m = STANDAARD) => [KOMT[0], TREKT[0], TREKT[0] + slapVanaf(m) * (TREKT[1] - TREKT[0])];

/** Wat er op tijdstip t (0 tot 1) te zien is: de fase, hoe ver de spier is aangespannen, hoe dichtbij het voorwerp is (0 tot 1)
    en alles wat het model daaruit berekent. `trek` is de trekkracht van de bandjes als deel van die bij een ontspannen spier. */
export function toestand(t, inst) {
  const m = model(inst), T = klem(t), aan = klem((T - TREKT[0]) / (TREKT[1] - TREKT[0])), nader = zacht(klem((T - KOMT[0]) / (KOMT[1] - KOMT[0])));
  const O = oog(aan, nader * bereik(m), m);
  return { ...O, aan, nader, fase: grenzen(m).filter(g => T >= g - EPS).length, trek: O.kracht / evenwicht(0, m).kracht, bandjes: O.speling > 0 ? 'slap' : aan > 0 ? 'minder strak' : 'strak' };
}

/** Een lengte zoals hij in het beeld en in de zinnen staat: één decimaal, met een komma. */
export const mm = x => x.toFixed(1).replace('.', ',');
const hoofd = s => s[0].toUpperCase() + s.slice(1);
/* `spier` = de naam met lidwoord, `waar` = waar de spier zit; dat staat alleen in de eerste zin (besluit JT 27-12-2026, #2380). */
const NAMEN = { spier: 'de kringspier', waar: ' in het straalvormig lichaam' };

/** De vier vaste zinnen, één per fase. Elk getal komt uit het model, op het stilstaande beeld van die fase. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = Array.from({ length: FASEN }, (_, i) => toestand(i / (FASEN - 1), inst));
  return [
    `Je kijkt ver weg. ${hoofd(I.spier)}${I.waar} is ontspannen: de opening is ${mm(2 * S[0].ring)} mm wijd. De lensbandjes staan strak en trekken de lens plat: ${mm(S[0].dikte)} mm dik. Het beeld valt op het netvlies.`,
    `Nu kijk je naar iets op ${Math.round(100 * dichtbij(m))} cm. ${hoofd(I.spier)} is nog ontspannen en de lens is nog plat. Het beeld valt ${mm(S[1].achter)} mm achter het netvlies: je ziet wazig.`,
    `${hoofd(I.spier)} trekt samen. De opening wordt nauwer: ${mm(2 * S[2].ring)} mm. De lensbandjes trekken minder hard. De lens veert terug en wordt boller: ${mm(S[2].dikte)} mm dik. Het beeld valt nog ${mm(S[2].achter)} mm achter het netvlies.`,
    `${hoofd(I.spier)} is samengetrokken: de opening is nog ${mm(2 * S[3].ring)} mm. De lensbandjes hangen slap. De lens heeft zijn eigen bolle vorm: ${mm(S[3].dikte)} mm dik. Het beeld valt weer op het netvlies.`
  ];
}

/* Maten van de tekening (viewBox 360 × 292). Links van voren (middelpunt VX, CY), rechts van opzij (lens op LX, as op CY).
   De getallen in het beeld zijn die van het model. De veranderingen zijn UIT keer zo groot getekend, anders zie je ze niet:
   in een echt oog is het verschil tussen ver en dichtbij een paar tienden van een millimeter. */
export const UIT = 2.5;
const VX = 78, CY = 126, PV = 8, BUITEN = 62, LX = 214, PR = 7, PA = 4.6, HV = 184, BRON = 154, H = 14, AANTAL = 12;
/** Een maat van het model op de tekening: de waarde bij een ontspannen spier plus UIT keer de verandering, in px. */
export const getekend = (waarde, rust, schaal) => schaal * (rust + UIT * (waarde - rust));
/** Hoe ver een slap bandje doorhangt (px): een boogje dat `speling` langer is dan de ruimte die het overbrugt. Strak = 0. */
export const doorhang = (speling, ruimte) => speling > 0 ? 2 / Math.PI * Math.sqrt(speling * ruimte) : 0;
/** De plekken op de tekening die uit het model volgen: de opening en de lens van voren en van opzij, het netvlies en het beeld. */
export function plekken(S, m = STANDAARD) {
  const R = evenwicht(0, m), net = LX + PA * netvlies(m);
  const voor = { ring: getekend(S.ring, R.ring, PV), lens: getekend(S.lens, R.lens, PV) }, zij = { ring: getekend(S.ring, R.ring, PR), lens: getekend(S.lens, R.lens, PR), dik: getekend(S.dikte, R.dikte, PA) };
  return { voor, zij, hangVoor: doorhang(UIT * PV * S.speling, voor.ring - voor.lens), hangZij: doorhang(UIT * PR * S.speling, zij.ring - zij.lens), net, beeld: net + UIT * PA * S.achter };
}
const f1 = x => x.toFixed(1);

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), P = plekken(S, m), dik = (2 + 1.2 * S.trek).toFixed(2);
  let s = `<svg viewBox="0 0 360 292" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-kijkt="${S.nader > .5 ? 'dichtbij' : 'ver'}" x="14" y="22" font-size="17" font-weight="700" fill="${INKT}">Je kijkt ${S.nader > .5 ? 'dichtbij' : 'ver weg'}</text>`;
  s += `<text x="${VX}" y="46" font-size="14" text-anchor="middle" fill="${ZACHT}">van voren</text><text x="262" y="46" font-size="14" text-anchor="middle" fill="${ZACHT}">van opzij</text>`;

  /* van voren: de spier is een ring. De buitenkant zit vast; trekt de spier samen, dan wordt de opening nauwer en de ring dikker. */
  s += `<circle cx="${VX}" cy="${CY}" r="${BUITEN}" fill="${SPIER}" stroke="${SPIERRAND}" stroke-width="2"/>`;
  s += `<circle data-opening="voor" cx="${VX}" cy="${CY}" r="${f1(P.voor.ring)}" fill="#fff" stroke="${SPIERRAND}" stroke-width="2"/>`;
  s += `<circle cx="${VX}" cy="${CY}" r="${f1((BUITEN + P.voor.ring) / 2)}" fill="none" stroke="${SPIERRAND}" stroke-width="1.4" stroke-dasharray="7 5"/>`;   // de vezels lopen in het rond
  for (let i = 0; i < AANTAL; i++) {
    const h = 2 * Math.PI * (i + .5) / AANTAL, c = Math.cos(h), z = Math.sin(h), mid = (P.voor.ring + P.voor.lens) / 2, b = 2 * P.hangVoor;
    s += `<path data-band="voor" d="M${f1(VX + c * P.voor.ring)} ${f1(CY + z * P.voor.ring)}Q${f1(VX + c * mid - z * b)} ${f1(CY + z * mid + c * b)} ${f1(VX + c * P.voor.lens)} ${f1(CY + z * P.voor.lens)}" fill="none" stroke="${BAND}" stroke-width="${dik}" stroke-linecap="round"/>`;
  }
  s += `<circle data-lens="voor" cx="${VX}" cy="${CY}" r="${f1(P.voor.lens)}" fill="${LENS}" stroke="${LENSRAND}" stroke-width="2.4"/>`;

  /* van opzij: hoornvlies, spier (boven en onder doorgesneden), bandjes, lens en netvlies */
  s += `<path d="M${HV + 8} ${CY - 44}Q${HV - 8} ${CY} ${HV + 8} ${CY + 44}" fill="none" stroke="${VLIES}" stroke-width="3" stroke-linecap="round"/>`;
  s += `<path d="M${f1(P.net - 12)} ${CY - 50}Q${f1(P.net + 12)} ${CY} ${f1(P.net - 12)} ${CY + 50}" fill="none" stroke="${NET}" stroke-width="3.5" stroke-linecap="round"/>`;
  const buiten = PR * evenwicht(0, m).ring + 12;
  for (const r of [-1, 1]) {
    s += `<ellipse data-spier="zij" cx="${LX}" cy="${f1(CY + r * (buiten + P.zij.ring) / 2)}" rx="9" ry="${f1((buiten - P.zij.ring) / 2)}" fill="${SPIER}" stroke="${SPIERRAND}" stroke-width="2"/>`;
    for (const k of [-4, 0, 4]) s += `<path data-band="zij" d="M${LX + k} ${f1(CY + r * P.zij.ring)}Q${f1(LX + k + 2 * P.hangZij * (k < 0 ? -1 : 1))} ${f1(CY + r * (P.zij.ring + P.zij.lens) / 2)} ${f1(LX + k * .5)} ${f1(CY + r * P.zij.lens)}" fill="none" stroke="${BAND}" stroke-width="${dik}" stroke-linecap="round"/>`;
  }
  /* het licht: van het voorwerp naar het hoornvlies, door de lens, naar de plek waar de stralen samenkomen.
     Voorbij het netvlies zijn de stralen gestippeld: daar komt het licht niet. De afstand tot het voorwerp is niet op schaal. */
  for (const r of [-1, 1]) {
    const y0 = CY + r * (H + 2) * (1 - S.nader), yn = CY + r * H * (P.beeld - P.net) / (P.beeld - LX);
    s += `<path data-straal d="M${f1(BRON + 6 * S.nader)} ${f1(y0)}L${HV + 1} ${CY + r * (H + 2)}L${LX} ${CY + r * H}L${f1(P.net)} ${f1(yn)}" fill="none" stroke="${LICHT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (!S.scherp) s += `<path data-voorbij d="M${f1(P.net)} ${f1(yn)}L${f1(P.beeld)} ${CY}" fill="none" stroke="${LICHT}" stroke-width="2.4" stroke-dasharray="4 4"/>`;
  }
  if (S.nader > .02) s += `<circle cx="${f1(BRON + 6 * S.nader)}" cy="${CY}" r="${f1(4.5 * S.nader)}" fill="${INKT}"/>`;   // het voorwerp dichtbij
  s += `<ellipse data-lens="zij" cx="${LX}" cy="${CY}" rx="${f1(P.zij.dik / 2)}" ry="${f1(P.zij.lens)}" fill="${LENS}" fill-opacity=".85" stroke="${LENSRAND}" stroke-width="2.4"/>`;
  s += `<circle data-beeld="${S.scherp ? 'scherp' : 'wazig'}" cx="${f1(P.beeld)}" cy="${CY}" r="4" fill="${S.scherp ? INKT : '#fff'}" stroke="${INKT}" stroke-width="2"/>`;

  /* de getallen en de toestand in woorden */
  s += `<text x="${VX}" y="212" text-anchor="middle" fill="${INKT}"><tspan font-size="14">opening </tspan><tspan data-maat="opening" font-size="19" font-weight="700">${mm(2 * S.ring)}</tspan><tspan font-size="14"> mm</tspan></text>`;
  s += `<text x="262" y="212" text-anchor="middle" fill="${INKT}"><tspan font-size="14">lens </tspan><tspan data-maat="dikte" font-size="19" font-weight="700">${mm(S.dikte)}</tspan><tspan font-size="14"> mm dik</tspan></text>`;
  s += `<text data-bandjes="${S.bandjes}" x="${VX}" y="236" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">bandjes ${S.bandjes}</text>`;
  s += `<text x="262" y="236" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">beeld ${S.scherp ? 'scherp' : 'wazig'}</text>`;
  /* legenda */
  const leg = (x, y, teken, naam) => `${teken(x, y - 5)}<text x="${x + 24}" y="${y}" font-size="14" fill="${INKT}">${naam}</text>`;
  const blok = kl => (x, y) => `<rect x="${x}" y="${y - 6}" width="16" height="12" rx="3" fill="${kl[0]}" stroke="${kl[1]}" stroke-width="1.6"/>`, lijn = (kl, d) => (x, y) => `<line x1="${x}" y1="${y}" x2="${x + 16}" y2="${y}" stroke="${kl}" stroke-width="${d}" stroke-linecap="round"/>`;
  s += leg(14, 264, blok([SPIER, SPIERRAND]), 'kringspier') + leg(134, 264, lijn(BAND, 2.8), 'lensbandjes') + leg(256, 264, blok([LENS, LENSRAND]), 'lens');
  s += leg(14, 284, lijn(VLIES, 3), 'hoornvlies') + leg(134, 284, lijn(NET, 3.5), 'netvlies') + leg(256, 284, lijn(LICHT, 3), 'licht');
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met eventueel andere getallen als instelling. Een instelling waarbij de zinnen niet
    kloppen (bandjes die nooit slap worden) wordt geweigerd. Doet niets buiten de browser (of het controlescript). */
export function scherpstelAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);
  window.UitlegHulp.animaties[naam] = {
    duur: 20000, fasen: FASEN,
    naam: 'Kringspier in het straalvormig lichaam, lensbandjes en lens, van voren en van opzij. Je kijkt eerst ver weg en dan dichtbij. De spier trekt samen, de opening wordt nauwer, de bandjes worden slap en de lens wordt boller.',
    teken: t => beeld(t, inst)
  };
}
