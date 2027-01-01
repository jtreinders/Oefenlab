/* letterindex.js – grootheden met een index, voor stappenlab.js en de beelden van labs. Geen DOM. */
/** R_1, U_tot: een letter met een index. In html met <sub>, in svg met een lager stukje tekst. */
const INDEX = /\b([A-Za-zηρ])_([a-z0-9]+|V\b)/g;
export const metIndex = t => String(t).replace(INDEX, '$1<sub>$2</sub>');
export const svgIndex = t => String(t).replace(INDEX, '$1<tspan dy="3" font-size="75%">$2</tspan><tspan dy="-3">\u200b</tspan>');
