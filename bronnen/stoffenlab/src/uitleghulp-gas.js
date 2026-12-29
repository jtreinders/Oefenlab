/* Hulpteksten bij Uitleg van Gassen en druk (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Alleen deze pagina laadt ze.
   De animaties staan in site/natuurkunde/gaslab-hulpbeelden.js. De getallen zijn eigen voorbeelden, niet die uit Oefenen. */
(function () {
const h = (tekst, naam, na) => `<p>${tekst}</p><div data-uh-anim="${naam}"></div>${na ? `<p>${na}</p>` : ''}`;
window.HULP_STOFFEN = Object.assign(window.HULP_STOFFEN || {}, {
  /* ---------- gas en druk (vmbo) ---------- */
  'gv-botsen': { voorkennis: [{ naar: 'druk.html', tekst: 'Druk', waarom: 'Daar leer je wat druk is: kracht per oppervlakte.' }], snap: h('Eén gasdeeltje is te klein om te voelen. Hoe kan een gas dan toch duwen? Het zijn er <b>ontzettend veel</b>, en ze houden nooit op. Denk aan hagel op een paraplu. Ook de lucht om je heen drukt zo. Dat zie je bij <a href="luchtdruk/index.html">Luchtdruk</a>.', 'gd-hagel') },
  'gv-warm': { snap: h('Er komt geen gas bij, en toch stijgt de druk. Dat komt alleen door de <b>snelheid</b>. Kijk wat er gebeurt in een fietsband die in de zon staat.', 'gd-band', 'Daarom staat op een spuitbus: niet in de zon leggen.') },
  'gv-duw': { snap: h('Probeer het met een fietspomp. Houd je vinger op het gat en duw. Eerst gaat het makkelijk, daarna steeds zwaarder. Let op de drukmeter: er komt geen lucht bij.', 'gd-pomp') },
  'gv-pomp': { snap: h('Waarom wordt een bal hard als je hem oppompt? De bal wordt bijna niet groter. Er komen alleen steeds meer deeltjes <b>in dezelfde ruimte</b>.', 'gd-bal') },
  /* ---------- gaswetten (havo/vwo) ---------- */
  'gw-kelvin': { voorkennis: [{ naar: 'warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar maak je een gas steeds kouder, tot het absolute nulpunt.' }], snap: h('Waarom een nieuwe schaal? Celsius begint bij smeltend ijs. Dat is voor een gas geen bijzonder punt. Kelvin begint bij het <b>echte</b> nulpunt. Daar staat alles stil.', 'gd-lift') },
  'gw-pt': { snap: h('De meest gemaakte fout: rekenen met graden Celsius. Is 20 °C twee keer zo warm als 10 °C? Kijk wat de deeltjes daarvan vinden. Reken eerst om naar kelvin.', 'gd-dubbel') },
  'gw-pv': { snap: h('‘p · V is constant’ klinkt vaag. Het betekent: de uitkomst van die vermenigvuldiging blijft <b>hetzelfde getal</b>. Denk aan een vast aantal tegels. Zolang T en n gelijk blijven.', 'gd-tegels') },
  'gw-pn': { snap: h('De letter n is het <b>aantal</b> deeltjes, geteld in mol. Twee keer zoveel deeltjes in dezelfde fles geeft twee keer zoveel botsingen. Zo werkt elke pomp.', 'gd-samen') },
  /* ---------- algemene gaswet (havo/vwo) ---------- */
  'gn-gegevens': { geen: 'stelt de vraag en noemt de gegevens' },
  'gn-si': { voorkennis: [{ naar: '../wiskunde/eenhedenlab.html', tekst: 'Afronden en omrekenen', waarom: 'Daar reken je eenheden om met de trap.' }], snap: h('Bij volume gaat het omrekenen het vaakst mis. Een kubieke meter is veel groter dan je denkt. Daarom hoort er bij milliliter zo’n klein getal: 10⁻⁶.', 'gd-kuub') },
  'gn-ombouw': { snap: h('Letters ombouwen is hetzelfde als getallen ombouwen. Probeer het eerst met een som die je uit je hoofd kunt <b>controleren</b>. Doe daarna hetzelfde met de letters.', 'gd-wissel') },
  'gn-invullen': { geen: 'alleen de getallen van de vorige stappen invullen' },
  'gn-deeltjes': { voorkennis: [{ naar: '../scheikunde/chemisch-rekenlab/index.html', tekst: 'Chemisch rekenen', waarom: 'Daar oefen je met de mol.' }], snap: h('Een mol is geen gewicht en geen volume. Het is gewoon een <b>aantal</b>, net als een dozijn. Alleen is het een heel groot aantal.', 'gd-eieren') }
});
})();

/* Vervolg bij de laatste uitlegstap van dit lab. */
window.HULP_VERVOLG = Object.assign(window.HULP_VERVOLG || {}, { gaslab: [
  { naar: '../techniek/stoomlab/index.html', tekst: 'Stoom en warmte', waarom: 'Daar zie je hoe heet gas en stoom een machine laten bewegen.' }
] });
