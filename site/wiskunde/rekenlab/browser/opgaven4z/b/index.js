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

const hoekrelaties = kandidaat('rk.m.028', ['driehoek', 'rechte-lijn', 'rond-punt'], (tier, variant, trek, herzien, verdiept) => {
  if (herzien && tier >= 4) {
    const vol = variant === 'rond-punt';
    const driehoek = variant === 'driehoek';
    const totaal = vol ? 360 : 180;
    const bekend = driehoek ? [trek(30, 75)] : vol ? [trek(45, 80), trek(45, 80)]
      : verdiept ? [trek(20, 75)] : [];
    const factor = tier === 4 ? trek(2, verdiept && !vol && !driehoek ? 5 : 3) : 1;
    let over = totaal - bekend.reduce((som, n) => som + n, 0);
    if (tier === 4 && bekend.length) {
      // Kies een deelbare hoeksom, zodat decimalen geen extra voorwaarde zijn.
      bekend[0] += over % (factor + 1);
      over -= over % (factor + 1);
    }
    const verschil = tier === 4 ? 0 : 2 * trek(4, 17) + over % 2 + (verdiept && !vol && !driehoek ? 0.5 : 0);
    const x = (over - verschil) / (factor + 1);
    const ander = factor * x + verschil;
    const regel = driehoek ? 'De binnenhoeken van een driehoek zijn samen 180°.'
      : vol ? 'Een hele draai rond één punt is 360°.' : 'Een gestrekte hoek op een rechte lijn is 180°.';
    const relatie = tier === 4 ? `De andere onbekende hoek is ${factor} keer zo groot als hoek x.`
      : `De andere onbekende hoek is ${toon(verschil)}° groter dan hoek x.`;
    const context = driehoek ? 'De hoeken liggen in een driehoek.' : vol ? 'De hoeken vullen samen een volle draai.' : 'De hoeken liggen naast elkaar op een rechte lijn.';
    const gegeven = bekend.length ? ` Gegeven: ${bekend.map(n => n + '°').join(' en ')}.` : '';
    const hint = `${regel} Trek eerst de bekende hoeken af. ${tier === 4
      ? 'Verdeel wat overblijft in even grote delen.' : 'Haal het verschil tussen de twee onbekende hoeken eraf. Deel dan door twee.'}`;
    return antwoord(variant, `${context}${gegeven} ${relatie} Bereken hoek x.`, hoek('Hoek x in graden', hint, verdiept ? {
      ...(bekend.length ? { [totaal / (factor + 1) - verschil / (factor + 1)]: 'Trek de bekende hoek of hoeken eerst af van de totale hoek.' } : {}),
      [ander]: 'Dit is de andere onbekende hoek. Bereken de kleinere hoek x.',
    } : undefined),
      x, hint, tier === 4 ? `De twee onbekende hoeken zijn samen ${over}°. ${over} ÷ ${factor + 1} = ${x}°.`
        : `De twee onbekende hoeken zijn samen ${over}°. (${over} − ${toon(verschil)}) ÷ 2 = ${toon(x)}°.`,
      { soort: 'hoekrelatie', relatie: variant, bekend: [...bekend, ander], hoeklabels: [...bekend.map(n => n + '°'), tier === 4 ? factor + ' × x' : 'x + ' + toon(verschil) + '°', 'x'] });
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

function verdiepCirkeldelen(tier, variant, trek) {
  const herkennen = variant === 'herkennen';
  const soortA = trek(0, 1) ? 'Straal' : 'Diameter';
  const soortB = soortA === 'Straal' ? 'Diameter' : 'Straal';
  const straalAmm = trek(25, 120);
  const aMm = soortA === 'Straal' ? straalAmm : 2 * straalAmm;
  const eenheidA = trek(0, 1) ? 'cm' : 'mm';
  const eenheidB = eenheidA === 'cm' ? 'mm' : 'cm';
  const inEenheid = (mm, eenheid) => eenheid === 'cm' ? mm / 10 : mm;
  const maat = (mm, eenheid) => `${toon(inEenheid(mm, eenheid))} ${eenheid}`;
  const relatie = 'De straal loopt van het middelpunt naar de rand. De diameter loopt door het middelpunt van rand naar rand en is twee keer zo lang.';
  const eenheden = 'Zet maten eerst in dezelfde eenheid. 1 cm is 10 mm.';
  const velden = [];
  const oplossingen = {};
  if (herkennen) {
    velden.push(keuze('onderdeel', 'Gemarkeerd cirkelonderdeel', relatie, ['Straal', 'Diameter', 'Middelpunt', 'Boog']));
    oplossingen.onderdeel = soortA;
  }
  const visual = herkennen ? { soort: 'cirkeldelen', deel: soortA, draai: trek(0, 11) * 30 } : undefined;
  const gegevenA = herkennen ? `De gemarkeerde lijn op cirkel A is ${maat(aMm, eenheidA)} lang.`
    : `De ${soortA.toLowerCase()} van cirkel A is ${maat(aMm, eenheidA)}.`;

  if (tier === 3) {
    const doel = herkennen ? eenheidA : eenheidB;
    const uitkomst = soortB === 'Straal' ? straalAmm : 2 * straalAmm;
    const label = herkennen ? `Lengte van het andere lijnstuk in ${doel}` : `${soortB} van A in ${doel}`;
    velden.push(getal('maatA', label, herkennen ? relatie : `${relatie} ${eenheden}`));
    const opdracht = herkennen
      ? 'Benoem de lijn. Is het een straal? Bereken dan de diameter. Is het een diameter? Bereken dan de straal.'
      : `Bereken de ${soortB.toLowerCase()} van A in ${doel}.`;
    oplossingen.maatA = inEenheid(uitkomst, doel);
    return {
      prompt: `${gegevenA} ${opdracht}`,
      velden, oplossingen, visual, signalen: [variant], hints: [herkennen ? relatie : eenheden],
      uitleg: `${soortA} A is ${maat(aMm, doel)}. ${relatie} ${soortB} A is ${maat(uitkomst, doel)}.`,
    };
  }

  const verschil = trek(-2, 2) * trek(3, 12);
  const straalBmm = straalAmm + verschil;
  const bMm = soortB === 'Straal' ? straalBmm : 2 * straalBmm;
  const gegevenB = `De ${soortB.toLowerCase()} van cirkel B is ${maat(bMm, eenheidB)}.`;
  const benoem = herkennen ? ' Benoem ook de gemarkeerde lijn.' : '';
  if (tier === 4) {
    const aAlsB = soortB === 'Straal' ? straalAmm : 2 * straalAmm;
    velden.push(
      getal('maatA', `${soortB} van A in ${eenheidB}`, `${eenheden} ${relatie}`),
      keuze('vergelijking', 'Welke cirkel is groter?', 'Vergelijk twee stralen of twee diameters in dezelfde eenheid.',
        ['Cirkel A', 'Cirkel B', 'Even groot']),
    );
    oplossingen.maatA = inEenheid(aAlsB, eenheidB);
    oplossingen.vergelijking = straalAmm === straalBmm ? 'Even groot' : straalAmm > straalBmm ? 'Cirkel A' : 'Cirkel B';
    return {
      prompt: `${gegevenA} ${gegevenB} Bereken de ${soortB.toLowerCase()} van A in ${eenheidB} en vergelijk de cirkels.${benoem}`,
      velden, oplossingen, visual, signalen: [variant], hints: [eenheden],
      uitleg: `${soortB} A is ${maat(aAlsB, eenheidB)} en ${soortB.toLowerCase()} B is ${maat(bMm, eenheidB)}. ${oplossingen.vergelijking === 'Even groot' ? 'De cirkels zijn even groot.' : oplossingen.vergelijking + ' is groter.'}`,
    };
  }

  const doel = trek(0, 1) ? 'cm' : 'mm';
  velden.push(
    getal('maatA', `Diameter van A in ${doel}`, `${relatie} ${eenheden}`),
    getal('maatB', `Diameter van B in ${doel}`, `${relatie} ${eenheden}`),
    getal('verschil', `Verschil tussen de diameters in ${doel}`, 'Trek de kleinste diameter af van de grootste.'),
  );
  oplossingen.maatA = inEenheid(2 * straalAmm, doel);
  oplossingen.maatB = inEenheid(2 * straalBmm, doel);
  oplossingen.verschil = inEenheid(2 * Math.abs(verschil), doel);
  return {
    prompt: `${gegevenA} ${gegevenB} Geef beide diameters in ${doel}. Hoeveel verschillen ze?${benoem}`,
    velden, oplossingen, visual, signalen: [variant], hints: [eenheden],
    uitleg: `Diameter A is ${maat(2 * straalAmm, doel)} en diameter B is ${maat(2 * straalBmm, doel)}. Het verschil is ${maat(2 * Math.abs(verschil), doel)}.`,
  };
}

const cirkeldelen = kandidaat('rk.m.029', ['herkennen', 'omrekenen'], (tier, variant, trek, herzien) => {
  if (herzien && tier >= 3) return verdiepCirkeldelen(tier, variant, trek);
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
