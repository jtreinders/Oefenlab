/* Over de top of over de pas — vergelijking bij Lagere activeringsenergie (Enzymen).
   Twee wandelroutes van hetzelfde begin naar hetzelfde eind: over de top (zonder enzym) en over een lagere pas (met enzym).
   De klim en het hoogteverschil worden berekend uit de hoogtes. Geen DOM. Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', ZONDER = '#b45309', MET = '#6d28d9';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
/** Hoogtes in meters: expres geen kJ/mol, zodat er geen antwoord van een oefenvraag in staat. */
export const STANDAARD = { begin: 300, eind: 200, top: 900, pas: 500 };
const maak = inst => ({ ...STANDAARD, ...inst });
export function klim(inst) { const m = maak(inst); return { zonder: m.top - m.begin, met: m.pas - m.begin, verschil: m.eind - m.begin }; }
/** Hoogte op plek x (0..1) van een route met hoogste punt h: vlak, gladde helling op, gladde helling af, vlak. */
export function route(x, h, inst) { const m = maak(inst); if (x <= .15) return m.begin; if (x >= .85) return m.eind; return x < .5 ? m.begin + (h - m.begin) * glad((x - .15) / .35) : h + (m.eind - h) * glad((x - .5) / .35); }
export function toestand(t) { const p = klem(t) * 3, f = Math.min(3, Math.floor(p + .5)); return { fase: f, zonder: glad(deel(p, .5, .94)), met: glad(deel(p, 1.5, 1.94)), eind: deel(p, 2.5, 2.94) }; }
export function teksten(inst) {
  const m = maak(inst), k = klim(inst);
  return [
    `Je wilt van het dal links (${m.begin} m) naar het dal rechts (${m.eind} m). Er ligt een berg tussen.`,
    `Zonder enzym moet je over de top van ${m.top} m. Dat is ${k.zonder} m klimmen. Weinig wandelaars halen dat.`,
    `Een enzym opent een andere route: over een pas van ${m.pas} m. Nu is het ${k.met} m klimmen. Veel meer wandelaars komen erover.`,
    `Begin en eind zijn niet veranderd. Op beide routes kom je ${-k.verschil} m lager uit dan je begon. Alleen de klim is kleiner.`
  ];
}
const X = x => 20 + x * 320, Y = h => 236 - h * .2;
const lijn = (h, inst) => Array.from({ length: 81 }, (_, i) => `${f1(X(i / 80))},${f1(Y(route(i / 80, h, inst)))}`).join(' ');
const mens = (x, y, k) => `<g data-wandelaar="${k === MET ? 'met' : 'zonder'}" transform="translate(${f1(x)} ${f1(y)})"><path d="M-6 0L0 -13L6 0M0 -13V-24M-7 -18L7 -18" fill="none" stroke="${k}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-29" r="5.5" fill="${k}"/></g>`;
const maat = (x, h0, h1, tekst, k, kant) => `<path d="M${x} ${f1(Y(h0))}V${f1(Y(h1))}M${x - 5} ${f1(Y(h0))}h10M${x - 5} ${f1(Y(h1))}h10" fill="none" stroke="${k}" stroke-width="2.2"/><text x="${x + (kant || 8)}" y="${f1((Y(h0) + Y(h1)) / 2 + 5)}" font-size="15" font-weight="700" text-anchor="${kant < 0 ? 'end' : 'start'}" fill="${k}" paint-order="stroke" stroke="#fff" stroke-width="4">${tekst}</text>`;
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t), k = klim(inst);
  let s = '<svg viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  s += `<polygon points="${lijn(m.top, inst)} 340,240 20,240" fill="#eee7dc"/><polyline points="${lijn(m.top, inst)}" fill="none" stroke="${ZONDER}" stroke-width="3"/>`;
  if (S.met > 0) s += `<polygon points="${lijn(m.pas, inst)} 340,240 20,240" fill="#e6dcf7" opacity="${f1(Math.min(1, S.met * 3))}"/><polyline points="${lijn(m.pas, inst)}" fill="none" stroke="${MET}" stroke-width="3" stroke-dasharray="8 5"/>`;
  s += `<text x="20" y="258" font-size="15" fill="${INKT}">begin</text><text x="340" y="258" font-size="15" text-anchor="end" fill="${INKT}">eind</text>`;
  if (S.zonder >= 1) s += `<text x="${X(.5)}" y="42" font-size="15" font-weight="700" text-anchor="middle" fill="${ZONDER}">zonder enzym</text>` + maat(70, m.begin, m.top, `${k.zonder} m`, ZONDER, -8);
  if (S.zonder >= 1) s += `<line x1="70" y1="${f1(Y(m.top))}" x2="${X(.5)}" y2="${f1(Y(m.top))}" stroke="${ZACHT}" stroke-dasharray="3 5"/>`;
  if (S.met >= 1) s += `<text x="${X(.5)}" y="${f1(Y(m.begin) + 24)}" font-size="15" font-weight="700" text-anchor="middle" fill="${MET}">met enzym</text>` + maat(112, m.begin, m.pas, `${k.met} m`, MET, 8);
  if (S.eind > 0) s += `<g opacity="${f1(S.eind)}"><line x1="60" y1="${f1(Y(m.begin))}" x2="322" y2="${f1(Y(m.begin))}" stroke="${ZACHT}" stroke-dasharray="3 5"/>${maat(322, m.begin, m.eind, '', INKT, -8)}<text x="336" y="${f1(Y(m.eind) + 20)}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">${-k.verschil} m lager</text></g>`;
  const a = S.zonder, b = S.met, xa = .06 + a * .86, xb = .06 + b * .86;
  if (S.fase < 2) s += mens(X(xa), Y(route(xa, m.top, inst)), ZONDER); else if (S.fase === 2) s += mens(X(xb), Y(route(xb, m.pas, inst)), MET);
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
export function pasAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 24000, fasen: FASEN, naam: 'Een berg tussen twee dalen, met een hoge route over de top en een lagere route over een pas.', teken: t => beeld(t, inst) };
}
