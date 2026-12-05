// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs van Verbanden.
const tekst = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:34, t, ...extra});
const onder = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:222, t, vet:true, ...extra});
const rechts = (t, extra = {}) => ({soort:'tekst', id:'z', x:500, y:130, t, vet:true, ...extra});
const bord = (regels, getoond, extra = {}) => ({soort:'regels', id:'bord', x:300, y:84, regels, getoond, ...extra});
const tabel = (rijlabels, kolommen, extra = {}) => ({soort:'vtabel', id:'t', x:60, y:96, rijlabels, kolommen, cel:70, ...extra});
const graf = (extra) => ({soort:'grafiek', id:'g', x:90, y:56, b:360, h:140, ...extra});
const lijn = (id, extra) => ({soort:'getallenlijn', id, x:50, y:150, b:500, ...extra});
const f = (fn, van, tot, stap = 1) => { const p = []; for(let x = van; x <= tot + 1e-9; x += stap) p.push([x, fn(x)]); return p; };

// Tabel y = 2x.
const tab2x = (extra = {}) => tabel(['x','y'], [['1','2'],['2','4'],['3','6'],['4','8'],['5','10']], extra);
// Golf met toppen bij 2, 6, 10 (periode 4).
const golf = f(x => 3 + 2 * Math.cos((x - 2) * Math.PI / 2), 0, 12, .25);
// Golf met toppen 12 bij 4 en 16, dal 4 (periode 12).
const golf2 = f(x => 8 + 4 * Math.cos((x - 4) * Math.PI / 6), 0, 20, .5);
// Meting temperatuur 9.00 tot 12.00.
const temp = [[9,10],[10,12],[11,16],[12,17]];
const tijdas = [[9,'9.00'],[10,'10.00'],[11,'11.00'],[12,'12.00']];
// Grafiek voor rk.b.011.
const heuvel = [[0,4],[4,10],[8,6],[12,9],[15,14],[20,8],[24,11]];
// Parkeren K = 2 + 3t.
const park = f(t => 2 + 3 * t, 0, 4);
// Tarieven.
const tarA = f(t => 2 * t, 0, 6), tarB = f(t => 3 + t, 0, 6);
// Halveren.
const halveer = [[0,200],[1,100],[2,50],[3,25]];
// Omgekeerd evenredig xy = 36.
const hyper = f(x => 36 / x, 2, 12, .25);
// Rad met vier vakken.
const rad = (markeer = 0) => [{soort:'taart', id:'rad', cx:170, cy:130, straal:82, delen:4, gekleurd:0, markeer, label:''}, {soort:'lijnen', id:'radl', labels:[{x:210,y:100,t:'€ 0'},{x:210,y:176,t:'€ 0'},{x:130,y:176,t:'€ 2'},{x:130,y:100,t:'€ 10'}]}];
// Dobbelstenen 6 bij 6 (som 8 gemarkeerd).
const som8 = (k) => { let v = ''; for(let i = 1; i <= 6; i++) for(let j = 1; j <= 6; j++) v += (k && i + j === 8) ? 'R' : 'r'; return v; };

export default {
 // ---- Tabellen ----
 'c.read': [
  {items:[tekst('v','Wat is y bij x = 5?'), tab2x()]},
  {items:[tekst('v','Zoek x = 5 in de bovenste rij'), tab2x({nadruk:4})]},
  {items:[tekst('v','Kijk eronder, in de rij van y'), tab2x({nadruk:4, pijlen:[{van:4, naar:4, t:'↓'}]})]},
  {items:[tekst('v','Bij x = 5 hoort y = 10'), tab2x({nadruk:4}), onder('a','y = 10')]}
 ],
 'rk.b.001': [
  {items:[tekst('v','Welke temperatuur hoort bij 09:35?'), tabel(['tijd','°C'], [['09:25','12'],['09:30','13'],['09:35','14'],['09:40','15']], {x:90, cel:90})]},
  {items:[tekst('v','Zoek de kolom van 09:35'), tabel(['tijd','°C'], [['09:25','12'],['09:30','13'],['09:35','14'],['09:40','15']], {x:90, cel:90, nadruk:2})]},
  {items:[tekst('v','Ga naar de rij van de temperatuur'), tabel(['tijd','°C'], [['09:25','12'],['09:30','13'],['09:35','14'],['09:40','15']], {x:90, cel:90, nadruk:2})]},
  {items:[tekst('v','Om 09:35 is het 14 °C'), tabel(['tijd','°C'], [['09:25','12'],['09:30','13'],['09:35','14'],['09:40','15']], {x:90, cel:90, nadruk:2}), onder('a','14 °C')]}
 ],
 'rk.b.002': [
  {items:[tekst('v','Bezoekers per dag'), graf({minx:0, maxx:6, maxy:250, stapy:50, xlabels:[[1,'ma'],[2,'di'],[3,'wo'],[4,'do'],[5,'vr']], staven:[{x:1,v:150},{x:2,v:128},{x:3,v:170},{x:4,v:190},{x:5,v:213}]})]},
  {items:[tekst('v','Dinsdag 128, vrijdag 213'), graf({minx:0, maxx:6, maxy:250, stapy:50, xlabels:[[1,'ma'],[2,'di'],[3,'wo'],[4,'do'],[5,'vr']], staven:[{x:1,v:150},{x:2,v:128,t:'128',nadruk:true},{x:3,v:170},{x:4,v:190},{x:5,v:213,t:'213',nadruk:true}]})]},
  {items:[tekst('v','Groot min klein: 213 − 128'), graf({minx:0, maxx:6, maxy:250, stapy:50, xlabels:[[1,'ma'],[2,'di'],[3,'wo'],[4,'do'],[5,'vr']], staven:[{x:1,v:150},{x:2,v:128,t:'128',nadruk:true},{x:3,v:170},{x:4,v:190},{x:5,v:213,t:'213',nadruk:true}]}), {soort:'lijnen', id:'n', lijnen:[{x1:192,y1:124,x2:390,y2:124,stippel:true}]}]},
  {items:[tekst('v','Het verschil is 85 bezoekers'), graf({minx:0, maxx:6, maxy:250, stapy:50, xlabels:[[1,'ma'],[2,'di'],[3,'wo'],[4,'do'],[5,'vr']], staven:[{x:1,v:150},{x:2,v:128,t:'128',nadruk:true},{x:3,v:170},{x:4,v:190},{x:5,v:213,t:'213',nadruk:true}]}), rechts('85', {x:520, nadruk:true, grootte:30})]}
 ],
 'rk.b.003': [
  {items:[tekst('v','Antwoorden: appel, peer, banaan, appel, peer'), tabel(['fruit','turf'], [['appel',''],['banaan',''],['peer','']], {x:150, cel:100})]},
  {items:[tekst('v','Categorieën: appel, banaan, peer'), tabel(['fruit','turf'], [['appel',''],['banaan',''],['peer','']], {x:150, cel:100})]},
  {items:[tekst('v','Turf: appel 2, banaan 1, peer 2'), tabel(['fruit','turf'], [['appel','||'],['banaan','|'],['peer','||']], {x:150, cel:100})]},
  {items:[tekst('v','Totaal 2 + 1 + 2 = 5 antwoorden'), tabel(['fruit','aantal'], [['appel','2'],['banaan','1'],['peer','2']], {x:150, cel:100}), onder('a','samen 5 ✓')]}
 ],
 'c.fill': [
  {items:[tekst('v','Vul de tabel aan'), tabel(['x','y'], [['0','2'],['1','−3'],['2','−8'],['3','?']], {x:110, cel:90})]},
  {items:[tekst('v','Van 2 naar −3 is − 5'), tabel(['x','y'], [['0','2'],['1','−3'],['2','−8'],['3','?']], {x:110, cel:90, pijlen:[{van:0,naar:1,t:'− 5',onder:true}]})]},
  {items:[tekst('v','Van −3 naar −8 is ook − 5'), tabel(['x','y'], [['0','2'],['1','−3'],['2','−8'],['3','?']], {x:110, cel:90, pijlen:[{van:0,naar:1,t:'− 5',onder:true},{van:1,naar:2,t:'− 5',onder:true}]})]},
  {items:[tekst('v','−8 − 5 = −13'), tabel(['x','y'], [['0','2'],['1','−3'],['2','−8'],['3','−13']], {x:110, cel:90, nadruk:3, pijlen:[{van:0,naar:1,t:'− 5',onder:true},{van:1,naar:2,t:'− 5',onder:true},{van:2,naar:3,t:'− 5',onder:true}]})]}
 ],
 // ---- Assenstelsel en grafieken ----
 'rk.b.005': [
  {items:[tekst('v','6 stappen tot minstens 120'), graf({minx:0, maxx:5, maxy:120, stapy:120, labelsx:false, labelsy:false})]},
  {items:[tekst('v','6 stappen tot minstens 120'), graf({minx:0, maxx:5, maxy:120, stapy:20, labelsx:false, labelsy:false})]},
  {items:[tekst('v','120 : 6 = 20 per stap'), graf({minx:0, maxx:5, maxy:120, stapy:20, labelsx:false})]},
  {items:[tekst('v','0, 20, 40 … 120: past precies'), graf({minx:0, maxx:5, maxy:120, stapy:20, labelsx:false}), rechts('stap 20', {nadruk:true})]}
 ],
 'rk.b.006': [
  {items:[tekst('v','Welke coördinaten heeft P?'), graf({minx:0, maxx:6, maxy:5, punten:[{x:4,y:2,t:'P'}]})]},
  {items:[tekst('v','Eerst x: recht naar beneden, x = 4'), graf({minx:0, maxx:6, maxy:5, punten:[{x:4,y:2,t:'P'}], reeksen:[{punten:[[4,2],[4,0]], nadruk:true}]})]},
  {items:[tekst('v','Dan y: naar links, y = 2'), graf({minx:0, maxx:6, maxy:5, punten:[{x:4,y:2,t:'P'}], reeksen:[{punten:[[4,0],[4,2],[0,2]], nadruk:true}]})]},
  {items:[tekst('v','P = (4; 2)'), graf({minx:0, maxx:6, maxy:5, punten:[{x:4,y:2,t:'P(4; 2)'}], lezen:[{x:4,y:2}]})]}
 ],
 'c.point': [
  {items:[tekst('v','Zet het punt (5; 3)'), graf({minx:0, maxx:7, maxy:5, punten:[{x:0,y:0,t:'start',onder:true}]})]},
  {items:[tekst('v','Begin bij (0; 0)'), graf({minx:0, maxx:7, maxy:5, punten:[{x:0,y:0,t:'start',onder:true}]})]},
  {items:[tekst('v','5 stappen naar rechts'), graf({minx:0, maxx:7, maxy:5, reeksen:[{punten:[[0,0],[5,0]], nadruk:true}]})]},
  {items:[tekst('v','3 stappen omhoog: (5; 3)'), graf({minx:0, maxx:7, maxy:5, reeksen:[{punten:[[0,0],[5,0],[5,3]], nadruk:true}], punten:[{x:5,y:3,t:'(5; 3)'}]})]}
 ],
 'c.interpret': [
  {items:[tekst('v','Wat is y bij x = 4?'), graf({minx:0, maxx:6, miny:-4, maxy:8, stapy:2, reeksen:[{punten:[[0,-4],[6,8]]}]})]},
  {items:[tekst('v','Zoek x = 4 op de x-as'), graf({minx:0, maxx:6, miny:-4, maxy:8, stapy:2, reeksen:[{punten:[[0,-4],[6,8]]}], punten:[{x:4,y:0}]})]},
  {items:[tekst('v','Recht omhoog tot de grafiek'), graf({minx:0, maxx:6, miny:-4, maxy:8, stapy:2, reeksen:[{punten:[[0,-4],[6,8]]},{punten:[[4,0],[4,4]], nadruk:true}]})]},
  {items:[tekst('v','Naar links: y = 4'), graf({minx:0, maxx:6, miny:-4, maxy:8, stapy:2, reeksen:[{punten:[[0,-4],[6,8]]}], lezen:[{x:4,y:4,t:'y = 4'}]})]}
 ],
 'rk.b.011': [
  {items:[tekst('v','Hoogste punt tussen x = 8 en x = 20?'), graf({minx:0, maxx:24, maxy:16, stapx:4, stapy:4, reeksen:[{punten:heuvel}]})]},
  {items:[tekst('v','Kijk alleen tussen 8 en 20'), graf({minx:0, maxx:24, maxy:16, stapx:4, stapy:4, reeksen:[{punten:heuvel},{punten:[[8,6],[12,9],[15,14],[20,8]], nadruk:true}]})]},
  {items:[tekst('v','Het hoogste punt in dat stuk'), graf({minx:0, maxx:24, maxy:16, stapx:4, stapy:4, reeksen:[{punten:heuvel},{punten:[[8,6],[12,9],[15,14],[20,8]], nadruk:true}], punten:[{x:15,y:14}]})]},
  {items:[tekst('v','Lees y af: 14'), graf({minx:0, maxx:24, maxy:16, stapx:4, stapy:4, reeksen:[{punten:heuvel}], lezen:[{x:15,y:14,t:'14'}]})]}
 ],
 'rk.b.012': [
  {items:[tekst('v','Een grafiek die zich herhaalt'), graf({minx:0, maxx:12, maxy:6, stapx:2, reeksen:[{punten:golf}]})]},
  {items:[tekst('v','De toppen herhalen zich'), graf({minx:0, maxx:12, maxy:6, stapx:2, reeksen:[{punten:golf}], punten:[{x:2,y:5},{x:6,y:5},{x:10,y:5}]})]},
  {items:[tekst('v','Van 2 tot 6 is 4, van 6 tot 10 ook'), graf({minx:0, maxx:12, maxy:6, stapx:2, reeksen:[{punten:golf},{punten:[[2,5.6],[6,5.6]], nadruk:true},{punten:[[6,5.8],[10,5.8]], nadruk:true}], punten:[{x:2,y:5},{x:6,y:5},{x:10,y:5}]})]},
  {items:[tekst('v','De periode is 4'), graf({minx:0, maxx:12, maxy:6, stapx:2, reeksen:[{punten:golf},{punten:[[2,5.6],[6,5.6]], nadruk:true}], punten:[{x:4,y:5.6,t:'4'}]})]}
 ],
 'rk.b.013': [
  {items:[tekst('v','Van (12; 30) naar (20; 18)'), graf({minx:8, maxx:24, maxy:36, stapx:4, stapy:6, reeksen:[{punten:[[8,36],[12,30],[20,18],[24,12]]}], punten:[{x:12,y:30,t:'(12; 30)'},{x:20,y:18,t:'(20; 18)'}]})]},
  {items:[tekst('v','Verandering y: 18 − 30 = −12'), graf({minx:8, maxx:24, maxy:36, stapx:4, stapy:6, reeksen:[{punten:[[8,36],[12,30],[20,18],[24,12]]},{punten:[[20,30],[20,18]], nadruk:true}], punten:[{x:12,y:30},{x:20,y:18}]}), rechts('−12', {x:540})]},
  {items:[tekst('v','Lengte interval: 20 − 12 = 8'), graf({minx:8, maxx:24, maxy:36, stapx:4, stapy:6, reeksen:[{punten:[[8,36],[12,30],[20,18],[24,12]]},{punten:[[12,30],[20,30],[20,18]], nadruk:true}], punten:[{x:12,y:30},{x:20,y:18}]}), rechts('8', {x:540})]},
  {items:[tekst('v','Per eenheid: −12 : 8 = −1,5'), graf({minx:8, maxx:24, maxy:36, stapx:4, stapy:6, reeksen:[{punten:[[8,36],[12,30],[20,18],[24,12]]}], punten:[{x:12,y:30},{x:20,y:18}]}), rechts('−1,5', {x:540, nadruk:true})]}
 ],
 'rk.b.019': [
  {items:[tekst('v','Een beweging die zich herhaalt'), graf({minx:0, maxx:20, maxy:14, stapx:4, stapy:2, xnaam:'s', ynaam:'dm', reeksen:[{punten:golf2}]})]},
  {items:[tekst('v','Twee toppen: bij 4 s en bij 16 s'), graf({minx:0, maxx:20, maxy:14, stapx:4, stapy:2, xnaam:'s', ynaam:'dm', reeksen:[{punten:golf2}], punten:[{x:4,y:12},{x:16,y:12}]})]},
  {items:[tekst('v','Periode: 16 − 4 = 12 s'), graf({minx:0, maxx:20, maxy:14, stapx:4, stapy:2, xnaam:'s', ynaam:'dm', reeksen:[{punten:golf2},{punten:[[4,13],[16,13]], nadruk:true}], punten:[{x:10,y:13,t:'12 s'}]})]},
  {items:[tekst('v','Amplitude: (12 − 4) : 2 = 4 dm'), graf({minx:0, maxx:20, maxy:14, stapx:4, stapy:2, xnaam:'s', ynaam:'dm', reeksen:[{punten:golf2},{punten:[[0,8],[20,8]], stippel:true},{punten:[[4,8],[4,12]], nadruk:true}], punten:[{x:4,y:12},{x:10,y:4}]}), rechts('4 dm', {x:540, nadruk:true})]}
 ],
 'rk.b.022': [
  {items:[tekst('v','Temperatuur gemeten elk uur'), graf({minx:9, maxx:12, maxy:20, stapy:4, xlabels:tijdas, reeksen:[{punten:temp, stippen:true}]})]},
  {items:[tekst('v','10.00 uur: 12 °C, 11.00 uur: 16 °C'), graf({minx:9, maxx:12, maxy:20, stapy:4, xlabels:tijdas, reeksen:[{punten:temp, stippen:true}], lezen:[{x:10,y:12,t:'12'},{x:11,y:16,t:'16'}]})]},
  {items:[tekst('v','Toename: 16 − 12 = 4 °C'), graf({minx:9, maxx:12, maxy:20, stapy:4, xlabels:tijdas, reeksen:[{punten:temp, stippen:true},{punten:[[10,12],[11,16]], nadruk:true}]}), rechts('+4 °C', {x:540})]},
  {items:[tekst('v','10.30 uur: ongeveer 14 °C (schatting)'), graf({minx:9, maxx:12, maxy:20, stapy:4, xlabels:tijdas, reeksen:[{punten:temp, stippen:true}], lezen:[{x:10.5,y:14,t:'≈ 14'}]})]}
 ],
 // ---- Formules ----
 'c.formula': [
  {items:[tekst('v','y = 3 × x + 4'), tabel(['x','y'], [['2',''],['3',''],['5',''],['8','']], {x:110, cel:90})]},
  {items:[tekst('v','x = 2: 3 × 2 + 4 = 10'), tabel(['x','y'], [['2','10'],['3',''],['5',''],['8','']], {x:110, cel:90, nadruk:0})]},
  {items:[tekst('v','x = 3 geeft 13, x = 5 geeft 19'), tabel(['x','y'], [['2','10'],['3','13'],['5','19'],['8','']], {x:110, cel:90, nadruk:2})]},
  {items:[tekst('v','x = 8: 3 × 8 + 4 = 28'), tabel(['x','y'], [['2','10'],['3','13'],['5','19'],['8','28']], {x:110, cel:90, nadruk:3})]}
 ],
 'c.graph': [
  {items:[tekst('v','Tabel van y = 3 × x + 4'), tabel(['x','y'], [['2','10'],['3','13'],['5','19'],['8','28']], {x:110, cel:90})]},
  {items:[tekst('v','Grootste y is 28: stappen van 5'), graf({minx:0, maxx:9, maxy:30, stapy:5})]},
  {items:[tekst('v','Zet de vier punten'), graf({minx:0, maxx:9, maxy:30, stapy:5, reeksen:[{punten:[[2,10],[3,13],[5,19],[8,28]], stippen:true, stippel:true}]})]},
  {items:[tekst('v','Trek een rechte lijn erdoor'), graf({minx:0, maxx:9, maxy:30, stapy:5, reeksen:[{punten:[[0,4],[26/3,30]]},{punten:[[2,10],[3,13],[5,19],[8,28]], stippen:true, stippel:true}]})]}
 ],
 'rk.b.008': [
  {items:[tekst('v','y = 2,5 × x² − 6 bij x = 4'), bord(['y = 2,5 × x² − 6'], 1, {grootte:26, y:100})]},
  {items:[tekst('v','Eerst de macht: 4² = 16'), bord(['y = 2,5 × x² − 6', ['x² = ','4² = 16','']], 2, {grootte:26, y:90})]},
  {items:[tekst('v','Dan keer: 2,5 × 16 = 40'), bord(['y = 2,5 × x² − 6', 'x² = 16', ['','2,5 × 16 = 40','']], 3, {grootte:26, y:80})]},
  {items:[tekst('v','Dan min: 40 − 6 = 34'), bord(['y = 2,5 × x² − 6', 'x² = 16', '2,5 × 16 = 40', ['y = ','34','']], 4, {grootte:26, y:70})]}
 ],
 'rk.b.009': [
  {items:[tekst('v','4 uur kost € 20, 8 uur kost € 36'), graf({minx:0, maxx:10, maxy:40, stapy:10, stapx:2, reeksen:[{punten:[[4,20],[8,36]], stippen:true}]})]},
  {items:[tekst('v','a = 16 : 4 = 4 euro per uur'), graf({minx:0, maxx:10, maxy:40, stapy:10, stapx:2, reeksen:[{punten:[[4,20],[8,36]], stippen:true},{punten:[[4,20],[8,20],[8,36]], nadruk:true}]}), rechts('+16 per 4 uur', {x:530, grootte:18})]},
  {items:[tekst('v','b = 20 − 4 × 4 = 4 vaste kosten'), graf({minx:0, maxx:10, maxy:40, stapy:10, stapx:2, reeksen:[{punten:[[0,4],[9,40]]},{punten:[[4,20],[8,36]], stippen:true}], punten:[{x:0,y:4}]}), rechts('b = 4', {x:530})]},
  {items:[tekst('v','y = 4 × x + 4'), graf({minx:0, maxx:10, maxy:40, stapy:10, stapx:2, reeksen:[{punten:[[0,4],[9,40]]},{punten:[[4,20],[8,36]], stippen:true}]}), rechts('y = 4x + 4', {x:530, nadruk:true})]}
 ],
 'rk.b.014': [
  {items:[tekst('v','€ 2 bij binnenkomst, € 3 per uur'), bord([['K = ','2 + 3 × t','']], 1, {grootte:26, y:110})]},
  {items:[tekst('v','t = 0: K = 2. t = 2: K = 8'), tabel(['t','K'], [['0','2'],['1','5'],['2','8'],['3','11']], {x:40, cel:48}), graf({x:420, b:150, minx:0, maxx:4, maxy:14, stapy:2, reeksen:[{punten:park}]})]},
  {items:[tekst('v','(0; 2) en (2; 8) in tabel én grafiek'), tabel(['t','K'], [['0','2'],['1','5'],['2','8'],['3','11']], {x:40, cel:48, nadruk:2}), graf({x:420, b:150, minx:0, maxx:4, maxy:14, stapy:2, reeksen:[{punten:park}], punten:[{x:0,y:2},{x:2,y:8,t:'(2; 8)'}]})]},
  {items:[tekst('v','Negatieve tijd past niet'), tabel(['t','K'], [['0','2'],['1','5'],['2','8'],['3','11']], {x:40, cel:48}), graf({x:420, b:150, minx:0, maxx:4, maxy:14, stapy:2, reeksen:[{punten:park}], punten:[{x:0,y:2,t:'start'}]})]}
 ],
 'rk.b.015': [
  {items:[tekst('v','A: € 2 per uur. B: € 3 + € 1 per uur'), graf({minx:0, maxx:6, maxy:12, stapy:2, reeksen:[{punten:tarA},{punten:tarB, stippel:true}], punten:[{x:5.5,y:11,t:'A'},{x:5.5,y:8.5,t:'B',onder:true}]})]},
  {items:[tekst('v','Na 3 uur: A = 6 en B = 6'), graf({minx:0, maxx:6, maxy:12, stapy:2, reeksen:[{punten:tarA},{punten:tarB, stippel:true}], lezen:[{x:3,y:6,t:'snijpunt'}]})]},
  {items:[tekst('v','Na 5 uur: A = 10 en B = 8'), graf({minx:0, maxx:6, maxy:12, stapy:2, reeksen:[{punten:tarA},{punten:tarB, stippel:true}], punten:[{x:5,y:10,t:'10'},{x:5,y:8,t:'8',onder:true}]})]},
  {items:[tekst('v','Na het snijpunt is B goedkoper'), graf({minx:0, maxx:6, maxy:12, stapy:2, reeksen:[{punten:tarA},{punten:[[3,6],[6,9]], nadruk:true},{punten:tarB, stippel:true}], punten:[{x:3,y:6}]}), rechts('B', {x:540, nadruk:true})]}
 ],
 // ---- Groei ----
 'rk.b.016': [
  {items:[tekst('v','200 mg halveert elke dag'), graf({minx:0, maxx:5, maxy:200, stapy:50, xnaam:'dag', xlabels:[[1,'0'],[2,'1'],[3,'2'],[4,'3']], staven:[{x:1,v:200,t:'200'}]})]},
  {items:[tekst('v','De factor is 0,5'), graf({minx:0, maxx:5, maxy:200, stapy:50, xnaam:'dag', xlabels:[[1,'0'],[2,'1'],[3,'2'],[4,'3']], staven:[{x:1,v:200,t:'200'},{x:2,v:100,t:'× 0,5',nadruk:true}]})]},
  {items:[tekst('v','200 → 100 → 50 → 25'), graf({minx:0, maxx:5, maxy:200, stapy:50, xnaam:'dag', xlabels:[[1,'0'],[2,'1'],[3,'2'],[4,'3']], staven:[{x:1,v:200,t:'200'},{x:2,v:100,t:'100'},{x:3,v:50,t:'50'},{x:4,v:25,t:'25'}]})]},
  {items:[tekst('v','200 × 0,5³ = 25 mg'), graf({minx:0, maxx:5, maxy:200, stapy:50, xnaam:'dag', xlabels:[[1,'0'],[2,'1'],[3,'2'],[4,'3']], staven:[{x:1,v:200,t:'200'},{x:2,v:100},{x:3,v:50},{x:4,v:25,t:'25',nadruk:true}], reeksen:[{punten:f(x => 200 * .5 ** (x - 1), 1, 4, .1), stippel:true}]})]}
 ],
 'rk.b.017': [
  {items:[tekst('v','y = 4 × x² bij x = 3'), graf({minx:0, maxx:4, maxy:40, stapy:10, reeksen:[{punten:f(x => 4 * x * x, 0, 3.15, .05)}]})]},
  {items:[tekst('v','Eerst het kwadraat: 3² = 9'), graf({minx:0, maxx:4, maxy:40, stapy:10, reeksen:[{punten:f(x => 4 * x * x, 0, 3.15, .05)}]}), rechts('3² = 9', {x:520})]},
  {items:[tekst('v','Dan keer 4: 4 × 9 = 36'), graf({minx:0, maxx:4, maxy:40, stapy:10, reeksen:[{punten:f(x => 4 * x * x, 0, 3.15, .05)}], lezen:[{x:3,y:36,t:'36'}]})]},
  {items:[tekst('v','y stijgt steeds sneller'), graf({minx:0, maxx:4, maxy:40, stapy:10, reeksen:[{punten:f(x => 4 * x * x, 0, 3.15, .05), nadruk:true}], punten:[{x:1,y:4},{x:2,y:16},{x:3,y:36}]})]}
 ],
 'rk.b.018': [
  {items:[tekst('v','36 meter werk verdelen'), graf({minx:0, maxx:12, maxy:20, stapx:2, stapy:4, xnaam:'mensen', ynaam:'m', reeksen:[{punten:hyper, stippel:true}]})]},
  {items:[tekst('v','3 mensen: 12 meter. 3 × 12 = 36'), graf({minx:0, maxx:12, maxy:20, stapx:2, stapy:4, xnaam:'mensen', ynaam:'m', reeksen:[{punten:hyper, stippel:true}], lezen:[{x:3,y:12,t:'12'}]})]},
  {items:[tekst('v','6 mensen: 6 meter. 6 × 6 = 36'), graf({minx:0, maxx:12, maxy:20, stapx:2, stapy:4, xnaam:'mensen', ynaam:'m', reeksen:[{punten:hyper, stippel:true}], lezen:[{x:3,y:12,t:'12'},{x:6,y:6,t:'6'}]})]},
  {items:[tekst('v','x × y blijft 36: omgekeerd evenredig'), graf({minx:0, maxx:12, maxy:20, stapx:2, stapy:4, xnaam:'mensen', ynaam:'m', reeksen:[{punten:hyper}], punten:[{x:3,y:12},{x:6,y:6},{x:12,y:3}]}), rechts('x × y = 36', {x:520, y:70, nadruk:true})]}
 ],
 // ---- Vergelijkingen ----
 'rk.b.035': [
  {items:[tekst('v','Los op: 3x + 4 = 19'), bord(['3x + 4 = 19'], 1, {grootte:30, y:110})]},
  {items:[tekst('v','Links en rechts 4 eraf'), bord(['3x + 4 = 19', ['','3x = 15','  (− 4)']], 2, {grootte:30, y:96})]},
  {items:[tekst('v','Links en rechts delen door 3'), bord(['3x + 4 = 19', '3x = 15', ['','x = 5','  (: 3)']], 3, {grootte:30, y:84})]},
  {items:[tekst('v','Controle: 3 × 5 + 4 = 19'), bord(['3x + 4 = 19', '3x = 15', 'x = 5', ['','3 × 5 + 4 = 19 ✓','']], 4, {grootte:28, y:74, afstand:40})]}
 ],
 'rk.b.036': [
  {items:[tekst('v','Kajak: € 7 vooraf, € 4 per uur, totaal € 27'), bord(['x = aantal uren'], 1, {grootte:26, y:110})]},
  {items:[tekst('v','Kies wat x is'), bord([['x = ','aantal uren','']], 1, {grootte:26, y:110})]},
  {items:[tekst('v','€ 7 vooraf plus € 4 per uur'), bord(['x = aantal uren', ['kosten: ','7 + 4x','']], 2, {grootte:26, y:96})]},
  {items:[tekst('v','7 + 4x = 27, dus x = 5 uur'), bord(['x = aantal uren', 'kosten: 7 + 4x', ['','7 + 4x = 27',''], 'x = 5'], 4, {grootte:26, y:74, afstand:40})]}
 ],
 'rk.b.037': [
  {items:[tekst('v','Model: inhoud = 5 × t liter'), graf({minx:0, maxx:12, maxy:60, stapx:2, stapy:10, xnaam:'min', ynaam:'L', reeksen:[{punten:[[0,0],[12,60]]}]})]},
  {items:[tekst('v','Na 10 minuten: 50 liter?'), graf({minx:0, maxx:12, maxy:60, stapx:2, stapy:10, xnaam:'min', ynaam:'L', reeksen:[{punten:[[0,0],[12,60]]}], lezen:[{x:10,y:50,t:'50?'}]})]},
  {items:[tekst('v','Het vat is vol bij 40 liter: na 8 minuten'), graf({minx:0, maxx:12, maxy:60, stapx:2, stapy:10, xnaam:'min', ynaam:'L', reeksen:[{punten:[[0,0],[12,60]]},{punten:[[0,40],[12,40]], stippel:true}], lezen:[{x:8,y:40,t:'vol'}]})]},
  {items:[tekst('v','Na 8 minuten klopt het model niet meer'), graf({minx:0, maxx:12, maxy:60, stapx:2, stapy:10, xnaam:'min', ynaam:'L', reeksen:[{punten:[[0,0],[8,40]]},{punten:[[8,40],[12,40]], nadruk:true},{punten:[[8,40],[12,60]], stippel:true}]}), rechts('max 40 L', {x:540, nadruk:true, grootte:18})]}
 ],
 'rk.b.038': [
  {items:[tekst('v','Is 3(x + 2) gelijk aan 3x + 2?'), bord(['3(x + 2)  en  3x + 2'], 1, {grootte:28, y:110})]},
  {items:[tekst('v','Haakjes wegwerken'), bord(['3(x + 2)  en  3x + 2', ['3(x + 2) = ','3x + 6','']], 2, {grootte:28, y:96})]},
  {items:[tekst('v','3x + 6 is niet 3x + 2'), bord(['3(x + 2)  en  3x + 2', '3(x + 2) = 3x + 6', ['','3x + 6 ≠ 3x + 2','']], 3, {grootte:28, y:84})]},
  {items:[tekst('v','Vul x = 0 in: 6 en 2'), bord(['x = 0:', '3(0 + 2) = 6', ['3 × 0 + 2 = ','2',''], 'niet gelijkwaardig'], 4, {grootte:26, y:74, afstand:40})]}
 ],
 // ---- Patronen ----
 'rk.b.033': [
  {items:[tekst('v','8, 11, 14, 17, …'), lijn('l',{min:6,max:22,stappen:16,labels:[{v:8,t:'8'},{v:11,t:'11'},{v:14,t:'14'},{v:17,t:'17'}],punten:[{v:8,t:''},{v:11,t:''},{v:14,t:''},{v:17,t:''}]})]},
  {items:[tekst('v','Elke stap is + 3'), lijn('l',{min:6,max:22,stappen:16,labels:[{v:8,t:'8'},{v:11,t:'11'},{v:14,t:'14'},{v:17,t:'17'}],punten:[{v:8,t:''},{v:11,t:''},{v:14,t:''},{v:17,t:''}],sprongen:[{van:8,naar:11,aantal:1,t:'+3'},{van:11,naar:14,aantal:1,t:'+3'},{van:14,naar:17,aantal:1,t:'+3'}]})]},
  {items:[tekst('v','De regel: tel 3 op'), lijn('l',{min:6,max:22,stappen:16,labels:[{v:8,t:'8'},{v:11,t:'11'},{v:14,t:'14'},{v:17,t:'17'}],punten:[{v:8,t:''},{v:11,t:''},{v:14,t:''},{v:17,t:''}],sprongen:[{van:8,naar:11,aantal:1,t:'+3'},{van:11,naar:14,aantal:1,t:'+3'},{van:14,naar:17,aantal:1,t:'+3'},{van:17,naar:20,aantal:1,t:'+3'}]})]},
  {items:[tekst('v','17 + 3 = 20'), lijn('l',{min:6,max:22,stappen:16,labels:[{v:8,t:'8'},{v:11,t:'11'},{v:14,t:'14'},{v:17,t:'17'},{v:20,t:'20'}],punten:[{v:8,t:''},{v:11,t:''},{v:14,t:''},{v:17,t:''},{v:20,t:'20'}],sprongen:[{van:17,naar:20,aantal:1,t:'+3'}]})]}
 ],
 'rk.b.034': [
  {items:[tekst('v','Start 4. Zolang < 11: tel 3 op'), lijn('l',{min:2,max:15,stappen:13,labels:[{v:4,t:'4'},{v:11,t:'11 grens'}],punten:[{v:4,t:'start'}]})]},
  {items:[tekst('v','4 < 11: tel 3 op, 7'), lijn('l',{min:2,max:15,stappen:13,labels:[{v:4,t:'4'},{v:7,t:'7'},{v:11,t:'11 grens'}],punten:[{v:7,t:''}],sprongen:[{van:4,naar:7,aantal:1,t:'+3'}]})]},
  {items:[tekst('v','7 < 11: 10. 10 < 11: 13'), lijn('l',{min:2,max:15,stappen:13,labels:[{v:4,t:'4'},{v:7,t:'7'},{v:10,t:'10'},{v:11,t:'11'},{v:13,t:'13'}],punten:[{v:13,t:''}],sprongen:[{van:4,naar:7,aantal:1,t:'+3'},{van:7,naar:10,aantal:1,t:'+3'},{van:10,naar:13,aantal:1,t:'+3'}]})]},
  {items:[tekst('v','13 is niet kleiner dan 11: stop'), lijn('l',{min:2,max:15,stappen:13,labels:[{v:4,t:'4'},{v:11,t:'11'},{v:13,t:'13'}],punten:[{v:13,t:'uitkomst 13'}],sprongen:[{van:4,naar:13,aantal:3}]})]}
 ],
 'rk.b.040': [
  {items:[tekst('v','Wat is de kortste route van A naar D?'), {soort:'graaf', id:'n', knopen:[{n:'A',x:120,y:130},{n:'B',x:300,y:60},{n:'C',x:300,y:200},{n:'D',x:480,y:130}], kanten:[{a:'A',b:'B',t:'4'},{a:'B',b:'D',t:'7'},{a:'A',b:'C',t:'6'},{a:'C',b:'D',t:'3'}]}]},
  {items:[tekst('v','A–B–D: 4 + 7 = 11 km'), {soort:'graaf', id:'n', knopen:[{n:'A',x:120,y:130},{n:'B',x:300,y:60},{n:'C',x:300,y:200},{n:'D',x:480,y:130}], kanten:[{a:'A',b:'B',t:'4',nadruk:true},{a:'B',b:'D',t:'7',nadruk:true},{a:'A',b:'C',t:'6'},{a:'C',b:'D',t:'3'}]}, rechts('11 km', {x:550})]},
  {items:[tekst('v','A–C–D: 6 + 3 = 9 km'), {soort:'graaf', id:'n', knopen:[{n:'A',x:120,y:130},{n:'B',x:300,y:60},{n:'C',x:300,y:200},{n:'D',x:480,y:130}], kanten:[{a:'A',b:'B',t:'4'},{a:'B',b:'D',t:'7'},{a:'A',b:'C',t:'6',nadruk:true},{a:'C',b:'D',t:'3',nadruk:true}]}, rechts('9 km', {x:550})]},
  {items:[tekst('v','A–C–D is de kortste route'), {soort:'graaf', id:'n', knopen:[{n:'A',x:120,y:130,nadruk:true},{n:'B',x:300,y:60},{n:'C',x:300,y:200,nadruk:true},{n:'D',x:480,y:130,nadruk:true}], kanten:[{a:'A',b:'B',t:'4'},{a:'B',b:'D',t:'7'},{a:'A',b:'C',t:'6',nadruk:true},{a:'C',b:'D',t:'3',nadruk:true}]}, rechts('9 km ✓', {x:550, nadruk:true})]}
 ],
 // ---- Diagrammen ----
 'rk.b.020': [
  {items:[tekst('v','Eén rondje = 5 broodjes'), {soort:'rooster', id:'r', x:140, y:80, rijen:2, kolommen:8, cel:34, vormen:'rrrrrrr-rrrrrrrr', gekleurd:16}, {soort:'tekst', id:'l1', x:126, y:104, t:'do', grootte:18, anker:'end'}, {soort:'tekst', id:'l2', x:126, y:138, t:'di', grootte:18, anker:'end'}]},
  {items:[tekst('v','Donderdag: 7 × 5 = 35'), {soort:'rooster', id:'r', x:140, y:80, rijen:2, kolommen:8, cel:34, vormen:'rrrrrrr-rrrrrrrr', gekleurd:7}, {soort:'tekst', id:'l1', x:126, y:104, t:'do', grootte:18, anker:'end'}, {soort:'tekst', id:'l2', x:126, y:138, t:'di', grootte:18, anker:'end'}, rechts('35', {x:470, y:104})]},
  {items:[tekst('v','Dinsdag: 8 × 5 = 40'), {soort:'rooster', id:'r', x:140, y:80, rijen:2, kolommen:8, cel:34, vormen:'rrrrrrr-rrrrrrrr', gekleurd:16}, {soort:'tekst', id:'l1', x:126, y:104, t:'do', grootte:18, anker:'end'}, {soort:'tekst', id:'l2', x:126, y:138, t:'di', grootte:18, anker:'end'}, rechts('35 en 40', {x:470, y:120})]},
  {items:[tekst('v','Samen 35 + 40 = 75 broodjes'), {soort:'rooster', id:'r', x:140, y:80, rijen:2, kolommen:8, cel:34, vormen:'rrrrrrr-rrrrrrrr', gekleurd:16}, {soort:'tekst', id:'l1', x:126, y:104, t:'do', grootte:18, anker:'end'}, {soort:'tekst', id:'l2', x:126, y:138, t:'di', grootte:18, anker:'end'}, onder('a','75 broodjes', {nadruk:true})]}
 ],
 'rk.b.021': [
  {items:[tekst('v','Diagram A: de as begint bij 40'), graf({x:70, b:180, minx:0, maxx:3, miny:40, maxy:52, stapy:4, xlabels:[[1,'P'],[2,'Q']], staven:[{x:1,v:42,basis:40},{x:2,v:50,basis:40}]})]},
  {items:[tekst('v','50 lijkt vijf keer zo lang als 42'), graf({x:70, b:180, minx:0, maxx:3, miny:40, maxy:52, stapy:4, xlabels:[[1,'P'],[2,'Q']], staven:[{x:1,v:42,basis:40,t:'42'},{x:2,v:50,basis:40,t:'50',nadruk:true}]})]},
  {items:[tekst('v','Diagram B: alle staven beginnen bij 0'), graf({x:70, b:180, minx:0, maxx:3, miny:40, maxy:52, stapy:4, xlabels:[[1,'P'],[2,'Q']], staven:[{x:1,v:42,basis:40,t:'42'},{x:2,v:50,basis:40,t:'50'}]}), graf({id:'g2', x:350, b:180, minx:0, maxx:3, maxy:60, stapy:20, xlabels:[[1,'P'],[2,'Q']], staven:[{x:1,v:42,t:'42'},{x:2,v:50,t:'50'}]})]},
  {items:[tekst('v','B laat de verhouding goed zien'), graf({x:70, b:180, minx:0, maxx:3, miny:40, maxy:52, stapy:4, xlabels:[[1,'P'],[2,'Q']], staven:[{x:1,v:42,basis:40},{x:2,v:50,basis:40}], zicht:.4}), graf({id:'g2', x:350, b:180, minx:0, maxx:3, maxy:60, stapy:20, xlabels:[[1,'P'],[2,'Q']], staven:[{x:1,v:42,t:'42',nadruk:true},{x:2,v:50,t:'50',nadruk:true}]})]}
 ],
 'rk.b.023': [
  {items:[tekst('v','Een sector van 72°'), {soort:'taart', id:'c', cx:170, cy:130, straal:85, delen:5, gekleurd:1}]},
  {items:[tekst('v','72° van de hele cirkel van 360°'), {soort:'taart', id:'c', cx:170, cy:130, straal:85, delen:5, gekleurd:1}, rechts('72 / 360', {x:440})]},
  {items:[tekst('v','72 : 360 = 0,20 = 20%'), {soort:'taart', id:'c', cx:170, cy:130, straal:85, delen:5, gekleurd:1}, rechts('20%', {x:440, nadruk:true})]},
  {items:[tekst('v','Bij 150 keuzes: 0,20 × 150 = 30'), {soort:'taart', id:'c', cx:170, cy:130, straal:85, delen:5, gekleurd:1}, rechts('30 van 150', {x:440, nadruk:true})]}
 ],
 'rk.b.024': [
  {items:[tekst('v','Welke weergave past bij je doel?'), bord(['Doel: aantal boeken per genre vergelijken'], 1, {grootte:22, y:110})]},
  {items:[tekst('v','Aantallen vergelijken'), graf({minx:0, maxx:5, maxy:40, stapy:10, xlabels:[[1,'A'],[2,'B'],[3,'C'],[4,'D']], staven:[{x:1,v:30},{x:2,v:12},{x:3,v:22},{x:4,v:16}]})]},
  {items:[tekst('v','Aantallen vergelijken: staafdiagram'), graf({minx:0, maxx:5, maxy:40, stapy:10, xlabels:[[1,'A'],[2,'B'],[3,'C'],[4,'D']], staven:[{x:1,v:30,t:'30'},{x:2,v:12,t:'12'},{x:3,v:22,t:'22'},{x:4,v:16,t:'16'}]})]},
  {items:[tekst('v','Deel van het geheel: cirkeldiagram'), {soort:'taart', id:'c', cx:200, cy:130, straal:85, delen:4, gekleurd:1}, rechts('deel van het geheel', {x:440, grootte:18})]}
 ],
 'rk.b.025': [
  {items:[tekst('v','Hoe groot is het verschil echt?'), graf({minx:0, maxx:3, miny:96, maxy:102, stapy:2, xlabels:[[1,'za'],[2,'zo']], staven:[{x:1,v:98,basis:96},{x:2,v:102,basis:96}]})]},
  {items:[tekst('v','Echte getallen: 98 en 102'), graf({minx:0, maxx:3, miny:96, maxy:102, stapy:2, xlabels:[[1,'za'],[2,'zo']], staven:[{x:1,v:98,basis:96,t:'98'},{x:2,v:102,basis:96,t:'102'}]})]},
  {items:[tekst('v','De as begint bij 96'), graf({minx:0, maxx:3, miny:96, maxy:102, stapy:2, xlabels:[[1,'za'],[2,'zo']], staven:[{x:1,v:98,basis:96,t:'98'},{x:2,v:102,basis:96,t:'102'}]}), rechts('de as begint bij 96', {x:520, nadruk:true, grootte:18})]},
  {items:[tekst('v','Het echte verschil is 4 bezoekers'), graf({minx:0, maxx:3, maxy:120, stapy:40, xlabels:[[1,'za'],[2,'zo']], staven:[{x:1,v:98,t:'98'},{x:2,v:102,t:'102'}]}), rechts('verschil 4', {x:530, nadruk:true})]}
 ],
 // ---- Gemiddelde ----
 'rk.b.026': [
  {items:[tekst('v','Gemiddeld 9 appels per dag, 5 dagen'), graf({minx:0, maxx:6, maxy:12, stapy:3, staven:[{x:1,v:10,t:'10'},{x:2,v:7,t:'7'},{x:3,v:11,t:'11'},{x:4,v:9,t:'9'}]})]},
  {items:[tekst('v','Totaal: 5 × 9 = 45 appels'), graf({minx:0, maxx:6, maxy:12, stapy:3, staven:[{x:1,v:10,t:'10'},{x:2,v:7,t:'7'},{x:3,v:11,t:'11'},{x:4,v:9,t:'9'}], reeksen:[{punten:[[0,9],[6,9]], stippel:true}]}), rechts('45', {x:540})]},
  {items:[tekst('v','Bekend: 10 + 7 + 11 + 9 = 37'), graf({minx:0, maxx:6, maxy:12, stapy:3, staven:[{x:1,v:10,t:'10'},{x:2,v:7,t:'7'},{x:3,v:11,t:'11'},{x:4,v:9,t:'9'}], reeksen:[{punten:[[0,9],[6,9]], stippel:true}]}), rechts('37', {x:540})]},
  {items:[tekst('v','Vijfde dag: 45 − 37 = 8'), graf({minx:0, maxx:6, maxy:12, stapy:3, staven:[{x:1,v:10,t:'10'},{x:2,v:7,t:'7'},{x:3,v:11,t:'11'},{x:4,v:9,t:'9'},{x:5,v:8,t:'8',nadruk:true}], reeksen:[{punten:[[0,9],[6,9]], stippel:true}]}), rechts('8', {x:540, nadruk:true})]}
 ],
 'rk.b.027': [
  {items:[tekst('v','4 lopers gemiddeld 12 min, 6 lopers 15 min'), {soort:'rooster', id:'r', x:150, y:70, rijen:2, kolommen:6, cel:44, vormen:'rrrr--rrrrrr', gekleurd:4}, {soort:'tekst', id:'l1', x:136, y:100, t:'12 min', grootte:18, anker:'end'}, {soort:'tekst', id:'l2', x:136, y:144, t:'15 min', grootte:18, anker:'end'}]},
  {items:[tekst('v','Groep 1: 4 × 12 = 48'), {soort:'rooster', id:'r', x:150, y:70, rijen:2, kolommen:6, cel:44, vormen:'rrrr--rrrrrr', gekleurd:4}, {soort:'tekst', id:'l1', x:136, y:100, t:'12 min', grootte:18, anker:'end'}, {soort:'tekst', id:'l2', x:136, y:144, t:'15 min', grootte:18, anker:'end'}, rechts('48', {x:500, y:100})]},
  {items:[tekst('v','Groep 2: 6 × 15 = 90'), {soort:'rooster', id:'r', x:150, y:70, rijen:2, kolommen:6, cel:44, vormen:'rrrr--rrrrrr', gekleurd:12}, {soort:'tekst', id:'l1', x:136, y:100, t:'12 min', grootte:18, anker:'end'}, {soort:'tekst', id:'l2', x:136, y:144, t:'15 min', grootte:18, anker:'end'}, rechts('48 + 90', {x:500, y:120})]},
  {items:[tekst('v','138 : 10 = 13,8 minuten'), {soort:'rooster', id:'r', x:150, y:70, rijen:2, kolommen:6, cel:44, vormen:'rrrr--rrrrrr', gekleurd:12}, {soort:'tekst', id:'l1', x:136, y:100, t:'12 min', grootte:18, anker:'end'}, {soort:'tekst', id:'l2', x:136, y:144, t:'15 min', grootte:18, anker:'end'}, onder('a','gemiddeld 13,8 minuten (niet 13,5)', {nadruk:true})]}
 ],
 'rk.b.028': [
  {items:[tekst('v','7, 3, 10, 5, 8, 4'), lijn('l',{min:2,max:11,stappen:9,labels:[2,4,6,8,10].map(v => ({v,t:String(v)})),punten:[7,3,10,5,8,4].map(v => ({v,t:''}))})]},
  {items:[tekst('v','Op volgorde: 3, 4, 5, 7, 8, 10'), lijn('l',{min:2,max:11,stappen:9,labels:[3,4,5,7,8,10].map(v => ({v,t:String(v)})),punten:[3,4,5,7,8,10].map(v => ({v,t:''}))})]},
  {items:[tekst('v','6 getallen: de middelste zijn 5 en 7'), lijn('l',{min:2,max:11,stappen:9,labels:[3,4,5,7,8,10].map(v => ({v,t:String(v)})),punten:[3,4,5,7,8,10].map(v => ({v,t:v === 5 || v === 7 ? 'midden' : ''}))})]},
  {items:[tekst('v','Mediaan: (5 + 7) : 2 = 6'), lijn('l',{min:2,max:11,stappen:9,labels:[3,4,5,6,7,8,10].map(v => ({v,t:String(v)})),punten:[{v:6,t:'mediaan 6'}]})]}
 ],
 'rk.b.029': [
  {items:[tekst('v','Reeks A: 5, 6, 8, 9, 22'), lijn('a',{y:110, min:4,max:24,stappen:20,labels:[5,10,15,20].map(v => ({v,t:String(v)})),punten:[5,6,8,9,22].map(v => ({v,t:''}))})]},
  {items:[tekst('v','A: 22 − 5 = 17'), lijn('a',{y:110, min:4,max:24,stappen:20,labels:[5,10,15,20].map(v => ({v,t:String(v)})),punten:[5,6,8,9,22].map(v => ({v,t:''})),sprongen:[{van:5,naar:22,aantal:1,t:'17'}]})]},
  {items:[tekst('v','Reeks B: 10 − 6 = 4'), lijn('a',{y:110, min:4,max:24,stappen:20,labels:[5,10,15,20].map(v => ({v,t:String(v)})),punten:[5,6,8,9,22].map(v => ({v,t:''})),sprongen:[{van:5,naar:22,aantal:1,t:'17'}]}), lijn('b',{y:196, min:4,max:24,stappen:20,labels:[],punten:[6,7,8,9,10].map(v => ({v,t:''})),sprongen:[{van:6,naar:10,aantal:1,t:'4'}]})]},
  {items:[tekst('v','Allebei mediaan 8, A ligt verder uit elkaar'), lijn('a',{y:110, min:4,max:24,stappen:20,labels:[5,10,15,20].map(v => ({v,t:String(v)})),punten:[{v:8,t:'8'}],sprongen:[{van:5,naar:22,aantal:1,t:'17'}]}), lijn('b',{y:196, min:4,max:24,stappen:20,labels:[],punten:[{v:8,t:'8'}],sprongen:[{van:6,naar:10,aantal:1,t:'4'}]})]}
 ],
 'rk.b.039': [
  {items:[tekst('v','Tabel: klas 1A, maandag, 25 antwoorden'), tabel(['vervoer','aantal'], [['fiets','18'],['bus','5'],['lopen','2']], {x:140, cel:100})]},
  {items:[tekst('v','Wat is precies gevraagd?'), tabel(['vervoer','aantal'], [['fiets','18'],['bus','5'],['lopen','2']], {x:140, cel:100}), onder('a','alleen 1A · alleen maandag · 25 leerlingen')]},
  {items:[tekst('v','Wel: 18 van de 25 van 1A fietsten'), tabel(['vervoer','aantal'], [['fiets','18'],['bus','5'],['lopen','2']], {x:140, cel:100, nadruk:0}), onder('a','✓ 18 van de 25 leerlingen van 1A')]},
  {items:[tekst('v','Niet: iets over de hele school'), tabel(['vervoer','aantal'], [['fiets','18'],['bus','5'],['lopen','2']], {x:140, cel:100}), onder('a','✗ "de meeste leerlingen van de school"')]}
 ],
 // ---- Kans ----
 'rk.b.030': [
  {items:[tekst('v','12 knikkers, 3 zijn rood'), {soort:'rooster', id:'r', x:180, y:70, rijen:2, kolommen:6, cel:40, vorm:'rond', gekleurd:3}]},
  {items:[tekst('v','Gunstig 3, mogelijk 12'), {soort:'rooster', id:'r', x:180, y:70, rijen:2, kolommen:6, cel:40, vorm:'rond', gekleurd:3}, onder('a','3 gunstig van 12 mogelijk')]},
  {items:[tekst('v','Kans = 3/12 = 1/4'), {soort:'rooster', id:'r', x:180, y:70, rijen:2, kolommen:6, cel:40, vorm:'rond', gekleurd:3}, {soort:'breuk', id:'b', x:500, y:110, teller:'1', noemer:'4'}]},
  {items:[tekst('v','1/4 = 0,25 = 25%'), {soort:'rooster', id:'r', x:180, y:70, rijen:2, kolommen:6, cel:40, vorm:'rond', gekleurd:3}, rechts('25%', {nadruk:true, grootte:30})]}
 ],
 'rk.b.031': [
  {items:[tekst('v','Twee dobbelstenen: som 8?'), {soort:'rooster', id:'r', x:180, y:52, rijen:6, kolommen:6, cel:28, vormen:som8(false)}]},
  {items:[tekst('v','6 × 6 = 36 uitkomsten'), {soort:'rooster', id:'r', x:180, y:52, rijen:6, kolommen:6, cel:28, vormen:som8(false), rijlabels:true}, rechts('36', {x:480})]},
  {items:[tekst('v','Som 8: (2,6) (3,5) (4,4) (5,3) (6,2)'), {soort:'rooster', id:'r', x:180, y:52, rijen:6, kolommen:6, cel:28, vormen:som8(true), rijlabels:true}, rechts('5 keer', {x:480})]},
  {items:[tekst('v','Kans = 5/36'), {soort:'rooster', id:'r', x:180, y:52, rijen:6, kolommen:6, cel:28, vormen:som8(true), rijlabels:true}, {soort:'breuk', id:'b', x:480, y:120, teller:'5', noemer:'36'}]}
 ],
 'rk.b.032': [
  {items:[tekst('v','Rad met 4 vakken: € 0, € 0, € 2, € 10'), ...rad(), bord(['€ 0', '€ 0', '€ 2', '€ 10'], 4, {x:440, y:70, grootte:20, afstand:30})]},
  {items:[tekst('v','Elk vak heeft kans 1/4'), ...rad(1), bord(['€ 0  · 1/4', '€ 0  · 1/4', '€ 2  · 1/4', '€ 10 · 1/4'], 4, {x:440, y:70, grootte:20, afstand:30})]},
  {items:[tekst('v','0 + 0 + 0,50 + 2,50'), ...rad(), bord(['0 × 1/4 = 0', '0 × 1/4 = 0', '2 × 1/4 = 0,50', '10 × 1/4 = 2,50'], 4, {x:440, y:70, grootte:20, afstand:30})]},
  {items:[tekst('v','Gemiddeld € 3 per draai'), ...rad(), bord(['0 + 0 + 0,50 + 2,50', ['= ','€ 3',' per draai']], 2, {x:440, y:110, grootte:22, afstand:36})]}
 ]
};
