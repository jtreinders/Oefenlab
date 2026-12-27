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
 'rk.g.047': [
  {items:[tekst('v','3⁴ betekent 3 vier keer met zichzelf'), bord(['3⁴'], 1, {y:120, grootte:40})]},
  {items:[tekst('v','3⁴ = 3 × 3 × 3 × 3'), bord(['3⁴ = 3 × 3 × 3 × 3'], 1, {y:110})]},
  {items:[tekst('v','Stap voor stap'), bord(['3⁴ = 3 × 3 × 3 × 3', ['= ','9',' × 3 × 3'], ['= ','27',' × 3'], ['= ','81','']], 4, {y:62, afstand:40, grootte:24})]},
  {items:[tekst('v','En 6^? = 36: 6 × 6 = 36'), bord(['3⁴ = 81', ['6','²',' = 36']], 2, {y:100, afstand:60})]}
 ],
 'rk.g.048': [
  {items:[tekst('v','Tussen welke hele getallen ligt √29?'), lijn({min:4,max:7,stappen:3,labels:[4,5,6,7].map(v => ({v,t:String(v)}))})]},
  {items:[tekst('v','5² = 25 en 6² = 36'), lijn({min:4,max:7,stappen:3,labels:[{v:4,t:'4'},{v:5,t:'5 (25)'},{v:6,t:'6 (36)'},{v:7,t:'7'}]})]},
  {items:[tekst('v','29 ligt tussen 25 en 36'), lijn({min:4,max:7,stappen:3,labels:[{v:4,t:'4'},{v:5,t:'5 (25)'},{v:6,t:'6 (36)'},{v:7,t:'7'}],punten:[{v:5.385,t:'√29'}]})]},
  {items:[tekst('v','√29 ligt tussen 5 en 6'), lijn({min:4,max:7,stappen:3,labels:[{v:4,t:'4'},{v:5,t:'5 (25)'},{v:6,t:'6 (36)'},{v:7,t:'7'}],punten:[{v:5.385,t:'√29'}],sprongen:[{van:5,naar:6,aantal:1,t:'hier'}]})]}
 ],
 'rk.g.049': [
  {items:[tekst('v','1,89 miljoen als gewoon getal'), bord(['1,89 miljoen = 1,89 × 1 000 000'], 1, {y:110, grootte:24})]},
  {items:[tekst('v','Komma 6 plaatsen naar rechts'), kaart([['1','8','9','','','','']],{kolommen:['M','HD','TD','D','H','T','E'], cel:54, x:110})]},
  {items:[tekst('v','Vul lege plaatsen met nullen'), kaart([['1','8','9','0','0','0','0']],{kolommen:['M','HD','TD','D','H','T','E'], cel:54, x:110}), onder('a','1 890 000')]},
  {items:[tekst('v','10⁻⁵: komma 5 plaatsen naar links'), bord(['1,89 × 10⁻⁵', ['= ','0,0000189','']], 2, {y:100, afstand:60})]}
 ],
 // ---- Schatten en rekenmachine ----
 'rk.g.050': [
  {items:[tekst('v','Schat 287 × 41'), bord(['287 × 41'], 1, {y:110})]},
  {items:[tekst('v','Rond af: 300 en 40'), bord(['287 × 41', ['≈ ','300 × 40','']], 2, {y:90})]},
  {items:[tekst('v','3 × 4 = 12, dan × 100 en × 10'), bord(['287 × 41', '≈ 300 × 40', ['= ','12 000','']], 3, {y:80})]},
  {items:[tekst('v','Exact: 11 767, dicht bij 12 000'), bord(['≈ 12 000', ['exact: ','11 767','']], 2, {y:100, afstand:60})]}
 ],
 'rk.g.051': [
  {items:[tekst('v','202 × 25: welke aanpak?'), bord(['202 × 25'], 1, {y:110})]},
  {items:[tekst('v','202 ligt dicht bij 200: uit je hoofd'), bord(['202 × 25', ['','200',' × 25 + 2 × 25']], 2, {y:90})]},
  {items:[tekst('v','200 × 25 = 5000 en 2 × 25 = 50'), bord(['202 × 25', '200 × 25 + 2 × 25', '5000 + 50'], 3, {y:80})]},
  {items:[tekst('v','Uit je hoofd: snel en exact'), bord(['202 × 25', '= 5000 + 50', ['= ','5050','']], 3, {y:80})]}
 ],
 'rk.g.052': [
  {items:[tekst('v','(29 + 7) gedeeld door 3'), {soort:'breuk', id:'b', x:300, y:120, teller:'29 + 7', noemer:'3', grootte:34}]},
  {items:[tekst('v','Breukstreep: zet haakjes'), bord([['','( 29 + 7 )',' ÷ 3']], 1, {y:120})]},
  {items:[tekst('v','36 : 3 = 12'), bord(['( 29 + 7 ) ÷ 3', ['= 36 ÷ 3 = ','12','']], 2, {y:100, afstand:60})]},
  {items:[tekst('v','Zonder haakjes rekent de machine iets anders'), bord(['( 29 + 7 ) ÷ 3 = 12', ['29 + 7 ÷ 3 ≈ ','31,3','  ✗']], 2, {y:100, afstand:60, grootte:24})]}
 ],
 'rk.g.053': [
  {items:[tekst('v','Maximaal 20,8 kg. Wat zet je op het bord?'), lijn({min:19.5,max:21.5,stappen:4,labels:[{v:20,t:'20'},{v:20.8,t:'20,8'},{v:21,t:'21'}],punten:[{v:20.8,t:'grens'}]})]},
  {items:[tekst('v','Gewoon afronden geeft 21'), lijn({min:19.5,max:21.5,stappen:4,labels:[{v:20,t:'20'},{v:20.8,t:'20,8'},{v:21,t:'21'}],punten:[{v:20.8,t:''},{v:21,t:'21?'}]})]},
  {items:[tekst('v','21 kg is meer dan de grens: niet veilig'), lijn({min:19.5,max:21.5,stappen:4,labels:[{v:20,t:'20'},{v:20.8,t:'20,8'},{v:21,t:'21'}],punten:[{v:20.8,t:''},{v:21,t:'te zwaar'}]})]},
  {items:[tekst('v','Rond naar beneden af: 20 kg'), lijn({min:19.5,max:21.5,stappen:4,labels:[{v:20,t:'20'},{v:20.8,t:'20,8'},{v:21,t:'21'}],punten:[{v:20.8,t:'grens'},{v:20,t:'20 kg'}]})]}
 ]
};
