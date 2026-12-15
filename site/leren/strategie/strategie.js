import { strategieën, opgaven } from './inhoud.js';

const $ = s => document.querySelector(s);
const proef = $('#proef');
const kiezen = $('#strategie');
const tabs = [...document.querySelectorAll('[role=tab]')];
const opslag = 'leerstrategieën-voortgang';
/* Elke ronde vier andere woorden uit een pool van veertig (#1447), plus vier lokwoorden. */
const WOORDEN = ['kompas', 'riet', 'sleutel', 'schelp', 'kaart', 'veer', 'fles', 'touw', 'lantaarn', 'anker',
  'bezem', 'kaars', 'emmer', 'hamer', 'ladder', 'spiegel', 'trommel', 'vlieger', 'wortel', 'zadel',
  'mand', 'kussen', 'paraplu', 'rugzak', 'schaar', 'tent', 'fluit', 'ketting', 'boek', 'lepel',
  'wolk', 'paddenstoel', 'dennenappel', 'viool', 'robot', 'raket', 'trui', 'kist', 'horloge', 'eikel'];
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
  ophalen: { fase: 0, tekst: '', gekozen: new Set(), woorden: [], opties: [] },
  spreiden: { dagen: new Set([0]) }, afwisselen: { mix: false, antwoorden: {} },
  zelfuitleg: { tekst: '', open: false, punten: new Set() },
  conceptmap: { waarden: ['', ''], open: false, tekening: 0, vergelijken: false, gekozen: [new Set(), new Set(), new Set()] }, voorbeeld: { stap: 0, tekst: '', open: false },
  fouten: { fout: '', tekst: '', open: false },
  dualcoding: { kring: 0, labels: ['', '', '', ''], open: false },
  concreet: { idee: 0, keuze: '', tekst: '', open: false }
};
const KRINGLOPEN = [
  { naam: 'De waterkringloop', van: ['zee', 'wolk', 'land', 'rivier'], stappen: ['verdampen', 'neerslag', 'afstromen', 'uitmonden'],
    tekst: 'Water uit de zee verdampt en vormt wolken. Uit de wolken valt neerslag op het land. Het water stroomt af naar een rivier. De rivier mondt uit in de zee.' },
  { naam: 'Kringloop van koolstof', van: ['lucht (CO₂)', 'plant', 'dier', 'bodem'], stappen: ['fotosynthese', 'eten', 'sterven', 'afbreken'],
    tekst: 'Een plant neemt CO₂ uit de lucht op bij de fotosynthese. Een dier eet de plant. Een dier sterft en komt in de bodem. Bacteriën breken de resten af; daarbij komt CO₂ in de lucht.' }
];
const IDEEEN = [
  { idee: 'Warmere deeltjes bewegen sneller.', voorbeelden: [
    ['Suiker lost sneller op in warme thee dan in koude thee.', true, 'De deeltjes in warme thee bewegen sneller en botsen vaker tegen de suiker.'],
    ['Een warme trui voelt zacht aan.', false, 'Zacht zegt iets over de stof van de trui, niet over bewegende deeltjes.'],
    ['De zon is geel.', false, 'Kleur zegt niets over hoe snel deeltjes bewegen.']] },
  { idee: 'Als iets schaars is, stijgt de prijs.', voorbeelden: [
    ['Een brood kost in de supermarkt ongeveer drie euro.', false, 'Een prijs alleen laat niet zien dat schaarste de prijs verandert.'],
    ['Concertkaartjes van een populaire band worden doorverkocht voor veel meer geld.', true, 'Er zijn weinig kaartjes en veel kopers, dus de prijs stijgt.'],
    ['Een winkel heeft veel soorten appels.', false, 'Veel aanbod is juist het omgekeerde van schaarste.']] },
  { idee: 'Een metafoor vergelijkt zonder het woord "als".', voorbeelden: [
    ['Ze is zo snel als de wind.', false, 'Hier staat het woord "als": dat is een vergelijking, geen metafoor.'],
    ['Ze rent heel hard.', false, 'Hier wordt niets vergeleken.'],
    ['Ze is een raket op de 100 meter.', true, 'Ze wordt een raket genoemd, zonder "als": dat is een metafoor.']] }
];
/* Kringloop als schema: vier plekken in een kring en vier genummerde pijlen. Woorden bij de pijlen. */
function kringSVG(k, labels) {
  const NS = 'http://www.w3.org/2000/svg', el = document.createElementNS(NS, 'svg');
  const P = [[160, 40], [290, 140], [160, 240], [30, 140]];
  el.setAttribute('viewBox', '-30 0 380 280'); el.setAttribute('class', 'kring'); el.setAttribute('role', 'img');
  el.setAttribute('aria-label', k.naam + ' als schema: ' + k.van.map((v, i) => v + ' → ' + (labels[i] || 'pijl ' + (i + 1)) + ' → ' + k.van[(i + 1) % 4]).join('; '));
  let h = '<defs><marker id="kpijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#374151"/></marker></defs>';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  for (let i = 0; i < 4; i++) {
    const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const a = [x1 + dx / L * 42, y1 + dy / L * 30], b = [x2 - dx / L * 42, y2 - dy / L * 30];
    const ox = (mx - 160) * 0.35, oy = (my - 140) * 0.35;
    h += `<path d="M${a[0]},${a[1]} Q${mx + ox},${my + oy} ${b[0]},${b[1]}" fill="none" stroke="#374151" stroke-width="2.5" marker-end="url(#kpijl)"/>`;
    h += `<text x="${mx + ox * 1.9}" y="${my + oy * 1.9 + 5}" text-anchor="middle" class="kring-label">${labels[i] ? esc(labels[i]) : '(' + (i + 1) + ')'}</text>`;
  }
  P.forEach(([x, y], i) => { h += `<rect x="${x - 44}" y="${y - 17}" width="88" height="34" rx="17" class="kring-plek"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="kring-tekst">${esc(k.van[i])}</text>`; });
  el.innerHTML = h;
  return el;
}
const stappen = ['Bekijk', 'Dek af', 'Haal op', 'Vergelijk'];
function nieuweWoorden(st) {
  const vorige = new Set(st.woorden);
  const vrij = schud(WOORDEN.filter(w => !vorige.has(w)));
  st.woorden = vrij.slice(0, 4);
  st.opties = schud([...st.woorden, ...vrij.slice(4, 8)]);
}
nieuweWoorden(staten.ophalen);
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
/* Per strategie hoe sterk het bewijs is, met de bron (zie Voor de docent). */
function bewijsregel(s) {
  const e = maak('p', '', 'bewijs small');
  e.append(maak('b', 'Bewijs: ' + s.bewijs.niveau + '. '), document.createTextNode(s.bewijs.tekst + ' (' + s.bewijs.bron + ')'));
  return e;
}
function demo() {
  const s = keus();
  const st = staten[s.id];
  const kop = maak('h2', s.naam);
  kop.tabIndex = -1;
  proef.replaceChildren(kop, p(s.kort), bewijsregel(s));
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
      proef.append(p(st.woorden.join(' · '), 'onthuld'));
      actie('Dek de woorden af', () => st.fase++);
    } else if (st.fase === 1) {
      proef.append(invoer('Welke woorden weet je nog?', st.tekst, s => st.tekst = s, true));
      actie('Ga naar herkennen', () => st.fase++);
    } else if (st.fase === 2) {
      proef.append(p('Vink de vier woorden aan die je eerder zag.'));
      st.opties.forEach(w => proef.append(aanvinken(w, st.gekozen.has(w), aan => wissel(st.gekozen, w, aan))));
      actie('Vergelijk mijn pogingen', () => st.fase++);
    } else {
      const eigen = new Set(st.tekst.toLowerCase().match(/\p{L}+/gu) || []);
      proef.append(p('Oorspronkelijke woorden: ' + st.woorden.join(', ') + '.', 'onthuld'),
        p('Zelf opgehaald: ' + st.woorden.filter(w => eigen.has(w)).length + ' van 4. Herkend: ' +
          st.woorden.filter(w => st.gekozen.has(w)).length + ' van 4, met ' + [...st.gekozen].filter(w => !st.woorden.includes(w)).length + ' extra keuzes.'),
        p('Bij herkennen stonden de opties klaar. Bij ophalen moest je de woorden zelf bedenken.'));
      actie('Begin opnieuw met nieuwe woorden', () => { st.fase = 0; st.tekst = ''; st.gekozen.clear(); nieuweWoorden(st); });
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
  dualcoding(st) {
    const k = KRINGLOPEN[st.kring], af = st.labels.filter((v, i) => v === k.stappen[i]).length;
    beeld([], [], '', false);
    $('#beeld').replaceChildren(kringSVG(k, st.open ? k.stappen : st.labels));
    $('#bijschrift').textContent = st.open ? af + ' van ' + k.stappen.length + ' pijlen goed benoemd.' : 'Zet bij elke pijl het woord dat zegt wat er gebeurt.';
    proef.append(select('Kies een kringloop', KRINGLOPEN.map(x => x.naam), k.naam, naam => {
      st.kring = Math.max(0, KRINGLOPEN.findIndex(x => x.naam === naam)); st.labels = ['', '', '', '']; st.open = false; demo(); proef.querySelector('select').focus();
    }));
    proef.append(p(k.tekst), p('Het schema rechts heeft vier genummerde pijlen. Kies bij elke pijl het juiste woord. Zo koppel je de woorden aan het beeld.'));
    k.stappen.forEach((_, i) => proef.append(select('Pijl ' + (i + 1) + ' (' + k.van[i] + ' → ' + k.van[(i + 1) % 4] + ')', [...k.stappen].sort(), st.labels[i], v => { st.labels[i] = v; demo(); proef.querySelectorAll('select')[i + 1].focus(); })));
    actie(st.open ? 'Verberg het goede schema' : 'Vergelijk met het goede schema', () => st.open = !st.open);
    if (st.open) proef.append(p(af + ' van 4 goed. Leg het schema nu hardop uit, zonder de tekst. Teken het morgen opnieuw uit je hoofd.', 'onthuld'));
  },
  concreet(st) {
    const k = IDEEEN[st.idee];
    beeld(['Idee', 'Voorbeeld', 'Wat is gelijk?'], [st.keuze === '' ? 0 : st.open ? 2 : 1], 'Een goed voorbeeld laat het idee zien, niet alleen iets dat erop lijkt.');
    proef.append(select('Kies een idee', IDEEEN.map(x => x.idee), k.idee, v => {
      st.idee = Math.max(0, IDEEEN.findIndex(x => x.idee === v)); st.keuze = ''; st.open = false; st.tekst = ''; demo(); proef.querySelector('select').focus();
    }));
    proef.append(select('Welk voorbeeld past echt bij dit idee?', k.voorbeelden.map(v => v[0]), st.keuze, v => { st.keuze = v; st.open = false; demo(); proef.querySelectorAll('select')[1].focus(); }));
    if (st.keuze) {
      const v = k.voorbeelden.find(x => x[0] === st.keuze);
      const fb = p((v[1] ? '✓ Goed. ' : '✗ Niet helemaal. ') + v[2], v[1] ? 'fb good' : 'fb bad');
      fb.setAttribute('role', 'status');
      proef.append(fb);
    }
    proef.append(invoer('Bedenk zelf een tweede voorbeeld uit je eigen leven.', st.tekst, v => st.tekst = v, true));
    actie(st.open ? 'Verberg de check' : 'Check je eigen voorbeeld', () => st.open = !st.open);
    if (st.open) proef.append(p('Wat hebben het goede voorbeeld en jouw voorbeeld gemeen? Schrijf dat in één zin. Die zin is het idee in je eigen woorden.', 'onthuld'));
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
    const b = knop('', () => ga(i));
    b.className = (i < uitlegStap ? 'done' : '') + (i === uitlegStap ? ' on' : '');
    b.setAttribute('aria-label', 'Stap ' + (i + 1));
    if (uitlegStap === i) b.setAttribute('aria-current', 'step');
    voortgang.append(b);
  });
  const kop = maak('h3', 'Stap ' + (uitlegStap + 1) + ' van ' + s.stappen.length);
  kop.tabIndex = -1;
  const vorige = knop('Vorige stap', () => ga(uitlegStap - 1));
  const volgende = knop('Volgende stap', () => ga(uitlegStap + 1), true);
  vorige.disabled = uitlegStap === 0;
  volgende.disabled = uitlegStap === s.stappen.length - 1;
  vak.replaceChildren(maak('h2', 'Stap voor stap'), voorbeeld, bewijsregel(s), voortgang, kop, p(s.stappen[uitlegStap], 'wstep'), vorige, volgende);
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
  ['begin', 'Goed beginnen', 'Ophalen, spreiden en afwisselen', ['ophalen', 'spreiden', 'afwisselen']],
  ['begrijpen', 'Begrijpen en herstellen', 'Zelfuitleg, conceptmaps en fouten', ['zelfuitleg', 'conceptmap', 'fouten']],
  ['beelden', 'Woorden, beelden en voorbeelden', 'Woorden en beeld, concrete voorbeelden en uitgewerkte voorbeelden', ['dualcoding', 'concreet', 'voorbeeld']],
  ['alles', 'Alles door elkaar', 'Kies een strategie die bij de taak past', []]
];
/* Oude voortgang stond onder het nummer van de route (0, 1, 2). */
for (const [oud, nieuw] of [['0', 'begin'], ['1', 'begrijpen'], ['2', 'alles']]) if (resultaten[oud] != null && resultaten[nieuw] == null) { resultaten[nieuw] = resultaten[oud]; delete resultaten[oud]; }
let vorigeVraag = '';
function oefenen(focus = false) {
  const vak = $('#oefenen');
  const kop = maak('h2', ronde ? 'Vraag ' + Math.min(ronde.i + 1, 6) + ' van 6' : 'Leerpad');
  kop.tabIndex = -1;
  vak.replaceChildren(kop);
  if (!ronde) {
    const lijst = maak('ol', '', 'path');
    routes.forEach(([id, titel, omschrijving, ids], n) => {
      const li = maak('li', '');
      const kopje = maak('div', '', 'lvtxt');
      kopje.append(maak('b', titel), p(omschrijving + (resultaten[id] == null ? '' : ' · Beste ronde: ' + resultaten[id] + ' van 6')));
      li.append(maak('span', String(n + 1), 'lvnum'), kopje, knop('Start', () => {
        let vragen;
        if (ids.length) vragen = schud(opgaven.filter(q => ids.includes(q[0]))).slice(0, 6);
        else vragen = schud(schud(strategieën).slice(0, 6).map(s => schud(opgaven.filter(q => q[0] === s.id))[0]));
        /* nooit twee keer achter elkaar dezelfde vraag, ook niet over twee rondes heen */
        if (vragen[0][1] === vorigeVraag) vragen.push(vragen.shift());
        ronde = { id, vragen: vragen.map(([sid, vraag, opties, juist, uitleg]) => { const volg = schud(opties.map((_, k) => k)); return [sid, vraag, volg.map(k => opties[k]), volg.indexOf(juist), uitleg]; }),
          i: 0, goed: 0, hulp: 2, reeks: 0, gekozen: '', hint: false, feedback: '', fout: [], klaar: false };
        oefenen(true);
      }, true));
      lijst.append(li);
    });
    vak.append(lijst);
    beeld(['Kies', 'Oefen', 'Kijk terug'], [0], 'Oefen in rondes van zes vragen. Fout? Dan krijg je een tweede poging.');
  } else if (ronde.i === 6) {
    vak.append(p(ronde.goed + ' van 6 vragen in één keer goed. ' + (ronde.goed >= 5 ?
      'Je beheerst deze oefenronde.' : 'Probeer de ronde nog eens of bekijk het voorbeeld in Uitleg.'), 'onthuld'),
      knop('Terug naar het leerpad', () => { ronde = null; oefenen(true); }, true));
    beeld(['Kies', 'Oefen', 'Kijk terug'], [2], 'Gebruik je resultaat om je volgende oefenronde te kiezen.');
  } else {
    const [id, vraag, opties, juist, feedback] = ronde.vragen[ronde.i];
    const strategie = strategieën.find(s => s.id === id);
    const hints = ['Zelfstandig', 'Minder hulp', 'Met hulp'];
    vak.append(p(hints[ronde.hulp] + ' · ' + ronde.goed + ' in één keer goed'));
    const form = maak('form', '');
    const groep = maak('fieldset', '');
    groep.append(maak('legend', vraag));
    opties.forEach((t, n) => {
      const label = maak('label', '', 'antwoordoptie' + (ronde.fout.includes(n) ? ' fout' : '') + (ronde.klaar && n === juist ? ' goed' : ''));
      const input = maak('input', '');
      Object.assign(input, { name: 'keuze', type: 'radio', value: n, required: true,
        checked: String(n) === ronde.gekozen, disabled: ronde.klaar || ronde.fout.includes(n) });
      input.onchange = () => ronde.gekozen = input.value;
      label.append(input, document.createTextNode(t + (ronde.fout.includes(n) ? ' (✗ niet goed)' : '') + (ronde.klaar && n === juist ? ' (✓ goed)' : '')));
      groep.append(label);
    });
    form.append(groep);
    if (ronde.hulp === 2 || ronde.hint || ronde.fout.length) form.append(p('Strategie: ' + strategie.naam + '. ' + strategie.kort, 'hand'));
    if (ronde.feedback) {
      const bericht = p(ronde.feedback + (ronde.klaar ? ' ' + feedback : ''), ronde.klaar ? 'onthuld' : 'fb bad');
      bericht.setAttribute('role', 'status');
      form.append(bericht);
    }
    if (ronde.klaar) {
      form.append(knop(ronde.i === 5 ? 'Bekijk je resultaat' : 'Volgende vraag', () => {
        vorigeVraag = vraag;
        ronde.i++;
        Object.assign(ronde, { gekozen: '', hint: false, feedback: '', fout: [], klaar: false });
        if (ronde.i === 6) {
          resultaten[ronde.id] = Math.max(resultaten[ronde.id] || 0, ronde.goed);
          try { localStorage.setItem(opslag, JSON.stringify(resultaten)); } catch { /* Werkt zonder opslag. */ }
        }
        oefenen(true);
      }, true));
    } else {
      const controle = maak('button', 'Controleer', 'btn');
      controle.type = 'submit';
      form.append(controle);
      if (ronde.hulp === 1 && !ronde.hint && !ronde.fout.length) form.append(knop('Hint', () => { ronde.hint = true; oefenen(true); }));
    }
    form.onsubmit = e => {
      e.preventDefault();
      if (ronde.gekozen === '' || ronde.klaar) return;
      const keuze = +ronde.gekozen, goed = keuze === juist, eerste = !ronde.fout.length;
      if (goed) {
        ronde.klaar = true;
        ronde.feedback = eerste ? '✓ Goed.' : '✓ Goed, in de tweede poging.';
        if (eerste) {
          ronde.goed++;
          ronde.reeks++;
          if (ronde.hulp && ronde.reeks >= (ronde.hulp === 2 ? 2 : 3)) { ronde.hulp--; ronde.reeks = 0; }
        }
      } else if (eerste) {
        ronde.fout.push(keuze);
        ronde.gekozen = '';
        ronde.feedback = 'Nog niet goed. Lees de strategie hierboven en kies opnieuw.';
        ronde.reeks = 0;
        ronde.hulp = Math.min(2, ronde.hulp + 1);
      } else {
        ronde.fout.push(keuze);
        ronde.klaar = true;
        ronde.feedback = '✗ Ook niet goed. Het goede antwoord: ' + opties[juist] + '.';
      }
      oefenen();
      (vak.querySelector('form input:not(:disabled)') || vak.querySelector('form button')).focus();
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
