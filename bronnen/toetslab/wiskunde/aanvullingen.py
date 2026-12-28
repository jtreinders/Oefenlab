"""Aanvullingen op bestaande wiskundebanken: nieuwe leerdoelen met hun vraagfamilies.
Ze komen achteraan in de bank en hebben een eigen toevalsreeks, dus bestaande vragen en hun id's veranderen niet.
Wordt gebruikt door varianten.py. rekenen-met-letters is een met de hand beheerde bank:
daar staan de vragen in bronnen/toetslab/src/banken/, eenmalig gemaakt met de families rl_ hieronder."""
import math
from banken import mc, gt
from varianten import nl, ca
from extra_banken import pr

PI = math.pi

# =============================== RUIMTEMEETKUNDE EN OPPERVLAKTE ===============================
def ru_rooster(R):
    b=2*R.randint(2,5); l=R.randint(3,9)
    return gt('rooster',f'Je tekent een balk op roosterpapier. Eén hokje is 1 cm. Afspraak: 2 cm naar achteren teken je als 1 hokje naar rechts en 1 hokje omhoog. De balk is {l} cm lang en {b} cm breed (naar achteren). Hoeveel hokjes ga je omhoog bij een ribbe naar achteren?',b/2,f'{b} : 2 = {b//2} hokjes naar rechts en {b//2} hokjes omhoog.',rtti='T1',fouten=[[b,'Naar achteren teken je de helft van het aantal hokjes.']])
def ru_net_naam(R):
    k=R.choice([('twee gelijke cirkels en één rechthoek',0),('één cirkel en een deel van een grotere cirkel',1),('één vierkant en vier gelijke driehoeken',2),('twee gelijke driehoeken en drie rechthoeken',3)])
    return mc('uitslag2',f'Een uitslag bestaat uit {k[0]}. Welke ruimtefiguur vouw je hiervan?',['een cilinder','een kegel','een piramide','een prisma'],k[1],f'Deze vlakken horen bij {["een cilinder","een kegel","een piramide","een prisma"][k[1]]}.','R')
def ru_net_lengte(R):
    if R.random()<0.5:
        s,h=R.randint(3,8),R.randint(9,15)
        return gt('uitslag2',f'Een cilinder heeft een straal van {s} cm en een hoogte van {h} cm. De uitslag bestaat uit twee cirkels en een rechthoek. Eén zijde van de rechthoek is {h} cm. Hoe lang is de andere zijde? Rond af op één decimaal.',pr(2*PI*s),f'Die zijde is de omtrek van de cirkel: π × {2*s} {ca(2*PI*s,1)} cm.',eenheid='cm',rtti='T1',fouten=[[pr(PI*s),'Gebruik de diameter: twee keer de straal.'],[pr(PI*s*s),'Dat is de oppervlakte van de cirkel. Je hebt de omtrek nodig.']])
    a,b,c=R.choice([(3,4,5),(6,8,10),(5,12,13)]); h=R.randint(14,20)
    return gt('uitslag2',f'Een prisma is {h} cm hoog. Het grondvlak is een driehoek met zijden van {a}, {b} en {c} cm. In de uitslag liggen drie rechthoeken naast elkaar. Hoe lang is die strook?',a+b+c,f'{a} + {b} + {c} = {a+b+c} cm.',eenheid='cm',rtti='T1',fouten=[[a+b,'Tel alle drie de zijden van de driehoek op.']])
def ru_snede_vorm(R):
    k=R.choice([('een cilinder rechtop doormidden, door het midden van de cirkels',0,'De randen zijn recht: een rechthoek.'),('een kegel rechtop doormidden, door de top',1,'De snede gaat door de top: een driehoek.'),('een kegel evenwijdig aan het grondvlak',2,'De doorsnede heeft dezelfde vorm als het grondvlak: een cirkel.'),('een cilinder evenwijdig aan het grondvlak',2,'De doorsnede is gelijk aan het grondvlak: een cirkel.'),('een piramide met een vierkant grondvlak rechtop doormidden, door de top',1,'De snede gaat door de top: een driehoek.')])
    return mc('doorsnede',f'Je snijdt {k[0]}. Welke vorm heeft de doorsnede?',['een rechthoek','een driehoek','een cirkel'],k[1],k[2],'I')
def ru_snede_evenwijdig(R):
    z,h=R.choice([4,8,12,16,20]),R.choice([8,12,16,20]); d=R.choice([1,2,3]); t=h*d//4; a=z*(4-d)/4
    return gt('doorsnede',f'Een piramide is {h} cm hoog. Het grondvlak is een vierkant van {z} bij {z} cm. Je snijdt hem {t} cm boven het grondvlak door, evenwijdig aan het grondvlak. Hoe lang is de zijde van de doorsnede?',a,f'Boven de snede zit {h} − {t} = {h-t} cm. {h-t} : {h} × {z} = {nl(a)} cm.',eenheid='cm',rtti='T2',fouten=[[z,'Hoger in de piramide is de doorsnede kleiner dan het grondvlak.']]+([[z*d/4,'Reken met het stuk boven de snede, niet met het stuk eronder.']] if d!=2 else []))
def ru_snede_top(R):
    z,h=2*R.randint(2,7),R.randint(4,15); a=math.hypot(z/2,h)
    return gt('doorsnede',f'Een kegel is {h} cm hoog. De diameter van het grondvlak is {z} cm. Je snijdt hem rechtop doormidden, door de top. Hoe lang zijn de schuine zijden van de doorsnede? Rond af op één decimaal.',pr(a),f'De helft van de onderkant is {z//2} cm. √({z//2}² + {h}²) {ca(a,1)} cm.',eenheid='cm',rtti='T2',fouten=[[pr(math.hypot(z,h)),'Gebruik de helft van de onderkant: de hoogtelijn staat in het midden.']])
def ru_profiel(R):
    st=R.choice([5,10,20]); b=st*R.randint(1,5); n=R.randint(4,6); h=[b+i*st for i in range(n)]; dal=R.random()<0.5; kant=R.choice(['A','B'])
    rij=h[::-1] if dal else h
    opts=[f'een heuvel, steil bij A',f'een heuvel, steil bij B',f'een dal, steil bij A',f'een dal, steil bij B']; a=(2 if dal else 0)+(1 if kant=='B' else 0)
    return mc('profiel',f'Op een kaart loopt een lijn van A naar B door een landschap. Van buiten naar binnen staan bij de hoogtelijnen de getallen {", ".join(map(str,rij))} (in meters). Bij {kant} liggen de lijnen dicht bij elkaar. Bij {"B" if kant=="A" else "A"} liggen ze ver uit elkaar. Welk profiel past erbij?',opts,a,f'Naar binnen toe worden de getallen {"kleiner: een dal" if dal else "groter: een heuvel"}. De lijnen liggen bij {kant} dicht bij elkaar: daar is het steil.','I')
def ru_inhoud_recht(R):
    h=R.randint(5,14)
    if R.random()<0.5:
        a,b=R.choice([(4,3),(6,5),(8,5),(7,4),(9,4)]); I=0.5*a*b*h
        return gt('inhoud',f'Een prisma is {h} cm hoog. Het grondvlak is een rechthoekige driehoek met rechthoekszijden van {a} en {b} cm. Bereken de inhoud.',I,f'Grondvlak: 0,5 × {a} × {b} = {nl(a*b/2)} cm². Inhoud: {nl(a*b/2)} × {h} = {nl(I)} cm³.',eenheid='cm³',rtti='T1',fouten=[[a*b*h,'Het grondvlak is een driehoek: neem de helft.']])
    s=R.randint(2,7); I=PI*s*s*h
    return gt('inhoud',f'Een cilinder heeft een straal van {s} cm en een hoogte van {h} cm. Bereken de inhoud. Rond af op één decimaal.',pr(I),f'π × {s} × {s} × {h} {ca(I,1)} cm³.',tol=max(0.05,I*0.0006),eenheid='cm³',rtti='T1',fouten=[[pr(I/3),'Je neemt alleen 1/3 bij een figuur met een top.']])
def ru_inhoud_top(R):
    h=R.randint(4,15)
    if R.random()<0.5:
        z=R.randint(3,9); I=z*z*h/3
        return gt('inhoud',f'Een piramide is {h} cm hoog. Het grondvlak is een vierkant van {z} bij {z} cm. Bereken de inhoud. Rond af op één decimaal.',pr(I),f'1/3 × {z} × {z} × {h} {ca(I,1)} cm³.',eenheid='cm³',rtti='T1',fouten=[[z*z*h,'Een piramide heeft een top: neem nog 1/3.']])
    s=R.randint(2,7); I=PI*s*s*h/3
    return gt('inhoud',f'Een kegel heeft een straal van {s} cm en een hoogte van {h} cm. Bereken de inhoud. Rond af op één decimaal.',pr(I),f'1/3 × π × {s} × {s} × {h} {ca(I,1)} cm³.',tol=max(0.05,I*0.0006),eenheid='cm³',rtti='T1',fouten=[[pr(3*I),'Een kegel heeft een top: neem nog 1/3.']])
def ru_inhoud_diameter(R):
    d,h=2*R.randint(2,6),R.randint(8,16); s=d//2; I=PI*s*s*h
    return gt('inhoud',f'Een glas heeft de vorm van een cilinder. De diameter is {d} cm en de hoogte is {h} cm. Hoeveel cm³ past erin? Rond af op één decimaal.',pr(I),f'De straal is {d} : 2 = {s} cm. π × {s} × {s} × {h} {ca(I,1)} cm³.',tol=max(0.05,I*0.0006),eenheid='cm³',rtti='T2',fouten=[[pr(4*I),'Je rekende met de diameter. Neem eerst de straal.']])

def op_boog(R):
    s,g=R.randint(3,12),R.choice([30,40,45,60,72,80,120,135,150,210,240,300]); a=g/360*2*PI*s
    return gt('sector',f'Een cirkelsector heeft een straal van {s} cm en een hoek van {g}°. Hoe lang is de cirkelboog? Rond af op één decimaal.',pr(a),f'{g} : 360 × π × {2*s} {ca(a,1)} cm.',eenheid='cm',rtti='T1',fouten=[[pr(2*PI*s),'Dat is de omtrek van de hele cirkel. Neem het deel.'],[pr(a/2),'De omtrek is π × diameter, niet π × straal.']])
def op_sector(R):
    s,g=R.randint(3,12),R.choice([30,40,45,60,72,80,120,135,150,210,240,300]); a=g/360*PI*s*s
    return gt('sector',f'Een cirkelsector heeft een straal van {s} cm en een hoek van {g}°. Bereken de oppervlakte. Rond af op één decimaal.',pr(a),f'{g} : 360 × π × {s} × {s} {ca(a,1)} cm².',tol=max(0.05,a*0.0006),eenheid='cm²',rtti='T1',fouten=[[pr(PI*s*s),'Dat is de oppervlakte van de hele cirkel. Neem het deel.']])
def op_sectorhoek(R):
    s,g=R.randint(6,15),R.choice([35,50,70,85,110,140,160,200]); b=pr(g/360*2*PI*s); a=b/(2*PI*s)*360
    return gt('sector',f'Een cirkelsector heeft een straal van {s} cm. De cirkelboog is {nl(b)} cm lang. Hoe groot is de hoek? Rond af op hele graden.',round(a),f'De omtrek is π × {2*s} {ca(2*PI*s,2)} cm. {nl(b)} : {nl(2*PI*s,2)} × 360 ≈ {round(a)}°.',tol=0.5,eenheid='°',rtti='T2',fouten=[[round(a*2),'Gebruik de diameter bij de omtrek, niet de straal.']])

# =============================== LETTERS, STATISTIEK, VERBANDEN, EENHEDEN ===============================
SUP = str.maketrans('0123456789-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻')
def mac(l, n): return l if n == 1 else l + str(n).translate(SUP)
def rl_delen(R):
    p = R.randint(6, 9); q = R.randint(2, 4); k = R.randint(3, 6); m = R.randint(2, 4)
    return mc('machtdeel', f'Herleid: {k*m}{mac("a", p)} : {m}{mac("a", q)}', [f'{k}{mac("a", p-q)}', f'{k*m-m}{mac("a", p-q)}', f'{k}{mac("a", p+q)}'], 0, f'Deel de getallen: {k*m} : {m} = {k}. Trek de exponenten af: {p} − {q} = {p-q}.')
def rl_nul(R):
    b = R.randint(2, 9); c = R.randint(2, 9)
    return gt('machtdeel', f'Bereken {b}⁰ + {c}.', 1+c, f'{b}⁰ = 1, dus 1 + {c} = {1+c}.', tol=0, fouten=[[c, 'Een macht met exponent 0 is 1, niet 0.'], [b+c, f'{b}⁰ is 1, niet {b}.']], rtti='R')
def rl_negatief(R):
    b, n = R.choice([(2, 1), (2, 2), (2, 3), (4, 1), (5, 1), (5, 2), (10, 1), (10, 2), (10, 3)])
    return gt('machtdeel', f'Schrijf {mac(str(b), -n)} als decimaal getal.' , b**-n, f'{mac(str(b), -n)} = 1 : {b**n} = {nl(b**-n)}.', tol=0, fouten=[[-(b**n), 'Een min in de exponent betekent delen. Het getal wordt niet negatief.']])
def rl_omschrijf(R):
    a = R.randint(2, 9); b = R.randint(2, 30); L, n = R.choice([('K', 'n'), ('P', 't'), ('B', 'a')])
    return mc('omschrijf', f'{L} = {a}{n} + {b}. Welke formule geeft {n}?', [f'{n} = ({L} − {b}) : {a}', f'{n} = {L} : {a} − {b}', f'{n} = ({L} + {b}) : {a}'], 0, f'Haal eerst {b} eraf: {L} − {b} = {a}{n}. Deel dan alles door {a}.')
def rl_vrij(R):
    c = R.randint(2, 5); a = c*R.randint(1, 4); b = c*R.randint(1, 6)
    k = '' if a == c else str(a//c)
    return mc('omschrijf', f'Schrijf {a}x + {c}y = {b} in de vorm y = …', [f'y = −{k}x + {b//c}', f'y = −{k}x + {b}', f'y = {k}x + {b//c}'], 0, f'Eerst {a}x naar de andere kant: {c}y = −{a}x + {b}. Deel elke term door {c}.')
def st_steelmaak(R):
    s = R.randint(2, 6); xs = [10*s+R.randint(0, 9) for _ in range(R.randint(2, 4))] + [10*(s+1)+R.randint(0, 9) for _ in range(3)]
    R.shuffle(xs); rij = sorted(x % 10 for x in xs if x//10 == s)
    return gt('steelmaak', f'Je maakt een steelbladdiagram van {", ".join(map(str, xs))}. De steel is het tiental. Hoeveel bladeren komen er achter steel {s}?', len(rij), f'Achter steel {s} staan de bladeren {" ".join(map(str, rij))}: dat zijn er {len(rij)}.', tol=0, rtti='R')
def st_steelrij(R):
    s = R.randint(2, 7); b = sorted(R.sample(range(10), 3)); d = R.choice(b); rij = sorted(b+[d]); xs = [10*s+x for x in rij]
    while xs == sorted(xs): R.shuffle(xs)
    j = lambda q: f'{s} | {" ".join(map(str, q))}'
    return mc('steelmaak', f'Waarnemingen: {", ".join(map(str, xs))}. Welke rij hoort in het steelbladdiagram?', [j(rij), j(b), j([x % 10 for x in xs])], 0, 'Zet de bladeren op volgorde. Een getal dat twee keer voorkomt, schrijf je twee keer op.')
def ve_wortel(R):
    a = R.choice([1.5, 2, 2.5, 3, 4]); w = R.randint(2, 9)
    return gt('wortel', f'v = {nl(a)}√h. Bereken v bij h = {w*w}.', a*w, f'√{w*w} = {w} en {nl(a)} · {w} = {nl(a*w)}.', fouten=[[a*w*w, 'Neem eerst de wortel van h.']])
def ve_wortel_terug(R):
    a = R.choice([1.5, 2, 2.5, 3, 4]); w = R.randint(2, 9)
    return gt('wortel', f'v = {nl(a)}√h. Bij welke h is v = {nl(a*w)}?', w*w, f'√h = {nl(a*w)} : {nl(a)} = {w}. Dan h = {w}² = {w*w}.', fouten=[[w, 'Dat is √h. Kwadrateer nog.']], rtti='T2')
def ee_opslag(R):
    n = R.choice([1.2, 2.5, 3.6, 4.8, 7.5]); e = [('GB', 'MB'), ('MB', 'kB'), ('TB', 'GB')]; g, k = R.choice(e)
    return gt('opslag', f'Hoeveel {k} is {nl(n)} {g}?', n*1000, f'1 {g} = 1000 {k}. {nl(n)} × 1000 = {nl(n*1000)}.', eenheid=k, fouten=[[n/1000, f'{k} is kleiner dan {g}. Je krijgt dus meer.']])
def ee_1024(R):
    n = R.randint(2, 8); g, k = R.choice([('GiB', 'MiB'), ('MiB', 'KiB')])
    return gt('opslag', f'Hoeveel {k} is {n} {g}?', n*1024, f'1 {g} = 1024 {k}. {n} × 1024 = {n*1024}.', tol=0, eenheid=k, fouten=[[n*1000, 'Met een i in de eenheid (GiB, MiB) reken je met 1024.']])
def ee_bits(R):
    m = 8*R.randint(2, 25)
    return gt('opslag', f'Een verbinding is {m} Mbit/s. Hoeveel MB/s is dat?', m/8, f'1 byte = 8 bit. {m} : 8 = {m//8} MB/s.', eenheid='MB/s', fouten=[[m*8, 'Een byte is groter dan een bit. Deel door 8.'], [m, 'Mbit en MB zijn niet hetzelfde.']])
def ee_download(R):
    s = R.randint(2, 12); t = 10*R.randint(3, 20); g = s*t
    return gt('opslag', f'Je downloadt een bestand van {nl(g/1000)} GB. De snelheid is {8*s} Mbit/s. Hoeveel seconden duurt dat?', t, f'{8*s} : 8 = {s} MB/s en {nl(g/1000)} GB = {g} MB. {g} : {s} = {t} seconden.', tol=0.5, eenheid='s', fouten=[[t/8, 'Reken Mbit eerst om naar MB: deel door 8.']], rtti='T2')

AANVUL = {
    'ruimtemeetkunde': dict(oms='Ruimtefiguren, tekenen op roosterpapier, uitslagen, aanzichten, perspectief, doorsneden, inhoud, coördinaten in de ruimte en hoogtelijnen.',
        lds=[('rooster', 'Je kunt een balk en piramide tekenen op roosterpapier.'),
             ('uitslag2', 'Je kunt de uitslag van een balk, prisma, piramide, cilinder en kegel herkennen en er lengtes in berekenen.'),
             ('doorsnede', 'Je kunt de vorm en de maten van een doorsnede bepalen.'),
             ('profiel', 'Je kunt bij hoogtelijnen het profiel van een landschap bepalen.'),
             ('inhoud', 'Je kunt de inhoud van een prisma, cilinder, piramide en kegel berekenen.')],
        fams=[ru_rooster, ru_net_naam, ru_net_lengte, ru_snede_vorm, ru_snede_evenwijdig, ru_snede_top, ru_profiel, ru_inhoud_recht, ru_inhoud_top, ru_inhoud_diameter]),
    'oppervlakte': dict(lds=[('sector', 'Je kunt de lengte van een cirkelboog en de oppervlakte van een cirkelsector berekenen.')], fams=[op_boog, op_sector, op_sectorhoek]),
    'statistiek': dict(lds=[('steelmaak', 'Je kunt een steelbladdiagram maken.')], fams=[st_steelmaak, st_steelrij]),
    'eenheden': dict(lds=[('opslag', 'Je kunt eenheden van digitale opslag en downloadsnelheid omrekenen.')], fams=[ee_opslag, ee_1024, ee_bits, ee_download]),
    'verbanden': dict(lds=[('wortel', 'Je kunt rekenen met een wortelverband.')], fams=[ve_wortel, ve_wortel_terug]),
}
