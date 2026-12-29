// Alleen de tekst voor de leerling. De echte OV-gegevens en berekening blijven in live.js.
export function liveLeerlingTekst(L, bussen, trams) {
  const fallback = 'Er zijn nu geen echte bussen of trams te zien. Je ziet nagemaakt verkeer.';
  if (!L) return 'Zet aan om echte bussen en trams te zien, met vertraging.';
  if ((!L.eerst && !L.fout) || (!L.verouderd && L.wacht > 0)) {
    return 'De echte bussen en trams worden opgehaald. Tot die tijd zie je nagemaakt verkeer.';
  }
  if (L.verouderd || !L.bruikbaar || bussen + trams === 0) return fallback;
  const delen = [];
  if (bussen) delen.push(`${bussen} ${bussen === 1 ? 'echte bus' : 'echte bussen'}`);
  if (trams) delen.push(`${trams} ${trams === 1 ? 'echte tram' : 'echte trams'}`);
  const onderwerp = bussen + trams === 1 ? (bussen ? 'deze bus' : 'deze tram') : 'ze';
  const achter = L.achterstand;
  const vertraging = Number.isFinite(achter) && achter >= 0 ? achter : null;
  const minuten = vertraging === null ? null : Math.max(1, Math.round(vertraging / 60));
  const tijd = vertraging === null ? 'met vertraging' : vertraging < 60 ? 'minder dan 1 minuut later' : `ongeveer ${minuten} ${minuten === 1 ? 'minuut' : 'minuten'} later`;
  return `${delen.join(' en ')} op de kaart. Je ziet ${onderwerp} ${tijd}.`;
}
