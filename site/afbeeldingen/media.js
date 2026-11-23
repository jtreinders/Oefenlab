/* Video's en draaiers (360°-fotoreeksen) uit één catalogus. Paden relatief aan deze module. */
const site = new URL('../', import.meta.url);
const catalogusURL = new URL('media/catalogus.json', site);
let geladen;

export function laadMedia() {
  if (!geladen) geladen = fetch(catalogusURL).then((r) => {
    if (!r.ok) throw new Error('De mediabibliotheek kon niet worden geladen.');
    return r.json();
  }).then((lijst) => {
    if (!Array.isArray(lijst)) throw new Error('Ongeldige mediacatalogus.');
    return lijst.map((m) => Object.freeze({ ...m }));
  }).catch((fout) => { geladen = null; throw fout; });
  return geladen;
}

// Alleen lokale bestanden onder media/; geen externe URL's of teruglopende paden.
export function mediaURL(pad) {
  if (typeof pad !== 'string' || !/^media\/[a-z0-9/.-]+$/.test(pad) || pad.split('/').includes('..')) {
    throw new Error('Ongeldig mediapad.');
  }
  return new URL(pad, site).href;
}

export function frameURL(m, i) {
  return mediaURL(`${m.map}/${String(i + 1).padStart(2, '0')}.webp`);
}

export function selecteerMedia(lijst, { id, soort, onderwerp, alleenGoedgekeurd = true } = {}) {
  const norm = (s) => String(s ?? '').trim().toLocaleLowerCase('nl');
  return lijst.find((m) => (!id || m.id === id) && (!soort || m.soort === soort) &&
    (!onderwerp || norm(m.onderwerp) === norm(onderwerp) || (m.zoektermen || []).some((z) => norm(z) === norm(onderwerp))) &&
    (!alleenGoedgekeurd || m.status === 'goedgekeurd')) || null;
}

function bijschriftVan(m, tekst) {
  const c = document.createElement('figcaption');
  c.textContent = tekst ?? m.bijschrift ?? m.beschrijving;
  return c;
}

/* Video: speelt nooit vanzelf, heeft bediening, een stilstaand beginbeeld en een beschrijving. */
export function maakVideo(m, { bijschrift = true } = {}) {
  const fig = document.createElement('figure');
  fig.className = 'ol-media ol-media-video';
  fig.dataset.mediaId = m.id;
  const v = document.createElement('video');
  v.controls = true; v.muted = true; v.playsInline = true; v.preload = 'none';
  v.width = m.breedte; v.height = m.hoogte;
  v.poster = mediaURL(m.poster);
  v.src = mediaURL(m.pad);
  v.setAttribute('aria-label', `Video: ${m.titel}`);
  fig.append(v);
  if (bijschrift) {
    const c = bijschriftVan(m);
    c.id = `media-${m.id}-${Math.random().toString(36).slice(2, 7)}`;
    v.setAttribute('aria-describedby', c.id);
    fig.append(c);
  }
  return fig;
}

/* Draaier: slepen met muis of vinger, of de schuif gebruiken (ook met pijltjestoetsen). */
export function maakDraaier(m, { bijschrift = true } = {}) {
  const fig = document.createElement('figure');
  fig.className = 'ol-media ol-media-draaier';
  fig.dataset.mediaId = m.id;
  const img = document.createElement('img');
  img.width = m.breedte; img.height = m.hoogte;
  img.decoding = 'async'; img.draggable = false;
  const schuif = document.createElement('input');
  schuif.type = 'range'; schuif.min = '0'; schuif.max = String(m.aantal - 1); schuif.step = '1'; schuif.value = '0';
  schuif.setAttribute('aria-label', `Draai ${m.titel}`);
  const label = (i) => `${m.titel}, aanzicht ${i + 1} van ${m.aantal}`;
  let stand = 0, voorgeladen = false;
  function zet(i) {
    stand = ((i % m.aantal) + m.aantal) % m.aantal;
    img.src = frameURL(m, stand);
    img.alt = label(stand);
    schuif.value = String(stand);
    schuif.setAttribute('aria-valuetext', `aanzicht ${stand + 1} van ${m.aantal}`);
  }
  // Alleen het eerste beeld meteen; de rest pas bij de eerste beweging.
  function laadRest() {
    if (voorgeladen) return;
    voorgeladen = true;
    for (let i = 1; i < m.aantal; i++) { const p = new Image(); p.src = frameURL(m, i); }
  }
  schuif.addEventListener('input', () => { laadRest(); zet(Number(schuif.value)); });
  schuif.addEventListener('focus', laadRest, { once: true });
  let startX = null, startStand = 0;
  const stap = () => Math.max(8, img.clientWidth / m.aantal);
  img.addEventListener('pointerdown', (e) => {
    laadRest(); startX = e.clientX; startStand = stand;
    img.setPointerCapture(e.pointerId);
  });
  img.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    zet(startStand + Math.round((startX - e.clientX) / stap()));
  });
  const stop = () => { startX = null; };
  img.addEventListener('pointerup', stop);
  img.addEventListener('pointercancel', stop);
  zet(0);
  const balk = document.createElement('label');
  balk.className = 'ol-media-schuif';
  balk.append('Draai ', schuif);
  fig.append(img, balk);
  if (bijschrift) fig.append(bijschriftVan(m));
  return fig;
}

/* Vul een lege plek. Een fout of ontbrekend item laat de plek leeg en verborgen. */
export async function toonMedia(host, opties, weergave = {}) {
  try {
    const m = selecteerMedia(await laadMedia(), { ...opties, alleenGoedgekeurd: true });
    if (!m) { host.hidden = true; return null; }
    host.replaceChildren(m.soort === 'video' ? maakVideo(m, weergave) : maakDraaier(m, weergave));
    host.hidden = false;
    return m;
  } catch { host.hidden = true; return null; }
}

/* <div data-media-id="…" hidden></div> wordt vanzelf gevuld. */
export function koppelMedia(root = document) {
  root.querySelectorAll('[data-media-id]').forEach((el) => toonMedia(el, { id: el.dataset.mediaId }));
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => koppelMedia());
  else koppelMedia();
}
