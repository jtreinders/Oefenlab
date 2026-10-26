/* Eén catalogus voor alle labs. Paden zijn relatief aan deze module, ook in submappen. */
const site = new URL('../', import.meta.url);
const catalogusURL = new URL('img/catalogus/afbeeldingen.json', site);
let geladen;
const norm = (s) => String(s ?? '').trim().toLocaleLowerCase('nl');
const weergaven = { 'bohr-2d': '2D', 'rutherford-3d': '3D-render' };
// Gebruikersgoedkeuring geldt uitsluitend voor deze vier 3D-atoomsoorten.
const toegestane3DAtomen = new Set(['waterstof', 'helium', 'lithium', 'stikstof']);

export function laadCatalogus() {
  if (!geladen) geladen = fetch(catalogusURL).then((r) => {
    if (!r.ok) throw new Error('De afbeeldingenbibliotheek kon niet worden geladen.');
    return r.json();
  }).then((lijst) => {
    if (!Array.isArray(lijst)) throw new Error('Ongeldige afbeeldingscatalogus.');
    return lijst.map((a) => Object.freeze({ ...a, url: afbeeldingURL(a.pad) }));
  }).catch((fout) => { geladen = null; throw fout; });
  return geladen;
}

export function afbeeldingURL(pad) {
  // Alleen lokale bestanden onder img/; geen externe URL's of teruglopende paden.
  if (typeof pad !== 'string' || !/^img\/[a-z0-9/.-]+\.webp$/.test(pad) || pad.split('/').includes('..')) {
    throw new Error('Ongeldig afbeeldingspad.');
  }
  return new URL(pad, site).href;
}

export function selecteerAfbeelding(lijst, opties = {}) {
  const { onderwerp, categorie, type, id, alleenGoedgekeurd = true, fallback = true } = opties;
  const passend = (a, zoekType) => (!id || a.id === id) &&
    (!onderwerp || norm(a.onderwerp) === norm(onderwerp) || (a.zoektermen || []).some((s) => norm(s) === norm(onderwerp))) &&
    (!categorie || a.categorie === categorie) && (!zoekType || a.type === (weergaven[zoekType] || zoekType)) &&
    // Atomair 3D en 2D blijven verschillende weergaven, ook met een generiek type.
    (!(zoekType in weergaven) || a.weergave === zoekType) &&
    (!alleenGoedgekeurd || (a.status === 'goedgekeurd' &&
      (a.categorie !== 'atoommodellen' || a.type !== '3D-render' || toegestane3DAtomen.has(norm(a.onderwerp)))));
  const vind = (t) => lijst.filter((a) => passend(a, t)).sort((a,b) => (b.voorkeur || 0) - (a.voorkeur || 0) || a.id.localeCompare(b.id, 'nl'))[0];
  let gevonden = vind(type);
  if (!gevonden && fallback && !id && (type === 'rutherford-3d' || (type === '3D-render' && categorie === 'atoommodellen'))) {
    // Ook bij beheerinzage mag een fallback nooit een afgekeurd 2D-model kiezen.
    return selecteerAfbeelding(lijst, { ...opties, type: 'bohr-2d', alleenGoedgekeurd: true, fallback: false });
  }
  return gevonden || null;
}

export async function getAfbeelding(opties = {}) {
  return selecteerAfbeelding(await laadCatalogus(), opties);
}

// Een mislukte/achterhaalde aanvraag laat de bestaande uitleg of simulatie intact.
const aanvragen = new WeakMap();
export async function toonAfbeelding(host, opties, { anoniem = false, bijschrift = true } = {}) {
  const token = {};
  aanvragen.set(host, token);
  host.replaceChildren();
  host.hidden = true;
  let a;
  try { a = await getAfbeelding({ ...opties, alleenGoedgekeurd: true }); }
  catch { return null; }
  if (!a || aanvragen.get(host) !== token) return null;
  const fig = document.createElement('figure');
  fig.className = 'ol-afbeelding';
  fig.dataset.afbeeldingId = a.id;
  const img = document.createElement('img');
  img.alt = anoniem ? 'Practicummateriaal om te herkennen.' : a.beschrijving;
  img.width = a.breedte;
  img.height = a.hoogte;
  img.loading = 'lazy';
  img.decoding = 'async';
  // Geen herkenningsantwoord in de toegankelijke tekst of het bijschrift van een vraag.
  img.src = a.url;
  img.addEventListener('error', () => {
    if (aanvragen.get(host) === token) { host.replaceChildren(); host.hidden = true; }
  }, { once: true });
  fig.append(img);
  if (bijschrift && !anoniem) {
    const caption = document.createElement('figcaption');
    caption.textContent = a.bijschrift || a.beschrijving;
    fig.append(caption);
  }
  if (aanvragen.get(host) === token) { host.replaceChildren(fig); host.hidden = false; }
  return a;
}
