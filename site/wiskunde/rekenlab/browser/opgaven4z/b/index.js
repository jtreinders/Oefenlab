// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';

const toon = n => String(n).replace('.', ',');
const hoek = (label, feedback, fouten) => getal('waarde', label, feedback, { fouten });
const antwoord = (variant, prompt, veld, waarde, hint, uitleg, visual) => ({
  prompt, velden: [veld], oplossingen: { waarde }, signalen: [variant],
  hints: [hint], uitleg, ...(visual ? { visual } : {}),
});

const gradenboog = kandidaat('rk.m.027', ['meten', 'construeren'], (tier, variant, trek) => {
  const stap = tier < 3 ? 10 : 5;
  const min = [2, 2, 3, 2, 1][tier - 1];
  const max = [8, 16, 33, 34, 35][tier - 1];
  const waarde = stap * trek(min, max);
  const links = tier > 1 && trek(0, 1) === 1;
  const kant = links ? 'links' : 'rechts';
  const hint = `Begin bij 0° aan de ${links ? 'linker' : 'rechter'}kant. Volg die schaal tot aan het andere hoekbeen.`;
  const visual = { soort: 'gradenboog', links, stap, ...(variant === 'meten' ? { waarde } : {}) };
  const spiegel = waarde === 90 ? {} : { [180 - waarde]: 'Je hebt vanaf de andere nul gemeten. Begin bij het horizontale hoekbeen.' };
  return variant === 'meten'
    ? antwoord(variant, 'Meet de gemarkeerde hoek. Begin bij het horizontale hoekbeen.',
      hoek('Hoek in graden', hint, spiegel), waarde, hint, `Vanaf 0° ${kant} lees je ${waarde}° af.`, visual)
    : antwoord(variant, `Maak een hoek van ${waarde}° met de gradenboog. Het horizontale hoekbeen wijst naar ${kant}.`,
      hoek('Stand van het tweede hoekbeen in graden vanaf 0° ' + kant, hint, spiegel), waarde, hint,
      `Het tweede hoekbeen gaat door het streepje bij ${waarde}° op de schaal die begint bij 0° ${kant}.`, visual);
});

const hoekrelaties = kandidaat('rk.m.028', ['driehoek', 'rechte-lijn', 'rond-punt'], (tier, variant, trek, herzien) => {
  if (herzien && tier >= 4) {
    const vol = variant === 'rond-punt';
    const driehoek = variant === 'driehoek';
    const totaal = vol ? 360 : 180;
    const bekend = driehoek ? [trek(30, 75)] : vol ? [trek(45, 80), trek(45, 80)] : [];
    const factor = tier === 4 ? trek(2, 3) : 1;
    let over = totaal - bekend.reduce((som, n) => som + n, 0);
    if (tier === 4 && bekend.length) {
      // Kies een deelbare hoeksom, zodat decimalen geen extra voorwaarde zijn.
      bekend[0] += over % (factor + 1);
      over -= over % (factor + 1);
    }
    const verschil = tier === 4 ? 0 : 2 * trek(4, 17) + over % 2;
    const x = (over - verschil) / (factor + 1);
    const ander = factor * x + verschil;
    const regel = driehoek ? 'De binnenhoeken van een driehoek zijn samen 180°.'
      : vol ? 'Een hele draai rond één punt is 360°.' : 'Een gestrekte hoek op een rechte lijn is 180°.';
    const relatie = tier === 4 ? `De andere onbekende hoek is ${factor} keer zo groot als de hoek bij x.`
      : `De andere onbekende hoek is ${verschil}° groter dan de hoek bij x.`;
    const context = driehoek ? 'De hoeken liggen in een driehoek.' : vol ? 'De hoeken vullen samen een volle draai.' : 'De hoeken liggen naast elkaar op een rechte lijn.';
    const gegeven = bekend.length ? ` Gegeven: ${bekend.map(n => n + '°').join(' en ')}.` : '';
    const hint = `${regel} Trek eerst de bekende hoeken af. ${tier === 4
      ? 'Verdeel wat overblijft in even grote delen.' : 'Haal het verschil tussen de twee onbekende hoeken eraf. Deel dan door twee.'}`;
    return antwoord(variant, `${context}${gegeven} ${relatie} Bereken de hoek bij x.`, hoek('Hoek x in graden', hint),
      x, hint, tier === 4 ? `De twee onbekende hoeken zijn samen ${over}°. ${over} ÷ ${factor + 1} = ${x}°.`
        : `De twee onbekende hoeken zijn samen ${over}°. (${over} − ${verschil}) ÷ 2 = ${x}°.`,
      { soort: 'hoekrelatie', relatie: variant, bekend: [...bekend, ander], hoeklabels: [...bekend.map(n => n + '°'), tier === 4 ? factor + ' × x' : 'x + ' + verschil + '°', 'x'] });
  }
  const stap = tier < 3 ? 5 : 1;
  const t = (a, b) => stap * trek(Math.ceil(a / stap), Math.floor(b / stap));
  const a = t(20, 85);
  const b = t(25, 155 - a);
  const c = t(45, 115);
  const vol = variant === 'rond-punt';
  const driehoek = variant === 'driehoek';
  const totaal = vol ? 360 : 180;
  const bekend = driehoek ? [a, b] : vol ? [a, b, ...(tier > 2 ? [c] : [])] : [a];
  const somTekst = bekend.map(n => n + '°').join(' en ');
  const uitkomst = totaal - bekend.reduce((som, n) => som + n, 0);
  const somRegel = driehoek ? 'De binnenhoeken van een driehoek zijn samen 180°.'
    : vol ? 'Een hele draai rond één punt is 360°.' : 'Een gestrekte hoek op een rechte lijn is 180°.';
  const prompt = driehoek ? `Twee binnenhoeken van een driehoek zijn ${somTekst}. Bereken de derde binnenhoek.`
    : vol ? `Hoeken vullen samen een volle draai rond een punt. Bekend zijn ${somTekst}. Bereken de ontbrekende hoek.`
      : `Twee hoeken liggen naast elkaar op een rechte lijn. De ene is ${a}°. Hoe groot is de andere?`;
  return antwoord(variant, prompt, hoek('Ontbrekende hoek in graden', somRegel),
    uitkomst, somRegel, `${totaal} − (${bekend.join(' + ')}) = ${uitkomst}°.`,
    { soort: 'hoekrelatie', relatie: variant, bekend });
});

const cirkeldelen = kandidaat('rk.m.029', ['herkennen', 'omrekenen'], (tier, variant, trek) => {
  if (variant === 'herkennen') {
    const namen = ['Straal', 'Diameter', 'Middelpunt', 'Boog'];
    const deel = namen[trek(0, namen.length - 1)];
    const hint = 'Kijk of je een punt, een recht lijnstuk of een gebogen stuk van de rand ziet.';
    const uitleg = {
      Straal: 'Het rechte lijnstuk loopt van het middelpunt naar de cirkelrand.',
      Diameter: 'Het rechte lijnstuk loopt van rand naar rand door het middelpunt.',
      Middelpunt: 'Het punt ligt midden in de cirkel, op gelijke afstand van de hele rand.',
      Boog: 'Het gemarkeerde stuk volgt de gebogen cirkelrand.',
    }[deel];
    return antwoord(variant, 'Hoe heet het gemarkeerde onderdeel van de cirkel?',
      keuze('waarde', 'Onderdeel', hint, namen), deel, hint, uitleg,
      { soort: 'cirkeldelen', deel, draai: trek(0, 11) * 30 });
  }
  const straal = trek(2, 6 + 4 * tier) / (tier > 2 ? 2 : 1);
  const omgekeerd = trek(0, 1) === 1;
  const diameter = 2 * straal;
  const hint = 'De diameter loopt door het middelpunt en bestaat uit twee stralen.';
  const gevraagd = omgekeerd ? 'straal' : 'diameter';
  return antwoord(variant, `Een ronde tegel heeft een ${omgekeerd ? 'diameter' : 'straal'} van ${toon(omgekeerd ? diameter : straal)} cm. Bereken de ${gevraagd}.`,
    getal('waarde', gevraagd + ' in cm', hint), omgekeerd ? straal : diameter, hint,
    omgekeerd ? `${toon(diameter)} ÷ 2 = ${toon(straal)} cm.` : `2 × ${toon(straal)} = ${toon(diameter)} cm.`);
});

const cirkelmaten = kandidaat('rk.m.039', ['omtrek', 'oppervlakte'], (tier, variant, trek) => {
  const straal = trek(2, 4 + 5 * tier) / (tier >= 3 ? 2 : 1);
  const diameter = 2 * straal;
  const omtrek = variant === 'omtrek';
  const diameterGegeven = tier > 1 && trek(0, 1) === 1;
  const cm = omtrek ? 'cm' : 'cm²';
  const plaatsen = tier < 3 ? 1 : 2;
  const afgerond = n => Number(n.toFixed(plaatsen));
  const waarde = afgerond(Math.PI * (omtrek ? diameter : straal ** 2));
  const andereMaat = afgerond(Math.PI * (omtrek ? straal ** 2 : diameter));
  const hint = omtrek ? 'Vermenigvuldig de diameter met π. De diameter is twee keer de straal.'
    : 'Vermenigvuldig de straal eerst met zichzelf en daarna met π. Deel een gegeven diameter eerst door twee.';
  return antwoord(variant, `De ${diameterGegeven ? 'diameter' : 'straal'} van een cirkel is ${toon(diameterGegeven ? diameter : straal)} cm. Bereken de ${variant}. Gebruik de π-toets en rond af op ${plaatsen === 1 ? 'één decimaal' : 'twee decimalen'}.`,
    getal('waarde', `${variant} in ${cm}`, hint, {
      fouten: { [andereMaat]: omtrek ? 'Voor de randlengte gebruik je π × diameter.' : 'Voor de oppervlakte gebruik je π × straal².' },
    }), waarde, hint,
    `π × ${omtrek ? toon(diameter) : toon(straal) + '²'} ≈ ${toon(waarde)} ${cm}.`);
});

export const kandidaten = [gradenboog, hoekrelaties, cirkeldelen, cirkelmaten];
