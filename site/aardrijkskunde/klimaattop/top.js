// Spelregels van de klimaattop. Alle tevredenheid is een spelgetal van 0 tot 100, geen echte peiling.
// uitstoot: CO2 per persoon in ton (2025) en deel van alle CO2 ooit (%), Our World in Data / Global Carbon Budget, CC BY 4.0.
export const BLOK = {
  eu: { naam: 'Europese Unie', pp: 5.4, ooit: 16, w: .15, start: 68, last: 36, zorg: 30, munten: 5, geef: 3.5, kl: '#1f6f8b' },
  vs: { naam: 'Verenigde Staten', pp: 14.5, ooit: 23, w: .24, start: 70, last: 44, zorg: 18, munten: 6, geef: 4, kl: '#8a3b52' },
  china: { naam: 'China', pp: 8.8, ooit: 16, w: .36, start: 70, last: 42, zorg: 22, munten: 4, geef: 4, kl: '#b45309' },
  india: { naam: 'India', pp: 2.2, ooit: 4, w: .14, start: 62, last: 60, zorg: 26, munten: 0, krijg: 8, kl: '#3f7d3a' },
  olie: { naam: 'Olielanden', pp: 18.5, ooit: 1, w: .11, start: 74, last: 58, zorg: 5, munten: 5, geef: 4, kl: '#5b4a8a' },
  eiland: { naam: 'Eilandstaten', pp: 1.3, ooit: 0, w: 0, start: 20, last: 4, zorg: 42, munten: 0, krijg: 6, kl: '#0f766e' }
};
export const IDS = Object.keys(BLOK);
export const nieuw = () => ({ cut: Object.fromEntries(IDS.map(i => [i, 0])), gaf: {}, kreeg: { india: 0, eiland: 0 }, mod: {}, minuut: 0, nieuws: 0, gestemd: false });
export const temp = s => 2.8 - 1.1 * IDS.reduce((a, i) => a + BLOK[i].w * s.cut[i] / 60, 0);
// Waarom is een delegatie zo tevreden? Geeft het getal en de losse redenen.
export function stemming(s, i) {
  const b = BLOK[i], m = s.mod[i] || {}, c = s.cut[i] / 60, d = 2.8 - temp(s);
  const groot = IDS.filter(j => j !== i && BLOK[j].w > .1), gem = groot.reduce((a, j) => a + s.cut[j], 0) / groot.length / 60;
  const r = { last: -(b.last + (m.last || 0)) * c ** 1.5, klimaat: (b.zorg + (m.zorg || 0)) * d, geld: b.krijg ? b.krijg * (s.kreeg[i] || 0) : -b.geef * (s.gaf[i] || 0), eerlijk: b.w ? -22 * Math.max(0, c - gem - .05) : 0 };
  return { t: Math.max(0, Math.min(100, b.start + (m.start || 0) + r.last + r.klimaat + r.geld + r.eerlijk)), r };
}
export const NIEUWS = [
  { kop: 'Orkaan treft eilandstaten', t: 'Op de schermen in de zaal zie je verwoeste huizen. De eilanden eisen meer hulp.', beeld: 'orkaan', mod: { eiland: { start: -10 }, eu: { zorg: 6 } } },
  { kop: 'Zonnepanelen weer goedkoper', t: 'Overstappen kost minder dan gedacht. Vooral in India en China is dat goed nieuws.', beeld: 'zon', mod: { india: { last: -10 }, china: { last: -6 }, eu: { last: -5 }, vs: { last: -5 } } },
  { kop: 'Boze kiezers thuis', t: 'In de Verenigde Staten en de EU vrezen mensen een hogere energierekening. De onderhandelaars worden voorzichtiger.', beeld: 'energie', mod: { vs: { start: -5 }, eu: { start: -4 } } },
  { kop: 'Hittegolf in India', t: 'Het is al weken bijna 50 graden. Ziekenhuizen liggen vol. India wil nu echt een akkoord.', beeld: 'hitte', mod: { india: { zorg: 14 } } },
  { kop: 'Olieprijs keldert', t: 'De olielanden verdienen ineens veel minder. Ze willen minder toezeggen.', beeld: 'tanker', mod: { olie: { start: -6 } } }
];
export function zegt(s, i) { // één korte zin: de belangrijkste klacht of het grootste pluspunt
  const { t, r } = stemming(s, i), b = BLOK[i], k = Object.entries(r).sort((x, y) => x[1] - y[1])[0];
  if (t >= 50) return { eu: 'Hier kunnen wij thuis mee aankomen.', vs: 'Deal. Als iedereen echt meedoet.', china: 'Dit is redelijk verdeeld.', india: 'Zo kunnen wij groeien én schoner worden.', olie: 'Dit geeft ons tijd om over te stappen.', eiland: 'Eindelijk worden wij gehoord.' }[i];
  if (i === 'eiland') return temp(s) > 2.2 ? 'Bij deze temperatuur verdwijnt ons land in zee!' : 'Wij hebben geld nodig voor dijken en sterke huizen.';
  if (k[0] === 'eerlijk') return 'Waarom moeten wij meer doen dan de rest?';
  if (k[0] === 'geld') return 'Wij betalen al genoeg.';
  if (i === 'india') return s.kreeg.india < 3 ? `Wij stoten maar ${String(b.pp).replace('.', ',')} ton per persoon uit. Help ons betalen.` : 'Dit gaat te snel voor onze economie.';
  return { eu: 'Onze fabrieken houden dit niet vol.', vs: 'Dit kost bij ons te veel banen.', china: 'Zo snel kunnen wij niet van de kolen af.', olie: 'Zonder olie hebben wij geen inkomen.' }[i];
}
