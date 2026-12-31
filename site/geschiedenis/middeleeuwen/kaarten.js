/* Middeleeuwen – vier kaarten met plaatsen. Kust: Natural Earth (publiek domein), ../land-europa.js.
   Plaats: [id, naam, lengte, breedte, jaar, jaartekst, tekst, plek van het label (l, r, b, o), route?]. */
export const KAART = {
  islam: {naam: 'De islam verspreidt zich', kort: 'islam', zicht: [20, 20.2, 51.8], kleur: '#2f6db0', P: [
    ['mekka', 'Mekka', 39.8, 21.4, 610, 'rond 610', 'Mohammed begint te preken over één God: Allah. Zo ontstaat de islam.', 'l'],
    ['medina', 'Medina', 39.6, 24.5, 622, '622', 'Mohammed vertrekt van Mekka naar Medina. Met dit jaar begint de islamitische jaartelling.', 'l'],
    ['damascus', 'Damascus', 36.3, 33.5, 635, 'rond 635', 'Na de dood van Mohammed veroveren Arabische legers in korte tijd een groot gebied.', 'b'],
    ['jeruzalem', 'Jeruzalem', 35.2, 31.8, 638, 'rond 638', 'Jeruzalem wordt deel van het islamitische rijk. De stad is heilig voor joden, christenen en moslims.', 'l'],
    ['kairouan', 'Kairouan', 10.1, 35.7, 670, 'rond 670', 'In Noord-Afrika komt een nieuwe stad met een grote moskee.', 'o'],
    ['cordoba', 'Córdoba', -4.8, 37.9, 711, '711', 'Moslims veroveren een groot deel van Spanje. Córdoba wordt later een van de grootste steden van Europa.', 'r'],
    ['poitiers', 'Poitiers', .3, 46.6, 732, '732', 'Een Frankisch leger verslaat hier een islamitisch leger.', 'r'],
    ['bagdad', 'Bagdad', 44.4, 33.3, 762, '762', 'De nieuwe hoofdstad van het rijk. Geleerden vertalen er boeken en maken nieuwe ontdekkingen.', 'b']]},
  kruis: {naam: 'De kruistochten', kort: 'kruistochten', zicht: [18.5, 29, 54.5], kleur: '#8a4826', P: [
    ['clermont', 'Clermont', 3.1, 45.8, 1095, '1095', 'Paus Urbanus II roept christenen op om Jeruzalem te veroveren. Wie meegaat, krijgt vergeving van zijn zonden.', 'o', 1],
    ['mainz', 'Mainz', 8.3, 50, 1096, '1096', 'Groepen kruisvaarders vermoorden onderweg Joodse inwoners van steden aan de Rijn.', 'b'],
    ['constantinopel', 'Constantinopel', 29, 41, 1097, '1097', 'De legers komen samen in de hoofdstad van het Byzantijnse Rijk. De keizer daar had om hulp gevraagd.', 'b', 1],
    ['antiochie', 'Antiochië', 36.2, 36.2, 1098, '1098', 'Na maanden honger en gevechten nemen de kruisvaarders deze grote stad in.', 'l', 1],
    ['jeruzalem', 'Jeruzalem', 35.2, 31.8, 1099, '1099', 'De kruisvaarders veroveren de stad en doden veel moslims en joden. In 1187 verovert sultan Saladin de stad terug.', 'o', 1],
    ['damiate', 'Damiate', 31.8, 31.4, 1219, '1219', 'Ook kruisvaarders uit Holland en Friesland helpen deze Egyptische stad te veroveren. Twee jaar later zijn ze haar weer kwijt.', 'l'],
    ['akko', 'Akko', 35.1, 32.9, 1291, '1291', 'De laatste grote stad van de kruisvaarders valt. De christelijke staten in dit gebied verdwijnen.', 'l']],
    route: [[3.1, 45.8], [7.7, 45], [13, 45.6], [19.4, 41.4], [23, 40.8], [29, 41], [30.5, 39.6], [33, 37.8], [36.2, 36.2], [35.6, 33.8], [35.2, 31.8]]},
  hanze: {naam: 'Handel van de Hanze', kort: 'Hanze', zicht: [15.5, 49, 63], kleur: '#2f6d62', P: [
    ['lubeck', 'Lübeck', 10.7, 53.95, 1160, 'vanaf ongeveer 1160', 'De belangrijkste stad van de Hanze. Hiervandaan gaat veel zout naar het noorden.', 'o'],
    ['kampen', 'Kampen', 5.9, 52.55, 1441, 'lid sinds 1441', 'Kampen handelt al lang met het Oostzeegebied. In 1441 wordt de stad officieel lid. Ook Zwolle, Deventer en Zutphen horen bij de Hanze.', 'r'],
    ['bergen', 'Bergen', 5.3, 60.4, 1350, 'rond 1350', 'Hier kopen kooplieden stokvis: gedroogde kabeljauw. Christenen eten op veel dagen vis in plaats van vlees.', 'r'],
    ['londen', 'Londen', -.1, 51.5, 1300, 'rond 1300', 'Engeland verkoopt vooral wol. Daar maken wevers in Vlaanderen laken van.', 'b'],
    ['brugge', 'Brugge', 3.2, 51.2, 1300, 'rond 1300', 'Een van de rijkste steden van Europa. Hier komen laken, wijn en specerijen samen.', 'o'],
    ['danzig', 'Danzig', 18.7, 54.35, 1360, 'rond 1360', 'Uit het gebied rond Danzig komen graan en hout. De stad heet nu Gdańsk.', 'o'],
    ['novgorod', 'Novgorod', 31.3, 58.5, 1250, 'rond 1250', 'Hier kopen kooplieden bont en was. Van was maken ze kaarsen voor de kerken.', 'l']],
    vaart: {
      kampen: [[10.7, 53.95], [11.2, 54.5], [10.9, 55.6], [11.2, 57], [10.6, 57.95], [8, 57.6], [6.6, 55.5], [5, 53.5], [5.3, 52.8], [5.9, 52.55]],
      bergen: [[10.7, 53.95], [11.2, 54.5], [10.9, 55.6], [11.2, 57], [10.6, 57.95], [7.5, 57.5], [4.9, 58.8], [4.8, 60.2], [5.3, 60.4]],
      londen: [[10.7, 53.95], [11.2, 54.5], [10.9, 55.6], [11.2, 57], [10.6, 57.95], [8, 57.6], [5.5, 55.5], [2.6, 52.6], [1.5, 51.6], [-.1, 51.5]],
      brugge: [[10.7, 53.95], [11.2, 54.5], [10.9, 55.6], [11.2, 57], [10.6, 57.95], [8, 57.6], [5.8, 55.5], [3.4, 52.4], [2.9, 51.5], [3.2, 51.2]],
      danzig: [[10.7, 53.95], [11.3, 54.35], [13.5, 54.95], [16.5, 55], [18.7, 54.35]],
      novgorod: [[10.7, 53.95], [11.3, 54.35], [13.5, 54.95], [17.5, 56], [20.3, 57.7], [22.5, 59.4], [27, 59.9], [30.2, 59.9], [31.8, 60], [31.3, 58.5]]}},
  pest: {naam: 'De pest', kort: 'pest', zicht: [16, 29, 64], kleur: '#5a4a6a', P: [
    ['kaffa', 'Kaffa', 35.4, 45, 1346, 'rond 1346', 'De pest is in een havenstad aan de Zwarte Zee. Kooplieden uit Italië vluchten met hun schepen.', 'b'],
    ['constantinopel', 'Constantinopel', 29, 41, 1347, '1347', 'Met de schepen reizen zieke mensen, ratten en vlooien mee.', 'b'],
    ['messina', 'Messina', 15.6, 38.2, 1347, 'oktober 1347', 'De pest bereikt Sicilië, een eiland bij Italië. Daarna gaat het heel snel.', 'b'],
    ['alexandrie', 'Alexandrië', 29.9, 31.2, 1347, 'herfst 1347', 'Ook in Egypte en het Midden-Oosten sterven heel veel mensen.', 'l'],
    ['marseille', 'Marseille', 5.4, 43.3, 1347, 'najaar 1347', 'Via deze haven komt de pest Frankrijk binnen.', 'l'],
    ['parijs', 'Parijs', 2.35, 48.85, 1348, 'zomer 1348', 'In de grootste stad van West-Europa zijn te weinig graven.', 'l'],
    ['londen', 'Londen', -.1, 51.5, 1348, 'herfst 1348', 'De ziekte steekt de zee over.', 'l'],
    ['brugge', 'Brugge', 3.2, 51.2, 1349, '1349', 'De pest is in de Lage Landen. Sommige streken worden zwaar getroffen, andere minder.', 'r'],
    ['bergen', 'Bergen', 5.3, 60.4, 1349, '1349', 'Een schip brengt de pest naar Noorwegen.', 'r'],
    ['wenen', 'Wenen', 16.4, 48.2, 1349, '1349', 'Ook ver van zee slaat de ziekte toe.', 'r'],
    ['lubeck', 'Lübeck', 10.7, 53.9, 1350, '1350', 'De pest volgt de handelsroutes van de Hanze.', 'r'],
    ['moskou', 'Moskou', 37.6, 55.75, 1353, '1353', 'De pest heeft een grote ronde door Europa gemaakt. Misschien is een derde tot de helft van de mensen dood.', 'b']]}
};
