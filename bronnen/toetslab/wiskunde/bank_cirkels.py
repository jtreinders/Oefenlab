"""Oefentoets bij Cirkels en bewijzen. Elke familie is een generator; varianten.py maakt de versies."""
import math
from banken import mc, gt, jo
from varianten import nl, nd, ca, r

def a1(x): return r(x, 1)
def ch(R, *o): return R.choice(o)

def cb_omtrek(R):
    m = 2*R.randint(20, 80)
    return gt('helft', f'A, B en P liggen op een cirkel met middelpunt M. P ligt buiten boog AB. ∠AMB = {m}°. Bereken ∠APB.', m//2, f'De omtrekshoek is de helft van de middelpuntshoek: {m}° : 2 = {m//2}°.', eenheid='°', fouten=[[2*m, 'De omtrekshoek is de kleine hoek. Neem de helft.'], [180-m, 'Deze hoeken zijn samen geen 180°.']])
def cb_midden(R):
    o = R.randint(20, 80)
    return gt('helft', f'A, B en P liggen op een cirkel met middelpunt M. ∠APB = {o}°. Bereken ∠AMB.', 2*o, f'De middelpuntshoek is het dubbele: 2 · {o}° = {2*o}°.', eenheid='°', fouten=[[a1(o/2), 'De middelpuntshoek is de grote hoek. Neem het dubbele.']])
def cb_deel(R):
    n = ch(R, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20)
    return gt('helft', f'Boog AB is 1/{n} deel van een cirkel. P ligt op de rest van de cirkel. Bereken ∠APB.', 180/n, f'De middelpuntshoek is 360° : {n} = {nl(360/n)}°. De omtrekshoek is de helft: {nl(180/n)}°.', eenheid='°', rtti='T2', fouten=[[360/n, 'Dit is de middelpuntshoek. Neem de helft.']])

def cb_zelfde(R):
    o = R.randint(25, 80)
    return gt('boog', f'P en Q liggen op een cirkel aan dezelfde kant van koorde AB. ∠APB = {o}°. Bereken ∠AQB.', o, f'Omtrekshoeken op dezelfde boog zijn even groot: {o}°.', eenheid='°', fouten=[[180-o, 'Samen 180° geldt alleen als P en Q aan verschillende kanten liggen.'], [2*o, 'Q ligt op de cirkel, niet in het middelpunt.']])
def cb_ander(R):
    o = R.randint(25, 80)
    return gt('boog', f'P en Q liggen op een cirkel, elk aan een andere kant van koorde AB. ∠APB = {o}°. Bereken ∠AQB.', 180-o, f'De hoeken staan op twee bogen die samen de cirkel vormen. Dus ∠AQB = 180° − {o}° = {180-o}°.', eenheid='°', rtti='T2', fouten=[[o, 'Ze liggen aan verschillende kanten. De hoeken zijn dan samen 180°.']])
def cb_schuif(R):
    o = R.randint(30, 70)
    return mc('boog', f'P loopt over een cirkel van A naar B, over de grote boog. In het begin is ∠APB = {o}°. Wat gebeurt er met de hoek?', ['hij wordt groter', 'hij blijft gelijk', 'hij wordt kleiner'], 1, f'De hoek staat steeds op dezelfde boog AB. Hij blijft {o}°.', 'R')

def cb_thales(R):
    a = R.randint(12, 78)
    return gt('thales', f'AB is een middellijn van een cirkel. P ligt op de cirkel. ∠PAB = {a}°. Bereken ∠PBA.', 90-a, f'∠APB = 90° (Thales). Dus ∠PBA = 180° − 90° − {a}° = {90-a}°.', eenheid='°', fouten=[[180-a, 'Trek ook de rechte hoek bij P eraf.']])
def cb_straal(R):
    x, y, z = ch(R, (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (12, 16, 20), (7, 24, 25), (10, 24, 26), (20, 21, 29), (15, 20, 25), (12, 35, 37))
    return gt('thales', f'P ligt op een cirkel met middellijn AB. PA = {x} en PB = {y}. Hoe lang is de straal?', z/2, f'∠APB = 90°. AB = √({x}² + {y}²) = {z}. De straal is {z} : 2 = {nl(z/2)}.', rtti='T2', fouten=[[z, 'Dit is de middellijn. Neem de helft.']])
def cb_thales_om(R):
    d = 2*R.randint(3, 15)
    return mc('thales', f'Driehoek ABC heeft een rechte hoek bij C. AB = {d}. Waar ligt het middelpunt van de cirkel door A, B en C?', ['in hoekpunt C', 'in het midden van AC', 'in het midden van AB'], 2, f'Bij een rechte hoek in C is AB de middellijn. Het middelpunt is het midden van AB. De straal is {d//2}.', 'R')

def cb_koorden(R):
    a, b = R.randint(60, 120), R.randint(60, 120)
    if a == b or a+b == 180: b += 1
    i = R.randrange(2); x = 180-[a, b][i]
    return gt('koorden', f'ABCD is een koordenvierhoek. ∠A = {a}° en ∠B = {b}°. Bereken ∠{"CD"[i]}.', x, f'∠{"CD"[i]} ligt tegenover ∠{"AB"[i]}. Samen zijn ze 180°: 180° − {[a, b][i]}° = {x}°.', eenheid='°', fouten=[[180-[b, a][i], 'Neem de hoek ertegenover, niet die ernaast.']])
def cb_welniet(R):
    wel = R.random() < .5; a, b = R.randint(65, 115), R.randint(65, 115); c = 180-a if wel else 180-a+ch(R, -12, -8, 8, 12)
    return mc('koorden', f'In vierhoek KLMN is ∠K = {a}°, ∠L = {b}° en ∠M = {c}°. Past er een cirkel door de vier hoekpunten?', ['ja', 'nee'], 0 if wel else 1, f'∠K + ∠M = {a+c}°. {"Samen 180°, dus er past een cirkel." if wel else "Dat is geen 180°, dus er past geen cirkel."}')
def cb_altijd(R):
    k, n = ch(R, 'rechthoek', 'vierkant'), ch(R, 'parallellogram', 'ruit', 'vierhoek'); a = R.randint(70, 110)
    return jo('koorden', 'Juist of onjuist?', [[f'Een {k} is altijd een koordenvierhoek.', True], [f'Een {n} is altijd een koordenvierhoek.', False], [f'Is een hoek van een koordenvierhoek {a}°, dan is de hoek ertegenover {180-a}°.', True]], 'Bij een koordenvierhoek zijn overstaande hoeken samen 180°. Bij een scheef parallellogram of een scheve ruit zijn overstaande hoeken gelijk, maar geen 90°.')

def cb_gelijkbenig(R):
    a = R.randint(15, 70)
    return gt('straal', f'A en B liggen op een cirkel met middelpunt M. ∠MAB = {a}°. Bereken ∠AMB.', 180-2*a, f'MA = MB, dus ∠MBA is ook {a}°. ∠AMB = 180° − 2 · {a}° = {180-2*a}°.', eenheid='°', fouten=[[180-a, 'Trek ook de hoek bij B eraf.'], [2*a, 'Dit zijn de twee basishoeken samen. Trek ze af van 180°.']])
def cb_raaklijn(R):
    o = R.randint(20, 75)
    return gt('straal', f'Lijn k raakt een cirkel met middelpunt M in punt A. AB is een koorde. De hoek tussen k en AB is {o}°. Bereken ∠MAB.', 90-o, f'MA staat loodrecht op k. Dus ∠MAB = 90° − {o}° = {90-o}°.', eenheid='°', fouten=[[180-o, 'Raaklijn en straal maken een hoek van 90°, niet 180°.']])
def cb_raaklengte(R):
    x, y, z = ch(R, (3, 4, 5), (5, 12, 13), (8, 15, 17), (6, 8, 10), (7, 24, 25), (9, 12, 15), (20, 21, 29), (9, 40, 41))
    return gt('straal', f'Vanuit punt P trek je een raaklijn aan een cirkel. A is het raakpunt. De straal is {x} en MP = {z}. Bereken PA.', y, f'∠MAP = 90°. Dus PA = √({z}² − {x}²) = {y}.', rtti='T2', fouten=[[a1(math.hypot(x, z)), 'MP is de schuine zijde. Trek de kwadraten van elkaar af.']])

def cb_kenmerk(R):
    q, i, u = ch(R, ('AB = KL, BC = LM en AC = KM', 0, 'Drie zijden: ZZZ.'), ('AB = KL, ∠B = ∠L en BC = LM', 1, 'De hoek ligt tussen de twee zijden: ZHZ.'), ('∠A = ∠K, AB = KL en ∠B = ∠L', 2, 'De zijde ligt tussen de twee hoeken: HZH.'), ('∠C = ∠M, BC = LM en AC = KM', 1, 'De hoek ligt tussen de twee zijden: ZHZ.'),
                 ('∠A = ∠K, ∠B = ∠L en ∠C = ∠M', 3, 'Met alleen hoeken weet je de grootte niet.'), ('AC = KM, ∠A = ∠K en ∠C = ∠M', 2, 'De zijde ligt tussen de twee hoeken: HZH.'))
    return mc('congruent', f'Je weet: {q}. Zijn driehoek ABC en driehoek KLM zeker congruent?', ['ja, ZZZ', 'ja, ZHZ', 'ja, HZH', 'nee, niet zeker'], i, u)
def cb_welke(R):
    p, q = ch(R, ('ABC', 'KLM'), ('PQR', 'DEF'), ('ABC', 'RST')); i = R.randrange(3); j, k = [x for x in range(3) if x != i]
    op = [q[1]+q[2], q[0]+q[2], q[0]+q[1]]
    return mc('congruent', f'Driehoek {p} en driehoek {q} zijn congruent. De hoekpunten staan in de goede volgorde. Welke zijde is even lang als {p[j]}{p[k]}?', op, i, f'{p[j]} hoort bij {q[j]} en {p[k]} bij {q[k]}. Dus {p[j]}{p[k]} = {q[j]}{q[k]}.')
def cb_zzh(R):
    return jo('congruent', 'Juist of onjuist?', ch(R, [['Congruente driehoeken zijn altijd ook gelijkvormig.', True], ['Gelijkvormige driehoeken zijn altijd ook congruent.', False], ['Een driehoek die je omklapt, blijft congruent.', True]], [['Twee rechthoekige driehoeken met een even lange schuine zijde zijn altijd congruent.', False], ['Met drie gelijke zijden zijn twee driehoeken altijd congruent.', True], ['Congruente driehoeken hebben dezelfde oppervlakte.', True]], [['ZZH is altijd genoeg voor congruentie.', False], ['Bij ZHZ ligt de hoek tussen de twee zijden.', True], ['Draaien verandert de grootte van een driehoek niet.', True]]),
              'Congruent is dezelfde vorm en dezelfde grootte. Bij gelijkvormig is alleen de vorm gelijk.')

def cb_reden(R):
    q, op, i, u = ch(R, ('A en B liggen op een cirkel met middelpunt M. Waarom is MA = MB?', ['het zijn stralen', 'driehoek MAB is gelijkzijdig', 'stelling van Thales'], 0, 'Alle stralen van een cirkel zijn even lang.'),
        ('AB is een middellijn en P ligt op de cirkel. Waarom is ∠APB = 90°?', ['raaklijn en straal', 'stelling van Thales', 'stelling van Pythagoras'], 1, 'Een omtrekshoek op een middellijn is recht. Dat is de stelling van Thales.'),
        ('Lijn k raakt een cirkel in A. Waarom staat MA loodrecht op k?', ['stelling van Thales', 'hoogtelijn', 'raaklijn en straal'], 2, 'Een raaklijn staat loodrecht op de straal naar het raakpunt.'),
        ('A, B, C en D liggen in deze volgorde op een cirkel. Waarom is ∠B + ∠D = 180°?', ['koordenvierhoek', 'Z-hoeken', 'overstaande hoeken bij snijdende lijnen'], 0, 'In een koordenvierhoek zijn overstaande hoeken samen 180°.'),
        ('In driehoek ABC is AC = BC. Waarom is ∠A = ∠B?', ['Z-hoeken', 'basishoeken van een gelijkbenige driehoek', 'hoekensom'], 1, 'Bij twee gelijke zijden zijn de hoeken ertegenover ook gelijk.'))
    return mc('reden', q, op, i, u, 'R')
def cb_reden2(R):
    q, op, i, u = ch(R, ('Je wilt bewijzen dat twee zijden even lang zijn. Wat helpt vaak?', ['de zijden nameten', 'twee congruente driehoeken zoeken', 'de tekening groter maken'], 1, 'In congruente driehoeken zijn alle bijbehorende zijden gelijk.'),
        ('Je moet bewijzen dat een hoek op de cirkel recht is. Wat zoek je?', ['een middellijn', 'een raaklijn', 'een parallellogram'], 0, 'Een omtrekshoek op een middellijn is recht.'),
        ('Je moet bewijzen dat ABCD een koordenvierhoek is. Wat is genoeg?', ['∠A = ∠C', '∠A + ∠B = 180°', '∠A + ∠C = 180°'], 2, 'Overstaande hoeken moeten samen 180° zijn.'),
        ('In een cirkel wil je gelijke hoeken vinden. Welke hulplijn trek je vaak?', ['een straal naar een punt op de cirkel', 'een lijn buiten de cirkel', 'een tweede cirkel'], 0, 'Met stralen krijg je gelijkbenige driehoeken, dus gelijke hoeken.'))
    return mc('reden', q, op, i, u, 'R')
def cb_hulp(R):
    a = R.randint(20, 40); b = R.randint(45, 65)
    return gt('reden', f'P ligt op een cirkel met middelpunt M en middellijn AB. ∠MPA = {a}°. Hoe groot is ∠MPB?', 90-a, f'∠APB = 90° (Thales). M ligt op AB. Dus ∠MPB = 90° − {a}° = {90-a}°.', eenheid='°', rtti='T2', fouten=[[a, 'MP hoeft hoek P niet doormidden te delen.']])

def cb_volgorde(R):
    q, op, i, u = ch(R, ('Te bewijzen: PA = PB voor twee raaklijnen uit P. Je weet al dat ∠MAP = ∠MBP = 90°, MA = MB en MP = MP. Wat is de volgende stap?', ['de driehoeken MAP en MBP zijn congruent (ZZR)', 'PA = PB, want het zijn raaklijnen', '∠APB = 90°'], 0, 'Eerst volgt de congruentie. Daarna pas PA = PB.'),
        ('Te bewijzen: ∠APB = 90° bij middellijn AB. Je weet al dat MA = MP = MB. Wat is de volgende stap?', ['∠APB = 90° (Thales)', '∠MPA = ∠MAP en ∠MPB = ∠MBP', 'PA = PB'], 1, 'Gelijke stralen geven gelijkbenige driehoeken. Thales is juist wat je moet bewijzen.'),
        ('Te bewijzen: in een parallellogram ABCD is AS = CS. Je weet al dat AB = CD, met Z-hoeken bij A en C en bij B en D. Wat is de volgende stap?', ['AS = CS, want S ligt in het midden', 'driehoek ABS en driehoek CDS zijn congruent (ZZZ)', 'driehoek ABS en driehoek CDS zijn congruent (HZH)'], 2, 'Je kent één zijde met de twee hoeken eraan: HZH.'))
    return mc('bewijs', q, op, i, u, 'T2')
def cb_fout(R):
    q, op, i, u = ch(R, ('Sam meet in vijf tekeningen dat een hoek 90° is. Sam zegt: dus het is altijd 90°. Wat klopt?', ['Dit is een goed bewijs.', 'Dit is geen bewijs, want er zijn oneindig veel andere gevallen.', 'Dit is een bewijs als Sam tien keer meet.'], 1, 'Voorbeelden kunnen een vermoeden geven. Een bewijs geldt voor alle gevallen.'),
        ('Noor moet bewijzen dat N het midden van AB is. De eerste zin is: N is het midden, dus AN = BN. Wat is er mis?', ['Noor gebruikt wat nog bewezen moet worden.', 'Er is niets mis.', 'AN en BN zijn geen zijden.'], 0, 'Dit heet een cirkelredenering.'),
        ('Wat maakt een stap in een bewijs geldig?', ['de tekening ziet er zo uit', 'er staat een getal in', 'er is een reden: een gegeven, een stelling of een vorige stap'], 2, 'Elke stap heeft een reden nodig.'))
    return mc('bewijs', q, op, i, u, 'R')
def cb_begin(R):
    return jo('bewijs', 'Juist of onjuist?', ch(R, [['Je begint een bewijs met wat gegeven is.', True], ['Je mag een bewezen stelling gebruiken als reden.', True], ['Een nette tekening is genoeg als bewijs.', False]], [['De conclusie staat aan het eind van het bewijs.', True], ['Je mag gebruiken wat je nog moet bewijzen.', False], ['Eén tegenvoorbeeld laat zien dat een bewering niet altijd klopt.', True]], [['Een bewijs geldt voor alle gevallen.', True], ['Elke stap heeft een reden nodig.', True], ['Meten met een geodriehoek is een bewijs.', False]]),
              'Een bewijs begint bij de gegevens. Elke stap heeft een reden. De conclusie komt aan het eind.')

BANK = dict(
    bid='cirkels-bewijzen', titel='Cirkels en bewijzen', pad='../wiskunde/cirkels-bewijzen.html', naam='Cirkels en bewijzen', oefen='?tab=oefen',
    jaren=[4, 5, 6], niveaus=['vwo'], doelgroep='vwo bovenbouw',
    oms='Hoeken in een cirkel, congruente driehoeken en het opbouwen van een bewijs.',
    lds=[('helft', 'Je kunt rekenen met een middelpuntshoek en een omtrekshoek.'), ('boog', 'Je kunt omtrekshoeken bij dezelfde koorde vergelijken.'), ('thales', 'Je kunt de stelling van Thales gebruiken.'), ('koorden', 'Je kunt hoeken in een koordenvierhoek berekenen.'),
         ('straal', 'Je kunt stralen en raaklijnen gebruiken in een berekening.'), ('congruent', 'Je kunt beslissen of twee driehoeken congruent zijn.'), ('reden', 'Je kunt bij een stap de goede reden geven.'), ('bewijs', 'Je weet hoe je een bewijs opbouwt.')],
    fams=[cb_omtrek, cb_midden, cb_deel, cb_zelfde, cb_ander, cb_schuif, cb_thales, cb_straal, cb_thales_om, cb_koorden, cb_welniet, cb_altijd, cb_gelijkbenig, cb_raaklijn, cb_raaklengte, cb_kenmerk, cb_welke, cb_zzh, cb_reden, cb_reden2, cb_hulp, cb_volgorde, cb_fout, cb_begin])
