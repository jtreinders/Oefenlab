"""Handmatig gekozen lijsten en Nederlandse namen voor Topografie.

Alles wat hier staat is met de hand gecontroleerd. De keuze van de lijsten is eigen werk
(meestal op inwonertal of oppervlakte uit de brondata), niet overgenomen uit een lesmethode of atlas.
Twijfel over een naam of feit: dan staat het er niet in.
"""

# ---------- Nederland ----------
# Provincie (naam in PDOK) -> hoofdstad (gemeentenaam in CBS).
PROVINCIES = {
    'Groningen': 'Groningen', 'Fryslân': 'Leeuwarden', 'Drenthe': 'Assen', 'Overijssel': 'Zwolle',
    'Flevoland': 'Lelystad', 'Gelderland': 'Arnhem', 'Utrecht': 'Utrecht', 'Noord-Holland': 'Haarlem',
    'Zuid-Holland': "'s-Gravenhage", 'Zeeland': 'Middelburg (Z.)', 'Noord-Brabant': "'s-Hertogenbosch",
    'Limburg': 'Maastricht',
}
PROVINCIE_ALIAS = {'Fryslân': ['Friesland']}
PROVINCIE_MENU = {'Fryslân': 'Fryslân (Friesland)'}

# Grote steden: de 25 grootste gemeenten op 1 januari 2024 (CBS), zonder gemeenten die naar
# een streek heten en niet één stad zijn (Haarlemmermeer, Zaanstad, Westland).
NIET_EEN_STAD = {'Haarlemmermeer', 'Zaanstad', 'Westland'}
AANTAL_STEDEN = 25
STAD_NAAM = {"'s-Gravenhage": 'Den Haag', 'Middelburg (Z.)': 'Middelburg'}
STAD_ALIAS = {"'s-Gravenhage": ["'s-Gravenhage", 'Den Haag'], "'s-Hertogenbosch": ['Den Bosch']}


def nl_stad_gemeenten(gemeenten):
    """Gemeentenamen waarvan de app de ligging van de stad nodig heeft (grote steden + provinciehoofdsteden)."""
    land = [f['properties'] for f in gemeenten if f['properties'].get('water') == 'NEE']
    land.sort(key=lambda p: -(p.get('aantal_inwoners') or 0))
    steden = [p['gemeentenaam'] for p in land if p['gemeentenaam'] not in NIET_EEN_STAD][:AANTAL_STEDEN]
    return steden + [h for h in PROVINCIES.values() if h not in steden]


# Wateren in Nederland. Vlak uit CBS (water van gemeenten) via een punt dat er zeker in ligt,
# of uit Natural Earth (marine polys) via de Engelse naam.
NL_WATEREN_CBS = {  # naam: punt (lengte, breedte) midden in het water
    'IJsselmeer': (5.30, 52.80),
    'Markermeer': (5.25, 52.52),
    'Oosterschelde': (3.95, 51.58),
    'Westerschelde': (4.05, 51.40),
    'Grevelingen': (3.98, 51.74),
    'Haringvliet': (4.20, 51.78),
}
NL_WATEREN_NE = {'Waddenzee': 'Waddenzee', 'Noordzee': 'North Sea'}

# Waddeneilanden: elk eiland is ook een eigen gemeente in CBS.
WADDENEILANDEN = ['Texel', 'Vlieland', 'Terschelling', 'Ameland', 'Schiermonnikoog']

# Rivieren en kanalen in Nederland: hartlijnen uit het Nationaal Wegenbestand Vaarwegen (Rijkswaterstaat, veld vwg_naam).
# De Maas loopt hier door via de Bergsche Maas. De Nieuwe Waterweg is hier met Het Scheur en de Maasmond erbij,
# zoals de naam in het dagelijks leven wordt gebruikt.
NL_RIVIEREN = {
    'Rijn': ['Boven-Rijn', 'Bijlandsch Kanaal, Boven-Rijn'],  # in Duitsland aangevuld met Natural Earth
    'Waal': ['Waal'],
    'Nederrijn': ['Neder-Rijn', 'Neder-Rijn, Geldersche IJssel, Keteldiep en Ketelmeer',
                  'Benedenstrooms Stuwkanaal te Amerongen, Neder-Rijn', 'Bovenstrooms Stuwkanaal te Amerongen, Neder-Rijn',
                  'Benedenstrooms Stuwkanaal te Driel, Neder-Rijn', 'Bovenstrooms Stuwkanaal te Driel, Neder-Rijn'],
    'Lek': ['Lek', 'Benedenstrooms Stuwkanaal te Hagestein, Lek', 'Bovenstrooms Stuwkanaal te Hagestein, Lek'],
    'IJssel': ['Geldersche IJssel'],
    'Maas': ['Maas', 'Bergsche Maas'],
    'Schelde': None,  # alleen in Natural Earth
    'Amsterdam-Rijnkanaal': ['Amsterdam-Rijnkanaal', 'Afgesloten-IJ, Amsterdam-Rijnkanaal'],
    'Noordzeekanaal': ['Noordzeekanaal'],
    'Nieuwe Waterweg': ['Nieuwe Waterweg', 'Het Scheur', 'Maasmond'],
}
NL_WATER_FEIT = {
    'Amsterdam-Rijnkanaal': 'Kanaal van Amsterdam naar de Waal bij Tiel.',
    'Noordzeekanaal': 'Kanaal van Amsterdam naar de Noordzee bij IJmuiden.',
    'Nieuwe Waterweg': 'Gegraven vaarweg van Rotterdam naar de Noordzee.',
}
NL_WATER_ALIAS = {'Nederrijn': ['Neder-Rijn'], 'Amsterdam-Rijnkanaal': ['Amsterdam Rijnkanaal']}

# Basislijst topografie (Cito en KNAG, zie H. Notté (red.), Aardrijkskunde voor de basisschool, 2008): plaatsen per provincie.
BASIS_PLAATSEN = {
    'Groningen': ['Delfzijl', 'Groningen', 'Veendam'],
    'Fryslân': ['Drachten', 'Heerenveen', 'Leeuwarden', 'Sneek'],
    'Drenthe': ['Assen', 'Emmen', 'Hoogeveen', 'Meppel'],
    'Overijssel': ['Almelo', 'Deventer', 'Enschede', 'Hengelo', 'Kampen', 'Zwolle'],
    'Flevoland': ['Almere', 'Emmeloord', 'Lelystad'],
    'Gelderland': ['Apeldoorn', 'Arnhem', 'Doetinchem', 'Nijmegen', 'Wageningen', 'Zutphen'],
    'Utrecht': ['Amersfoort', 'Utrecht'],
    'Noord-Holland': ['Alkmaar', 'Amstelveen', 'Amsterdam', 'Den Helder', 'Enkhuizen', 'Haarlem', 'Hilversum',
                      'Purmerend', 'Zaandam'],
    'Zuid-Holland': ['Alphen aan den Rijn', 'Delft', 'Den Haag', 'Dordrecht', 'Gouda', 'Leiden', 'Rotterdam',
                     'Zoetermeer'],
    'Zeeland': ['Middelburg', 'Terneuzen', 'Vlissingen'],
    'Noord-Brabant': ["'s-Hertogenbosch", 'Bergen op Zoom', 'Breda', 'Eindhoven', 'Helmond', 'Oss', 'Roosendaal',
                      'Tilburg'],
    'Limburg': ['Heerlen', 'Maastricht', 'Roermond', 'Venlo'],
}
# Extra plaatsen om per provincie te oefenen: eigen keuze op grootte en spreiding (voorstel 16-12-2026).
EXTRA_PLAATSEN = {
    'Groningen': ['Hoogezand', 'Stadskanaal', 'Winschoten', 'Leek', 'Appingedam', 'Zuidhorn', 'Winsum', 'Uithuizen',
                  'Ter Apel'],
    'Fryslân': ['Harlingen', 'Franeker', 'Dokkum', 'Bolsward', 'Lemmer', 'Joure', 'Wolvega', 'Oosterwolde'],
    'Drenthe': ['Roden', 'Coevorden', 'Beilen', 'Zuidlaren', 'Klazienaveen', 'Eelde-Paterswolde', 'Borger',
                'Westerbork'],
    'Overijssel': ['Oldenzaal', 'Rijssen', 'Steenwijk', 'Hardenberg', 'Raalte', 'Ommen'],
    'Flevoland': ['Dronten', 'Urk', 'Zeewolde', 'Swifterbant', 'Biddinghuizen', 'Marknesse', 'Ens'],
    'Gelderland': ['Ede', 'Harderwijk', 'Tiel', 'Barneveld', 'Winterswijk', 'Zevenaar'],
    'Utrecht': ['Veenendaal', 'Nieuwegein', 'Zeist', 'Houten', 'Soest', 'Woerden', 'Bunschoten-Spakenburg',
                'Wijk bij Duurstede', 'Mijdrecht', 'Rhenen'],
    'Noord-Holland': ['Hoofddorp', 'Hoorn', 'IJmuiden', 'Schagen'],
    'Zuid-Holland': ['Schiedam', 'Gorinchem', 'Hellevoetsluis', 'Noordwijk', 'Middelharnis'],
    'Zeeland': ['Goes', 'Zierikzee', 'Hulst', 'Tholen', 'Yerseke', 'Axel', 'Oostburg', 'Domburg', 'Renesse'],
    'Noord-Brabant': ['Oosterhout', 'Waalwijk', 'Uden', 'Cuijk'],
    'Limburg': ['Weert', 'Kerkrade', 'Sittard', 'Venray', 'Horst', 'Gennep', 'Valkenburg', 'Vaals'],
}
PLAATS_ALIAS = {
    'Eelde-Paterswolde': ['Eelde', 'Paterswolde'], 'Bunschoten-Spakenburg': ['Bunschoten', 'Spakenburg'],
    'Valkenburg': ['Valkenburg aan de Geul'],
}
# Plaatsen die niet in TOP500NL staan: woonkernen in CBS Bevolkingskernen 2021 (de grootste eerst; inwoners opgeteld).
CBS_KERNEN = {'Uithuizen': ['Uithuizen-Kern', 'Uithuizen-Oost'], 'Borger': ['Borger'], 'Westerbork': ['Westerbork'],
              'Marknesse': ['Marknesse'], 'Ens': ['Ens'], 'Oostburg': ['Oostburg'], 'Domburg': ['Domburg'],
              'Renesse': ['Renesse']}

# Gebieden en bijzondere plekken uit de basislijst.
RANDSTAD = ['Amsterdam', 'Haarlem', 'Leiden', 'Den Haag', 'Delft', 'Rotterdam', 'Dordrecht', 'Utrecht', 'Hilversum',
            'Almere', 'Amersfoort']  # vlak om deze steden; er is geen officiële grens
VAALSERBERG = (6.0208, 50.7546)  # drielandenpunt; bouw.py controleert dat het op de grens ligt
GEBIED_FEIT = {
    'Randstad': 'Het dichtbevolkte stedengebied in het westen. Er is geen officiële grens: dit vlak is een schets.',
    'Rijnmond': 'Het gebied rond Rotterdam en de haven.',
    'Twente': 'Streek in het oosten van Overijssel.',
    'Zeeuws-Vlaanderen': 'Het deel van Zeeland ten zuiden van de Westerschelde.',
    'Haarlemmermeer': 'Gemeente in een drooggelegd meer. Schiphol ligt er ook.',
    'Veluwe': 'Groot natuurgebied met bos en heide in Gelderland.',
    'De Biesbosch': 'Nationaal park met kreken en wilgenbossen.',
    'Schiphol': 'Grootste vliegveld van Nederland, in de gemeente Haarlemmermeer.',
    'Afsluitdijk': 'Dijk tussen Noord-Holland en Friesland. Scheidt het IJsselmeer van de Waddenzee.',
    'Vaalserberg': 'Hoogste punt van Nederland in Europa: ongeveer 322 meter. Hier komen drie landen samen.',
}
GEBIED_ALIAS = {'De Biesbosch': ['Biesbosch', 'Biesbos', 'Nationaal Park De Biesbosch'], 'Veluwe': ['De Veluwe'],
                'Randstad': ['De Randstad'], 'Rijnmond': ['Stadsregio Rotterdam'], 'Afsluitdijk': ['De Afsluitdijk']}

# ---------- Caribisch deel van het Koninkrijk ----------
# Geen provincies: Bonaire, Sint Eustatius en Saba zijn bijzondere gemeenten van Nederland (sinds 2010);
# Aruba, Curaçao en Sint Maarten zijn landen binnen het Koninkrijk.
# Plek: (naam, soort, lengte, breedte, feitje). Ligging uit GeoNames, behalve waar 'eigen' staat.
EILANDEN = {
    'Aruba': ('Land binnen het Koninkrijk der Nederlanden.', [
        ('Oranjestad', 'hoofd', -70.0270, 12.5240, 'Hoofdstad van Aruba.'),
        ('San Nicolas', 'plaats', -69.9071, 12.4362, 'Stad in het zuidoosten van Aruba.'),
        ('Noord', 'plaats', -70.0320, 12.5660, 'Plaats in het noordwesten, bij de grote hotels aan het strand.'),
        ('Santa Cruz', 'plaats', -69.9809, 12.5095, 'Plaats midden op Aruba.'),
        ('Savaneta', 'plaats', -69.9381, 12.4503, 'Plaats aan de zuidkust van Aruba.'),
        ('Paradera', 'plaats', -70.0069, 12.5351, 'Plaats ten oosten van Oranjestad.'),
        ('Hooiberg', 'berg', -69.9951, 12.5173, 'Bekende heuvel midden op Aruba.'),
        ('Jamanota', 'berg', -69.9406, 12.4871, 'Hoogste punt van Aruba: 188 meter.'),
    ]),
    'Bonaire': ('Bijzondere gemeente van Nederland.', [
        ('Kralendijk', 'hoofd', -68.2757, 12.1500, 'Hoofdplaats van Bonaire.'),  # eigen: GeoNames is hier afgerond
        ('Rincon', 'plaats', -68.3306, 12.2376, 'Oudste dorp van Bonaire.'),
        ('Antriol', 'plaats', -68.2704, 12.1663, 'Plaats ten noorden van Kralendijk.'),
        ('Nikiboko', 'plaats', -68.2612, 12.1444, 'Plaats ten oosten van Kralendijk.'),
        ('Klein Bonaire', 'plek', -68.3084, 12.1585, 'Onbewoond eilandje voor de kust van Kralendijk.'),
        ('Lac Bay', 'plek', -68.2310, 12.1047, 'Ondiepe baai met mangrovebossen.'),
        ('Washington Slagbaai', 'plek', -68.3786, 12.2581, 'Nationaal park in het noordwesten van Bonaire.'),
        ('Brandaris', 'berg', -68.3995, 12.2738, 'Hoogste punt van Bonaire: ongeveer 240 meter.'),
    ]),
    'Curaçao': ('Land binnen het Koninkrijk der Nederlanden.', [
        ('Willemstad', 'hoofd', -68.9330, 12.1060, 'Hoofdstad van Curaçao. De oude binnenstad is werelderfgoed.'),  # Punda
        ('Sint Michiel', 'plaats', -68.9833, 12.1500, 'Plaats aan de kust, ten westen van Willemstad.'),
        ('Tera Korá', 'plaats', -69.0287, 12.2237, 'Plaats midden op Curaçao.'),
        ('Sint Willibrordus', 'plaats', -69.0625, 12.2154, 'Dorp bij oude zoutpannen.'),
        ('Barber', 'plaats', -69.0739, 12.2901, 'Dorp in het noordwesten van Curaçao.'),
        ('Soto', 'plaats', -69.1125, 12.2775, 'Dorp in het westen van Curaçao.'),
        ('Westpunt', 'plaats', -69.1541, 12.3705, 'Dorp in het uiterste noordwesten.'),
        ('Christoffelberg', 'berg', -69.1230, 12.3372, 'Hoogste punt van Curaçao: 372 meter.'),
        ('Klein Curaçao', 'plek', -68.6431, 11.9912, 'Onbewoond eilandje ten zuidoosten van Curaçao.'),
    ]),
    'Sint Maarten': ('Land binnen het Koninkrijk. Het noorden van het eiland hoort bij Frankrijk.', [
        ('Philipsburg', 'hoofd', -63.0458, 18.0260, 'Hoofdstad van Sint Maarten.'),
        ('Simpson Bay', 'plaats', -63.1019, 18.0385, 'Plaats aan de lagune, vlak bij het vliegveld.'),
        ('Cole Bay', 'plaats', -63.0840, 18.0405, 'Plaats tussen Simpson Bay en Philipsburg.'),
        ('Cul de Sac', 'plaats', -63.0651, 18.0485, 'Plaats in een dal ten noordwesten van Philipsburg.'),
        ("Lower Prince's Quarter", 'plaats', -63.0459, 18.0498, 'Wijk ten noorden van Philipsburg.'),
        ("Upper Prince's Quarter", 'plaats', -63.0305, 18.0346, 'Wijk in het oosten van Sint Maarten.'),
    ]),
    'Saba': ('Bijzondere gemeente van Nederland.', [
        ('The Bottom', 'hoofd', -63.2497, 17.6265, 'Hoofdplaats van Saba.'),
        ('Windwardside', 'plaats', -63.2314, 17.6286, 'Dorp op een bergkam in het oosten van Saba.'),
        ("Zion's Hill", 'plaats', -63.2299, 17.6397, "Dorp in het noordoosten. Het heette vroeger Hell's Gate."),
        ('St. Johns', 'plaats', -63.2434, 17.6206, 'Dorp tussen The Bottom en Windwardside.'),
        ('Mount Scenery', 'berg', -63.2377, 17.6348, 'Vulkaan. Het hoogste punt van het hele Koninkrijk: bijna 900 meter.'),
    ]),
    'Sint Eustatius': ('Bijzondere gemeente van Nederland. Het eiland heet ook wel Statia.', [
        ('Oranjestad', 'hoofd', -62.9864, 17.4830, 'Hoofdplaats van Sint Eustatius.'),
        ('Golden Rock', 'plaats', -62.9812, 17.4914, 'Plaats bij het vliegveld.'),
        ('Zeelandia', 'plek', -62.9806, 17.5081, 'Baai aan de oostkust.'),
        ('The Quill', 'berg', -62.9638, 17.4780, 'Slapende vulkaan van ongeveer 600 meter hoog.'),
    ]),
}
EILAND_ALIAS = {'Sint Eustatius': ['Statia', 'St. Eustatius'], 'Sint Maarten': ['St. Maarten']}
EILANDPLEK_ALIAS = {
    'The Quill': ['Quill'], 'St. Johns': ["St. John's", 'Sint Johns'], "Zion's Hill": ["Hell's Gate"],
    'Lac Bay': ['Lac', 'Lac Baai'], 'Sint Willibrordus': ['Sint Willebrordus', 'St. Willibrordus'],
    'Washington Slagbaai': ['Nationaal park Washington Slagbaai'], 'Windwardside': ['Windward Side'],
    'Cul de Sac': ['Cul-de-Sac'], 'Christoffelberg': ['Sint Christoffelberg'], 'San Nicolas': ['Sint Nicolaas'],
    'Jamanota': ['Seru Jamanota'],
}
# Namen voor houvast op de overzichtskaart; hier wordt niet naar gevraagd.
CARIB_BIJSCHRIFT = [('Caribische Zee', -66.4, 14.6), ('Atlantische Oceaan', -65.2, 18.6), ('Venezuela', -67.6, 10.75),
                    ('Puerto Rico', -66.4, 18.2), ('Saint-Martin (Frans)', -63.053, 18.085)]

# ---------- Europa ----------
# Landen: Natural Earth 1:50m (ADM0_A3). Dwergstaten (Andorra, Liechtenstein, Monaco, San Marino,
# Vaticaanstad) zijn te klein om aan te wijzen en blijven weg. Kosovo wordt door Nederland erkend.
EUROPA_LANDEN = ['ALB', 'AUT', 'BEL', 'BGR', 'BIH', 'BLR', 'CHE', 'CYP', 'CZE', 'DEU', 'DNK', 'ESP', 'EST',
                 'FIN', 'FRA', 'GBR', 'GRC', 'HRV', 'HUN', 'IRL', 'ISL', 'ITA', 'KOS', 'LTU', 'LUX', 'LVA',
                 'MDA', 'MKD', 'MLT', 'MNE', 'NLD', 'NOR', 'POL', 'PRT', 'ROU', 'RUS', 'SRB', 'SVK', 'SVN',
                 'SWE', 'TUR', 'UKR']
EU_LANDEN = ['AUT', 'BEL', 'BGR', 'CYP', 'CZE', 'DEU', 'DNK', 'ESP', 'EST', 'FIN', 'FRA', 'GRC', 'HRV', 'HUN',
             'IRL', 'ITA', 'LTU', 'LUX', 'LVA', 'MLT', 'NLD', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'SWE']
LAND_NAAM = {  # waar NAME_NL niet de gewone Nederlandse naam is
    'CHN': 'China', 'USA': 'Verenigde Staten', 'COD': 'Congo-Kinshasa',
}
LAND_ALIAS = {
    'USA': ['VS', 'Amerika', 'Verenigde Staten van Amerika'], 'CHN': ['Volksrepubliek China'],
    'COD': ['Democratische Republiek Congo', 'DR Congo'], 'GBR': ['VK', 'Groot-Brittannië'],
    'CZE': ['Tsjechische Republiek'], 'BLR': ['Belarus'], 'MDA': ['Moldova'],
    'MKD': ['Macedonië'], 'BIH': ['Bosnië-Herzegovina', 'Bosnië'],
}

# Landnamen die in een lopende zin een lidwoord krijgen ("Hoofdstad van het Verenigd Koninkrijk").
# Zelfde lijst als LIDWOORD in site/aardrijkskunde/topografie/app.js.
LAND_LIDWOORD = {'Verenigd Koninkrijk': 'het', 'Verenigde Staten': 'de', 'Filipijnen': 'de'}

# Hoofdsteden: Natural Earth (Admin-0 capital) -> Nederlandse naam (exoniem waar dat gebruikelijk is).
HOOFDSTAD_NAAM = {
    'London': 'Londen', 'Kyiv': 'Kyiv', 'Belgrade': 'Belgrado', 'Moscow': 'Moskou', 'Bucharest': 'Boekarest',
    'Lisbon': 'Lissabon', 'Warsaw': 'Warschau', 'Luxembourg': 'Luxemburg', 'Rome': 'Rome', 'Budapest': 'Boedapest',
    'Reykjavík': 'Reykjavik', 'Athens': 'Athene', 'Berlin': 'Berlijn', 'Paris': 'Parijs',
    'København': 'Kopenhagen', 'Prague': 'Praag', 'Brussels': 'Brussel', 'Vienna': 'Wenen',
    'Chișinău': 'Chisinau', 'Pristina': 'Pristina', 'Nicosia': 'Nicosia',
    # wereld
    'Beijing': 'Peking', 'Washington,  D.C.': 'Washington', 'Brasília': 'Brasilia', 'Mexico City': 'Mexico-Stad',
    'Riyadh': 'Riyad', 'Khartoum': 'Khartoem', 'Tehran': 'Teheran', 'Tokyo': 'Tokio',
    'Addis Ababa': 'Addis Abeba', 'Manila': 'Manilla', 'Cairo': 'Caïro', 'Nur-Sultan': 'Astana',
}
HOOFDSTAD_ALIAS = {
    'Kyiv': ['Kiev'], 'Boedapest': ['Budapest'], 'Peking': ['Beijing'], 'Washington': ['Washington D.C.'], 'Brasilia': ['Brasília'],
    'Mexico-Stad': ['Mexico City'], 'Riyad': ['Riyadh'], 'Khartoem': ['Khartoum'], 'Tokio': ['Tokyo'],
    'Manilla': ['Manila'], 'Caïro': ['Cairo'], 'Chisinau': ['Kisjinev'], 'Pristina': ['Prishtina'],
    'Nicosia': ['Lefkosia'], 'Reykjavik': ['Reykjavík'],
}
# Hoofdsteden die bewust weg blijven (twijfel over de status).
HOOFDSTAD_WEG = {'ZAF': 'Zuid-Afrika heeft drie hoofdsteden (Pretoria, Kaapstad en Bloemfontein).',
                 'TZA': 'Natural Earth geeft Dar es Salaam; de hoofdstad van Tanzania is Dodoma.',
                 'IDN': 'Indonesië verhuist de hoofdstad van Jakarta naar Nusantara; die overgang is nog niet afgerond.'}

EUROPA_ZEEEN = {  # Natural Earth marine polys (name) -> Nederlandse naam
    'North Sea': 'Noordzee', 'Baltic Sea': 'Oostzee', 'Mediterranean Sea': 'Middellandse Zee',
    'Black Sea': 'Zwarte Zee', 'Norwegian Sea': 'Noorse Zee', 'Bay of Biscay': 'Golf van Biskaje',
    'English Channel': 'Het Kanaal', 'Irish Sea': 'Ierse Zee', 'Adriatic Sea': 'Adriatische Zee',
    'Aegean Sea': 'Egeïsche Zee', 'Tyrrhenian Sea': 'Tyrreense Zee', 'Barents Sea': 'Barentszzee',
    'Gulf of Bothnia': 'Botnische Golf', 'Caspian Sea': 'Kaspische Zee',
}
ZEE_ALIAS = {'Het Kanaal': ['Kanaal'], 'Barentszzee': ['Barentszee']}

EUROPA_RIVIEREN = {  # Nederlandse naam: (namen in Natural Earth 1:10m, kader [w, z, o, n])
    'Rijn': (['Rhine', 'Rhein', 'Rhin'], (3, 46, 12, 53)),
    'Donau': (['Danube', 'Donau'], (8, 42, 30, 50)),
    'Elbe': (['Elbe'], (8, 49, 16, 55)),
    'Wolga': (['Volga'], (30, 44, 55, 60)),
    'Dnjepr': (['Dnipro'], (28, 45, 36, 57)),
    'Seine': (['Seine'], (-1, 47, 6, 50)),
    'Loire': (['Loire'], (-3, 44, 5, 48.5)),
    'Rhône': (['Rhône'], (3, 43, 9, 47.5)),
    'Po': (['Po'], (6, 44, 13, 46)),
    'Oder': (['Oder'], (13, 49, 19, 54.5)),
    'Wisła': (['Vistula'], (16, 49, 24, 55)),
    'Taag': (['Tajo', 'Tejo'], (-10, 38, -1, 41.5)),
    'Theems': (['Thames'], (-3, 51, 2, 52.5)),
    'Ebro': (['Ebro'], (-5, 40, 2, 43.5)),
    'Don': (['Don'], (36, 46, 42, 54.5)),
    'Maas': (['Maas', 'Meuse'], (3, 47.5, 7, 52)),
}
RIVIER_ALIAS = {'Wisła': ['Wisla', 'Weichsel'], 'Taag': ['Taag', 'Tajo', 'Tejo'], 'Dnjepr': ['Dnipro'],
                'Jangtsekiang': ['Jangtse', 'Yangtze', 'Chang Jiang'], 'Gele Rivier': ['Huang He'],
                'Amazone': ['Amazonas'], 'Kongo': ['Congo']}

EUROPA_GEBERGTEN = {  # Natural Earth geography regions (NAME) -> Nederlandse naam
    'ALPS': 'Alpen', 'PYRENEES': 'Pyreneeën', 'CARPATHIAN MOUNTAINS': 'Karpaten', 'APPENNINI': 'Apennijnen',
    'KJØLEN MOUNTAINS': 'Scandinavisch Hoogland', 'URAL MOUNTAINS': 'Oeral', 'CAUCASUS MTS.': 'Kaukasus',
    'Balkan Mts.': 'Balkangebergte', 'Dinaric Alps': 'Dinarische Alpen', 'Ardennes': 'Ardennen',
    'Vosges': 'Vogezen', 'Massif Central': 'Centraal Massief',
}
GEBERGTE_ALIAS = {'Oeral': ['Oeralgebergte'], 'Kaukasus': ['Kaukasusgebergte'], 'Balkangebergte': ['Balkan'],
                  'Apennijnen': ['Apennijnen'], 'Scandinavisch Hoogland': ['Kjølen', 'Scandinavisch Gebergte']}

# ---------- Wereld ----------
WERELDDELEN = {  # Natural Earth geography regions (Continent) -> Nederlandse naam
    'EUROPE': 'Europa', 'ASIA': 'Azië', 'AFRICA': 'Afrika', 'NORTH AMERICA': 'Noord-Amerika',
    'SOUTH AMERICA': 'Zuid-Amerika', 'AUSTRALIA': 'Oceanië', 'ANTARCTICA': 'Antarctica',
}
WERELDDEEL_ALIAS = {'Oceanië': ['Australië'], 'Antarctica': ['Zuidpoolgebied']}
OCEANEN = {  # Natural Earth marine polys (ocean) -> Nederlandse naam; delen met dezelfde naam worden één vlak
    'North Atlantic Ocean': 'Atlantische Oceaan', 'South Atlantic Ocean': 'Atlantische Oceaan',
    'North Pacific Ocean': 'Stille Oceaan', 'South Pacific Ocean': 'Stille Oceaan',
    'INDIAN OCEAN': 'Indische Oceaan', 'Arctic Ocean': 'Noordelijke IJszee', 'SOUTHERN OCEAN': 'Zuidelijke Oceaan',
}
OCEAAN_ALIAS = {'Stille Oceaan': ['Grote Oceaan'], 'Noordelijke IJszee': ['Arctische Oceaan']}
# Grote landen: de 20 grootste landen naar oppervlakte en de 15 grootste naar inwoners (Natural Earth 1:110m),
# zonder Antarctica en Groenland (geen zelfstandig land).
WERELD_GROOT_OPP = 20
WERELD_GROOT_INW = 15
WERELD_NIET = {'ATA', 'GRL'}
WERELD_RIVIEREN = {
    'Nijl': (['Nile'], (24, -5, 36, 32)),
    'Amazone': (['Amazonas'], (-80, -12, -48, 2)),
    'Mississippi': (['Mississippi'], (-98, 28, -88, 48)),
    'Jangtsekiang': (['Yangtze', 'Chang Jiang', 'Jinsha'], (90, 24, 123, 36)),
    'Gele Rivier': (['Huang'], (95, 32, 120, 42)),
    'Ganges': (['Ganges'], (77, 21, 92, 31)),
    'Indus': (['Indus'], (66, 23, 82, 37)),
    'Kongo': (['Congo'], (11, -14, 32, 6)),
    'Niger': (['Niger'], (-12, 4, 10, 18)),
    'Zambezi': (['Zambezi'], (21, -20, 37, -10)),
    'Mekong': (['Mekong', 'Lancang'], (93, 8, 108, 34)),
    'Wolga': (['Volga'], (30, 44, 55, 60)),
    'Ob': (['Ob'], (60, 50, 90, 68)),
    'Lena': (['Lena'], (103, 52, 130, 74)),
    'Jenisej': (['Yenisey'], (82, 50, 100, 74)),
    'Murray': (['Murray'], (138, -37, 149, -33)),
    'Paraná': (['Paraná'], (-62, -35, -44, -15)),
    'Mackenzie': (['Mackenzie'], (-140, 55, -110, 70)),
}
