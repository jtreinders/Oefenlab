// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs van Verhoudingen.
const tekst = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:34, t, ...extra});
const onder = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:222, t, vet:true, ...extra});
const bord = (regels, getoond, extra = {}) => ({soort:'regels', id:'bord', x:300, y:84, regels, getoond, ...extra});
const tabel = (rijlabels, kolommen, extra = {}) => ({soort:'vtabel', id:'t', x:100, y:84, rijlabels, kolommen, ...extra});
const strook = (id, delen, gekleurd, extra = {}) => ({soort:'strook', id, x:60, y:80, b:420, h:44, delen, gekleurd, ...extra});
const dubbel = (extra) => ({soort:'dubbelstrook', id:'d', x:70, y:96, b:440, ...extra});
const breuk = (id, teller, noemer, extra = {}) => ({soort:'breuk', id, x:530, y:96, teller, noemer, ...extra});
const lijn = (id, extra) => ({soort:'getallenlijn', id, x:50, y:140, b:500, ...extra});
const pct = v => ({v: v / 100, t: String(v).replace('.', ',') + '%'});
// Balk die een hoeveelheid toont: breedte in verhouding, met label rechts.
const balk = (id, aandeel, label, y, extra = {}) => ({soort:'strook', id, x:60, y, b:300 * aandeel, h:36, delen:1, gekleurd:1, label, ...extra});

export default {
 // ---- Verhoudingen ----
 // ---- Breuk van een hoeveelheid ----
 // Procenten: zie beelden-procent.js.
 // ---- Procentuele verandering ----
 // ---- Snelheid en prijs per maat ----
 // ---- Geld en budget ----
 // ---- Schaal en gelijkvormigheid ----
};
