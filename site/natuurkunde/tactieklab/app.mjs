import { $, fmt, metrics, selectField, startLab } from '../../lo/sportlab.mjs';
import {timeline} from '../../lo/sportbeeld.mjs';
import {sports, formation, position, withScenario, rotate, positionOf, distance, routeScene, sceneAt, evidence} from './model.mjs';
import {makeField} from './veld.mjs';
import {modules, scenarios} from './inhoud.mjs';

function connect(viewer, measure) {
  const field = makeField();
  field.view.classList.add('tactiek-veld');
  field.view.style.touchAction = 'none';
  const transport = timeline((time, announce) => {
    if (previewing()) current.playTime = time;
    repaint(announce);
  }, {step:.25});
  const tools = document.createElement('div');
  tools.className = 'sport-tools';
  tools.innerHTML = `<div class="sport-actions">
    <button type="button" class="btn sec" id="teken-route" aria-pressed="false">Route tekenen</button>
    <button type="button" class="btn sec" id="neem-op" aria-pressed="false">Opname starten</button>
    <button type="button" class="btn sec" id="leg-moment-vast">Moment vastleggen</button>
  </div><div class="sport-actions">
    <button type="button" class="btn sec" id="bewerken">Bewerken</button>
    <button type="button" class="btn sec" id="routes-afspelen">Bekijk routes</button>
    <button type="button" class="btn sec" id="opname-afspelen">Bekijk opname</button>
  </div><p class="sport-caption" id="tactiek-status" role="status"></p>`;
  viewer.append(field.view, tools, transport.node);
  const stateBySport = {};
  let id, sport, current, mode, action, step, controlsSlot, actorSelect, recordClock = 0, previewState, routesButton, recordButton, focusReadout;
  const status = text => $('#tactiek-status').textContent = text;
  const active = () => mode === 'vrij' ? current : previewState;
  const scenario = () => scenarios[id][current.scenario];
  const previewing = () => mode === 'vrij' && current.source !== 'edit';

  function build(index, formationName) {
    const setup = scenarios[id][index];
    const layout = formationName || setup.formation || Object.keys(sport.formations)[0];
    const actors = withScenario(id, layout, setup.start);
    return {scenario:index, layout, actors, routes:{}, selected:'bal', drawing:false, recording:false,
      frames:[], duration:5, source:'edit', playTime:0};
  }

  function pose() {
    const state = active();
    if (mode === 'uitleg') return routeScene(state.actors, state.routes, step / 3);
    if (!previewing()) return state.actors;
    return state.source === 'frames' ? sceneAt(state.frames, transport.time) :
      routeScene(state.actors, state.routes, transport.time / state.duration);
  }

  function repaint(announce = true) {
    if (!id) return;
    const state = active();
    const actors = pose();
    const summary = evidence(actors, state.selected);
    const pass = mode === 'vrij' && id !== 'volleybal' && summary.lane != null ? [actors[summary.carrier],actors[state.selected]] : null;
    field.draw(sport, id, actors, mode === 'oefen' ? {} : state.routes, state.selected, state.drawing, pass);
    if (!announce) return;
    const p = actors[state.selected];
    const who = state.selected === 'bal' ? 'Bal' : 'Speler ' + state.selected;
    const values = [['x vanaf linkerlijn', fmt(p.x) + ' m'], ['y vanaf bovenlijn', fmt(p.y) + ' m']];
    if (mode !== 'oefen' && id !== 'volleybal') {
      values.push(['Speler bij bal', summary.carrier], ['Afstand tot druk', fmt(summary.pressure) + ' m']);
      if (summary.lane != null) values.push(['Passafstand (stippellijn)', fmt(summary.pass) + ' m'], ['Ruimte langs pass', fmt(summary.lane) + ' m']);
    }
    if (id === 'volleybal' && mode === 'vrij' && state.selected !== 'bal') {
      values.push(['Dichtstbijzijnde startplek', positionOf(actors, state.selected, formation(id, state.layout)).slice(1)]);
    }
    metrics(measure, `${who} · ${mode === 'vrij' ? scenario().name : 'Voorbeeldopstelling'}`, values);
    field.view.setAttribute('aria-label', `${modules.find(item => item.id === id).name}veld. ${who} op ${fmt(p.x)} meter vanaf links en ${fmt(p.y)} meter vanaf boven.`);
    if (focusReadout && mode === 'vrij') focusReadout.textContent = `${who}: x ${fmt(p.x)} m, y ${fmt(p.y)} m`;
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

  field.view.onpointerdown = event => {
    if (mode !== 'vrij' || previewing() || !event.isPrimary || event.button !== 0) return;
    const p = field.toField(event);
    const hit = Object.entries(current.actors).sort(([ak,a],[bk,b]) =>
      distance(a,p)-distance(b,p) || Number(bk===current.selected)-Number(ak===current.selected))[0];
    if (current.drawing) {
      action = {pointer:event.pointerId, route:true};
      addPoint(pointAt(event));
    } else if (distance(hit[1], p) <= p.hitRadius) {
      action = {pointer:event.pointerId, actor:hit[0], dx:p.x-hit[1].x, dy:p.y-hit[1].y};
      selectActor(hit[0]);
    }
    if (action) field.view.setPointerCapture(event.pointerId);
    repaint();
  };
  field.view.onpointermove = event => {
    if (!action || action.pointer !== event.pointerId) return;
    if (action.route) addPoint(pointAt(event));
    else {
      const p = field.toField(event);
      const capture = performance.now() - recordClock >= 100;
      if (capture) recordClock = performance.now();
      move(action.actor, position(sport, p.x-action.dx, p.y-action.dy), capture);
    }
    repaint(false);
  };
  function endDrag(event) {
    if (!action || action.pointer !== event.pointerId) return;
    if (current.recording && Object.keys(current.actors).some(key =>
      distance(current.actors[key], current.frames.at(-1).actors[key]) > .01)) addFrame();
    action = null;
    updateButtons();
    repaint();
  }
  field.view.onpointerup = endDrag;
  field.view.onpointercancel = endDrag;
  field.view.onlostpointercapture = endDrag;
  routesButton = $('#routes-afspelen');
  recordButton = $('#opname-afspelen');
  routesButton.onclick = () => playTrack('routes');
  recordButton.onclick = () => playTrack('frames');
  $('#bewerken').onclick = edit;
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
    current = stateBySport[id] ||= build(0);
    controlsSlot = root;
    renderControls();
  }

  function renderControls(focus) {
    const root = controlsSlot;
    if (!root) return;
    const task = scenario();
    root.replaceChildren();
    root.append(selectField('Scenario', scenarios[id].map((item, index) => [index, item.name]), current.scenario, value => {
      stateBySport[id] = current = build(+value);
      resetUI('Nieuw scenario geladen.', 'Scenario');
    }), selectField('Startopstelling', Object.keys(sport.formations).map(title => [title,title]), current.layout, value => {
      stateBySport[id] = current = build(current.scenario, value);
      current.actors = formation(id, value);
      resetUI('Startopstelling gewijzigd.', 'Startopstelling');
    }));
    const briefing = document.createElement('details');
    briefing.className = 'card';
    briefing.open = true;
    briefing.innerHTML = `<summary>Onderzoeksopdracht</summary><p>${task.task}</p>
      <button type="button" class="btn sec" id="voorbeeld-routes">Laad voorbeeldroutes</button>
      <button type="button" class="btn sec" id="scenario-herstel">Herstel scenario</button>`;
    root.append(briefing);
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
    root.append(selectField('Speler of bal', Object.keys(current.actors).map(key =>
      [key,key === 'bal' ? 'Bal' : 'Speler ' + key]), current.selected, value => {selectActor(value); repaint();}));
    actorSelect = root.querySelectorAll('select')[2];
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
      for (const key of Object.keys(current.routes)) if (key.startsWith(team)) current.routes[key][0] = current.actors[key];
      if (current.recording) addFrame(1);
      status('Team ' + team + ' is één positie doorgeschoven.');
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

  return {controls, show(module, tab, exampleStep) {
    transport.stop();
    action = null;
    mode = tab;
    step = exampleStep;
    id = module.id;
    sport = sports[id];
    current = stateBySport[id] ||= build(0);
    previewState = build(tab === 'uitleg' && step === 3 ? 1 : 0);
    if (tab === 'uitleg') {
      setRoutes(previewState, scenarios[id][previewState.scenario]);
      if (id === 'volleybal' && step === 3) {
        previewState.actors = rotate(previewState.actors, 'A');
        previewState.routes = {};
      }
    }
    tools.hidden = mode !== 'vrij';
    field.view.style.touchAction = mode === 'vrij' ? 'none' : 'pan-y';
    if (mode === 'vrij') {
      updateButtons();
      if (previewing()) setTrackTime();
    } else transport.node.hidden = true;
    repaint();
  }};
}

function reflection(root, module) {
  const card = document.createElement('section');
  card.className = 'card';
  card.innerHTML = '<h2>Bespreek een spelsituatie</h2><p>Vergelijk twee keuzes en onderbouw je voorkeur met een route of meetwaarde.</p>';
  const all = scenarios[module.id];
  const practice = document.createElement('div');
  const show = index => {
    const scenario = all[index];
    practice.innerHTML = `<p>${scenario.task}</p><div class="sport-actions">${scenario.options.map(([name], i) =>
      `<button type="button" class="btn sec" data-option="${i}">${name}</button>`).join('')}</div>
      <div class="fb" role="status"></div>`;
    practice.querySelectorAll('[data-option]').forEach(button => button.onclick = () => {
      const feedback = $('.fb', practice);
      feedback.className = 'fb info';
      feedback.innerHTML = '<strong>Onderzoek het effect.</strong> ' + scenario.options[button.dataset.option][1];
    });
  };
  card.append(selectField('Kies een situatie', all.map(({name}, i) => [i,name]), 0, show), practice);
  show(0);
  root.append(card);
}

startLab({id:'tactieklab', modules, connect, reflection, sources:`
  <p>Geschikt voor VO, sportopleidingen en mbo. Laat leerlingen één oplossing tekenen, daarna de tegenpartij aanpassen en opnieuw vergelijken. Gebruik meetwaarden als aanleiding voor een gesprek over timing, dekking en ruimte.</p>
  <p>Veldmaten in meter. Afstand tot druk is de afstand van de speler bij de bal tot de dichtstbijzijnde tegenstander. De dichtstbijzijnde speler geldt als balbezitter. Ruimte langs pass is de kortste afstand van een tegenstander tot het rechte lijnstuk naar de geselecteerde medespeler. Dat zegt op zichzelf niets over interceptietijd.</p>
  <p>De bovenaanzichtmodellen vereenvoudigen belijning en startposities. Het bord past geen wedstrijdregels toe en rekent geen botsingen, balhoogte of automatische reacties. Opnames verbinden vastgelegde posities lineair. Routes hebben een gemeenschappelijke speelduur van vijf seconden. Een speler beweegt met constante snelheid langs de eigen lijn.</p>
  <ul><li><a href="https://www.theifab.com/laws/latest/the-field-of-play/">IFAB · speelveld voetbal</a></li>
  <li><a href="https://www.fiba.basketball/en/landing/official-basketball-rules">FIBA · spelregels en veld basketbal</a></li>
  <li><a href="https://www.fivb.com/volleyball/the-game/official-volleyball-rules/">FIVB · posities, rotatie en speelveld</a></li>
  <li><a href="https://www.fih.hockey/about-fih/official-documents">FIH · veldhockeyregels</a></li>
  <li><a href="https://www.ihf.info/regulations-documents/361">IHF · speelveld en spelregels handbal</a></li></ul>`});
