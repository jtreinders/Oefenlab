/* Leerlijnen van alle vakken: niveau kiezen, stappen afvinken en een link delen. De stappen zelf staan in index.html (gebouwd). */
(function () {
  const NIVEAUS = [{id: 'basis', naam: 'basis'}, {id: 'kader', naam: 'kader'}, {id: 'gt', naam: 'gl/tl'}, {id: 'havo', naam: 'havo'}, {id: 'vwo', naam: 'vwo'}];
  const inPagina = document.getElementById('niv').dataset.niveaus.split(' ');
  const LIJST = NIVEAUS.filter(n => inPagina.includes(n.id));
  const TEKST = {C: 'Centraal examen', S: 'Schoolexamen', K: 'Schoolexamen, keuze', '-': 'Extra'};
  const SLEUTEL = 'leerlijnen_' + document.body.dataset.vak;
  const alle = (s, in_ = document) => [...in_.querySelectorAll(s)];
  let gedaan = {};
  try { gedaan = JSON.parse(localStorage.getItem(SLEUTEL)) || {}; } catch (e) { /* geen opslag */ }

  let niv = Niveau.start(LIJST, null);
  const link = new URLSearchParams(location.search).get('niveau');
  if (LIJST.some(n => n.id === link)) Niveau.bewaar(LIJST, link);   // een gedeelde link geldt ook voor de labs die je daarna opent

  const groepVan = id => ['havo', 'vwo'].includes(id) ? id : 'vmbo';
  /* Een link naar een leerlijn van een ander schooltype opent dat schooltype. */
  const doel = document.getElementById(location.hash.slice(1)), doelgroep = doel?.closest('.groep')?.dataset.soort;
  if (doelgroep && doelgroep !== groepVan(niv)) {
    niv = doelgroep === 'vmbo' ? LIJST[0].id : doelgroep;
    if (doelgroep !== 'vmbo') Niveau.bewaar(LIJST, niv);
  }

  function toonNiveau() {
    const i = LIJST.findIndex(n => n.id === niv);
    alle('.groep').forEach(g => { g.hidden = g.dataset.soort !== groepVan(niv); });
    alle('#niv button').forEach(b => b.setAttribute('aria-pressed', b.dataset.niv === niv));
    alle('.stap').forEach(li => {
      const codes = li.dataset.examen, code = codes.length > 1 ? codes[i] || codes[0] : codes, label = li.querySelector('.ex');
      label.textContent = TEKST[code];
      label.classList.toggle('extra', code === '-');
    });
  }
  function toonStand() {
    alle('.stap').forEach(li => {
      const klaar = !!gedaan[li.dataset.lab];
      li.classList.toggle('klaar', klaar);
      li.querySelector('input').checked = klaar;
    });
    alle('.lijn').forEach(s => {
      document.querySelector(`[data-tel="${s.id}"]`).textContent = `(${alle('.klaar', s).length} van ${alle('.stap', s).length} gedaan)`;
    });
  }

  LIJST.forEach(n => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = n.naam; b.dataset.niv = n.id;
    b.addEventListener('click', () => {
      niv = n.id; Niveau.bewaar(LIJST, niv);
      const u = new URL(location.href);
      if (u.searchParams.has('niveau')) { u.searchParams.set('niveau', niv); history.replaceState(history.state, '', u); }
      toonNiveau();
    });
    document.getElementById('niv').append(b);
  });
  document.getElementById('nivkeuze').hidden = false;

  alle('.stap').forEach(li => {
    li.querySelector('.ol-check').hidden = false;
    li.querySelector('input').addEventListener('change', e => {
      if (e.target.checked) gedaan[li.dataset.lab] = 1; else delete gedaan[li.dataset.lab];
      try { localStorage.setItem(SLEUTEL, JSON.stringify(gedaan)); } catch (err) { /* zonder opslag werkt het tot je de pagina sluit */ }
      toonStand();
    });
  });

  alle('.lijn').forEach(s => {
    const knop = s.querySelector('.deel'), melding = s.querySelector('.melding');
    knop.hidden = false;
    knop.setAttribute('aria-describedby', 'kop-' + s.id);
    knop.addEventListener('click', async () => {
      const u = new URL(location.href);
      u.search = '?niveau=' + niv; u.hash = s.id;
      melding.textContent = '';
      try { await navigator.clipboard.writeText(u.href); melding.textContent = '✓ Link gekopieerd'; }
      catch (e) { melding.textContent = 'Kopieer deze link: ' + u.href; melding.style.overflowWrap = 'anywhere'; }
    });
  });
  toonNiveau();
  toonStand();
  if (doelgroep) doel.scrollIntoView();
})();
