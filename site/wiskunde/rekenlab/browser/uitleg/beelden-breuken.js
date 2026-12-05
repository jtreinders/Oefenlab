// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Stappenbeelden voor het lab "Rekenen, Breuken".
// Per vaardigheid: één beginbeeld plus één beeld per stap uit de vakuitleg.
const strook = (id, delen, gekleurd, extra = {}) => ({soort:'strook', id, x:40, y:70, b:400, h:46, delen, gekleurd, ...extra});
const tekst = (id, t, extra = {}) => ({soort:'tekst', id, x:300, y:36, t, ...extra});
const breuk = (id, teller, noemer, extra = {}) => ({soort:'breuk', id, x:490, y:96, teller, noemer, ...extra});

export default {
 'b.recognize': [
  {items:[tekst('v','Welk deel is gekleurd?'), strook('s',5,3)]},
  {items:[tekst('v','Tel alle gelijke delen'), strook('s',5,3,{nummers:true}), breuk('b','?','5',{nadruk:'noemer'})]},
  {items:[tekst('v','Tel de gekleurde delen'), strook('s',5,3,{markeer:3}), breuk('b','3','5',{nadruk:'teller'})]},
  {items:[tekst('v','3 van de 5 delen'), strook('s',5,3), breuk('b','3','5',{grootte:40})]}
 ],
 'rk.g.024': [
  {items:[tekst('v','Welk deel is gekleurd?'), strook('s',5,2)]},
  {items:[tekst('v','Het geheel: 5 gelijke stukken'), strook('s',5,2,{nummers:true}), breuk('b','?','5',{nadruk:'noemer'})]},
  {items:[tekst('v','Gekleurd: 2 stukken'), strook('s',5,2,{markeer:2}), breuk('b','2','5',{nadruk:'teller'})]},
  {items:[tekst('v','Ander geheel: 4 stukken'), strook('s',4,2,{b:320,nummers:true}), breuk('b','2','4',{grootte:40})]}
 ],
 'rk.g.025': [
  {items:[tekst('v','Waar ligt 3/4?'), {soort:'getallenlijn', id:'l', stappen:1, labels:[{v:0,t:'0'},{v:1,t:'1'}], punten:[]}]},
  {items:[tekst('v','Verdeel 0 tot 1 in 4 stukken'), {soort:'getallenlijn', id:'l', stappen:4, labels:[{v:0,t:'0'},{v:1,t:'1'}], punten:[]}]},
  {items:[tekst('v','Tel 3 stukken vanaf 0'), {soort:'getallenlijn', id:'l', stappen:4, labels:[{v:0,t:'0'},{v:1,t:'1'}], sprong:{van:0,naar:.75,aantal:3}, punten:[{v:.75,t:''}]}]},
  {items:[tekst('v','Daar ligt 3/4'), {soort:'getallenlijn', id:'l', stappen:4, labels:[{v:0,t:'0'},{v:.25,t:'1/4'},{v:.5,t:'2/4'},{v:.75,t:'3/4'},{v:1,t:'1'}], sprong:{van:0,naar:.75,aantal:3}, punten:[{v:.75,t:'3/4'}]}]}
 ],
 'rk.g.054': [
  {items:[tekst('v','3 repen, 8 leerlingen'), strook('a',1,0,{y:56,h:34}), strook('b',1,0,{y:100,h:34}), strook('c',1,0,{y:144,h:34})]},
  {items:[tekst('v','Verdeel elke reep in 8 stukjes'), strook('a',8,0,{y:56,h:34}), strook('b',8,0,{y:100,h:34}), strook('c',8,0,{y:144,h:34}), breuk('d','3','8',{zicht:0})]},
  {items:[tekst('v','Iedereen krijgt 1 stukje van elke reep'), strook('a',8,1,{y:56,h:34}), strook('b',8,1,{y:100,h:34}), strook('c',8,1,{y:144,h:34}), breuk('d','3','8',{nadruk:'teller'})]},
  {items:[tekst('v','8 × 3/8 = 24/8 = 3 repen'), strook('a',8,8,{y:56,h:34}), strook('b',8,8,{y:100,h:34}), strook('c',8,8,{y:144,h:34}), breuk('d','3','8',{grootte:40})]}
 ],
 'b.equivalent': [
  {items:[tekst('v','1/4 = ?/12'), strook('a',4,1,{y:60}), strook('b',12,0,{y:130,zicht:0}), breuk('ba','1','4',{y:86}), breuk('bb','?','12',{y:156})]},
  {items:[tekst('v','Noemer: 4 × 3 = 12'), strook('a',4,1,{y:60}), strook('b',12,0,{y:130}), breuk('ba','1','4',{y:86,nadruk:'noemer'}), breuk('bb','?','12',{y:156,nadruk:'noemer'}), {soort:'pijl', id:'p', x1:520, y1:100, x2:520, y2:172, boog:22, t:'× 3'}]},
  {items:[tekst('v','Teller: 1 × 3 = 3'), strook('a',4,1,{y:60}), strook('b',12,3,{y:130}), breuk('ba','1','4',{y:86,nadruk:'teller'}), breuk('bb','3','12',{y:156,nadruk:'teller'}), {soort:'pijl', id:'p', x1:520, y1:70, x2:520, y2:140, boog:22, t:'× 3'}]},
  {items:[tekst('v','Even groot: 1/4 = 3/12'), strook('a',4,1,{y:60}), strook('b',12,3,{y:130}), {soort:'lijnstuk', id:'h', x1:140, y1:50, x2:140, y2:190}, breuk('ba','1','4',{y:86}), breuk('bb','3','12',{y:156})]}
 ],
 'b.simplify': [
  {items:[breuk('a','36','32',{x:200,y:120,grootte:40}), tekst('v','Maak de breuk zo eenvoudig mogelijk')]},
  {items:[breuk('a','36','32',{x:200,y:120,grootte:40}), tekst('v','36 en 32 zijn deelbaar door 4'), {soort:'tekst', id:'d1', x:290, y:100, t:': 4', nadruk:true, vet:true, anker:'start'}, {soort:'tekst', id:'d2', x:290, y:170, t:': 4', nadruk:true, vet:true, anker:'start'}]},
  {items:[breuk('a','36','32',{x:200,y:120,grootte:40}), tekst('v','36 : 4 = 9 en 32 : 4 = 8'), {soort:'pijl', id:'p', x1:250, y1:120, x2:360, y2:120, t:': 4'}, breuk('b','9','8',{x:420,y:120,grootte:40})]},
  {items:[breuk('a','36','32',{x:200,y:120,grootte:40,zicht:.35}), tekst('v','9 en 8: geen deler meer. Klaar!'), breuk('b','9','8',{x:420,y:120,grootte:48})]}
 ],
 'b.compare': [
  {items:[tekst('v','Wat is groter: 3/4 of 5/8?'), strook('a',4,3,{y:60}), strook('b',8,5,{y:130}), breuk('ba','3','4',{y:86}), breuk('bb','5','8',{y:156})]},
  {items:[tekst('v','Maak achtsten: 3/4 = 6/8'), strook('a',8,6,{y:60}), strook('b',8,5,{y:130}), breuk('ba','6','8',{y:86,nadruk:'teller'}), breuk('bb','5','8',{y:156})]},
  {items:[tekst('v','Vergelijk 6/8 met 5/8'), strook('a',8,6,{y:60,markeer:6}), strook('b',8,5,{y:130,markeer:5}), {soort:'lijnstuk', id:'h', x1:340, y1:50, x2:340, y2:190}, breuk('ba','6','8',{y:86}), breuk('bb','5','8',{y:156})]},
  {items:[tekst('v','6 > 5, dus 3/4 > 5/8', {vet:true}), strook('a',8,6,{y:60}), strook('b',8,5,{y:130}), {soort:'lijnstuk', id:'h', x1:340, y1:50, x2:340, y2:190}, breuk('ba','3','4',{y:86}), breuk('bb','5','8',{y:156})]}
 ],
 'b.order': [
  {items:[tekst('v','Zet 7/6, 7/8 en 7/5 op volgorde'), {soort:'getallenlijn', id:'l', min:0, max:2, stappen:2, labels:[{v:0,t:'0'},{v:1,t:'1'},{v:2,t:'2'}], punten:[]}]},
  {items:[tekst('v','De tellers zijn gelijk: 7'), {soort:'getallenlijn', id:'l', min:0, max:2, stappen:2, labels:[{v:0,t:'0'},{v:1,t:'1'},{v:2,t:'2'}], punten:[{v:1,t:'7/8',zicht:0},{v:1,t:'7/6',zicht:0},{v:1,t:'7/5',zicht:0}]}]},
  {items:[tekst('v','Kleinere stukken → kleinere breuk'), {soort:'getallenlijn', id:'l', min:0, max:2, stappen:2, labels:[{v:0,t:'0'},{v:1,t:'1'},{v:2,t:'2'}], punten:[{v:7/8,t:'7/8'},{v:7/6,t:'7/6'},{v:7/5,t:'7/5'}]}]},
  {items:[tekst('v','7/8 < 7/6 < 7/5', {vet:true}), {soort:'getallenlijn', id:'l', min:0, max:2, stappen:2, labels:[{v:0,t:'0'},{v:1,t:'1'},{v:2,t:'2'}], punten:[{v:7/8,t:'7/8'},{v:7/6,t:'7/6'},{v:7/5,t:'7/5'}]}, {soort:'pijl', id:'p', x1:250, y1:200, x2:420, y2:200, t:'groter'}]}
 ],
 'rk.g.026': [
  {items:[tekst('v','2 3/5 als één breuk?'), strook('a',5,5,{y:56,h:34,b:300}), strook('b',5,5,{y:100,h:34,b:300}), strook('c',5,3,{y:144,h:34,b:300})]},
  {items:[tekst('v','2 × 5 = 10 vijfden, plus 3 = 13 vijfden'), strook('a',5,5,{y:56,h:34,b:300,nummers:false}), strook('b',5,5,{y:100,h:34,b:300}), strook('c',5,3,{y:144,h:34,b:300}), breuk('r','13','5',{x:470,y:110,grootte:40})]},
  {items:[tekst('v','17/5: 17 : 5 = 3 rest 2'), strook('a',5,5,{y:52,h:30,b:300}), strook('b',5,5,{y:88,h:30,b:300}), strook('c',5,5,{y:124,h:30,b:300}), strook('d',5,2,{y:160,h:30,b:300}), breuk('r','17','5',{x:470,y:110,grootte:40})]},
  {items:[tekst('v','17/5 = 3 hele en 2/5'), strook('a',5,5,{y:52,h:30,b:300,label:'1'}), strook('b',5,5,{y:88,h:30,b:300,label:'1'}), strook('c',5,5,{y:124,h:30,b:300,label:'1'}), strook('d',5,2,{y:160,h:30,b:300,label:'2/5'}), {soort:'tekst', id:'g', x:500, y:120, t:'3 2/5', grootte:36, vet:true}]}
 ]
};
