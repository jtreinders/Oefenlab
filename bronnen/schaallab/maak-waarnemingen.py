"""Verwerk gecontroleerde bronbeelden tot lokale WebP's en bouw het bewijsregister."""
import concurrent.futures
import hashlib
import io
import json
from pathlib import Path
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[2] / 'site/natuurkunde/schaallab'
DEST = ROOT / 'assets' / 'aanvullende-waarnemingen'
NASA = 'https://science.nasa.gov/photojournal/'
NASA_ASSETS = 'https://assets.science.nasa.gov/dynamicimage/assets/science/psd/'
NASA_LICENSE = 'https://www.nasa.gov/nasa-brand-center/images-and-media/'
CC_BY = 'https://creativecommons.org/licenses/by/4.0/'
DAMIT = 'https://damit.cuni.cz/projects/damit/'
GALILEO = NASA_ASSETS+'photojournal/pia/pia01/pia01624/PIA01624.jpg'
LIMITED = 'waarneming met beperkte resolutie'
MODEL = 'model/diagram'
OBS = [
    ('maan-514', LIMITED, 'NASA/JPL/Cornell University', 'Two Galileo Views of Thebe', NASA+'two-galileo-views-of-thebe/',
     NASA_ASSETS+'photojournal/pia/pia01/pia01075/PIA01075.jpg', NASA_LICENSE, None,
     'Twee opnamen van Thebe door Galileo, in verschillende belichting.',
     'De donkere krater op de opname links is een echt waargenomen detail. De foto’s zijn niet scherp genoeg voor fijne oppervlaktestructuren.'),
    ('maan-515', LIMITED, 'NASA/JPL/Cornell University', 'Shapes of the Small Inner Satellites of Jupiter', NASA+'shapes-of-the-small-inner-satellites-of-jupiter/',
     GALILEO, NASA_LICENSE, (845,87,1044,268),
     'Adrastea in een opname van Galileo: een klein helder vlekje.',
     'Galileo heeft de vorm van Adrastea nauwelijks kunnen onderscheiden. De uitsnede toont geen nieuwe details.'),
    ('maan-516', LIMITED, 'NASA/JPL/Cornell University', 'Shapes of the Small Inner Satellites of Jupiter', NASA+'shapes-of-the-small-inner-satellites-of-jupiter/',
     GALILEO, NASA_LICENSE, (1044,87,1280,268),
     'Metis als een klein, langwerpig beeldje op een Galileo-opname.',
     'Deze waarneming heeft weinig pixels. Het oppervlak is hier niet scherp genoeg voor een gedetailleerd beeld.'),
    ('maan-802', LIMITED, 'NASA/JPL', 'Nereid (PIA00054)', NASA+'nereid/',
     NASA_ASSETS+'photojournal/pia/pia00/pia00054/PIA00054.jpg', NASA_LICENSE, (29,29,170,170),
     'Het vage schijfje van Nereid, gefotografeerd door Voyager 2.',
     'De grijze vlek is het waargenomen licht. Vorm en oppervlak zijn vrijwel niet zichtbaar.'),
    ('maan-807', 'ruimtefoto', 'NASA/JPL', 'Larissa: two views', 'https://science.nasa.gov/neptune/moons/larissa/',
     NASA_ASSETS+'solar/2023/07/Larissa_732X520.jpg', NASA_LICENSE, (76,68,665,459),
     'Twee beelden van de onregelmatige Neptunusmaan Larissa, door Voyager 2.',
     'De twee kanten zijn vanuit verschillende kijkrichtingen te zien.'),
    ('sb-10199', 'artistieke impressie', 'ESO/L. Calçada/Nick Risinger (skysurvey.org)', 'Artist’s impression of the rings around Chariklo', 'https://www.eso.org/public/images/eso1410a/',
     'https://cdn.eso.org/images/screen/eso1410a.jpg', CC_BY, None,
     'Artistieke voorstelling dicht bij het oppervlak van Chariklo, met de smalle ringen op de achtergrond.',
     'De ringen zijn waargenomen via een sterbedekking; het getoonde oppervlak is een artistieke interpretatie.'),
    ('proxima', 'ruimtefoto', 'ESA/Hubble & NASA', 'New shot of Proxima Centauri, our nearest neighbour', 'https://esahubble.org/images/potw1343a/',
     'https://cdn.esahubble.org/archives/images/screen/potw1343a.jpg', CC_BY, None,
     'Hubble-opname van Proxima Centauri, als helder punt in het midden.',
     'De gloed en stralen laten geen oppervlak zien. Zelfs Hubble ziet deze nabije ster hier als lichtpunt.'),
    ('sb-65', MODEL, 'DAMIT / Viikinkoski et al. (2017)', '3D-vormmodel 1843 van Cybele', DAMIT+'asteroid_models/view/1843',
     DAMIT+'stored_files/open/3074/shape.png', CC_BY, None,
     'Cybele vanuit meerdere richtingen, naar een model dat uit waarnemingen is afgeleid.',
     'Het model toont vorm, geen foto of zekere oppervlaktestructuur. De apart vermelde catalogusmaat is uit een andere bron afgeleid.'),
    ('sb-121', MODEL, 'DAMIT / Viikinkoski et al. (2017) en P. Descamps et al. (2009)', '3D-vormmodel 156 van Hermione', DAMIT+'asteroid_models/view/156',
     DAMIT+'stored_files/open/377/shape.png', CC_BY, None,
     'Hermione vanuit meerdere richtingen, naar een model dat uit waarnemingen is afgeleid.',
     'Het model toont vorm, geen foto of zekere oppervlaktestructuur.'),
    ('sb-94', MODEL, 'DAMIT / Hanuš et al. (2017)', '3D-vormmodel 1830 van Aurora', DAMIT+'asteroid_models/view/1830',
     DAMIT+'stored_files/open/1073/shape.png', CC_BY, None,
     'Aurora vanuit meerdere richtingen, naar een model dat uit waarnemingen is afgeleid.',
     'De vlakken laten de modelvorm zien; ze zijn geen vervanging voor een gedetailleerde opname.'),
]


def maak(regel):
    id_, soort, maker, titel, bron, origineel, licentie, crop, alt, aandacht = regel
    request = urllib.request.Request(origineel, headers={'User-Agent':'Oefenlab-onderwijsbeelden/1.0'})
    with urllib.request.urlopen(request,timeout=22) as response:
        im = Image.open(io.BytesIO(response.read())).convert('RGB')
    if crop:
        assert crop[2] <= im.width and crop[3] <= im.height, (id_,im.size,crop)
        im = im.crop(crop)
    im.thumbnail((1200,1000),Image.Resampling.LANCZOS)
    path=DEST/(id_+'.webp')
    im.save(path,format='WEBP',quality=84,method=6)
    return id_, dict(type=soort,maker=maker,titel_bron=titel,bron=bron,origineel=origineel,
        licentie='NASA-media · hergebruik volgens NASA-richtlijnen' if licentie==NASA_LICENSE else 'CC BY 4.0',
        licentie_url=licentie,bestand=path.relative_to(ROOT).as_posix(),breedte=im.width,hoogte=im.height,
        alt=alt,aandachtspunt=aandacht,bewerking=('Uitgesneden en opgeslagen als WebP.' if crop else 'Verkleind indien nodig en opgeslagen als WebP.'),
        sha256=hashlib.sha256(path.read_bytes()).hexdigest())


if __name__ == '__main__':
    DEST.mkdir(parents=True,exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(8) as executor:
        data=dict(executor.map(maak,OBS))
    regels=',\n'.join('  '+json.dumps(k)+': '+json.dumps(v,ensure_ascii=False,separators=(',',':')) for k,v in data.items())
    (ROOT/'waarnemingen.js').write_text('// Gegenereerd met bronnen/schaallab/maak-waarnemingen.py; met bron, licentie en oorspronkelijke afbeelding.\nexport const nieuweWaarnemingen = {\n'+regels+'\n};\n',encoding='utf-8')
    print(f'{len(data)} waarnemingen, vormmodellen en artistieke impressies verwerkt.')
