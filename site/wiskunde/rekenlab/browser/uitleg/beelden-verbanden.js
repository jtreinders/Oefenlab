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
 // ---- Assenstelsel en grafieken ----
 // ---- Formules ----
 // ---- Groei ----
 // ---- Vergelijkingen ----
 // ---- Patronen ----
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
};
