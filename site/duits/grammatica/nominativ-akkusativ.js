// Lab "Nominativ en Akkusativ". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// (m) = mannelijk, (v) = vrouwelijk, (o) = onzijdig, (mv) = meervoud.
import HULP from './hulp/nominativ-akkusativ.js';

export default {
  hulp: HULP,
  titel: 'Nominativ en Akkusativ',
  regels: {
    nom: 'Het woord is het <b>onderwerp</b> (1e naamval, Nominativ): <b>der, die, das</b> en <b>ein, eine, ein</b>.',
    akk_m: 'Het woord is het <b>lijdend voorwerp</b> (4e naamval, Akkusativ) en <b>mannelijk</b>: <b>der wordt den</b>, <b>ein wordt einen</b>.',
    akk: 'Het woord is het <b>lijdend voorwerp</b>, maar vrouwelijk, onzijdig of meervoud. Dan verandert het lidwoord <b>niet</b>.'
  },
  uitleg: {
    wat: 'In het Duits verandert het lidwoord met de <b>functie</b> van het woord in de zin. Het <b>onderwerp</b> staat in de Nominativ. Het <b>lijdend voorwerp</b> staat in de Akkusativ. Alleen bij <b>mannelijke</b> woorden zie je dat: <b>der</b> wordt <b>den</b>, <b>ein</b> wordt <b>einen</b>.',
    tabel: [['', 'mannelijk', 'vrouwelijk', 'onzijdig', 'meervoud'], ['Nominativ (onderwerp)', 'der / ein', 'die / eine', 'das / ein', 'die'], ['Akkusativ (lijdend voorwerp)', '<b>den</b> / <b>einen</b>', 'die / eine', 'das / ein', 'die']],
    stappen: ['Zoek het werkwoord en het onderwerp: wie of wat doet het?', 'Is er een lijdend voorwerp? Vraag: wie of wat + werkwoord + onderwerp?', 'Is het lijdend voorwerp mannelijk? Gebruik <b>den</b> of <b>einen</b>.', 'Anders blijft het lidwoord gelijk.'],
    letop: ['Na <i>sein</i> (zijn) blijft het Nominativ: <i lang="de">Das ist <b>ein</b> Hund.</i>', 'Na <i>haben</i> komt Akkusativ: <i lang="de">Ich habe <b>einen</b> Hund.</i>', 'Alleen mannelijk enkelvoud verandert.'],
    voorbeelden: [
      { id: 'vb-der', zin: '[Der] Hund schläft.', tekst: '<i>Der Hund</i> is het onderwerp: Nominativ, dus <b>der</b>.' },
      { id: 'vb-den', zin: 'Ich sehe [den] Hund.', tekst: '<i>Hund</i> is nu het lijdend voorwerp en mannelijk: <b>den</b>.' },
      { id: 'vb-die', zin: 'Ich sehe [die] Katze.', tekst: '<i>Katze</i> is vrouwelijk. Het lidwoord blijft <b>die</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het lidwoord van het lijdend voorwerp.', vraag: 'Klik het lidwoord van het lijdend voorwerp aan.', hint: 'Vraag: wie of wat + werkwoord + onderwerp? Het lidwoord staat vóór dat woord.',
      zinnen: ['Ich sehe [den] Hund.||akk_m', 'Sie kauft [die] Tasche.||akk', 'Wir lesen [das] Buch.||akk', 'Er hat [einen] Bruder.||akk_m', 'Ich brauche [eine] Pause.||akk', 'Du nimmst [ein] Eis.||akk', 'Wir besuchen [den] Lehrer.||akk_m', 'Sie trinkt [einen] Tee.||akk_m', 'Ich höre [die] Musik.||akk', 'Er sucht [den] Schlüssel.||akk_m', 'Wir kaufen [ein] Auto.||akk', 'Du hast [eine] Idee.||akk', 'Ich esse [den] Apfel.||akk_m', 'Sie liest [einen] Brief.||akk_m', 'Wir sehen [das] Haus.||akk', 'Er trägt [die] Jacke.||akk', 'Ich kenne [den] Mann.||akk_m', 'Du brauchst [einen] Stift.||akk_m', 'Sie haben [die] Bücher.||akk', 'Ich mag [den] Film.||akk_m'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Onderwerp of lijdend voorwerp?', vraag: 'Welk lidwoord past? (m) = mannelijk, (v) = vrouwelijk, (o) = onzijdig.', hint: 'Is het woord het onderwerp of het lijdend voorwerp? Alleen mannelijk verandert: der → den.',
      zinnen: ['___ Hund (m) schläft.|Der|nom|Der,Den', 'Ich sehe ___ Hund (m).|den|akk_m|der,den', '___ Lehrer (m) kommt.|Der|nom|Der,Den', 'Wir fragen ___ Lehrer (m).|den|akk_m|der,den', '___ Film (m) ist gut.|Der|nom|Der,Den', 'Sie sehen ___ Film (m).|den|akk_m|der,den', 'Ich kaufe ___ Tisch (m).|den|akk_m|der,den', '___ Tisch (m) ist neu.|Der|nom|Der,Den', 'Er isst ___ Apfel (m).|den|akk_m|der,den', '___ Apfel (m) ist rot.|Der|nom|Der,Den', 'Ich nehme ___ Bus (m).|den|akk_m|der,den', '___ Bus (m) kommt spät.|Der|nom|Der,Den', 'Wir kaufen ___ Lampe (v).|die|akk|die,den', 'Du liest ___ Buch (o).|das|akk|das,den', 'Sie sucht ___ Ball (m).|den|akk_m|der,den', '___ Ball (m) liegt im Garten.|Der|nom|Der,Den', 'Ich trage ___ Tasche (v).|die|akk|die,den', 'Er öffnet ___ Fenster (o).|das|akk|das,den', 'Wir besuchen ___ Opa (m).|den|akk_m|der,den', '___ Opa (m) wohnt in Köln.|Der|nom|Der,Den'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>ein</i>, <i>eine</i> of <i>einen</i>.', vraag: 'Typ <i>ein</i>, <i>eine</i> of <i>einen</i>.', hint: 'Lijdend voorwerp en mannelijk: einen. Vrouwelijk: eine. Anders: ein.',
      zinnen: ['Ich habe ___ Bruder (m).|einen|akk_m', 'Das ist ___ Hund (m).|ein|nom', 'Sie kauft ___ Lampe (v).|eine|akk', 'Wir nehmen ___ Brot (o).|ein|akk', 'Er hat ___ Hund (m).|einen|akk_m', 'Das ist ___ Katze (v).|eine|nom', 'Ich brauche ___ Stift (m).|einen|akk_m', 'Du hast ___ Fahrrad (o).|ein|akk', 'Sie trinkt ___ Saft (m).|einen|akk_m', 'Das ist ___ Tisch (m).|ein|nom', 'Wir suchen ___ Tasche (v).|eine|akk', 'Ich esse ___ Apfel (m).|einen|akk_m', 'Er schreibt ___ Brief (m).|einen|akk_m', 'Das ist ___ Buch (o).|ein|nom', 'Ich sehe ___ Vogel (m).|einen|akk_m', 'Sie hat ___ Schwester (v).|eine|akk', 'Wir kaufen ___ Computer (m).|einen|akk_m', 'Du liest ___ Buch (o).|ein|akk', 'Ich möchte ___ Kuchen (m).|einen|akk_m', 'Hier wohnt ___ Lehrer (m).|ein|nom'] }
  ]
};
