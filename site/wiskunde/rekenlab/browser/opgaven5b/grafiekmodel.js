// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export function schaalVoorReeksen(reeksen) {
  const punten = reeksen.flatMap(reeks => reeks.punten);
  const x = [...new Set(punten.map(punt => punt.x))].sort((a, b) => a - b);
  const dx = x[1] - x[0];
  const gelijkVerdeeld = x.every((n, i) => i === 0 || n - x[i - 1] === dx);
  const y = punten.map(punt => punt.y);
  const laag = Math.min(...y);
  const hoog = Math.max(...y);
  const rondStap = afstand => {
    const orde = 10 ** Math.floor(Math.log10(Math.max(1, afstand)));
    return ([1, 2, 5, 10].find(factor => factor * orde >= afstand) ?? 10) * orde;
  };
  const xStep = gelijkVerdeeld && x.length <= 13 ? dx : rondStap((x.at(-1) - x[0]) / 8);
  const yStep = rondStap((hoog - laag) / 8);
  const yMin = Math.floor(laag / yStep) * yStep;
  const yMax = Math.max(yMin + yStep, Math.ceil(hoog / yStep) * yStep);
  return {
    xMin: Math.floor(x[0] / xStep) * xStep,
    xMax: Math.ceil(x.at(-1) / xStep) * xStep,
    yMin, yMax, xStep, yStep,
  };
}
