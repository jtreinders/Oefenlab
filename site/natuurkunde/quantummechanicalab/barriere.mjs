import { gauss, HBAR, KINETISCH, snelheid } from './model.mjs';

// Een vaste 1D-doos met nulrandwaarden. De uitgezonden pakketten worden
// gevolgd zolang de interessante delen ver van de numerieke randen liggen.
function roosterstap(energie, massa) {
  // Bij hoge centrale golfgetallen vragen dezelfde voortplantingssnelheid en
  // pakketvorm om meer punten per golflengte.
  const energieMassa = energie * massa;
  if (energieMassa > 4) return .00390625;
  return energieMassa > 2 ? .0078125 : .015625;
}

export function barrierePakket({ energie, hoogte, breedte, massa, sigma },
  { dx = roosterstap(energie, massa), maximaleStap = Math.min(.024, .048 / energie), kaders = 180 } = {}) {
  const half = 48;
  const laatste = Math.round(2 * half / dx) - 1;
  const x = i => -half + i * dx;
  const k = Math.sqrt(energie * massa / KINETISCH);
  const x0 = -6 * sigma - breedte / 2;
  const v = snelheid(k, massa);
  const eindtijd = (Math.abs(x0) + breedte / 2 + 13) / v;
  const tussen = Math.ceil(eindtijd / kaders / maximaleStap);
  const dt = eindtijd / kaders / tussen;
  const koppeling = -dt * KINETISCH / (2 * HBAR * massa * dx ** 2);

  // Index 0 en laatste + 1 zijn de vaste nulranden.
  const re = new Float64Array(laatste + 2);
  const im = new Float64Array(laatste + 2);
  const diag = new Float64Array(laatste + 2);
  const invRe = new Float64Array(laatste + 2);
  const invIm = new Float64Array(laatste + 2);
  const werkRe = new Float64Array(laatste + 2);
  const werkIm = new Float64Array(laatste + 2);
  const deellinks = new Float64Array(laatste + 2);
  const deelrechts = new Float64Array(laatste + 2);
  let norm = 0;
  for (let i = 1; i <= laatste; i++) {
    const positie = x(i);
    const golf = gauss(positie, 0, { k, massa, sigma, x0 });
    re[i] = golf.re;
    im[i] = golf.im;
    norm += golf.kans * dx;
    // Celgemiddelde van de rechthoek, ook als een rand tussen roosterpunten valt.
    deellinks[i] = Math.max(0, Math.min(1, (-breedte / 2 - positie) / dx + .5));
    deelrechts[i] = Math.max(0, Math.min(1, (positie - breedte / 2) / dx + .5));
    const fractie = 1 - deellinks[i] - deelrechts[i];
    diag[i] = -2 * koppeling + dt * hoogte * fractie / (2 * HBAR);
    const a = 1 + koppeling ** 2 * invRe[i - 1];
    const b = diag[i] + koppeling ** 2 * invIm[i - 1];
    invRe[i] = a / (a * a + b * b);
    invIm[i] = -b / (a * a + b * b);
  }
  for (let i = 1; i <= laatste; i++) {
    re[i] /= Math.sqrt(norm);
    im[i] /= Math.sqrt(norm);
  }

  // Crank–Nicolson: (I + iHdt/2ℏ)ψ' = (I − iHdt/2ℏ)ψ.
  // Thomas-eliminatie met vooraf berekende complexe pivots.
  function stap() {
    for (let i = 1; i <= laatste; i++) {
      const a = re[i] + diag[i] * im[i] + koppeling *
        (im[i - 1] + im[i + 1] + werkIm[i - 1]);
      const b = im[i] - diag[i] * re[i] - koppeling *
        (re[i - 1] + re[i + 1] + werkRe[i - 1]);
      werkRe[i] = a * invRe[i] - b * invIm[i];
      werkIm[i] = a * invIm[i] + b * invRe[i];
    }
    for (let i = laatste; i >= 1; i--) {
      const a = -koppeling * im[i + 1];
      const b = koppeling * re[i + 1];
      re[i] = werkRe[i] - a * invRe[i] + b * invIm[i];
      im[i] = werkIm[i] - a * invIm[i] - b * invRe[i];
    }
  }

  function meet(grens = 40) {
    const links = Math.round((half - grens) / dx);
    const rechts = Math.round((half + grens) / dx);
    const overslaan = Math.max(1, Math.floor((rechts - links) / 800));
    const beeld = new Float32Array(Math.floor((rechts - links) / overslaan) + 1);
    const kansen = [0, 0, 0];
    let rand = 0;
    for (let i = 1; i <= laatste; i++) {
      const positie = x(i);
      const kans = re[i] ** 2 + im[i] ** 2;
      const gewicht = kans * dx;
      kansen[0] += gewicht * deellinks[i];
      kansen[1] += gewicht * (1 - deellinks[i] - deelrechts[i]);
      kansen[2] += gewicht * deelrechts[i];
      if (Math.abs(positie) > half - 10) rand += kans * dx;
      if (i >= links && i <= rechts && (i - links) % overslaan === 0) beeld[(i - links) / overslaan] = kans;
    }
    return { beeld, kansen, rand, xMin: x(links), dx: overslaan * dx };
  }

  return {
    eindtijd, kaders, v, x0, meet,
    volgend() {
      for (let i = 0; i < tussen; i++) stap();
      return meet();
    }
  };
}
