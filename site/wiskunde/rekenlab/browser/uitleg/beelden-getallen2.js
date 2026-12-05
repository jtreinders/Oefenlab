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
const volgorde = [
 {items:[tekst('v','Welke bewerking eerst?'), bord(['15 + 6 × 2 − 2'], 1)]},
 {items:[tekst('v','Keer gaat voor plus en min'), bord([['15 + ','6 × 2',' − 2'], ['= 15 + ','12',' − 2']], 2)]},
 {items:[tekst('v','Nu staan er alleen plus en min'), bord([['15 + ','6 × 2',' − 2'], ['= ','15 + 12',' − 2']], 2)]},
 {items:[tekst('v','Van links naar rechts'), bord([['15 + ','6 × 2',' − 2'], ['= 15 + 12 − 2'], ['= ','27 − 2',''], ['= 25']], 4, {y:62, afstand:40})]}
];

export default {
 'a.order': volgorde,
 'rk.g.018': [
  {items:[tekst('v','7 × 38 handig'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:100, hoogteLabel:'7', delen:[{w:38,label:'38'}]}]},
  {items:[tekst('v','38 = 40 − 2'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:100, hoogteLabel:'7', delen:[{w:38,label:'38'},{w:2,label:'2'}]}, {soort:'tekst', id:'t40', x:300, y:206, t:'40 − 2', vet:true}]},
  {items:[tekst('v','7 × 40 − 7 × 2 = 280 − 14'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:100, hoogteLabel:'7', delen:[{w:38,label:'38',waarde:'280 − 14'},{w:2,label:'2',waarde:''}]}, {soort:'tekst', id:'t40', x:300, y:206, t:'7 × 40 = 280, 7 × 2 = 14', vet:true}]},
  {items:[tekst('v','280 − 14 = 266'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:100, hoogteLabel:'7', delen:[{w:38,label:'38',waarde:'266'},{w:2,label:'2',waarde:''}]}, {soort:'tekst', id:'t40', x:300, y:206, t:'7 × 38 = 266', vet:true}]}
 ],
 'rk.g.019': [
  {items:[tekst('v','Zelfde getallen, andere volgorde'), bord(['3 + 4 × 5', '(3 + 4) × 5'], 2, {y:100, afstand:70})]},
  {items:[tekst('v','Keer voor plus: 4 × 5 = 20'), bord([['3 + ','4 × 5',''], '(3 + 4) × 5'], 2, {y:100, afstand:70})]},
  {items:[tekst('v','3 + 20 = 23'), bord([['3 + 4 × 5 = ','23',''], '(3 + 4) × 5'], 2, {y:100, afstand:70})]},
  {items:[tekst('v','Haakjes eerst: 7 × 5 = 35'), bord(['3 + 4 × 5 = 23', ['','(3 + 4)',' × 5 = 35']], 2, {y:100, afstand:70})]}
 ],
 'a.context': [
  {items:[tekst('v','6 dozen met elk 2 boeken'), {soort:'rooster', id:'r', x:210, y:60, rijen:2, kolommen:6, cel:30, groepKolommen:1}]},
  {items:[tekst('v','Stap 1: 6 × 2 = 12 boeken'), {soort:'rooster', id:'r', x:210, y:60, rijen:2, kolommen:6, cel:30, groepKolommen:1, gekleurd:12}, onder('a','6 × 2 = 12')]},
  {items:[tekst('v','Stap 2: er gaan 6 af'), {soort:'rooster', id:'r', x:210, y:60, rijen:2, kolommen:6, cel:30, groepKolommen:1, gekleurd:6}, onder('a','12 − 6 = 6')]},
  {items:[tekst('v','Er blijven 6 boeken over'), {soort:'rooster', id:'r', x:210, y:60, rijen:2, kolommen:6, cel:30, groepKolommen:1, gekleurd:6}, onder('a','6 boeken', {grootte:28})]}
 ],
 'rk.g.020': [
  {items:[tekst('v','63 kaartjes, 9 per doos'), {soort:'rooster', id:'r', x:165, y:44, rijen:7, kolommen:9, cel:24}]},
  {items:[tekst('v','Groepen van 9 maken = delen'), {soort:'rooster', id:'r', x:165, y:44, rijen:7, kolommen:9, cel:24, groepRijen:true}]},
  {items:[tekst('v','De som is 63 : 9'), {soort:'rooster', id:'r', x:165, y:44, rijen:7, kolommen:9, cel:24, groepRijen:true, rijlabels:true}]},
  {items:[tekst('v','63 : 9 = 7 dozen'), {soort:'rooster', id:'r', x:165, y:44, rijen:7, kolommen:9, cel:24, groepRijen:true, rijlabels:true, gekleurd:63}]}
 ],
 // ---- Delers en veelvouden ----
 'rk.g.022': [
  {items:[tekst('v','Is 44 deelbaar door 12?'), lijn({min:0,max:60,stappen:5,labels:[0,12,24,36,48,60].map(v => ({v,t:String(v)})),punten:[{v:44,t:'44'}]})]},
  {items:[tekst('v','44 ligt tussen 36 en 48'), lijn({min:0,max:60,stappen:5,labels:[0,12,24,36,48,60].map(v => ({v,t:String(v)})),punten:[{v:44,t:'44'}],sprongen:[{van:0,naar:36,aantal:3,t:'3 × 12'}]})]},
  {items:[tekst('v','44 − 36 = 8: rest 8, niet deelbaar'), lijn({min:0,max:60,stappen:5,labels:[0,12,24,36,48,60].map(v => ({v,t:String(v)})),punten:[{v:44,t:'44'}],sprongen:[{van:0,naar:36,aantal:3,t:'3 × 12'},{van:36,naar:44,aantal:1,t:'rest 8'}]})]},
  {items:[tekst('v','Eerstvolgende veelvoud: 48'), lijn({min:0,max:60,stappen:5,labels:[0,12,24,36,48,60].map(v => ({v,t:String(v)})),punten:[{v:48,t:'48'}],sprongen:[{van:0,naar:48,aantal:4,t:'4 × 12'}]})]}
 ],
 'rk.g.023': [
  {items:[tekst('v','ggd van 12 en 18, kgv van 4 en 6'), bord(['12: 1, 2, 3, 4, 6, 12', '18: 1, 2, 3, 6, 9, 18'], 0, {grootte:24})]},
  {items:[tekst('v','Schrijf alle delers op'), bord(['12: 1, 2, 3, 4, 6, 12', '18: 1, 2, 3, 6, 9, 18'], 2, {grootte:24})]},
  {items:[tekst('v','Grootste deler in beide rijen: 6'), bord([['12: 1, 2, 3, 4, ','6',', 12'], ['18: 1, 2, 3, ','6',', 9, 18'], 'ggd = 6'], 3, {grootte:24})]},
  {items:[tekst('v','Eerste veelvoud in beide rijen: 12'), bord([['4: 4, 8, ','12',', 16 …'], ['6: 6, ','12',', 18 …'], 'kgv = 12'], 3, {grootte:24})]}
 ],
 // ---- Rekenen met breuken ----
 'b.add': {
  strook: [
   {items:[tekst('v','1/4 + 1/6'), strook('a',4,1,{y:56}), strook('b',6,1,{y:120}), breuk('ba','1','4',{y:80}), breuk('bb','1','6',{y:144})]},
   {items:[tekst('v','Twaalfden passen bij 4 én 6'), strook('a',12,3,{y:56}), strook('b',12,2,{y:120}), breuk('ba','?','12',{y:80}), breuk('bb','?','12',{y:144})]},
   {items:[tekst('v','1/4 = 3/12 en 1/6 = 2/12'), strook('a',12,3,{y:56}), strook('b',12,2,{y:120}), breuk('ba','3','12',{y:80,nadruk:'teller'}), breuk('bb','2','12',{y:144,nadruk:'teller'})]},
   {items:[tekst('v','3/12 + 2/12 = 5/12'), strook('a',12,5,{y:90}), breuk('ba','5','12',{y:114,grootte:36})]}
  ],
  taart: [
   {items:[tekst('v','1/4 + 1/6'), taart('a',4,1,{cx:150}), taart('b',6,1,{cx:340}), breuk('ba','1','4',{x:150,y:214,grootte:22}), breuk('bb','1','6',{x:340,y:214,grootte:22})]},
   {items:[tekst('v','Twaalfden passen bij 4 én 6'), taart('a',12,3,{cx:150}), taart('b',12,2,{cx:340}), breuk('ba','?','12',{x:150,y:214,grootte:22}), breuk('bb','?','12',{x:340,y:214,grootte:22})]},
   {items:[tekst('v','1/4 = 3/12 en 1/6 = 2/12'), taart('a',12,3,{cx:150}), taart('b',12,2,{cx:340}), breuk('ba','3','12',{x:150,y:214,grootte:22,nadruk:'teller'}), breuk('bb','2','12',{x:340,y:214,grootte:22,nadruk:'teller'})]},
   {items:[tekst('v','3/12 + 2/12 = 5/12'), taart('a',12,5,{cx:245}), breuk('ba','5','12',{x:450,y:110,grootte:36})]}
  ]
 },
 'b.subtract': {
  strook: [
   {items:[tekst('v','3/4 − 1/6'), strook('a',4,3,{y:56}), strook('b',6,1,{y:120}), breuk('ba','3','4',{y:80}), breuk('bb','1','6',{y:144})]},
   {items:[tekst('v','Twaalfden passen bij 4 én 6'), strook('a',12,9,{y:56}), strook('b',12,2,{y:120}), breuk('ba','?','12',{y:80}), breuk('bb','?','12',{y:144})]},
   {items:[tekst('v','3/4 = 9/12 en 1/6 = 2/12'), strook('a',12,9,{y:56}), strook('b',12,2,{y:120}), breuk('ba','9','12',{y:80,nadruk:'teller'}), breuk('bb','2','12',{y:144,nadruk:'teller'})]},
   {items:[tekst('v','9/12 − 2/12 = 7/12'), strook('a',12,7,{y:90,markeer:9}), breuk('ba','7','12',{y:114,grootte:36})]}
  ],
  taart: [
   {items:[tekst('v','3/4 − 1/6'), taart('a',4,3,{cx:150}), taart('b',6,1,{cx:340}), breuk('ba','3','4',{x:150,y:214,grootte:22}), breuk('bb','1','6',{x:340,y:214,grootte:22})]},
   {items:[tekst('v','Twaalfden passen bij 4 én 6'), taart('a',12,9,{cx:150}), taart('b',12,2,{cx:340}), breuk('ba','?','12',{x:150,y:214,grootte:22}), breuk('bb','?','12',{x:340,y:214,grootte:22})]},
   {items:[tekst('v','3/4 = 9/12 en 1/6 = 2/12'), taart('a',12,9,{cx:150}), taart('b',12,2,{cx:340}), breuk('ba','9','12',{x:150,y:214,grootte:22,nadruk:'teller'}), breuk('bb','2','12',{x:340,y:214,grootte:22,nadruk:'teller'})]},
   {items:[tekst('v','9/12 − 2/12 = 7/12'), taart('a',12,7,{cx:245,markeer:9}), breuk('ba','7','12',{x:450,y:110,grootte:36})]}
  ]
 },
 'rk.g.033': {
  strook: [
   {items:[tekst('v','4 keer 2 3/5 liter'), strook('a',5,5,{x:40,b:260,y:52,h:30}), strook('b',5,5,{x:40,b:260,y:90,h:30}), strook('c',5,3,{x:40,b:260,y:128,h:30})]},
   {items:[tekst('v','2 3/5 = 13 vijfden'), strook('a',5,5,{x:40,b:260,y:52,h:30}), strook('b',5,5,{x:40,b:260,y:90,h:30}), strook('c',5,3,{x:40,b:260,y:128,h:30}), breuk('r','13','5',{x:440,y:100,grootte:34})]},
   {items:[tekst('v','13/5 × 4 = 52/5'), bord(['13/5 × 4 = 52/5'], 1, {y:120})]},
   {items:[tekst('v','52/5 = 10 2/5'), bord(['13/5 × 4 = 52/5','52 : 5 = 10 rest 2', ['= ','10 2/5',' liter']], 3, {x:300,y:80,grootte:26})]}
  ],
  taart: [
   {items:[tekst('v','4 keer 2 3/5 liter'), taart('a',5,5,{cx:120,straal:52}), taart('b',5,5,{cx:250,straal:52}), taart('c',5,3,{cx:380,straal:52})]},
   {items:[tekst('v','2 3/5 = 13 vijfden'), taart('a',5,5,{cx:120,straal:52,nummers:true}), taart('b',5,5,{cx:250,straal:52}), taart('c',5,3,{cx:380,straal:52}), breuk('r','13','5',{x:520,y:110,grootte:34})]},
   {items:[tekst('v','13/5 × 4 = 52/5'), bord(['13/5 × 4 = 52/5'], 1, {y:120})]},
   {items:[tekst('v','52/5 = 10 2/5'), bord(['13/5 × 4 = 52/5','52 : 5 = 10 rest 2', ['= ','10 2/5',' liter']], 3, {x:300,y:80,grootte:26})]}
  ]
 },
 'rk.g.034': [
  {items:[tekst('v','2/3 × 3/4 en 1 1/2 × 2/3'), bord(['2/3 × 3/4', '1 1/2 × 2/3'], 2, {y:100, afstand:70})]},
  {items:[tekst('v','Teller × teller, noemer × noemer'), bord([['2/3 × 3/4 = ','6/12',' = 1/2'], '1 1/2 × 2/3'], 2, {y:100, afstand:70})]},
  {items:[tekst('v','Gemengd getal eerst omzetten'), bord(['2/3 × 3/4 = 1/2', ['','1 1/2 = 3/2','']], 2, {y:100, afstand:70})]},
  {items:[tekst('v','3/2 × 2/3 = 6/6 = 1'), bord(['2/3 × 3/4 = 1/2', ['3/2 × 2/3 = ','6/6 = 1','']], 2, {y:100, afstand:70})]}
 ],
 'rk.g.035': {
  strook: [
   {items:[tekst('v','Hoe vaak past 1/8 in 3/4?'), strook('a',4,3,{y:80,h:50})]},
   {items:[tekst('v','Delen door 1/8 = keer 8'), strook('a',8,6,{y:80,h:50,nummers:true})]},
   {items:[tekst('v','3/4 × 8'), strook('a',8,6,{y:80,h:50,nummers:true,markeer:6}), onder('a2','3/4 : 1/8 = 3/4 × 8')]},
   {items:[tekst('v','24/4 = 6 stukjes van 1/8'), strook('a',8,6,{y:80,h:50,nummers:true}), onder('a2','3/4 : 1/8 = 6', {grootte:28})]}
  ],
  taart: [
   {items:[tekst('v','Hoe vaak past 1/8 in 3/4?'), taart('a',4,3,{cx:300})]},
   {items:[tekst('v','Delen door 1/8 = keer 8'), taart('a',8,6,{cx:300,nummers:true})]},
   {items:[tekst('v','3/4 × 8'), taart('a',8,6,{cx:300,nummers:true,markeer:6})]},
   {items:[tekst('v','24/4 = 6 stukjes van 1/8'), taart('a',8,6,{cx:300,nummers:true}), {soort:'tekst', id:'u', x:480, y:130, t:'= 6', grootte:34, vet:true}]}
  ]
 },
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
 'rk.g.039': [
  {items:[tekst('v','4,09 + 7,898'), som({regels:['4,09 ','+ 7,898'], uitkomst:'11,988', getoond:0})]},
  {items:[tekst('v','Komma onder komma, vul aan met 0'), som({regels:['4,090','+ 7,898'], uitkomst:'11,988', getoond:0})]},
  {items:[tekst('v','Van rechts: 8, dan 9 + 9 = 18, dan 0 + 8 + 1 = 9'), som({regels:['4,090','+ 7,898'], uitkomst:'11,988', getoond:3, onthoud:['','','1']})]},
  {items:[tekst('v','Komma op dezelfde plek: 11,988'), som({regels:['4,090','+ 7,898'], uitkomst:'11,988', getoond:6, onthoud:['','','1']})]}
 ],
 'rk.g.040': [
  {items:[tekst('v','2,5 × 0,3'), bord(['2,5 × 0,3'], 1, {y:110})]},
  {items:[tekst('v','Reken eerst zonder komma'), bord(['2,5 × 0,3', ['','25 × 3 = 75','']], 2, {y:90})]},
  {items:[tekst('v','Samen 2 cijfers achter de komma'), bord(['2,5 × 0,3', '25 × 3 = 75', ['1 + 1 = ','2',' decimalen']], 3, {y:80})]},
  {items:[tekst('v','Antwoord en schatting'), bord(['25 × 3 = 75', ['2,5 × 0,3 = ','0,75',''], 'schatting: iets minder dan 1'], 3, {y:80, grootte:24})]}
 ],
 'rk.g.041': [
  {items:[tekst('v','0,594 : 0,54'), bord(['0,594 : 0,54'], 1, {y:110})]},
  {items:[tekst('v','Beide × 100: de deler wordt heel'), bord(['0,594 : 0,54', ['= ','59,4 : 54','']], 2, {y:90})]},
  {items:[tekst('v','54 past 1 keer, 5,4 blijft over'), bord(['59,4 : 54', '54 → 1 keer', '5,4 : 54 = 0,1'], 3, {y:80})]},
  {items:[tekst('v','Samen 1,1'), bord(['59,4 : 54 = 1,1', ['0,594 : 0,54 = ','1,1',''], 'controle: 1,1 × 0,54 = 0,594'], 3, {y:80, grootte:24})]}
 ],
 // ---- Negatieve getallen ----
 'rk.g.044': [
  {items:[tekst('v','Zet −6, 6, 4 en −5 op volgorde'), lijn({min:-8,max:8,stappen:16,labels:[-8,-4,0,4,8].map(v => ({v,t:String(v).replace('-','−')}))})]},
  {items:[tekst('v','Negatieve getallen links van 0'), lijn({min:-8,max:8,stappen:16,labels:[-8,-4,0,4,8].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'},{v:-5,t:'−5'}]})]},
  {items:[tekst('v','Positieve getallen rechts van 0'), lijn({min:-8,max:8,stappen:16,labels:[-8,-4,0,4,8].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'},{v:-5,t:'−5'},{v:4,t:'4'},{v:6,t:'6'}]})]},
  {items:[tekst('v','−6 < −5 < 4 < 6', {vet:true}), lijn({min:-8,max:8,stappen:16,labels:[-8,-4,0,4,8].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'},{v:-5,t:'−5'},{v:4,t:'4'},{v:6,t:'6'}]}), {soort:'pijl', id:'p', x1:150, y1:200, x2:450, y2:200, t:'groter'}]}
 ],
 'rk.g.045': [
  {items:[tekst('v','−6 − (−2)'), lijn({min:-8,max:2,stappen:10,labels:[-8,-6,-4,-2,0,2].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'}]})]},
  {items:[tekst('v','Min een negatief getal = plus'), lijn({min:-8,max:2,stappen:10,labels:[-8,-6,-4,-2,0,2].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'}]}), onder('a','−6 − (−2) = −6 + 2')]},
  {items:[tekst('v','Ga 2 stappen naar rechts'), lijn({min:-8,max:2,stappen:10,labels:[-8,-6,-4,-2,0,2].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-4,t:''}],sprongen:[{van:-6,naar:-4,aantal:2,t:'+2'}]}), onder('a','−6 + 2')]},
  {items:[tekst('v','Je komt uit bij −4'), lijn({min:-8,max:2,stappen:10,labels:[-8,-6,-4,-2,0,2].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-4,t:'−4'}],sprongen:[{van:-6,naar:-4,aantal:2,t:'+2'}]}), onder('a','−6 − (−2) = −4')]}
 ],
 'rk.g.046': [
  {items:[tekst('v','−8 × 4 en −32 ÷ (−4)'), bord(['−8 × 4', '−32 ÷ (−4)'], 2, {y:100, afstand:70})]},
  {items:[tekst('v','Eerst zonder minteken'), bord([['−8 × 4 → ','8 × 4 = 32',''], ['−32 ÷ (−4) → ','32 ÷ 4 = 8','']], 2, {y:100, afstand:70, grootte:24})]},
  {items:[tekst('v','Tekens verschillend → min'), bord([['−8 × 4 = ','−32',''], '−32 ÷ (−4) → 8'], 2, {y:100, afstand:70, grootte:24})]},
  {items:[tekst('v','Tekens gelijk → plus'), bord(['−8 × 4 = −32', ['−32 ÷ (−4) = ','8','']], 2, {y:100, afstand:70, grootte:24})]}
 ],
 'rk.m.009': [
  {items:[tekst('v','Van −6 °C naar 2 °C'), lijn({min:-8,max:4,stappen:12,labels:[-8,-6,-4,-2,0,2,4].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'},{v:2,t:'2'}]})]},
  {items:[tekst('v','Van −6 naar 0: 6 graden'), lijn({min:-8,max:4,stappen:12,labels:[-8,-6,-4,-2,0,2,4].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'},{v:2,t:'2'}],sprongen:[{van:-6,naar:0,aantal:1,t:'6'}]})]},
  {items:[tekst('v','Van 0 naar 2: nog 2 graden'), lijn({min:-8,max:4,stappen:12,labels:[-8,-6,-4,-2,0,2,4].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'},{v:2,t:'2'}],sprongen:[{van:-6,naar:0,aantal:1,t:'6'},{van:0,naar:2,aantal:1,t:'2'}]})]},
  {items:[tekst('v','6 + 2 = 8 °C verschil'), lijn({min:-8,max:4,stappen:12,labels:[-8,-6,-4,-2,0,2,4].map(v => ({v,t:String(v).replace('-','−')})),punten:[{v:-6,t:'−6'},{v:2,t:'2'}],sprongen:[{van:-6,naar:2,aantal:1,t:'8 °C'}]})]}
 ],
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
