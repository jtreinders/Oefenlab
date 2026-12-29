/* Twee onderdelen over lasonderzoek: ultrasoon met een hoektaster, en welke methode past bij welke fout. */
import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {getalStap, keuzeStap, kies} from '../oefenen/motor.js';
import {c, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const rad = g => g * Math.PI / 180;
const komma = (x, d = 1) => x.toFixed(d).replace('.', ',');

/* ================= HOEKTASTER ================= */
export const PLAATDIKTE = 20, SCHUIFGOLF = 3.2;   // mm; mm/µs, transversale golf in staal
export const FLANKHOEK = 30;                      // openingshoek 60°, dus 30° per flank
export const lasfouten = {
  'Bindingsfout in de flank': {x: -(PLAATDIKTE - 10) * Math.tan(rad(FLANKHOEK)), z: 10, vlak: true},
  'Gasporiën in het midden': {x: 0, z: 8, vlak: false},
  'Geen fout': null
};
/** Weg van de bundel vanaf de taster: naar de onderkant, kaatsen, en weer omhoog. */
export function bundel(hoek, a) {
  const h = PLAATDIKTE * Math.tan(rad(hoek));
  return [[-a, 0], [-a + h, PLAATDIKTE], [-a + 2 * h, 0]];
}
export function hoektasterModel(p, t) {
  const b = rad(+p.hoek.slice(0, 2)), fout = lasfouten[p.fout];
  let beste = {hoogte: 0, weg: 0, been: 0};
  if (fout) for (const been of [0, 1]) {
    const diep = been ? 2 * PLAATDIKTE - fout.z : fout.z;
    const mis = (-p.afstand + diep * Math.tan(b) - fout.x) * Math.cos(b);   // afstand van de fout tot de hartlijn van de bundel
    const raak = Math.exp(-((mis / 2.6) ** 2));
    let stand = .5;                                                          // ronde fout: elke richting een beetje
    if (fout.vlak) {
      const n = [Math.cos(rad(FLANKHOEK)), -Math.sin(rad(FLANKHOEK))], richting = [Math.sin(b), been ? -Math.cos(b) : Math.cos(b)];
      const scheef = Math.acos(Math.min(1, Math.abs(n[0] * richting[0] + n[1] * richting[1]))) * 180 / Math.PI;
      stand = Math.exp(-((scheef / 13) ** 2));
    }
    if (raak * stand > beste.hoogte) beste = {hoogte: raak * stand, weg: diep / Math.cos(b), been};
  }
  const totaal = 2 * PLAATDIKTE / Math.cos(b), gezien = beste.hoogte > .15;
  const gelopen = begrens((t % 6) / 4.6) * totaal * 2;    // heen en terug, als weg in mm
  const binnen = gezien && gelopen >= 2 * beste.weg;
  return {b, fout, ...beste, gezien, binnen, totaal, gelopen, route: bundel(+p.hoek.slice(0, 2), p.afstand),
    looptijd: 2 * beste.weg / SCHUIFGOLF, gevouwen: beste.weg * Math.cos(b)};
}
function opRoute(s, weg) {
  const half = s.totaal / 2, i = weg > half ? 1 : 0, u = begrens((weg - i * half) / half), [p, q] = [s.route[i], s.route[i + 1]];
  return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
}
function hoektaster(p, s, t, v) {
  const S = 4.4, X = x => 452 + x * S, Y = z => 96 + z * S, D = PLAATDIKTE, f = D * Math.tan(rad(FLANKHOEK));
  const las = `M${X(-f)} ${Y(0)}Q${X(0)} ${Y(-3.4)} ${X(f)} ${Y(0)}L${X(.7)} ${Y(D)}q-3 5 -6 0Z`;
  const [[a0], [k]] = s.route, golf = s.gelopen > 0 && s.gelopen < 2 * s.totaal;
  const heen = Math.min(s.gelopen, s.totaal), [px, pz] = opRoute(s, heen);
  const terugWeg = 2 * s.weg - s.gelopen, terug = s.gezien && s.gelopen > s.weg && terugWeg > 0 ? opRoute(s, terugWeg) : null;
  const gx = w => 60 + w * 6.4, gy = h => 326 - h * 78;
  const bereik = Math.min(s.gelopen / 2, 82), pts = repeat(Math.ceil(bereik * 3) + 1, i => { const w = Math.min(i / 3, bereik); return `${gx(w).toFixed(1)},${gy(Math.max(w < 2 ? 1 - w / 2 : 0, s.gezien ? s.hoogte * Math.max(0, 1 - Math.abs(w - s.weg) / 1.6) : 0)).toFixed(1)} `; });
  const poly = q => q.map(([x, z]) => `${X(x).toFixed(1)} ${Y(z).toFixed(1)}`).join('L');
  return werkvloer() + `<clipPath id="hoekplaat"><rect x="16" y="10" width="608" height="200"/></clipPath><g clip-path="url(#hoekplaat)">` + r(16, Y(0), 608, D * S, 'url(#snede)', 0) + pad(las, '#d3b89f', '#6b5648', 1.4) +
    (v.flow ? `<path d="M${poly(s.route)}" fill="none" stroke="#0e759c" stroke-width="${2 * 2.6 * S}" stroke-linejoin="round" opacity=".13"/>` : '') + `<path d="M${poly(s.route)}" fill="none" stroke="#0e759c" stroke-width="1.6" stroke-dasharray="6 5"/>` +
    (s.fout ? s.fout.vlak ? lijn(`M${X(s.fout.x - 2.2)} ${Y(s.fout.z - 3.8)}L${X(s.fout.x + 2.2)} ${Y(s.fout.z + 3.8)}`, '#22252e', 5) : [[0, 0, 5], [-7, 5, 3.4], [7, -5, 4], [5, 8, 3]].map(([q, w, e]) => c(X(0) + q, Y(s.fout.z) + w, e, '#f3f5f8', '#22252e')).join('') : '') +
    (golf ? c(X(px), Y(pz), 6, '#0e759c', '#fff') : '') + (terug ? c(X(terug[0]), Y(terug[1]), 6, '#a91655', '#fff') : '') +
    // Taster: kunststof wig met kristal, op een laagje koppelvloeistof.
    lijn(`M${X(a0) - 26} ${Y(0) - 1.5}h44`, '#58a9c4', 3) + pad(`M${X(a0) - 26} ${Y(0) - 4}h44v-14l-20 -24h-24Z`, '#f3d9a4', '#5a4a2c') + lijn(`M${X(a0) - 20} ${Y(0) - 40}l0 0M${X(a0) - 15} ${Y(0) - 36}l24 24`, '#a91655', 5) + lijn(`M${X(a0) - 24} ${Y(0) - 42}q-10 -20 -34 -26`, '#283e50', 4) + '</g>' +
    r(46, 232, 552, 104, '#10253a', 6) + repeat(9, i => `<path d="M${gx(i * 10)} 240V326" stroke="#33506b" stroke-width="1"/><text x="${gx(i * 10)}" y="352" text-anchor="middle" style="font-size:12px">${i * 10}</text>`) + `<polyline points="${pts}" fill="none" stroke="#7df0a5" stroke-width="2.6"/>` +
    `<text x="590" y="250" text-anchor="end" style="font-size:13px;fill:#e6f4ff">geluidsweg in mm</text>` +
    metLabels([['Hoektaster', Math.max(24, X(a0) - 60), 30, X(a0), Y(0) - 22], ['Lasnaad', 604, 44, X(3), Y(3), 'end'], ['Kaatst op de onderkant', 40, 222, X(k), Y(D)],
      ...(s.fout ? [[s.fout.vlak ? 'Bindingsfout' : 'Gasporiën', 610, 222, X(s.fout.x + (s.fout.vlak ? 1 : 0)), Y(s.fout.z + (s.fout.vlak ? 2 : 0)), 'end']] : [])]);
}
export const hoektasterModule = les({
  id: 'hoektaster', title: 'Las meten met een hoektaster', summary: 'Stuur het geluid schuin de plaat in. Zoek de fout en bereken hoe diep hij zit.',
  overlays: ['Doorsnede en scherm'],
  inputs: [choice('fout', 'Fout in de las', Object.keys(lasfouten)), choice('hoek', 'Hoek van het geluid', ['60°', '45°', '70°']), range('afstand', 'Afstand taster tot midden las', 'mm', 58, 15, 95, 1)],
  model: hoektasterModel, draw: hoektaster,
  metrics: s => [metric('Echo van een fout', s.gezien ? s.hoogte > .6 ? 'Sterk' : 'Zwak' : 'Geen'), metric('Geluidsweg', s.binnen ? s.weg : '—', s.binnen ? 'mm' : '', 1),
    metric('Looptijd heen en terug', s.binnen ? s.looptijd : '—', s.binnen ? 'µs' : '', 1), metric('Geluidsweg × cos hoek', s.binnen ? s.gevouwen : '—', s.binnen ? 'mm' : '', 1)],
  steps: [
    ['Waarom schuin?', 'De lasrups is bobbelig. Daar kun je de taster niet goed op zetten. Daarom staat hij <b>naast</b> de las. Een wig van kunststof stuurt het geluid schuin het staal in.', 1.4, 'Doorsnede en scherm', {fout: 'Geen fout', hoek: '60°', afstand: 58}],
    ['Kaatsen op de onderkant', 'Het geluid kaatst op de onderkant van de plaat, net als een biljartbal tegen de band. Zo bereik je ook het bovenste deel van de las.', 3, 'Doorsnede en scherm', {fout: 'Geen fout', hoek: '60°', afstand: 58}],
    ['Recht op de fout', 'De flank van deze las staat 30° schuin. Geluid van 60° treft hem na het kaatsen precies recht. Dan komt er een sterke echo terug. Met een andere hoek ketst het geluid weg.', 4.6, 'Doorsnede en scherm', {fout: 'Bindingsfout in de flank', hoek: '60°', afstand: 58}],
    ['De diepte berekenen', 'Het scherm geeft de <b>geluidsweg</b> s. De diepte langs de weg is s × cos(hoek). Is dat meer dan de plaatdikte d? Dan heeft het geluid al gekaatst. De echte diepte is dan 2 × d − s × cos(hoek).', 4.6, 'Doorsnede en scherm', {fout: 'Bindingsfout in de flank', hoek: '60°', afstand: 58}]
  ],
  stapIds: ['hoektaster-schuin', 'hoektaster-kaatsen', 'hoektaster-recht', 'hoektaster-diepte'],
  oefenen: {
    tijd: 4.6, metingen: ['Echo van een fout'],
    vragen: [{
      id: 'diepte-direct', stap: 'reken', soort: 'reken', niveau: 1,
      maak: rng => {
        const z = kies(rng, [6, 8, 10, 12, 14]), s = Math.round(z / .5);
        return {tag: 'diepte berekenen', vraag: `Je meet met een taster van 60° op een plaat van 20 mm. Het geluid heeft nog niet gekaatst. De geluidsweg is ${s} mm. Gebruik cos 60° = 0,5.`, groot: 'Hoe diep zit de fout?', params: {fout: 'Geen fout', hoek: '60°', afstand: 58}, t: 1, dek: ['Geluidsweg × cos hoek'],
          stappen: [getalStap('Bereken de diepte', 'Diepte = s × cos(hoek).', s * .5, 'mm', {tol: .05, fouten: [{waarde: s, tekst: 'Dit is de schuine weg van het geluid. De diepte is korter.'}, {waarde: s * 2, tekst: 'Je deelt door 0,5. Je moet vermenigvuldigen.'}]})]};
      }
    }, {
      id: 'diepte-kaats', stap: 'reken', soort: 'reken', niveau: 2,
      maak: rng => {
        const z = kies(rng, [4, 6, 8, 11, 13, 15]), s = (40 - z) / .5;
        return {tag: 'na het kaatsen', vraag: `Taster 60°, plaatdikte 20 mm, cos 60° = 0,5. Het scherm toont een echo bij een geluidsweg van ${s} mm.`, groot: 'Hoe diep onder het oppervlak zit de fout?', params: {fout: 'Geen fout', hoek: '60°', afstand: 58}, t: 1, dek: ['Geluidsweg × cos hoek'],
          stappen: [getalStap('Bereken s × cos(hoek)', 'Vergelijk de uitkomst daarna met de plaatdikte.', s * .5, 'mm', {tol: .05}), getalStap('Bereken de echte diepte', 'Het geluid heeft gekaatst. Trek de uitkomst af van twee keer de plaatdikte.', z, 'mm', {tol: .05, fouten: [{waarde: s * .5 - 20, tekst: 'Dit is hoe ver het geluid ná het kaatsen omhoog ging. Tel die afstand vanaf de onderkant.'}]})]};
      }
    }]
  }
}, `
Waarom zet je de taster naast de las?|De lasrups is te ongelijk voor goed contact|De taster zou anders smelten|Geluid gaat niet door een las|De taster heeft een vlak oppervlak en koppelvloeistof nodig.
Waarvoor dient de vloeistof onder de taster?|Hij vult het laagje lucht tussen taster en staal|Hij maakt de scheur rood|Hij koelt de las af|Geluid gaat heel slecht van lucht naar staal. Water, gel of olie helpt.
Wat gebeurt er aan de onderkant van de plaat?|Het geluid kaatst terug omhoog|Het geluid verdwijnt altijd|Het geluid wordt licht|De overgang van staal naar lucht werkt als een spiegel voor geluid.
Welke fout geeft de sterkste echo?|Een vlakke fout die het geluid recht treft|Een vlakke fout evenwijdig aan het geluid|Een heel klein rond gaatje|Bij een rechte treffer komt bijna al het geluid terug naar de taster.
Waarom meet een inspecteur met meer dan één hoek?|Fouten kunnen in verschillende richtingen liggen|De plaat wordt anders magnetisch|De geluidssnelheid is dan nul|Een vlakke fout die je met de ene hoek mist, kun je met een andere hoek vinden.
De plaatdikte is 20 mm en s × cos(hoek) is 30 mm. Wat weet je?|Het geluid heeft één keer gekaatst|De fout zit buiten de plaat|De meting is altijd fout|30 mm is meer dan de plaatdikte. De echte diepte is 2 × 20 − 30 = 10 mm.
Waarom geven ronde gasporiën een zwakkere echo?|Ze kaatsen het geluid naar alle kanten|Ze zitten vol koppelvloeistof|Ze maken het staal dunner aan de buitenkant|Slechts een klein deel van het geluid komt terug bij de taster.
Welke kennis heb je nodig om uit de geluidsweg de plek te bepalen?|De hoek, de plaatdikte en de plaats van de taster|Alleen de kleur van de las|Alleen de stroom van het lasapparaat|Daarmee teken je de weg van het geluid na.
`);

/* ================= WELKE METHODE PAST? ================= */
export const METHODEN = {
  'Visueel (VT)': 'vt', 'Penetrant (PT)': 'pt', 'Magnetisch (MT)': 'mt', 'Ultrasoon (UT)': 'ut', 'Röntgen (RT)': 'rt'
};
export const DEFECTEN = {
  'Fijne scheur aan het oppervlak': 'scheur', 'Gasporiën binnenin': 'porie', 'Bindingsfout in de flank': 'binding', 'Slak binnenin': 'slak', 'Inkarteling langs de rups': 'kartel'
};
const G = 'Goed', S = 'Soms', N = 'Niet';
/** Oordeel en reden. Kwalitatief, volgens de gangbare toepassing van elke methode. */
export const OORDEEL = {
  scheur: {vt: [S, 'Een fijne scheur zie je makkelijk over het hoofd.'], pt: [G, 'De scheur is open. De vloeistof trekt erin.'], mt: [G, 'De scheur onderbreekt het magnetische veld aan het oppervlak.'], ut: [S, 'Het geluid moet de scheur in de goede richting treffen.'], rt: [S, 'Een dunne scheur geeft alleen contrast als de straling er in de lengte langs gaat.']},
  porie: {vt: [N, 'De poriën zitten binnenin. Van buiten zie je niets.'], pt: [N, 'Er loopt geen opening naar het oppervlak.'], mt: [N, 'De poriën zitten te diep. Het veld lekt niet aan het oppervlak.'], ut: [S, 'Ronde poriën kaatsen maar weinig geluid terug.'], rt: [G, 'Een holte laat meer straling door. Je ziet donkere ronde vlekken.']},
  binding: {vt: [N, 'De fout zit binnenin tegen de flank.'], pt: [N, 'Er loopt geen opening naar het oppervlak.'], mt: [N, 'De fout zit te diep voor een lekveld aan het oppervlak.'], ut: [G, 'Een vlakke fout kaatst veel geluid terug als je de goede hoek kiest.'], rt: [S, 'De fout is dun. Zonder dikteverschil in de stralingsrichting zie je hem niet.']},
  slak: {vt: [N, 'De slak zit binnenin.'], pt: [N, 'Er loopt geen opening naar het oppervlak.'], mt: [N, 'De slak zit te diep voor een lekveld aan het oppervlak.'], ut: [G, 'De grens tussen slak en staal kaatst geluid terug.'], rt: [G, 'Slak is lichter dan staal en laat meer straling door. Je ziet een donkere, onregelmatige vlek.']},
  kartel: {vt: [G, 'De groef ligt open en is met het oog en een lasmal te meten.'], pt: [S, 'Een brede, ondiepe groef houdt weinig vloeistof vast.'], mt: [S, 'De groef verstoort het veld, maar de vorm van de las doet dat ook.'], ut: [S, 'De echo van de groef lijkt op de echo van de lasrand.'], rt: [S, 'Je ziet een donkere lijn, maar kijken gaat veel sneller.']}
};
export function keuzeModel(p, t) {
  const m = METHODEN[p.methode], d = DEFECTEN[p.fout];
  let [oordeel, reden] = OORDEEL[d][m];
  if (m === 'mt' && p.materiaal === 'Aluminium') [oordeel, reden] = [N, 'Aluminium is niet magnetisch genoeg. Er ontstaat geen lekveld.'];
  const klok = t % 8;
  return {m, d, oordeel, reden, klok, toon: begrens((klok - 2.4) / 1.8), bezig: begrens(klok / 2.2)};
}
const LX = 170;   // midden van de las in het beeld
function defect(d) {
  if (d === 'scheur') return lijn(`M${LX + 14} 158l-3 9 5 8 -3 9`, '#22252e', 2.6);
  if (d === 'porie') return [[-6, 198, 5], [8, 207, 6], [2, 187, 3.5], [-2, 217, 3.5]].map(([x, y, q]) => c(LX + x, y, q, '#f3f5f8', '#22252e')).join('');
  if (d === 'binding') return lijn(`M${LX - 34} 184l17 30`, '#22252e', 4.5);
  if (d === 'slak') return pad(`M${LX - 13} 203q10 -8 24 -3l5 5q-14 9 -29 5Z`, '#594e45', '#22252e', 1.4);
  return '';
}
function proefstukMetLas(s) {
  const kartel = s.d === 'kartel';
  return r(30, 165, 280, 78, 'url(#snede)', 0) + (kartel ? pad(`M${LX + 44} 163h16l-6 9q-6 2 -10 -7Z`, '#eff5f9', '#283e50', 1.4) : '') +
    pad(`M${LX - 45} 165Q${LX} 142 ${LX + 45} 165L${LX + 4} 243q-4 7 -8 0Z`, '#d3b89f', '#6b5648', 1.5) + defect(s.d);
}
function apparaat(s, t, v) {
  const u = s.bezig;
  if (s.m === 'vt') return c(LX + 50, 108, 25, 'rgba(163,216,229,.45)') + lijn(`M${LX + 68} 126l26 28`, '#283e50', 8) + pad(`M66 82q24 -20 48 0q-24 20 -48 0Z`, '#fff') + c(90, 82, 8, '#35516a') + (v.flow ? lijn(`M114 84L${LX + 30} 104`, '#7c93a8', 1.4) : '');
  if (s.m === 'pt') {
    const tweede = s.klok > 2.2, x = LX + 70;
    return r(x, 62, 34, 62, tweede ? '#f4f4ee' : '#b61d4f', 6) + r(x + 9, 50, 16, 12, '#526982', 2) + (s.klok < 3.6 ? repeat(12, i => { const f = (t * 1.8 + i / 12) % 1; return c(x - 4 - f * 52, 58 + f * (72 + i % 4 * 9), 2, tweede ? '#ccd0c4' : '#b61d4f', 'none'); }) : '') +
      (tweede ? r(LX - 62, 150, 124, 7 * begrens((s.klok - 2.2) * 2), '#fbfcf4', 2) : r(LX - 62, 150, 124 * begrens(u * 1.4), 5, '#b61d4f', 2)) + (s.d === 'scheur' ? `<ellipse cx="${LX + 14}" cy="152" rx="${11 * s.toon}" ry="${3.5 * s.toon}" fill="#b61d4f"/>` : '');
  }
  if (s.m === 'mt') {
    const sterk = s.oordeel === N ? 0 : s.oordeel === S ? .35 : 1;
    const juk = `M${LX - 92} 163V104Q${LX - 92} 72 ${LX - 60} 72H${LX + 60}Q${LX + 92} 72 ${LX + 92} 104V163`;
    return lijn(juk, '#283e50', 27) + lijn(juk, '#7d93a6', 22) + repeat(7, i => lijn(`M${LX - 42 + i * 14} 59v26`, '#b06a35', 7)) + (v.flow ? lijn(`M${LX - 92} 165Q${LX} ${196} ${LX + 92} 165`, '#29745a', 2) : '') +
      repeat(22, i => { const f = begrens((s.klok - i * .08) / 2.4), sp = 60 * (1 - f * sterk) + 5; return c(LX + 14 * sterk + Math.sin(i * 2.39) * sp, 150 - 40 * (1 - f) - Math.cos(i) * 3 * sterk, 1.9, '#85214c', 'none'); });
  }
  if (s.m === 'ut') {
    const x = LX - 104, pad2 = [[x, 165], [x + 58, 243], [x + 58 + 44, 184]], f = (t * .5) % 1, i = f > .57 ? 1 : 0, q = i ? (f - .57) / .43 : f / .57;
    return lijn(`M${pad2.map(p => p.join(' ')).join('L')}`, '#0e759c', 1.8) + (v.flow ? c(pad2[i][0] + (pad2[i + 1][0] - pad2[i][0]) * q, pad2[i][1] + (pad2[i + 1][1] - pad2[i][1]) * q, 5, '#0e759c', '#fff') : '') + pad(`M${x - 26} 161h44v-14l-20 -24h-24Z`, '#f3d9a4', '#5a4a2c') + lijn(`M${x - 15} 128l24 24`, '#a91655', 5) + lijn(`M${x - 24} 122q-6 -26 20 -40`, '#283e50', 4);
  }
  return r(LX - 27, 40, 54, 26, 'url(#gietwerk)', 6) + repeat(9, i => { const eind = LX - 120 + i * 30, y = 66 + 200 * u; return `<path d="M${LX} 66L${(LX + (eind - LX) * u).toFixed(1)} ${y.toFixed(1)}" stroke="#a98037" stroke-width="1.5"/>`; }) + r(LX - 130, 266, 260, 11, '#35516a', 2);
}
function uitkomst(s) {
  const x = 372, y = 78, b = 240, h = 160, mx = x + b / 2, my = y + h / 2, o = s.toon, sterk = s.oordeel === G ? 1 : s.oordeel === S ? .38 : 0;
  const rups = (k, st) => r(x, y, b, h, k, 6) + r(x, my - 30, b, 60, st, 0) + repeat(15, i => lijn(`M${x + 8 + i * 16} ${my - 27}q12 27 0 54`, 'rgba(60,70,84,.4)', 1.6));
  let q;
  if (s.m === 'ut') {
    const gy = v => y + h - 18 - v * 112, top = s.d === 'scheur' ? .5 : s.d === 'porie' ? .32 : s.d === 'kartel' ? .55 : 1;
    q = r(x, y, b, h, '#10253a', 6) + repeat(6, i => lijn(`M${x + 20 + i * 40} ${y + 12}V${y + h - 18}`, '#33506b', 1)) + lijn(`M${x + 12} ${gy(1)}l8 ${gy(0) - gy(1)}h100` + (sterk ? `l8 ${-112 * top * o}l8 ${112 * top * o}h${b - 148}` : `h${b - 132}`), '#7df0a5', 2.6);
  } else if (s.m === 'rt') {
    const zicht = o * (s.oordeel === G ? .9 : .32);
    q = r(x, y, b, h, '#6d747c', 6) + r(x, my - 30, b, 60, '#a2a8ae', 0) + `<g opacity="${zicht.toFixed(2)}">` + (s.d === 'porie' ? [[-40, -8, 5], [-10, 6, 6], [18, -5, 4], [44, 8, 5]].map(([a, d, e]) => c(mx + a, my + d, e, '#23282d', 'none')).join('') : s.d === 'slak' ? pad(`M${mx - 40} ${my}q18 -10 44 -5l26 3q-6 11 -36 8Z`, '#23282d', 'none', 0) : lijn(`M${mx - 60} ${my + (s.d === 'kartel' ? 30 : 6)}q30 -3 60 0t60 0`, '#23282d', 3)) + '</g>' + (o < 1 ? r(x, y, b, h * (1 - o), '#273745', 6) : '');
  } else {
    q = s.m === 'pt' && s.klok > 2.2 ? rups('#f4f4ee', '#ecece2') : rups('#c4ced8', '#aeb9c4');
    if (s.d === 'kartel') q += lijn(`M${x + 12} ${my + 31}q50 3 100 0t112 0`, '#2f3a47', 5);
    if (s.d === 'scheur' && s.m === 'vt') q += lijn(`M${mx - 50} ${my + 4}l24 -4 20 5 30 -6 24 4`, '#6c7681', 1);
    if (sterk && s.m === 'pt') q += `<g opacity="${o.toFixed(2)}">` + (s.d === 'scheur' ? lijn(`M${mx - 50} ${my + 4}l24 -4 20 5 30 -6 24 4`, '#c01c52', 6) : lijn(`M${mx - 90} ${my + 31}h70m60 1h40`, '#e79ab3', 5)) + '</g>';
    if (sterk && s.m === 'mt') q += `<g opacity="${o.toFixed(2)}">` + repeat(s.d === 'scheur' ? 60 : 26, i => c(mx - 52 + (i * 37 % 104), my + (s.d === 'scheur' ? 2 : 31) + Math.sin(i * 9.3) * (s.d === 'scheur' ? 3 : 7), 1.8, '#5d1535', 'none')) + '</g>';
  }
  return q;
}
function keuzebeeld(p, s, t, v) {
  const goed = s.oordeel === G, soms = s.oordeel === S, k = goed ? '#17703f' : soms ? '#8a5a00' : '#b3261e';
  return werkvloer() + proefstukMetLas(s) + apparaat(s, t, v) + uitkomst(s) +
    text('Dit ziet de inspecteur', 492, 62) +
    (s.toon > .6 ? `<g><rect x="372" y="252" width="240" height="38" rx="8" fill="#fff" stroke="${k}" stroke-width="2.5"/><text x="492" y="277" text-anchor="middle" style="fill:${k};font-weight:700">${goed ? '✓ Goed te vinden' : soms ? '! Soms te vinden' : '✗ Niet te vinden'}</text></g>` : '') +
    text(p.fout, LX, 322);
}
const M = Object.keys(METHODEN), D = Object.keys(DEFECTEN);
const zaak = (id, niveau, vraag, params, goed, fout, uitleg) => ({id, stap: 'voorspel', soort: 'eigen', niveau, maak: () => ({
  tag: 'kies de methode', vraag, groot: 'Welke methode kies je?', params: {materiaal: 'Staal', ...params, methode: 'Visueel (VT)'}, t: 0, dek: ['Te vinden?', 'Waarom'],
  na: {params: {materiaal: 'Staal', ...params, methode: goed}, t: 7, tekst: 'Getest: ' + uitleg, markeer: 'Te vinden?'},
  stappen: [keuzeStap('Kies een methode', 'Let op de plek van de fout en op het materiaal.', goed, fout, {goedTekst: uitleg})]
})});
export const keuzeModule = les({
  id: 'inspectiekeuze', title: 'Welk onderzoek past?', summary: 'Kies een lasfout en een onderzoeksmethode. Voorspel eerst of je de fout vindt.',
  overlays: ['Proefstuk en uitkomst'],
  inputs: [choice('fout', 'Lasfout', D), choice('methode', 'Methode', M), choice('materiaal', 'Materiaal', ['Staal', 'Aluminium'])],
  model: keuzeModel, draw: keuzebeeld,
  metrics: s => [metric('Te vinden?', s.oordeel), metric('Waarom', s.reden)],
  steps: [
    ['Begin met kijken', 'Een lasinspecteur begint altijd met <b>visuele inspectie</b>. Dat is snel. Inkarteling, spatten en een scheve rups zie je meteen. Wat binnenin zit, zie je niet.', 6, 'Proefstuk en uitkomst', {fout: D[4], methode: M[0], materiaal: 'Staal'}],
    ['Alleen aan het oppervlak', '<b>Penetrant</b> en <b>magnetisch</b> onderzoek vinden fijne scheuren aan het oppervlak. Magnetisch onderzoek werkt alleen bij ferromagnetisch metaal, zoals gewoon staal.', 6, 'Proefstuk en uitkomst', {fout: D[0], methode: M[1], materiaal: 'Aluminium'}],
    ['Binnenin kijken', '<b>Röntgen</b> laat holtes en slak goed zien. <b>Ultrasoon</b> is juist sterk bij vlakke fouten, zoals een bindingsfout. De twee vullen elkaar aan.', 6, 'Proefstuk en uitkomst', {fout: D[2], methode: M[3], materiaal: 'Staal'}],
    ['Niet gevonden is niet hetzelfde als foutvrij', 'Elke methode mist bepaalde fouten. Geen aanwijzing betekent dus: met déze methode is niets gevonden. Daarom staat in de afspraken voor een las welke methoden nodig zijn.', 6, 'Proefstuk en uitkomst', {fout: D[2], methode: M[1], materiaal: 'Staal'}]
  ],
  stapIds: ['keuze-kijken', 'keuze-oppervlak', 'keuze-binnenin', 'keuze-grens'],
  oefenen: {tijd: 6, uitsluiten: ['Waarom'], vragen: [
    zaak('scheur-alu', 0, 'Een fietsframe van aluminium heeft misschien een fijne scheur naast de las.', {fout: D[0], materiaal: 'Aluminium'}, M[1], [[M[2], 'Aluminium is niet ferromagnetisch. Er ontstaat geen lekveld.'], [M[4], 'Een fijne scheur geeft op een röntgenbeeld vaak te weinig contrast.']], 'penetrant trekt in de open scheur en werkt ook op aluminium.'),
    zaak('kartel', 0, 'Je wilt snel weten of er groeven langs de rups zitten.', {fout: D[4]}, M[0], [[M[3], 'Dat kost veel meer tijd en de echo lijkt op die van de lasrand.'], [M[4], 'Je hebt geen straling nodig voor een fout die open ligt.']], 'kijken is genoeg. De groef ligt open.'),
    zaak('porie', 1, 'In een las zitten misschien losse ronde gasbellen. Aan de buitenkant is niets te zien.', {fout: D[1]}, M[4], [[M[1], 'De gasbellen zijn niet open aan het oppervlak.'], [M[2], 'De gasbellen zitten te diep voor een lekveld aan het oppervlak.']], 'röntgen laat holtes als donkere vlekken zien.'),
    zaak('binding', 1, 'Je zoekt een vlakke bindingsfout diep in een dikke stalen las.', {fout: D[2]}, M[3], [[M[0], 'Van buiten zie je deze fout niet.'], [M[1], 'De fout is niet open aan het oppervlak.']], 'een vlakke fout kaatst veel geluid terug bij de goede hoek.'),
    zaak('scheur-staal', 1, 'Een stalen kraanhaak heeft een geschilderde las. Je zoekt vermoeiingsscheuren onder een dunne verflaag.', {fout: D[0]}, M[2], [[M[1], 'Verf sluit de scheur af. De vloeistof kan er niet in.'], [M[0], 'De scheur zit onder de verf.']], 'het lekveld komt door een dunne verflaag heen.')
  ]}
}, `
Welke methode gebruik je bijna altijd als eerste?|Kijken met het oog|Röntgen|Ultrasoon|Visuele inspectie is snel en laat grove fouten direct zien.
Wat hebben penetrant en magnetisch onderzoek gemeen?|Ze zoeken fouten aan of vlak onder het oppervlak|Ze gebruiken allebei straling|Ze meten de diepte van een gasbel|Voor fouten diep in de las heb je ultrasoon of röntgen nodig.
Welke methode werkt niet op aluminium?|Magnetisch onderzoek|Penetrantonderzoek|Visuele inspectie|Aluminium is niet ferromagnetisch.
Waarom mist röntgen soms een bindingsfout?|De fout is dun en geeft weinig verschil in dikte|Straling gaat niet door staal|De fout is te heet|Zonder verschil in dikte is er geen verschil in grijs.
Een penetranttest toont niets. Wat mag je opschrijven?|Geen open fout aan het oppervlak gevonden|De las is helemaal foutvrij|Er zit zeker een fout binnenin|Schrijf precies op wat de methode kan aantonen.
Waarom vullen röntgen en ultrasoon elkaar aan?|Röntgen is sterk bij holtes, ultrasoon bij vlakke fouten|Ze meten precies hetzelfde|Ultrasoon werkt alleen op verf|Samen vind je meer soorten fouten.
Welk risico heeft röntgenonderzoek dat ultrasoon niet heeft?|Ioniserende straling|Harde geluiden|Rode vloeistof op de huid|Mensen moeten op afstand blijven en alleen bevoegden voeren het uit.
Waarom kies je een methode vóórdat je gaat meten op basis van de verwachte fout?|De plek, vorm en richting bepalen of een methode de fout ziet|Alle methoden zijn even gevoelig|De kleur van het staal bepaalt de methode|Een methode die niet bij de fout past, geeft een vals gevoel van zekerheid.
`);
