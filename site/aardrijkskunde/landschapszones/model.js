// Rekenmodellen van het lab Landschapszones en landdegradatie. Bronnen staan in de docentuitleg.
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/* 1. Klimaat bepaalt het landschap. Verdamping volgens Turc: hangt af van neerslag P (mm) en jaartemperatuur T (°C) */
export const kan = T => Math.max(60, 300 + 25 * T + .05 * T ** 3); // zoveel water kan er verdampen
export const verdamping = (T, P) => P <= 0 ? 0 : Math.min(P, P / Math.sqrt(.9 + (P / kan(T)) ** 2));
export const nuttig = (T, P) => P - verdamping(T, P);
export const ZONE = { polair: 'polaire zone', boreaal: 'boreale zone', gematigd: 'gematigde zone', subtropisch: 'subtropische zone', aride: '(semi-)aride zone', tropisch: 'tropische zone' };
export const LANDSCHAP = {
  toendra: { naam: 'toendra', zone: 'polair', bodem: 'veen', t: 'Het is te koud voor bomen. Dode mossen en grassen verteren heel langzaam. Zo ontstaat een dunne laag veen boven bevroren grond.' },
  naaldbos: { naam: 'naaldbos (taiga)', zone: 'boreaal', bodem: 'podzol', t: 'Naalden verteren langzaam en maken de grond zuur. Regenwater spoelt humus en ijzer naar beneden. Onder de strooisellaag blijft een grijze laag over.' },
  loofbos: { naam: 'zomergroen loofbos', zone: 'gematigd', bodem: 'bruin', t: 'Elk jaar valt er blad. Een deel wordt humus. De bodem is bruin en redelijk vruchtbaar.' },
  grassteppe: { naam: 'grassteppe', zone: 'aride', bodem: 'zwart', t: 'Er valt te weinig regen voor bos, maar genoeg voor gras. Bijna niets spoelt uit. De humus hoopt zich op tot een dikke zwarte laag.' },
  hardloof: { naam: 'mediterraan struikgewas', zone: 'subtropisch', bodem: 'terra', t: 'De winter is nat, de zomer droog. Planten hebben kleine, harde bladeren. De bodem is dun en vaak roodbruin.' },
  droogsteppe: { naam: 'droge steppe', zone: 'aride', bodem: 'arm', t: 'Losse pollen gras en doornstruiken. Er is weinig organisch materiaal, dus weinig humus. Dit gebied is kwetsbaar voor verwoestijning.' },
  woestijn: { naam: 'woestijn', zone: 'aride', bodem: 'zout', t: 'Er kan veel meer verdampen dan er valt. Water kruipt omhoog en verdampt. Zout en kalk blijven bij het oppervlak achter.' },
  savanne: { naam: 'savanne', zone: 'tropisch', bodem: 'rood', t: 'Er is een natte en een droge tijd. Gras groeit hoog, bomen staan verspreid.' },
  regenwoud: { naam: 'tropisch regenwoud', zone: 'tropisch', bodem: 'rood', t: 'Het is altijd warm en nat. Alles groeit en verteert snel. De voedingsstoffen zitten in de planten, niet in de rode, diep verweerde bodem.' }
};
export function landschap(T, P) { const r = P / kan(T);
  if (T < -9.5) return 'toendra'; if (T < 3) return 'naaldbos';
  if (T < 13) return r < .2 ? 'woestijn' : r < .65 ? 'grassteppe' : 'loofbos';
  if (T < 20) return r < .2 ? 'woestijn' : r < .4 ? 'droogsteppe' : 'hardloof';
  return r < .12 ? 'woestijn' : r < .5 ? 'droogsteppe' : r < 1 ? 'savanne' : 'regenwoud'; }
export const PLEK = { eigen: ['Zelf kiezen'], barrow: ['Utqiaġvik, Alaska', -10, 130], jakoetsk: ['Jakoetsk, Siberië', -9, 240], winterswijk: ['Winterswijk, Nederland', 10, 850], denver: ['Denver, Verenigde Staten', 10, 380], sevilla: ['Sevilla, Spanje', 19, 540], cairo: ['Caïro, Egypte', 22, 20], niamey: ['Niamey, Niger', 29, 540], manaus: ['Manaus, Brazilië', 27, 2300] };
/* 2. Voedselkringloop: verdeling van voedingsstoffen (schets, samen 100) en oogst na het kappen */
export const BOS = {
  tropisch: { naam: 'Tropisch regenwoud', levend: 75, strooisel: 5, bodem: 20, tempo: 1.6, uit: .32, t: 'Bijna alles zit in de planten. Kap en brand je het bos, dan is dat weg.' },
  loof: { naam: 'Loofbos', levend: 40, strooisel: 15, bodem: 45, tempo: .9, uit: .06, t: 'De bodem bewaart veel. Na het kappen is er nog een voorraad.' },
  naald: { naam: 'Naaldbos', levend: 25, strooisel: 60, bodem: 15, tempo: .35, uit: .12, t: 'De naalden hopen zich op. De kou remt het verteren.' }
};
// zonder mest gaat er elk jaar een vast deel van de voorraad weg door oogst en uitspoeling
export function oogst(bos, jaar, mest) { const b = BOS[bos], start = bos === 'tropisch' ? 100 : bos === 'loof' ? 90 : 40, uit = b.uit * (mest ? .25 : 1); return Math.round(start * (1 - uit) ** jaar); }
/* 3. Bodemerosie op een helling, vereenvoudigde USLE: regen x helling x begroeiing x maatregel */
export const DEK = { bos: ['Bos', .001], gras: ['Gras', .01], stro: ['Akker met stro', .3], kaal: ['Kale akker', 1] };
export const MAAT = { geen: ['Niets', 1], hoogte: ['Ploegen langs hoogtelijnen', .6], strook: ['Stroken gras en graan', .3], terras: ['Terrassen', .12] };
export function erosie({ helling, regen, dek, maat }) { const ton = 26 * regen / 5 * (helling / 9) ** 1.2 * DEK[dek][1] * MAAT[maat][1], mm = ton / 13; return { ton, mm, jaren: mm > .1 ? 300 / (mm - .1) : Infinity }; } // 13 ton per ha = 1 mm; er komt 0,1 mm per jaar bij
/* 4. Weidegrond in de Sahel, 40 jaar. Neerslagreeks is verzonnen, met een lange droogte vanaf jaar 15 */
export const REGEN = [420, 500, 380, 540, 460, 410, 520, 480, 350, 560, 470, 430, 510, 450, 390, 280, 260, 310, 240, 300, 270, 330, 420, 380, 460, 300, 410, 490, 360, 440, 400, 520, 340, 430, 470, 390, 450, 500, 370, 440];
export function sahel({ vee, trek, hout }) { let V = .7, B = 1; const uit = [{ V, B }];
  for (const p of REGEN) { const eet = vee / 100 * (trek ? .62 : 1) + (hout ? .06 : 0), groei = 1.15 * (p / 440) ** 1.3 * B * V * (1 - V) + .03 * B; V = klem(V + groei - eet * V / (V + .15), .01, 1); B = klem(B - (V < .3 ? (.3 - V) * .16 : 0) + (V > .5 ? .008 : 0), .05, 1); uit.push({ V, B }); }
  return uit; }
export const oordeel = r => { const e = r.at(-1); return e.B < .6 ? 'woestijn' : Math.min(...r.map(x => x.V)) < .3 ? 'rand' : 'goed'; };
/* 5. Verzilting: stijgend grondwater en capillaire opstijging */
export const GROND = { zand: ['Zand', .5], leem: ['Leem', 1.5], klei: ['Klei', 2.5] }; // hoogte in meter die water kan opkruipen
export const WIJZE = { geul: ['Geulen', .5], beregen: ['Beregenen', .72], druppel: ['Druppelslang', .92] };
export function akker({ wijze, grond, drain }, jaar) { const nodig = .7, eff = WIJZE[wijze][1], gift = nodig / eff, weg = (gift - nodig) * .55, kruip = GROND[grond][1]; let diep = 6, zout = 1;
  for (let j = 0; j < jaar; j++) { diep = Math.max(drain ? 3 : .4, diep - weg / .7); zout += gift * .12 + (diep < kruip ? (kruip - diep) / kruip * 1.6 : 0) - (drain ? gift * .12 + .02 * zout : 0); zout = Math.max(1, zout); }
  return { diep, zout, gift: Math.round(gift * 1000), oogst: Math.round(100 * klem(1 - (zout - 5) / 12)), kruipt: diep < kruip }; }
/* 6. Permafrost: diepte van de laag die in de zomer ontdooit, in meter */
export function dooi(warmer, bouw) { const veld = 1 + .55 * warmer, huis = bouw === 'grond' ? veld + 2.2 + .5 * warmer : bouw === 'palen' ? veld + .15 * warmer : veld; return { veld, huis, zak: klem((huis - 2.6) / 4) }; }
/* 7. Welke zone zie je? */
export const FOTOS = [
  { foto: 'toendra', zone: 'polair', let: 'Geen bomen, wel laag struikgewas tot aan de horizon.' }, { foto: 'taiga', zone: 'boreaal', let: 'Spitse naaldbomen over de hele berghelling.' }, { foto: 'loofbos', zone: 'gematigd', let: 'Bomen die in de herfst verkleuren en hun blad verliezen.' },
  { foto: 'steppe', zone: 'aride', let: 'Alleen gras, geen boom te zien. Er valt te weinig regen voor bos.' }, { foto: 'olijf', zone: 'subtropisch', let: 'Olijfbomen met kleine, harde bladeren verdragen de droge zomer.' }, { foto: 'woestijn', zone: 'aride', let: 'Bijna geen planten: er kan veel meer verdampen dan er valt.' },
  { foto: 'savanne', zone: 'tropisch', let: 'Een losse boom in hoog gras hoort bij een natte en een droge tijd.' }, { foto: 'regenwoud', zone: 'tropisch', let: 'Dicht en groen op elke hoogte: altijd warm en nat.' }
];
