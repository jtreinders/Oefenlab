// Schema werkwoordspelling als beslisboom. Wordt gebruikt in Uitleg van de werkwoordspellinglabs (zie taallab.js, renderBoom).
// Eigen tekst, geschreven voor Oefenlab (2026).
export default {
  titel: 'Loop het schema werkwoordspelling door',
  start: 'pv',
  knopen: {
    pv: { vraag: 'Is het werkwoord de persoonsvorm?', uitleg: 'Doe de tijdproef: zet de zin in een andere tijd. Het werkwoord dat verandert, is de persoonsvorm. Of doe de vraagproef: maak er een vraag van. Het werkwoord dat vooraan komt, is de persoonsvorm.',
      opties: [['Ja, het is de persoonsvorm', 'tijd'], ['Nee, het is geen persoonsvorm', 'geenpv']] },
    tijd: { vraag: 'Staat de zin in de tegenwoordige tijd of in de verleden tijd?', opties: [['Tegenwoordige tijd', 'tt'], ['Verleden tijd', 'vt']] },
    tt: { vraag: 'Wat is het onderwerp?', opties: [['ik', 'tt-ik'], ['jij of je, áchter de persoonsvorm', 'tt-jij'], ['een ander onderwerp in het enkelvoud', 'tt-t'], ['een onderwerp in het meervoud', 'tt-mv']] },
    'tt-ik': { eind: 'Schrijf de <b>ik-vorm</b>: ik loop, ik vind, ik word.' },
    'tt-jij': { eind: 'Schrijf de <b>ik-vorm</b>, zonder t: loop jij, vind jij, word jij?' },
    'tt-t': { eind: 'Schrijf de <b>ik-vorm + t</b>: hij loopt, zij vindt, jij wordt. Eindigt de ik-vorm al op een t? Dan komt er geen t bij: hij zit. Twijfel je? Vervang het werkwoord door <i>lopen</i>. Hoor je een t (hij loopt)? Dan schrijf je een t.' },
    'tt-mv': { eind: 'Schrijf het <b>hele werkwoord</b>: wij lopen, jullie vinden, zij worden.' },
    vt: { vraag: 'Is het werkwoord sterk of zwak?', uitleg: 'Sterk: de klank verandert in de verleden tijd (lopen → liep). Zwak: de klank blijft hetzelfde (spelen → speelde).', opties: [['Sterk', 'vt-sterk'], ['Zwak', 'vt-zwak']] },
    'vt-sterk': { eind: 'Schrijf de vorm <b>zo kort mogelijk</b>: ik keek, wij keken. Hoor je in het meervoud een d of t (werden, verlieten)? Dan schrijf je die ook in het enkelvoud: werd, verliet.' },
    'vt-zwak': { vraag: 'Haal -en van het hele werkwoord af. Wat is de laatste letter?', uitleg: 'Werken → werk. Spelen → spel. Leven → lev.', opties: [['Een letter uit ’t ex-fokschaap (t, x, f, k, s, ch, p)', 'vt-te'], ['Een andere letter', 'vt-de']] },
    'vt-te': { eind: 'Schrijf <b>ik-vorm + te</b> in het enkelvoud en <b>ik-vorm + ten</b> in het meervoud: ik werkte, wij werkten.' },
    'vt-de': { eind: 'Schrijf <b>ik-vorm + de</b> in het enkelvoud en <b>ik-vorm + den</b> in het meervoud: ik speelde, wij speelden.' },
    geenpv: { vraag: 'Wat voor vorm is het?', opties: [['Het hele werkwoord, bijvoorbeeld na willen, kunnen of gaan', 'inf'], ['Een voltooid deelwoord, bij hebben, zijn of worden', 'vd']] },
    inf: { eind: 'Schrijf het <b>hele werkwoord</b>: Ik wil morgen <i>fietsen</i>.' },
    vd: { vraag: 'Is het werkwoord sterk of zwak?', opties: [['Sterk', 'vd-sterk'], ['Zwak', 'vd-zwak']] },
    'vd-sterk': { eind: 'Het voltooid deelwoord van een sterk werkwoord eindigt meestal op <b>-en</b>: gelopen, gekeken. Twijfel je? Kijk in een woordenboek.' },
    'vd-zwak': { eind: 'Doe de verlengproef: zet er een -e achter. Hoor je een d (gebelde)? Schrijf een d: gebeld. Hoor je een t (gefietste)? Schrijf een t: gefietst. Hoor je het niet goed? Gebruik ’t ex-fokschaap.' }
  }
};
