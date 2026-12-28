// Lab "Der, die of das: de regels". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/geslacht-regels.js';
const kies = z => `${z}|der,die,das`;
const M = 'Klik het <b>mannelijke</b> woord aan (der).', V = 'Klik het <b>vrouwelijke</b> woord aan (die).', O = 'Klik het <b>onzijdige</b> woord aan (das).';

export default {
  hulp: HULP,
  titel: 'Der, die of das: de regels',
  regels: {
    die_uit: 'Woorden op <b>-ung, -heit, -keit, -schaft, -tion, -tät</b> en <b>-ei</b> zijn altijd <b>vrouwelijk</b>: <i lang="de">die Wohnung, die Freiheit</i>.',
    die_e: 'Dingen op <b>-e</b> zijn bijna altijd <b>vrouwelijk</b>: <i lang="de">die Blume, die Schule</i>.',
    die_in: 'Vrouwen en vrouwelijke beroepen op <b>-in</b> zijn <b>vrouwelijk</b>: <i lang="de">die Ärztin</i>.',
    das_klein: 'Verkleinwoorden op <b>-chen</b> en <b>-lein</b> zijn altijd <b>onzijdig</b>: <i lang="de">das Kätzchen</i>.',
    das_ww: 'Een <b>werkwoord</b> dat je als naam gebruikt, is <b>onzijdig</b>: <i lang="de">das Tanzen</i> (het dansen).',
    das_uit: 'Woorden op <b>-um</b> en <b>-ment</b> zijn meestal <b>onzijdig</b>: <i lang="de">das Zentrum, das Dokument</i>.',
    der_tijd: '<b>Dagen, maanden</b> en <b>seizoenen</b> zijn <b>mannelijk</b>: <i lang="de">der Freitag, der Mai, der Herbst</i>.',
    der_weer: 'Woorden voor <b>weer</b> en <b>windstreken</b> zijn meestal <b>mannelijk</b>: <i lang="de">der Nebel, der Westen</i>.',
    der_man: '<b>Mannen</b> en beroepen op <b>-er</b> zijn <b>mannelijk</b>: <i lang="de">der Maler</i>. Ook <b>-ling, -ismus</b> en <b>-or</b>: <i lang="de">der Lehrling, der Tourismus, der Motor</i>.'
  },
  uitleg: {
    wat: 'Bij veel Duitse woorden kun je aan het <b>eind van het woord</b> of aan de <b>betekenis</b> zien of het <b>der</b>, <b>die</b> of <b>das</b> is. Die regels schelen veel leerwerk. Past er geen regel? Dan leer je het lidwoord erbij.',
    tabel: [['<b>die</b>', '-ung, -heit, -keit, -schaft, -tion, -tät, -ei, -in', 'die Zeitung, die Nation'], ['<b>die</b>', 'meestal: dingen op -e', 'die Lampe'], ['<b>das</b>', '-chen, -lein, -um, -ment', 'das Mädchen, das Museum'], ['<b>das</b>', 'werkwoord als naam', 'das Essen'], ['<b>der</b>', 'mannen, beroepen op -er, -ling, -ismus, -or', 'der Bäcker, der Motor'], ['<b>der</b>', 'dagen, maanden, seizoenen, weer', 'der Montag, der Regen']],
    stappen: ['Kijk naar het <b>eind</b> van het woord. Herken je een uitgang uit de tabel?', 'Zo niet, kijk naar de <b>betekenis</b>: een man of vrouw, een dag, een maand, het weer?', 'Bestaat het woord uit twee delen? Het <b>laatste</b> deel beslist: <i lang="de">das Haus + die Tür = die Haustür</i>.', 'Geen regel gevonden? Zoek het op en leer het lidwoord erbij.'],
    letop: ['De uitgang wint van de betekenis: <i lang="de">das Mädchen</i> is onzijdig door <b>-chen</b>, ook al is het een meisje.', 'Uitzonderingen op -e: jongens, mannen en dieren als <i lang="de">der Junge, der Affe</i>, en ook <i lang="de">der Käse, der Name, das Ende, das Auge</i>.', 'Niet elk woord op -er is een beroep: <i lang="de">das Fenster, die Butter</i>.', 'Bij het weer zijn er een paar uitzonderingen: <i lang="de">das Eis, das Gewitter, die Sonne, die Wolke</i>.'],
    voorbeelden: [
      { id: 'vb-ung', zin: '[Die] Übung ist leicht.', tekst: '<i>Übung</i> eindigt op <b>-ung</b>: altijd <b>die</b>.' },
      { id: 'vb-chen', zin: '[Das] Mädchen lacht.', tekst: '<i>Mädchen</i> eindigt op <b>-chen</b>: altijd <b>das</b>.' },
      { id: 'vb-tag', zin: '[Der] Freitag ist mein Lieblingstag.', tekst: 'Een dag van de week: <b>der</b>.' },
      { id: 'vb-samen', zin: '[Die] Haustür ist offen.', tekst: 'Het laatste deel beslist: <i>die Tür</i>, dus <b>die</b> Haustür.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Vind het woord dat bij der, die of das hoort.', vraag: 'Klik het goede woord aan.', hint: 'Kijk naar het eind van de woorden met een hoofdletter. Past er een regel?',
      zinnen: [`Mein Onkel liest jeden Morgen [Zeitung].||die_uit||${V}`, `Am [Dienstag] haben wir Musik.||der_tijd||${M}`, `Zwei Hunde und ein [Kätzchen] schlafen hier.||das_klein||${O}`, `Unsere [Mannschaft] trägt rote Trikots.||die_uit||${V}`, `Ohne [Regen] wachsen keine Blumen.||der_weer||${M}`, `Beim [Schwimmen] trage ich eine Brille.||das_ww||${O}`, `Unsere [Ärztin] arbeitet in Bonn.||die_in||${V}`, `Im Zoo sah ich ein [Zebra] und ein [Vögelchen].||das_klein||Klik de twee <b>onzijdige</b> woorden aan (das).`, `Ein [Bäcker] verkauft Torten.||der_man||${M}`, `Neben der Post steht ein altes [Museum].||das_uit||${O}`, `Auf dem Tisch steht eine [Lampe].||die_e||${V}`, `Letzten [Winter] war ich mit Oma dort.||der_tijd||${M}`, `Seine [Krankheit] dauert schon einen Monat.||die_uit||${V}`, `Dieser [Motor] verbraucht wenig Benzin.||der_man||${M}`, `Das ist unsere neue [Bäckerei].||die_uit||${V}`, `Ich brauche dieses [Dokument] heute.||das_uit||${O}`, `Im [August] fahren wir nach Italien.||der_tijd||${M}`, `Meine [Freundin] wohnt neben dem Bahnhof.||die_in||${V}`, `Die [Universität] liegt neben dem Fluss.||die_uit||${V}`, `Morgens liegt [Nebel] über der Wiese.||der_weer||${M}`] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies der, die of das.', vraag: 'Welk lidwoord hoort bij het woord?', hint: 'Kijk naar het eind van het woord of naar de betekenis. Bij een woord uit twee delen telt het laatste deel.',
      zinnen: ['___ Wohnung hat drei Zimmer.|die|die_uit', '___ Freiheit ist wichtig.|die|die_uit', '___ Kaninchen frisst Salat.|das|das_klein', '___ Mittwoch ist voll.|der|der_tijd', '___ Schnee ist kalt.|der|der_weer', '___ Laufen macht Spaß.|das|das_ww', '___ Sängerin ist berühmt.|die|die_in', '___ Tasche ist schwer.|die|die_e', '___ Zentrum ist voll.|das|das_uit', '___ Lehrling lernt viel.|der|der_man', '___ Frühling beginnt bald.|der|der_tijd', '___ Station ist geschlossen.|die|die_uit', '___ Verkäufer ist nett.|der|der_man', '___ Instrument ist teuer.|das|das_uit', '___ Freundschaft hält lange.|die|die_uit', '___ Brötchen ist frisch.|das|das_klein', '___ Direktor kommt gleich.|der|der_man', '___ Norden ist flach.|der|der_weer', '___ Polizei fährt vorbei.|die|die_uit', '___ Straße ist nass.|die|die_e'].map(kies) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf der, die of das.', vraag: 'Typ het goede lidwoord: <i>der</i>, <i>die</i> of <i>das</i>.', hint: 'Welke regel past: het eind van het woord of de betekenis?',
      zinnen: ['___ Rechnung liegt auf dem Tisch.|die|die_uit', '___ Januar ist kalt.|der|der_tijd', '___ Häuschen steht im Wald.|das|das_klein', '___ Schülerin meldet sich.|die|die_in', '___ Möglichkeit gibt es nicht.|die|die_uit', '___ Singen klingt schön.|das|das_ww', '___ Sturm ist vorbei.|der|der_weer', '___ Lösung ist einfach.|die|die_uit', '___ Herbst ist bunt.|der|der_tijd', '___ Blume blüht.|die|die_e', '___ Album ist neu.|das|das_uit', '___ Fahrer hält an.|der|der_man', '___ Information stimmt.|die|die_uit', '___ Sonntag ist ruhig.|der|der_tijd', '___ Büchlein hat zwölf Seiten.|das|das_klein', '___ Kollegin ist krank.|die|die_in', '___ Realität ist anders.|die|die_uit', '___ Lesen fällt mir leicht.|das|das_ww', '___ Süden ist warm.|der|der_weer', '___ Küche ist sauber.|die|die_e'] }
  ]
};
