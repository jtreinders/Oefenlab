/* Niveau — één niveaukeuze voor alle labs (besluit JT 28-12-2026, zie LABSTIJL.md §4a).

   De leerling kiest één keer. De browser onthoudt dat in localStorage (oefenlab_niveau) en elk volgend lab opent daarop.
   Volgorde bij het openen: ?niveau= in de link, dan de keuze op de site, dan de laatste keuze in dit lab, dan het eerste (laagste) niveau.

   Gebruik (gewoon script of `import '../gedeeld/niveau.js'`). LIJST is de lijst niveaus van het lab, van laag naar hoog:
     const LIJST = [{id: 'vmbo', naam: 'vmbo'}, {id: 'hv', naam: 'havo/vwo', extra: 'brekingsindex en de wet van Snellius'}];
     let NIV = Niveau.start(LIJST, eigenKeuze);   // eigenKeuze: het id dat dit lab zelf bewaarde, of null
     Niveau.bewaar(LIJST, NIV);                   // na een klik op een niveauknop
     Niveau.regel(LIJST, NIV);                    // zet of ververst de regel "Extra op havo/vwo: …" onder de kop
     Niveau.label(LIJST, NIV, id => boolean);     // label bij een stap of oefening; de functie zegt of hij op dat niveau voorkomt
     Niveau.paginas(LIJST, 'vmbo');               // niveaus op een eigen pagina: {id: 'havo', naam: 'havo', pagina: 'vwo.html?niveau=havo'}
     Niveau.moeilijkheid(TAB === 'oefen');        // alleen de vragen verschillen: de keuze heet Moeilijkheid en staat alleen bij Oefenen
   Een samengevoegd niveau houdt zijn oude ids in `ook`, zodat links en voortgang blijven werken: {id: 'havo', naam: 'havo/vwo', ook: ['vwo']}.
   Het naamveld bepaalt bij welk schooltype een niveau hoort; met `soort: ['gt']` geef je dat zelf op. */
(function () {
  const SLEUTEL = 'oefenlab_niveau';
  const VMBO = ['basis', 'kader', 'gt'];
  function soorten(n) {
    if (n.soort) return n.soort;
    const t = String(n.naam).toLowerCase(), uit = [];
    if (/klas ?1|onderbouw/.test(t)) uit.push('klas12');
    if (/basis|\bbb\b|\bb\/k/.test(t)) uit.push('basis');
    if (/kader|\bkb\b|\bb\/k/.test(t)) uit.push('kader');
    if (/\b(gl|tl|gt)\b/.test(t)) uit.push('gt');
    if (/vmbo/.test(t) && !uit.length) uit.push(...VMBO);
    if (/havo/.test(t)) uit.push('havo');
    if (/vwo/.test(t)) uit.push('vwo');
    if (/mbo/.test(t.replace(/vmbo/g, ''))) uit.push('mbo');
    if (/hbo|\bwo\b/.test(t)) uit.push('hbo');
    return uit;
  }
  function gekozen() {
    try { const x = JSON.parse(localStorage.getItem(SLEUTEL) || '[]'); return Array.isArray(x) ? x : []; } catch (e) { return []; }
  }
  const vind = (lijst, id) => lijst.find(n => n.id === id || (n.ook || []).includes(id));
  function start(lijst, eigen) {
    let link = null;
    try { link = new URLSearchParams(location.search).get('niveau'); } catch (e) { /* geen link */ }
    const site = gekozen(), past = lijst.filter(n => soorten(n).some(s => site.includes(s)));
    const eigenN = vind(lijst, eigen);
    return (vind(lijst, link) || (past.includes(eigenN) ? eigenN : past[0]) || eigenN || lijst[0]).id;
  }
  /* Kiest een leerling "havo/vwo" nadat hij eerder "vwo" koos, dan blijft de site vwo onthouden. */
  function bewaar(lijst, id) {
    const n = vind(lijst, id), nieuw = n ? soorten(n) : [];
    if (!nieuw.length) return;
    const oud = gekozen();
    if (oud.length && oud.every(s => nieuw.includes(s))) return;
    try { localStorage.setItem(SLEUTEL, JSON.stringify(nieuw)); } catch (e) { /* zonder opslag werkt het lab ook */ }
  }
  function regel(lijst, id, kop = document.querySelector('header.top')) {
    if (!kop) return;
    let p = document.getElementById('nivextra');
    if (!p) { p = document.createElement('p'); p.id = 'nivextra'; p.className = 'nivextra'; kop.after(p); }
    const n = vind(lijst, id);
    p.hidden = !n?.extra;
    p.textContent = '';
    if (n?.extra) { const b = document.createElement('b'); b.textContent = `Extra op ${n.naam}: `; p.append(b, n.extra.replace(/\.?$/, '.')); }
  }
  function label(lijst, id, heeft) {
    const i = lijst.findIndex(n => heeft(n.id));
    if (i < 1 || !vind(lijst, id)) return '';
    return ` <span class="nivlabel">${i === lijst.length - 1 ? '' : 'vanaf '}${lijst[i].naam}</span>`;
  }
  /* Niveaus op een eigen pagina. Een klik op zo'n niveaulink wordt onthouden. Met `hier` (het niveau van deze pagina) gaat een leerling
     die eerder een ander niveau koos meteen naar die pagina. Een oude link met ?niveau= gaat naar de goede pagina, met de rest van de link erbij.
     Verder niet bij een link met ? of #, en niet als hij terugkomt van een hulplink. `eigen` is het niveau dat dit lab zelf bewaarde. */
  function paginas(lijst, hier, eigen) {
    document.querySelectorAll('.nivlink').forEach(a => a.addEventListener('click', () => {
      const n = lijst.find(x => x.pagina === a.getAttribute('href'));
      if (n) bewaar(lijst, n.id);
    }));
    if (!hier) return;
    const zoek = new URLSearchParams(location.search), link = vind(lijst, zoek.get('niveau'));
    if (link?.pagina) {
      const doel = new URL(link.pagina, location.href);
      zoek.forEach((w, k) => { if (k !== 'niveau') doel.searchParams.set(k, w); });
      doel.hash = location.hash;
      location.replace(doel.href); return;
    }
    if (location.search || location.hash) return;
    try { if (JSON.parse(sessionStorage.getItem('oefenlab_uitleghulp_terug') || 'null')?.pad === location.pathname) return; } catch (e) { /* geen hulplink */ }
    const site = gekozen(), past = n => soorten(n).some(s => site.includes(s)), eigenN = vind(lijst, eigen);
    if (eigenN && (!site.length || past(eigenN))) { if (eigenN.pagina) location.replace(eigenN.pagina); return; }
    if (!site.length || past(vind(lijst, hier))) return;
    const n = lijst.find(x => x.pagina && past(x));
    if (n) location.replace(n.pagina);
  }
  /* Verschillen alleen de vragen, dan hoort de keuze niet in de kop. Roep dit aan bij elke wissel van tabblad. */
  function moeilijkheid(bijOefenen) {
    const wrap = document.querySelector('#niv')?.closest('.nivwrap'), kop = document.querySelector('header.top');
    if (!wrap) return;
    if (kop?.contains(wrap)) {
      kop.after(wrap); wrap.classList.add('moeilijk');
      wrap.querySelector('span').textContent = 'moeilijkheid van de vragen';
      wrap.querySelector('#niv').setAttribute('aria-label', 'Moeilijkheid van de vragen');
    }
    wrap.hidden = !bijOefenen;
  }
  window.Niveau = {start, bewaar, regel, label, paginas, moeilijkheid, soorten, gekozen};
})();
