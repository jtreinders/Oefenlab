/* Verdubbelen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Tussen veel cellen zitten er een paar die passen. Alleen die delen zich: na elke vaste tijd is hun aantal twee keer zo groot.
   Een dagteller loopt mee en onderaan staat na elke deling een staafje. Zo is te zien waarom het dagen duurt voor het er
   duizenden zijn: de eerste dagen is er bijna niets te zien.

   Gebruik, in de uitleghulp.js van een lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { verdubbelAnimatie } from '../verdubbelen.js';
     verdubbelAnimatie('eerste-keer');
   en in de hulptekst: <div data-uh-anim="eerste-keer"></div>
   Een variant is een instelling, geen kopie:
     verdubbelAnimatie('tweede-keer', { cel: 'geheugencel', cellen: 'geheugencellen', model: { passend: 2, deeltijd: 6 } });
   `cel` en `cellen` zijn de naam van de cellen die zich delen, `andere` de naam van de rest, `past` hoe het vervolg van
   "cellen die …" luidt en `legenda` de korte naam van een gewone cel. `model` verandert getallen van het rekenmodel.
   De aantallen komen altijd uit `aantal`.

   Geen DOM: `aantal`, `stand`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/verdubbelen.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', VAK = '#15803d', STIP = '#c2410c', CEL = '#a9da8e';   // inkt, bijtekst, vakkleur biologie, de dagwijzer, B-cel (zoals in het labbeeld)
const klem = x => Math.max(0, Math.min(1, x)), EPS = 1e-9;

/** De getallen van het model. Een onderwijsmodel: de vorm klopt, de getallen zijn geen medische waarden.
    passend: hoeveel cellen er aan het begin passen (hoogstens 3, meer blokken passen niet in het vak) · andere: hoeveel andere
    cellen er getekend zijn · deeltijd: het aantal uur tussen twee delingen. */
export const STANDAARD = { passend: 3, andere: 60, deeltijd: 12 };
/** De animatie laat altijd tien delingen zien: na elke twee delingen staat er een stilstaand beeld. */
export const DELINGEN = 10;
/** Tot en met de vierde deling is elke cel getekend. Daarna past het niet meer in het vak. */
export const ZICHTBAAR = 4;

/** Rekenmodel, deel 1: het aantal delingen dat op dit tijdstip (in dagen) klaar is. Elke `deeltijd` uur komt er één bij. */
export const delingen = (dag, m = STANDAARD) => Math.max(0, Math.floor(dag * 24 / m.deeltijd + EPS));
/** Rekenmodel, deel 2: bij elke deling wordt elke passende cel twee cellen. Het aantal verdubbelt dus per vaste tijd. */
export function aantal(dag, m = STANDAARD) { let n = m.passend; for (let i = delingen(dag, m); i > 0; i--) n *= 2; return n; }
/** Het tijdstip (in dagen) waarop deling k klaar is, en de dag waarop de animatie ophoudt. */
export const dagVan = (k, m = STANDAARD) => k * m.deeltijd / 24;
export const eind = (m = STANDAARD) => dagVan(DELINGEN, m);
/** Het grootste aantal dat cel voor cel getekend is. */
export const inBeeld = (m = STANDAARD) => aantal(dagVan(ZICHTBAAR, m), m);

const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
/** Alles wat het model op een tijdstip (in dagen) zegt: hoeveel delingen klaar zijn, hoeveel cellen er zijn
    en hoe ver de volgende deling is (0 = net geweest, bijna 1 = bijna klaar). */
export function stand(dag, m = STANDAARD) {
  const k = delingen(dag, m), rest = dag * 24 / m.deeltijd - k;
  return { dag, delingen: k, aantal: aantal(dag, m), deel: rest < EPS ? 0 : Math.min(rest, 1 - EPS) };
}

export const FASEN = 6;
/** Wat er op tijdstip t (0 tot 1) te zien is. De tijd loopt gelijkmatig van dag 0 tot de laatste deling. Een fase begint op
    haar stilstaande beeld: t = 0, 0,2, 0,4, 0,6, 0,8 en 1 zijn de beelden bij "minder beweging". Dan zijn er precies
    0, 2, 4, 6, 8 en 10 delingen klaar en is er geen cel halverwege een deling. */
export function toestand(t, inst) {
  const m = model(inst), T = klem(t), S = stand(T * eind(m), m);
  return { ...S, fase: Math.min(FASEN - 1, Math.floor(T * (FASEN - 1) + EPS)), dagteller: Math.floor(S.dag + EPS) };
}

/** Een aantal dagen zoals het in het beeld en in de zinnen staat: heel, of met één decimaal en een komma. */
export const nl = x => (Math.abs(x - Math.round(x)) < EPS ? String(Math.round(x)) : x.toFixed(1).replace('.', ','));
const dagen = x => `${nl(x)} ${x > 1 + EPS && Math.abs(x - Math.round(x)) < EPS ? 'dagen' : 'dag'}`;   // 1 dag, 2 dagen, 1,5 dag
const rij = l => l.slice(0, -1).join(', ') + ' en ' + l.at(-1);
const NAMEN = { cel: 'passende cel', cellen: 'passende cellen', andere: 'andere witte bloedcellen', past: 'op deze ziekteverwekker passen', legenda: 'andere witte bloedcel' };

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model: de stand op het stilstaande beeld van die fase. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = Array.from({ length: FASEN }, (_, i) => toestand(i / (FASEN - 1), inst));
  const reeks = Array.from({ length: S[2].delingen + 1 }, (_, k) => aantal(dagVan(k, m), m));
  return [
    `Het begin. Tussen ${m.andere} ${I.andere} zitten ${S[0].aantal} cellen die ${I.past}. Alleen die gaan zich delen.`,
    `Na ${dagen(S[1].dag)}. Elke ${m.deeltijd} uur deelt elke ${I.cel} zich in tweeën. Na ${S[1].delingen} delingen zijn het er ${S[1].aantal}.`,
    `Na ${dagen(S[2].dag)}. Het aantal verdubbelt steeds: ${rij(reeks)}. Meer passen er niet in het vak.`,
    `Na ${dagen(S[3].dag)} zijn het er ${S[3].aantal}. Meer dan de helft van de tijd is om, maar aan de staafjes is nog weinig te zien.`,
    `Na ${dagen(S[4].dag)} zijn het er ${S[4].aantal}. Nu gaat het hard: bij de volgende deling komen er in één keer ${S[4].aantal} bij.`,
    `Na ${dagen(S[5].dag)} en ${S[5].delingen} delingen zijn het er ${S[5].aantal}. Zo lang duurt het voor er duizenden ${I.cellen} zijn.`
  ];
}

/* Maten van de tekening (viewBox 360 × 304). Het vak heeft 18 × 6 plekken; elke passende cel krijgt een blok van 4 × 4 plekken. */
const X0 = 14, X1 = 346, VY = 56, KOLOMMEN = 18, RIJEN = 6, STAP = 18, VX = (360 - KOLOMMEN * STAP) / 2, R = 6.5;
const AS0 = 36, AS1 = 300, BASIS = 272, HOOG = 70, BREED = 16;
const f1 = x => x.toFixed(1), plek = (k, r) => [VX + STAP * (k + .5), VY + 3 + STAP * (r + .5)];

/** De eerste kolom van het blok van passende cel i (van p). De blokken staan op rij 1 tot en met 4. */
const blokKolom = (i, p) => Math.round(KOLOMMEN * (i + .5) / p - 2);
/** Waar de dochtercel bij deling k terechtkomt: een plek naast de moedercel, binnen het blok en altijd nog leeg. */
const dochter = (k, [c, r]) => [[c + 1, r], [c, r + 1], [c === 1 ? 0 : 3, r], [c, r === 1 ? 0 : 3]][k - 1];
/** De plekken (kolom, rij binnen het blok) van één kloon na k delingen. Cel j krijgt bij de volgende deling cel j + 2^k als dochter. */
export function kloon(k) { let cellen = [[1, 1]]; for (let d = 1; d <= Math.min(k, ZICHTBAAR); d++) cellen = cellen.concat(cellen.map(c => dochter(d, c))); return cellen; }

const velden = new Map();
/* De plekken van de andere cellen: alle plekken buiten de blokken, in een vaste (niet toevallige) volgorde, met een klein beetje speling. */
function andere(m) {
  const sleutel = `${m.passend}/${m.andere}`; if (velden.has(sleutel)) return velden.get(sleutel);
  const blok = k => Array.from({ length: m.passend }, (_, i) => blokKolom(i, m.passend)).some(b => k >= b && k < b + 4), vrij = [];
  for (let r = 0; r < RIJEN; r++) for (let k = 0; k < KOLOMMEN; k++) if (r < 1 || r > 4 || !blok(k)) vrij.push([k, r]);
  let zaad = 7; const kans = () => (zaad = (zaad * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = vrij.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [vrij[i], vrij[j]] = [vrij[j], vrij[i]]; }
  const uit = vrij.slice(0, m.andere).map(([k, r]) => { const [x, y] = plek(k, r); return [x + (kans() - .5) * 3, y + (kans() - .5) * 3]; });
  velden.set(sleutel, uit); return uit;
}

/** De plek van een staafje of van de dagwijzer op de as: dag 0 staat links, de laatste deling rechts. */
export const opAs = (dag, m = STANDAARD) => AS0 + (AS1 - AS0) * dag / eind(m);
/** De hoogte van een staafje: recht evenredig met het aantal. Het laatste staafje is precies zo hoog als de grafiek. */
export const staafHoogte = (n, m = STANDAARD) => HOOG * n / aantal(eind(m), m);

const DEELT = .55;   // het laatste stuk van de tijd tussen twee delingen is de cel zichtbaar aan het delen
const cirkel = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${R}" fill="${CEL}" stroke="${INKT}" stroke-width="1.5"/>`;

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = toestand(t, inst), vol = inBeeld(m);
  let s = `<svg viewBox="0 0 360 304" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de dagteller en het aantal: die twee getallen komen rechtstreeks uit het model */
  s += `<text x="${X0}" y="24" font-weight="700" fill="${INKT}"><tspan font-size="17">Dag </tspan><tspan data-dag font-size="19">${S.dagteller}</tspan></text>`;
  s += `<text x="${X1}" y="24" text-anchor="end" fill="${INKT}"><tspan data-aantal font-size="19" font-weight="700">${S.aantal}</tspan><tspan font-size="15"> ${I.cellen}</tspan></text>`;
  /* legenda */
  s += `<circle cx="${X0 + 8}" cy="41" r="${R}" fill="#fff" stroke="${ZACHT}" stroke-width="1.3"/><text x="${X0 + 20}" y="46" font-size="14" fill="${INKT}">${I.legenda}</text>`;
  s += `<circle cx="222" cy="41" r="${R}" fill="${CEL}" stroke="${INKT}" stroke-width="1.5"/><text x="234" y="46" font-size="14" fill="${INKT}">${I.cel}</text>`;
  /* het vak met cellen: één getekende cel is één cel */
  s += `<rect x="${VX - 3}" y="${VY}" width="${KOLOMMEN * STAP + 6}" height="${RIJEN * STAP + 6}" rx="8" fill="#fff" stroke="${ZACHT}" stroke-width="1.5"/>`;
  for (const [x, y] of andere(m)) s += `<circle data-cel="ander" cx="${f1(x)}" cy="${f1(y)}" r="${R}" fill="#fff" stroke="${ZACHT}" stroke-width="1.3"/>`;
  const k = Math.min(S.delingen, ZICHTBAAR), bezig = S.delingen < ZICHTBAAR && S.deel > DEELT, u = bezig ? (S.deel - DEELT) / (1 - DEELT) : 0, zacht = u * u * (3 - 2 * u);
  for (let i = 0; i < m.passend; i++) for (const c of kloon(k)) {
    const b = blokKolom(i, m.passend), [x, y] = plek(b + c[0], 1 + c[1]);
    if (!bezig) { s += `<g data-cel="passend">${cirkel(x, y)}</g>`; continue; }
    /* delen: de cel rekt uit, snoert in en laat los. De dochter schuift naar de lege plek ernaast. */
    const d = dochter(k + 1, c), [dx, dy] = plek(b + d[0], 1 + d[1]), x2 = x + (dx - x) * zacht, y2 = y + (dy - y) * zacht, lijn = `M${f1(x)} ${f1(y)}L${f1(x2)} ${f1(y2)}`;
    s += `<g data-cel="passend" data-deelt>`;
    if (zacht < .45) s += `<path d="${lijn}" stroke="${INKT}" stroke-width="${2 * R + 1.5}" stroke-linecap="round"/><path d="${lijn}" stroke="${CEL}" stroke-width="${2 * R - 1.5}" stroke-linecap="round"/>`;
    else { s += cirkel(x, y) + cirkel(x2, y2); if (zacht < .8) s += `<path d="${lijn}" stroke="${CEL}" stroke-width="${f1((2 * R - 1.5) * (.8 - zacht) / .35)}"/>`; }
    s += `</g>`;
  }
  /* zodra het aantal niet meer in het vak past, staat dat erbij */
  if (S.aantal > vol) s += `<text x="${X0}" y="192" fill="${INKT}"><tspan font-size="14">Meer dan </tspan><tspan data-vol font-size="19" font-weight="700">${vol}</tspan><tspan font-size="14"> passen niet in het vak.</tspan></text>`;
  /* de staafjes: één na elke deling, de hoogte recht evenredig met het aantal */
  s += `<text x="${X0}" y="212" font-size="14" fill="${INKT}">Aantal na elke deling</text>`;
  for (let j = 0; j <= S.delingen; j++) {
    const n = aantal(dagVan(j, m), m), h = staafHoogte(n, m);
    s += `<rect data-staaf="${j}" data-n="${n}" x="${f1(opAs(dagVan(j, m), m) - BREED / 2)}" y="${(BASIS - h).toFixed(2)}" width="${BREED}" height="${h.toFixed(2)}" fill="${VAK}"/>`;
  }
  s += `<line x1="${AS0 - BREED / 2 - 4}" y1="${BASIS}" x2="${AS1 + BREED / 2 + 4}" y2="${BASIS}" stroke="${INKT}" stroke-width="2"/>`;
  for (let d = 0; d <= eind(m) + EPS; d++) s += `<text data-as x="${f1(opAs(d, m))}" y="298" font-size="19" text-anchor="middle" fill="${INKT}">${d}</text>`;
  s += `<text x="${X1}" y="298" font-size="14" text-anchor="end" fill="${INKT}">dag</text>`;
  /* de dagwijzer schuift gelijkmatig onder de as door: zo loopt de tijd */
  s += `<path data-wijzer="${f1(opAs(S.dag, m))}" d="M${f1(opAs(S.dag, m))} ${BASIS + 2}l-6 8h12z" fill="${STIP}"/>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met de namen en eventueel andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function verdubbelAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const I = { ...NAMEN, ...inst };
  window.UitlegHulp.animaties[naam] = {
    duur: 24000, fasen: FASEN,
    naam: `Een vak met cellen. Een paar zijn ${I.cellen}. Alleen die delen zich, steeds in tweeën. Een dagteller loopt mee en staafjes laten zien hoeveel het er na elke deling zijn.`,
    teken: t => beeld(t, inst)
  };
}
