/* Het methylpatroon doorgeven — een verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Vlak na het kopiëren heeft de oude streng methylgroepen en de nieuwe niet. Een enzym loopt langs het DNA en stopt bij elke C
   van de oude streng. Staat die C vóór een G en heeft ze een methylgroep, dan zet het enzym er een bij op de nieuwe streng:
   op de C tegenover die G. Anders gebeurt er niets. Zo krijgt de nieuwe streng hetzelfde patroon, ook op de plekken zonder groep.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { methylAnimatie } from './methylpatroon.js';
     methylAnimatie('methylpatroon');
   en in de hulptekst: <div data-uh-anim="methylpatroon"></div>
   Een variant is een instelling, geen kopie:
     methylAnimatie('methyl-ander', { model: { oud: 'GCGATCCGTCGA', methyl: [6] } });
   `oud` is de oude streng, van links naar rechts gelezen. `methyl` zijn de plekken (vanaf 0) van de C's met een methylgroep.
   Waar de nieuwe streng een groep krijgt, wordt nergens ingevuld: dat volgt uit `krijgtGroep`.

   Geen DOM: `krijgtGroep`, `haltes`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/methylpatroon.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', OUD = '#2b5fa8', NIEUW = '#e07b1a', CH3 = '#f07c4a', ENZYM = '#6d4fb3', GLOED = '#f0b414';   // strengen, methylgroep en enzym zoals in het labbeeld
const BASE = { A: '#3f9b57', T: '#d9534a', C: '#4a8fd6', G: '#e3b21c' }, PAAR = { A: 'T', T: 'A', C: 'G', G: 'C' };
const klem = x => Math.max(0, Math.min(1, x));

/** Het voorbeeld: twaalf basen met drie keer CG. Twee daarvan hebben een methylgroep, één niet. Eén C staat niet vóór een G.
    Een eigen volgorde: niet die van het labbeeld ernaast. */
export const STANDAARD = { oud: 'ACGTCATCGACG', methyl: [1, 10] };
const TELWOORD = ['eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde'];

/** De nieuwe streng: op elke plek de base die past bij de oude streng (A met T, C met G). */
export const nieuweStreng = oud => [...oud].map(b => PAAR[b]).join('');
/** Staat hier op de oude streng CG? Alleen daar kan een methylgroep zitten. */
export const isPlek = (oud, k) => oud[k] === 'C' && oud[k + 1] === 'G';

/** De regel van het enzym. De base op plek j van de nieuwe streng krijgt een methylgroep als:
    1. er op de oude streng een G tegenover staat (dan is het zelf een C),
    2. vlak vóór die G op de oude streng een C staat (dan is het een plek met CG), en
    3. die C van de oude streng een methylgroep heeft.
    De oude streng is dus het voorbeeld. Zonder groep op de oude streng komt er geen op de nieuwe. */
export const krijgtGroep = (m, j) => j >= 1 && m.oud[j] === 'G' && m.oud[j - 1] === 'C' && m.methyl.includes(j - 1);

/** Waar het enzym stopt: bij elke C van de oude streng. `soort` zegt wat er gebeurt:
    'zet' (CG met groep: er komt een groep bij) · 'geen-voorbeeld' (CG zonder groep) · 'geen-plek' (geen G na de C). */
export const haltes = m => [...m.oud].flatMap((b, k) => b !== 'C' ? [] : [{ k, soort: !isPlek(m.oud, k) ? 'geen-plek' : m.methyl.includes(k) ? 'zet' : 'geen-voorbeeld' }]);
/** De plekken met CG op de oude streng, van links naar rechts. */
export const plekken = m => [...m.oud].flatMap((_, k) => isPlek(m.oud, k) ? [k] : []);

/** De instelling met de standaard eronder. Een instelling die niet past bij het beeld of bij de zinnen, wordt geweigerd. */
export function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, H = haltes(m);
  if (!/^[ACGT]{6,12}$/.test(m.oud)) throw new Error('methylpatroon: de oude streng heeft 6 tot 12 basen (A, C, G of T)');
  if (m.methyl.some(k => !isPlek(m.oud, k))) throw new Error('methylpatroon: een methylgroep hoort op een C vóór een G');
  if (new Set(m.methyl).size !== m.methyl.length) throw new Error('methylpatroon: een plek staat dubbel in methyl');
  if (H.length < 1 || H.length > TELWOORD.length) throw new Error('methylpatroon: de oude streng heeft 1 tot 6 keer een C');
  if (!m.methyl.length) throw new Error('methylpatroon: zonder methylgroep is er niets door te geven');
  return m;
}
/** Het aantal fasen: het begin, één per C van de oude streng, en het eind. */
export const fasen = inst => haltes(model(inst)).length + 2;

/* Binnen een fase staat het enzym eerst stil (RUST), daarna schuift het naar de volgende C. In het laatste stuk (KOMT) komt de groep erbij. */
const RUST = .45, KOMT = .7;
const zacht = x => x * x * (3 - 2 * x);

/** Wat er op tijdstip t (0 tot 1) te zien is.
    fase: 0 = vlak na het kopiëren, 1 … n = het enzym staat bij de zoveelste C, n + 1 = klaar ·
    enzym: de plek van het midden van het enzym (in basen; een halve is tussen twee basen in) ·
    gezet: de plekken op de nieuwe streng die hun groep al hebben · komt: de groep die er nu bij komt ({ j, deel }) ·
    gloed: het gele kringetje om de groep die er net bij kwam ({ j, sterkte }). */
export function toestand(t, inst) {
  const m = model(inst), H = haltes(m), n = H.length + 1, stops = [-2.5, ...H.map(h => h.k + .5), m.oud.length + 1.5];
  const q = klem(t) * n, i = Math.min(n, Math.floor(q + 1e-9)), u = i === n ? 0 : Math.max(0, q - i), loop = klem((u - RUST) / (1 - RUST));
  const enzym = i === n ? stops[n] : stops[i] + (stops[i + 1] - stops[i]) * zacht(loop);
  const gezet = H.slice(0, i).filter(h => h.soort === 'zet').map(h => h.k + 1);
  const straks = H[i] && H[i].soort === 'zet' ? H[i] : null, deel = klem((loop - KOMT) / (1 - KOMT));
  const net = i >= 1 && H[i - 1] && H[i - 1].soort === 'zet' ? H[i - 1] : null;
  return { fase: i, enzym, gezet, halte: i >= 1 && i <= H.length ? H[i - 1] : null,
    komt: straks && deel > 0 ? { j: straks.k + 1, deel } : null,
    gloed: straks && deel > 0 ? { j: straks.k + 1, sterkte: deel } : net && u < RUST ? { j: net.k + 1, sterkte: 1 - u / RUST } : null };
}

/** Het patroon op de plekken met CG: voor elke plek of de oude streng en de nieuwe streng daar een groep hebben. */
export function patroon(t, inst) {
  const m = model(inst), S = toestand(t, inst), P = plekken(m);
  return { oud: P.map(k => m.methyl.includes(k)), nieuw: P.map(k => S.gezet.includes(k + 1)) };
}

const groepen = n => `${n} ${n === 1 ? 'methylgroep' : 'methylgroepen'}`;
/** De vaste zinnen, één per fase. Ze volgen uit het model: welke C, wat voor plek, en hoeveel groepen er zijn. */
export function teksten(inst) {
  const m = model(inst), H = haltes(m), n = m.methyl.length;
  return [
    `Vlak na het kopiëren. De oude streng heeft ${groepen(n)}, de nieuwe streng nog geen.`,
    ...H.map((h, i) => {
      const c = `de ${TELWOORD[i]} C van de oude streng`;
      if (h.soort === 'zet') return `Na ${c} komt een G, en op die C zit een methylgroep. Het enzym zet er een bij op de nieuwe streng: op de C tegenover de G.`;
      if (h.soort === 'geen-voorbeeld') return `Na ${c} komt een G, maar op die C zit geen methylgroep. Het enzym zet er dus ook geen op de nieuwe streng.`;
      return `Na ${c} komt geen G. Dit is geen plek voor een methylgroep. Het enzym schuift door.`;
    }),
    `Klaar. De nieuwe streng heeft nu ook ${groepen(n)}, bij dezelfde CG als de oude streng. De dochtercel heeft het patroon van de moedercel.`
  ];
}

/* Maten van de tekening (viewBox 360 × 266). */
const BREED = 360, STAP = 27, TEGEL = 23, Y_OUD = 80, Y_NIEUW = 112, HOOG = 24, BALK_OUD = 74, BALK_NIEUW = 137, MIDDEN = 108;
const DOOS = { b: 34, h: 20, oud: 48, nieuw: 148 };   // de methylgroep: een doosje met CH₃ aan een steeltje
/** Het midden van een base op het scherm. De streng staat in het midden van het beeld. */
export const opX = (plek, m = STANDAARD) => (BREED - m.oud.length * STAP) / 2 + STAP * (plek + .5);
const f1 = x => x.toFixed(1);

function tegel(x, y, base) {
  return `<rect x="${f1(x - TEGEL / 2)}" y="${y}" width="${TEGEL}" height="${HOOG}" rx="5" fill="${BASE[base]}" stroke="${INKT}" stroke-width="1.3"/>` +
    `<text x="${f1(x)}" y="${y + 18}" font-size="16" font-weight="700" text-anchor="middle" fill="${base === 'G' ? INKT : '#fff'}">${base}</text>`;
}
/* Een methylgroep op de oude streng (boven) of de nieuwe streng (onder). `deel` < 1: de groep komt uit het enzym naar haar plek. */
function groep(x, streng, plek, deel = 1) {
  const eind = streng === 'oud' ? DOOS.oud : DOOS.nieuw, y = MIDDEN - DOOS.h / 2 + (eind - (MIDDEN - DOOS.h / 2)) * deel;
  const steel = streng === 'oud' ? [DOOS.oud + DOOS.h, BALK_OUD] : [BALK_NIEUW + 5, DOOS.nieuw];
  return `<g data-groep="${streng}" data-plek="${plek}" data-deel="${deel.toFixed(3)}" opacity="${(.25 + .75 * deel).toFixed(3)}">` +
    (deel >= 1 ? `<line x1="${f1(x)}" y1="${steel[0]}" x2="${f1(x)}" y2="${steel[1]}" stroke="${INKT}" stroke-width="2.2"/>` : '') +
    `<rect x="${f1(x - DOOS.b / 2)}" y="${f1(y)}" width="${DOOS.b}" height="${DOOS.h}" rx="9" fill="${CH3}" stroke="${INKT}" stroke-width="1.4"/>` +
    `<text x="${f1(x)}" y="${f1(y + 15)}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">CH₃</text></g>`;
}

const STAND = ['Vlak na het kopiëren', 'Het enzym loopt langs', 'Zelfde patroon'];
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), n = m.oud.length, nieuw = nieuweStreng(m.oud), P = plekken(m), Q = patroon(t, inst);
  const x0 = opX(-.5, m) - 4, x1 = opX(n - .5, m) + 4, stand = S.fase === 0 ? 0 : S.fase > haltes(m).length ? 2 : 1;
  let s = `<svg viewBox="0 0 ${BREED} 266" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-stand="${stand}" x="14" y="22" font-size="17" font-weight="700" fill="${INKT}">${STAND[stand]}</text>`;
  s += `<text x="14" y="41" font-size="14" fill="${INKT}">oude streng →</text>`;
  s += `<rect x="282" y="29" width="22" height="14" rx="7" fill="${ENZYM}" fill-opacity=".2" stroke="${ENZYM}" stroke-width="2.5"/><text x="310" y="41" font-size="14" fill="${INKT}">enzym</text>`;
  /* de twee strengen: een balk met de basen eraan. Boven de oude, onder de nieuwe; elke base staat tegenover haar partner. */
  s += `<line x1="${f1(x0)}" y1="${BALK_OUD + 2.5}" x2="${f1(x1)}" y2="${BALK_OUD + 2.5}" stroke="${OUD}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<line x1="${f1(x0)}" y1="${BALK_NIEUW + 2.5}" x2="${f1(x1)}" y2="${BALK_NIEUW + 2.5}" stroke="${NIEUW}" stroke-width="5" stroke-linecap="round"/>`;
  for (let k = 0; k < n; k++) {
    const x = opX(k, m);
    s += `<line x1="${f1(x)}" y1="${Y_OUD + HOOG}" x2="${f1(x)}" y2="${Y_NIEUW}" stroke="${ZACHT}" stroke-width="2"/>`;
    s += `<g data-base="oud" data-plek="${k}">${tegel(x, Y_OUD, m.oud[k])}</g><g data-base="nieuw" data-plek="${k}">${tegel(x, Y_NIEUW, nieuw[k])}</g>`;
  }
  /* het gele kringetje om de groep die er net bij kwam (of er nu bij komt) */
  if (S.gloed) s += `<circle data-gloed="${S.gloed.j}" cx="${f1(opX(S.gloed.j, m))}" cy="${DOOS.nieuw + DOOS.h / 2}" r="23" fill="none" stroke="${GLOED}" stroke-width="4" opacity="${S.gloed.sterkte.toFixed(3)}"/>`;
  /* de methylgroepen: op de oude streng staan ze er al, op de nieuwe streng alleen waar het enzym al was */
  for (const k of m.methyl) s += groep(opX(k, m), 'oud', k);
  for (const j of S.gezet) s += groep(opX(j, m), 'nieuw', j);
  /* het enzym: een beugel om twee basenparen. Doorzichtig, zodat de letters leesbaar blijven. */
  s += `<rect data-enzym="${S.enzym.toFixed(3)}" x="${f1(opX(S.enzym, m) - STAP - 3)}" y="66" width="${2 * STAP + 6}" height="84" rx="24" fill="${ENZYM}" fill-opacity=".2" stroke="${ENZYM}" stroke-width="3"/>`;
  if (S.komt) s += groep(opX(S.komt.j, m), 'nieuw', S.komt.j, S.komt.deel);
  s += `<text x="14" y="195" font-size="14" fill="${INKT}">← nieuwe streng</text>`;
  /* het patroon als geheugen: per plek met CG een vakje voor de oude en een voor de nieuwe streng. Vol = methylgroep, leeg = geen. */
  s += `<text x="14" y="218" font-size="14" font-weight="700" fill="${INKT}">Methylgroep bij CG?</text>`;
  for (const [naam, y] of [['oud', 226], ['nieuw', 246]]) {
    s += `<text x="14" y="${y + 14}" font-size="14" fill="${INKT}">${naam}</text>`;
    Q[naam].forEach((vol, i) => { s += `<rect data-vak="${naam}" data-plek="${P[i]}" data-vol="${vol ? 1 : 0}" x="${66 + i * 24}" y="${y}" width="16" height="16" rx="3" fill="${vol ? CH3 : '#fff'}" stroke="${INKT}" stroke-width="${vol ? 2.4 : 1.4}"/>`; });
  }
  const gelijk = Q.oud.every((v, i) => v === Q.nieuw[i]), tx = 66 + P.length * 24 + 10;
  s += `<text data-teken="${gelijk ? 'gelijk' : 'ongelijk'}" x="${tx}" y="250" fill="${INKT}"><tspan font-size="22" font-weight="700">${gelijk ? '=' : '≠'}</tspan><tspan font-size="14" dx="6">${gelijk ? 'zelfde patroon' : 'nog niet gelijk'}</tspan></text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, eventueel met een andere streng als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function methylAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const n = fasen(inst);
  window.UitlegHulp.animaties[naam] = {
    duur: 4400 * (n - 1), fasen: n,
    naam: 'Twee strengen DNA vlak na het kopiëren. De oude streng heeft methylgroepen, de nieuwe niet. Een enzym loopt langs en zet de groepen bij op de nieuwe streng, op dezelfde plekken.',
    teken: t => beeld(t, inst)
  };
}
