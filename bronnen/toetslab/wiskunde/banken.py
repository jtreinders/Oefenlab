"""Vaste vragen (de eerste versie van elke familie) voor de negen wiskundebanken van leerjaar 3.
Niet los draaien: varianten.py importeert dit en schrijft de banken."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[3]
# Per lab: (bank-id, titel, omschrijving, lab-bestand, leerdoelen[(id,tekst,levelnr)], vragen)
# vraag: (ld, type, q, extra-dict, rtti)
def mc(ld,q,opts,a,uitleg,rtti='T1'): return dict(ld=ld,type='mc',q=q,opts=opts,a=a,uitleg=uitleg,rtti=rtti)
def gt(ld,q,a,uitleg,tol=0.05,eenheid='',rtti='T1',fouten=None):
    d=dict(ld=ld,type='getal',q=q,a=round(a,10),tol=tol,uitleg=uitleg,rtti=rtti)
    if eenheid: d['eenheid']=eenheid
    if fouten: d['fouten']=[[round(w,10),t] for w,t in fouten]
    return d
def jo(ld,q,rij,uitleg,rtti='R'): return dict(ld=ld,type='jo',q=q,rij=rij,uitleg=uitleg,rtti=rtti)
B=[]
B.append(('parabolen','Parabolen','Functiewaarden, dal- en bergparabool, top, nulpuntvorm, topvorm en formules opstellen.','parabolenlab',[
 ('fw','Je kunt functiewaarden berekenen bij kwadratische functies.',1),('vorm','Je kunt aan de formule zien of het een dal- of bergparabool is en waar hij de y-as snijdt.',2),
 ('top','Je kunt de top van f(x) = ax² + bx + c berekenen.',3),('nul','Je kunt bij f(x) = a(x − d)(x − e) de nulpunten en de top berekenen.',4),
 ('topvorm','Je kunt de grafiek van f(x) = a(x − p)² + q schetsen.',5),('opst','Je kunt formules van parabolen opstellen.',6)],[
 gt('fw','f(x) = x² − 3x + 2. Bereken f(−2).',12,'(−2)² − 3 · −2 + 2 = 4 + 6 + 2 = 12.',fouten=[[0,'Let op: (−2)² = 4 en −3 · −2 = +6.']]),
 gt('fw','f(x) = −2x² + 5. Bereken f(3).',-13,'−2 · 3² + 5 = −2 · 9 + 5 = −13.',fouten=[[41,'Eerst kwadrateren, dan keer −2.']]),
 mc('vorm','Welke parabool is een bergparabool?',['y = 3x² − 2x','y = −0,5x² + 4','y = (x − 2)² − 1'],1,'Bij een negatieve a is het een bergparabool.','R'),
 gt('vorm','In welk punt snijdt y = 2x² − 7x + 5 de y-as? Geef de y-coördinaat.',5,'Bij x = 0 blijft c = 5 over.',rtti='R'),
 gt('top','Bereken de x-coördinaat van de top van f(x) = 2x² − 12x + 3.',3,'x-top = −b : 2a = 12 : 4 = 3.',fouten=[[-3,'Je vergat het minteken: x = −b : 2a.'],[6,'Deel door 2a, niet door a.']]),
 gt('top','Bereken de y-coördinaat van de top van f(x) = x² + 4x − 1.',-5,'x-top = −4 : 2 = −2; f(−2) = 4 − 8 − 1 = −5.'),
 gt('nul','f(x) = 3(x − 1)(x + 5). Bereken de x-coördinaat van de top.',-2,'Midden tussen 1 en −5: (1 + −5) : 2 = −2.'),
 mc('nul','Wat zijn de nulpunten van f(x) = −(x + 4)(x − 6)?',['x = 4 en x = −6','x = −4 en x = 6','x = −1, x = 4 en x = 6'],1,'Elk haakje is 0: x + 4 = 0 geeft x = −4, x − 6 = 0 geeft x = 6.','R'),
 mc('topvorm','Wat is de top van y = −2(x + 3)² + 7?',['(3, 7)','(−3, 7)','(−3, −7)'],1,'Bij a(x − p)² + q is de top (p, q). (x + 3) hoort bij p = −3.','R'),
 jo('topvorm','y = 0,5(x − 4)² − 2. Juist of onjuist?',[['De parabool is smaller dan y = x².',False],['De top is (4, −2).',True],['Het is een dalparabool.',True]],'a = 0,5: breder dan y = x², dalparabool, top (4, −2).'),
 gt('opst','Een parabool heeft nulpunten −1 en 3 en gaat door (0, −6). Bereken a in y = a(x + 1)(x − 3).',2,'−6 = a · 1 · −3, dus a = 2.',rtti='T2'),
 gt('opst','Een parabool heeft top (2, 1) en gaat door (4, 9). Bereken a in y = a(x − 2)² + 1.',2,'9 = a · 4 + 1, dus a = 2.',rtti='T2'),
 gt('top','Een boogbrug heeft de formule h = −0,02x² + 0,8x. Hier is x de afstand in meter en h de hoogte in meter. Hoe hoog is de boog op het hoogste punt?',8,'Top bij x = −0,8 : (2 · −0,02) = 20. h = −0,02 · 400 + 0,8 · 20 = 8 m.',eenheid='m',rtti='T2')]))
B.append(('pythagoras','Stelling van Pythagoras','Schuine zijde en rechthoekszijde berekenen, controleren of een driehoek rechthoekig is, toepassen in het vlak en in de ruimte.','pythagoraslab',[
 ('schuin','Je kunt de schuine zijde aanwijzen en de stelling opschrijven.',1),('c','Je kunt de schuine zijde berekenen.',2),('a','Je kunt een rechthoekszijde berekenen.',3),
 ('recht','Je kunt controleren of een driehoek rechthoekig is.',4),('toep','Je kunt de stelling toepassen.',5),('ruimte','Je kunt de lichaamsdiagonaal van een balk berekenen.',6)],[
 mc('schuin','In driehoek PQR is hoek Q recht. Welke zijde is de schuine zijde?',['PQ','QR','PR'],2,'De schuine zijde ligt tegenover de rechte hoek.','R'),
 mc('schuin','In driehoek ABC is hoek A recht. Welke formule klopt?',['AB² + AC² = BC²','AB² + BC² = AC²','AC² + BC² = AB²'],0,'BC ligt tegenover hoek A: dat is de schuine zijde.','R'),
 gt('c','Hoek C is recht, AC = 6 en BC = 8. Bereken AB.',10,'AB² = 36 + 64 = 100, AB = 10.',fouten=[[14,'Je telde de zijden op. Tel de kwadraten op.'],[100,'Neem nog de wortel.']]),
 gt('c','Hoek C is recht, AC = 5 en BC = 7. Bereken AB op één decimaal.',8.6,'AB = √(25 + 49) = √74 ≈ 8,6.'),
 gt('a','Hoek C is recht, AB = 13 en BC = 5. Bereken AC.',12,'AC² = 169 − 25 = 144, AC = 12.',fouten=[[13.9,'Bij een rechthoekszijde trek je af.']]),
 gt('a','Hoek R is recht, PQ = 10 en QR = 7. Bereken PR op één decimaal.',7.1,'PR = √(100 − 49) = √51 ≈ 7,1.'),
 mc('recht','Een driehoek heeft zijden 7, 24 en 25. Is hij rechthoekig?',['ja','nee'],0,'7² + 24² = 49 + 576 = 625 = 25².','T1'),
 mc('recht','Een driehoek heeft zijden 6, 9 en 11. Is hij rechthoekig?',['ja','nee'],1,'36 + 81 = 117, 11² = 121. Niet gelijk.','T1'),
 gt('toep','Een ladder van 5 m staat tegen een muur. De voet staat 1,4 m van de muur. Hoe hoog komt de ladder? Rond af op één decimaal.',4.8,'√(25 − 1,96) = √23,04 = 4,8.',eenheid='m',rtti='T2'),
 gt('toep','Bereken de afstand tussen A(1, 2) en B(4, 6).',5,'Horizontaal 3, verticaal 4: √(9 + 16) = 5.',rtti='T2'),
 gt('ruimte','Balk ABCD.EFGH heeft AB = 4, BC = 3 en BF = 12. Bereken AG.',13,'AC² = 16 + 9 = 25; AG² = 25 + 144 = 169; AG = 13.',rtti='T2'),
 gt('ruimte','Een mier loopt over de ribben van een balk van 6 bij 4 bij 3 cm, van hoekpunt A naar het tegenoverliggende hoekpunt G. Hoeveel cm loopt hij minimaal over drie ribben?',13,'Over drie ribben: 6 + 4 + 3 = 13 cm.',eenheid='cm',rtti='R')]))
B.append(('goniometrie','Goniometrie','Zijden benoemen, hellingen, tangens, sinus, cosinus en hoeken berekenen, ook in de ruimte.','goniometrielab',[
 ('zijden','Je kunt overstaande en aanliggende rechthoekszijde en schuine zijde aanwijzen.',1),('helling','Je kunt rekenen met hellingsgetal en hellingspercentage.',2),
 ('tan','Je kunt met de tangens een zijde berekenen.',3),('sincos','Je kunt met sinus en cosinus een zijde berekenen.',4),('hoek','Je kunt een hoek berekenen met de inverse.',5),('ruimte','Je kunt hoeken berekenen in een balk.',8)],[
 mc('zijden','In driehoek ABC is hoek C recht. Welke zijde is de aanliggende rechthoekszijde van hoek A?',['BC','AC','AB'],1,'AC zit vast aan hoek A en aan de rechte hoek.','R'),
 mc('zijden','Welke verhouding is sin A?',['overstaand / schuin','aanliggend / schuin','overstaand / aanliggend'],0,'SOS: sinus = overstaand : schuin.','R'),
 gt('helling','Een weg stijgt 18 m over 300 m horizontaal. Hoeveel procent is de helling?',6,'18 : 300 = 0,06 = 6%.',eenheid='%'),
 gt('helling','Een helling is 8%. Bereken de hellingshoek op één decimaal.',4.6,'tan⁻¹(0,08) ≈ 4,6°.',eenheid='°',fouten=[[8,'8% is geen hoek van 8°. Gebruik tan⁻¹.']]),
 gt('tan','Hoek C is recht, ∠A = 35° en AC = 6. Bereken BC op één decimaal.',4.2,'BC = tan 35° × 6 ≈ 4,2.',fouten=[[8.6,'De onbekende staat boven de streep: vermenigvuldig.']]),
 gt('tan','Hoek C is recht, ∠A = 50° en BC = 9. Bereken AC op één decimaal.',7.6,'AC = 9 : tan 50° ≈ 7,6.'),
 gt('sincos','Hoek C is recht, ∠A = 40° en AB = 9. Bereken BC op één decimaal.',5.8,'BC = sin 40° × 9 ≈ 5,8.',fouten=[[6.9,'Dat is AC (cosinus). BC is overstaand: sinus.']]),
 gt('sincos','Hoek C is recht, ∠A = 25° en AC = 8. Bereken AB op één decimaal.',8.8,'cos 25° = 8 / AB, dus AB = 8 : cos 25° ≈ 8,8.'),
 gt('hoek','Hoek C is recht, BC = 4 en AB = 7. Bereken ∠A op één decimaal.',34.8,'sin A = 4/7, ∠A = sin⁻¹(4/7) ≈ 34,8°.',eenheid='°',fouten=[[55.2,'Dat is ∠B. Kijk vanuit hoek A.']]),
 gt('hoek','Een ladder van 4 m staat 1,2 m van de muur. Bereken de hoek met de grond op één decimaal.',72.5,'cos α = 1,2 / 4, α = cos⁻¹(0,3) ≈ 72,5°.',eenheid='°',rtti='T2'),
 gt('ruimte','Balk ABCD.EFGH: AB = 8, BC = 6, CG = 5. Bereken ∠GAC op één decimaal.',26.6,'AC = 10; tan ∠GAC = 5/10; ∠GAC ≈ 26,6°.',eenheid='°',rtti='T2'),
 gt('hoek','Je staat 30 m van een toren. Je ogen zijn op 1,5 m hoogte. De toren is 21,5 m hoog. Bereken de hoek waaronder je de top ziet, in graden op één decimaal.',33.7,'Hoogteverschil 21,5 − 1,5 = 20. tan(hoek) = 20 : 30, hoek ≈ 33,7°.',eenheid='°',fouten=[[35.6,'Trek eerst je ooghoogte van de hoogte af.']]),
 gt('sincos','Driehoek ABC is gelijkbenig met AC = BC = 10 en ∠A = ∠B = 40°. Bereken AB op één decimaal.',15.3,'Teken de hoogtelijn CD. AD = cos 40° × 10 ≈ 7,66. AB = 2 × AD ≈ 15,3.',tol=0.051,fouten=[[7.7,'Dat is AD, de helft van AB.']])]))
B.append(('gelijkvormigheid','Gelijkvormigheid','Vergrotingsfactor, verhoudingstabel, gelijke hoeken, zandloper, snavel, x stellen en ruimtefiguren.','gelijkvormigheidslab',[
 ('factor','Je kunt de vergrotingsfactor berekenen en gebruiken.',1),('tabel','Je kunt kruislings vermenigvuldigen.',2),('hoeken','Je kunt overstaande hoeken, F-hoeken en Z-hoeken herkennen.',3),
 ('zand','Je kunt zijden berekenen in een zandloper.',4),('snavel','Je kunt zijden berekenen in een snavel.',5),('x','Je kunt een lengte berekenen door x te stellen.',6),('ruimte','Je kunt gelijkvormigheid gebruiken in de ruimte.',8)],[
 gt('factor','Driehoek PQR is een vergroting van ABC. AB = 4 en PQ = 10. Wat is de vergrotingsfactor?',2.5,'10 : 4 = 2,5.',fouten=[[0.4,'Omgekeerd: nieuw gedeeld door oud.']]),
 gt('factor','Driehoek PQR is een vergroting van driehoek ABC met factor 1,5. BC = 6. Hoe lang is QR?',9,'1,5 × 6 = 9.'),
 gt('tabel','In een verhoudingstabel staat in de bovenste rij 4 en 6. In de onderste rij staat 10 en x. Bereken x.',15,'4x = 60, x = 15.'),
 mc('hoeken','Twee evenwijdige lijnen en een snijlijn. Hoeken die aan verschillende kanten van de snijlijn tussen de evenwijdige lijnen liggen, heten …',['F-hoeken','Z-hoeken','overstaande hoeken'],1,'Z-hoeken: aan verschillende kanten, tussen de lijnen.','R'),
 gt('hoeken','Bij twee evenwijdige lijnen is een hoek 65°. Hoe groot is de hoek ernaast op dezelfde lijn?',115,'Samen 180°: 180 − 65 = 115°.',eenheid='°'),
 mc('zand','AB ∥ CD en AC en BD snijden in S. Waarom zijn △SAB en △SCD gelijkvormig?',['overstaande hoeken en Z-hoeken','twee gelijke zijden','F-hoeken bij A en B'],0,'∠S overstaand, ∠A = ∠C (Z-hoeken).','I'),
 gt('zand','AC en BD snijden elkaar in S en AB ∥ CD (een zandloper). SA = 5, SC = 7,5 en AB = 6. Bereken CD.',9,'Factor 1,5: CD = 9.'),
 gt('snavel','In driehoek ABC ligt D op AB en E op AC, met DE ∥ BC. AD = 3, AB = 9, BC = 12. Bereken DE.',4,'Factor 3/9 = 1/3: DE = 4.',fouten=[[6,'AD hoort bij AB, niet bij DB.']]),
 gt('x','In driehoek ABC ligt D op AB en E op AC, met DE ∥ BC. AD = x, DB = 4, DE = 3, BC = 7. Bereken x.',3,'x : (x + 4) = 3 : 7 → 7x = 3x + 12 → x = 3.',rtti='T2'),
 gt('ruimte','In piramide T.ABCD ligt P op TA en Q op TB, met PQ ∥ AB. AB = 10, TA = 6 en TP = 2,4. Bereken PQ.',4,'Factor 2,4/6 = 0,4: PQ = 4.',rtti='T2'),
 gt('factor','Een kaart heeft schaal 1 : 25 000. Op de kaart is een weg 6 cm. Hoeveel km is de weg in het echt?',1.5,'6 × 25 000 = 150 000 cm = 1,5 km.',tol=0.005,eenheid='km',fouten=[[15,'150 000 cm is 1500 m, dus 1,5 km.']]),
 gt('factor','Een foto wordt vergroot met factor 3. De oppervlakte was 40 cm². Hoe groot is de oppervlakte nu?',360,'Oppervlakte × k² = 40 × 9 = 360 cm².',eenheid='cm²',fouten=[[120,'Bij oppervlakte vermenigvuldig je met k², niet met k.']]),
 gt('snavel','In driehoek ABC is P het midden van AC en Q het midden van BC. AB = 14. Hoe lang is PQ?',7,'PQ is een middenparallel: △CPQ ~ △CAB met factor ½. PQ = 7.',fouten=[[28,'De middenparallel is half zo lang als AB.']])]))
B.append(('herleiden','Herleiden','Haakjes wegwerken, merkwaardige producten, breuken met letters, gebroken vergelijkingen, wortels en kwadraatafsplitsen.','herleidlab',[
 ('haak','Je kunt haakjes wegwerken.',1),('twee','Je kunt twee haakjes uitwerken.',2),('merk','Je kunt merkwaardige producten gebruiken.',3),('breuk','Je kunt breuken met letters vereenvoudigen.',5),
 ('gebr','Je kunt gebroken vergelijkingen oplossen.',6),('wortel','Je kunt wortels herleiden.',7),('wvgl','Je kunt wortelvergelijkingen oplossen.',8),('afspl','Je kunt kwadraatafsplitsen.',9)],[
 mc('haak','−3(x − 4) = …',['−3x − 12','−3x + 12','3x − 12'],1,'−3 · −4 = +12.','T1'),
 mc('twee','(x + 2)(x − 5) = …',['x² − 3x − 10','x² − 10','x² + 3x − 10'],0,'x² − 5x + 2x − 10.','T1'),
 mc('merk','(x + 3)² = …',['x² + 9','x² + 6x + 9','x² + 3x + 9'],1,'(a + b)² = a² + 2ab + b².','T1'),
 mc('merk','(x + 7)(x − 7) = …',['x² − 49','x² + 49','x² − 14x − 49'],0,'(a + b)(a − b) = a² − b².','T1'),
 mc('breuk','(x² − 9) / (x − 3) = …',['x − 3','x + 3','x − 9'],1,'x² − 9 = (x + 3)(x − 3).','T1'),
 gt('gebr','Los op: 18 / x = 4.',4.5,'4x = 18, x = 4,5.'),
 gt('gebr','Los op: 20 / (x + 2) = 4.',3,'4(x + 2) = 20, x + 2 = 5, x = 3.'),
 mc('wortel','√72 = …',['6√2','2√6','36√2'],0,'72 = 36 · 2, √36 = 6.','T1'),
 mc('wortel','6 / √3 = …',['2√3','3√2','√2'],0,'6√3 / 3 = 2√3.','T1'),
 gt('wvgl','Los op: √(x + 3) = 5.',22,'x + 3 = 25, x = 22.'),
 mc('wvgl','√(x + 1) = −4. Wat is de oplossing?',['x = 15','x = 17','geen oplossing'],2,'Een wortel is nooit negatief.','I'),
 gt('afspl','x² + 8x + 5 = (x + 4)² + q. Bereken q.',-11,'(x + 4)² = x² + 8x + 16; 5 − 16 = −11.'),
 gt('breuk','Herleid 3 / x + 2 / (x + 1) tot één breuk van de vorm (ax + b) / (x(x + 1)). Wat is a?',5,'Gelijknamig maken: 3(x + 1) / (x(x + 1)) + 2x / (x(x + 1)) = (5x + 3) / (x(x + 1)). Dus a = 5.',fouten=[[3,'Vermenigvuldig ook de tweede teller met x.']]),
 mc('wortel','In driehoek ABC is ∠B = 90°, AB = √15 en BC = 3. Wat is AC exact?',['2√6','√24 ≈ 4,9','3√15','6√2'],0,'AC² = 15 + 9 = 24, dus AC = √24 = √(4 · 6) = 2√6.','T1')]))
B.append(('ongelijkheden','Ongelijkheden','Lineaire en kwadratische ongelijkheden, intervalnotatie, aflezen bij grafieken en bijzondere ongelijkheden.','ongelijkhedenlab',[
 ('lin','Je kunt lineaire ongelijkheden oplossen.',1),('int','Je kunt de intervalnotatie gebruiken.',2),('graf','Je kunt oplossingen aflezen bij grafieken.',3),('kw','Je kunt kwadratische ongelijkheden oplossen.',4),('bijz','Je kunt bijzondere ongelijkheden oplossen.',5)],[
 mc('lin','Los op: −2x + 3 < 9.',['x < −3','x > −3','x > 3'],1,'−2x < 6; delen door −2: teken om: x > −3.','T1'),
 mc('lin','Los op: 5x − 4 ≥ 2x + 8.',['x ≥ 4','x ≤ 4','x ≥ 12'],0,'3x ≥ 12, x ≥ 4.','T1'),
 mc('int','Welk interval hoort bij −2 < x ≤ 5?',['[−2, 5]','⟨−2, 5]','⟨−2, 5⟩'],1,'−2 doet niet mee (⟨), 5 wel (]).','R'),
 mc('graf','f en g snijden elkaar bij x = −1 en x = 2; tussen die waarden ligt f onder g. Los op: f(x) < g(x).',['x < −1 ∨ x > 2','−1 < x < 2','−1 ≤ x ≤ 2'],1,'Waar f onder g ligt: tussen de snijpunten, grenzen open.','T1'),
 mc('kw','Los op: x² − x − 6 < 0.',['−2 < x < 3','x < −2 ∨ x > 3','x < 3'],0,'Nulpunten −2 en 3; dalparabool ligt ertussen onder de x-as.','T1'),
 mc('kw','Los op: x² − 4x ≥ 0.',['0 ≤ x ≤ 4','x ≤ 0 ∨ x ≥ 4','x ≥ 4'],1,'Nulpunten 0 en 4; dalparabool boven de x-as buiten de nulpunten.','T1'),
 mc('bijz','Los op: x² + 5 > 0.',['elke x','geen enkele x','x > −5'],0,'x² + 5 is altijd minstens 5.','I'),
 mc('bijz','Los op: (x − 2)² > 0.',['elke x','x ≠ 2','x > 2'],1,'Het kwadraat is alleen 0 bij x = 2.','I'),
 mc('bijz','Los exact op: x² < 12.',['x < 2√3','−2√3 < x < 2√3','x < −2√3 ∨ x > 2√3'],1,'√12 = 2√3; tussen −2√3 en 2√3.','T1')]))
B.append(('lijnen','Lineaire functies','Functiewaarden, formule van een lijn, snijpunten, px + qy = r en stelsels.','lijnenlab',[
 ('fw','Je kunt functiewaarden berekenen.',1),('form','Je kunt de formule van een lijn opstellen.',2),('assen','Je kunt snijpunten met de assen berekenen.',3),
 ('snij','Je kunt het snijpunt van twee lijnen berekenen.',4),('pqr','Je kunt px + qy = r omzetten naar y = ax + b.',5),('stelsel','Je kunt een stelsel van twee vergelijkingen oplossen.',6)],[
 gt('fw','f(x) = −3x + 7. Bereken f(−2).',13,'−3 · −2 + 7 = 13.'),
 gt('form','Een lijn gaat door (1, 3) en (4, 9). Bereken de richtingscoëfficiënt.',2,'(9 − 3) : (4 − 1) = 2.',fouten=[[0.5,'Verschil y gedeeld door verschil x.']]),
 gt('form','De lijn y = 2x + b gaat door (1, 3). Bereken b.',1,'3 = 2 + b, b = 1.'),
 gt('assen','f(x) = −2x + 6. Bereken de x-coördinaat van het snijpunt met de x-as.',3,'−2x + 6 = 0, x = 3.'),
 gt('snij','f(x) = 2x − 3 en g(x) = −x + 3. Bereken de x-coördinaat van het snijpunt.',2,'3x = 6, x = 2.'),
 mc('pqr','Schrijf 2x + y = 5 in de vorm y = ax + b.',['y = 2x + 5','y = −2x + 5','y = −2x − 5'],1,'y = 5 − 2x.','T1'),
 mc('pqr','Schrijf 3x − 2y = 6 in de vorm y = ax + b.',['y = 1,5x − 3','y = −1,5x + 3','y = 1,5x + 3'],0,'−2y = −3x + 6, y = 1,5x − 3.','T1'),
 gt('stelsel','Los op: x + y = 5 en 2x − y = 4. Geef x.',3,'Optellen: 3x = 9, x = 3 (y = 2).'),
 gt('stelsel','Los op: x + 2y = 8 en x − y = 2. Geef y.',2,'Aftrekken: 3y = 6, y = 2 (x = 4).'),
 gt('fw','De lengte van een boom is L = 4 + 0,5t, met t in jaren en t = 0 in 2015. Hoe lang was de boom in 2011?',2,'2011 is t = −4. L = 4 + 0,5 · −4 = 2.',fouten=[[6,'Vóór 2015 is t negatief.']]),
 gt('form','Bedrijf A rekent K = 20 + 3t en bedrijf B rekent K = 5 + 4t. Maak de verschilformule V = K(B) − K(A). Wat is V bij t = 30?',15,'V = (5 + 4t) − (20 + 3t) = −15 + t. Bij t = 30: V = 15.',fouten=[[-15,'Vul t = 30 in: −15 + 30 = 15.']]),
 gt('pqr','Gegeven is de lijn 2x + 3y = 12. In welk punt snijdt de lijn de x-as? Geef de x-coördinaat.',6,'Op de x-as is y = 0: 2x = 12, dus x = 6.',fouten=[[4,'Dat is het snijpunt met de y-as.']]),
 gt('stelsel','Los op met vrijmaken en invullen: x − 2y = −1 en 2x + 3y = 12. Wat is y?',2,'x = 2y − 1 invullen: 2(2y − 1) + 3y = 12, dus 7y = 14 en y = 2.',fouten=[[3,'Dat is x.']])]))
B.append(('groei','Exponentiële groei','Groeifactor en procent, formule N = b · g^t, andere tijdseenheid, lineair of exponentieel.','groeilab',[
 ('factor','Je kunt bij een procentuele verandering de groeifactor bepalen.',1),('formule','Je kunt de formule N = b · g^t opstellen en gebruiken.',2),
 ('eenheid','Je kunt de groeifactor bij een andere tijdseenheid berekenen.',3),('tabel','Je kunt lineaire en exponentiële groei herkennen in een tabel.',4),('wanneer','Je kunt berekenen wanneer een grens wordt gehaald.',5)],[
 gt('factor','Een bedrag neemt toe met 4% per jaar. Wat is de groeifactor?',1.04,'100% + 4% = 104% → 1,04.',tol=0.0005,fouten=[[0.04,'Tel het percentage op bij 1.']]),
 gt('factor','Een auto verliest 15% waarde per jaar. Wat is de groeifactor?',0.85,'100% − 15% = 85% → 0,85.',tol=0.0005),
 gt('factor','De groeifactor is 0,92. Hoeveel procent afname is dat?',8,'92% − 100% = −8%.',eenheid='%'),
 gt('formule','Je zet € 2000 op de bank tegen 3% per jaar. Hoeveel staat er na 10 jaar? Rond af op centen.',2687.83,'2000 · 1,03^10 ≈ 2687,83.',tol=0.005,eenheid='euro',fouten=[[2600,'Dat is lineair. Elk jaar komt er 3% van het nieuwe bedrag bij.']]),
 gt('eenheid','De groeifactor per dag is 1,1. Bereken de groeifactor per week op drie decimalen.',1.949,'1,1^7 ≈ 1,949.',tol=0.0005,fouten=[[7.7,'Het moet tot de macht 7.']]),
 gt('eenheid','De groeifactor per jaar is 1,5. Bereken de groeifactor per maand op vier decimalen.',1.0344,'1,5^(1/12) ≈ 1,0344.',tol=0.00005),
 mc('tabel','Tabel: 20, 30, 45, 67,5. Wat voor groei is dit?',['lineair','exponentieel'],1,'Steeds × 1,5: gelijke quotiënten.','T1'),
 mc('tabel','Tabel: 20, 26, 32, 38. Welke formule hoort erbij?',['N = 20 + 6t','N = 20 · 1,3^t','N = 6 + 20t'],0,'Gelijke verschillen van 6.','T1'),
 gt('wanneer','N = 500 · 1,2^t. Na hoeveel jaar is N voor het eerst meer dan 1000?',4,'t = 3: 864; t = 4: 1036,8.',rtti='T2'),
 gt('wanneer','Een bevolking groeit met factor 1,2 per jaar. Na hoeveel hele jaren is de bevolking voor het eerst verdubbeld?',4,'1,2³ ≈ 1,73 en 1,2⁴ ≈ 2,07. Na 4 jaar.',rtti='T2'),
 gt('formule','De hoeveelheid van een stof halveert elke 5 uur. Eerst is er 800 mg. Hoeveel mg is er na 15 uur?',100,'15 uur = 3 halveringstijden: 800 → 400 → 200 → 100 mg.',eenheid='mg',fouten=[[0,'Halveren gaat nooit tot nul.']])]))
B.append(('verbanden','Allerlei verbanden','Periodieke verbanden, machtsfuncties en hogeremachtsvergelijkingen.','verbandenlab',[
 ('per','Je kunt periode, evenwichtsstand en amplitude bepalen.',1),('vooruit','Je kunt met de periode vooruit rekenen.',2),('vorm','Je kunt de grafiek van een machtsfunctie herkennen.',3),
 ('top','Je kunt de top of het symmetriepunt van y = a(x − p)ⁿ + q geven.',4),('vgl','Je kunt vergelijkingen xⁿ = c oplossen.',5)],[
 gt('per','Een periodieke grafiek heeft hoogste punt 14 en laagste punt 2. Bereken de evenwichtsstand.',8,'(14 + 2) : 2 = 8.'),
 gt('per','Hoogste punt 14, laagste punt 2. Bereken de amplitude.',6,'14 − 8 = 6.',fouten=[[12,'Dat is het verschil. De amplitude is de helft.']]),
 gt('vooruit','Een patroon heeft periode 5. y(2) = 7. Wat is y(47)?',7,'47 = 9 × 5 + 2, dus y(47) = y(2) = 7.'),
 mc('vorm','Welke grafiek heeft een S-vorm?',['y = x⁴','y = −2x³','y = 3x²'],1,'Oneven macht: S-vorm.','R'),
 mc('top','Wat is het symmetriepunt van y = 2(x − 1)³ + 4?',['(1, 4)','(−1, 4)','(4, 1)'],0,'(p, q) = (1, 4).','R'),
 mc('top','Heeft y = −(x + 2)⁴ − 3 een top of een symmetriepunt?',['een top (−2, −3)','een symmetriepunt (−2, −3)','een top (2, −3)'],0,'Even macht: top (p, q) = (−2, −3).','R'),
 mc('vgl','Los op: x⁴ = 81.',['x = 3','x = 3 of x = −3','geen oplossing'],1,'Even macht: twee oplossingen.','T1'),
 gt('vgl','Los op: x³ = −64.',-4,'(−4)³ = −64.'),
 mc('vgl','Los op: x⁶ = −5.',['x ≈ −1,31','x ≈ ±1,31','geen oplossing'],2,'Een even macht is nooit negatief.','I'),
 mc('vorm','Bij een omgekeerd evenredig verband is x · y steeds even groot. Welke formule hoort erbij?',['y = 12 : x','y = 12x','y = x + 12'],0,'x · y = 12, dus y = 12 : x.','R'),
 gt('vgl','Los op: 3√x = 18.',36,'√x = 6, dus x = 36.',fouten=[[6,'Je moet nog kwadrateren: √x = 6, dus x = 36.']]),
 gt('vgl','Inklemmen: 2x³ = 100. Geef x op één decimaal.',3.7,'x = 3,6: 93,3. x = 3,7: 101,3. Dichter bij 100 is 3,7.',tol=0.05,rtti='T2'),
 gt('per','Een periodieke grafiek heeft evenwichtsstand 6, amplitude 4 en periode 8. Bij t = 0 zit hij op de evenwichtsstand en gaat hij omhoog. Op welk tijdstip zit het eerste dal?',6,'Een periode bestaat uit vier stukken van 2: top bij t = 2, evenwichtsstand bij 4, dal bij t = 6.',fouten=[[4,'Na een halve periode ben je terug op de evenwichtsstand.']])]))
def js_(x):
    if isinstance(x,bool): return 'true' if x else 'false'
    if isinstance(x,(int,float)): return repr(x)
    if isinstance(x,str): return "'"+x.replace('\\','\\\\').replace("'","\\'")+"'"
    if isinstance(x,list): return '['+','.join(js_(i) for i in x)+']'
    return '{'+','.join(f'{k}:{js_(v)}' for k,v in x.items())+'}'
# Namen zoals op de startpagina (besluit JT 29-11-2026: onderwerp als naam, geen 'lab')
LABNAAM={'parabolenlab':'Parabolen','pythagoraslab':'Stelling van Pythagoras','goniometrielab':'Sinus, cosinus, tangens',
 'gelijkvormigheidslab':'Gelijkvormigheid','herleidlab':'Herleiden','ongelijkhedenlab':'Ongelijkheden','lijnenlab':'Lijnen en stelsels',
 'groeilab':'Groei','verbandenlab':'Periodieke functies en machten','statistieklab':'Statistiek','ruimtelab':'Ruimtefiguren',
 'eenhedenlab':'Afronden en omrekenen','oppervlaktelab':'Oppervlakte','procentenlab':'Procenten','kanslab':'Kans'}

# Banken die zijn nagelopen op Weten, Toepassen en Inzicht (zie LEESMIJ.txt van de banken)
# Nagelopen banken met de verbeterde codes per familie: {bank: {familie: 'R'|'T1'|'T2'|'I'}}. Een bank in dit bestand krijgt soorten:true.
# voeg_vragen_toe.py vult het met soort() en klaar(). De code geldt voor alle versies van de familie en gaat vóór de code in de generator.
SOORTEN=json.loads((pathlib.Path(__file__).resolve().parent/'soorten.json').read_text(encoding='utf-8'))

def schrijf(B,varianten=None,kop='',check=False,meta=None):
    """varianten: {(bank-id, vraagnummer): [vraag-dict, ...]} extra versies van dezelfde familie.
    meta: {bank-id: {pad, naam, oefen, jaren, niveaus, doelgroep}} voor banken die afwijken van de standaard."""
    varianten=varianten or {}; meta=meta or {}
    out=[]
    for bid,titel,oms,lab,lds,vragen in B:
        m=meta.get(bid,{})
        pad=m.get('pad',f'../wiskunde/{lab}.html'); naam=m.get('naam',LABNAAM.get(lab,lab[0].upper()+lab[1:-3]+'lab')); oefen=m.get('oefen','?tab=oefen')
        LAB=f"['{pad}{oefen}','Oefen dit bij {naam}']"
        ld=',\n'.join(f"  {{id:'{i}',t:{js_(t)},lab:L}}" for i,t,_ in lds)
        vs=[]; codes=SOORTEN.get(bid,{})
        weg=set(codes)-{f'{bid[:3]}{k}' for k in range(1,len(vragen)+1)}
        if weg: raise SystemExit(f'soorten.json: {bid} kent {sorted(weg)} niet')
        for k,v in enumerate(vragen,1):
            fam=f'{bid[:3]}{k}'; extra=varianten.get((bid,k),[])
            v=dict(v); v['id']=fam; v.update(rtti=codes[fam]) if fam in codes else None
            if extra: v['familie']=fam
            vs.append('  '+js_(v))
            for j,w in enumerate(extra,2):
                w=dict(w); w['id']=f'{fam}-{j}'; w['familie']=fam; w.update(rtti=codes[fam]) if fam in codes else None
                vs.append('  '+js_(w))
        js=("/* Vragenbank: "+titel+" (wiskunde, "+m.get('doelgroep','havo/vwo leerjaar 3')+")\n"
            "   Eigen vragen bij "+m.get('naam',LABNAAM.get(lab,lab[0].upper()+lab[1:]))+". Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode.\n"
            +kop+"*/\n(function(){\nconst L="+LAB+";\nTOETSLAB.add({\n"
            " id:'"+bid+"',"+(" soorten:true," if bid in SOORTEN else "")+" vak:'wiskunde', titel:"+json.dumps(titel,ensure_ascii=False)+", jaren:"+js_(m.get('jaren',[3]))+", niveaus:"+js_(m.get('niveaus',['havo']))+",\n"
            " omschrijving:"+json.dumps(oms,ensure_ascii=False)+",\n leerdoelen:[\n"+ld+"\n ],\n vragen:[\n"+',\n'.join(vs)+"\n ]\n});\n})();\n")
        doel=ROOT/'bronnen/toetslab/src/banken'/f'{bid}.vragen.js'
        # Losse vragen (id bij1, bij2, ...) staan alleen in het bankbestand zelf: voeg_vragen_toe.py zet ze erin. Neem ze over.
        los=[r.rstrip(',') for r in doel.read_text(encoding='utf-8').split('\n') if r.startswith(" {id:'bij")] if doel.exists() else []
        if los: js=js.replace("\n ]\n});\n})();\n",',\n'+',\n'.join(los)+"\n ]\n});\n})();\n")
        if check:
            if not doel.exists() or doel.read_text(encoding='utf-8')!=js: out.append(('AFWIJKEND',str(doel)))
            continue
        doel.write_text(js, encoding='utf-8')
        out.append((bid,titel,lab,[i for i,_,_ in lds]))
    if check: return [o for o in out if o[0]=='AFWIJKEND']
    print(len(out), 'banken,', sum(len(b[5]) for b in B), 'families,', sum(len(v) for v in varianten.values()), 'extra versies')

if __name__=='__main__':
    raise SystemExit('Gebruik varianten.py: dat schrijft de banken met alle versies.')
