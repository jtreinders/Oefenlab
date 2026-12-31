import {$, mount, field, option, range, head, controls, button, insidePolygon} from '../lab.js';
import {NIVEAUS, JAREN, NAMEN, blok, BLOKNAAM, RAKETTEN, bereik, VAST, VLIEGTUIGEN, luchtbrug, stemming, NODIG, CRISIS, KLEURLAND, PENNEN, KLEURTIP, kleurGoed} from './kern.js';
import {paint, caption, duur, kaartVan, alsFotoKlaar} from './beelden.js';
import {landen} from './landen.js';
import {lessons, levels, delen} from './oefenen.js';
import {HULP} from './uitleghulp.js';

const nl = new Intl.NumberFormat('nl-NL').format;
const ONDERDELEN = [['kaart', 'Europa per jaar'], ['kleur', 'Kleur zelf de kaart'], ['luchtbrug', 'De luchtbrug naar Berlijn'], ['raketten', 'Raketten bij Cuba en Turkije'], ['crisis', 'Dertien dagen: wat doe jij?'], ['raad', 'Stemmen in de Veiligheidsraad']];
const KIESBAAR = Object.entries(NAMEN).sort((a, b) => a[1].localeCompare(b[1], 'nl'));
const STEM = {voor: 'voor', onthouding: 'stemt niet mee', tegen: 'tegen'};

const explore = `<section class="card">
  <div class="pick"><label class="picklabel" for="ko-onderdeel">Kies wat je wilt onderzoeken</label><div class="pickrow"><select id="ko-onderdeel" name="beeld">${ONDERDELEN.map(([id, naam]) => option(id, naam)).join('')}</select></div></div>
  <div data-voor="kaart">
    ${head('Europa per jaar', 'Uitleg over de kaart', 'De kaart laat zien hoe het aan het eind van dat jaar was. Klik op een land in de kaart, of kies het in de lijst.')}
    <p>Ga van 1945 naar 1991. Wanneer verandert de kaart het meest?</p>
    ${range('stap', 'Jaar', 0, JAREN.length - 1)}
    ${controls(button('jaar-terug', '← Vorige') + button('jaar-verder', 'Volgende →', true) + '<button class="btn sec" type="button" data-action="jaren" data-play="jaren" data-label="Speel de jaren af">Speel de jaren af</button>')}
    ${field('land', 'Kies een land', option('', 'Geen land') + KIESBAAR.map(([id, naam]) => option(id, naam)).join(''))}
    <p class="perspectief" data-uit="land" role="status"></p>
    <label class="choice fact-choice"><input type="checkbox" name="gordijn"> <span>Laat het IJzeren Gordijn zien</span></label>
  </div>
  <div data-voor="kleur" hidden>
    ${head('Kleur de kaart van 1955', 'Uitleg over het kleuren', 'Alleen de landen met een vraagteken doen mee. Werk je met het toetsenbord? Kies dan een land in de lijst en druk op Kleur dit land.')}
    <p>Bij welk blok hoorde elk land in 1955? Kies een blok en klik daarna de landen op de kaart aan.</p>
    ${field('pen', 'Ik kleur nu', Object.entries(PENNEN).map(([id, naam]) => option(id, naam)).join(''))}
    ${field('kleurland', 'Of kies een land', option('', 'Kies een land') + [...KLEURLAND].sort((a, b) => NAMEN[a].localeCompare(NAMEN[b], 'nl')).map(id => option(id, NAMEN[id])).join(''))}
    ${controls(button('kleur', 'Kleur dit land') + button('nakijken', 'Controleer', true) + button('wis', 'Opnieuw'))}
    <div class="perspectief" data-uit="kleur" role="status"></div>
  </div>
  <div data-voor="luchtbrug" hidden>
    ${head('De luchtbrug', 'Uitleg over de luchtbrug', 'Eén ton is 1.000 kilo. In de zomer van 1948 had West-Berlijn ongeveer 4.500 ton per dag nodig, vooral kolen en eten.')}
    <p>West-Berlijn is afgesloten. Zorg dat er elke dag ${nl(NODIG)} ton aankomt. Voorspel eerst: hoeveel vluchten heb je nodig?</p>
    ${field('soort', 'Vliegtuig', Object.entries(VLIEGTUIGEN).map(([id, x]) => option(id, `${x.naam}, ${nl(x.ton)} ton per vlucht`)).join(''))}
    ${range('vluchten', 'Vluchten per dag', 50, 1400, 50)}
    <dl class="metingen"><div><dt>Komt aan</dt><dd data-uit="ton"></dd></div><div><dt>Eén vlucht elke</dt><dd data-uit="tijd"></dd></div></dl>
    <p class="perspectief" data-uit="brug" role="status"></p>
  </div>
  <div data-voor="raketten" hidden>
    ${head('Raketten vlakbij', 'Uitleg over de raketten', 'De streeplijn laat zien hoe ver een raket ongeveer kwam. De afstanden zijn berekend over de bolle aarde en afgerond.')}
    <p>Voorspel eerst: welke steden liggen binnen bereik? Vergelijk daarna Cuba met Turkije.</p>
    ${field('raket', 'Kies een raket', Object.entries(RAKETTEN).map(([id, r]) => option(id, `${r.naam} (van ${r.land})`)).join(''))}
    <table class="gegevens"><thead><tr><th scope="col">Stad</th><th scope="col">Afstand</th><th scope="col">Bereikbaar?</th></tr></thead><tbody data-uit="steden"></tbody></table>
  </div>
  <div data-voor="crisis" hidden>
    ${head('Jij bent president Kennedy', 'Uitleg over de dertien dagen', 'Je neemt vier besluiten. Na elk besluit lees je een mogelijk gevolg en wat Kennedy echt deed. Hoe het met een andere keuze was gegaan, weet niemand zeker.')}
    <div data-uit="crisis" role="status"></div>
  </div>
  <div data-voor="raad" hidden>
    ${head('Jij bepaalt de stemmen', 'Uitleg over de Veiligheidsraad', 'De raad heeft sinds 1966 vijftien leden. Een plan heeft negen stemmen nodig. Een vast lid dat tegen stemt, spreekt een veto uit.')}
    <p>Zorg eerst dat een plan doorgaat. Houd het daarna tegen met één stem.</p>
    <div class="velden">${VAST.map(([id, naam]) => field(id, naam, Object.entries(STEM).map(([w, t]) => option(w, t)).join(''))).join('')}</div>
    ${range('andere', 'Hoeveel van de tien andere leden stemmen voor?', 0, 10)}
    <p class="perspectief" data-uit="raad" role="status"></p>
  </div>
</section>`;

function restore(oud) {
  const kies = (w, lijst, anders) => lijst.includes(w) ? w : anders, getal = (w, min, max, anders) => Number.isFinite(w) && w >= min && w <= max ? w : anders;
  const stap = Math.round(getal(oud.stap, 0, JAREN.length - 1, 0));
  return {level: oud.level, beeld: kies(oud.beeld, ONDERDELEN.map(o => o[0]), 'kaart'), stap, jaar: JAREN[stap].jaar, gordijn: Boolean(oud.gordijn), land: NAMEN[oud.land] ? oud.land : '',
    soort: kies(oud.soort, Object.keys(VLIEGTUIGEN), 'c47'), vluchten: getal(oud.vluchten, 50, 1400, 200), raket: kies(oud.raket, Object.keys(RAKETTEN), 'r12'),
    vast: Object.fromEntries(VAST.map(([id]) => [id, kies(oud.vast?.[id], Object.keys(STEM), 'voor')])), andere: getal(oud.andere, 0, 10, 3),
    pen: kies(oud.pen, Object.keys(PENNEN), 'navo'), kleurland: '', kleuring: Object.fromEntries(Object.entries(oud.kleuring ?? {}).filter(([k, w]) => KLEURLAND.includes(k) && PENNEN[w])), nagekeken: false,
    keuzes: (Array.isArray(oud.keuzes) ? oud.keuzes : []).slice(0, CRISIS.length).filter(j => [0, 1, 2].includes(j)), uitkomst: false};
}

function overLand(s) {
  if (!s.land) return 'Kies een land. Dan lees je bij welk blok het hoorde.';
  if (s.land === 'ddr' && s.jaar >= 1990) return `<strong>DDR, ${s.jaar}:</strong> dit land bestaat niet meer. Het hoort nu bij Duitsland, en Duitsland hoort bij de NAVO.`;
  const naam = ['brd', 'ddr'].includes(s.land) && s.jaar < 1949 ? (s.land === 'brd' ? 'West-Duitsland' : 'Oost-Duitsland') : s.land === 'brd' && s.jaar >= 1990 ? 'Duitsland' : NAMEN[s.land];
  const bezet = ['brd', 'ddr'].includes(s.land) && s.jaar < 1949 || s.land === 'at' && s.jaar < 1955 ? ' Het land is nog bezet door de winnaars van de oorlog.' : '';
  const b = blok(s.land, s.jaar), zin = {navo: 'lid van de NAVO', pact: 'lid van het Warschaupact', west: 'hoort bij het Westen, maar is nog geen lid van de NAVO', oost: 'onder invloed van de Sovjet-Unie', eigen: 'communistisch, maar volgt Moskou niet', geen: 'hoort niet bij een blok'}[b] ?? BLOKNAAM[b];
  return `<strong>${naam}, ${s.jaar}:</strong> ${zin}.${bezet}`;
}

function overKleur(s) {
  const n = KLEURLAND.filter(k => s.kleuring[k]).length;
  if (!s.nagekeken) return `<p>${s.kleurland && s.kleuring[s.kleurland] ? `<strong>${NAMEN[s.kleurland]}:</strong> ${PENNEN[s.kleuring[s.kleurland]]}. ` : ''}Je hebt ${n} van de ${KLEURLAND.length} landen gekleurd.</p>`;
  const fout = KLEURLAND.filter(k => s.kleuring[k] && s.kleuring[k] !== kleurGoed(k)), goed = n - fout.length;
  return `<p><strong>${goed} van de ${KLEURLAND.length} goed.</strong> ${goed === KLEURLAND.length ? 'De hele kaart klopt. Zie je de lijn tussen oost en west?' : n < KLEURLAND.length ? `Er zijn nog ${KLEURLAND.length - n} landen zonder kleur.` : ''}</p>${fout.length ? `<ul>${fout.map(k => `<li>✗ ${KLEURTIP[k]}</li>`).join('')}</ul>` : ''}`;
}
function overCrisis(s) {
  const n = s.keuzes.length, i = s.uitkomst ? n - 1 : n, b = CRISIS[i], opnieuw = '<button class="btn sec" type="button" data-action="crisis-opnieuw">Opnieuw</button>';
  if (!b) return `<p><strong>De crisis is voorbij.</strong> Bij ${s.keuzes.filter((j, k) => CRISIS[k].opties[j].echt).length} van de ${CRISIS.length} besluiten koos je hetzelfde als Kennedy.</p><ul>${CRISIS.map((x, k) => `<li><strong>${x.d}:</strong> ${x.opties[s.keuzes[k]].t}</li>`).join('')}</ul><p>Na de crisis kwam er een directe verbinding tussen Moskou en Washington. Zo konden de leiders elkaar sneller bereiken.</p><div class="actions">${opnieuw}</div>`;
  const kop = `<p class="small">Besluit ${i + 1} van ${CRISIS.length} · ${b.d} 1962</p>`;
  if (!s.uitkomst) return `${kop}<p><strong>${b.vraag}</strong></p><div class="choices">${b.opties.map((o, j) => `<button class="choice" type="button" data-action="crisis-kies" data-j="${j}">${o.t}</button>`).join('')}</div>`;
  const o = b.opties[s.keuzes[i]];
  return `${kop}<p>Jij koos: <strong>${o.t}</strong></p><div class="fb info"><strong>Gevolg.</strong> ${o.g}</div><div class="fb ${o.echt ? 'good' : 'hint'}" style="margin-top:8px"><strong>In het echt.</strong> ${b.echt}</div><div class="actions" style="margin-top:12px"><button class="btn" type="button" data-action="crisis-verder">${n < CRISIS.length ? 'Volgende besluit' : 'Bekijk het overzicht'}</button>${opnieuw}</div>`;
}

function sync(panel, s, api) {
  s.dag = s.uitkomst ? CRISIS[s.keuzes.length - 1].na : CRISIS[s.keuzes.length]?.dag ?? 28;
  s.jaar = JAREN[s.stap].jaar; s.licht = s.land && !(s.land === 'ddr' && s.jaar >= 1990) ? [s.land] : [];
  for (const blokje of panel.querySelectorAll('[data-voor]')) blokje.hidden = blokje.dataset.voor !== s.beeld;
  for (const naam of ['beeld', 'stap', 'land', 'soort', 'vluchten', 'raket', 'andere', 'pen', 'kleurland']) panel.querySelector(`[name=${naam}]`).value = s[naam];
  for (const [id] of VAST) panel.querySelector(`[name=${id}]`).value = s.vast[id];
  panel.querySelector('[name=gordijn]').checked = s.gordijn;
  const zet = (naam, html) => { const v = $(`[data-uit=${naam}]`, panel); if (v.innerHTML !== html) v.innerHTML = html; }, waarde = (naam, t) => { $(`[data-value=${naam}]`, panel).textContent = t; };
  waarde('stap', s.jaar); waarde('vluchten', nl(s.vluchten)); waarde('andere', s.andere);
  $('[name=stap]', panel).setAttribute('aria-valuetext', String(s.jaar));
  $('[data-action=jaar-terug]', panel).disabled = s.stap === 0; $('[data-action=jaar-verder]', panel).disabled = s.stap === JAREN.length - 1;
  zet('land', overLand(s)); zet('kleur', overKleur(s)); zet('crisis', overCrisis(s));
  $('[data-action=kleur]', panel).disabled = !s.kleurland;
  const u = luchtbrug(s.vluchten, s.soort), min = u.seconden / 60;
  zet('ton', `${nl(u.ton)} ton`); zet('tijd', min >= 1.95 ? `${nl(Math.round(min))} minuten` : `${u.seconden} seconden`);
  zet('brug', u.genoeg ? `<strong>Genoeg.</strong> De stad kan leven. Op de drukste dag, 16 april 1949, landden er bijna 1.400 vliegtuigen.` : `<strong>Te weinig.</strong> Er is nog ${nl(NODIG - u.ton)} ton nodig. Neem meer vluchten of een groter vliegtuig.`);
  zet('steden', bereik(s.raket).map(b => `<tr><th scope="row">${b.naam}</th><td>${nl(b.km)} km</td><td>${b.raak ? 'ja' : 'nee'}</td></tr>`).join(''));
  const r = stemming(s.vast, s.andere);
  zet('raad', r.aangenomen ? `<strong>Het plan gaat door.</strong> ${r.voor} stemmen voor en geen veto.` : r.veto.length ? `<strong>Het plan gaat niet door.</strong> Er is een veto van: ${r.veto.join(', ')}.${r.voor >= 9 ? ` Ook al zijn er ${r.voor} stemmen voor.` : ''}` : `<strong>Het plan gaat niet door.</strong> Er zijn ${r.voor} stemmen voor. Dat is te weinig.`);
}

function bind(panel, api) {
  const s = api.free;
  const kleurIn = (land, klik) => { const P = Object.keys(PENNEN), nu = s.kleuring[land];   // nog een keer klikken: volgend blok
    s.kleuring[land] = klik && land === s.kleurland && nu ? P[(P.indexOf(nu) + 1) % P.length] : s.pen; s.kleurland = land; s.nagekeken = false; api.refresh(); };
  const naarStap = stap => { s.stap = Math.max(0, Math.min(JAREN.length - 1, stap)); api.refresh(); };
  const wijzig = ({target}) => {
    if (!target.name) return;
    api.stop();
    if (target.name === 'gordijn') s.gordijn = target.checked;
    else if (['stap', 'vluchten', 'andere'].includes(target.name)) s[target.name] = +target.value;
    else if (target.name in s.vast) s.vast[target.name] = target.value;
    else s[target.name] = target.value;
    api.refresh();
  };
  panel.addEventListener('change', e => { if (e.target.type !== 'range') wijzig(e); });
  panel.addEventListener('input', e => { if (e.target.type === 'range') wijzig(e); });
  panel.addEventListener('click', e => {
    const knop = e.target.closest('button'), actie = knop?.dataset.action;
    if (actie === 'kleur' && s.kleurland) kleurIn(s.kleurland);
    if (actie === 'nakijken') { s.nagekeken = true; s.kleurland = ''; api.refresh(); }
    if (actie === 'wis') { s.kleuring = {}; s.nagekeken = false; s.kleurland = ''; api.refresh(); }
    if (actie?.startsWith('crisis-')) {
      if (actie === 'crisis-kies') { s.keuzes = [...s.keuzes, +knop.dataset.j]; s.uitkomst = true; }
      if (actie === 'crisis-verder') s.uitkomst = false;
      if (actie === 'crisis-opnieuw') { s.keuzes = []; s.uitkomst = false; }
      api.refresh(); panel.querySelector('[data-uit=crisis] button')?.focus();
    }
    if (actie === 'jaar-terug' || actie === 'jaar-verder') { api.stop(); naarStap(s.stap + (actie === 'jaar-verder' ? 1 : -1)); }
    if (actie === 'jaren') {
      if (api.playing !== 'jaren' && s.stap === JAREN.length - 1) naarStap(0);
      api.sequence('jaren', 3500, () => { naarStap(s.stap + 1); if (s.stap === JAREN.length - 1) api.stop(); });
    }
  });
  api.canvas.addEventListener('click', e => {
    if (api.mode !== 'vrij' || !['kaart', 'kleur'].includes(s.beeld)) return;
    const r = api.canvas.getBoundingClientRect(), m = Math.min(r.width / 780, r.height / 438), x = (e.clientX - r.left - (r.width - 780 * m) / 2) / m, y = (e.clientY - r.top - (r.height - 438 * m) / 2) / m;
    const p = kaartVan(api.canvas, s).invert([x, y]), land = Object.keys(landen).find(k => landen[k].some(v => insidePolygon(p, v[0])));
    if (s.beeld === 'kleur') { if (KLEURLAND.includes(land)) kleurIn(land, true); return; }
    if (land && NAMEN[land]) { s.land = land; api.refresh(); }
  });
  $('#beeldknoppen').innerHTML = '<button class="chipbtn" type="button" id="speel" data-play="scene" data-label="Speel het beeld af">Speel het beeld af</button>';
  $('#speel').addEventListener('click', () => api.animate('scene'));
  alsFotoKlaar(() => { if (!api.playing) api.repaint(); });
}

function teken(ctx, state, fase, api) {
  const d = duur(state);
  $('#speel').hidden = !d || api.reduced;
  paint(ctx, state, fase);
  if (fase !== undefined && fase >= d) queueMicrotask(() => { if (api.playing === 'scene') api.stop(false); });
}

$('#bronnen').innerHTML = `<p><strong>Leerdoelen</strong> (syllabus geschiedenis en staatsinrichting vmbo 2027). Basis: ontstaan en verloop van de Koude Oorlog, invloedssferen, Marshallplan, blokkade van Berlijn, BRD en DDR, NAVO en Warschaupact, kernwapens als afschrikking, de Muur, de Cubacrisis, de VN en het einde. Kader: ook containment, ideologie, de Hongaarse opstand, glasnost en perestrojka en de samenstelling van de Veiligheidsraad. Gl/tl: ook de Praagse Lente. Kies het niveau bovenaan.</p>
  <p><strong>Lesidee.</strong> Laat de klas in <em>Vrij proberen</em> eerst voorspellen welke steden binnen bereik van de raketten op Cuba liggen. Vergelijk daarna met de Amerikaanse raketten in Turkije.</p>
  <p><strong>Zelf doen.</strong> Bij <em>Kleur zelf de kaart</em> zet de leerling zestien landen van 1955 in het goede blok. Bij <em>Dertien dagen</em> kiest hij zelf als president Kennedy en leest daarna wat er echt gebeurde (bron: <a class="bron" href="https://history.state.gov/milestones/1961-1968/cuban-missile-crisis">Office of the Historian</a>). De gevolgen van andere keuzes zijn een inschatting: bespreek dat met de klas.</p>
  <p><strong>De kaart.</strong> Elke kaart toont de toestand aan het eind van dat jaar. De grenzen zijn die van Natural Earth, met de grens tussen BRD en DDR uit de huidige deelstaten. Kleine grenswijzigingen (Triëst, Saarland) staan er niet op. Turkije en Griekenland staan vóór 1952 bij het Westen, omdat Amerika ze steunde. Albanië deed vanaf 1961 niet meer mee met het Warschaupact en stapte er in 1968 uit; op de kaart verandert het in 1968. Frankrijk verliet in 1966 de militaire leiding van de NAVO, maar bleef lid. Joegoslavië en Tsjechoslowakije zijn in 1991 nog als één land getekend.</p>
  <p><strong>De getallen.</strong> Luchtbrug: 4.500 ton per dag was het doel in de zomer van 1948; een C-47 nam ongeveer 2,5 ton mee en een C-54 ongeveer 10 ton. Er vlogen ook Britse toestellen; die zitten niet in het model. Raketten: ongeveer 2.000 km (R-12), 4.500 km (R-14, nooit aangekomen) en 2.400 km (Jupiter). Aantallen kernwapens zijn schattingen. Doden bij de Muur: ten minste 140 volgens de Stiftung Berliner Mauer. De regels van de Veiligheidsraad zijn die van na 1965; daarvoor waren er elf leden en zeven stemmen nodig. Tot 1971 zat de regering op Taiwan op de stoel van China.</p>
  <p><strong>Gevoelig onderwerp.</strong> Het lab toont geen slachtoffers in beeld. Er kunnen leerlingen in de klas zitten met familie uit landen die hier voorkomen, of met eigen ervaring met oorlog en vluchten.</p>
  <p><strong>Bronnen.</strong> <a class="bron" href="https://www.alliiertenmuseum.de/">Alliiertenmuseum Berlijn</a>, <a class="bron" href="https://www.stiftung-berliner-mauer.de/">Stiftung Berliner Mauer</a>, <a class="bron" href="https://www.nato.int/">NAVO</a>, <a class="bron" href="https://www.un.org/securitycouncil/">Veiligheidsraad van de VN</a>, <a class="bron" href="https://ourworldindata.org/nuclear-weapons">Our World in Data, kernwapens</a> (Federation of American Scientists). Laat een vakdocent de inhoud nakijken voordat <em>In ontwikkeling</em> eraf gaat.</p>
  <p><strong>Foto’s.</strong> Fortepan (Hongaars fotoarchief, CC BY-SA 3.0; de bijgesneden versies vallen onder dezelfde licentie): Faragó György, Juricza Tibor, Bor Ambrus, Nagy Gyula, Sattler Katalin, Szebeni András en BL. U.S. National Archives (publiek domein): Berlijn 1989, het INF-verdrag en de luchtfoto van Cuba. Alle foto’s zijn verkleind en de meeste zijn bijgesneden. Per foto staan maker, licentie en vindplaats in <a class="bron" href="./beeld/bronnen.csv">bronnen.csv</a>.</p>
  <p><strong>Kaartgegevens.</strong> <a class="bron" href="https://www.naturalearthdata.com/">Natural Earth</a> (publiek domein). <a class="bron" href="../kaartdata-licentie.txt">Licentie en herkomst</a>.</p>`;

const BEGRIPPEN = [['Supermacht', 'een land met heel veel macht in de wereld'], ['Satellietstaat', 'een land dat doet wat een machtig land wil'], ['IJzeren Gordijn', 'de gesloten grens tussen Oost- en West-Europa'], ['Containmentpolitiek', 'Amerikaanse politiek: het communisme niet verder laten groeien', 'kader'],
  ['Afschrikking', 'niemand valt aan, uit angst voor een tegenaanval'], ['Wapenwedloop', 'landen willen steeds meer wapens hebben dan de ander'], ['Vetorecht', 'het recht om een plan met één stem tegen te houden'], ['Glasnost en perestrojka', 'openheid en hervorming in de Sovjet-Unie', 'kader'], ['Praagse Lente', 'periode van meer vrijheid in Tsjechoslowakije in 1968', 'gt']];
const reference = n => { const r = NIVEAUS.map(x => x.id); return `<details class="card uitklap"><summary>Begrippen op een rij</summary><dl>${BEGRIPPEN.filter(b => r.indexOf(n) >= r.indexOf(b[2] ?? 'basis')).map(([w, t]) => `<dt><strong>${w}</strong></dt><dd>${t}</dd>`).join('')}</dl></details>`; };

mount({niveaus: NIVEAUS, delen, hulp: HULP, restore, paint: teken, caption, explore, sync, bind, lessons, levels, reference, project: s => kaartVan($('#beeld'), s)});
