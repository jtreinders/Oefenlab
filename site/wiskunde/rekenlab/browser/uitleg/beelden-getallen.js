// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor de labs Hele getallen, Optellen en aftrekken, Tafels en Delen.
// Per vaardigheid: één beginbeeld plus één beeld per stap uit de vakuitleg.
const tekst = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:34, t, ...extra});
const onder = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:222, t, vet:true, ...extra});
const lijn = (extra) => ({soort:'getallenlijn', id:'l', x:50, y:140, b:500, ...extra});
const kaart = (rijen, extra = {}) => ({soort:'kaart', id:'k', x:156, y:56, rijen, ...extra});
const som = (extra) => ({soort:'kolomsom', id:'s', x:360, y:110, ...extra});

// Rondjes rij voor rij gevuld (rij = één groep), voor busjes.
function perRij(rijen, kolommen, aantal){
 let v = '';
 for(let n = 0; n < rijen * kolommen; n++) v += n < aantal ? 'r' : '-';
 return v;
}

const tafelLijn = {min:0, max:64, stappen:8, labels:[0,8,16,24,32,40,48,56,64].map(v => ({v, t:String(v)}))};
const tafel = [
 {items:[tekst('v','7 × 8 met sprongen van 8'), lijn(tafelLijn)]},
 {items:[tekst('v','5 sprongen van 8 = 40'), lijn({...tafelLijn, sprongen:[{van:0,naar:40,aantal:5,t:'5 × 8'}], punten:[{v:40,t:''}]})]},
 {items:[tekst('v','nog 2 sprongen: 40 + 16 = 56'), lijn({...tafelLijn, sprongen:[{van:0,naar:40,aantal:5,t:'5 × 8'},{van:40,naar:56,aantal:2,t:'2 × 8'}], punten:[{v:56,t:'56'}]})]},
 {items:[tekst('v','56 : 8 = 7, want 7 sprongen van 8'), lijn({...tafelLijn, sprongen:[{van:0,naar:56,aantal:7,t:'7 sprongen'}], punten:[{v:56,t:'56'}]})]}
];

export default {
 // Hele getallen: zie beelden-heel.js.
 // ---- Optellen en aftrekken ----
 'rk.g.007': [
  {items:[tekst('v','8 + 7 via 10'), lijn({min:0,max:20,stappen:20,labels:[0,5,10,15,20].map(v => ({v,t:String(v)})),punten:[{v:8,t:'8'}]})]},
  {items:[tekst('v','8 + 2 = 10'), lijn({min:0,max:20,stappen:20,labels:[0,5,10,15,20].map(v => ({v,t:String(v)})),punten:[{v:10,t:'10'}],sprongen:[{van:8,naar:10,aantal:1,t:'+2'}]})]},
  {items:[tekst('v','10 + 5 = 15'), lijn({min:0,max:20,stappen:20,labels:[0,5,10,15,20].map(v => ({v,t:String(v)})),punten:[{v:15,t:'15'}],sprongen:[{van:8,naar:10,aantal:1,t:'+2'},{van:10,naar:15,aantal:1,t:'+5'}]})]},
  {items:[tekst('v','15 − 7: eerst naar 10, dan nog 2'), lijn({min:0,max:20,stappen:20,labels:[0,5,10,15,20].map(v => ({v,t:String(v)})),punten:[{v:8,t:'8'}],sprongen:[{van:15,naar:10,aantal:1,t:'−5'},{van:10,naar:8,aantal:1,t:'−2'}]})]}
 ],
 'rk.g.008': [
  {items:[tekst('v','286 + 47 onder elkaar'), som({regels:['286','+ 47'], uitkomst:'333', getoond:0})]},
  {items:[tekst('v','Eenheden: 6 + 7 = 13'), som({regels:['286','+ 47'], uitkomst:'333', getoond:1, onthoud:['','1'], nadruk:0})]},
  {items:[tekst('v','Tientallen: 8 + 4 + 1 = 13'), som({regels:['286','+ 47'], uitkomst:'333', getoond:2, onthoud:['','1','1'], nadruk:1})]},
  {items:[tekst('v','Honderdtallen: 2 + 1 = 3'), som({regels:['286','+ 47'], uitkomst:'333', getoond:3, onthoud:['','1','1'], nadruk:2})]}
 ],
 'rk.g.009': [
  {items:[tekst('v','500 − 68 onder elkaar'), som({regels:['500','− 68'], uitkomst:'432', getoond:0})]},
  {items:[tekst('v','Wissel 1 H voor 10 T'), som({regels:['500','− 68'], uitkomst:'432', getoond:0, onthoud:['','10','4'], nadruk:2})]},
  {items:[tekst('v','Wissel 1 T voor 10 E'), som({regels:['500','− 68'], uitkomst:'432', getoond:0, onthoud:['10','9','4'], nadruk:1})]},
  {items:[tekst('v','10 − 8 = 2, 9 − 6 = 3, 4 blijft'), som({regels:['500','− 68'], uitkomst:'432', getoond:3, onthoud:['10','9','4']})]}
 ],
 // ---- Tafels en vermenigvuldigen ----
 'a.mul': tafel,
 'rk.g.010': [
  {items:[tekst('v','Hoeveel vakjes heeft het rek?'), {soort:'rooster', id:'r', x:230, y:46, rijen:5, kolommen:4, cel:30}]},
  {items:[tekst('v','5 rijen = 5 groepen'), {soort:'rooster', id:'r', x:230, y:46, rijen:5, kolommen:4, cel:30, groepRijen:true, rijlabels:true}]},
  {items:[tekst('v','4 vakjes per rij: 5 × 4'), {soort:'rooster', id:'r', x:230, y:46, rijen:5, kolommen:4, cel:30, groepRijen:true, rijlabels:true, gekleurd:4}]},
  {items:[tekst('v','4 + 4 + 4 + 4 + 4 = 20'), {soort:'rooster', id:'r', x:230, y:46, rijen:5, kolommen:4, cel:30, groepRijen:true, rijlabels:true, gekleurd:20}, onder('a','5 × 4 = 20')]}
 ],
 'rk.g.012': [
  {items:[tekst('v','34 × 26 als rechthoek'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:110, hoogteLabel:'26', delen:[{w:34,label:'34'}]}]},
  {items:[tekst('v','Splits 34 in 30 en 4'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:110, hoogteLabel:'26', delen:[{w:30,label:'30'},{w:4,label:'4'}]}]},
  {items:[tekst('v','30 × 26 = 780'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:110, hoogteLabel:'26', delen:[{w:30,label:'30',waarde:'780'},{w:4,label:'4'}]}]},
  {items:[tekst('v','4 × 26 = 104'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:110, hoogteLabel:'26', delen:[{w:30,label:'30',waarde:'780'},{w:4,label:'4',waarde:'104'}]}, onder('a','780 + 104 = 884')]}
 ],
 'a.missing': [
  {items:[tekst('v','? × 6 = 126'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:100, hoogteLabel:'6', delen:[{w:126,label:'?',waarde:'126'}]}]},
  {items:[tekst('v','Je kent de uitkomst en de factor 6'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:100, hoogteLabel:'6', delen:[{w:126,label:'?',waarde:'126'}]}]},
  {items:[tekst('v','126 = 120 + 6. 120 : 6 = 20 en 6 : 6 = 1'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:100, hoogteLabel:'6', delen:[{w:120,label:'20',waarde:'120'},{w:6,label:'1'}]}]},
  {items:[tekst('v','Controle: 21 × 6 = 126'), {soort:'vlak', id:'v', x:110, y:80, b:380, h:100, hoogteLabel:'6', delen:[{w:120,label:'20',waarde:'120'},{w:6,label:'1'}]}, onder('a','? = 21', {grootte:28})]}
 ],
 // ---- Delen en rest ----
 'a.divide': tafel,
 'rk.g.013': [
  {items:[tekst('v','28 stiften'), {soort:'rooster', id:'r', x:195, y:60, rijen:4, kolommen:7, cel:30, vorm:'rond'}]},
  {items:[tekst('v','4 × 7 = 28, dus 28 : 4 = 7'), {soort:'rooster', id:'r', x:195, y:60, rijen:4, kolommen:7, cel:30, vorm:'rond', gekleurd:28}]},
  {items:[tekst('v','4 bakjes: 7 in elk bakje'), {soort:'rooster', id:'r', x:195, y:60, rijen:4, kolommen:7, cel:30, vorm:'rond', gekleurd:28, groepRijen:true, rijlabels:true}]},
  {items:[tekst('v','4 per bakje: je vult 7 bakjes'), {soort:'rooster', id:'r', x:195, y:60, rijen:4, kolommen:7, cel:30, vorm:'rond', gekleurd:28, groepKolommen:1}]}
 ],
 'rk.g.014': [
  {items:[tekst('v','238 : 7 in twee stappen'), lijn({min:0,max:238,stappen:1,labels:[{v:0,t:'0'},{v:238,t:'238'}]})]},
  {items:[tekst('v','30 × 7 = 210'), lijn({min:0,max:238,stappen:1,labels:[{v:0,t:'0'},{v:210,t:'210'},{v:238,t:'238'}],sprongen:[{van:0,naar:210,aantal:1,t:'30 × 7'}],punten:[{v:210,t:''}]})]},
  {items:[tekst('v','Nog 28 over: 4 × 7 = 28'), lijn({min:0,max:238,stappen:1,labels:[{v:0,t:'0'},{v:210,t:'210'},{v:238,t:'238'}],sprongen:[{van:0,naar:210,aantal:1,t:'30 × 7'},{van:210,naar:238,aantal:4,t:'4 × 7'}],punten:[{v:238,t:''}]})]},
  {items:[tekst('v','30 + 4 = 34. Controle: 34 × 7 = 238'), lijn({min:0,max:238,stappen:1,labels:[{v:0,t:'0'},{v:210,t:'210'},{v:238,t:'238'}],sprongen:[{van:0,naar:210,aantal:1,t:'30 × 7'},{van:210,naar:238,aantal:4,t:'4 × 7'}],punten:[{v:238,t:''}]}), onder('a','238 : 7 = 34')]}
 ],
 'a.remainder': [
  {items:[tekst('v','80 kaarten, pakjes van 6'), {soort:'rooster', id:'a', x:110, y:52, rijen:6, kolommen:13, cel:24, vorm:'vak'}, {soort:'rooster', id:'b', x:450, y:52, rijen:2, kolommen:1, cel:24, vorm:'vak'}]},
  {items:[tekst('v','13 × 6 = 78, 14 × 6 = 84 is te veel'), {soort:'rooster', id:'a', x:110, y:52, rijen:6, kolommen:13, cel:24, vorm:'vak', gekleurd:78}, {soort:'rooster', id:'b', x:450, y:52, rijen:2, kolommen:1, cel:24, vorm:'vak'}]},
  {items:[tekst('v','13 volle pakjes'), {soort:'rooster', id:'a', x:110, y:52, rijen:6, kolommen:13, cel:24, vorm:'vak', gekleurd:78, groepKolommen:1}, {soort:'rooster', id:'b', x:450, y:52, rijen:2, kolommen:1, cel:24, vorm:'vak'}]},
  {items:[tekst('v','Rest: 80 − 78 = 2'), {soort:'rooster', id:'a', x:110, y:52, rijen:6, kolommen:13, cel:24, vorm:'vak', gekleurd:78, groepKolommen:1}, {soort:'rooster', id:'b', x:450, y:52, rijen:2, kolommen:1, cel:24, vorm:'vak', groepKolommen:1}, onder('a2','13 pakjes, rest 2')]}
 ],
 'rk.g.017': [
  {items:[tekst('v','65 mensen, 14 per busje'), {soort:'rooster', id:'r', x:132, y:54, rijen:5, kolommen:14, cel:24, vormen:perRij(5,14,65)}]},
  {items:[tekst('v','65 : 14 = 4 rest 9'), {soort:'rooster', id:'r', x:132, y:54, rijen:5, kolommen:14, cel:24, vormen:perRij(5,14,65), gekleurd:56}]},
  {items:[tekst('v','Nog 9 mensen over. Die moeten ook mee'), {soort:'rooster', id:'r', x:132, y:54, rijen:5, kolommen:14, cel:24, vormen:perRij(5,14,65), gekleurd:56, rijlabels:true}]},
  {items:[tekst('v','4 + 1 = 5 busjes nodig'), {soort:'rooster', id:'r', x:132, y:54, rijen:5, kolommen:14, cel:24, vormen:perRij(5,14,65), gekleurd:65, groepRijen:true, rijlabels:true}]}
 ]
};
