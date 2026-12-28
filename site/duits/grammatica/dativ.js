// Lab "Dativ". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/dativ.js';

export default {
  hulp: HULP,
  titel: 'Dativ: dem, der, den',
  regels: {
    m: 'Derde naamval, <b>mannelijk</b>: <b>dem</b> of <b>einem</b>.',
    v: 'Derde naamval, <b>vrouwelijk</b>: <b>der</b> of <b>einer</b>.',
    o: 'Derde naamval, <b>onzijdig</b>: <b>dem</b> of <b>einem</b>.',
    mv: 'Derde naamval, <b>meervoud</b>: <b>den</b>. Het zelfstandig naamwoord krijgt meestal een extra <b>-n</b>: <i lang="de">den Kindern</i>.'
  },
  uitleg: {
    wat: 'De <b>Dativ</b> is de derde naamval. Je gebruikt hem voor het <b>meewerkend voorwerp</b>: aan wie of voor wie? En na werkwoorden als <i lang="de">helfen, danken, antworten, gehören</i> en <i lang="de">gefallen</i>.',
    tabel: [['', 'mannelijk', 'vrouwelijk', 'onzijdig', 'meervoud'], ['Nominativ', 'der / ein', 'die / eine', 'das / ein', 'die'], ['Dativ', '<b>dem</b> / <b>einem</b>', '<b>der</b> / <b>einer</b>', '<b>dem</b> / <b>einem</b>', '<b>den</b> … -n']],
    stappen: ['Zoek het werkwoord. Hoort er Dativ bij (helfen, danken, antworten, gehören, gefallen)? Of is er een meewerkend voorwerp?', 'Kijk naar het geslacht van het woord.', 'Mannelijk en onzijdig: <b>dem</b>. Vrouwelijk: <b>der</b>. Meervoud: <b>den</b>.'],
    letop: ['Pas op: <b>der</b> is in de Dativ <b>vrouwelijk</b>.', 'In het meervoud krijgt het zelfstandig naamwoord een -n: <i lang="de">die Kinder → den Kinder<b>n</b></i>.', 'Een paar mannelijke woorden krijgen ook in het <b>enkelvoud</b> een -n: <i lang="de">dem Junge<b>n</b>, dem Nachbar<b>n</b>, einem Kollege<b>n</b></i>. Dat zijn geen meervouden.', '<i>Geben</i> heeft twee voorwerpen: <i lang="de">Ich gebe <b>dem</b> Hund (Dativ) <b>das</b> Wasser (Akkusativ).</i>'],
    voorbeelden: [
      { id: 'vb-dem', zin: 'Ich helfe [dem] Mann.', tekst: 'Na <i>helfen</i> komt Dativ. <i>Mann</i> is mannelijk: <b>dem</b>.' },
      { id: 'vb-der', zin: 'Wir danken [der] Lehrerin.', tekst: 'Na <i>danken</i> komt Dativ. <i>Lehrerin</i> is vrouwelijk: <b>der</b>.' },
      { id: 'vb-den', zin: 'Er antwortet [den] Schülern.', tekst: 'Meervoud: <b>den</b>, en het woord krijgt een -n: Schüler<b>n</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het lidwoord in de derde naamval.', vraag: 'Klik het lidwoord in de derde naamval aan.', hint: 'Zoek <b>dem, der, den, einem</b> of <b>einer</b>: aan wie of voor wie?',
      zinnen: ['Ich helfe [dem] Mann.||m', 'Wir danken [der] Lehrerin.||v', 'Das Buch gehört [dem] Kind.||o', 'Er antwortet [den] Schülern.||mv', 'Ich gebe [dem] Hund Wasser.||m', 'Sie hilft [der] Frau.||v', 'Das Auto gehört [einem] Freund.||m', 'Wir helfen [den] Nachbarn.||mv', 'Du dankst [dem] Arzt.||m', 'Das Spiel gefällt [dem] Mädchen.||o', 'Ich schreibe [der] Oma.||v', 'Er hilft [einer] Freundin.||v', 'Die Tasche gehört [der] Lehrerin.||v', 'Wir geben [den] Kindern Saft.||mv', 'Ich antworte [dem] Lehrer.||m', 'Sie dankt [einem] Kollegen.||m', 'Der Film gefällt [den] Eltern.||mv', 'Du hilfst [dem] Baby.||o', 'Ich zeige [der] Klasse Fotos.||v', 'Er schenkt [dem] Opa Blumen.||m'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies <i>dem</i>, <i>der</i> of <i>den</i>.', vraag: 'Welk lidwoord past in de derde naamval? (m), (v), (o) of (mv).', opties: ['dem', 'der', 'den'], hint: 'Mannelijk en onzijdig: dem. Vrouwelijk: der. Meervoud: den.',
      zinnen: ['Ich helfe ___ Mann (m).|dem|m', 'Sie hilft ___ Frau (v).|der|v', 'Wir helfen ___ Kind (o).|dem|o', 'Er hilft ___ Kindern (mv).|den|mv', 'Du dankst ___ Lehrer (m).|dem|m', 'Ich danke ___ Lehrerin (v).|der|v', 'Das Rad gehört ___ Mädchen (o).|dem|o', 'Wir danken ___ Eltern (mv).|den|mv', 'Der Hund gehört ___ Nachbarn (m).|dem|m', 'Die Jacke gehört ___ Schwester (v).|der|v', 'Ich gebe ___ Baby (o) Milch.|dem|o', 'Sie antwortet ___ Schülern (mv).|den|mv', 'Er schreibt ___ Opa (m).|dem|m', 'Wir schreiben ___ Tante (v).|der|v', 'Das Lied gefällt ___ Kind (o).|dem|o', 'Der Film gefällt ___ Freunden (mv).|den|mv', 'Ich antworte ___ Arzt (m).|dem|m', 'Du hilfst ___ Oma (v).|der|v', 'Sie geben ___ Pferd (o) Wasser.|dem|o', 'Er zeigt ___ Gästen (mv) das Haus.|den|mv'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ <i>einem</i> of <i>einer</i>.', vraag: 'Typ <i>einem</i> of <i>einer</i>.', hint: 'Vrouwelijk: einer. Mannelijk en onzijdig: einem.',
      zinnen: ['Ich helfe ___ Freund (m).|einem|m', 'Sie hilft ___ Freundin (v).|einer|v', 'Wir helfen ___ Kind (o).|einem|o', 'Er dankt ___ Mann (m).|einem|m', 'Du dankst ___ Frau (v).|einer|v', 'Das Rad gehört ___ Mädchen (o).|einem|o', 'Ich schreibe ___ Lehrer (m).|einem|m', 'Sie schreibt ___ Lehrerin (v).|einer|v', 'Der Ball gehört ___ Jungen (m).|einem|m', 'Die Tasche gehört ___ Schülerin (v).|einer|v', 'Wir geben ___ Hund (m) Futter.|einem|m', 'Er gibt ___ Katze (v) Milch.|einer|v', 'Ich antworte ___ Kollegen (m).|einem|m', 'Du antwortest ___ Kollegin (v).|einer|v', 'Sie hilft ___ Tier (o).|einem|o', 'Er schenkt ___ Freund (m) ein Buch.|einem|m', 'Ich schenke ___ Tante (v) Blumen.|einer|v', 'Wir danken ___ Arzt (m).|einem|m', 'Das Haus gehört ___ Familie (v).|einer|v', 'Ich zeige ___ Kind (o) den Weg.|einem|o'] }
  ]
};
