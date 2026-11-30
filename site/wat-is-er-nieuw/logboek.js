(function () {
  'use strict';

  const blok = document.querySelector('[data-logboek]');
  if (!blok) return;

  const map = new URL('.', document.currentScript.src);
  const site = new URL('..', map);
  const berichtenvak = blok.querySelector('[data-berichten]');
  const melding = blok.querySelector('[data-melding]');
  const typen = {
    nieuw: ['+', 'Nieuw'],
    verbeterd: ['↑', 'Verbeterd'],
    opgelost: ['✓', 'Opgelost']
  };
  const datumformaat = new Intl.DateTimeFormat('nl-NL', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  });

  function element(tag, tekst = '', klasse = '') {
    const node = document.createElement(tag);
    node.textContent = tekst;
    if (klasse) node.className = klasse;
    return node;
  }

  function datum(datumtekst) {
    const tijd = element('time', datumformaat.format(new Date(datumtekst)));
    tijd.dateTime = datumtekst;
    return tijd;
  }

  function kaart(bericht, compact) {
    const rij = element('li', '', 'logboek-bericht');
    const meta = element('div', '', 'logboek-meta');
    const [icoon, label] = typen[bericht.type];
    const type = element('span', '', 'logboek-type logboek-' + bericht.type);
    const symbool = element('span', icoon);
    symbool.setAttribute('aria-hidden', 'true');
    type.append(symbool, label);
    meta.append(type);
    if (compact) meta.append(datum(bericht.publicatiedatum));

    const inhoud = element('div', '', 'logboek-inhoud');
    const kop = element('h3');
    if (bericht.url) {
      const link = element('a', bericht.onderdeel);
      link.href = new URL(bericht.url, site);
      kop.append(link);
    } else {
      kop.textContent = bericht.onderdeel;
    }
    const uitleg = element('p');
    uitleg.append(element('strong', bericht.titel), ' ', bericht.omschrijving);
    inhoud.append(kop, uitleg);
    rij.append(meta, inhoud);
    return rij;
  }

  function archief(berichten) {
    const filters = blok.querySelector('form');
    const vak = filters.elements.vak;
    const type = filters.elements.type;
    const meer = blok.querySelector('.logboek-meer');
    const beschikbareVakken = new Set(berichten.map(bericht => bericht.vak));
    for (const { id, naam } of window.VAKKEN) {
      if (beschikbareVakken.has(id)) vak.add(new Option(naam, id));
    }
    if (beschikbareVakken.has(null)) vak.add(new Option('Algemeen', 'algemeen'));
    for (const [id, [, naam]] of Object.entries(typen)) type.add(new Option(naam, id));

    const paginagrootte = 12;
    let grens = paginagrootte;
    function render(eersteNieuwe = -1) {
      const resultaat = berichten.filter(bericht =>
        (!vak.value || (bericht.vak ?? 'algemeen') === vak.value) &&
        (!type.value || bericht.type === type.value));

      const getoond = resultaat.slice(0, grens);
      const groepen = new Map();
      for (const [index, bericht] of getoond.entries()) {
        let lijst = groepen.get(bericht.publicatiedatum);
        if (!lijst) {
          lijst = element('ul', '', 'logboek-lijst');
          groepen.set(bericht.publicatiedatum, lijst);
        }
        const rij = kaart(bericht, false);
        if (index === eersteNieuwe) rij.tabIndex = -1;
        lijst.append(rij);
      }

      berichtenvak.replaceChildren();
      for (const [dag, lijst] of groepen) {
        const groep = element('section', '', 'ol-card logboek-groep');
        const kop = element('h2', '', 'logboek-datum');
        kop.id = 'datum-' + dag;
        kop.append(datum(dag));
        groep.setAttribute('aria-labelledby', kop.id);
        groep.append(kop, lijst);
        berichtenvak.append(groep);
      }

      const aantal = resultaat.length;
      melding.textContent = aantal === 0
        ? (vak.value || type.value ? 'Geen wijzigingen met deze filters.' : 'Er zijn nog geen wijzigingen gepubliceerd.')
        : `${getoond.length} van ${aantal} ${aantal === 1 ? 'wijziging' : 'wijzigingen'}`;
      meer.hidden = getoond.length === aantal;
      if (eersteNieuwe >= 0) berichtenvak.querySelector('[tabindex="-1"]')?.focus();
    }

    filters.addEventListener('submit', event => event.preventDefault());
    filters.addEventListener('change', () => {
      grens = paginagrootte;
      render();
    });
    filters.addEventListener('reset', event => {
      event.preventDefault();
      vak.value = '';
      type.value = '';
      grens = paginagrootte;
      render();
    });
    meer.addEventListener('click', () => {
      const eersteNieuwe = grens;
      grens += paginagrootte;
      render(eersteNieuwe);
    });
    filters.hidden = !berichten.length;
    render();
  }

  fetch(new URL('berichten.json', map), { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error('Logboek niet beschikbaar');
      return response.json();
    })
    .then(berichten => {
      if (blok.dataset.logboek === 'archief') {
        archief(berichten);
        return;
      }
      const lijst = element('ul', '', 'logboek-lijst');
      lijst.append(...berichten.slice(0, 5).map(bericht => kaart(bericht, true)));
      berichtenvak.append(lijst);
      if (!berichten.length) {
        melding.hidden = false;
        melding.textContent = 'Er zijn nog geen wijzigingen gepubliceerd.';
      }
    })
    .catch(() => {
      melding.hidden = false;
      melding.textContent = 'De wijzigingen konden niet worden geladen. Probeer het later opnieuw.';
    });
})();
