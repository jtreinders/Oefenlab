// Beelden met maker, licentie en bronpagina. zie = beschrijving zonder het antwoord op een vraag te verklappen.
const F = (f, titel, zie, maker, lic, url, soort) => ({ f, titel, zie, maker, lic, url, ...(soort ? { soort } : {}) }), fl = p => 'https://www.flickr.com/photos/' + p + '/';
const lucht = (f, titel, zie) => F(f + '.webp', titel, zie, 'Beeldmateriaal Nederland, via PDOK', 'CC BY 4.0', 'https://www.pdok.nl/introductie/-/article/pdok-luchtfoto-rgb-open-', 'Luchtfoto');
export const FOTO = {
  skyline: F('skyline.webp', 'Kop van Zuid, Rotterdam', 'Hoge torens aan een brede rivier, met een gele watertaxi op de voorgrond.', 'Rutger van der Maar', 'CC BY 2.0', fl('rutgervandermaar/52296064929')),
  maasvlakte: F('maasvlakte.webp', 'Containerschip bij de Maasvlakte', 'Een groot schip vol containers onder blauwe kranen, met een klein rood schip ervoor.', 'indyraf', 'publiek domein', fl('109200699@N03/49458576088')),
  wind: F('wind.webp', 'Windmolens langs een akker', 'Een rij windmolens langs een smalle weg, met gras en omgeploegde grond.', 'Sjaak Kempe', 'CC BY 2.0', fl('sjaakkempe/2252459605')),
  leegstand: F('leegstand.webp', 'Lege winkel in een binnenstad', 'Een lege winkel op een hoek, met papieren op de ramen.', 'CorporatieNL', 'CC BY 2.0', fl('corporatienl/6588504035')),
  flat: F('flat.webp', 'Flat Kraaiennest, Bijlmermeer in Amsterdam', 'Een lang, hoog flatgebouw met galerijen boven een blinde muur.', 'Paul Keller', 'CC BY 2.0', fl('paulk/4005763681')),
  ndsm: F('ndsm.webp', 'NDSM-loods, Amsterdam', 'Een hoge fabriekshal met stalen balken, houten kramen en een fietser.', 'randyc9999', 'CC BY 2.0', fl('randyconnolly/14944224990')),
  graffiti: F('graffiti.webp', 'Muur bij de NDSM-werf, Amsterdam', 'Een muur vol kleurige letters en tekeningen, met een lantaarnpaal ervoor.', 'indyraf', 'publiek domein', fl('109200699@N03/50819960098')),
  houten: lucht('houten', 'Houten, provincie Utrecht', 'Een plaats met een ronde weg eromheen, een spoorlijn door het midden en akkers aan de rand.'),
  schiphol: lucht('schiphol', 'Schiphol en omgeving', 'Een luchthaven met start- en landingsbanen, loodsen, wegen, akkers en zonnepanelen.'),
  gracht: lucht('gracht', 'Grachtengordel-West, Amsterdam', 'Smalle, oude panden dicht op elkaar langs gebogen grachten.'),
  wittevrouwen: lucht('wittevrouwen', 'Wittevrouwen, Utrecht', 'Lange, smalle straten met aaneengesloten huizen en kleine tuinen.'),
  spangen: lucht('spangen', 'Spangen, Rotterdam', 'Gesloten bouwblokken met binnenplaatsen rond een plein met vijf straten.'),
  overvecht: lucht('overvecht', 'Overvecht, Utrecht', 'Lange flats in rechte hoeken met parkeerplaatsen en gras ertussen.'),
  stedenwijk: lucht('stedenwijk', 'Stedenwijk, Almere', 'Rijtjeshuizen aan bochtige woonstraten, met een brede weg en water ernaast.'),
  nesselande: lucht('nesselande', 'Nesselande, Rotterdam', 'Strakke rijen huizen met tuinen, brede groene stroken en water.'),
  aerdenhout: lucht('aerdenhout', 'Aerdenhout, gemeente Bloemendaal', 'Grote, losse huizen tussen heel veel bomen, met een tennisbaan.'),
  kamerik: lucht('kamerik', 'Kamerik, gemeente Woerden', 'Een klein dorp langs een water, met groene weilanden en sloten ernaast.'),
  vrieheide: lucht('vrieheide', 'Vrieheide-De Stack, Heerlen', 'Rijen lage huizen met platte daken, een paar flats en grasvelden.'),
  cruquius16: lucht('cruquius-2016', 'Cruquius, Amsterdam, in 2016', 'Een landtong met loodsen, opslag en kale grond, omringd door water.'),
  cruquius: lucht('cruquius-nu', 'Cruquius, Amsterdam, nu', 'Dezelfde landtong met woonblokken, binnenplaatsen en nieuwe straten.')
};
