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
 'rk.v.024': [
  {items:[tekst('v','18 km per uur, 20 minuten'), lijn('m',{y:96, min:0,max:60,stappen:6,labels:[0,20,40,60].map(v => ({v,t:v + ' min'}))}), lijn('k',{y:176, min:0,max:18,stappen:6,labels:[0,6,12,18].map(v => ({v,t:v + ' km'}))})]},
  {items:[tekst('v','20 minuten = 1/3 uur'), lijn('m',{y:96, min:0,max:60,stappen:6,labels:[0,20,40,60].map(v => ({v,t:v + ' min'})),punten:[{v:20,t:'1/3 uur'}]}), lijn('k',{y:176, min:0,max:18,stappen:6,labels:[0,6,12,18].map(v => ({v,t:v + ' km'}))})]},
  {items:[tekst('v','Afstand = 18 × 1/3'), lijn('m',{y:96, min:0,max:60,stappen:6,labels:[0,20,40,60].map(v => ({v,t:v + ' min'})),punten:[{v:20,t:''}]}), lijn('k',{y:176, min:0,max:18,stappen:6,labels:[0,6,12,18].map(v => ({v,t:v + ' km'})),punten:[{v:6,t:''}]}), {soort:'lijnstuk', id:'h', x1:217, y1:96, x2:217, y2:176}]},
  {items:[tekst('v','In 20 minuten fiets je 6 km'), lijn('m',{y:96, min:0,max:60,stappen:6,labels:[0,20,40,60].map(v => ({v,t:v + ' min'})),punten:[{v:20,t:''}]}), lijn('k',{y:176, min:0,max:18,stappen:6,labels:[0,6,12,18].map(v => ({v,t:v + ' km'})),punten:[{v:6,t:''}]}), {soort:'lijnstuk', id:'h', x1:217, y1:96, x2:217, y2:176}]}
 ],
 'rk.v.025': [
  {items:[tekst('v','9,50 euro per kg. Je koopt 1600 g'), tabel(['kg','euro'], [['1','9,50'],['','?']], {x:140})]},
  {items:[tekst('v','1600 g = 1,6 kg'), tabel(['kg','euro'], [['1','9,50'],['1,6','?']], {x:140, nadruk:1})]},
  {items:[tekst('v','Kosten = 1,6 × 9,50'), tabel(['kg','euro'], [['1','9,50'],['1,6','?']], {x:140, pijlen:[{van:0,naar:1,t:'× 1,6'},{van:0,naar:1,t:'× 1,6',onder:true}]})]},
  {items:[tekst('v','1,6 × 9,50 = 15,20 euro'), tabel(['kg','euro'], [['1','9,50'],['1,6','15,20']], {x:140, pijlen:[{van:0,naar:1,t:'× 1,6'},{van:0,naar:1,t:'× 1,6',onder:true}]})]}
 ],
 'rk.v.023': [
  {items:[tekst('v','Welke zak is per kilo het goedkoopst?'), bord(['A: 500 g, € 2,40, 3 halen 2 betalen', 'B: 750 g, € 3,30'], 2, {grootte:22, y:100, afstand:50})]},
  {items:[tekst('v','A: € 4,80 voor 1,5 kg'), bord([['A: 4,80 : 1,5 = ','3,20',' per kg'], 'B: 750 g, € 3,30'], 2, {grootte:22, y:100, afstand:50})]},
  {items:[tekst('v','B: 3,30 : 0,75 = 4,40 per kg'), bord(['A: 3,20 per kg', ['B: 3,30 : 0,75 = ','4,40',' per kg']], 2, {grootte:22, y:84, afstand:50}), balk('ba',.64,'A',150,{h:24}), balk('bb',.88,'B',182,{h:24})]},
  {items:[tekst('v','A met de actie is het goedkoopst'), bord(['A: 3,20 per kg ✓', 'B: 4,40 per kg'], 2, {grootte:22, y:84, afstand:50}), balk('ba',.64,'A',150,{h:24}), balk('bb',.88,'B',182,{h:24})]}
 ],
 'rk.v.026': [
  {items:[tekst('v','1 euro = 1,10 dollar. Wissel 50 euro'), tabel(['euro','dollar'], [['1','1,10'],['50','?']], {x:140})]},
  {items:[tekst('v','Kosten eraf: 50 − 2,50 = 47,50 euro'), tabel(['euro','dollar'], [['1','1,10'],['47,50','?']], {x:140, nadruk:1})]},
  {items:[tekst('v','Euro → dollar: 47,50 × 1,10'), tabel(['euro','dollar'], [['1','1,10'],['47,50','?']], {x:140, pijlen:[{van:0,naar:1,t:'× 47,5'},{van:0,naar:1,t:'× 47,5',onder:true}]})]},
  {items:[tekst('v','47,50 × 1,10 = 52,25 dollar'), tabel(['euro','dollar'], [['1','1,10'],['47,50','52,25']], {x:140, pijlen:[{van:0,naar:1,t:'× 47,5'},{van:0,naar:1,t:'× 47,5',onder:true}]})]}
 ],
 // ---- Geld en budget ----
 'rk.m.023': [
  {items:[tekst('v','Prijs € 7,35, je betaalt € 11,00'), lijn('l',{min:7,max:11.2,stappen:1,labels:[{v:7.35,t:'7,35'},{v:11,t:'11,00'}],punten:[{v:7.35,t:''}]})]},
  {items:[tekst('v','Naar 7,40 (+0,05) en 8,00 (+0,60)'), lijn('l',{min:7,max:11.2,stappen:1,labels:[{v:7.35,t:'7,35'},{v:8,t:'8,00'},{v:11,t:'11,00'}],punten:[{v:8,t:''}],sprongen:[{van:7.35,naar:7.4,aantal:1},{van:7.4,naar:8,aantal:1,t:'+0,65'}]})]},
  {items:[tekst('v','Van 8,00 naar 11,00: +3,00'), lijn('l',{min:7,max:11.2,stappen:1,labels:[{v:7.35,t:'7,35'},{v:8,t:'8,00'},{v:11,t:'11,00'}],punten:[{v:11,t:''}],sprongen:[{van:7.35,naar:7.4,aantal:1},{van:7.4,naar:8,aantal:1,t:'+0,65'},{van:8,naar:11,aantal:1,t:'+3,00'}]})]},
  {items:[tekst('v','Terug: 0,05 + 0,60 + 3,00 = € 3,65'), lijn('l',{min:7,max:11.2,stappen:1,labels:[{v:7.35,t:'7,35'},{v:8,t:'8,00'},{v:11,t:'11,00'}],punten:[{v:11,t:''}],sprongen:[{van:7.35,naar:11,aantal:1,t:'€ 3,65'}]})]}
 ],
 'rk.m.024': [
  {items:[tekst('v','Begin: € 35,00'), lijn('l',{min:0,max:60,stappen:6,labels:[0,10,20,30,40,50,60].map(v => ({v,t:String(v)})),punten:[{v:35,t:'35,00'}]})]},
  {items:[tekst('v','Inkomsten erbij: + 18,50 = 53,50'), lijn('l',{min:0,max:60,stappen:6,labels:[0,10,20,30,40,50,60].map(v => ({v,t:String(v)})),punten:[{v:53.5,t:'53,50'}],sprongen:[{van:35,naar:53.5,aantal:1,t:'+18,50'}]})]},
  {items:[tekst('v','Uitgaven eraf: − 27,00 − 5,00 = 21,50'), lijn('l',{min:0,max:60,stappen:6,labels:[0,10,20,30,40,50,60].map(v => ({v,t:String(v)})),punten:[{v:21.5,t:'21,50'}],sprongen:[{van:53.5,naar:26.5,aantal:1,t:'−27'},{van:26.5,naar:21.5,aantal:1,t:'−5'}]})]},
  {items:[tekst('v','€ 21,50 < € 24,00: past niet'), lijn('l',{min:0,max:60,stappen:6,labels:[0,10,20,30,40,50,60].map(v => ({v,t:String(v)})),punten:[{v:21.5,t:'21,50'},{v:24,t:'',zicht:.6}]}), onder('a','proefdruk € 24,00 past niet')]}
 ],
 // ---- Schaal en gelijkvormigheid ----
 'rk.v.019': [
  {items:[tekst('v','Schaal 1 : 25 000, op de kaart 4 cm'), tabel(['kaart','echt'], [['1 cm','25 000 cm'],['4 cm','?']], {x:120, cel:150})]},
  {items:[tekst('v','4 × 25 000 = 100 000 cm'), tabel(['kaart','echt'], [['1 cm','25 000 cm'],['4 cm','100 000 cm']], {x:120, cel:150, pijlen:[{van:0,naar:1,t:'× 4'},{van:0,naar:1,t:'× 4',onder:true}]})]},
  {items:[tekst('v','100 000 cm : 100 = 1000 m'), tabel(['kaart','echt'], [['1 cm','25 000 cm'],['4 cm','1000 m']], {x:120, cel:150, nadruk:1})]},
  {items:[tekst('v','1000 m = 1 km'), tabel(['kaart','echt'], [['1 cm','25 000 cm'],['4 cm','1 km']], {x:120, cel:150, nadruk:1})]}
 ],
 'rk.v.020': [
  {items:[tekst('v','ABC en DEF zijn gelijkvormig'), {soort:'veelhoek', id:'a', punten:[[60,190],[160,190],[160,115]], labels:[{x:110,y:212,t:'AB = 4'},{x:192,y:158,t:'BC = 6'}]}, {soort:'veelhoek', id:'b', punten:[[280,190],[430,190],[430,78]], labels:[{x:355,y:212,t:'DE = 6'},{x:470,y:140,t:'EF = ?'}]}]},
  {items:[tekst('v','AB hoort bij DE, BC bij EF'), {soort:'veelhoek', id:'a', punten:[[60,190],[160,190],[160,115]], labels:[{x:110,y:212,t:'AB = 4',nadruk:true},{x:192,y:158,t:'BC = 6'}]}, {soort:'veelhoek', id:'b', punten:[[280,190],[430,190],[430,78]], labels:[{x:355,y:212,t:'DE = 6',nadruk:true},{x:470,y:140,t:'EF = ?'}]}]},
  {items:[tekst('v','Factor: 6 : 4 = 1,5'), {soort:'veelhoek', id:'a', punten:[[60,190],[160,190],[160,115]], labels:[{x:110,y:212,t:'AB = 4'},{x:192,y:158,t:'BC = 6'}]}, {soort:'veelhoek', id:'b', punten:[[280,190],[430,190],[430,78]], labels:[{x:355,y:212,t:'DE = 6'},{x:470,y:140,t:'EF = ?'}]}, {soort:'pijl', id:'p', x1:170, y1:90, x2:270, y2:90, t:'× 1,5'}]},
  {items:[tekst('v','EF = 1,5 × 6 = 9'), {soort:'veelhoek', id:'a', punten:[[60,190],[160,190],[160,115]], labels:[{x:110,y:212,t:'AB = 4'},{x:192,y:158,t:'BC = 6'}]}, {soort:'veelhoek', id:'b', punten:[[280,190],[430,190],[430,78]], labels:[{x:355,y:212,t:'DE = 6'},{x:470,y:140,t:'EF = 9',nadruk:true}]}, {soort:'pijl', id:'p', x1:170, y1:90, x2:270, y2:90, t:'× 1,5'}]}
 ],
 'rk.v.021': [
  {items:[tekst('v','Alle lengtes 3 keer zo groot'), {soort:'rooster', id:'r', x:120, y:110, rijen:1, kolommen:1, cel:40, gekleurd:1}]},
  {items:[tekst('v','Lengtefactor 3'), {soort:'rooster', id:'r', x:120, y:110, rijen:1, kolommen:1, cel:40, gekleurd:1}, {soort:'rooster', id:'s', x:300, y:70, rijen:1, kolommen:3, cel:40}]},
  {items:[tekst('v','Oppervlakte: 3 × 3 = 9 keer'), {soort:'rooster', id:'r', x:120, y:110, rijen:1, kolommen:1, cel:40, gekleurd:1}, {soort:'rooster', id:'s', x:300, y:70, rijen:3, kolommen:3, cel:40, gekleurd:9}]},
  {items:[tekst('v','Inhoud: 3 × 3 × 3 = 27 keer'), {soort:'rooster', id:'s', x:300, y:70, rijen:3, kolommen:3, cel:40, gekleurd:9}, bord(['× 3 lagen', '12 × 27 = 324 cm³'], 2, {x:150, y:110, grootte:22})]}
 ],
 'rk.m.036': [
  {items:[tekst('v','Kaart 6 × 10 cm wordt 3 × 5 cm'), {soort:'veelhoek', id:'a', punten:[[60,90],[210,90],[210,180],[60,180]], labels:[{x:135,y:82,t:'10'},{x:226,y:140,t:'6'}]}, {soort:'veelhoek', id:'b', punten:[[300,135],[375,135],[375,180],[300,180]], labels:[{x:337,y:127,t:'5'},{x:390,y:163,t:'3'}]}]},
  {items:[tekst('v','6 → 3 is × 0,5'), {soort:'veelhoek', id:'a', punten:[[60,90],[210,90],[210,180],[60,180]], labels:[{x:135,y:82,t:'10'},{x:226,y:140,t:'6',nadruk:true}]}, {soort:'veelhoek', id:'b', punten:[[300,135],[375,135],[375,180],[300,180]], labels:[{x:337,y:127,t:'5'},{x:390,y:163,t:'3',nadruk:true}]}]},
  {items:[tekst('v','10 → 5 is ook × 0,5'), {soort:'veelhoek', id:'a', punten:[[60,90],[210,90],[210,180],[60,180]], labels:[{x:135,y:82,t:'10',nadruk:true},{x:226,y:140,t:'6'}]}, {soort:'veelhoek', id:'b', punten:[[300,135],[375,135],[375,180],[300,180]], labels:[{x:337,y:127,t:'5',nadruk:true},{x:390,y:163,t:'3'}]}]},
  {items:[tekst('v','3 × 7 zou de vorm veranderen'), {soort:'veelhoek', id:'b', punten:[[300,135],[375,135],[375,180],[300,180]], labels:[{x:330,y:124,t:'5 ✓'},{x:390,y:163,t:'3'}]}, {soort:'veelhoek', id:'c', punten:[[420,135],[525,135],[525,180],[420,180]], vul:false, labels:[{x:472,y:127,t:'7 ✗'},{x:540,y:163,t:'3'}]}]}
 ]
};
