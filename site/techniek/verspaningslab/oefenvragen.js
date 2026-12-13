// Oefenen op het model voor Draaien, frezen en CNC (zie ../oefenen/LEESMIJ.md).
import {fmt, kies, schud, keuzeStap, getalStap, esc} from '../oefenen/motor.js';
import {gaten, gereedschappen, boren, slijpen} from './model.js';
import {simuleerCnc} from './cnc.js';
import {cncBeeld} from './cnc-beeld.js';

const snijsnelheid = (extra = {}) => ({
  id: 'snijsnelheid', doel: 'Snijsnelheid', eenheid: 'm/min', gegeven: ['diameter', 'toeren'], digits: 1, ...extra,
  vraag: () => 'Bereken de snijsnelheid: hoe snel de snijkant langs het materiaal gaat.',
  formule: {juist: 'vc = π × D × n ÷ 1000', fout: [
    ['vc = D × n ÷ 1000', 'Je mist π. De snijkant legt per omwenteling de omtrek af: π × D.'],
    ['vc = π × D ÷ n', 'Als het toerental hoger wordt, gaat de snijkant sneller. Dus vermenigvuldig met n.']]},
  bereken: g => Math.PI * g.diameter * g.toeren / 1000,
  invullen: g => `vc = π × ${fmt(g.diameter, 0)} mm × ${fmt(g.toeren, 0)} omw/min ÷ 1000`,
  fouten: [[g => Math.PI * g.diameter * g.toeren, 'Dit is in mm/min. Deel door 1000 voor m/min.'],
    [g => g.diameter * g.toeren / 1000, 'Je bent π vergeten.']]
});

// ---------- CNC: posities en controles volgens simuleerCnc() ----------
const eindpunt = prog => simuleerCnc(prog).punten.at(-1);
const beeld = (prog, tijd = 1e4) => cncBeeld(simuleerCnc(prog), tijd);
function cncPositie(id, as, relatief, dubbel = false) {
  return {
    id, stap: 'reken', soort: 'reken', niveau: relatief ? 1 : 0,
    maak: rng => {
      const a = 10 + Math.round(rng() * 16) * 2, b = 10 + Math.round(rng() * 10) * 2;
      const d1 = kies(rng, [-8, -6, 6, 10, 14, 20]), d2 = kies(rng, [4, 8, -4]);
      const start = `G90\nG00 X${a} Y${b}\nG00 Z2`;
      const regels = relatief ? ['G91', `G01 ${as}${d1} F200`, ...(dubbel ? [`G01 ${as}${d2}`] : [])] : [`G01 ${as}${(as === 'X' ? a : b) + d1} F200`];
      const prog = `${start}\n${regels.join('\n')}`;
      const eind = eindpunt(prog)[as];
      const begin = as === 'X' ? a : b;
      const fouten = relatief
        ? [{waarde: d1 + (dubbel ? d2 : 0), tekst: 'Na G91 is elk getal een verplaatsing vanaf waar de frees al stond. Tel hem op bij de beginpositie.'}, {waarde: begin, tekst: 'De frees beweegt wel: G01 is een beweging.'}]
        : [{waarde: begin + eind, tekst: 'Na G90 is het getal de plaats vanaf het nulpunt, geen verplaatsing.'}, {waarde: begin, tekst: 'De frees beweegt wel: G01 is een beweging.'}];
      return {
        tag: 'reken in stappen', svg: beeld(start),
        vraag: `De frees staat op X${a} Y${b}. Het programma gaat verder met:<br><code>${regels.join('<br>')}</code>`,
        groot: `Waar staat de frees in ${as}?`,
        na: {svg: beeld(prog), tekst: `Getest met de simulatie: de frees eindigt op ${as} = ${fmt(eind, 0)} mm.`},
        stappen: [
          keuzeStap('Absoluut of relatief?', 'Wat betekent het getal achter de letter?', relatief ? 'Een verplaatsing vanaf de huidige plaats (G91)' : 'Een plaats vanaf het nulpunt (G90)',
            [[relatief ? 'Een plaats vanaf het nulpunt (G90)' : 'Een verplaatsing vanaf de huidige plaats (G91)', relatief ? 'Er staat G91 boven de beweging. Dan is het een verplaatsing.' : 'Er staat geen G91. Het programma begint met G90: vaste coördinaten.']],
            {minHulp: 1, hint: 'Zoek de laatste G90 of G91 boven de regel.', goedTekst: relatief ? 'Ja: G91 betekent relatief.' : 'Ja: G90 betekent absoluut.'}),
          getalStap('Reken uit', `Geef ${as} in mm.`, eind, 'mm', {tol: 0.05, fouten, digits: 0, hint: relatief ? `Begin bij ${as} = ${begin} en tel de verplaatsing(en) erbij op.` : 'Lees het getal achter de letter.'})
        ]
      };
    }
  };
}
const CONTROLES = {
  goed: {prog: 'G90\nG00 X20 Y20\nG01 Z-2 F120\nG01 X60\nG00 Z5', goed: 'Het programma loopt zonder botsing'},
  ijlgang: {prog: 'G90\nG00 X20 Y20\nG00 Z-2\nG01 X60 F120', goed: 'Botsing: ijlgang (G00) in het materiaal'},
  grens: {prog: 'G90\nG00 X20 Y20\nG01 Z-1 F120\nG01 X120', goed: 'Botsing: de frees gaat buiten het werkgebied'}
};
const cncControle = Object.entries(CONTROLES).map(([naam, c]) => ({
  id: `controle-${naam}`, stap: 'voorspel', soort: 'voorspel', niveau: 0,
  maak: rng => {
    const res = simuleerCnc(c.prog);
    const goed = !res.fout ? CONTROLES.goed.goed : /ijlgang/i.test(res.fout) ? CONTROLES.ijlgang.goed : CONTROLES.grens.goed;
    const uitleg = {[CONTROLES.goed.goed]: 'Alle bewegingen blijven binnen de tafel en G00 gaat alleen boven het materiaal.',
      [CONTROLES.ijlgang.goed]: 'G00 is ijlgang: snel bewegen zonder te snijden. Dat mag alleen boven het materiaal (Z boven 0).',
      [CONTROLES.grens.goed]: 'Het werkgebied loopt van X0 tot X100 en van Y0 tot Y70.'};
    return {
      tag: 'voorspel en test', svg: beeld('G90'),
      vraag: `Lees het programma:<br><code>${c.prog.split('\n').join('<br>')}</code>`, groot: 'Wat gebeurt er in de simulatie?',
      na: {svg: beeld(c.prog), tekst: `Getest met de simulatie: ${res.fout || 'geen botsing'}.`},
      stappen: [keuzeStap('Voorspel', 'Kies wat de simulatie laat zien.', goed,
        Object.values(CONTROLES).map(x => x.goed).filter(x => x !== goed).map(x => [x, `Dat klopt niet voor dit programma. ${uitleg[goed]}`]),
        {hint: 'Controleer twee dingen: gaat G00 onder Z0, en blijven X en Y binnen de tafel?', goedTekst: uitleg[goed]})]
    };
  }
}));
const cncDiepte = {
  id: 'diepte', stap: 'reken', soort: 'reken', niveau: 0,
  maak: rng => {
    const z = kies(rng, [1, 1.5, 2, 3, 4]);
    const prog = `G90\nG00 X30 Y30\nG01 Z-${z} F100\nG01 X70\nG00 Z5`;
    return {
      tag: 'lees af in het model', svg: beeld('G90\nG00 X30 Y30'),
      vraag: `Lees het programma:<br><code>${prog.split('\n').join('<br>')}</code>`, groot: 'Hoe diep freest de frees?',
      na: {svg: beeld(prog), tekst: `Getest met de simulatie: de sleuf is ${fmt(z, 1)} mm diep.`},
      stappen: [getalStap('Lees af', 'Geef de diepte in mm.', z, 'mm', {tol: 0.05, digits: 1,
        fouten: [{waarde: 5, tekst: 'Z5 is de veilige hoogte boven het materiaal aan het eind, niet de diepte.'}, {waarde: -z, tekst: 'Je hebt het goede getal. Een diepte geef je als positief getal.'}],
        hint: 'Z0 is de bovenkant van het werkstuk. Zoek de laagste Z in het programma.'})]
    };
  }
};
const cncBoog = {
  id: 'boogmiddelpunt', stap: 'reken', soort: 'reken', niveau: 2,
  maak: rng => {
    const x = kies(rng, [30, 40, 50]), y = kies(rng, [20, 30]), r = kies(rng, [10, 15]);
    const prog = `G90\nG00 X${x} Y${y}\nG01 Z-1 F100\nG03 X${x + r} Y${y + r} I0 J${r}`;
    const res = simuleerCnc(prog);
    return {
      tag: 'reken in stappen', svg: beeld(`G90\nG00 X${x} Y${y}\nG01 Z-1 F100`),
      vraag: `De frees staat op X${x} Y${y}. De volgende regel is <code>G03 X${x + r} Y${y + r} I0 J${r}</code>.`, groot: 'Wat is de Y van het boogmiddelpunt?',
      na: {svg: beeld(prog), tekst: res.fout ? res.fout : `Getest met de simulatie: de boog draait linksom om X${x} Y${y + r}.`},
      stappen: [getalStap('Reken uit', 'Geef Y in mm.', y + r, 'mm', {tol: 0.05, digits: 0,
        fouten: [{waarde: r, tekst: 'J is geen plaats, maar een verplaatsing vanaf het beginpunt van de boog. Tel hem op bij de begin-Y.'}],
        hint: 'I en J wijzen vanaf het beginpunt naar het middelpunt.'})]
    };
  }
};
const cncTijd = {
  id: 'snijtijd', stap: 'reken', soort: 'reken', niveau: 1,
  maak: rng => {
    const l = kies(rng, [30, 40, 50, 60]), f = kies(rng, [100, 150, 200, 300]);
    const prog = `G90\nG00 X20 Y30\nG01 Z-1 F${f}\nG01 X${20 + l}`;
    const res = simuleerCnc(prog), voor = simuleerCnc(`G90\nG00 X20 Y30\nG01 Z-1 F${f}`);
    const tijd = res.punten.at(-1).tijd - voor.punten.at(-1).tijd;
    return {
      tag: 'reken in stappen', svg: beeld(`G90\nG00 X20 Y30\nG01 Z-1 F${f}`),
      vraag: `De frees snijdt met <code>G01 X${20 + l}</code> van X20 naar X${20 + l}. De voeding is F${f}: ${f} mm per minuut.`, groot: 'Hoeveel seconden duurt deze snede?',
      na: {svg: beeld(prog), tekst: `Getest met de simulatie: de snede duurt ${fmt(tijd, 1)} s.`},
      stappen: [keuzeStap('Kies de formule', 'Welke formule past?', 't = lengte ÷ voeding', [['t = lengte × voeding', 'Met een hogere voeding ben je sneller klaar. Dus delen.'], ['t = voeding ÷ lengte', 'Een langere snede duurt langer. De lengte hoort boven de deelstreep.']], {minHulp: 1}),
        getalStap('Reken uit', 'Geef de tijd in seconden.', tijd, 's', {digits: 1, fouten: [{waarde: l / f, tekst: 'Dit is in minuten. Vermenigvuldig met 60 voor seconden.'}], hint: `t = ${l} mm ÷ ${f} mm/min. Reken minuten om naar seconden.`})]
    };
  }
};

// ---------- Boren en tappen ----------
const borenSjablonen = gaten.map((taak, i) => ({
  id: `gereedschap-${i}`, stap: 'kijk', soort: 'keuze', niveau: 0,
  maak: rng => {
    const goed = gereedschappen.find(g => boren({bewerking: taak, gereedschap: g, diameter: 10}, 6).goed);
    const uitleg = {Spiraalboor: 'snijdt met de punt een nieuw gat', Verzinkboor: 'maakt een schuine kom voor een schroefkop', Ruimer: 'maakt een voorgeboord gat precies op maat', Machinetap: 'snijdt binnendraad in een kerngat'};
    return {
      tag: 'kies het gereedschap', params: {bewerking: taak, gereedschap: kies(rng, gereedschappen.filter(g => g !== goed)), diameter: 10},
      vraag: `De opdracht is: <b>${esc(taak.toLowerCase())}</b>.`, groot: 'Welk gereedschap kies je?',
      dek: ['Gereedschap'], na: {params: {bewerking: taak, gereedschap: goed, diameter: 10}, tekst: `Getest met het model: met de ${goed.toLowerCase()} is het gereedschap geschikt.`, markeer: 'Gereedschap'},
      stappen: [keuzeStap('Kies', 'Kies het gereedschap dat bij de opdracht past.', goed,
        schud(rng, gereedschappen.filter(g => g !== goed)).slice(0, 2).map(g => [g, `Een ${g.toLowerCase()} ${uitleg[g]}. Dat is niet de opdracht.`]),
        {hint: 'Denk na over de vorm die je wilt maken: een gat, een kom, een precieze maat of schroefdraad?', goedTekst: `Een ${goed.toLowerCase()} ${uitleg[goed]}.`})]
    };
  }
}));

// ---------- Slijpen: twee instellingen vergelijken ----------
const slijpVergelijk = [['snelheid', 'omtreksnelheid', [14, 40]], ['afname', 'ingestelde afname', [10, 40]], ['koeling', 'koelmiddel', ['Uit', 'Aan']]].map(([id, naam, waarden]) => ({
  id: `warmte-${id}`, stap: 'voorspel', soort: 'voorspel', niveau: 0,
  maak: rng => {
    const basis = {bewerking: 'Vlakslijpen', korrel: 'Fijn', snelheid: 20, afname: 15, koeling: 'Aan'};
    const [a, b] = schud(rng, waarden);
    const wa = slijpen({...basis, [id]: a}, 7).warmte, wb = slijpen({...basis, [id]: b}, 7).warmte;
    const goed = Math.abs(wa - wb) < 1e-6 ? 'Even warm' : wa > wb ? 'Instelling A' : 'Instelling B';
    return {
      tag: 'voorspel en test', params: {...basis, [id]: a},
      vraag: `Je vergelijkt twee instellingen. Alleen de ${naam} verschilt: A = <b>${a}</b>, B = <b>${b}</b>.`, groot: 'Welke instelling geeft de meeste warmte?',
      dek: ['Warmte-index'], na: {params: {...basis, [id]: b}, tekst: `Getest met het model: warmte-index A ${fmt(wa * 100, 0)}% en B ${fmt(wb * 100, 0)}%.`, markeer: 'Warmte-index'},
      stappen: [keuzeStap('Voorspel', 'Kies A, B of even warm.', goed, ['Instelling A', 'Instelling B', 'Even warm'].filter(x => x !== goed).map(x => [x,
        id === 'koeling' ? 'Koelmiddel voert warmte af. Zonder koeling blijft er meer warmte achter.' : `Meer ${naam} betekent meer wrijving per seconde. Dat geeft meer warmte.`]),
        {hint: 'Warmte ontstaat door wrijving van de korrels. Wat geeft meer wrijving, en wat voert warmte af?'})]
    };
  }
}));

export const oefenvragen = {
  draaibank: {reken: [snijsnelheid({kies: (rng, p) => ({...p, bewerking: 'Langsdraaien'})}), {
    id: 'voedingssnelheid', niveau: 1, doel: 'Voedingssnelheid', eenheid: 'mm/min', gegeven: ['voeding', 'toeren'], digits: 1,
    kies: (rng, p) => ({...p, bewerking: 'Langsdraaien'}),
    vraag: () => 'Bereken de voedingssnelheid: hoe snel de beitel langs het werkstuk schuift.',
    formule: {juist: 'vf = f × n', fout: [['vf = f ÷ n', 'Een hoger toerental geeft meer omwentelingen per minuut, dus meer verplaatsing.'], ['vf = π × f × n', 'π hoort bij de snijsnelheid, niet bij de voeding.']]},
    bereken: g => g.voeding * g.toeren,
    invullen: g => `vf = ${fmt(g.voeding, 2)} mm/omw × ${fmt(g.toeren, 0)} omw/min`
  }]},
  freesmachine: {reken: [snijsnelheid(), {
    id: 'voedingssnelheid', niveau: 1, doel: 'Voedingssnelheid', eenheid: 'mm/min', gegeven: ['voeding', 'snijkanten', 'toeren'], digits: 1,
    vraag: () => 'Bereken de tafelvoeding. Elke snijkant neemt per omwenteling een stukje materiaal.',
    formule: {juist: 'vf = fz × z × n', fout: [['vf = fz × n', 'Je vergeet het aantal snijkanten. Elke tand snijdt een stukje.'], ['vf = fz × z ÷ n', 'Sneller draaien geeft meer tanden per minuut. Dus vermenigvuldig met n.']]},
    bereken: g => g.voeding * g.snijkanten * g.toeren,
    invullen: g => `vf = ${fmt(g.voeding, 2)} × ${fmt(g.snijkanten, 0)} × ${fmt(g.toeren, 0)}`,
    fouten: [[g => g.voeding * g.toeren, 'Je bent het aantal snijkanten vergeten.']]
  }]},
  'boren-tappen': {vragen: borenSjablonen, reken: [{
    id: 'kerngat', niveau: 1, doel: 'Diameter basisgat', eenheid: 'mm', gegeven: ['diameter'], digits: 2,
    kies: (rng, p) => ({...p, bewerking: 'Tappen', gereedschap: 'Machinetap'}),
    vraag: () => 'Voor schroefdraad boor je eerst een kerngat. In dit model is het kerngat 0,82 × de draaddiameter. Bereken het kerngat.',
    formule: {juist: 'd kern = 0,82 × d draad', fout: [['d kern = d draad', 'Dan blijft er geen materiaal over om draad in te snijden.'], ['d kern = d draad ÷ 0,82', 'Dan wordt het kerngat groter dan de draad. De tap snijdt dan niets.']]},
    bereken: g => 0.82 * g.diameter,
    invullen: g => `d = 0,82 × ${fmt(g.diameter, 0)} mm`
  }]},
  slijpen: {tijd: 7, vragen: slijpVergelijk, reken: [{
    id: 'koeling', doel: 'Warmte-index', eenheid: '%', gegeven: ['snelheid', 'afname'], digits: 1, niveau: 1,
    kies: (rng, p) => ({...p, koeling: 'Aan', afname: Math.min(p.afname, 30), snelheid: Math.min(p.snelheid, 36)}),
    vraag: () => 'Zonder koeling is de warmte-index in dit model (afname ÷ 40) × (snelheid ÷ 30) × 100%. Koelmiddel maakt dat 0,4 keer zo groot. Je kijkt aan het eind (na 7 s). Bereken de warmte-index met koeling.',
    formule: {juist: 'W = 0,4 × (afname ÷ 40) × (snelheid ÷ 30) × 100%', fout: [['W = (afname ÷ 40) × (snelheid ÷ 30) × 100%', 'Je vergeet de koeling. Het koelmiddel voert een deel van de warmte af.'], ['W = 0,4 + (afname ÷ 40) × (snelheid ÷ 30)', 'De koeling verkleint de warmte met een factor: vermenigvuldigen, niet optellen.']]},
    bereken: g => 100 * 0.4 * (g.afname / 40) * (g.snelheid / 30),
    invullen: g => `W = 0,4 × (${fmt(g.afname, 0)} ÷ 40) × (${fmt(g.snelheid, 0)} ÷ 30) × 100%`,
    fouten: [[g => 100 * (g.afname / 40) * (g.snelheid / 30), 'Je bent de koeling vergeten (× 0,4).']]
  }]},
  cnc: {vragen: [cncPositie('abs-x', 'X', false), cncPositie('abs-y', 'Y', false), cncPositie('rel-x', 'X', true), cncPositie('rel-y', 'Y', true),
    cncPositie('rel-twee', 'X', true, true), ...cncControle, cncDiepte, cncBoog, cncTijd]},
  snijgereedschap: {reken: [{
    id: 'wighoek', doel: 'Wighoek', eenheid: '°', gegeven: ['spaanhoek', 'vrijloop'], digits: 0, absTol: 0.6,
    vraag: () => 'Spaanhoek, wighoek en vrijloophoek zijn samen 90°. Bereken de wighoek.',
    formule: {juist: 'β = 90° − γ − α', fout: [['β = 90° + γ − α', 'Alle drie de hoeken samen zijn 90°. Je trekt beide andere hoeken af.'], ['β = γ + α', 'Dit is wat er bij de wighoek opgeteld moet worden, niet de wighoek zelf.']]},
    bereken: g => 90 - g.spaanhoek - g.vrijloop,
    invullen: g => `β = 90° − ${fmt(g.spaanhoek, 0)}° − ${fmt(g.vrijloop, 0)}°`,
    fouten: [[g => 90 + g.spaanhoek - g.vrijloop, 'Let op het minteken: trek de spaanhoek af, ook als die negatief is.']]
  }]},
  berekeningen: {reken: [{
    id: 'toerental', doel: 'Toerental', eenheid: 'omw/min', gegeven: ['vc', 'diameter'], digits: 0,
    kies: (rng, p) => ({...p, invoer: 'Snijsnelheid'}),
    vraag: () => 'Je weet welke snijsnelheid het materiaal nodig heeft. Bereken het toerental dat je instelt.',
    formule: {juist: 'n = 1000 × vc ÷ (π × D)', fout: [['n = π × D × vc ÷ 1000', 'Dit is de formule voor vc, maar dan omgedraaid. Een grotere diameter vraagt juist een lager toerental.'], ['n = vc ÷ D', 'Je mist π en de omrekening van m naar mm (× 1000).']]},
    bereken: g => 1000 * g.vc / (Math.PI * g.diameter),
    invullen: g => `n = 1000 × ${fmt(g.vc, 0)} ÷ (π × ${fmt(g.diameter, 0)})`,
    fouten: [[g => g.vc / (Math.PI * g.diameter), 'Je vergeet × 1000: vc is in meter per minuut, D in millimeter.']]
  }, {
    id: 'tijd', niveau: 1, doel: 'Bewerkingstijd', eenheid: 's', gegeven: ['lengte', 'Voedingssnelheid'], digits: 1,
    vraag: () => 'Bereken hoe lang het duurt om de hele baan te bewerken.',
    formule: {juist: 't = L ÷ vf', fout: [['t = L × vf', 'Een hogere voedingssnelheid maakt je juist sneller klaar.'], ['t = vf ÷ L', 'Een langere baan duurt langer. De lengte hoort boven de deelstreep.']]},
    bereken: g => 60 * g.lengte / g.Voedingssnelheid,
    geldig: g => g.Voedingssnelheid > 0,
    invullen: g => `t = ${fmt(g.lengte, 0)} mm ÷ ${fmt(g.Voedingssnelheid, 1)} mm/min × 60 s/min`,
    fouten: [[g => g.lengte / g.Voedingssnelheid, 'Dit is in minuten. Vermenigvuldig met 60 voor seconden.']]
  }, snijsnelheid({id: 'snijsnelheid', niveau: 0, kies: (rng, p) => ({...p, invoer: 'Toerental'})})]}
};
