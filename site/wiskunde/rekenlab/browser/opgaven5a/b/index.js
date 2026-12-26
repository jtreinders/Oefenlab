// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';

const toon = n => String(n).replace('.', ',');
const rond = n => Math.round(n * 10) / 10;
const antwoord = (variant, prompt, veld, waarde, hint, uitleg, visual) => ({
  prompt, velden: [veld], oplossingen: { waarde }, signalen: [variant],
  hints: [hint], uitleg, ...(visual ? { visual } : {}),
});

const pythagoras = kandidaat('rk.m.037', ['schuine-zijde', 'rechthoekszijde', 'rechte-hoek'], (tier, variant, trek, herzien) => {
  const paren = [[2, 1], [3, 2], [4, 1], [4, 3], [5, 2], [5, 4], [6, 1], [6, 5]];
  const [m, n] = paren[trek(0, tier + 1)];
  const factor = trek(1, tier + 2);
  const a = factor * (m * m - n * n);
  const b = factor * 2 * m * n;
  const c = factor * (m * m + n * n);
  if (variant === 'rechte-hoek') {
    const langst = c + (trek(0, 1) ? trek(1, a + b - c - 1) : 0);
    const hint = 'Kwadrateer de langste zijde. Vergelijk met de som van de kwadraten van de twee andere zijden.';
    const recht = langst === c;
    return antwoord(variant, `De zijden van een driehoek zijn ${a} cm, ${b} cm en ${langst} cm. Is de driehoek rechthoekig?`,
      keuze('waarde', 'Rechthoekige driehoek?', hint, ['Ja', 'Nee']), recht ? 'Ja' : 'Nee', hint,
      `${a}² + ${b}² = ${c * c}. Het kwadraat van de langste zijde is ${langst * langst}.`);
  }

  const schuin = variant === 'schuine-zijde';
  if (herzien && tier >= 4) {
    // De bekende tweede maat komt direct naast een geheel Pythagoras-drietal.
    const tweede = schuin ? b + 1 : c + 1;
    const waarde = rond(Math.sqrt(schuin ? a * a + tweede * tweede : tweede * tweede - a * a));
    const aTekst = tier === 5 ? `${10 * a} mm` : `${a} cm`;
    const opgave = schuin ? `De rechthoekszijden zijn ${aTekst} en ${tweede} cm. Bereken de schuine zijde.`
      : `De schuine zijde is ${tweede} cm en één rechthoekszijde is ${aTekst}. Bereken de andere rechthoekszijde.`;
    const methode = schuin ? 'Tel de kwadraten van de rechthoekszijden op.'
      : 'Trek het kwadraat van de bekende rechthoekszijde af van dat van de schuine zijde.';
    const hint = (tier === 5 ? 'Reken eerst millimeter om naar centimeter. ' : '') + methode + ' Neem daarna de vierkantswortel.';
    const wortel = schuin ? `${a}² + ${tweede}²` : `${tweede}² − ${a}²`;
    return antwoord(variant, 'De driehoek is rechthoekig. ' + opgave + ' Geef het antwoord in cm en rond af op één decimaal.',
      getal('waarde', 'Lengte in cm', hint), waarde, hint, `√(${wortel}) ≈ ${toon(waarde)} cm.`,
      { soort: 'rechthoekige-driehoek', verhouding: [a, schuin ? tweede : Math.sqrt(tweede * tweede - a * a)], zijden: [aTekst, schuin ? tweede + ' cm' : '?', schuin ? '?' : tweede + ' cm'] });
  }
  const hint = schuin ? 'Tel de kwadraten van de rechthoekszijden op. Neem daarna de vierkantswortel.'
    : 'Trek het kwadraat van de bekende rechthoekszijde af van dat van de schuine zijde. Neem daarna de vierkantswortel.';
  const opgave = schuin ? `De rechthoekszijden zijn ${a} cm en ${b} cm. Bereken de schuine zijde.`
    : `De schuine zijde is ${c} cm en één rechthoekszijde is ${a} cm. Bereken de andere rechthoekszijde.`;
  return antwoord(variant, 'De driehoek is rechthoekig. ' + opgave,
    getal('waarde', 'Lengte in cm', hint), schuin ? c : b, hint,
    schuin ? `√(${a}² + ${b}²) = ${c} cm.` : `√(${c}² − ${a}²) = ${b} cm.`,
    { soort: 'rechthoekige-driehoek', verhouding: [a, b], zijden: [a, schuin ? b : '?', schuin ? '?' : c] });
});

function gonioBeeld(hoek, maten, labelHoek) {
  const rad = hoek * Math.PI / 180;
  return { soort: 'rechthoekige-driehoek', verhouding: [Math.cos(rad), Math.sin(rad)],
    zijden: ['aanliggende', 'overstaande', 'schuine'].map(rol => maten[rol] ?? ''), hoek: labelHoek };
}

const goniometrie = kandidaat('rk.m.038', ['verhouding', 'zijde', 'hoek'], (tier, variant, trek, herzien, verdiept) => {
  const rollen = [
    { naam: 'Sinus', boven: 'overstaande', onder: 'schuine', functie: Math.sin, inverse: Math.asin },
    { naam: 'Cosinus', boven: 'aanliggende', onder: 'schuine', functie: Math.cos, inverse: Math.acos },
    { naam: 'Tangens', boven: 'overstaande', onder: 'aanliggende', functie: Math.tan, inverse: Math.atan },
  ];
  const { naam, boven, onder, functie, inverse } = rollen[trek(0, 2)];
  const hint = `${naam} van de hoek is de ${boven} zijde gedeeld door de ${onder} zijde.`;
  if (variant === 'verhouding') {
    const aanwijzing = 'Schrijf bij de gekozen hoek eerst op welke zijden je hebt. Kies de verhouding die precies die twee zijden gebruikt.';
    if (verdiept && tier >= 4) {
      const steil = naam === 'Tangens' && tier === 5 && trek(0, 1) === 1;
      const kort = trek(3, 17);
      const lang = kort + trek(2, 14);
      const [teller, noemer] = steil ? [lang, kort] : [kort, lang];
      const mengEenheden = tier === 5;
      const tellerTekst = mengEenheden ? `${10 * teller} mm` : `${teller} cm`;
      const waarde = Math.floor((200 * teller + noemer) / (2 * noemer)) / 100;
      const rekenHint = (mengEenheden ? 'Zet eerst beide lengtes in dezelfde eenheid. ' : '')
        + `Deel de ${boven} zijde door de ${onder} zijde. Rond pas aan het eind af.`;
      const opties = rollen.map(rol => rol.naam);
      const start = trek(0, opties.length - 1);
      return {
        prompt: `Bij hoek A van een rechthoekige driehoek is de ${boven} zijde ${tellerTekst} en de ${onder} zijde ${noemer} cm. Kies de verhouding en bereken de waarde. Rond af op twee decimalen.`,
        velden: [
          keuze('verhouding', 'Verhouding', aanwijzing, opties.slice(start).concat(opties.slice(0, start))),
          getal('waarde', 'Waarde van de verhouding', rekenHint),
        ],
        oplossingen: {verhouding: naam, waarde},
        signalen: [variant],
        hints: [aanwijzing, rekenHint],
        uitleg: `${naam} van hoek A = ${teller} cm ÷ ${noemer} cm ≈ ${toon(waarde)}.`,
      };
    }
    return antwoord(variant, `In een rechthoekige driehoek gebruik je bij hoek A de ${boven} en de ${onder} zijde. Welke verhouding hoort daarbij?`,
      keuze('waarde', 'Verhouding', aanwijzing, rollen.map(rol => rol.naam)), naam, aanwijzing, hint);
  }
  if (variant === 'zijde') {
    const hoek = trek(18, 30 + 9 * tier);
    const gegeven = trek(5, 10 + tier * 4);
    const terug = herzien && tier >= 4 && trek(0, 1) === 1;
    const verhouding = functie(hoek * Math.PI / 180);
    const waarde = rond(terug ? gegeven / verhouding : verhouding * gegeven);
    if (terug) {
      const deelHint = 'Zet je rekenmachine op graden. Deel de bekende zijde door de uitkomst van de verhouding.';
      return antwoord(variant, `In een rechthoekige driehoek is hoek A ${hoek}°. De ${boven} zijde bij A is ${gegeven} cm. Bereken de ${onder} zijde. Gebruik graden en rond af op één decimaal.`,
        getal('waarde', 'Lengte in cm', deelHint), waarde, hint + ' Herschrijf zodat je de noemer kunt vinden.',
        `${gegeven} ÷ ${naam.toLowerCase()}(${hoek}°) ≈ ${toon(waarde)} cm.`,
        gonioBeeld(hoek, { [boven]: gegeven, [onder]: '?' }, hoek + '°'));
    }
    return antwoord(variant, `In een rechthoekige driehoek is hoek A ${hoek}°. De ${onder} zijde bij A is ${gegeven} cm. Bereken de ${boven} zijde. Gebruik graden en rond af op één decimaal.`,
      getal('waarde', 'Lengte in cm', 'Zet je rekenmachine op graden. Vermenigvuldig de bekende zijde met de juiste verhouding.'),
      waarde, hint, `${gegeven} × ${naam.toLowerCase()}(${hoek}°) ≈ ${toon(waarde)} cm.`,
      gonioBeeld(hoek, { [onder]: gegeven, [boven]: '?' }, hoek + '°'));
  }
  const kort = trek(2, 4 + tier * 3);
  const lang = kort + trek(2, 6 + tier * 2);
  const steil = herzien && tier === 5 && naam === 'Tangens' && trek(0, 1) === 1;
  const [teller, noemer] = steil ? [lang, kort] : [kort, lang];
  const hoek = inverse(teller / noemer) * 180 / Math.PI;
  const waarde = rond(hoek);
  return antwoord(variant, `Bij hoek A van een rechthoekige driehoek is de ${boven} zijde ${teller} cm en de ${onder} zijde ${noemer} cm. Bereken hoek A in graden en rond af op één decimaal.`,
    getal('waarde', 'Hoek A in graden', 'Druk op de inverse toets van de gekozen verhouding. Zet je rekenmachine op graden.'),
    waarde, hint + ' Gebruik daarna de bijbehorende inverse toets.',
    `${naam.toLowerCase()}⁻¹(${teller} ÷ ${noemer}) ≈ ${toon(waarde)}°.`,
    gonioBeeld(hoek, { [boven]: teller, [onder]: noemer }, '?'));
});

const inhoud = kandidaat('rk.m.040', ['cilinder', 'kegel', 'bol'], (tier, variant, trek, herzien) => {
  const r = trek(2, tier + 5);
  const h = trek(3, 5 + tier * 2);
  const diameter = tier > 2 && trek(0, 1) === 1;
  const bol = variant === 'bol';
  const kegel = variant === 'kegel';
  const formule = bol ? '4/3 × π × straal³' : `${kegel ? '1/3 × ' : ''}π × straal² × hoogte`;
  if (herzien && tier >= 4) {
    const straal = bol ? 3 * trek(1, 4) : r;
    const hoogte = kegel ? 3 * h : h;
    const piVoud = bol ? 4 * straal ** 3 / 3 : straal ** 2 * hoogte / (kegel ? 3 : 1);
    if (!bol && tier === 4) {
      const grondvlak = straal ** 2;
      const hint = `Deel eerst beide kanten van de vergelijking door π. Deel daarna door ${kegel ? 'een derde van het kwadraat van de straal' : 'het kwadraat van de straal'}.`;
      return antwoord(variant, `Een ${variant} heeft straal ${straal} cm en inhoud ${piVoud} × π cm³. Gebruik ${formule}. Bereken de hoogte in cm.`,
        getal('waarde', 'Hoogte in cm', hint), hoogte, hint,
        `${piVoud} ÷ ${kegel ? '(' + grondvlak + ' ÷ 3)' : grondvlak} = ${hoogte} cm.`);
    }
    const liters = bol && tier === 5;
    const volume = liters ? toon(piVoud / 1000) + ' × π L' : piVoud + ' × π cm³';
    const gegevenHoogte = bol ? '' : ` en een hoogte van ${hoogte * 10} mm`;
    const hint = (liters ? 'Zet eerst liter om naar cm³. ' : !bol ? 'Zet eerst millimeter om naar centimeter. ' : '')
      + 'Deel beide kanten door π. Isoleer de macht van de straal en neem de passende wortel. Verdubbel de straal.';
    return antwoord(variant, `Een ${variant} heeft inhoud ${volume}${gegevenHoogte}. Gebruik ${formule} met maten in cm. Bereken de diameter in cm.`,
      getal('waarde', 'Diameter in cm', hint), 2 * straal, hint,
      `Na omrekenen geldt ${bol ? 'straal³' : 'straal²'} = ${straal ** (bol ? 3 : 2)}. De straal is ${straal} cm en de diameter is ${2 * straal} cm.`);
  }
  const waarde = rond(Math.PI * (bol ? 4 * r ** 3 / 3 : r ** 2 * h / (kegel ? 3 : 1)));
  const hint = diameter ? 'Halveer eerst de diameter om de straal te krijgen. Gebruik daarna de formule.'
    : 'Vul de straal in. Stel het afronden uit tot het einde van de berekening.';
  const opgave = `Een ${variant} heeft een ${diameter ? 'diameter' : 'straal'} van ${diameter ? 2 * r : r} cm${bol ? '.' : ` en een hoogte van ${h} cm.`}`;
  return antwoord(variant, `${opgave} Bereken de inhoud met ${formule}. Gebruik de π-toets en rond af op één decimaal.`,
    getal('waarde', 'Inhoud in cm³', hint), waarde, hint,
    `Gebruik straal ${r} cm${bol ? '' : ` en hoogte ${h} cm`}. De formule geeft ongeveer ${toon(waarde)} cm³.`);
});

const opslag = kandidaat('rk.m.041', ['conventie', 'omrekenen'], (tier, variant, trek, herzien) => {
  const binair = trek(0, 1) === 1;
  const index = trek(0, Math.min(2, tier - 1));
  const groot = (binair ? ['KiB', 'MiB', 'GiB'] : ['kB', 'MB', 'GB'])[index];
  const klein = (binair ? ['B', 'KiB', 'MiB'] : ['B', 'kB', 'MB'])[index];
  const factor = binair ? 1024 : 1000;
  const conventie = `In dit systeem is 1 ${groot} gelijk aan ${factor} ${klein} (${binair ? 'binair' : 'decimaal'}).`;
  const aantal = trek(1, tier + 8) / (tier > 2 ? 2 : 1);
  if (variant === 'conventie') {
    const hint = 'Let op de kleine i in de eenheidsnaam. In deze opgave staat welke conventie geldt.';
    const optie = label => `${label} (${label === 'Binair' ? 1024 : 1000} per stap)`;
    return antwoord(variant, `Een apparaat geeft de capaciteit weer als ${toon(aantal)} ${groot}. De handleiding noemt ${factor} ${klein} per ${groot}. Welke conventie gebruikt het apparaat?`,
      keuze('waarde', 'Opslagconventie', hint, [optie('Decimaal'), optie('Binair')]),
      optie(binair ? 'Binair' : 'Decimaal'), hint, conventie);
  }
  const terug = tier > 1 && trek(0, 1) === 1;
  if (herzien && tier >= 4) {
    const eenheden = binair ? ['B', 'KiB', 'MiB', 'GiB'] : ['B', 'kB', 'MB', 'GB'];
    const stappen = tier - 2;
    const [eerste, laatste] = [eenheden[0], eenheden[stappen]];
    const totaalFactor = factor ** stappen;
    const [bron, doel] = terug ? [eerste, laatste] : [laatste, eerste];
    const waarde = terug ? aantal : aantal * totaalFactor;
    const hint = `Gebruik ${stappen} stappen. ${terug ? 'Deel bij iedere stap door' : 'Vermenigvuldig bij iedere stap met'} ${factor}.`;
    const koppel = `Van klein naar groot zijn de eenheden ${eenheden.slice(0, stappen + 1).join(', ')}. Per stap geldt factor ${factor}.`;
    return antwoord(variant, `${koppel} Hoeveel ${doel} is ${toon(terug ? aantal * totaalFactor : aantal)} ${bron}?`,
      getal('waarde', `Capaciteit in ${doel}`, hint), waarde, hint,
      `Over ${stappen} stappen is de factor ${factor}^${stappen}. De capaciteit is ${toon(waarde)} ${doel}.`);
  }
  const hint = terug ? 'Van een kleinere naar een grotere eenheid deel je door het aantal per stap.'
    : 'Van een grotere naar een kleinere eenheid vermenigvuldig je met het aantal per stap.';
  return antwoord(variant, `${conventie} Hoeveel ${terug ? groot : klein} is ${toon(terug ? aantal * factor : aantal)} ${terug ? klein : groot}?`,
    getal('waarde', `Capaciteit in ${terug ? groot : klein}`, hint), terug ? aantal : aantal * factor, hint,
    terug ? `${aantal * factor} ÷ ${factor} = ${toon(aantal)} ${groot}.` : `${toon(aantal)} × ${factor} = ${aantal * factor} ${klein}.`);
});

export const kandidaten = [pythagoras, goniometrie, inhoud, opslag];
