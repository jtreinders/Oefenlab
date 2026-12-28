// Lab "Bezittelijk voornaamwoord". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// Het woord is steeds het onderwerp of staat na "ist/sind" (1e naamval). Tussen haakjes staat het Nederlandse woord.
const S = { mijn: 'mein', jouw: 'dein', zijn: 'sein', haar: 'ihr', ons: 'unser', hun: 'ihr' };
const metOpties = z => { const s = S[z.match(/\((mijn|jouw|zijn|haar|ons|hun)\)/)[1]]; return `${z}|${s},${s}e`; };
import HULP from './hulp/bezittelijk.js';

export default {
  hulp: HULP,
  titel: 'Bezittelijk voornaamwoord: mein, dein, sein …',
  regels: {
    m_o: 'Het woord erachter is <b>mannelijk of onzijdig</b>: geen uitgang: <i lang="de">mein Bruder, mein Buch</i>.',
    v_mv: 'Het woord erachter is <b>vrouwelijk of meervoud</b>: er komt een <b>-e</b> achter: <i lang="de">meine Schwester, meine Eltern</i>.'
  },
  uitleg: {
    wat: 'Een bezittelijk voornaamwoord zegt <b>van wie</b> iets is. De uitgang hangt af van het woord dat erachter staat, net als bij <i>ein</i> en <i>eine</i>.',
    tabel: [['mijn', '<b>mein</b>', 'mein<b>e</b>'], ['jouw', '<b>dein</b>', 'dein<b>e</b>'], ['zijn', '<b>sein</b>', 'sein<b>e</b>'], ['haar', '<b>ihr</b>', 'ihr<b>e</b>'], ['ons / onze', '<b>unser</b>', 'unser<b>e</b>'], ['hun', '<b>ihr</b>', 'ihr<b>e</b>']],
    stappen: ['Van wie is het? Kies het woord: mein, dein, sein, ihr, unser.', 'Kijk naar het woord erachter.', 'Vrouwelijk of meervoud? Zet er een <b>-e</b> achter.'],
    letop: ['<i lang="de">Sein</i> betekent hier <b>zijn</b> (van hem), niet het werkwoord zijn.', '<i lang="de">Ihr</i> betekent <b>haar</b> én <b>hun</b>.', 'In dit lab is het woord steeds het onderwerp. In andere naamvallen komen er meer uitgangen bij.'],
    voorbeelden: [
      { id: 'vb-mein', zin: 'Das ist [mein] Bruder.', tekst: '<i>Bruder</i> is mannelijk. Geen uitgang: <b>mein</b>.' },
      { id: 'vb-meine', zin: 'Das ist [meine] Schwester.', tekst: '<i>Schwester</i> is vrouwelijk. Met -e: <b>meine</b>.' },
      { id: 'vb-unsere', zin: 'Das sind [unsere] Eltern.', tekst: '<i>Eltern</i> is meervoud. Met -e: <b>unsere</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het bezittelijk voornaamwoord.', vraag: 'Klik het bezittelijk voornaamwoord aan.', hint: 'Welk woord zegt van wie iets is? Het staat vóór een woord met een hoofdletter.',
      zinnen: ['Das ist [mein] Bruder.||m_o', 'Das ist [meine] Schwester.||v_mv', 'Das sind [unsere] Eltern.||v_mv', 'Wo ist [dein] Buch?||m_o', '[Deine] Jacke ist schön.||v_mv', '[Sein] Hund ist groß.||m_o', '[Seine] Mutter ist Ärztin.||v_mv', '[Ihr] Fahrrad ist neu.||m_o', '[Ihre] Katze heißt Mimi.||v_mv', '[Unser] Lehrer ist nett.||m_o', '[Unsere] Schule ist alt.||v_mv', '[Mein] Zimmer ist klein.||m_o', '[Meine] Freunde kommen heute.||v_mv', 'Ist das [dein] Handy?||m_o', 'Sind das [deine] Schuhe?||v_mv', '[Sein] Vater arbeitet viel.||m_o', '[Ihre] Kinder spielen draußen.||v_mv', '[Unser] Haus ist groß.||m_o', '[Seine] Schwester ist zwölf.||v_mv', '[Mein] Opa wohnt in Bonn.||m_o'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Met of zonder -e?', vraag: 'Welke vorm past? (m), (v), (o) of (mv).', hint: 'Vrouwelijk of meervoud: met -e. Mannelijk of onzijdig: zonder.',
      zinnen: ['Das ist ___ Bruder (m). (mijn)|mein|m_o', 'Das ist ___ Schwester (v). (mijn)|meine|v_mv', 'Das ist ___ Buch (o). (mijn)|mein|m_o', 'Das sind ___ Eltern (mv). (mijn)|meine|v_mv', 'Ist das ___ Hund (m)? (jouw)|dein|m_o', 'Ist das ___ Tasche (v)? (jouw)|deine|v_mv', 'Ist das ___ Fahrrad (o)? (jouw)|dein|m_o', 'Sind das ___ Bücher (mv)? (jouw)|deine|v_mv', 'Das ist ___ Vater (m). (zijn)|sein|m_o', 'Das ist ___ Mutter (v). (zijn)|seine|v_mv', 'Das ist ___ Zimmer (o). (haar)|ihr|m_o', 'Das ist ___ Katze (v). (haar)|ihre|v_mv', 'Das ist ___ Lehrer (m). (ons)|unser|m_o', 'Das ist ___ Schule (v). (ons)|unsere|v_mv', 'Das ist ___ Haus (o). (hun)|ihr|m_o', 'Das sind ___ Kinder (mv). (hun)|ihre|v_mv', '___ Opa (m) ist alt. (mijn)|mein|m_o', '___ Oma (v) ist nett. (mijn)|meine|v_mv', '___ Auto (o) ist rot. (ons)|unser|m_o', '___ Freunde (mv) sind lustig. (zijn)|seine|v_mv'].map(metOpties) },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het bezittelijk voornaamwoord.', vraag: 'Typ het bezittelijk voornaamwoord. Het Nederlandse woord staat tussen haakjes.', hint: 'Kies het woord (mein, dein, sein, ihr, unser). Vrouwelijk of meervoud: + e.',
      zinnen: ['Das ist ___ Freund (m). (mijn)|mein|m_o', 'Das ist ___ Freundin (v). (mijn)|meine|v_mv', 'Das ist ___ Handy (o). (mijn)|mein|m_o', 'Das sind ___ Schuhe (mv). (mijn)|meine|v_mv', 'Wo ist ___ Bruder (m)? (jouw)|dein|m_o', 'Wo ist ___ Jacke (v)? (jouw)|deine|v_mv', 'Wo ist ___ Buch (o)? (jouw)|dein|m_o', 'Wo sind ___ Eltern (mv)? (jouw)|deine|v_mv', 'Das ist ___ Ball (m). (zijn)|sein|m_o', 'Das ist ___ Tasche (v). (zijn)|seine|v_mv', 'Das ist ___ Pferd (o). (haar)|ihr|m_o', 'Das ist ___ Lampe (v). (haar)|ihre|v_mv', 'Das ist ___ Garten (m). (ons)|unser|m_o', 'Das ist ___ Klasse (v). (ons)|unsere|v_mv', 'Das ist ___ Auto (o). (hun)|ihr|m_o', 'Das sind ___ Hunde (mv). (hun)|ihre|v_mv', '___ Lehrerin (v) ist krank. (ons)|unsere|v_mv', '___ Zimmer (o) ist groß. (zijn)|sein|m_o', '___ Bruder (m) spielt Fußball. (haar)|ihr|m_o', '___ Freunde (mv) wohnen hier. (mijn)|meine|v_mv'] }
  ]
};
