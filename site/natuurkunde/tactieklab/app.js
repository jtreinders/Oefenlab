import { $, fmt, metrics, selectField, focusHeading } from '../../lo/sportlab.js';
import {timeline} from '../../lo/sportbeeld.js';
import {sports, formation, position, withScenario, rotate, positionOf, distance, routeScene, sceneAt, evidence} from './model.js';
import {makeField} from './veld.js';
import {modules, scenarios} from './inhoud.js';
import {matchup, opties, shapes, zoneCounts, zoneZin, zoneOf, zoneLayout, rolnamen, drukZetten, drukNiveaus, opstellingsfouten, vastePlekken} from './opstellingen.js';
import {kaarten, drills, legenda} from './kaarten.js';
import {HULP, vulAan} from './uitleghulp.js';
import {vragen, rondes, bordVoor, beoordeel, husselen, correcteZones, correcteSpelers} from './vragen.js';

const {UitlegHulp} = window;
vulAan(kaarten);
const STORE = 'tactieklab_';
const hulpNamen = ['Met hulp', 'Minder hulp', 'Zelfstandig'];
const tabNames = ['vrij', 'uitleg', 'oefen'];
const opslag = {
  lees(key, fallback) { try { return JSON.parse(localStorage.getItem(STORE + key)) ?? fallback; } catch { return fallback; } },
  schrijf(key, value) { try { localStorage.setItem(STORE + key, JSON.stringify(value)); } catch {} }
};

// Linies en driehoeken van een opstelling als speler-id's.
function lijnen(id, shapeName, team, key) {
  const shape = shapes[id][shapeName];
  return (shape?.[key] || []).map(group => group.map(n => team + n));
}

function zoneLijst(counts) {
  const visible = counts.filter(c => c.a || c.b);
  return `<ul class="tactiek-zones">${visible.map(c => `<li class="${c.oordeel}">${zoneZin(c)}</li>`).join('')}</ul>`;
}

function rolAfkorting(roles) {
  return Object.fromEntries(Object.entries(roles).filter(([, r]) => rolnamen[r]));
}

// Tekst bij druk zetten (hockey): wie is het point, welke lijnen zijn dicht en welke is bewust open.
function drukTekst(druk, niveau, toonPoint = true) {
  if (!druk?.point) return '';
  const nr = id => 'speler ' + id.slice(1);
  return `<p class="tactiek-noot"><strong>${drukNiveaus[niveau].naam} door team A.</strong> De stippellijn is de grens waar de druk begint.${toonPoint ?
    ` Point: ${nr(druk.point)} van A. Passlijnen dicht naar ${druk.dicht.map(nr).join(' en ')} van B. Bewust open: ${nr(druk.open)} van B, aan de forehandkant van A. Daar wachten ${druk.val.map(nr).join(' en ')} van A.` : ''}</p>`;
}

// Tekst bij volleybal: klopt de opstelling op het moment van de opslag? Alleen het ontvangende team kan een fout maken.
function foutTekst(fouten, team = 'A', serveert = false) {
  if (serveert) return `<p class="tactiek-noot"><strong>Team ${team} slaat op</strong> en mag overal in het eigen veld staan. Alleen de serveervolgorde telt.</p>`;
  return fouten.length ? `<p class="tactiek-noot"><strong>✗ Opstellingsfout bij team ${team}</strong> (als nu de opslag zou zijn). ${fouten.map(f => f.tekst).join(' ')}</p>` :
    `<p class="tactiek-noot"><strong>✓ Team ${team} staat goed</strong> voor de opslag: geen opstellingsfout.</p>`;
}

function beschrijf(id, actors) {
  const {length: L} = sports[id];
  const team = t => Object.entries(actors).filter(([k]) => k[0] === t)
    .map(([k, p]) => `${k.slice(1)} op ${fmt(t === 'A' ? p.x : L - p.x, 0)} m`).join(', ');
  const a = team('A'), b = team('B');
  return `Afstand van elke speler tot het eigen doel. Team A: ${a || 'geen spelers'}.${b ? ' Team B: ' + b + '.' : ''}`;
}

// ------------------------------------------------------------------ Vrij proberen (tactiekbord)
function connect(viewer, measure, field) {
  field.view.classList.add('tactiek-veld');
  field.view.style.touchAction = 'none';
  const transport = timeline((time, announce) => {
    if (previewing()) current.playTime = time;
    repaint(announce);
  }, {step:.25});
  const tools = document.createElement('div');
  tools.className = 'sport-tools';
  tools.innerHTML = `<div class="sport-actions" role="group" aria-label="Wat toon je op het bord?">
    <button type="button" class="btn sec" id="toon-zones" aria-pressed="true">Overtal per zone</button>
    <button type="button" class="btn sec" id="toon-linies" aria-pressed="false">Linies</button>
    <button type="button" class="btn sec" id="toon-rollen" aria-pressed="true">Rollen</button>
  </div><div class="sport-actions">
    <button type="button" class="btn sec" id="teken-route" aria-pressed="false">Route tekenen</button>
    <button type="button" class="btn sec" id="neem-op" aria-pressed="false">Opname starten</button>
    <button type="button" class="btn sec" id="leg-moment-vast">Moment vastleggen</button>
  </div><div class="sport-actions">
    <button type="button" class="btn sec" id="bewerken">Bewerken</button>
    <button type="button" class="btn sec" id="routes-afspelen">Bekijk routes</button>
    <button type="button" class="btn sec" id="opname-afspelen">Bekijk opname</button>
  </div><p class="sport-caption" id="tactiek-status" role="status"></p>`;
  viewer.append(tools, transport.node);
  const stateBySport = {};
  let id, sport, current, mode, action, controlsSlot, actorSelect, recordClock = 0, routesButton, recordButton, focusReadout;
  const show = {zones:true, linies:false, rollen:true};
  const status = text => $('#tactiek-status').textContent = text;
  const scenario = () => scenarios[id][current.scenario];
  const previewing = () => mode === 'vrij' && current.source !== 'edit';
  const isMatch = () => current.scenario < 0;

  function base(extra) {
    return {routes:{}, selected:'bal', drawing:false, recording:false, frames:[], duration:5, source:'edit', playTime:0, roles:{}, rot:{A:0, B:0}, serveert:'B', druk:null, drukInfo:null, ...extra};
  }
  function buildMatch(nameA, nameB, druk = null) {
    const names = {A: opties(id, 'A'), B: opties(id, 'B')};
    const a = names.A.includes(nameA) ? nameA : names.A[id === 'voetbal' ? 1 : 0] ?? names.A[0];
    const b = names.B.includes(nameB) ? nameB : names.B.find(n => n !== a) || names.B[0];
    let {actors, roles} = matchup(id, a, b), drukInfo = null;
    if (id === 'hockey' && druk) ({actors} = drukInfo = drukZetten(actors, druk));
    return base({scenario:-1, layout:a, tegen:b, actors, roles, druk: drukInfo ? druk : null, drukInfo});
  }
  function build(index, formationName) {
    if (index < 0) return buildMatch(formationName, current?.tegen);
    const setup = scenarios[id][index];
    const layout = formationName || setup.formation || Object.keys(sport.formations)[0];
    return base({scenario:index, layout, actors:withScenario(id, layout, setup.start)});
  }

  const fout = (actors, team) => opstellingsfouten(actors, team, current.rot[team], {serveert: current.serveert === team});

  function pose() {
    if (!previewing()) return current.actors;
    return current.source === 'frames' ? sceneAt(current.frames, transport.time) :
      routeScene(current.actors, current.routes, transport.time / current.duration);
  }

  function repaint(announce = true) {
    if (!id || mode !== 'vrij') return;
    const actors = pose();
    const summary = evidence(actors, current.selected);
    const pass = id !== 'volleybal' && summary.lane != null ? [actors[summary.carrier], actors[current.selected]] : null;
    const counts = zoneCounts(id, actors, current.roles);
    const extra = {
      zones: show.zones ? {counts} : null,
      linies: show.linies && isMatch() ? [...lijnen(id, current.layout, 'A', 'linies'), ...(id === 'basketbal' || id === 'handbal' ? [] : lijnen(id, current.tegen, 'B', 'linies'))] : [],
      rollen: id === 'volleybal' && show.rollen ? rolAfkorting(current.roles) : null
    };
    const drukActief = id === 'hockey' && isMatch() && current.drukInfo && !previewing();
    if (drukActief) {
      extra.lijnen = [{x: current.drukInfo.grens / sport.length, label: drukNiveaus[current.druk].naam}];
      extra.rollen = {[current.drukInfo.point]: 'point'};
    }
    const fouten = id === 'volleybal' && isMatch() ? {A: fout(actors, 'A'), B: fout(actors, 'B')} : null;
    if (fouten) extra.spelerMarks = Object.fromEntries([...fouten.A, ...fouten.B].flatMap(f => f.spelers).map(key => [key, 'fout']));
    field.draw(sport, id, actors, current.routes, current.selected, current.drawing, pass, extra);
    if (!announce) return;
    const p = actors[current.selected];
    const who = current.selected === 'bal' ? 'Bal' : 'Speler ' + current.selected;
    const values = [['x vanaf linkerlijn', fmt(p.x) + ' m'], ['y vanaf bovenlijn', fmt(p.y) + ' m']];
    if (id !== 'volleybal' && Number.isFinite(summary.pressure)) {
      values.push(['Speler bij bal', summary.carrier], ['Afstand tot druk', fmt(summary.pressure) + ' m']);
      if (summary.lane != null) values.push(['Passafstand (stippellijn)', fmt(summary.pass) + ' m'], ['Ruimte langs pass', fmt(summary.lane) + ' m']);
    }
    if (id === 'volleybal' && current.selected !== 'bal' && !isMatch()) {
      values.push(['Dichtstbijzijnde startplek', positionOf(actors, current.selected, formation(id, current.layout)).slice(1)]);
    }
    if (id === 'volleybal' && current.selected !== 'bal' && isMatch() && current.roles[current.selected]) {
      values.push(['Rol', rolnamen[current.roles[current.selected]] || current.roles[current.selected]]);
    }
    const title = isMatch() ? `${current.layout} tegen ${current.tegen}` : scenario().name;
    metrics(measure, `${who} · ${title}`, values);
    if (drukActief) measure.insertAdjacentHTML('beforeend', drukTekst(current.drukInfo, current.druk));
    if (fouten) measure.insertAdjacentHTML('beforeend', ['A', 'B'].map(team => foutTekst(fouten[team], team, current.serveert === team)).join(''));
    if (show.zones) measure.insertAdjacentHTML('beforeend', `<p class="tactiek-noot"><strong>Overtal en ondertal voor team A</strong>${id === 'volleybal' ? ' (aanvallers van A tegen blokkers van B, aan het net)' : ' (keepers tellen niet mee)'}:</p>${zoneLijst(counts)}`);
    field.view.setAttribute('aria-label', `${modules.find(item => item.id === id).name}veld. ${who} op ${fmt(p.x)} meter vanaf links en ${fmt(p.y)} meter vanaf boven.`);
    if (focusReadout) focusReadout.textContent = `${who}: x ${fmt(p.x)} m, y ${fmt(p.y)} m`;
  }

  function updateButtons() {
    $('#neem-op').textContent = current.recording ? 'Stop opname' : 'Opname starten';
    $('#neem-op').setAttribute('aria-pressed', String(current.recording));
    $('#teken-route').setAttribute('aria-pressed', String(current.drawing));
    $('#teken-route').disabled = previewing() || current.recording;
    $('#neem-op').disabled = previewing();
    $('#leg-moment-vast').disabled = previewing() || !current.recording;
    routesButton.disabled = current.recording || !Object.values(current.routes).some(route => route.length > 1);
    recordButton.disabled = current.recording || current.frames.length < 2;
    $('#bewerken').disabled = !previewing();
    transport.node.hidden = !previewing();
    for (const [key, button] of [['zones','#toon-zones'],['linies','#toon-linies'],['rollen','#toon-rollen']]) $(button).setAttribute('aria-pressed', String(show[key]));
    $('#toon-linies').hidden = !isMatch() || id === 'volleybal' || id === 'basketbal';
    $('#toon-rollen').hidden = id !== 'volleybal' || !isMatch();
  }

  function edit() {
    if (!previewing()) return;
    current.source = 'edit';
    transport.stop();
    status('Je bewerkt de startopstelling.');
    updateButtons();
    repaint();
  }

  function setTrackTime() {
    const stamp = current.source === 'frames' ? (t, direction) => {
      const frames = current.frames.map(frame => frame.t);
      return direction > 0 ? (frames.find(value => value > t + .00001) ?? frames.at(-1)) :
        ([...frames].reverse().find(value => value < t - .00001) ?? 0);
    } : null;
    transport.setEnd(stamp ? current.frames.at(-1).t : current.duration, current.playTime, stamp);
  }

  function playTrack(source) {
    current.source = source;
    current.drawing = false;
    current.playTime = 0;
    updateButtons();
    setTrackTime();
    status(source === 'frames' ? `${current.frames.length} momenten. Gebruik Stap vooruit om naar het volgende opgenomen moment te gaan.` :
      'De getekende routes starten tegelijk. De langste routes vragen daardoor meer snelheid.');
  }

  function addFrame(duration = .15) {
    if (current.frames.length >= 400) {
      current.recording = false;
      status('Opnamelimiet bereikt. Je kunt alle 400 momenten terugkijken.');
      updateButtons();
      return;
    }
    const last = current.frames.at(-1);
    current.frames.push({t:last ? last.t + duration : 0, actors:structuredClone(current.actors)});
  }

  function selectActor(actor) {
    current.selected = actor;
    if (actorSelect) actorSelect.value = actor;
  }

  function move(actor, p, capture = true) {
    current.actors[actor] = p;
    if (current.routes[actor]) current.routes[actor][0] = p;
    if (capture && current.recording) addFrame();
  }

  function addPoint(p) {
    const route = current.routes[current.selected] ||= [current.actors[current.selected]];
    if (distance(route.at(-1), p) < .04 || route.length >= 300) return;
    route.push(p);
  }

  function pointAt(event) {
    const p = field.toField(event);
    return position(sport, p.x, p.y);
  }

  field.view.addEventListener('pointerdown', event => {
    if (mode !== 'vrij' || previewing() || !event.isPrimary || event.button !== 0) return;
    const p = field.toField(event);
    const hit = Object.entries(current.actors).sort(([ak,a],[bk,b]) =>
      distance(a,p)-distance(b,p) || Number(bk===current.selected)-Number(ak===current.selected))[0];
    if (current.drawing) {
      action = {pointer:event.pointerId, route:true};
      addPoint(pointAt(event));
    } else if (hit && distance(hit[1], p) <= p.hitRadius) {
      action = {pointer:event.pointerId, actor:hit[0], dx:p.x-hit[1].x, dy:p.y-hit[1].y};
      selectActor(hit[0]);
    }
    if (action) field.view.setPointerCapture(event.pointerId);
    repaint();
  });
  field.view.addEventListener('pointermove', event => {
    if (mode !== 'vrij' || !action || action.pointer !== event.pointerId) return;
    if (action.route) addPoint(pointAt(event));
    else {
      const p = field.toField(event);
      const capture = performance.now() - recordClock >= 100;
      if (capture) recordClock = performance.now();
      move(action.actor, position(sport, p.x-action.dx, p.y-action.dy), capture);
    }
    repaint(false);
  });
  function endDrag(event) {
    if (mode !== 'vrij' || !action || action.pointer !== event.pointerId) return;
    if (current.recording && Object.keys(current.actors).some(key =>
      distance(current.actors[key], current.frames.at(-1).actors[key]) > .01)) addFrame();
    action = null;
    updateButtons();
    repaint();
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) field.view.addEventListener(type, endDrag);
  routesButton = $('#routes-afspelen');
  recordButton = $('#opname-afspelen');
  routesButton.onclick = () => playTrack('routes');
  recordButton.onclick = () => playTrack('frames');
  $('#bewerken').onclick = edit;
  for (const [key, button] of [['zones','#toon-zones'],['linies','#toon-linies'],['rollen','#toon-rollen']]) $(button).onclick = () => {
    show[key] = !show[key];
    updateButtons();
    repaint();
  };
  $('#teken-route').onclick = () => {
    current.drawing = !current.drawing;
    status(current.drawing ? 'Teken op het veld. Met de pijlknoppen voeg je routepunten toe.' : 'Route tekenen gestopt.');
    updateButtons();
    repaint();
  };
  $('#neem-op').onclick = () => {
    current.recording = !current.recording;
    current.drawing = false;
    if (current.recording) {
      current.frames = [];
      addFrame();
      status('Opname loopt. Versleep spelers of leg momenten vast.');
    } else status(`Opname gestopt. ${current.frames.length} momenten vastgelegd.`);
    updateButtons();
    repaint();
  };
  $('#leg-moment-vast').onclick = () => {
    addFrame(1);
    updateButtons();
    status(`${current.frames.length} momenten vastgelegd.`);
  };

  function controls(root, module) {
    id = module.id;
    sport = sports[id];
    current = stateBySport[id] ||= buildMatch();
    controlsSlot = root;
    renderControls();
  }

  function renderControls(focus) {
    const root = controlsSlot;
    if (!root) return;
    root.replaceChildren();
    root.append(selectField('Startsituatie', [[-1, 'Opstelling tegen opstelling'], ...scenarios[id].map((item, index) => [index, 'Spelsituatie: ' + item.name])], current.scenario, value => {
      stateBySport[id] = current = +value < 0 ? buildMatch(current.layout, current.tegen) : build(+value);
      resetUI(+value < 0 ? 'Opstellingen geladen.' : 'Nieuw scenario geladen.', 'Startsituatie');
    }));
    if (isMatch()) {
      root.append(selectField('Opstelling team A (blauw)', opties(id, 'A').map(n => [n, n]), current.layout, value => {
        stateBySport[id] = current = buildMatch(value, current.tegen, current.druk);
        resetUI(`Team A speelt nu ${value}.`, 'Opstelling team A');
      }), selectField('Opstelling team B (oranje)', opties(id, 'B').map(n => [n, n]), current.tegen, value => {
        stateBySport[id] = current = buildMatch(current.layout, value, current.druk);
        resetUI(`Team B speelt nu ${value}.`, 'Opstelling team B');
      }));
      if (id === 'volleybal') root.append(selectField('Welk team slaat op?', [['A', 'Team A (blauw)'], ['B', 'Team B (oranje)']], current.serveert, value => {
        current.serveert = value;
        repaint();
        status(`Team ${value} slaat op. Team ${value === 'A' ? 'B' : 'A'} ontvangt en moet in de goede volgorde staan.`);
      }));
      const card = document.createElement('details');
      card.className = 'card';
      card.open = true;
      card.innerHTML = `<summary>Onderzoek</summary><p>Elk vak toont het aantal spelers van A en B. <strong>+1</strong> betekent overtal voor A, <strong>−1</strong> ondertal.</p>
        <ol><li>Kies voor team B een andere opstelling. Waar verandert overtal in ondertal?</li><li>Versleep een speler van A naar een vak met ondertal. Wat verandert er elders?</li>${id === 'volleybal' ? '<li>Roteer team A een paar keer. Wanneer heeft A maar twee aanvallers aan het net?</li><li>Laat team B opslaan en versleep een speler van A. Wanneer krijg je een opstellingsfout?</li><li>Laat nu team A opslaan. Wat verandert er?</li><li>Kies <strong>A naar vaste plekken</strong>. Waarom mag dat pas na de opslag als B opslaat?</li>' : ''}${id === 'hockey' ? '<li>Kies een vorm van druk. Wie wordt het point? Welke speler van B laat A bewust vrij?</li>' : ''}</ol>
        ${id === 'hockey' ? `<div class="sport-actions tactiek-keuzes" role="group" aria-label="Druk zetten door team A">${[['', 'Geen druk'], ...Object.entries(drukNiveaus).map(([key, n]) => [key, n.naam])].map(([key, naam]) =>
          `<button type="button" class="btn sec" data-druk="${key}" aria-pressed="${(current.druk || '') === key}">${naam}</button>`).join('')}</div>` : ''}
        ${id === 'volleybal' ? '<button type="button" class="btn sec" id="vaste-plekken">A naar vaste plekken</button>' : ''}
        <button type="button" class="btn sec" id="scenario-herstel">Zet opstellingen terug</button>`;
      root.append(card);
      card.querySelectorAll('[data-druk]').forEach(button => button.onclick = () => {
        stateBySport[id] = current = buildMatch(current.layout, current.tegen, button.dataset.druk || null);
        resetUI(current.druk ? `${drukNiveaus[current.druk].naam}: team A schuift naar de grens. Het point is speler ${current.drukInfo.point.slice(1)}.` : 'Geen druk: beide teams staan in hun opstelling.', button.textContent);
      });
      const vast = $('#vaste-plekken', card);
      if (vast) vast.onclick = () => {
        edit();
        current.actors = vastePlekken(current.actors, current.roles, 'A', current.rot.A, current.layout);
        updateButtons();
        repaint();
        const n = fout(current.actors, 'A').length;
        status(current.serveert === 'A' ? 'Team A staat op de vaste plekken. Team A slaat op, dus dat mag ook al vóór de opslag.' : `Team A staat op de vaste plekken. Dat mag pas na de opslag: vóór de opslag ${n ? `geeft dit ${n} ${n === 1 ? 'opstellingsfout' : 'opstellingsfouten'}` : 'is het hier toevallig ook goed'}.`);
      };
      $('#scenario-herstel').onclick = () => {
        stateBySport[id] = current = buildMatch(current.layout, current.tegen, current.druk);
        resetUI('Opstellingen teruggezet.', 'Zet opstellingen terug');
      };
    } else {
      const task = scenario();
      root.append(selectField('Startopstelling', Object.keys(sport.formations).map(title => [title,title]), current.layout, value => {
        stateBySport[id] = current = build(current.scenario, value);
        current.actors = formation(id, value);
        resetUI('Startopstelling gewijzigd.', 'Startopstelling');
      }));
      const briefing = document.createElement('details');
      briefing.className = 'card';
      briefing.open = true;
      briefing.innerHTML = `<summary>Onderzoeksopdracht</summary><p>${task.task}</p>
        <button type="button" class="btn sec" id="voorbeeld-routes">Laad voorbeeldroutes</button>
        <button type="button" class="btn sec" id="scenario-herstel">Herstel scenario</button>
        <p><strong>Twee keuzes om te vergelijken.</strong> Er is geen goed of fout: onderzoek wat er gebeurt.</p>
        <div class="sport-actions">${task.options.map(([name], i) => `<button type="button" class="btn sec" data-option="${i}">${name}</button>`).join('')}</div>
        <div class="fb" role="status"></div>`;
      root.append(briefing);
      briefing.querySelectorAll('[data-option]').forEach(button => button.onclick = () => {
        const feedback = $('.fb', briefing);
        feedback.className = 'fb info';
        feedback.innerHTML = '<strong>Onderzoek het effect.</strong> ' + task.options[button.dataset.option][1];
      });
      $('#voorbeeld-routes').onclick = () => {
        edit();
        setRoutes(current, task);
        status('Voorbeeldroutes geladen. Kies Bekijk routes voor de tijdlijn.');
        updateButtons();
        repaint();
      };
      $('#scenario-herstel').onclick = () => {
        stateBySport[id] = current = build(current.scenario);
        resetUI('Scenario hersteld.', 'Herstel scenario');
      };
    }
    root.append(selectField('Speler of bal', Object.keys(current.actors).map(key =>
      [key,key === 'bal' ? 'Bal' : 'Speler ' + key]), current.selected, value => {selectActor(value); repaint();}));
    actorSelect = [...root.querySelectorAll('select')].at(-1);
    const keyboard = document.createElement('div');
    keyboard.innerHTML = `<div class="sport-actions" role="group" aria-label="Speler, bal of routepunt verplaatsen">
        <button type="button" class="btn sec" data-dx="-1" data-dy="0" aria-label="Naar links">←</button>
        <button type="button" class="btn sec" data-dx="1" data-dy="0" aria-label="Naar rechts">→</button>
        <button type="button" class="btn sec" data-dx="0" data-dy="-1" aria-label="Omhoog">↑</button>
        <button type="button" class="btn sec" data-dx="0" data-dy="1" aria-label="Omlaag">↓</button>
      </div><p class="sport-caption" id="positie" role="status"></p><div class="sport-actions">
        <button type="button" class="btn sec" id="route-wis">Wis gekozen route</button>
        ${id === 'volleybal' ? '<button type="button" class="btn sec" id="rotatie">Roteer team A</button><button type="button" class="btn sec" id="rotatie-b">Roteer team B</button>' : ''}
      </div>`;
    root.append(keyboard);
    focusReadout = $('#positie', keyboard);
    keyboard.querySelectorAll('[data-dx]').forEach(button => button.onclick = () => {
      edit();
      const p = current.drawing ? current.routes[current.selected]?.at(-1) || current.actors[current.selected] : current.actors[current.selected];
      const spacing = sport.length / 28;
      const point = position(sport, p.x + +button.dataset.dx * spacing, p.y + +button.dataset.dy * spacing);
      if (current.drawing) {
        addPoint(point);
        status(`Routepunt geplaatst op x ${fmt(point.x)} m, y ${fmt(point.y)} m.`);
      } else move(current.selected, point);
      updateButtons();
      repaint();
    });
    $('#route-wis').onclick = () => {
      edit();
      delete current.routes[current.selected];
      repaint();
      updateButtons();
      status('De route van de gekozen speler of bal is gewist.');
    };
    if (id === 'volleybal') for (const [button, team] of [['#rotatie','A'],['#rotatie-b','B']]) $(button).onclick = () => {
      edit();
      current.actors = rotate(current.actors, team);
      current.rot[team] = (current.rot[team] + 1) % 6;
      // De rol hoort bij de speler en schuift dus mee; alleen de plek verandert.
      for (const key of Object.keys(current.routes)) if (key.startsWith(team)) current.routes[key][0] = current.actors[key];
      if (current.recording) addFrame(1);
      const n = isMatch() ? fout(current.actors, team).length : 0;
      status('Team ' + team + ' is één positie doorgeschoven.' + (isMatch() ? n ? ` Let op: ${n} ${n === 1 ? 'opstellingsfout' : 'opstellingsfouten'}.` : ' Geen opstellingsfout.' : ''));
      updateButtons();
      repaint();
    };
    if (focus) {
      const control = [...root.querySelectorAll('label, button')].find(el => el.textContent.startsWith(focus));
      (control?.querySelector('select') || control)?.focus({preventScroll:true});
    }
  }

  function resetUI(message, focus) {
    transport.stop();
    renderControls(focus);
    updateButtons();
    repaint();
    status(message);
  }

  function setRoutes(state, setup) {
    state.routes = Object.fromEntries(Object.entries(setup.routes).map(([key, points]) =>
      [key,[state.actors[key],...points.map(([x,y]) => position(sport, x*sport.length, y*sport.width))]]));
  }

  return {controls, repaint, show(module, tab) {
    transport.stop();
    action = null;
    mode = tab;
    id = module.id;
    sport = sports[id];
    current = stateBySport[id] ||= buildMatch();
    tools.hidden = mode !== 'vrij';
    if (mode !== 'vrij') { transport.node.hidden = true; return; }
    field.view.style.touchAction = 'none';
    updateButtons();
    if (previewing()) setTrackTime();
    repaint();
  }};
}

// ------------------------------------------------------------------ Hoofdregie: tabs, Uitleg en Oefenen
function start() {
  const picker = $('#onderdeel');
  const pickerCard = $('#onderdeelkaart');
  const sections = Object.fromEntries(tabNames.map(name => [name, $('#' + name)]));
  const buttons = tabNames.map(name => $('#' + name + '-tab'));
  const viewer = $('#beeld');
  const measure = $('#meetwaarden');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const field = makeField();
  const srText = document.createElement('p');
  srText.className = 'sr-only';
  viewer.append(field.view, srText);
  const vrij = connect(viewer, measure, field);
  let tab = 'vrij', module = modules[0], automatic = null, round = null;
  const uitleg = {};
  let progress = opslag.lees('voortgang', {});
  let hulp = Math.min(2, Math.max(0, Number(opslag.lees('hulp', 0)) || 0));
  for (const item of modules) picker.add(new Option(item.name, item.id));
  $('#modelgrenzen').innerHTML = docent;

  function chooseFromHash() {
    const [key, mode, kaart] = location.hash.slice(1).split('/').map(decodeURIComponent);
    module = modules.find(item => item.id === key) || modules[0];
    tab = tabNames.includes(mode) ? mode : 'vrij';
    if (kaart) {
      const index = kaarten[module.id].findIndex(k => k.id === kaart);
      if (index >= 0 && uitleg[module.id]?.kaart !== index) uitleg[module.id] = {kaart:index, stap:0};
    }
    stopExplanation();
    render();
  }

  function go(picked, mode) {
    const target = `#${picked.id}/${mode}`;
    if (location.hash === target) return;
    history.pushState(null, '', target);
    chooseFromHash();
  }

  picker.onchange = () => go(modules.find(item => item.id === picker.value), tab);
  $('#vorig-onderdeel').onclick = () => go(modules[modules.indexOf(module) - 1], tab);
  $('#volgend-onderdeel').onclick = () => go(modules[modules.indexOf(module) + 1], tab);
  window.addEventListener('hashchange', chooseFromHash);
  window.addEventListener('popstate', chooseFromHash);
  buttons.forEach((button, index) => {
    button.onclick = () => go(module, tabNames[index]);
    button.onkeydown = event => {
      const offsets = {ArrowLeft: -1, ArrowRight: 1};
      if (!(event.key in offsets) && !['Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (index + offsets[event.key] + 3) % 3;
      go(module, tabNames[next]);
      buttons[next].focus();
    };
  });
  new ResizeObserver(() => paint()).observe(field.view);

  function render() {
    buttons.forEach((button, index) => {
      const active = tabNames[index] === tab;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      sections[tabNames[index]].hidden = !active;
    });
    picker.value = module.id;
    if (round && round.sport !== module.id) round = null;
    pickerCard.hidden = tab === 'oefen' && !!round;
    $('#vorig-onderdeel').disabled = module === modules[0];
    $('#volgend-onderdeel').disabled = module === modules.at(-1);
    vrij.show(module, tab);
    if (tab === 'vrij') renderFree();
    if (tab === 'uitleg') renderExplanation();
    if (tab === 'oefen') renderPractice();
  }

  function paint() {
    if (tab === 'vrij') return vrij.repaint(false);
    if (tab === 'uitleg') return paintExplanation();
    if (tab === 'oefen') return paintPractice();
  }

  // ---------- Vrij proberen
  function renderFree() {
    const root = sections.vrij;
    root.innerHTML = `<section class="card">
      <div class="kop"><h2>${module.name}</h2><details class="info"><summary aria-label="Hulp"><span>?</span></summary><div>
        <p>Kies een opstelling voor team A en voor team B. Het bord telt in elk vak de spelers. Een vak met <strong>+</strong> heeft overtal voor A, met <strong>−</strong> ondertal.</p>
        <p>${module.help}</p></div></details></div>
      <p>Zet twee opstellingen tegenover elkaar en zoek waar overtal ontstaat. Versleep spelers, teken routes of kies een spelsituatie.</p>
      <div class="sport-controls" id="instellingen"></div>
      <button type="button" class="btn sec sport-naar-beeld">Naar het beeld ↑</button></section>`;
    vrij.controls($('#instellingen', root), module);
    vrij.repaint();
    $('.sport-naar-beeld', root).onclick = () => {
      viewer.tabIndex = -1;
      viewer.focus({preventScroll:true});
      viewer.scrollIntoView({block:'start'});
    };
  }

  // ---------- Uitleg
  const uitlegState = () => uitleg[module.id] ||= {kaart: module.id === 'voetbal' ? 0 : 0, stap: 0};

  function stopExplanation() {
    clearInterval(automatic);
    automatic = null;
  }

  function bordExtra(bord, actors, roles, druk = null, toonPoint = !!bord.toonPoint, id = module.id) {
    const extra = {pijlen: bord.pijlen || [], nadruk: [...(bord.nadruk || [])], lijnen: [...(bord.lijnen || [])]};
    if (bord.zones) extra.zones = {counts: zoneCounts(id, actors, roles)};
    if (bord.linies && bord.A) extra.linies = lijnen(id, bord.A, 'A', 'linies');
    if (bord.driehoeken && bord.A) extra.driehoeken = lijnen(id, bord.A, 'A', 'driehoeken');
    if (bord.rollen) extra.rollen = rolAfkorting(roles);
    if (druk?.grens != null) extra.lijnen.push({x: druk.grens / sports[id].length, label: drukNiveaus[bord.druk].naam});
    if (druk?.point && toonPoint) {
      extra.rollen = {...(extra.rollen || {}), [druk.point]: 'point'};
      extra.nadruk.push(druk.point);
    }
    if (bord.fouten && id === 'volleybal') {
      extra.fouten = opstellingsfouten(actors, 'A', bord.rotA || 0);
      extra.spelerMarks = Object.fromEntries(extra.fouten.flatMap(f => f.spelers).map(key => [key, 'fout']));
    }
    return extra;
  }

  function paintExplanation() {
    field.view.style.touchAction = 'pan-y';
    const state = uitlegState();
    const kaart = kaarten[module.id][state.kaart];
    const stap = kaart.stappen[state.stap];
    const sport = sports[module.id];
    if (stap.drill) {
      const drill = drills[stap.drill];
      field.draw(sport, module.id, {}, {}, null, false, null, {drill});
      field.view.setAttribute('aria-label', `Schets van de oefenvorm ${drill.naam}.`);
      srText.textContent = '';
      metrics(measure, `${kaart.naam} · ${stap.titel}`);
      measure.insertAdjacentHTML('beforeend', `<p class="tactiek-noot">Schets: blauw = aanvallers, oranje = verdedigers, grijs = kaatsers of neutrale spelers, groen = keeper. Wit = doel.</p>`);
      return;
    }
    const {actors, roles, druk} = bordVoor(module.id, stap.bord);
    const extra = bordExtra(stap.bord, actors, roles, druk);
    field.draw(sport, module.id, actors, {}, null, false, null, extra);
    const titel = [stap.bord.A && `team A ${stap.bord.A}`, stap.bord.B && `team B ${stap.bord.B}`].filter(Boolean).join(', ');
    field.view.setAttribute('aria-label', `Opstellingskaart ${module.name}: ${titel}.`);
    srText.textContent = beschrijf(module.id, actors);
    metrics(measure, `${kaart.naam} · ${stap.titel}`);
    measure.insertAdjacentHTML('beforeend', `<p class="tactiek-noot">${legenda}</p>${druk ? drukTekst(druk, stap.bord.druk, !!stap.bord.toonPoint) : ''}${extra.fouten ? foutTekst(extra.fouten) : ''}${extra.zones ? zoneLijst(extra.zones.counts) : ''}`);
  }

  /* Naar een uitlegstap met een vaste ID: vanuit een hulptekst, of als de leerling terugkomt uit een ander lab. */
  function kiesStap(id) {
    for (const item of modules) for (const [k, {stappen}] of kaarten[item.id].entries()) {
      const s = stappen.findIndex(stap => stap.id === id);
      if (s >= 0) { uitleg[item.id] = {kaart: k, stap: s}; return item; }
    }
  }
  function gaNaarStap(id) {
    const doel = kiesStap(id);
    if (!doel) return;
    if (doel === module) renderExplanation(); else go(doel, 'uitleg');
    focusHeading(sections.uitleg);
  }

  function renderExplanation(focus) {
    const root = sections.uitleg;
    const state = uitlegState();
    const lijst = kaarten[module.id];
    const kaart = lijst[state.kaart];
    const steps = kaart.stappen;
    const entry = steps[state.stap];
    root.innerHTML = `<div class="card walk"><div class="kop"><h2>Stap voor stap</h2><details class="info"><summary aria-label="Hulp bij de uitleg"><span>?</span></summary><div>
        <p>Kies bovenaan een opstelling. Het bord rechts (op een telefoon: boven) laat bij elke stap de opstelling, de pijlen en de vakken zien.</p></div></details></div>
      <div class="sport-actions tactiek-kaarten" role="group" aria-label="Kies een opstelling">${lijst.map((k, i) =>
        `<button type="button" class="btn sec" data-kaart="${i}" aria-pressed="${i === state.kaart}">${k.naam}</button>`).join('')}</div>
      <p class="hand">${kaart.naam} · stap ${state.stap + 1} van ${steps.length}</p>
      <div class="wdots" role="group" aria-label="Uitlegstappen">${steps.map(({titel}, i) =>
        `<button type="button" data-step="${i}" class="${i === state.stap ? 'on' : i < state.stap ? 'done' : ''}" aria-label="Stap ${i + 1}: ${titel}" ${i === state.stap ? 'aria-current="step"' : ''}></button>`).join('')}</div>
      <div class="wstep" aria-live="polite"><h3>${entry.titel}</h3>${entry.tekst.startsWith('<') ? entry.tekst : `<p>${entry.tekst}</p>`}</div>
      ${UitlegHulp.html(entry.id, HULP, {titel: entry.titel, laatste: state.stap === steps.length - 1 && state.kaart === lijst.length - 1})}
      <div class="sport-actions">
        <button type="button" class="btn sec" id="stap-terug" ${state.stap === 0 ? 'disabled' : ''}>← Vorige</button>
        <button type="button" class="btn" id="stap-verder" ${state.stap === steps.length - 1 ? 'disabled' : ''}>Volgende →</button>
        ${reduce.matches ? '' : `<button type="button" class="btn sec" id="alle-stappen">${automatic ? 'Pauzeren' : 'Speel alles af'}</button>`}
      </div>
      ${state.stap === steps.length - 1 && state.kaart < lijst.length - 1 ? `<p><button type="button" class="btn sec" id="volgende-kaart">Verder met ${lijst[state.kaart + 1].naam} →</button></p>` : ''}
      ${state.stap === steps.length - 1 && state.kaart === lijst.length - 1 ? '<p>Je hebt alle opstellingen bekeken. Ga naar <strong>Oefenen</strong> om te testen wat je weet.</p>' : ''}
      <button type="button" class="btn sec sport-naar-beeld">Naar het beeld ↑</button></div>`;
    function change(next, target) {
      stopExplanation();
      state.stap = Math.min(steps.length - 1, Math.max(0, next));
      renderExplanation(target);
    }
    root.querySelectorAll('[data-kaart]').forEach(button => button.onclick = () => {
      stopExplanation();
      state.kaart = +button.dataset.kaart;
      state.stap = 0;
      renderExplanation(`[data-kaart="${state.kaart}"]`);
    });
    root.querySelectorAll('[data-step]').forEach(button => button.onclick = () => change(+button.dataset.step, '[aria-current=step]'));
    $('#stap-terug', root).onclick = () => change(state.stap - 1, '#stap-terug');
    $('#stap-verder', root).onclick = () => change(state.stap + 1, '#stap-verder');
    const nextCard = $('#volgende-kaart', root);
    if (nextCard) nextCard.onclick = () => { state.kaart++; state.stap = 0; renderExplanation('[aria-current=step]'); };
    $('.wdots', root).onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      change(state.stap + (event.key === 'ArrowRight' ? 1 : -1), '[aria-current=step]');
    };
    $('.sport-naar-beeld', root).onclick = () => { viewer.tabIndex = -1; viewer.focus({preventScroll:true}); viewer.scrollIntoView({block:'start'}); };
    UitlegHulp.koppel({gaNaar: gaNaarStap});
    const play = $('#alle-stappen', root);
    if (play) play.onclick = () => {
      if (automatic) stopExplanation();
      else {
        state.stap = 0;
        automatic = setInterval(() => {
          if (state.stap === steps.length - 1) stopExplanation();
          else state.stap++;
          renderExplanation(document.activeElement?.id === 'alle-stappen' ? '#alle-stappen' : null);
        }, 7000);
      }
      renderExplanation('#alle-stappen');
    };
    if (focus) {
      const target = $(focus, root);
      (target && !target.disabled ? target : $('[aria-current=step]', root))?.focus({preventScroll: true});
    }
    paintExplanation();
  }

  /* Opent een leerling hulp, dan stopt Speel alles af: anders verdwijnt de hulp bij de volgende stap. */
  document.addEventListener('click', event => {
    if (!automatic || !event.target.closest('.uh-knop')) return;
    stopExplanation();
    const knop = $('#alle-stappen');
    if (knop) knop.textContent = 'Speel alles af';
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && automatic) { stopExplanation(); if (tab === 'uitleg') renderExplanation(); }
  });

  // ---------- Oefenen
  const poolFor = (sport, r) => vragen[sport].filter(q => q.ronde === r);
  const roundSize = (sport, r) => Math.min(6, poolFor(sport, r).length);
  const beheerst = (sport, r) => (progress[sport]?.[r] ?? 0) >= roundSize(sport, r) - 1;

  function startRound(r) {
    const pool = poolFor(module.id, r);
    const order = husselen(pool.length).slice(0, roundSize(module.id, r));
    round = {sport:module.id, ronde:r, items:order.map(i => pool[i]), i:0, correct:0, streak:0};
    loadQuestion();
    render();
    focusHeading(sections.oefen);
  }

  function loadQuestion() {
    const q = round.items[round.i];
    const {actors, roles, druk} = bordVoor(round.sport, q.bord);
    Object.assign(round, {q, actors, roles, druk, start:structuredClone(actors), picked:null, missed:false, solved:false, feedback:'', kind:'', hint:false,
      order: q.type === 'kies' ? husselen(q.opties.length) : null, drag:null, zoneMark:null});
  }

  function paintPractice() {
    const sport = sports[module.id];
    field.view.style.touchAction = round?.q?.type === 'sleep' && !round.solved ? 'none' : 'pan-y';
    if (!round) {
      const {actors, roles} = matchup(module.id, opties(module.id, 'A')[0], opties(module.id, 'B')[0]);
      field.draw(sport, module.id, actors, {}, null, false, null, {});
      field.view.setAttribute('aria-label', `${module.name}veld met twee opstellingen.`);
      srText.textContent = '';
      metrics(measure, `Oefenen · ${module.name}`);
      return;
    }
    const q = round.q;
    const extra = bordExtra(q.bord, round.actors, round.roles, round.druk, round.solved, round.sport);
    delete extra.zones;
    if (q.type !== 'kies' || !q.bord.fouten || !round.solved) { delete extra.fouten; delete extra.spelerMarks; }
    const needsZones = q.type === 'zone' || q.type === 'sleep' || q.bord.zones;
    if (needsZones) extra.zones = {namen: hulp === 0 && q.type !== 'kies', counts: (q.bord.zones || round.solved) ? zoneCounts(round.sport, round.actors, round.roles) : null};
    if (hulp === 0 && q.bord.A && (q.type === 'kies' || q.type === 'speler') && ['voetbal', 'hockey'].includes(round.sport)) extra.linies = lijnen(round.sport, q.bord.A, 'A', 'linies');
    if (q.type === 'zone' && round.picked != null) extra.zoneMarks = {[round.picked]: round.solved ? 'goed' : round.kind === 'bad' ? 'fout' : 'keuze'};
    if (q.type === 'speler' && round.picked) extra.spelerMarks = {[round.picked]: round.solved ? 'goed' : round.kind === 'bad' ? 'fout' : 'keuze'};
    if (q.type === 'sleep') extra.nadruk = [...extra.nadruk, q.speler];
    field.draw(sport, round.sport, round.actors, {}, q.type === 'speler' ? round.picked : null, false, null, extra);
    field.view.setAttribute('aria-label', `Speelbord bij vraag ${round.i + 1}.`);
    srText.textContent = beschrijf(round.sport, round.actors);
    metrics(measure, `Oefenen · ${module.name} · ronde ${round.ronde}`);
    measure.insertAdjacentHTML('beforeend', `<p class="tactiek-noot">Blauw = team A, oranje = team B.${needsZones ? ' De stippellijnen verdelen het veld in vakken.' : ''}</p>${round.druk ? drukTekst(round.druk, q.bord.druk, round.solved) : ''}${extra.fouten ? foutTekst(extra.fouten) : ''}${extra.zones?.counts ? zoneLijst(extra.zones.counts) : ''}`);
  }

  function renderPractice() {
    const root = sections.oefen;
    if (!round) {
      const sport = module.id;
      const n = vragen[sport].length;
      root.innerHTML = `<section class="card"><div class="kop"><h2>Leerpad ${module.name}</h2><details class="info"><summary aria-label="Hulp bij het leerpad"><span>?</span></summary><div>
          <p>Je beantwoordt vragen óp het bord: je klikt een vak aan, kiest een speler of sleept een speler naar een betere plek.</p>
          <p>Met hulp zie je nummers in de vakken en de linies. Bij Zelfstandig komt de hint pas na een fout antwoord. Gaat het goed, dan krijg je vanzelf minder hulp.</p></div></details></div>
        <p>${n} vragen in drie rondes, van herkennen naar zelf een tactiek kiezen. Lees eerst de <a href="#${sport}/uitleg">Uitleg</a> als opstellingen nieuw voor je zijn.</p>
        <label class="sport-field">Hulp<select id="hulp-keuze">${hulpNamen.map((name, i) => `<option value="${i}" ${i === hulp ? 'selected' : ''}>${name}</option>`).join('')}</select></label>
        <ol class="path">${rondes.map((name, index) => {
          const r = index + 1, best = progress[sport]?.[r], size = roundSize(sport, r);
          const next = !beheerst(sport, r) && rondes.slice(0, index).every((_, j) => beheerst(sport, j + 1));
          return `<li class="${beheerst(sport, r) ? 'mastered' : next ? 'next' : ''}"><span class="lvnum">${beheerst(sport, r) ? '✓' : r}</span>
          <div class="lvtxt"><strong>Ronde ${r}: ${name}</strong><span class="small">${best != null ? `Beste ronde: ${best} van ${size} foutloos` : `${size} vragen · nog niet gedaan`}</span></div>
          <div class="lvact"><button type="button" class="btn sec" data-ronde="${r}">Start<span class="sr-only"> ronde ${r}</span></button></div></li>`;
        }).join('')}</ol></section>`;
      $('#hulp-keuze', root).onchange = event => { hulp = +event.target.value; opslag.schrijf('hulp', hulp); };
      root.querySelectorAll('[data-ronde]').forEach(button => button.onclick = () => startRound(+button.dataset.ronde));
      paintPractice();
      return;
    }
    const size = round.items.length;
    if (round.i === size) {
      const ok = round.correct >= size - 1;
      root.innerHTML = `<section class="card"><h2>Resultaat ronde ${round.ronde}</h2><p>${round.correct} van ${size} vragen in één keer goed. <strong>${ok ? 'Ronde beheerst.' : 'Oefen deze ronde nog een keer.'}</strong></p>
        <p>${ok ? (round.ronde < 3 ? 'Ga door met de volgende ronde.' : 'Kies een andere sport of probeer in Vrij proberen je eigen plan.') : 'Bekijk eerst de Uitleg van de opstelling waar je vragen over miste.'}</p>
        <div class="sport-actions"><button type="button" class="btn" id="stop-ronde">Naar het leerpad</button>
        <button type="button" class="btn sec" id="opnieuw-ronde">Ronde opnieuw</button></div></section>`;
      $('#opnieuw-ronde', root).onclick = () => startRound(round.ronde);
      $('#stop-ronde', root).onclick = () => { round = null; render(); focusHeading(root); };
      paintPractice();
      return;
    }
    const q = round.q;
    const showHintButton = !round.solved && (hulp < 2 || round.missed);
    const team = q.team || (q.bord.A ? 'A' : 'B');
    let input = '';
    if (q.type === 'kies') {
      input = `<fieldset ${round.solved ? 'disabled' : ''}><legend>Kies een antwoord</legend>${round.order.map(i =>
        `<label class="sport-choice"><input type="radio" name="antwoord" value="${i}" ${round.picked === i ? 'checked' : ''}>${q.opties[i][0]}</label>`).join('')}</fieldset>`;
    } else if (q.type === 'zone') {
      const names = zoneLayout(round.sport).names;
      input = `<p class="hand">Klik op het bord in een vak, of kies hieronder.</p><div class="sport-actions tactiek-keuzes" role="group" aria-label="Kies een vak">${names.map((name, i) =>
        `<button type="button" class="btn sec" data-zone="${i}" aria-pressed="${round.picked === i}" ${round.solved ? 'disabled' : ''}>${hulp === 0 ? (i + 1) + '. ' : ''}${name}</button>`).join('')}</div>`;
    } else if (q.type === 'speler') {
      const ids = Object.keys(round.actors).filter(key => key !== 'bal' && key[0] === team);
      input = `<p class="hand">Klik op het bord op een speler, of kies hieronder.</p><label class="sport-field">Speler<select id="speler-keuze" ${round.solved ? 'disabled' : ''}>
        <option value="">Kies een speler</option>${ids.map(key => `<option value="${key}" ${round.picked === key ? 'selected' : ''}>Speler ${key.slice(1)} van team ${key[0]}</option>`).join('')}</select></label>`;
    } else {
      input = `<p class="hand">Sleep speler ${q.speler.slice(1)} (met de gele ring) op het bord, of gebruik de pijlen.</p>
        <div class="sport-actions" role="group" aria-label="Speler ${q.speler.slice(1)} verplaatsen">
        ${[['-1','0','Naar links','←'],['1','0','Naar rechts','→'],['0','-1','Omhoog','↑'],['0','1','Omlaag','↓']].map(([dx, dy, label, sign]) =>
          `<button type="button" class="btn sec" data-dx="${dx}" data-dy="${dy}" aria-label="${label}" ${round.solved ? 'disabled' : ''}>${sign}</button>`).join('')}
        <button type="button" class="btn sec" id="zet-terug" ${round.solved ? 'disabled' : ''}>Zet terug</button></div>
        <p class="sport-caption" id="sleep-plek" role="status"></p>`;
    }
    root.innerHTML = `<section class="card step" data-vraag="${vragen[round.sport].indexOf(q)}"><p class="qhead"><span>${module.name} · ronde ${round.ronde} · vraag ${round.i + 1} van ${size}</span><span class="grow"></span><span>${hulpNamen[hulp]}</span></p>
      <h2><span class="num">${round.i + 1}</span> ${q.vraag}</h2>
      <form class="sport-qform">${input}
        <div class="sport-actions">
          <button type="submit" class="btn" ${round.solved ? 'disabled' : ''}>Controleer</button>
          ${showHintButton ? '<button type="button" class="btn sec" id="vraaghint">Hint</button>' : ''}
          ${round.solved ? `<button type="button" class="btn sec" id="volgende-vraag">${round.i === size - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →'}</button>` : ''}
          <button type="button" class="btn sec" id="stop-ronde">Stoppen</button>
        </div><div class="fb ${round.kind}" id="vraagfb" role="status">${round.feedback}</div></form></section>`;
    const form = $('form', root);
    form.onchange = event => { if (event.target.name === 'antwoord') round.picked = Number(event.target.value); };
    root.querySelectorAll('[data-zone]').forEach(button => button.onclick = () => pickZone(+button.dataset.zone));
    const playerSelect = $('#speler-keuze', root);
    if (playerSelect) playerSelect.onchange = () => { round.picked = playerSelect.value || null; clearBad(); paintPractice(); };
    root.querySelectorAll('[data-dx]').forEach(button => button.onclick = () => {
      const sport = sports[round.sport];
      const p = round.actors[q.speler];
      round.actors[q.speler] = position(sport, p.x + +button.dataset.dx * sport.length / 28, p.y + +button.dataset.dy * sport.length / 28);
      round.picked = true;
      announceDrag();
      paintPractice();
    });
    const reset = $('#zet-terug', root);
    if (reset) reset.onclick = () => { round.actors = structuredClone(round.start); round.picked = null; announceDrag(); paintPractice(); };
    form.onsubmit = event => { event.preventDefault(); check(); };
    const hintButton = $('#vraaghint', root);
    if (hintButton) hintButton.onclick = () => {
      round.feedback = `<strong>Hint.</strong> ${q.hint}`;
      round.kind = 'hint';
      round.hint = true;
      const fb = $('#vraagfb', root);
      fb.className = 'fb hint';
      fb.innerHTML = round.feedback;
    };
    const next = $('#volgende-vraag', root);
    if (next) next.onclick = () => {
      round.i++;
      if (round.i === size) {
        const sport = round.sport;
        progress[sport] ||= {};
        progress[sport][round.ronde] = Math.max(progress[sport][round.ronde] ?? 0, round.correct);
        opslag.schrijf('voortgang', progress);
      } else loadQuestion();
      renderPractice();
      focusHeading(root);
    };
    $('#stop-ronde', root).onclick = () => { round = null; render(); focusHeading(root); };
    if (q.type === 'sleep') announceDrag();
    paintPractice();
  }

  function announceDrag() {
    const out = $('#sleep-plek');
    if (!out || !round) return;
    const p = round.actors[round.q.speler];
    const zone = zoneOf(round.sport, p);
    const name = zone >= 0 ? zoneLayout(round.sport).names[zone] : 'buiten de vakken';
    out.textContent = `Speler ${round.q.speler.slice(1)} staat nu in: ${name}.`;
  }

  function clearBad() {
    if (round.kind === 'bad' || round.kind === 'hint') {
      round.kind = '';
      round.feedback = '';
      const fb = $('#vraagfb');
      if (fb) { fb.className = 'fb'; fb.innerHTML = ''; }
    }
  }

  function pickZone(zone) {
    if (round.solved || zone < 0) return;
    round.picked = zone;
    clearBad();
    sections.oefen.querySelectorAll('[data-zone]').forEach(button => button.setAttribute('aria-pressed', String(+button.dataset.zone === zone)));
    paintPractice();
  }

  function check() {
    const q = round.q;
    const fb = $('#vraagfb');
    if (round.picked == null || round.picked === '') {
      fb.className = 'fb warn';
      fb.innerHTML = `<strong>Nog geen antwoord.</strong> ${q.type === 'zone' ? 'Kies eerst een vak.' : q.type === 'speler' ? 'Kies eerst een speler.' : q.type === 'sleep' ? 'Verplaats eerst de speler.' : 'Kies eerst een antwoord.'}`;
      return;
    }
    const answer = q.type === 'sleep' ? null : round.picked;
    const result = beoordeel(round.sport, q, answer, round.actors, round.roles, {druk: round.druk});
    if (result.goed) {
      round.solved = true;
      if (!round.missed) { round.correct++; round.streak++; } else round.streak = 0;
      let extra = '';
      if (!round.missed && round.streak >= 2 && hulp < 2) {
        hulp++;
        round.streak = 0;
        opslag.schrijf('hulp', hulp);
        extra = ` Het gaat goed, dus je krijgt minder hulp. Hulp staat nu op: ${hulpNamen[hulp]}.`;
      }
      round.feedback = `<strong>Goed.</strong> ${result.tekst}${extra} Ga door naar de volgende vraag.`;
      round.kind = 'good';
      renderPractice();
      $('#volgende-vraag')?.focus({preventScroll:true});
    } else {
      const first = !round.missed;
      round.missed = true;
      round.streak = 0;
      let extra = '';
      if (first && hulp > 0) {
        hulp--;
        opslag.schrijf('hulp', hulp);
        extra = ` Je krijgt wat meer hulp. Hulp staat nu op: ${hulpNamen[hulp]}.`;
      }
      round.feedback = `<strong>Nog niet.</strong> ${result.tekst} Kijk opnieuw naar het bord en probeer het nog een keer.${extra}`;
      round.kind = 'bad';
      if (q.type === 'sleep') { round.actors = structuredClone(round.start); round.picked = null; }
      renderPractice();
      $('#vraagfb')?.focus?.();
    }
  }

  // Klikken en slepen op het bord tijdens Oefenen.
  field.view.addEventListener('pointerdown', event => {
    if (tab !== 'oefen' || !round || round.i >= round.items.length || round.solved || !event.isPrimary) return;
    const q = round.q;
    const p = field.toField(event);
    if (!Number.isFinite(p.x)) return;
    if (q.type === 'zone') pickZone(zoneOf(round.sport, p));
    if (q.type === 'speler') {
      const team = q.team || (q.bord.A ? 'A' : 'B');
      const hit = Object.entries(round.actors).filter(([key]) => key !== 'bal' && key[0] === team)
        .sort(([, a], [, b]) => distance(a, p) - distance(b, p))[0];
      if (hit && distance(hit[1], p) <= p.hitRadius * 1.2) {
        round.picked = hit[0];
        clearBad();
        const select = $('#speler-keuze');
        if (select) select.value = hit[0];
        paintPractice();
      }
    }
    if (q.type === 'sleep' && distance(round.actors[q.speler], p) <= p.hitRadius * 1.3) {
      round.drag = {pointer:event.pointerId, dx:p.x - round.actors[q.speler].x, dy:p.y - round.actors[q.speler].y};
      field.view.setPointerCapture(event.pointerId);
      event.preventDefault();
    }
  });
  field.view.addEventListener('pointermove', event => {
    if (tab !== 'oefen' || !round?.drag || round.drag.pointer !== event.pointerId) return;
    const p = field.toField(event);
    round.actors[round.q.speler] = position(sports[round.sport], p.x - round.drag.dx, p.y - round.drag.dy);
    round.picked = true;
    paintPractice();
  });
  const stopDrag = event => {
    if (tab !== 'oefen' || !round?.drag || round.drag.pointer !== event.pointerId) return;
    round.drag = null;
    clearBad();
    announceDrag();
  };
  for (const type of ['pointerup', 'pointercancel']) field.view.addEventListener(type, stopDrag);

  const terug = UitlegHulp.hervat(), hervatModule = terug && kiesStap(terug);
  if (hervatModule) history.replaceState(null, '', `#${hervatModule.id}/uitleg`);
  chooseFromHash();
}

const docent = `
  <p><strong>Doel.</strong> Leerlingen leren de gedachte achter een opstelling: waarom je hem kiest, sterke en zwakke kanten, welke tactiek eruit volgt en hoe je dat traint. Volledig uitgewerkt zijn voetbal (4-4-2, 4-3-3, 3-5-2, met de KNVB-teamfuncties), hockey (K-1-3-3-3, K-3-1-3-3, K-3-4-3, K-1-3-4-2, plus de kaarten <em>Druk zetten naar de forehand</em> en <em>Uitverdedigen met drie</em>), volleybal (5-1, 6-2, 4-2, rotatie, opstellingsfout en verdedigingszones) en basketbal (5 buiten, 4 buiten 1 binnen, mandekking, 2-3 zone en helpverdediging). Handbal heeft nog een korte versie.</p>
  <p><strong>Leerdoelen.</strong> Vmbo LO1/K/4 Spel (doelspelen en terugslagspelen, regelende taken). Havo/vwo BSM B1 Spelen en C2 begeleider/coach. Conceptkerndoel 43A beweegthema's doelspelen en wegspelen (SLO 2025, nog niet vastgesteld).</p>
  <p><strong>Overtal per zone.</strong> Het veld is verdeeld in vakken: voetbal en hockey 3 × 3 (lengte en breedte in drieën); basketbal en handbal alleen de aanvalshelft (basketbal: links, midden, rechts en binnen 4,9 m van de ring; handbal: links, midden, rechts, binnen of buiten 9 m van het doel); volleybal drie stroken aan het net. Het lab telt veldspelers per vak; keepers tellen niet mee. Bij volleybal telt het aanvallers van A (zonder spelverdeler) tegen blokkers van B aan het net. Dit is een vereenvoudiging: in een echte wedstrijd verschuift alles met de bal. De opstellingen staan in een "middenblok": beide teams compact rond het midden.</p>
  <p><strong>Druk zetten (hockey).</strong> Team A zet druk op team B. De grens ligt bij volle druk 20 m voor de achterlijn van B, bij ¾-druk halverwege de 23-meterlijn en de middenlijn en bij halve druk op de middenlijn. Het model schuift het blok van A naar die grens, maakt het iets compacter en verschuift het naar de forehandkant (voor A rechts, onder in beeld). De speler van A die het dichtst bij de bal komt, wordt het point; twee spelers zetten de passlijnen naar de middenkant dicht; de dichtstbijzijnde ontvanger aan de forehandkant blijft bewust open, met twee spelers van A in de buurt (de val). Dit is een schematische weergave, geen exacte uitwerking van één bron.</p>
  <p><strong>Opstellingsfout (volleybal).</strong> Het lab controleert de opstelling op het moment van de opslag volgens de FIVB-spelregels 2025-2028 (regel 7.4). Alleen het ontvangende team kan een opstellingsfout maken: elke voorspeler dichter bij het net dan de achterspeler achter hem (4–5, 3–6, 2–1) en in elke rij de goede volgorde van links naar rechts. Het serverende team mag sinds 2025 overal in het eigen veld staan; de serveervolgorde blijft gelden. In Vrij proberen kies je welk team opslaat. In Uitleg en Oefenen ontvangt team A. <em>A naar vaste plekken</em> laat zien waar spelers na de opslag naartoe gaan; vóór de opslag geeft dat meestal een fout als A ontvangt.</p>
  <p><strong>Modelgrenzen tactiekbord.</strong> Veldmaten in meter. Afstand tot druk is de afstand van de speler bij de bal tot de dichtstbijzijnde tegenstander; de dichtstbijzijnde speler geldt als balbezitter. Ruimte langs pass is de kortste afstand van een tegenstander tot het rechte lijnstuk naar de geselecteerde medespeler. Dat zegt niets over interceptietijd. Het bord past geen spelregels toe en rekent geen botsingen, balhoogte of automatische reacties. Routes duren samen vijf seconden; opnames verbinden posities lineair.</p>
  <p><strong>Oefenen.</strong> Drie rondes per sport (herkennen, overtal en ruimte, tactiek kiezen), ${Object.values(vragen).map(list => list.length).join(', ')} vragen voor voetbal, basketbal, volleybal, hockey en handbal. Zone- en sleepvragen worden door het model nagekeken, dus de feedback noemt de echte telling. De hulp past zich aan: twee keer achter elkaar goed geeft minder hulp, een fout geeft meer hulp. Voortgang staat alleen in deze browser (localStorage).</p>
  <p><strong>Bronnen en eerlijkheid.</strong> Alle teksten en schetsen zijn eigen formulering; er is niets letterlijk overgenomen.</p>
  <ul>
    <li><a href="https://www.knvb.nl/downloads/bestand/19003/overzicht-teamfuncties-en-doelstellingen">KNVB · Overzicht teamfuncties en doelstellingen</a> (aanvallen, verdedigen, omschakelen; positiespel en dieptespel in de opbouw).</li>
    <li><a href="https://www.knvb.nl/assist/trainersdashboard/kennisbank/31/de-opstelling">KNVB · De opstelling</a> (notatie 1-4-3-3; opstelling geeft spelers houvast over ruimte en taak).</li>
    <li><a href="https://www.knvb.nl/assist-trainers/de-voetbalvisie-van-de-knvb">KNVB · De voetbalvisie</a> (leren in echte spelsituaties).</li>
    <li><a href="https://www.knvb.nl/content/115a-3-tegen-3-met-2-kaatsers-positiespel">KNVB · Oefenvorm 3 tegen 3 met 2 kaatsers (positiespel)</a>; de vorm in het lab is in eigen woorden en met andere getallen beschreven.</li>
    <li>Bradley, P.S. e.a. (2011). The effect of playing formation on high-intensity running and technical profiles in English FA Premier League soccer matches. <em>Journal of Sports Sciences</em>, 29(8), 821–830. <a href="https://read.qxmd.com/read/21512949/the-effect-of-playing-formation-on-high-intensity-running-and-technical-profiles-in-english-fa-premier-league-soccer-matches">samenvatting</a>.</li>
    <li>Rondo: een algemeen bekende trainingsvorm. Ik vond geen openbare KNVB-pagina die de rondo als zodanig beschrijft; de beschrijving is daarom algemeen gehouden.</li>
    <li>Hockey: <em>SAHA Level 1 Coaching Manual</em> (South African Hockey Association, ontwikkeld met de KNHB), deel 3 Game concepts: opstellingen K-1-3-3-3, K-3-1-3-3, K-3-4-3 en K-1-3-4-2 met voor- en nadelen, middenveldvormen, taken per positie met en zonder bal, begrippen bij verdedigen, volle, ¾- en halve druk met het point, en uitverdedigen onder druk. Aangeleverd door de docent; niet openbaar gelinkt.</li>
    <li>Hockey: Hockeywerkt (We Are Hockey), <em>C-B-A training 9: Hoge druk op de forehand</em>. Opbouw van storen op de forehandkant en de taken van de drie drukzetters. De oefenvorm in het lab is een eigen variant. Aangeleverd door de docent.</li>
    <li>Hockey: TheHockeySite, trainingsplan <em>Outletting with a back 3</em> (game line, passtechnieken en een partijvorm tegen verschillende vormen van druk). De beschrijving van de game line en de oefenvormen zijn in eigen woorden. Aangeleverd door de docent.</li>
    <li>Volleybal: <em>Het 5-1 systeem</em> (clubdocument over positiespel, auteur niet vermeld): 5-1 naast 6-2 en 4-2, rotaties, vaste plekken na de opslag en opstellingsfouten. Aangeleverd door de docent.</li>
    <li>Volleybal: Volley Vlaanderen, <em>Spelverdeling – de technische lijn omgezet in concrete oefenstof</em> (clinic bovenbouw 2018-2019): aanvalstempo's (hoog ongeveer 1,6 s, half 1,2 s, eerste tempo 0,5 s), spreiding en overload, inlopen van de spelverdeler. Aangeleverd door de docent.</li>
    <li>Volleybal: technische lijn <em>Verdediging</em> (leerplandoelen; uitgever staat niet op het document, vermoedelijk Volley Vlaanderen): zones van lijn-, diagonaal- en middenverdediger, vrije blokker, tipballen en blokopties. Aangeleverd door de docent.</li>
    <li>Volleybal: <a href="https://www.fivb.com/volleyball/the-game/official-volleyball-rules/">FIVB · spelregels 2025-2028</a> (posities, rotatie, opstellingsfout van het ontvangende team op het moment van de opslag, achterspelers mogen niet blokkeren of vóór de aanvalslijn boven de netrand aanvallen).</li>
    <li>Basketbal: <em>De 5-out offense</em> (Nederlandstalig trainersdocument, auteur niet vermeld): vijf vaste plekken, pass en snijd, plek vullen, backdoor, de penetratiehoek, opspotten en de rebound-organisatie met safety. Aangeleverd door de docent.</li>
    <li>Basketbal: WABC/FIBA, <em>Coaches Manual Level 1</em>, hoofdstukken Defensive tactics and strategies (mandekking, passes van de bal, ontzeggen en open houding, bewegen bij de pass, helplijn, helpen en herstellen, de helper helpen, waarom zone onder 15 jaar wordt afgeraden) en Offensive tactics (spacing, pass and cut, 5 out). Aangeleverd door de docent.</li>
    <li>Basketbal: Vlaamse Basketballiga, <em>Basketbal: oefeningen en spelvormen voor kinderen tot 12 jaar</em> (2012, preview). Bekeken; de preview bevat vooral balvaardigheid en geen tactiek, dus er is niets uit overgenomen.</li>
    <li>Basketbal: <a href="https://www.basketball.nl/documents/80/ReaderLesgevenBT3_versie220911.pdf">NBB · Reader Lesgeven BT3</a> (mandekking, screens, give-and-go).</li>
    <li>Basketbal 2-3 zone (sterk bij de basket, zwak in hoeken en op vleugels): ook <a href="https://www.breakthroughbasketball.com/defense/2-3zone">Breakthrough Basketball · 2-3 zone</a>, een trainerswebsite.</li>
    <li>Handbal: verdedigingssystemen 6-0, 5-1 en 3-2-1 volgens <a href="https://de.wikibooks.org/wiki/Handball_%E2%80%93_Taktik_f%C3%BCr_Jugendliche:_Die_Systeme">Wikibooks · Handball – Taktik für Jugendliche</a> en de oefenvorm overgeven-overnemen (<a href="https://www.sportplan.net/drills/Handball/nl/548-6-0-dekking/overgeven-overnemen-611.jsp">Sportplan</a>). Een NHV-bron vond ik niet; dit is geen bondsbron.</li>
    <li>Veldmaten: <a href="https://www.theifab.com/laws/latest/the-field-of-play/">IFAB</a>, <a href="https://www.fiba.basketball/en/landing/official-basketball-rules">FIBA</a>, <a href="https://www.fih.hockey/about-fih/official-documents">FIH</a>, <a href="https://www.ihf.info/regulations-documents/361">IHF</a>.</li>
  </ul>
  <p><strong>Voor in de les.</strong> Laat leerlingen in Vrij proberen eerst voorspellen waar overtal ontstaat en het daarna laten tellen. De oefenvormen in de Uitleg zijn bedoeld als startpunt voor de gymzaal; pas veldmaat en aantallen aan je groep aan.</p>`;

start();
