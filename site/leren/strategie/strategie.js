import { strategieën, opgaven } from './inhoud.js';

const $ = s => document.querySelector(s);
const proef = $('#proef');
const kiezen = $('#strategie');
const tabs = [...document.querySelectorAll('[role=tab]')];
const opslag = 'leerstrategieën-voortgang';
const woorden = ['kompas', 'riet', 'sleutel', 'schelp'];
const mogelijkheden = ['kaart', 'riet', 'sleutel', 'veer', 'kompas', 'fles', 'schelp', 'touw'];
let uitlegStap = 0;
let stand = 'vrij';
let ronde = null;
let resultaten = {};
try { resultaten = JSON.parse(localStorage.getItem(opslag)) || {}; } catch { /* Werkt zonder opslag. */ }

const maak = (tag, tekst, klasse = '') => {
  const e = document.createElement(tag);
  e.textContent = tekst;
  e.className = klasse;
  return e;
};
const knop = (tekst, klik, primair = false) => {
  const b = maak('button', tekst, primair ? 'btn' : 'btn sec');
  b.type = 'button';
  b.onclick = klik;
  return b;
};
const p = (tekst, klasse) => maak('p', tekst, klasse);
const keus = () => strategieën.find(s => s.id === kiezen.value);
const staten = {
  ophalen: { fase: 0, tekst: '', gekozen: new Set() },
  spreiden: { dagen: new Set([0]) }, afwisselen: { mix: false, antwoorden: {} },
  zelfuitleg: { tekst: '', open: false, punten: new Set() },
  conceptmap: { waarden: ['', ''], open: false, tekening: 0, vergelijken: false, gekozen: [new Set(), new Set(), new Set()] }, voorbeeld: { stap: 0, tekst: '', open: false },
  fouten: { fout: '', tekst: '', open: false }
};
const stappen = ['Bekijk', 'Dek af', 'Haal op', 'Vergelijk'];
function beeld(labels, actief, zin, dagen = false) {
  const balk = $('#beeld');
  balk.classList.toggle('dagen', dagen);
  balk.replaceChildren(...labels.map((t, i) => {
    const node = maak('div', t, 'knoop' + (actief.includes(i) ? ' actief' : ''));
    if (actief.includes(i)) node.setAttribute('aria-current', 'step');
    return node;
  }));
  $('#bijschrift').textContent = zin;
}
function invoer(label, waarde, bewaar, groot = false) {
  const l = maak('label', label);
  const el = maak(groot ? 'textarea' : 'input', '', 'strategie-invoer');
  if (groot) el.rows = 3;
  el.value = waarde;
  el.oninput = () => bewaar(el.value);
  l.append(el);
  return l;
}
function select(label, opties, waarde, bewaar) {
  const l = maak('label', label);
  const el = maak('select', '', 'strategie-invoer');
  el.add(new Option('Kies …', ''));
  opties.forEach(t => el.add(new Option(t)));
  el.value = waarde;
  el.onchange = () => bewaar(el.value);
  l.append(el);
  return l;
}
function actie(tekst, klik) {
  const b = knop(tekst, () => { klik(); demo(); proef.querySelector('h2').focus(); }, true);
  proef.append(b);
}
function aanvinken(tekst, actief, wijzig) {
  const l = maak('label', '', 'antwoordoptie');
  const c = maak('input', '');
  c.type = 'checkbox';
  c.checked = actief;
  c.onchange = () => wijzig(c.checked);
  l.append(c, document.createTextNode(tekst));
  return l;
}
function wissel(set, item, aan) { if (aan) set.add(item); else set.delete(item); }
function demo() {
  const s = keus();
  const st = staten[s.id];
  const kop = maak('h2', s.naam);
  kop.tabIndex = -1;
  proef.replaceChildren(kop, p(s.kort));
  demos[s.id](st);
}
const tekenopdrachten = [
  ['Hart', 'Teken het hart schematisch. Geef met pijlen aan waar het bloed heen gaat.',
    ['Ik heb een linker- en een rechterhelft met elk een boezem en een kamer getekend.',
      'Mijn pijlen lopen van de rechterkamer naar de longen en van de longen naar de linkerboezem.',
      'Mijn pijlen lopen van de linkerkamer naar het lichaam en van het lichaam naar de rechterboezem.']],
  ['Verteringsstelsel', 'Teken de route van een hap brood door je lichaam.',
    ['Mijn route bevat mond, slokdarm, maag, dunne darm, dikke darm en endeldarm, in die volgorde.',
      'Mijn pijlen wijzen in de richting waarin voedsel en resten gaan.',
      'Ik heb bij de dunne darm aangegeven dat voedingsstoffen worden opgenomen.']],
  ['Atoom', 'Schets een eenvoudig atoommodel. Zet de namen en ladingen bij je deeltjes.',
    ['Protonen en neutronen staan in mijn kern.', 'Elektronen staan buiten mijn kern.',
      'De ladingen kloppen: proton positief, neutron neutraal en elektron negatief. De tekening is een model.']]
];
function voegTekenoefeningToe(st) {
  const vak = maak('section', '', 'tekenopdracht');
  const kop = maak('h3', 'Teken het uit je hoofd');
  vak.append(kop, select('Kies wat je wilt tekenen', tekenopdrachten.map(opdracht => opdracht[0]),
    tekenopdrachten[st.tekening][0], naam => {
      const idx = tekenopdrachten.findIndex(opdracht => opdracht[0] === naam);
      if (idx < 0) return;
      st.tekening = idx;
      st.vergelijken = false;
      demo();
      proef.querySelector('.tekenopdracht select').focus();
    }));
  const [, opdracht, checklist] = tekenopdrachten[st.tekening];
  vak.append(p(opdracht + ' Gebruik papier en dek je bron af.'));
  vak.append(knop(st.vergelijken ? 'Verberg de tekencheck' : 'Bekijk de tekencheck', () => {
    st.vergelijken = !st.vergelijken;
    demo();
    proef.querySelector('.tekenopdracht button').focus();
  }));
  if (st.vergelijken) {
    vak.append(p('Vink aan wat al in je tekening staat. Vul daarna aan wat je miste.'));
    const keuzes = st.gekozen[st.tekening];
    checklist.forEach(punt => vak.append(aanvinken(punt, keuzes.has(punt), aan => wissel(keuzes, punt, aan))));
  }
  proef.append(vak);
}

const demos = {
  ophalen(st) {
    beeld(stappen, [[0], [1, 2], [3], [3]][st.fase], ['Bekijk de woorden.', 'De woorden zijn afgedekt.', 'Herken de woorden tussen andere woorden.', 'Vergelijk herkennen met zelf ophalen.'][st.fase]);
    if (st.fase === 0) {
      proef.append(p(woorden.join(' · '), 'onthuld'));
      actie('Dek de woorden af', () => st.fase++);
    } else if (st.fase === 1) {
      proef.append(invoer('Welke woorden weet je nog?', st.tekst, s => st.tekst = s, true));
      actie('Ga naar herkennen', () => st.fase++);
    } else if (st.fase === 2) {
      proef.append(p('Vink de vier woorden aan die je eerder zag.'));
      mogelijkheden.forEach(w => proef.append(aanvinken(w, st.gekozen.has(w), aan => wissel(st.gekozen, w, aan))));
      actie('Vergelijk mijn pogingen', () => st.fase++);
    } else {
      const eigen = new Set(st.tekst.toLowerCase().match(/\p{L}+/gu) || []);
      proef.append(p('Oorspronkelijke woorden: ' + woorden.join(', ') + '.', 'onthuld'),
        p('Zelf opgehaald: ' + woorden.filter(w => eigen.has(w)).length + ' van 4. Herkend: ' +
          woorden.filter(w => st.gekozen.has(w)).length + ' van 4, met ' + [...st.gekozen].filter(w => !woorden.includes(w)).length + ' extra keuzes.'),
        p('Bij herkennen stonden de opties klaar. Bij ophalen moest je de woorden zelf bedenken.'));
      actie('Begin opnieuw', () => { st.fase = 0; st.tekst = ''; st.gekozen.clear(); });
    }
  },
  spreiden(st) {
    const dagen = ['Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag'];
    const teken = () => beeld(dagen.map((d, i) => d + (st.dagen.has(i) ? ' · oefenen' : ' · vrij')),
      [...st.dagen], st.dagen.size + ' van 3 oefenmomenten ingepland.', true);
    proef.append(p('Toets op zaterdag. Kies drie dagen om steeds één keer de stof op te halen.'));
    const keuzes = dagen.map((d, i) => aanvinken(d, st.dagen.has(i), aan => {
      wissel(st.dagen, i, aan);
      keuzes.forEach(l => { const c = l.firstChild; c.disabled = st.dagen.size === 3 && !c.checked; });
      teken();
    }));
    keuzes.forEach(l => { l.firstChild.disabled = st.dagen.size === 3 && !l.firstChild.checked; proef.append(l); });
    const link = maak('a', 'Plan je eigen oefenmomenten');
    link.href = '../planner/';
    proef.append(link);
    teken();
  },
  afwisselen(st) {
    const sommen = [['Omtrek van een rechthoek van 8 bij 3 cm', 'Omtrek'], ['Omtrek van een vierkant van 4 cm', 'Omtrek'],
      ['Oppervlakte van een rechthoek van 6 bij 2 cm', 'Oppervlakte'], ['Oppervlakte van een vierkant van 7 cm', 'Oppervlakte']];
    actie(st.mix ? 'Groepeer per vraagtype' : 'Wissel de vraagtypen af', () => st.mix = !st.mix);
    const volgorde = st.mix ? [0, 2, 1, 3] : [0, 1, 2, 3];
    beeld(volgorde.map(i => st.mix ? 'Som ' + (i + 1) : sommen[i][1]), [], st.mix ? 'In de mix kies je de aanpak per som.' : 'In een blok komt dezelfde aanpak achter elkaar.');
    volgorde.forEach(i => {
      const [vraag, antwoord] = sommen[i];
      const feedback = p('', 'fb info');
      feedback.setAttribute('role', 'status');
      const toon = waarde => { feedback.textContent = waarde ? (waarde === antwoord ?
        '✓ Goed. ' + (antwoord === 'Omtrek' ? 'Tel de zijden langs de rand op.' : 'Bereken hoeveel vierkante centimeters erin passen.') :
        '✗ Kijk of de vraag over de rand of over het vlak gaat.') : ''; };
      const label = vraag.split(' van ')[1];
      proef.append(select((st.mix ? 'Bepaal de ' + (antwoord === 'Omtrek' ? 'grootte van de rand' : 'grootte van het vlak') + ' bij: ' : vraag + ' · ') + (st.mix ? label : 'welke aanpak hoort erbij?'),
        ['Omtrek', 'Oppervlakte'], st.antwoorden[i], v => { st.antwoorden[i] = v; toon(v); }), feedback);
      toon(st.antwoorden[i]);
    });
  },
  zelfuitleg(st) {
    beeld(['3x + 6 = 18', 'Links −6 · rechts −6', '3x = 12'], [1], 'Verklaar de stap in het midden.');
    proef.append(invoer('Waarom trek je aan beide kanten 6 af?', st.tekst, v => st.tekst = v, true));
    actie(st.open ? 'Verberg de kernpunten' : 'Vergelijk met de kernpunten', () => st.open = !st.open);
    if (st.open) {
      proef.append(p('Vink aan wat al in jouw uitleg staat.', 'onthuld'));
      ['Links verdwijnt +6.', 'Aan beide kanten gaat evenveel af.', 'De vergelijking blijft in evenwicht.'].forEach(t =>
        proef.append(aanvinken(t, st.punten.has(t), aan => wissel(st.punten, t, aan))));
    }
  },
  conceptmap(st) {
    const links = [['Hart', 'bloed'], ['Bloed', 'zuurstof']];
    const pijlen = ['pompt', 'vervoert', 'verbrandt'];
    const natuurlijk = ['pompt', 'vervoert'];
    const teken = () => beeld(links.map(([a, b], i) => a + ' → ' + (st.waarden[i] || '…') + ' → ' + b),
      [], 'Lees elke verbinding als een hele zin.');
    const feedback = p('', 'fb info');
    feedback.setAttribute('role', 'status');
    const check = () => { feedback.textContent = st.open ? 'Model: Het hart pompt bloed. Bloed vervoert zuurstof. ' +
      st.waarden.filter((v, i) => v === natuurlijk[i]).length + ' van 2 verbanden komen overeen.' : ''; };
    links.forEach(([a, b], i) => proef.append(select(a + ' … ' + b, pijlen, st.waarden[i], v => { st.waarden[i] = v; teken(); check(); })));
    actie(st.open ? 'Verberg het model' : 'Vergelijk met het model', () => st.open = !st.open);
    proef.append(feedback);
    teken();
    check();
    voegTekenoefeningToe(st);
  },
  voorbeeld(st) {
    beeld(['2x + 4 = 14', ...(st.stap >= 1 ? ['2x = 10'] : []), ...(st.stap >= 2 ? ['x = 5'] : [])],
      [st.stap], ['Bedenk welke term eerst weg kan.', 'Trek aan beide kanten 4 af. Deel daarna door 2.', 'Deel beide kanten door 2. Nu staat x alleen.'][st.stap]);
    if (st.stap < 2) actie('Toon de volgende stap', () => st.stap++);
    else {
      proef.append(p('Vul de laatste stap aan: 2x + 6 = 22 → 2x = 16 → x = …'),
        invoer('Waarde van x', st.tekst, v => st.tekst = v));
      actie('Vergelijk je uitkomst', () => st.open = true);
      if (st.open) proef.append(p('Model: x = 8. Deel links en rechts door 2.', 'onthuld'));
      proef.append(knop('Start het voorbeeld opnieuw', () => { st.stap = 0; st.open = false; demo(); }));
    }
  },
  fouten(st) {
    beeld(['3 × (4 + 2)', '3 × 4 + 2', '12 + 2 = 14'], st.open ? [1] : [],
      st.open ? 'Bij de middelste stap moet de 2 ook drie keer meetellen.' : 'In deze uitwerking staat een fout. Zoek waar hij begint.');
    proef.append(select('Welke stap bevat de eerste fout?', ['De eerste stap', 'De middelste stap', 'De laatste stap'], st.fout, v => st.fout = v),
      invoer('Schrijf je verbeterde tussenstap op.', st.tekst, v => st.tekst = v));
    actie('Bekijk de verbetering', () => st.open = true);
    if (st.open) proef.append(p((st.fout === 'De middelste stap' ? '✓ Goed gezien. ' : 'De eerste fout staat in de middelste stap. ') +
      'Beide termen binnen de haakjes krijgen factor 3: 3 × 4 + 3 × 2 = 18. Probeer daarna 4 × (5 + 2).', 'onthuld'));
  }
};

function uitleg() {
  const vak = $('#uitleg');
  const s = keus();
  const voorbeeld = select('Leerstrategie', strategieën.map(x => x.naam), s.naam, naam => {
    kiezen.value = strategieën.find(x => x.naam === naam)?.id || s.id;
    uitlegStap = 0;
    uitleg();
    vak.querySelector('select').focus();
  });
  const voortgang = maak('div', '', 'wdots uitproberen-actions');
  const ga = n => { uitlegStap = n; uitleg(); $('#uitleg h3').focus(); };
  s.stappen.forEach((_, i) => {
    const b = knop('Stap ' + (i + 1), () => ga(i));
    if (uitlegStap === i) b.setAttribute('aria-current', 'step');
    voortgang.append(b);
  });
  const kop = maak('h3', 'Stap ' + (uitlegStap + 1) + ' van ' + s.stappen.length);
  kop.tabIndex = -1;
  const vorige = knop('Vorige stap', () => ga(uitlegStap - 1));
  const volgende = knop('Volgende stap', () => ga(uitlegStap + 1), true);
  vorige.disabled = uitlegStap === 0;
  volgende.disabled = uitlegStap === s.stappen.length - 1;
  vak.replaceChildren(maak('h2', 'Stap voor stap'), voorbeeld, voortgang, kop, p(s.stappen[uitlegStap], 'wstep'), vorige, volgende);
  beeld(s.stappen.map((_, i) => 'Stap ' + (i + 1)), [uitlegStap], s.stappen[uitlegStap]);
}
function schud(vragen) {
  const uit = [...vragen];
  for (let i = uit.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [uit[i], uit[j]] = [uit[j], uit[i]];
  }
  return uit;
}
const routes = [
  ['Goed beginnen', 'Ophalen, spreiden en afwisselen', ['ophalen', 'spreiden', 'afwisselen']],
  ['Begrijpen en herstellen', 'Zelfuitleg, conceptmaps en fouten', ['zelfuitleg', 'conceptmap', 'fouten']],
  ['Alles door elkaar', 'Kies een strategie die bij de taak past', []]
];
function oefenen(focus = false) {
  const vak = $('#oefenen');
  const kop = maak('h2', ronde ? 'Vraag ' + Math.min(ronde.i + 1, 6) + ' van 6' : 'Leerpad');
  kop.tabIndex = -1;
  vak.replaceChildren(kop);
  if (!ronde) {
    const lijst = maak('ol', '', 'path');
    routes.forEach(([titel, omschrijving, ids], n) => {
      const li = maak('li', '');
      const kopje = maak('div', '', 'lvtxt');
      kopje.append(maak('b', titel), p(omschrijving + (resultaten[n] == null ? '' : ' · Beste ronde: ' + resultaten[n] + ' van 6')));
      li.append(maak('span', String(n + 1), 'lvnum'), kopje, knop('Start', () => {
        const pool = ids.length ? opgaven.filter(q => ids.includes(q[0])) : [
          ...strategieën.filter(s => s.id !== 'voorbeeld').map(s => schud(opgaven.filter(q => q[0] === s.id))[0]),
          schud(opgaven.filter(q => q[0] === 'voorbeeld'))[0]
        ];
        const vragen = ids.length ? schud(pool) : schud([pool.at(-1), ...schud(pool.slice(0, -1)).slice(0, 5)]);
        ronde = { n, vragen, i: 0, goed: 0, hulp: 2, reeks: 0, gekozen: '', hint: false, feedback: '' };
        oefenen(true);
      }, true));
      lijst.append(li);
    });
    vak.append(lijst);
    beeld(['Kies', 'Oefen', 'Kijk terug'], [0], 'Oefen in rondes van zes vragen.');
  } else if (ronde.i === 6) {
    vak.append(p(ronde.goed + ' van 6 vragen in één keer goed. ' + (ronde.goed >= 5 ?
      'Je beheerst deze oefenronde.' : 'Probeer de ronde nog eens of bekijk het voorbeeld in Uitleg.'), 'onthuld'),
      knop('Terug naar het leerpad', () => { ronde = null; oefenen(true); }, true));
    beeld(['Kies', 'Oefen', 'Kijk terug'], [2], 'Gebruik je resultaat om je volgende oefenronde te kiezen.');
  } else {
    const [id, vraag, opties, juist, feedback] = ronde.vragen[ronde.i];
    const strategie = strategieën.find(s => s.id === id);
    const hints = ['Zelfstandig', 'Minder hulp', 'Met hulp'];
    vak.append(p(hints[ronde.hulp] + ' · ' + ronde.goed + ' goed'));
    const form = maak('form', '');
    const groep = maak('fieldset', '');
    groep.append(maak('legend', vraag));
    opties.forEach((t, n) => {
      const label = maak('label', '', 'antwoordoptie');
      const input = maak('input', '');
      Object.assign(input, { name: 'keuze', type: 'radio', value: n, required: true,
        checked: String(n) === ronde.gekozen, disabled: !!ronde.feedback });
      input.onchange = () => ronde.gekozen = input.value;
      label.append(input, document.createTextNode(t));
      groep.append(label);
    });
    form.append(groep);
    if (ronde.hulp === 2 || ronde.hint) form.append(p(strategie.kort, 'hand'));
    if (ronde.feedback) {
      const bericht = p(ronde.feedback + ' ' + feedback, 'onthuld');
      bericht.setAttribute('role', 'status');
      form.append(bericht, knop(ronde.i === 5 ? 'Bekijk je resultaat' : 'Volgende vraag', () => {
        ronde.i++;
        Object.assign(ronde, { gekozen: '', hint: false, feedback: '' });
        if (ronde.i === 6) {
          resultaten[ronde.n] = Math.max(resultaten[ronde.n] || 0, ronde.goed);
          try { localStorage.setItem(opslag, JSON.stringify(resultaten)); } catch { /* Werkt zonder opslag. */ }
        }
        oefenen(true);
      }, true));
    } else {
      const controle = maak('button', 'Controleer', 'btn');
      controle.type = 'submit';
      form.append(controle);
      if (ronde.hulp === 1 && !ronde.hint) form.append(knop('Hint', () => { ronde.hint = true; oefenen(true); }));
    }
    form.onsubmit = e => {
      e.preventDefault();
      if (ronde.gekozen === '' || ronde.feedback) return;
      const goed = +ronde.gekozen === juist;
      ronde.feedback = goed ? '✓ Goed.' : '✗ Kijk naar de aanpak.';
      if (goed) {
        ronde.goed++;
        ronde.reeks++;
        if (ronde.hulp && ronde.reeks >= (ronde.hulp === 2 ? 2 : 3)) {
          ronde.hulp--;
          ronde.reeks = 0;
        }
      } else {
        ronde.reeks = 0;
        ronde.hulp = Math.min(2, ronde.hulp + 1);
      }
      oefenen();
      vak.querySelector('form button').focus();
    };
    vak.append(form, knop('Stoppen', () => { ronde = null; oefenen(true); }));
    beeld(['Kies', 'Oefen', 'Kijk terug'], [1], 'Vraag ' + (ronde.i + 1) + ' van 6.');
  }
  if (focus) kop.focus();
}
function naar(tab) {
  stand = tab.getAttribute('aria-controls');
  tabs.forEach(b => {
    b.setAttribute('aria-selected', String(b === tab));
    b.tabIndex = b === tab ? 0 : -1;
    $('#' + b.getAttribute('aria-controls')).hidden = b !== tab;
  });
  if (stand === 'vrij') demo();
  else if (stand === 'uitleg') uitleg();
  else oefenen();
}
strategieën.forEach(s => kiezen.add(new Option(s.naam, s.id)));
const gekozen = new URLSearchParams(location.search).get('strategie');
if (strategieën.some(s => s.id === gekozen)) kiezen.value = gekozen;
kiezen.onchange = () => { uitlegStap = 0; demo(); };
tabs.forEach((b, i) => {
  b.onclick = () => naar(b);
  b.onkeydown = e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const nieuw = tabs[e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 :
      (i + tabs.length + (e.key === 'ArrowLeft' ? -1 : 1)) % tabs.length];
    naar(nieuw);
    nieuw.focus();
  };
});
demo();
