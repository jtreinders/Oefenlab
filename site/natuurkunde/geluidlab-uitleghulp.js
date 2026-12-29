/* Hulpteksten bij Uitleg van Geluid (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in geluidlab.html.
   Spaarzaam: alleen bij een echt struikelpunt. De getallen in de voorbeelden komen niet in Oefenen voor. */
import './geluidlab-hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, GRIJS, f, rij, getal } from './hulpbeeld.js';

/* De wave in een stadion. p = waar de golf is (nummer van de stoel). */
export const STOELEN = 9, hoogte = (p, i) => 26 * Math.exp(-((p - i) ** 2) / 1.6);
const tribune = r => Array.from({ length: STOELEN }, (_, i) => { const h = hoogte(r.p, i), x = (i - 4) * 36; return `<rect x="${f(x - 14)}" y="4" width="28" height="22" rx="4" fill="${GRIJS}" stroke="${INKT}" stroke-width="1.5"/><g data-stoel="${i}" transform="translate(${f(x)} ${f(-h)})" fill="${i === 4 ? VAK : BLAUW}" stroke="${INKT}" stroke-width="1.5">${h > 8 ? '<path d="M-9 -12L-13 -46M9 -12L13 -46" stroke-width="4" stroke-linecap="round"/>' : ''}<circle cy="-28" r="8"/><path d="M-10 6V-10q0 -9 10 -9t10 9V6z"/></g>`; }).join('');
const wave = (p, t) => ({ a: ['tribune', 180, 116, { p }], ...(t ? { t: ['tekst', 180, 168, { t }] } : {}) });
export const STADION = zet('ge-stadion', maak({ naam: 'Een wave in een stadion. De golf gaat van links naar rechts. Iedereen blijft bij zijn eigen stoel.', hoog: 184, soorten: { tribune }, scenes: [
  { tekst: 'Mensen zitten op hun stoel. Let op de oranje persoon in het midden.', items: wave(-4) },
  { tekst: 'Links staan er mensen op. De wave begint.', items: wave(1) },
  { tekst: 'De wave komt langs. De oranje persoon staat op en gaat weer zitten.', items: wave(4) },
  { tekst: 'De wave is al bijna aan de andere kant. De oranje persoon zit weer op dezelfde stoel.', items: wave(7) },
  { tekst: 'Zo is het ook bij geluid. De trilling reist, de deeltjes blijven. Wel trillen luchtdeeltjes heen en weer, in de richting van het geluid.', items: wave(13, 'niemand is verhuisd') }
] }));

/* Harder of hoger: a = amplitude, n = aantal trillingen op het scherm. */
const golf = r => { let d = ''; for (let k = 0; k <= 200; k++) d += `${k ? 'L' : 'M'}${f(k * 1.5 - 150)} ${f(-r.a * Math.sin(2 * Math.PI * r.n * k / 200))}`; return `<rect x="-156" y="-62" width="312" height="124" rx="8" fill="#f6f8fb" stroke="${INKT}" stroke-width="1.5"/><path d="M-150 0H150" stroke="#8b97ab" stroke-dasharray="4 4"/><path data-n="${r.n}" data-a="${f(r.a)}" d="${d}" fill="none" stroke="#c2410c" stroke-width="3"/>`; };
export const KNOP = zet('ge-knop', maak({ naam: 'Een golf op een scherm. Eerst slaat hij verder uit bij een hardere toon, daarna komen er meer trillingen bij een hogere toon.', hoog: 190, soorten: { golf }, scenes: [
  { tekst: 'Je slaat een pianotoets zacht aan. Dit is de trilling.', items: { g: ['golf', 180, 112, { a: 18, n: 3 }], t: ['tekst', 180, 32, { t: 'zachte toon' }] } },
  { tekst: 'Nu sla je dezelfde toets hard aan. De golf slaat verder uit. Er zijn nog steeds 3 trillingen: dezelfde toon, maar harder.', items: { g: ['golf', 180, 112, { a: 50, n: 3 }], u: ['tekst', 180, 32, { t: 'harder' }] } },
  { tekst: 'Je slaat een andere toets aan, even hard. De golf slaat even ver uit. Er passen meer trillingen in dezelfde tijd: een hogere toon.', items: { g: ['golf', 180, 112, { a: 50, n: 6 }], v: ['tekst', 180, 32, { t: 'hoger' }] } }
] }));

/* Decibel: elke keer twee keer zoveel stofzuigers, elke keer 3 dB erbij. */
export const ZUIGERS = [1, 2, 4], dB = n => 70 + 3 * Math.log2(n);
const zuiger = () => `<path d="M10 -6Q22 -44 34 -40" fill="none" stroke="${INKT}" stroke-width="4"/><rect x="-22" y="-20" width="38" height="24" rx="10" fill="${BLAUW}" stroke="${INKT}" stroke-width="1.8"/><circle cx="-12" cy="6" r="6" fill="${INKT}"/><circle cx="8" cy="6" r="6" fill="${INKT}"/>`;
const balk = r => `<rect x="-150" y="-12" width="300" height="24" rx="6" fill="#fff" stroke="${INKT}" stroke-width="1.8"/><rect x="-150" y="-12" width="${f(300 * r.v / 100)}" height="24" rx="6" fill="${VAK}" stroke="${INKT}" stroke-width="1.8"/>`;
export const VERDUBBEL = zet('ge-verdubbel', maak({ naam: 'Eén, twee en vier stofzuigers. De meter gaat van 70 naar 73 naar 76 decibel.', hoog: 196, soorten: { zuiger, balk, getal }, scenes: ZUIGERS.map((n, k) => ({
  tekst: ['Eén stofzuiger: 70 dB.', 'Een tweede erbij: twee keer zoveel bronnen. De meter gaat naar 73 dB, niet naar 140 dB.', 'Nog eens twee keer zoveel: vier stofzuigers. Weer 3 dB erbij: 76 dB.'][k],
  items: { ...rij(n, i => ['z' + i, ['zuiger', 180 + (i - (n - 1) / 2) * 78, 70, {}]]), m: ['balk', 180, 122, { v: dB(n) }], n: ['getal', 180, 172, { v: dB(n), na: ' dB', m: 24 }] } })) }));

export const HULP = {
  bron: { geen: 'benoemt alleen de geluidsbron, met voorbeelden' },
  tussenstof: {
    snap: `<p>Reizen de luchtdeeltjes mee naar je oor? Nee. Denk aan een <b>wave</b> in een stadion. De golf gaat het hele stadion rond, maar iedereen blijft bij zijn eigen stoel.</p><div data-uh-anim="ge-stadion"></div>`
  },
  snelheid: {
    snap: `<p>In water legt geluid elke seconde 1480 m af. Na 3 seconden is dat drie keer zo ver. Zoek je de tijd? Kijk dan hoe vaak 1480 m in de afstand past.</p>
<p class="uh-som">s = 1480 · 3 = 4440 m</p><p class="uh-som">t = 7400 / 1480 = 5 s</p>
<div data-uh-anim="ge-water"></div>`,
    meer: `<p>IJzer is veel zwaarder dan lucht. Toch gaat geluid er veel <b>sneller</b> doorheen. Hoe kan dat?</p>
<p>In ijzer zitten de deeltjes stevig aan elkaar vast. Een duw komt daardoor meteen bij de buur aan. In lucht moet een deeltje eerst een stukje vliegen voordat het een ander deeltje raakt.</p>
<div data-uh-anim="ge-ijzer"></div>`
  },
  oor: {
    snap: `<p>Zoveel namen! Verdeel ze in drie groepen:</p><ul><li><b>Opvangen:</b> oorschelp en gehoorgang.</li><li><b>Doorgeven:</b> trommelvlies en gehoorbeentjes. Zij trillen mee.</li><li><b>Vertalen:</b> het slakkenhuis. Daar wordt de trilling een signaal.</li></ul><p>De gehoorzenuw brengt dat signaal naar je hersenen. Kijk in het beeld mee van buiten naar binnen.</p>
<div data-uh-anim="ge-groepen"></div>`
  },
  frequentie: { geen: 'één duidelijke regel; het verschil met hard en zacht staat bij de amplitude' },
  trillingstijd: { voorkennis: [{ naar: '../wiskunde/eenhedenlab.html', tekst: 'Afronden en omrekenen', waarom: 'Daar oefen je omrekenen met voorvoegsels, zoals milli.' }],
    snap: `<p>Het gaat vaak mis bij <b>ms</b>. De formule wil <b>seconden</b>. Stel: één trilling is 5 hokjes en elk hokje is 10 ms.</p>
<ol><li>T = 5 · 10 = 50 ms</li><li>Deel door 1000: T = 0,05 s</li><li>f = 1 / 0,05 = 20 Hz</li></ol><p>Klopt dat? Een trilling duurt 0,05 s. Daarvan passen er 20 in één seconde. Ja dus.</p>
<div data-uh-anim="ge-hokjes"></div>`
  },
  amplitude: {
    snap: `<p>Een <b>hoge</b> toon en een <b>harde</b> toon zijn niet hetzelfde. Denk aan een piano. Sla je dezelfde toets harder aan, dan wordt de toon harder. Neem je een andere toets, dan wordt de toon hoger of lager.</p><div data-uh-anim="ge-knop"></div>`
  },
  echo: { voorkennis: [{ naar: '../rekenen/snelheid-prijs.html', tekst: 'Snelheid en prijs per maat', waarom: 'Daar oefen je met snelheid, afstand en tijd.' }],
    snap: `<p>De tijd die je meet, hoort bij de weg <b>heen én terug</b>. Stel: een muur staat op 102 m.</p><ol><li>Heen en terug: 2 · 102 = 204 m</li><li>Tijd: 204 / 340 = 0,6 s</li></ol>
<p>Weet je juist de tijd? Reken dan eerst de hele weg uit. Deel daarna door 2, want de muur staat op de helft.</p>
<div data-uh-anim="ge-heenterug"></div>`
  },
  decibel: {
    snap: `<p>Dit voelt vreemd: twee stofzuigers van 70 dB zijn samen <b>niet</b> 140 dB. Je mag decibels niet zomaar optellen. Elke keer dat het aantal bronnen <b>verdubbelt</b>, komt er 3 dB bij.</p><div data-uh-anim="ge-verdubbel"></div>`
  },
  hinder: { geen: 'drie duidelijke plekken met een voorbeeld, en het beeld laat ze zien' },
  antigeluid: {
    snap: `<p>Hoe kan geluid erbij het juist <b>stiller</b> maken? Denk aan een kuil in het zand en een berg zand van precies dezelfde grootte. Schuif de berg in de kuil en het zand is weer vlak.</p><div data-uh-anim="ge-kuil"></div>`,
    meer: `<p>De koptelefoon moet eerst meten en rekenen. Het antigeluid komt daardoor een klein beetje te laat, bijvoorbeeld 0,1 ms. Bij een toon van 100 Hz duurt een trilling 10 ms. Dan merk je dat bijna niet. Bij 2000 Hz duurt een trilling maar 0,5 ms. Dan passen de golven niet meer.</p>
<p class="uh-som">0,1 / 10 = 0,01</p><p class="uh-som">0,1 / 0,5 = 0,2</p><div data-uh-anim="ge-telaat"></div>`
  },
  vervolg: [
    { naar: 'golven/index.html?tab=uitleg', tekst: 'Golven', waarom: 'Voor havo en vwo: hoe een snaar of een fluit precies één toon geeft.' },
    { naar: 'magnetismelab/index.html?tab=uitleg&stap=8', tekst: 'Magnetisme: de luidspreker', waarom: 'Zie hoe een magneet en een spoel geluid maken.' },
    { naar: '../nederlands/taallabs/klankmaker/index.html', tekst: 'Klankmaker', waarom: 'Maak zelf klinkers met je tong en lippen.' }
  ]
};
