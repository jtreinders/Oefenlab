// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export const verschil = ([ax, ay], [bx, by]) => [ax - bx, ay - by];
const kruis = ([ax, ay], [bx, by]) => ax * by - ay * bx;
const inproduct = ([ax, ay], [bx, by]) => ax * bx + ay * by;
const orientatie = (a, b, c) => kruis(verschil(b, a), verschil(c, a));
const binnen = (a, b, c) => c.every((x, i) => x >= Math.min(a[i], b[i]) && x <= Math.max(a[i], b[i]));

export function zijden(punten) {
  return punten.map((punt, i) => [punt, punten[(i + 1) % punten.length]]);
}

function raakt([a, b], [c, d]) {
  const abC = orientatie(a, b, c);
  const abD = orientatie(a, b, d);
  const cdA = orientatie(c, d, a);
  const cdB = orientatie(c, d, b);
  return (abC * abD < 0 && cdA * cdB < 0)
    || (abC === 0 && binnen(a, b, c)) || (abD === 0 && binnen(a, b, d))
    || (cdA === 0 && binnen(c, d, a)) || (cdB === 0 && binnen(c, d, b));
}

// De generatoren gebruiken eenvoudige veelhoeken met gehele coördinaten en echte hoekpunten.
export function controleerVeelhoek(punten) {
  if (!Array.isArray(punten) || punten.length < 3 || punten.some(p => !Array.isArray(p)
    || p.length !== 2 || p.some(x => !Number.isInteger(x) || Math.abs(x) > 10000))) {
    throw new RangeError('Ongeldige meetkundige coördinaten');
  }
  const rand = zijden(punten);
  for (const [i, zijde] of rand.entries()) {
    if (orientatie(...zijde, punten[(i + 2) % rand.length]) === 0) {
      throw new RangeError('Een zijde ontbreekt of een hoekpunt ligt op een rechte zijde');
    }
    for (let j = i + 2; j < rand.length; j++) {
      if ((i !== 0 || j !== rand.length - 1) && raakt(zijde, rand[j])) {
        throw new RangeError('De buitenrand raakt of kruist zichzelf');
      }
    }
  }
}

export function maten(punten) {
  controleerVeelhoek(punten);
  const rand = zijden(punten);
  const lengtes = rand.map(([a, b]) => Math.hypot(...verschil(b, a)));
  const oppervlakte = Math.abs(rand.reduce((som, [a, b]) => som + kruis(a, b), 0)) / 2;
  return { lengtes, oppervlakte, omtrek: lengtes.reduce((som, lengte) => som + lengte, 0) };
}

export function lijnrelatie([a, b], [c, d]) {
  const u = verschil(b, a);
  const v = verschil(d, c);
  if (!inproduct(u, u) || !inproduct(v, v)) throw new RangeError('Lijn zonder richting');
  if (kruis(u, v) === 0) return orientatie(a, b, c) === 0 ? 'samenvallend' : 'evenwijdig';
  return inproduct(u, v) === 0 ? 'loodrecht' : 'geen van beide';
}

export function hoektype([a, top, b]) {
  const u = verschil(a, top);
  const v = verschil(b, top);
  if (kruis(u, v) === 0) throw new RangeError('Verwacht een hoek tussen 0° en 180°');
  const product = inproduct(u, v);
  if (product === 0) return 'recht';
  return product > 0 ? 'scherp' : 'stomp';
}

export function eigenschappen(punten) {
  controleerVeelhoek(punten);
  const rand = zijden(punten);
  const vectoren = rand.map(([a, b]) => verschil(b, a));
  const kwadraten = vectoren.map(v => inproduct(v, v));
  const rechteHoeken = vectoren.filter((v, i) => inproduct(v, vectoren[(i + 1) % rand.length]) === 0).length;
  const vierhoek = rand.length === 4;
  const paren = vierhoek ? [0, 1].filter(i => lijnrelatie(rand[i], rand[i + 2]) === 'evenwijdig') : [];
  const gelijk = kwadraten.every(v => v === kwadraten[0]);
  const categorieen = [
    [rand.length === 3, 'driehoek'],
    [vierhoek, 'vierhoek'],
    [vierhoek && rechteHoeken === 4, 'rechthoek'],
    [vierhoek && rechteHoeken === 4 && gelijk, 'vierkant'],
    [vierhoek && gelijk, 'ruit'],
    [paren.length === 2, 'parallellogram'],
    [paren.length >= 1, 'trapezium']
  ].filter(([geldig]) => geldig).map(([, naam]) => naam);
  return { categorieen, rechteHoeken, paren, gelijk };
}

export const rechthoek = (b, h) => [[0, 0], [b, 0], [b, h], [0, h]];

// Rechthoek met rechtsboven een rechthoekige hoek eruit.
export const hoekuitsparing = (b, h, u, v) => [[0, 0], [b - u, 0], [b - u, v], [b, v], [b, h], [0, h]];

// Een inkeping aan de bovenrand. De uitstap voegt aan de omtrek tweemaal de diepte toe.
export const inkeping = (b, h, links, opening, diep) => [
  [0, 0], [links, 0], [links, diep], [links + opening, diep],
  [links + opening, 0], [b, 0], [b, h], [0, h]
];

// Deze matrices zijn een draaiing maal 5. Ook na spiegelen blijven nulproducten exact nul.
const draaiingen = [[5, 0], [4, 3], [3, -4], [-3, 4], [-4, -3], [0, 5]];
export function orienteer(punten, draai, spiegel) {
  const [c, s] = draaiingen[draai];
  return punten.map(([x, y]) => {
    const horizontaal = spiegel ? -x : x;
    return [c * horizontaal - s * y, s * horizontaal + c * y];
  });
}

export const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const randNamen = punten => punten.map((_, i) => letters[i] + letters[(i + 1) % punten.length]);
