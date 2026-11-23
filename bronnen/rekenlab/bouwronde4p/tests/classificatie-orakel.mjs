export const omloop = punten => punten.map((a, i) => [a, punten[(i + 1) % punten.length]]);
export const afstand = ([ax, ay], [bx, by]) => Math.sqrt((bx - ax) ** 2 + (by - ay) ** 2);
export const hoek = ([a, o, b]) => {
  // Cosinusregel op zijlengtes, onafhankelijk van het inproduct van de maker.
  const [u, v, w] = [afstand(a, o), afstand(b, o), afstand(a, b)];
  const graden = Math.acos(Math.max(-1, Math.min(1, (u * u + v * v - w * w) / (2 * u * v)))) * 180 / Math.PI;
  return Math.abs(graden - 90) < 1e-8 ? 'recht' : graden < 90 ? 'scherp' : 'stomp';
};
const richting = ([[ax, ay], [bx, by]]) => Math.atan2(by - ay, bx - ax);
export function lijnsoort(a, b) {
  const stap = Math.abs((richting(a) - richting(b)) / Math.PI);
  if (Math.abs(stap - Math.round(stap)) < 1e-8) return 'evenwijdig';
  return Math.abs(stap - Math.floor(stap) - .5) < 1e-8 ? 'loodrecht' : 'geen van beide';
}

export function kenmerken(punten) {
  const rand = omloop(punten);
  const recht = punten.filter((p, i) => hoek([punten[(i + punten.length - 1) % punten.length], p, punten[(i + 1) % punten.length]]) === 'recht').length;
  const gelijk = rand.every(([a, b]) => Math.abs(afstand(a, b) - afstand(...rand[0])) < 1e-8);
  const paren = rand.length === 4 ? [0, 1].filter(i => lijnsoort(rand[i], rand[i + 2]) === 'evenwijdig').length : 0;
  const namen = rand.length === 3 ? ['driehoek'] : ['vierhoek'];
  if (rand.length === 4) {
    if (recht === 4) namen.push('rechthoek');
    if (recht === 4 && gelijk) namen.push('vierkant');
    if (gelijk) namen.push('ruit');
    if (paren === 2) namen.push('parallellogram');
    if (paren >= 1) namen.push('trapezium');
  }
  return { paren, recht, gelijk, namen };
}

export function classificatieAntwoord(panelen, vorm, prompt) {
  const getoetst = panelen.map(({ punten, titel }) => ({ ...kenmerken(punten), titel }));
  const [eerste] = getoetst;
  const heeft = naam => eerste.namen.includes(naam);
  const jaNee = waarde => waarde ? 'Ja' : 'Nee';
  const kies = predicaat => getoetst.filter(predicaat).map(p => p.titel);

  switch (vorm) {
    case 'hoekpunten':
      return { hoeken: panelen[0].punten.length, naam: eerste.namen[0] };
    case 'driehoek-kiezen':
      return { figuren: kies(p => p.namen.includes('driehoek')) };
    case 'rechte-hoeken':
      return { recht: eerste.recht, rechthoek: jaNee(heeft('rechthoek')) };
    case 'gelijke-zijden':
      return { 'gelijke-zijden': jaNee(eerste.gelijk), naam: heeft('vierkant') ? 'vierkant' : 'rechthoek' };
    case 'ruit-of-rechthoek': {
      const namen = eerste.namen.filter(naam => ['ruit', 'rechthoek'].includes(naam));
      if (namen.length !== 1) throw Error('Kiesvraag heeft geen unieke figuurnaam.');
      return { 'gelijke-zijden': jaNee(eerste.gelijk), 'rechte-hoeken': jaNee(eerste.recht === 4), naam: namen[0] };
    }
    case 'parallelle-paren':
      return { paren: eerste.paren, namen: eerste.namen.filter(naam => ['parallellogram', 'trapezium'].includes(naam)) };
    case 'vierkant-inclusief':
      return { namen: eerste.namen };
    case 'trapezium-kiezen':
      return { figuren: kies(p => p.paren >= 1) };
    case 'stelling-toetsen': {
      const ruit = prompt.includes('elke ruit');
      const tegenvoorbeelden = kies(p => ruit ? p.gelijk && p.recht !== 4 : p.recht === 4 && !p.gelijk);
      if (tegenvoorbeelden.length !== 1) throw Error('Stelling heeft geen uniek tegenvoorbeeld.');
      return { figuur: tegenvoorbeelden[0], eigenschap: ruit ? 'Vier rechte hoeken' : 'Vier even lange zijden' };
    }
    case 'eigenschap-combineren':
      return { figuren: kies(p => p.paren === 2 && !p.recht) };
    default:
      throw Error(`Onbekende classificatievorm ${vorm}`);
  }
}
