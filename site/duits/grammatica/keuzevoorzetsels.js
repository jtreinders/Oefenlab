// Lab "Keuzevoorzetsels". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
const O = { m: 'den,dem', v: 'die,der', o: 'das,dem' };
// Het vijfde veld geeft bij dubbelzinnige bewegingszinnen de bedoelde situatie.
// De Duitse zin (en dus de bestaande voorleesaudio) blijft onveranderd.
const metOpties = ([z, context]) => `${z}|${O[z.match(/\((m|v|o)\)/)[1]]}${context ? `|${context} Welk lidwoord past?` : ''}`;
const metContext = ([z, context]) => context ? `${z}||${context} Typ het lidwoord.` : z;
const parkBeeld = doel => `<svg viewBox="0 0 124 44" width="124" height="44" style="display:block;max-width:100%;margin-top:4px" role="img" aria-label="${doel ? 'Pijl van buiten door de ingang het park in.' : 'Pijl geheel binnen het park.'}"><rect x="26" y="4" width="94" height="36" rx="4" fill="#eff5dc"/><path d="M26 16V4H120V40H26V28" fill="none" stroke="#58713b" stroke-width="2"/><g fill="#a2b876"><circle cx="98" cy="12" r="4"/><circle cx="110" cy="32" r="4"/><circle cx="39" cy="32" r="4"/></g><path d="${doel ? 'M4 22H60M51 15L60 22L51 29' : 'M53 22H91M82 15L91 22L82 29'}" fill="none" stroke="#22394b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const parkVraag = 'De kinderen zijn al in het park en rennen daar rond. Gebruik het voorzetsel in met het juiste lidwoord (samengetrokken als dat kan).';
import HULP from './hulp/keuzevoorzetsels.js';

export default {
  hulp: HULP,
  titel: 'Keuzevoorzetsels: wo of wohin?',
  regels: {
    wo: 'Het voorzetsel geeft de <b>plaats</b> aan waar iets is of gebeurt (<i lang="de">Wo?</i>). Ook bij beweging op die plaats kies je de <b>Dativ</b>: <b>dem, der, dem</b>.',
    wohin: 'Het voorzetsel geeft de <b>bestemming</b> aan waar iets heen gaat (<i lang="de">Wohin?</i>). Dan kies je de <b>Akkusativ</b>: <b>den, die, das</b>.'
  },
  uitleg: {
    wat: 'Negen voorzetsels kunnen met twee naamvallen: <b>in, an, auf, unter, über, vor, hinter, neben, zwischen</b>. Bij plaats en richting vraag je: <b>Wo?</b> (waar is iets of gebeurt iets?) of <b>Wohin?</b> (waarheen gaat het?). Een bewegingswerkwoord betekent niet automatisch Akkusativ.',
    tabel: [
      ['Wo? (plaats)', 'Dativ', 'Das Buch liegt auf <b>dem</b> Tisch.'],
      ['Wohin? (richting)', 'Akkusativ', 'Ich lege das Buch auf <b>den</b> Tisch.'],
      ['Wo? (beweging daar)', 'Dativ', `Die Kinder laufen <b>im</b> Park.${parkBeeld(false)}`],
      ['Wohin? (bestemming)', 'Akkusativ', `Die Kinder laufen <b>in den</b> Park.${parkBeeld(true)}`]
    ],
    stappen: ['Kijk wat het voorzetsel in de zin betekent, niet alleen naar het werkwoord.', 'Geeft het de plek aan waar iets is of beweegt? <b>Wo?</b> → Dativ. De kinderen rennen al in het park: <i lang="de">im Park</i>.', 'Geeft het aan waar iets naartoe gaat? <b>Wohin?</b> → Akkusativ. De kinderen rennen het park in: <i lang="de">in den Park</i>.', 'Kies daarna het lidwoord dat bij de naamval en het geslacht van het naamwoord past.'],
    letop: ['<i lang="de">liegen – legen, stehen – stellen, sitzen – setzen</i>: het eerste geeft aan waar iets is, het tweede vaak waar je iets neerzet.', 'Werkwoorden als <i lang="de">laufen, gehen</i> en <i lang="de">springen</i> kunnen met beide naamvallen: rennen of springen op dezelfde plek is niet hetzelfde als ergens naartoe gaan.', 'Vaak trekken voorzetsel en lidwoord samen: <i lang="de">in dem → im, in das → ins, an dem → am</i>.', 'Deze les gaat over letterlijke plaats en richting. Bron: <a href="https://grammis.ids-mannheim.de/progr@mm/6858">Leibniz-Institut für Deutsche Sprache, grammis: Wechselpräpositionen</a>.'],
    voorbeelden: [
      { id: 'vb-auf', zin: 'Das Buch liegt [auf] dem Tisch.', tekst: 'Het boek ligt er al: <i>Wo?</i> Dus Dativ: <b>dem</b>.' },
      { id: 'vb-auf-2', zin: 'Ich lege das Buch [auf] den Tisch.', tekst: 'De tafel is de bestemming van het boek: <i>Wohin?</i> Dus Akkusativ: <b>den</b>.' },
      { id: 'vb-unter', zin: 'Die Katze sitzt [unter] dem Stuhl.', tekst: 'De kat zit daar: <i>Wo?</i> Dus Dativ: <b>dem</b>.' },
      { id: 'vb-im', zin: 'Die Kinder laufen [im] Park.', tekst: 'De kinderen bewegen, maar ze zijn al in het park. <i>Wo?</i> Dus Dativ: <b>im</b> (= in dem). Vergelijk <i lang="de">in den Park</i>: dan rennen ze het park in.' },
      { id: 'vb-in', zin: 'Das Kind läuft [in] die Küche.', tekst: 'Het kind rent vanuit een andere kamer naar de keuken. De keuken is de bestemming: <i>Wohin?</i> Dus Akkusativ: <b>die</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het voorzetsel.', vraag: 'Klik het voorzetsel aan.', hint: 'Zoek <b>in, an, auf, unter, über, vor, hinter, neben</b> of <b>zwischen</b>. <b>Im</b> bestaat uit <i>in + dem</i>.',
      zinnen: ['Das Buch liegt [auf] dem Tisch.||wo', 'Ich lege das Buch [auf] den Tisch.||wohin', 'Die Katze sitzt [unter] dem Stuhl.||wo', 'Die Katze läuft [unter] den Stuhl.||wohin', 'Das Bild hängt [über] dem Sofa.||wo', 'Wir hängen das Bild [über] das Sofa.||wohin', 'Der Hund liegt [vor] der Tür.||wo', 'Er stellt die Schuhe [vor] die Tür.||wohin', 'Das Fahrrad steht [hinter] dem Haus.||wo', 'Sie stellt das Fahrrad [hinter] das Haus.||wohin', 'Ich sitze [neben] der Lehrerin.||wo', 'Setz dich [neben] die Lehrerin.||wohin', 'Die Lampe steht [zwischen] dem Bett und dem Schrank.||wo', 'Wir wohnen [in] der Stadt.||wo', 'Wir fahren [in] die Stadt.||wohin', 'Das Poster hängt [an] der Wand.||wo', 'Ich hänge das Poster [an] die Wand.||wohin', 'Der Ball liegt [hinter] dem Baum.||wo', 'Das Kind springt [auf] das Bett.||wohin', 'Die Tasche steht [neben] dem Tisch.||wo', 'Die Kinder laufen [im] Park.||wo||Klik het samengevoegde voorzetsel en lidwoord aan.'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Wo of wohin? Kies het lidwoord.', vraag: 'Welk lidwoord past? (m), (v) of (o).', hint: 'Wo? De plek waar iets is of beweegt: Dativ. Wohin? De bestemming: Akkusativ.',
      zinnen: [
        ['Das Buch liegt auf ___ Tisch (m).|dem|wo'], ['Ich lege das Buch auf ___ Tisch (m).|den|wohin'],
        ['Die Katze sitzt unter ___ Bett (o).|dem|wo'], ['Die Katze läuft unter ___ Bett (o).|das|wohin', 'De kat rent van buiten naar de plek onder het bed.'],
        ['Das Bild hängt an ___ Wand (v).|der|wo'], ['Er hängt das Bild an ___ Wand (v).|die|wohin'],
        ['Der Hund liegt vor ___ Sofa (o).|dem|wo'], ['Der Hund springt auf ___ Sofa (o).|das|wohin', 'De hond springt vanaf de vloer op de bank.'],
        ['Wir stehen vor ___ Schule (v).|der|wo'], ['Wir gehen in ___ Schule (v).|die|wohin', 'We gaan van buiten het schoolgebouw in.'],
        ['Das Auto steht hinter ___ Haus (o).|dem|wo'], ['Sie fährt das Auto hinter ___ Haus (o).|das|wohin', 'Ze rijdt de auto van de straat naar de plek achter het huis.'],
        ['Ich sitze neben ___ Freund (m).|dem|wo'], ['Ich setze mich neben ___ Freund (m).|den|wohin'],
        ['Die Lampe hängt über ___ Tisch (m).|dem|wo'], ['Er hängt die Lampe über ___ Tisch (m).|den|wohin'],
        ['Die Schuhe stehen unter ___ Stuhl (m).|dem|wo'], ['Sie stellt die Schuhe unter ___ Stuhl (m).|den|wohin'],
        ['Das Kind spielt in ___ Küche (v).|der|wo', 'Het kind speelt en beweegt in de keuken; het is daar al.'], ['Das Kind läuft in ___ Küche (v).|die|wohin', 'Het kind rent vanuit de woonkamer de keuken in.']
      ].map(metOpties).concat(`Die Kinder laufen ___ Park (m).|im|wo|im,in den|${parkVraag}`) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het lidwoord.', vraag: 'Typ het lidwoord: <i>den</i>, <i>die</i>, <i>das</i>, <i>dem</i> of <i>der</i>.', hint: 'Wo? De plek (ook bij beweging): dem, der, dem. Wohin? De bestemming: den, die, das.',
      zinnen: [
        ['Die Tasche liegt auf ___ Stuhl (m).|dem|wo'], ['Ich lege die Tasche auf ___ Stuhl (m).|den|wohin'],
        ['Der Ball liegt unter ___ Auto (o).|dem|wo'], ['Der Ball rollt unter ___ Auto (o).|das|wohin', 'De bal rolt vanaf de stoep tot onder de auto.'],
        ['Die Uhr hängt an ___ Wand (v).|der|wo'], ['Sie hängt die Uhr an ___ Wand (v).|die|wohin'],
        ['Die Kinder spielen hinter ___ Haus (o).|dem|wo', 'De kinderen spelen en bewegen achter het huis; ze zijn daar al.'], ['Die Kinder laufen hinter ___ Haus (o).|das|wohin', 'De kinderen rennen vanaf de voordeur naar de achterkant van het huis.'],
        ['Der Lehrer steht vor ___ Klasse (v).|der|wo'], ['Der Lehrer geht vor ___ Klasse (v).|die|wohin', 'De leraar loopt naar de plek vóór de klas.'],
        ['Das Handy liegt neben ___ Computer (m).|dem|wo'], ['Ich lege das Handy neben ___ Computer (m).|den|wohin'],
        ['Der Vogel sitzt auf ___ Baum (m).|dem|wo'], ['Der Vogel fliegt auf ___ Baum (m).|den|wohin', 'De vogel vliegt vanaf de grond de boom op.'],
        ['Wir wohnen in ___ Stadt (v).|der|wo'], ['Wir ziehen in ___ Stadt (v).|die|wohin', 'We verhuizen naar de stad.'],
        ['Das Bild hängt über ___ Bett (o).|dem|wo'], ['Ich hänge das Bild über ___ Bett (o).|das|wohin'],
        ['Die Katze schläft unter ___ Tisch (m).|dem|wo'], ['Die Katze springt auf ___ Tisch (m).|den|wohin', 'De kat springt van de grond op de tafel.']
      ].map(metContext).concat(`Die Kinder laufen ___ Park (m).|im|wo||${parkVraag}`) }
  ]
};
