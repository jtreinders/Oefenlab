// Hulpknoppen bij Bevolking (LABSTIJL §7a). snap = Ik snap het nog niet, geen = waarom er geen knop is. De sleutel is de id van de stap in lessons.js.
import '../../gedeeld/uitleghulp.js';
import '../../biologie/hulpbeeld.js';
import './hulpbeelden.js';
const anim = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  'bv-piramide': { geen: 'zegt wat waar staat; het beeld laat het zien' },
  'bv-aflezen': {
    snap: `<p>Procent van <b>wat</b>? Van alle inwoners, niet van alle mannen of alle vrouwen. Daarom mag je links en rechts optellen.</p>${anim('bevolking-honderd')}<p>In een echte plaats wonen meer mensen, maar je rekent op dezelfde manier.</p>`,
    voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je wat een procent is.' }]
  },
  'bv-geboorte': {
    snap: `<p><b>Kindertal</b> en <b>geboortecijfer</b> lijken op elkaar. Het kindertal gaat over één vrouw in haar hele leven. Het geboortecijfer gaat over één jaar in de hele plaats.</p>${anim('bevolking-dorpen')}`
  },
  'bv-natuurlijk': { geen: 'één som, en de getallen staan onder het beeld' },
  'bv-migratie': { geen: 'één som, en de getallen staan onder het beeld' },
  'bv-vergrijzing': {
    snap: `<p><b>Aantal</b> en <b>aandeel</b> zijn niet hetzelfde. Er kunnen er meer bij komen, terwijl hun deel kleiner wordt. Kijk naar een klas.</p>${anim('bevolking-klas')}<p>Vergrijzing en ontgroening gaan over het aandeel.</p>`
  },
  'bv-cohort': {
    snap: `<p>Een cohort is geen leeftijd, maar een groep <b>mensen</b>. Zij schuiven samen omhoog in de piramide. Denk aan een klas die je jaren volgt.</p>${anim('bevolking-klasfoto')}`
  },
  'bv-prognose': {
    snap: `<p>Is een prognose dan maar een gok? Nee. Hij klopt <b>als</b> de aannames kloppen. Je kent dat van sparen.</p>${anim('bevolking-sparen')}<p>Bij een bevolking zijn geboorte, sterfte en verhuizen de aannames.</p>`
  },
  vervolg: [
    { naar: '../verdieping/index.html?proef=transitie', tekst: 'Hoe een bevolking verandert', waarom: 'Volg een land dat van grote naar kleine gezinnen gaat.' },
    { naar: '../de-stad/index.html', tekst: 'De stad', waarom: 'Kijk waar al die mensen gaan wonen.' }
  ]
};
