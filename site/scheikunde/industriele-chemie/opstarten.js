/* De fabriek start op — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, ronde 6).

   Het blokschema van het lab (mengpunt, reactor R, scheiding S, recycle over de bovenkant), maar nu vanaf een lege kring.
   Elk uur gaat er de verse grondstof plus de recycle van het vorige uur de reactor in. Een vast deel reageert, de rest gaat terug.
   De kring vult zich tot er per uur evenveel reageert als er vers bij komt.

   Gebruik, in uitleghulp.js van dit lab:
     import { startAnimatie } from './opstarten.js';
     startAnimatie('opstarten');
   Een variant is een instelling: startAnimatie('andere-fabriek', { vers: 10, omzetting: .25 });
   De stromen worden nergens ingevuld: ze volgen uit *erin = vers + terug van het vorige uur* en *reageert = omzetting × erin*.
   De leidingen en de bewegende streepjes gebruiken dezelfde paden (LEIDING).
   Vereenvoudiging: één doorgang duurt precies één uur en alles wat reageert, verlaat de fabriek als product.
   Geen DOM. Getest met: node --test bronnen/tests/industriele-chemie-animaties.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', PRODUCT = '#f4b03c', LEEG = '#9aa5b5';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
const N = FASEN - 1;
const faseVan = t => { let f = 0; for (let k = 1; k <= N; k++) if (t * N >= k - .75) f = k; return f; };
const naar = (t, k) => glad(deel(t * N - (k - 1), .3, .85));
/** vers: ton per uur · omzetting: het deel dat per doorgang reageert · tussen en eind: het uur van het derde en het laatste beeld. */
export const STANDAARD = { vers: 12, omzetting: .3, tussen: 6, eind: 26 };
const maak = inst => ({ ...STANDAARD, ...inst });
const schoon = x => +x.toFixed(9);
/** De stromen in uur n (1, 2, 3, …), in ton per uur. In uur 0 staat de fabriek nog stil. */
export function uur(n, inst) {
  const m = maak(inst); let terug = 0, s = { erin: 0, reageert: 0, terug: 0 };
  for (let i = 1; i <= n; i++) { const erin = m.vers + terug, reageert = m.omzetting * erin; terug = erin - reageert; s = { erin: schoon(erin), reageert: schoon(reageert), terug: schoon(terug) }; }
  return s;
}
/** De stabiele fabriek: er reageert precies evenveel als er vers bij komt. Dit is de som uit de hulptekst. */
export function stabiel(inst) { const m = maak(inst), erin = m.vers / m.omzetting; return { erin: schoon(erin), reageert: m.vers, terug: schoon(erin - m.vers) }; }
/** Wat er op tijdstip t te zien is: het uur (loopt door) en de stromen op dat moment. */
export function toestand(t, inst) {
  const m = maak(inst), nu = naar(t, 1) + (m.tussen - 1) * naar(t, 2) + (m.eind - m.tussen) * naar(t, 3), n = Math.floor(nu + 1e-9), u = nu - n;
  const a = uur(n, inst), b = uur(n + 1, inst), mix = k => a[k] + (b[k] - a[k]) * u;
  /* zodra de fabriek loopt, staan de getallen van het eerste uur er */
  const toon = nu > 0 && n === 0 ? 1 : n;
  return { fase: faseVan(t), nu, uur: toon, getallen: toon === n ? a : b, erin: mix('erin'), reageert: mix('reageert'), terug: mix('terug'), vers: nu > 0 ? m.vers : 0 };
}
export const ton = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');
const heel = x => String(+x.toFixed(1)).replace('.', ',');
/** De vier vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = maak(inst), een = uur(1, inst), tus = uur(m.tussen, inst), S = stabiel(inst), eind = uur(m.eind, inst);
  if (['erin', 'reageert', 'terug'].some(k => ton(eind[k]) !== ton(S[k]))) throw new Error('opstarten: in het laatste beeld is de fabriek nog niet stabiel');
  return [
    `De fabriek start. De kring is nog leeg. Er komt ${heel(m.vers)} ton per uur vers bij. Per doorgang reageert ${heel(100 * m.omzetting)}%.`,
    `Het eerste uur gaat er alleen ${heel(m.vers)} ton vers de reactor in. Daarvan reageert ${heel(100 * m.omzetting)}%: ${ton(een.reageert)} ton. De andere ${ton(een.terug)} ton gaat terug.`,
    `De kring vult zich. In uur ${m.tussen} gaat er al ${ton(tus.erin)} ton de reactor in. Er reageert ${ton(tus.reageert)} ton: nog steeds minder dan de ${heel(m.vers)} ton die er vers bij komt.`,
    `Na ${m.eind} uur reageert er ${heel(S.reageert)} ton per uur: precies evenveel als er vers bij komt. De kring groeit niet meer. De reactor in: ${heel(S.erin)} ton per uur. Terug: ${heel(S.terug)} ton per uur.`
  ];
}

/* De leidingen: één lijst punten per stroom, voor de buis én voor de bewegende streepjes. */
const YL = 150, YR = 72;
export const LEIDING = {
  vers: [[8, YL], [57, YL]], erin: [[71, YL], [112, YL]], uit: [[182, YL], [222, YL]], product: [[292, YL], [350, YL]],
  terug: [[257, YL - 30], [257, YR], [64, YR], [64, YL - 7]]
};
const pad = p => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
const dikte = (stroom, max) => 3 + 9 * stroom / max;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t, inst), max = stabiel(inst).erin, loop = -(t * 900) % 12;
  let s = `<svg viewBox="0 0 360 290" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-uur="${S.uur}" x="12" y="26" font-size="18" font-weight="700" fill="${INKT}">${S.uur ? `uur ${S.uur}` : 'start'}</text><text x="348" y="26" font-size="14" text-anchor="end" fill="${INKT}">getallen in ton per uur</text>`;
  /* een buis: breder bij een grotere stroom, met streepjes die in de stroomrichting lopen */
  const buis = (naam, stroom, kleur) => {
    const d = pad(LEIDING[naam]), [x2, y2] = LEIDING[naam].at(-1), [x1, y1] = LEIDING[naam].at(-2), h = Math.atan2(y2 - y1, x2 - x1), w = stroom > 0 ? dikte(stroom, max) : 2, k = 6 + w / 2;
    let g = `<path d="${d}" fill="none" stroke="${stroom > 0 ? kleur : LEEG}" stroke-width="${f1(w)}" stroke-linejoin="round"/>`;
    if (stroom > 0) g += `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${f1(Math.max(1.4, w / 3))}" stroke-dasharray="3 9" stroke-dashoffset="${f1(loop)}"/>`;
    g += `<path d="M${f1(x2 - k * Math.cos(h - .6))} ${f1(y2 - k * Math.sin(h - .6))}L${f1(x2 + 3 * Math.cos(h))} ${f1(y2 + 3 * Math.sin(h))}L${f1(x2 - k * Math.cos(h + .6))} ${f1(y2 - k * Math.sin(h + .6))}z" fill="${stroom > 0 ? kleur : LEEG}"/>`;
    return `<g data-buis="${naam}" data-stroom="${f1(stroom)}">${g}</g>`;
  };
  s += buis('vers', S.vers, VAK) + buis('erin', S.erin, VAK) + buis('terug', S.terug, VAK) + buis('product', S.reageert, PRODUCT);
  /* uit de reactor komt een mengsel: wat gereageerd heeft en wat niet */
  s += `<g data-buis="uit" data-stroom="${f1(S.erin)}"><path d="${pad(LEIDING.uit)}" fill="none" stroke="${S.erin > 0 ? VAK : LEEG}" stroke-width="${f1(S.erin > 0 ? dikte(S.erin, max) : 2)}"/>${S.reageert > 0 ? `<path d="${pad(LEIDING.uit)}" fill="none" stroke="${PRODUCT}" stroke-width="${f1(dikte(S.erin, max) * m.omzetting)}"/>` : ''}</g>`;
  s += `<circle cx="64" cy="${YL}" r="8" fill="#fff" stroke="${INKT}" stroke-width="2"/>`;
  for (const [x, letter, naam] of [[112, 'R', 'reactor'], [222, 'S', 'scheiding']]) s += `<rect x="${x}" y="${YL - 30}" width="70" height="60" rx="7" fill="#fff" stroke="${INKT}" stroke-width="2"/><text x="${x + 35}" y="${YL - 3}" font-size="20" font-weight="700" text-anchor="middle" fill="${INKT}">${letter}</text><text x="${x + 35}" y="${YL + 17}" font-size="14" text-anchor="middle" fill="${INKT}">${naam}</text>`;
  /* de getallen bij de stromen: van het hele uur dat nu loopt */
  const G = S.getallen, getal = (naam, x, y, waarde, label, anker = 'middle') => `<text x="${x}" y="${y}" font-size="14" text-anchor="${anker}" fill="${INKT}">${label} <tspan data-getal="${naam}" font-size="17" font-weight="700">${S.uur ? ton(waarde) : '0'}</tspan></text>`;
  s += getal('vers', 8, YL + 30, S.uur ? m.vers : 0, 'vers', 'start') + getal('erin', 147, YL + 52, G.erin, 'reactor in') + getal('terug', 160, YR - 12, G.terug, 'terug') + getal('product', 350, YL + 52, G.reageert, 'product', 'end');
  /* twee staven: wat er vers bij komt en wat er reageert */
  const X0 = 104, px = 196 / m.vers, staaf = (y, waarde, kleur, label, naam, toon) => `<text x="12" y="${y + 15}" font-size="15" fill="${INKT}">${label}</text><rect data-staaf="${naam}" x="${X0}" y="${y}" width="${f1(Math.max(0, waarde * px))}" height="20" fill="${kleur}" stroke="${INKT}" stroke-width="1.5"/><text x="${f1(X0 + waarde * px + 7)}" y="${y + 16}" font-size="16" font-weight="700" fill="${INKT}">${ton(toon)}</text>`;
  s += staaf(232, S.uur ? m.vers : 0, VAK, 'vers erbij', 'vers', S.uur ? m.vers : 0) + staaf(260, S.reageert, PRODUCT, 'reageert', 'reageert', G.reageert);
  s += `<line x1="${f1(X0 + m.vers * px)}" y1="226" x2="${f1(X0 + m.vers * px)}" y2="286" stroke="${INKT}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function startAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 30000, fasen: FASEN, naam: 'Een fabriek met een recyclestroom start op. De kring vult zich tot er per uur evenveel reageert als er vers bij komt.', teken: t => beeld(t, inst) };
}
