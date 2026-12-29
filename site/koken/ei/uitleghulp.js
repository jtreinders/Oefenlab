/* Hulpteksten bij Uitleg van Het ei (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    {naar: '../../scheikunde/enzymen/index.html', tekst: 'Enzymen', waarom: 'Enzymen zijn ook eiwitten. Daar zie je waarom ze bij hoge temperatuur stoppen met werken.'}
  ],
  inhoud: {geen: 'De stap benoemt alleen wat er in een ei zit.'},
  gevouwen: {snap: `<p>Denk aan een bol wol. Dat is één lange draad, opgerold tot een propje. Zo zit ook een eiwitmolecuul in elkaar. In een rauw ei drijven heel veel van die propjes los door het water. Daarom is het ei vloeibaar.</p>${beeld('ei-wol')}`,
    voorkennis: [{naar: '../../scheikunde/stoffenlab.html?onderdeel=zm', tekst: 'Stoffen', waarom: 'Daar zie je hoe moleculen in een vloeistof langs elkaar bewegen.'}],
    meer: '<p>De keten bestaat uit <strong>aminozuren</strong>. Er zijn twintig soorten. Ovalbumine, het eiwit dat het meest in het wit zit, heeft er 385 op een rij. Tussen de bochten zitten zwakke bindingen, en op sommige plekken een sterkere <strong>zwavelbrug</strong>: –S–S–. Samen houden die de vorm vast.</p>'},
  uitrollen: {snap: '<p>Kijk naar de keten in het beeld en tel de bolletjes. Het zijn er vóór en na evenveel. Er breekt dus niets van de keten af. Alleen de zwakke plakplekken tussen de bochten laten los, doordat alles harder trilt. Het propje valt open.</p>',
    meer: '<p>Koken breekt de keten zelf niet. De sterke bindingen tussen de aminozuren, de <strong>peptidebindingen</strong>, blijven heel. Je maag knipt die bindingen wel door, met enzymen. Dat lukt beter bij een uitgerolde keten. Daarom neem je uit een gekookt ei meer eiwit op dan uit een rauw ei.</p>'},
  netwerk: {snap: `<p>Een nat vlekje water loopt weg. Een natte spons houdt het water vast, ook als je hem schuin houdt. De draden van het netwerk doen hetzelfde. Een gekookt ei zit dus nog steeds vol water. Het kan alleen niet meer weg.</p>${beeld('ei-spons')}`,
    meer: '<p>Verhit je te sterk, dan komen er steeds meer verbindingen bij. Het netwerk trekt samen en perst water naar buiten. Daarom wordt roerei droog en staat er water in de pan. Hetzelfde gebeurt bij vlees dat te lang gebakken is.</p>'},
  witgeel: {snap: `<p>Boter smelt eerder dan suiker. Elke stof heeft een eigen temperatuur. Zo heeft ook elk soort eiwit een eigen temperatuur waarbij het uitrolt. In het wit en in de dooier zitten verschillende eiwitten. Daarom stollen ze niet tegelijk.</p>${beeld('ei-smelt')}`,
    meer: '<p>In het wit begint <strong>ovotransferrine</strong>, rond 61 °C. Het is maar 12% van al het eiwit in het wit. <strong>Ovalbumine</strong> is ruim de helft en rolt pas uit rond 84 °C. Koks gebruiken dat verschil: een ei dat een uur in water van 64 °C ligt, heeft een zacht wit en een smeuïge dooier.</p>'},
  koken: {snap: `<p>Zie het ei als een rij mensen die een warme steen doorgeeft. Vooraan staat de rand van het ei. Achteraan staat het midden. De eerste heeft de steen snel. De laatste moet wachten.</p>${beeld('ei-emmers')}`,
    voorkennis: [{naar: '../../natuurkunde/warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar zie je hoe warmte door een stof heen gaat: geleiding.'}],
    meer: '<p>Haal je het ei uit de pan, dan is de rand heter dan het midden. De warmte gaat nog even verder naar binnen. Het midden wordt dus nog warmer terwijl het ei al op je bord ligt. Hoog in de bergen kookt water onder de 100 °C. Daar duurt een ei koken langer.</p>'},
  rand: {snap: `<p>Zwavel zit in het wit, ijzer in de dooier. Alleen waar ze elkaar raken kan de nieuwe stof ontstaan. Daarom is het een dun randje en geen vlek door het hele ei.</p>${beeld('ei-grens')}`,
    meer: '<p>De stof uit het wit is waterstofsulfide, H₂S. Die reageert met ijzerionen uit de dooier: Fe²⁺ + H₂S → FeS + 2 H⁺. In een ouder ei is het wit basischer. Dan komt er meer H₂S vrij en krijg je sneller een rand. Koel je het ei af, dan wordt de druk van het gas lager en trekt het naar buiten.</p>'},
  kloppen: {snap: `<p>Stel je een kring kinderen voor die elkaars hand vasthouden, met een ballon in het midden. Zo houden de ketens een luchtbel vast. Dringen er kinderen tussen die geen hand geven, dan gaat de kring open.</p>${beeld('ei-kring')}`,
    meer: '<p>Zet je het schuim in de oven, dan zet de lucht uit en stolt het eiwit om de bellen. Zo blijft een schuimpje staan, ook als het afkoelt. Suiker maakt het vocht tussen de bellen stroperig. Het zakt dan minder snel weg.</p>'},
  zonder: {snap: `<p>Kijk naar een stukje rauwe vis in limoensap. Van glazig wordt het wit. Het líjkt op bakken, maar de vis blijft koud. Alleen de vorm van het eiwit is veranderd.</p>${beeld('ei-zuur')}`,
    meer: '<p>Zuur geeft extra H⁺ aan de keten. Veel stukjes krijgen dan dezelfde lading en stoten elkaar af. Zo duwt de keten zichzelf open. Ook melk wordt zo dik: melkzuurbacteriën maken zuur en de melkeiwitten klonteren samen. Dat is yoghurt.</p>'}
};
