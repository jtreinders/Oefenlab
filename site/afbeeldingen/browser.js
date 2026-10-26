import { laadCatalogus } from './bibliotheek.js';
const $ = (s) => document.querySelector(s);
const velden = ['zoek', 'categorie', 'type', 'status'];
document.querySelector('form[role="search"]').addEventListener('submit', (e) => e.preventDefault());
function tekst(tag, inhoud, klasse) {
  const el = document.createElement(tag);
  el.textContent = inhoud;
  if (klasse) el.className = klasse;
  return el;
}
try {
  const lijst = await laadCatalogus();
  for (const veld of ['categorie','type']) {
    for (const v of [...new Set(lijst.map((a) => a[veld]))].sort()) {
      const o = tekst('option', v); o.value = v; $('#' + veld).append(o);
    }
  }
  function render() {
    const zoek = $('#zoek').value.trim().toLocaleLowerCase('nl');
    const zichtbaar = lijst.filter((a) => ['categorie','type','status'].every((v) => !$('#'+v).value || a[v] === $('#'+v).value) &&
      [a.id,a.onderwerp,a.bestandsnaam,a.beschrijving,a.bronbestand,...(a.zoektermen || [])].join(' ').toLocaleLowerCase('nl').includes(zoek));
    const fragment = document.createDocumentFragment();
    for (const a of zichtbaar) {
      const card = document.createElement('article');
      card.className = 'ol-card afbeelding-kaart';
      const button = document.createElement('button');
      button.type = 'button'; button.setAttribute('aria-label', 'Vergroot: ' + a.id);
      const img = document.createElement('img');
      img.src = a.url; img.alt = a.beschrijving; img.width = a.breedte; img.height = a.hoogte; img.loading = 'lazy'; img.decoding = 'async';
      button.append(img);
      button.addEventListener('click', () => {
        $('#voorbeeld-titel').textContent = a.onderwerp + ' · ' + a.status;
        $('#voorbeeld-img').src = a.url; $('#voorbeeld-img').alt = a.beschrijving;
        $('#voorbeeld-info').textContent = a.id + ' · ' + a.pad + '\n' + a.beschrijving + '\n' + a.opmerkingen + '\nGebruikt in: ' + (a.gebruikt_in.join(', ') || 'geen labs');
        $('#voorbeeld').showModal();
      });
      card.append(button, tekst('h2', a.onderwerp), tekst('p', a.id), tekst('p', a.status, 'afbeelding-status'), tekst('p', a.bestandsnaam), tekst('p', 'Gebruikt in: ' + (a.gebruikt_in.join(', ') || 'geen labs')), tekst('p', a.opmerkingen));
      fragment.append(card);
    }
    $('#overzicht').replaceChildren(fragment);
    $('#melding').textContent = `${zichtbaar.length} van ${lijst.length} afbeeldingen`;
  }
  velden.forEach((v) => $('#'+v).addEventListener('input', render));
  render();
} catch (fout) { $('#melding').textContent = fout.message + ' Probeer de pagina opnieuw te laden.'; }
