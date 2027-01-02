/* Presentatie Titreren (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../scheikunde/titreerlab.html', stap: stap, alt: alt, hulp: hulp, deel: deel || (hulp ? undefined : '#app'), niveau: 'hv' }; };
PRESENTATIELAB.add({
  id: 'titreren', vak: 'scheikunde', titel: 'Titreren', jaren: [4, 5], bank: 'titreren', toets: 'titreren',
  lab: ['../scheikunde/titreerlab.html?tab=oefen', 'Oefen bij Titreren'],
  omschrijving: 'Een titratie uitvoeren, een indicator kiezen, de concentratie berekenen en terugrekenen bij een verdunning. Met de bewegende opstelling uit het lab.',
  niveaus: [['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'omslag' }, { id: 'kiezen' }, { id: 'uitvoeren' }, { id: 'berekenen' }, { id: 'verdunnen' }],
  dias: [
    { ld: 'omslag', titel: 'Een indicator', stap: true, punten: ['Verandert van kleur bij een bepaalde <b>pH</b>', '<b>Omslagtraject</b>: daar verandert de kleur', 'Eronder de ene kleur, erboven de andere, ertussen een mengkleur'],
      beeld: b('ti-indicator', 'De opstelling met een gele oplossing in de erlenmeyer.') },
    { ld: 'omslag', titel: 'Lees af in Binas tabel 52A', stap: true, tabel: { kop: ['Indicator', 'Omslagtraject', 'Kleuren'], rijen: [['methylrood', '4,8 – 6,0', 'rood → geel'], ['broomthymolblauw', '6,0 – 7,6', 'geel → blauw'], ['fenolftaleïne', '8,2 – 10,0', 'kleurloos → paars']] } },
    { ld: 'omslag', bankvraag: 'ti04' },
    { ld: 'kiezen', titel: 'De pH-sprong', stap: true, punten: ['Rond het <b>equivalentiepunt</b> springt de pH.', 'Het omslagtraject moet <b>in de sprong</b> liggen.', 'Dan kleurt één druppel de oplossing om.'],
      beeld: b('ti-eindpunt', 'De titratiecurve met de pH-sprong. Het omslagtraject ligt in de sprong.', '', '#curve') },
    { ld: 'kiezen', bankvraag: 'bij8' },
    { ld: 'uitvoeren', titel: '1. Pipetteren', stap: true, punten: ['Precies <b>10,00 mL</b> zuur met de pipet', 'Water erbij mag.', 'De hoeveelheid <b>H⁺</b> blijft gelijk.'],
      beeld: b('ti-pipet', 'Een glas met acht H⁺-ionen. Er komt water bij. Er zijn nog steeds acht H⁺-ionen.', 'ti-water') },
    { ld: 'uitvoeren', titel: '2. Beginstand aflezen', stap: true, punten: ['Onderkant van de <b>meniscus</b>', '<b>Twee</b> decimalen', 'Hier: 0,50 mL'],
      beeld: b('ti-beginstand', 'De buret van dichtbij met de onderkant van de meniscus bij 0,50 mL.', '', 'svg.zoom') },
    { ld: 'uitvoeren', titel: '3. Eerst vlot, dan per druppel', stap: true, punten: ['Tot ongeveer 9 mL: vlot, en zwenken', 'Daarna: <b>druppel voor druppel</b>'],
      beeld: b('ti-vlot', 'Uit de buret loopt natronloog in de erlenmeyer.') },
    { ld: 'uitvoeren', titel: '4. Eindpunt', stap: true, punten: ['De kleur <b>blijft</b> na het zwenken.', 'Stop meteen en lees af.', 'Het eindpunt ligt dicht bij het equivalentiepunt.'],
      beeld: b('ti-eindpunt', 'De oplossing in de erlenmeyer is blauw en blijft blauw.') },
    { ld: 'uitvoeren', bankvraag: 'bij6' },
    { ld: 'berekenen', titel: 'Paren maken', stap: true, punten: ['H₃O⁺ + OH⁻ → 2 H₂O', 'Bij het equivalentiepunt: <b>mmol OH⁻ = mmol H₃O⁺</b>'],
      beeld: b('ti-reken', 'Drie OH⁻-ionen vormen paren met drie H⁺-ionen.', 'ti-paren') },
    { ld: 'berekenen', titel: 'Zo reken je', stap: true, tekst: '10,00 mL zoutzuur, natronloog 0,1000 M, beginstand 0,50 mL, eindstand 10,55 mL', som: [['verbruik: 10,55 − 0,50 = 10,05 mL', '', ''], ['0,1000 × 10,05 = 1,005 mmol OH⁻', '', ''], ['dus 1,005 mmol H₃O⁺', '', ''], ['1,005 : 10,00 = 0,1005 mol/L', '', '']] },
    { ld: 'berekenen', titel: 'Let op de molverhouding', stap: true, punten: ['H₂SO₄ + 2 OH⁻ → SO₄²⁻ + 2 H₂O', '1 zuurdeeltje kost <b>2 OH⁻</b>.', 'Deel het aantal mmol OH⁻ dus door <b>2</b>.'],
      beeld: b('ti-ver-delen', 'Drie zuurdeeltjes nemen elk twee OH⁻-ionen op.', 'ti-twee') },
    { ld: 'berekenen', bankvraag: 'ti16' },
    { ld: 'verdunnen', titel: 'Eerst verdunnen', stap: true, punten: ['Te sterk zuur: je hebt te veel natronloog nodig.', '10 mL → aanvullen tot 250 mL', 'Verdunningsfactor: 250 : 10 = <b>25</b>'],
      beeld: b('ti-mol-molariteit', 'Een glas met bolletjes siroop. Er komt water bij. Het aantal bolletjes blijft gelijk.', 'ti-siroop') },
    { ld: 'verdunnen', titel: 'Zo reken je', stap: true, tekst: '10,00 mL uit de fles is verdund tot 250,0 mL. De verdunde oplossing is 0,0640 M. Bereken de concentratie in de fles.', som: [['factor: 250,0 : 10,00 = 25,00', '', ''], ['0,0640 × 25,00 = 1,60 mol/L', '', '']] },
    { ld: 'verdunnen', bankvraag: 'ti20' },
  ]
});
})();
