// Maat in de catalogus -> voorwerp in de zoomapp Van atoom tot heelal, alleen als beide dezelfde maat gebruiken (verschil onder 8%).
// Voor alle andere maten tekent de zoomapp een maatstreep.
export const koppeling = {
 'plancklengte':'planck', 'proton':'proton', 'waterstofatoom':'waterstof', 'dna':'dna', 'zuurstof':'zuurstof', 'fullereen':'fullereen',
 'coronavirus':'corona', 'rinovirus':'rinovirus', 'e-coli':'bacterie', 'rode-bloedcel':'rode-bloedcel', 'eicel':'eicel', 'ribosoom':'ribosoom',
 'celkern':'celkern', 'pantoffeldiertje':'pantoffeldiertje', 'beerdiertje':'beerdiertje', 'volvox':'volvox', 'haar':'haar', 'mier':'mier',
 'blauwe-vinvis':'vinvis', 'struisvogel':'struisvogel', 'giraffe':'giraffe', 'sequoiadendron':'mammoetboom', 'foerageerbij':'bij', 'mens':'mens',
 'papier-a4':'a4', 'voetbal':'voetbal', 'tafeltennisbal':'tafeltennisbal', 'eiffeltoren':'eiffeltoren', 'burj-khalifa':'burj', 'iss':'iss',
 'saturn-v':'saturn-v', 'jwst':'jwst', 'everest':'everest', 'nederland':'nederland', 'zon':'zon', 'betelgeuze':'betelgeuze',
 'sirius-a':'sirius', 'sirius-b':'siriusb', 'aarde-maan':'aardemaan', 'astronomische-eenheid':'ae', 'proxima':'proxima', 'orionnevel':'orionnevel',
 'krabnevel':'krabnevel', 'omegacentauri':'omegacentauri', 'rozetnevel':'rozetnevel', 'melkweg':'melkweg', 'sombrerostelsel':'sombrero', 'lokalegroep':'lokalegroep',
 'andromeda-afstand':'andromeda-afstand', 'virgo':'virgo', 'laniakea':'laniakea', 'bootes-leegte':'bootes', 'sloan':'sloan', 'waarneembare-heelal':'heelal',
 'kubus-cm':'kubus', 'proxima-ster':'proximaster', 'lichtjaar':'lichtjaar', 'mercurius':'mercurius', 'venus':'venus', 'aarde':'aarde',
 'mars':'mars', 'jupiter':'jupiter', 'saturnus':'saturnus', 'uranus':'uranus', 'neptunus':'neptunus', 'pluto':'pluto',
 'maan':'maan', 'maan-401':'phobos', 'maan-402':'deimos', 'maan-501':'io', 'maan-502':'europa', 'maan-503':'ganymedes',
 'maan-504':'callisto', 'maan-601':'mimas', 'maan-602':'enceladus', 'maan-603':'tethys', 'maan-605':'rhea', 'maan-606':'titan',
 'maan-607':'hyperion', 'maan-608':'iapetus', 'maan-609':'phoebe', 'maan-610':'janus', 'maan-611':'epimetheus', 'maan-618':'pan',
 'maan-705':'miranda', 'maan-801':'triton', 'maan-901':'charon', 'sb-1':'ceres', 'sb-4':'vesta',
};

export function toonCatalogusmaat(zoomapp, o) {
  const voorwerp = zoomapp.byId[koppeling[o.id]];
  if (voorwerp) zoomapp.kies(voorwerp, true);
  else zoomapp.maatstreep({ n: o.naam, m: o.meter });
}
