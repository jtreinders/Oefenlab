/* Meer oefenen — een kaart onder Oefenen in een lab, met de oefentoets en een oefenblad in Word per leerdoel.
   (besluit JT 01-01-2027, zie LABSTIJL.md §5a)

   Gebruik, onderaan het lab en vóór terug.js:
     <script src="../gedeeld/meer-oefenen.js" data-na=".layout" defer></script>
   data-na    (mag weg) de kaart komt ná dit element. Zonder data-na komt hij onderaan het paneel van het tabblad Oefenen.
   data-lab   (mag weg) id uit leren/labs.js. Zonder data-lab volgt de kaart de link "Zo leer je dit" (.leren-link),
              ook als die verandert omdat de leerling een ander niveau kiest.
   data-ld    (mag weg, alleen met data-lab) id's van leerdoelen, met een komma ertussen. De kaart gaat dan alleen over die leerdoelen;
              voor een kleine pagina over één onderdeel van een groter lab. Het Word-blad krijgt de titel van de pagina.

   De leerdoelen en vragen komen uit de vragenbanken; welke bij het lab horen staat in leren/labs.js. Hier staat dus geen leerstof.
   Het Word-bestand wordt in de browser gemaakt door toetslab/oefenblad.html, in een onzichtbaar venster. Dat venster en de
   vragen worden pas geladen als iemand "Maak een oefenblad" opent. Er gaat niets naar een server. */
(function () {
  'use strict';
  const script = document.currentScript, GEDEELD = new URL('.', script.src).href, START = new URL('..', GEDEELD).href;
  const VOORKEUR = 'oefenlab_oefenblad';
  const PER_DOEL = [3, 5, 10];
  /* schooltype (gedeeld/niveau.js) → niveaucodes van de vragenbanken, beste eerst */
  const CODES = { klas12: [], basis: ['vmbo-bk'], kader: ['vmbo-kgt', 'vmbo-bk'], gt: ['vmbo-gt', 'vmbo-kgt'], havo: ['havo'], vwo: ['vwo', 'havo'], mbo: ['mbo-23', 'mbo-4'], hbo: ['hbo'] };
  const CSS = `
/* een lab zonder oefenlab.css (Spijsvertering) heeft geen --vak */
.mo{--mo-vak:var(--vak,var(--accent,#15803d));box-sizing:border-box;margin:16px 0 0;padding:16px;background:var(--ol-surface,#fff);border:1px solid var(--ol-line,#c9d4e5);border-radius:10px;color:var(--ol-ink,#16233b);font:400 17px/1.5 var(--ol-font,sans-serif);min-width:0}
.mo h2{margin:0 0 4px;font-size:1.15rem;line-height:1.3}
.mo p{margin:0 0 10px;max-width:68ch}
.mo a{color:var(--mo-vak)}
.mo summary{min-height:44px;display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:700;color:var(--mo-vak)}
.mo summary::before{content:"▸"}
.mo details[open]>summary::before{content:"▾"}
.mo summary::-webkit-details-marker{display:none}
.mo fieldset{border:0;margin:0 0 12px;padding:0;min-width:0}
.mo legend{padding:0;font-weight:700}
.mo label{display:flex;flex-flow:row nowrap;align-items:flex-start;gap:10px;min-height:44px;padding:8px 0;cursor:pointer;max-width:72ch}
.mo input[type=checkbox]{flex:none;width:22px;height:22px;margin:2px 0 0;accent-color:var(--mo-vak)}
.mo .mo-rij{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}
.mo .mo-keus{margin-bottom:12px}
.mo .mo-keus label{padding:0;align-items:center;font-weight:700;white-space:nowrap;flex:none;width:auto}
.mo .mo-keus select{width:auto}
.mo select{min-height:44px;max-width:100%;padding:6px 10px;border:2px solid var(--ol-veldrand,#7d8ca6);border-radius:8px;background:#fff;color:inherit;font:inherit}
.mo button{min-height:44px;padding:8px 16px;border-radius:8px;border:2px solid var(--ol-line,#c9d4e5);background:#fff;color:inherit;font:700 1em/1.2 var(--ol-font,sans-serif);cursor:pointer}
.mo button.mo-hoofd{background:var(--mo-vak);border-color:var(--mo-vak);color:#fff}
.mo button:disabled{opacity:.55;cursor:default}
.mo :focus-visible{outline:3px solid var(--ol-ink,#16233b);outline-offset:2px}
.mo .mo-zacht{color:var(--ol-soft,#55647e);font-size:.94em}
@media print{.mo{display:none}}`;

  const maakEl = (tag, kenmerken, ...inhoud) => {
    const e = document.createElement(tag);
    for (const [k, w] of Object.entries(kenmerken || {})) if (w === true) e.setAttribute(k, ''); else if (w !== false && w != null) e.setAttribute(k, w);
    e.append(...inhoud); return e;
  };
  const lees = () => { try { return JSON.parse(localStorage.getItem(VOORKEUR)) || {}; } catch (e) { return {}; } };
  const bewaar = x => { try { localStorage.setItem(VOORKEUR, JSON.stringify(Object.assign(lees(), x))); } catch (e) { /* zonder opslag werkt het ook */ } };
  const laadScript = url => new Promise((ok, fout) => {
    const s = maakEl('script', { src: url }); s.onload = ok; s.onerror = () => { s.remove(); fout(Error(url)); }; document.head.append(s);
  });

  /* ---------- het onzichtbare venster met de vragen ---------- */
  let venster = null;
  const motor = () => venster ??= new Promise((ok, fout) => {
    /* buiten beeld en niet display:none: de tekeningen moeten een maat hebben om mee te kunnen naar Word */
    const f = maakEl('iframe', { src: START + 'toetslab/oefenblad.html', title: 'Oefenblad maken', 'aria-hidden': 'true', tabindex: '-1',
      style: 'position:fixed;left:-10000px;top:0;width:800px;height:600px;border:0;visibility:hidden' });
    const mis = () => { venster = null; f.remove(); fout(Error('oefenblad.html niet geladen')); };
    f.onload = () => { let b = null; try { b = f.contentWindow.Oefenblad; } catch (e) { /* mislukt */ } if (b) ok(b); else mis(); };
    f.onerror = mis;
    document.body.append(f);
  });

  /* geen niveau gekozen: het eerste niveau waarop de meeste leerdoelen van dit lab vragen hebben */
  function nivCode(niveaus, doelen) {
    const N = window.Niveau, codes = niveaus.map(n => n.id);
    const knop = document.querySelector('#niv [aria-pressed="true"], #niveau [aria-pressed="true"]');
    for (const soorten of [knop && N ? N.soorten({ naam: knop.textContent }) : [], N ? N.gekozen() : []])
      for (const s of soorten) for (const c of CODES[s] || []) if (codes.includes(c)) return c;
    const dekking = c => doelen.filter(d => d.aantal[c]).length;
    return codes.reduce((a, c) => a && dekking(a) >= dekking(c) ? a : c, '');
  }

  /* ---------- de kaart ---------- */
  const kaart = maakEl('section', { class: 'mo', 'aria-labelledby': 'mo-kop', hidden: true });
  /* een pagina met meer labs heeft per lab een link; alleen die van het gekozen lab is zichtbaar */
  const lerenLinks = [...document.querySelectorAll('.leren-link')], lerenLink = () => lerenLinks.find(a => !a.hidden) || lerenLinks[0];
  const labId = () => script.dataset.lab || (lerenLink() ? new URL(lerenLink().href).searchParams.get('lab') : '');
  let bron = null, huidig = null, volgNiveau = null;
  /* alleen de leerdoelen uit data-ld, met de kop van de pagina als titel */
  const deel = (lab, ld) => Object.assign({}, lab, { titel: (document.querySelector('h1')?.firstChild?.textContent || '').trim() || lab.titel,
    banken: lab.banken.map(b => Object.assign({}, b, { ld: b.ld.filter(x => ld.includes(x)) })).filter(b => b.ld.length) });

  function toon() {
    const gevonden = (window.LEREN_LABS || []).find(l => l.id === labId());
    if (!gevonden || gevonden === bron) return;
    bron = gevonden; volgNiveau = null;
    const lab = huidig = script.dataset.ld ? deel(gevonden, script.dataset.ld.split(',')) : gevonden;
    const open = !!kaart.querySelector('details[open]');
    const toetsen = maakEl('p', {});
    lab.banken.forEach((b, i) => toetsen.append(i ? ' · ' : '', maakEl('a', { href: START + 'toetslab/toetslab.html?toets=' + encodeURIComponent(b.bank) + '&ld=' + b.ld.map(encodeURIComponent).join(',') },
      lab.banken.length > 1 ? 'Maak oefentoets ' + (i + 1) : 'Maak de oefentoets')));
    const blad = maakEl('details', {}, maakEl('summary', {}, 'Maak een oefenblad in Word'));
    const binnen = maakEl('div', {}); blad.append(binnen);
    kaart.replaceChildren(maakEl('h2', { id: 'mo-kop' }, 'Meer oefenen'),
      maakEl('p', {}, 'Klaar met oefenen? Test jezelf met een toets op het scherm, of maak extra vragen op papier.'), toetsen, blad);
    blad.addEventListener('toggle', () => { if (blad.open && !binnen.firstChild) vul(lab, binnen); });
    if (open) blad.open = true;
    kaart.dataset.klaar = '1';
    zichtbaar();
  }

  async function vul(lab, binnen) {
    const meld = maakEl('p', { role: 'status' }, 'De leerdoelen worden geladen …');
    binnen.replaceChildren(meld);
    let M, I;
    try {
      if (!window.Niveau) await laadScript(GEDEELD + 'niveau.js');
      M = await motor(); I = await M.info(lab.banken);
    } catch (e) {
      console.error(e);
      const weer = maakEl('button', { type: 'button' }, 'Probeer opnieuw');
      weer.onclick = () => vul(lab, binnen);
      meld.textContent = 'De leerdoelen konden niet worden geladen.'; binnen.append(weer); return;
    }
    if (lab !== huidig) return;
    const pref = lees(), toegestaan = I.niveaus.filter(n => (!lab.niveaus || lab.niveaus.includes(n.id)) && I.doelen.some(d => d.aantal[n.id]));
    const niv = maakEl('select', { id: 'mo-niv' }, ...toegestaan.map(n => maakEl('option', { value: n.id }, n.naam)));
    if (toegestaan.length) niv.value = nivCode(toegestaan, I.doelen);
    const doelen = I.doelen.map(d => {
      const c = maakEl('input', { type: 'checkbox', checked: true }), t = maakEl('span', { class: 'mo-zacht' });
      c.checked = true;
      return { d, c, t, rij: maakEl('label', {}, c, maakEl('span', {}, d.t, ' ', t)) };
    });
    const alles = maakEl('button', { type: 'button' }, 'Alles aan'), niets = maakEl('button', { type: 'button' }, 'Alles uit');
    const veld = maakEl('fieldset', {}, maakEl('legend', {}, 'Welke leerdoelen wil je oefenen?'));
    if (doelen.length > 1) veld.append(maakEl('div', { class: 'mo-rij' }, alles, niets));
    veld.append(...doelen.map(x => x.rij));
    const aantal = maakEl('select', { id: 'mo-n' }, ...PER_DOEL.map(n => maakEl('option', { value: n }, String(n))));
    aantal.value = PER_DOEL.includes(pref.n) ? pref.n : 5;
    const soort = maakEl('select', { id: 'mo-soort' }, maakEl('option', { value: '' }, 'gemengd'), ...(I.soorten || []).map(x => maakEl('option', { value: x.id }, x.naam)));
    const antw = maakEl('input', { type: 'checkbox' }); antw.checked = pref.antwoorden !== false;
    const knop = maakEl('button', { type: 'button', class: 'mo-hoofd' }, 'Download in Word');
    const telling = maakEl('span', { class: 'mo-zacht' });
    meld.textContent = '';

    const aantallen = x => soort.value ? x.d.perSoort[soort.value] : x.d.aantal;
    const hoeveel = x => aantallen(x)[niv.value] ?? aantallen(x)[''], krijgt = x => x.d.oneindig && hoeveel(x) ? +aantal.value : Math.min(+aantal.value, hoeveel(x));
    function tel() {
      let som = 0;
      for (const x of doelen) {
        const h = hoeveel(x);
        x.rij.hidden = !h;
        x.t.textContent = x.d.oneindig ? '(steeds nieuwe opgaven)' : h < +aantal.value ? '(' + h + (h === 1 ? ' vraag)' : ' vragen)') : '';
        if (h && x.c.checked) som += krijgt(x);
      }
      knop.disabled = !som;
      telling.textContent = som ? 'Je blad krijgt ongeveer ' + som + (som === 1 ? ' vraag.' : ' vragen.') : doelen.some(hoeveel) ? 'Kies minstens één leerdoel.' : 'Er zijn geen vragen van deze soort.';
    }
    doelen.forEach(x => { x.c.onchange = tel; });
    alles.onclick = () => { doelen.forEach(x => { x.c.checked = true; }); tel(); };
    niets.onclick = () => { doelen.forEach(x => { x.c.checked = false; }); tel(); };
    niv.onchange = tel; soort.onchange = tel;
    aantal.onchange = () => { bewaar({ n: +aantal.value }); tel(); };
    antw.onchange = () => bewaar({ antwoorden: antw.checked });
    knop.onclick = async () => {
      knop.disabled = true; meld.textContent = 'Je oefenblad wordt gemaakt …';
      try {
        const w = await M.maak(lab.banken, { titel: lab.titel, niveau: niv.value, n: +aantal.value, denk: soort.value, antwoorden: antw.checked,
          doelen: doelen.filter(x => x.c.checked && hoeveel(x)).map(x => x.d.id) });
        const a = maakEl('a', { href: URL.createObjectURL(w.blob), download: w.naam });
        document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
        meld.textContent = 'Je oefenblad met ' + w.aantal + (w.aantal === 1 ? ' vraag' : ' vragen') + ' is gedownload.' +
          (w.beeldfouten ? ' Niet elke afbeelding kon mee; daar staat nu een beschrijving.' : ' Klik nog een keer voor een andere keuze uit de vragen.');
      } catch (e) { console.error(e); meld.textContent = 'Het Word-bestand kon niet worden gemaakt. Probeer het opnieuw.'; }
      tel();
    };
    const keus = maakEl('div', { class: 'mo-rij mo-keus' });
    if (toegestaan.length > 1) keus.append(maakEl('label', { for: 'mo-niv' }, 'Niveau', niv));
    keus.append(maakEl('label', { for: 'mo-n' }, 'Vragen per leerdoel', aantal));
    if (I.soorten?.length) keus.append(maakEl('label', { for: 'mo-soort' }, 'Soort vraag', soort));
    binnen.replaceChildren(veld, keus, maakEl('label', {}, antw, maakEl('span', {}, 'Antwoorden en uitleg achteraan')),
      maakEl('div', { class: 'mo-rij' }, knop, telling), meld);
    tel();
    volgNiveau = () => { if (toegestaan.length > 1) { niv.value = nivCode(toegestaan, I.doelen); tel(); } };
  }

  /* ---------- plaatsen: alleen te zien bij het tabblad Oefenen ---------- */
  /* Ecosystemen heeft gewone knoppen (aria-pressed) in plaats van tabbladen, de rekenpagina's knoppen met aria-selected */
  const tab = ['[role="tab"]', 'nav button[aria-pressed], nav button[aria-selected]'].map(k => [...document.querySelectorAll(k)].find(t => t.textContent.trim() === 'Oefenen')).find(Boolean);
  const gekozen = () => (tab.getAttribute('aria-selected') || tab.getAttribute('aria-pressed')) === 'true';
  function zichtbaar() { kaart.hidden = !kaart.dataset.klaar || !tab || !gekozen(); }
  let bezig = false;
  function kijk() {
    if (gekozen() && !window.LEREN_LABS && !bezig) {
      bezig = true;
      laadScript(START + 'leren/labs.js').then(toon).catch(e => { bezig = false; console.warn('Meer oefenen:', e); });
    }
    if (window.LEREN_LABS) toon();
    zichtbaar();
  }
  const na = script.dataset.na && document.querySelector(script.dataset.na);
  const paneel = tab && document.getElementById(tab.getAttribute('aria-controls'));
  if (!tab || !(na || paneel)) { console.warn('Meer oefenen: geen tabblad Oefenen gevonden'); return; }
  document.head.append(maakEl('style', {}, CSS));
  if (na) na.after(kaart); else paneel.append(kaart);
  new MutationObserver(kijk).observe(tab, { attributes: true, attributeFilter: ['aria-selected', 'aria-pressed'] });
  for (const a of lerenLinks) new MutationObserver(kijk).observe(a, { attributes: true, attributeFilter: ['href', 'hidden'] });
  /* kiest de leerling bovenin het lab een ander niveau, dan gaat het oefenblad mee */
  document.addEventListener('click', e => { if (volgNiveau && e.target.closest?.('#niv button, #niveau button')) setTimeout(volgNiveau); });
  kijk();
})();
