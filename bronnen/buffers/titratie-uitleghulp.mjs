/* Bufferpracticum (Titreren) — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit STAPPEN in titratie-uitleg.mjs. De knoppen komen uit gedeeld/uitleghulp.js. */
import {druppelAnimatie} from './druppel.mjs';

/* Animatie bij De bufferzone (issue #2266): dezelfde getallen als in Leg me meer uit. */
druppelAnimatie('druppel',{half:10,laat:8});

export const HULP={
  'ti-proef': {
    snap: `<p>Waarom geeft mol/L keer mL opeens mmol? Een mL is een duizendste liter. Een mmol is een duizendste mol. Die twee duizendsten vallen tegen elkaar weg.</p>
<p>Een voorbeeld: 40,0 mL met 0,250 mol/L.</p>
<ul><li>Met liters: 0,250 × 0,0400 = 0,0100 mol.</li><li>Met milliliters: 0,250 × 40,0 = 10,0 mmol.</li></ul>
<p>Dat is hetzelfde. Bij titreren werk je met kleine volumes. Reken daarom steeds in mL en mmol, dan heb je geen rij nullen. Wissel onderweg niet van eenheid.</p>`,
    meer: `<p>De natronloog in de buret moet je precies kennen. Dat is lastiger dan het lijkt. Vast natriumhydroxide trekt water aan uit de lucht, dus je kunt het niet nauwkeurig afwegen. De oplossing neemt ook langzaam CO₂ op, en dat reageert met OH⁻.</p>
<p>Daarom bepaalt men de concentratie eerst met een titratie. Als tegenpartij gebruikt men een zuiver, vast zuur dat je wel goed kunt wegen. Dat heet het stellen van de oplossing. Pas daarna meet je ermee.</p>`,
    voorkennis: [{ naar: '../titreerlab.html', tekst: 'Titreren', waarom: 'Daar staat hoe je met een buret werkt.' }]
  },
  'ti-reactie': {
    snap: `<p>In de erlenmeyer zitten twee deeltjes. Welk van de twee reageert met OH⁻? Vraag je af wie een H⁺ kan missen.</p>
<ul><li>CH₃COO⁻ is zijn H⁺ al kwijt. Dat is zelf een base.</li><li>CH₃COOH heeft er nog een. Die geeft hij af.</li></ul>
<p>CH₃COOH heeft vier H-atomen. Alleen de H aan de <b>O</b> kan weg. De drie H-atomen aan de C zitten te stevig vast. Eén molecuul azijnzuur reageert dus met precies één OH⁻.</p>`,
    meer: `<p>Waarom zit de H aan de O losser? O trekt harder aan de elektronen dan H. De O–H-binding is daardoor polair en de H is een beetje positief. Bij C–H is het verschil heel klein.</p>
<p>De buur helpt ook mee. Naast de OH zit een C=O. Als H⁺ weg is, verdeelt de overgebleven minlading zich over beide O-atomen. Dat maakt het ion stabieler. In een alkanol, zoals ethanol, ontbreekt die C=O. Daar zit ook een H aan een O, maar ethanol is in water geen zuur.</p>`,
    voorkennis: [{ naar: './index.html?tab=uitleg', tekst: 'Buffers', waarom: 'De uitleg daar laat zien wat de buffer met zuur en base doet.' }]
  },
  'ti-mmol': {
    snap: `<p>Maak een schema met drie regels: begin, verandering, eind. Een voorbeeld met andere getallen. Je voegt 5,00 mL natronloog van 0,200 mol/L toe: 1,00 mmol OH⁻.</p>
<div class="tabelvak"><table><thead><tr><th>mmol</th><th>zuur</th><th>base</th></tr></thead><tbody>
<tr><td>begin</td><td>4,00</td><td>3,00</td></tr><tr><td>verandering</td><td>−&nbsp;1,00</td><td>+&nbsp;1,00</td></tr><tr><td>eind</td><td>3,00</td><td>4,00</td></tr></tbody></table></div>
<p>Controleer het totaal: eerst 7,00 en daarna weer 7,00. Het zuur is niet verdwenen, het is base geworden.</p>
<p>De fout die het vaakst voorkomt: wel aftrekken bij het zuur, maar vergeten op te tellen bij de base.</p>`,
    meer: `<p>Waarom tel je in mmol en niet in mol per liter? Tijdens een titratie groeit het volume met elke druppel. De concentraties dalen dus ook als er niets reageert. Een hoeveelheid in mmol verandert alleen door de reactie. Daarmee kun je eerlijk optellen en aftrekken.</p>
<p>Heb je aan het eind toch een concentratie nodig, dan deel je door het <b>totale</b> volume: wat er in de erlenmeyer zat plus wat er uit de buret kwam.</p>`,
    voorkennis: [{ stap: 'ti-proef', tekst: 'Stap: De proef', waarom: 'Daar staat hoe je van mL naar mmol rekent.' }]
  },
  'ti-ph': {
    snap: `<p>Bedenk eerst wat je verwacht. Is er meer base dan zuur, dan ligt de pH <b>boven</b> pKz. Reken daarna. Een voorbeeld met andere getallen: 3,20 mmol zuur en 1,60 mmol base.</p>
<ol><li>Er is meer zuur dan base. De pH moet dus onder 4,76 uitkomen.</li><li>De breuk is zuur gedeeld door base: 3,20 / 1,60 = 2,00.</li><li>[H₃O⁺] = 10⁻⁴·⁷⁶ × 2,00 = 3,5 × 10⁻⁵ mol/L.</li><li>pH = −log(3,5 × 10⁻⁵) = 4,46. Dat klopt met stap 1.</li></ol>
<p>Kom je aan de verkeerde kant van 4,76 uit, dan heb je de breuk omgedraaid.</p>`,
    meer: `<p>Waarom mag je mmol gebruiken in plaats van mol/L? Beide deeltjes zitten in hetzelfde volume V.</p>
<p class="uh-som">[HZ] / [Z⁻] = (n(HZ) / V) / (n(Z⁻) / V) = n(HZ) / n(Z⁻)</p>
<p>V valt weg. De pH van een buffer verandert daarom bijna niet als je er water bij doet.</p>
<p>Waarom 10⁻⁴·⁷⁶ en niet 1,7 × 10⁻⁵? Het tweede getal is afgerond. Reken je daarmee verder, dan kan de laatste decimaal van de pH verschuiven. Rond pas af bij het antwoord.</p>`,
    voorkennis: [{ stap: 'ti-mmol', tekst: 'Stap: Tel in mmol', waarom: 'Daar reken je de hoeveelheden zuur en base uit.' }]
  },
  'ti-zone': {
    snap: `<p>De pH hangt af van de logaritme van de verhouding. Een logaritme groeit langzaam. Kijk hoeveel de pH boven pKz komt:</p>
<div class="tabelvak"><table><thead><tr><th>base : zuur</th><th>pH boven pKz</th></tr></thead><tbody>
<tr><td>1 : 1</td><td>0</td></tr><tr><td>2 : 1</td><td>0,30</td></tr><tr><td>4 : 1</td><td>0,60</td></tr><tr><td>8 : 1</td><td>0,90</td></tr></tbody></table></div>
<p>Elke verdubbeling kost maar 0,30. Om van 4 : 1 naar 8 : 1 te komen, moet je flink wat natronloog toevoegen. Daarom loopt de lijn bijna vlak.</p>
<p>Is er bijna geen zuur meer, dan verdubbelt de verhouding al na een paar druppels. Daar buigt de lijn omhoog.</p>`,
    meer: `<p>Een buffer werkt het best als er evenveel zuur als base is. Daar is de lijn het vlakst. Dat is te begrijpen. Neem 10 en 10 mmol en zet 1 mmol om: de verhouding wordt 11 : 9, ongeveer 1,2. Neem 18 en 2 mmol en zet 1 mmol om: de verhouding gaat van 9 naar 19. Dezelfde toevoeging heeft dan veel meer effect.</p>
<div data-uh-anim="druppel"></div>
<p>De grens van 0,1 tot 10 is een vuistregel, geen harde muur. De buffer stopt niet opeens, hij wordt steeds zwakker.</p>`,
    voorkennis: [{ stap: 'ti-mmol', tekst: 'Stap: Tel in mmol', waarom: 'Daar reken je de hoeveelheden zuur en base uit.' }]
  },
  'ti-op': {
    snap: `<p>Veel leerlingen denken: equivalentiepunt, dus neutraal, dus pH 7. Dat klopt alleen bij een sterk zuur met een sterke base.</p>
<p>Kijk welke deeltjes er in de erlenmeyer zitten als al het azijnzuur op is: Na⁺, water en acetaat. Na⁺ doet niets. Acetaat is een zwakke base en pakt van een beetje water een H⁺ af:</p>
<p class="uh-som">CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻</p>
<p>Er ontstaat wat OH⁻. Daarom ligt de pH boven 7. Equivalent betekent alleen: er is precies genoeg toegevoegd.</p>`,
    meer: `<p>Je kunt de pH van 8,88 zelf narekenen.</p>
<ol><li>Al het zuur is acetaat geworden: 5,00 mmol in 50,0 mL is 0,100 mol/L.</li><li>Kb = Kw / Kz = 5,8 × 10⁻¹⁰.</li><li>[OH⁻] = √(5,8 × 10⁻¹⁰ × 0,100) = 7,6 × 10⁻⁶ mol/L.</li><li>pOH = 5,12, dus pH = 14,00 − 5,12 = 8,88.</li></ol>
<p>Daarom kies je hier fenolftaleïne als indicator. Dat slaat om tussen pH 8,2 en 10. Methylrood slaat al om rond pH 5. Dat gebeurt nog in de bufferzone, lang voordat het zuur op is.</p>`,
    voorkennis: [{ naar: '../zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar staat hoe een zwakke base met water reageert.' }]
  },
  'ti-vergelijk': {
    snap: `<p>Halverwege: waar ligt dat? Reken het uit met mmol. Een erlenmeyer bevat 8,0 mmol zuur en nog geen base.</p>
<ol><li>Om alles om te zetten is 8,0 mmol OH⁻ nodig. Dat is het equivalentiepunt.</li><li>Voeg je de helft toe, 4,0 mmol, dan is de helft van het zuur base geworden.</li><li>Er is dan 4,0 mmol zuur en 4,0 mmol base.</li></ol>
<p>De verhouding is 1. Dan is [H₃O⁺] gelijk aan Kz, en de pH gelijk aan pKz.</p>
<p>Dit geldt alleen als er in het begin geen base was. Bij de buffer in dit practicum is er al evenveel base als zuur. Daar begin je dus op pKz.</p>`,
    meer: `<p>Zo kun je de pKz van een onbekend zuur meten. Je titreert het met natronloog en tekent de curve. Zoek het steile stuk: dat is het equivalentiepunt. Neem de helft van dat volume en lees daar de pH af. Dat is de pKz. Met een tabel zoek je op welk zuur erbij past.</p>
<p>Waarom stijgt de lijn van alleen azijnzuur in het begin zo snel? Er is dan bijna geen acetaat. Van 0,1 naar 0,2 mmol is al een verdubbeling. De verhouding verandert dus snel, tot er genoeg van beide is.</p>`,
    voorkennis: [{ stap: 'ti-zone', tekst: 'Stap: De bufferzone', waarom: 'Daar staat waarom de verhouding de pH bepaalt.' }]
  },

  vervolg: [
    { naar: './bloed.html', tekst: 'Buffer in je bloed', waarom: 'Daar zie je een buffer aan het werk in je lichaam.' },
    { naar: '../titreerlab.html', tekst: 'Titreren', waarom: 'Daar bepaal je zelf een onbekende concentratie.' }
  ]
};
