// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { hoektype, lijnrelatie, rechthoek, zijden } from './geometrie.js';
import { keuze, selectie, maakKandidaat, vormen } from './opgave.js';

const tiers = vormen([
  [['lijnpaar', 'Onderscheidt evenwijdige en loodrechte lijnparen van een schuin snijdend paar.'],
   ['hoek-benoemen', 'Benoemt één gemarkeerde hoek als scherp, recht of stomp.']],
  [['evenwijdig-voorbeeld', 'Selecteert evenwijdige lijnparen en sluit kruisende voorbeelden uit.'],
   ['hoek-gedraaid', 'Herkent het hoektype en de invloed van draaien.']],
  [['loodrecht-kiezen', 'Vindt een loodrecht paar met een snijpunt op verlengden.'],
   ['hoeken-vergelijken', 'Selecteert de scherpe hoeken van een gedraaide driehoek.']],
  [['lijnparen-in-figuur', 'Vindt alle aangegeven evenwijdige paren in een figuur met binnenlijn.'],
   ['hoek-bij-binnenlijn', 'Onderscheidt een hele hoek van de deelhoek naast een binnenlijn.']],
  [['lijnvoorbeeld-toetsen', 'Vindt in samengestelde figuren een tegenvoorbeeld bij een bewering over lijnparen.'],
   ['hoeken-in-figuur', 'Selecteert rechte of stompe gemarkeerde hoeken uit samengestelde figuren.']]
]);

const lijnTypes = ['evenwijdig', 'loodrecht', 'geen van beide'];
const hoekTypes = ['scherp', 'recht', 'stomp'];

function maak({ naam }, trek) {
  const b = trek(8, 11);
  const h = trek(5, 7);
  const schuif = trek(2, 4);
  const basis = rechthoek(b, h);
  const schuin = [[0, 0], [b, 0], [b + schuif, h], [schuif, h]];
  const trap = [[0, 0], [b, 0], [b - 2, h], [0, h]];
  const vorm = (punten, extra = {}) => ({ punten, draai: trek(1, 5), spiegel: !!trek(0, 1), ...extra });
  const lijn = (naam, punten) => ({ naam, punten });
  const boog = (naam, punten, extra = {}) => ({ naam, punten, ...extra });
  const lijnpaar = type => [
    [[0, 0], [b, 0]],
    {
      evenwijdig: [[1, h], [b + 1, h]],
      loodrecht: [[schuif, -2], [schuif, h]],
      'geen van beide': [[1, h], [b + 1, -2]]
    }[type]
  ];
  const hoek = type => [[b, 0], [0, 0], [{ scherp: schuif, recht: 0, stomp: -schuif }[type], h]];
  const lijnVeld = (label, lijnen) => keuze('relatie', label, lijnrelatie(...lijnen), lijnTypes,
    'Denk beide lijnen langer. Kijk of ze evenwijdig lopen, of elkaar onder een rechte hoek snijden.');
  const hoekVeld = (id, label, stralen) => keuze(id, label, hoektype(stralen), hoekTypes,
    'Volg de twee benen vanaf de top. Vergelijk hun opening met een rechte hoek.');
  const geef = (prompt, panelen, fields, hints) => ({ prompt, visual: { panelen, orienteerbaar: true }, fields, hints });
  const lijnHints = [
    'Kijk naar de richting van elk lijnstuk.',
    'Denk de lijnstukken langer, ook voorbij de getekende uiteinden.',
    'Evenwijdige lijnen blijven op gelijke afstand. Loodrechte lijnen snijden elkaar onder een rechte hoek.'
  ];
  const hoekHints = [
    'Zoek de top waar de twee benen samenkomen.',
    'Vergelijk de opening tussen die benen met een hoek van een blaadje.',
    'Kleiner dan 90° is scherp. Precies 90° is recht. Tussen 90° en 180° is stomp.'
  ];
  const panelNamen = ['Figuur A', 'Figuur B', 'Figuur C'];

  function kiesVoorbeelden(figuren, predicaat, kop, feedback, panelMaak, hints) {
    const reeks = [...figuren];
    for (let i = reeks.length - 1; i > 0; i--) {
      const j = trek(0, i);
      [reeks[i], reeks[j]] = [reeks[j], reeks[i]];
    }
    return geef(kop, reeks.map((figuur, i) => panelMaak(figuur, panelNamen[i])), [
      selectie('figuren', 'Kies de figuren', panelNamen.filter((_, i) => predicaat(reeks[i])), panelNamen, feedback)
    ], hints);
  }

  switch (naam) {
    case 'lijnpaar': {
      const paar = lijnpaar(lijnTypes[trek(0, 2)]);
      return geef('Hoe liggen de lijnen k en l ten opzichte van elkaar?', [
        vorm([], { draai: trek(0, 1), lijnen: [lijn('k', paar[0]), lijn('l', paar[1])] })
      ], [lijnVeld('Lijnrelatie', paar)], lijnHints);
    }
    case 'hoek-benoemen': {
      const benen = hoek(hoekTypes[trek(0, 2)]);
      return geef('Welk type hoek geeft de boog aan?', [
        vorm([], { draai: 0, lijnen: [lijn('', benen.slice(0, 2)), lijn('', benen.slice(1))], hoeken: [boog('', benen)] })
      ], [hoekVeld('hoek', 'Hoektype', benen)], hoekHints);
    }
    case 'evenwijdig-voorbeeld': {
      const parallel = lijnpaar('evenwijdig');
      const kruisend = lijnpaar(trek(0, 1) ? 'loodrecht' : 'geen van beide');
      const kort = [[[0, 0], [b - 3, 0]], [[schuif, h], [b, h]]];
      return kiesVoorbeelden([parallel, kruisend, kort], paar => lijnrelatie(...paar) === 'evenwijdig',
        'In welke figuren zijn de twee lijnen evenwijdig?',
        'Vergelijk de richtingen. De getekende lijnstukken hoeven niet even lang te zijn.',
        (paar, titel) => vorm([], { titel, lijnen: paar.map((p, i) => lijn(['k', 'l'][i], p)) }), lijnHints);
    }
    case 'hoek-gedraaid': {
      const benen = hoek(trek(0, 1) ? 'recht' : 'scherp');
      return geef('Welk type hoek zie je? Je kunt de figuur draaien of spiegelen. Wat gebeurt er dan met de grootte van de hoek?', [
        vorm([], { lijnen: [lijn('', benen.slice(0, 2)), lijn('', benen.slice(1))], hoeken: [boog('', benen)] })
      ], [
        hoekVeld('hoek', 'Hoektype', benen),
        keuze('grootte', 'Grootte na draaien of spiegelen', 'Blijft gelijk', ['Wordt groter', 'Wordt kleiner', 'Blijft gelijk'],
          'De stand van ieder been verandert mee. Hun onderlinge opening blijft hetzelfde.')
      ], [...hoekHints.slice(0, 2), 'Bij draaien en spiegelen blijft de opening tussen de benen gelijk.']);
    }
    case 'loodrecht-kiezen': {
      const ab = [[0, 0], [b, 0]];
      const verticaal = [[b + 2, h - 2], [b + 2, h]];
      const horizontaal = [[1, -h], [4, -h]];
      const [cd, ef] = trek(0, 1) ? [verticaal, horizontaal] : [horizontaal, verticaal];
      const opties = ['CD', 'EF'];
      const loodrecht = [cd, ef].findIndex(paar => lijnrelatie(ab, paar) === 'loodrecht');
      return geef('Welk lijnstuk staat loodrecht op AB? Denk de stukken langer.', [
        vorm([], { lijnen: [lijn('AB', ab), lijn('CD', cd), lijn('EF', ef)] })
      ], [keuze('lijn', 'Loodrecht op AB', opties[loodrecht], opties,
        'Denk AB en elk ander lijnstuk langer. Zoek de kruising met een hoek van 90°.')], lijnHints);
    }
    case 'hoeken-vergelijken': {
      const driehoek = [[0, 0], [b, 0], [trek(0, 1) ? -schuif : 0, h]];
      const hoeken = driehoek.map((p, i) => boog('ABC'[i], [driehoek[(i + 2) % 3], p, driehoek[(i + 1) % 3]]));
      return geef('Selecteer alle scherpe hoeken in de driehoek.', [
        vorm(driehoek, { hoeken, hoekletters: true })
      ], [selectie('hoeken', 'Scherpe hoeken', hoeken.filter(a => hoektype(a.punten) === 'scherp').map(a => a.naam),
        ['A', 'B', 'C'], 'Controleer bij elk hoekpunt of de opening kleiner is dan een rechte hoek.')], hoekHints);
    }
    case 'lijnparen-in-figuur': {
      const punten = trek(0, 1) ? schuin : trap;
      const rand = zijden(punten);
      const diag = [punten[0], punten[2]];
      const paren = [[rand[0], rand[2]], [rand[1], rand[3]], [rand[0], diag]];
      const opties = ['AB en CD', 'BC en DA', 'AB en AC'];
      return geef('Welke van deze lijnparen zijn evenwijdig? Bekijk ook de stippellijn AC.', [
        vorm(punten, { hoekletters: true, lijnen: [lijn('', diag)] })
      ], [selectie('paren', 'Evenwijdige lijnparen', opties.filter((_, i) => lijnrelatie(...paren[i]) === 'evenwijdig'),
        opties, 'Vergelijk elk genoemd paar apart. Lijnen die elkaar raken of kruisen zijn niet evenwijdig.')], lijnHints);
    }
    case 'hoek-bij-binnenlijn': {
      const punten = trek(0, 1) ? basis : schuin;
      const heel = [punten[1], punten[0], punten[3]];
      const deel = [punten[1], punten[0], punten[2]];
      return geef('De binnenlijn AC verdeelt hoek A. Benoem de hele hoek X en de kleinere hoek Y.', [
        vorm(punten, { hoekletters: true, lijnen: [lijn('', [punten[0], punten[2]])], hoeken: [boog('X', heel, { buitenste: true }), boog('Y', deel)] })
      ], [hoekVeld('heel', 'Hoek X (AB en AD)', heel), hoekVeld('deel', 'Hoek Y (AB en AC)', deel)], [
        'Beide hoeken hebben hun top in A.',
        'Volg bij X de twee randzijden. Volg bij Y één randzijde en de binnenlijn.',
        'Vergelijk de hele opening en de deelopening apart met 90°.'
      ]);
    }
    case 'lijnvoorbeeld-toetsen':
      return kiesVoorbeelden([basis, trap, schuin], punten => lijnrelatie(zijden(punten)[1], zijden(punten)[3]) !== 'evenwijdig',
        'Iemand zegt dat BC en DA in alle drie de figuren evenwijdig zijn. Selecteer elke figuur die de uitspraak weerlegt.',
        'Let op BC en DA. Als die lijnen bij verlengen naar elkaar toe lopen, is de figuur een tegenvoorbeeld.',
        (punten, titel) => vorm(punten, { titel, hoekletters: true, lijnen: [lijn('', [punten[0], punten[2]])] }), lijnHints);
    case 'hoeken-in-figuur': {
      const punten = trek(0, 1) ? trap : schuin;
      const hoeken = punten.map((p, i) => boog('ABCD'[i], [punten[(i + 3) % 4], p, punten[(i + 1) % 4]]));
      const gevraagd = punten === trap && trek(0, 1) ? 'recht' : 'stomp';
      return geef(`Selecteer alle ${gevraagd === 'recht' ? 'rechte' : 'stompe'} hoeken. De boog geeft aan welke opening telt.`, [
        vorm(punten, { lijnen: [lijn('', [punten[0], punten[2]])], hoeken, hoekletters: true })
      ], [selectie('hoeken', 'Hoeken die passen', hoeken.filter(a => hoektype(a.punten) === gevraagd).map(a => a.naam), ['A', 'B', 'C', 'D'],
        'Vergelijk de opening tussen de twee randzijden. Gebruik de binnenlijn alleen als een boog daarop eindigt.')], hoekHints);
    }
  }
}
export const { meta, make, generate } = maakKandidaat('rk.m.026', 'Lijnen en hoeken herkennen', tiers, maak);
