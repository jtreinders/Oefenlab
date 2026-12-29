/* Hulpteksten bij Uitleg van Temperatuurregeling (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt.
   De sleutel is de id van de stap: het vierde veld van een stap in `lessen` in temperatuur.js. */
const anim = n => `<div data-uh-anim="${n}"></div>`;
window.HULP_TEMPERATUUR = {
  'tr-37-graden': { geen: 'één feit; het beeld wijst de hypothalamus aan' },
  'tr-kou': {
    meer: `<p>Waarom krijg je kippenvel? Het helpt jou bijna niet. Bij dieren met een <b>vacht</b> werkt het wel.</p>${anim('temp-vacht')}<p>Mensen hebben die reactie nog, maar de vacht niet meer.</p>`
  },
  'tr-vet-kleding': {
    snap: `<p>Een jas voelt warm. Toch zit er geen kacheltje in. <b>Isoleren</b> is iets anders dan verwarmen. Kijk naar een thermoskan.</p>${anim('temp-thermos')}<p>Jij bent de thee: jouw lichaam maakt de warmte. De jas is de kan.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar zie je hoe warmte door een stof heen gaat.' }]
  },
  'tr-zweten': {
    snap: `<p>Zweet is zelf niet koud. Hoe kan het je dan afkoelen? Denk aan het moment dat je nat uit het zwembad komt.</p>${anim('temp-nat')}<p>Veeg je het water weg, dan verdampt het niet. Dan neemt het ook geen warmte mee.</p>`
  },
  'tr-hypothalamus': {
    snap: `<p>De hypothalamus werkt als een <b>thermostaat</b> in huis. Die meet, vergelijkt en geeft dan een opdracht.</p>${anim('temp-thermostaat')}<p>De receptoren zijn de thermometer. De verwarming is hier je spieren.</p>`
  },
  'tr-vasoconstrictie': { geen: 'dezelfde reacties als bij In de kou, nu met vaktermen; de reactie wordt in de stap uitgelegd' },
  'tr-terugkoppeling': {
    snap: `<p><b>Negatief</b> betekent hier niet slecht. Denk aan fietsen over een streep.</p>${anim('temp-fiets')}<p>Hoe verder je afwijkt, hoe harder je stuurt. Ben je terug, dan stop je met bijsturen.</p>`,
    voorkennis: [{ stap: 'tr-hypothalamus', tekst: 'De hypothalamus vergelijkt', waarom: 'Daar zie je wie er meet en wie de opdracht geeft.' }],
    meer: `<p>Heb je koorts, dan lig je te rillen terwijl je gloeiend heet bent. Dat lijkt gek. De regelkring is niet stuk: de <b>streefwaarde</b> is verzet.</p>${anim('temp-koorts')}`
  },
  'tr-productie': { geen: 'oorzaak en gevolg staan er al; de balans in beeld laat het verschil zien' },
  'tr-vasodilatatie': { geen: 'het omgekeerde van vaatvernauwing; waarom verdampen koelt staat uitgelegd bij Bij warmte en sporten' },
  'tr-vocht': {
    snap: `<p>Je zweet wel, maar je koelt niet af. Dat komt door de <b>lucht</b>. Hang maar eens natte was op.</p>${anim('temp-was')}<p>Zweet dat niet verdampt, druppelt van je af. Dan gaat er bijna geen warmte mee.</p>`,
    voorkennis: [{ stap: 'tr-zweten', tekst: 'Bij warmte en sporten', waarom: 'Daar zie je waarom verdampen je afkoelt.' }]
  },
  vervolg: [
    { naar: '../trainingslab/index.html', tekst: 'Trainen en conditie', waarom: 'Daar zie je wat er in je lichaam gebeurt als je sport.' },
    { naar: '../hormonen/index.html', tekst: 'Hormonen en regelkringen', waarom: 'Voor havo en vwo: daar zie je een regelkring voor de suiker in je bloed.' }
  ]
};
