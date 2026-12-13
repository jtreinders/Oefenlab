import { getal } from './beeld.js';

const $ = s => document.querySelector(s);
const werkblad = $('#werkblad');
const tabs = [...document.querySelectorAll('[data-tab]')];

export function schuif(s, sleutel, naam, eenheid, min, max, stap) {
  return `<label for="inst-${sleutel}"><span>${naam} <output for="inst-${sleutel}">${getal(s[sleutel])} ${eenheid}</output></span>
    <input id="inst-${sleutel}" type="range" min="${min}" max="${max}" step="${stap}" value="${s[sleutel]}"
      data-instelling="${sleutel}" data-eenheid="${eenheid}" aria-valuetext="${getal(s[sleutel])} ${eenheid}"></label>`;
}

export function keuze(naam, sleutel, opties, waarde) {
  return `<label class="proef-keuze"><span>${naam}</span><select data-instelling="${sleutel}">
    ${Object.entries(opties).map(([k, v]) => `<option value="${k}" ${k === waarde ? 'selected' : ''}>${v}</option>`).join('')}
  </select></label>`;
}

export function knop(actie, tekst, primair = false, uit = false) {
  return `<button type="button" class="btn${primair ? '' : ' sec'}" data-actie="${actie}" ${uit ? 'disabled' : ''}>${tekst}</button>`;
}

// Husselt de volgorde van de antwoorden, zodat het goede antwoord niet steeds op dezelfde plek staat.
function hussel(aantal) {
  const volgorde = [...Array(aantal).keys()];
  for (let i = aantal - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [volgorde[i], volgorde[j]] = [volgorde[j], volgorde[i]];
  }
  return volgorde;
}

// Twee manieren van Oefenen:
// - lab.vragen: één vaste reeks vragen (Osmose, Ademhaling vwo, Temperatuurregeling).
// - lab.routes: een leerpad met meerdere onderdelen. Dan krijgt de leerling ook een hulpkeuze,
//   een hint pas na een klik, feedback per fout antwoord (vraag[7].feedback) en eventueel
//   het beeld al vóór het antwoord (vraag[7].vooraf).
export function startProef(lab) {
  const metRoutes = Array.isArray(lab.routes);
  const sleutel = `${lab.id}-proef-${metRoutes ? 'v2' : 'v1'}`;
  function lees() {
    try { return JSON.parse(localStorage.getItem(sleutel)) || {}; }
    catch { return {}; }
  }
  function bewaar() {
    try { localStorage.setItem(sleutel, JSON.stringify({ tab, toestand, afgerond, les, stap, ronde, beheerst, hulpStart })); }
    catch { /* De proef blijft in het geheugen beschikbaar. */ }
  }

  const opgeslagen = lees();
  let toestand = { ...lab.begin(), ...opgeslagen.toestand };
  let afgerond = opgeslagen.afgerond ?? false;
  let les = lab.lessen[opgeslagen.les] ? opgeslagen.les : 0;
  let stap = lab.lessen[les].stappen[opgeslagen.stap] ? opgeslagen.stap : 0;
  let ronde = opgeslagen.ronde ?? null;
  let beheerst = metRoutes && Array.isArray(opgeslagen.beheerst) ? opgeslagen.beheerst : [];
  let hulpStart = [0, 1, 2].includes(opgeslagen.hulpStart) ? opgeslagen.hulpStart : 0;
  const routeVan = r => (metRoutes && lab.routes[r?.route] ? r.route : 0);
  const vragenVan = r => (metRoutes ? lab.routes[routeVan(r)].vragen : lab.vragen);
  const grensVan = totaal => (metRoutes ? Math.ceil(totaal * 0.8) : totaal - 1);
  if (ronde && ronde.positie > vragenVan(ronde).length) ronde = null;
  let timer = null;
  const linkTab = () => {
    const keuze = location.hash.slice(1) || new URLSearchParams(location.search).get('tab');
    return keuze === 'oefen' ? 'oefenen' : keuze;
  };
  const geldigeTab = id => tabs.some(knop => knop.dataset.tab === id);
  const eerste = linkTab() || opgeslagen.tab;
  let tab = geldigeTab(eerste) ? eerste : 'vrij';
  const hulp = ['Met hulp', 'Minder hulp', 'Zelfstandig'];

  function toonBeeld(uitkomst) {
    const { beeld, tekst, waarden = [], tabel } = uitkomst;
    $('#proef-stadium').innerHTML = beeld;
    const caption = `<p>${tekst}</p>${waarden.length ? `<dl class="proef-metingen">
      ${waarden.map(([naam, waarde]) => `<div><dt>${naam}</dt><dd>${waarde}</dd></div>`).join('')}</dl>` : ''}`;
    const bijschrift = $('#proef-caption');
    if (bijschrift.innerHTML !== caption) bijschrift.innerHTML = caption;
    $('#proef-data').hidden = !tabel;
    $('#proef-tabel').innerHTML = tabel ? `<table class="proef-tabel"><thead><tr>
      ${tabel.kop.map(k => `<th scope="col">${k}</th>`).join('')}</tr></thead><tbody>
      ${tabel.rijen.map(([x, ...rij]) => `<tr><th scope="row">${getal(x)}</th>${rij.map(v => `<td>${getal(v)}</td>`).join('')}</tr>`).join('')}
    </tbody></table>` : '';
  }

  function vrijBeeld() {
    toonBeeld(lab.beeld(toestand));
    const afspelen = werkblad.querySelector('[data-actie="afspelen"]');
    if (afspelen) {
      afspelen.textContent = timer ? 'Pauzeren' : 'Speel af';
      afspelen.setAttribute('aria-pressed', String(Boolean(timer)));
    }
    const stapKnop = werkblad.querySelector('[data-actie="stap"]');
    if (stapKnop) {
      const klaar = lab.klaar?.(toestand) === true;
      stapKnop.setAttribute('aria-disabled', String(klaar));
      afspelen?.setAttribute('aria-disabled', String(klaar));
    }
  }

  function renderVrij() {
    werkblad.innerHTML = `<section class="card proef-kaart">
      <div class="kop"><h2>${lab.proef}</h2><details class="info"><summary aria-label="Hulp bij de proef"><span aria-hidden="true">?</span></summary><div>${lab.tip}</div></details></div>
      <p>Hier zijn geen opgaven en geen score. ${typeof lab.instructie === 'function' ? lab.instructie(toestand) : lab.instructie}</p>
      ${lab.bediening(toestand)}
    </section>
    <section class="card"><h3>Voorspel en onderzoek</h3>${typeof lab.onderzoek === 'function' ? lab.onderzoek(toestand) : lab.onderzoek}</section>`;
    vrijBeeld();
  }

  function renderUitleg() {
    const stappen = lab.lessen[les].stappen;
    const [titel, uitleg, instellingen] = stappen[stap];
    werkblad.innerHTML = `<section class="card walk proef-uitleg">
      <h2>Stap voor stap</h2>
      ${keuze('Kies een voorbeeld', 'les', Object.fromEntries(lab.lessen.map((l,i) => [i,l.naam])), String(les))}
      <p>Stap ${stap + 1} van ${stappen.length}</p>
      <div class="actions proef-dots" aria-label="Stappen">${stappen.map(([naam],i) =>
        `<button class="btn sec" type="button" data-actie="les-${i}" aria-label="Stap ${i+1}, ${naam}" aria-current="${i === stap ? 'step' : 'false'}">${i+1}</button>`).join('')}</div>
      <div class="wstep proef-stap"><h3 id="stap-titel" tabindex="-1">${titel}</h3>${uitleg}</div>
      <div class="actions">${knop('vorige', '← Vorige', false, stap === 0)}
        ${knop('volgende', 'Volgende →', true, stap === stappen.length - 1)}
        ${knop('afspelen', timer ? 'Pauzeren' : 'Speel alles af')}</div>
    </section>${lab.naslag ?? ''}`;
    toonBeeld(lab.beeld({ ...lab.begin(), ...instellingen }));
  }

  function renderLeerpad() {
    const eerste = Math.max(0, lab.routes.findIndex((_, i) => !beheerst[i]));
    werkblad.innerHTML = `<section class="card"><h2>Leerpad</h2>
      <p>Werk van boven naar beneden. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp.</p>
      <label class="proef-keuze proef-hulpkeuze"><span>Hoeveel hulp wil je bij de start?</span>
        <select name="hulp">${hulp.map((naam, i) => `<option value="${i}" ${i === hulpStart ? 'selected' : ''}>${naam}</option>`).join('')}</select></label>
      <p class="proef-hulpuitleg">Met hulp: de knop Hint staat er altijd. Minder hulp: de knop Hint komt na een fout. Zelfstandig: je werkt zonder hint. Bij een fout krijg je weer meer hulp.</p>
      <ol class="path">${lab.routes.map((route, i) => `<li class="${beheerst[i] ? 'mastered' : i === eerste ? 'next' : ''}">
        <span class="lvnum">${beheerst[i] ? '✓' : i + 1}</span>
        <div class="lvtxt"><strong>${route.naam}</strong><p>${route.doel} ${route.vragen.length} vragen.</p></div>
        ${knop(`start-${i}`, 'Start', i === eerste)}</li>`).join('')}</ol></section>`;
  }

  function renderOefenen() {
    const vragen = vragenVan(ronde);
    const totaal = vragen.length;
    const grens = grensVan(totaal);
    const vraag = ronde && vragen[ronde.positie];

    if (!ronde && metRoutes) {
      renderLeerpad();
    } else if (!ronde) {
      werkblad.innerHTML = `<section class="card"><h2>Leerpad</h2>
        <p>Je maakt ${totaal} vragen. Je krijgt minder hulp als het goed gaat. Bij een fout krijg je weer meer hulp.</p>
        <ol class="path"><li class="${afgerond ? 'mastered' : 'next'}"><span class="lvnum">${afgerond ? '✓' : 1}</span>
          <div class="lvtxt"><strong>${lab.proef}</strong><p>${lab.doel}</p></div>
          ${knop('start', 'Start', true)}</li></ol></section>`;
    } else if (!vraag) {
      const score = ronde.resultaten.filter(Boolean).length;
      const volgendeRoute = metRoutes && score >= grens && lab.routes[routeVan(ronde) + 1] ? routeVan(ronde) + 1 : null;
      werkblad.innerHTML = `<section class="card"><h2 id="stap-titel" tabindex="-1">Ronde klaar</h2>
        <p><strong>${score} van ${totaal} in één keer goed.</strong>
        ${score >= grens ? 'Je beheerst dit onderdeel.' : `Oefen nog een keer. Probeer ${grens} vragen in één keer goed te doen.`}</p>
        <ol>${vragen.map((v,i) => `<li>${ronde.resultaten[i] ? '✓ In één keer goed' : '✗ Met herkansing'} · ${v[0]}</li>`).join('')}</ol>
        <div class="actions">${volgendeRoute !== null ? knop(`start-${volgendeRoute}`, 'Volgend onderdeel →', true) : ''}
          ${knop('start', 'Opnieuw', volgendeRoute === null)} ${knop('stop', 'Naar het leerpad')}</div></section>`;
    } else {
      const [titel, context, opties, juist, hint, verklaring, instellingen, extra = {}] = vraag;
      const { gekozen, antwoord, niveau, toonHint } = ronde;
      if (metRoutes) {
        renderRouteVraag(vraag, vragen);
        return;
      }
      const volgorde = ronde.volgorde?.[ronde.positie]?.length === opties.length ? ronde.volgorde[ronde.positie] : opties.map((_,i) => i);
      werkblad.innerHTML = `<section class="card">
        <div class="qhead"><strong>Vraag ${ronde.positie + 1} van ${totaal}</strong>
          <span class="sup"><span aria-hidden="true">${['●●●','●●○','●○○'][niveau]}</span> ${hulp[niveau]}</span>
          ${knop('stop', 'Stoppen')}</div>
        <h2 id="stap-titel" tabindex="-1">${titel}</h2><p>${context}</p>
        <form class="left">
          <fieldset class="proef-antwoorden"><legend>Kies je antwoord</legend>${volgorde.map(i => [opties[i], i]).map(([optie,i]) =>
            `<label><input type="radio" name="antwoord" value="${i}" ${i === gekozen ? 'checked' : ''} ${antwoord === juist ? 'disabled' : ''}>${optie}</label>`).join('')}</fieldset>
          ${niveau === 0 || toonHint ? `<p class="hand">${hint}</p>` : ''}
          <div class="actions">
            <button type="submit" class="btn" ${antwoord === juist ? 'disabled' : ''}>Controleer</button>
            ${niveau === 1 && !toonHint && antwoord !== juist ? knop('hint', 'Hint') : ''}
            ${antwoord === juist ? knop('verder', ronde.positie + 1 === totaal ? 'Bekijk je resultaat' : 'Volgende vraag →', true) : ''}
          </div>
          <div class="fb ${antwoord === juist ? 'good' : antwoord === null ? '' : 'bad'}" id="feedback" aria-live="polite" tabindex="-1">${antwoord === juist ? `<strong>Goed!</strong> ${verklaring}` : antwoord !== null ?
              '<strong>Nog niet goed.</strong> Lees de hint en kies opnieuw.' : ''}</div>
        </form></section>`;
      if (antwoord === juist && instellingen) {
        toonBeeld(lab.beeld({ ...lab.begin(), ...instellingen }));
        return;
      }
    }
    toonBeeld({ beeld: '<div class="stage-msg">Bekijk het model na je antwoord.</div>', tekst: vraag ? 'Denk eerst zelf na.' : lab.doel });
  }

  function renderRouteVraag(vraag, vragen) {
    const [titel, context, opties, juist, hint, verklaring, instellingen, extra = {}] = vraag;
    const { gekozen, antwoord, niveau, toonHint, fout, melding } = ronde;
    const totaal = vragen.length;
    const klaar = antwoord === juist;
    const volgorde = ronde.volgorde?.[ronde.positie]?.length === opties.length ? ronde.volgorde[ronde.positie] : opties.map((_,i) => i);
    const hintKnop = !klaar && !toonHint && (niveau === 0 || (niveau === 1 && fout));
    const uitleg = antwoord === null || klaar ? '' : extra.feedback?.[antwoord] || 'Dit antwoord past niet bij de vraag.';
    const feedback = klaar
      ? `<strong>Goed!</strong> ${verklaring}${melding ? ` <span class="proef-melding">${melding}</span>` : ''}`
      : antwoord !== null ? `<strong>Nog niet goed.</strong> ${uitleg} <span class="proef-volgende">Kies daarna opnieuw.</span>` : '';
    werkblad.innerHTML = `<section class="card">
      <div class="qhead"><strong>${lab.routes[routeVan(ronde)].naam} · vraag ${ronde.positie + 1} van ${totaal}</strong>
        <span class="sup"><span aria-hidden="true">${['●●●','●●○','●○○'][niveau]}</span> ${hulp[niveau]}</span>
        ${knop('stop', 'Stoppen')}</div>
      <h2 id="stap-titel" tabindex="-1">${titel}</h2><p>${context}</p>
      <form class="left">
        <fieldset class="proef-antwoorden"><legend>Kies je antwoord</legend>${volgorde.map(i =>
          `<label><input type="radio" name="antwoord" value="${i}" ${i === gekozen ? 'checked' : ''} ${klaar ? 'disabled' : ''}>${opties[i]}</label>`).join('')}</fieldset>
        ${toonHint && !klaar ? `<p class="fb hint"><strong>Hint:</strong> ${hint}</p>` : ''}
        <div class="actions">
          <button type="submit" class="btn" ${klaar ? 'disabled' : ''}>Controleer</button>
          ${hintKnop ? knop('hint', 'Hint') : ''}
          ${klaar ? knop('verder', ronde.positie + 1 === totaal ? 'Bekijk je resultaat' : 'Volgende vraag →', true) : ''}
        </div>
        <div class="fb ${klaar ? 'good' : antwoord === null ? '' : 'bad'}" id="feedback" aria-live="polite" tabindex="-1">${feedback}</div>
      </form></section>`;
    if (instellingen && (klaar || extra.vooraf)) {
      toonBeeld(lab.beeld({ ...lab.begin(), ...instellingen }));
      return;
    }
    toonBeeld({ beeld: '<div class="stage-msg">Bekijk het model na je antwoord.</div>', tekst: 'Denk eerst zelf na. Voorspel wat er gebeurt.' });
  }

  function stopSpelen() {
    clearInterval(timer);
    timer = null;
  }

  function render() {
    ({ vrij: renderVrij, uitleg: renderUitleg, oefenen: renderOefenen })[tab]();
    bewaar();
  }

  function zetTab(id, focus = false) {
    if (id !== tab) stopSpelen();
    tab = id;
    document.body.dataset.werkvorm = id;
    for (const knop of tabs) {
      const actief = knop.dataset.tab === id;
      knop.tabIndex = actief ? 0 : -1;
      knop.setAttribute('aria-selected', String(actief));
      if (actief) {
        werkblad.setAttribute('aria-labelledby', knop.id);
        if (focus) knop.focus();
      }
    }
    render();
  }

  for (const [i, knop] of tabs.entries()) {
    knop.addEventListener('click', () => zetTab(knop.dataset.tab));
    knop.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const volgende = { Home: 0, End: tabs.length - 1, ArrowLeft: (i+2)%3, ArrowRight: (i+1)%3 }[e.key];
      zetTab(tabs[volgende].dataset.tab, true);
    });
  }
  window.addEventListener('hashchange', () => {
    const keuze = linkTab();
    if (geldigeTab(keuze)) zetTab(keuze);
  });

  werkblad.addEventListener('input', e => {
    const veld = e.target;
    if (tab === 'oefenen' && veld.name === 'hulp') {
      hulpStart = Number(veld.value);
      bewaar();
      return;
    }
    if (tab === 'oefenen' && veld.name === 'antwoord') {
      ronde.gekozen = Number(veld.value);
      bewaar();
      return;
    }
    const instelling = veld.dataset.instelling;
    if (!instelling) return;
    if (tab === 'uitleg') {
      stopSpelen();
      les = Number(veld.value);
      stap = 0;
      render();
      werkblad.querySelector('[data-instelling="les"]').focus();
      return;
    }
    if (veld.type === 'range') {
      toestand[instelling] = veld.valueAsNumber;
      const tekst = `${getal(veld.valueAsNumber)} ${veld.dataset.eenheid}`;
      veld.parentElement.querySelector('output').textContent = tekst;
      veld.setAttribute('aria-valuetext', tekst);
    } else {
      toestand[instelling] = veld.value;
    }
    if (lab.instelling?.(toestand, instelling) === 'opnieuw') {
      // De bediening hangt af van deze keuze (bijvoorbeeld een andere weergave): teken alles opnieuw.
      render();
      werkblad.querySelector(`[data-instelling="${instelling}"]`)?.focus();
      return;
    }
    vrijBeeld();
    bewaar();
  });

  function simuleer() {
    if (!lab.klaar?.(toestand)) lab.actie(toestand, 'stap');
    if (lab.klaar?.(toestand)) stopSpelen();
    vrijBeeld();
    bewaar();
  }

  werkblad.addEventListener('click', e => {
    const button = e.target.closest('[data-actie]');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const actie = button.dataset.actie;
    if (tab === 'vrij') {
      if (actie === 'afspelen') {
        if (timer) stopSpelen();
        else timer = setInterval(simuleer, lab.interval ?? 520);
        vrijBeeld();
      } else if (actie === 'stap') {
        simuleer();
      } else {
        stopSpelen();
        if (actie === 'beginwaarden') {
          toestand = { ...lab.begin(), ...(lab.behoud?.(toestand) ?? {}) };
          render();
          werkblad.querySelector('[data-actie="beginwaarden"]').focus();
        } else {
          lab.actie(toestand, actie);
          vrijBeeld();
          bewaar();
        }
      }
      return;
    }
    if (tab === 'uitleg') {
      const laatste = lab.lessen[les].stappen.length - 1;
      if (actie === 'afspelen' && !timer) {
        if (stap >= laatste) stap = 0;
        timer = setInterval(() => {
          stap++;
          if (stap >= laatste) stopSpelen();
          const focusOpSpelen = werkblad.contains(document.activeElement);
          render();
          if (focusOpSpelen) werkblad.querySelector('[data-actie="afspelen"]').focus();
        }, 5500);
      } else {
        stopSpelen();
        if (actie !== 'afspelen') stap = actie === 'vorige' ? stap - 1 :
          actie === 'volgende' ? stap + 1 : Number(actie.slice(4));
      }
      render();
      if (actie === 'afspelen') werkblad.querySelector('[data-actie="afspelen"]').focus();
      else $('#stap-titel').focus();
      return;
    }

    if (actie === 'start' || actie.startsWith('start-')) {
      const route = actie === 'start' ? routeVan(ronde) : Number(actie.slice(6));
      const nieuw = { route };
      ronde = { route, positie: 0, niveau: metRoutes ? hulpStart : 0, reeks: 0, resultaten: [], gekozen: null, antwoord: null, fout: false,
        toonHint: false, melding: '', volgorde: vragenVan(nieuw).map(v => hussel(v[2].length)) };
    } else if (actie === 'stop') {
      ronde = null;
    } else if (actie === 'hint') {
      ronde.toonHint = true;
    } else if (actie === 'verder') {
      ronde.positie++;
      Object.assign(ronde, { gekozen: null, antwoord: null, fout: false, toonHint: false, melding: '' });
    }
    render();
    ($('#stap-titel') || werkblad.querySelector('[data-actie="start"]'))?.focus();
  });

  werkblad.addEventListener('submit', e => {
    e.preventDefault();
    const feedback = $('#feedback');
    if (ronde.gekozen === null) {
      feedback.className = 'fb hint';
      feedback.innerHTML = '<strong>Kies eerst een antwoord.</strong>';
      feedback.focus();
      return;
    }
    const vragen = vragenVan(ronde);
    const juist = vragen[ronde.positie][3];
    if (ronde.antwoord === juist) return;
    ronde.antwoord = ronde.gekozen;
    if (ronde.antwoord === juist) {
      ronde.resultaten[ronde.positie] = !ronde.fout;
      if (!ronde.fout) {
        ronde.reeks++;
        if (ronde.niveau < 2 && ronde.reeks >= ronde.niveau + 2) {
          ronde.niveau++;
          ronde.reeks = 0;
          if (metRoutes) ronde.melding = `Goed bezig! Bij de volgende vraag krijg je minder hulp: ${hulp[ronde.niveau]}.`;
        }
      }
      if (ronde.resultaten.length === vragen.length) {
        const goed = ronde.resultaten.filter(Boolean).length >= grensVan(vragen.length);
        if (metRoutes) beheerst[routeVan(ronde)] ||= goed;
        else afgerond ||= goed;
      }
    } else {
      ronde.fout = true;
      ronde.reeks = 0;
      ronde.niveau = Math.max(0, ronde.niveau - 1);
      // Zonder routes verschijnt de hint meteen; met routes pas na een klik op Hint.
      if (!metRoutes) ronde.toonHint = true;
    }
    render();
    $('#feedback').focus();
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden || !timer) return;
    stopSpelen();
    if (tab === 'vrij') vrijBeeld();
    else werkblad.querySelector('[data-actie="afspelen"]').textContent = 'Speel alles af';
  });

  $('#docent-inhoud').innerHTML = lab.docent;
  zetTab(tab);
}
