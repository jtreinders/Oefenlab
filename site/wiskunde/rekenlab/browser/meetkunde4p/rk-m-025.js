// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { eigenschappen, rechthoek } from './geometrie.js';
import { getal, keuze, selectie, maakKandidaat, vormen } from './opgave.js';

const tiers = vormen([
  [['hoekpunten', 'Verbindt het aantal hoekpunten met driehoek of vierhoek.'],
   ['driehoek-kiezen', 'Selecteert driehoeken uit uiteenlopende standen en vormen.']],
  [['rechte-hoeken', 'Herkent een rechthoek aan vier rechte hoeken.'],
   ['gelijke-zijden', 'Onderscheidt een vierkant en een andere rechthoek op basis van zijlengtes.']],
  [['ruit-of-rechthoek', 'Onderscheidt vier gelijke zijden en vier rechte hoeken als verschillende eigenschappen.'],
   ['parallelle-paren', 'Telt paren evenwijdige zijden en koppelt ze aan een parallellogram of trapezium.']],
  [['vierkant-inclusief', 'Kent aan hetzelfde vierkant alle passende figuurnamen toe.'],
   ['trapezium-kiezen', 'Past de inclusieve trapeziumdefinitie toe op een figurenverzameling.']],
  [['stelling-toetsen', 'Selecteert een geometrisch tegenvoorbeeld bij een onjuiste algemene uitspraak.'],
   ['eigenschap-combineren', 'Combineert twee gegeven eisen en kiest alle passende figuren.']]
]);

export const trapeziumDefinitie = 'Een trapezium is een vierhoek met minstens één paar evenwijdige overstaande zijden.';
const categories = ['driehoek', 'vierhoek', 'rechthoek', 'vierkant', 'ruit', 'parallellogram', 'trapezium'];
const jaNee = geldig => geldig ? 'Ja' : 'Nee';

function maak({ naam }, trek) {
  const b = trek(7, 10);
  const h = b - 3;
  const schuif = trek(2, 3);
  const driehoek = [[0, 0], [b, 0], [schuif, h]];
  const rechthoekig = [[0, 0], [b, 0], [0, h]];
  const vierkant = rechthoek(h, h);
  const lang = rechthoek(b, h);
  // Alle zijden hebben lengte 5, want de schuine vector is (3, 4).
  const ruit = [[0, 0], [5, 0], [8, 4], [3, 4]];
  const parallellogram = [[0, 0], [b, 0], [b + schuif, h], [schuif, h]];
  const trapezium = [[0, 0], [b, 0], [b - 2, h], [schuif, h]];
  const vierhoek = [[0, 0], [b, 1], [b - 2, h], [-1, h + 1]];
  const panel = (punten, titel) => ({ punten, titel, hoekletters: true, draai: trek(1, 5), spiegel: !!trek(0, 1) });
  const geef = (prompt, panelen, fields, hints, definitie = '', uitleg = '') => ({
    prompt, visual: { panelen, orienteerbaar: true }, fields, hints, definitie, uitleg
  });
  const opties = ['Figuur A', 'Figuur B', 'Figuur C'];
  // Wissel de volgorde zodat de letter geen aanwijzing geeft.
  function vergelijk(figuren) {
    const reeks = [...figuren];
    for (let i = reeks.length - 1; i > 0; i--) {
      const j = trek(0, i);
      [reeks[i], reeks[j]] = [reeks[j], reeks[i]];
    }
    return opties.map((titel, i) => ({ ...panel(reeks[i], titel), kenmerken: eigenschappen(reeks[i]) }));
  }
  const toon = reeks => reeks.map(({ kenmerken, ...figuur }) => figuur);
  const passend = (reeks, predicaat) => reeks.filter(p => predicaat(p.kenmerken)).map(p => p.titel);
  const jaNeeVeld = (id, label, waarde, feedback) => keuze(id, label, jaNee(waarde), ['Ja', 'Nee'], feedback);
  const hoekpunten = punten => getal('hoeken', 'Aantal hoekpunten', punten.length, 'Volg de rand en tel elke knik één keer.');
  const volg = 'Volg de rand en let op elke knik.';
  const parallelHints = [
    'Vergelijk zijden die tegenover elkaar liggen.',
    'Denk de zijden langer. Blijft de afstand tussen beide lijnen gelijk?',
    'Tel elk paar evenwijdige overstaande zijden één keer.'
  ];
  const rechtHints = [
    'Draai de figuur eventueel om een hoek beter te bekijken.',
    'Vergelijk de opening bij elk hoekpunt met een hoek van een blaadje.',
    'Bij een rechthoek zijn alle vier de hoeken recht.'
  ];

  switch (naam) {
    case 'hoekpunten': {
      const punten = trek(0, 1) ? driehoek : vierhoek;
      return geef('Tel de hoekpunten. Kies de figuurnaam die bij dit aantal hoort.', [panel(punten)], [
        hoekpunten(punten),
        keuze('naam', 'Figuurnaam', eigenschappen(punten).categorieen[0], ['driehoek', 'vierhoek'], 'Kies de naam die bij het aantal hoekpunten past.')
      ], [volg, 'Begin bij A en stop als je weer bij A bent.', 'Drie hoeken horen bij een driehoek. Vier hoeken horen bij een vierhoek.']);
    }
    case 'driehoek-kiezen': {
      const reeks = vergelijk([driehoek, rechthoekig, vierhoek]);
      return geef('Selecteer alle driehoeken.', toon(reeks), [
        selectie('figuren', 'Driehoeken', passend(reeks, k => k.categorieen.includes('driehoek')), opties,
          'Tel de zijden van elke figuur. Een driehoek heeft er precies drie.')
      ], [volg, 'Ook een gedraaide of smalle figuur kan drie zijden hebben.', 'Selecteer alle figuren met precies drie zijden.']);
    }
    case 'rechte-hoeken': {
      const punten = trek(0, 1) ? lang : parallellogram;
      const k = eigenschappen(punten);
      return geef('Hoeveel rechte hoeken heeft de figuur? Is het een rechthoek?', [panel(punten)], [
        getal('recht', 'Aantal rechte hoeken', k.rechteHoeken, rechtHints[1]),
        jaNeeVeld('rechthoek', 'Is dit een rechthoek?', k.categorieen.includes('rechthoek'), rechtHints[2])
      ], rechtHints);
    }
    case 'gelijke-zijden': {
      const punten = trek(0, 1) ? vierkant : lang;
      const k = eigenschappen(punten);
      return geef('De figuur heeft vier rechte hoeken. Zijn alle zijden even lang? Kies de meest specifieke naam.', [panel(punten)], [
        jaNeeVeld('gelijke-zijden', 'Alle vier de zijden even lang?', k.gelijk, 'Vergelijk ook zijden die naast elkaar liggen.'),
        keuze('naam', 'Meest specifieke naam', k.gelijk ? 'vierkant' : 'rechthoek', ['vierkant', 'rechthoek'],
          'Een rechthoek met vier even lange zijden heet ook een vierkant.')
      ], ['Vergelijk de vier zijden.', 'Let op twee zijden die bij dezelfde hoek samenkomen.', 'Vier rechte hoeken én vier even lange zijden maken een vierkant.']);
    }
    case 'ruit-of-rechthoek': {
      const punten = trek(0, 1) ? ruit : lang;
      const k = eigenschappen(punten);
      return geef('Beoordeel de twee eigenschappen. Welke van de twee namen past?', [panel(punten)], [
        jaNeeVeld('gelijke-zijden', 'Alle vier de zijden even lang?', k.gelijk, 'Vergelijk een zijde met de zijde ernaast.'),
        jaNeeVeld('rechte-hoeken', 'Alle vier de hoeken recht?', k.rechteHoeken === 4, rechtHints[1]),
        keuze('naam', 'Passende naam', k.gelijk ? 'ruit' : 'rechthoek', ['ruit', 'rechthoek'],
          'Een ruit heeft vier even lange zijden. Bij een rechthoek zijn de vier hoeken recht.')
      ], ['Bekijk lengte en hoek elk apart.', 'Vergelijk zijden met elkaar. Vergelijk de hoeken met een rechte hoek.', 'Kies ruit bij vier gelijke zijden of rechthoek bij vier rechte hoeken.']);
    }
    case 'parallelle-paren': {
      const punten = trek(0, 1) ? parallellogram : trapezium;
      const k = eigenschappen(punten);
      return geef('Hoeveel paren evenwijdige overstaande zijden heeft de figuur? Welke namen passen?', [panel(punten)], [
        getal('paren', 'Aantal evenwijdige paren', k.paren.length, parallelHints[1]),
        selectie('namen', 'Passende namen', k.categorieen.filter(n => n !== 'vierhoek'),
          ['parallellogram', 'trapezium'], 'Bij twee paren passen beide namen. Bij één paar past alleen trapezium.')
      ], parallelHints, trapeziumDefinitie,
      k.paren.length === 2 ? 'Twee paren evenwijdige overstaande zijden. Beide namen passen.'
        : 'Eén paar evenwijdige overstaande zijden. De naam trapezium past.');
    }
    case 'vierkant-inclusief':
      return geef('Selecteer alle namen die bij deze figuur horen.', [panel(vierkant)], [
        selectie('namen', 'Passende namen', eigenschappen(vierkant).categorieen, categories,
          'Controleer apart de vier hoeken, de gelijke zijden en de evenwijdige paren. Meer dan één naam kan kloppen.')
      ], ['Tel de zijden en bekijk de hoeken.', 'Vergelijk alle zijden. Zoek ook de paren evenwijdige zijden.', 'Toets elke naam apart. Een vierkant voldoet ook aan de eisen voor een rechthoek en een ruit.'], trapeziumDefinitie,
      'Vier rechte hoeken maken dit een rechthoek. Vier gelijke zijden maken dit ook een ruit. Twee paren evenwijdige zijden maken dit ook een parallellogram en een trapezium.');
    case 'trapezium-kiezen': {
      const reeks = vergelijk([trapezium, trek(0, 1) ? ruit : lang, vierhoek]);
      return geef('Selecteer alle trapezia.', toon(reeks), [
        selectie('figuren', 'Trapezia', passend(reeks, k => k.categorieen.includes('trapezium')), opties,
          'Bij minstens één paar evenwijdige overstaande zijden telt de vierhoek mee.')
      ], [...parallelHints.slice(0, 2), 'Eén paar is genoeg. Een vierhoek met twee paren telt dus ook mee.'], trapeziumDefinitie,
      'De twee gekozen vierhoeken hebben één of twee paren evenwijdige overstaande zijden. Beide zijn trapezia.');
    }
    case 'stelling-toetsen': {
      const overRuit = !!trek(0, 1);
      const reeks = vergelijk(overRuit ? [vierkant, ruit, driehoek] : [vierkant, lang, driehoek]);
      const eerste = overRuit ? 'ruit' : 'rechthoek';
      const tweede = overRuit ? 'rechthoek' : 'vierkant';
      const kandidaten = passend(reeks, k => k.categorieen.includes(eerste) && !k.categorieen.includes(tweede));
      const gemis = overRuit ? 'Vier rechte hoeken' : 'Vier even lange zijden';
      return geef(`Iemand beweert dat elke ${eerste} ook een ${tweede} is. Kies de figuur die dit weerlegt. Welke eigenschap mist die figuur?`, toon(reeks), [
        keuze('figuur', 'Tegenvoorbeeld', kandidaten[0], opties, `Zoek een ${eerste} die geen ${tweede} is.`),
        keuze('eigenschap', 'Ontbrekende eigenschap', gemis, ['Vier rechte hoeken', 'Vier even lange zijden', 'Twee paren evenwijdige zijden'],
          `Kijk welke eis voor een ${tweede} hier niet klopt.`)
      ], [`Begin bij de figuren die een ${eerste} zijn.`, `Controleer bij die figuren of ze ook een ${tweede} zijn.`, 'Eén figuur die aan het eerste deel voldoet en niet aan het tweede is genoeg.']);
    }
    case 'eigenschap-combineren': {
      const reeks = vergelijk([ruit, parallellogram, trek(0, 1) ? lang : vierkant]);
      return geef('Selecteer de figuren met twee paren evenwijdige zijden én zonder rechte hoeken.', toon(reeks), [
        selectie('figuren', 'Figuren die aan beide eisen voldoen', passend(reeks, k => k.paren.length === 2 && !k.rechteHoeken),
          opties, 'Een figuur telt pas mee als beide eisen kloppen.')
      ], ['Controleer de eisen één voor één.', 'Zoek bij elke figuur eerst de paren overstaande evenwijdige zijden.', 'Laat elke figuur met een rechte hoek weg, ook als beide paren evenwijdig zijn.']);
    }
  }
}

export const { meta, make, generate } = maakKandidaat('rk.m.025', 'Vlakke figuren classificeren', tiers, maak);
