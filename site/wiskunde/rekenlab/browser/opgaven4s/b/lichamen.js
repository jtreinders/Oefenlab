// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export function balk([l, b, h]) {
  return {
    punten: [[0, 0, 0], [l, 0, 0], [l, b, 0], [0, b, 0], [0, 0, h], [l, 0, h], [l, b, h], [0, b, h]],
    vlakken: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]],
  };
}

const driehoekig = {
  punten: [[0, 0, 0], [3, 0, 0], [1, 0, 2], [0, 2, 0], [3, 2, 0], [1, 2, 2]],
  vlakken: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]],
};
const piramide = {
  punten: [[0, 0, 0], [3, 0, 0], [3, 3, 0], [0, 3, 0], [1.5, 1.5, 3.1]],
  vlakken: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]],
};
const cilinder = { stralen: [1.2, 1.2], hoogte: 3 };
const kegel = { stralen: [1.5, 0], hoogte: 3 };
const bol = { straal: 1.5 };
export const geometrie = [balk([2, 2, 2]), balk([3.5, 2, 2.5]), driehoekig, cilinder, kegel, piramide, bol];
