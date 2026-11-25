// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { table } from '../../gegevens4q/gegevens.js';

const tijdstippen = ['08:10','09:35','10:00','11:25','13:05','14:40'];
const kolommen = [
  ['Temperatuur','°C', (tier, trek) => tier < 3 ? trek(10,24) : trek(65,250)/10],
  ['Windsnelheid','km/u', (_, trek) => trek(3,25)],
  ['Neerslag','mm', (tier, trek) => tier < 3 ? trek(0,5) : trek(0,40)/10],
];
const nl = n => String(n).replace('.',',');

export const tabelwaarde = kandidaat('rk.b.001', ['opzoeken','terugzoeken'], (tier, variant, trek) => {
  const n = tier+1;
  const breedte = tier === 1 ? 1 : tier < 4 ? 2 : 3;
  const gebruikt = kolommen.slice(0,breedte);
  const mat = tijdstippen.slice(0,n).map(() => gebruikt.map(([, , waarde])=>waarde(tier,trek)));
  const rij = trek(0,n-1);
  const kol = trek(0,breedte-1);
  // Zorg dat één terugzoekwaarde in de gekozen kolom maar één keer voorkomt.
  if (variant === 'terugzoeken') {
    const doel = mat[rij][kol];
    for (let i=0;i<mat.length;i++) if (i!==rij && mat[i][kol]===doel) mat[i][kol] = doel+1;
  }
  const [grootheid,eenheid] = gebruikt[kol];
  const tijd = tijdstippen[rij];
  const getalWaarde = mat[rij][kol];
  const tijdRijen = tijdstippen.slice(0,n);
  const zoeken = variant === 'opzoeken';
  return {
    prompt: zoeken ? `Lees bij ${tijd} de waarde in de kolom ${grootheid.toLowerCase()}. Geef ook de eenheid.`
      : `Bij welk tijdstip staat ${nl(getalWaarde)} in de kolom ${grootheid.toLowerCase()}? Geef ook de eenheid uit de kop.`,
    visual: {soort:'tabellen', tafels:[table('Metingen bij het schoolplein',
      ['Tijdstip', ...gebruikt.map(([naam, eenh])=>`${naam} (${eenh})`)],
      mat.map((waarden, i) => [tijdRijen[i], ...waarden.map(nl)]))]},
    velden: [
      zoeken ? getal('waarde','Waarde uit de tabel','Volg de rij en kolom tot het kruispunt.')
        : keuze('tijd','Tijdstip','Zoek de waarde in de genoemde kolom en lees het tijdstip in dezelfde rij.',tijdRijen),
      keuze('eenheid','Eenheid','Lees de haakjes in de kolomkop.',['°C','km/u','mm']),
    ],
    oplossingen: { ...(zoeken?{waarde:getalWaarde}:{tijd}), eenheid },
    signalen: [variant,'eenheid-uit-kop'],
    hints: [
      'Zoek eerst in de kolomkop welke meting je nodig hebt.',
      zoeken ? 'Volg de rij van het gevraagde tijdstip tot die kolom.' : 'Lees het tijdstip in dezelfde rij als de gevonden waarde.',
      `Gebruik de kolom ${grootheid.toLowerCase()} met eenheid ${eenheid}.`,
    ],
    uitleg: `Om ${tijd} is de waarde ${nl(getalWaarde)} ${eenheid}. De tabelkop geeft de eenheid.`,
  };
});
