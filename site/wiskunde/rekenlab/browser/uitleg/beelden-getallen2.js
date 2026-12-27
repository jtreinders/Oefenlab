// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs Rekenregels, Delers en veelvouden, Rekenen met breuken,
// Kommagetallen, Rekenen met kommagetallen, Negatieve getallen, Machten en wortels, Schatten.
const tekst = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:34, t, ...extra});
const onder = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:222, t, vet:true, ...extra});
const bord = (regels, getoond, extra = {}) => ({soort:'regels', id:'bord', x:300, y:84, regels, getoond, ...extra});
const lijn = (extra) => ({soort:'getallenlijn', id:'l', x:50, y:140, b:500, ...extra});
const strook = (id, delen, gekleurd, extra = {}) => ({soort:'strook', id, x:60, y:70, b:400, h:42, delen, gekleurd, ...extra});
const taart = (id, delen, gekleurd, extra = {}) => ({soort:'taart', id, cx:250, cy:120, straal:70, delen, gekleurd, ...extra});
const breuk = (id, teller, noemer, extra = {}) => ({soort:'breuk', id, x:520, y:96, teller, noemer, ...extra});
const kaart = (rijen, extra = {}) => ({soort:'kaart', id:'k', x:120, y:56, rijen, ...extra});
// komma tussen kolom `na` en de volgende, in een plaatswaardekaart
const komma = (na = 2, x = 140, cel = 64, rijen = 1) => ({soort:'tekst', id:'komma', x: x + na * cel, y: 132, t:',', grootte:40, vet:true});
const som = (extra) => ({soort:'kolomsom', id:'s', x:380, y:110, ...extra});

// ---- Rekenregels en volgorde ----

export default {
 // ---- Delers en veelvouden ----
 // ---- Rekenen met breuken ----
 // ---- Kommagetallen ----
 'rk.g.036': [
  {items:[tekst('v','Welke waarde heeft de 4 in 57,004?'), kaart([['5','7','0','0','4']],{kolommen:['T','E','t','h','d'], cel:64, x:140}), komma()]},
  {items:[tekst('v','Na de komma: tienden, honderdsten, duizendsten'), kaart([['5','7','0','0','4']],{kolommen:['T','E','t','h','d'], cel:64, x:140, nadruk:4}), komma()]},
  {items:[tekst('v','De 4 staat bij de duizendsten'), kaart([['5','7','0','0','4']],{kolommen:['T','E','t','h','d'], cel:64, x:140, nadruk:4}), komma(), onder('a','4 duizendsten')]},
  {items:[tekst('v','De waarde is 0,004'), kaart([['5','7','0','0','4']],{kolommen:['T','E','t','h','d'], cel:64, x:140, nadruk:4}), komma(), onder('a','0,004', {grootte:30})]}
 ],
 'rk.g.037': [
  {items:[tekst('v','18,007 of 18,07?'), kaart([['1','8','0','0','7'],['1','8','0','7','']],{kolommen:['T','E','t','h','d'], cel:64, x:140}), komma(), {...komma(), id:'komma2', y:176}]},
  {items:[tekst('v','De gehelen zijn gelijk: 18'), kaart([['1','8','0','0','7'],['1','8','0','7','']],{kolommen:['T','E','t','h','d'], cel:64, x:140, nadruk:1}), komma(), {...komma(), id:'komma2', y:176}]},
  {items:[tekst('v','Maak evenveel decimalen: 18,070'), kaart([['1','8','0','0','7'],['1','8','0','7','0']],{kolommen:['T','E','t','h','d'], cel:64, x:140, nadruk:4}), komma(), {...komma(), id:'komma2', y:176}]},
  {items:[tekst('v','Bij de honderdsten: 0 tegenover 7'), kaart([['1','8','0','0','7'],['1','8','0','7','0']],{kolommen:['T','E','t','h','d'], cel:64, x:140, nadruk:3}), komma(), {...komma(), id:'komma2', y:176}, onder('a','18,007 < 18,07')]}
 ],
 'rk.g.038': [
  {items:[tekst('v','Rond 48,9823 af op één decimaal'), lijn({min:48.9,max:49,stappen:10,labels:[{v:48.9,t:'48,9'},{v:48.95,t:'48,95'},{v:49,t:'49,0'}],punten:[{v:48.9823,t:'48,9823'}]})]},
  {items:[tekst('v','Tienden: 48,9 of 49,0'), lijn({min:48.9,max:49,stappen:10,labels:[{v:48.9,t:'48,9'},{v:48.95,t:'48,95'},{v:49,t:'49,0'}],punten:[{v:48.9823,t:'48,9823'}]})]},
  {items:[tekst('v','Na de 9 staat een 8: naar boven'), lijn({min:48.9,max:49,stappen:10,labels:[{v:48.9,t:'48,9'},{v:48.95,t:'48,95'},{v:49,t:'49,0'}],punten:[{v:48.9823,t:'48,9823'}]}), {soort:'lijnstuk', id:'h', x1:300, y1:96, x2:300, y2:184}]},
  {items:[tekst('v','Afgerond: 49,0'), lijn({min:48.9,max:49,stappen:10,labels:[{v:48.9,t:'48,9'},{v:48.95,t:'48,95'},{v:49,t:'49,0'}],punten:[{v:49,t:'49,0'}],sprongen:[{van:48.9823,naar:49,aantal:1}]})]}
 ],
 'rk.g.042': [
  {items:[tekst('v','72,5 : 1000'), kaart([['7','2','5','','','']],{kolommen:['T','E','t','h','d','td'], cel:60, x:120}), komma(2,120,60)]},
  {items:[tekst('v',': 1000 is drie plaatsen'), kaart([['7','2','5','','','']],{kolommen:['T','E','t','h','d','td'], cel:60, x:120}), komma(2,120,60), {soort:'pijl', id:'p', x1:200, y1:186, x2:380, y2:186, t:'3 plaatsen'}]},
  {items:[tekst('v','De cijfers schuiven 3 plaatsen'), kaart([['','0','0','7','2','5']],{kolommen:['T','E','t','h','d','td'], cel:60, x:120}), komma(2,120,60), {soort:'pijl', id:'p', x1:200, y1:186, x2:380, y2:186, t:'3 plaatsen'}]},
  {items:[tekst('v','72,5 : 1000 = 0,0725'), kaart([['','0','0','7','2','5']],{kolommen:['T','E','t','h','d','td'], cel:60, x:120}), komma(2,120,60), onder('a','0,0725', {grootte:30})]}
 ],
 'rk.g.043': [
  {items:[tekst('v','3/25 als kommagetal'), {soort:'breuk', id:'b', x:470, y:110, teller:'3', noemer:'25', grootte:36}]},
  {items:[tekst('v','Maak er honderdsten van: × 4'), {soort:'rooster', id:'r', x:150, y:56, rijen:10, kolommen:10, cel:16}, {soort:'breuk', id:'b', x:470, y:110, teller:'3 × 4', noemer:'25 × 4', grootte:28}]},
  {items:[tekst('v','3/25 = 12/100'), {soort:'rooster', id:'r', x:150, y:56, rijen:10, kolommen:10, cel:16, gekleurd:12}, {soort:'breuk', id:'b', x:470, y:110, teller:'12', noemer:'100', grootte:36}]},
  {items:[tekst('v','12 honderdsten = 0,12'), {soort:'rooster', id:'r', x:150, y:56, rijen:10, kolommen:10, cel:16, gekleurd:12}, {soort:'tekst', id:'u', x:470, y:120, t:'0,12', grootte:36, vet:true}]}
 ],
 // ---- Rekenen met kommagetallen ----
 // ---- Negatieve getallen ----
 // ---- Machten, wortels en grote getallen ----
 // ---- Schatten en rekenmachine ----
};
