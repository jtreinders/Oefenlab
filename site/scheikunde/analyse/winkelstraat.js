/* De winkelstraat — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Links de vergelijking uit de hulptekst: een groep loopt door een straat met winkels. Rechts wat ze voorstelt:
   het loopmiddel trekt omhoog door het papier. Wie vaak een winkel in gaat, komt niet ver. Een stof die vaak aan
   het papier hecht ook niet. De twee helften lopen gelijk op, want ze gebruiken hetzelfde rekenmodel.

   Gebruik, in uitleghulp.js van dit lab:
     import { straatAnimatie } from './winkelstraat.js';
     straatAnimatie('winkelstraat');
   Een variant is een instelling: straatAnimatie('andere-stoffen', { mee: [0.2, 0.6] });
   De hoogtes worden nergens ingevuld: ze volgen uit *een stukje meelopen, dan even blijven hangen*.

   Geen DOM: `afstand`, `hangt`, `toestand`, `teksten` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/analyse-animaties.test.mjs */
const INKT = '#16233b', STOF = ['#6d28d9', '#f4b03c'], NAT = '#dbeafe', WINKEL = '#f1f5f9';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), f1 = x => (+x).toFixed(1);
/* mee: welk deel van de tijd een stof meeloopt (de rest van de tijd hangt ze vast). winkels: het aantal plekken om te blijven hangen. */
export const STANDAARD = { mee: [0.4, 0.8], winkels: 10 };
export const FASEN = 4;
const maak = inst => ({ ...STANDAARD, ...inst });

/** Rekenmodel. front = hoe ver de groep (het loopmiddel) is, van 0 tot 1. Een stof loopt mee tot de volgende winkel
    en blijft daar hangen. Hoe kleiner `mee`, hoe langer ze blijft hangen. Geeft de afstand van de stof, van 0 tot 1. */
export function afstand(front, mee, inst) {
  const stap = 1 / maak(inst).winkels, ronde = stap / mee, k = Math.floor(front / ronde + 1e-9);
  return k * stap + Math.min(front - k * ronde, stap);
}
/** Staat de stof op dit moment stil bij een winkel? */
export function hangt(front, mee, inst) {
  const stap = 1 / maak(inst).winkels, ronde = stap / mee, rest = front - Math.floor(front / ronde + 1e-9) * ronde;
  return front > 0 && front < 1 && rest >= stap - 1e-9;
}
export const DRAAIBOEK = { loop: [.08, .9], zin: [.1, .5, .9] };
/** Wat er op tijdstip t te zien is. */
export function toestand(t, inst) {
  const m = maak(inst), front = deel(t, ...DRAAIBOEK.loop);
  return { fase: DRAAIBOEK.zin.filter(g => t >= g).length, front, stof: m.mee.map(x => ({ afstand: afstand(front, x, inst), hangt: hangt(front, x, inst) })) };
}
export function teksten() {
  return [
    'Links een straat met winkels. Twee wandelaars staan klaar bij de groep. Rechts een strook papier met één stip van het mengsel.',
    'De groep loopt door. Zo trekt het loopmiddel omhoog door het papier. Wie een winkel in gaat, staat even stil. Een stof die aan het papier hecht ook.',
    'Paars blijft bij elke winkel lang hangen. Oranje loopt snel weer mee. De afstand tussen de twee wordt steeds groter.',
    'De groep is boven. Paars is niet ver gekomen, oranje wel. Op het papier liggen de twee stoffen nu op een andere hoogte: het mengsel is gescheiden.'
  ];
}
/* De tekening: twee vakken met dezelfde hoogte. START en TOP gelden voor allebei. */
export const START = 214, TOP = 58;
/** De hoogte in de tekening bij een afstand van 0 tot 1. De wandelaar en de vlek gebruiken dezelfde functie. */
export const opHoogte = a => START - (START - TOP) * a;
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t, inst), yf = opHoogte(S.front);
  let s = `<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="90" y="20" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">wandeltocht</text><text x="262" y="20" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">chromatografie</text>`;
  /* links: de straat, met aan weerszijden een rij winkels */
  s += `<rect x="62" y="${TOP - 14}" width="56" height="${START - TOP + 28}" fill="#fff" stroke="${INKT}" stroke-width="1.4"/>`;
  for (let k = 1; k <= m.winkels; k++) { const y = opHoogte(k / m.winkels); for (const x of [40, 118]) s += `<rect data-winkel x="${x}" y="${f1(y - 5)}" width="22" height="10" fill="${WINKEL}" stroke="${INKT}" stroke-width="1.2"/>`; }
  s += `<text x="40" y="${TOP - 22}" font-size="14" fill="${INKT}">winkels</text>`;
  s += `<path data-groep d="M64 ${f1(yf)}H116" stroke="${INKT}" stroke-width="3" stroke-dasharray="3 5" stroke-linecap="round"/><text x="36" y="${f1(yf + 5)}" font-size="14" text-anchor="end" fill="${INKT}">groep</text>`;
  /* rechts: het papier, nat tot waar het loopmiddel is */
  s += `<rect x="214" y="${TOP - 14}" width="64" height="${START - TOP + 34}" fill="#fff" stroke="${INKT}" stroke-width="1.4"/>`;
  s += `<rect data-nat x="215" y="${f1(yf)}" width="62" height="${f1(START + 19 - yf)}" fill="${NAT}"/>`;
  s += `<path d="M214 ${START}H278" stroke="${INKT}" stroke-width="1.4" stroke-dasharray="4 3"/><text x="208" y="${START + 5}" font-size="14" text-anchor="end" fill="${INKT}">start</text>`;
  s += `<path data-front d="M214 ${f1(yf)}H278" stroke="${INKT}" stroke-width="2.4"/><text x="284" y="${f1(yf + 5)}" font-size="14" fill="${INKT}">loopmiddel</text>`;
  s += `<text x="214" y="${TOP - 22}" font-size="14" fill="${INKT}">papier</text>`;
  /* de twee wandelaars en de twee stoffen: zelfde kleur, zelfde hoogte */
  S.stof.forEach((st, i) => {
    const y = opHoogte(st.afstand), samen = st.afstand === S.stof[1 - i].afstand, kant = i ? 1 : -1;
    const xw = 90 + (samen ? kant * 8 : kant * 12) + (st.hangt ? kant * 10 : 0), xv = 246 + (samen ? kant * 5 : kant * 12);
    s += `<circle data-wandelaar="${i}" cx="${f1(xw)}" cy="${f1(y)}" r="7" fill="${STOF[i]}" stroke="${INKT}" stroke-width="${st.hangt ? 2.6 : 1.4}"/>`;
    s += `<ellipse data-vlek="${i}" cx="${f1(xv)}" cy="${f1(y)}" rx="10" ry="6.5" fill="${STOF[i]}" stroke="${INKT}" stroke-width="${st.hangt ? 2.6 : 1.4}"/>`;
  });
  s += `<circle cx="14" cy="${START + 34}" r="6" fill="${STOF[0]}" stroke="${INKT}" stroke-width="1.4"/><text x="26" y="${START + 39}" font-size="14" fill="${INKT}">blijft vaak hangen</text><circle cx="188" cy="${START + 34}" r="6" fill="${STOF[1]}" stroke="${INKT}" stroke-width="1.4"/><text x="200" y="${START + 39}" font-size="14" fill="${INKT}">loopt meestal mee</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function straatAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const m = maak(inst);
  if (m.mee.length !== 2 || !(m.mee[0] < m.mee[1]) || m.mee.some(x => x <= 0 || x > 1 || Math.abs(x * m.winkels - Math.round(x * m.winkels)) > 1e-9)) throw new Error('winkelstraat: geef twee stoffen, de tragste eerst, die elk bij een winkel uitkomen');
  window.UitlegHulp.animaties[naam] = { duur: 20000, fasen: FASEN, naam: 'Links een groep die door een winkelstraat loopt, rechts loopmiddel dat door papier omhoog trekt. Wie vaak blijft hangen, komt minder ver.', teken: t => beeld(t, inst) };
}
