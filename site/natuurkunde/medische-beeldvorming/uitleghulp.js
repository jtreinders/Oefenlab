/* Hulpteksten bij Uitleg van Medische beeldvorming (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../kern-deeltjesprocessen/index.html', tekst: 'Kern- en deeltjesprocessen', waarom: 'Voor vwo: daar zie je hoe je deeltjes meet en wat er bij annihilatie gebeurt.' }
  ],
  'zes': { snap: '<p>Vraag je steeds af: wat gaat er het lichaam in, en wat komt eruit? Bij een foto en een CT gaat er straling dóór. Bij een echo kaatst geluid terug. Bij MRI antwoorden de kernen zelf. Bij een botscan en een PET-scan zit de bron ín het lichaam.</p>',
    meer: '<p>Vaak gebruikt een ziekenhuis twee technieken samen. Een PET-scan laat zien waar cellen actief zijn. Een CT-scan laat zien waar dat in het lichaam is. Samen heet dat een PET-CT.</p>' },
  'rontgen': { snap: `<p>Houd je hand voor een lamp. Op de muur zie je een schaduw. Een röntgenfoto is ook een schaduw, maar dan van straling die deels door je heen gaat.</p>${beeld('mb-schaduw')}`,
    meer: '<p>Bot bevat calcium. Dat heeft meer protonen in de kern dan de atomen in spier. Zulke atomen absorberen röntgenstraling veel beter. Bot heeft ook een grotere dichtheid.</p>' },
  'halvering': { voorkennis: [{ naar: '../radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar oefen je met halveren en met de halveringsdikte.' }], snap: `<p>Vouw een papier steeds dubbel. Elke keer is de helft over. Na drie keer heb je geen 3 keer zo weinig, maar 8 keer zo weinig.</p>${beeld('mb-helft')}`,
    meer: '<p>Eén foton wordt helemaal geabsorbeerd of helemaal niet. Je weet nooit vooraf welk. Pas bij heel veel fotonen klopt de regel van de helft goed.</p>' },
  'kromme': { snap: `<p>Aflezen doe je in twee stappen. Eerst opzij, dan naar beneden. Begin bij 50 procent op de verticale as. Je zoekt immers de dikte waarbij nog de helft van de straling doorkomt.</p>${beeld('mb-aflezen')}`,
    meer: '<p>Je mag ook bij een ander punt beginnen. Zoek 80 % en daarna 40 %. Het verschil in dikte is weer precies één halveringsdikte. Zo kun je je antwoord controleren.</p>' },
  'energie': { snap: '<p>Kijk naar twee glazen thee: één sterke en één slappe. Met een zwakke lamp zie je het verschil goed. Met een felle schijnwerper erachter lijken ze allebei licht. Te veel energie maakt het verschil klein.</p>',
    meer: '<p>Bij 50 keV is de halveringsdikte van spier ruim 3 keer zo groot als die van bot. Bij 100 keV is dat nog maar 2 keer. Voor een borst neemt de laborant lage energie, voor een dikke buik hogere.</p>' },
  'ct': { snap: `<p>Twee bomen staan achter elkaar. Van voren zie je er maar één. Loop je eromheen, dan zie je dat het er twee zijn. De CT-scanner loopt ook om je heen.</p>${beeld('mb-bomen')}`,
    meer: '<p>De computer smeert elke opname terug over het vlak en telt alles op. Eerst wordt elke opname een beetje verscherpt. Precies dat rekenwerk doet deze pagina ook. Bij weinig richtingen zie je nog strepen.</p>' },
  'echo': { voorkennis: [{ naar: '../geluidlab.html', tekst: 'Geluid', waarom: 'Daar bereken je een afstand met een echo.' }], snap: `<p>Roep bij een rotswand. Komt de echo na 1 seconde terug, dan was het geluid een halve seconde onderweg naar de wand. De andere halve seconde was de terugweg.</p>${beeld('mb-echo')}`,
    meer: '<p>De golflengte bepaalt hoe kleine details je ziet: λ = v/f. Bij 5 MHz is λ = 1540/5·10⁶ = 0,31 mm. Een hogere frequentie geeft scherper beeld, maar het geluid komt minder diep.</p>' },
  'mri': { snap: `<p>Denk aan een tol. Geef je een tik, dan gaat hij scheef draaien. Daarna komt hij weer overeind. Een waterstofkern in de scanner doet iets dat daarop lijkt.</p>${beeld('mb-tol')}`,
    meer: '<p>Van elke miljoen waterstofkernen richten zich maar een paar kernen extra met het veld mee. Toch is dat genoeg, want in één druppel water zitten er al ontzettend veel. De tekening is dus sterk vereenvoudigd.</p>' },
  'larmor': { voorkennis: [{ naar: '../magnetische-velden/index.html', tekst: 'Magnetische velden', waarom: 'Daar leer je wat de sterkte van een magneetveld is.' }], snap: '<p>Een radio hoort alleen de zender waarop je hem afstemt. De kernen zijn ook zo’n radio. De magneet bepaalt op welke zender ze staan. Bij een sterker magneetveld ligt de resonantiefrequentie hoger. De radiofrequentie moet dan mee veranderen.</p>',
    meer: '<p>De energie van zo’n radiofoton is E = h·f = 6,63·10⁻³⁴ · 63,9·10⁶ = 4,2·10⁻²⁶ J. Dat is veel te weinig om een elektron uit een atoom te slaan. MRI is dus niet ioniserend.</p>' },
  'scinti': { snap: `<p>In een donkere tuin zie je geen bloemen. Stel: vuurvliegjes gaan op de bloemen zitten. Zie je veel lichtjes bij elkaar, dan weet je waar de bloemen staan.</p>${beeld('mb-vlieg')}`,
    meer: '<p>Voor de camera zit een plaat lood met heel veel smalle gaatjes. Alleen fotonen die er recht op afkomen, gaan erdoor. Zonder die plaat zou het beeld een vlek zijn.</p>' },
  'activiteit': { snap: '<p>Reken in stappen van 6 uur. Begin: 100 %. Na 6 uur: 50 %. Na 12 uur: 25 %. Na 18 uur: 12,5 %. Na 24 uur: 6,25 %.</p>',
    meer: '<p>Fluor-18 heeft een halveringstijd van 110 minuten. Het ziekenhuis kan het dus niet lang bewaren. Het wordt dezelfde dag nog gemaakt met een deeltjesversneller. Na twee halveringstijden is nog maar een kwart van de oorspronkelijke activiteit over, ook tijdens vervoer.</p>' },
  'pet': { voorkennis: [{ naar: '../radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar zie je hoe bèta-plus-verval gaat.' }], snap: `<p>Een vriend staat tussen twee anderen en gooit tegelijk twee ballen weg, precies de andere kant op. Jij ziet alleen wie de ballen vangt. Trek een lijn tussen de vangers. Daar ergens op stond je vriend.</p>${beeld('mb-ballen')}`,
    meer: '<p>De massa van het elektron en het positron wordt omgezet in energie: E = m·c². Elk foton krijgt 511 keV. Aan die energie herkent de scanner de goede fotonen.</p><p>Andersom kan ook. Een foton met heel veel energie kan vlak bij een atoomkern veranderen in een elektron en een positron. Dat heet <b>creatie van een elektron-positronpaar</b>. Daar is minstens 2 · 511 keV = 1022 keV voor nodig.</p>' + beeld('mb-paar') },
  'dosis': { snap: `<p>Giet een gieter leeg over één plant. Die wordt kletsnat. Verdeel je hetzelfde water over vier planten, dan krijgt elke plant een kwart. Zo telt bij dosis de energie per kilogram.</p>${beeld('mb-gieter')}`,
    meer: '<p>De <b>effectieve dosis</b> houdt er ook rekening mee welk orgaan straling krijgt. Daarmee kun je een foto van je arm vergelijken met een scan van je buik. De getallen in het diagram zijn effectieve doses.</p>' }
};
