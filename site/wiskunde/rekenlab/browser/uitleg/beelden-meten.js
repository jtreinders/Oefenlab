// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs van Meten en meetkunde.
const tekst = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:34, t, ...extra});
const onder = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:222, t, vet:true, ...extra});
const bord = (regels, getoond, extra = {}) => ({soort:'regels', id:'bord', x:300, y:84, regels, getoond, ...extra});
const tabel = (rijlabels, kolommen, extra = {}) => ({soort:'vtabel', id:'t', x:140, y:100, rijlabels, kolommen, ...extra});
const lijn = (id, extra) => ({soort:'getallenlijn', id, x:50, y:150, b:500, ...extra});
const vh = (id, punten, labels = [], extra = {}) => ({soort:'veelhoek', id, punten, labels, ...extra});
const rechthoek = (x, y, b, h) => [[x, y], [x + b, y], [x + b, y + h], [x, y + h]];
const L = (x, y, t, nadruk = false) => ({x, y, t, nadruk});

// Omrekenen met een verhoudingstabel van eenheden.
const omreken = (boven, onder_, een, getal, uitkomst, pijl, slot) => [
 {items:[tekst('v', `1 ${boven} = ${een} ${onder_}`), tabel([boven, onder_], [['1', een]])]},
 {items:[tekst('v', `Van ${boven} naar ${onder_}: ${pijl}`), tabel([boven, onder_], [['1', een], [getal, '?']], {pijlen:[{van:0, naar:1, t:`× ${getal}`}]})]},
 {items:[tekst('v', `${getal} ${boven} = ${uitkomst} ${onder_}`), tabel([boven, onder_], [['1', een], [getal, uitkomst]], {pijlen:[{van:0, naar:1, t:`× ${getal}`}, {van:0, naar:1, t:`× ${getal}`, onder:true}], nadruk:1})]},
 {items:[tekst('v', 'Reken verder in dezelfde eenheid'), tabel([boven, onder_], [['1', een], [getal, uitkomst]], {nadruk:1}), onder('a', slot)]}
];

// Klok met wijzers: hoeken in graden vanaf 12 uur, met de klok mee.
const wijzer = (id, g, l, cx = 170, cy = 130) => ({x1:cx, y1:cy, x2:cx + l * Math.sin(g * Math.PI / 180), y2:cy - l * Math.cos(g * Math.PI / 180), nadruk:id === 'm'});
const klok = {soort:'cirkel', id:'klok', cx:170, cy:130, straal:86, vul:false, toon:['middelpunt'], labels:[L(170, 66, '12'), L(226, 136, '3'), L(170, 206, '6'), L(114, 136, '9')]};
const wijzers = {soort:'lijnen', id:'w', lijnen:[wijzer('u', 97.5, 46), wijzer('m', 90, 70)]};

const dagen = [['27 feb','zo'],['28 feb','ma'],['29 feb','di'],['1 mrt','wo'],['2 mrt','do'],['3 mrt','vr']];

// Rechthoek 11 bij 8 (16 px per cm).
const r11 = (labels) => vh('r', rechthoek(80, 60, 176, 128), labels);
// L-vorm 8 bij 6 met een hoek van 3 bij 2 eruit (18 px per cm).
const Lvorm = [[80,200],[224,200],[224,128],[170,128],[170,92],[80,92]];

// Driehoek met hoeken 70° en 45°.
const drie = [[180,200],[380,200],[233,53]];

export default {
 // ---- Meten en eenheden ----
 // ---- Maten omrekenen ----
 // ---- Tijd en kalender ----
 // ---- Omtrek en oppervlakte ----
 // ---- Cirkel ----
 // ---- Inhoud en oppervlak ----
 // ---- Ruimtefiguren ----
 // ---- Lijnen, hoeken en figuren ----
 // ---- Plaats, routes en symmetrie ----
 // ---- Pythagoras en goniometrie ----
};
