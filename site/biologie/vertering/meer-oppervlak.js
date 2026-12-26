/* Meer oppervlak — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Eén blokje wordt in elke richting doormidden gesneden: 8 blokjes. Daarna elk blokje nog een keer: 64 blokjes.
   De hoeveelheid blijft gelijk. Een teller toont het totale oppervlak. De oude buitenkant en de nieuwe snijvlakken
   hebben elk een eigen kleur; staafjes laten na elke ronde zien hoeveel er van elk is.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { blokjesAnimatie } from './meer-oppervlak.js';
     blokjesAnimatie('meer-oppervlak');
   en in de hulptekst: <div data-uh-anim="meer-oppervlak"></div>
   Een variant is een instelling, geen kopie:
     blokjesAnimatie('boter', { blok: 'blokje', blokken: 'blokjes', stof: 'boter', model: { ribbe: 4 } });
   `blok` en `blokken` zijn de naam van een stukje, `stof` waar het van is. `model` verandert getallen van het rekenmodel.
   De oppervlakken komen altijd uit `verdeel`.

   Geen DOM: `verdeel`, `snijvlakken`, `toestand`, `plekken`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/meer-oppervlak.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e';
/* Kleuren uit het lab: het vet (geel, zoals de vetdruppel) en de plek waar lipase bij kan (roze, zoals lipase en de darmvlokken).
   Drie tinten per soort: bovenkant, linkervlak, rechtervlak. De eerste tint staat ook in de legenda en in de staafjes. */
const BUITEN = ['#f8dd84', '#efcf68', '#e4bf4e'], BUITENRAND = '#b58a1a';
const SNIJ = ['#efc0ca', '#e5a3b1', '#d98497'], SNIJRAND = '#c2415f';
const klem = x => Math.max(0, Math.min(1, x)), EPS = 1e-9, zacht = u => u * u * (3 - 2 * u);

/** De getallen van het model. ribbe: de ribbe van het hele blokje in cm. */
export const STANDAARD = { ribbe: 2 };
/** Een kubus heeft 6 vlakken. Bij elke ronde gaat elke ribbe in 2 stukken. De animatie laat 2 ronden zien. */
export const VLAKKEN = 6, DELEN = 2, RONDEN = 2;

function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) };
  if (!(m.ribbe > 0)) throw new Error('meer-oppervlak: de ribbe moet groter zijn dan 0');
  return m;
}

/** Het rekenmodel. Na `ronden` keer snijden: elke ribbe is in `per` stukken verdeeld, dus er zijn per³ blokjes.
    Elk blokje is een kubus: 6 vlakken van ribbe × ribbe. Het totale oppervlak is alle blokjes samen.
    `buiten` is het oppervlak dat er vanaf het begin was, `snij` wat er door het snijden bij is gekomen. */
export function verdeel(ronden, m = STANDAARD) {
  const per = DELEN ** ronden, aantal = per ** 3, ribbe = m.ribbe / per, perBlokje = VLAKKEN * ribbe * ribbe;
  const totaal = aantal * perBlokje, buiten = VLAKKEN * m.ribbe * m.ribbe;
  return { ronden, per, aantal, ribbe, perBlokje, totaal, buiten, snij: totaal - buiten, inhoud: aantal * ribbe ** 3 };
}
/** Dezelfde snijvlakken, op een andere manier geteld: 3 richtingen, per richting (per − 1) sneden door het hele blokje,
    en elke snede geeft 2 nieuwe vlakken van ribbe × ribbe. De test vergelijkt dit met `verdeel`. */
export const snijvlakken = (ronden, m = STANDAARD) => 3 * (DELEN ** ronden - 1) * 2 * m.ribbe * m.ribbe;

export const FASEN = 5;
/** De grenzen tussen de fasen. Een ronde is klaar op het moment dat de blokjes loskomen (fase 2 en fase 4): dan springt de teller.
    De tijden 0, 0,25, 0,5, 0,75 en 1 vallen elk in een eigen fase en geven een af beeld: de beelden bij "minder beweging". */
export const GRENS = [0, .16, .32, .64, .80];
const LIJN = .06, SCHUIF = .13;   // zo lang duurt het tekenen van de snijlijnen en het uit elkaar schuiven

/** Wat er op tijdstip t (0 tot 1) te zien is: de fase, de stand van het model, hoe ver de snijlijnen getekend zijn (0 tot 1)
    en hoe ver de blokjes van ronde 1 en ronde 2 uit elkaar geschoven zijn (0 tot 1). */
export function toestand(t, inst) {
  const m = model(inst), T = klem(t);
  let fase = 0; for (let i = 1; i < FASEN; i++) if (T >= GRENS[i] - EPS) fase = i;
  const ronden = fase >= 4 ? 2 : fase >= 2 ? 1 : 0, deel = d => klem((T - GRENS[fase]) / d);
  return {
    ...verdeel(ronden, m), fase,
    lijnen: fase === 1 || fase === 3 ? deel(LIJN) : 0,
    open: [fase > 2 ? 1 : fase === 2 ? zacht(deel(SCHUIF)) : 0, fase === 4 ? zacht(deel(SCHUIF)) : 0]
  };
}

/** Een maat of oppervlak zoals het in het beeld en in de zinnen staat: hoogstens twee decimalen, met een komma. */
export const nl = x => String(Math.round(x * 100) / 100).replace('.', ',');
const NAMEN = { blok: 'blokje', blokken: 'blokjes', stof: 'kaas' };

/** De vijf vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), [A, B, C] = [0, 1, 2].map(k => verdeel(k, m));
  return [
    `Eén ${I.blok} ${I.stof} met ribben van ${nl(A.ribbe)} cm. Het heeft ${VLAKKEN} vlakken van ${nl(A.ribbe)} bij ${nl(A.ribbe)} cm: samen ${nl(A.totaal)} cm² buitenkant.`,
    `De stippellijnen laten zien waar het mes komt: drie sneden, in elke richting één. Het oppervlak is nog ${nl(A.totaal)} cm².`,
    `Nu zijn het ${B.aantal} ${I.blokken} met ribben van ${nl(B.ribbe)} cm. De buitenkant van ${nl(B.buiten)} cm² is er nog. Erbij: ${nl(B.snij)} cm² snijvlak. Samen ${nl(B.totaal)} cm².`,
    `Elk van de ${B.aantal} ${I.blokken} krijgt weer drie sneden. Het oppervlak is nog ${nl(B.totaal)} cm².`,
    `Nu zijn het ${C.aantal} ${I.blokken} met ribben van ${nl(C.ribbe)} cm. Het is evenveel ${I.stof}, maar van de ${nl(C.totaal)} cm² oppervlak is ${nl(C.snij)} cm² snijvlak.`
  ];
}

/* Maten van de tekening (viewBox 360 × 282). Links de blokjes, schuin van boven gezien; rechts de staafjes. */
const X0 = 14, X1 = 346, CX = 104, CY = 152, L = 58, G1 = 18, G2 = 9, C30 = Math.sqrt(3) / 2;
const BASIS = 236, HOOG = 150, BREED = 30, STAAFX = [238, 284, 330];
const f1 = x => x.toFixed(1);

/** Waar de blokjes staan, in de maten van de tekening: per blokje de plek in het rooster (i, j, k), de hoek met de kleinste
    coördinaten (x, y, z) en de ribbe r. De spleten gaan open met `open`; het geheel blijft om hetzelfde midden staan. */
export function plekken(S) {
  const r = L / S.per, start = i => i * r + (S.per === 2 ? i * G1 * S.open[0] : S.per === 4 ? Math.floor(i / 2) * G1 + (i % 2) * G2 * S.open[1] : 0);
  const midden = (start(S.per - 1) + r) / 2, uit = [];
  for (let k = 0; k < S.per; k++) for (let j = 0; j < S.per; j++) for (let i = 0; i < S.per; i++) uit.push({ i, j, k, x: start(i) - midden, y: start(j) - midden, z: start(k) - midden, r });
  return uit;
}
/* Schuin van boven: x loopt naar rechtsvoor, y naar linksvoor, z omhoog. */
const punt = (x, y, z) => [CX + (x - y) * C30, CY + (x + y) / 2 - z];
const vlak = pts => 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z';

/** De hoogte van een stuk van een staafje: recht evenredig met het oppervlak. Het laatste staafje is precies zo hoog als de grafiek. */
export const staafHoogte = (opp, m = STANDAARD) => HOOG * opp / verdeel(RONDEN, m).totaal;

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = toestand(t, inst);
  let s = `<svg viewBox="0 0 360 282" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de teller en het aantal blokjes: die getallen komen rechtstreeks uit het model */
  s += `<text x="${X0}" y="24" font-weight="700" fill="${INKT}"><tspan font-size="17">Oppervlak: </tspan><tspan data-opp font-size="19">${nl(S.totaal)}</tspan><tspan font-size="15"> cm²</tspan></text>`;
  s += `<text x="${X1}" y="24" text-anchor="end" fill="${INKT}"><tspan data-aantal font-size="19" font-weight="700">${S.aantal}</tspan><tspan font-size="15"> ${S.aantal === 1 ? I.blok : I.blokken}</tspan></text>`;
  /* legenda */
  s += `<rect x="${X0}" y="35" width="13" height="13" fill="${BUITEN[0]}" stroke="${BUITENRAND}" stroke-width="1.5"/><text x="${X0 + 19}" y="46" font-size="14" fill="${INKT}">buitenkant</text>`;
  s += `<rect x="116" y="35" width="13" height="13" fill="${SNIJ[0]}" stroke="${SNIJRAND}" stroke-width="1.5"/><text x="135" y="46" font-size="14" fill="${INKT}">nieuw snijvlak</text>`;
  /* de blokjes: van achter naar voren getekend. Een vlak dat aan de rand van het hele blokje zat is buitenkant, de rest is snijvlak. */
  const rand = S.per - 1;
  for (const b of plekken(S)) {
    const { x, y, z, r } = b, X = x + r, Y = y + r, Z = z + r;
    const drie = [
      [b.k === rand, [punt(x, y, Z), punt(X, y, Z), punt(X, Y, Z), punt(x, Y, Z)]],     // bovenkant
      [b.j === rand, [punt(x, Y, Z), punt(X, Y, Z), punt(X, Y, z), punt(x, Y, z)]],     // linkervlak
      [b.i === rand, [punt(X, y, Z), punt(X, Y, Z), punt(X, Y, z), punt(X, y, z)]]      // rechtervlak
    ];
    s += `<g data-blok="${b.i}${b.j}${b.k}">`;
    drie.forEach(([buiten, pts], v) => { s += `<path data-vlak="${buiten ? 'buiten' : 'snij'}" d="${vlak(pts)}" fill="${(buiten ? BUITEN : SNIJ)[v]}" stroke="${INKT}" stroke-width="1.2" stroke-linejoin="round"/>`; });
    /* de snijlijnen: op elk zichtbaar vlak een kruis door het midden. Ze groeien vanuit het midden van het vlak. */
    if (S.lijnen > 0) for (const [, p] of drie) {
      const mid = (a, c) => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], hart = mid(p[0], p[2]);
      for (const [a, c] of [[mid(p[0], p[1]), mid(p[2], p[3])], [mid(p[1], p[2]), mid(p[3], p[0])]]) {
        const naar = q => [hart[0] + (q[0] - hart[0]) * S.lijnen, hart[1] + (q[1] - hart[1]) * S.lijnen], [u, w] = [naar(a), naar(c)];
        s += `<path data-snede d="M${f1(u[0])} ${f1(u[1])}L${f1(w[0])} ${f1(w[1])}" stroke="${SNIJRAND}" stroke-width="2" stroke-dasharray="4 3"/>`;
      }
    }
    s += `</g>`;
  }
  s += `<text x="${CX}" y="268" text-anchor="middle" fill="${INKT}"><tspan font-size="14">ribbe: </tspan><tspan data-ribbe font-size="19" font-weight="700">${nl(S.ribbe)}</tspan><tspan font-size="14"> cm</tspan></text>`;
  /* de staafjes: één per ronde die klaar is. Onderaan de buitenkant, daarboven de snijvlakken; de hoogte is recht evenredig met het oppervlak. */
  for (let j = 0; j <= S.ronden; j++) {
    const V = verdeel(j, m), hb = staafHoogte(V.buiten, m), hs = staafHoogte(V.snij, m), x = STAAFX[j] - BREED / 2;
    s += `<rect data-staaf="${j}" data-deel="buiten" x="${x}" y="${(BASIS - hb).toFixed(2)}" width="${BREED}" height="${hb.toFixed(2)}" fill="${BUITEN[0]}" stroke="${BUITENRAND}" stroke-width="1.5"/>`;
    if (V.snij > EPS) s += `<rect data-staaf="${j}" data-deel="snij" x="${x}" y="${(BASIS - hb - hs).toFixed(2)}" width="${BREED}" height="${hs.toFixed(2)}" fill="${SNIJ[0]}" stroke="${SNIJRAND}" stroke-width="1.5"/>`;
    s += `<text data-staaftotaal="${j}" x="${STAAFX[j]}" y="${f1(BASIS - hb - hs - 7)}" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${nl(V.totaal)}</text>`;
    s += `<text data-staafaantal="${j}" x="${STAAFX[j]}" y="258" font-size="19" text-anchor="middle" fill="${INKT}">${V.aantal}</text>`;
  }
  s += `<line x1="${STAAFX[0] - BREED / 2 - 6}" y1="${BASIS}" x2="${STAAFX[2] + BREED / 2 + 6}" y2="${BASIS}" stroke="${INKT}" stroke-width="2"/>`;
  s += `<text x="${X1}" y="276" font-size="14" text-anchor="end" fill="${ZACHT}">${I.blokken}, oppervlak in cm²</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met de namen en eventueel andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function blokjesAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const I = { ...NAMEN, ...inst }; model(inst);
  window.UitlegHulp.animaties[naam] = {
    duur: 24000, fasen: FASEN,
    naam: `Een ${I.blok} ${I.stof} wordt in 8 en daarna in 64 ${I.blokken} gesneden. Een teller toont het totale oppervlak. De nieuwe snijvlakken hebben een eigen kleur.`,
    teken: t => beeld(t, inst)
  };
}
