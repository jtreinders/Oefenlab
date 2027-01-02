/* Presentatie Amfolyten (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/amfolyten/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'amfolyten', vak: 'scheikunde', titel: 'Amfolyten', jaren: [5, 6], bank: 'amfolyten', toets: 'amfolyten',
  lab: ['../scheikunde/amfolyten/index.html?tab=oefen', 'Oefen bij Amfolyten'],
  omschrijving: 'Deeltjes die een H⁺ kunnen afstaan én opnemen: reacties, Kz en Kb vergelijken, het verdelingsdiagram en de pH. Met de bewegende beelden uit het lab.',
  niveaus: [['vwo','vwo','havo']],
  leerdoelen: [{ id: 'herken' }, { id: 'reacties' }, { id: 'zuurbase' }, { id: 'diagram' }, { id: 'reken' }, { id: 'context' }],
  dias: [
    { ld: 'herken', titel: 'Allebei kan', stap: true, punten: ['H⁺ <b>afstaan</b>: dan is het een zuur.', 'H⁺ <b>opnemen</b>: dan is het een base.', 'Kan het allebei? <b>Amfolyt</b>.'],
      beeld: b('am-herken', 'HCO₃⁻ in het midden. Naar links neemt het een H⁺ op, naar rechts staat het een H⁺ af.') },
    { ld: 'herken', titel: 'Zo herken je ze', stap: true, punten: ['Er zit nog een H in die eraf kan.', 'Het staat in Binas bij de zuren <b>én</b> bij de basen.', 'Voorbeelden: HCO₃⁻, H₂PO₄⁻, HPO₄²⁻, H₂O'] },
    { ld: 'herken', bankvraag: 'bij1' },
    { ld: 'reacties', titel: 'Als zuur', stap: true, punten: ['Volg de H⁺ met de gele rand.', 'HCO₃⁻ + H₂O ⇌ <b>CO₃²⁻</b> + H₃O⁺'],
      beeld: b('am-zuur', 'Een H⁺ gaat van HCO₃⁻ naar een watermolecuul.') },
    { ld: 'reacties', titel: 'Als base', stap: true, punten: ['Nu geeft water een H⁺.', 'HCO₃⁻ + H₂O ⇌ <b>H₂CO₃</b> + OH⁻'],
      beeld: b('am-base', 'Een watermolecuul geeft een H⁺ aan HCO₃⁻. Er blijft OH⁻ over.') },
    { ld: 'reacties', bankvraag: 'af05' },
    { ld: 'zuurbase', titel: 'Kz: de stap erna', stap: true, punten: ['Als zuur gaat HCO₃⁻ naar CO₃²⁻.', 'Gebruik pK<sub>z2</sub> = 10,33.', 'K<sub>z</sub> = 10<sup>−10,33</sup> = <b>4,7·10⁻¹¹</b>'],
      beeld: b('am-kz', 'Drie vormen op een rij. De stap van HCO₃⁻ naar CO₃²⁻ is gemarkeerd.') },
    { ld: 'zuurbase', titel: 'Wijs de goede pKz aan', stap: true, punten: ['Afstaan: vinger naar <b>rechts</b>', 'Opnemen: vinger naar <b>links</b>'],
      beeld: b('am-kz', 'Drie vormen van een zuur op een rij. Een vinger gaat van de middelste vorm naar rechts.', 'vinger-kz') },
    { ld: 'zuurbase', titel: 'Kb: de stap ervoor', stap: true, punten: ['Als base gaat HCO₃⁻ terug naar H₂CO₃.', 'Gebruik pK<sub>z1</sub> = 6,35.', 'K<sub>b</sub> = K<sub>w</sub> : K<sub>z1</sub> = <b>2,2·10⁻⁸</b>'],
      beeld: b('am-kb', 'Drie vormen op een rij. De stap terug van HCO₃⁻ naar H₂CO₃ is gemarkeerd.') },
    { ld: 'zuurbase', titel: 'Wie wint?', stap: true, punten: ['K<sub>b</sub> is groter dan K<sub>z</sub>.', 'Het <b>basegedrag</b> wint.', 'De oplossing is <b>basisch</b>.'],
      beeld: b('am-vergelijk', 'Twee staven. De staaf van Kb is hoger dan die van Kz.') },
    { ld: 'zuurbase', bankvraag: 'af08' },
    { ld: 'diagram', titel: 'Het verdelingsdiagram', stap: true, punten: ['Hoogste lijn: dat deeltje <b>overheerst</b>.', 'Kruising: evenveel van allebei', 'Daar is <b>pH = pK<sub>z</sub></b>.'],
      beeld: b('am-verdeling', 'Het verdelingsdiagram van koolzuur met drie lijnen. De streep staat bij pH 8,34.') },
    { ld: 'diagram', titel: 'Hoeveel keer zoveel?', stap: true, punten: ['pH = pK<sub>z</sub> + log(base : zuur)', 'pH 1 boven pK<sub>z</sub>: <b>10 keer</b> zoveel base', 'pH 1 onder pK<sub>z</sub>: 10 keer zoveel zuur'] },
    { ld: 'diagram', bankvraag: 'af11' },
    { ld: 'reken', titel: 'De pH benaderen', stap: true, punten: ['pH ≈ ½ × (pK<sub>z1</sub> + pK<sub>z2</sub>)', 'De concentratie maakt bijna niet uit.', 'De pH ligt <b>midden</b> tussen de twee kruisingen.'],
      beeld: b('am-verdeling', 'Het verdelingsdiagram van koolzuur. De streep staat precies tussen de twee kruisingen.') },
    { ld: 'reken', titel: 'Zo reken je', stap: true, tekst: 'Benader de pH van een oplossing van NaHCO₃.', som: [['pKz₁ = 6,35 en pKz₂ = 10,33', '', 'Zoek ze op.'], ['pH ≈ ½ × (6,35 + 10,33)', '', ''], ['pH ≈ 8,34', '', 'Basisch, dat klopt met Kb > Kz.']] },
    { ld: 'reken', bankvraag: 'af14' },
    { ld: 'context', titel: 'Bakpoeder', stap: true, punten: ['Bevat NaHCO₃ en een zuur', 'HCO₃⁻ + H₃O⁺ → CO₂ + 2 H₂O', 'Het gas laat het deeg <b>rijzen</b>.', 'HCO₃⁻ is hier de <b>base</b>.'],
      foto: { src: '../proefjes/beeld/ballon-soda-azijn-na.webp', w: 800, h: 315, alt: 'Een fles met een opgeblazen ballon: bij zuiveringszout en azijn ontstaat koolstofdioxide.', bron: 'Beeld: afbeeldingenbank van Oefenlab' } },
    { ld: 'context', titel: 'Bloed en fosfaat', stap: true, punten: ['Bloed heeft pH 7,4.', 'Koolzuur: HCO₃⁻ overheerst (pK<sub>z</sub> 6,35).', 'Fosfaat: pK<sub>z2</sub> = 7,21, dus H₂PO₄⁻ en HPO₄²⁻ zijn er <b>allebei</b>.'] },
    { ld: 'context', bankvraag: 'bij9' },
  ]
});
})();
