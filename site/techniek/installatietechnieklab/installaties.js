// Installaties in huis: één onderdeel, twee delen. Beide labs tonen bovenaan dezelfde keuze.
// De mappen blijven bestaan, zodat oude links blijven werken.
export const DELEN = [
  { map: 'installatietechnieklab', titel: 'Verwarming en warm water', modules: [
    ['cv', 'Cv-ketel'], ['wisselaar', 'Warmtewisselaars'], ['warmtenet', 'Warmtenet'], ['zonneboiler', 'Zonneboiler'], ['airco', 'Airconditioning']] },
  { map: 'gebouwinstallatielab', titel: 'Ventilatie, riool en isolatie', modules: [
    ['ventilatie', 'Ventilatie'], ['wtw', 'Balansventilatie met WTW'], ['riolering', 'Riolering'],
    ['sifon', 'Sifon en waterslot'], ['isolatie', 'Gebouwisolatie'], ['koudebruggen', 'Koudebruggen']] },
];

// Maakt de keuze bovenaan. hier = map van dit lab; id en modus van de huidige weergave.
export function keuzeHtml(hier, id, modus) {
  return DELEN.map(deel => `<div class="deel"><h2 class="deelkop">${deel.titel}</h2><div class="deelknoppen">${deel.modules.map(([key, naam]) => {
    const href = deel.map === hier ? `#${key}/${modus}` : `../${deel.map}/index.html#${key}/${modus === 'oefen' ? 'oefenen' : modus}`;
    return `<a data-id="${key}" data-deel="${deel.map}" href="${href}" ${deel.map === hier && key === id ? 'aria-current="location"' : ''}>${naam}</a>`;
  }).join('')}</div></div>`).join('');
}
