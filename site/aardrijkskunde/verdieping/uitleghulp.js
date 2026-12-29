// Hulpknoppen bij de negen proeven op deze pagina (LABSTIJL §7a). snap = Ik snap het nog niet, meer = Leg me meer uit, geen = waarom er geen knop is.
// De sleutel is de id van de stap in inhoud.js. Het blok Waar kun je hierna verder mee? staat er niet: elke proef heeft al een lijst met verwante labs.
import '../../gedeeld/uitleghulp.js';
import '../../biologie/hulpbeeld.js';
import './hulpbeelden.js';
const anim = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  'transitie-hoog': { geen: 'beschrijft het begin; de piramide laat het zien' },
  'transitie-sterfte': {
    snap: `<p>Er worden niet méér kinderen geboren. Hoe kan de bevolking dan zo snel groeien? Denk aan een <b>bad</b>.</p>${anim('verdieping-bad')}<p>Het peil stijgt dus niet doordat de kraan verder open gaat, maar doordat er minder wegloopt.</p>`,
    voorkennis: [{ naar: '../bevolkingslab/index.html?tab=uitleg', tekst: 'Bevolking', waarom: 'Daar leer je wat natuurlijke groei is.' }]
  },
  'transitie-klein': { geen: 'de nieuwe woorden worden in de stap zelf uitgelegd' },
  'migratie-dorp': {
    snap: `<p><b>Pushfactor</b> en <b>pullfactor</b> haal je snel door elkaar. Onthoud de Engelse woorden: <i>push</i> is duwen, <i>pull</i> is trekken.</p>${anim('verdieping-duwtrek')}<p>Vraag je steeds af: gaat het over de plek die iemand verlaat, of over de plek waar hij heen gaat?</p>`
  },
  'migratie-rand': { geen: 'het nieuwe woord wordt in de stap zelf uitgelegd; het beeld laat de verhuizing zien' },
  'migratie-reizen': { geen: 'twee korte gevolgen; het beeld laat het reizen zien' },
  'weer-druk': {
    snap: `<p>Wind lijkt uit het niets te komen. Maar je kunt hem zelf maken met een <b>ballon</b>.</p>${anim('verdieping-ballon')}<p>Een hogedrukgebied is de ballon, maar dan honderden kilometers groot.</p>`,
    meer: `<p>Waarom waait de wind niet recht van hoog naar laag? Omdat wij op een <b>draaiende</b> aarde staan. Stap maar eens op een draaimolen.</p>${anim('verdieping-draaimolen')}<p>Op het noordelijk halfrond buigt de wind naar rechts af. Op het zuidelijk halfrond is het naar links.</p>`
  },
  'weer-warmtefront': { geen: 'de stap legt oorzaak en gevolg al uit; het beeld laat het opglijden zien' },
  'weer-koufront': { geen: 'de stap legt oorzaak en gevolg al uit; het beeld laat zien hoe de koude lucht eronder schuift' },
  'klimaat-evenwicht': { geen: 'één regel; de balken onder het beeld laten in en uit zien' },
  'klimaat-broeikasgas': {
    snap: `<p>Blijft de aarde dan altijd maar warmer worden? Nee, tot er een nieuw <b>evenwicht</b> is. Dat ken je van een extra deken.</p>${anim('verdieping-deken')}<p>CO₂ is de extra deken. De zon levert de warmte.</p>`,
    voorkennis: [{ stap: 'klimaat-evenwicht', tekst: 'In evenwicht', waarom: 'Daar zie je wat er gebeurt als er evenveel in als uit gaat.' }]
  },
  'klimaat-zee': {
    snap: `<p>De lucht warmt veel sneller op dan de zee. In de zee zit zo veel water dat het eeuwen duurt. Vergelijk een klein <b>pannetje</b> met een grote pan.</p>${anim('verdieping-pan')}<p>Zolang het water nog warmer wordt, zet het ook nog uit.</p>`
  },
  'rivier-bovenloop': { geen: 'oorzaak en gevolg staan er al in korte zinnen' },
  'rivier-middenloop': {
    snap: `<p>Waarom stroomt het water juist in de <b>buitenbocht</b> zo hard? Dat voel je zelf in een auto.</p>${anim('verdieping-bocht')}<p>Snel water neemt grond mee. Langzaam water laat zand liggen.</p>`
  },
  'rivier-benedenloop': {
    snap: `<p>Waarom laat de rivier zijn zand juist hier vallen? Kijk naar een <b>sneeuwbol</b>.</p>${anim('verdieping-sneeuwbol')}<p>In de bergen is de rivier de bol die je schudt. Bij de zee is het de bol die stilstaat.</p>`
  },
  'kust-golven': {
    snap: `<p>Een golf gaat heen en weer. Hoe kan zand dan toch <b>opzij</b> gaan? Volg één korrel.</p>${anim('verdieping-zigzag')}<p>Komen de golven recht aan, dan gaat de korrel recht omhoog en recht terug. Dan schuift hij niet op.</p>`
  },
  'kust-dam': { geen: 'oorzaak en gevolg staan er al; het beeld laat beide kanten van de dam zien' },
  'kust-duin': { geen: 'drie losse regels die het beeld laat zien' },
  'gletsjer-ijs': {
    snap: `<p>Sneeuw is zacht en ijs is hard. Toch is het dezelfde stof. Het verschil is <b>lucht</b>. Denk aan een sneeuwbal.</p>${anim('verdieping-sneeuwbal')}<p>Op een gletsjer duurt dat geen seconden, maar vele jaren.</p>`
  },
  'gletsjer-tong': {
    snap: `<p>De tong wordt korter. Stroomt het ijs dan terug de berg op? Nee. Kijk naar een <b>loopband</b>.</p>${anim('verdieping-loopband')}<p>Een gletsjer die krimpt, stroomt dus gewoon door naar beneden.</p>`
  },
  'gletsjer-sporen': {
    meer: '<p>In Drenthe liggen enorme stenen, terwijl er geen berg in de buurt is. Hoe komen die daar? Het landijs nam ze in een ijstijd mee uit Scandinavië. Toen het ijs smolt, bleven ze liggen. Zulke stenen heten <b>zwerfkeien</b>. Duizenden jaren later bouwden mensen er hunebedden van.</p>'
  },
  'bodem-vormt': { geen: 'de nieuwe woorden worden in de stap zelf uitgelegd' },
  'bodem-water': {
    snap: `<p>Een korrel klei is veel kleiner dan een korrel zand. Waarom maakt dat uit? Kijk naar de <b>gaatjes</b> ertussen.</p>${anim('verdieping-knikkers')}<p>Regent het hard op klei, dan kan het water niet snel genoeg weg. Het blijft staan of stroomt over de grond.</p>`
  },
  'bodem-planten': { geen: 'oorzaak en gevolg staan er al in korte zinnen' },
  'handel-mijn': { geen: 'beschrijft de reis; de kaart laat hem zien' },
  'handel-afhankelijk': { geen: 'de stap stelt de vraag en geeft meteen het antwoord' },
  'handel-omvaren': { geen: 'twee korte regels; de kaart laat de omweg zien' },
  vervolg: [
    { naar: '../hoogwater/index.html', tekst: 'Hoogwater', waarom: 'Kijk wat er gebeurt als een rivier te veel water krijgt.' },
    { naar: '../waterbouwlab/index.html', tekst: 'Sluizen, dijken en polders', waarom: 'Kijk hoe een dijk en een gemaal van binnen werken.' },
    { naar: '../landschapszones/index.html', tekst: 'Landschapszones en landdegradatie', waarom: 'Voor havo en vwo: daar zie je welke bodem bij welk klimaat hoort.' }
  ]
};

/* Deze pagina heeft vier thema's (?thema=). HULP.vervolg hoort bij landschappen, dit bij de andere drie. */
export const VERVOLG_THEMA = {
  weer: [
    { naar: '../zeestromen/index.html', tekst: 'Zeestromen', waarom: 'Daar zie je wat zeestromen met het klimaat doen.' },
    { naar: '../../scheikunde/broeikaseffect/index.html', tekst: 'Broeikaseffect', waarom: 'Daar zie je hoe broeikasgassen de aarde warmer maken.' }
  ],
  bevolking: [
    { naar: '../de-stad/index.html', tekst: 'De stad', waarom: 'Daar zie je hoe steden groeien.' },
    { naar: '../wereldcijferslab/index.html', tekst: 'Wereld in cijfers', waarom: 'Vergelijk zelf twee landen met echte cijfers.' }
  ],
  handel: [
    { naar: '../grondstof-tot-product/index.html', tekst: 'Van grondstof tot product', waarom: 'Volg een telefoon van mijn tot afval.' },
    { naar: '../globalisering/index.html', tekst: 'Globalisering', waarom: 'Voor havo en vwo: daar zie je hoe wereldhandel landen verbindt.' }
  ]
};
