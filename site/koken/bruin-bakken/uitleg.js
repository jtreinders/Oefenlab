/* Bruin bakken – stap voor stap. De beelden komen uit beeld.js, de getallen uit kern.js. */
export const WALK = [
  {id: 'twee', t: 'Twee manieren om bruin te worden', p: 'Een broodkorst, een gebakken ui en karamel zijn alle drie bruin. Toch gebeurt er niet hetzelfde. Bij <b>karamelliseren</b> verandert suiker door hitte. Bij de <b>maillardreactie</b> (zeg: maa-jaar) reageert suiker met eiwit. In de keuken gebeuren ze vaak tegelijk.',
    b: {scene: 'zuurgraad', t: 17}, zie: 'Drie broodjes in één oven. Hoe bruin ze worden, verschilt.'},
  {id: 'maillard', t: 'Suiker en aminozuur reageren', p: 'Eiwitten bestaan uit <b>aminozuren</b>. Een suiker en een aminozuur kunnen zich aan elkaar binden. Daarna volgen nog heel veel reacties. Aan het eind heb je grote <b>bruine stoffen</b> en honderden kleine geur- en smaakstoffen. Dit gaat snel boven ongeveer 140 °C.',
    b: {scene: 'reactie', u0: 0, u1: 1}, zie: 'Suiker en aminozuur komen bij elkaar. Daarna ontstaan er nieuwe stoffen.'},
  {id: 'geur', t: 'Waarom het zo lekker ruikt', p: 'De kleine geurstoffen verdampen en komen als gas in je neus. De grote bruine stoffen verdampen niet. Die zie je op je bord. Welke geur je krijgt, hangt af van de aminozuren en suikers. Daarom ruikt toast anders dan gebakken vlees.',
    b: {scene: 'reactie', u0: 1, u1: 1}, zie: 'De gele geurstoffen gaan omhoog. De bruine stoffen blijven liggen.'},
  {id: 'water', t: 'Water houdt het op 100 °C', p: 'Op vers vlees zit water. Dat moet eerst verdampen. Verdampen kost warmte. Zolang er water is, blijft het oppervlak rond <b>100 °C</b>, ook in een hete pan. Dat is te koud om snel bruin te worden. Daarom blijft gekookt eten bleek.',
    b: {scene: 'pan', T: 160, t: 3, water: 'nat'}, zie: 'De lijn blijft eerst vlak op 100 °C. Pas daarna gaat hij omhoog.'},
  {id: 'deppen', t: 'Droog en heet', p: 'Dep je het vlees droog, dan hoeft er minder water te verdampen. Het oppervlak komt sneller boven 140 °C. Een hete pan helpt ook. Leg niet te veel tegelijk in de pan. Anders koelt hij af en komt er zo veel vocht vrij dat alles gaat koken.',
    b: {scene: 'pan', T: 180, t: 3, water: 'droog'}, zie: 'De lijn gaat nu bijna meteen omhoog.'},
  {id: 'dicht', t: 'Dichtschroeien is een fabel', p: 'Veel mensen zeggen dat je vlees dichtschroeit door het aan te braden. Dat klopt niet. De korst laat gewoon vocht door. Je hoort het: de pan blijft sissen. Dat is water dat verdampt. Je braadt vlees aan voor de <b>smaak</b>, niet om het sap binnen te houden.',
    b: {scene: 'pan', T: 180, t: 4, water: 'droog'}, zie: 'De onderkant is bruin, maar er komt nog steeds damp van het vlees.'},
  {id: 'karamel', t: 'Karamel: alleen suiker', p: 'Verhit je suiker zonder iets erbij, dan smelt hij en valt hij uit elkaar. Er ontstaan nieuwe, bruine stoffen met een karamelsmaak. Elke suiker heeft een eigen temperatuur. <b>Fructose</b> begint al rond 110 °C. Gewone <b>tafelsuiker</b> begint rond 170 °C. Wacht je te lang, dan wordt de karamel zwart en bitter.',
    b: {scene: 'suiker', T: 175}, zie: 'Bij 175 °C zijn drie suikers bruin. De andere twee zijn nog wit.'},
  {id: 'basisch', t: 'Basisch gaat sneller', p: 'Aminozuren reageren sneller met suiker in een <b>basische</b> omgeving. Een bakker dompelt een pretzel daarom kort in loog. De korst wordt diep bruin en krijgt een eigen smaak. Zuur doet het omgekeerde. Een aardappel met citroensap blijft bleker.',
    b: {scene: 'zuurgraad', t: 17}, zie: 'De drie broodjes zijn even lang gebakken.'},
  {id: 'tebruin', t: 'Niet te bruin', p: 'In producten met veel zetmeel, zoals friet en brood, ontstaat bij het bakken ook <b>acrylamide</b>. Die stof vergroot waarschijnlijk de kans op kanker. Hoe bruiner, hoe meer. Bak friet daarom <b>goudgeel</b>, op hoogstens 175 °C. Bij koken ontstaat geen acrylamide, want water wordt niet heter dan 100 °C.',
    b: {scene: 'friet', T: 190, t: 5}, zie: 'Donkere friet heeft een hoge meter. Goudgeel is genoeg.'}
];
