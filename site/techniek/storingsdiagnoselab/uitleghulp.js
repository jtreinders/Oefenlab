// Hulpteksten bij Uitleg (issue #2276, ronde 17). Sleutel: het id in `stapIds`, naast `steps` in app.js.
// Alle installaties hebben dezelfde drie stappen en dus ook dezelfde hulp.
import './uitleganimaties.js';

export const HULP = {
  'diag-volg': { voorkennis: [{ naar: '../instap-elektriciteit/index.html', tekst: 'Eerste stroomkringen', waarom: 'Daar zoek je eerst de fout in een eenvoudige stroomkring.' }],
    snap: `<p>Een grote installatie lijkt ingewikkeld. Toch is het een <strong>keten</strong> van onderdelen die elkaar nodig hebben. Oefen het eerst met een <strong>bureaulamp</strong>.</p>
      <div data-uh-anim="diag-keten"></div>
      <p>In het beeld van je installatie zijn de genummerde knoppen de meetplekken.</p>`
  },
  'diag-hypothese': {
    snap: `<p>Een <strong>hypothese</strong> is een vermoeden dat je kunt testen. Een goede meting laat veel vermoedens tegelijk afvallen. Kijk hoe snel dat gaat bij <strong>acht onderdelen</strong> op een rij.</p>
      <div data-uh-anim="diag-halveren"></div>`
  },
  'diag-toets': {
    snap: `<p>Waarom nog een keer meten als je de fout al hebt hersteld? Dat ken je van een <strong>lekke fietsband</strong>.</p>
      <div data-uh-anim="diag-band"></div>
      <p>De teil met water is hier je meetinstrument. Je gebruikt voor en na het herstel dezelfde meting.</p>`
  },
  vervolg: [
    { naar: '../industriele-meettechniek/index.html', tekst: 'Sensoren en meettechniek', waarom: 'Daar zie je hoe een sensor aan zijn meetwaarde komt.' },
    { naar: '../regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar zie je hoe een installatie zichzelf bijstuurt.' }
  ]
};
