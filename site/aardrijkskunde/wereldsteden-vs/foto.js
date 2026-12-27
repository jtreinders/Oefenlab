// Beelden met maker, licentie en bronpagina. zie = beschrijving zonder het antwoord op een vraag te verklappen.
const F = (f, titel, zie, maker, lic, url, soort) => ({ f, titel, zie, maker, lic, url, ...(soort ? { soort } : {}) }), fl = p => 'https://www.flickr.com/photos/' + p + '/';
const lucht = (f, titel, zie) => F('lucht-' + f + '.webp', titel, zie, 'U.S. Geological Survey, The National Map', 'publiek domein', 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer', 'Luchtfoto');
export const FOTO = {
  ny: F('ny.webp', 'Manhattan, New York', 'Een zee van hoge gebouwen tot aan de horizon, met enkele torens die er ver bovenuit steken.', 'gracewardphotographynyc', 'CC BY 2.0', fl('wwward0/36662688432')),
  sprawl: F('sprawl.webp', 'Los Angeles vanuit een vliegtuig', 'Een klein groepje hoge torens in een eindeloze vlakte van lage huizen, met bergen erachter.', 'dsearls', 'CC BY 2.0', fl('docsearls/12020869196')),
  file: F('file.webp', 'Snelweg 110 in Los Angeles', 'Een brede snelweg vol auto’s in beide richtingen, met kantoren en heuvels.', 'Prayitno', 'CC BY 2.0', fl('prayitnophotography/18322206624')),
  dc: F('dc.webp', 'De National Mall in Washington D.C.', 'Een lange groene strook met een vijver, een wit monument en een hoge naald, en overal lage bebouwing.', 'Jason Rosenberg', 'CC BY 2.0', fl('underpants/8926560298')),
  vn: F('vn.webp', 'Hoofdkantoor van de Verenigde Naties, New York', 'Een hoog, plat glazen gebouw aan een rivier.', 'pedrik', 'CC BY 2.0', fl('pedrik/51883343146')),
  chinatown: F('chinatown.webp', 'Chinatown, New York', 'Een straat met oude panden, brandtrappen en winkelborden met Chinese tekens.', 'janoma.cl', 'CC BY 2.0', fl('janoma/4472703821')),
  harlem: F('harlem.webp', 'Oude huizen in Harlem, New York', 'Een rij statige, roodbruine huizen met hoge stoepen en trappen.', 'edenpictures', 'CC BY 2.0', fl('edenpictures/46432794925')),
  ellis: F('ellis.webp', 'Aankomst op Ellis Island, begin twintigste eeuw', 'Mannen, vrouwen en kinderen lopen met koffers en bundels van een schip af.', 'Bain News Service, via mákvirágok', 'publiek domein', fl('fekete-feher/38945906262')),
  tysons: F('tysons.webp', 'Kantoren in Tysons, bij Washington', 'Losse kantoortorens tussen brede wegen, parkeerplaatsen en jonge bomen.', 'Elvert Barnes', 'CC BY-SA 2.0', fl('perspective/26749399631')),
  boyle: F('boyle.webp', 'Mariachi Plaza, Boyle Heights, Los Angeles', 'Een plein met een muziekkoepel. Een man met een instrument steekt over. In de verte staan de torens van het centrum.', 'auntylaurie', 'CC BY 2.0', fl('auntylaurie/15569188450')),
  school: F('school.webp', 'Schoolbus in New York', 'Een gele schoolbus in een drukke straat.', 'HHA124L', 'CC BY-SA 2.0', fl('lodekka/24684983636')),
  manhattan: lucht('manhattan', 'Zuidpunt van Manhattan', 'Wolkenkrabbers dicht op elkaar, met diepe schaduwen in smalle straten.'),
  kew: lucht('kew', 'Kew Gardens, Queens', 'Appartementenblokken en rijtjes huizen met tuinen langs een spoorlijn en een brede weg.'),
  garden: lucht('garden', 'Winkelcentrum bij Garden City, Long Island', 'Een enorm winkelcentrum met parkeerplaatsen, naast een wijk vol bomen en een snelwegknoop.'),
  levittown: lucht('levittown', 'Levittown, Long Island', 'Gebogen straten met losse huizen, en winkels met grote parkeerplaatsen langs een brede weg.'),
  dtla: lucht('dtla', 'Centrum van Los Angeles', 'Hoge torens in een ruitpatroon van straten, naast een snelweg.'),
  norwalk: lucht('norwalk', 'Norwalk, Los Angeles County', 'Rechte straten met losse, lage huizen, met winkels en parkeerplaatsen langs de hoofdweg.'),
  irvine: lucht('irvine', 'Irvine, Orange County', 'Kantoren met grote parkeerplaatsen aan beide kanten van een brede snelweg.'),
  longbeach: lucht('longbeach', 'Haven van Los Angeles', 'Kades vol containers en kranen rond een grote havenkom.'),
  knoop: lucht('knoop', 'Knooppunt van twee snelwegen, Los Angeles', 'Tientallen bochten en bruggen over elkaar heen, tussen woonwijken.'),
  hidden: lucht('hidden', 'Hidden Hills, Los Angeles County', 'Grote villa’s op ruime stukken grond tussen droge heuvels, met maar één weg erheen.'),
  wittehuis: lucht('dc', 'Omgeving van het Witte Huis, Washington D.C.', 'Een wit gebouw in een park, omringd door grote kantoorgebouwen van gelijke hoogte.'),
  langley: lucht('langley', 'McLean, Virginia', 'Losse huizen op grote stukken grond, bijna verstopt onder bomen.'),
  tysonslucht: lucht('tysons', 'Tysons, Virginia', 'Een groot winkelcentrum en losse kantoortorens tussen snelwegen en parkeerplaatsen.'),
  reston: lucht('reston', 'Reston, Virginia', 'Een klein, dicht centrum met kantoren en appartementen, omringd door groen en een snelweg.'),
  anacostia: lucht('anacostia', 'Anacostia, Washington D.C.', 'Kleinere huizen en flats aan straten met veel bomen.')
};
