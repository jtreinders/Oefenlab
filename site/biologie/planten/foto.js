/* Foto's in dit lab. Zie ook foto/bronnen.csv. */
const F = (f, titel, zie, maker, nr, cc0, bewerking = 'verkleind') => ({ f: `foto/${f}.webp`, titel, zie, maker: `${maker}, iNaturalist`, licentie: cc0 ? 'CC0' : 'CC BY 4.0', licentieUrl: `https://creativecommons.org/${cc0 ? 'publicdomain/zero/1.0/' : 'licenses/by/4.0/'}`, bron: `https://www.inaturalist.org/observations/${nr}`, bewerking });
export const FOTOS = {
  tulp: F('tulp', 'Een tulp van binnen', 'In het midden zit de stamper. Daaromheen staan zes meeldraden.', 'David Delon', 71616509),
  hommel: F('hommel', 'Hommel in een bloem', 'De hommel zit vlak bij de meeldraden. Op het blad eronder ligt stuifmeel.', 'supervegan', 372342014, true, 'uitsnede, verkleind'),
  katjes: F('hazelaar', 'Katjes van een hazelaar', 'Eén katje bestaat uit heel veel kleine mannelijke bloemen.', 'ahabo', 148601901),
  gras: F('gras', 'Bloeiend gras', 'De gele helmknoppen hangen buiten de bloemen, in de wind.', 'Vasily Moryashkin', 218993920),
  pluis: F('paardenbloem', 'Uitgebloeide paardenbloem', 'Aan elk pluisje hangt een vruchtje met één zaad.', 'Илья Руденко', 175965165),
  esdoorn: F('esdoorn', 'Vruchten van een esdoorn', 'Elke vleugel hoort bij één zaad. Meestal zijn het er twee, hier drie.', 'Mark Apgar', 281113747, false, 'uitsnede, verkleind'),
  klit: F('klit', 'Klitten', 'De puntjes aan de klit hebben kleine haakjes.', 'Sandy Wolkenberg', 35747795, false, 'uitsnede, verkleind'),
  vogel: F('kramsvogel', 'Kramsvogel met een bes', 'De vogel eet de bes met de zaden erin.', 'Михаил Голомысов', 102627922),
  wortel: F('kiem', 'Esdoornzaad kiemt', 'Het worteltje komt als eerste naar buiten. De vleugel zit er nog aan.', 'Kent P. McFarland', 39821366, true, 'uitsnede, verkleind'),
  beuk: F('beuk', 'Jonge beuk', 'De twee grote zaadlobben zijn open. Rechts komt het eerste gewone blad.', 'Stephen James McWilliam', 45415537, true)
};
