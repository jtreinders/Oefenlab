/* Wisselgeld — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Boven de vergelijking uit de hulptekst: je betaalt met 20 euro en krijgt 8 euro terug. Onder wat ze voorstelt:
   een balk zuur waarvan een deel wegreageert met de stof. Wat over is, tel je met de titratie. Het verschil heeft gereageerd.

   Gebruik, in uitleghulp.js van dit lab:
     import { wisselAnimatie } from './wisselgeld.js';
     wisselAnimatie('wisselgeld');
   Een variant is een instelling: wisselAnimatie('andere-proef', { zuur: 18, stof: 5, per: 2 });
   Het model rekent heen (uit de stof volgt wat er over is) en terug (uit wat er over is volgt de stof).
   De tekening gebruikt alleen de uitkomst van de terugweg.

   Geen DOM: `proef`, `terug`, `toestand`, `teksten` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/analyse-animaties.test.mjs */
const INKT = '#16233b', ZUUR = '#6d28d9', WEG = '#ede9fe', TEL = '#f4b03c';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), f1 = x => (+x).toFixed(1);
/* zuur: toegevoegd H₃O⁺ in mmol. stof: mmol van de stof in het monster. per: zoveel mmol H₃O⁺ reageert met 1 mmol stof. */
export const STANDAARD = { zuur: 20, stof: 6, per: 2 };
export const FASEN = 4;
const maak = inst => ({ ...STANDAARD, ...inst });

/** Heen: wat er in de erlenmeyer gebeurt. De stof reageert met een deel van het zuur; de rest blijft over. */
export function proef(inst) { const m = maak(inst), gereageerd = m.stof * m.per; return { zuur: m.zuur, gereageerd, over: m.zuur - gereageerd }; }
/** Terug: wat de leerling uitrekent. Uit het toegevoegde zuur en wat er over is, volgt hoeveel stof er was. */
export function terug(zuur, over, per) { const gereageerd = zuur - over; return { gereageerd, stof: gereageerd / per }; }
export const DRAAIBOEK = { reageer: [.1, .3], tel: [.4, .62], som: [.72, .8], stof: [.84, .92], zin: [.08, .38, .7] };
/** Wat er op tijdstip t te zien is: hoeveel blokjes al gereageerd hebben, hoeveel er geteld zijn en of de som er staat. */
export function toestand(t, inst) {
  const P = proef(inst);
  return { fase: DRAAIBOEK.zin.filter(g => t >= g).length, weg: Math.round(P.gereageerd * deel(t, ...DRAAIBOEK.reageer)), geteld: Math.round(P.over * deel(t, ...DRAAIBOEK.tel)), som: t >= DRAAIBOEK.som[0], stof: deel(t, ...DRAAIBOEK.stof) };
}
export const mmol = x => `${x.toFixed(1).replace('.', ',')} mmol`;
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = maak(inst), P = proef(inst), T = terug(P.zuur, P.over, m.per);
  return [
    `Boven: je betaalt met ${P.zuur} euro. Onder: je doet ${mmol(P.zuur)} zuur bij de stof. Dat is meer dan nodig.`,
    'De kassa houdt de prijs van de boodschap. De stof reageert met een deel van het zuur. Hoeveel dat is, zie je bij de proef niet.',
    'Nu tel je wat er over is. In de winkel is dat het wisselgeld. Bij de proef titreer je het zuur dat over is, druppel voor druppel.',
    `Trek af: ${P.zuur} − ${P.over} = ${T.gereageerd}. De boodschap kostte ${T.gereageerd} euro. Zo heeft ${mmol(T.gereageerd)} zuur gereageerd. Elk deeltje stof reageert met ${m.per} zuur: er was ${mmol(T.stof)} stof.`
  ];
}
export const X0 = 30, BREED = 300, RIJ = [48, 148], HOOG = 26;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), P = proef(inst), S = toestand(t, inst), w = BREED / P.zuur, T = terug(P.zuur, S.geteld, m.per);
  let s = `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  const rij = (y, soort) => {
    let r = '';
    for (let i = 0; i < P.zuur; i++) {
      /* links de blokjes die wegreageren, rechts wat over is; geteld wordt van links naar rechts */
      const weg = i < S.weg, nr = i - P.gereageerd, geteld = nr >= 0 && nr < S.geteld;
      r += `<rect data-${soort}="${weg ? 'weg' : geteld ? 'geteld' : 'vol'}" x="${f1(X0 + i * w)}" y="${y}" width="${f1(w)}" height="${HOOG}" fill="${weg ? WEG : geteld ? TEL : ZUUR}" stroke="${INKT}" stroke-width="1.2"${weg ? ' stroke-dasharray="3 3"' : ''}/>`;
      if (geteld) r += `<text x="${f1(X0 + (i + .5) * w)}" y="${y + 19}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">${nr + 1}</text>`;
    }
    return r;
  };
  const klaar = S.geteld === P.over && S.fase >= 2;
  const onder = (y, links, rechts) => `<text x="${X0}" y="${y}" font-size="14" fill="${INKT}">${links}</text><text x="${X0 + BREED}" y="${y}" font-size="14" text-anchor="end" fill="${INKT}">${rechts}</text>`;
  s += `<text x="${X0}" y="${RIJ[0] - 26}" font-size="16" font-weight="700" fill="${INKT}">winkel</text><text x="${X0 + BREED}" y="${RIJ[0] - 26}" font-size="14" text-anchor="end" fill="${INKT}">betaald: ${P.zuur} euro</text>` + rij(RIJ[0], 'euro');
  s += onder(RIJ[0] + HOOG + 18, S.weg ? `boodschap: ${S.som ? T.gereageerd : '?'} euro` : '', S.geteld ? `terug: ${S.geteld} euro` : '');
  s += `<text x="${X0}" y="${RIJ[1] - 26}" font-size="16" font-weight="700" fill="${INKT}">proef</text><text x="${X0 + BREED}" y="${RIJ[1] - 26}" font-size="14" text-anchor="end" fill="${INKT}">toegevoegd: ${mmol(P.zuur)} zuur</text>` + rij(RIJ[1], 'zuur');
  s += onder(RIJ[1] + HOOG + 18, S.weg ? `gereageerd: ${S.som ? mmol(T.gereageerd) : '?'}` : '', S.geteld ? `over: ${mmol(S.geteld)}` : '');
  /* de stof: elk deeltje hoort bij `per` blokjes zuur */
  if (klaar && S.stof > 0) {
    const n = Math.round(T.stof * S.stof);
    for (let k = 0; k < n; k++) { const x = X0 + k * m.per * w; s += `<path data-stof d="M${f1(x + 2)} ${RIJ[1] - 4}v-6h${f1(m.per * w - 4)}v6" fill="none" stroke="${INKT}" stroke-width="1.6"/>`; }
    if (S.stof >= 1) s += `<text data-uitkomst="${T.stof}" x="${X0}" y="${RIJ[1] + HOOG + 40}" font-size="15" font-weight="700" fill="${INKT}">${mmol(T.gereageerd)} : ${m.per} = ${mmol(T.stof)} stof</text>`;
  }
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function wisselAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const m = maak(inst), P = proef(inst);
  if (!Number.isInteger(m.zuur) || !Number.isInteger(m.stof) || !(P.over > 0) || m.zuur > 20) throw new Error('wisselgeld: hele getallen, hoogstens 20 blokjes en er moet zuur over zijn');
  window.UitlegHulp.animaties[naam] = { duur: 20000, fasen: FASEN, naam: 'Twee balken van twintig blokjes. Boven geld: de prijs van de boodschap en het wisselgeld. Onder zuur: het deel dat reageert en het deel dat over is.', teken: t => beeld(t, inst) };
}
