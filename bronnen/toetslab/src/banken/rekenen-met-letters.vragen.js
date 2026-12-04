/* Vragenbank: Rekenen met letters (wiskunde, leerjaar 2 en 3)
   Eigen vragen bij Rekenen met letters. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.
   Elke vraag heeft extra versies met dezelfde familie: bij een nieuwe toets kan een andere versie komen (#752).
   Gemaakt met bronnen/toetslab/wiskunde/varianten.py; pas daar aan en draai het opnieuw.
*/
(function(){
const L=['../wiskunde/letterslab.html?tab=oefen','Oefen dit bij Rekenen met letters'];
TOETSLAB.add({
 id:'rekenen-met-letters', vak:'wiskunde', titel:"Rekenen met letters", jaren:[2,3], niveaus:['vmbo-gt','havo'],
 omschrijving:"Termen samennemen, vermenigvuldigen, rekenregels voor machten, haakjes wegwerken en breuken met letters.",
 leerdoelen:[
  {id:'samen',t:'Je kunt gelijksoortige termen samennemen.',lab:L},
  {id:'keer',t:'Je kunt termen met letters vermenigvuldigen.',lab:L},
  {id:'machten',t:'Je kunt machten vermenigvuldigen, delen en een macht van een macht herleiden.',lab:L},
  {id:'plusofkeer',t:'Je kunt machten optellen en het verschil met vermenigvuldigen zien.',lab:L},
  {id:'haakjes',t:'Je kunt haakjes wegwerken.',lab:L},
  {id:'breuken',t:'Je kunt breuken met letters vermenigvuldigen en delen.',lab:L}
 ],
 vragen:[
  {ld:'samen',type:'getal',q:'Neem samen: 8p + 6q − 6p + 1q. Wat is het getal bij p?',a:2,tol:0.05,uitleg:'p-termen: 8p − 6p = 2p. q-termen: 6q + 1q = 7q.',rtti:'T1',fouten:[[14,'De min hoort bij de term erachter: −6p.']],id:'rek1',familie:'rek1'},
  {ld:'samen',type:'getal',q:'Neem samen: 5p + 9q − 3p + 1q. Wat is het getal bij p?',a:2,tol:0.05,uitleg:'p-termen: 5p − 3p = 2p. q-termen: 9q + 1q = 10q.',rtti:'T1',fouten:[[8,'De min hoort bij de term erachter: −3p.']],id:'rek1-2',familie:'rek1'},
  {ld:'samen',type:'getal',q:'Neem samen: 3p + 4q − 4p + 6q. Wat is het getal bij p?',a:-1,tol:0.05,uitleg:'p-termen: 3p − 4p = −p. q-termen: 4q + 6q = 10q.',rtti:'T1',fouten:[[7,'De min hoort bij de term erachter: −4p.']],id:'rek1-3',familie:'rek1'},
  {ld:'samen',type:'getal',q:'Neem samen: 8p + 1q − 6p + 6q. Wat is het getal bij p?',a:2,tol:0.05,uitleg:'p-termen: 8p − 6p = 2p. q-termen: 1q + 6q = 7q.',rtti:'T1',fouten:[[14,'De min hoort bij de term erachter: −6p.']],id:'rek1-4',familie:'rek1'},
  {ld:'samen',type:'getal',q:'Neem samen: 8p + 9q − 1p + 4q. Wat is het getal bij p?',a:7,tol:0.05,uitleg:'p-termen: 8p − 1p = 7p. q-termen: 9q + 4q = 13q.',rtti:'T1',fouten:[[9,'De min hoort bij de term erachter: −1p.']],id:'rek1-5',familie:'rek1'},
  {ld:'keer',type:'mc',q:'Vermenigvuldig: 2a · 4a.',opts:['8a²','8a','6a²','6a'],a:0,uitleg:'2 · 4 = 8 en a · a = a². Dus 8a².',rtti:'R',id:'rek2',familie:'rek2'},
  {ld:'keer',type:'mc',q:'Vermenigvuldig: 7a · 5a.',opts:['35a²','35a','12a²','12a'],a:0,uitleg:'7 · 5 = 35 en a · a = a². Dus 35a².',rtti:'R',id:'rek2-2',familie:'rek2'},
  {ld:'keer',type:'mc',q:'Vermenigvuldig: 4a · 6a.',opts:['24a²','24a','10a²','10a'],a:0,uitleg:'4 · 6 = 24 en a · a = a². Dus 24a².',rtti:'R',id:'rek2-3',familie:'rek2'},
  {ld:'keer',type:'mc',q:'Vermenigvuldig: 5a · 3a.',opts:['15a²','15a','8a²','8a'],a:0,uitleg:'5 · 3 = 15 en a · a = a². Dus 15a².',rtti:'R',id:'rek2-4',familie:'rek2'},
  {ld:'keer',type:'mc',q:'Vermenigvuldig: 6a · 6a.',opts:['36a²','36a','12a²','12a'],a:0,uitleg:'6 · 6 = 36 en a · a = a². Dus 36a².',rtti:'R',id:'rek2-5',familie:'rek2'},
  {ld:'machten',type:'getal',q:'a² · a⁵ = aⁿ. Wat is n?',a:7,tol:0.05,uitleg:'Bij vermenigvuldigen tel je de exponenten op: 2 + 5 = 7.',rtti:'T1',fouten:[[10,'Je vermenigvuldigde de exponenten. Bij keer tel je ze op.']],id:'rek3',familie:'rek3'},
  {ld:'machten',type:'getal',q:'a⁴ · a⁴ = aⁿ. Wat is n?',a:8,tol:0.05,uitleg:'Bij vermenigvuldigen tel je de exponenten op: 4 + 4 = 8.',rtti:'T1',fouten:[[16,'Je vermenigvuldigde de exponenten. Bij keer tel je ze op.']],id:'rek3-2',familie:'rek3'},
  {ld:'machten',type:'getal',q:'a² · a² = aⁿ. Wat is n?',a:4,tol:0.05,uitleg:'Bij vermenigvuldigen tel je de exponenten op: 2 + 2 = 4.',rtti:'T1',id:'rek3-3',familie:'rek3'},
  {ld:'machten',type:'getal',q:'a² · a⁴ = aⁿ. Wat is n?',a:6,tol:0.05,uitleg:'Bij vermenigvuldigen tel je de exponenten op: 2 + 4 = 6.',rtti:'T1',fouten:[[8,'Je vermenigvuldigde de exponenten. Bij keer tel je ze op.']],id:'rek3-4',familie:'rek3'},
  {ld:'machten',type:'getal',q:'a³ · a⁴ = aⁿ. Wat is n?',a:7,tol:0.05,uitleg:'Bij vermenigvuldigen tel je de exponenten op: 3 + 4 = 7.',rtti:'T1',fouten:[[12,'Je vermenigvuldigde de exponenten. Bij keer tel je ze op.']],id:'rek3-5',familie:'rek3'},
  {ld:'machten',type:'mc',q:'Schrijf zo kort mogelijk: (3a³)³.',opts:['27a⁹','3a⁹','27a⁶','9a⁹'],a:0,uitleg:'3³ = 27 en de exponenten vermenigvuldig je: 3 · 3 = 9.',rtti:'T1',id:'rek4',familie:'rek4'},
  {ld:'machten',type:'mc',q:'Schrijf zo kort mogelijk: (2a²)³.',opts:['8a⁶','2a⁶','8a⁵','6a⁶'],a:0,uitleg:'2³ = 8 en de exponenten vermenigvuldig je: 2 · 3 = 6.',rtti:'T1',id:'rek4-2',familie:'rek4'},
  {ld:'machten',type:'mc',q:'Schrijf zo kort mogelijk: (3a²)³.',opts:['27a⁶','3a⁶','27a⁵','9a⁶'],a:0,uitleg:'3³ = 27 en de exponenten vermenigvuldig je: 2 · 3 = 6.',rtti:'T1',id:'rek4-3',familie:'rek4'},
  {ld:'machten',type:'mc',q:'Schrijf zo kort mogelijk: (2a⁴)³.',opts:['8a¹²','2a¹²','8a⁷','6a¹²'],a:0,uitleg:'2³ = 8 en de exponenten vermenigvuldig je: 4 · 3 = 12.',rtti:'T1',id:'rek4-4',familie:'rek4'},
  {ld:'machten',type:'mc',q:'Schrijf zo kort mogelijk: (3a⁴)².',opts:['9a⁸','3a⁸','9a⁶','6a⁸'],a:0,uitleg:'3² = 9 en de exponenten vermenigvuldig je: 4 · 2 = 8.',rtti:'T1',id:'rek4-5',familie:'rek4'},
  {ld:'machten',type:'getal',q:'12a⁵ : 3a² = k · aⁿ. Wat is n?',a:3,tol:0.05,uitleg:'Bij delen trek je de exponenten af: 5 − 2 = 3.',rtti:'T1',id:'rek5',familie:'rek5'},
  {ld:'machten',type:'getal',q:'8a³ : 4a = k · aⁿ. Wat is n?',a:2,tol:0.05,uitleg:'Bij delen trek je de exponenten af: 3 − 1 = 2.',rtti:'T1',fouten:[[3,'Bij delen trek je de exponenten af.']],id:'rek5-2',familie:'rek5'},
  {ld:'machten',type:'getal',q:'4a³ : 2a = k · aⁿ. Wat is n?',a:2,tol:0.05,uitleg:'Bij delen trek je de exponenten af: 3 − 1 = 2.',rtti:'T1',fouten:[[3,'Bij delen trek je de exponenten af.']],id:'rek5-3',familie:'rek5'},
  {ld:'machten',type:'getal',q:'5a⁶ : a² = k · aⁿ. Wat is n?',a:4,tol:0.05,uitleg:'Bij delen trek je de exponenten af: 6 − 2 = 4.',rtti:'T1',fouten:[[3,'Bij delen trek je de exponenten af.']],id:'rek5-4',familie:'rek5'},
  {ld:'machten',type:'getal',q:'20a⁵ : 4a = k · aⁿ. Wat is n?',a:4,tol:0.05,uitleg:'Bij delen trek je de exponenten af: 5 − 1 = 4.',rtti:'T1',fouten:[[5,'Bij delen trek je de exponenten af.']],id:'rek5-5',familie:'rek5'},
  {ld:'plusofkeer',type:'mc',q:'Wat is a⁴ + a⁴?',opts:['2a⁴','a⁸','2a⁸'],a:0,uitleg:'Je hebt 2 stuks a⁴. Bij optellen blijft de macht gelijk.',rtti:'I',id:'rek6',familie:'rek6'},
  {ld:'plusofkeer',type:'mc',q:'Wat is a⁶ + a⁶?',opts:['2a⁶','a¹²','2a¹²'],a:0,uitleg:'Je hebt 2 stuks a⁶. Bij optellen blijft de macht gelijk.',rtti:'I',id:'rek6-2',familie:'rek6'},
  {ld:'plusofkeer',type:'mc',q:'Wat is a⁵ + a⁵?',opts:['2a⁵','a¹⁰','2a¹⁰'],a:0,uitleg:'Je hebt 2 stuks a⁵. Bij optellen blijft de macht gelijk.',rtti:'I',id:'rek6-3',familie:'rek6'},
  {ld:'plusofkeer',type:'mc',q:'Wat is a³ + a³?',opts:['2a³','a⁶','2a⁶'],a:0,uitleg:'Je hebt 2 stuks a³. Bij optellen blijft de macht gelijk.',rtti:'I',id:'rek6-4',familie:'rek6'},
  {ld:'plusofkeer',type:'mc',q:'Wat is a² + a²?',opts:['2a²','a⁴','2a⁴'],a:0,uitleg:'Je hebt 2 stuks a². Bij optellen blijft de macht gelijk.',rtti:'I',id:'rek6-5',familie:'rek6'},
  {ld:'haakjes',type:'getal',q:'Werk de haakjes weg: 4(3x − 1). Wat is het losse getal?',a:-4,tol:0.05,uitleg:'4 · −1 = −4.',rtti:'T1',fouten:[[4,'Let op het teken: min keer min is plus.']],id:'rek7',familie:'rek7'},
  {ld:'haakjes',type:'getal',q:'Werk de haakjes weg: 2(4x − 6). Wat is het losse getal?',a:-12,tol:0.05,uitleg:'2 · −6 = −12.',rtti:'T1',fouten:[[12,'Let op het teken: min keer min is plus.']],id:'rek7-2',familie:'rek7'},
  {ld:'haakjes',type:'getal',q:'Werk de haakjes weg: −2(x − 7). Wat is het losse getal?',a:14,tol:0.05,uitleg:'−2 · −7 = 14.',rtti:'T1',fouten:[[-14,'Let op het teken: min keer min is plus.']],id:'rek7-3',familie:'rek7'},
  {ld:'haakjes',type:'getal',q:'Werk de haakjes weg: 5(x − 6). Wat is het losse getal?',a:-30,tol:0.05,uitleg:'5 · −6 = −30.',rtti:'T1',fouten:[[30,'Let op het teken: min keer min is plus.']],id:'rek7-4',familie:'rek7'},
  {ld:'haakjes',type:'getal',q:'Werk de haakjes weg: 5(2x − 3). Wat is het losse getal?',a:-15,tol:0.05,uitleg:'5 · −3 = −15.',rtti:'T1',fouten:[[15,'Let op het teken: min keer min is plus.']],id:'rek7-5',familie:'rek7'},
  {ld:'breuken',type:'getal',q:'Bereken: 3a/5 : a/20.',a:12,tol:0.05,uitleg:'Keer de tweede breuk om: 3a/5 · 20/a = 12.',rtti:'T1',fouten:[[0.75,'Keer de tweede breuk om en vermenigvuldig.']],id:'rek8',familie:'rek8'},
  {ld:'breuken',type:'getal',q:'Bereken: 3a/3 : a/6.',a:6,tol:0.05,uitleg:'Keer de tweede breuk om: 3a/3 · 6/a = 6.',rtti:'T1',fouten:[[1.5,'Keer de tweede breuk om en vermenigvuldig.']],id:'rek8-2',familie:'rek8'},
  {ld:'breuken',type:'getal',q:'Bereken: 2a/4 : a/8.',a:4,tol:0.05,uitleg:'Keer de tweede breuk om: 2a/4 · 8/a = 4.',rtti:'T1',fouten:[[1.0,'Keer de tweede breuk om en vermenigvuldig.']],id:'rek8-3',familie:'rek8'},
  {ld:'breuken',type:'getal',q:'Bereken: 3a/4 : a/12.',a:9,tol:0.05,uitleg:'Keer de tweede breuk om: 3a/4 · 12/a = 9.',rtti:'T1',fouten:[[1.0,'Keer de tweede breuk om en vermenigvuldig.']],id:'rek8-4',familie:'rek8'},
  {ld:'breuken',type:'getal',q:'Bereken: 3a/2 : a/6.',a:9,tol:0.05,uitleg:'Keer de tweede breuk om: 3a/2 · 6/a = 9.',rtti:'T1',fouten:[[1.0,'Keer de tweede breuk om en vermenigvuldig.']],id:'rek8-5',familie:'rek8'}
 ]
});
})();
