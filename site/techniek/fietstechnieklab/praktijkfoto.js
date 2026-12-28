// Praktijkfoto onder de tekening: hoe het onderdeel er in het echt uitziet.
// Gebruikt door fiets, spoor, schip en vliegtuig. Nooit tonen in Oefenen, want de foto kan een antwoord verklappen.
const RECHTEN = {
  'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/deed.nl',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/deed.nl', 'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5/deed.nl',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/deed.nl', 'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.nl',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/deed.nl', 'CC BY-SA 2.5': 'https://creativecommons.org/licenses/by-sa/2.5/deed.nl',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/deed.nl', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.nl'
};
const attr = waarde => String(waarde).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

/** foto: {src, w, h, titel, tekst, maker, licentie, pagina}. Zonder foto verdwijnt het blok. */
export function toonPraktijkfoto(vak, foto) {
  const sleutel = foto?.src ?? '';
  vak.hidden = !foto;
  if (vak.dataset.foto === sleutel) return;
  vak.dataset.foto = sleutel;
  if (!foto) { vak.replaceChildren(); return; }
  const recht = RECHTEN[foto.licentie];
  vak.innerHTML = `<h3>Zo ziet het er in het echt uit</h3><figure>
    <img src="${attr(foto.src)}" width="${foto.w}" height="${foto.h}" alt="${attr(foto.titel)}" loading="lazy" decoding="async">
    <figcaption><strong>${attr(foto.titel)}.</strong> ${attr(foto.tekst)}
    <small>Foto: <a href="${attr(foto.pagina)}">${attr(foto.maker)}</a>, ${recht ? `<a href="${recht}">${foto.licentie}</a>` : attr(foto.licentie)} (verkleind).</small></figcaption></figure>`;
  vak.querySelector('img').addEventListener('error', () => { vak.hidden = true; }, {once: true});
}
