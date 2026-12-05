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
 'rk.v.001': [
  {items:[tekst('v','6 rode en 9 blauwe fiches'), {soort:'rooster', id:'a', x:90, y:90, kolommen:6, cel:28, gekleurd:6, vorm:'rond'}, {soort:'rooster', id:'b', x:258, y:90, kolommen:9, cel:28, vorm:'rond'}, {soort:'tekst', id:'la', x:174, y:150, t:'rood', grootte:18}, {soort:'tekst', id:'lb', x:384, y:150, t:'blauw', grootte:18}]},
  {items:[tekst('v','rood : blauw = 6 : 9'), {soort:'rooster', id:'a', x:90, y:90, kolommen:6, cel:28, gekleurd:6, vorm:'rond'}, {soort:'rooster', id:'b', x:258, y:90, kolommen:9, cel:28, vorm:'rond'}, {soort:'tekst', id:'la', x:174, y:150, t:'rood', grootte:18}, {soort:'tekst', id:'lb', x:384, y:150, t:'blauw (referentie)', grootte:18}]},
  {items:[tekst('v','Bij elke 2 rode horen 3 blauwe'), {soort:'rooster', id:'a', x:200, y:60, rijen:3, kolommen:2, cel:30, gekleurd:6, vorm:'rond'}, {soort:'rooster', id:'b', x:262, y:60, rijen:3, kolommen:3, cel:30, vorm:'rond'}, {soort:'rooster', id:'g', x:200, y:60, rijen:3, kolommen:5, cel:30, vorm:'-', groepRijen:true}, onder('a2','6 : 9 = 2 : 3')]},
  {items:[tekst('v','Rood tegenover het geheel'), {soort:'rooster', id:'a', x:90, y:90, kolommen:6, cel:28, gekleurd:6, vorm:'rond'}, {soort:'rooster', id:'b', x:258, y:90, kolommen:9, cel:28, vorm:'rond'}, onder('a2','rood is 6 van de 15 = 2/5')]}
 ],
 'rk.v.002': [
  {items:[tekst('v','Is 30 : 45 gelijk aan 6 : 9?'), tabel([], [['6','9'],['30','45']], {x:200, cel:100})]},
  {items:[tekst('v','6 → 30 is × 5, en 9 → 45 ook'), tabel([], [['6','9'],['30','45']], {x:200, cel:100, pijlen:[{van:0,naar:1,t:'× 5'},{van:0,naar:1,t:'× 5',onder:true}]})]},
  {items:[tekst('v','6 → 11 en 9 → 14 is + 5: geen keer'), tabel([], [['6','9'],['11','14']], {x:200, cel:100, pijlen:[{van:0,naar:1,t:'+ 5 ✗'},{van:0,naar:1,t:'+ 5 ✗',onder:true}]})]},
  {items:[tekst('v','6 : 9 = 2 : 3 = 30 : 45'), tabel([], [['2','3'],['6','9'],['30','45']], {x:150, cel:100})]}
 ],
 'rk.v.003': [
  {items:[tekst('v','4 schriften kosten 6 euro'), tabel(['schriften','euro'], [['4','6'],['12','?']])]},
  {items:[tekst('v','Van 4 naar 12 is × 3'), tabel(['schriften','euro'], [['4','6'],['12','?']], {pijlen:[{van:0,naar:1,t:'× 3'}]})]},
  {items:[tekst('v','Onderste rij ook × 3'), tabel(['schriften','euro'], [['4','6'],['12','18']], {pijlen:[{van:0,naar:1,t:'× 3'},{van:0,naar:1,t:'× 3',onder:true}], nadruk:1})]},
  {items:[tekst('v','12 schriften kosten 18 euro'), tabel(['schriften','euro'], [['4','6'],['12','18']], {pijlen:[{van:0,naar:1,t:'× 3'},{van:0,naar:1,t:'× 3',onder:true}]})]}
 ],
 'rk.v.004': [
  {items:[tekst('v','108 meter in 12 seconden'), tabel(['meter','seconde'], [['108','12']], {x:60})]},
  {items:[tekst('v','Per seconde: 108 : 12 = 9 meter'), tabel(['meter','seconde'], [['108','12'],['9','1']], {x:60, pijlen:[{van:0,naar:1,t:': 12'}]})]},
  {items:[tekst('v','Per meter: 12 : 108 = 1/9 seconde'), tabel(['meter','seconde'], [['108','12'],['9','1'],['1','1/9']], {x:60, pijlen:[{van:0,naar:1,t:': 12'},{van:1,naar:2,t:': 9'}]})]},
  {items:[tekst('v','45 meter: 45 × 1/9 = 5 seconden'), tabel(['meter','seconde'], [['108','12'],['9','1'],['1','1/9'],['45','5']], {x:60, cel:90, pijlen:[{van:2,naar:3,t:'× 45',onder:true}]})]}
 ],
 'rk.v.005': [
  {items:[tekst('v','Fiets huren: 5 euro start + 7 euro per uur'), tabel(['uur','euro'], [['2','19'],['4','33']], {x:140})]},
  {items:[tekst('v','Reken per uur uit'), tabel(['uur','euro','per uur'], [['2','19','9,50'],['4','33','8,25']], {x:140})]},
  {items:[tekst('v','Per uur niet gelijk: niet evenredig'), tabel(['uur','euro','per uur'], [['2','19','9,50'],['4','33','8,25']], {x:140, nadruk:1})]},
  {items:[tekst('v','2 × zo lang is niet 2 × zo duur'), tabel(['uur','euro'], [['2','19'],['4','33 (niet 38)']], {x:140, cel:130, pijlen:[{van:0,naar:1,t:'× 2'}]})]}
 ],
 'rk.v.022': [
  {items:[tekst('v','1875 mL: 2 delen sap, 3 delen water'), strook('s',5,2)]},
  {items:[tekst('v','Samen 5 delen'), strook('s',5,2,{nummers:true})]},
  {items:[tekst('v','1 deel = 1875 : 5 = 375 mL'), strook('s',5,2,{nummers:true, markeer:1}), onder('a','1 deel = 375 mL')]},
  {items:[tekst('v','Sap 750 mL, water 1125 mL'), strook('s',5,2), {soort:'tekst', id:'l1', x:144, y:150, t:'sap 750', grootte:20, vet:true}, {soort:'tekst', id:'l2', x:354, y:150, t:'water 1125', grootte:20, vet:true}]}
 ],
 // ---- Breuk van een hoeveelheid ----
 'b.quantity': [
  {items:[tekst('v','1/4 van 12 gram'), strook('s',1,0), {soort:'tekst', id:'tot', x:270, y:150, t:'12 gram', vet:true}]},
  {items:[tekst('v','Verdeel in 4 gelijke delen'), strook('s',4,0), {soort:'tekst', id:'tot', x:270, y:150, t:'12 gram', vet:true}]},
  {items:[tekst('v','Eén deel: 12 : 4 = 3 gram'), strook('s',4,1), {soort:'tekst', id:'tot', x:112, y:150, t:'3', vet:true}]},
  {items:[tekst('v','1/4 van 12 gram = 3 gram'), strook('s',4,1), {soort:'tekst', id:'tot', x:112, y:150, t:'3 gram', vet:true}, breuk('b','1','4')]}
 ],
 'rk.v.006': [
  {items:[tekst('v','3/8 van 12 meter touw'), strook('s',1,0), {soort:'tekst', id:'tot', x:270, y:150, t:'12 m', vet:true}]},
  {items:[tekst('v','12 : 8 = 1,5 meter per deel'), strook('s',8,0), {soort:'tekst', id:'tot', x:86, y:150, t:'1,5', vet:true}]},
  {items:[tekst('v','3 delen: 3 × 1,5 = 4,5 meter'), strook('s',8,3), {soort:'tekst', id:'tot', x:139, y:150, t:'4,5 m', vet:true}, breuk('b','3','8')]},
  {items:[tekst('v','Minder dan de helft: klopt'), strook('s',8,3,{markeer:4}), {soort:'tekst', id:'tot', x:139, y:150, t:'4,5 m', vet:true}, breuk('b','3','8')]}
 ],
 'rk.v.007': [
  {items:[tekst('v','5/7 deel is 35 knikkers'), strook('s',7,5), {soort:'tekst', id:'tot', x:210, y:150, t:'35', vet:true}]},
  {items:[tekst('v','Eén deel: 35 : 5 = 7'), strook('s',7,5,{markeer:1}), {soort:'tekst', id:'tot', x:90, y:150, t:'7 per deel', vet:true, anker:'start'}]},
  {items:[tekst('v','Het geheel: 7 × 7 = 49'), strook('s',7,5), {soort:'tekst', id:'tot', x:270, y:150, t:'49 knikkers', vet:true}]},
  {items:[tekst('v','Er ontbreken 49 − 35 = 14'), strook('s',7,5,{markeer:7}), {soort:'tekst', id:'tot', x:420, y:150, t:'14', vet:true}]}
 ],
 'rk.v.008': [
  {items:[tekst('v','40 meter wordt 24 meter'), balk('a',1.1,'40 m',70), balk('b',.66,'24 m',130)]},
  {items:[tekst('v','Factor = eind : begin = 24/40'), balk('a',1.1,'40 m',70), balk('b',.66,'24 m',130), breuk('f','24','40')]},
  {items:[tekst('v','24/40 = 3/5'), balk('a',1.1,'40 m',70), balk('b',.66,'24 m',130), breuk('f','3','5',{grootte:36})]},
  {items:[tekst('v','Terug van 24 naar 40: × 5/3'), balk('a',1.1,'40 m',70), balk('b',.66,'24 m',130), {soort:'pijl', id:'p', x1:262, y1:126, x2:388, y2:112, boog:-30, t:'× 5/3'}]}
 ],
 // ---- Procenten ----
 'rk.v.009': [
  {items:[tekst('v','Een zak met 60 knikkers is 100%'), dubbel({vul:1, boven:[pct(0),pct(100)], onder:[{v:0,t:'0'},{v:1,t:'60'}]})]},
  {items:[tekst('v','75% = 75 honderdsten'), dubbel({vul:.75, boven:[pct(0),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:1,t:'60'}]})]},
  {items:[tekst('v','75/100 = 3/4'), dubbel({vul:.75, boven:[pct(0),pct(25),pct(50),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:1,t:'60'}]})]},
  {items:[tekst('v','Minder dan het geheel, niet 75 knikkers'), dubbel({vul:.75, boven:[pct(0),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'3/4 van de zak'},{v:1,t:'60'}]})]}
 ],
 'rk.v.010': [
  {items:[tekst('v','17 van de 40 vakjes'), strook('s',40,17,{x:80,b:440})]},
  {items:[tekst('v','Breuk: 17/40'), strook('s',40,17,{x:80,b:440}), onder('a','17/40')]},
  {items:[tekst('v','× 2,5: 42,5/100 = 0,425 = 42,5%'), dubbel({vul:.425, boven:[pct(0),pct(42.5),pct(100)], onder:[{v:0,t:'0'},{v:.425,t:'17'},{v:1,t:'40'}]})]},
  {items:[tekst('v','deel : geheel = 17 : 40'), bord(['17/40 = 0,425 = 42,5%', ['deel : geheel = ','17 : 40',''], 'gekleurd : wit = 17 : 23'], 3, {grootte:24})]}
 ],
 'rk.v.011': [
  {items:[tekst('v','75% van 1040 euro'), dubbel({vul:0, boven:[pct(0),pct(100)], onder:[{v:0,t:'0'},{v:1,t:'1040'}]})]},
  {items:[tekst('v','1% = 1040 : 100 = 10,40'), dubbel({vul:.01, boven:[pct(1),pct(100)], onder:[{v:.01,t:'10,40'},{v:1,t:'1040'}]})]},
  {items:[tekst('v','75% = 75 × 10,40 = 780'), dubbel({vul:.75, boven:[pct(0),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'780'},{v:1,t:'1040'}]})]},
  {items:[tekst('v','Sneller: 75% = 3/4'), dubbel({vul:.75, boven:[pct(0),pct(25),pct(50),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:.25,t:'260'},{v:.75,t:'780'},{v:1,t:'1040'}]})]}
 ],
 'rk.v.012': [
  {items:[tekst('v','780 van 1040 euro: hoeveel procent?'), dubbel({vul:.75, boven:[pct(0),{v:.75,t:'?%'},pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'780'},{v:1,t:'1040'}]})]},
  {items:[tekst('v','Deel : geheel = 780 : 1040 = 0,75'), dubbel({vul:.75, boven:[pct(0),{v:.75,t:'?%'},pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'780'},{v:1,t:'1040'}]}), onder('a','780 : 1040 = 0,75')]},
  {items:[tekst('v','0,75 × 100 = 75%'), dubbel({vul:.75, boven:[pct(0),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'780'},{v:1,t:'1040'}]})]},
  {items:[tekst('v','Controle: 75% van 1040 = 780'), dubbel({vul:.75, boven:[pct(0),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'780'},{v:1,t:'1040'}]}), onder('a','klopt ✓')]}
 ],
 'rk.v.013': [
  {items:[tekst('v','75% is 780 euro. Wat is 100%?'), dubbel({vul:.75, boven:[pct(0),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'780'},{v:1,t:'?'}]})]},
  {items:[tekst('v','75% = 780'), dubbel({vul:.75, boven:[pct(0),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'780'},{v:1,t:'?'}], markeerVan:0, markeerTot:.75})]},
  {items:[tekst('v','1% = 780 : 75 = 10,40'), dubbel({vul:.01, boven:[pct(1),pct(75),pct(100)], onder:[{v:.01,t:'10,40'},{v:1,t:'?'}]})]},
  {items:[tekst('v','100% = 100 × 10,40 = 1040'), dubbel({vul:1, boven:[pct(0),pct(75),pct(100)], onder:[{v:0,t:'0'},{v:.75,t:'780'},{v:1,t:'1040'}]})]}
 ],
 // ---- Procentuele verandering ----
 'rk.v.014': [
  {items:[tekst('v','19 200 euro stijgt met 37,5%'), balk('o',1,'oud: 100%',70)]},
  {items:[tekst('v','Nieuw = 100% + 37,5% = 137,5%'), balk('o',1,'oud: 100%',70), balk('n',1.375,'137,5%',130)]},
  {items:[tekst('v','137,5% = 1,375: de groeifactor'), balk('o',1,'oud: 100%',70), balk('n',1.375,'× 1,375',130)]},
  {items:[tekst('v','19 200 × 1,375 = 26 400 euro'), balk('o',1,'19 200',70), balk('n',1.375,'26 400',130)]}
 ],
 'rk.v.015': [
  {items:[tekst('v','Van 19 200 naar 26 400 euro'), balk('o',1,'19 200',70), balk('n',1.375,'26 400',130)]},
  {items:[tekst('v','Verschil: 26 400 − 19 200 = 7200'), balk('o',1,'19 200',70), balk('n',1.375,'26 400',130,{markeer:0}), {soort:'lijnstuk', id:'h', x1:360, y1:60, x2:360, y2:176}, {soort:'tekst', id:'vs', x:416, y:202, t:'+7200', vet:true, nadruk:true}]},
  {items:[tekst('v','Deel door de oude waarde: 7200 : 19 200'), balk('o',1,'19 200 = 100%',70), balk('n',1.375,'26 400',130), {soort:'lijnstuk', id:'h', x1:360, y1:60, x2:360, y2:176}, {soort:'tekst', id:'vs', x:416, y:202, t:'0,375', vet:true, nadruk:true}]},
  {items:[tekst('v','0,375 × 100 = 37,5% gestegen'), balk('o',1,'100%',70), balk('n',1.375,'137,5%',130), {soort:'lijnstuk', id:'h', x1:360, y1:60, x2:360, y2:176}, {soort:'tekst', id:'vs', x:416, y:202, t:'+37,5%', vet:true, nadruk:true}]}
 ],
 'rk.v.016': [
  {items:[tekst('v','Na +37,5% kost het 26 400. Oud?'), balk('n',1.375,'26 400',130), balk('o',1,'?',70,{zicht:.3})]},
  {items:[tekst('v','Groeifactor van oud naar nieuw: 1,375'), balk('n',1.375,'137,5%',130), balk('o',1,'100%',70)]},
  {items:[tekst('v','Oud = 26 400 : 1,375'), balk('n',1.375,'26 400',130), balk('o',1,': 1,375',70), {soort:'pijl', id:'p', x1:470, y1:148, x2:370, y2:96, t:''}]},
  {items:[tekst('v','Oud = 19 200 euro'), balk('n',1.375,'26 400',130), balk('o',1,'19 200',70)]}
 ],
 'rk.v.017': [
  {items:[tekst('v','15 200: eerst +25%, dan −25%'), balk('a',1,'15 200',60)]},
  {items:[tekst('v','× 1,25 → 19 000'), balk('a',1,'15 200',60), balk('b',1.25,'19 000',110)]},
  {items:[tekst('v','× 0,75 → 14 250'), balk('a',1,'15 200',60), balk('b',1.25,'19 000',110), balk('c',.9375,'14 250',160)]},
  {items:[tekst('v','1,25 × 0,75 = 0,9375: lager dan eerst'), balk('a',1,'15 200',60), balk('b',1.25,'19 000',110), balk('c',.9375,'14 250 (−6,25%)',160)]}
 ],
 'rk.v.018': [
  {items:[tekst('v','Het aandeel daalt van 40% naar 25%'), dubbel({vul:.40, boven:[pct(0),pct(40),pct(100)], onder:[]})]},
  {items:[tekst('v','25 − 40 = −15 procentpunt'), dubbel({vul:.25, boven:[pct(0),pct(25),pct(40),pct(100)], onder:[], markeerVan:.25, markeerTot:.40})]},
  {items:[tekst('v','Relatief: −15 : 40 = −0,375'), dubbel({vul:.25, boven:[pct(0),pct(25),pct(40),pct(100)], onder:[{v:.325,t:'15 van 40'}], markeerVan:.25, markeerTot:.40})]},
  {items:[tekst('v','15 procentpunt lager = 37,5% kleiner'), dubbel({vul:.25, boven:[pct(0),pct(25),pct(40),pct(100)], onder:[{v:.325,t:'−37,5%'}], markeerVan:.25, markeerTot:.40})]}
 ],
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
