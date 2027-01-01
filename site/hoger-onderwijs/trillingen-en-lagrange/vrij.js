/* Demping, koppeling en Lagrange – Vrij proberen. */
import * as K from './kern.js';
const {komma} = K, k = x => komma(x).replace('-', '−'), schuif = (kk, label, min, max, step, toon) => ({soort: 'schuif', k: kk, label, min, max, step, toon}), knoppen = (kk, label, opties) => ({soort: 'knoppen', k: kk, label, opties}), eh = e => x => `${k(x)} ${e}`;
export const start = () => ({beeld: {scene: 'koppel', m: 1, k: 16, kc: 2, soort: 'een'}, titel: 'De beweging loopt over', tekst: 'Alleen massa 1 is losgelaten.'});
export const vrij = {
  begin: {scene: 'koppel', soort: 'een', kc: 2, kk: 16, m: 1, c: .8, kd: 16, md: 1, w: 5, cd: 1, R: .2, om: 9, e: 1, hoek: 120, v: .1},
  scenes: [
    {id: 'koppel', n: 'Twee massa’s aan veren', t: 'Maak de middelste veer slapper of stijver.'},
    {id: 'demping', n: 'Een trilling dempen', t: 'Zoek de demping waarbij de massa net niet doorveert.'},
    {id: 'drijven', n: 'Aandrijven', t: 'Zoek de frequentie met de grootste uitslag.'},
    {id: 'actie', n: 'De kleinste actie', t: 'Vervorm de worp. Wanneer is S het kleinst?'},
    {id: 'kraal', n: 'De kraal op de hoepel', t: 'Draai de hoepel langzaam sneller.'},
    {id: 'dubbel', n: 'De dubbele slinger', t: 'Kies de starthoek. Wanneer wordt het chaos?'}
  ],
  bediening: (V, nv, s) => ({
    koppel: [knoppen('soort', 'Loslaten', [['een', 'alleen massa 1'], ['mee', 'gelijk op'], ['tegen', 'tegen elkaar in']]), schuif('kc', 'Middelste veer', 1, 24, 1, eh('N/m')), schuif('kk', 'Buitenste veren', 4, 40, 2, eh('N/m')), schuif('m', 'Massa', .5, 4, .5, eh('kg'))],
    demping: [schuif('c', 'Demping c', .2, 24, .2, eh('kg/s')), schuif('kd', 'Veerconstante', 4, 36, 4, eh('N/m')), schuif('md', 'Massa', .5, 4, .5, eh('kg'))],
    drijven: [schuif('w', 'Hoekfrequentie van de kracht', .5, 11, .25, eh('rad/s')), schuif('cd', 'Demping c', .4, 8, .2, eh('kg/s'))],
    actie: [schuif('e', 'Afwijking van de echte worp', -1.5, 1.5, .1, eh('m'))],
    kraal: [schuif('om', 'Hoeksnelheid van de hoepel', 0, 20, .5, eh('rad/s')), schuif('R', 'Straal', .1, .5, .05, eh('m'))],
    dubbel: [schuif('hoek', 'Starthoek', 10, 170, 5, x => `${x}°`), knoppen('v', 'Verschil bij de start', [[.01, '0,01°'], [.1, '0,1°'], [1, '1°']])]
  })[s.id],
  toestand: (V, nv, s) => ({
    koppel: () => { const Z = K.koppel(V.m, V.kk, V.kc); return {beeld: {scene: 'koppel', m: V.m, k: V.kk, kc: V.kc, soort: V.soort}, rijen: [['ω_1, gelijk op', `${k(Z.w1)} rad/s`], ['ω_2, tegen elkaar in', `${k(Z.w2)} rad/s`], ['energie heen en terug', `${k(2 * Math.PI / (Z.w2 - Z.w1))} s`]], titel: {een: 'Een som van twee eigentrillingen', mee: 'Eerste eigentrilling', tegen: 'Tweede eigentrilling'}[V.soort], tekst: V.soort === 'een' ? 'De energie gaat van de ene massa naar de andere.' : 'Beide massa’s houden hun amplitude.', uit: 'Een slappe middelste veer geeft bijna gelijke frequenties. De energie loopt dan heel langzaam over. De animatie loopt vertraagd.'}; },
    demping: () => { const D = K.demp(V.md, V.c, V.kd); return {beeld: {scene: 'demping', m: V.md, c: V.c, k: V.kd}, rijen: [['ω_0', `${k(D.w0)} rad/s`], ['ω_d', D.wd ? `${k(D.wd)} rad/s` : 'geen trilling'], ['kritische demping', `${k(D.krit)} kg/s`]], titel: {onder: 'Ondergedempt', kritisch: 'Kritisch gedempt', over: 'Overgedempt'}[D.soort], tekst: `ζ = ${k(D.z)}`, uit: 'Zet c op de kritische waarde. De massa is dan het snelst terug zonder door te schieten. Bij een grotere massa is meer demping nodig.'}; },
    drijven: () => { const D = K.drijf(1, V.cd, 25, 2, V.w), z = V.cd / 10; return {beeld: {scene: 'drijven', m: 1, c: V.cd, k: 25, F: 2, w: V.w}, rijen: [['amplitude', `${k(100 * D.A)} cm`], ['achterstand in fase', `${k(D.fase * 180 / Math.PI)}°`], ['Q = 1/(2·ζ)', k(1 / 2 / z)]], titel: Math.abs(V.w - 5) < .3 ? 'Resonantie' : V.w < 5 ? 'Onder resonantie' : 'Boven resonantie', tekst: V.w < 5 ? 'De massa volgt de kracht.' : V.w === 5 ? 'De massa loopt een kwart trilling achter.' : 'De massa beweegt steeds meer tegen de kracht in.', uit: 'Hier is m = 1 kg, k = 25 N/m en F_0 = 2 N. Dus ω_0 = 5 rad/s. De pijl en de massa zijn getekend nadat het begin is uitgedempt.'}; },
    actie: () => { const S = K.actie(1.6, V.e), S0 = K.actie(1.6, 0); return {beeld: {scene: 'actie', e: V.e}, rijen: [['actie van deze beweging', `${k(S)} J·s`], ['actie van de echte worp', `${k(S0)} J·s`]], titel: V.e === 0 ? 'Dit is de echte beweging' : 'Deze beweging komt niet voor', tekst: V.e === 0 ? 'De raaklijn aan de kromme loopt hier vlak.' : 'De actie is groter dan die van de echte worp.', uit: 'De bal weegt 1 kg en is na 1,6 s terug op dezelfde hoogte. Alle bewegingen beginnen en eindigen op hetzelfde punt en moment.'}; },
    kraal: () => { const Z = K.kraal(V.R, V.om); return {beeld: {scene: 'kraal', R: V.R, w: V.om}, rijen: [['grens √(g/R)', `${k(Z.grens)} rad/s`], ['evenwicht', Z.hoek ? `${k(Z.hoek * 180 / Math.PI)}°` : 'onderin'], ['toeren per minuut', k(V.om * 30 / Math.PI)]], titel: Z.hoek ? 'Twee nieuwe evenwichten' : 'Onderin is stabiel', tekst: Z.hoek ? 'Het laagste punt is nu labiel.' : 'De kraal trilt om het laagste punt.', uit: 'Hoe sneller, hoe dichter de kraal bij 90° komt. Hij komt er nooit, want cos θ = g/(ω²·R) wordt nooit nul. Er is geen wrijving: de kraal blijft trillen. De hoepel draait vertraagd.'}; },
    dubbel: () => ({beeld: {scene: 'dubbel', hoek: V.hoek, verschil: V.v}, rijen: [['starthoek', `${V.hoek}°, beide armen`], ['verschil bij de start', `${k(V.v)}°`]], titel: V.hoek <= 50 ? 'Regelmatig' : 'Grote hoeken', tekst: V.hoek <= 50 ? 'De slingers blijven lang bij elkaar.' : 'Kijk wanneer de slingers uit elkaar gaan.', uit: 'Beide armen zijn 1 m lang en er is geen wrijving. Maak het startverschil tien keer zo klein. De slingers blijven dan maar een paar seconden langer bij elkaar.'})
  })[s.id]()
};
