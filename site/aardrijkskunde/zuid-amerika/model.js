// Rekenmodellen voor het lab Zuid-Amerika. Vereenvoudigd; toelichting en bronnen in het blok Voor de docent.
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/* 1. dwars over de Andes: neerslag in mm per jaar (afgeronde klimaatgemiddelden van plaatsen op ongeveer die breedte) */
export const DWARS = [ // breedte, westkust, hoog in de Andes, oostelijke voet, binnenland, oostkust, hoogte van de Andes in m
  [4, 6500, 900, 4000, 3000, 3300, 3800], [-3, 900, 850, 3000, 2200, 2600, 3800], [-12, 10, 700, 3500, 1700, 1900, 4700], [-23, 3, 150, 800, 1300, 1700, 4800], [-33, 370, 900, 220, 750, 1100, 5200], [-45, 2600, 2000, 450, 200, 240, 2200], [-53, 3500, 1800, 500, 300, 270, 1500]];
export function dwars(b, bergen = true) {
  let i = 0; while (i < DWARS.length - 2 && b < DWARS[i + 1][0]) i++; const [p, q] = [DWARS[i], DWARS[i + 1]], u = klem((b - p[0]) / (q[0] - p[0]));
  const mm = [1, 2, 3, 4, 5].map(k => Math.exp(Math.log(p[k]) + (Math.log(q[k]) - Math.log(p[k])) * u)), top = p[6] + (q[6] - p[6]) * u, wind = b > 1 ? 'zee' : b > -27 ? 'oost' : b > -36 ? 'zwak' : 'west';
  if (!bergen) { const v = wind === 'west' ? [.45, .4, .34, .28, .24].map(f => f * mm[0]) : wind === 'zwak' ? [320, 450, 600, 800, mm[4]] : [.2, .4, .55, .8, 1].map(f => f * Math.min(mm[4], 2400)); return { mm: v, top: 150, wind }; }
  return { mm, top, wind };
}
export const PLAATS = ['westkust', 'Andes', 'voet', 'binnenland', 'oostkust'];
export const landschap = (mm, i, b) => i === 1 ? (mm > 600 && b > -12 ? 'páramo' : b < -36 ? 'bos en ijs' : b < -30 ? 'rots en sneeuw' : 'puna') : mm < 100 ? 'woestijn' : b < -38 ? (mm > 1000 ? 'gematigd regenwoud' : 'steppe') : mm < 450 ? 'droog struikland' : b < -28 ? 'grasland' : mm > 1900 ? 'regenwoud' : 'savanne';

/* 2. El Niño: p = kracht van de passaat in procenten van normaal */
export function nino(p) {
  const z = klem((100 - p) / 100, -.3, 1), op = klem((p - 25) / 75, 0, 1.3), warm = 30 + 110 * klem(z, 0, 1) - (z < 0 ? 15 * -z / .3 : 0);
  return { scheef: klem(p / 100, 0, 1.3), warm: Math.round(warm), temp: Math.round((18 + 9 * klem(z, 0, 1) + (z < 0 ? 5 * z : 0)) * 2) / 2, op, vis: Math.round(100 * klem(op, 0, 1.1)), regenPeru: klem((60 - p) / 60), regenAzie: klem(p / 100, .15, 1), naam: p <= 65 ? 'El Niño' : p > 114 ? 'La Niña' : p < 85 ? 'tussenin' : 'normaal' };
}

/* 3. hoogtezones in de tropen */
export const warmte = h => 27 - 5.2 * h / 1000;
export const ZONES = [[0, 'Warm land', 'tierra caliente', '#3f9a4a'], [1000, 'Gematigd land', 'tierra templada', '#7fb04a'], [2000, 'Koel land', 'tierra fría', '#c4b45a'], [3600, 'Koud land', 'tierra helada', '#b99a6b'], [4800, 'Sneeuw en ijs', 'tierra nevada', '#eef4fa']];
export const zoneBij = h => ZONES.filter(z => h >= z[0]).at(-1);
export const GEWAS = { cacao: ['Cacao', 0, 900, 'Cacao wil het hele jaar warm en nat.'], koffie: ['Koffie', 1000, 2000, 'Koffie verdraagt geen vorst, maar ook geen hitte.'], mais: ['Maïs', 200, 3200, 'Maïs heeft veel rassen, voor allerlei hoogtes.'], aardappel: ['Aardappel', 2000, 4100, 'De aardappel komt uit de Andes en houdt van koelte.'], lama: ['Lama’s', 3400, 4800, 'Boven de akkergrens blijft gras over, en daar leven lama’s van.'] };
export function past(g, h) { const [, a, b] = GEWAS[g]; return h < a ? 'warm' : h > b ? 'koud' : 'goed'; }

/* 4. rivieren: afvoer per maand in duizend m³/s (afgeronde benadering van lange meetreeksen) */
export const MAAND = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
export const AFVOER = { amazone: ['Amazone', [138, 165, 188, 210, 227, 229, 215, 188, 145, 110, 102, 115], '#1f7a4d'], orinoco: ['Orinoco', [10, 7, 6, 8, 19, 38, 57, 68, 63, 47, 33, 20], '#b8531b'], parana: ['Paraná', [19, 22, 22, 19, 17, 16, 14, 12, 12, 14, 15, 16], '#5b4aa8'] };
export const RIJN = 2.2;
export const regengordel = m => -2 - 9 * Math.cos((m - .3) / 12 * 2 * Math.PI); // breedte van de zwaarste regen, ruw
export const piek = r => { const v = AFVOER[r][1]; return v.indexOf(Math.max(...v)); };
export const gemiddeld = r => AFVOER[r][1].reduce((a, b) => a + b) / 12;

/* 5. grondstoffen en ondergrond */
export const GEBIED = { trog: 'Zeebodem in het westen', andes: 'Andesgebergte', zout: 'Zoutmeer op de hoogvlakte', bekken: 'Bekken ten oosten van de Andes', schild: 'Oud schild', plat: 'Zeebodem in het oosten' };
export const STOF = {
  koper: ['Koper', ['andes'], 'Heet water uit magma zette koper af in spleten. Erosie bracht het later aan het oppervlak.', '#c4713a'],
  lithium: ['Lithium', ['zout'], 'Regen spoelde lithium uit vulkanisch gesteente. Het water verdampte in een kom zonder uitgang.', '#8fc7c9'],
  olie: ['Aardolie', ['bekken', 'plat'], 'Dood plankton werd bedekt door dikke lagen sediment. Druk en warmte maakten er olie van.', '#2b2f36'],
  ijzer: ['IJzererts', ['schild'], 'Miljarden jaren geleden kwam er zuurstof in de zee. Opgelost ijzer sloeg toen neer in lagen.', '#a83a2a'],
  bauxiet: ['Bauxiet', ['schild'], 'Op oud gesteente spoelt tropische regen bijna alles weg. Aluminium blijft over in de bodem.', '#d98a5a'] };
export const MIS = { trog: 'De zeebodem duikt hier onder het continent. Sediment krijgt geen tijd om te rijpen.', andes: 'Hier is vooral gesteente dat uit magma is gestold.', zout: 'In een zoutmeer slaan zouten neer. Dat is hier niet wat je zoekt.', bekken: 'Hier liggen dikke, vrij jonge lagen sediment uit de Andes.', schild: 'Dit is heel oud, hard gesteente. De dikke lagen sediment zijn er allang af.', plat: 'Hier liggen dikke lagen zand en klei met resten van zeeleven.' };

/* 6. twintig jaar regeren met een grondstof */
export const PRIJS = [100, 112, 130, 158, 176, 188, 182, 165, 115, 74, 58, 60, 72, 96, 126, 142, 124, 86, 66, 72];
export function regeer({ slim, pot }) { // procenten van de opbrengst
  let ander = 12, spaar = 0; let nodig = 88; const uit = []; const later = [0, 0, 0, 0, 0];
  for (const p of PRIJS) { ander = ander * 1.01 + later.shift(); const ink = p + ander, s = ink * pot / 100, i = ink * slim / 100; let rest = ink - s - i; spaar += s; const nood = Math.max(0, nodig - rest), hulp = Math.min(nood, spaar); spaar -= hulp; rest += hulp; later.push(i * .16); uit.push({ p, ander, ink, rest, spaar, nodig, crisis: rest < nodig * .9 }); nodig += .8; }
  return uit;
}
export const uitslag = r => ({ crisis: r.filter(x => x.crisis).length, ander: Math.round(r.at(-1).ander / r.at(-1).ink * 100), spaar: Math.round(r.at(-1).spaar) });

/* 7. verdeling van inkomen: deel van het inkomen per vijfde van de bevolking (Wereldbank) */
export const LAND5 = { col: ['Colombia', 2024, [3.2, 7.1, 11.5, 19.3, 58.9], 54.4], bra: ['Brazilië', 2024, [3.9, 8.1, 12.8, 19.8, 55.4], 50.3], chl: ['Chili', 2024, [5.8, 9.9, 14, 20.3, 49.9], 43], arg: ['Argentinië', 2024, [5.1, 9.7, 14.8, 22.5, 47.9], 42.4], bol: ['Bolivia', 2024, [5.4, 10.4, 15.2, 22.2, 46.7], 40.9], per: ['Peru', 2024, [5.6, 10.6, 15.4, 22.1, 46.2], 40.1], ury: ['Uruguay', 2024, [5.7, 10.5, 15.3, 22.4, 46.1], 40], nld: ['Nederland', 2021, [9.4, 14.6, 18.3, 22.5, 35.2], 25.7] };
export const deel = (v, x = 0) => { const s = v.reduce((a, b) => a + b); return v.map(q => q / s * 100 * (1 - x / 100) + 20 * x / 100); };
export const lorenz = v => v.reduce((a, q) => [...a, a.at(-1) + q], [0]);
export const gini = v => { const l = lorenz(v); let o = 0; for (let i = 0; i < 5; i++) o += (l[i] + l[i + 1]) / 2 * .2; return 1 - 2 * o / 100; };

/* 8. risico = aard × blootstelling × kwetsbaarheid */
export const RAMP = { beving: ['Zware aardbeving', 1], lahar: ['Vulkanische modderstroom', 1], bui: ['Hoosbui en aardverschuiving', .7] };
export const PLAN = { kaart: ['Gevarenkaart en meetnet', 1], sirene: ['Waarschuwing en vluchtroute', 1], oefen: ['Voorlichting en oefenen', 1], bouw: ['Sterker bouwen', 2], wijk: ['Wijk in de dalbodem verplaatsen', 2], bos: ['Bos op de steile helling', 1] };
export const BUDGET = 4;
export const kosten = k => k.reduce((s, p) => s + PLAN[p][1], 0);
export function schade(ramp, k) {
  const h = p => k.includes(p); let bloot = 1, kwets = 1;
  if (ramp === 'beving') { if (h('bouw')) kwets *= .25; if (h('oefen')) kwets *= .65; if (h('wijk')) bloot *= .9; }
  if (ramp === 'lahar') { if (h('wijk')) bloot *= .15; if (h('sirene')) kwets *= h('kaart') && h('oefen') ? .08 : h('kaart') || h('oefen') ? .45 : .8; }
  if (ramp === 'bui') { if (h('wijk')) bloot *= .5; if (h('bos')) bloot *= .5; if (h('sirene')) kwets *= h('kaart') || h('oefen') ? .35 : .7; }
  return { aard: RAMP[ramp][1], bloot, kwets, risico: RAMP[ramp][1] * bloot * kwets };
}

/* 9. de weg het bos in */
const ruis = (i, j) => { let h = Math.imul(i + 1, 374761393) + Math.imul(j + 7, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const BREED = 36, HOOG = 16;
export const beschermd = (i, j) => i >= 20 && i <= 31 && j <= 6;
export function open(i, j, { weg, park, toezicht }) { // jaar waarin een vakje wordt gekapt
  const r = ruis(i, j); if (weg !== 'ja') { const rivier = Math.abs(j - 13.5); return rivier < 1.2 && r < .3 ? 6 + r * 90 : 999; }
  const d = Math.abs(j - 8), zij = i % 4 === 1, afstand = zij ? d * 2.1 : d * 2.1 + 7 + (d > 1 ? 4 : 0); let y = 1 + i * .3 + afstand * 1.5 + r * 14;
  if (park === 'ja' && beschermd(i, j) && d > 0) y = r < .08 ? y + 12 : 999; if (toezicht === 'ja') y = r < .42 ? y * 1.7 : 999; if (d === 0) y = 1 + i * .15; return y;
}
export const gebruik = (y, jaar) => jaar < y ? 'bos' : jaar < y + 5 ? 'akker' : jaar < y + 16 ? 'vee' : 'soja';
export function stand(o, jaar) { const s = { bos: 0, akker: 0, vee: 0, soja: 0 }; for (let i = 0; i < BREED; i++) for (let j = 0; j < HOOG; j++) s[gebruik(open(i, j, o), jaar)]++; const n = BREED * HOOG; for (const k in s) s[k] = Math.round(s[k] / n * 100); return s; }
