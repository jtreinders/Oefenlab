/* Annihilatie en impuls — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een elektron en een positron vliegen op elkaar af en vernietigen elkaar. Je kijkt vanuit het standpunt waarin ze
   samen stilstaan: hun impulsen zijn even groot en tegengesteld, samen 0. Daarna twee keer hetzelfde beeld met één
   verschil. Met één foton is de impuls na de botsing niet 0: dat kan niet. Met twee fotonen die tegen elkaar in
   wegvliegen is hij weer 0: dat kan wel.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`):
     import { annihilatieAnimatie } from './annihilatie.js';
     annihilatieAnimatie('annihilatie-impuls');
   en in de hulptekst: <div data-uh-anim="annihilatie-impuls"></div>
   Een variant is een instelling, geen kopie: annihilatieAnimatie('naam', { model: { beta: .8 } }).

   Geen DOM: `paar`, `fotonen`, `balans`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/kern-deeltjesprocessen/tests/annihilatie.test.mjs */
const INKT = '#16233b', ZACHT = '#5b6578', VAK = '#c2410c', GOED = '#17703f', FOUT = '#b3261e';
const BLAUW = '#cfe0fb', AMBER = '#fde3b5', GOLF = '#b45309', FLITS = 'rgb(240,180,20)';   // e⁻ blauw en e⁺ amber zoals in het bellenvat van het lab; foton als golflijn
const klem = x => Math.max(0, Math.min(1, x));

/** De getallen van het model. Energie in MeV, impuls in MeV/c, massa in MeV/c² (dan is c = 1 in de formules).
    massa: de massa van het elektron en van het positron · beta: de snelheid van elk deeltje als deel van c,
    gezien vanuit het standpunt waarin ze samen stilstaan. */
export const STANDAARD = { massa: .511, beta: .6 };
export const gamma = beta => 1 / Math.sqrt(1 - beta * beta);
const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });

/** Een deeltje met massa dat naar rechts (richting 1) of naar links (−1) beweegt: E = γ·m·c² en p = γ·m·v. */
export const deeltje = (richting, m = STANDAARD) => ({ energie: gamma(m.beta) * m.massa, impuls: richting * gamma(m.beta) * m.massa * m.beta });
/** Een foton heeft geen massa: zijn impuls is zijn energie gedeeld door c, in de richting waarin het vliegt. */
export const foton = (energie, richting) => ({ energie, impuls: richting * energie });
/** Energie en impuls van een stel deeltjes samen. Impuls heeft een richting: naar links telt negatief. */
export const som = lijst => lijst.reduce((s, d) => ({ energie: s.energie + d.energie, impuls: s.impuls + d.impuls }), { energie: 0, impuls: 0 });

/** Vóór de botsing: het elektron vliegt naar rechts, het positron even snel naar links. */
export const paar = (m = STANDAARD) => [deeltje(1, m), deeltje(-1, m)];

/** Na de botsing: de fotonen die bij de energie van vóór horen. Niets is ingevuld.
    Eén foton: het moet alle energie krijgen. Daarmee ligt zijn impuls vast (`kant` is de richting, 1 of −1).
    Twee fotonen op één lijn, tegen elkaar in: E₁ + E₂ = E en E₁ − E₂ = p·c. Daaruit volgen E₁ en E₂. */
export function fotonen(aantal, m = STANDAARD, kant = 1) {
  const V = som(paar(m));
  if (aantal === 1) return [foton(V.energie, kant)];
  return [foton((V.energie + V.impuls) / 2, 1), foton((V.energie - V.impuls) / 2, -1)];
}

/** De boekhouding: energie en impuls vóór en na, en of ze gelijk zijn. */
export function balans(aantal, m = STANDAARD, kant = 1) {
  const voor = som(paar(m)), na = som(fotonen(aantal, m, kant)), gelijk = (a, b) => Math.abs(a - b) < 1e-9;
  return { voor, na, energieKlopt: gelijk(voor.energie, na.energie), impulsKlopt: gelijk(voor.impuls, na.impuls) };
}

export const FASEN = 6;
/** De tijdlijn. Fase i begint op GRENS[i − 1], beweegt tot KLAAR(i) en staat dan stil tot de volgende grens.
    De tijden 0, 0,2, … , 1 vallen elk in het stilstaande stuk van een eigen fase: dat zijn de beelden bij "minder beweging". */
export const GRENS = [.06, .26, .46, .66, .86];
export const KLAAR = fase => fase ? fase / (FASEN - 1) - .02 : 0;

/** Wat er op tijdstip t (0 tot 1) te zien is.
    fase 0 vóór de botsing · 1 de deeltjes botsen en verdwijnen · 2 één foton vliegt weg · 3 zijn impuls gaat naar de balans ·
    4 twee fotonen vliegen weg · 5 hun impulsen gaan naar de balans.
    `deel` loopt binnen een fase van 0 naar 1; bij 1 is het beeld af. `afstand` is de plek van deeltjes of fotonen (0 = de plek van
    de botsing, 1 = het verst weg). `rij` zegt per regel van de balans of hij leeg, onderweg of gevuld is. */
export function toestand(t, inst) {
  const m = model(inst), fase = GRENS.filter(g => t >= g).length, start = fase ? GRENS[fase - 1] : 0;
  const deel = fase ? klem((t - start) / (KLAAR(fase) - start)) : 1, af = deel >= 1;
  const stap = (f, laat) => fase > f || (fase === f && af) ? 'gevuld' : fase === f && laat ? 'onderweg' : 'leeg';
  return {
    fase, deel, af, voor: paar(m),
    deeltjes: fase === 0 ? { afstand: 1, sterkte: 1 } : fase === 1 && !af ? { afstand: 1 - deel, sterkte: 1 - klem(deel * 5 - 4) } : null,
    flits: fase === 1 ? klem(deel * 5 - 4) : 0,
    fotonen: fase < 2 ? [] : fotonen(fase < 4 ? 1 : 2, m).map(f => ({ ...f, afstand: fase === 2 || fase === 4 ? deel : 1 })),
    rij: { voor: 'gevuld', een: stap(3, true), twee: stap(5, true) }
  };
}

/** Een energie of impuls zoals hij in het beeld en in de zinnen staat: twee decimalen met een komma, en 0 als 0. */
export const mev = x => { const r = Math.round(Math.abs(x) * 100 + 1e-9) / 100; return r === 0 ? '0' : r.toFixed(2).replace('.', ','); };

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = model(inst), V = paar(m), E = mev(som(V).energie), p = mev(V[0].impuls), B1 = balans(1, m), B2 = balans(2, m), f = mev(fotonen(2, m)[0].energie);
  return [
    `Het elektron en het positron vliegen even snel op elkaar af. Elk heeft een impuls van ${p} MeV/c, de een naar rechts en de ander naar links. Samen is dat ${mev(B1.voor.impuls)}.`,
    `De twee deeltjes botsen en verdwijnen. Hun energie blijft over: samen ${E} MeV. De impuls moet ${mev(B1.voor.impuls)} blijven.`,
    `Stel dat er één foton ontstaat. Het krijgt dan alle energie: ${E} MeV. Bij die energie hoort een impuls van ${mev(fotonen(1, m)[0].impuls)} MeV/c.`,
    `Vóór was de impuls samen ${mev(B1.voor.impuls)}. Na is hij ${mev(B1.na.impuls)} MeV/c, welke kant het foton ook op vliegt. Dat is niet gelijk: met één foton kan het niet.`,
    `In het echt ontstaan er twee fotonen. Ze vliegen tegen elkaar in weg. Elk krijgt de helft van de energie, ${f} MeV, en dus een impuls van ${mev(fotonen(2, m)[0].impuls)} MeV/c.`,
    `De twee impulsen zijn even groot en tegengesteld: samen ${mev(B2.na.impuls)}. Vóór ${mev(B2.voor.impuls)} en na ${mev(B2.na.impuls)}: de impuls is behouden. Met twee fotonen kan het wel.`
  ];
}

/* Maten van de tekening (viewBox 360 × 290). Boven het toneel met de botsing, onder de balans met drie regels. */
const B = 360, RAND = 14, MIDX = 180, CY = 92, VER = 110, WEG = 55, PIJLY = CY - 27, RIJX = 144, RIJY = [170, 208, 246], RUIMTE = 102;
const TITEL = ['Vóór de botsing', 'De botsing', 'Stel: één foton', 'Eén foton kan niet', 'Twee fotonen', 'Twee fotonen kan wel'];
const f1 = x => x.toFixed(1);
const zacht = u => u * u * (3 - 2 * u);

/** De schaal van de impulspijlen: px per MeV/c. De langste pijl (één foton met alle energie) past precies in de ruimte. */
export const schaal = (m = STANDAARD) => RUIMTE / som(paar(m)).energie;
/** De x van het eind van een rij pijlen in de balans, kop aan staart, vanaf het beginstreepje. */
export const opRij = (impulsen, m = STANDAARD) => RIJX + schaal(m) * impulsen.reduce((a, b) => a + b, 0);
/** De x van een deeltje of foton op het toneel: `afstand` 0 is de plek van de botsing. */
export const opToneel = (richting, afstand, ver) => MIDX + richting * afstand * ver;

/* Een impulspijl van (x, y) met lengte en richting uit de impuls. De lengte is recht evenredig met de impuls. */
function pijl(x, y, impuls, m, soort, extra = '') {
  const x2 = x + schaal(m) * impuls, r = Math.sign(impuls) || 1, kop = Math.min(9, Math.abs(x2 - x));
  return `<g data-pijl="${soort}" data-van="${f1(x)}" data-tot="${f1(x2)}"${extra}><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2 - r * kop * .6)}" y2="${f1(y)}" stroke="${VAK}" stroke-width="3.5"/>`
    + `<path d="M${f1(x2)} ${f1(y)}l${f1(-r * kop)} -6v12z" fill="${VAK}"/></g>`;
}
/* Het getal bij een pijl op het toneel: de grootte van de impuls, met de eenheid erachter. */
const getal = (x, impuls, soort) => `<text x="${f1(x)}" y="${PIJLY - 10}" text-anchor="middle" fill="${INKT}"><tspan data-impuls="${soort}" font-size="19" font-weight="700">${mev(impuls)}</tspan><tspan font-size="14"> MeV/c</tspan></text>`;
/* Een foton als kort golfje rond x (`half` is de halve lengte). */
function golf(x, y, half = 18, hoog = 7, dik = 3.5) {
  let d = ''; for (let i = -half; i <= half; i += 2) d += `${i === -half ? 'M' : 'L'}${f1(x + i)} ${f1(y - hoog * Math.sin(i / half * Math.PI * 2))}`;
  return `<path d="${d}" fill="none" stroke="${GOLF}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/* Eén regel van de balans: de naam, een beginstreepje, de pijlen kop aan staart, een stip op het eind en de som.
   Staat de stip op het streepje, dan is de som 0. Een regel die nog niet aan de beurt is, heeft een vraagteken. */
function regel(i, naam, sleutel, impulsen, stand, m, vet, oordeel) {
  const y = RIJY[i]; let s = `<g data-rij="${sleutel}" data-stand="${stand}">`;
  s += `<text x="${RAND}" y="${y}" font-size="14"${vet ? ' font-weight="700"' : ''} fill="${INKT}">${naam}</text>`;
  s += `<line x1="${RIJX}" y1="${y - 17}" x2="${RIJX}" y2="${y + 9}" stroke="${INKT}" stroke-width="2"/>`;
  if (stand === 'gevuld') {
    let x = RIJX; impulsen.forEach((p, k) => { s += pijl(x, y - 9 + 10 * k, p, m, `${sleutel}-${k}`); x += schaal(m) * p; });
    const totaal = impulsen.reduce((a, b) => a + b, 0);
    s += `<circle data-eind="${sleutel}" cx="${f1(x)}" cy="${y - 9 + 10 * (impulsen.length - 1)}" r="4" fill="${INKT}"/>`;
    s += `<text x="${B - RAND - 26}" y="${y}" text-anchor="end" fill="${INKT}"><tspan font-size="14">= </tspan><tspan data-som="${sleutel}" font-size="19" font-weight="700">${mev(totaal)}</tspan></text>`;
    if (oordeel) s += `<text data-oordeel="${sleutel}" x="${B - RAND}" y="${y}" text-anchor="end" font-size="19" font-weight="700" fill="${oordeel === 'kan' ? GOED : FOUT}">${oordeel === 'kan' ? '✓' : '✗'}</text>`;
  } else s += `<text data-open="${sleutel}" x="${B - RAND - 26}" y="${y}" text-anchor="end" font-size="19" font-weight="700" fill="${ZACHT}">?</text>`;
  return s + '</g>';
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), F1 = fotonen(1, m), F2 = fotonen(2, m), W = schaal(m);
  let s = `<svg viewBox="0 0 ${B} 290" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-titel x="${RAND}" y="22" font-size="17" font-weight="700" fill="${INKT}">${TITEL[S.fase]}</text>`;
  /* de plek van de botsing: eerst de flits waar de deeltjes verdwijnen, daarna een klein kruisje */
  if (S.flits > 0) s += `<circle data-flits cx="${MIDX}" cy="${CY}" r="${f1(10 + 12 * S.flits)}" fill="${FLITS}" fill-opacity="${(.25 * S.flits).toFixed(2)}" stroke="${FLITS}" stroke-width="3" stroke-opacity="${S.flits.toFixed(2)}"/>`;
  if (S.fase === 1 && S.af) s += `<text x="${MIDX + 32}" y="${CY + 7}" fill="${INKT}"><tspan data-energie font-size="19" font-weight="700">${mev(som(S.voor).energie)}</tspan><tspan font-size="14"> MeV</tspan></text>`;
  if (S.fase >= 2) s += `<path data-plek d="M${MIDX - 5} ${CY - 5}l10 10m0 -10l-10 10" stroke="${ZACHT}" stroke-width="2" stroke-linecap="round"/>`;
  /* het elektron en het positron, elk met zijn impulspijl. De pijl gaat met het deeltje mee: de impuls verandert onderweg niet. */
  if (S.deeltjes) S.voor.forEach((d, k) => {
    const r = Math.sign(d.impuls), x = opToneel(-r, S.deeltjes.afstand, VER), naam = k ? 'positron' : 'elektron';
    s += `<g data-deeltje="${naam}" data-x="${f1(x)}" opacity="${S.deeltjes.sterkte.toFixed(2)}">${pijl(x, PIJLY, d.impuls, m, naam)}`
      + `<circle cx="${f1(x)}" cy="${CY}" r="15" fill="${k ? AMBER : BLAUW}" stroke="${INKT}" stroke-width="1.5"/><text x="${f1(x)}" y="${CY + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${k ? 'e⁺' : 'e⁻'}</text></g>`;
    if (S.fase === 0) s += getal(x + W * d.impuls / 2, d.impuls, naam);
  });
  /* de fotonen: een golfje dat van de plek van de botsing wegvliegt, met zijn impulspijl erboven */
  S.fotonen.forEach((f, k) => {
    const r = Math.sign(f.impuls), x = opToneel(r, f.afstand, WEG), naam = `foton-${k}`, zicht = klem(f.afstand / .15).toFixed(2);
    s += `<g data-foton="${k}" data-x="${f1(x)}" opacity="${zicht}">${golf(x, CY)}${pijl(x, PIJLY, f.impuls, m, naam)}<text x="${f1(x)}" y="${CY + 27}" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">γ</text></g>`;
    if (f.afstand >= 1) s += getal(x + W * f.impuls / 2, f.impuls, naam);
  });
  /* een pijl die van het toneel naar de balans schuift: dezelfde pijl, alleen op een andere plek */
  const schuif = (lijst, rij) => {
    let naar = RIJX, uit = '';
    lijst.forEach((f, k) => {
      const van = opToneel(Math.sign(f.impuls), 1, WEG), u = zacht(S.deel);
      uit += pijl(van + (naar - van) * u, PIJLY + (RIJY[rij] - 9 + 10 * k - PIJLY) * u, f.impuls, m, `schuif-${k}`, ' opacity=".75"'); naar += W * f.impuls;
    });
    return uit;
  };
  /* de balans: drie regels met dezelfde schaal en hetzelfde beginstreepje */
  s += `<line x1="${RAND}" y1="140" x2="${B - RAND}" y2="140" stroke="${ZACHT}" stroke-width="1.2"/>`;
  s += regel(0, 'impuls vóór', 'voor', S.voor.map(d => d.impuls), S.rij.voor, m, S.fase < 2);
  s += regel(1, 'na: één foton', 'een', F1.map(f => f.impuls), S.rij.een, m, S.fase === 2 || S.fase === 3, 'kan niet');
  s += regel(2, 'na: twee fotonen', 'twee', F2.map(f => f.impuls), S.rij.twee, m, S.fase >= 4, 'kan');
  if (S.rij.een === 'onderweg') s += schuif(F1, 1);
  if (S.rij.twee === 'onderweg') s += schuif(F2, 2);
  /* legenda */
  s += `<line x1="${RAND}" y1="276" x2="${RAND + 14}" y2="276" stroke="${VAK}" stroke-width="3.5"/><path d="M${RAND + 22} 276l-9 -6v12z" fill="${VAK}"/><text x="${RAND + 28}" y="281" font-size="14" fill="${INKT}">impuls in MeV/c</text>`;
  s += `<line x1="170" y1="266" x2="170" y2="286" stroke="${INKT}" stroke-width="2"/><text x="177" y="281" font-size="14" fill="${INKT}">begin</text>`;
  s += `<circle cx="232" cy="276" r="4" fill="${INKT}"/><text x="241" y="281" font-size="14" fill="${INKT}">eind</text>`;
  s += `${golf(292, 276, 12, 5, 2.5)}<text x="${B - RAND}" y="281" font-size="14" text-anchor="end" fill="${INKT}">foton</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function annihilatieAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 30000, fasen: FASEN,
    naam: 'Een elektron en een positron vliegen op elkaar af en verdwijnen. Pijlen tonen de impuls vóór en na. Met één foton is de impuls daarna niet 0, met twee fotonen die tegen elkaar in wegvliegen wel.',
    teken: t => beeld(t, inst)
  };
}
