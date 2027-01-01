/* letterindex.js – grootheden met een index, voor stappenlab.js en de beelden van labs. Geen DOM. */
/** R_1, U_tot: een letter met een index. In html met <sub>, in svg met een lager stukje tekst. */
const INDEX = /(^|[^\p{L}\d_])([A-Za-zηρμωτσδ])_([A-Za-z0-9]+)/gu;
export const metIndex = t => String(t).replace(INDEX, '$1$2<sub>$3</sub>');
export const svgIndex = t => String(t).replace(INDEX, '$1$2<tspan dy="3" font-size="75%">$3</tspan><tspan dy="-3">\u200b</tspan>');
