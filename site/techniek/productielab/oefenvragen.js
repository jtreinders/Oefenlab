// Oefenen op het model voor Productielijn en kwaliteit (zie ../oefenen/LEESMIJ.md).
import {fmt, kies, schud, keuzeStap, getalStap, esc} from '../oefenen/motor.js';
import {station, lijnTijdlijn, gevalideerd, toestand} from './model.js';
import {stroomlijn} from './beeld.js';

// Een rechte lijn: bron → stations → uitvoer, gesimuleerd met lijnTijdlijn().
function lijn(aanvoer, stations) {
  const knopen = [station(0, 'Productbron', 60 / aanvoer), ...stations.map(([soort, duur], i) => station(i + 1, soort, duur)), station(stations.length + 1, 'Productuitvoer', 1)];
  const verbindingen = knopen.slice(1).map((n, i) => [i, n.id]);
  const tijdlijn = lijnTijdlijn(knopen, verbindingen, 120);
  return {knopen, verbindingen, tijdlijn, eind: tijdlijn.at(-1)};
}
const tekening = (l, t) => stroomlijn(toestand(l.tijdlijn, t), l.verbindingen, t, {flow: true, labels: true});
const SOORTEN = ['Bewerkingsstation', 'Assemblagestation', 'Verpakkingsstation'];
const kiesStations = (rng, n) => schud(rng, SOORTEN).slice(0, n).map(s => [s, kies(rng, [2, 3, 4, 5, 6])]);
const uniekeMax = st => st.filter(([, d]) => d === Math.max(...st.map(([, x]) => x))).length === 1;

const knelpuntSjablonen = [2, 3].flatMap(n => [{
  id: `bottleneck-${n}`, stap: 'voorspel', soort: 'voorspel', niveau: 0,
  maak: rng => {
    let st; do { st = kiesStations(rng, n); } while (!uniekeMax(st));
    const l = lijn(40, st);
    const bezet = new Map(l.eind.stations.filter(s => SOORTEN.includes(s.soort)).map(s => [s.soort, s.bezetting]));
    const goed = [...bezet].reduce((a, b) => b[1] > a[1] ? b : a)[0];
    return {
      tag: 'voorspel en test', svg: tekening(l, 0),
      vraag: `Er komen 40 producten per minuut aan. De stations: ${st.map(([s, d]) => `${s.toLowerCase()} ${d} s per product`).join(', ')}.`,
      groot: 'Welk station is de bottleneck (het knelpunt)?',
      na: {svg: tekening(l, 120), tekst: `Getest met het model: ${[...bezet].map(([s, b]) => `${s.toLowerCase()} ${fmt(b * 100, 0)}% bezet`).join(', ')}.`},
      stappen: [keuzeStap('Voorspel', 'Het knelpunt is het station dat de hele lijn ophoudt.', goed,
        st.filter(([s]) => s !== goed).map(([s, d]) => [s, `${s} heeft ${d} s per product nodig. Dat is sneller dan het knelpunt, dus dit station wacht soms.`]),
        {hint: 'Welk station heeft de langste bewerkingstijd per product?'})]
    };
  }
}, {
  id: `capaciteit-${n}`, stap: 'reken', soort: 'reken', niveau: 0,
  maak: rng => {
    let st; do { st = kiesStations(rng, n); } while (!uniekeMax(st));
    const max = Math.max(...st.map(([, d]) => d)), cap = 60 / max;
    const l = lijn(60, st);
    return {
      tag: 'reken in stappen', svg: tekening(l, 0),
      vraag: `Er komen genoeg producten aan. De stations: ${st.map(([s, d]) => `${s.toLowerCase()} ${d} s`).join(', ')}.`,
      groot: 'Hoeveel producten per minuut kan deze lijn maximaal maken?',
      na: {svg: tekening(l, 120), tekst: `Het model haalt gemiddeld ${fmt(l.eind.capaciteit, 1)} st./min over 120 s (met opstarten).`},
      stappen: [keuzeStap('Kies de werkwijze', 'Welk station bepaalt de capaciteit?', 'Het langzaamste station', [['Het snelste station', 'Het snelste station moet wachten op de andere. Het bepaalt niet hoeveel er klaar komt.'], ['Alle tijden opgeteld', 'De stations werken tegelijk aan verschillende producten. Je telt de tijden niet op.']], {minHulp: 1}),
        getalStap('Reken uit', 'Geef de capaciteit in stuks per minuut.', cap, 'st./min', {digits: 1, tol: 0.06,
          fouten: [{waarde: 60 / st.reduce((s, [, d]) => s + d, 0), tekst: 'Je telt alle tijden op. Maar de stations werken tegelijk; alleen het langzaamste telt.'}, {waarde: max, tekst: 'Dit is de tijd per product. Reken om: 60 s ÷ deze tijd.'}],
          hint: `Deel 60 seconden door de tijd van het langzaamste station.`})]
    };
  }
}]);

const wachtSjablonen = [['te-snel', 30], ['rustig', 8]].map(([id, aanvoer]) => ({
  id: `wachtrij-${id}`, stap: 'voorspel', soort: 'voorspel', niveau: 0,
  maak: rng => {
    const st = [['Bewerkingsstation', kies(rng, [3, 4])]];
    const l = lijn(aanvoer, st);
    const groeit = l.eind.voorBron > 3;
    const goed = groeit ? 'De wachtrij bij de bron groeit' : 'Er ontstaat geen blijvende wachtrij';
    return {
      tag: 'voorspel en test', svg: tekening(l, 0),
      vraag: `Er komen ${aanvoer} producten per minuut aan. Het bewerkingsstation doet ${st[0][1]} s per product (dus ${fmt(60 / st[0][1], 0)} per minuut).`,
      groot: 'Wat gebeurt er na twee minuten?',
      na: {svg: tekening(l, 120), tekst: `Getest met het model: na 120 s wachten er ${l.eind.voorBron} producten bij de bron.`},
      stappen: [keuzeStap('Voorspel', 'Vergelijk de aanvoer met wat het station aankan.', goed, [
        [groeit ? 'Er ontstaat geen blijvende wachtrij' : 'De wachtrij bij de bron groeit', groeit ? 'Er komen meer producten binnen dan het station per minuut kan maken. Het verschil stapelt zich op.' : 'Het station kan meer aan dan er binnenkomt. Het wacht af en toe op een nieuw product.'],
        ['Het station gaat sneller werken', 'Een station heeft een vaste bewerkingstijd. Het past zich niet aan de drukte aan.']],
        {hint: 'Hoeveel producten per minuut kan het station aan? Is dat meer of minder dan de aanvoer?'})]
    };
  }
}));

// Bouwfouten die de controle van de lijnbouwer (gevalideerd) vindt.
const s = station;
const BOUW = [
  ['in orde', [s(0, 'Productbron', 3), s(1, 'Transportband', 2), s(2, 'Bewerkingsstation', 3), s(3, 'Productuitvoer', 1)], [[0, 1], [1, 2], [2, 3]]],
  ['twee bronnen', [s(0, 'Productbron', 3), s(1, 'Productbron', 3), s(2, 'Bewerkingsstation', 3), s(3, 'Productuitvoer', 1)], [[0, 2], [1, 2], [2, 3]]],
  ['geen uitvoer', [s(0, 'Productbron', 3), s(1, 'Transportband', 2), s(2, 'Bewerkingsstation', 3)], [[0, 1], [1, 2]]],
  ['achteruit', [s(0, 'Productbron', 3), s(1, 'Bewerkingsstation', 3), s(2, 'Productuitvoer', 1)], [[0, 1], [2, 1]]],
  ['los onderdeel', [s(0, 'Productbron', 3), s(1, 'Buffer', 1), s(2, 'Bewerkingsstation', 3), s(3, 'Productuitvoer', 1)], [[0, 2], [2, 3]]],
  ['twee uitgangen', [s(0, 'Productbron', 3), s(1, 'Bewerkingsstation', 3), s(2, 'Productuitvoer', 1), s(3, 'Productuitvoer', 1)], [[0, 1], [1, 2], [1, 3]]]
];
const bouwSjablonen = BOUW.map(([naam, knopen, verbindingen]) => ({
  id: `bouw-${naam.replace(/ /g, '-')}`, stap: 'kijk', soort: 'keuze', niveau: 0,
  maak: rng => {
    const melding = gevalideerd(knopen, verbindingen) || 'De lijn is in orde. Je kunt hem testen.';
    const anderen = [...new Set(BOUW.map(([, k, v]) => gevalideerd(k, v) || 'De lijn is in orde. Je kunt hem testen.'))].filter(m => m !== melding);
    return {
      tag: 'controleer de bouw',
      vraag: `Iemand bouwt deze lijn: ${knopen.map(k => `${k.id}. ${k.soort.toLowerCase()}`).join(', ')}.<br>Verbindingen: ${verbindingen.map(([a, b]) => `${a} → ${b}`).join(', ')}.`,
      groot: 'Wat zegt de controle van de lijnbouwer?',
      na: {tekst: `De controle zegt: ${melding}`},
      stappen: [keuzeStap('Controleer', 'Kies de melding die de controle geeft.', melding, schud(rng, anderen).slice(0, 2).map(m => [m, `Die melding past niet bij deze lijn. Loop de regels na: één bron, minstens één uitvoer, alles van links naar rechts verbonden.`]),
        {hint: 'Tel de bronnen en uitvoeren. Volg dan elke verbinding: gaat hij van een laag naar een hoger nummer?'})]
    };
  }
}));

// Machine vision (sessie 22): eigen vragen op het cameramodel. De tijd kiest een moment waarop de dop midden in het meetvenster staat.
const CAMERA_VELDEN = {product: ['Brede dop', 'Smalle dop'], lens: ['Schoon', 'Vuil']};
const camT = band => 29 / (band * 0.31);
const camStart = rng => ({product: kies(rng, CAMERA_VELDEN.product), licht: kies(rng, [50, 60, 65, 70, 80, 90]),
  drempel: kies(rng, [95, 105, 115, 125]), band: kies(rng, [20, 30, 40, 50]), lens: 'Schoon'});
// Grijswaarde van de dop en van de lege band in cameraFrame(), zonder ruis en bewegingsonscherpte.
const bandGrijs = p => 35 + p.licht * 0.44;
const dopGrijs = p => bandGrijs(p) + (p.product === 'Brede dop' ? 125 : 155) * p.licht / 100;
const grijs = p => `De dop heeft een grijswaarde van ongeveer <b>${fmt(dopGrijs(p), 0)}</b>, de lege band ongeveer <b>${fmt(bandGrijs(p), 0)}</b>.`;
const camMeet = (ctx, p) => ctx.module.model(p, camT(p.band));
const richting = (a, b) => Math.abs(b - a) < 1e-9 ? 'Blijft gelijk' : b > a ? 'Neemt toe' : 'Neemt af';
const RICHTING_FOUT = {
  'Neemt toe': 'Het model laat dit niet zien. Vergelijk de grijswaarden van de dop met de drempel.',
  'Neemt af': 'Het model laat dit niet zien. Kijk welke pixels de drempel nog halen.',
  'Blijft gelijk': 'Er verandert wel iets: een pixel telt alleen mee als hij de drempel haalt.'
};
const voorspelBox = (id, veld, naar, uitleg, hint) => ({
  id: `camera-${id}`, stap: 'voorspel', soort: 'voorspel', niveau: 0,
  maak: probeer((rng, ctx) => {
    const p = camStart(rng), q = {...p, [veld]: naar(p)};
    if (q[veld] === p[veld]) return null;
    const a = camMeet(ctx, p), b = camMeet(ctx, q);
    if (!a.box) return null;
    const goed = richting(a.box.pixels, b.box ? b.box.pixels : 0);
    // Zonder deze keuze is 'Blijft gelijk' te vaak het goede antwoord en is raden lonend.
    if (goed === 'Blijft gelijk' && rng() < 0.6) return null;
    return {
      tag: 'voorspel en test', params: p, t: camT(p.band), dek: ['Detectiebox', 'Classificatie'],
      vraag: `De camera ziet een ${p.product.toLowerCase()}. ${uitleg(p, q)}`,
      groot: 'Wat gebeurt er met het aantal pixels in de detectiebox?',
      na: {params: q, t: camT(q.band), tekst: `Getest met het model: de detectiebox gaat van ${a.box.pixels} naar ${b.box ? b.box.pixels : 0} pixels.`, markeer: 'Detectiebox'},
      stappen: [keuzeStap('Voorspel', 'Kies wat het model laat zien.', goed,
        Object.keys(RICHTING_FOUT).filter(w => w !== goed).map(w => [w, RICHTING_FOUT[w]]), {hint})]
    };
  })
});

// Probeer een paar startwaarden: niet elke combinatie geeft een goede vraag.
const probeer = maak => (rng, ctx) => { for (let i = 0; i < 30; i++) { const v = maak(rng, ctx); if (v) return v; } return null; };
const cameraOefenen = {
  vragen: [
    voorspelBox('drempel-hoger', 'drempel', p => p.drempel + 40,
      (p, q) => `${grijs(p)} Je verhoogt de grijsdrempel van ${p.drempel} naar ${q.drempel}.`,
      'Haalt de dop de nieuwe drempel nog?'),
    voorspelBox('drempel-lager', 'drempel', p => p.drempel - 30,
      (p, q) => `${grijs(p)} Je verlaagt de grijsdrempel van ${p.drempel} naar ${q.drempel}.`,
      'Halen vagere randpixels of pixels van de lege band nu ook de drempel?'),
    voorspelBox('licht-meer', 'licht', p => Math.min(100, p.licht + 20),
      (p, q) => `De grijsdrempel is ${p.drempel}. ${grijs(p)} Je zet de belichting van ${p.licht}% naar ${q.licht}%. Dan wordt de dop ongeveer ${fmt(dopGrijs(q), 0)} en de band ongeveer ${fmt(bandGrijs(q), 0)}.`,
      'Aan de rand van een bewegende dop liggen vagere pixels. Halen die door het extra licht de drempel?'),
    voorspelBox('licht-minder', 'licht', p => Math.max(20, p.licht - 25),
      (p, q) => `De grijsdrempel is ${p.drempel}. ${grijs(p)} Je zet de belichting van ${p.licht}% naar ${q.licht}%. Dan wordt de dop ongeveer ${fmt(dopGrijs(q), 0)} en de band ongeveer ${fmt(bandGrijs(q), 0)}.`,
      'Vergelijk de nieuwe grijswaarde van de dop met de drempel.'),
    {
      id: 'camera-tellen', stap: 'reken', soort: 'reken', niveau: 0,
      maak: probeer((rng, ctx) => {
        const p = camStart(rng), s = camMeet(ctx, p);
        const start = kies(rng, [8, 12, 16, 20, 24]);
        const rij = s.pixels.slice(10 * 40 + start, 10 * 40 + start + 6);
        const goed = rij.filter(g => g >= p.drempel).length, groter = rij.filter(g => g > p.drempel).length;
        if (goed === 0 || goed === 6) return null;
        const fouten = [{waarde: 6 - goed, tekst: 'Je telt de pixels onder de drempel. Tel de pixels die de drempel halen.'}];
        if (groter !== goed) fouten.push({waarde: groter, tekst: 'Een pixel die precies gelijk is aan de drempel telt ook mee.'});
        return {
          tag: 'reken in stappen', params: p, t: camT(p.band), dek: [],
          vraag: `Zes pixels op de middelste rij hebben de grijswaarden <b>${rij.join(', ')}</b>. De grijsdrempel is <b>${p.drempel}</b>.`,
          groot: 'Hoeveel van deze pixels worden wit in het masker?',
          na: {params: p, t: camT(p.band), tekst: `Getest met het model: ${goed} van de 6 pixels halen de drempel.`},
          stappen: [getalStap('Tel', 'Geef het aantal pixels.', goed, 'pixels', {digits: 0, tol: 0.4, fouten,
            hint: 'Vergelijk elke grijswaarde met de drempel. Gelijk aan de drempel telt mee.'})]
        };
      })
    },
    {
      id: 'camera-breedte', stap: 'reken', soort: 'reken', niveau: 0,
      maak: probeer((rng, ctx) => {
        const p = camStart(rng), s = camMeet(ctx, p);
        if (!s.valid) return null;
        const breedte = s.box.rechts - s.box.links + 1;
        const klasse = breedte >= 11 ? 'Brede dop' : 'Smalle dop';
        return {
          tag: 'reken in stappen', params: p, t: camT(p.band), dek: ['Breedte van volledig object', 'Classificatie'],
          vraag: `De detectiebox begint bij pixelkolom <b>${s.box.links}</b> en eindigt bij pixelkolom <b>${s.box.rechts}</b>. Beide kolommen horen bij de dop. De software noemt een dop breed vanaf 11 pixels.`,
          groot: 'Hoe breed is de dop in pixels, en welke dop herkent de camera?',
          na: {params: p, t: camT(p.band), tekst: `Getest met het model: ${breedte} pixels, dus ${klasse.toLowerCase()}.`, markeer: 'Classificatie'},
          stappen: [
            getalStap('Reken uit', 'Geef de breedte in pixels.', breedte, 'pixels', {digits: 0, tol: 0.4,
              fouten: [{waarde: breedte - 1, tekst: 'Je vergeet een kolom. De eerste en de laatste kolom tellen allebei mee: tel er 1 bij op.'}],
              hint: 'Trek de kolomnummers van elkaar af. Beide randkolommen horen bij de dop.'}),
            keuzeStap('Kies', 'Welke dop herkent de camera?', klasse,
              [[klasse === 'Brede dop' ? 'Smalle dop' : 'Brede dop', 'Vergelijk de breedte met de grens van 11 pixels.'],
                ['Geen kandidaat', 'Er is wel een wit gebied gevonden: de detectiebox bestaat.']],
              {hint: 'Ligt de breedte onder of op en boven de grens?'})
          ]
        };
      })
    },
    {
      id: 'camera-lens-vuil', stap: 'voorspel', soort: 'voorspel', niveau: 0,
      maak: probeer((rng, ctx) => {
        const p = {...camStart(rng), band: 30}, q = {...p, lens: 'Vuil'};
        // Ruis van de vuile lens in cameraFrame(): hoogstens 48 grijswaarden omhoog of omlaag.
        const dopOver = dopGrijs(p) - 48 - p.drempel, bandOver = bandGrijs(p) + 48 - p.drempel;
        if (Math.abs(dopOver) < 8 || Math.abs(bandOver) < 8 || dopGrijs(p) < p.drempel + 10) return null;
        const goed = dopOver < 0 ? (bandOver > 0 ? 'Allebei' : 'Gaten in de dop') : (bandOver > 0 ? 'Witte vlekjes op de band' : 'Geen van beide');
        const FOUT = {
          'Gaten in de dop': 'Trek 48 af van de grijswaarde van de dop en tel 48 op bij die van de band. Vergelijk beide met de drempel.',
          'Witte vlekjes op de band': 'Reken ook na of een pixel van de dop onder de drempel kan komen, en of een pixel van de band erboven kan komen.',
          'Allebei': 'Een van de twee blijft altijd aan dezelfde kant van de drempel. Reken met 48 erbij en 48 eraf.',
          'Geen van beide': 'Reken na: 48 erbij of eraf brengt minstens één van de twee over de drempel.'
        };
        const a = camMeet(ctx, p), b = camMeet(ctx, q);
        return {
          tag: 'voorspel en test', params: p, t: camT(p.band), dek: ['Detectiebox', 'Classificatie'],
          vraag: `${grijs(p)} De grijsdrempel is <b>${p.drempel}</b>. Daarna raakt de lens vuil: de grijswaarde van een pixel wordt tot 48 hoger of lager.`,
          groot: 'Welke fout kan er in het masker komen?',
          na: {params: q, t: camT(q.band), tekst: `Getest met het model: de detectiebox gaat van ${a.box ? a.box.pixels : 0} naar ${b.box ? b.box.pixels : 0} pixels.`, markeer: 'Detectiebox'},
          stappen: [keuzeStap('Voorspel', 'Kies wat er kan gebeuren.', goed,
            Object.keys(FOUT).filter(w => w !== goed).map(w => [w, FOUT[w]]),
            {hint: 'Kan de dop door 48 lager onder de drempel komen? Kan de band door 48 hoger erboven komen?'})]
        };
      })
    }
  ]
};

export const oefenvragen = {
  transportband: {
    uitsluiten: ['Uitgevoerd'],
    reken: [{
      id: 'bandcapaciteit', doel: 'Bandcapaciteit', eenheid: 'st./min', gegeven: ['snelheid', 'afstand'], digits: 1,
      vraag: () => 'Tussen twee producten moet de hartafstand vrij blijven. Bereken hoeveel producten de band per minuut kan vervoeren.',
      formule: {juist: 'capaciteit = 60 × v ÷ a', fout: [['capaciteit = 60 × a ÷ v', 'Een snellere band vervoert juist meer producten.'], ['capaciteit = v ÷ a', 'Dit is per seconde. Vermenigvuldig met 60 voor per minuut.']]},
      bereken: g => 60 * g.snelheid / g.afstand,
      invullen: g => `60 × ${fmt(g.snelheid, 2)} m/s ÷ ${fmt(g.afstand, 1)} m`,
      fouten: [[g => g.snelheid / g.afstand, 'Dit is per seconde. Vermenigvuldig met 60.']]
    }]
  },
  'pick-and-place': {
    reken: [{
      id: 'capaciteit', doel: 'Theoretische capaciteit', eenheid: 'st./min', gegeven: ['cyclus'], digits: 1,
      vraag: () => 'De robot verplaatst één product per cyclus. Bereken hoeveel producten hij per minuut verplaatst.',
      formule: {juist: 'capaciteit = 60 ÷ cyclustijd', fout: [['capaciteit = 60 × cyclustijd', 'Een langere cyclus geeft minder producten per minuut, niet meer.'], ['capaciteit = cyclustijd ÷ 60', 'Dit is het aantal minuten per product.']]},
      bereken: g => 60 / g.cyclus,
      invullen: g => `60 s ÷ ${fmt(g.cyclus, 2)} s`
    }],
    vragen: [{
      id: 'cycli', stap: 'reken', soort: 'reken', niveau: 1,
      maak: (rng, ctx) => {
        const cyclus = kies(rng, [2.5, 4, 5, 6, 7.5]), t = kies(rng, [11, 17, 23, 29]);
        const m = ctx.module, p = {...ctx.standaard, cyclus};
        const n = m.metrics(m.model(p, t), p).find(x => x.name === 'Voltooide cycli').value;
        return {
          tag: 'reken in stappen', params: p, t: 0,
          vraag: `De cyclustijd is ${fmt(cyclus, 1)} s. De robot werkt ${t} s.`, groot: 'Hoeveel cycli zijn helemaal klaar?',
          dek: ['Voltooide cycli'], na: {params: p, t, tekst: `Getest met het model: ${n} cycli voltooid.`, markeer: 'Voltooide cycli'},
          stappen: [getalStap('Reken uit', 'Geef een heel getal.', n, '', {tol: 0.01, digits: 0,
            fouten: [{waarde: t / cyclus, tekst: 'Een halve cyclus telt niet. Rond naar beneden af.'}, {waarde: Math.ceil(t / cyclus), tekst: 'De laatste cyclus is nog niet klaar. Rond naar beneden af.'}],
            hint: 'Deel de tijd door de cyclustijd en rond naar beneden af.'})]
        };
      }
    }, {
      id: 'grijper-fase', stap: 'voorspel', soort: 'voorspel', niveau: 0,
      maak: (rng, ctx) => {
        const m = ctx.module, cyclus = kies(rng, [4, 6, 8]);
        const p = {...ctx.standaard, cyclus};
        const fase = kies(rng, [0.1, 0.5, 0.8]), t = cyclus * (2 + fase);
        const goed = m.metrics(m.model(p, t), p).find(x => x.name === 'Grijper').value;
        const uitleg = {'Vrij': 'aan het begin van de cyclus beweegt de grijper leeg naar het product', 'Product vast': 'in het midden van de cyclus heft en verplaatst de robot het product', 'Product afgezet': 'aan het eind is het product neergezet en gaat de grijper terug'};
        return {
          tag: 'voorspel en test', params: p, t: 0,
          vraag: `De cyclustijd is ${cyclus} s. Je kijkt op ${fmt(t, 1)} s, dus ${fmt(fase * 100, 0)}% in de derde cyclus.`, groot: 'Wat doet de grijper dan?',
          dek: ['Grijper'], na: {params: p, t, tekst: `Getest met het model: ${goed.toLowerCase()}.`, markeer: 'Grijper'},
          stappen: [keuzeStap('Voorspel', 'Denk aan de volgorde: oppakken, heffen, verplaatsen, neerzetten.', goed,
            Object.keys(uitleg).filter(x => x !== goed).map(x => [x, `Dat past niet bij dit moment: ${uitleg[x]}.`]),
            {hint: 'Elke cyclus begint opnieuw. Kijk alleen naar het deel van de cyclus.', goedTekst: `Klopt: ${uitleg[goed]}.`})]
        };
      }
    }, {
      id: 'cyclus-kiezen', stap: 'reken', soort: 'reken', niveau: 1,
      maak: rng => {
        const cap = kies(rng, [8, 10, 12, 15, 20]);
        return {
          tag: 'reken in stappen', vraag: `De verpakkingslijn vraagt ${cap} producten per minuut van de robot.`, groot: 'Welke cyclustijd stel je maximaal in?',
          dek: ['Theoretische capaciteit'], params: {cyclus: 60 / cap, positie: 20, volgorde: 'Links naar rechts', grijper: 'Vacuüm'},
          na: {tekst: `Met een cyclustijd van ${fmt(60 / cap, 1)} s haalt de robot precies ${cap} st./min.`, markeer: 'Theoretische capaciteit'},
          stappen: [getalStap('Reken uit', 'Geef de cyclustijd in s.', 60 / cap, 's', {digits: 1, tol: 0.05, fouten: [{waarde: cap / 60, tekst: 'Dit is het aantal producten per seconde. De cyclustijd is 60 gedeeld door de capaciteit.'}], hint: 'Cyclustijd = 60 s ÷ aantal producten per minuut.'})]
        };
      }
    }]
  },
  verpakkingslijn: {vast: ['aanvoer', 'tempo'], metingen: ['Goed geproduceerd', 'Gemiddelde productie', 'Doorlooptijd gereed product', 'Wachtrij bij bron', 'Etiketteren bezet']},
  assemblagelijn: {vast: ['aanvoer', 'hand', 'auto', 'buffer', 'afkeur'], metingen: ['Goed geproduceerd', 'Gemiddelde productie', 'Doorlooptijd gereed product', 'Wachtrij bij bron', 'Buffervoorraad']},
  knelpunten: {
    vast: ['aanvoer', 'eerste', 'tweede', 'buffer', 'afkeur'],
    metingen: ['Goed geproduceerd', 'Gemiddelde productie', 'Doorlooptijd gereed product', 'Wachtrij bij bron', 'Buffervoorraad'],
    reken: [{
      id: 'maximum', doel: 'Maximale productie', eenheid: 'st./min', gegeven: ['eerste', 'tweede'], digits: 1,
      vraag: () => 'Er komen genoeg producten aan. Bereken hoeveel producten per minuut de twee stations samen maximaal kunnen maken.',
      formule: {juist: 'max = 60 ÷ langste bewerkingstijd', fout: [['max = 60 ÷ (tijd 1 + tijd 2)', 'De stations werken tegelijk aan verschillende producten. Alleen het langzaamste telt.'], ['max = 60 ÷ kortste bewerkingstijd', 'Het snelste station moet wachten op het langzaamste.']]},
      bereken: g => 60 / Math.max(g.eerste, g.tweede),
      invullen: g => `60 s ÷ ${fmt(Math.max(g.eerste, g.tweede), 2)} s`,
      fouten: [[g => 60 / (g.eerste + g.tweede), 'Je telt de tijden op. Alleen het langzaamste station telt.'], [g => 60 / Math.min(g.eerste, g.tweede), 'Je neemt het snelste station. Neem het langzaamste.']]
    }]
  },
  lijnbouwer: {vragen: [...knelpuntSjablonen, ...wachtSjablonen, ...bouwSjablonen]},
  oee: {
    uitsluiten: ['Actuele maat', 'Punten buiten controlegrenzen'],
    reken: [{
      id: 'oee', doel: 'OEE', eenheid: '%', gegeven: ['Beschikbaarheid', 'Prestatie', 'Kwaliteit'], digits: 1,
      vraag: () => 'OEE zegt hoe goed de machine echt benut wordt. Bereken de OEE.',
      formule: {juist: 'OEE = B × P × K', fout: [['OEE = B + P + K', 'Optellen geeft meer dan 100%. Elk verlies komt bovenop het vorige, dus vermenigvuldig.'], ['OEE = (B + P + K) ÷ 3', 'Een gemiddelde verbergt verlies. De factoren vermenigvuldig je.']]},
      bereken: g => g.Beschikbaarheid * g.Prestatie * g.Kwaliteit / 10000,
      invullen: g => `OEE = ${fmt(g.Beschikbaarheid / 100, 3)} × ${fmt(g.Prestatie / 100, 2)} × ${fmt(g.Kwaliteit / 100, 2)} × 100%`,
      fouten: [[g => g.Beschikbaarheid * g.Prestatie * g.Kwaliteit, 'Je rekent met procenten. Zet ze eerst om naar fracties (÷ 100).'], [g => g.Beschikbaarheid * g.Prestatie * g.Kwaliteit / 1e6, 'Dit is een fractie. Vermenigvuldig met 100 voor procent.']]
    }, {
      id: 'beschikbaarheid', doel: 'Beschikbaarheid', eenheid: '%', gegeven: ['plan', 'stil'], digits: 1,
      vraag: () => 'Bereken de beschikbaarheid: welk deel van de geplande tijd de machine echt draaide.',
      formule: {juist: 'B = (gepland − stilstand) ÷ gepland × 100%', fout: [['B = stilstand ÷ gepland × 100%', 'Dit is het deel dat de machine stil stond, niet dat hij draaide.'], ['B = gepland ÷ (gepland − stilstand) × 100%', 'Dan kom je boven 100%.']]},
      bereken: g => 100 * (g.plan - g.stil) / g.plan,
      invullen: g => `B = (${fmt(g.plan, 0)} − ${fmt(g.stil, 0)}) ÷ ${fmt(g.plan, 0)} × 100%`,
      fouten: [[g => 100 * g.stil / g.plan, 'Dit is het deel stilstand. Trek het af van 100%.']]
    }]
  },
  camera: cameraOefenen
};
