// Beelden met maker, licentie en bronpagina. zie = beschrijving zonder het antwoord op een vraag te verklappen.
const F = (f, titel, zie, maker, lic, url, soort) => ({ f, titel, zie, maker, lic, url, ...(soort ? { soort } : {}) }), fl = p => 'https://www.flickr.com/photos/' + p + '/', nasa = i => 'https://images.nasa.gov/details/' + i;
export const FOTO = {
  regenwoud: F('regenwoud.webp', 'Bos op Borneo', 'Dicht groen bos met hoge, dunne stammen en veel planten op verschillende hoogtes.', 'shankar s.', 'CC BY 2.0', fl('shankaronline/11967745646')),
  savanne: F('savanne.webp', 'Amboseli, Kenia', 'Eén boom met een platte kroon in een vlakte met geel gras.', 'Forbes Johnston', 'CC BY 2.0', fl('ambabheg/54022395926')),
  steppe: F('steppe.webp', 'Vlakte in Mongolië', 'Golvende grasvlakte zonder bomen, met een paar witte ronde tenten.', 'Vaisha Bernard', 'CC BY 2.0', fl('vaizha/27133578013')),
  taiga: F('taiga.webp', 'Rivier bij Tsjita, Siberië', 'Ondiepe rivier met stenen, met daarachter een heuvel vol spitse, donkergroene bomen.', 'Kitty Terwolbeck', 'CC BY 2.0', fl('kittysfotos/5930890407')),
  toendra: F('toendra.webp', 'Alaska in de herfst', 'Rood en oranje laag struikgewas op een vlakte, met besneeuwde bergen in de verte.', 'Dan Connolly', 'CC BY 2.0', fl('dacphoto/441173523')),
  loofbos: F('loofbos.webp', 'Beuken in Oxfordshire, Engeland', 'Bomen met gele en oranje bladeren. De grond ligt vol met blad.', 's9-4pr', 'CC BY 2.0', fl('119983612@N04/37552454035')),
  woestijn: F('woestijn.webp', 'Duinen in het noorden van Tsjaad', 'Hoge zandheuvels met een paar pollen gras.', 'David Stanley', 'CC BY 2.0', fl('davidstanleytravel/24300859242')),
  olijf: F('olijf.webp', 'Olijfgaard', 'Rijen lage, grijsgroene bomen met kale, droge grond ertussen.', 'Derek Rankine', 'CC BY 2.0', fl('71641788@N00/17031658694')),
  podzol: F('podzol.webp', 'Bodem in North Carolina, Verenigde Staten', 'Rechte wand in de grond met een meetlat: bovenin donker, dan een bijna witte laag, dan bruin en geel.', 'Soil Science', 'CC BY 2.0', fl('soilscience/8742044190')),
  zwart: F('zwart.webp', 'Bodem onder gras in Peru', 'Rechte wand in de grond met een meetlat. Onder het gras zit een dikke, bijna zwarte laag.', 'Soil Science', 'CC BY 2.0', fl('soilscience/5140650528')),
  rood: F('rood.webp', 'Bodem in Minas Gerais, Brazilië', 'Rechte wand in de grond die tot bijna twee meter diep gelijkmatig rood is.', 'Soil Science', 'CC BY 2.0', fl('soilscience/5140642166')),
  zout: F('zout.webp', 'Akker in Montana, Verenigde Staten', 'Geploegde akker met witte strepen op de grond en maar een paar plantjes.', 'USDA NRCS Montana', 'publiek domein', fl('160831427@N06/38176469695')),
  geul: F('geul.webp', 'Akkerland in Ethiopië', 'Een diepe, brede geul met steile roodbruine wanden loopt door groen land.', 'Katrina Charles / REACH', 'CC BY 2.0', fl('reachwater/20566604615')),
  kap: F('kap.webp', 'Gekapt en verbrand bos in het Amazonegebied', 'Boomstronken en omgevallen stammen liggen op de grond, met daarachter hoog bos.', 'Matt Zimmerman', 'CC BY 2.0', fl('mattzim/1524189000')),
  strook: F('strook.webp', 'Akkers in Montana, Verenigde Staten', 'Vanuit de lucht: gebogen stroken van geel graan en groen gras wisselen elkaar af.', 'USDA NRCS Montana', 'publiek domein', fl('160831427@N06/27061797489')),
  terras: F('terras.webp', 'Rijstvelden bij Bangaan, Filipijnen', 'Een dorpje tussen groene velden die als een trap tegen de berg liggen.', 'David Stanley', 'CC BY 2.0', fl('davidstanleytravel/40879929533')),
  stofhuis: F('stofhuis.webp', 'Verlaten huis in de Verenigde Staten, jaren dertig', 'Oude zwart-witfoto van een leeg houten huis op een kale, zanderige vlakte.', 'Dorothea Lange, J. Paul Getty Museum', 'publiek domein', fl('elusivemuse/18120244665')),
  geiten: F('geiten.webp', 'Kudde in Mongolië', 'Heel veel geiten en schapen dicht op elkaar op een vlakte met kort gras.', 'Oregon State University', 'CC BY-SA 2.0', fl('oregonstateuniversity/9668042980')),
  permafrost: F('permafrost.webp', 'Kust van Noord-Alaska', 'Onder een dunne laag gras steekt een dikke wand van vuil ijs uit de grond.', 'U.S. Geological Survey', 'CC0', fl('usgeologicalsurvey/12116729705')),
  dooi: F('dooi.webp', 'Noatak, Alaska', 'Een groene helling is ingestort. Een brede stroom grijze modder ligt tot in de rivier.', 'National Park Service', 'CC BY 2.0', fl('npsclimatechange/27759123542')),
  dorp: F('dorp.webp', 'Gierst stampen in Niger', 'Een vrouw en kinderen stampen graan onder een boom op kale, rode grond.', 'etrenard', 'CC BY-SA 2.0', fl('etrenard/564228122')),
  tsjaad: F('tsjaad.webp', 'Het Tsjaadmeer vanuit het ruimtestation, 2013', 'Een kleine groene en glimmende vlek in een grote, bruine vlakte.', 'NASA', 'publiek domein', nasa('iss037e015757')),
  stof: F('stof.webp', 'Stofstorm boven de Sahara, 1992', 'Vanuit de ruimte: een lange, lichtbruine wolk ligt over het land.', 'NASA', 'publiek domein', nasa('s49-92-071'))
};
