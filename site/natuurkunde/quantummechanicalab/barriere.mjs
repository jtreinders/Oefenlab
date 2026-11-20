import { gauss, HBAR, KINETISCH, snelheid } from './model.mjs';

// Een vaste 1D-doos met nulrandwaarden. De uitgezonden pakketten worden
// gevolgd zolang de interessante delen ver van de numerieke randen liggen.
export function barrierePakket({ energie, hoogte, breedte, massa, sigma },
  { dx = 0.015625, maximaleStap = 0.024, kaders = 180 } = {}) {
  const half = 80;
  const aantal = Math.round(2 * half / dx) - 1;
  const x = i => -half + (i + 1) * dx;
  const k = Math.sqrt(energie * massa / KINETISCH);
  const x0 = -6 * sigma - breedte / 2;
  const v = snelheid(k, massa);
  const eindtijd = (Math.abs(x0) + breedte / 2 + 13) / v;
  const tussen = Math.ceil(eindtijd / kaders / maximaleStap);
  const dt = eindtijd / kaders / tussen;
  const koppeling = -dt * KINETISCH / (2 * HBAR * massa * dx ** 2);

  const re = new Float64Array(aantal);
  const im = new Float64Array(aantal);
  const diag = new Float64Array(aantal);
  const invRe = new Float64Array(aantal);
  const invIm = new Float64Array(aantal);
  const werkRe = new Float64Array(aantal);
  const werkIm = new Float64Array(aantal);
  let norm = 0;
  for (let i = 0; i < aantal; i++) {
    const positie = x(i);
    const golf = gauss(positie, 0, { k, massa, sigma, x0 });
    re[i] = golf.re;
    im[i] = golf.im;
    norm += golf.kans * dx;
    // Celgemiddelde van de rechthoek, ook als een rand tussen roosterpunten valt.
    const fractie = Math.max(0, Math.min(positie + dx / 2, breedte / 2) -
      Math.max(positie - dx / 2, -breedte / 2)) / dx;
    diag[i] = -2 * koppeling + dt * hoogte * fractie / (2 * HBAR);
    const a = 1 + (i ? koppeling ** 2 * invRe[i - 1] : 0);
    const b = diag[i] + (i ? koppeling ** 2 * invIm[i - 1] : 0);
    invRe[i] = a / (a * a + b * b);
    invIm[i] = -b / (a * a + b * b);
  }
  for (let i = 0; i < aantal; i++) {
    re[i] /= Math.sqrt(norm);
    im[i] /= Math.sqrt(norm);
  }

  // Crank–Nicolson: (I + iHdt/2ℏ)ψ' = (I − iHdt/2ℏ)ψ.
  // Thomas-eliminatie met vooraf berekende complexe pivots.
  function stap() {
    for (let i = 0; i < aantal; i++) {
      const a = re[i] + diag[i] * im[i] + koppeling *
        ((im[i - 1] || 0) + (im[i + 1] || 0) + (werkIm[i - 1] || 0));
      const b = im[i] - diag[i] * re[i] - koppeling *
        ((re[i - 1] || 0) + (re[i + 1] || 0) + (werkRe[i - 1] || 0));
      werkRe[i] = a * invRe[i] - b * invIm[i];
      werkIm[i] = a * invIm[i] + b * invRe[i];
    }
    for (let i = aantal - 1; i >= 0; i--) {
      const a = -koppeling * (im[i + 1] || 0);
      const b = koppeling * (re[i + 1] || 0);
      re[i] = werkRe[i] - a * invRe[i] + b * invIm[i];
      im[i] = werkIm[i] - a * invIm[i] - b * invRe[i];
    }
  }

  function meet(grens = 40) {
    const links = Math.round((half - grens) / dx) - 1;
    const rechts = Math.round((half + grens) / dx) - 1;
    const overslaan = Math.max(1, Math.floor((rechts - links) / 800));
    const beeld = new Float32Array(Math.floor((rechts - links) / overslaan) + 1);
    const kansen = [0, 0, 0];
    let rand = 0;
    for (let i = 0; i < aantal; i++) {
      const positie = x(i);
      const kans = re[i] ** 2 + im[i] ** 2;
      kansen[positie < -breedte / 2 ? 0 : positie > breedte / 2 ? 2 : 1] += kans * dx;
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
