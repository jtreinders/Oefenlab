/* Contacten als ophaalbruggen: na elkaar is EN, naast elkaar is OF. "Dicht" betekent bij een brug en bij een contact hetzelfde: je kunt eroverheen.
   Gebruikt in Besturen met een PLC en in Logische schakelingen. bruggen({ naam, teksten, beelden }): per beeld { vorm: 'EN' | 'OF', dicht: [0/1, 0/1] }.
   Of de loper aankomt, wordt niet ingevuld: dat volgt uit `overkant`. */
import { INKT, TWEE, DONKER, WATER, f1, klem, tekst, lijn, vlak, maak, popje } from '../mechanismenlab/animatiebasis.js';

export const overkant = ({ vorm, dicht: [a, b] }) => vorm === 'EN' ? !!(a && b) : !!(a || b);
const GAT = 46, STEEN = '#b8c4d0';
/** Weg met ophaalbruggen: gaten beginnen op x; u = 1 is dicht. */
function weg(y, x1, x2, gaten) {
  let s = '', van = x1;
  for (const [x, u] of gaten) { const h = (1 - u) * 1.1; s += vlak(van, y, x - van, 12, STEEN) + lijn(x, y + 5, x + GAT * Math.cos(h), y + 5 - GAT * Math.sin(h), INKT, 11) + lijn(x, y + 5, x + GAT * Math.cos(h), y + 5 - GAT * Math.sin(h), TWEE, 7); van = x + GAT; }
  return s + vlak(van, y, x2 - van, 12, STEEN);
}
export function bruggen({ naam, teksten, beelden, duur = 22000 }) {
  return maak({ duur, hoogte: 214, naam, teksten, teken(p, k) {
    const i = Math.min(beelden.length - 1, Math.floor(p + .5 + 1e-9)), b = beelden[i], vorig = beelden[Math.max(0, i - 1)], zelfde = vorig.vorm === b.vorm, start = i === 0 ? 1 : klem((p - i + .5) * 2);
    const u = b.dicht.map((d, n) => zelfde ? vorig.dicht[n] + (d - vorig.dicht[n]) * klem(start * 3) : d), loop = klem((start - .35) / .65), komt = overkant(b); let s = '';
    if (b.vorm === 'EN') {
      s += vlak(8, 150, 344, 30, WATER, 0, WATER, 0) + weg(138, 8, 352, [[96, u[0]], [212, u[1]]]);
      const eind = b.dicht[0] ? b.dicht[1] ? 322 : 192 : 76;
      s += popje(24 + (eind - 24) * loop, 138, .5) + tekst(120, 202, 'brug A', { b: 1 }) + tekst(236, 202, 'brug B', { b: 1 });
    } else {
      s += vlak(74, 92, 212, 22, WATER, 0, WATER, 0) + vlak(74, 176, 212, 22, WATER, 0, WATER, 0) + vlak(8, 82, 66, 106, STEEN) + vlak(286, 82, 66, 106, STEEN) + weg(82, 74, 286, [[156, u[0]]]) + weg(176, 74, 286, [[156, u[1]]]);
      const y = b.dicht[0] ? 82 : 176, eind = komt ? 320 : 138;
      s += popje(52 + (eind - 52) * loop, y, .5) + tekst(122, 112, 'A', { b: 1 }) + tekst(122, 206, 'B', { b: 1 });
    }
    s += tekst(12, 24, b.vorm === 'EN' ? 'na elkaar: EN' : 'naast elkaar: OF', { a: 'start', b: 1, s: 17 });
    return s + (loop > .97 ? tekst(348, 24, komt ? 'je bent er' : 'je kunt niet verder', { a: 'end', b: 1, k: DONKER }) : '');
  } });
}
