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
 'rk.m.001': [
  {items:[tekst('v','Hoeveel water past in een kan?'), bord(['Wat wil je weten?'], 1, {grootte:24, y:110})]},
  {items:[tekst('v','Wat wil je weten?'), bord([['','hoeveel erin past','']], 1, {grootte:24, y:110})]},
  {items:[tekst('v','De grootheid is inhoud'), bord(['hoeveel erin past', ['grootheid: ','inhoud','']], 2, {grootte:24, y:100})]},
  {items:[tekst('v','De eenheid: liter of milliliter'), bord(['hoeveel erin past', 'grootheid: inhoud', ['eenheid: ','liter (L) of mL','']], 3, {grootte:24, y:90})]}
 ],
 'rk.m.002': [
  {items:[tekst('v','Hoe lang is de gang?'), lijn('l',{min:0,max:14,stappen:14,labels:[0,2,4,6,8,10,12,14].map(v => ({v,t:v + ' m'}))})]},
  {items:[tekst('v','1 grote stap ≈ 1 meter'), lijn('l',{min:0,max:14,stappen:14,labels:[0,2,4,6,8,10,12,14].map(v => ({v,t:v + ' m'})),sprongen:[{van:0,naar:1,aantal:1,t:'1 stap'}]})]},
  {items:[tekst('v','Tel 12 grote stappen'), lijn('l',{min:0,max:14,stappen:14,labels:[0,2,4,6,8,10,12,14].map(v => ({v,t:v + ' m'})),sprongen:[{van:0,naar:12,aantal:12,t:'12 stappen'}]})]},
  {items:[tekst('v','De gang is ongeveer 12 meter'), lijn('l',{min:0,max:14,stappen:14,labels:[0,2,4,6,8,10,12,14].map(v => ({v,t:v + ' m'})),punten:[{v:12,t:'≈ 12 m'}],sprongen:[{van:0,naar:12,aantal:12}]})]}
 ],
 'rk.m.008': [
  {items:[tekst('v','Welke waarde wijst de pijl aan?'), lijn('l',{min:20,max:30,stappen:5,labels:[{v:20,t:'20 mL'},{v:30,t:'30 mL'}],punten:[{v:26,t:'?'}]})]},
  {items:[tekst('v','Van 20 naar 30 zijn 5 ruimtes'), lijn('l',{min:20,max:30,stappen:5,labels:[{v:20,t:'20 mL'},{v:30,t:'30 mL'}],punten:[{v:26,t:'?'}],sprongen:[{van:20,naar:30,aantal:5}]})]},
  {items:[tekst('v','Eén stap = 10 : 5 = 2 mL'), lijn('l',{min:20,max:30,stappen:5,labels:[{v:20,t:'20'},{v:22,t:'22'},{v:24,t:'24'},{v:26,t:'26'},{v:28,t:'28'},{v:30,t:'30'}],punten:[{v:26,t:'?'}],sprongen:[{van:20,naar:22,aantal:1,t:'+2'}]})]},
  {items:[tekst('v','20 + 3 × 2 = 26 mL'), lijn('l',{min:20,max:30,stappen:5,labels:[{v:20,t:'20'},{v:22,t:'22'},{v:24,t:'24'},{v:26,t:'26'},{v:28,t:'28'},{v:30,t:'30'}],punten:[{v:26,t:'26 mL'}],sprongen:[{van:20,naar:26,aantal:3}]})]}
 ],
 'rk.m.010': [
  {items:[tekst('v','Afgelezen: 13 g, stappen van 0,5 g'), lijn('l',{min:12,max:14,stappen:4,labels:[{v:12,t:'12'},{v:12.5,t:'12,5'},{v:13,t:'13'},{v:13.5,t:'13,5'},{v:14,t:'14'}],punten:[{v:13,t:'13 g'}]})]},
  {items:[tekst('v','Een halve stap: tussen 12,75 en 13,25'), lijn('l',{min:12,max:14,stappen:4,labels:[{v:12,t:'12'},{v:13,t:'13'},{v:14,t:'14'}],punten:[{v:12.75,t:'12,75'},{v:13.25,t:'13,25'}]})]},
  {items:[tekst('v','De instrumentfout 0,3 g komt erbij'), lijn('l',{min:12,max:14,stappen:4,labels:[{v:12,t:'12'},{v:13,t:'13'},{v:14,t:'14'}],punten:[{v:12.45,t:'12,45'},{v:13.55,t:'13,55'}]})]},
  {items:[tekst('v','Het echte gewicht ligt hiertussen'), lijn('l',{min:12,max:14,stappen:4,labels:[{v:12,t:'12'},{v:13,t:'13'},{v:14,t:'14'}],punten:[{v:12.45,t:'12,45'},{v:13.55,t:'13,55'}],sprongen:[{van:12.45,naar:13.55,aantal:1,t:'1,1 g breed'}]})]}
 ],
 'rk.m.041': [
  {items:[tekst('v','Twee afspraken voor opslag'), bord(['8 KiB of 8 kB?'], 1, {grootte:24, y:110})]},
  {items:[tekst('v','Binair: 1 KiB = 1024 B'), bord([['1 KiB = ','1024',' B'], '1 kB = 1000 B'], 1, {grootte:24, y:100})]},
  {items:[tekst('v','Decimaal: 1 kB = 1000 B'), bord(['1 KiB = 1024 B', ['1 kB = ','1000',' B']], 2, {grootte:24, y:100})]},
  {items:[tekst('v','8 KiB is meer dan 8 kB'), bord(['1 KiB = 1024 B', '1 kB = 1000 B', ['8 KiB = ','8192 B',' > 8000 B']], 3, {grootte:24, y:90})]}
 ],
 // ---- Maten omrekenen ----
 'rk.m.003': omreken('dm', 'cm', '10', '16', '160', 'één stap kleiner, × 10', '160 cm − 80 cm = 80 cm'),
 'rk.m.004': omreken('g', 'mg', '1000', '16', '16 000', '× 1000', '16 000 mg − 8000 mg = 8000 mg'),
 'rk.m.005': omreken('dl', 'l', '0,1', '5,3', '0,53', 'één stap groter, : 10', '0,53 l + 0,3975 l = 0,9275 l'),
 'rk.m.006': omreken('dm²', 'cm²', '100', '16', '1600', 'bij oppervlakte × 100', '1600 cm² − 800 cm² = 800 cm²'),
 'rk.m.007': omreken('cm³', 'ml', '1', '16', '16', '1 cm³ = 1 ml', '16 ml − 8 ml = 8 ml'),
 // ---- Tijd en kalender ----
 'rk.m.020': [
  {items:[tekst('v','Hoe laat is het?'), klok, wijzers]},
  {items:[tekst('v','Kwart over drie: 3 uur en 15 minuten'), klok, wijzers, {soort:'tekst', id:'t', x:420, y:140, t:'3:15', grootte:44, vet:true}]},
  {items:[tekst('v','Het is middag: 3 + 12 = 15'), klok, wijzers, {soort:'tekst', id:'t', x:420, y:140, t:'3 + 12 = 15', grootte:34, vet:true}]},
  {items:[tekst('v','Je schrijft 15:15'), klok, wijzers, {soort:'tekst', id:'t', x:420, y:140, t:'15:15', grootte:44, vet:true, nadruk:true}]}
 ],
 'rk.m.021': [
  {items:[tekst('v','Van 12:41 tot 15:14'), lijn('l',{min:30,max:210,stappen:6,labels:[{v:60,t:'13:00'},{v:120,t:'14:00'},{v:180,t:'15:00'}],punten:[{v:41,t:'12:41'},{v:194,t:'15:14'}]})]},
  {items:[tekst('v','Naar het hele uur: 19 minuten'), lijn('l',{min:30,max:210,stappen:6,labels:[{v:60,t:'13:00'},{v:120,t:'14:00'},{v:180,t:'15:00'}],punten:[{v:41,t:'12:41'},{v:194,t:'15:14'}],sprongen:[{van:41,naar:60,aantal:1,t:'19'}]})]},
  {items:[tekst('v','Dan 120 minuten en nog 14'), lijn('l',{min:30,max:210,stappen:6,labels:[{v:60,t:'13:00'},{v:120,t:'14:00'},{v:180,t:'15:00'}],punten:[{v:41,t:'12:41'},{v:194,t:'15:14'}],sprongen:[{van:41,naar:60,aantal:1,t:'19'},{van:60,naar:180,aantal:1,t:'120'},{van:180,naar:194,aantal:1,t:'14'}]})]},
  {items:[tekst('v','19 + 120 + 14 = 153 minuten'), lijn('l',{min:30,max:210,stappen:6,labels:[{v:60,t:'13:00'},{v:120,t:'14:00'},{v:180,t:'15:00'}],punten:[{v:41,t:'12:41'},{v:194,t:'15:14'}],sprongen:[{van:41,naar:194,aantal:1,t:'153 minuten'}]})]}
 ],
 'rk.m.022': [
  {items:[tekst('v','Zondag 27 februari 2028. Over 5 dagen?'), tabel(['datum','dag'], dagen.slice(0, 1), {x:24, cel:76})]},
  {items:[tekst('v','2028 is een schrikkeljaar: 29 februari'), tabel(['datum','dag'], dagen.slice(0, 3), {x:24, cel:76, nadruk:2})]},
  {items:[tekst('v','Tel 5 dagen door'), tabel(['datum','dag'], dagen, {x:24, cel:76, pijlen:[{van:0,naar:1,t:'+1'},{van:1,naar:2,t:'+1'},{van:2,naar:3,t:'+1'},{van:3,naar:4,t:'+1'},{van:4,naar:5,t:'+1'}]})]},
  {items:[tekst('v','Over 5 dagen: vrijdag 3 maart'), tabel(['datum','dag'], dagen, {x:24, cel:76, nadruk:5})]}
 ],
 // ---- Omtrek en oppervlakte ----
 'rk.m.011': [
  {items:[tekst('v','Omtrek 38 cm, lengte 11 cm'), r11([L(168, 52, '11 cm'), L(282, 130, '?')])]},
  {items:[tekst('v','Lengte + breedte = 38 : 2 = 19'), r11([L(168, 52, '11 cm'), L(282, 130, '?')]), {soort:'lijnen', id:'n', lijnen:[{x1:80,y1:60,x2:256,y2:60,nadruk:true},{x1:256,y1:60,x2:256,y2:188,nadruk:true}]}, {soort:'tekst', id:'z', x:440, y:130, t:'samen 19 cm', vet:true}]},
  {items:[tekst('v','Breedte = 19 − 11 = 8 cm'), r11([L(168, 52, '11 cm'), L(286, 130, '8 cm', true)]), {soort:'tekst', id:'z', x:440, y:130, t:'19 − 11 = 8', vet:true}]},
  {items:[tekst('v','Controle: 11 + 8 + 11 + 8 = 38'), r11([L(168, 52, '11'), L(278, 130, '8'), L(168, 212, '11'), L(62, 130, '8')]), {soort:'tekst', id:'z', x:440, y:130, t:'38 cm ✓', vet:true}]}
 ],
 'rk.m.012': [
  {items:[tekst('v','Rechthoek van 7 bij 5'), {soort:'rooster', id:'g', x:150, y:60, rijen:5, kolommen:7, cel:30, gekleurd:35}]},
  {items:[tekst('v','7 × 5 = 35 cm²'), {soort:'rooster', id:'g', x:150, y:60, rijen:5, kolommen:7, cel:30, gekleurd:35}, {soort:'tekst', id:'z', x:470, y:140, t:'35 cm²', vet:true}]},
  {items:[tekst('v','Breedte 3: 7 × 3 = 21 cm²'), {soort:'rooster', id:'g', x:150, y:60, rijen:5, kolommen:7, cel:30, gekleurd:21}, {soort:'tekst', id:'z', x:470, y:140, t:'21 cm²', vet:true}]},
  {items:[tekst('v','Er gaat 35 − 21 = 14 cm² af'), {soort:'rooster', id:'g', x:150, y:60, rijen:5, kolommen:7, cel:30, gekleurd:21}, {soort:'tekst', id:'z', x:470, y:140, t:'− 14 cm²', vet:true, nadruk:true}, {soort:'tekst', id:'z2', x:470, y:170, t:'(2 rijen van 7)', grootte:18}]}
 ],
 'rk.m.013': [
  {items:[tekst('v','Grondlijn 8, hoogte 5'), vh('r', rechthoek(80, 90, 160, 100), [L(160, 214, '8'), L(256, 146, '5')])]},
  {items:[tekst('v','8 × 5 = 40'), vh('r', rechthoek(80, 90, 160, 100), [L(160, 214, '8'), L(256, 146, '5'), L(160, 146, '40', true)])]},
  {items:[tekst('v','Een driehoek is de helft: 20'), vh('r', rechthoek(80, 90, 160, 100), [L(160, 214, '8'), L(256, 146, '5')], {vul:false}), vh('d', [[80,190],[240,190],[150,90]], [L(160, 170, '20', true)])]},
  {items:[tekst('v','Driehoek 20 cm², parallellogram 40 cm²'), vh('d', [[80,190],[240,190],[150,90]], [L(160, 170, '20 cm²', true)]), vh('p', [[320,190],[480,190],[530,90],[370,90]], [L(425, 146, '40 cm²', true)])]}
 ],
 'rk.m.014': [
  {items:[tekst('v','Bereken de oppervlakte van de L-vorm'), vh('l', Lvorm, [L(152, 222, '8'), L(64, 150, '6'), L(197, 84, '3'), L(240, 114, '2')])]},
  {items:[tekst('v','Aanvullen: 8 × 6 = 48, er mist 3 × 2 = 6'), vh('l', Lvorm, [L(152, 222, '8'), L(64, 150, '6')]), vh('m', [[170,92],[224,92],[224,128],[170,128]], [L(197, 116, '6', true)], {vul:false}), {soort:'tekst', id:'z', x:430, y:140, t:'48 − 6', vet:true}]},
  {items:[tekst('v','48 − 6 = 42 cm²'), vh('l', Lvorm, [L(152, 222, '8'), L(64, 150, '6'), L(125, 160, '42', true)]), {soort:'tekst', id:'z', x:430, y:140, t:'42 cm²', vet:true}]},
  {items:[tekst('v','Controle: 32 + 10 = 42 cm²'), vh('l', Lvorm, [L(152, 222, '8'), L(64, 150, '6'), L(152, 172, '32', true), L(125, 116, '10', true)]), {soort:'lijnen', id:'n', lijnen:[{x1:80,y1:128,x2:170,y2:128,stippel:true}]}, {soort:'tekst', id:'z', x:430, y:140, t:'32 + 10 = 42', vet:true}]}
 ],
 'rk.m.015': [
  {items:[tekst('v','Omtrek 20 cm, één zijde 6 cm'), vh('r', rechthoek(100, 80, 150, 100), [L(175, 72, '6 cm'), L(274, 136, '?')])]},
  {items:[tekst('v','Twee zijden samen: 20 : 2 = 10 cm'), vh('r', rechthoek(100, 80, 150, 100), [L(175, 72, '6 cm'), L(274, 136, '?')]), {soort:'lijnen', id:'n', lijnen:[{x1:100,y1:80,x2:250,y2:80,nadruk:true},{x1:250,y1:80,x2:250,y2:180,nadruk:true}]}, {soort:'tekst', id:'z', x:440, y:136, t:'samen 10 cm', vet:true}]},
  {items:[tekst('v','De andere zijde: 10 − 6 = 4 cm'), vh('r', rechthoek(100, 80, 150, 100), [L(175, 72, '6 cm'), L(280, 136, '4 cm', true)]), {soort:'tekst', id:'z', x:440, y:136, t:'10 − 6 = 4', vet:true}]},
  {items:[tekst('v','Controle: 6 + 4 + 6 + 4 = 20'), vh('r', rechthoek(100, 80, 150, 100), [L(175, 72, '6'), L(266, 136, '4'), L(175, 204, '6'), L(84, 136, '4')]), {soort:'tekst', id:'z', x:440, y:136, t:'20 cm ✓', vet:true}]}
 ],
 'rk.m.016': [
  {items:[tekst('v','Rechthoek A en rechthoek B'), vh('a', rechthoek(70, 100, 128, 80), [L(134, 94, 'A: 8'), L(214, 146, '5')]), vh('b', rechthoek(330, 84, 112, 96), [L(386, 78, 'B: 7'), L(458, 138, '6')])]},
  {items:[tekst('v','Allebei een omtrek van 26 cm'), vh('a', rechthoek(70, 100, 128, 80), [L(134, 94, 'A: 8'), L(214, 146, '5'), L(134, 212, 'omtrek 26')]), vh('b', rechthoek(330, 84, 112, 96), [L(386, 78, 'B: 7'), L(458, 138, '6'), L(386, 212, 'omtrek 26')])]},
  {items:[tekst('v','Oppervlakte: 40 cm² en 42 cm²'), vh('a', rechthoek(70, 100, 128, 80), [L(134, 94, 'A: 8'), L(214, 146, '5'), L(134, 146, '40', true)]), vh('b', rechthoek(330, 84, 112, 96), [L(386, 78, 'B: 7'), L(458, 138, '6'), L(386, 138, '42', true)])]},
  {items:[tekst('v','Bijna een vierkant: grootste oppervlakte'), vh('a', rechthoek(70, 100, 128, 80), [L(134, 146, '40')]), vh('b', rechthoek(330, 84, 112, 96), [L(386, 138, '42 ✓', true)]), onder('a2','zelfde omtrek, andere oppervlakte')]}
 ],
 // ---- Cirkel ----
 'rk.m.029': [
  {items:[tekst('v','Een ronde knop'), {soort:'cirkel', id:'c', cx:240, cy:130, straal:80}]},
  {items:[tekst('v','Het middelpunt'), {soort:'cirkel', id:'c', cx:240, cy:130, straal:80, toon:['middelpunt'], labels:[L(240, 154, 'M', true)]}]},
  {items:[tekst('v','Straal: van M naar de rand = 9 mm'), {soort:'cirkel', id:'c', cx:240, cy:130, straal:80, toon:['straal'], labels:[L(240, 154, 'M'), L(280, 120, '9 mm', true)]}]},
  {items:[tekst('v','Diameter: 2 × 9 = 18 mm'), {soort:'cirkel', id:'c', cx:240, cy:130, straal:80, toon:['diameter','middelpunt'], labels:[L(240, 154, 'M'), L(240, 120, '18 mm', true)]}, {soort:'tekst', id:'z', x:440, y:140, t:'d = 2 × r', vet:true}]}
 ],
 'rk.m.039': [
  {items:[tekst('v','Straal 8 cm'), {soort:'cirkel', id:'c', cx:200, cy:130, straal:80, toon:['straal'], labels:[L(240, 120, '8 cm', true)]}]},
  {items:[tekst('v','Diameter 2 × 8 = 16 cm'), {soort:'cirkel', id:'c', cx:200, cy:130, straal:80, toon:['diameter','middelpunt'], labels:[L(200, 120, '16 cm', true)]}]},
  {items:[tekst('v','Omtrek = π × 16 ≈ 50,3 cm'), {soort:'cirkel', id:'c', cx:200, cy:130, straal:80, vul:false, toon:['boog','middelpunt'], boogVan:0, boogTot:359.9}, {soort:'tekst', id:'z', x:440, y:140, t:'π × 16 ≈ 50,3 cm', vet:true}]},
  {items:[tekst('v','Oppervlakte = π × 8 × 8 ≈ 201,1 cm²'), {soort:'cirkel', id:'c', cx:200, cy:130, straal:80, toon:['straal'], labels:[L(240, 120, '8')]}, {soort:'tekst', id:'z', x:440, y:140, t:'π × 8 × 8 ≈ 201,1 cm²', vet:true}]}
 ],
 // ---- Inhoud en oppervlak ----
 'rk.m.017': [
  {items:[tekst('v','Een bak van 10 L, 2,5 dm lang, 2 dm hoog'), {soort:'blok', id:'b', x:120, y:200, l:125, h:100, d:100, labels:[L(182, 222, '2,5 dm'), L(100, 154, '2 dm'), L(280, 160, '?')]}]},
  {items:[tekst('v','10 L = 10 dm³'), {soort:'blok', id:'b', x:120, y:200, l:125, h:100, d:100, labels:[L(182, 222, '2,5 dm'), L(100, 154, '2 dm'), L(280, 160, '?')]}, {soort:'tekst', id:'z', x:450, y:140, t:'10 dm³', vet:true}]},
  {items:[tekst('v','Lengte × hoogte = 2,5 × 2 = 5 dm²'), {soort:'blok', id:'b', x:120, y:200, l:125, h:100, d:100, nadruk:'voor', labels:[L(182, 222, '2,5 dm'), L(100, 154, '2 dm'), L(182, 156, '5 dm²', true), L(280, 160, '?')]}, {soort:'tekst', id:'z', x:450, y:140, t:'10 dm³', vet:true}]},
  {items:[tekst('v','Breedte = 10 : 5 = 2 dm'), {soort:'blok', id:'b', x:120, y:200, l:125, h:100, d:100, labels:[L(182, 222, '2,5 dm'), L(100, 154, '2 dm'), L(290, 160, '2 dm', true)]}, {soort:'tekst', id:'z', x:450, y:140, t:'10 : 5 = 2', vet:true}]}
 ],
 'rk.m.018': [
  {items:[tekst('v','Prisma: driehoek 5 bij 3, lengte 6'), vh('d', [[100,200],[200,200],[100,140]], [L(150, 222, '5'), L(84, 174, '3')]), {soort:'lijnen', id:'n', lijnen:[{x1:100,y1:200,x2:280,y2:92},{x1:200,y1:200,x2:380,y2:92},{x1:100,y1:140,x2:280,y2:32},{x1:280,y1:92,x2:380,y2:92},{x1:380,y1:92,x2:280,y2:32},{x1:280,y1:32,x2:280,y2:92,stippel:true}], labels:[L(316, 160, '6')]}]},
  {items:[tekst('v','Grondvlak: 5 × 3 : 2 = 7,5 cm²'), vh('d', [[100,200],[200,200],[100,140]], [L(150, 222, '5'), L(84, 174, '3'), L(126, 188, '7,5', true)]), {soort:'lijnen', id:'n', lijnen:[{x1:100,y1:200,x2:280,y2:92},{x1:200,y1:200,x2:380,y2:92},{x1:100,y1:140,x2:280,y2:32},{x1:280,y1:92,x2:380,y2:92},{x1:380,y1:92,x2:280,y2:32},{x1:280,y1:32,x2:280,y2:92,stippel:true}], labels:[L(316, 160, '6')]}]},
  {items:[tekst('v','Inhoud: 7,5 × 6 = 45 cm³'), vh('d', [[100,200],[200,200],[100,140]], [L(126, 188, '7,5')]), {soort:'lijnen', id:'n', lijnen:[{x1:100,y1:200,x2:280,y2:92},{x1:200,y1:200,x2:380,y2:92},{x1:100,y1:140,x2:280,y2:32},{x1:280,y1:92,x2:380,y2:92},{x1:380,y1:92,x2:280,y2:32},{x1:280,y1:32,x2:280,y2:92,stippel:true}], labels:[L(316, 160, '6')]}, {soort:'tekst', id:'z', x:490, y:140, t:'45 cm³', vet:true, nadruk:true}]},
  {items:[tekst('v','Samengesteld: 140 + 18 = 158 cm³'), {soort:'blok', id:'a', x:100, y:200, l:140, h:100, d:60, labels:[L(170, 160, 'A: 140')]}, {soort:'blok', id:'c', x:240, y:200, l:120, h:20, d:40, labels:[L(300, 194, 'B: 18')]}, {soort:'tekst', id:'z', x:490, y:140, t:'158 cm³', vet:true, nadruk:true}]}
 ],
 'rk.m.019': [
  {items:[tekst('v','Balk van 6 bij 5 bij 4 cm'), {soort:'blok', id:'b', x:120, y:200, l:120, h:80, d:100, labels:[L(180, 222, '6'), L(104, 164, '4'), L(286, 196, '5')]}]},
  {items:[tekst('v','Voor en achter: 6 × 4 = 24 cm²'), {soort:'blok', id:'b', x:120, y:200, l:120, h:80, d:100, nadruk:'voor', labels:[L(180, 222, '6'), L(104, 164, '4'), L(286, 196, '5'), L(180, 166, '24', true)]}, bord(['2 × 24'], 1, {x:470, y:100, grootte:22})]},
  {items:[tekst('v','Boven en onder 30, zijkanten 20'), {soort:'blok', id:'b', x:120, y:200, l:120, h:80, d:100, nadruk:'boven zij', labels:[L(180, 222, '6'), L(104, 164, '4'), L(286, 196, '5'), L(210, 112, '30', true), L(270, 150, '20', true)]}, bord(['2 × 24', '2 × 30', '2 × 20'], 3, {x:470, y:80, grootte:22})]},
  {items:[tekst('v','2 × (24 + 30 + 20) = 148 cm²'), {soort:'blok', id:'b', x:120, y:200, l:120, h:80, d:100, labels:[L(180, 222, '6'), L(104, 164, '4'), L(286, 196, '5')]}, bord(['2 × 24', '2 × 30', '2 × 20', ['= ','148 cm²','']], 4, {x:470, y:70, grootte:22})]}
 ],
 'rk.m.040': [
  {items:[tekst('v','Cilinder: straal 5 cm, hoogte 4 cm'), {soort:'cilinder', id:'c', x:180, y:190, straal:90, h:72, labels:[L(225, 214, 'r = 5'), L(305, 158, 'h = 4')]}]},
  {items:[tekst('v','Grondvlak: π × 5 × 5 ≈ 78,54 cm²'), {soort:'cilinder', id:'c', x:180, y:190, straal:90, h:72, nadruk:'grondvlak', labels:[L(225, 214, 'r = 5'), L(305, 158, 'h = 4')]}, {soort:'tekst', id:'z', x:450, y:130, t:'≈ 78,54 cm²', vet:true}]},
  {items:[tekst('v','Inhoud: 78,54 × 4 ≈ 314,2 cm³'), {soort:'cilinder', id:'c', x:180, y:190, straal:90, h:72, labels:[L(225, 214, 'r = 5'), L(305, 158, 'h = 4')]}, {soort:'tekst', id:'z', x:450, y:130, t:'≈ 314,2 cm³', vet:true, nadruk:true}]},
  {items:[tekst('v','Kegel: een derde, ≈ 104,7 cm³'), {soort:'cilinder', id:'c', x:150, y:190, straal:70, h:72, labels:[L(150, 104, '314,2')]}, {soort:'cilinder', id:'k', x:370, y:190, straal:70, h:72, kegel:true, labels:[L(370, 104, '104,7', true)]}, {soort:'tekst', id:'z', x:520, y:140, t:': 3', vet:true, nadruk:true}]}
 ],
 // ---- Ruimtefiguren ----
 'rk.m.030': [
  {items:[tekst('v','Welk lichaam is dit?'), {soort:'cilinder', id:'c', x:240, y:200, straal:70, h:130}]},
  {items:[tekst('v','2 vlakke oppervlakken: de cirkels'), {soort:'cilinder', id:'c', x:240, y:200, straal:70, h:130, nadruk:'grondvlak'}, {soort:'tekst', id:'z', x:440, y:130, t:'2 vlak', vet:true}]},
  {items:[tekst('v','1 gebogen oppervlak'), {soort:'cilinder', id:'c', x:240, y:200, straal:70, h:130, nadruk:'mantel'}, {soort:'tekst', id:'z', x:440, y:130, t:'1 gebogen', vet:true}]},
  {items:[tekst('v','Dat is een cilinder'), {soort:'cilinder', id:'c', x:240, y:200, straal:70, h:130}, {soort:'tekst', id:'z', x:440, y:130, t:'cilinder', vet:true, nadruk:true}]}
 ],
 'rk.m.031': [
  {items:[tekst('v','Bovenaanzicht met aantallen blokjes'), tabel([], [['3','1'],['2','2']], {x:110, y:80, cel:60}), {soort:'tekst', id:'k', x:230, y:212, t:'kolom 1 · kolom 2', grootte:18}]},
  {items:[tekst('v','Kolom 1: hoogste stapel is 3'), tabel([], [['3','1'],['2','2']], {x:110, y:80, cel:60, nadruk:0}), {soort:'rooster', id:'r', x:390, y:60, rijen:3, kolommen:2, cel:44, vormen:'v-v-v-', gekleurd:6}]},
  {items:[tekst('v','Kolom 2: hoogste stapel is 2'), tabel([], [['3','1'],['2','2']], {x:110, y:80, cel:60, nadruk:1}), {soort:'rooster', id:'r', x:390, y:60, rijen:3, kolommen:2, cel:44, vormen:'v-vvvv', gekleurd:6}]},
  {items:[tekst('v','Vooraanzicht: 3 hoog naast 2 hoog'), tabel([], [['3','1'],['2','2']], {x:110, y:80, cel:60}), {soort:'rooster', id:'r', x:390, y:60, rijen:3, kolommen:2, cel:44, vormen:'v-vvvv', gekleurd:6}, {soort:'tekst', id:'k', x:434, y:212, t:'vooraanzicht', grootte:18}]}
 ],
 'rk.m.032': [
  {items:[tekst('v','Is dit een kubusuitslag?'), {soort:'rooster', id:'u', x:180, y:60, rijen:3, kolommen:4, cel:50, vormen:'-v--vvvv-v--'}]},
  {items:[tekst('v','Het tweede vierkant is de bodem'), {soort:'rooster', id:'u', x:180, y:60, rijen:3, kolommen:4, cel:50, vormen:'-v--vvvv-v--'}, vh('m', rechthoek(235, 115, 40, 40)), {soort:'tekst', id:'z', x:500, y:140, t:'bodem', vet:true, nadruk:true}]},
  {items:[tekst('v','De rij en de twee losse vierkanten worden zijkanten'), {soort:'rooster', id:'u', x:180, y:60, rijen:3, kolommen:4, cel:50, vormen:'-v--vvvv-v--', gekleurd:0}, vh('m', rechthoek(235, 115, 40, 40)), {soort:'tekst', id:'z', x:500, y:140, t:'bodem', vet:true}, {soort:'lijnen', id:'n', lijnen:[{x1:185,y1:135,x2:225,y2:135,nadruk:true},{x1:285,y1:135,x2:375,y2:135,nadruk:true},{x1:255,y1:65,x2:255,y2:105,nadruk:true},{x1:255,y1:165,x2:255,y2:205,nadruk:true}]}]},
  {items:[tekst('v','Niets dubbel: een kubusuitslag'), {soort:'rooster', id:'u', x:180, y:60, rijen:3, kolommen:4, cel:50, vormen:'-v--vvvv-v--', gekleurd:6}, {soort:'tekst', id:'z', x:490, y:140, t:'✓', grootte:44, vet:true}]}
 ],
 // ---- Lijnen, hoeken en figuren ----
 'rk.m.025': [
  {items:[tekst('v','Welke namen passen bij een vierkant?'), vh('v', rechthoek(80, 70, 130, 130))]},
  {items:[tekst('v','4 hoeken en twee paar evenwijdige zijden'), vh('v', rechthoek(80, 70, 130, 130)), bord(['vierhoek', 'trapezium', 'parallellogram'], 3, {x:420, y:76, grootte:20, afstand:28})]},
  {items:[tekst('v','Alle hoeken recht, alle zijden even lang'), vh('v', rechthoek(80, 70, 130, 130)), bord(['vierhoek', 'trapezium', 'parallellogram', ['','rechthoek',''], ['','ruit','']], 5, {x:420, y:76, grootte:20, afstand:28})]},
  {items:[tekst('v','Een vierkant heeft al deze namen'), vh('v', rechthoek(80, 70, 130, 130)), bord(['vierhoek', 'trapezium', 'parallellogram', 'rechthoek', 'ruit', ['','vierkant','']], 6, {x:420, y:70, grootte:20, afstand:28})]}
 ],
 'rk.m.026': [
  {items:[tekst('v','Drie hoeken: 120°, 80° en 40°'), {soort:'hoek', id:'a', x:120, y:190, lengte:100, tot:120, t:'120°'}, {soort:'hoek', id:'b', x:280, y:190, lengte:100, tot:80, t:'80°'}, {soort:'hoek', id:'c', x:430, y:190, lengte:110, tot:40, t:'40°'}]},
  {items:[tekst('v','120° ligt tussen 90° en 180°: stomp'), {soort:'hoek', id:'a', x:120, y:190, lengte:100, tot:120, t:'stomp'}, {soort:'hoek', id:'b', x:280, y:190, lengte:100, tot:80, t:'80°'}, {soort:'hoek', id:'c', x:430, y:190, lengte:110, tot:40, t:'40°'}]},
  {items:[tekst('v','80° is kleiner dan 90°: scherp'), {soort:'hoek', id:'a', x:120, y:190, lengte:100, tot:120, t:'stomp'}, {soort:'hoek', id:'b', x:280, y:190, lengte:100, tot:80, t:'scherp'}, {soort:'hoek', id:'c', x:430, y:190, lengte:110, tot:40, t:'40°'}]},
  {items:[tekst('v','40° is ook scherp'), {soort:'hoek', id:'a', x:120, y:190, lengte:100, tot:120, t:'stomp'}, {soort:'hoek', id:'b', x:280, y:190, lengte:100, tot:80, t:'scherp'}, {soort:'hoek', id:'c', x:430, y:190, lengte:110, tot:40, t:'scherp'}]}
 ],
 'rk.m.027': [
  {items:[tekst('v','Meet de hoek'), {soort:'hoek', id:'h', x:300, y:200, lengte:190, tot:50, boog:46}]},
  {items:[tekst('v','Midden van de geodriehoek op het hoekpunt'), {soort:'gradenboog', id:'g', x:300, y:200, straal:150, zicht:.9}, {soort:'hoek', id:'h', x:300, y:200, lengte:190, tot:50, boog:46}]},
  {items:[tekst('v','Nullijn langs het horizontale been'), {soort:'gradenboog', id:'g', x:300, y:200, straal:150, zicht:.9}, {soort:'hoek', id:'h', x:300, y:200, lengte:190, tot:50, boog:46}, {soort:'lijnen', id:'n', lijnen:[{x1:300,y1:200,x2:490,y2:200,nadruk:true}]}]},
  {items:[tekst('v','Aflezen: 50°'), {soort:'gradenboog', id:'g', x:300, y:200, straal:150, zicht:.9}, {soort:'hoek', id:'h', x:300, y:200, lengte:190, tot:50, boog:46, t:'50°'}]}
 ],
 'rk.m.028': [
  {items:[tekst('v','Twee hoeken: 70° en 45°'), vh('d', drie, [L(214, 192, '70°'), L(345, 192, '45°'), L(233, 82, '?')])]},
  {items:[tekst('v','De drie hoeken zijn samen 180°'), vh('d', drie, [L(214, 192, '70°'), L(345, 192, '45°'), L(233, 82, '?')]), {soort:'tekst', id:'z', x:500, y:130, t:'samen 180°', vet:true}]},
  {items:[tekst('v','70° + 45° = 115°'), vh('d', drie, [L(214, 192, '70°', true), L(345, 192, '45°', true), L(233, 82, '?')]), {soort:'tekst', id:'z', x:500, y:130, t:'115°', vet:true}]},
  {items:[tekst('v','180° − 115° = 65°'), vh('d', drie, [L(214, 192, '70°'), L(345, 192, '45°'), L(233, 82, '65°', true)]), {soort:'tekst', id:'z', x:500, y:130, t:'65°', vet:true, nadruk:true}]}
 ],
 'rk.m.042': [
  {items:[tekst('v','A(1; −1) en B(1; 2)'), {soort:'assen', id:'a', x:200, y:48, cel:26, minx:-3, maxx:4, miny:-2, maxy:4, punten:[{px:1,py:-1,t:'A',onder:true},{px:1,py:2,t:'B'}], lijnen:[{van:[1,-1], naar:[1,2]}]}]},
  {items:[tekst('v','AB loopt recht omhoog'), {soort:'assen', id:'a', x:200, y:48, cel:26, minx:-3, maxx:4, miny:-2, maxy:4, punten:[{px:1,py:-1,t:'A',onder:true},{px:1,py:2,t:'B'}], lijnen:[{van:[1,-1], naar:[1,2]}]}]},
  {items:[tekst('v','Rechte hoek bij B: BC loopt horizontaal'), {soort:'assen', id:'a', x:200, y:48, cel:26, minx:-3, maxx:4, miny:-2, maxy:4, punten:[{px:1,py:-1,t:'A',onder:true},{px:1,py:2,t:'B'}], lijnen:[{van:[1,-1], naar:[1,2]},{van:[1,2], naar:[-3,2], stippel:true}]}]},
  {items:[tekst('v','2 links van B: C(−1; 2)'), {soort:'assen', id:'a', x:200, y:48, cel:26, minx:-3, maxx:4, miny:-2, maxy:4, punten:[{px:1,py:-1,t:'A',onder:true},{px:1,py:2,t:'B'},{px:-1,py:2,t:'C'}], lijnen:[{van:[1,-1], naar:[1,2]},{van:[1,2], naar:[-1,2]}], veelhoeken:[{punten:[[1,-1],[1,2],[-1,2]]}]}]}
 ],
 // ---- Plaats, routes en symmetrie ----
 'rk.m.033': [
  {items:[tekst('v','Van School naar Station, 1 vak = 100 m'), {soort:'assen', id:'a', x:170, y:50, cel:32, minx:0, maxx:7, miny:0, maxy:5, punten:[{px:1,py:4,t:'School'},{px:3,py:1,t:'Station',onder:true}]}]},
  {items:[tekst('v','3 vakken naar beneden'), {soort:'assen', id:'a', x:170, y:50, cel:32, minx:0, maxx:7, miny:0, maxy:5, punten:[{px:1,py:4,t:'School'},{px:3,py:1,t:'Station',onder:true}], lijnen:[{van:[1,4], naar:[1,1], pijl:true}]}]},
  {items:[tekst('v','Dan 2 vakken naar rechts'), {soort:'assen', id:'a', x:170, y:50, cel:32, minx:0, maxx:7, miny:0, maxy:5, punten:[{px:1,py:4,t:'School'},{px:3,py:1,t:'Station',onder:true}], lijnen:[{van:[1,4], naar:[1,1]},{van:[1,1], naar:[3,1], pijl:true}]}]},
  {items:[tekst('v','3 + 2 = 5 vakken = 500 m'), {soort:'assen', id:'a', x:170, y:50, cel:32, minx:0, maxx:7, miny:0, maxy:5, punten:[{px:1,py:4,t:'School'},{px:3,py:1,t:'Station',onder:true}], lijnen:[{van:[1,4], naar:[1,1]},{van:[1,1], naar:[3,1], pijl:true}]}, {soort:'tekst', id:'z', x:500, y:130, t:'500 m', vet:true, nadruk:true}]}
 ],
 'rk.m.034': [
  {items:[tekst('v','Driehoek A(−3; 3), B(3; 3), C(0; 7)'), {soort:'assen', id:'a', x:190, y:48, cel:22, minx:-5, maxx:5, miny:0, maxy:8, veelhoeken:[{punten:[[-3,3],[3,3],[0,7]]}], punten:[{px:-3,py:3,t:'A',onder:true},{px:3,py:3,t:'B',onder:true},{px:0,py:7,t:'C'}]}]},
  {items:[tekst('v','A en B liggen even ver van de y-as'), {soort:'assen', id:'a', x:190, y:48, cel:22, minx:-5, maxx:5, miny:0, maxy:8, veelhoeken:[{punten:[[-3,3],[3,3],[0,7]]}], punten:[{px:-3,py:3,t:'A',onder:true},{px:3,py:3,t:'B',onder:true},{px:0,py:7,t:'C'}], lijnen:[{van:[-3,2.5], naar:[0,2.5], stippel:true},{van:[3,2.5], naar:[0,2.5], stippel:true}]}, {soort:'tekst', id:'z', x:500, y:130, t:'3 en 3', vet:true}]},
  {items:[tekst('v','C ligt op de y-as'), {soort:'assen', id:'a', x:190, y:48, cel:22, minx:-5, maxx:5, miny:0, maxy:8, veelhoeken:[{punten:[[-3,3],[3,3],[0,7]]}], punten:[{px:-3,py:3,t:'A',onder:true},{px:3,py:3,t:'B',onder:true},{px:0,py:7,t:'C'}]}, {soort:'tekst', id:'z', x:500, y:130, t:'x = 0', vet:true}]},
  {items:[tekst('v','De symmetrieas is x = 0'), {soort:'assen', id:'a', x:190, y:48, cel:22, minx:-5, maxx:5, miny:0, maxy:8, veelhoeken:[{punten:[[-3,3],[3,3],[0,7]]}], punten:[{px:-3,py:3,t:'A',onder:true},{px:3,py:3,t:'B',onder:true},{px:0,py:7,t:'C'}], lijnen:[{van:[0,0], naar:[0,8]}]}, {soort:'tekst', id:'z', x:500, y:130, t:'as: x = 0', vet:true, nadruk:true}]}
 ],
 'rk.m.035': [
  {items:[tekst('v','Verschuif P(4; 1) met vector (2; −2)'), {soort:'assen', id:'a', x:180, y:48, cel:26, minx:-1, maxx:8, miny:-3, maxy:3, punten:[{px:4,py:1,t:'P'}]}]},
  {items:[tekst('v','2 naar rechts'), {soort:'assen', id:'a', x:180, y:48, cel:26, minx:-1, maxx:8, miny:-3, maxy:3, punten:[{px:4,py:1,t:'P'}], lijnen:[{van:[4,1], naar:[6,1], pijl:true}]}]},
  {items:[tekst('v','2 omlaag: x 4 + 2 = 6, y 1 − 2 = −1'), {soort:'assen', id:'a', x:180, y:48, cel:26, minx:-1, maxx:8, miny:-3, maxy:3, punten:[{px:4,py:1,t:'P'}], lijnen:[{van:[4,1], naar:[6,1]},{van:[6,1], naar:[6,-1], pijl:true}]}]},
  {items:[tekst('v','P′ is (6; −1)'), {soort:'assen', id:'a', x:180, y:48, cel:26, minx:-1, maxx:8, miny:-3, maxy:3, punten:[{px:4,py:1,t:'P'},{px:6,py:-1,t:'P′',onder:true}], lijnen:[{van:[4,1], naar:[6,-1], pijl:true, stippel:false}]}]}
 ],
 // ---- Pythagoras en goniometrie ----
 'rk.m.037': [
  {items:[tekst('v','Rechthoekszijden 15 en 8'), vh('d', [[60,200],[285,200],[285,80]], [L(172, 222, '15'), L(302, 146, '8'), L(160, 128, '?')])]},
  {items:[tekst('v','15² = 225 en 8² = 64'), vh('d', [[60,200],[285,200],[285,80]], [L(172, 222, '15'), L(302, 146, '8'), L(160, 128, '?')]), bord(['15² = 225', '8² = 64'], 2, {x:460, y:84, grootte:24})]},
  {items:[tekst('v','225 + 64 = 289'), vh('d', [[60,200],[285,200],[285,80]], [L(172, 222, '15'), L(302, 146, '8'), L(160, 128, '?')]), bord(['15² = 225', '8² = 64', ['','225 + 64 = 289','']], 3, {x:460, y:84, grootte:24})]},
  {items:[tekst('v','√289 = 17 cm'), vh('d', [[60,200],[285,200],[285,80]], [L(172, 222, '15'), L(302, 146, '8'), L(160, 128, '17', true)]), bord(['15² = 225', '8² = 64', '225 + 64 = 289', ['√289 = ','17','']], 4, {x:460, y:70, grootte:24})]}
 ],
 'rk.m.038': [
  {items:[tekst('v','Rechthoekige driehoek met hoek A'), vh('d', [[50,200],[290,200],[290,84]], [L(74, 192, 'A'), L(170, 222, 'aanliggend'), L(345, 146, 'overstaand'), L(150, 128, 'schuin')])]},
  {items:[tekst('v','Overstaand: tegenover A. Aanliggend: langs A.'), vh('d', [[50,200],[290,200],[290,84]], [L(74, 192, 'A'), L(170, 222, 'aanliggend', true), L(345, 146, 'overstaand', true), L(150, 128, 'schuin')]), {soort:'lijnen', id:'n', lijnen:[{x1:50,y1:200,x2:290,y2:200,nadruk:true},{x1:290,y1:200,x2:290,y2:84,nadruk:true}]}]},
  {items:[tekst('v','Overstaand : aanliggend = tangens'), vh('d', [[50,200],[290,200],[290,84]], [L(74, 192, 'A'), L(170, 222, 'aanliggend'), L(345, 146, 'overstaand'), L(150, 128, 'schuin')]), bord([['tan A = ','ov : aan','']], 1, {x:500, y:110, grootte:18})]},
  {items:[tekst('v','Sinus, cosinus en tangens'), vh('d', [[50,200],[290,200],[290,84]], [L(74, 192, 'A'), L(170, 222, 'aanliggend'), L(345, 146, 'overstaand'), L(150, 128, 'schuin')]), bord(['sin A = ov : sch', 'cos A = aan : sch', ['tan A = ','ov : aan','']], 3, {x:500, y:84, grootte:18, afstand:36})]}
 ]
};
