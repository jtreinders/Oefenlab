"""Vragenbank bij Vlakke figuren, onderdeel Hoeken bij lijnen (de bank Vlakke figuren zelf is een generator in JavaScript)."""
from banken import mc, gt

def vf_overstaand(R):
    a = R.randint(35, 80); v = R.choice(['over', 'naast'])
    if v == 'over': return gt('snijden', f'Twee lijnen snijden elkaar. Eén hoek is {a}°. Hoe groot is de overstaande hoek?', a, f'Overstaande hoeken zijn even groot: {a}°.', eenheid='°', fouten=[[180-a, 'Dat is de hoek ernaast.']], rtti='R')
    return gt('snijden', f'Twee lijnen snijden elkaar. Eén hoek is {a}°. Hoe groot is de hoek ernaast?', 180-a, f'Samen zijn ze een gestrekte hoek: 180 − {a} = {180-a}°.', eenheid='°', fouten=[[a, 'Dat is de overstaande hoek.']])
def vf_fz(R):
    a = R.randint(35, 80); s = R.choice(['F', 'Z'])
    return gt('lijnen', f'Twee evenwijdige lijnen worden gesneden door een derde lijn. Hoek P is {a}°. Hoek P en hoek Q zijn {s}-hoeken. Hoek R ligt naast hoek Q op een rechte lijn. Hoe groot is hoek R?', 180-a,
              f'{s}-hoeken zijn even groot, dus hoek Q = {a}°. Hoek R = 180 − {a} = {180-a}°.', eenheid='°', fouten=[[a, 'Dat is hoek Q.']], rtti='T1')
def vf_soort(R):
    k = R.choice([('ze liggen tegenover elkaar bij hetzelfde snijpunt', 0), ('ze liggen op dezelfde plek, elk bij een ander snijpunt', 1), ('ze liggen tussen de evenwijdige lijnen, elk aan een andere kant van de snijlijn, bij een ander snijpunt', 2)])
    return mc('lijnen', f'Van twee hoeken weet je: {k[0]}. Hoe heten ze?', ['overstaande hoeken', 'F-hoeken', 'Z-hoeken'], k[1], 'Overstaand: bij hetzelfde snijpunt. F: op dezelfde plek. Z: aan weerskanten van de snijlijn.', 'R')
def vf_combi(R):
    a, b = R.randint(40, 75), R.randint(40, 75); c = 180-a-b
    return gt('combineren', f'In driehoek ABC is ∠A = {a}°. Lijnstuk DE is evenwijdig aan AB. D ligt op AC en E ligt op BC. ∠DEC = {b}°. Bereken ∠C.', c, f'∠DEC en ∠B zijn F-hoeken, dus ∠B = {b}°. ∠C = 180 − {a} − {b} = {c}°.', eenheid='°', rtti='T2')
def vf_evenwijdig(R):
    a = R.randint(40, 80); gelijk = R.random() < 0.5; b = a if gelijk else a + R.choice([-4, -3, 3, 4])
    return mc('lijnen', f'Een lijn snijdt de lijnen k en m. Twee Z-hoeken zijn {a}° en {b}°. Zijn k en m evenwijdig?', ['ja', 'nee'], 0 if gelijk else 1, 'Zijn de Z-hoeken even groot, dan zijn de lijnen evenwijdig. Anders niet.', 'T1')

BANK = dict(
    bid='hoeken-bij-lijnen', titel='Hoeken bij lijnen', pad='../wiskunde/vlakke-figuren/hoeken-lijnen.html', naam='Hoeken bij lijnen', oefen='',
    jaren=[1, 2, 3], niveaus=['vmbo-gt', 'havo'], doelgroep='onderbouw',
    oms='Overstaande hoeken, gestrekte hoeken, F-hoeken en Z-hoeken, ook samen met de hoekensom van een driehoek.',
    lds=[('snijden', 'Je kunt hoeken berekenen bij twee snijdende lijnen.'),
         ('lijnen', 'Je kunt F-hoeken en Z-hoeken herkennen en gebruiken bij evenwijdige lijnen.'),
         ('combineren', 'Je kunt hoeken bij lijnen combineren met de hoekensom van een driehoek.')],
    fams=[vf_overstaand, vf_soort, vf_fz, vf_evenwijdig, vf_combi])
